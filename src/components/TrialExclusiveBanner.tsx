import React from "react";
import { Lock, LogIn } from "lucide-react";
import { UI_STRINGS, tText } from "../i18n";
import type { UiLanguage } from "../types";

interface TrialExclusiveBannerProps {
  language: UiLanguage;
  title?: string;
  description?: string;
  onRequestUnlock: () => void;
}

export const TrialExclusiveBanner: React.FC<TrialExclusiveBannerProps> = ({
  language,
  title,
  description,
  onRequestUnlock,
}) => {
  const t = UI_STRINGS.trial;

  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] text-white p-5 sm:p-6 shadow-lg shadow-blue-900/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
          <Lock className="w-5 h-5 text-amber-300" />
        </div>
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
            <span>{tText(t.badge, language)}</span>
          </div>
          <h3 className="font-display text-sm sm:text-base font-extrabold text-white leading-snug">
            {title || tText(t.exclusiveCardTitle, language)}
          </h3>
          <p className="text-xs text-blue-100/90 leading-relaxed max-w-2xl">
            {description || tText(t.exclusiveCardDesc, language)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRequestUnlock}
        className="px-4 py-2.5 rounded-2xl bg-aulaviva-amber hover:brightness-105 text-slate-950 font-display font-extrabold text-xs sm:text-sm shadow-md shadow-amber-500/20 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-all"
      >
        <LogIn className="w-4 h-4 shrink-0" />
        <span>{tText(t.unlockBtn, language)}</span>
      </button>
    </div>
  );
};
