import { apiUrl } from "../utils/apiUrl";
import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Loader2, Lock, Send, Sparkles, Trash2, Volume2 } from "lucide-react";
import { PRODUCTION_TASKS } from "../data/curriculum";
import { UI_STRINGS, tText } from "../i18n";
import { loadGeneratedContent, updateGeneratedContent } from "../services/generatedContent";
import { addProductionSubmission } from "../storage";
import type { CefrLevel, ProductionEvaluation, ProductionTask, UserProfile } from "../types";
import { formatAiErrorMessage } from "../utils/aiErrors";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { speakSpanish } from "../utils/speech";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";

interface ProductionViewProps {
  user: UserProfile;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

export const ProductionView: React.FC<ProductionViewProps> = ({
  user,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
}) => {
  const [generatedTasks, setGeneratedTasks] = useState<ProductionTask[]>(() =>
    loadGeneratedContent(user.id).productionTasks
  );
  const [filter, setFilter] = useState<"all" | "production" | "mediation">("all");
  const [levelFilter, setLevelFilter] = useState<"all" | "A1" | "A2" | "B1" | "B2">("all");
  const [selectedTask, setSelectedTask] = useState<ProductionTask>(PRODUCTION_TASKS[0]);
  const [responseText, setResponseText] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [latestEvaluation, setLatestEvaluation] = useState<ProductionEvaluation | null>(null);

  const [genType, setGenType] = useState<"production" | "mediation">("production");
  const [genTopic, setGenTopic] = useState("");
  const [generatingTask, setGeneratingTask] = useState(false);
  const [genError, setGenError] = useState("");

  useEffect(() => {
    setGeneratedTasks(loadGeneratedContent(user.id).productionTasks);
  }, [user.id]);

  const allTasks = useMemo(
    () => [...generatedTasks, ...PRODUCTION_TASKS],
    [generatedTasks]
  );

  const t = UI_STRINGS.production;

  const freeTrialTaskIds = new Set<string>();
  (["A1", "A2", "B1", "B2"] as const).forEach((lvl) => {
    const first = PRODUCTION_TASKS.find((task) => task.level === lvl);
    if (first) freeTrialTaskIds.add(first.id);
  });
  const isTaskLocked = (task: ProductionTask) =>
    isTrialRestricted && !freeTrialTaskIds.has(task.id);

  const filteredTasks = allTasks.filter((task) => {
    const matchesType = filter === "all" || task.type === filter;
    const matchesLevel = levelFilter === "all" || task.level === levelFilter;
    return matchesType && matchesLevel;
  });

  const activeTask =
    filteredTasks.find((task) => task.id === selectedTask.id && !isTaskLocked(task)) ||
    filteredTasks.find((task) => !isTaskLocked(task)) ||
    allTasks.find((task) => !isTaskLocked(task)) ||
    PRODUCTION_TASKS[0];

  const wordCount = responseText
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const handleSelectTask = (task: ProductionTask) => {
    if (isTaskLocked(task)) {
      onRequestUnlock?.();
      return;
    }
    setSelectedTask(task);
    setResponseText("");
    setLatestEvaluation(null);
    setErrorMsg("");
  };

  const handleSelectLevelFilter = (nextLevel: "all" | "A1" | "A2" | "B1" | "B2") => {
    setLevelFilter(nextLevel);
    const nextList = allTasks.filter((task) => {
      const matchesType = filter === "all" || task.type === filter;
      const matchesLevel = nextLevel === "all" || task.level === nextLevel;
      return matchesType && matchesLevel;
    });
    const preferred = nextList.find((task) => !isTaskLocked(task));
    if (preferred && !nextList.some((task) => task.id === selectedTask.id && !isTaskLocked(task))) {
      handleSelectTask(preferred);
    }
  };

  const handleSelectTypeFilter = (nextType: "all" | "production" | "mediation") => {
    setFilter(nextType);
    if (nextType === "production" || nextType === "mediation") {
      setGenType(nextType);
    }
    const nextList = allTasks.filter((task) => {
      const matchesType = nextType === "all" || task.type === nextType;
      const matchesLevel = levelFilter === "all" || task.level === levelFilter;
      return matchesType && matchesLevel;
    });
    const preferred = nextList.find((task) => !isTaskLocked(task));
    if (preferred && !nextList.some((task) => task.id === selectedTask.id && !isTaskLocked(task))) {
      handleSelectTask(preferred);
    }
  };

  const handleGenerateTask = async () => {
    const targetLevel: CefrLevel = levelFilter === "all" ? user.level : levelFilter;
    const targetType = filter === "all" ? genType : filter;
    setGeneratingTask(true);
    setGenError("");
    try {
      const res = await fetch(apiUrl("/api/gemini/generate-production"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          userLevel: targetLevel,
          taskType: targetType,
          topic: genTopic.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate task.");

      const newTask: ProductionTask = {
        id: `prod-ai-${Date.now()}`,
        level: targetLevel,
        type: targetType,
        title: String(data.title || genTopic.trim() || "Nueva tarea"),
        scenario: data.scenario || { ar: "", es: "", en: "", fr: "" },
        instructions: data.instructions || { ar: "", es: "", en: "", fr: "" },
        ...(targetType === "mediation" && typeof data.sourceText === "string" && data.sourceText.trim()
          ? { sourceText: data.sourceText.trim() }
          : {}),
        minWords: Number(data.minWords) || 80,
        maxWords: Number(data.maxWords) || 140,
        connectors: Array.isArray(data.connectors) ? data.connectors.map(String) : [],
        rubric: Array.isArray(data.rubric) ? data.rubric : [],
      };

      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        productionTasks: [newTask, ...prev.productionTasks],
      }));
      setGeneratedTasks(nextSaved.productionTasks);
      setGenTopic("");
      handleSelectTask(newTask);
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGeneratingTask(false);
    }
  };

  const handleDeleteGeneratedTask = (taskId: string) => {
    const nextSaved = updateGeneratedContent(user.id, (prev) => ({
      ...prev,
      productionTasks: prev.productionTasks.filter((t0) => t0.id !== taskId),
    }));
    setGeneratedTasks(nextSaved.productionTasks);
    if (selectedTask.id === taskId) {
      setSelectedTask(PRODUCTION_TASKS[0]);
      setResponseText("");
      setLatestEvaluation(null);
    }
  };

  const insertConnector = (connector: string) => {
    setResponseText((prev) => {
      const trimmed = prev.trimEnd();
      if (!trimmed) return `${connector} `;
      return `${trimmed} ${connector} `;
    });
  };

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (responseText.trim().length < 15) {
      setErrorMsg("Escribe al menos unas frases en español antes de enviar.");
      return;
    }

    setEvaluating(true);
    setErrorMsg("");
    try {
      const res = await fetch(apiUrl("/api/gemini/evaluate-production"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          taskTitle: activeTask.title,
          taskType: activeTask.type,
          promptText: tText(activeTask.instructions, user.language),
          sourceText: activeTask.sourceText,
          userResponse: responseText,
          uiLanguage: user.language,
          userLevel: activeTask.level,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Evaluation request failed.");

      const evaluation: ProductionEvaluation = {
        score: Number(data.score) || 0,
        estimatedCefr: data.estimatedCefr || activeTask.level,
        strengths: Array.isArray(data.strengths) ? data.strengths : [],
        improvements: Array.isArray(data.improvements) ? data.improvements : [],
        correctedText: data.correctedText || "",
        detailedFeedback: data.detailedFeedback || "",
      };

      setLatestEvaluation(evaluation);
      const updatedUser = addProductionSubmission(user, {
        id: `sub_${Date.now()}`,
        taskId: activeTask.id,
        taskTitle: activeTask.title,
        taskType: activeTask.type,
        response: responseText,
        evaluation,
        submittedAt: new Date().toISOString(),
      });
      onUpdateUser(updatedUser);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Evaluation failed.");
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-6 screen-enter">
      {/* Header + Type Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{tText(t.subtitle, user.language)}</p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl self-start">
          {(["all", "production", "mediation"] as const).map((tab) => {
            const label =
              tab === "all"
                ? tText(t.tabAll, user.language)
                : tab === "production"
                ? tText(t.tabProduction, user.language)
                : tText(t.tabMediation, user.language);
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleSelectTypeFilter(tab)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  filter === tab
                    ? "bg-white dark:bg-slate-700 text-orange-600 dark:text-orange-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {!isTrialRestricted && (
        <div className="bg-white dark:bg-slate-800 border border-orange-100 dark:border-slate-700/80 rounded-3xl p-4 shadow-soft flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {filter === "all" && (
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl shrink-0 self-start sm:self-auto">
              {(["production", "mediation"] as const).map((tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setGenType(tp)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    genType === tp
                      ? "bg-white dark:bg-slate-800 text-orange-600 dark:text-orange-400 shadow-2xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {tp === "production" ? tText(t.tabProduction, user.language) : tText(t.tabMediation, user.language)}
                </button>
              ))}
            </div>
          )}

          <input
            type="text"
            value={genTopic}
            onChange={(e) => setGenTopic(e.target.value)}
            placeholder={tText(t.topicPlaceholder, user.language)}
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />

          <button
            type="button"
            disabled={generatingTask}
            onClick={handleGenerateTask}
            className="px-4 py-2.5 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {generatingTask ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-orange-300" />
            )}
            <span>
              {generatingTask
                ? tText(t.generatingTask, user.language)
                : `${tText(t.generateTaskBtn, user.language)} (${levelFilter === "all" ? user.level : levelFilter})`}
            </span>
          </button>
        </div>
      )}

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
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                active
                  ? "bg-orange-500 text-white shadow-xs"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-orange-400"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Task Selector (Horizontal Scroll Strip) */}
      <div className="flex items-stretch gap-3 overflow-x-auto pb-2 no-scrollbar">
        {filteredTasks.map((task) => {
          const locked = isTaskLocked(task);
          const active = !locked && task.id === activeTask.id;
          const isGenerated = task.id.startsWith("prod-ai-");
          return (
            <div
              key={task.id}
              role="button"
              tabIndex={0}
              onClick={() => handleSelectTask(task)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectTask(task);
                }
              }}
              className={`min-w-[230px] max-w-[270px] p-4 rounded-2xl border text-start transition-all shrink-0 cursor-pointer ${
                active
                  ? "bg-orange-50/90 dark:bg-orange-950/40 border-orange-500 ring-1 ring-orange-400/50 shadow-soft"
                  : locked
                  ? "bg-white/75 dark:bg-slate-800/65 border-slate-200/80 dark:border-slate-700/70 opacity-85 hover:border-amber-400"
                  : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700/80 hover:border-orange-400"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                  {task.level} ·{" "}
                  {task.type === "mediation"
                    ? tText(t.tabMediation, user.language)
                    : tText(t.tabProduction, user.language)}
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
                      handleDeleteGeneratedTask(task.id);
                    }}
                    title={tText(UI_STRINGS.grammar.deleteGenerated, user.language)}
                    aria-label={tText(UI_STRINGS.grammar.deleteGenerated, user.language)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                ) : null}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1 truncate">
                {task.title}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular mt-1.5">
                {task.minWords}–{task.maxWords} {tText(t.wordsLabel, user.language)}
              </div>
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

      {/* Writing & Mediation Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Scenario, Source Text & Rubric */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5">
          <div>
            <div className="text-xs text-orange-600 dark:text-orange-400 font-mono-tabular font-bold">
              {activeTask.level} · {activeTask.minWords}–{activeTask.maxWords}{" "}
              {tText(t.wordsLabel, user.language)}
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white mt-1">{activeTask.title}</h2>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {tText(activeTask.scenario, user.language)}
          </p>

          <div className="p-4 bg-orange-50/80 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/50 rounded-2xl text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
            {tText(activeTask.instructions, user.language)}
          </div>

          {activeTask.sourceText && (
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-[#2563EB] dark:text-blue-400">
                {tText(t.sourceLabel, user.language)}
              </div>
              <div
                dir="ltr"
                className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-2xl text-sm leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-line"
              >
                {activeTask.sourceText}
              </div>
            </div>
          )}

          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-700/70">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              {tText(t.rubricLabel, user.language)}
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {activeTask.rubric.map((r, ri) => (
                <li key={ri} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                  <span>{tText(r, user.language)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right: Editor & AI Evaluation */}
        <section className="lg:col-span-7 space-y-5">
          <form onSubmit={handleEvaluate} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {tText(t.connectorsLabel, user.language)}
              </div>
              <div dir="ltr" className="flex flex-wrap gap-2">
                {activeTask.connectors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => insertConnector(c)}
                    className="px-2.5 py-1 text-xs font-bold bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-[#2563EB] dark:text-blue-300 rounded-xl border border-blue-200/80 dark:border-blue-800/60 transition-colors cursor-pointer"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="prod-textarea" className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {tText(t.yourTextLabel, user.language)}
                </label>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {wordCount} / {activeTask.minWords}–{activeTask.maxWords}{" "}
                  {tText(t.wordsLabel, user.language)}
                </span>
              </div>
              <textarea
                id="prod-textarea"
                dir="ltr"
                rows={8}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Escribe tu texto aquí en español..."
                className="w-full px-4 py-3 text-base bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] leading-relaxed"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-800 dark:text-rose-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={evaluating}
              className="px-6 py-3 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-sm font-display font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              {evaluating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>
                {evaluating ? tText(t.evaluating, user.language) : tText(t.evaluateBtn, user.language)}
              </span>
            </button>
          </form>

          {latestEvaluation && (
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700/70">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  CEFR: <span className="font-mono-tabular text-[#7C3AED] dark:text-violet-400">{latestEvaluation.estimatedCefr}</span>
                </div>
                <div className="text-2xl font-extrabold font-mono-tabular text-emerald-600 dark:text-emerald-400">
                  {latestEvaluation.score}/100
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {latestEvaluation.detailedFeedback}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-2">
                  <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                    {tText(t.strengthsLabel, user.language)}
                  </div>
                  <ul className="space-y-1 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    {latestEvaluation.strengths.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-orange-50/80 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/60 rounded-2xl space-y-2">
                  <div className="text-xs font-bold text-orange-700 dark:text-orange-400">
                    {tText(t.improvementsLabel, user.language)}
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    {latestEvaluation.improvements.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {tText(t.correctedLabel, user.language)}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakSpanish(latestEvaluation.correctedText)}
                    className="text-xs font-bold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{tText(UI_STRINGS.grammar.listenBtn, user.language)}</span>
                  </button>
                </div>
                <div
                  dir="ltr"
                  className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-2xl text-base leading-relaxed text-slate-900 dark:text-white"
                >
                  {latestEvaluation.correctedText}
                </div>
              </div>
            </div>
          )}

          {user.stats.productionSubmissions.length > 0 && (
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-3">
              <h3 className="font-display text-sm font-extrabold text-slate-900 dark:text-white">
                {tText(t.historyTitle, user.language)}
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-700/70">
                {user.stats.productionSubmissions.slice(0, 5).map((sub) => (
                  <div key={sub.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 dark:text-white truncate">{sub.taskTitle}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                        {sub.submittedAt.slice(0, 10)} · {sub.evaluation.estimatedCefr}
                      </div>
                    </div>
                    <span className="font-mono-tabular font-extrabold text-[#2563EB] dark:text-blue-400 shrink-0">
                      {sub.evaluation.score}/100
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
