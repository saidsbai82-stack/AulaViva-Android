import { apiFetch } from "../utils/apiFetch";
import { apiUrl } from "../utils/apiUrl";
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Loader2,
  Lock,
  MessageSquareQuote,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  XCircle,
} from "lucide-react";
import { getVocabularyDomainsByLevel, VOCABULARY_DOMAINS } from "../data/vocabulary";
import { CEFR_LEVELS, UI_STRINGS, tText } from "../i18n";
import { loadGeneratedContent, updateGeneratedContent } from "../services/generatedContent";
import {
  loadVocabularyScores,
  markDailyTaskBySection,
  recordActivity,
  saveVocabularyDomainScore,
} from "../storage";
import type {
  CefrLevel,
  UiLanguage,
  UserProfile,
  VocabularyDomain,
} from "../types";
import { formatAiErrorMessage } from "../utils/aiErrors";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { speakSpanish } from "../utils/speech";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";

interface VocabularioViewProps {
  user: UserProfile;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

interface VocabQuizItem {
  id: string;
  promptSpanish: string;
  isPhrase: boolean;
  options: string[];
  correctIndex: number;
  example?: string;
  explanation?: string;
}

function buildDomainPracticeQuiz(
  domain: VocabularyDomain,
  lang: UiLanguage,
  attemptSeed: number
): VocabQuizItem[] {
  const pool = [
    ...domain.words.map((w, idx) => ({
      id: `w_${idx}`,
      spanish: w.term,
      meaning: tText(w.meaning, lang),
      isPhrase: false,
      example: w.example,
    })),
    ...domain.phrases.map((p, idx) => ({
      id: `p_${idx}`,
      spanish: p.spanish,
      meaning: tText(p.meaning, lang),
      isPhrase: true,
      example: undefined,
    })),
  ];

  // Deterministic rotation based on domain number + retry seed
  const offset = (domain.numberInLevel * 3 + attemptSeed * 5) % pool.length;
  const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
  const selected = rotated.slice(0, Math.min(6, rotated.length));

  return selected.map((item, qIdx) => {
    const distractors: string[] = [];
    for (let step = 1; step < pool.length && distractors.length < 3; step++) {
      const candidate = pool[(qIdx + step * 3 + attemptSeed) % pool.length];
      if (candidate.meaning !== item.meaning && !distractors.includes(candidate.meaning)) {
        distractors.push(candidate.meaning);
      }
    }
    const rawOptions = [item.meaning, ...distractors];
    const insertPos = (domain.numberInLevel + qIdx + attemptSeed) % rawOptions.length;
    const options = [...rawOptions];
    // Swap item.meaning into deterministic target position
    const targetVal = options[0];
    options[0] = options[insertPos];
    options[insertPos] = targetVal;

    return {
      id: item.id,
      promptSpanish: item.spanish,
      isPhrase: item.isPhrase,
      options,
      correctIndex: insertPos,
      example: item.example,
    };
  });
}

export const VocabularioView: React.FC<VocabularioViewProps> = ({
  user,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>(user.level);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDomainId, setActiveDomainId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"words" | "phrases" | "practice">("words");
  const [scoresMap, setScoresMap] = useState<Record<string, number>>(() =>
    loadVocabularyScores(user.id)
  );
  const [speakingTerm, setSpeakingTerm] = useState<string | null>(null);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, number>>({});
  const [practiceSubmitted, setPracticeSubmitted] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState(0);

  const [generatedDomains, setGeneratedDomains] = useState<VocabularyDomain[]>(() =>
    loadGeneratedContent(user.id).vocabularyDomains
  );
  const [genTopic, setGenTopic] = useState("");
  const [generatingDomain, setGeneratingDomain] = useState(false);
  const [generatingExercises, setGeneratingExercises] = useState(false);
  const [genError, setGenError] = useState("");
  const [aiQuizByDomain, setAiQuizByDomain] = useState<Record<string, VocabQuizItem[]>>({});

  useEffect(() => {
    setGeneratedDomains(loadGeneratedContent(user.id).vocabularyDomains);
    setScoresMap(loadVocabularyScores(user.id));
  }, [user.id]);

  const isRtl = user.language === "ar";
  const t = UI_STRINGS.vocabulary;
  const effectiveLevel: CefrLevel = selectedLevel;

  const freeTrialDomainIds = useMemo(() => {
    const ids = new Set<string>();
    (["A1", "A2", "B1", "B2"] as CefrLevel[]).forEach((lvl) => {
      const first = getVocabularyDomainsByLevel(lvl)[0];
      if (first) ids.add(first.id);
    });
    return ids;
  }, []);

  const allDomains = useMemo(
    () => [...VOCABULARY_DOMAINS, ...generatedDomains],
    [generatedDomains]
  );

  const levelDomains = useMemo(
    () =>
      allDomains
        .filter((d) => d.level === effectiveLevel)
        .sort((a, b) => a.numberInLevel - b.numberInLevel),
    [allDomains, effectiveLevel]
  );

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return levelDomains;
    return levelDomains.filter((d) => {
      const titleHit =
        d.title.ar.toLowerCase().includes(q) ||
        d.title.es.toLowerCase().includes(q) ||
        d.title.en.toLowerCase().includes(q) ||
        d.title.fr.toLowerCase().includes(q);
      const wordHit = d.words.some(
        (w) =>
          w.term.toLowerCase().includes(q) ||
          w.meaning[user.language].toLowerCase().includes(q)
      );
      const phraseHit = d.phrases.some(
        (p) =>
          p.spanish.toLowerCase().includes(q) ||
          p.meaning[user.language].toLowerCase().includes(q)
      );
      return titleHit || wordHit || phraseHit;
    });
  }, [levelDomains, searchQuery, user.language]);

  const activeDomain = useMemo(
    () => allDomains.find((d) => d.id === activeDomainId) || null,
    [allDomains, activeDomainId]
  );

  const practiceQuestions = useMemo(() => {
    if (!activeDomain) return [];
    const customQuiz = aiQuizByDomain[activeDomain.id];
    if (customQuiz && customQuiz.length > 0) return customQuiz;
    return buildDomainPracticeQuiz(activeDomain, user.language, attemptSeed);
  }, [activeDomain, aiQuizByDomain, user.language, attemptSeed]);

  const isDomainLocked = (domain: VocabularyDomain) =>
    isTrialRestricted && !freeTrialDomainIds.has(domain.id);

  const handleOpenDomain = (domain: VocabularyDomain) => {
    if (isDomainLocked(domain)) {
      onRequestUnlock?.();
      return;
    }
    setActiveDomainId(domain.id);
    setActiveTab("words");
    setPracticeAnswers({});
    setPracticeSubmitted(false);
    setAttemptSeed(0);
  };

  const handlePlayAudio = (text: string) => {
    speakSpanish(text, {
      onStart: () => setSpeakingTerm(text),
      onEnd: () => setSpeakingTerm((curr) => (curr === text ? null : curr)),
      onError: () => setSpeakingTerm((curr) => (curr === text ? null : curr)),
    });
  };

  const handleCheckPractice = () => {
    if (!activeDomain || practiceQuestions.length === 0) return;
    setPracticeSubmitted(true);
    const total = practiceQuestions.length;
    const correct = practiceQuestions.filter(
      (q, idx) => practiceAnswers[idx] === q.correctIndex
    ).length;
    const pct = Math.round((correct / total) * 100);

    const updatedScores = saveVocabularyDomainScore(user.id, activeDomain.id, pct);
    setScoresMap(updatedScores);

    const nextStats = recordActivity(user.stats, {
      xpEarned: pct >= 60 ? 25 : 10,
      attempts: total,
      correct,
    });

    let updatedUser: UserProfile = {
      ...user,
      stats: nextStats,
    };
    if (pct >= 60) {
      updatedUser = markDailyTaskBySection(updatedUser, "vocabulary");
    }
    onUpdateUser(updatedUser);
  };

  const handleRetryPractice = () => {
    if (activeDomain && aiQuizByDomain[activeDomain.id]) {
      setAiQuizByDomain((prev) => {
        const next = { ...prev };
        delete next[activeDomain.id];
        return next;
      });
    }
    setPracticeAnswers({});
    setPracticeSubmitted(false);
    setAttemptSeed((s) => s + 1);
  };

  const handleGenerateDomain = async () => {
    setGeneratingDomain(true);
    setGenError("");
    try {
      const res = await apiFetch(apiUrl("/api/gemini/generate-vocabulary"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          userLevel: effectiveLevel,
          topic: genTopic.trim(),
          existingTitles: levelDomains.map((d) => d.title.es),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate vocabulary field.");

      const nextNum = levelDomains.reduce((max, d) => Math.max(max, d.numberInLevel), 10) + 1;
      const newDomain: VocabularyDomain = {
        id: `vocab-ai-${Date.now()}`,
        level: effectiveLevel,
        numberInLevel: nextNum,
        title: data.title || {
          ar: genTopic.trim() || `Ù…Ø¬Ø§Ù„ ${nextNum}`,
          es: genTopic.trim() || `Campo ${nextNum}`,
          en: genTopic.trim() || `Field ${nextNum}`,
          fr: genTopic.trim() || `Domaine ${nextNum}`,
        },
        summary: data.summary || { ar: "", es: "", en: "", fr: "" },
        relatedSources: [],
        words: Array.isArray(data.words) ? data.words : [],
        phrases: Array.isArray(data.phrases) ? data.phrases : [],
      };

      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        vocabularyDomains: [...prev.vocabularyDomains, newDomain],
      }));
      setGeneratedDomains(nextSaved.vocabularyDomains);
      setGenTopic("");
      handleOpenDomain(newDomain);
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGeneratingDomain(false);
    }
  };

  const handleDeleteGeneratedDomain = (domainId: string) => {
    const nextSaved = updateGeneratedContent(user.id, (prev) => ({
      ...prev,
      vocabularyDomains: prev.vocabularyDomains.filter((d) => d.id !== domainId),
    }));
    setGeneratedDomains(nextSaved.vocabularyDomains);
    if (activeDomainId === domainId) {
      setActiveDomainId(null);
    }
  };

  const handleGenerateAiPractice = async () => {
    if (!activeDomain) return;
    setGeneratingExercises(true);
    setGenError("");
    try {
      const res = await apiFetch(apiUrl("/api/gemini/generate-vocabulary-exercises"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          domainTitle: tText(activeDomain.title, "es"),
          userLevel: activeDomain.level,
          uiLanguage: user.language,
          terms: activeDomain.words.map((w) => w.term),
          phrases: activeDomain.phrases.map((p) => p.spanish),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate vocabulary exercises.");

      const rawQuestions = Array.isArray(data.questions) ? data.questions : [];
      if (rawQuestions.length === 0) {
        throw new Error("No exercises were returned. Please try again.");
      }

      const formatted: VocabQuizItem[] = rawQuestions.map(
        (q: Record<string, unknown>, idx: number) => ({
          id: `ai_vq_${Date.now()}_${idx}`,
          promptSpanish: String(q.question || ""),
          isPhrase: false,
          options: Array.isArray(q.options) ? q.options.map(String) : [],
          correctIndex: Number(q.correctIndex) || 0,
          explanation: typeof q.explanation === "string" ? q.explanation : undefined,
        })
      );

      setAiQuizByDomain((prev) => ({ ...prev, [activeDomain.id]: formatted }));
      setPracticeAnswers({});
      setPracticeSubmitted(false);
      setAttemptSeed((s) => s + 1);
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGeneratingExercises(false);
    }
  };

  const completedInSelectedLevel = levelDomains.filter(
    (d) => (scoresMap[d.id] ?? 0) >= 60
  ).length;

  // Detail View for a selected Vocabulary Domain
  if (activeDomain) {
    const siblingDomains = allDomains
      .filter((d) => d.level === activeDomain.level)
      .sort((a, b) => a.numberInLevel - b.numberInLevel);
    const currentIdx = siblingDomains.findIndex((d) => d.id === activeDomain.id);
    const prevDomain = currentIdx > 0 ? siblingDomains[currentIdx - 1] : null;
    const nextDomain =
      currentIdx >= 0 && currentIdx < siblingDomains.length - 1
        ? siblingDomains[currentIdx + 1]
        : null;
    const savedScore = scoresMap[activeDomain.id];
    const correctCount = practiceQuestions.filter(
      (q, i) => practiceAnswers[i] === q.correctIndex
    ).length;

    return (
      <div className="space-y-6 screen-enter">
        {/* Top bar: Back + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveDomainId(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:border-teal-500 transition cursor-pointer"
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{tText(t.backToFields, user.language)}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!prevDomain}
              onClick={() => prevDomain && handleOpenDomain(prevDomain)}
              className="px-3 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-teal-500 transition cursor-pointer disabled:cursor-default inline-flex items-center gap-1"
            >
              {prevDomain && isDomainLocked(prevDomain) && <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
              <span>{prevDomain ? `#${prevDomain.numberInLevel}` : "â€”"}</span>
            </button>
            <span className="text-xs font-mono-tabular font-bold text-slate-500 dark:text-slate-400 px-2">
              {activeDomain.level} Â· {activeDomain.numberInLevel}/{siblingDomains.length}
            </span>
            <button
              type="button"
              disabled={!nextDomain}
              onClick={() => nextDomain && handleOpenDomain(nextDomain)}
              className="px-3 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-teal-500 transition cursor-pointer disabled:cursor-default inline-flex items-center gap-1"
            >
              {nextDomain && isDomainLocked(nextDomain) && <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
              <span>{nextDomain ? `#${nextDomain.numberInLevel}` : "â€”"}</span>
            </button>
          </div>
        </div>

        {/* Hero Card for Domain + Connected Sources */}
        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-teal-100 dark:border-slate-700/80 shadow-soft p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tabular font-extrabold text-teal-700 dark:text-teal-300">
                <span className="px-2.5 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/60">
                  {activeDomain.level} Â· #{activeDomain.numberInLevel}
                </span>
                <span>
                  {activeDomain.words.length} {tText(t.wordsLabel, user.language)} Â·{" "}
                  {activeDomain.phrases.length} {tText(t.phrasesLabel, user.language)}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {tText(activeDomain.title, user.language)}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {tText(activeDomain.summary, user.language)}
              </p>
            </div>

            {savedScore !== undefined && (
              <div className="px-4 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-center shrink-0">
                <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  {tText(UI_STRINGS.grammar.bestScore, user.language)}
                </div>
                <div className="text-xl font-mono-tabular font-extrabold text-emerald-700 dark:text-emerald-300">
                  {savedScore}%
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3 Sub-Tabs: Words / Common Phrases / Field Practice */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "words" as const, icon: BookOpen, label: tText(t.tabWords, user.language) },
              { id: "phrases" as const, icon: MessageSquareQuote, label: tText(t.tabPhrases, user.language) },
              { id: "practice" as const, icon: Sparkles, label: tText(t.tabPractice, user.language) },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? "bg-teal-600 text-white shadow-sm shadow-teal-600/25"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-teal-400"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Vocabulary Words */}
        {activeTab === "words" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeDomain.words.map((word) => {
              const isSpeakingWord = speakingTerm === word.term;
              const isSpeakingEx = speakingTerm === word.example;
              return (
                <article
                  key={word.term}
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl p-5 shadow-soft flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-0.5 rounded-lg">
                          {word.pos}
                        </span>
                        <h3
                          dir="ltr"
                          className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1.5"
                        >
                          {word.term}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePlayAudio(word.term)}
                        aria-label={`${tText(t.listenWord, user.language)}: ${word.term}`}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                          isSpeakingWord
                            ? "bg-teal-600 text-white"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:text-teal-700 dark:hover:text-teal-300"
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{tText(t.listenWord, user.language)}</span>
                      </button>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-[#1D4ED8] dark:text-sky-300">
                      {tText(word.meaning, user.language)}
                    </p>
                  </div>

                  {/* Example sentence */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        dir="ltr"
                        className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed"
                      >
                        â€œ{word.example}â€
                      </p>
                      <button
                        type="button"
                        onClick={() => handlePlayAudio(word.example)}
                        aria-label={word.example}
                        className={`p-1.5 rounded-lg transition cursor-pointer shrink-0 ${
                          isSpeakingEx
                            ? "bg-teal-600 text-white"
                            : "text-slate-400 hover:text-teal-600 dark:hover:text-teal-400"
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {tText(word.exampleTranslation, user.language)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 2: Common Phrases & Expressions */}
        {activeTab === "phrases" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeDomain.phrases.map((phrase) => {
              const isSpeaking = speakingTerm === phrase.spanish;
              return (
                <article
                  key={phrase.spanish}
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl p-5 sm:p-6 shadow-soft flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/50 px-2.5 py-0.5 rounded-lg">
                          {phrase.register}
                        </span>
                        <h3
                          dir="ltr"
                          className="font-display text-lg font-extrabold text-slate-900 dark:text-white mt-2"
                        >
                          {phrase.spanish}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePlayAudio(phrase.spanish)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                          isSpeaking
                            ? "bg-teal-600 text-white"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-teal-950/50"
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{tText(t.listenWord, user.language)}</span>
                      </button>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-[#1D4ED8] dark:text-sky-300">
                      {tText(phrase.meaning, user.language)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {tText(t.usageLabel, user.language)}{" "}
                    </span>
                    {tText(phrase.usage, user.language)}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 3: Field Practice Quiz */}
        {activeTab === "practice" && (
          <section className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl p-6 shadow-soft space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  {tText(t.tabPractice, user.language)}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {tText(t.practicePrompt, user.language)}
                </p>
              </div>
              {practiceSubmitted && (
                <span className="px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-sm font-mono-tabular font-extrabold text-teal-700 dark:text-teal-300">
                  {correctCount}/{practiceQuestions.length} (
                  {Math.round((correctCount / practiceQuestions.length) * 100)}%)
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {practiceQuestions.map((q, qi) => {
                const chosen = practiceAnswers[qi];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={`${q.id}_${attemptSeed}`}
                    className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold text-teal-700 dark:text-teal-300">
                          {qi + 1}.{" "}
                          {q.isPhrase
                            ? tText(t.phrasesLabel, user.language)
                            : tText(t.wordsLabel, user.language)}
                        </span>
                        <p
                          dir="ltr"
                          className="font-display text-base font-extrabold text-slate-900 dark:text-white mt-0.5"
                        >
                          {q.promptSpanish}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePlayAudio(q.promptSpanish)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 cursor-pointer shrink-0"
                        aria-label={q.promptSpanish}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {q.options.map((opt, oi) => {
                        const active = chosen === oi;
                        let style = active
                          ? "border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/50 text-[#1D4ED8] dark:text-blue-300 font-bold"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-teal-400";

                        if (practiceSubmitted) {
                          if (oi === q.correctIndex) {
                            style =
                              "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold";
                          } else if (active && oi !== q.correctIndex) {
                            style =
                              "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                          }
                        }

                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              if (!practiceSubmitted) {
                                setPracticeAnswers((prev) => ({ ...prev, [qi]: oi }));
                              }
                            }}
                            className={`w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border text-start transition cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {practiceSubmitted && (
                      <div className="space-y-1 text-xs pt-1">
                        <div className="flex items-center gap-1.5">
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              <span className="font-bold text-emerald-700 dark:text-emerald-300">
                                {tText(UI_STRINGS.grammar.correctMsg, user.language)}
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                              <span className="text-rose-700 dark:text-rose-300">
                                {tText(UI_STRINGS.grammar.incorrectMsg, user.language)}{" "}
                                <strong>{q.options[q.correctIndex]}</strong>
                              </span>
                            </>
                          )}
                        </div>
                        {q.explanation && (
                          <p className="text-slate-600 dark:text-slate-300 ps-5 leading-relaxed">
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {genError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200">
                {genError}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCheckPractice}
                className="px-6 py-3 rounded-2xl bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-display font-bold shadow-md shadow-blue-700/20 transition cursor-pointer"
              >
                {tText(t.checkPractice, user.language)}
              </button>
              {practiceSubmitted && (
                <button
                  type="button"
                  onClick={handleRetryPractice}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 text-sm font-bold transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{tText(t.retryPractice, user.language)}</span>
                </button>
              )}
              {!isTrialRestricted && (
                <button
                  type="button"
                  disabled={generatingExercises}
                  onClick={handleGenerateAiPractice}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-bold shadow-sm transition cursor-pointer"
                >
                  {generatingExercises ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-orange-200" />
                  )}
                  <span>
                    {generatingExercises
                      ? tText(t.generatingExercises, user.language)
                      : tText(t.generateExercisesBtn, user.language)}
                  </span>
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Domain Grid View (10 Thematic Fields per Level)
  return (
    <div className="space-y-6 screen-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-300">
            <BookMarked className="w-4 h-4" />
            <span>{tText(t.fieldsCountLabel, user.language)}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            {tText(t.subtitle, user.language)}
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-teal-100 dark:border-slate-700 shadow-2xs text-xs font-mono-tabular font-bold text-slate-700 dark:text-slate-200 shrink-0 self-start md:self-auto">
          {effectiveLevel}: {completedInSelectedLevel}/{levelDomains.length}{" "}
          {tText(UI_STRINGS.dashboard.completedLabel, user.language)}
        </div>
      </div>

      {!isTrialRestricted && (
        <div className="bg-white dark:bg-slate-800 border border-teal-100 dark:border-slate-700/80 rounded-3xl p-4 shadow-soft flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            value={genTopic}
            onChange={(e) => setGenTopic(e.target.value)}
            placeholder={tText(t.domainTopicPlaceholder, user.language)}
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            type="button"
            disabled={generatingDomain}
            onClick={handleGenerateDomain}
            className="px-4 py-2.5 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {generatingDomain ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-orange-300" />
            )}
            <span>
              {generatingDomain
                ? tText(t.generatingDomain, user.language)
                : `${tText(t.generateDomainBtn, user.language)} (${effectiveLevel})`}
            </span>
          </button>
        </div>
      )}

      {genError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200">
          {genError}
        </div>
      )}

      {isTrialRestricted && onRequestUnlock && (
        <TrialExclusiveBanner
          language={user.language}
          title={tText(UI_STRINGS.trial.bannerTitle, user.language)}
          description={tText(UI_STRINGS.trial.bannerDesc, user.language)}
          onRequestUnlock={onRequestUnlock}
        />
      )}

      {/* Level Switcher + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CEFR_LEVELS.map((lvl) => {
            const active = effectiveLevel === lvl.code;
            return (
              <button
                key={lvl.code}
                type="button"
                onClick={() => setSelectedLevel(lvl.code)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? "bg-teal-600 text-white shadow-sm shadow-teal-600/20"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-teal-500"
                }`}
              >
                <span>{lvl.code}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={tText(t.searchPlaceholder, user.language)}
            className="w-full ps-10 pe-4 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* 10 Thematic Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredDomains.map((domain) => {
          const locked = isDomainLocked(domain);
          const score = scoresMap[domain.id];
          const isGenerated = domain.id.startsWith("vocab-ai-");
          return (
            <div
              key={domain.id}
              role="button"
              tabIndex={0}
              onClick={() => handleOpenDomain(domain)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenDomain(domain);
                }
              }}
              className={`p-5 rounded-3xl border text-start transition-all flex flex-col justify-between gap-4 cursor-pointer group ${
                locked
                  ? "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70 opacity-85 hover:border-amber-400"
                  : "bg-white dark:bg-slate-800 border-teal-100/90 dark:border-slate-700/80 shadow-soft hover:shadow-md hover:border-teal-500"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-mono-tabular font-extrabold">
                    {domain.level} Â· #{domain.numberInLevel}
                  </span>

                  {locked ? (
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  ) : isTrialRestricted ? (
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                      {tText(UI_STRINGS.trial.freeTag, user.language)}
                    </span>
                  ) : (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {isGenerated && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteGeneratedDomain(domain.id);
                          }}
                          title={tText(UI_STRINGS.grammar.deleteGenerated, user.language)}
                          aria-label={tText(UI_STRINGS.grammar.deleteGenerated, user.language)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {score !== undefined && (
                        <span className="text-xs font-mono-tabular font-extrabold text-emerald-600 dark:text-emerald-400">
                          {score}%
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                    {tText(domain.title, user.language)}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {tText(domain.summary, user.language)}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <span>
                    {domain.words.length} {tText(t.wordsLabel, user.language)} Â·{" "}
                    {domain.phrases.length} {tText(t.phrasesLabel, user.language)}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full transition-all duration-500"
                    style={{ width: `${locked ? 0 : score ?? 0}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

