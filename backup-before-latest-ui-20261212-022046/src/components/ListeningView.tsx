import { apiUrl } from "../utils/apiUrl";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  XCircle,
} from "lucide-react";
import { LISTENING_EXERCISES } from "../data/curriculum";
import { UI_STRINGS, tText } from "../i18n";
import { loadGeneratedContent, updateGeneratedContent } from "../services/generatedContent";
import { markDailyTaskBySection, recordActivity } from "../storage";
import type { CefrLevel, ListeningExercise, ListeningQuestion, UserProfile } from "../types";
import { formatAiErrorMessage } from "../utils/aiErrors";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { speakSpanish, stopSpanishSpeech } from "../utils/speech";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";

interface ListeningViewProps {
  user: UserProfile;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

function normalizeFillAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,!?;:¿¡"'«»()]/g, "")
    .replace(/\s+/g, " ");
}

function countWords(value: string): number {
  const trimmed = value.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function evaluateQuestion(
  q: ListeningQuestion,
  choiceAnswer: number | undefined,
  textAnswer: string | undefined
): boolean {
  const qType = q.type || "mcq";
  if (qType === "fill") {
    const userNorm = normalizeFillAnswer(textAnswer || "");
    if (!userNorm) return false;
    const candidates = [q.answer || "", ...(q.acceptedAnswers || [])]
      .map(normalizeFillAnswer)
      .filter(Boolean);
    return candidates.includes(userNorm);
  }
  return choiceAnswer !== undefined && choiceAnswer === q.correctIndex;
}

export const ListeningView: React.FC<ListeningViewProps> = ({
  user,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
}) => {
  const [generatedDrills, setGeneratedDrills] = useState<ListeningExercise[]>(() =>
    loadGeneratedContent(user.id).listeningDrills
  );
  const [extraQuestionsMap, setExtraQuestionsMap] = useState<Record<string, ListeningQuestion[]>>(
    () => loadGeneratedContent(user.id).extraListeningQuestions
  );
  const [levelFilter, setLevelFilter] = useState<"all" | "A1" | "A2" | "B1" | "B2">("all");
  const [selectedId, setSelectedId] = useState<string>(LISTENING_EXERCISES[0].id);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1.0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [showTranscript, setShowTranscript] = useState(false);
  const [choiceAnswers, setChoiceAnswers] = useState<Record<number, number>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [genTopic, setGenTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [genError, setGenError] = useState("");

  useEffect(() => {
    const saved = loadGeneratedContent(user.id);
    setGeneratedDrills(saved.listeningDrills);
    setExtraQuestionsMap(saved.extraListeningQuestions);
  }, [user.id]);

  const drills = useMemo(
    () => [...generatedDrills, ...LISTENING_EXERCISES],
    [generatedDrills]
  );

  const t = UI_STRINGS.listening;
  const freeTrialDrillIds = new Set<string>();
  (["A1", "A2", "B1", "B2"] as const).forEach((lvl) => {
    const first = LISTENING_EXERCISES.find((d) => d.level === lvl);
    if (first) freeTrialDrillIds.add(first.id);
  });
  const isDrillLocked = (d: ListeningExercise) =>
    isTrialRestricted && !freeTrialDrillIds.has(d.id);

  const filteredDrills =
    levelFilter === "all" ? drills : drills.filter((d) => d.level === levelFilter);
  const baseCurrent =
    filteredDrills.find((d) => d.id === selectedId && !isDrillLocked(d)) ||
    filteredDrills.find((d) => !isDrillLocked(d)) ||
    drills.find((d) => !isDrillLocked(d)) ||
    drills[0];

  const current: ListeningExercise = useMemo(
    () => ({
      ...baseCurrent,
      questions: [...baseCurrent.questions, ...(extraQuestionsMap[baseCurrent.id] || [])],
    }),
    [baseCurrent, extraQuestionsMap]
  );

  const stopAllAudio = () => {
    stopSpanishSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  };

  useEffect(() => {
    return () => {
      stopSpanishSpeech();
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed, current.id]);

  const handleSelectDrill = (id: string) => {
    const target = drills.find((d) => d.id === id);
    if (target && isDrillLocked(target)) {
      onRequestUnlock?.();
      return;
    }
    stopAllAudio();
    setDuration(0);
    setSelectedId(id);
    setChoiceAnswers({});
    setFillAnswers({});
    setSubmitted(false);
    setShowTranscript(false);
  };

  const handleSelectLevelFilter = (nextFilter: "all" | "A1" | "A2" | "B1" | "B2") => {
    setLevelFilter(nextFilter);
    const nextList = nextFilter === "all" ? drills : drills.filter((d) => d.level === nextFilter);
    const preferred = nextList.find((d) => !isDrillLocked(d));
    if (preferred && preferred.id !== selectedId && !nextList.some((d) => d.id === selectedId && !isDrillLocked(d))) {
      handleSelectDrill(preferred.id);
    }
  };

  const handlePlayToggle = () => {
    if (current.audioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.playbackRate = speed;
        void audioRef.current.play().then(
          () => setIsPlaying(true),
          () => setIsPlaying(false)
        );
      }
      return;
    }

    if (isPlaying) {
      stopSpanishSpeech();
      setIsPlaying(false);
    } else {
      speakSpanish(current.transcript, {
        rate: speed === 1 ? 0.95 : speed,
        onStart: () => setIsPlaying(true),
        onEnd: () => setIsPlaying(false),
        onError: () => setIsPlaying(false),
      });
    }
  };

  const handleRestartAudio = () => {
    if (current.audioUrl && audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      audioRef.current.playbackRate = speed;
      void audioRef.current.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
    }
  };

  const handleSeek = (nextTime: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const handleJumpSeconds = (delta: number) => {
    if (!audioRef.current) return;
    const maxTime = duration || audioRef.current.duration || 0;
    const target = Math.max(0, Math.min(maxTime, audioRef.current.currentTime + delta));
    handleSeek(target);
  };

  const handleGenerateDrill = async () => {
    const targetLevel: CefrLevel = levelFilter === "all" ? user.level : levelFilter;
    stopAllAudio();
    setGenerating(true);
    setGenError("");
    try {
      const res = await fetch(apiUrl("/api/gemini/generate-listening"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          userLevel: targetLevel,
          uiLanguage: user.language,
          topic: genTopic.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate listening drill.");

      const nextDrill: ListeningExercise = {
        id: `list-ai-${Date.now()}`,
        level: targetLevel,
        title: data.title,
        context: data.contextUiLang || "",
        durationLabel: "0:45",
        transcript: data.transcript,
        questions: (data.questions || []).map((q: ListeningQuestion) => ({
          ...q,
          type: q.type || "mcq",
        })),
      };
      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        listeningDrills: [nextDrill, ...prev.listeningDrills],
      }));
      setGeneratedDrills(nextSaved.listeningDrills);
      setGenTopic("");
      setDuration(0);
      setSelectedId(nextDrill.id);
      setChoiceAnswers({});
      setFillAnswers({});
      setSubmitted(false);
      setShowTranscript(false);
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteGeneratedDrill = (drillId: string) => {
    stopAllAudio();
    const nextSaved = updateGeneratedContent(user.id, (prev) => {
      const nextExtra = { ...prev.extraListeningQuestions };
      delete nextExtra[drillId];
      return {
        ...prev,
        listeningDrills: prev.listeningDrills.filter((d) => d.id !== drillId),
        extraListeningQuestions: nextExtra,
      };
    });
    setGeneratedDrills(nextSaved.listeningDrills);
    setExtraQuestionsMap(nextSaved.extraListeningQuestions);
    if (selectedId === drillId) {
      setSelectedId(LISTENING_EXERCISES[0].id);
      setChoiceAnswers({});
      setFillAnswers({});
      setSubmitted(false);
    }
  };

  const handleGenerateExtraQuestions = async () => {
    setGeneratingQuestions(true);
    setGenError("");
    try {
      const res = await fetch(apiUrl("/api/gemini/generate-listening-questions"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          title: current.title,
          transcript: current.transcript,
          userLevel: current.level,
          uiLanguage: user.language,
          existingQuestions: current.questions.map((q) => q.question),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate extra listening questions.");

      const rawQuestions = Array.isArray(data.questions) ? data.questions : [];
      if (rawQuestions.length === 0) {
        throw new Error("No questions returned. Please try again.");
      }
      const formatted: ListeningQuestion[] = rawQuestions.map((q: ListeningQuestion) => ({
        ...q,
        type: q.type || "mcq",
      }));
      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        extraListeningQuestions: {
          ...prev.extraListeningQuestions,
          [current.id]: [...(prev.extraListeningQuestions[current.id] || []), ...formatted],
        },
      }));
      setExtraQuestionsMap(nextSaved.extraListeningQuestions);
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
    const correct = current.questions.filter((q, idx) =>
      evaluateQuestion(q, choiceAnswers[idx], fillAnswers[idx])
    ).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    const prevBest = user.stats.listeningScores[current.id] ?? 0;
    const nextStats = recordActivity(user.stats, {
      xpEarned: pct >= 60 ? 30 : 10,
      attempts: total,
      correct,
    });
    nextStats.listeningScores = {
      ...nextStats.listeningScores,
      [current.id]: Math.max(prevBest, pct),
    };

    let updated: UserProfile = { ...user, stats: nextStats };
    if (pct >= 60) updated = markDailyTaskBySection(updated, "listening");
    onUpdateUser(updated);
  };

  const handleRetry = () => {
    setChoiceAnswers({});
    setFillAnswers({});
    setSubmitted(false);
  };

  const scoreCount = current.questions.filter((q, i) =>
    evaluateQuestion(q, choiceAnswers[i], fillAnswers[i])
  ).length;

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-6 screen-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {tText(t.subtitle, user.language)}
          </p>
        </div>

        {!isTrialRestricted && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
            <input
              type="text"
              value={genTopic}
              onChange={(e) => setGenTopic(e.target.value)}
              placeholder={tText(t.topicPlaceholder, user.language)}
              className="px-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] sm:w-56"
            />
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateDrill}
              className="px-4 py-2.5 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {generating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 text-orange-300" />
              )}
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
            {
              id: "all" as const,
              label: tText(UI_STRINGS.grammar.allLevels, user.language),
            },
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
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Drill Selector */}
      <div className="flex items-stretch gap-3 overflow-x-auto pb-2 no-scrollbar">
        {filteredDrills.map((d) => {
          const locked = isDrillLocked(d);
          const active = !locked && d.id === current.id;
          const savedScore = user.stats.listeningScores[d.id];
          const isGenerated = d.id.startsWith("list-ai-");
          return (
            <div
              key={d.id}
              role="button"
              tabIndex={0}
              onClick={() => handleSelectDrill(d.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectDrill(d.id);
                }
              }}
              className={`min-w-[230px] max-w-[270px] p-4 rounded-2xl border text-start transition-all shrink-0 cursor-pointer ${
                active
                  ? "bg-blue-50/90 dark:bg-blue-950/40 border-[#2563EB] ring-1 ring-[#2563EB]/40 shadow-soft"
                  : locked
                  ? "bg-white/75 dark:bg-slate-800/65 border-slate-200/80 dark:border-slate-700/70 opacity-85 hover:border-amber-400"
                  : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700/80 hover:border-blue-400"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                  {d.level} · {d.durationLabel}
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
                      handleDeleteGeneratedDrill(d.id);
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
                {d.title}
              </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Audio Studio Card */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5 lg:sticky lg:top-20">
          <div>
            <div className="text-xs text-[#2563EB] dark:text-blue-400 font-mono-tabular font-bold">
              {current.level} · {current.durationLabel}
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white mt-1">
              {current.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              {tText(current.context, user.language)}
            </p>
          </div>

          {current.audioUrl && (
            <audio
              key={current.id}
              ref={audioRef}
              src={current.audioUrl}
              preload="metadata"
              onLoadedMetadata={(e) => {
                const el = e.currentTarget;
                setDuration(Number.isFinite(el.duration) ? el.duration : 0);
                el.playbackRate = speed;
              }}
              onTimeUpdate={(e) => {
                setCurrentTime(e.currentTarget.currentTime);
              }}
              onEnded={() => {
                setIsPlaying(false);
              }}
              onPause={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
            />
          )}

          {/* Audio Player Bar */}
          <div className="bg-aulaviva-gradient text-white rounded-3xl p-5 space-y-4 shadow-lg shadow-blue-600/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer shadow-md ${
                    isPlaying
                      ? "bg-rose-500 hover:bg-rose-600 text-white"
                      : "bg-orange-500 hover:bg-orange-400 text-white"
                  }`}
                >
                  {current.audioUrl ? (
                    isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )
                  ) : isPlaying ? (
                    <Square className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  <span>
                    {isPlaying
                      ? current.audioUrl
                        ? tText(t.pauseAudio, user.language)
                        : tText(t.stopAudio, user.language)
                      : tText(t.playAudio, user.language)}
                  </span>
                </button>

                {current.audioUrl && (
                  <button
                    type="button"
                    onClick={handleRestartAudio}
                    title={tText(t.restartAudio, user.language)}
                    aria-label={tText(t.restartAudio, user.language)}
                    className="p-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-xs text-blue-100 me-1">
                  {tText(t.speedLabel, user.language)}:
                </span>
                {[0.75, 1.0, 1.25].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSpeed(r)}
                    className={`px-2.5 py-1 text-xs font-mono-tabular font-bold rounded-xl transition-colors cursor-pointer ${
                      speed === r
                        ? "bg-white text-[#1E3A8A]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    {r === 1 ? "1.0x" : `${r}x`}
                  </button>
                ))}
              </div>
            </div>

            {current.audioUrl ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-blue-100">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleJumpSeconds(-5)}
                      className="px-2.5 py-0.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                    >
                      -5s
                    </button>
                    <button
                      type="button"
                      onClick={() => handleJumpSeconds(5)}
                      className="px-2.5 py-0.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                    >
                      +5s
                    </button>
                  </div>
                  <span dir="ltr">
                    {formatSeconds(currentTime)} /{" "}
                    {duration > 0 ? formatSeconds(duration) : current.durationLabel}
                  </span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 1}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => handleSeek(parseFloat(e.target.value))}
                  aria-label="Audio progress"
                  className="w-full accent-orange-400 cursor-pointer"
                />

                {/* Acoustic progress bars */}
                <div className="h-9 flex items-center gap-1 px-0.5" aria-hidden="true">
                  {Array.from({ length: 30 }).map((_, idx) => {
                    const barRatio = ((idx + 1) / 30) * 100;
                    const played = barRatio <= progressPct;
                    const h = ((idx * 17) % 22) + 8;
                    return (
                      <div
                        key={idx}
                        className={`flex-1 rounded-full transition-colors duration-150 ${
                          played ? "bg-orange-400" : "bg-white/30"
                        }`}
                        style={{ height: `${h}px` }}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="h-10 flex items-center gap-1.5 px-1" aria-hidden="true">
                {Array.from({ length: 28 }).map((_, idx) => {
                  const h = ((idx * 17) % 24) + 8;
                  return (
                    <div
                      key={idx}
                      className={`flex-1 rounded-full transition-all duration-200 ${
                        isPlaying ? "bg-orange-400" : "bg-white/30"
                      }`}
                      style={{
                        height: isPlaying ? `${((h + (idx % 3) * 6) % 32) + 8}px` : `${h}px`,
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Toggle Transcript */}
          <div>
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="text-xs font-bold text-[#2563EB] dark:text-blue-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              {showTranscript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>
                {showTranscript
                  ? tText(t.hideTranscript, user.language)
                  : tText(t.showTranscript, user.language)}
              </span>
            </button>

            {showTranscript && (
              <div
                dir="ltr"
                className="mt-3 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-2xl text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-line"
              >
                {current.transcript}
              </div>
            )}
          </div>
        </section>

        {/* Listening Comprehension Questions */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
              {tText(UI_STRINGS.reading.questionsTitle, user.language)}
            </h3>
            {submitted && (
              <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-sm font-mono-tabular font-bold text-[#2563EB] dark:text-blue-300">
                {scoreCount}/{current.questions.length}
              </span>
            )}
          </div>

          <div className="space-y-6">
            {current.questions.map((q, qi) => {
              const qType = q.type || "mcq";
              const chosen = choiceAnswers[qi];
              const fillValue = fillAnswers[qi] || "";
              const isCorrect = evaluateQuestion(q, chosen, fillValue);
              const wordCount = countWords(fillValue);
              const maxWords = q.maxWords ?? 3;
              const typeLabel =
                qType === "true_false"
                  ? tText(t.typeTrueFalse, user.language)
                  : qType === "fill"
                  ? tText(t.typeFill, user.language)
                  : tText(t.typeMcq, user.language);

              return (
                <div
                  key={qi}
                  className="space-y-2.5 pb-5 border-b border-slate-100 dark:border-slate-700/70 last:border-b-0 last:pb-0"
                >
                  <div className="text-xs text-slate-400 font-mono-tabular">
                    {qi + 1}/{current.questions.length} · {typeLabel}
                  </div>
                  <p dir="ltr" className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {qi + 1}. {q.question}
                  </p>

                  {qType === "true_false" && (
                    <div dir="ltr" className="grid grid-cols-2 gap-2.5">
                      {(q.options || ["Verdadero", "Falso"]).map((opt, oi) => {
                        const active = chosen === oi;
                        let stateStyle = active
                          ? "border-[#2563EB] bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] dark:text-blue-300 font-bold"
                          : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-[#2563EB]";

                        if (submitted) {
                          if (oi === q.correctIndex) {
                            stateStyle =
                              "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold";
                          } else if (active && oi !== q.correctIndex) {
                            stateStyle =
                              "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                          }
                        }

                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              if (!submitted) {
                                setChoiceAnswers((prev) => ({ ...prev, [qi]: oi }));
                              }
                            }}
                            className={`min-h-[44px] px-3.5 py-2.5 text-xs sm:text-sm rounded-2xl border text-center transition-colors cursor-pointer ${stateStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {qType === "mcq" && (
                    <div dir="ltr" className="space-y-2">
                      {(q.options || []).map((opt, oi) => {
                        const active = chosen === oi;
                        let stateStyle = active
                          ? "border-[#2563EB] bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] dark:text-blue-300 font-bold"
                          : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-[#2563EB]";

                        if (submitted) {
                          if (oi === q.correctIndex) {
                            stateStyle =
                              "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold";
                          } else if (active && oi !== q.correctIndex) {
                            stateStyle =
                              "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                          }
                        }

                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              if (!submitted) {
                                setChoiceAnswers((prev) => ({ ...prev, [qi]: oi }));
                              }
                            }}
                            className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-2xl border text-left transition-colors cursor-pointer ${stateStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {qType === "fill" && (
                    <div className="space-y-1.5">
                      <input
                        dir="ltr"
                        type="text"
                        disabled={submitted}
                        value={fillValue}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFillAnswers((prev) => ({ ...prev, [qi]: val }));
                        }}
                        placeholder={tText(t.fillPlaceholder, user.language)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-2xl border transition-colors focus:outline-none ${
                          submitted
                            ? isCorrect
                              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold"
                              : "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200"
                            : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                        }`}
                      />
                      {!submitted && wordCount > maxWords && (
                        <p className="text-xs text-amber-600 dark:text-amber-400">
                          {tText(t.maxWordsWarning, user.language)} ({wordCount}/{maxWords})
                        </p>
                      )}
                      {submitted && !isCorrect && q.answer && (
                        <p className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                          {tText(t.expectedAnswer, user.language)}{" "}
                          <span dir="ltr" className="font-mono-tabular">
                            {q.answer}
                          </span>
                        </p>
                      )}
                    </div>
                  )}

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

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 py-3.5 px-4 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-display font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
              >
                {tText(UI_STRINGS.reading.submitQuiz, user.language)}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                className="flex-1 py-3.5 px-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-display font-bold rounded-2xl transition-colors cursor-pointer"
              >
                {tText(t.retryQuiz, user.language)}
              </button>
            )}
            {!isTrialRestricted && (
              <button
                type="button"
                disabled={generatingQuestions}
                onClick={handleGenerateExtraQuestions}
                className="py-3.5 px-4 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 text-[#2563EB] dark:text-blue-300 text-xs sm:text-sm font-bold rounded-2xl transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-60"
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
