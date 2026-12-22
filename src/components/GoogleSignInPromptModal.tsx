import React from "react";
import { Cloud, Loader2, Lock, X } from "lucide-react";
import { UI_STRINGS, tText } from "../i18n";
import type { UiLanguage } from "../types";

interface GoogleSignInPromptModalProps {
  language: UiLanguage;
  loading?: boolean;
  error?: string;
  onClose: () => void;
  onGoogleSignIn: () => Promise<void>;
}

export const GoogleSignInPromptModal: React.FC<GoogleSignInPromptModalProps> = ({
  language,
  loading = false,
  error = "",
  onClose,
  onGoogleSignIn,
}) => {
  const t = UI_STRINGS.trial;
  const onboarding = UI_STRINGS.onboarding;
  const isRtl = language === "ar";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-slate-800 border border-blue-100/90 dark:border-slate-700 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden screen-enter">
        <div className="bg-aulaviva-gradient px-6 py-5 text-white flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-aulaviva-amber text-slate-950 flex items-center justify-center shrink-0 shadow-md">
              <Lock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-extrabold leading-snug">
                {tText(t.googlePromptTitle, language)}
              </h2>
              <p className="text-xs text-blue-100/90 mt-0.5 leading-snug">
                {tText(t.badge, language)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={tText(UI_STRINGS.profile.close, language)}
            className="p-2 rounded-2xl bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {tText(t.googlePromptSubtitle, language)}
          </p>

          {error && (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              disabled={loading}
              onClick={() => void onGoogleSignIn()}
              className="w-full py-3.5 px-5 rounded-2xl bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white font-display font-extrabold text-sm shadow-lg shadow-blue-700/20 flex items-center justify-center gap-3 transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-white shrink-0" />
              ) : (
                <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center shrink-0">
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
                {loading
                  ? tText(onboarding.googleSigningIn, language)
                  : tText(onboarding.googleSignInBtn, language)}
              </span>
              <Cloud className="w-4 h-4 text-amber-300 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-2xl bg-slate-100 dark:bg-slate-700/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              {tText(UI_STRINGS.profile.close, language)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
