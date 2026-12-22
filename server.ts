import "dotenv/config";
import crypto from "crypto";
import dns from "dns/promises";
import express from "express";
import fs from "fs";
import net from "net";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "learnwithbrotes@gmail.com").trim().toLowerCase();

function loadFirebaseProjectId(): string {
  try {
    const cfgPath = path.resolve(__dirname, "firebase-applet-config.json");
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, "utf8")) as { projectId?: string };
      if (typeof parsed.projectId === "string" && parsed.projectId.trim()) {
        return parsed.projectId.trim();
      }
    }
  } catch {
    // ignore config read error
  }
  return process.env.FIREBASE_PROJECT_ID || "";
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();
const GOOGLE_CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

let cachedGoogleCerts: Record<string, string> = {};
let cachedCertsExpiresAt = 0;

async function getGooglePublicCerts(): Promise<Record<string, string>> {
  if (Date.now() < cachedCertsExpiresAt && Object.keys(cachedGoogleCerts).length > 0) {
    return cachedGoogleCerts;
  }
  const resp = await fetch(GOOGLE_CERTS_URL);
  if (!resp.ok) {
    throw new Error("Unable to load Google token verification certificates.");
  }
  const cacheControl = resp.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Math.max(60, parseInt(maxAgeMatch[1], 10)) : 3600;
  cachedGoogleCerts = (await resp.json()) as Record<string, string>;
  cachedCertsExpiresAt = Date.now() + maxAgeSec * 1000;
  return cachedGoogleCerts;
}

interface VerifiedFirebaseToken {
  uid: string;
  email: string;
  name: string;
  emailVerified: boolean;
}

async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseToken> {
  if (!FIREBASE_PROJECT_ID) {
    throw new Error("Firebase project ID is not configured.");
  }
  const parts = idToken.split(".");
  if (parts.length !== 3) {
    throw new Error("Malformed authentication token.");
  }
  const [headerB64, payloadB64, sigB64] = parts;
  const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf8")) as {
    alg?: string;
    kid?: string;
  };
  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Unsupported token header.");
  }

  let certs = await getGooglePublicCerts();
  let certPem = certs[header.kid];
  if (!certPem) {
    cachedCertsExpiresAt = 0;
    certs = await getGooglePublicCerts();
    certPem = certs[header.kid];
  }
  if (!certPem) {
    throw new Error("Signing certificate not found for authentication token.");
  }

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signature = Buffer.from(sigB64, "base64url");
  if (!verifier.verify(certPem, signature)) {
    throw new Error("Invalid authentication token signature.");
  }

  const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as {
    aud?: string;
    iss?: string;
    sub?: string;
    uid?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
    name?: string;
  };

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
  if (payload.aud !== FIREBASE_PROJECT_ID || payload.iss !== expectedIssuer) {
    throw new Error("Authentication token audience or issuer mismatch.");
  }
  if (typeof payload.exp !== "number" || payload.exp <= nowSec) {
    throw new Error("Authentication token has expired.");
  }
  if (typeof payload.iat !== "number" || payload.iat > nowSec + 300) {
    throw new Error("Authentication token issued-at timestamp is invalid.");
  }
  const uid = (payload.sub || payload.uid || "").trim();
  const email = (payload.email || "").trim();
  if (!uid || !email || payload.email_verified !== true) {
    throw new Error("Verified Google email account is required.");
  }

  return {
    uid,
    email,
    name: (payload.name || email.split("@")[0] || "Estudiante").trim().slice(0, 120),
    emailVerified: true,
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getEmailProviderConfig(): {
  configured: boolean;
  mode: "resend" | "smtp" | "none";
} {
  if ((process.env.RESEND_API_KEY || "").trim().length > 0) {
    return { configured: true, mode: "resend" };
  }
  const smtpPass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || "").trim();
  const smtpUser = (process.env.SMTP_USER || ADMIN_EMAIL).trim();
  if (smtpPass.length > 0 && smtpUser.length > 0) {
    return { configured: true, mode: "smtp" };
  }
  return { configured: false, mode: "none" };
}

async function sendEmailMessage(params: {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<{ sent: boolean; provider: "resend" | "smtp" | "none"; error?: string }> {
  const provider = getEmailProviderConfig();
  if (!provider.configured) {
    return { sent: false, provider: "none" };
  }

  const fromAddress = (
    process.env.EMAIL_FROM ||
    process.env.SMTP_USER ||
    ADMIN_EMAIL
  ).trim();

  if (provider.mode === "resend") {
    const apiKey = (process.env.RESEND_API_KEY || "").trim();
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress.includes("<") ? fromAddress : `AulaViva <${fromAddress}>`,
        to: [params.to],
        subject: params.subject,
        text: params.text,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      return {
        sent: false,
        provider: "resend",
        error: `Resend failed (${res.status}): ${errBody.slice(0, 200)}`,
      };
    }
    return { sent: true, provider: "resend" };
  }

  const smtpHost = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpUser = (process.env.SMTP_USER || ADMIN_EMAIL).trim();
  const smtpPass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || "").trim();

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromAddress.includes("<") ? fromAddress : `AulaViva <${fromAddress}>`,
      to: params.to,
      subject: params.subject,
      text: params.text,
      html: params.html,
      ...(params.replyTo ? { replyTo: params.replyTo } : {}),
    });
    return { sent: true, provider: "smtp" };
  } catch (err) {
    return {
      sent: false,
      provider: "smtp",
      error: err instanceof Error ? err.message : "SMTP delivery failed.",
    };
  }
}

const adminAlertRateLimit = new Map<string, number>();

interface AuthenticatedRequest extends express.Request {
  firebaseUser?: VerifiedFirebaseToken;
}

function extractBearerToken(req: express.Request): string {
  const authHeader = String(req.headers.authorization || "");
  return authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
}

async function requireFirebaseAuth(
  req: AuthenticatedRequest,
  res: express.Response,
  next: express.NextFunction
): Promise<void> {
  const idToken = extractBearerToken(req);
  if (!idToken) {
    res.status(401).json({ error: "Google sign-in is required for this feature." });
    return;
  }
  try {
    req.firebaseUser = await verifyFirebaseIdToken(idToken);
    next();
  } catch (err) {
    res.status(401).json({
      error: err instanceof Error ? err.message : "Invalid authentication token.",
    });
  }
}

async function optionalFirebaseAuth(
  req: AuthenticatedRequest,
  res: express.Response,
  next: express.NextFunction
): Promise<void> {
  const idToken = extractBearerToken(req);
  if (!idToken) {
    next();
    return;
  }
  try {
    req.firebaseUser = await verifyFirebaseIdToken(idToken);
    next();
  } catch (err) {
    res.status(401).json({
      error: err instanceof Error ? err.message : "Invalid authentication token.",
    });
  }
}

function createRateLimiter(opts: {
  name: string;
  windowMs: number;
  maxAuthenticated: number;
  maxAnonymous: number;
}): express.RequestHandler {
  const store = new Map<string, { count: number; resetAt: number }>();

  return (req: AuthenticatedRequest, res, next) => {
    const now = Date.now();
    if (store.size > 2500) {
      for (const [k, entry] of store.entries()) {
        if (entry.resetAt <= now) store.delete(k);
      }
    }

    const identity = req.firebaseUser
      ? `${opts.name}:uid:${req.firebaseUser.uid}`
      : `${opts.name}:ip:${req.ip || req.socket.remoteAddress || "unknown"}`;
    const limit = req.firebaseUser ? opts.maxAuthenticated : opts.maxAnonymous;

    const current = store.get(identity);
    if (!current || current.resetAt <= now) {
      store.set(identity, { count: 1, resetAt: now + opts.windowMs });
      next();
      return;
    }

    if (current.count >= limit) {
      const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({
        error: "Rate limit exceeded. Please wait a moment and try again.",
      });
      return;
    }

    current.count += 1;
    next();
  };
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function extractReadableError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || "Unknown error");
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string; status?: string; code?: number } };
    if (parsed?.error?.message) {
      return parsed.error.message;
    }
  } catch {
    // not JSON
  }
  return raw;
}

function isRetryableGeminiError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || "")).toLowerCase();
  return (
    msg.includes("503") ||
    msg.includes("500") ||
    msg.includes("429") ||
    msg.includes("unavailable") ||
    msg.includes("high demand") ||
    msg.includes("demand") ||
    msg.includes("temporar") ||
    msg.includes("try again") ||
    msg.includes("resource_exhausted") ||
    msg.includes("overloaded") ||
    msg.includes("timeout") ||
    msg.includes("econnreset") ||
    msg.includes("fetch failed")
  );
}

function safeParseJsonObject<T = Record<string, unknown>>(rawText: string): T {
  let cleaned = (rawText || "").trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as T;
    }
    throw new Error("Model returned an invalid JSON structure. Please try again.");
  }
}

async function generateWithRetry(
  ai: GoogleGenAI,
  params: {
    contents: unknown;
    config?: Record<string, unknown>;
    primaryModel?: string;
    fallbackModel?: string;
  }
) {
  const primary = params.primaryModel || "gemini-4-hydrogen";
  const fallback = params.fallbackModel || "gemini-3.1-flash-lite";
  const attempts: Array<{ model: string; delayMs: number }> = [
    { model: primary, delayMs: 0 },
    { model: fallback, delayMs: 900 },
    { model: primary, delayMs: 1800 },
    { model: fallback, delayMs: 2600 },
  ];

  let lastError: unknown = null;
  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      const jitter = Math.floor(Math.random() * 250);
      await new Promise((r) => setTimeout(r, attempt.delayMs + jitter));
    }

    // Omit thinkingConfig on gemini-3.1-flash-lite so it uses its native default cleanly
    let attemptConfig = params.config;
    if (attemptConfig && attempt.model === "gemini-3.1-flash-lite" && "thinkingConfig" in attemptConfig) {
      const { thinkingConfig: _ignored, ...restConfig } = attemptConfig;
      attemptConfig = restConfig;
    }

    try {
      return await ai.models.generateContent({
        model: attempt.model,
        contents: params.contents as never,
        config: attemptConfig as never,
      });
    } catch (err) {
      lastError = err;
      if (!isRetryableGeminiError(err)) {
        throw err;
      }
    }
  }
  throw lastError;
}

function prepareTranscriptForPrompt(rawTranscript: string, maxChars = 24000): string {
  const sanitized = rawTranscript
    .replace(/\u0000/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (sanitized.length <= maxChars) return sanitized;

  const headLen = Math.floor(maxChars * 0.55);
  const tailLen = Math.floor(maxChars * 0.4);
  return `${sanitized.slice(0, headLen)}\n\n[...]\n\n${sanitized.slice(-tailLen)}`;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function extractYouTubeVideoId(url: string): string | null {
  try {
    const trimmed = url.trim();
    if (YOUTUBE_ID_REGEX.test(trimmed)) return trimmed;
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    let candidate: string | null = null;
    if (host === "youtu.be" || host.endsWith(".youtu.be")) {
      candidate = parsed.pathname.replace(/^\//, "").split("/")[0] || null;
    } else if (
      host === "youtube.com" ||
      host.endsWith(".youtube.com") ||
      host === "youtube-nocookie.com" ||
      host.endsWith(".youtube-nocookie.com")
    ) {
      const v = parsed.searchParams.get("v");
      if (v) {
        candidate = v;
      } else {
        const parts = parsed.pathname.split("/").filter(Boolean);
        if ((parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") && parts[1]) {
          candidate = parts[1];
        }
      }
    }
    return candidate && YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
  } catch {
    return null;
  }
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/\n+/g, " ")
    .trim();
}

function formatTimestamp(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b, c] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 0 && c === 0) return true;
  if (a === 192 && b === 168) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a >= 224) return true;
  return false;
}

function isPrivateOrReservedIp(rawIp: string): boolean {
  const clean = rawIp.trim().toLowerCase().replace(/^\[|\]$/g, "").split("%")[0];
  if (net.isIPv4(clean)) {
    return isPrivateOrReservedIpv4(clean);
  }
  if (!net.isIPv6(clean)) {
    return true;
  }
  if (clean === "::" || clean === "::1") return true;
  if (clean.startsWith("::ffff:")) {
    const embedded = clean.slice(7);
    if (net.isIPv4(embedded)) return isPrivateOrReservedIpv4(embedded);
    const hexMatch = embedded.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hexMatch) {
      const hi = parseInt(hexMatch[1], 16);
      const lo = parseInt(hexMatch[2], 16);
      const ipv4 = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
      return isPrivateOrReservedIpv4(ipv4);
    }
    return true;
  }
  const firstSegment = clean.split(":")[0] || "";
  const firstVal = parseInt(firstSegment || "0", 16);
  // fc00::/7 (unique local), fe80::/10 (link-local), ff00::/8 (multicast)
  if ((firstVal & 0xfe00) === 0xfc00) return true;
  if ((firstVal & 0xffc0) === 0xfe80) return true;
  if ((firstVal & 0xff00) === 0xff00) return true;
  return false;
}

function isBlockedHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata"
  ) {
    return true;
  }
  if (net.isIP(host)) {
    return isPrivateOrReservedIp(host);
  }
  return false;
}

async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only HTTP and HTTPS URLs are supported.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("URLs containing embedded credentials are not allowed.");
  }
  if (isBlockedHostname(parsed.hostname)) {
    throw new Error("Private or local network URLs cannot be fetched by the server.");
  }
  const cleanHost = parsed.hostname.replace(/^\[|\]$/g, "");
  if (!net.isIP(cleanHost)) {
    const resolved = await dns.lookup(cleanHost, { all: true });
    if (!resolved || resolved.length === 0) {
      throw new Error("Unable to resolve target host.");
    }
    for (const entry of resolved) {
      if (isPrivateOrReservedIp(entry.address)) {
        throw new Error("Private or local network IP addresses cannot be fetched by the server.");
      }
    }
  }
  return parsed;
}

async function safeExternalFetch(
  rawUrl: string,
  init: RequestInit = {},
  maxRedirects = 3
): Promise<Response> {
  let currentUrl = rawUrl;
  for (let hop = 0; hop <= maxRedirects; hop += 1) {
    await assertSafePublicUrl(currentUrl);
    const response = await fetch(currentUrl, {
      ...init,
      redirect: "manual",
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) {
        return response;
      }
      if (hop === maxRedirects) {
        throw new Error("Too many redirects while fetching external URL.");
      }
      currentUrl = new URL(location, currentUrl).toString();
      continue;
    }
    return response;
  }
  throw new Error("Unable to fetch external URL safely.");
}

function extractVimeoId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const match = parsed.pathname.match(/\/(?:video\/)?(\d+)/);
      return match?.[1] || null;
    }
    return null;
  } catch {
    return null;
  }
}

function extractDailymotionId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    if (host === "dai.ly") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      return id || null;
    }
    if (host === "dailymotion.com" || host.endsWith(".dailymotion.com")) {
      const match = parsed.pathname.match(/\/(?:embed\/)?video\/([a-zA-Z0-9]+)/);
      return match?.[1] || null;
    }
    return null;
  } catch {
    return null;
  }
}

function isDirectMediaUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return /\.(mp4|webm|mov|m4v|ogv|ogg|mp3|wav|m4a|aac)(\?.*)?$/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

function parseVttOrSrtToTimestamped(raw: string): string {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let currentStamp = "";
  let buffer: string[] = [];

  const flush = () => {
    const text = buffer.join(" ").replace(/<[^>]+>/g, "").trim();
    if (text) {
      out.push(currentStamp ? `[${currentStamp}] ${text}` : text);
    }
    buffer = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line === "WEBVTT" || /^\d+$/.test(line)) {
      if (!line) flush();
      continue;
    }
    const timeMatch = line.match(/^(?:(\d{1,2}):)?(\d{2}):(\d{2})[.,]\d{3}\s*-->/);
    if (timeMatch) {
      flush();
      const hrs = timeMatch[1] ? parseInt(timeMatch[1], 10) : 0;
      const mins = parseInt(timeMatch[2], 10) + hrs * 60;
      const secs = parseInt(timeMatch[3], 10);
      currentStamp = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
      continue;
    }
    buffer.push(line);
  }
  flush();
  return out.join("\n");
}

async function transcribeBufferWithGemini(
  buffer: Buffer,
  mimeType: string,
  displayName: string
): Promise<string> {
  const ai = getAiClient();
  const isAudio = mimeType.startsWith("audio/");
  const model = isAudio ? "gemini-3.5-transcribe" : "gemini-4-hydrogen";
  const promptText =
    "Transcribe the spoken audio/speech in this media accurately line by line with [MM:SS] timestamps in its spoken language (Spanish). Output ONLY the timestamped transcript lines, without commentary or markdown.";

  if (buffer.length <= 12 * 1024 * 1024) {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: buffer.toString("base64"),
            },
          },
          { text: promptText },
        ],
      },
    });
    return (response.text || "").trim();
  }

  // Use Gemini Files API for larger media files (12 MB - 50 MB)
  const blob = new Blob([new Uint8Array(buffer)], { type: mimeType });
  const uploaded = await ai.files.upload({
    file: blob,
    config: {
      mimeType,
      displayName: displayName.slice(0, 120) || "uploaded-media",
    },
  });

  try {
    let fileInfo = uploaded;
    let attempts = 0;
    while (fileInfo.state === "PROCESSING" && attempts < 30) {
      await new Promise((r) => setTimeout(r, 2000));
      if (!fileInfo.name) break;
      fileInfo = await ai.files.get({ name: fileInfo.name });
      attempts++;
    }

    if (fileInfo.state === "FAILED") {
      throw new Error("Media file processing failed on Gemini Files API.");
    }

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            fileData: {
              fileUri: fileInfo.uri,
              mimeType: fileInfo.mimeType || mimeType,
            },
          },
          { text: promptText },
        ],
      },
    });
    return (response.text || "").trim();
  } finally {
    if (uploaded.name) {
      ai.files.delete({ name: uploaded.name }).catch(() => {
        // Ignore cleanup error
      });
    }
  }
}

async function fetchYouTubeMetadataAndCaptions(videoId: string): Promise<{
  title: string;
  author: string;
  transcript: string;
  captionsFound: boolean;
  language: string | null;
  source: "youtube" | "gemini" | "unavailable";
  downloadSubtitlesUrl: string;
}> {
  let title = "";
  let author = "";
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const downloadSubtitlesUrl = `https://www.downloadyoutubesubtitles.com/es/?u=${encodeURIComponent(canonicalUrl)}`;

  // Fetch public oEmbed metadata
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`;
    const oembedRes = await fetch(oembedUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (oembedRes.ok) {
      const meta = (await oembedRes.json()) as { title?: string; author_name?: string };
      title = meta.title || "";
      author = meta.author_name || "";
    }
  } catch {
    // Continue to watch page scrape
  }

  // Try direct YouTube watch page captionTracks
  try {
    const watchRes = await fetch(`${canonicalUrl}&hl=es`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
        Cookie: "CONSENT=YES+cb.20210328-17-p0.en+FX+999; SOCS=CAESEwgDEgk0ODE3Nzk3MjQaAmVzIAEaBgiA_LyaBg",
      },
    });
    if (watchRes.ok) {
      const html = await watchRes.text();

      if (!title) {
        const titleMatch = html.match(/<title>(.*?)<\/title>/);
        if (titleMatch?.[1]) {
          title = titleMatch[1].replace(" - YouTube", "").trim();
        }
      }

      const captionsMatch = html.match(/"captionTracks":(\[.*?\])(?=,"audioTracks"|,"translationLanguages"|,"defaultAudioTrackIndex")/);
      if (captionsMatch?.[1]) {
        const tracks = JSON.parse(captionsMatch[1]) as Array<{
          baseUrl?: string;
          languageCode?: string;
          kind?: string;
        }>;

        if (Array.isArray(tracks) && tracks.length > 0) {
          const preferred =
            tracks.find((t) => t.languageCode?.startsWith("es") && t.kind !== "asr") ||
            tracks.find((t) => t.languageCode?.startsWith("es")) ||
            tracks[0];

          if (preferred?.baseUrl && preferred.baseUrl.startsWith("https://")) {
            const captionRes = await fetch(preferred.baseUrl);
            if (captionRes.ok) {
              const xml = await captionRes.text();
              const segments: string[] = [];
              const regex = /<text start="([^"]+)"[^>]*>([\s\S]*?)<\/text>/g;
              let match: RegExpExecArray | null;
              while ((match = regex.exec(xml)) !== null) {
                const startSec = parseFloat(match[1]);
                const cleaned = decodeXmlEntities(match[2].replace(/<[^>]+>/g, ""));
                if (cleaned) {
                  segments.push(`[${formatTimestamp(isNaN(startSec) ? 0 : startSec)}] ${cleaned}`);
                }
              }

              const transcript = segments.join("\n");
              if (transcript.length > 0) {
                return {
                  title,
                  author,
                  transcript,
                  captionsFound: true,
                  language: preferred.languageCode || null,
                  source: "youtube",
                  downloadSubtitlesUrl,
                };
              }
            }
          }
        }
      }
    }
  } catch {
    // Fall through to Gemini YouTube video transcription
  }

  // Fallback: Use Gemini YouTube video understanding to extract spoken transcript
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: {
          parts: [
            {
              fileData: {
                fileUri: canonicalUrl,
              },
            },
            {
              text: "Extract the exact spoken Spanish (or primary language) transcript of this video line by line with [MM:SS] timestamps. Output ONLY the transcript lines without commentary, markdown formatting, or intro text.",
            },
          ],
        },
      });
      const aiTranscript = (response.text || "").trim();
      if (aiTranscript.length > 20 && !aiTranscript.toLowerCase().includes("cannot access")) {
        return {
          title,
          author,
          transcript: aiTranscript,
          captionsFound: true,
          language: "es",
          source: "gemini",
          downloadSubtitlesUrl,
        };
      }
    } catch {
      // Return graceful unavailable status with DownloadYoutubeSubtitles URL
    }
  }

  return {
    title,
    author,
    transcript: "",
    captionsFound: false,
    language: null,
    source: "unavailable",
    downloadSubtitlesUrl,
  };
}

function uiLangLabel(lang: string): string {
  switch (lang) {
    case "ar":
      return "Arabic (العربية)";
    case "es":
      return "Spanish (Español)";
    case "fr":
      return "French (Français)";
    default:
      return "English";
  }
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Native Capacitor WebViews call this API from https://localhost.
  // API access is protected by Firebase ID tokens, so cookie credentials are not used.
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  app.use(express.json({ limit: "10mb" }));

  const aiRateLimit = createRateLimiter({
    name: "gemini",
    windowMs: 10 * 60 * 1000,
    maxAuthenticated: 40,
    maxAnonymous: 8,
  });

  const mediaUploadRateLimit = createRateLimiter({
    name: "upload",
    windowMs: 10 * 60 * 1000,
    maxAuthenticated: 8,
    maxAnonymous: 0,
  });

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  // Check whether server email transport (SMTP or Resend) is configured
  app.get("/api/access/email-status", async (req, res) => {
    const authHeader = String(req.headers.authorization || "");
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!idToken) {
      res.status(401).json({ error: "Missing authentication token." });
      return;
    }
    try {
      await verifyFirebaseIdToken(idToken);
      const status = getEmailProviderConfig();
      res.json({
        emailConfigured: status.configured,
        provider: status.mode,
        adminEmail: ADMIN_EMAIL,
      });
    } catch (err) {
      res.status(401).json({ error: err instanceof Error ? err.message : "Unauthorized." });
    }
  });

  // Notify admin (learnwithbrotes@gmail.com) when a Google user requests access
  app.post("/api/access/notify-admin", async (req, res) => {
    const authHeader = String(req.headers.authorization || "");
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!idToken) {
      res.status(401).json({ error: "Missing Google authentication token." });
      return;
    }

    let verified: VerifiedFirebaseToken;
    try {
      verified = await verifyFirebaseIdToken(idToken);
    } catch (err) {
      res.status(401).json({ error: err instanceof Error ? err.message : "Invalid authentication token." });
      return;
    }

    if (verified.email.toLowerCase() === ADMIN_EMAIL) {
      res.json({ ok: true, emailSent: false, provider: "none", adminEmail: ADMIN_EMAIL, isAdmin: true });
      return;
    }

    const now = Date.now();
    const lastSentAt = adminAlertRateLimit.get(verified.uid) || 0;
    if (now - lastSentAt < 60_000) {
      res.json({
        ok: true,
        emailSent: false,
        rateLimited: true,
        adminEmail: ADMIN_EMAIL,
      });
      return;
    }

    const body = (req.body || {}) as { appUrl?: unknown };
    const safeAppUrl =
      typeof body.appUrl === "string" && /^https?:\/\//i.test(body.appUrl.trim())
        ? body.appUrl.trim().slice(0, 300)
        : process.env.APP_URL || "https://aulaviva";

    const subject = `AulaViva · طلب دخول جديد بحساب جوجل (${verified.email})`;
    const text = [
      "مرحباً،",
      "",
      "هناك مستخدم يريد الدخول إلى منصة AulaViva باستخدام حساب جوجل:",
      `الاسم: ${verified.name}`,
      `البريد الإلكتروني (Google): ${verified.email}`,
      `المعرّف (UID): ${verified.uid}`,
      "",
      "لإنشاء رمز دخول خاص لمرة واحدة ومرتبط بحسابه في جوجل فقط، افتح المنصة وسجّل الدخول بحساب المشرف:",
      safeAppUrl,
      "",
      "---",
      `Nuevo usuario solicitando acceso a AulaViva con Google:`,
      `Nombre: ${verified.name}`,
      `Email: ${verified.email}`,
      `UID: ${verified.uid}`,
    ].join("\n");

    const html = `
      <div dir="rtl" style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f8fafc;border-radius:16px;border:1px solid #dbeafe">
        <h2 style="color:#1e3a8a;margin-top:0">طلب دخول جديد إلى AulaViva</h2>
        <p style="color:#334155;font-size:15px;line-height:1.7">
          هناك مستخدم يريد الدخول إلى المنصة باستخدام حساب جوجل ويحتاج إلى رمز دخول خاص لمرة واحدة مرتبط بحسابه:
        </p>
        <div style="background:#ffffff;padding:16px;border-radius:12px;border:1px solid #e2e8f0;margin:16px 0">
          <p style="margin:6px 0"><strong>الاسم:</strong> ${escapeHtml(verified.name)}</p>
          <p style="margin:6px 0"><strong>بريد جوجل:</strong> ${escapeHtml(verified.email)}</p>
          <p style="margin:6px 0;font-family:monospace;font-size:12px;color:#64748b"><strong>UID:</strong> ${escapeHtml(verified.uid)}</p>
        </div>
        <p style="color:#334155;font-size:14px">
          افتح لوحة طلبات الدخول داخل AulaViva بحساب المشرف (<strong>${escapeHtml(ADMIN_EMAIL)}</strong>) لتوليد رمز خاص لهذا الحساب وإرساله للمستخدم:
        </p>
        <p style="margin-top:16px">
          <a href="${escapeHtml(safeAppUrl)}" style="display:inline-block;padding:10px 20px;background:#1d4ed8;color:#ffffff;text-decoration:none;border-radius:10px;font-weight:700">فتح لوحة طلبات الدخول</a>
        </p>
      </div>
    `;

    const result = await sendEmailMessage({
      to: ADMIN_EMAIL,
      subject,
      text,
      html,
      replyTo: verified.email,
    });

    if (result.sent) {
      adminAlertRateLimit.set(verified.uid, now);
    }

    res.json({
      ok: true,
      emailSent: result.sent,
      provider: result.provider,
      adminEmail: ADMIN_EMAIL,
      ...(result.error ? { deliveryNote: result.error } : {}),
    });
  });

  // Admin sends the single-use Google-bound passcode directly to the requesting user
  app.post("/api/access/send-student-code", async (req, res) => {
    const authHeader = String(req.headers.authorization || "");
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!idToken) {
      res.status(401).json({ error: "Missing admin authentication token." });
      return;
    }

    let verified: VerifiedFirebaseToken;
    try {
      verified = await verifyFirebaseIdToken(idToken);
    } catch (err) {
      res.status(401).json({ error: err instanceof Error ? err.message : "Invalid authentication token." });
      return;
    }

    if (verified.email.toLowerCase() !== ADMIN_EMAIL) {
      res.status(403).json({ error: "Only the administrator can send student access codes." });
      return;
    }

    const { studentEmail, studentName, code } = (req.body || {}) as {
      studentEmail?: unknown;
      studentName?: unknown;
      code?: unknown;
    };

    if (
      typeof studentEmail !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail.trim()) ||
      typeof code !== "string" ||
      code.trim().length < 4 ||
      code.trim().length > 64
    ) {
      res.status(400).json({ error: "Valid studentEmail and code are required." });
      return;
    }

    const safeStudentEmail = studentEmail.trim();
    const safeStudentName =
      typeof studentName === "string" && studentName.trim()
        ? studentName.trim().slice(0, 120)
        : safeStudentEmail;
    const safeCode = code.trim().toUpperCase();

    const subject = "AulaViva · رمز الدخول الخاص بحسابك في جوجل";
    const text = [
      `مرحباً ${safeStudentName}،`,
      "",
      "تمت الموافقة على طلب دخولك إلى منصة AulaViva لتعلّم الإسبانية.",
      `الرمز الخاص بك: ${safeCode}`,
      "",
      `ملاحظة مهمة: هذا الرمز صالح للاستخدام مرة واحدة فقط ومرتبط حصرياً بحسابك جوجل (${safeStudentEmail}).`,
      "",
      `Hola ${safeStudentName}, tu código personal de un solo uso para entrar con tu cuenta de Google (${safeStudentEmail}) en AulaViva es: ${safeCode}`,
    ].join("\n");

    const html = `
      <div dir="rtl" style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f8fafc;border-radius:16px;border:1px solid #dbeafe">
        <h2 style="color:#1e3a8a;margin-top:0">رمز الدخول الخاص بك في AulaViva</h2>
        <p style="color:#334155;font-size:15px">مرحباً <strong>${escapeHtml(safeStudentName)}</strong>،</p>
        <p style="color:#334155;font-size:15px;line-height:1.7">
          إليك رمز الدخول السري الخاص بك والمرتبط حصرياً بحسابك جوجل (<strong>${escapeHtml(safeStudentEmail)}</strong>):
        </p>
        <div style="background:#1e3a8a;color:#fbbf24;font-family:monospace;font-size:26px;font-weight:800;letter-spacing:3px;text-align:center;padding:18px;border-radius:14px;margin:18px 0">
          ${escapeHtml(safeCode)}
        </div>
        <p style="color:#475569;font-size:13px">
          هذا الرمز صالح لمرة واحدة فقط ولا يعمل مع أي حساب جوجل آخر. أدخله عند تسجيل الدخول بحساب جوجل لإتمام التفعيل.
        </p>
      </div>
    `;

    const result = await sendEmailMessage({
      to: safeStudentEmail,
      subject,
      text,
      html,
      replyTo: ADMIN_EMAIL,
    });

    res.json({
      ok: true,
      emailSent: result.sent,
      provider: result.provider,
      ...(result.error ? { deliveryNote: result.error } : {}),
    });
  });

  // Universal video/audio transcript & metadata inspector (YouTube, Vimeo, Dailymotion, MP4, Web)
  const handleInspectVideoUrl = async (req: express.Request, res: express.Response) => {
    try {
      const { url } = req.body as { url?: string };
      if (!url || typeof url !== "string" || !url.trim()) {
        res.status(400).json({ error: "Please provide a valid video URL." });
        return;
      }

      const rawUrl = url.trim();
      const ytId = extractYouTubeVideoId(rawUrl);
      if (ytId) {
        const data = await fetchYouTubeMetadataAndCaptions(ytId);
        res.json({
          sourceType: "youtube",
          videoId: ytId,
          ...data,
        });
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = await assertSafePublicUrl(rawUrl);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Invalid or blocked URL.";
        res.status(400).json({ error: msg });
        return;
      }

      // 1. Vimeo URL
      const vimeoId = extractVimeoId(rawUrl);
      if (vimeoId) {
        let title = `Vimeo Video #${vimeoId}`;
        let author = "";
        try {
          const oembedRes = await fetch(
            `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(rawUrl)}`,
            { headers: { "User-Agent": "Mozilla/5.0" } }
          );
          if (oembedRes.ok) {
            const meta = (await oembedRes.json()) as { title?: string; author_name?: string };
            if (meta.title) title = meta.title;
            if (meta.author_name) author = meta.author_name;
          }
        } catch {
          // ignore oEmbed failure
        }

        res.json({
          sourceType: "vimeo",
          videoId: vimeoId,
          title,
          author,
          transcript: "",
          captionsFound: false,
          language: null,
          source: "unavailable",
        });
        return;
      }

      // 2. Dailymotion URL
      const dmId = extractDailymotionId(rawUrl);
      if (dmId) {
        let title = `Dailymotion Video (${dmId})`;
        let author = "";
        try {
          const oembedRes = await fetch(
            `https://www.dailymotion.com/services/oembed?url=${encodeURIComponent(rawUrl)}`,
            { headers: { "User-Agent": "Mozilla/5.0" } }
          );
          if (oembedRes.ok) {
            const meta = (await oembedRes.json()) as { title?: string; author_name?: string };
            if (meta.title) title = meta.title;
            if (meta.author_name) author = meta.author_name;
          }
        } catch {
          // ignore oEmbed failure
        }

        res.json({
          sourceType: "dailymotion",
          videoId: dmId,
          title,
          author,
          transcript: "",
          captionsFound: false,
          language: null,
          source: "unavailable",
        });
        return;
      }

      // 3. Direct MP4 / WebM / Audio URL
      if (isDirectMediaUrl(rawUrl)) {
        const cleanFileName = decodeURIComponent(parsedUrl.pathname.split("/").pop() || "Video")
          .replace(/\.[^.]+$/, "")
          .replace(/[_-]+/g, " ");

        let transcript = "";
        let captionsFound = false;
        let source: "gemini" | "unavailable" = "unavailable";

        if (process.env.GEMINI_API_KEY) {
          try {
            const mediaRes = await safeExternalFetch(rawUrl, {
              headers: { "User-Agent": "Mozilla/5.0" },
              signal: AbortSignal.timeout(15000),
            });
            if (mediaRes.ok) {
              const contentType = (mediaRes.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
              const contentLength = Number(mediaRes.headers.get("content-length") || "0");
              if (
                (contentType.startsWith("video/") || contentType.startsWith("audio/")) &&
                contentLength <= 22 * 1024 * 1024
              ) {
                const arrBuf = await mediaRes.arrayBuffer();
                const buf = Buffer.from(arrBuf);
                if (buf.length > 0 && buf.length <= 22 * 1024 * 1024) {
                  transcript = await transcribeBufferWithGemini(buf, contentType, cleanFileName);
                  if (transcript.length > 15) {
                    captionsFound = true;
                    source = "gemini";
                  }
                }
              }
            }
          } catch {
            // Fall back to direct HTML5 playback without auto-transcript
          }
        }

        res.json({
          sourceType: "html5",
          directMediaUrl: rawUrl,
          title: cleanFileName || "Video",
          author: parsedUrl.hostname,
          transcript,
          captionsFound,
          language: captionsFound ? "es" : null,
          source,
        });
        return;
      }

      // 4. Generic video webpage (inspect HTML for <title>, og:video, <video>, <track>)
      let title = parsedUrl.hostname;
      let directMediaUrl = "";
      let transcript = "";
      let captionsFound = false;
      let source: "captions" | "gemini" | "unavailable" = "unavailable";

      try {
        const pageRes = await safeExternalFetch(rawUrl, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
            "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
          },
          signal: AbortSignal.timeout(10000),
        });

        if (pageRes.ok) {
          const contentType = (pageRes.headers.get("content-type") || "").toLowerCase();
          if (contentType.startsWith("video/") || contentType.startsWith("audio/")) {
            directMediaUrl = rawUrl;
          } else if (contentType.includes("text/html")) {
            const html = await pageRes.text();
            const ogTitle =
              html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
              html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i)?.[1];
            const htmlTitle = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
            title = decodeXmlEntities(ogTitle || htmlTitle || title);

            const ogVideo =
              html.match(/<meta[^>]+property=["']og:video(?::secure_url|:url)?["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
              html.match(/<video[^>]+src=["']([^"']+)["']/i)?.[1] ||
              html.match(/<source[^>]+src=["']([^"']+\.(?:mp4|webm|m4v|ogg|mp3)[^"']*)["']/i)?.[1];
            if (ogVideo) {
              try {
                const resolvedVideo = new URL(ogVideo, rawUrl).toString();
                if (isDirectMediaUrl(resolvedVideo)) {
                  directMediaUrl = resolvedVideo;
                }
              } catch {
                // ignore invalid media URL
              }
            }

            const trackSrc =
              html.match(/<track[^>]+srclang=["']es[^"']*["'][^>]+src=["']([^"']+)["']/i)?.[1] ||
              html.match(/<track[^>]+src=["']([^"']+\.(?:vtt|srt)[^"']*)["']/i)?.[1];
            if (trackSrc) {
              try {
                const resolvedTrack = new URL(trackSrc, rawUrl).toString();
                const trackRes = await safeExternalFetch(resolvedTrack, {
                  signal: AbortSignal.timeout(8000),
                });
                if (trackRes.ok) {
                  const rawTrack = await trackRes.text();
                  const parsed = parseVttOrSrtToTimestamped(rawTrack);
                  if (parsed.length > 15) {
                    transcript = parsed;
                    captionsFound = true;
                    source = "captions";
                  }
                }
              } catch {
                // ignore caption track fetch failure
              }
            }
          }
        }
      } catch {
        // Ignore webpage fetch errors
      }

      res.json({
        sourceType: directMediaUrl ? "html5" : "external",
        directMediaUrl: directMediaUrl || undefined,
        title,
        author: parsedUrl.hostname,
        transcript,
        captionsFound,
        language: captionsFound ? "es" : null,
        source,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to inspect video URL.";
      res.status(500).json({ error: message });
    }
  };

  app.post("/api/video/transcript", requireFirebaseAuth, aiRateLimit, handleInspectVideoUrl);
  app.post("/api/youtube/transcript", requireFirebaseAuth, aiRateLimit, handleInspectVideoUrl);

  // Transcribe an uploaded local video or audio file (MP4, WebM, MOV, MP3, WAV, M4A, OGG) up to 50 MB
  app.post(
    "/api/video/transcribe-upload",
    requireFirebaseAuth,
    mediaUploadRateLimit,
    express.raw({ type: "*/*", limit: "50mb" }),
    async (req, res) => {
      try {
        const buf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
        if (buf.length === 0) {
          res.status(400).json({ error: "No video or audio file bytes were received." });
          return;
        }

        const rawMime = String(req.headers["x-file-mime"] || "video/mp4")
          .split(";")[0]
          .trim()
          .toLowerCase();
        const rawNameHeader = String(req.headers["x-file-name"] || "video.mp4");
        let fileName = "video.mp4";
        try {
          fileName = decodeURIComponent(rawNameHeader);
        } catch {
          fileName = rawNameHeader;
        }

        const ALLOWED_MEDIA_MIMES = new Set([
          "video/mp4",
          "video/webm",
          "video/quicktime",
          "video/x-m4v",
          "video/ogg",
          "audio/mpeg",
          "audio/mp3",
          "audio/mp4",
          "audio/x-m4a",
          "audio/wav",
          "audio/x-wav",
          "audio/webm",
          "audio/ogg",
          "audio/aac",
        ]);

        const effectiveMime =
          ALLOWED_MEDIA_MIMES.has(rawMime)
            ? rawMime === "audio/mp3"
              ? "audio/mpeg"
              : rawMime
            : /\.mp3$/i.test(fileName)
            ? "audio/mpeg"
            : /\.wav$/i.test(fileName)
            ? "audio/wav"
            : /\.m4a$/i.test(fileName)
            ? "audio/mp4"
            : /\.ogg$/i.test(fileName)
            ? "audio/ogg"
            : /\.webm$/i.test(fileName)
            ? "video/webm"
            : /\.mov$/i.test(fileName)
            ? "video/quicktime"
            : "video/mp4";

        const transcript = await transcribeBufferWithGemini(buf, effectiveMime, fileName);
        if (!transcript) {
          res.status(422).json({
            error: "Could not detect spoken dialogue in this file. You can paste or upload a .txt/.srt/.vtt transcript manually.",
          });
          return;
        }

        const cleanTitle = fileName.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
        res.json({
          title: cleanTitle || "Uploaded Video",
          transcript,
          language: "es",
          source: "gemini-upload",
        });
      } catch (error) {
        const message = extractReadableError(error) || "Failed to transcribe uploaded video/audio.";
        res.status(500).json({ error: message });
      }
    }
  );

  // Analyze any video + transcription with Gemini
  app.post("/api/gemini/analyze-video", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { videoUrl, videoTitle, transcript, uiLanguage = "ar", userLevel = "B1" } = req.body as {
        videoUrl?: string;
        videoTitle?: string;
        transcript?: string;
        uiLanguage?: string;
        userLevel?: string;
      };

      const rawTranscript = typeof transcript === "string" ? transcript : "";
      const cleanTranscript = prepareTranscriptForPrompt(rawTranscript);
      const cleanUrl = (videoUrl || "").trim();

      if (!cleanTranscript && !cleanUrl) {
        res.status(400).json({
          error: "Provide any video URL, upload a video/audio file, or paste a transcription to analyze.",
        });
        return;
      }

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);

      const promptText = `You are an expert Spanish (ELE) language teacher.
Analyze the following Spanish video and/or transcript for a learner at CEFR level ${userLevel}.
Write all explanations, translations, nuances, pronunciation tips, quiz explanations, cultural notes, and the UI-language summary in ${targetLanguageDesc}.
Keep Spanish target terms, common expressions, examples, quotes, shadowing sentences, and quiz questions/options in natural Spanish.
Generate EXACTLY 10 items for each of these 6 arrays (keep each explanation concise, 1-2 short sentences so all 10 items are clear and crisp):
- Exactly 10 common Spanish expressions / idioms / conversational connectors from the video ("commonExpressions")
- Exactly 10 key vocabulary items ("vocabulary")
- Exactly 10 grammar points found in the video ("grammarPoints")
- Exactly 10 spoken sentences from the video for shadowing & pronunciation practice ("shadowingSentences")
- Exactly 10 fill-in-the-blank drills using expressions/words from the video ("clozeDrills", use "_____" for the blank)
- Exactly 10 comprehension quiz questions ("comprehensionQuiz")
- Plus 1 brief cultural/register note ("culturalNote")

Video URL: ${cleanUrl || "Not provided"}
Video Title: ${videoTitle || "Untitled Spanish Video"}

Transcription:
${cleanTranscript || "(No transcript text pasted — inspect the provided URL context and title to produce the educational breakdown.)"}`;

      const config: Record<string, unknown> = {
        systemInstruction:
          "You produce structured, pedagogically accurate Spanish learning analyses grounded strictly in the provided video transcript or URL context. Always provide exactly 10 items for commonExpressions, vocabulary, grammarPoints, shadowingSentences, clozeDrills, and comprehensionQuiz, keeping individual notes concise.",
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            estimatedLevel: { type: Type.STRING, description: "CEFR level like A1, A2, B1, or B2" },
            levelRationale: { type: Type.STRING },
            summarySpanish: { type: Type.STRING },
            summaryUiLang: { type: Type.STRING },
            culturalNote: { type: Type.STRING },
            keyThemes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            commonExpressions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  expression: { type: Type.STRING },
                  register: { type: Type.STRING, description: "e.g., Coloquial, Neutro, Formal, Modismo, Conector" },
                  meaningUiLang: { type: Type.STRING },
                  nuanceUiLang: { type: Type.STRING },
                  exampleFromVideo: { type: Type.STRING },
                  alternativeSpanish: { type: Type.STRING },
                  timestampSeconds: { type: Type.INTEGER, description: "Start time in seconds from transcript [MM:SS], or 0 if unavailable" },
                  timestampLabel: { type: Type.STRING, description: "Formatted timestamp like 00:32" },
                },
                required: [
                  "expression",
                  "register",
                  "meaningUiLang",
                  "nuanceUiLang",
                  "exampleFromVideo",
                  "alternativeSpanish",
                  "timestampSeconds",
                  "timestampLabel",
                ],
              },
            },
            shadowingSentences: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sentenceSpanish: { type: Type.STRING },
                  translationUiLang: { type: Type.STRING },
                  pronunciationTipUiLang: { type: Type.STRING },
                  timestampSeconds: { type: Type.INTEGER },
                  timestampLabel: { type: Type.STRING },
                },
                required: [
                  "sentenceSpanish",
                  "translationUiLang",
                  "pronunciationTipUiLang",
                  "timestampSeconds",
                  "timestampLabel",
                ],
              },
            },
            clozeDrills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sentenceWithBlank: { type: Type.STRING, description: "Spanish sentence containing _____ where the expression/word goes" },
                  answer: { type: Type.STRING },
                  hintUiLang: { type: Type.STRING },
                },
                required: ["sentenceWithBlank", "answer", "hintUiLang"],
              },
            },
            vocabulary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  partOfSpeech: { type: Type.STRING },
                  meaningUiLang: { type: Type.STRING },
                  exampleFromVideo: { type: Type.STRING },
                  usageNote: { type: Type.STRING },
                  timestampSeconds: { type: Type.INTEGER, description: "Start time in seconds from transcript [MM:SS], or 0 if unavailable" },
                  timestampLabel: { type: Type.STRING, description: "Formatted timestamp like 00:32" },
                },
                required: ["term", "partOfSpeech", "meaningUiLang", "exampleFromVideo", "usageNote", "timestampSeconds", "timestampLabel"],
              },
            },
            grammarPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  structure: { type: Type.STRING },
                  explanationUiLang: { type: Type.STRING },
                  quoteFromVideo: { type: Type.STRING },
                  timestampSeconds: { type: Type.INTEGER, description: "Start time in seconds from transcript [MM:SS], or 0 if unavailable" },
                  timestampLabel: { type: Type.STRING, description: "Formatted timestamp like 00:32" },
                },
                required: ["structure", "explanationUiLang", "quoteFromVideo", "timestampSeconds", "timestampLabel"],
              },
            },
            comprehensionQuiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanationUiLang: { type: Type.STRING },
                },
                required: ["question", "options", "correctIndex", "explanationUiLang"],
              },
            },
            mediationPrompt: { type: Type.STRING },
          },
          required: [
            "title",
            "estimatedLevel",
            "levelRationale",
            "summarySpanish",
            "summaryUiLang",
            "culturalNote",
            "keyThemes",
            "commonExpressions",
            "shadowingSentences",
            "clozeDrills",
            "vocabulary",
            "grammarPoints",
            "comprehensionQuiz",
            "mediationPrompt",
          ],
        },
      };

      if (!cleanTranscript && cleanUrl) {
        config.tools = [{ urlContext: {} }];
      }

      const response = await generateWithRetry(ai, {
        contents: promptText,
        config,
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Video analysis failed.";
      res.status(500).json({ error: message });
    }
  });

  // Evaluate Producción escrita / Mediación lingüística (supports both signed-in and Quick Trial users with rate limit)
  app.post("/api/gemini/evaluate-production", optionalFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const {
        taskTitle,
        taskType,
        promptText,
        sourceText,
        userResponse,
        uiLanguage = "ar",
        userLevel = "B1",
      } = req.body as {
        taskTitle?: string;
        taskType?: string;
        promptText?: string;
        sourceText?: string;
        userResponse?: string;
        uiLanguage?: string;
        userLevel?: string;
      };

      if (!userResponse || userResponse.trim().length < 10) {
        res.status(400).json({ error: "Please write a longer response before requesting evaluation." });
        return;
      }

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);

      const prompt = `Evaluate this Spanish learner submission.
Task Title: ${taskTitle || "Spanish Task"}
Task Type: ${taskType === "mediation" ? "Mediación lingüística" : "Producción escrita"}
Target CEFR Level: ${userLevel}
Instructions: ${promptText || ""}
${sourceText ? `Source Material:\n${sourceText}\n` : ""}
Student Submission:
${userResponse}

Provide strengths, concrete improvements, and detailed feedback in ${targetLanguageDesc}.
Provide the improved/corrected natural Spanish version in Spanish.`;

      const response = await generateWithRetry(ai, {
        contents: prompt,
        config: {
          systemInstruction:
            "You are a certified DELE / CEFR Spanish examiner. Grade fairly, encouragingly, and specifically.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "Score from 0 to 100" },
              estimatedCefr: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctedText: { type: Type.STRING },
              detailedFeedback: { type: Type.STRING },
            },
            required: ["score", "estimatedCefr", "strengths", "improvements", "correctedText", "detailedFeedback"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Evaluation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Evaluate Video Prompt answer (typed Spanish text and/or handwritten image upload)
  app.post("/api/gemini/evaluate-video-prompt", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const {
        videoTitle,
        transcript,
        promptText,
        writtenAnswer,
        imageBase64,
        imageMimeType,
        uiLanguage = "ar",
        userLevel = "B1",
      } = req.body as {
        videoTitle?: string;
        transcript?: string;
        promptText?: string;
        writtenAnswer?: string;
        imageBase64?: string;
        imageMimeType?: string;
        uiLanguage?: string;
        userLevel?: string;
      };

      const cleanWritten = typeof writtenAnswer === "string" ? writtenAnswer.trim() : "";
      const hasImage = typeof imageBase64 === "string" && imageBase64.trim().length > 0;

      if (cleanWritten.length < 5 && !hasImage) {
        res.status(400).json({ error: "Please write an answer or upload a photo of your handwritten response." });
        return;
      }

      const ALLOWED_MIMES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
      const parts: Array<Record<string, unknown>> = [];

      if (hasImage) {
        const mime = typeof imageMimeType === "string" ? imageMimeType.toLowerCase().trim() : "";
        if (!ALLOWED_MIMES.has(mime)) {
          res.status(400).json({ error: "Unsupported image format. Please upload JPG, PNG, or WEBP." });
          return;
        }
        const strippedBase64 = imageBase64!.replace(/^data:[^;]+;base64,/, "").replace(/\s+/g, "");
        if (!/^[A-Za-z0-9+/=]+$/.test(strippedBase64) || strippedBase64.length > 8_500_000) {
          res.status(400).json({ error: "Invalid or oversized image payload." });
          return;
        }
        parts.push({
          inlineData: {
            mimeType: mime,
            data: strippedBase64,
          },
        });
      }

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);
      const clippedTranscript = typeof transcript === "string" ? transcript.slice(0, 3500) : "";

      const evaluationPrompt = `You are a certified DELE / CEFR Spanish examiner.
The learner watched a Spanish video ("${videoTitle || "Spanish Video"}") and responded to this Video Prompt:
Prompt: ${promptText || "Summarize and respond to the video in Spanish."}

${clippedTranscript ? `Video Transcript Context:\n${clippedTranscript}\n` : ""}
Target CEFR Level: ${userLevel}
${cleanWritten ? `Typed Answer from Learner:\n${cleanWritten}\n` : ""}
${hasImage ? "A photo of the learner's handwritten Spanish answer is attached above. Carefully read every word of the handwriting." : ""}

Instructions:
1. In "transcribedText", put the exact Spanish text read from the handwritten image (preserving the learner's original spelling/grammar mistakes so they can see what was read), combined with any typed text if both were provided.
2. Grade the response fairly from 0 to 100 and estimate its CEFR level (A1, A2, B1, or B2).
3. List specific "corrections" as objects { original, corrected, explanation }, where "original" is the erroneous phrase, "corrected" is the natural Spanish fix, and "explanation" is in ${targetLanguageDesc}.
4. Provide "strengths", "improvements", and "detailedFeedback" in ${targetLanguageDesc}.
5. Provide "correctedText" as the complete, polished, natural Spanish version of the learner's answer.`;

      parts.push({ text: evaluationPrompt });

      const response = await generateWithRetry(ai, {
        contents: { parts },
        config: {
          systemInstruction:
            "You accurately read Spanish learner handwriting from images, correct grammar/spelling/vocabulary errors precisely, and deliver encouraging, structured CEFR-aligned feedback.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "Score from 0 to 100" },
              estimatedCefr: { type: Type.STRING },
              transcribedText: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
              corrections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING },
                    corrected: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                  },
                  required: ["original", "corrected", "explanation"],
                },
              },
              correctedText: { type: Type.STRING },
              detailedFeedback: { type: Type.STRING },
            },
            required: [
              "score",
              "estimatedCefr",
              "transcribedText",
              "strengths",
              "improvements",
              "corrections",
              "correctedText",
              "detailedFeedback",
            ],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Prompt evaluation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate fresh Reading Comprehension passage
  app.post("/api/gemini/generate-reading", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { userLevel = "B1", uiLanguage = "ar", topic = "" } = req.body as {
        userLevel?: string;
        uiLanguage?: string;
        topic?: string;
      };

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);
      const cleanTopic = typeof topic === "string" ? topic.trim().slice(0, 120) : "";

      const response = await generateWithRetry(ai, {
        contents: `Create an engaging Spanish reading comprehension passage calibrated strictly to CEFR level ${userLevel}${cleanTopic ? ` about: "${cleanTopic}"` : ""}.
Include:
- An authentic Spanish title and short category label (e.g., Cultura, Sociedad, Correo, Artículo)
- 2-3 rich paragraphs in Spanish
- 5 key vocabulary items from the text with meanings in ${targetLanguageDesc}
- 3 multiple-choice comprehension questions in Spanish with 4 options each, the correct index (0-3), and explanations in ${targetLanguageDesc}.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              estimatedMinutes: { type: Type.INTEGER },
              text: { type: Type.STRING },
              glossary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    meaning: { type: Type.STRING },
                  },
                  required: ["word", "meaning"],
                },
              },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ["question", "options", "correctIndex", "explanation"],
                },
              },
            },
            required: ["title", "category", "estimatedMinutes", "text", "glossary", "questions"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Reading generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate extra Reading Comprehension questions for an existing passage
  app.post("/api/gemini/generate-reading-questions", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const {
        title = "",
        text = "",
        userLevel = "B1",
        uiLanguage = "ar",
        existingQuestions = [],
      } = req.body as {
        title?: string;
        text?: string;
        userLevel?: string;
        uiLanguage?: string;
        existingQuestions?: string[];
      };

      const cleanText = typeof text === "string" ? text.trim().slice(0, 5000) : "";
      if (cleanText.length < 30) {
        res.status(400).json({ error: "Reading passage text is required to generate questions." });
        return;
      }

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);
      const avoidList = Array.isArray(existingQuestions) ? existingQuestions.slice(0, 12).join(" | ") : "";

      const response = await generateWithRetry(ai, {
        contents: `Generate 3 brand-new Spanish reading comprehension multiple-choice questions (4 options each, correctIndex 0-3, explanation in ${targetLanguageDesc}) for CEFR level ${userLevel} based strictly on this passage.
${avoidList ? `Do NOT repeat these existing questions: ${avoidList}\n` : ""}
Title: ${title}
Passage:
${cleanText}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ["question", "options", "correctIndex", "explanation"],
                },
              },
            },
            required: ["questions"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Failed to generate extra reading questions.";
      res.status(500).json({ error: message });
    }
  });

  // Generate fresh Listening Comprehension script + varied quiz
  app.post("/api/gemini/generate-listening", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { userLevel = "B1", uiLanguage = "ar", topic = "" } = req.body as {
        userLevel?: string;
        uiLanguage?: string;
        topic?: string;
      };

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);
      const cleanTopic = typeof topic === "string" ? topic.trim().slice(0, 120) : "";

      const response = await generateWithRetry(ai, {
        contents: `Create a natural Spanish listening comprehension exercise (spoken monologue or realistic everyday situation) calibrated strictly to CEFR level ${userLevel}${cleanTopic ? ` about: "${cleanTopic}"` : ""}.
Include:
- Title in Spanish and short context description in ${targetLanguageDesc}
- Natural spoken Spanish transcript (around 90-140 words)
- 4 varied comprehension questions in Spanish:
  1) type "mcq" with 4 options and correctIndex (0-3)
  2) type "true_false" with options ["Verdadero", "Falso"] and correctIndex (0 or 1)
  3) type "mcq" with 4 options and correctIndex (0-3)
  4) type "fill" asking for 1-3 exact words heard in the transcript, setting "answer" (1-3 words), "acceptedAnswers" (array of acceptable variants), "maxWords": 3, "options": [], "correctIndex": 0
Include an explanation in ${targetLanguageDesc} for every question.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              contextUiLang: { type: Type.STRING },
              transcript: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING, description: "mcq | true_false | fill" },
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    answer: { type: Type.STRING },
                    acceptedAnswers: { type: Type.ARRAY, items: { type: Type.STRING } },
                    maxWords: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ["type", "question", "options", "correctIndex", "explanation"],
                },
              },
            },
            required: ["title", "contextUiLang", "transcript", "questions"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Listening generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate extra Listening Comprehension questions for an existing transcript
  app.post("/api/gemini/generate-listening-questions", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const {
        title = "",
        transcript = "",
        userLevel = "B1",
        uiLanguage = "ar",
        existingQuestions = [],
      } = req.body as {
        title?: string;
        transcript?: string;
        userLevel?: string;
        uiLanguage?: string;
        existingQuestions?: string[];
      };

      const cleanTranscript = typeof transcript === "string" ? transcript.trim().slice(0, 5000) : "";
      if (cleanTranscript.length < 30) {
        res.status(400).json({ error: "Listening transcript is required to generate questions." });
        return;
      }

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);
      const avoidList = Array.isArray(existingQuestions) ? existingQuestions.slice(0, 12).join(" | ") : "";

      const response = await generateWithRetry(ai, {
        contents: `Generate 3 brand-new Spanish listening comprehension questions calibrated to CEFR level ${userLevel} based strictly on this transcript:
- 1 question with type "mcq" (4 options, correctIndex 0-3)
- 1 question with type "true_false" (options ["Verdadero", "Falso"], correctIndex 0 or 1)
- 1 question with type "fill" (short 1-3 word answer taken from the transcript, set answer, acceptedAnswers, maxWords: 3, options: [], correctIndex: 0)
Provide each explanation in ${targetLanguageDesc}.
${avoidList ? `Do NOT repeat these existing questions: ${avoidList}\n` : ""}
Title: ${title}
Transcript:
${cleanTranscript}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    answer: { type: Type.STRING },
                    acceptedAnswers: { type: Type.ARRAY, items: { type: Type.STRING } },
                    maxWords: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ["type", "question", "options", "correctIndex", "explanation"],
                },
              },
            },
            required: ["questions"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Failed to generate extra listening questions.";
      res.status(500).json({ error: message });
    }
  });

  // Generate a complete new Grammar lesson (detailed explanation, 4 examples, interactive exercises)
  app.post("/api/gemini/generate-grammar", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { userLevel = "B1", topic = "", existingTitles = [] } = req.body as {
        userLevel?: string;
        topic?: string;
        existingTitles?: string[];
      };

      const ai = getAiClient();
      const cleanTopic = typeof topic === "string" ? topic.trim().slice(0, 120) : "";
      const avoidTitles = Array.isArray(existingTitles) ? existingTitles.slice(0, 20).join(" | ") : "";

      const prompt = `Create a comprehensive, textbook-quality Spanish grammar lesson strictly calibrated to CEFR level ${userLevel}${cleanTopic ? ` focused on the topic: "${cleanTopic}"` : ""}.
${avoidTitles ? `Avoid duplicating these recent titles: ${avoidTitles}\n` : ""}
Requirements:
1. "title": Clear Spanish grammar title (e.g., "Contraste entre por y para").
2. "subtitle": Concise localized lesson title in ALL 4 languages (ar, es, en, fr).
3. "explanation": Array of 2 detailed pedagogical sections. Each section must have "heading" (ar, es, en, fr) and thorough "body" (ar, es, en, fr) explaining rules, usage nuances, exceptions, and contrast clearly. Include a compact summary "table" (with "headers" and "rows") on the first section when helpful, or leave headers/rows empty arrays if no table is needed.
4. "examples": Array of EXACTLY 4 natural Spanish example sentences with translations in ALL 4 languages (ar, es, en, fr).
5. "bookSections": Array of 2 interactive exercise sections matching these exact formats:
   - Section 1 ("A"): mode "fill" with 5 items (num 1..5). Every item.prompt uses "___" for each blank (1 blank per item is cleanest). item.answer holds the exact expected word/phrase (you may separate equally valid variants with " || "). Optional "wordBank" array of the target forms.
   - Section 2 ("B"): mode "choice" with 5 items (num 1..5). Every item.prompt embeds options in parentheses separated by "/" like "Mañana (voy/fui) al médico." and item.answer is the exact winning option (e.g., "voy"). If multiple choice groups appear in one prompt, separate answers with " | ".
   Keep section instructions in natural Spanish.`;

      const localizedSchema = {
        type: Type.OBJECT,
        properties: {
          ar: { type: Type.STRING },
          es: { type: Type.STRING },
          en: { type: Type.STRING },
          fr: { type: Type.STRING },
        },
        required: ["ar", "es", "en", "fr"],
      };

      const response = await generateWithRetry(ai, {
        contents: prompt,
        config: {
          systemInstruction:
            "You are an expert Spanish (ELE) textbook author creating detailed, clear grammar lessons with exact self-gradable exercises.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: localizedSchema,
              durationMin: { type: Type.INTEGER },
              explanation: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    heading: localizedSchema,
                    body: localizedSchema,
                    table: {
                      type: Type.OBJECT,
                      properties: {
                        headers: { type: Type.ARRAY, items: { type: Type.STRING } },
                        rows: {
                          type: Type.ARRAY,
                          items: { type: Type.ARRAY, items: { type: Type.STRING } },
                        },
                      },
                      required: ["headers", "rows"],
                    },
                  },
                  required: ["heading", "body"],
                },
              },
              examples: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    spanish: { type: Type.STRING },
                    translation: localizedSchema,
                  },
                  required: ["spanish", "translation"],
                },
              },
              bookSections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    section: { type: Type.STRING },
                    instruction: { type: Type.STRING },
                    mode: { type: Type.STRING, description: "fill or choice" },
                    wordBank: { type: Type.ARRAY, items: { type: Type.STRING } },
                    example: { type: Type.STRING },
                    items: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          num: { type: Type.INTEGER },
                          prompt: { type: Type.STRING },
                          answer: { type: Type.STRING },
                        },
                        required: ["num", "prompt", "answer"],
                      },
                    },
                  },
                  required: ["section", "instruction", "mode", "items"],
                },
              },
            },
            required: ["title", "subtitle", "durationMin", "explanation", "examples", "bookSections"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Grammar lesson generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate extra practice exercise section for an existing Grammar lesson
  app.post("/api/gemini/generate-grammar-exercises", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const {
        lessonTitle = "",
        userLevel = "B1",
        nextSectionLabel = "C",
        preferredMode = "fill",
      } = req.body as {
        lessonTitle?: string;
        userLevel?: string;
        nextSectionLabel?: string;
        preferredMode?: "fill" | "choice" | "order";
      };

      const ai = getAiClient();
      const modeHint =
        preferredMode === "choice"
          ? `mode "choice": each item.prompt contains inline options in parentheses separated by "/", e.g. "Ayer (estuve/estaba) en casa.", and item.answer is the exact winning word ("estuve").`
          : preferredMode === "order"
          ? `mode "order": each item.prompt contains shuffled Spanish words/chunks separated strictly by " / ", e.g. "mañana / al / iré / médico", and item.answer is the complete ordered Spanish sentence without slashes ("mañana iré al médico").`
          : `mode "fill": each item.prompt contains exactly one "___" blank in a natural Spanish sentence, and item.answer is the exact word or short phrase that fills the blank (use " || " only for true alternative answers). Include a helpful "wordBank" array.`;

      const response = await generateWithRetry(ai, {
        contents: `Create 1 brand-new Spanish grammar practice section labeled "${nextSectionLabel}" for CEFR level ${userLevel} on the topic: "${lessonTitle || "Spanish Grammar"}".
Use ${modeHint}
Provide 6 fresh items numbered 1 to 6, with clear Spanish instruction and an optional brief Spanish example string.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              section: { type: Type.STRING },
              instruction: { type: Type.STRING },
              mode: { type: Type.STRING },
              wordBank: { type: Type.ARRAY, items: { type: Type.STRING } },
              example: { type: Type.STRING },
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    num: { type: Type.INTEGER },
                    prompt: { type: Type.STRING },
                    answer: { type: Type.STRING },
                  },
                  required: ["num", "prompt", "answer"],
                },
              },
            },
            required: ["section", "instruction", "mode", "items"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Grammar exercises generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate a new thematic Vocabulary field (words + common phrases in all 4 languages)
  app.post("/api/gemini/generate-vocabulary", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { userLevel = "B1", topic = "", existingTitles = [] } = req.body as {
        userLevel?: string;
        topic?: string;
        existingTitles?: string[];
      };

      const ai = getAiClient();
      const cleanTopic = typeof topic === "string" ? topic.trim().slice(0, 120) : "";
      const avoidList = Array.isArray(existingTitles) ? existingTitles.slice(0, 15).join(" | ") : "";

      const localizedSchema = {
        type: Type.OBJECT,
        properties: {
          ar: { type: Type.STRING },
          es: { type: Type.STRING },
          en: { type: Type.STRING },
          fr: { type: Type.STRING },
        },
        required: ["ar", "es", "en", "fr"],
      };

      const response = await generateWithRetry(ai, {
        contents: `Create a rich Spanish thematic vocabulary domain calibrated strictly to CEFR level ${userLevel}${cleanTopic ? ` about: "${cleanTopic}"` : ""}.
${avoidList ? `Do NOT duplicate these existing field titles: ${avoidList}\n` : ""}
Include:
- "title": Thematic domain title in ALL 4 languages (ar, es, en, fr).
- "summary": Brief 1-sentence domain summary in ALL 4 languages (ar, es, en, fr).
- "words": 8 essential Spanish words/collocations for this domain with:
  - "term" (Spanish word/expression)
  - "pos" (Spanish part of speech: sustantivo, verbo, adjetivo, adverbio, expresión)
  - "meaning" in ALL 4 languages (ar, es, en, fr)
  - "example" (natural Spanish sentence)
  - "exampleTranslation" in ALL 4 languages (ar, es, en, fr)
- "phrases": 5 common Spanish everyday phrases/idioms belonging to this domain with:
  - "spanish" (natural Spanish phrase)
  - "register" (e.g., "Coloquial", "Formal", "Cotidiano")
  - "meaning" in ALL 4 languages (ar, es, en, fr)
  - "usage" (when/how to use it) in ALL 4 languages (ar, es, en, fr).`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: localizedSchema,
              summary: localizedSchema,
              words: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    pos: { type: Type.STRING },
                    meaning: localizedSchema,
                    example: { type: Type.STRING },
                    exampleTranslation: localizedSchema,
                  },
                  required: ["term", "pos", "meaning", "example", "exampleTranslation"],
                },
              },
              phrases: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    spanish: { type: Type.STRING },
                    register: { type: Type.STRING },
                    meaning: localizedSchema,
                    usage: localizedSchema,
                  },
                  required: ["spanish", "register", "meaning", "usage"],
                },
              },
            },
            required: ["title", "summary", "words", "phrases"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Vocabulary domain generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate fresh contextual vocabulary & phrase exercises for an existing Vocabulary domain
  app.post("/api/gemini/generate-vocabulary-exercises", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const {
        domainTitle = "",
        userLevel = "B1",
        uiLanguage = "ar",
        terms = [],
        phrases = [],
      } = req.body as {
        domainTitle?: string;
        userLevel?: string;
        uiLanguage?: string;
        terms?: string[];
        phrases?: string[];
      };

      const ai = getAiClient();
      const targetLanguageDesc = uiLangLabel(uiLanguage);
      const wordList = Array.isArray(terms) ? terms.slice(0, 12).join(", ") : "";
      const phraseList = Array.isArray(phrases) ? phrases.slice(0, 8).join(" | ") : "";

      const response = await generateWithRetry(ai, {
        contents: `Create 6 contextual Spanish vocabulary exercises for CEFR level ${userLevel} based on the thematic domain "${domainTitle}".
Key domain words: ${wordList}
Common domain phrases: ${phraseList}
Each exercise is a Spanish sentence or realistic mini-dialogue with a blank "_____" or situational prompt asking which domain word or common expression fits best, 4 Spanish options (only 1 strictly correct), correctIndex (0-3), and a concise explanation in ${targetLanguageDesc}.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ["question", "options", "correctIndex", "explanation"],
                },
              },
            },
            required: ["questions"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Vocabulary exercises generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // Generate a new Expresión escrita or Mediación lingüística task
  app.post("/api/gemini/generate-production", requireFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { userLevel = "B1", taskType = "production", topic = "" } = req.body as {
        userLevel?: string;
        taskType?: "production" | "mediation";
        topic?: string;
      };

      const ai = getAiClient();
      const cleanType = taskType === "mediation" ? "mediation" : "production";
      const cleanTopic = typeof topic === "string" ? topic.trim().slice(0, 120) : "";

      const localizedSchema = {
        type: Type.OBJECT,
        properties: {
          ar: { type: Type.STRING },
          es: { type: Type.STRING },
          en: { type: Type.STRING },
          fr: { type: Type.STRING },
        },
        required: ["ar", "es", "en", "fr"],
      };

      const response = await generateWithRetry(ai, {
        contents: `Create a realistic DELE / CEFR Spanish ${cleanType === "mediation" ? "linguistic mediation (Mediación lingüística)" : "written production (Expresión escrita)"} task calibrated strictly to level ${userLevel}${cleanTopic ? ` about: "${cleanTopic}"` : ""}.
Include:
- "title": Authentic Spanish task title
- "scenario": Context description in ALL 4 languages (ar, es, en, fr)
- "instructions": Step-by-step instructions in ALL 4 languages (ar, es, en, fr)
- "sourceText": ${cleanType === "mediation" ? "A realistic Spanish source notice, infographic summary, or message (80-130 words) that the student must mediate." : "Empty string \"\" because this is free written production."}
- "minWords": Appropriate minimum word count for ${userLevel}
- "maxWords": Appropriate maximum word count for ${userLevel}
- "connectors": 5 useful Spanish discourse connectors matching level ${userLevel}
- "rubric": 3 clear evaluation criteria, each in ALL 4 languages (ar, es, en, fr).`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              scenario: localizedSchema,
              instructions: localizedSchema,
              sourceText: { type: Type.STRING },
              minWords: { type: Type.INTEGER },
              maxWords: { type: Type.INTEGER },
              connectors: { type: Type.ARRAY, items: { type: Type.STRING } },
              rubric: { type: Type.ARRAY, items: localizedSchema },
            },
            required: [
              "title",
              "scenario",
              "instructions",
              "sourceText",
              "minWords",
              "maxWords",
              "connectors",
              "rubric",
            ],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json({ ...parsed, type: cleanType, level: userLevel });
    } catch (error) {
      const message = extractReadableError(error) || "Writing task generation failed.";
      res.status(500).json({ error: message });
    }
  });

  // 4-Language Spanish Dictionary Lookup (supports both signed-in and Quick Trial users with rate limit)
  app.post("/api/gemini/dictionary-lookup", optionalFirebaseAuth, aiRateLimit, async (req, res) => {
    try {
      const { query, sourceHintLang = "all", userLevel = "B1" } = req.body as {
        query?: string;
        sourceHintLang?: string;
        userLevel?: string;
      };

      const cleanQuery = typeof query === "string" ? query.trim() : "";
      if (cleanQuery.length < 2 || cleanQuery.length > 120) {
        res.status(400).json({ error: "Please enter a word or expression (2–120 characters)." });
        return;
      }

      const ai = getAiClient();
      const prompt = `You are a bilingual/quadrilingual Spanish (ELE) lexicographer.
The learner (CEFR ${userLevel}, search language hint: ${sourceHintLang}) looked up: "${cleanQuery}".
Identify the exact Spanish headword or idiomatic expression corresponding to this query (whether the query itself was written in Spanish, Arabic, English, or French).
Return accurate meanings/definitions in ALL FOUR languages (Arabic, Spanish, English, French), two natural Spanish example sentences with translations in all 4 languages, up to 4 Spanish synonyms or collocations, and a concise learner usage note in all 4 languages.`;

      const response = await generateWithRetry(ai, {
        contents: prompt,
        config: {
          systemInstruction:
            "You are an authoritative Spanish lexicographer producing accurate 4-language dictionary entries (Arabic, Spanish, English, French) with clear CEFR examples.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              spanish: { type: Type.STRING, description: "Canonical Spanish headword or expression" },
              partOfSpeech: { type: Type.STRING, description: "e.g., sustantivo, verbo, adjetivo, expresión" },
              level: { type: Type.STRING, description: "CEFR level: A1, A2, B1, or B2" },
              translations: {
                type: Type.OBJECT,
                properties: {
                  ar: { type: Type.STRING },
                  es: { type: Type.STRING },
                  en: { type: Type.STRING },
                  fr: { type: Type.STRING },
                },
                required: ["ar", "es", "en", "fr"],
              },
              examples: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    spanish: { type: Type.STRING },
                    ar: { type: Type.STRING },
                    es: { type: Type.STRING },
                    en: { type: Type.STRING },
                    fr: { type: Type.STRING },
                  },
                  required: ["spanish", "ar", "es", "en", "fr"],
                },
              },
              synonyms: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              note: {
                type: Type.OBJECT,
                properties: {
                  ar: { type: Type.STRING },
                  es: { type: Type.STRING },
                  en: { type: Type.STRING },
                  fr: { type: Type.STRING },
                },
                required: ["ar", "es", "en", "fr"],
              },
            },
            required: ["spanish", "partOfSpeech", "level", "translations", "examples", "synonyms", "note"],
          },
        },
      });

      const parsed = safeParseJsonObject(response.text || "{}");
      res.json(parsed);
    } catch (error) {
      const message = extractReadableError(error) || "Dictionary lookup failed.";
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AulaViva server running on http://localhost:${PORT}`);
  });
}

startServer();
