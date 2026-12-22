import { apiFetch } from "../utils/apiFetch";
import { apiUrl } from "../utils/apiUrl";
import type { User as FirebaseUser } from "firebase/auth";
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocFromServer,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import type { UiLanguage } from "../types";

export const ADMIN_EMAIL = "learnwithbrotes@gmail.com";

export type AccessRequestStatus = "pending" | "code_issued" | "approved" | "revoked";

export interface AccessRequestRecord {
  uid: string;
  email: string;
  displayName: string;
  photoUrl: string;
  language: UiLanguage;
  status: AccessRequestStatus;
  requestedAtIso: string;
  approvedAtIso?: string;
}

export function isAdminEmail(email: string | null | undefined): boolean {
  return (email || "").trim().toLowerCase() === ADMIN_EMAIL;
}

export function normalizeAccessCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function generateReadableOneTimeCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]);
  return `AV-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}`;
}

export async function hashUserBoundAccessCode(uid: string, rawCode: string): Promise<string> {
  const normalized = normalizeAccessCode(rawCode);
  const encoded = new TextEncoder().encode(`${uid}:${normalized}`);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === "string") return value;
  return new Date().toISOString();
}

function mapDocToAccessRequest(id: string, raw: Record<string, unknown>): AccessRequestRecord {
  const langRaw = raw.language;
  const language: UiLanguage =
    langRaw === "ar" || langRaw === "es" || langRaw === "en" || langRaw === "fr"
      ? langRaw
      : "ar";
  const statusRaw = raw.status;
  const status: AccessRequestStatus =
    statusRaw === "pending" ||
    statusRaw === "code_issued" ||
    statusRaw === "approved" ||
    statusRaw === "revoked"
      ? statusRaw
      : "pending";

  return {
    uid: typeof raw.uid === "string" ? raw.uid : id,
    email: typeof raw.email === "string" ? raw.email : "",
    displayName: typeof raw.displayName === "string" ? raw.displayName : "Estudiante",
    photoUrl: typeof raw.photoUrl === "string" ? raw.photoUrl : "",
    language,
    status,
    requestedAtIso: timestampToIso(raw.requestedAt),
    ...(raw.approvedAt ? { approvedAtIso: timestampToIso(raw.approvedAt) } : {}),
  };
}

export async function notifyAdminForAccess(firebaseUser: FirebaseUser): Promise<{
  ok: boolean;
  emailSent: boolean;
  rateLimited?: boolean;
  adminEmail: string;
}> {
  try {
    const idToken = await firebaseUser.getIdToken();
    const res = await apiFetch(apiUrl("/api/access/notify-admin"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        appUrl: typeof window !== "undefined" ? window.location.origin : "",
      }),
    });
    if (!res.ok) {
      return { ok: false, emailSent: false, adminEmail: ADMIN_EMAIL };
    }
    const data = (await res.json()) as {
      ok?: boolean;
      emailSent?: boolean;
      rateLimited?: boolean;
      adminEmail?: string;
    };
    return {
      ok: Boolean(data.ok),
      emailSent: Boolean(data.emailSent),
      rateLimited: Boolean(data.rateLimited),
      adminEmail: data.adminEmail || ADMIN_EMAIL,
    };
  } catch {
    return { ok: false, emailSent: false, adminEmail: ADMIN_EMAIL };
  }
}

export async function fetchEmailDeliveryStatus(firebaseUser: FirebaseUser): Promise<{
  emailConfigured: boolean;
  adminEmail: string;
}> {
  try {
    const idToken = await firebaseUser.getIdToken();
    const res = await apiFetch(apiUrl("/api/access/email-status"), {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (!res.ok) return { emailConfigured: false, adminEmail: ADMIN_EMAIL };
    const data = (await res.json()) as { emailConfigured?: boolean; adminEmail?: string };
    return {
      emailConfigured: Boolean(data.emailConfigured),
      adminEmail: data.adminEmail || ADMIN_EMAIL,
    };
  } catch {
    return { emailConfigured: false, adminEmail: ADMIN_EMAIL };
  }
}

export async function ensurePendingAccessRequest(
  firebaseUser: FirebaseUser,
  language: UiLanguage
): Promise<{ created: boolean; existingStatus: AccessRequestStatus; emailSent: boolean }> {
  if (isAdminEmail(firebaseUser.email)) {
    return { created: false, existingStatus: "approved", emailSent: false };
  }

  const reqPath = `accessRequests/${firebaseUser.uid}`;
  const reqRef = doc(db, "accessRequests", firebaseUser.uid);

  let snap;
  try {
    snap = await getDoc(reqRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, reqPath);
  }

  if (snap.exists()) {
    const data = snap.data() as Record<string, unknown>;
    const existingStatus = mapDocToAccessRequest(snap.id, data).status;
    return { created: false, existingStatus, emailSent: false };
  }

  const displayName = (
    firebaseUser.displayName?.trim() ||
    firebaseUser.email?.split("@")[0] ||
    "Estudiante"
  ).slice(0, 120);

  try {
    await setDoc(reqRef, {
      uid: firebaseUser.uid,
      email: (firebaseUser.email || "").slice(0, 200),
      displayName,
      photoUrl: (firebaseUser.photoURL || "").slice(0, 2000),
      language,
      status: "pending",
      requestedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, reqPath);
  }

  const notifyRes = await notifyAdminForAccess(firebaseUser);
  return {
    created: true,
    existingStatus: "pending",
    emailSent: notifyRes.emailSent,
  };
}

export async function checkServerAccessRequest(
  uid: string
): Promise<AccessRequestRecord | null> {
  const reqPath = `accessRequests/${uid}`;
  try {
    const snap = await getDocFromServer(doc(db, "accessRequests", uid));
    if (!snap.exists()) return null;
    return mapDocToAccessRequest(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, reqPath);
  }
}

export function subscribeToOwnAccessRequest(
  uid: string,
  onData: (record: AccessRequestRecord | null) => void,
  onError: (err: Error) => void
): () => void {
  const reqPath = `accessRequests/${uid}`;
  return onSnapshot(
    doc(db, "accessRequests", uid),
    { includeMetadataChanges: true },
    (snapshot) => {
      // Never treat uncommitted optimistic local writes (e.g. an in-flight/rejected passcode batch) as server-approved
      if (snapshot.metadata.hasPendingWrites) {
        return;
      }
      if (!snapshot.exists()) {
        onData(null);
        return;
      }
      onData(mapDocToAccessRequest(snapshot.id, snapshot.data() as Record<string, unknown>));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, reqPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function redeemUserBoundAccessCode(
  firebaseUser: FirebaseUser,
  rawCode: string
): Promise<{ success: boolean }> {
  const normalizedCode = normalizeAccessCode(rawCode);
  if (normalizedCode.length < 4 || normalizedCode.length > 64) {
    return { success: false };
  }

  const batch = writeBatch(db);
  const codeRef = doc(db, "accessCodes", firebaseUser.uid);
  const reqRef = doc(db, "accessRequests", firebaseUser.uid);

  batch.update(codeRef, {
    used: true,
    submittedCode: normalizedCode,
    redeemedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.update(reqRef, {
    status: "approved",
    approvedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    const confirmed = await getDocFromServer(reqRef);
    return {
      success: confirmed.exists() && confirmed.data()?.status === "approved",
    };
  } catch {
    return { success: false };
  }
}

export function subscribeAllAccessRequests(
  onData: (requests: AccessRequestRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const colPath = "accessRequests";
  const q = query(collection(db, "accessRequests"), orderBy("requestedAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) =>
        mapDocToAccessRequest(d.id, d.data() as Record<string, unknown>)
      );
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function issueUserBoundPasscode(
  adminUser: FirebaseUser,
  targetRequest: AccessRequestRecord,
  customCode?: string
): Promise<{ code: string }> {
  const candidate =
    customCode && normalizeAccessCode(customCode).length >= 4
      ? customCode.trim().toUpperCase()
      : generateReadableOneTimeCode();
  const normalized = normalizeAccessCode(candidate);
  if (normalized.length < 4 || normalized.length > 64) {
    throw new Error("Code must contain between 4 and 64 letters or digits.");
  }

  const codeHash = await hashUserBoundAccessCode(targetRequest.uid, candidate);
  const codeRef = doc(db, "accessCodes", targetRequest.uid);
  const reqRef = doc(db, "accessRequests", targetRequest.uid);

  const existingCodeSnap = await getDoc(codeRef);
  const batch = writeBatch(db);

  if (existingCodeSnap.exists()) {
    batch.update(codeRef, {
      codeHash,
      used: false,
      issuedBy: (adminUser.email || ADMIN_EMAIL).slice(0, 200),
      submittedCode: deleteField(),
      redeemedAt: deleteField(),
      updatedAt: serverTimestamp(),
    });
  } else {
    batch.set(codeRef, {
      uid: targetRequest.uid,
      email: targetRequest.email.slice(0, 200),
      codeHash,
      used: false,
      issuedBy: (adminUser.email || ADMIN_EMAIL).slice(0, 200),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  batch.update(reqRef, {
    status: "code_issued",
    approvedAt: deleteField(),
    updatedAt: serverTimestamp(),
  });

  await batch.commit();
  return { code: candidate };
}

export async function sendStudentPasscodeEmail(
  adminUser: FirebaseUser,
  studentEmail: string,
  studentName: string,
  code: string
): Promise<{ ok: boolean; emailSent: boolean }> {
  try {
    const idToken = await adminUser.getIdToken();
    const res = await apiFetch(apiUrl("/api/access/send-student-code"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ studentEmail, studentName, code }),
    });
    if (!res.ok) return { ok: false, emailSent: false };
    const data = (await res.json()) as { ok?: boolean; emailSent?: boolean };
    return {
      ok: Boolean(data.ok),
      emailSent: Boolean(data.emailSent),
    };
  } catch {
    return { ok: false, emailSent: false };
  }
}

export async function updateAccessRequestStatus(
  targetUid: string,
  nextStatus: "approved" | "revoked"
): Promise<void> {
  const reqPath = `accessRequests/${targetUid}`;
  const reqRef = doc(db, "accessRequests", targetUid);
  try {
    if (nextStatus === "approved") {
      await updateDoc(reqRef, {
        status: "approved",
        approvedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(reqRef, {
        status: "revoked",
        approvedAt: deleteField(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, reqPath);
  }
}

export async function deleteAccessRequestAndCode(targetUid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "accessCodes", targetUid));
  } catch {
    // ignore if no code exists yet
  }
  try {
    await deleteDoc(doc(db, "accessRequests", targetUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `accessRequests/${targetUid}`);
  }
}

