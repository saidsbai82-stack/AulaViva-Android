import type {
  CefrLevel,
  DailyTask,
  ProductionSubmission,
  UiLanguage,
  UserProfile,
  UserStats,
  VideoAnalysisResult,
} from "./types";

const STORAGE_USERS_KEY = "aulaviva_users_v1";
const STORAGE_ACTIVE_USER_KEY = "aulaviva_active_user_v1";

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getLast7DateKeys(): string[] {
  const keys: string[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    keys.push(`${y}-${m}-${d}`);
  }
  return keys;
}

export function buildDefaultDailyTasks(level: CefrLevel): DailyTask[] {
  return [
    {
      id: `task_grammar_${level}`,
      title: {
        ar: `إتمام درس قواعد وتطبيقاته (${level})`,
        es: `Completar 1 lección de Gramática (${level})`,
        en: `Complete 1 Gramática lesson & exercises (${level})`,
        fr: `Terminer 1 leçon de Gramática (${level})`,
      },
      targetSection: "grammar",
      completed: false,
      xp: 35,
    },
    {
      id: `task_vocabulary_${level}`,
      title: {
        ar: `استكشاف مجال مفردات وعبارات شائعة (${level})`,
        es: `Explorar 1 campo temático en Vocabulario (${level})`,
        en: `Explore 1 Vocabulario thematic field (${level})`,
        fr: `Explorer 1 champ thématique dans Vocabulario (${level})`,
      },
      targetSection: "vocabulary",
      completed: false,
      xp: 25,
    },
    {
      id: `task_reading_${level}`,
      title: {
        ar: `قراءة نص في Comprensión escrita وحل الأسئلة`,
        es: `Leer 1 texto en Comprensión escrita`,
        en: `Read 1 Comprensión escrita passage`,
        fr: `Lire 1 texte de Comprensión escrita`,
      },
      targetSection: "reading",
      completed: false,
      xp: 25,
    },
    {
      id: `task_listening_${level}`,
      title: {
        ar: `الاستماع لمقطع في Comprensión oral`,
        es: `Practicar 1 audio de Comprensión oral`,
        en: `Practice 1 Comprensión oral audio drill`,
        fr: `Pratiquer 1 audio de Comprensión oral`,
      },
      targetSection: "listening",
      completed: false,
      xp: 25,
    },
    {
      id: `task_production_${level}`,
      title: {
        ar: `كتابة فقرة أو مهمة وساطة في Expresión escrita y mediación`,
        es: `Enviar 1 tarea en Expresión escrita y mediación`,
        en: `Submit 1 Expresión escrita y mediación task`,
        fr: `Réaliser 1 tâche d'Expresión escrita y mediación`,
      },
      targetSection: "production",
      completed: false,
      xp: 40,
    },
    {
      id: `task_video_${level}`,
      title: {
        ar: `تحليل فيديو يوتيوب في Aprender desde videos`,
        es: `Analizar 1 vídeo en Aprender desde videos`,
        en: `Analyze 1 YouTube video & transcript`,
        fr: `Analyser 1 vidéo dans Aprender desde videos`,
      },
      targetSection: "videos",
      completed: false,
      xp: 35,
    },
  ];
}

export function createEmptyStats(): UserStats {
  const today = getTodayKey();
  return {
    grammarScores: {},
    readingScores: {},
    listeningScores: {},
    productionSubmissions: [],
    videoAnalyses: [],
    totalAttempts: 0,
    totalCorrect: 0,
    xp: 0,
    streakDays: 1,
    lastActiveDate: today,
    weeklyActivity: { [today]: 0 },
  };
}

function normalizeUserForToday(user: UserProfile): UserProfile {
  const today = getTodayKey();
  let updated: UserProfile =
    (user.level as string) === "C1" ? { ...user, level: "B2" } : { ...user };

  if (updated.dailyTasksDate !== today) {
    const customTasks = (updated.dailyTasks || []).filter((t) => t.isCustom).map((t) => ({ ...t, completed: false }));
    updated = {
      ...updated,
      dailyTasksDate: today,
      dailyTasks: [...buildDefaultDailyTasks(updated.level), ...customTasks],
    };
  }

  // Update streak if day rolled over
  if (updated.stats.lastActiveDate !== today) {
    const last = new Date(updated.stats.lastActiveDate);
    const now = new Date(today);
    const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    const newStreak = diffDays === 1 ? updated.stats.streakDays + 1 : diffDays > 1 ? 1 : updated.stats.streakDays;
    updated = {
      ...updated,
      stats: {
        ...updated.stats,
        streakDays: newStreak,
        lastActiveDate: today,
      },
    };
  }

  return updated;
}

export function loadUsers(): UserProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as UserProfile[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeUserForToday);
  } catch {
    return [];
  }
}

export function saveUsers(users: UserProfile[]): void {
  try {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  } catch {
    // Compact transcripts only if localStorage quota is exceeded
    try {
      const compacted = users.map((u) => ({
        ...u,
        stats: {
          ...u.stats,
          videoAnalyses: (u.stats.videoAnalyses || []).map((v, idx) =>
            idx === 0
              ? { ...v, transcript: (v.transcript || "").slice(0, 30000) }
              : { ...v, transcript: (v.transcript || "").slice(0, 4000) }
          ),
        },
      }));
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(compacted));
    } catch {
      // Ignore unrecoverable storage quota errors so active session keeps working
    }
  }
}

export function getActiveUserId(): string | null {
  return localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
}

export function setActiveUserId(userId: string | null): void {
  if (userId) {
    localStorage.setItem(STORAGE_ACTIVE_USER_KEY, userId);
  } else {
    localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
  }
}

export function createUserProfile(
  name: string,
  language: UiLanguage,
  level: CefrLevel,
  isTrial = false
): UserProfile {
  const today = getTodayKey();
  const profile: UserProfile = {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    language,
    level,
    ...(isTrial ? { isTrial: true } : {}),
    createdAt: new Date().toISOString(),
    dailyTasksDate: today,
    dailyTasks: buildDefaultDailyTasks(level),
    stats: createEmptyStats(),
  };

  const existing = loadUsers();
  const next = [profile, ...existing];
  saveUsers(next);
  setActiveUserId(profile.id);
  return profile;
}

export function updateUserInStorage(updatedUser: UserProfile): UserProfile[] {
  const users = loadUsers();
  const next = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
  saveUsers(next);
  return next;
}

export function deleteUserFromStorage(userId: string): UserProfile[] {
  const users = loadUsers();
  const next = users.filter((u) => u.id !== userId);
  saveUsers(next);
  if (getActiveUserId() === userId) {
    setActiveUserId(null);
  }
  return next;
}

export function recordActivity(
  stats: UserStats,
  opts: { xpEarned?: number; attempts?: number; correct?: number; activityCount?: number }
): UserStats {
  const today = getTodayKey();
  const prevActivity = stats.weeklyActivity?.[today] ?? 0;
  return {
    ...stats,
    xp: stats.xp + (opts.xpEarned ?? 0),
    totalAttempts: stats.totalAttempts + (opts.attempts ?? 0),
    totalCorrect: stats.totalCorrect + (opts.correct ?? 0),
    lastActiveDate: today,
    weeklyActivity: {
      ...(stats.weeklyActivity || {}),
      [today]: prevActivity + (opts.activityCount ?? 1),
    },
  };
}

export function markDailyTaskBySection(user: UserProfile, section: DailyTask["targetSection"]): UserProfile {
  let addedXp = 0;
  const tasks = user.dailyTasks.map((task) => {
    if (!task.completed && task.targetSection === section && addedXp === 0) {
      addedXp = task.xp;
      return { ...task, completed: true };
    }
    return task;
  });

  if (addedXp === 0) return user;
  return {
    ...user,
    dailyTasks: tasks,
    stats: {
      ...user.stats,
      xp: user.stats.xp + addedXp,
    },
  };
}

export function addProductionSubmission(user: UserProfile, sub: ProductionSubmission): UserProfile {
  const withActivity: UserProfile = {
    ...user,
    stats: {
      ...recordActivity(user.stats, {
        xpEarned: 35,
        attempts: 1,
        correct: sub.evaluation.score >= 60 ? 1 : 0,
      }),
      productionSubmissions: [sub, ...user.stats.productionSubmissions].slice(0, 25),
    },
  };
  return markDailyTaskBySection(withActivity, "production");
}

export function addVideoAnalysis(user: UserProfile, analysis: VideoAnalysisResult): UserProfile {
  const filtered = user.stats.videoAnalyses.filter((v) => v.id !== analysis.id);
  const withActivity: UserProfile = {
    ...user,
    stats: {
      ...recordActivity(user.stats, { xpEarned: 30, activityCount: 1 }),
      videoAnalyses: [analysis, ...filtered],
    },
  };
  return markDailyTaskBySection(withActivity, "videos");
}

export function clearVideoAnalyses(user: UserProfile): UserProfile {
  return {
    ...user,
    stats: {
      ...user.stats,
      videoAnalyses: [],
    },
  };
}

const STORAGE_VOCAB_PREFIX = "aulaviva_vocab_progress_v1_";

export function loadVocabularyScores(userId: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(`${STORAGE_VOCAB_PREFIX}${userId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, number>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveVocabularyDomainScore(
  userId: string,
  domainId: string,
  pct: number
): Record<string, number> {
  const prev = loadVocabularyScores(userId);
  const next: Record<string, number> = {
    ...prev,
    [domainId]: Math.max(prev[domainId] ?? 0, Math.min(100, Math.max(0, Math.round(pct)))),
  };
  try {
    localStorage.setItem(`${STORAGE_VOCAB_PREFIX}${userId}`, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

