import { useEffect, useRef, useState } from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { Loader2 } from "lucide-react";
import { AdminAccessModal } from "./components/AdminAccessModal";
import { BrandCrest } from "./components/BrandCrest";
import { DashboardView } from "./components/DashboardView";
import { DiccionarioView } from "./components/DiccionarioView";
import { GooglePasscodeGateView } from "./components/GooglePasscodeGateView";
import { GoogleSignInPromptModal } from "./components/GoogleSignInPromptModal";
import { GrammarView } from "./components/GrammarView";
import { ListeningView } from "./components/ListeningView";
import { OnboardingView } from "./components/OnboardingView";
import { ProductionView } from "./components/ProductionView";
import { ProfileModal } from "./components/ProfileModal";
import { ReadingView } from "./components/ReadingView";
import { TopNav } from "./components/TopNav";
import { VideoLearningView } from "./components/VideoLearningView";
import { VocabularioView } from "./components/VocabularioView";
import { auth, signInWithGooglePopup, signOutFirebase } from "./firebase";
import { GRAMMAR_LESSONS } from "./data/curriculum";
import { UI_STRINGS, tText } from "./i18n";
import {
  type AccessRequestRecord,
  checkServerAccessRequest,
  ensurePendingAccessRequest,
  isAdminEmail,
  subscribeAllAccessRequests,
  subscribeToOwnAccessRequest,
} from "./services/accessControl";
import {
  deleteCloudUserData,
  ensureCloudUserProfile,
  normalizeCloudProfileForToday,
  persistCloudUserUpdate,
  subscribeToCloudUserData,
} from "./services/cloudSync";
import {
  buildDefaultDailyTasks,
  createUserProfile,
  deleteUserFromStorage,
  getActiveUserId,
  loadUsers,
  setActiveUserId,
  updateUserInStorage,
} from "./storage";
import type { CefrLevel, NavSection, UiLanguage, UserProfile } from "./types";

const THEME_STORAGE_KEY = "aulaviva_theme_v1";

const AUTO_LEVEL_ORDER: CefrLevel[] = ["A1", "A2", "B1", "B2"];

function AutoLevelUp({
  user,
  isAdmin,
  isTrialRestricted,
  onUpdateUser,
  lang,
}: {
  user: UserProfile;
  isAdmin: boolean;
  isTrialRestricted: boolean;
  onUpdateUser: (u: UserProfile) => void;
  lang: UiLanguage;
}) {
  const [notice, setNotice] = useState<CefrLevel | null>(null);

  useEffect(() => {
    if (isAdmin || isTrialRestricted) return;
    const idx = AUTO_LEVEL_ORDER.indexOf(user.level);
    if (idx < 0 || idx >= AUTO_LEVEL_ORDER.length - 1) return;
    const lessons = GRAMMAR_LESSONS.filter((l) => l.level === user.level);
    if (lessons.length === 0) return;
    if (!lessons.every((l) => user.stats.grammarScores[l.id] !== undefined)) return;
    const next = AUTO_LEVEL_ORDER[idx + 1];
    onUpdateUser({
      ...user,
      level: next,
      dailyTasks: [...buildDefaultDailyTasks(next), ...user.dailyTasks.filter((dt) => dt.isCustom)],
    });
    setNotice(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.stats.grammarScores, user.level, isAdmin, isTrialRestricted]);

  if (!notice) return null;
  const msg = {
    ar: `🎉 أكملت كل دروس مستواك! تمت ترقيتك تلقائيا إلى ${notice}.`,
    es: `🎉 ¡Has completado todas las lecciones de tu nivel! Has subido automáticamente a ${notice}.`,
    en: `🎉 You completed every lesson of your level! You've been moved up to ${notice}.`,
    fr: `🎉 Tu as terminé toutes les leçons de ton niveau ! Tu passes automatiquement à ${notice}.`,
  }[lang];
  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-sm font-semibold text-emerald-800 dark:text-emerald-200">
        <span>{msg}</span>
        <button type="button" onClick={() => setNotice(null)} className="shrink-0 text-xs font-bold underline cursor-pointer">
          OK
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState<UserProfile[]>(() => loadUsers());
  const [activeUserId, setActiveId] = useState<string | null>(() => {
    const savedId = getActiveUserId();
    const list = loadUsers();
    const matched = savedId ? list.find((u) => u.id === savedId && u.isTrial) : null;
    return matched ? matched.id : null;
  });
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    const savedId = getActiveUserId();
    const list = loadUsers();
    return !list.some((u) => u.id === savedId && u.isTrial);
  });
  const [previewLang, setPreviewLang] = useState<UiLanguage>("ar");
  const [preferredLevel, setPreferredLevel] = useState<CefrLevel | null>(null);
  const [activeSection, setActiveSection] = useState<NavSection>("dashboard");
  const [grammarFilterOverride, setGrammarFilterOverride] = useState<CefrLevel | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [adminAccessOpen, setAdminAccessOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
    } catch {
      return false;
    }
  });

  // Firebase Auth + Access Gate + Firestore Cloud Sync state
  const [authChecked, setAuthChecked] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [accessChecked, setAccessChecked] = useState(false);
  const [accessRequest, setAccessRequest] = useState<AccessRequestRecord | null>(null);
  const [initialNotifySent, setInitialNotifySent] = useState(false);
  const [allAccessRequests, setAllAccessRequests] = useState<AccessRequestRecord[]>([]);
  const [cloudUser, setCloudUser] = useState<UserProfile | null>(null);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [googleAuthLoading, setGoogleAuthLoading] = useState(false);
  const [googleAuthError, setGoogleAuthError] = useState("");
  const [fatalSyncError, setFatalSyncError] = useState<Error | null>(null);

  const knownSubmissionIdsRef = useRef<Set<string>>(new Set());
  const knownVideoIdsRef = useRef<Set<string>>(new Set());
  const cloudUserRef = useRef<UserProfile | null>(null);
  const rolloverSyncedRef = useRef<string | null>(null);
  const previewLangRef = useRef<UiLanguage>(previewLang);
  previewLangRef.current = previewLang;
  const preferredLevelRef = useRef<CefrLevel | null>(preferredLevel);
  preferredLevelRef.current = preferredLevel;

  // Step 1: Observe Firebase Auth + user access approval status (never reads /users/{uid} before approval)
  useEffect(() => {
    let unsubOwnRequest: (() => void) | null = null;
    let unsubAllRequests: (() => void) | null = null;
    let cancelled = false;

    const cleanupAccessSubs = () => {
      if (unsubOwnRequest) {
        unsubOwnRequest();
        unsubOwnRequest = null;
      }
      if (unsubAllRequests) {
        unsubAllRequests();
        unsubAllRequests = null;
      }
    };

    const unsubAuth = onAuthStateChanged(auth, (fbUser) => {
      cleanupAccessSubs();
      setFirebaseUser(fbUser);
      setAuthChecked(true);

      if (!fbUser) {
        cloudUserRef.current = null;
        setCloudUser(null);
        setCloudLoading(false);
        setAccessRequest(null);
        setAccessChecked(true);
        setInitialNotifySent(false);
        setAllAccessRequests([]);
        setAdminAccessOpen(false);
        knownSubmissionIdsRef.current = new Set();
        knownVideoIdsRef.current = new Set();
        rolloverSyncedRef.current = null;
        return;
      }

      setShowOnboarding(false);
      setGoogleAuthError("");

      if (isAdminEmail(fbUser.email)) {
        setAccessRequest({
          uid: fbUser.uid,
          email: fbUser.email || "",
          displayName: fbUser.displayName || "Admin",
          photoUrl: fbUser.photoURL || "",
          language: previewLangRef.current,
          status: "approved",
          requestedAtIso: new Date().toISOString(),
        });
        setAccessChecked(true);
        setCloudLoading(true);

        unsubAllRequests = subscribeAllAccessRequests(
          (items) => {
            if (!cancelled) setAllAccessRequests(items);
          },
          (err) => {
            if (!cancelled) setFatalSyncError(err);
          }
        );
        return;
      }

      setAccessChecked(false);
      setAccessRequest(null);
      setInitialNotifySent(false);

      void (async () => {
        try {
          const reqState = await ensurePendingAccessRequest(fbUser, previewLangRef.current);
          if (cancelled) return;
          setInitialNotifySent(reqState.emailSent);

          unsubOwnRequest = subscribeToOwnAccessRequest(
            fbUser.uid,
            (record) => {
              if (cancelled) return;
              setAccessRequest(record);
              setAccessChecked(true);
            },
            (err) => {
              if (!cancelled) {
                setAccessChecked(true);
                setFatalSyncError(err);
              }
            }
          );
        } catch (err) {
          if (!cancelled) {
            setAccessChecked(true);
            setFatalSyncError(err instanceof Error ? err : new Error(String(err)));
          }
        }
      })();
    });

    return () => {
      cancelled = true;
      unsubAuth();
      cleanupAccessSubs();
    };
  }, []);

  const isAdminUser = Boolean(firebaseUser && isAdminEmail(firebaseUser.email));
  const isAccessApproved = Boolean(
    firebaseUser && (isAdminUser || accessRequest?.status === "approved")
  );

  // Step 2: Only sync /users/{uid} cloud profile AFTER single-use Google-bound passcode approval (or admin)
  useEffect(() => {
    if (!firebaseUser || !isAccessApproved) {
      cloudUserRef.current = null;
      setCloudUser(null);
      setCloudLoading(false);
      return;
    }

    let activeUnsub: (() => void) | null = null;
    let cancelled = false;
    setCloudLoading(true);

    const recoverIfNotApproved = async (err: unknown) => {
      if (cancelled) return;
      if (!isAdminUser) {
        try {
          const serverRecord = await checkServerAccessRequest(firebaseUser.uid);
          if (cancelled) return;
          if (!serverRecord || serverRecord.status !== "approved") {
            cloudUserRef.current = null;
            setCloudUser(null);
            setCloudLoading(false);
            setAccessRequest(serverRecord);
            setAccessChecked(true);
            return;
          }
        } catch {
          // Fall through to fatal error if accessRequest itself cannot be read
        }
      }
      setCloudLoading(false);
      setFatalSyncError(err instanceof Error ? err : new Error(String(err)));
    };

    void (async () => {
      try {
        await ensureCloudUserProfile(
          firebaseUser,
          previewLangRef.current,
          null,
          preferredLevelRef.current || undefined
        );
        if (cancelled) return;

        const handles = subscribeToCloudUserData(
          firebaseUser,
          (state) => {
            if (cancelled) return;
            knownSubmissionIdsRef.current = state.knownSubmissionIds;
            knownVideoIdsRef.current = state.knownVideoIds;

            if (!state.rawProfile) {
              return;
            }

            const { profile, needsRolloverSave } = normalizeCloudProfileForToday(
              state.rawProfile,
              firebaseUser,
              state.submissions,
              state.videoAnalyses
            );

            cloudUserRef.current = profile;
            setCloudUser(profile);
            setCloudLoading(false);

            if (
              needsRolloverSave &&
              rolloverSyncedRef.current !== profile.dailyTasksDate
            ) {
              rolloverSyncedRef.current = profile.dailyTasksDate;
              void persistCloudUserUpdate(
                firebaseUser.uid,
                profile,
                profile,
                knownSubmissionIdsRef.current,
                knownVideoIdsRef.current
              ).catch((err) => {
                if (!cancelled) {
                  void recoverIfNotApproved(err);
                }
              });
            }
          },
          (err) => {
            if (!cancelled) {
              void recoverIfNotApproved(err);
            }
          }
        );

        if (cancelled) {
          handles.unsubscribe();
        } else {
          activeUnsub = handles.unsubscribe;
        }
      } catch (err) {
        if (!cancelled) {
          await recoverIfNotApproved(err);
        }
      }
    })();

    return () => {
      cancelled = true;
      if (activeUnsub) activeUnsub();
    };
  }, [firebaseUser, isAccessApproved]);

  if (fatalSyncError) {
    throw fatalSyncError;
  }

  const trialLocalUser = users.find((u) => u.id === activeUserId && u.isTrial) || null;
  const activeUser = firebaseUser ? cloudUser : trialLocalUser;
  const isTrialRestricted = Boolean(!firebaseUser && activeUser?.isTrial);
  const currentLang: UiLanguage = activeUser ? activeUser.language : previewLang;
  const isRtl = currentLang === "ar";
  const pendingAccessCount = allAccessRequests.filter((r) => r.status === "pending").length;

  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [currentLang, isRtl]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const handleGoogleSignIn = async () => {
    setGoogleAuthLoading(true);
    setGoogleAuthError("");
    try {
      await signInWithGooglePopup();
      setUnlockModalOpen(false);
      setProfileModalOpen(false);
      setShowOnboarding(false);
      setActiveSection("dashboard");
    } catch (err) {
      console.error("Google sign-in error", err);
      setGoogleAuthError(tText(UI_STRINGS.onboarding.googleSignInError, currentLang));
    } finally {
      setGoogleAuthLoading(false);
    }
  };

  const handleQuickTrial = (language: UiLanguage) => {
    const guestLabel =
      language === "ar"
        ? "زائر"
        : language === "es"
        ? "Invitado"
        : language === "fr"
        ? "Invité"
        : "Guest";
    const existingTrial = users.find((u) => u.isTrial);
    if (existingTrial) {
      const normalizedTrial: UserProfile = {
        ...existingTrial,
        isTrial: true,
        level: "A1",
        language,
        name: guestLabel,
      };
      setUsers(updateUserInStorage(normalizedTrial));
      setActiveUserId(normalizedTrial.id);
      setActiveId(normalizedTrial.id);
    } else {
      const created = createUserProfile(guestLabel, language, "A1", true);
      setUsers(loadUsers());
      setActiveId(created.id);
    }
    setUnlockModalOpen(false);
    setShowOnboarding(false);
    setGrammarFilterOverride(null);
    setActiveSection("grammar");
  };

  const handleLogout = async () => {
    if (firebaseUser) {
      await signOutFirebase();
      cloudUserRef.current = null;
      setCloudUser(null);
    }
    setUnlockModalOpen(false);
    setActiveUserId(null);
    setActiveId(null);
    setAdminAccessOpen(false);
    setShowOnboarding(true);
  };

  const handleUpdateUser = (updated: UserProfile) => {
    if (updated.isCloud && firebaseUser) {
      const prev = cloudUserRef.current;
      cloudUserRef.current = updated;
      setCloudUser(updated);
      void persistCloudUserUpdate(
        firebaseUser.uid,
        prev,
        updated,
        knownSubmissionIdsRef.current,
        knownVideoIdsRef.current
      ).catch((err) => {
        setFatalSyncError(err instanceof Error ? err : new Error(String(err)));
      });
      return;
    }

    const nextUsers = updateUserInStorage(updated);
    setUsers(nextUsers);
  };

  const handleDeleteUser = async (userId: string) => {
    if (firebaseUser && userId === firebaseUser.uid) {
      try {
        await deleteCloudUserData(firebaseUser.uid);
        await signOutFirebase();
        cloudUserRef.current = null;
        setCloudUser(null);
        setUnlockModalOpen(false);
        setProfileModalOpen(false);
        setShowOnboarding(true);
      } catch (err) {
        setFatalSyncError(err instanceof Error ? err : new Error(String(err)));
      }
      return;
    }

    const remaining = deleteUserFromStorage(userId);
    setUsers(remaining);
    if (activeUserId === userId) {
      setUnlockModalOpen(false);
      setActiveId(null);
      setProfileModalOpen(false);
      setShowOnboarding(true);
    }
  };

  const handleNavigate = (section: NavSection) => {
    if (section === "grammar") {
      setGrammarFilterOverride(null);
    }
    setActiveSection(section);
  };

  const handleNavigateToGrammarLevel = (lvl: CefrLevel) => {
    setGrammarFilterOverride(lvl);
    setActiveSection("grammar");
  };

  if (
    !authChecked ||
    (firebaseUser && !accessChecked) ||
    (firebaseUser && isAccessApproved && cloudLoading)
  ) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="min-h-screen bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#FEFCE8] dark:from-[#0B1A33] dark:via-[#0F172A] dark:to-[#0B1220] flex items-center justify-center p-6"
      >
        <div className="bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 rounded-3xl px-8 py-7 shadow-soft flex flex-col items-center gap-3 text-center">
          <BrandCrest className="w-12 h-12" />
          <Loader2 className="w-6 h-6 animate-spin text-[#1D4ED8] dark:text-sky-400" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {tText(UI_STRINGS.onboarding.googleSigningIn, currentLang)}
          </p>
        </div>
      </div>
    );
  }

  // Non-admin Google users MUST verify their single-use account-bound passcode before entering the app
  if (firebaseUser && !isAccessApproved) {
    return (
      <GooglePasscodeGateView
        firebaseUser={firebaseUser}
        accessRequest={accessRequest}
        initialEmailSent={initialNotifySent}
        language={previewLang}
        onLanguageChange={setPreviewLang}
        onSignOut={handleLogout}
      />
    );
  }

  if (showOnboarding || !activeUser) {
    return (
      <OnboardingView
        initialLanguage={previewLang}
        preferredLevel={preferredLevel}
        onSelectPreferredLevel={setPreferredLevel}
        onQuickTrial={handleQuickTrial}
        onGoogleSignIn={handleGoogleSignIn}
        googleLoading={googleAuthLoading}
        googleError={googleAuthError}
        onPreviewLanguageChange={setPreviewLang}
      />
    );
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#FEFCE8] dark:from-[#0B1A33] dark:via-[#0F172A] dark:to-[#0B1220] text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-300"
    >
      <TopNav
        user={activeUser}
        activeSection={activeSection}
        isTrialRestricted={isTrialRestricted}
        isAdmin={isAdminUser}
        pendingAccessCount={pendingAccessCount}
        onOpenAdminAccess={() => setAdminAccessOpen(true)}
        onRequestUnlock={() => setUnlockModalOpen(true)}
        onNavigate={handleNavigate}
        onOpenProfileModal={() => setProfileModalOpen(true)}
        onLogout={() => void handleLogout()}
      />

      <AutoLevelUp
        user={activeUser}
        isAdmin={isAdminUser}
        isTrialRestricted={isTrialRestricted}
        onUpdateUser={handleUpdateUser}
        lang={currentLang}
      />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12">
        {activeSection === "dashboard" && (
          <DashboardView
            user={activeUser}
            isAdmin={isAdminUser}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
            onNavigate={handleNavigate}
            onSelectGrammarLevel={handleNavigateToGrammarLevel}
          />
        )}
        {activeSection === "grammar" && (
          <GrammarView
            user={activeUser}
            isAdmin={isAdminUser}
            initialLevelFilter={grammarFilterOverride ?? undefined}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
          />
        )}
        {activeSection === "vocabulary" && (
          <VocabularioView
            user={activeUser}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
          />
        )}
        {activeSection === "reading" && (
          <ReadingView
            user={activeUser}
            isAdmin={isAdminUser}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
          />
        )}
        {activeSection === "listening" && (
          <ListeningView
            user={activeUser}
            isAdmin={isAdminUser}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
          />
        )}
        {activeSection === "production" && (
          <ProductionView
            user={activeUser}
            isAdmin={isAdminUser}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
          />
        )}
        {activeSection === "dictionary" && <DiccionarioView user={activeUser} />}
        {activeSection === "videos" && (
          <VideoLearningView
            user={activeUser}
            isTrialRestricted={isTrialRestricted}
            onRequestUnlock={() => setUnlockModalOpen(true)}
            onUpdateUser={handleUpdateUser}
          />
        )}
      </main>

      {profileModalOpen && (
        <ProfileModal
          user={activeUser}
          darkMode={darkMode}
          isTrialRestricted={isTrialRestricted}
          onRequestUnlock={() => setUnlockModalOpen(true)}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onClose={() => setProfileModalOpen(false)}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={(uid) => void handleDeleteUser(uid)}
        />
      )}

      {adminAccessOpen && isAdminUser && firebaseUser && (
        <AdminAccessModal
          adminUser={firebaseUser}
          requests={allAccessRequests}
          language={activeUser.language}
          onClose={() => setAdminAccessOpen(false)}
        />
      )}

      {unlockModalOpen && (
        <GoogleSignInPromptModal
          language={activeUser.language}
          loading={googleAuthLoading}
          error={googleAuthError}
          onClose={() => {
            setUnlockModalOpen(false);
            setGoogleAuthError("");
          }}
          onGoogleSignIn={handleGoogleSignIn}
        />
      )}
    </div>
  );
}
