import React, { useState } from "react";
import {
  CheckCircle2,
  Cloud,
  Compass,
  Globe,
  Headphones,
  KeyRound,
  Loader2,
  Sparkles,
  Video,
} from "lucide-react";
import { LANGUAGE_OPTIONS, UI_STRINGS, tText } from "../i18n";
import type { CefrLevel, UiLanguage } from "../types";
import { BrandCrest } from "./BrandCrest";
import { PlacementTest } from "./PlacementTest";

interface OnboardingViewProps {
  initialLanguage: UiLanguage;
  preferredLevel?: CefrLevel | null;
  onSelectPreferredLevel: (level: CefrLevel) => void;
  onQuickTrial: (language: UiLanguage) => void;
  onGoogleSignIn: () => Promise<void>;
  googleLoading?: boolean;
  googleError?: string;
  onPreviewLanguageChange: (lang: UiLanguage) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  initialLanguage,
  preferredLevel = null,
  onSelectPreferredLevel,
  onQuickTrial,
  onGoogleSignIn,
  googleLoading = false,
  googleError = "",
  onPreviewLanguageChange,
}) => {
  const [mode, setMode] = useState<"auth" | "placement">("auth");
  const [language, setLanguage] = useState<UiLanguage>(initialLanguage);

  const isRtl = language === "ar";
  const t = UI_STRINGS.onboarding;

  const handleLangSelect = (lang: UiLanguage) => {
    setLanguage(lang);
    onPreviewLanguageChange(lang);
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gradient-to-b from-[#E5F2FF] via-[#F4F9FF] to-[#E8FAF3] dark:from-[#0B1220] dark:via-[#0F172A] dark:to-[#0B1822] flex flex-col justify-between p-4 sm:p-6 lg:p-10 transition-colors duration-300"
    >
      {/* Top Header */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 pb-6">
        <div className="flex items-center gap-2.5">
          <BrandCrest className="w-10 h-10" />
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
              Aula<span className="text-aulaviva-gradient">Viva</span>
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Español A1 – B2
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs">
          <Globe className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0" />
          <label className="sr-only" htmlFor="quick-lang-select">
            {tText(t.languageLabel, language)}
          </label>
          <select
            id="quick-lang-select"
            value={language}
            onChange={(e) => handleLangSelect(e.target.value as UiLanguage)}
            className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option
                key={opt.code}
                value={opt.code}
                className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                {opt.code.toUpperCase()} · {opt.native}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl mx-auto my-auto screen-enter">
        {mode === "placement" ? (
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 sm:p-8">
            <PlacementTest
              language={language}
              onApplyLevel={(lvl) => {
                onSelectPreferredLevel(lvl);
                setMode("auth");
              }}
              onBack={() => setMode("auth")}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Showcase Card: Professional Cobalt & Amber Architectural Illustration */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-start">
              <div className="w-full max-w-md mx-auto lg:mx-0 rounded-3xl bg-aulaviva-gradient p-6 shadow-xl shadow-blue-900/20 relative overflow-hidden flex flex-col justify-between text-white aspect-[1.2/1]">
                <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-amber-400/20 blur-xl" />
                <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-emerald-400/20 blur-xl" />

                <div dir="ltr" className="relative z-10 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold flex items-center gap-1.5 border border-white/20">
                    ¡Hola! ¿Qué tal?
                  </span>
                  <span className="px-2.5 py-1 rounded-xl bg-aulaviva-amber text-slate-950 text-xs font-extrabold shadow-md">
                    A1 → B2
                  </span>
                </div>

                <div className="relative z-10 my-2 flex justify-center animate-float">
                  <svg viewBox="0 0 280 145" className="w-full h-36 sm:h-40 drop-shadow-md">
                    <circle cx="222" cy="36" r="22" fill="#F59E0B" />
                    <circle cx="222" cy="36" r="29" fill="#FACC15" fillOpacity="0.25" />
                    <path
                      d="M46 44c0-7 6-12 13-12 5 0 9 3 11 7 2-1 4-1 6-1 6 0 11 5 11 11H46v-5z"
                      fill="#FFFFFF"
                      fillOpacity="0.85"
                    />
                    <rect
                      x="35"
                      y="65"
                      width="145"
                      height="68"
                      rx="14"
                      fill="#FFFFFF"
                      fillOpacity="0.16"
                      stroke="#FFFFFF"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                    />
                    <path d="M55 133V95c0-11 9-20 20-20s20 9 20 20v38" fill="#1E3A8A" fillOpacity="0.55" />
                    <path d="M115 133V95c0-11 9-20 20-20s20 9 20 20v38" fill="#1E3A8A" fillOpacity="0.55" />
                    <path d="M135 112c16-7 34-7 50 0v22c-16-7-34-7-50 0v-22z" fill="#FFFFFF" />
                    <path d="M185 112c16-7 34-7 50 0v22c-16-7-34-7-50 0v-22z" fill="#F1F5F9" />
                    <line x1="185" y1="112" x2="185" y2="134" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="192" y="64" width="54" height="32" rx="12" fill="#FFFFFF" />
                    <text
                      x="219"
                      y="85"
                      textAnchor="middle"
                      fill="#6D28D9"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="800"
                      fontSize="16"
                    >
                      ¡Ñ! ES
                    </text>
                  </svg>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[11px] text-blue-100 font-semibold">
                  <span className="flex items-center gap-1">
                    <Headphones className="w-3.5 h-3.5 text-orange-300" />
                    {tText(UI_STRINGS.nav.listening, language)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Video className="w-3.5 h-3.5 text-orange-300" />
                    {tText(UI_STRINGS.nav.videos, language)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-orange-300" />
                    126 {tText(UI_STRINGS.grammar.unitsAvailable, language)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 max-w-md mx-auto lg:mx-0">
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900 dark:text-white text-balance">
                  {language === "ar" ? (
                    <>
                      عِش الإسبانية،
                      <br />
                      <span className="text-aulaviva-gradient">وتعلّم كل يوم</span>
                    </>
                  ) : language === "en" ? (
                    <>
                      Live Spanish,
                      <br />
                      <span className="text-aulaviva-gradient">learn every day</span>
                    </>
                  ) : language === "fr" ? (
                    <>
                      Vivez l&apos;espagnol,
                      <br />
                      <span className="text-aulaviva-gradient">apprenez chaque jour</span>
                    </>
                  ) : (
                    <>
                      Vive el español,
                      <br />
                      <span className="text-aulaviva-gradient">aprende cada día</span>
                    </>
                  )}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tText(t.subheadline, language)}
                </p>
              </div>
            </div>

            {/* Right Interactive Auth Card (Google Sign-In with 1-time Code + Trial + Placement) */}
            <div className="lg:col-span-6">
              <div className="max-w-lg mx-auto bg-white dark:bg-slate-800 border border-blue-100/90 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 sm:p-8 space-y-5">
                {preferredLevel && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {tText(t.placementSavedNote, language).replace("{level}", preferredLevel)}
                    </span>
                  </div>
                )}

                <div className="space-y-3">
                  <button
                    type="button"
                    disabled={googleLoading}
                    onClick={() => void onGoogleSignIn()}
                    className="w-full py-4 px-5 rounded-2xl bg-aulaviva-gradient hover:opacity-95 text-white font-display font-extrabold text-sm shadow-xl shadow-blue-700/25 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {googleLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin text-white shrink-0" />
                    ) : (
                      <div className="w-7 h-7 rounded-xl bg-white flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="#4285F4"
                            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                          />
                        </svg>
                      </div>
                    )}
                    <span>
                      {googleLoading
                        ? tText(t.googleSigningIn, language)
                        : tText(t.googleSignInBtn, language)}
                    </span>
                    <Cloud className="w-4 h-4 text-amber-300 shrink-0" />
                  </button>

                  <div className="p-3.5 rounded-2xl bg-[#EEF5FF] dark:bg-blue-950/35 border border-blue-200/80 dark:border-blue-800/60 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <KeyRound className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
                    <span>{tText(t.googleSignInSub, language)}</span>
                  </div>

                  {googleError && (
                    <p className="text-xs font-semibold text-center text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl px-3 py-2">
                      {googleError}
                    </p>
                  )}
                </div>

                {/* Secondary Actions: 40-Question Placement Test + Quick Trial */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setMode("placement")}
                    className="p-3.5 rounded-2xl bg-[#EEF5FF] dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 text-start hover:border-[#1D4ED8] transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D4ED8] dark:text-sky-400">
                      <Compass className="w-4 h-4 shrink-0" />
                      <span>{tText(t.placementTitle, language)}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                      {tText(t.placementSub, language)}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickTrial(language)}
                    className="p-3.5 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-start hover:border-emerald-500 transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>{tText(t.trialTitle, language)}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                      {tText(t.trialSub, language)}
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full max-w-6xl mx-auto pt-6 text-center text-xs text-slate-400 dark:text-slate-500">
        AulaViva · A1 – B2
      </footer>
    </div>
  );
};
