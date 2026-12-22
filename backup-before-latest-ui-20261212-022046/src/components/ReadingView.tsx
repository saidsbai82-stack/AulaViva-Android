import { apiUrl } from "../utils/apiUrl";
import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Loader2, Lock, Sparkles, Trash2, XCircle } from "lucide-react";
import { READING_EXERCISES } from "../data/curriculum";
import { UI_STRINGS, tText } from "../i18n";
import { loadGeneratedContent, updateGeneratedContent } from "../services/generatedContent";
import { markDailyTaskBySection, recordActivity } from "../storage";
import type { CefrLevel, ReadingExercise, UserProfile } from "../types";
import { formatAiErrorMessage } from "../utils/aiErrors";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";

interface ReadingViewProps {
  user: UserProfile;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

const formatReadingCategory = (category?: string): string =>
  (category || "").replace(/\s*[·•-]\s*Tarea\s*\d+/gi, "").trim();

export const ReadingView: React.FC<ReadingViewProps> = ({
  user,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
}) => {
  const [generatedPassages, setGeneratedPassages] = useState<ReadingExercise[]>(() =>
    loadGeneratedContent(user.id).readingPassages
  );
  const [extraQuestionsMap, setExtraQuestionsMap] = useState<
    Record<string, ReadingExercise["questions"]>
  >(() => loadGeneratedContent(user.id).extraReadingQuestions);
  const [levelFilter, setLevelFilter] = useState<"all" | "A1" | "A2" | "B1" | "B2">("all");
  const [selectedId, setSelectedId] = useState<string>(READING_EXERCISES[0].id);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [genTopic, setGenTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [genError, setGenError] = useState("");

  useEffect(() => {
    const saved = loadGeneratedContent(user.id);
    setGeneratedPassages(saved.readingPassages);
    setExtraQuestionsMap(saved.extraReadingQuestions);
  }, [user.id]);

  const passages = useMemo(
    () => [...generatedPassages, ...READING_EXERCISES],
    [generatedPassages]
  );

  const t = UI_STRINGS.reading;
  const freeTrialPassageIds = new Set<string>();
  (["A1", "A2", "B1", "B2"] as const).forEach((lvl) => {
    const first = READING_EXERCISES.find((p) => p.level === lvl);
    if (first) freeTrialPassageIds.add(first.id);
  });
  const isPassageLocked = (p: ReadingExercise) =>
    isTrialRestricted && !freeTrialPassageIds.has(p.id);

  const filteredPassages =
    levelFilter === "all"
      ? passages
      : passages.filter((p) => p.level === levelFilter);
  const baseCurrent =
    filteredPassages.find((p) => p.id === selectedId && !isPassageLocked(p)) ||
    filteredPassages.find((p) => !isPassageLocked(p)) ||
    passages.find((p) => !isPassageLocked(p)) ||
    passages[0];

  const current: ReadingExercise = useMemo(
    () => ({
      ...baseCurrent,
      questions: [...baseCurrent.questions, ...(extraQuestionsMap[baseCurrent.id] || [])],
    }),
    [baseCurrent, extraQuestionsMap]
  );

  const handleSelectPassage = (id: string) => {
    const target = passages.find((p) => p.id === id);
    if (target && isPassageLocked(target)) {
      onRequestUnlock?.();
      return;
    }
    setSelectedId(id);
    setAnswers({});
    setSubmitted(false);
    setActiveWord(null);
  };

  const handleSelectLevelFilter = (nextFilter: "all" | "A1" | "A2" | "B1" | "B2") => {
    setLevelFilter(nextFilter);
    const nextList = nextFilter === "all" ? passages : passages.filter((p) => p.level === nextFilter);
    const preferred = nextList.find((p) => !isPassageLocked(p));
    if (preferred && preferred.id !== selectedId && !nextList.some((p) => p.id === selectedId && !isPassageLocked(p))) {
      handleSelectPassage(preferred.id);
    }
  };

  const handleGenerateReading = async () => {
    const targetLevel: CefrLevel = levelFilter === "all" ? user.level : levelFilter;
    setGenerating(true);
    setGenError("");
    try {
      const res = await fetch(apiUrl("/api/gemini/generate-reading"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          userLevel: targetLevel,
          uiLanguage: user.language,
          topic: genTopic.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate reading passage.");

      const newPassage: ReadingExercise = {
        id: `read-ai-${Date.now()}`,
        level: targetLevel,
        category: data.category || "Lectura",
        title: data.title,
        estimatedMinutes: data.estimatedMinutes || 5,
        text: data.text,
        glossary: data.glossary || [],
        questions: data.questions || [],
      };
      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        readingPassages: [newPassage, ...prev.readingPassages],
      }));
      setGeneratedPassages(nextSaved.readingPassages);
      setGenTopic("");
      setSelectedId(newPassage.id);
      setAnswers({});
      setSubmitted(false);
      setActiveWord(null);
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteGeneratedPassage = (passageId: string) => {
    const nextSaved = updateGeneratedContent(user.id, (prev) => {
      const nextExtra = { ...prev.extraReadingQuestions };
      delete nextExtra[passageId];
      return {
        ...prev,
        readingPassages: prev.readingPassages.filter((p) => p.id !== passageId),
        extraReadingQuestions: nextExtra,
      };
    });
    setGeneratedPassages(nextSaved.readingPassages);
    setExtraQuestionsMap(nextSaved.extraReadingQuestions);
    if (selectedId === passageId) {
      setSelectedId(READING_EXERCISES[0].id);
      setAnswers({});
      setSubmitted(false);
    }
  };

  const handleGenerateExtraQuestions = async () => {
    setGeneratingQuestions(true);
    setGenError("");
    try {
      const res = await fetch(apiUrl("/api/gemini/generate-reading-questions"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          title: current.title,
          text: current.text,
          userLevel: current.level,
          uiLanguage: user.language,
          existingQuestions: current.questions.map((q) => q.question),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate extra questions.");

      const newQuestions = Array.isArray(data.questions) ? data.questions : [];
      if (newQuestions.length === 0) {
        throw new Error("No questions returned. Please try again.");
      }
      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        extraReadingQuestions: {
          ...prev.extraReadingQuestions,
          [current.id]: [...(prev.extraReadingQuestions[current.id] || []), ...newQuestions],
        },
      }));
      setExtraQuestionsMap(nextSaved.extraReadingQuestions);
      setSubmitted(false);
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGeneratingQuestions(false);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const total = current.questions.length;
    const correct = current.questions.filter((q, idx) => answers[idx] === q.correctIndex).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    const prevBest = user.stats.readingScores[current.id] ?? 0;
    const nextStats = recordActivity(user.stats, {
      xpEarned: pct >= 60 ? 25 : 10,
      attempts: total,
      correct,
    });
    nextStats.readingScores = {
      ...nextStats.readingScores,
      [current.id]: Math.max(prevBest, pct),
    };

    let updated: UserProfile = { ...user, stats: nextStats };
    if (pct >= 60) updated = markDailyTaskBySection(updated, "reading");
    onUpdateUser(updated);
  };

  const scoreCount = current.questions.filter((q, i) => answers[i] === q.correctIndex).length;

  return (
    <div className="space-y-6 screen-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{tText(t.subtitle, user.language)}</p>
        </div>

        {!isTrialRestricted && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
            <input
              type="text"
              value={genTopic}
              onChange={(e) => setGenTopic(e.target.value)}
              placeholder={tText(t.topicPlaceholder, user.language)}
              className="px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] sm:w-56"
            />
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateReading}
              className="px-4 py-2.5 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-orange-300" />}
              <span>
                {generating
                  ? tText(t.generating, user.language)
                  : `${tText(t.generateBtn, user.language)} (${levelFilter === "all" ? user.level : levelFilter})`}
              </span>
            </button>
          </div>
        )}
      </div>

      {genError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200">
          {genError}
        </div>
      )}

      {/* Level Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "all" as const, label: tText(UI_STRINGS.grammar.allLevels, user.language) },
            { id: "A1" as const, label: "A1" },
            { id: "A2" as const, label: "A2" },
            { id: "B1" as const, label: "B1" },
            { id: "B2" as const, label: "B2" },
          ] as const
        ).map((tab) => {
          const active = levelFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectLevelFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                active
                  ? "bg-[#7C3AED] text-white shadow-xs"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#7C3AED]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Passage Selector Strip */}
      <div className="flex items-stretch gap-3 overflow-x-auto pb-2 no-scrollbar">
        {filteredPassages.map((p) => {
          const locked = isPassageLocked(p);
          const active = !locked && p.id === current.id;
          const savedScore = user.stats.readingScores[p.id];
          const isGenerated = p.id.startsWith("read-ai-");
          return (
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              onClick={() => handleSelectPassage(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectPassage(p.id);
                }
              }}
              className={`min-w-[230px] max-w-[270px] p-4 rounded-2xl border text-start transition-all shrink-0 cursor-pointer ${
                active
                  ? "bg-violet-50/90 dark:bg-violet-950/40 border-[#7C3AED] ring-1 ring-[#7C3AED]/40 shadow-soft"
                  : locked
                  ? "bg-white/75 dark:bg-slate-800/65 border-slate-200/80 dark:border-slate-700/70 opacity-85 hover:border-amber-400"
                  : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700/80 hover:border-violet-400"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                  {p.level}
                  {formatReadingCategory(p.category) ? ` · ${formatReadingCategory(p.category)}` : ""}
                </span>
                {locked ? (
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 shrink-0">
                    <Lock className="w-3.5 h-3.5" />
                  </span>
                ) : isTrialRestricted ? (
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    {tText(UI_STRINGS.trial.freeTag, user.language)}
                  </span>
                ) : isGenerated ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteGeneratedPassage(p.id);
                    }}
                    title={tText(UI_STRINGS.grammar.deleteGenerated, user.language)}
                    aria-label={tText(UI_STRINGS.grammar.deleteGenerated, user.language)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                ) : null}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1 truncate">{p.title}</div>
              {!locked && savedScore !== undefined && (
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-mono-tabular mt-1.5 font-bold">
                  {savedScore}%
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isTrialRestricted && onRequestUnlock && (
        <TrialExclusiveBanner
          language={user.language}
          title={tText(UI_STRINGS.trial.bannerTitle, user.language)}
          description={tText(UI_STRINGS.trial.bannerDesc, user.language)}
          onRequestUnlock={onRequestUnlock}
        />
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Reading Passage + Glossary */}
        <article className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700/70">
            <div>
              <div className="text-xs text-[#7C3AED] dark:text-violet-400 font-mono-tabular font-bold">
                {current.level}
                {formatReadingCategory(current.category) ? ` · ${formatReadingCategory(current.category)}` : ""}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {current.title}
              </h2>
            </div>
          </div>

          <div dir="ltr" className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
            {current.text}
          </div>

          {current.glossary.length > 0 && (
            <div className="pt-5 border-t border-slate-100 dark:border-slate-700/70 space-y-3">
              <h3 className="text-sm font-extrabold text-[#7C3AED] dark:text-violet-400">
                {tText(t.glossaryTitle, user.language)}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.glossary.map((item) => {
                  const selected = activeWord === item.word;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => setActiveWord(selected ? null : item.word)}
                      className={`p-3 rounded-2xl border text-start transition-all cursor-pointer ${
                        selected
                          ? "border-[#7C3AED] bg-violet-50/80 dark:bg-violet-950/40"
                          : "border-slate-200/80 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 hover:border-violet-400"
                      }`}
                    >
                      <div dir="ltr" className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.word}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        {tText(item.meaning, user.language)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </article>

        {/* Comprehension Questions */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
              {tText(t.questionsTitle, user.language)}
            </h3>
            {submitted && (
              <span className="px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 text-sm font-mono-tabular font-bold text-[#7C3AED] dark:text-violet-300">
                {scoreCount}/{current.questions.length}
              </span>
            )}
          </div>

          <div className="space-y-5">
            {current.questions.map((q, qi) => {
              const chosen = answers[qi];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div key={qi} className="space-y-2.5 pb-4 border-b border-slate-100 dark:border-slate-700/70 last:border-b-0 last:pb-0">
                  <p dir="ltr" className="text-sm font-bold text-slate-900 dark:text-white">
                    {qi + 1}. {q.question}
                  </p>
                  <div dir="ltr" className="space-y-2">
                    {q.options.map((opt, oi) => {
                      const active = chosen === oi;
                      let stateStyle = active
                        ? "border-[#2563EB] bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] dark:text-blue-300 font-bold"
                        : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-[#7C3AED]";

                      if (submitted) {
                        if (oi === q.correctIndex) {
                          stateStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold";
                        } else if (active && oi !== q.correctIndex) {
                          stateStyle = "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                        }
                      }

                      return (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => {
                            if (!submitted) {
                              setAnswers((prev) => ({ ...prev, [qi]: oi }));
                            }
                          }}
                          className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-2xl border text-left transition-colors cursor-pointer ${stateStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="text-xs flex items-start gap-2 pt-1 text-slate-600 dark:text-slate-300">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                      <span>{tText(q.explanation, user.language)}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 py-3.5 px-4 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-display font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
            >
              {tText(t.submitQuiz, user.language)}
            </button>
            {!isTrialRestricted && (
              <button
                type="button"
                disabled={generatingQuestions}
                onClick={handleGenerateExtraQuestions}
                className="py-3.5 px-4 bg-violet-50 dark:bg-violet-950/50 hover:bg-violet-100 dark:hover:bg-violet-900/50 border border-violet-200 dark:border-violet-800 text-[#7C3AED] dark:text-violet-300 text-xs sm:text-sm font-bold rounded-2xl transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                {generatingQuestions ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>
                  {generatingQuestions
                    ? tText(t.generatingQuestions, user.language)
                    : tText(t.generateQuestionsBtn, user.language)}
                </span>
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
