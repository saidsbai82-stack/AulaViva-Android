import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Headphones, Pause, Play, RotateCcw } from "lucide-react";
import {
  PLACEMENT_QUESTIONS,
  PLACEMENT_STAGES,
  computePlacementResult,
  type PlacementResult,
} from "../data/placementTest";
import { UI_STRINGS, tText } from "../i18n";
import type { CefrLevel, UiLanguage } from "../types";
import { speakSpanish, stopSpanishSpeech } from "../utils/speech";

interface PlacementTestProps {
  language: UiLanguage;
  onApplyLevel: (level: CefrLevel) => void;
  onBack: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export const PlacementTest: React.FC<PlacementTestProps> = ({
  language,
  onApplyLevel,
  onBack,
}) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<PlacementResult | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const isRtl = language === "ar";
  const tOnb = UI_STRINGS.onboarding;
  const tPl = UI_STRINGS.placement;
  const tList = UI_STRINGS.listening;

  const currentStage = PLACEMENT_STAGES[stageIdx];
  const stageQuestions = PLACEMENT_QUESTIONS.filter((q) => q.level === currentStage.level);
  const writtenQuestions = stageQuestions.filter((q) => q.skill !== "listening");
  const listeningQuestions = stageQuestions.filter((q) => q.skill === "listening");
  const answeredTotal = Object.keys(answers).length;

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

  const handleStageChange = (nextIdx: number) => {
    stopAllAudio();
    setDuration(0);
    setStageIdx(nextIdx);
  };

  const handlePlayToggle = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        void audioRef.current.play().then(
          () => setIsPlaying(true),
          () => {
            speakSpanish(currentStage.audioClip.fallbackText, {
              rate: 0.95,
              onStart: () => setIsPlaying(true),
              onEnd: () => setIsPlaying(false),
              onError: () => setIsPlaying(false),
            });
          }
        );
      }
      return;
    }
    if (isPlaying) {
      stopSpanishSpeech();
      setIsPlaying(false);
    } else {
      speakSpanish(currentStage.audioClip.fallbackText, {
        rate: 0.95,
        onStart: () => setIsPlaying(true),
        onEnd: () => setIsPlaying(false),
        onError: () => setIsPlaying(false),
      });
    }
  };

  const handleRestartAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      void audioRef.current.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
    }
  };

  const handleCalculate = () => {
    stopAllAudio();
    setResult(computePlacementResult(answers));
  };

  const handleRetake = () => {
    stopAllAudio();
    setAnswers({});
    setResult(null);
    setStageIdx(0);
    setDuration(0);
  };

  const progressPct = Math.round((answeredTotal / PLACEMENT_QUESTIONS.length) * 100);
  const audioProgressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-700 pb-4">
        <div>
          <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {tText(tOnb.placementTitle, language)}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {tText(tPl.subtitle, language)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            stopAllAudio();
            onBack();
          }}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {tText(tOnb.placementBack, language)}
        </button>
      </div>

      {result ? (
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 space-y-5">
          <div className="p-6 rounded-3xl bg-aulaviva-gradient text-white text-center shadow-lg shadow-blue-600/20 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-100">
              {tText(tPl.recommendedLabel, language)}
            </div>
            <div className="w-20 h-20 mx-auto rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center font-display text-3xl sm:text-4xl font-extrabold">
              {result.recommendedLevel}
            </div>
            <div className="text-xs sm:text-sm text-blue-100 font-mono-tabular pt-1">
              {tText(tPl.totalScoreLabel, language)}: {result.totalScore}/{result.totalQuestions} ·{" "}
              {tText(tPl.listeningScoreLabel, language)}: {result.listeningScore}/{result.listeningTotal}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(["A1", "A2", "B1", "B2"] as const).map((lvl) => {
              const stat = result.byLevel[lvl];
              return (
                <div
                  key={lvl}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-center shadow-2xs"
                >
                  <div className="text-xs font-bold font-mono-tabular text-slate-500 dark:text-slate-400">
                    {lvl}
                  </div>
                  <div className="text-base font-extrabold font-mono-tabular text-[#2563EB] dark:text-blue-400 mt-0.5">
                    {stat.correct}/{stat.total}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => onApplyLevel(result.recommendedLevel)}
              className="flex-1 py-3.5 px-5 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-sm rounded-2xl shadow-lg shadow-orange-500/25 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {tText(tOnb.placementFinish, language)} ({result.recommendedLevel})
              </span>
            </button>
            <button
              type="button"
              onClick={handleRetake}
              className="py-3.5 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] text-slate-800 dark:text-white font-bold text-xs sm:text-sm rounded-2xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{tText(tPl.retakeBtn, language)}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Progress + 4 Progressive Stage Tabs (A1 -> A2 -> B1 -> B2) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
              <span>{tText(currentStage.title, language)}</span>
              <span>
                {tText(tPl.answeredLabel, language)}: {answeredTotal}/{PLACEMENT_QUESTIONS.length}
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-aulaviva-gradient rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-4 gap-2 pt-1">
              {PLACEMENT_STAGES.map((st, idx) => {
                const stQuestions = PLACEMENT_QUESTIONS.filter((q) => q.level === st.level);
                const stAnswered = stQuestions.filter((q) => answers[q.id] !== undefined).length;
                const active = idx === stageIdx;
                return (
                  <button
                    key={st.level}
                    type="button"
                    onClick={() => handleStageChange(idx)}
                    className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                      active
                        ? "bg-aulaviva-gradient text-white border-transparent shadow-md shadow-blue-600/20"
                        : "bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-blue-400"
                    }`}
                  >
                    <div className="text-xs font-extrabold font-mono-tabular">{st.level}</div>
                    <div
                      className={`text-[11px] font-mono-tabular ${
                        active ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {st.rangeLabel} · {stAnswered}/{stQuestions.length}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions List for Current Progressive Stage */}
          <div dir="ltr" className="space-y-3 max-h-[420px] overflow-y-auto pe-1">
            {writtenQuestions.map((pq) => (
              <div
                key={pq.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 space-y-2.5"
              >
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                  {pq.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pq.options.map((opt, oi) => {
                    const chosen = answers[pq.id] === oi;
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [pq.id]: oi }))}
                        className={`px-3.5 py-2.5 text-xs text-start font-semibold rounded-xl border transition-all cursor-pointer ${
                          chosen
                            ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                            : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Listening Comprehension Block for Current Stage */}
            <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 space-y-3">
              <div dir={isRtl ? "rtl" : "ltr"} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#2563EB] dark:text-blue-400">
                  <Headphones className="w-4 h-4 shrink-0" />
                  <span>
                    {tText(tPl.listeningBlockTitle, language)} · {currentStage.level}
                  </span>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {currentStage.audioClip.durationLabel}
                </span>
              </div>

              <p
                dir={isRtl ? "rtl" : "ltr"}
                className="text-xs text-slate-600 dark:text-slate-300"
              >
                {tText(tPl.listeningHint, language)}
              </p>

              <audio
                ref={audioRef}
                key={currentStage.audioClip.id}
                src={currentStage.audioClip.audioUrl}
                preload="metadata"
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                onEnded={() => setIsPlaying(false)}
                onPause={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
                className="hidden"
              />

              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="px-3.5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>
                    {isPlaying ? tText(tList.pauseAudio, language) : tText(tList.playAudio, language)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleRestartAudio}
                  aria-label={tText(tList.restartAudio, language)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#2563EB] shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold text-slate-800 dark:text-white truncate mb-1">
                    {currentStage.audioClip.title}
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-aulaviva-gradient transition-all"
                      style={{ width: `${audioProgressPct}%` }}
                    />
                  </div>
                </div>

                <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                  {formatSeconds(currentTime)}
                </span>
              </div>

              <div className="space-y-2.5">
                {listeningQuestions.map((lq) => (
                  <div
                    key={lq.id}
                    className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2"
                  >
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                      {lq.prompt}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {lq.options.map((opt, oi) => {
                        const chosen = answers[lq.id] === oi;
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [lq.id]: oi }))}
                            className={`px-3 py-2 text-xs text-start font-semibold rounded-xl border transition-all cursor-pointer ${
                              chosen
                                ? "bg-[#2563EB] text-white border-[#2563EB]"
                                : "bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            {tText(tPl.unansweredNote, language)}
          </p>

          {/* Navigation + Finish Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={stageIdx === 0}
                onClick={() => handleStageChange(stageIdx - 1)}
                className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 hover:border-[#2563EB] inline-flex items-center gap-1 cursor-pointer"
              >
                {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                <span>{tText(tPl.prevStage, language)}</span>
              </button>

              {stageIdx < PLACEMENT_STAGES.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleStageChange(stageIdx + 1)}
                  className="px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{tText(tPl.nextStage, language)}</span>
                  {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleCalculate}
              className="px-5 py-2.5 bg-aulaviva-gradient hover:opacity-95 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-blue-600/20 transition-all cursor-pointer"
            >
              {tText(tPl.calculateLevel, language)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
