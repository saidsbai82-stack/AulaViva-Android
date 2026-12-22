import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Check,
  CheckSquare,
  ChevronRight,
  Compass,
  FileText,
  Flame,
  Headphones,
  Languages,
  Lock,
  PenTool,
  Play,
  Plus,
  Sparkles,
  Square,
  Star,
  Trash2,
  Video,
  Zap,
} from "lucide-react";
import { GRAMMAR_LESSONS, LISTENING_EXERCISES, PRODUCTION_TASKS, READING_EXERCISES } from "../data/curriculum";
import { DICTIONARY_ENTRIES } from "../data/dictionary";
import { VOCABULARY_DOMAINS } from "../data/vocabulary";
import { CEFR_LEVELS, UI_STRINGS, tText } from "../i18n";
import { getLast7DateKeys, loadVocabularyScores } from "../storage";
import type { CefrLevel, DailyTask, NavSection, UserProfile } from "../types";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";

interface DashboardViewProps {
  user: UserProfile;
  isAdmin?: boolean;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
  onNavigate: (section: NavSection) => void;
  onSelectGrammarLevel: (level: CefrLevel) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  isAdmin = false,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
  onNavigate,
  onSelectGrammarLevel,
}) => {
  const [newTaskText, setNewTaskText] = useState("");
  const isRtl = user.language === "ar";
  const t = UI_STRINGS.dashboard;

  const vocabScores = loadVocabularyScores(user.id);
  const vocabCompleted = Object.values(vocabScores).filter((s) => s >= 60).length;

  const grammarCompleted = Object.keys(user.stats.grammarScores).length;
  const readingCompleted = Object.keys(user.stats.readingScores).length;
  const listeningCompleted = Object.keys(user.stats.listeningScores).length;
  const productionCompleted = new Set(user.stats.productionSubmissions.map((s) => s.taskId)).size;
  const videosCompleted = user.stats.videoAnalyses.length;

  const grammarPct = Math.min(100, Math.round((grammarCompleted / GRAMMAR_LESSONS.length) * 100));
  const vocabPct = Math.min(100, Math.round((vocabCompleted / VOCABULARY_DOMAINS.length) * 100));
  const readingPct = Math.min(100, Math.round((readingCompleted / READING_EXERCISES.length) * 100));
  const listeningPct = Math.min(100, Math.round((listeningCompleted / LISTENING_EXERCISES.length) * 100));
  const productionPct = Math.min(100, Math.round((productionCompleted / PRODUCTION_TASKS.length) * 100));
  const videosPct = Math.min(100, Math.round((videosCompleted / 3) * 100));

  const overallMastery = Math.round(
    (grammarPct + vocabPct + readingPct + listeningPct + productionPct + videosPct) / 6
  );
  const accuracy =
    user.stats.totalAttempts > 0
      ? Math.round((user.stats.totalCorrect / user.stats.totalAttempts) * 100)
      : 0;

  const completedTasksCount = user.dailyTasks.filter((dt) => dt.completed).length;
  const dailyGoalPct =
    user.dailyTasks.length > 0
      ? Math.round((completedTasksCount / user.dailyTasks.length) * 100)
      : 0;

  const currentLevelInfo = CEFR_LEVELS.find((l) => l.code === user.level) || CEFR_LEVELS[0];

  const nextUnit =
    GRAMMAR_LESSONS.find((l) => user.stats.grammarScores[l.id] === undefined && l.level === user.level) ||
    GRAMMAR_LESSONS.find((l) => user.stats.grammarScores[l.id] === undefined) ||
    GRAMMAR_LESSONS[0];
  const nextUnitNumberInLevel =
    GRAMMAR_LESSONS.filter((l) => l.level === nextUnit.level).findIndex(
      (l) => l.id === nextUnit.id
    ) + 1 || nextUnit.unitNumber;

  const toggleTask = (taskId: string) => {
    let xpDelta = 0;
    const nextTasks = user.dailyTasks.map((task) => {
      if (task.id !== taskId) return task;
      const nextDone = !task.completed;
      xpDelta = nextDone ? task.xp : -task.xp;
      return { ...task, completed: nextDone };
    });
    onUpdateUser({
      ...user,
      dailyTasks: nextTasks,
      stats: {
        ...user.stats,
        xp: Math.max(0, user.stats.xp + xpDelta),
      },
    });
  };

  const addCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    const task: DailyTask = {
      id: `custom_${Date.now()}`,
      title: trimmed,
      targetSection: "grammar",
      completed: false,
      xp: 20,
      isCustom: true,
    };
    onUpdateUser({
      ...user,
      dailyTasks: [...user.dailyTasks, task],
    });
    setNewTaskText("");
  };

  const removeCustomTask = (taskId: string) => {
    onUpdateUser({
      ...user,
      dailyTasks: user.dailyTasks.filter((dt) => dt.id !== taskId),
    });
  };

  const last7Keys = getLast7DateKeys();
  const maxDayCount = Math.max(
    4,
    ...last7Keys.map((k) => user.stats.weeklyActivity?.[k] || 0)
  );

  const skillCards: {
    section: NavSection;
    title: string;
    countText?: string;
    pct: number;
    icon: React.FC<{ className?: string }>;
    cardTint: string;
    iconBox: string;
    barClass: string;
  }[] = [
    {
      section: "grammar",
      title: tText(UI_STRINGS.nav.grammar, user.language),
      countText: isTrialRestricted
        ? tText(UI_STRINGS.trial.onePerLevelLabel, user.language)
        : `${grammarCompleted}/${GRAMMAR_LESSONS.length}`,
      pct: grammarPct,
      icon: Sparkles,
      cardTint: "bg-[#E0F2FE] dark:bg-slate-800 border-white dark:border-slate-700/80 shadow-[0_6px_0_#BAE6FD] dark:shadow-[0_6px_0_#020617]",
      iconBox: "bg-[#1D4ED8] text-white shadow-sm shadow-blue-700/25",
      barClass: "bg-[#1D4ED8]",
    },
    {
      section: "vocabulary",
      title: tText(UI_STRINGS.nav.vocabulary, user.language),
      countText: isTrialRestricted
        ? tText(UI_STRINGS.trial.onePerLevelLabel, user.language)
        : `${vocabCompleted}/${VOCABULARY_DOMAINS.length}`,
      pct: vocabPct,
      icon: BookMarked,
      cardTint: "bg-[#CCFBF1] dark:bg-slate-800 border-white dark:border-slate-700/80 shadow-[0_6px_0_#99F6E4] dark:shadow-[0_6px_0_#020617]",
      iconBox: "bg-teal-600 text-white shadow-sm shadow-teal-600/25",
      barClass: "bg-teal-600",
    },
    {
      section: "listening",
      title: tText(UI_STRINGS.nav.listening, user.language),
      countText: isTrialRestricted ? tText(UI_STRINGS.trial.onePerLevelLabel, user.language) : undefined,
      pct: listeningPct,
      icon: Headphones,
      cardTint: "bg-[#EDE9FE] dark:bg-slate-800 border-white dark:border-slate-700/80 shadow-[0_6px_0_#DDD6FE] dark:shadow-[0_6px_0_#020617]",
      iconBox: "bg-violet-600 text-white shadow-sm shadow-violet-600/25",
      barClass: "bg-violet-600",
    },
    {
      section: "reading",
      title: tText(UI_STRINGS.nav.reading, user.language),
      countText: isTrialRestricted ? tText(UI_STRINGS.trial.onePerLevelLabel, user.language) : undefined,
      pct: readingPct,
      icon: FileText,
      cardTint: "bg-[#DCFCE7] dark:bg-slate-800 border-white dark:border-slate-700/80 shadow-[0_6px_0_#BBF7D0] dark:shadow-[0_6px_0_#020617]",
      iconBox: "bg-emerald-500 text-white shadow-sm shadow-emerald-600/25",
      barClass: "bg-emerald-500",
    },
    {
      section: "production",
      title: tText(UI_STRINGS.nav.production, user.language),
      countText: isTrialRestricted ? tText(UI_STRINGS.trial.onePerLevelLabel, user.language) : undefined,
      pct: productionPct,
      icon: PenTool,
      cardTint: "bg-[#FFE4E6] dark:bg-slate-800 border-white dark:border-slate-700/80 shadow-[0_6px_0_#FECDD3] dark:shadow-[0_6px_0_#020617]",
      iconBox: "bg-orange-500 text-white shadow-sm shadow-orange-500/25",
      barClass: "bg-orange-500",
    },
    {
      section: "videos",
      title: tText(UI_STRINGS.nav.videos, user.language),
      countText: `${videosCompleted}`,
      pct: videosPct,
      icon: Video,
      cardTint: "bg-[#FEF3C7] dark:bg-slate-800 border-white dark:border-slate-700/80 shadow-[0_6px_0_#FDE68A] dark:shadow-[0_6px_0_#020617]",
      iconBox: "bg-sky-500 text-white shadow-sm shadow-sky-500/25",
      barClass: "bg-sky-500",
    },
  ];

  const taskIconStyle = (target: DailyTask["targetSection"]) => {
    switch (target) {
      case "grammar":
        return { icon: BookOpen, cls: "bg-[#1D4ED8] text-white" };
      case "vocabulary":
        return { icon: BookMarked, cls: "bg-teal-600 text-white" };
      case "reading":
        return { icon: FileText, cls: "bg-emerald-500 text-white" };
      case "listening":
        return { icon: Headphones, cls: "bg-violet-600 text-white" };
      case "production":
        return { icon: PenTool, cls: "bg-orange-500 text-white" };
      case "dictionary":
        return { icon: Languages, cls: "bg-amber-500 text-slate-950" };
      case "videos":
      default:
        return { icon: Video, cls: "bg-sky-500 text-white" };
    }
  };

  return (
    <div className="space-y-6 screen-enter">
      {isTrialRestricted && onRequestUnlock && (
        <TrialExclusiveBanner
          language={user.language}
          title={tText(UI_STRINGS.trial.bannerTitle, user.language)}
          description={tText(UI_STRINGS.trial.bannerDesc, user.language)}
          onRequestUnlock={onRequestUnlock}
        />
      )}
      {/* Top Row: Royal Cobalt Hero Card + Daily Goal & 7-Day Activity Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Royal Cobalt Hero Card (Inspired by Screenshot 3) */}
        <div className="lg:col-span-6 rounded-3xl bg-aulaviva-gradient text-white p-6 sm:p-7 shadow-[0_7px_0_#172554] relative overflow-hidden flex flex-col justify-between gap-5">
          <div className="absolute inset-0 pointer-events-none opacity-60 bg-[repeating-conic-gradient(from_0deg_at_85%_15%,rgba(255,255,255,0.07)_0deg_10deg,transparent_10deg_20deg)]" />
          <div className="absolute -end-10 -top-10 w-44 h-44 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />
          <div className="absolute -start-10 -bottom-10 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <p className="text-xs font-bold text-sky-200">
                {user.level} · {tText(currentLevelInfo.title, user.language)} · {user.dailyTasksDate}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight text-balance">
                {tText(t.welcome, user.language)}, {user.name}
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90 max-w-md leading-relaxed">
                {tText(t.subtitle, user.language)}
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-end gap-2">
              <div className="star-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-mono-tabular">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-400 animate-bob" />
                <span>{user.stats.streakDays} {tText(t.daysUnit, user.language)}</span>
              </div>
              <div className="star-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-mono-tabular">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400 animate-bob" />
                <span>{user.stats.xp} XP</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-2 space-y-3">
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-sky-200 uppercase tracking-wider">
                  {tText(UI_STRINGS.grammar.unitPrefix, user.language)} {nextUnitNumberInLevel} · {nextUnit.level}
                </div>
                <div dir="ltr" className="font-display text-sm sm:text-base font-extrabold text-white truncate mt-0.5 text-start">
                  {tText(nextUnit.subtitle, user.language)}
                </div>
              </div>
              <span className="text-xs font-mono-tabular font-bold text-amber-200 shrink-0">
                {overallMastery}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => onSelectGrammarLevel(user.level)}
              className="w-full py-3.5 px-5 rounded-2xl bg-aulaviva-amber hover:brightness-105 text-[#172554] font-display font-extrabold text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>{tText(t.continueLesson, user.language)}</span>
            </button>
          </div>
        </div>

        {/* Summary Card: Daily Progress Ring + 7-Day Study Activity */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-800 border border-blue-100/90 dark:border-slate-700/80 shadow-soft flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100 dark:text-slate-700"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-500 transition-all duration-700"
                    strokeDasharray={`${dailyGoalPct}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute font-display font-extrabold text-xs text-slate-900 dark:text-white font-mono-tabular">
                  {dailyGoalPct}%
                </span>
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {tText(t.dailyTasksTitle, user.language)}
                </span>
                <p className="font-display font-extrabold text-lg text-slate-900 dark:text-white font-mono-tabular">
                  {completedTasksCount}/{user.dailyTasks.length} {tText(t.completedLabel, user.language)}
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  {tText(t.overallMastery, user.language)}: {overallMastery}% · {tText(t.accuracyRate, user.language)}: {accuracy}%
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("listening")}
              className="px-3.5 py-2 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-700/60 text-amber-800 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-2 hover:border-amber-400 transition cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{tText(UI_STRINGS.nav.listening, user.language)}</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>

          {/* 7-Day Activity Bar Chart */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {tText(t.weeklyActivity, user.language)}
              </span>
              <span className="text-[#1D4ED8] dark:text-blue-400 font-bold font-mono-tabular">
                {user.stats.totalAttempts} {tText(t.exercisesUnit, user.language)}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-20">
              {last7Keys.map((dateKey, i) => {
                const count = user.stats.weeklyActivity?.[dateKey] || 0;
                const hPct = Math.max(16, Math.round((count / maxDayCount) * 100));
                const isToday = i === last7Keys.length - 1;
                const shortLabel = dateKey.slice(5);
                return (
                  <div key={dateKey} className="flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[10px] font-mono-tabular text-slate-400">{count}</span>
                    <div className="w-full max-w-[26px] rounded-t-lg overflow-hidden h-12 flex items-end bg-slate-100 dark:bg-slate-700/50">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          isToday
                            ? "bg-amber-500"
                            : count > 0
                            ? "bg-[#1D4ED8] dark:bg-sky-500"
                            : "bg-slate-200 dark:bg-slate-700"
                        }`}
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span
                      className={`text-[10px] font-bold font-mono-tabular ${
                        isToday ? "text-amber-600 dark:text-amber-400" : "text-slate-400"
                      }`}
                    >
                      {shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 5 Interactive Learning Areas (Clean Color-Coded Cards Inspired by Screenshots 3 & 4) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
            {tText(t.skillBreakdown, user.language)}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("grammar")}
            className="text-xs font-bold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
          >
            {tText(t.goToModule, user.language)}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {skillCards.map((card) => {
            const Icon = card.icon;
            const lockedCard = isTrialRestricted && card.section === "videos";
            return (
              <button
                key={card.section}
                type="button"
                onClick={() => {
                  if (lockedCard && onRequestUnlock) {
                    onRequestUnlock();
                    return;
                  }
                  onNavigate(card.section);
                }}
                className={`p-4 rounded-3xl border-2 hover:-translate-y-1 transition-all text-start flex flex-col justify-between gap-3 group cursor-pointer ${card.cardTint}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-12 h-12 rounded-2xl ${card.iconBox} flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:animate-wiggle transition`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {lockedCard ? (
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="text-xs font-mono-tabular font-bold text-slate-600 dark:text-slate-300">
                      {card.pct}%
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">
                    {card.title}
                  </h3>
                  {!lockedCard && card.countText && (
                    <p className="text-[11px] font-mono-tabular text-slate-400 mt-0.5">
                      {card.countText}
                    </p>
                  )}
                </div>

                <div className="w-full h-3.5 rounded-full bg-white/80 dark:bg-slate-700 shadow-[inset_0_-2px_0_#BFDBFE] dark:shadow-none overflow-hidden">
                  <div
                    className="h-full progress-candy rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${lockedCard ? 0 : card.pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dedicated 4-Language Dictionary Quick-Open Card */}
        <button
          type="button"
          onClick={() => onNavigate("dictionary")}
          className="w-full p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-50/90 via-white to-blue-50/70 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 border border-amber-200/80 dark:border-slate-700 hover:border-amber-400 shadow-soft transition-all flex items-center justify-between gap-4 text-start cursor-pointer group"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-sm shadow-amber-500/25 group-hover:scale-105 transition">
              <Languages className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {tText(UI_STRINGS.dictionary.title, user.language)}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {DICTIONARY_ENTRIES.length} {tText(UI_STRINGS.dictionary.entriesCount, user.language)} · ES · AR · EN · FR
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-extrabold shrink-0">
            <span>{tText(t.goToModule, user.language)}</span>
            {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </span>
        </button>
      </section>

      {/* Main Split: Daily Tasks Checklist (Screenshot 2 Style) + CEFR Learning Path (Screenshot 5 Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 bg-white dark:bg-slate-800 border border-blue-100/90 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                {tText(t.dailyTasksTitle, user.language)}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {tText(t.dailyTasksSub, user.language)}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-xs font-mono-tabular font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap shrink-0">
              {completedTasksCount}/{user.dailyTasks.length} {tText(t.completedLabel, user.language)}
            </span>
          </div>

          <div className="space-y-2.5">
            {user.dailyTasks.map((task) => {
              const meta = taskIconStyle(task.targetSection);
              const TaskIcon = meta.icon;
              return (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-2xl border transition-colors flex items-center justify-between gap-3 ${
                    task.completed
                      ? "bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200/80 dark:border-emerald-800/60"
                      : "bg-slate-50/90 dark:bg-slate-900/70 border-slate-200/70 dark:border-slate-700/80"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-label={tText(task.title, user.language)}
                      className="text-slate-400 hover:text-[#1D4ED8] dark:hover:text-sky-400 transition-colors shrink-0 cursor-pointer"
                    >
                      {task.completed ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>

                    <div className={`w-9 h-9 rounded-xl ${meta.cls} flex items-center justify-center shrink-0 shadow-2xs`}>
                      <TaskIcon className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <p
                        className={`text-xs sm:text-sm leading-snug truncate ${
                          task.completed
                            ? "line-through text-slate-400"
                            : "text-slate-900 dark:text-white font-bold"
                        }`}
                      >
                        {tText(task.title, user.language)}
                      </p>
                      <div className="w-full h-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            task.completed ? "w-full bg-emerald-500" : "w-0 bg-slate-300"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-xs font-mono-tabular font-extrabold px-2.5 py-1 rounded-xl ${
                        task.completed
                          ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"
                          : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                      }`}
                    >
                      +{task.xp} XP
                    </span>
                    {task.isCustom ? (
                      <button
                        type="button"
                        onClick={() => removeCustomTask(task.id)}
                        aria-label="Delete task"
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate(task.targetSection)}
                        className="px-2.5 py-1 text-xs font-bold text-[#1D4ED8] dark:text-sky-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {tText(t.goToModule, user.language)}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={addCustomTask} className="flex gap-2">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder={tText(t.addTaskPlaceholder, user.language)}
              className="flex-1 px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-aulaviva-gradient hover:opacity-95 text-white text-xs font-bold rounded-2xl shadow-md shadow-blue-700/20 transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{tText(t.addTaskBtn, user.language)}</span>
            </button>
          </form>
        </section>

        {/* CEFR Learning Path Panel (Inspired by Screenshot 5 — Clean Professional Roadmap) */}
        <section className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#DCEEFF] via-[#E8F4FF] to-[#E6F9F3] dark:from-[#0F1B33] dark:via-[#13223F] dark:to-[#0F242B] border border-blue-200/80 dark:border-slate-700/80 shadow-soft p-6 space-y-5 relative overflow-hidden">
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] dark:text-sky-400 uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                {tText(t.roadmapTitle, user.language)}
              </span>
              <h2 dir="ltr" className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                {tText(t.chooseLevelHeadline, user.language)}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {tText(t.roadmapSub, user.language)}
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-white/80 dark:bg-slate-800/80 flex items-center justify-center text-[#1D4ED8] dark:text-sky-400 shadow-2xs shrink-0">
              <Award className="w-5 h-5" />
            </div>
          </div>

          {/* Connected CEFR Stage Nodes */}
          <div className="relative z-10 space-y-3">
            {CEFR_LEVELS.filter((lvl) => isAdmin || lvl.code === user.level).map((lvl, idx, visibleLevels) => {
              const levelLessons = GRAMMAR_LESSONS.filter((u) => u.level === lvl.code);
              const doneInLevel = levelLessons.filter((u) => user.stats.grammarScores[u.id] !== undefined).length;
              const pct = levelLessons.length > 0 ? Math.round((doneInLevel / levelLessons.length) * 100) : 0;
              const isCurrent = lvl.code === user.level;
              const nodeAccents = [
                "bg-emerald-500 text-white",
                "bg-[#1D4ED8] text-white",
                "bg-violet-600 text-white",
                "bg-amber-500 text-slate-950",
              ];

              return (
                <div key={lvl.code} className="relative">
                  {idx < visibleLevels.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute start-7 top-14 w-0.5 h-5 border-s-2 border-dashed border-blue-400/50 dark:border-sky-500/40"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectGrammarLevel(lvl.code)}
                    className={`w-full p-4 rounded-2xl border text-start transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isCurrent
                        ? "bg-aulaviva-gradient border-transparent text-white shadow-lg shadow-blue-700/20"
                        : "bg-white/95 dark:bg-slate-800/95 border-white dark:border-slate-700 text-slate-900 dark:text-white hover:border-[#1D4ED8] shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-2xl font-mono-tabular text-sm font-extrabold flex items-center justify-center shrink-0 shadow-sm ${
                          isCurrent ? "bg-aulaviva-amber text-slate-950" : nodeAccents[idx % nodeAccents.length]
                        }`}
                      >
                        {lvl.code}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold truncate">
                            {tText(lvl.title, user.language)}
                          </span>
                          {pct === 100 && (
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                        </div>
                        <div
                          className={`text-xs font-mono-tabular mt-0.5 ${
                            isCurrent ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {isTrialRestricted
                            ? `1 ${tText(UI_STRINGS.grammar.unitPrefix, user.language)}`
                            : `${levelLessons.length} ${tText(UI_STRINGS.grammar.unitsAvailable, user.language)}`}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-mono-tabular font-extrabold ${
                          isCurrent
                            ? "bg-white/20 text-amber-200"
                            : "bg-amber-100/90 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                        }`}
                      >
                        {pct}%
                      </span>
                      {isRtl ? (
                        <ArrowLeft className={`w-4 h-4 shrink-0 ${isCurrent ? "text-amber-300" : "text-slate-400"}`} />
                      ) : (
                        <ArrowRight className={`w-4 h-4 shrink-0 ${isCurrent ? "text-amber-300" : "text-slate-400"}`} />
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
