import type { User as FirebaseUser } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import {
  buildDefaultDailyTasks,
  createEmptyStats,
  getTodayKey,
} from "../storage";
import type {
  CefrLevel,
  DailyTask,
  ProductionSubmission,
  UiLanguage,
  UserProfile,
  VideoAnalysisResult,
} from "../types";

const VALID_LANGS: UiLanguage[] = ["ar", "es", "en", "fr"];
const VALID_LEVELS: CefrLevel[] = ["A1", "A2", "B1", "B2"];

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value && typeof value === "object" && !(value instanceof Timestamp)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

function clampString(val: unknown, maxLen: number, fallback = ""): string {
  const s = typeof val === "string" ? val : fallback;
  return s.slice(0, maxLen);
}

function toNonNegInt(val: unknown, maxVal: number): number {
  const n = typeof val === "number" && Number.isFinite(val) ? Math.round(val) : 0;
  return Math.min(maxVal, Math.max(0, n));
}

function sanitizeScoreMap(map: Record<string, number> | undefined): Record<string, number> {
  const out: Record<string, number> = {};
  if (!map || typeof map !== "object") return out;
  for (const [k, v] of Object.entries(map).slice(0, 490)) {
    if (typeof v === "number" && Number.isFinite(v)) {
      out[k.slice(0, 80)] = Math.min(100, Math.max(0, Math.round(v)));
    }
  }
  return out;
}

function sanitizeWeeklyMap(map: Record<string, number> | undefined): Record<string, number> {
  const out: Record<string, number> = {};
  if (!map || typeof map !== "object") return out;
  for (const [k, v] of Object.entries(map).slice(-950)) {
    if (typeof v === "number" && Number.isFinite(v)) {
      out[k.slice(0, 20)] = Math.max(0, Math.round(v));
    }
  }
  return out;
}

function sanitizeDailyTasks(tasks: DailyTask[] | undefined, level: CefrLevel): DailyTask[] {
  const source = Array.isArray(tasks) && tasks.length > 0 ? tasks : buildDefaultDailyTasks(level);
  return source.slice(0, 30).map((t) =>
    stripUndefined({
      id: clampString(t.id, 120) || `task_${Date.now()}`,
      title: typeof t.title === "string" ? clampString(t.title, 300) : stripUndefined(t.title),
      targetSection: t.targetSection,
      completed: Boolean(t.completed),
      xp: toNonNegInt(t.xp, 10000),
      ...(t.isCustom ? { isCustom: true } : {}),
    })
  );
}

function buildCoreProfilePayload(uid: string, user: UserProfile) {
  const safeLang: UiLanguage = VALID_LANGS.includes(user.language) ? user.language : "ar";
  const safeLevel: CefrLevel = VALID_LEVELS.includes(user.level) ? user.level : "A1";
  const today = getTodayKey();
  return {
    uid,
    name: clampString(user.name.trim(), 100) || "Estudiante",
    email: clampString(user.email, 200),
    photoUrl: clampString(user.photoUrl, 2000),
    language: safeLang,
    level: safeLevel,
    dailyTasksDate: clampString(user.dailyTasksDate, 20, today) || today,
    dailyTasks: sanitizeDailyTasks(user.dailyTasks, safeLevel),
    grammarScores: sanitizeScoreMap(user.stats?.grammarScores),
    readingScores: sanitizeScoreMap(user.stats?.readingScores),
    listeningScores: sanitizeScoreMap(user.stats?.listeningScores),
    totalAttempts: toNonNegInt(user.stats?.totalAttempts, 1000000),
    totalCorrect: toNonNegInt(user.stats?.totalCorrect, 1000000),
    xp: toNonNegInt(user.stats?.xp, 10000000),
    streakDays: toNonNegInt(user.stats?.streakDays, 10000),
    lastActiveDate: clampString(user.stats?.lastActiveDate, 20, today) || today,
    weeklyActivity: sanitizeWeeklyMap(user.stats?.weeklyActivity),
  };
}

function buildSubmissionPayload(uid: string, sub: ProductionSubmission) {
  return {
    id: clampString(sub.id, 120) || `sub_${Date.now()}`,
    uid,
    taskId: clampString(sub.taskId, 120) || "task",
    taskTitle: clampString(sub.taskTitle, 300) || "Tarea",
    taskType: sub.taskType === "mediation" ? "mediation" : "production",
    response: clampString(sub.response, 15000),
    evaluation: stripUndefined({
      score: toNonNegInt(sub.evaluation?.score, 100),
      estimatedCefr: clampString(sub.evaluation?.estimatedCefr, 20, "A1"),
      strengths: Array.isArray(sub.evaluation?.strengths) ? sub.evaluation.strengths.slice(0, 20) : [],
      improvements: Array.isArray(sub.evaluation?.improvements) ? sub.evaluation.improvements.slice(0, 20) : [],
      correctedText: clampString(sub.evaluation?.correctedText, 15000),
      detailedFeedback: clampString(sub.evaluation?.detailedFeedback, 10000),
    }),
    submittedAt: clampString(sub.submittedAt, 40, new Date().toISOString()) || new Date().toISOString(),
  };
}

function buildVideoAnalysisPayload(uid: string, v: VideoAnalysisResult) {
  const payload: Record<string, unknown> = {
    id: clampString(v.id, 120) || `vid_${Date.now()}`,
    uid,
    videoId: clampString(v.videoId, 120),
    videoUrl: clampString(v.videoUrl, 1000),
    transcript: clampString(v.transcript, 99000),
    title: clampString(v.title?.trim(), 300) || "Video",
    estimatedLevel: clampString(v.estimatedLevel, 20, "A2") || "A2",
    levelRationale: clampString(v.levelRationale, 2000),
    summarySpanish: clampString(v.summarySpanish, 5000),
    summaryUiLang: clampString(v.summaryUiLang, 5000),
    culturalNote: clampString(v.culturalNote, 3000),
    keyThemes: Array.isArray(v.keyThemes) ? stripUndefined(v.keyThemes.slice(0, 30)) : [],
    commonExpressions: Array.isArray(v.commonExpressions) ? stripUndefined(v.commonExpressions.slice(0, 40)) : [],
    shadowingSentences: Array.isArray(v.shadowingSentences) ? stripUndefined(v.shadowingSentences.slice(0, 40)) : [],
    clozeDrills: Array.isArray(v.clozeDrills) ? stripUndefined(v.clozeDrills.slice(0, 40)) : [],
    vocabulary: Array.isArray(v.vocabulary) ? stripUndefined(v.vocabulary.slice(0, 60)) : [],
    grammarPoints: Array.isArray(v.grammarPoints) ? stripUndefined(v.grammarPoints.slice(0, 40)) : [],
    comprehensionQuiz: Array.isArray(v.comprehensionQuiz) ? stripUndefined(v.comprehensionQuiz.slice(0, 30)) : [],
    mediationPrompt: clampString(v.mediationPrompt, 3000),
    analyzedAt: clampString(v.analyzedAt, 40, new Date().toISOString()) || new Date().toISOString(),
  };

  if (typeof v.quizScore === "number" && Number.isFinite(v.quizScore)) {
    payload.quizScore = Math.min(100, Math.max(0, Math.round(v.quizScore)));
  }
  if (v.promptEvaluation && typeof v.promptEvaluation === "object") {
    payload.promptEvaluation = stripUndefined(v.promptEvaluation);
  }
  return payload;
}

export function normalizeCloudProfileForToday(
  raw: Record<string, unknown>,
  firebaseUser: FirebaseUser,
  submissions: ProductionSubmission[],
  videoAnalyses: VideoAnalysisResult[]
): { profile: UserProfile; needsRolloverSave: boolean } {
  const today = getTodayKey();
  const safeLang: UiLanguage = VALID_LANGS.includes(raw.language as UiLanguage)
    ? (raw.language as UiLanguage)
    : "ar";
  const safeLevel: CefrLevel = VALID_LEVELS.includes(raw.level as CefrLevel)
    ? (raw.level as CefrLevel)
    : "A2";

  let dailyTasksDate = clampString(raw.dailyTasksDate, 20, today) || today;
  let dailyTasks = Array.isArray(raw.dailyTasks)
    ? (raw.dailyTasks as DailyTask[])
    : buildDefaultDailyTasks(safeLevel);
  let streakDays = toNonNegInt(raw.streakDays, 10000) || 1;
  let lastActiveDate = clampString(raw.lastActiveDate, 20, today) || today;
  let needsRolloverSave = false;

  if (dailyTasksDate !== today) {
    const customTasks = dailyTasks
      .filter((t) => t.isCustom)
      .map((t) => ({ ...t, completed: false }));
    dailyTasks = [...buildDefaultDailyTasks(safeLevel), ...customTasks];
    dailyTasksDate = today;
    needsRolloverSave = true;
  }

  if (lastActiveDate !== today) {
    const last = new Date(lastActiveDate);
    const now = new Date(today);
    const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    if (!Number.isNaN(diffDays)) {
      streakDays = diffDays === 1 ? streakDays + 1 : diffDays > 1 ? 1 : streakDays;
    }
    lastActiveDate = today;
    needsRolloverSave = true;
  }

  const createdVal = raw.createdAt;
  const createdAtIso =
    createdVal instanceof Timestamp
      ? createdVal.toDate().toISOString()
      : typeof createdVal === "string"
      ? createdVal
      : new Date().toISOString();

  const profile: UserProfile = {
    id: firebaseUser.uid,
    name: clampString(raw.name, 100) || firebaseUser.displayName || "Estudiante",
    email: clampString(raw.email, 200) || firebaseUser.email || "",
    photoUrl: clampString(raw.photoUrl, 2000) || firebaseUser.photoURL || "",
    isCloud: true,
    language: safeLang,
    level: safeLevel,
    createdAt: createdAtIso,
    dailyTasksDate,
    dailyTasks,
    stats: {
      grammarScores: (raw.grammarScores as Record<string, number>) || {},
      readingScores: (raw.readingScores as Record<string, number>) || {},
      listeningScores: (raw.listeningScores as Record<string, number>) || {},
      productionSubmissions: [...submissions].sort((a, b) =>
        (b.submittedAt || "").localeCompare(a.submittedAt || "")
      ),
      videoAnalyses: [...videoAnalyses].sort((a, b) =>
        (b.analyzedAt || "").localeCompare(a.analyzedAt || "")
      ),
      totalAttempts: toNonNegInt(raw.totalAttempts, 1000000),
      totalCorrect: toNonNegInt(raw.totalCorrect, 1000000),
      xp: toNonNegInt(raw.xp, 10000000),
      streakDays,
      lastActiveDate,
      weeklyActivity: (raw.weeklyActivity as Record<string, number>) || { [today]: 0 },
    },
  };

  return { profile, needsRolloverSave };
}

export async function ensureCloudUserProfile(
  firebaseUser: FirebaseUser,
  preferredLang: UiLanguage,
  seedFromLocal?: UserProfile | null,
  preferredLevel?: CefrLevel
): Promise<void> {
  const userPath = `users/${firebaseUser.uid}`;
  const userRef = doc(db, "users", firebaseUser.uid);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (snap.exists()) {
    return;
  }

  const today = getTodayKey();
  const initialLevel: CefrLevel = preferredLevel && VALID_LEVELS.includes(preferredLevel)
    ? preferredLevel
    : "A2";
  const baseProfile: UserProfile = seedFromLocal
    ? {
        ...seedFromLocal,
        id: firebaseUser.uid,
        name: firebaseUser.displayName?.trim() || seedFromLocal.name,
        email: firebaseUser.email || "",
        photoUrl: firebaseUser.photoURL || "",
        isCloud: true,
        isTrial: false,
      }
    : {
        id: firebaseUser.uid,
        name:
          firebaseUser.displayName?.trim() ||
          firebaseUser.email?.split("@")[0] ||
          "Estudiante",
        email: firebaseUser.email || "",
        photoUrl: firebaseUser.photoURL || "",
        isCloud: true,
        language: preferredLang,
        level: initialLevel,
        createdAt: new Date().toISOString(),
        dailyTasksDate: today,
        dailyTasks: buildDefaultDailyTasks(initialLevel),
        stats: createEmptyStats(),
      };

  const payload = {
    ...buildCoreProfilePayload(firebaseUser.uid, baseProfile),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(userRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, userPath);
  }

  if (seedFromLocal) {
    for (const sub of seedFromLocal.stats.productionSubmissions || []) {
      const subPath = `users/${firebaseUser.uid}/productionSubmissions/${sub.id}`;
      try {
        await setDoc(doc(db, "users", firebaseUser.uid, "productionSubmissions", sub.id), {
          ...buildSubmissionPayload(firebaseUser.uid, sub),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, subPath);
      }
    }
    for (const video of seedFromLocal.stats.videoAnalyses || []) {
      const videoPath = `users/${firebaseUser.uid}/videoAnalyses/${video.id}`;
      try {
        await setDoc(doc(db, "users", firebaseUser.uid, "videoAnalyses", video.id), {
          ...buildVideoAnalysisPayload(firebaseUser.uid, video),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, videoPath);
      }
    }
  }
}

export interface CloudSyncHandles {
  unsubscribe: () => void;
}

export function subscribeToCloudUserData(
  firebaseUser: FirebaseUser,
  onStateChange: (state: {
    rawProfile: Record<string, unknown> | null;
    submissions: ProductionSubmission[];
    videoAnalyses: VideoAnalysisResult[];
    knownSubmissionIds: Set<string>;
    knownVideoIds: Set<string>;
  }) => void,
  onError: (err: Error) => void
): CloudSyncHandles {
  let rawProfile: Record<string, unknown> | null = null;
  let submissions: ProductionSubmission[] = [];
  let videoAnalyses: VideoAnalysisResult[] = [];
  let knownSubmissionIds = new Set<string>();
  let knownVideoIds = new Set<string>();

  const emit = () => {
    onStateChange({
      rawProfile,
      submissions,
      videoAnalyses,
      knownSubmissionIds,
      knownVideoIds,
    });
  };

  const userPath = `users/${firebaseUser.uid}`;
  const unsubUser = onSnapshot(
    doc(db, "users", firebaseUser.uid),
    (snapshot) => {
      rawProfile = snapshot.exists() ? (snapshot.data() as Record<string, unknown>) : null;
      emit();
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, userPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  const subsPath = `users/${firebaseUser.uid}/productionSubmissions`;
  const unsubSubs = onSnapshot(
    collection(db, "users", firebaseUser.uid, "productionSubmissions"),
    (snapshot) => {
      const nextSubs: ProductionSubmission[] = [];
      const nextIds = new Set<string>();
      snapshot.forEach((docSnap) => {
        nextIds.add(docSnap.id);
        const d = docSnap.data() as ProductionSubmission;
        nextSubs.push({
          id: d.id || docSnap.id,
          taskId: d.taskId,
          taskTitle: d.taskTitle,
          taskType: d.taskType,
          response: d.response,
          evaluation: d.evaluation,
          submittedAt: d.submittedAt,
        });
      });
      submissions = nextSubs;
      knownSubmissionIds = nextIds;
      emit();
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, subsPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  const videosPath = `users/${firebaseUser.uid}/videoAnalyses`;
  const unsubVideos = onSnapshot(
    collection(db, "users", firebaseUser.uid, "videoAnalyses"),
    (snapshot) => {
      const nextVideos: VideoAnalysisResult[] = [];
      const nextIds = new Set<string>();
      snapshot.forEach((docSnap) => {
        nextIds.add(docSnap.id);
        const d = docSnap.data() as VideoAnalysisResult;
        nextVideos.push({
          ...d,
          id: d.id || docSnap.id,
        });
      });
      videoAnalyses = nextVideos;
      knownVideoIds = nextIds;
      emit();
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, videosPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  return {
    unsubscribe: () => {
      unsubUser();
      unsubSubs();
      unsubVideos();
    },
  };
}

export async function persistCloudUserUpdate(
  uid: string,
  prevUser: UserProfile | null,
  nextUser: UserProfile,
  knownSubmissionIds: Set<string>,
  knownVideoIds: Set<string>
): Promise<void> {
  const userPath = `users/${uid}`;
  const userRef = doc(db, "users", uid);
  const core = buildCoreProfilePayload(uid, nextUser);

  try {
    await updateDoc(userRef, {
      name: core.name,
      email: core.email,
      photoUrl: core.photoUrl,
      language: core.language,
      level: core.level,
      dailyTasksDate: core.dailyTasksDate,
      dailyTasks: core.dailyTasks,
      grammarScores: core.grammarScores,
      readingScores: core.readingScores,
      listeningScores: core.listeningScores,
      totalAttempts: core.totalAttempts,
      totalCorrect: core.totalCorrect,
      xp: core.xp,
      streakDays: core.streakDays,
      lastActiveDate: core.lastActiveDate,
      weeklyActivity: core.weeklyActivity,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  // Handle full reset or clear-all video analyses
  const prevSubs = prevUser?.stats.productionSubmissions || [];
  const nextSubs = nextUser.stats.productionSubmissions || [];
  if (prevSubs.length > 0 && nextSubs.length === 0) {
    await clearSubcollectionDocs(uid, "productionSubmissions");
  } else {
    for (const sub of nextSubs) {
      const prevSub = prevSubs.find((p) => p.id === sub.id);
      if (!prevSub || JSON.stringify(prevSub) !== JSON.stringify(sub)) {
        const subRef = doc(db, "users", uid, "productionSubmissions", sub.id);
        const subPath = `users/${uid}/productionSubmissions/${sub.id}`;
        const subData = buildSubmissionPayload(uid, sub);
        if (knownSubmissionIds.has(sub.id)) {
          try {
            await updateDoc(subRef, {
              taskId: subData.taskId,
              taskTitle: subData.taskTitle,
              taskType: subData.taskType,
              response: subData.response,
              evaluation: subData.evaluation,
              submittedAt: subData.submittedAt,
              updatedAt: serverTimestamp(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, subPath);
          }
        } else {
          knownSubmissionIds.add(sub.id);
          try {
            await setDoc(subRef, {
              ...subData,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, subPath);
          }
        }
      }
    }
  }

  const prevVideos = prevUser?.stats.videoAnalyses || [];
  const nextVideos = nextUser.stats.videoAnalyses || [];
  if (prevVideos.length > 0 && nextVideos.length === 0) {
    await clearSubcollectionDocs(uid, "videoAnalyses");
    knownVideoIds.clear();
  } else {
    for (const video of nextVideos) {
      const prevVid = prevVideos.find((p) => p.id === video.id);
      if (!prevVid || JSON.stringify(prevVid) !== JSON.stringify(video)) {
        const vidRef = doc(db, "users", uid, "videoAnalyses", video.id);
        const vidPath = `users/${uid}/videoAnalyses/${video.id}`;
        const vidData = buildVideoAnalysisPayload(uid, video);
        if (knownVideoIds.has(video.id)) {
          const { id: _id, uid: _uid, ...mutableFields } = vidData;
          try {
            await updateDoc(vidRef, {
              ...mutableFields,
              updatedAt: serverTimestamp(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, vidPath);
          }
        } else {
          knownVideoIds.add(video.id);
          try {
            await setDoc(vidRef, {
              ...vidData,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, vidPath);
          }
        }
      }
    }
  }
}

async function clearSubcollectionDocs(
  uid: string,
  subcollectionName: "productionSubmissions" | "videoAnalyses"
): Promise<void> {
  const colPath = `users/${uid}/${subcollectionName}`;
  let snap;
  try {
    snap = await getDocs(collection(db, "users", uid, subcollectionName));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
  if (snap.empty) return;

  const docs = snap.docs;
  for (let i = 0; i < docs.length; i += 400) {
    const batch = writeBatch(db);
    for (const d of docs.slice(i, i + 400)) {
      batch.delete(d.ref);
    }
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, colPath);
    }
  }
}

export async function deleteCloudUserData(uid: string): Promise<void> {
  await clearSubcollectionDocs(uid, "productionSubmissions");
  await clearSubcollectionDocs(uid, "videoAnalyses");
  const userPath = `users/${uid}`;
  try {
    await deleteDoc(doc(db, "users", uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, userPath);
  }
  try {
    await deleteDoc(doc(db, "accessCodes", uid));
  } catch {
    // ignore if absent
  }
  try {
    await deleteDoc(doc(db, "accessRequests", uid));
  } catch {
    // ignore if absent
  }
}
