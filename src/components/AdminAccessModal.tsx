import React, { useEffect, useState } from "react";
import type { User as FirebaseUser } from "firebase/auth";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  KeyRound,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
  ShieldX,
  Trash2,
  X,
} from "lucide-react";
import { UI_STRINGS, tText } from "../i18n";
import {
  type AccessRequestRecord,
  type AccessRequestStatus,
  deleteAccessRequestAndCode,
  fetchEmailDeliveryStatus,
  issueUserBoundPasscode,
  sendStudentPasscodeEmail,
  updateAccessRequestStatus,
} from "../services/accessControl";
import type { UiLanguage } from "../types";

interface AdminAccessModalProps {
  adminUser: FirebaseUser;
  requests: AccessRequestRecord[];
  language: UiLanguage;
  onClose: () => void;
}

type FilterTab = "all" | "pending" | "code_issued" | "approved";

export const AdminAccessModal: React.FC<AdminAccessModalProps> = ({
  adminUser,
  requests,
  language,
  onClose,
}) => {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null);
  const [customCodes, setCustomCodes] = useState<Record<string, string>>({});
  const [issuedCodes, setIssuedCodes] = useState<Record<string, string>>({});
  const [copiedUid, setCopiedUid] = useState<string | null>(null);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [emailStatusMap, setEmailStatusMap] = useState<Record<string, "sent" | "fallback">>({});
  const [actionError, setActionError] = useState("");

  const t = UI_STRINGS.googleAccess;

  useEffect(() => {
    let active = true;
    void fetchEmailDeliveryStatus(adminUser).then((res) => {
      if (active) setEmailConfigured(res.emailConfigured);
    });
    return () => {
      active = false;
    };
  }, [adminUser]);

  const filteredRequests = requests.filter((r) => {
    if (filter === "all") return true;
    return r.status === filter;
  });

  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const issuedCount = requests.filter((r) => r.status === "code_issued").length;

  const handleGenerateAndOptionallySend = async (
    req: AccessRequestRecord,
    autoSendEmail: boolean
  ) => {
    setBusyUid(req.uid);
    setActionError("");
    try {
      const { code } = await issueUserBoundPasscode(
        adminUser,
        req,
        customCodes[req.uid]
      );
      setIssuedCodes((prev) => ({ ...prev, [req.uid]: code }));

      if (autoSendEmail) {
        const res = await sendStudentPasscodeEmail(
          adminUser,
          req.email,
          req.displayName,
          code
        );
        setEmailStatusMap((prev) => ({
          ...prev,
          [req.uid]: res.emailSent ? "sent" : "fallback",
        }));
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to issue passcode.");
    } finally {
      setBusyUid(null);
    }
  };

  const handleSendExistingCode = async (req: AccessRequestRecord, code: string) => {
    setBusyUid(req.uid);
    setActionError("");
    try {
      const res = await sendStudentPasscodeEmail(
        adminUser,
        req.email,
        req.displayName,
        code
      );
      setEmailStatusMap((prev) => ({
        ...prev,
        [req.uid]: res.emailSent ? "sent" : "fallback",
      }));
    } finally {
      setBusyUid(null);
    }
  };

  const handleCopyCode = async (uid: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedUid(uid);
      setTimeout(() => setCopiedUid((cur) => (cur === uid ? null : cur)), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  const buildStudentMailto = (req: AccessRequestRecord, code: string) => {
    const subject = encodeURIComponent("AulaViva · رمز الدخول الخاص بحسابك في جوجل");
    const body = encodeURIComponent(
      [
        `مرحباً ${req.displayName}،`,
        "",
        "تمت الموافقة على طلب دخولك إلى منصة AulaViva.",
        `الرمز السري الخاص بك: ${code}`,
        "",
        `ملاحظة: هذا الرمز صالح للاستخدام مرة واحدة فقط ومرتبط حصرياً بحسابك جوجل (${req.email}).`,
      ].join("\n")
    );
    return `mailto:${req.email}?subject=${subject}&body=${body}`;
  };

  const statusBadge = (status: AccessRequestStatus) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-3 h-3" />
            {tText(t.filterApproved, language)}
          </span>
        );
      case "code_issued":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-[11px] font-bold text-[#1D4ED8] dark:text-sky-300">
            <KeyRound className="w-3 h-3" />
            {tText(t.filterIssued, language)}
          </span>
        );
      case "revoked":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/60 text-[11px] font-bold text-rose-700 dark:text-rose-300">
            <ShieldX className="w-3 h-3" />
            {tText(t.revokeBtn, language)}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 text-[11px] font-bold text-amber-700 dark:text-amber-300">
            <Clock className="w-3 h-3" />
            {tText(t.filterPending, language)}
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl screen-enter">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                {tText(t.adminModalTitle, language)}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tText(t.adminModalSubtitle, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tText(UI_STRINGS.profile.close, language)}
            className="p-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SMTP Notice when server mail credentials aren't configured */}
        {emailConfigured === false && (
          <div className="p-3.5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-200 leading-relaxed flex items-start gap-2.5">
            <Mail className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <span>{tText(t.smtpMissingNotice, language)}</span>
          </div>
        )}

        {actionError && (
          <p className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl px-3 py-2">
            {actionError}
          </p>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: `${tText(t.filterAll, language)} (${requests.length})` },
              { id: "pending", label: `${tText(t.filterPending, language)} (${pendingCount})` },
              { id: "code_issued", label: `${tText(t.filterIssued, language)} (${issuedCount})` },
              { id: "approved", label: tText(t.filterApproved, language) },
            ] as { id: FilterTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filter === tab.id
                  ? "bg-[#1D4ED8] text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Requests List */}
        {filteredRequests.length === 0 ? (
          <div className="py-10 text-center text-sm font-semibold text-slate-500 dark:text-slate-400">
            {tText(t.noRequests, language)}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredRequests.map((req) => {
              const generatedCode = issuedCodes[req.uid];
              const isBusy = busyUid === req.uid;
              const emailOutcome = emailStatusMap[req.uid];

              return (
                <div
                  key={req.uid}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {req.photoUrl ? (
                        <img
                          src={req.photoUrl}
                          alt={req.displayName}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1D4ED8] dark:text-sky-300 font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                          {req.displayName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                          {req.displayName}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
                          {req.email}
                        </div>
                        <div className="text-[10px] font-mono-tabular text-slate-400 dark:text-slate-500 truncate">
                          UID: {req.uid}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {statusBadge(req.status)}
                      <button
                        type="button"
                        title={tText(t.deleteReqBtn, language)}
                        onClick={() => void deleteAccessRequestAndCode(req.uid)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Code Issuance Controls */}
                  {req.status !== "approved" && (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        value={customCodes[req.uid] || ""}
                        onChange={(e) =>
                          setCustomCodes((prev) => ({
                            ...prev,
                            [req.uid]: e.target.value,
                          }))
                        }
                        placeholder={tText(t.customCodePlaceholder, language)}
                        className="flex-1 px-3 py-2 text-xs font-mono-tabular uppercase bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleGenerateAndOptionallySend(req, true)}
                        className="px-4 py-2 rounded-xl bg-aulaviva-gradient hover:opacity-95 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 shrink-0"
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <KeyRound className="w-3.5 h-3.5" />
                        )}
                        <span>{tText(t.generateCodeBtn, language)}</span>
                      </button>
                    </div>
                  )}

                  {/* Newly Generated Code Display & Send Actions */}
                  {generatedCode && (
                    <div className="p-3.5 rounded-xl bg-blue-50/90 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 space-y-2.5">
                      <div className="text-[11px] font-bold text-[#1D4ED8] dark:text-sky-300">
                        {tText(t.generatedCodeReady, language)}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <code
                          dir="ltr"
                          className="px-3 py-1.5 rounded-lg bg-slate-900 text-amber-400 font-mono-tabular text-sm font-extrabold tracking-widest"
                        >
                          {generatedCode}
                        </code>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleCopyCode(req.uid, generatedCode)}
                            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {copiedUid === req.uid ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {copiedUid === req.uid
                                ? tText(t.copiedCodeBtn, language)
                                : tText(t.copyCodeBtn, language)}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleSendExistingCode(req, generatedCode)}
                            className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>{tText(t.sendEmailBtn, language)}</span>
                          </button>

                          <a
                            href={buildStudentMailto(req, generatedCode)}
                            className="px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>{tText(t.openMailAppBtn, language)}</span>
                          </a>
                        </div>
                      </div>

                      {emailOutcome === "sent" && (
                        <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          {tText(t.emailSentOk, language)}
                        </p>
                      )}
                      {emailOutcome === "fallback" && (
                        <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          {tText(t.emailSendFallbackNote, language)}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Quick Status Controls */}
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    {req.status !== "approved" ? (
                      <button
                        type="button"
                        onClick={() => void updateAccessRequestStatus(req.uid, "approved")}
                        className="px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
                      >
                        {tText(t.approveDirectlyBtn, language)}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void updateAccessRequestStatus(req.uid, "revoked")}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-800/60 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        {tText(t.revokeBtn, language)}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
