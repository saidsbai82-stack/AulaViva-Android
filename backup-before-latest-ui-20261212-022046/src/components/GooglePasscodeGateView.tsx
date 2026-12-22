import React, { useState } from "react";
import type { User as FirebaseUser } from "firebase/auth";
import {
  CheckCircle2,
  Clock,
  Globe,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { LANGUAGE_OPTIONS, UI_STRINGS, tText } from "../i18n";
import {
  ADMIN_EMAIL,
  type AccessRequestRecord,
  notifyAdminForAccess,
  redeemUserBoundAccessCode,
} from "../services/accessControl";
import type { UiLanguage } from "../types";
import { BrandCrest } from "./BrandCrest";

interface GooglePasscodeGateViewProps {
  firebaseUser: FirebaseUser;
  accessRequest: AccessRequestRecord | null;
  initialEmailSent: boolean;
  language: UiLanguage;
  onLanguageChange: (lang: UiLanguage) => void;
  onSignOut: () => Promise<void>;
}

export const GooglePasscodeGateView: React.FC<GooglePasscodeGateViewProps> = ({
  firebaseUser,
  accessRequest,
  initialEmailSent,
  language,
  onLanguageChange,
  onSignOut,
}) => {
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [notifyFeedback, setNotifyFeedback] = useState<"auto" | "recorded" | "none">(
    initialEmailSent ? "auto" : "recorded"
  );

  const isRtl = language === "ar";
  const t = UI_STRINGS.googleAccess;
  const status = accessRequest?.status || "pending";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await redeemUserBoundAccessCode(firebaseUser, code);
      if (!res.success) {
        setError(tText(t.invalidOrUsedCode, language));
      }
    } catch {
      setError(tText(t.invalidOrUsedCode, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendAlert = async () => {
    setResending(true);
    try {
      const res = await notifyAdminForAccess(firebaseUser);
      setNotifyFeedback(res.emailSent ? "auto" : "recorded");
    } finally {
      setResending(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `AulaViva · طلب رمز دخول لحساب جوجل (${firebaseUser.email || ""})`
  );
  const mailtoBody = encodeURIComponent(
    [
      "مرحباً،",
      "أرغب في الدخول إلى منصة AulaViva باستخدام حساب جوجل الخاص بي:",
      `الاسم: ${firebaseUser.displayName || ""}`,
      `البريد الإلكتروني: ${firebaseUser.email || ""}`,
      `UID: ${firebaseUser.uid}`,
    ].join("\n")
  );
  const mailtoHref = `mailto:${ADMIN_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gradient-to-b from-[#E5F2FF] via-[#F4F9FF] to-[#E8FAF3] dark:from-[#0B1220] dark:via-[#0F172A] dark:to-[#0B1822] flex flex-col justify-between p-4 sm:p-6 lg:p-10 transition-colors"
    >
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-4 pb-6">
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
          <select
            aria-label={tText(UI_STRINGS.onboarding.languageLabel, language)}
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as UiLanguage)}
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

      <main className="w-full max-w-xl mx-auto my-auto screen-enter">
        <div className="bg-white dark:bg-slate-800 border border-blue-100/90 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 sm:p-8 space-y-6">
          {/* Google Account Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#EEF5FF] dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60">
            <div className="flex items-center gap-3 min-w-0">
              {firebaseUser.photoURL ? (
                <img
                  src={firebaseUser.photoURL}
                  alt={firebaseUser.displayName || "Google"}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-2xl object-cover border border-blue-200 dark:border-slate-600 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-2xl bg-[#1D4ED8] text-white font-display font-extrabold flex items-center justify-center shrink-0">
                  {(firebaseUser.displayName || firebaseUser.email || "U")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                  {firebaseUser.displayName || firebaseUser.email}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
                  {firebaseUser.email}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void onSignOut()}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-rose-400 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-rose-600 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>{tText(t.switchAccountBtn, language)}</span>
            </button>
          </div>

          {/* Title & Status */}
          <div className="space-y-2.5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {tText(t.gateTitle, language)}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {tText(t.gateSubtitle, language)}
            </p>
          </div>

          {/* Status Pill */}
          <div className="flex justify-center">
            {status === "code_issued" ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{tText(t.statusCodeIssued, language)}</span>
              </div>
            ) : status === "revoked" ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/60 text-xs font-bold text-rose-700 dark:text-rose-300">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{tText(t.statusRevoked, language)}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-xs font-bold text-amber-700 dark:text-amber-300">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{tText(t.statusPending, language)}</span>
              </div>
            )}
          </div>

          {/* Admin Email Alert Notice + Actions */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <Mail className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
              <span>
                {notifyFeedback === "auto"
                  ? tText(t.alertSentAuto, language)
                  : tText(t.alertRecordedCloud, language)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={resending}
                onClick={() => void handleResendAlert()}
                className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-600 hover:border-[#1D4ED8] text-xs font-bold text-[#1D4ED8] dark:text-sky-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                {resending ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5" />
                )}
                <span>{tText(t.resendAlertBtn, language)}</span>
              </button>

              <a
                href={mailtoHref}
                className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 hover:border-amber-500 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{tText(t.emailAdminFallbackBtn, language)}</span>
              </a>
            </div>
          </div>

          {/* One-Time Passcode Entry Form */}
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            <div>
              <label
                htmlFor="google-bound-code"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {tText(t.codeInputLabel, language)}
              </label>
              <input
                id="google-bound-code"
                type="text"
                dir="ltr"
                autoComplete="one-time-code"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError("");
                }}
                placeholder={tText(t.codePlaceholder, language)}
                className="w-full px-4 py-3.5 text-center font-mono-tabular text-base font-extrabold tracking-widest uppercase bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
              />
              {error && (
                <p className="mt-2 text-xs font-bold text-rose-600 dark:text-rose-400 text-center">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || !code.trim() || status === "revoked"}
              className="w-full py-3.5 px-6 rounded-2xl bg-aulaviva-amber hover:brightness-105 text-slate-950 font-display font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ShieldCheck className="w-4 h-4" />
              )}
              <span>
                {submitting ? tText(t.verifyingCode, language) : tText(t.verifyCodeBtn, language)}
              </span>
            </button>
          </form>
        </div>
      </main>

      <footer className="w-full max-w-4xl mx-auto pt-6 text-center text-xs text-slate-400 dark:text-slate-500">
        AulaViva · A1 – B2
      </footer>
    </div>
  );
};
