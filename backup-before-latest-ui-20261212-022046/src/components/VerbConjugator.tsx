import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Dumbbell,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { UI_STRINGS, tText } from "../i18n";
import type { UserProfile } from "../types";
import {
  conjugateSpanishVerb,
  MOOD_OPTIONS,
  TENSE_OPTIONS,
  type ConjugatedTenseResult,
  type ConjugationMood,
  type ConjugationTenseId,
  type VerbConjugationBundle,
} from "../utils/spanishConjugator";
import { speakSpanish } from "../utils/speech";

interface VerbConjugatorProps {
  user: UserProfile;
}

interface PracticePrompt {
  id: string;
  tenseTitle: string;
  mood: Exclude<ConjugationMood, "all">;
  pronoun: string;
  expected: string;
}

const QUICK_VERBS = [
  "ser",
  "estar",
  "ir",
  "tener",
  "hacer",
  "poder",
  "decir",
  "querer",
  "saber",
  "venir",
  "hablar",
  "comer",
  "vivir",
  "dormir",
  "pedir",
  "levantarse",
];

function speakVerbForm(formText: string): void {
  if (!formText || formText === "—") return;
  const firstVariant = formText.split(" / ")[0].trim();
  speakSpanish(firstVariant);
}

function normalizeQuizInput(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

function isQuizAnswerCorrect(userRaw: string, expectedRaw: string): boolean {
  const userNorm = normalizeQuizInput(userRaw);
  if (!userNorm) return false;
  const accepted = expectedRaw
    .split(" / ")
    .map((part) => normalizeQuizInput(part));
  return accepted.includes(userNorm);
}

function buildPracticePrompts(tenses: ConjugatedTenseResult[]): PracticePrompt[] {
  const pool: PracticePrompt[] = [];
  tenses.forEach((tense) => {
    tense.forms.forEach((f, idx) => {
      if (f.form && f.form !== "—") {
        pool.push({
          id: `${tense.id}-${idx}`,
          tenseTitle: tense.titleEs,
          mood: tense.mood,
          pronoun: f.pronoun,
          expected: f.form,
        });
      }
    });
  });

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(6, pool.length));
}

export const VerbConjugator: React.FC<VerbConjugatorProps> = ({ user }) => {
  const t = UI_STRINGS.conjugator;
  const isRtl = user.language === "ar";

  const [verbInput, setVerbInput] = useState("hablar");
  const [activeBundle, setActiveBundle] = useState<VerbConjugationBundle>(
    () => conjugateSpanishVerb("hablar")!
  );
  const [inputError, setInputError] = useState(false);

  const [selectedMood, setSelectedMood] = useState<ConjugationMood>("all");
  const [selectedTense, setSelectedTense] = useState<ConjugationTenseId>("all");

  const [practiceOpen, setPracticeOpen] = useState(false);
  const [practicePrompts, setPracticePrompts] = useState<PracticePrompt[]>([]);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [practiceChecked, setPracticeChecked] = useState(false);

  const availableTensesForMood = useMemo(() => {
    if (selectedMood === "all") return TENSE_OPTIONS;
    return TENSE_OPTIONS.filter((opt) => opt.mood === selectedMood);
  }, [selectedMood]);

  const visibleTenses = useMemo(() => {
    return activeBundle.tenses.filter((tense) => {
      if (selectedMood !== "all" && tense.mood !== selectedMood) return false;
      if (selectedTense !== "all" && tense.id !== selectedTense) return false;
      return true;
    });
  }, [activeBundle, selectedMood, selectedTense]);

  const groupedVisibleTenses = useMemo(() => {
    const moods: Array<{
      mood: Exclude<ConjugationMood, "all">;
      label: string;
      items: ConjugatedTenseResult[];
    }> = [
      {
        mood: "indicativo",
        label: tText(t.moodIndicativo, user.language),
        items: visibleTenses.filter((item) => item.mood === "indicativo"),
      },
      {
        mood: "subjuntivo",
        label: tText(t.moodSubjuntivo, user.language),
        items: visibleTenses.filter((item) => item.mood === "subjuntivo"),
      },
      {
        mood: "imperativo",
        label: tText(t.moodImperativo, user.language),
        items: visibleTenses.filter((item) => item.mood === "imperativo"),
      },
    ];
    return moods.filter((group) => group.items.length > 0);
  }, [visibleTenses, t.moodIndicativo, t.moodSubjuntivo, t.moodImperativo, user.language]);

  const applyVerb = (raw: string, showInvalidOnError = false) => {
    const parsed = conjugateSpanishVerb(raw);
    if (parsed) {
      setActiveBundle(parsed);
      setInputError(false);
      if (practiceOpen) {
        const nextFiltered = parsed.tenses.filter((tense) => {
          if (selectedMood !== "all" && tense.mood !== selectedMood) return false;
          if (selectedTense !== "all" && tense.id !== selectedTense) return false;
          return true;
        });
        setPracticePrompts(buildPracticePrompts(nextFiltered));
        setPracticeAnswers({});
        setPracticeChecked(false);
      }
      return true;
    }
    if (showInvalidOnError) {
      setInputError(true);
    }
    return false;
  };

  const handleVerbChange = (val: string) => {
    setVerbInput(val);
    setInputError(false);
    applyVerb(val, false);
  };

  const handleVerbSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyVerb(verbInput, true);
  };

  const handleQuickVerbClick = (verb: string) => {
    setVerbInput(verb);
    setInputError(false);
    applyVerb(verb, false);
  };

  const handleMoodSelect = (mood: ConjugationMood) => {
    setSelectedMood(mood);
    let nextTense = selectedTense;
    if (
      mood !== "all" &&
      selectedTense !== "all" &&
      !TENSE_OPTIONS.some((opt) => opt.id === selectedTense && opt.mood === mood)
    ) {
      nextTense = "all";
      setSelectedTense("all");
    }
    if (practiceOpen) {
      const nextFiltered = activeBundle.tenses.filter((tense) => {
        if (mood !== "all" && tense.mood !== mood) return false;
        if (nextTense !== "all" && tense.id !== nextTense) return false;
        return true;
      });
      setPracticePrompts(buildPracticePrompts(nextFiltered));
      setPracticeAnswers({});
      setPracticeChecked(false);
    }
  };

  const handleTenseChange = (tenseId: ConjugationTenseId) => {
    setSelectedTense(tenseId);
    let nextMood = selectedMood;
    if (tenseId !== "all") {
      const found = TENSE_OPTIONS.find((opt) => opt.id === tenseId);
      if (found && selectedMood !== "all" && selectedMood !== found.mood) {
        nextMood = found.mood;
        setSelectedMood(found.mood);
      }
    }
    if (practiceOpen) {
      const nextFiltered = activeBundle.tenses.filter((tense) => {
        if (nextMood !== "all" && tense.mood !== nextMood) return false;
        if (tenseId !== "all" && tense.id !== tenseId) return false;
        return true;
      });
      setPracticePrompts(buildPracticePrompts(nextFiltered));
      setPracticeAnswers({});
      setPracticeChecked(false);
    }
  };

  const togglePractice = () => {
    if (practiceOpen) {
      setPracticeOpen(false);
      return;
    }
    setPracticePrompts(buildPracticePrompts(visibleTenses));
    setPracticeAnswers({});
    setPracticeChecked(false);
    setPracticeOpen(true);
  };

  const regeneratePractice = () => {
    setPracticePrompts(buildPracticePrompts(visibleTenses));
    setPracticeAnswers({});
    setPracticeChecked(false);
  };

  const practiceCorrectCount = practiceChecked
    ? practicePrompts.filter((p) => isQuizAnswerCorrect(practiceAnswers[p.id] || "", p.expected)).length
    : 0;

  const getMoodButtonLabel = (id: ConjugationMood): string => {
    if (id === "all") return tText(t.allMoods, user.language);
    if (id === "indicativo") return "Indicativo";
    if (id === "subjuntivo") return "Subjuntivo";
    return "Imperativo";
  };

  return (
    <div className="space-y-6 screen-enter">
      {/* Search + Mode & Tense Controls */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {tText(t.subtitle, user.language)}
          </p>
        </div>

        {/* Verb Search Form */}
        <form onSubmit={handleVerbSubmit} className="space-y-2">
          <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
            {tText(t.verbInputLabel, user.language)}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                dir="ltr"
                value={verbInput}
                onChange={(e) => handleVerbChange(e.target.value)}
                placeholder={tText(t.verbPlaceholder, user.language)}
                className="w-full ps-10 pe-4 py-3 text-sm sm:text-base font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-orange-300" />
              <span>{tText(t.conjugateBtn, user.language)}</span>
            </button>
          </div>
          {inputError && (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {tText(t.invalidVerb, user.language)}
            </p>
          )}
        </form>

        {/* Quick Common Verbs */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-500 dark:text-slate-400">
            {tText(t.quickVerbsLabel, user.language)}
          </span>
          <div dir="ltr" className="flex flex-wrap gap-1.5">
            {QUICK_VERBS.map((v) => {
              const isSelected = activeBundle.infinitive === v;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => handleQuickVerbClick(v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-[#2563EB] dark:hover:text-blue-300 border border-slate-200/70 dark:border-slate-700"
                  }`}
                >
                  {v}
                </button>
              );
            })}
          </div>
        </div>

        {/* El Modo & El Tiempo Selectors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 border-t border-slate-100 dark:border-slate-700/70">
          <div className="lg:col-span-7 space-y-2">
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
              {tText(t.moodLabel, user.language)}
            </label>
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700 rounded-2xl">
              {MOOD_OPTIONS.map((opt) => {
                const active = selectedMood === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleMoodSelect(opt.id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[#2563EB] text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {getMoodButtonLabel(opt.id)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="conjugator-tense-select"
                className="block text-xs font-bold text-slate-600 dark:text-slate-300"
              >
                {tText(t.tenseLabel, user.language)}
              </label>
              {selectedTense !== "all" && (
                <button
                  type="button"
                  onClick={() => handleTenseChange("all")}
                  className="text-[11px] font-bold text-[#2563EB] dark:text-blue-400 hover:underline cursor-pointer"
                >
                  {tText(t.allTenses, user.language)}
                </button>
              )}
            </div>
            <select
              id="conjugator-tense-select"
              dir={selectedTense === "all" && isRtl ? "rtl" : "ltr"}
              value={selectedTense}
              onChange={(e) => handleTenseChange(e.target.value as ConjugationTenseId)}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-bold bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer"
            >
              <option value="all">{tText(t.allTenses, user.language)}</option>
              {selectedMood === "all" ? (
                <>
                  <optgroup label="Indicativo">
                    {TENSE_OPTIONS.filter((o) => o.mood === "indicativo").map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.labelEs}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Subjuntivo">
                    {TENSE_OPTIONS.filter((o) => o.mood === "subjuntivo").map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.labelEs}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Imperativo">
                    {TENSE_OPTIONS.filter((o) => o.mood === "imperativo").map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.labelEs}
                      </option>
                    ))}
                  </optgroup>
                </>
              ) : (
                availableTensesForMood.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.labelEs}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Active Verb Overview & Non-Personal Forms */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h3
                dir="ltr"
                className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
              >
                {activeBundle.infinitive}
              </h3>
              <button
                type="button"
                onClick={() => speakSpanish(activeBundle.infinitive)}
                title={tText(t.listenPronunciation, user.language)}
                aria-label={tText(t.listenPronunciation, user.language)}
                className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 hover:bg-[#2563EB] hover:text-white transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <span
                dir="ltr"
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  activeBundle.isIrregularVerb
                    ? "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60"
                    : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
                }`}
              >
                {activeBundle.patternLabelEs}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] dark:bg-amber-400 inline-block" />
                {tText(t.irregularLegend, user.language)}
              </span>
              <span className="font-mono-tabular font-semibold">
                {visibleTenses.length} {tText(t.tensesShown, user.language)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={togglePractice}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              practiceOpen
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                : "bg-violet-50 dark:bg-violet-950/50 text-[#7C3AED] dark:text-violet-300 border border-violet-200 dark:border-violet-800/60 hover:bg-[#7C3AED] hover:text-white"
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>
              {practiceOpen
                ? tText(t.closePractice, user.language)
                : tText(t.practiceToggle, user.language)}
            </span>
          </button>
        </div>

        {/* Non-Personal Forms (Formas no personales) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              label: tText(t.infinitiveLabel, user.language),
              value: activeBundle.infinitive,
              isIrreg: false,
            },
            {
              label: tText(t.gerundLabel, user.language),
              value: activeBundle.gerund,
              isIrreg: false,
            },
            {
              label: tText(t.participleLabel, user.language),
              value: activeBundle.participle,
              isIrreg:
                activeBundle.participle !==
                `${activeBundle.baseVerb.slice(0, -2)}${
                  activeBundle.ending === "ar" ? "ado" : "ido"
                }`,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700"
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {item.label}
                </span>
                <span
                  dir="ltr"
                  className={`block text-sm sm:text-base font-extrabold truncate ${
                    item.isIrreg
                      ? "text-[#EA580C] dark:text-amber-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {item.value}
                </span>
              </div>
              <button
                type="button"
                onClick={() => speakVerbForm(item.value)}
                aria-label={item.value}
                className="p-2 rounded-xl text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors cursor-pointer shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Practice Mode OR Conjugation Tables */}
      {practiceOpen ? (
        <div className="bg-white dark:bg-slate-800 border border-violet-200 dark:border-violet-800/60 rounded-3xl shadow-soft p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700/70">
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                {tText(t.practiceToggle, user.language)} ·{" "}
                <span dir="ltr" className="text-[#7C3AED] dark:text-violet-400">
                  {activeBundle.infinitive}
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {tText(t.practicePrompt, user.language)}
              </p>
            </div>
            <button
              type="button"
              onClick={regeneratePractice}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 self-start cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{tText(t.newPracticeBtn, user.language)}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {practicePrompts.map((item) => {
              const userVal = practiceAnswers[item.id] || "";
              const isOk = practiceChecked && isQuizAnswerCorrect(userVal, item.expected);
              const isBad = practiceChecked && !isOk;
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border space-y-2.5 ${
                    isOk
                      ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700"
                      : isBad
                      ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-700"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <div dir="ltr" className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#2563EB] dark:text-blue-400">
                      {item.tenseTitle}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      {item.pronoun}
                    </span>
                  </div>
                  <input
                    type="text"
                    dir="ltr"
                    value={userVal}
                    onChange={(e) => {
                      setPracticeAnswers((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }));
                      if (practiceChecked) setPracticeChecked(false);
                    }}
                    placeholder={tText(t.practiceAnswerPlaceholder, user.language)}
                    className="w-full px-3.5 py-2.5 text-sm font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                  />
                  {practiceChecked && (
                    <div dir="ltr" className="flex items-center justify-between text-xs font-bold">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          isOk
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        {isOk ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0" />
                        )}
                        <span>{item.expected}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => speakVerbForm(item.expected)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#2563EB] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPracticeChecked(true)}
              className="px-5 py-2.5 bg-aulaviva-gradient text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 hover:opacity-95 transition-all cursor-pointer"
            >
              {tText(t.checkPracticeBtn, user.language)}
            </button>
            {practiceChecked && (
              <span className="font-mono-tabular text-sm font-extrabold text-slate-800 dark:text-slate-100">
                {practiceCorrectCount} / {practicePrompts.length}
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedVisibleTenses.map((group) => (
            <section key={group.mood} className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {group.label}
                </h3>
                <span className="font-mono-tabular text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {group.items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {group.items.map((tense) => (
                  <div
                    key={tense.id}
                    dir="ltr"
                    className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft overflow-hidden flex flex-col"
                  >
                    <div className="px-5 py-3.5 bg-slate-50/90 dark:bg-slate-900/70 border-b border-slate-100 dark:border-slate-700/80 flex items-center justify-between gap-2">
                      <h4 className="font-display text-sm sm:text-base font-extrabold text-[#2563EB] dark:text-blue-400">
                        {tense.titleEs}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/70 dark:border-slate-700">
                        {tense.mood}
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
                      {tense.forms.map((row) => {
                        const isDash = row.form === "—";
                        return (
                          <div
                            key={row.pronoun}
                            className="px-5 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                          >
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                              {row.pronoun}
                            </span>
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`text-sm font-bold text-right break-words ${
                                  isDash
                                    ? "text-slate-300 dark:text-slate-600"
                                    : row.isIrregular
                                    ? "text-[#EA580C] dark:text-amber-400"
                                    : "text-slate-900 dark:text-white"
                                }`}
                              >
                                {row.form}
                              </span>
                              {!isDash && (
                                <button
                                  type="button"
                                  onClick={() => speakVerbForm(row.form)}
                                  title={row.form}
                                  aria-label={row.form}
                                  className="p-1 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors cursor-pointer shrink-0"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
