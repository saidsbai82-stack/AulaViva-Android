import { apiUrl } from "../utils/apiUrl";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileUp,
  Film,
  Globe,
  History,
  Image as ImageIcon,
  Layers,
  Loader2,
  MessageSquareQuote,
  Mic,
  Music,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { UI_STRINGS, tText } from "../i18n";
import { addVideoAnalysis, clearVideoAnalyses, recordActivity } from "../storage";
import type {
  UserProfile,
  VideoAnalysisResult,
  VideoPromptEvaluation,
} from "../types";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { speakSpanish } from "../utils/speech";
import { parseTranscriptFile } from "../utils/transcriptParser";
import { loadYouTubeIframeApi, type YTPlayerInstance } from "../utils/youtubePlayer";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";

interface VideoLearningViewProps {
  user: UserProfile;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

interface LocalMediaFile {
  file: File;
  objectUrl: string;
  fileName: string;
  mimeType: string;
  isAudio: boolean;
}

type ResolvedVideoSource =
  | { kind: "local"; src: string; isAudio: boolean; fileName: string }
  | { kind: "youtube"; youtubeId: string; url: string }
  | { kind: "vimeo"; vimeoId: string; url: string }
  | { kind: "dailymotion"; dailymotionId: string; url: string }
  | { kind: "html5"; src: string; isAudio: boolean; url: string }
  | { kind: "external"; url: string; hostname: string }
  | { kind: "none" };

function parseYouTubeId(url: string): string {
  try {
    const trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const u = new URL(trimmed);
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.replace(/^\//, "").split("/")[0] || "";
    }
    if (u.hostname.includes("youtube.com") || u.hostname.includes("youtube-nocookie.com")) {
      const v = u.searchParams.get("v");
      if (v) return v;
      const parts = u.pathname.split("/").filter(Boolean);
      if ((parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") && parts[1]) {
        return parts[1];
      }
    }
    return "";
  } catch {
    return "";
  }
}

function parseVimeoId(url: string): string {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.toLowerCase();
    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const match = u.pathname.match(/\/(?:video\/)?(\d+)/);
      return match?.[1] || "";
    }
    return "";
  } catch {
    return "";
  }
}

function parseDailymotionId(url: string): string {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.toLowerCase();
    if (host === "dai.ly") {
      return u.pathname.replace(/^\//, "").split("/")[0] || "";
    }
    if (host === "dailymotion.com" || host.endsWith(".dailymotion.com")) {
      const match = u.pathname.match(/\/(?:embed\/)?video\/([a-zA-Z0-9]+)/);
      return match?.[1] || "";
    }
    return "";
  } catch {
    return "";
  }
}

function isDirectMediaUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return /\.(mp4|webm|mov|m4v|ogv|ogg|mp3|wav|m4a|aac)(\?.*)?$/i.test(u.pathname);
  } catch {
    return false;
  }
}

function isAudioMediaUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return /\.(mp3|wav|m4a|aac|ogg)(\?.*)?$/i.test(u.pathname);
  } catch {
    return false;
  }
}

function isMediaUploadFile(file: File): boolean {
  if (file.type.startsWith("video/") || file.type.startsWith("audio/")) return true;
  return /\.(mp4|webm|mov|m4v|ogv|ogg|mp3|wav|m4a|aac)$/i.test(file.name);
}

function resolveVideoSource(
  videoUrl: string,
  localMedia: LocalMediaFile | null,
  discoveredMediaUrl: string
): ResolvedVideoSource {
  if (localMedia) {
    return {
      kind: "local",
      src: localMedia.objectUrl,
      isAudio: localMedia.isAudio,
      fileName: localMedia.fileName,
    };
  }
  if (discoveredMediaUrl) {
    return {
      kind: "html5",
      src: discoveredMediaUrl,
      isAudio: isAudioMediaUrl(discoveredMediaUrl),
      url: videoUrl.trim() || discoveredMediaUrl,
    };
  }
  const trimmed = videoUrl.trim();
  if (!trimmed) return { kind: "none" };

  const ytId = parseYouTubeId(trimmed);
  if (ytId) return { kind: "youtube", youtubeId: ytId, url: trimmed };

  const vimeoId = parseVimeoId(trimmed);
  if (vimeoId) return { kind: "vimeo", vimeoId, url: trimmed };

  const dmId = parseDailymotionId(trimmed);
  if (dmId) return { kind: "dailymotion", dailymotionId: dmId, url: trimmed };

  if (isDirectMediaUrl(trimmed)) {
    return {
      kind: "html5",
      src: trimmed,
      isAudio: isAudioMediaUrl(trimmed),
      url: trimmed,
    };
  }

  try {
    const u = new URL(trimmed);
    if (u.protocol === "http:" || u.protocol === "https:") {
      return { kind: "external", url: trimmed, hostname: u.hostname };
    }
  } catch {
    // invalid URL
  }
  return { kind: "none" };
}

interface TranscriptSegment {
  index: number;
  seconds: number;
  endSeconds: number;
  stamp: string;
  text: string;
  norm: string;
  isEstimated: boolean;
}

const SPANISH_STOPWORDS = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas",
  "de", "del", "en", "y", "o", "a", "al", "que", "es",
  "por", "para", "con", "sin", "sobre", "se", "me", "te",
  "le", "lo", "nos", "su", "sus", "mi", "tu", "este", "esta",
  "ese", "esa", "muy", "mas", "pero", "como", "si", "no", "ya",
]);

function normalizeForMatch(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[Â«Â»"â€œâ€'â€™Â¡Â¿.,!?;:()[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatSecStamp(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function splitLongTextIntoClauses(text: string, maxChars = 125): string[] {
  const sentences = text
    .split(/(?<=[.!?Â¡Â¿])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const result: string[] = [];

  for (const sentence of sentences) {
    if (sentence.length <= maxChars) {
      result.push(sentence);
      continue;
    }
    const words = sentence.split(/\s+/);
    let chunk: string[] = [];
    let len = 0;
    for (const w of words) {
      if (len + w.length + 1 > maxChars && chunk.length > 0) {
        result.push(chunk.join(" "));
        chunk = [w];
        len = w.length;
      } else {
        chunk.push(w);
        len += w.length + 1;
      }
    }
    if (chunk.length > 0) {
      result.push(chunk.join(" "));
    }
  }

  return result;
}

function buildTranscriptTimeline(
  raw: string,
  videoDurationSec: number
): { segments: TranscriptSegment[]; hasRealTimestamps: boolean } {
  if (!raw.trim()) return { segments: [], hasRealTimestamps: false };
  const rawLines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  const parsedLines: Array<{ seconds: number; text: string }> = [];
  let timedCount = 0;

  for (const line of rawLines) {
    const match = line.match(
      /^[\[\(]?(?:(\d{1,2}):)?(\d{1,3}):(\d{2})(?:[.,]\d+)?[\]\)]?(?:\s*[-â€“â€”>]+\s*[\[\(]?(?:(\d{1,2}):)?(\d{1,3}):(\d{2})(?:[.,]\d+)?[\]\)]?)?[\s:â€”-]*([\s\S]*)$/
    );
    if (match && match[6]?.trim()) {
      const hours = match[1] ? parseInt(match[1], 10) : 0;
      const mins = parseInt(match[2], 10);
      const secs = parseInt(match[3], 10);
      const totalSeconds = hours * 3600 + mins * 60 + secs;
      timedCount++;
      parsedLines.push({ seconds: totalSeconds, text: match[6].trim() });
    } else {
      parsedLines.push({ seconds: -1, text: line });
    }
  }

  // Case 1: Timed transcript (.srt, .vtt, YouTube captions, or timestamped .txt)
  if (timedCount > 0) {
    const segments: TranscriptSegment[] = [];
    for (let i = 0; i < parsedLines.length; i++) {
      const item = parsedLines[i];
      let startSec = item.seconds;
      if (startSec < 0) {
        const prev = segments[segments.length - 1];
        startSec = prev ? prev.seconds + 5 : 0;
      }
      segments.push({
        index: i,
        seconds: startSec,
        endSeconds: startSec + 10,
        stamp: formatSecStamp(startSec),
        text: item.text,
        norm: normalizeForMatch(item.text),
        isEstimated: item.seconds < 0,
      });
    }
    for (let i = 0; i < segments.length; i++) {
      const next = segments[i + 1];
      segments[i].endSeconds = next
        ? Math.max(segments[i].seconds + 1, next.seconds)
        : Math.max(segments[i].seconds + 15, Math.floor(videoDurationSec || segments[i].seconds + 15));
    }
    return { segments, hasRealTimestamps: true };
  }

  // Case 2: Untimed plain TXT transcript (e.g. DownloadYoutubeSubtitles .txt)
  const expandedLines: string[] = [];
  for (const line of rawLines) {
    if (line.length > 135) {
      expandedLines.push(...splitLongTextIntoClauses(line, 120));
    } else {
      expandedLines.push(line);
    }
  }

  const totalChars = expandedLines.reduce((sum, l) => sum + l.length + 1, 0);
  const totalWords = raw.trim().split(/\s+/).filter(Boolean).length;
  const effectiveDuration =
    videoDurationSec > 5 ? videoDurationSec : Math.max(45, Math.round(totalWords / 2.2));

  const segments: TranscriptSegment[] = [];
  let cursor = 0;
  for (let i = 0; i < expandedLines.length; i++) {
    const text = expandedLines[i];
    const startRatio = totalChars > 0 ? cursor / totalChars : 0;
    cursor += text.length + 1;
    const endRatio = totalChars > 0 ? cursor / totalChars : 1;

    const startSec = Math.min(
      Math.max(0, effectiveDuration - 2),
      Math.round(startRatio * effectiveDuration)
    );
    const endSec = Math.max(startSec + 2, Math.round(endRatio * effectiveDuration));

    segments.push({
      index: i,
      seconds: startSec,
      endSeconds: endSec,
      stamp: `~${formatSecStamp(startSec)}`,
      text,
      norm: normalizeForMatch(text),
      isEstimated: true,
    });
  }

  return { segments, hasRealTimestamps: false };
}

function findTimestampMatch(
  segments: TranscriptSegment[],
  queries: string[],
  fallbackSeconds?: number,
  fallbackLabel?: string
): {
  seconds: number;
  label: string;
  matchedIndex: number;
  exact: boolean;
  isEstimated: boolean;
  found: boolean;
} {
  const cleanQueries = queries
    .map((q) => normalizeForMatch(q))
    .filter((q) => q.length >= 2);

  // 1. Direct normalized substring match (with sub-segment interpolation!)
  for (const q of cleanQueries) {
    const hit = segments.find((s) => s.norm.includes(q));
    if (hit) {
      const pos = hit.norm.indexOf(q);
      const frac = hit.norm.length > 0 ? pos / hit.norm.length : 0;
      const span = Math.max(0, hit.endSeconds - hit.seconds);
      const interpolatedSec = Math.round(hit.seconds + frac * span);
      return {
        seconds: interpolatedSec,
        label: `${hit.isEstimated ? "~" : ""}${formatSecStamp(interpolatedSec)}`,
        matchedIndex: hit.index,
        exact: !hit.isEstimated,
        isEstimated: hit.isEstimated,
        found: true,
      };
    }
  }

  // 2. Content-word & Spanish stem overlap across all segments
  let bestSeg: TranscriptSegment | null = null;
  let bestScore = 0;
  for (const q of cleanQueries) {
    const rawTokens = q.split(" ").filter(Boolean);
    const contentTokens = rawTokens.filter(
      (w) => w.length >= 3 && !SPANISH_STOPWORDS.has(w)
    );
    const searchTokens = contentTokens.length > 0 ? contentTokens : rawTokens;
    if (searchTokens.length === 0) continue;

    for (const seg of segments) {
      const segWords = seg.norm.split(" ").filter(Boolean);
      let hits = 0;
      for (const tok of searchTokens) {
        const stem = tok.length >= 5 ? tok.slice(0, tok.length - 2) : tok;
        const matched = segWords.some(
          (sw) => sw === tok || (stem.length >= 4 && sw.startsWith(stem))
        );
        if (matched) hits++;
      }
      const ratio = hits / searchTokens.length;
      if (hits > 0 && ratio > bestScore) {
        bestScore = ratio;
        bestSeg = seg;
      }
    }
  }

  if (bestSeg && bestScore >= 0.4) {
    return {
      seconds: bestSeg.seconds,
      label: bestSeg.stamp,
      matchedIndex: bestSeg.index,
      exact: !bestSeg.isEstimated,
      isEstimated: bestSeg.isEstimated,
      found: true,
    };
  }

  // 3. Fallback timestamp returned by AI analysis (only if > 0)
  if (typeof fallbackSeconds === "number" && fallbackSeconds > 0) {
    return {
      seconds: fallbackSeconds,
      label: fallbackLabel || formatSecStamp(fallbackSeconds),
      matchedIndex: -1,
      exact: true,
      isEstimated: false,
      found: true,
    };
  }

  return {
    seconds: 0,
    label: "00:00",
    matchedIndex: -1,
    exact: false,
    isEstimated: false,
    found: false,
  };
}

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

async function prepareHandwrittenImage(
  file: File
): Promise<{ dataUrl: string; base64: string; mimeType: string }> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
    throw new Error("Please select a JPG, PNG, or WEBP image.");
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });

  // Resize/compress large photos so handwriting stays crisp while keeping API payloads fast
  if (file.size <= 1_200_000) {
    const [header, base64] = rawDataUrl.split(",");
    const mimeMatch = header?.match(/data:([^;]+);base64/);
    return {
      dataUrl: rawDataUrl,
      base64: base64 || "",
      mimeType: mimeMatch?.[1] || file.type || "image/jpeg",
    };
  }

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Could not decode image."));
    el.src = rawDataUrl;
  });

  const maxDim = 1800;
  let { width, height } = img;
  if (width > maxDim || height > maxDim) {
    const ratio = Math.min(maxDim / width, maxDim / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    const [, base64] = rawDataUrl.split(",");
    return { dataUrl: rawDataUrl, base64: base64 || "", mimeType: file.type || "image/jpeg" };
  }
  ctx.drawImage(img, 0, 0, width, height);
  const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.88);
  const [, compressedBase64] = compressedDataUrl.split(",");
  return {
    dataUrl: compressedDataUrl,
    base64: compressedBase64 || "",
    mimeType: "image/jpeg",
  };
}

export const VideoLearningView: React.FC<VideoLearningViewProps> = ({
  user,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
}) => {
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [localMedia, setLocalMedia] = useState<LocalMediaFile | null>(null);
  const [discoveredMediaUrl, setDiscoveredMediaUrl] = useState("");
  const [transcribingMedia, setTranscribingMedia] = useState(false);
  const [fetchingTranscript, setFetchingTranscript] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showSubtitleSiteGuide, setShowSubtitleSiteGuide] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mediaInputRef = useRef<HTMLInputElement | null>(null);

  const [activeAnalysis, setActiveAnalysis] = useState<VideoAnalysisResult | null>(
    user.stats.videoAnalyses[0] || null
  );
  const [resultTab, setResultTab] = useState<
    "summary" | "expressions" | "vocab" | "grammar" | "practice" | "quiz" | "prompt"
  >("summary");
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Flashcards, Shadowing & Cloze Practice state
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Record<number, boolean>>({});
  const [clozeInputs, setClozeInputs] = useState<Record<number, string>>({});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [shadowingRecIdx, setShadowingRecIdx] = useState<number | null>(null);
  const [shadowingHeard, setShadowingHeard] = useState<Record<number, string>>({});

  // Prompt answer & handwritten image grading state
  const [promptAnswerText, setPromptAnswerText] = useState(
    user.stats.videoAnalyses[0]?.promptEvaluation?.submittedText || ""
  );
  const [promptImageDataUrl, setPromptImageDataUrl] = useState("");
  const [promptImageBase64, setPromptImageBase64] = useState("");
  const [promptImageMime, setPromptImageMime] = useState("");
  const [promptImageName, setPromptImageName] = useState("");
  const [isDraggingPromptImg, setIsDraggingPromptImg] = useState(false);
  const [evaluatingPrompt, setEvaluatingPrompt] = useState(false);
  const [promptError, setPromptError] = useState("");
  const promptImgInputRef = useRef<HTMLInputElement | null>(null);
  const playerCardRef = useRef<HTMLDivElement | null>(null);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const htmlVideoRef = useRef<HTMLVideoElement | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const [ytApiFailed, setYtApiFailed] = useState(false);
  const [videoDurationSec, setVideoDurationSec] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [currentVideoTime, setCurrentVideoTime] = useState(0);
  const [activeWordKey, setActiveWordKey] = useState("");
  const [showInteractiveTranscript, setShowInteractiveTranscript] = useState(true);

  const [embedSeek, setEmbedSeek] = useState<{
    startSec: number | null;
    autoplay: boolean;
    nonce: number;
    label: string;
    quote: string;
    matchedIndex: number;
    found: boolean;
    isEstimated: boolean;
  }>({
    startSec: null,
    autoplay: false,
    nonce: 0,
    label: "",
    quote: "",
    matchedIndex: -1,
    found: true,
    isEstimated: false,
  });

  const t = UI_STRINGS.videos;
  const mediaSource = useMemo(
    () => resolveVideoSource(videoUrl, localMedia, discoveredMediaUrl),
    [videoUrl, localMedia, discoveredMediaUrl]
  );
  const activeVideoId = mediaSource.kind === "youtube" ? mediaSource.youtubeId : "";
  const canJumpToVideo =
    mediaSource.kind !== "none" && mediaSource.kind !== "external";
  const transcriptSource = activeAnalysis?.transcript || transcript;

  useEffect(() => {
    const objectUrl = localMedia?.objectUrl;
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [localMedia?.objectUrl]);

  const { segments: transcriptSegments, hasRealTimestamps } = useMemo(
    () => buildTranscriptTimeline(transcriptSource, videoDurationSec),
    [transcriptSource, videoDurationSec]
  );

  const liveSegmentIndex = useMemo(() => {
    if (!isPlayingVideo && currentVideoTime <= 0) return -1;
    for (let i = transcriptSegments.length - 1; i >= 0; i--) {
      if (currentVideoTime >= transcriptSegments[i].seconds) {
        return transcriptSegments[i].index;
      }
    }
    return -1;
  }, [transcriptSegments, currentVideoTime, isPlayingVideo]);

  // Mount and manage official YouTube IFrame Player API
  useEffect(() => {
    if (!activeVideoId) return;
    let cancelled = false;
    ytReadyRef.current = false;
    setVideoDurationSec(0);
    setCurrentVideoTime(0);
    setIsPlayingVideo(false);
    setYtApiFailed(false);

    const mountPlayer = async () => {
      try {
        const YT = await loadYouTubeIframeApi();
        if (cancelled || !ytHostRef.current) return;

        // Mount imperatively inside a child div so YT's iframe replacement doesn't conflict with React
        ytHostRef.current.innerHTML = "";
        const targetEl = document.createElement("div");
        targetEl.className = "w-full h-full";
        ytHostRef.current.appendChild(targetEl);

        if (ytPlayerRef.current) {
          try {
            ytPlayerRef.current.destroy();
          } catch {
            // ignore
          }
          ytPlayerRef.current = null;
        }

        ytPlayerRef.current = new YT.Player(targetEl, {
          videoId: activeVideoId,
          host: "https://www.youtube.com",
          width: "100%",
          height: "100%",
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              ytReadyRef.current = true;
              const dur = ev.target.getDuration?.() || 0;
              if (dur > 0) setVideoDurationSec(dur);
              if (pendingSeekRef.current !== null) {
                const sec = pendingSeekRef.current;
                pendingSeekRef.current = null;
                ev.target.seekTo(sec, true);
                ev.target.playVideo();
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              const dur = ev.target.getDuration?.() || 0;
              if (dur > 0) setVideoDurationSec(dur);
              const playingState = YT.PlayerState?.PLAYING ?? 1;
              setIsPlayingVideo(ev.data === playingState);
            },
            onError: () => {
              if (!cancelled) {
                ytReadyRef.current = false;
              }
            },
          },
        });
      } catch {
        if (!cancelled) setYtApiFailed(true);
      }
    };

    void mountPlayer();

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }
    };
  }, [activeVideoId]);

  // Poll live playback time while playing so active transcript line tracks YouTube player
  useEffect(() => {
    if (!isPlayingVideo || mediaSource.kind !== "youtube") return;
    const timer = window.setInterval(() => {
      const p = ytPlayerRef.current;
      if (p && ytReadyRef.current) {
        const cur = p.getCurrentTime?.() || 0;
        setCurrentVideoTime(cur);
        const dur = p.getDuration?.() || 0;
        if (dur > 0) setVideoDurationSec((prev) => (prev > 0 ? prev : dur));
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, [isPlayingVideo, mediaSource.kind]);

  const downloadSubtitlesUrl = activeVideoId
    ? `https://www.downloadyoutubesubtitles.com/es/?u=${encodeURIComponent(
        `https://www.youtube.com/watch?v=${activeVideoId}`
      )}`
    : "https://www.downloadyoutubesubtitles.com/es";

  const resetPromptInputs = (analysis: VideoAnalysisResult | null) => {
    setPromptAnswerText(analysis?.promptEvaluation?.submittedText || "");
    setPromptImageDataUrl("");
    setPromptImageBase64("");
    setPromptImageMime("");
    setPromptImageName("");
    setPromptError("");
    setFlashcardIdx(0);
    setFlashcardFlipped(false);
    setMasteredCards({});
    setClozeInputs({});
    setClozeChecked(false);
    setShadowingRecIdx(null);
    setShadowingHeard({});
  };

  const seekAndPlaySeconds = (
    targetSec: number,
    meta: {
      label: string;
      quote: string;
      matchedIndex: number;
      found: boolean;
      isEstimated: boolean;
    }
  ) => {
    const safeSec = Math.max(0, Math.floor(targetSec));
    setEmbedSeek((prev) => ({
      startSec: safeSec,
      autoplay: true,
      nonce: prev.nonce + 1,
      label: meta.label,
      quote: meta.quote,
      matchedIndex: meta.matchedIndex,
      found: meta.found,
      isEstimated: meta.isEstimated,
    }));
    setCurrentVideoTime(safeSec);

    if (mediaSource.kind === "youtube") {
      if (ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.seekTo(safeSec, true);
        ytPlayerRef.current.playVideo();
      } else {
        pendingSeekRef.current = safeSec;
      }
    } else if (mediaSource.kind === "local" || mediaSource.kind === "html5") {
      const mediaEl = htmlVideoRef.current || htmlAudioRef.current;
      if (mediaEl && mediaEl.readyState >= 1) {
        mediaEl.currentTime = safeSec;
        void mediaEl.play().catch(() => {
          // ignore autoplay block
        });
      } else {
        pendingSeekRef.current = safeSec;
      }
    }
    playerCardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const jumpToVideoMoment = (
    queries: string[],
    fallbackSeconds?: number,
    fallbackLabel?: string
  ) => {
    setActiveWordKey("");
    const match = findTimestampMatch(
      transcriptSegments,
      queries,
      fallbackSeconds,
      fallbackLabel
    );
    seekAndPlaySeconds(match.seconds, {
      label: match.label,
      quote: queries.find((q) => q.trim()) || "",
      matchedIndex: match.matchedIndex,
      found: match.found,
      isEstimated: match.isEstimated,
    });
  };

  const jumpToExactSegment = (seg: TranscriptSegment, wordFraction = 0, wordKey = "") => {
    setActiveWordKey(wordKey);
    const span = Math.max(0, seg.endSeconds - seg.seconds);
    const targetSec = Math.round(seg.seconds + wordFraction * span);
    if (canJumpToVideo) {
      seekAndPlaySeconds(targetSec, {
        label: `${seg.isEstimated ? "~" : ""}${formatSecStamp(targetSec)}`,
        quote: seg.text,
        matchedIndex: seg.index,
        found: true,
        isEstimated: seg.isEstimated,
      });
    } else {
      setEmbedSeek((prev) => ({
        ...prev,
        matchedIndex: seg.index,
        quote: seg.text,
        label: seg.stamp,
      }));
      speakSpanish(seg.text);
    }
  };

  const readTextFileWithEncoding = async (file: File): Promise<string> => {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    if (bytes.length >= 2) {
      if (bytes[0] === 0xff && bytes[1] === 0xfe) {
        return new TextDecoder("utf-16le").decode(bytes);
      }
      if (bytes[0] === 0xfe && bytes[1] === 0xff) {
        return new TextDecoder("utf-16be").decode(bytes);
      }
    }
    const utf8 = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
    return utf8.replace(/\u0000/g, "");
  };

  const transcribeLocalMedia = async (file: File) => {
    if (file.size > 50 * 1024 * 1024) {
      setErrorMessage("Please select a video or audio file under 50 MB for AI transcription.");
      return;
    }
    setTranscribingMedia(true);
    setErrorMessage("");
    setStatusMessage("");
    try {
      const res = await fetch(apiUrl("/api/video/transcribe-upload"), {
        method: "POST",
        headers: await getApiAuthHeaders({
          "Content-Type": "application/octet-stream",
          "x-file-mime": file.type || "video/mp4",
          "x-file-name": encodeURIComponent(file.name),
        }),
        body: file,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not transcribe uploaded video/audio.");
      }
      if (data.transcript) {
        setTranscript(data.transcript);
        if (data.title && !videoTitle.trim()) {
          setVideoTitle(data.title);
        }
        setStatusMessage(`${file.name} Â· AI Transcription (${data.language || "es"})`);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Could not transcribe this video/audio file."
      );
    } finally {
      setTranscribingMedia(false);
    }
  };

  const handleSelectMediaFile = (file: File) => {
    setErrorMessage("");
    setStatusMessage("");
    setShowSubtitleSiteGuide(false);
    setDiscoveredMediaUrl("");
    setVideoDurationSec(0);
    setCurrentVideoTime(0);
    setIsPlayingVideo(false);

    const objectUrl = URL.createObjectURL(file);
    const isAudio =
      file.type.startsWith("audio/") ||
      /\.(mp3|wav|m4a|aac|ogg)$/i.test(file.name);
    const cleanTitle = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");

    setLocalMedia({
      file,
      objectUrl,
      fileName: file.name,
      mimeType: file.type || (isAudio ? "audio/mpeg" : "video/mp4"),
      isAudio,
    });
    setVideoUrl("");
    if (cleanTitle) {
      setVideoTitle(cleanTitle);
    }

    if (file.size <= 50 * 1024 * 1024) {
      void transcribeLocalMedia(file);
    } else {
      setStatusMessage(
        `${file.name} loaded in player. File exceeds 50 MB â€” paste or upload a .txt/.srt/.vtt transcript.`
      );
    }
  };

  const processTranscriptFile = async (file: File) => {
    if (isMediaUploadFile(file)) {
      handleSelectMediaFile(file);
      return;
    }
    setErrorMessage("");
    setStatusMessage("");
    try {
      const raw = await readTextFileWithEncoding(file);
      const parsed = parseTranscriptFile(file.name, raw);
      if (!parsed.text) {
        setErrorMessage("The uploaded file appears empty or has no readable transcript lines.");
        return;
      }
      setTranscript(parsed.text);
      const baseTitle = file.name.replace(/\.[^.]+$/, "");
      if (!videoTitle.trim()) {
        setVideoTitle(baseTitle);
      }
      setShowSubtitleSiteGuide(false);
      setStatusMessage(`${file.name} (${parsed.format})`);
    } catch {
      setErrorMessage("Could not read this file. Please try UTF-8 .txt, .srt, .vtt, .json, or a video/audio file.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void processTranscriptFile(file);
    }
    e.target.value = "";
  };

  const handleMediaInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleSelectMediaFile(file);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processTranscriptFile(file);
    }
  };

  const handleFetchTranscript = async () => {
    setFetchingTranscript(true);
    setStatusMessage("");
    setErrorMessage("");
    setShowSubtitleSiteGuide(false);
    setDiscoveredMediaUrl("");
    try {
      const res = await fetch(apiUrl("/api/video/transcript"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ url: videoUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load video details.");

      if (data.title) setVideoTitle(data.title);
      if (data.directMediaUrl) {
        setDiscoveredMediaUrl(data.directMediaUrl);
      }
      if (data.captionsFound && data.transcript) {
        setTranscript(data.transcript);
        setStatusMessage(
          `${data.title || "Video"} (${data.language || "es"} Â· ${
            data.source === "gemini" ? "AI Transcription" : "Captions"
          })`
        );
      } else if (data.sourceType === "youtube") {
        setShowSubtitleSiteGuide(true);
        setStatusMessage(tText(t.downloadSubtitlesHint, user.language));
      } else {
        setStatusMessage(
          data.title
            ? `${data.title} â€” ${tText(t.transcriptPlaceholder, user.language)}`
            : tText(t.transcriptPlaceholder, user.language)
        );
      }
    } catch (err) {
      if (parseYouTubeId(videoUrl)) {
        setShowSubtitleSiteGuide(true);
      }
      setErrorMessage(err instanceof Error ? err.message : "Failed to inspect video URL.");
    } finally {
      setFetchingTranscript(false);
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl.trim() && !transcript.trim() && !localMedia) {
      setErrorMessage(
        "Ingresa el enlace de cualquier vÃ­deo, sube un vÃ­deo/audio o pega la transcripciÃ³n."
      );
      return;
    }

    setAnalyzing(true);
    setErrorMessage("");
    setStatusMessage("");

    try {
      const res = await fetch(apiUrl("/api/gemini/analyze-video"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          videoUrl: localMedia ? "" : videoUrl,
          videoTitle,
          transcript,
          uiLanguage: user.language,
          userLevel: user.level,
        }),
      });
      const rawBody = await res.text();
      let data: Record<string, unknown> = {};
      try {
        data = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : {};
      } catch {
        throw new Error(
          res.ok ? "Invalid analysis response format." : `Analysis failed (HTTP ${res.status}).`
        );
      }
      if (!res.ok) {
        throw new Error(
          typeof data.error === "string" && data.error ? data.error : "Video analysis failed."
        );
      }

      const result: VideoAnalysisResult = {
        id: `vid_${Date.now()}`,
        videoId: activeVideoId,
        videoUrl: localMedia ? "" : videoUrl.trim(),
        transcript,
        title: (typeof data.title === "string" && data.title) || videoTitle || "Video de espaÃ±ol",
        estimatedLevel: (data.estimatedLevel as VideoAnalysisResult["estimatedLevel"]) || user.level,
        levelRationale: typeof data.levelRationale === "string" ? data.levelRationale : "",
        summarySpanish: typeof data.summarySpanish === "string" ? data.summarySpanish : "",
        summaryUiLang: typeof data.summaryUiLang === "string" ? data.summaryUiLang : "",
        culturalNote: typeof data.culturalNote === "string" ? data.culturalNote : "",
        keyThemes: Array.isArray(data.keyThemes) ? (data.keyThemes as string[]) : [],
        commonExpressions: Array.isArray(data.commonExpressions)
          ? (data.commonExpressions as VideoAnalysisResult["commonExpressions"])
          : [],
        shadowingSentences: Array.isArray(data.shadowingSentences)
          ? (data.shadowingSentences as VideoAnalysisResult["shadowingSentences"])
          : [],
        clozeDrills: Array.isArray(data.clozeDrills)
          ? (data.clozeDrills as VideoAnalysisResult["clozeDrills"])
          : [],
        vocabulary: Array.isArray(data.vocabulary)
          ? (data.vocabulary as VideoAnalysisResult["vocabulary"])
          : [],
        grammarPoints: Array.isArray(data.grammarPoints)
          ? (data.grammarPoints as VideoAnalysisResult["grammarPoints"])
          : [],
        comprehensionQuiz: Array.isArray(data.comprehensionQuiz)
          ? (data.comprehensionQuiz as VideoAnalysisResult["comprehensionQuiz"])
          : [],
        mediationPrompt: typeof data.mediationPrompt === "string" ? data.mediationPrompt : "",
        analyzedAt: new Date().toISOString(),
      };

      setActiveAnalysis(result);
      setResultTab("summary");
      setQuizAnswers({});
      setQuizSubmitted(false);
      resetPromptInputs(result);
      onUpdateUser(addVideoAnalysis(user, result));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not analyze video.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmitVideoQuiz = () => {
    if (!activeAnalysis) return;
    setQuizSubmitted(true);
    const total = activeAnalysis.comprehensionQuiz.length;
    const correct = activeAnalysis.comprehensionQuiz.filter(
      (q, idx) => quizAnswers[idx] === q.correctIndex
    ).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    const updatedAnalysis: VideoAnalysisResult = {
      ...activeAnalysis,
      quizScore: pct,
    };
    setActiveAnalysis(updatedAnalysis);

    const nextStats = recordActivity(user.stats, {
      xpEarned: pct >= 60 ? 25 : 10,
      attempts: total,
      correct,
    });
    nextStats.videoAnalyses = nextStats.videoAnalyses.map((v) =>
      v.id === updatedAnalysis.id ? updatedAnalysis : v
    );

    onUpdateUser({
      ...user,
      stats: nextStats,
    });
  };

  const handlePromptImageFile = async (file: File) => {
    setPromptError("");
    try {
      const prepared = await prepareHandwrittenImage(file);
      setPromptImageDataUrl(prepared.dataUrl);
      setPromptImageBase64(prepared.base64);
      setPromptImageMime(prepared.mimeType);
      setPromptImageName(file.name);
    } catch (err) {
      setPromptError(err instanceof Error ? err.message : "Could not load image.");
    }
  };

  const handleEvaluatePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAnalysis) return;
    if (promptAnswerText.trim().length < 5 && !promptImageBase64) {
      setPromptError(tText(t.promptNeedInput, user.language));
      return;
    }

    setEvaluatingPrompt(true);
    setPromptError("");
    try {
      const res = await fetch(apiUrl("/api/gemini/evaluate-video-prompt"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          videoTitle: activeAnalysis.title,
          transcript: activeAnalysis.transcript,
          promptText: activeAnalysis.mediationPrompt,
          writtenAnswer: promptAnswerText.trim(),
          imageBase64: promptImageBase64 || undefined,
          imageMimeType: promptImageMime || undefined,
          uiLanguage: user.language,
          userLevel: user.level,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Prompt evaluation failed.");

      const evaluation: VideoPromptEvaluation = {
        score: Number(data.score) || 0,
        estimatedCefr: data.estimatedCefr || user.level,
        transcribedText: data.transcribedText || promptAnswerText.trim(),
        strengths: Array.isArray(data.strengths) ? data.strengths : [],
        improvements: Array.isArray(data.improvements) ? data.improvements : [],
        corrections: Array.isArray(data.corrections) ? data.corrections : [],
        correctedText: data.correctedText || "",
        detailedFeedback: data.detailedFeedback || "",
        submittedText: promptAnswerText.trim() || data.transcribedText || "",
        hadHandwrittenImage: Boolean(promptImageBase64),
        evaluatedAt: new Date().toISOString(),
      };

      const updatedAnalysis: VideoAnalysisResult = {
        ...activeAnalysis,
        promptEvaluation: evaluation,
      };
      setActiveAnalysis(updatedAnalysis);

      const nextStats = recordActivity(user.stats, {
        xpEarned: evaluation.score >= 60 ? 30 : 15,
        attempts: 1,
        correct: evaluation.score >= 60 ? 1 : 0,
      });
      nextStats.videoAnalyses = nextStats.videoAnalyses.map((v) =>
        v.id === updatedAnalysis.id ? updatedAnalysis : v
      );

      onUpdateUser({
        ...user,
        stats: nextStats,
      });
    } catch (err) {
      setPromptError(err instanceof Error ? err.message : "Could not evaluate response.");
    } finally {
      setEvaluatingPrompt(false);
    }
  };

  const renderPromptWorkspace = () => {
    if (!activeAnalysis) return null;
    const evaluation = activeAnalysis.promptEvaluation;
    const wordCount = promptAnswerText.trim().split(/\s+/).filter(Boolean).length;

    return (
      <div className="space-y-6">
        {/* Prompt Header Card */}
        <div className="p-5 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200/80 dark:border-violet-800/60 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-violet-400">
              Prompt Â· {tText(t.promptSectionTitle, user.language)}
            </span>
            {activeAnalysis.mediationPrompt && (
              <button
                type="button"
                onClick={() => speakSpanish(activeAnalysis.mediationPrompt)}
                className="text-xs font-bold text-[#7C3AED] dark:text-violet-300 inline-flex items-center gap-1 cursor-pointer hover:opacity-80"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{tText(UI_STRINGS.grammar.listenBtn, user.language)}</span>
              </button>
            )}
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
            {activeAnalysis.mediationPrompt ||
              "Resume las ideas principales del vÃ­deo y expresa tu opiniÃ³n en espaÃ±ol."}
          </p>
        </div>

        {/* Answer Input: Text + Handwritten Image Upload */}
        <form
          onSubmit={handleEvaluatePrompt}
          className="p-5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-2xl space-y-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="video-prompt-answer"
                className="text-sm font-bold text-slate-900 dark:text-white"
              >
                {tText(t.promptWriteLabel, user.language)}
              </label>
              <span className="text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
                {wordCount} {tText(UI_STRINGS.production.wordsLabel, user.language)}
              </span>
            </div>
            <textarea
              id="video-prompt-answer"
              dir="ltr"
              rows={5}
              value={promptAnswerText}
              onChange={(e) => setPromptAnswerText(e.target.value)}
              placeholder={tText(t.promptWritePlaceholder, user.language)}
              className="w-full px-4 py-3 text-sm sm:text-base bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] leading-relaxed"
            />
          </div>

          {/* Handwritten Answer Image Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingPromptImg(true);
            }}
            onDragLeave={() => setIsDraggingPromptImg(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingPromptImg(false);
              const file = e.dataTransfer.files?.[0];
              if (file) void handlePromptImageFile(file);
            }}
            className={`p-4 rounded-2xl border border-dashed transition-colors ${
              isDraggingPromptImg
                ? "border-[#7C3AED] bg-violet-50/70 dark:bg-violet-950/30"
                : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            }`}
          >
            <input
              ref={promptImgInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handlePromptImageFile(file);
                e.target.value = "";
              }}
              className="hidden"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Camera className="w-5 h-5 text-[#7C3AED] dark:text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {tText(t.promptUploadImageBtn, user.language)}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {tText(t.promptImageHint, user.language)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => promptImgInputRef.current?.click()}
                className="px-3.5 py-2 text-xs font-bold text-[#7C3AED] dark:text-violet-300 bg-violet-50 dark:bg-violet-950/50 hover:bg-violet-100 dark:hover:bg-violet-900/60 border border-violet-200 dark:border-violet-800 rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" />
                <span>{tText(t.promptUploadImageBtn, user.language)}</span>
              </button>
            </div>

            {promptImageDataUrl && (
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={promptImageDataUrl}
                    alt={promptImageName || "Handwritten Spanish answer"}
                    className="w-20 h-20 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {promptImageName || "handwritten-answer.jpg"}
                    </div>
                    <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">
                      OK Â· {promptImageMime}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPromptImageDataUrl("");
                    setPromptImageBase64("");
                    setPromptImageMime("");
                    setPromptImageName("");
                  }}
                  className="px-3 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{tText(t.promptRemoveImage, user.language)}</span>
                </button>
              </div>
            )}
          </div>

          {promptError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-800 dark:text-rose-200">
              {promptError}
            </div>
          )}

          <button
            type="submit"
            disabled={evaluatingPrompt}
            className="px-5 py-3 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            {evaluatingPrompt ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>
              {evaluatingPrompt
                ? tText(t.promptEvaluating, user.language)
                : tText(t.promptEvaluateBtn, user.language)}
            </span>
          </button>
        </form>

        {/* Evaluation Result */}
        {evaluation && (
          <div className="p-5 sm:p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-soft space-y-5">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700/70">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                CEFR:{" "}
                <span className="font-mono-tabular px-2 py-0.5 rounded-lg bg-violet-50 dark:bg-violet-950/50 text-[#7C3AED] dark:text-violet-300">
                  {evaluation.estimatedCefr}
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono-tabular text-emerald-700 dark:text-emerald-400">
                {evaluation.score}/100
              </div>
            </div>

            {evaluation.transcribedText && (
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {tText(t.promptTranscribedLabel, user.language)}
                </div>
                <div
                  dir="ltr"
                  className="p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm leading-relaxed text-slate-800 dark:text-slate-100"
                >
                  {evaluation.transcribedText}
                </div>
              </div>
            )}

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {evaluation.detailedFeedback}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-2">
                <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  {tText(UI_STRINGS.production.strengthsLabel, user.language)}
                </div>
                <ul className="space-y-1 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                  {evaluation.strengths.map((s, idx) => (
                    <li key={idx}>â€¢ {s}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/60 rounded-2xl space-y-2">
                <div className="text-xs font-bold text-[#F97316] dark:text-orange-300">
                  {tText(UI_STRINGS.production.improvementsLabel, user.language)}
                </div>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {evaluation.improvements.map((s, idx) => (
                    <li key={idx}>â€¢ {s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {evaluation.corrections.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {tText(t.promptCorrectionsLabel, user.language)}
                </div>
                <div className="space-y-2">
                  {evaluation.corrections.map((c, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1 text-xs"
                    >
                      <div dir="ltr" className="flex flex-wrap items-center gap-2">
                        <span className="line-through text-rose-600 dark:text-rose-400">
                          {c.original}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          {c.corrected}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{c.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {tText(UI_STRINGS.production.correctedLabel, user.language)}
                </span>
                <button
                  type="button"
                  onClick={() => speakSpanish(evaluation.correctedText)}
                  className="text-xs font-bold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1 cursor-pointer hover:opacity-80"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{tText(UI_STRINGS.grammar.listenBtn, user.language)}</span>
                </button>
              </div>
              <div
                dir="ltr"
                className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-base leading-relaxed text-slate-900 dark:text-white"
              >
                {evaluation.correctedText}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  if (isTrialRestricted) {
    return (
      <div className="space-y-6 screen-enter">
        <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            {tText(t.subtitle, user.language)}
          </p>
        </div>

        <TrialExclusiveBanner
          language={user.language}
          title={tText(UI_STRINGS.trial.videosLockedTitle, user.language)}
          description={tText(UI_STRINGS.trial.videosLockedDesc, user.language)}
          onRequestUnlock={() => onRequestUnlock?.()}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 screen-enter">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {tText(t.title, user.language)}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
          {tText(t.subtitle, user.language)}
        </p>
      </div>

      {/* Input Form + Video Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAnalyze}
          className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5"
        >
          <div>
            <label
              htmlFor="yt-url"
              className="block text-sm font-bold text-slate-900 dark:text-white mb-2"
            >
              {tText(t.urlLabel, user.language)}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="yt-url"
                dir="ltr"
                type="text"
                value={videoUrl}
                onChange={(e) => {
                  setVideoUrl(e.target.value);
                  setDiscoveredMediaUrl("");
                  if (e.target.value.trim() && localMedia) {
                    setLocalMedia(null);
                  }
                }}
                placeholder={tText(t.urlPlaceholder, user.language)}
                className="flex-1 px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
              <button
                type="button"
                disabled={fetchingTranscript || !videoUrl.trim()}
                onClick={handleFetchTranscript}
                className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-bold rounded-2xl shadow-sm transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {fetchingTranscript ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>
                  {fetchingTranscript
                    ? tText(t.fetching, user.language)
                    : tText(t.fetchTranscriptBtn, user.language)}
                </span>
              </button>
            </div>

            {/* Local Video / Audio File Upload & Auto-Transcription */}
            <div className="mt-3 p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 space-y-2.5">
              <input
                ref={mediaInputRef}
                type="file"
                accept="video/*,audio/*,.mp4,.webm,.mov,.m4v,.mp3,.wav,.m4a,.ogg"
                onChange={handleMediaInputChange}
                className="hidden"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-start gap-2.5 min-w-0">
                  <Film className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {tText(t.uploadMediaTitle, user.language)}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {tText(t.uploadMediaHint, user.language)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => mediaInputRef.current?.click()}
                  disabled={transcribingMedia}
                  className="px-3.5 py-2 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 disabled:opacity-60 rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{tText(t.uploadMediaBtn, user.language)}</span>
                </button>
              </div>

              {localMedia && (
                <div className="pt-2.5 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {localMedia.isAudio ? (
                      <Music className="w-4 h-4 text-[#7C3AED] dark:text-violet-400 shrink-0" />
                    ) : (
                      <Film className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0" />
                    )}
                    <span dir="ltr" className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[220px]">
                      {localMedia.fileName}
                    </span>
                    <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                      ({(localMedia.file.size / (1024 * 1024)).toFixed(1)} MB)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={transcribingMedia}
                      onClick={() => void transcribeLocalMedia(localMedia.file)}
                      className="px-3.5 py-1.5 text-xs font-bold bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {transcribingMedia ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                      )}
                      <span>
                        {transcribingMedia
                          ? tText(t.transcribingMedia, user.language)
                          : tText(t.transcribeMediaBtn, user.language)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setLocalMedia(null);
                        setVideoDurationSec(0);
                        setCurrentVideoTime(0);
                        setIsPlayingVideo(false);
                      }}
                      className="px-2.5 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{tText(t.removeMediaBtn, user.language)}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Direct DownloadYoutubeSubtitles (.txt) helper bar (YouTube links only) */}
            {(mediaSource.kind === "youtube" || showSubtitleSiteGuide) && (
              <div
                className={`mt-3 p-3.5 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                  showSubtitleSiteGuide
                    ? "bg-orange-50/80 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/70 text-slate-700 dark:text-slate-200"
                    : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                }`}
              >
                <span className="leading-relaxed">{tText(t.downloadSubtitlesHint, user.language)}</span>
                <a
                  href={downloadSubtitlesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{tText(t.downloadSubtitlesBtn, user.language)}</span>
                </a>
              </div>
            )}
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingFile(true);
            }}
            onDragLeave={() => setIsDraggingFile(false)}
            onDrop={handleDrop}
            className={`space-y-2 rounded-2xl transition-colors ${
              isDraggingFile
                ? "ring-2 ring-[#2563EB] bg-blue-50/60 dark:bg-blue-950/30 p-2 -m-2"
                : ""
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="yt-transcript"
                className="text-sm font-bold text-slate-900 dark:text-white"
              >
                {tText(t.transcriptLabel, user.language)}
              </label>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.srt,.vtt,.sbv,.sub,.lrc,.json,.csv,.md,.ass,.ssa,text/plain,video/*,audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 text-xs font-bold text-[#7C3AED] dark:text-violet-300 bg-violet-50 dark:bg-violet-950/50 hover:bg-violet-100 dark:hover:bg-violet-900/60 border border-violet-200 dark:border-violet-800 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <FileUp className="w-3.5 h-3.5" />
                  <span>{tText(t.uploadTranscriptBtn, user.language)}</span>
                </button>
                {transcript && (
                  <button
                    type="button"
                    onClick={() => {
                      setTranscript("");
                      setStatusMessage("");
                    }}
                    className="px-2.5 py-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{tText(t.clearTranscriptBtn, user.language)}</span>
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="yt-transcript"
              dir="ltr"
              rows={7}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder={tText(t.transcriptPlaceholder, user.language)}
              className="w-full px-4 py-3 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] leading-relaxed font-mono-tabular"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tText(t.uploadFormatsHint, user.language)}
            </p>
          </div>

          {statusMessage && (
            <div className="p-3.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 text-xs text-slate-700 dark:text-slate-200">
              {statusMessage}
            </div>
          )}

          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-800 dark:text-rose-200">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={analyzing}
            className="w-full py-3.5 px-5 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {analyzing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-amber-200" />
            )}
            <span>
              {analyzing ? tText(t.analyzing, user.language) : tText(t.analyzeBtn, user.language)}
            </span>
          </button>
        </form>

        {/* Universal Video Preview + Interactive Transcript */}
        <div className="lg:col-span-5 space-y-5">
          <div
            ref={playerCardRef}
            className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft overflow-hidden"
          >
            {mediaSource.kind === "youtube" ? (
              <div className="aspect-video bg-slate-950">
                {!ytApiFailed ? (
                  <div ref={ytHostRef} className="w-full h-full" />
                ) : (
                  <iframe
                    key={`${mediaSource.youtubeId}-${embedSeek.nonce}`}
                    title={videoTitle || "YouTube Spanish Video"}
                    src={`https://www.youtube.com/embed/${mediaSource.youtubeId}?rel=0${
                      embedSeek.startSec !== null ? `&start=${embedSeek.startSec}` : ""
                    }${embedSeek.autoplay ? "&autoplay=1" : ""}`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            ) : mediaSource.kind === "vimeo" ? (
              <div className="aspect-video bg-slate-950">
                <iframe
                  key={`vimeo-${mediaSource.vimeoId}-${embedSeek.nonce}`}
                  title={videoTitle || "Vimeo Spanish Video"}
                  src={`https://player.vimeo.com/video/${mediaSource.vimeoId}?${
                    embedSeek.autoplay ? "autoplay=1" : "autoplay=0"
                  }${embedSeek.startSec !== null ? `#t=${embedSeek.startSec}s` : ""}`}
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : mediaSource.kind === "dailymotion" ? (
              <div className="aspect-video bg-slate-950">
                <iframe
                  key={`dm-${mediaSource.dailymotionId}-${embedSeek.nonce}`}
                  title={videoTitle || "Dailymotion Spanish Video"}
                  src={`https://www.dailymotion.com/embed/video/${mediaSource.dailymotionId}?${
                    embedSeek.startSec !== null ? `start=${embedSeek.startSec}&` : ""
                  }autoplay=${embedSeek.autoplay ? 1 : 0}`}
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : mediaSource.kind === "local" || mediaSource.kind === "html5" ? (
              mediaSource.isAudio ? (
                <div className="aspect-video bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-aulaviva-gradient text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                    <Music className="w-7 h-7" />
                  </div>
                  <audio
                    ref={htmlAudioRef}
                    key={mediaSource.src}
                    src={mediaSource.src}
                    controls
                    className="w-full max-w-md"
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration || 0;
                      if (dur > 0 && isFinite(dur)) setVideoDurationSec(dur);
                      if (pendingSeekRef.current !== null) {
                        const sec = pendingSeekRef.current;
                        pendingSeekRef.current = null;
                        e.currentTarget.currentTime = sec;
                        void e.currentTarget.play().catch(() => {});
                      }
                    }}
                    onTimeUpdate={(e) => setCurrentVideoTime(e.currentTarget.currentTime || 0)}
                    onPlay={() => setIsPlayingVideo(true)}
                    onPause={() => setIsPlayingVideo(false)}
                    onEnded={() => setIsPlayingVideo(false)}
                  />
                </div>
              ) : (
                <div className="aspect-video bg-black">
                  <video
                    ref={htmlVideoRef}
                    key={mediaSource.src}
                    src={mediaSource.src}
                    controls
                    playsInline
                    className="w-full h-full"
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration || 0;
                      if (dur > 0 && isFinite(dur)) setVideoDurationSec(dur);
                      if (pendingSeekRef.current !== null) {
                        const sec = pendingSeekRef.current;
                        pendingSeekRef.current = null;
                        e.currentTarget.currentTime = sec;
                        void e.currentTarget.play().catch(() => {});
                      }
                    }}
                    onTimeUpdate={(e) => setCurrentVideoTime(e.currentTarget.currentTime || 0)}
                    onPlay={() => setIsPlayingVideo(true)}
                    onPause={() => setIsPlayingVideo(false)}
                    onEnded={() => setIsPlayingVideo(false)}
                  />
                </div>
              )
            ) : mediaSource.kind === "external" ? (
              <div className="aspect-video bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center gap-3">
                <Globe className="w-8 h-8 text-[#2563EB] dark:text-blue-400" />
                <div className="space-y-1 max-w-sm">
                  <div className="text-xs font-mono-tabular font-bold text-slate-900 dark:text-white">
                    {mediaSource.hostname}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tText(t.externalPreviewNote, user.language)}
                  </p>
                </div>
                <a
                  href={mediaSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{tText(t.openExternalVideoBtn, user.language)}</span>
                </a>
              </div>
            ) : (
              <div className="aspect-video bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Film className="w-8 h-8 text-rose-500/80 dark:text-rose-400/80" />
                <span className="max-w-xs leading-relaxed">
                  {tText(t.emptyPreviewHint, user.language)}
                </span>
              </div>
            )}
            <div className="p-4 border-t border-slate-100 dark:border-slate-700/70 space-y-2">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular font-semibold flex items-center justify-between gap-2">
                <span>
                  {mediaSource.kind === "youtube"
                    ? `YouTube Â· ${mediaSource.youtubeId}`
                    : mediaSource.kind === "vimeo"
                    ? `Vimeo Â· ${mediaSource.vimeoId}`
                    : mediaSource.kind === "dailymotion"
                    ? `Dailymotion Â· ${mediaSource.dailymotionId}`
                    : mediaSource.kind === "local"
                    ? `Local Â· ${mediaSource.fileName}`
                    : mediaSource.kind === "html5"
                    ? "Direct Video / Audio"
                    : mediaSource.kind === "external"
                    ? mediaSource.hostname
                    : "Transcript mode"}
                </span>
                {videoDurationSec > 0 && (
                  <span>{formatSecStamp(videoDurationSec)}</span>
                )}
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                {videoTitle || "Video en espaÃ±ol"}
              </div>

              {embedSeek.startSec !== null && (
                <div className="p-3 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/70 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#2563EB] dark:text-blue-300">
                    <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                    <span>
                      {tText(t.playingMoment, user.language)}{" "}
                      <span dir="ltr" className="font-mono-tabular">
                        {embedSeek.label}
                      </span>
                    </span>
                  </div>
                  {embedSeek.quote && (
                    <p dir="ltr" className="text-slate-700 dark:text-slate-200 italic line-clamp-2">
                      â€œ{embedSeek.quote}â€
                    </p>
                  )}
                  {!embedSeek.found && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {tText(t.noTimestampFallback, user.language)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Interactive Clickable Transcript */}
          {transcriptSegments.length > 0 && (
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {tText(t.interactiveTranscript, user.language)}
                </h2>
                <button
                  type="button"
                  aria-expanded={showInteractiveTranscript}
                  onClick={() => setShowInteractiveTranscript((prev) => !prev)}
                  className="px-3 py-1.5 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showInteractiveTranscript ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>{tText(t.hideInteractiveTranscript, user.language)}</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>{tText(t.showInteractiveTranscript, user.language)}</span>
                    </>
                  )}
                </button>
              </div>

              {showInteractiveTranscript && (
                <>
                  {!hasRealTimestamps && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                      {tText(t.estimatedTimingHint, user.language)}
                    </p>
                  )}
                  <div dir="ltr" className="max-h-64 overflow-y-auto space-y-1.5 pe-1">
                    {transcriptSegments.map((seg) => {
                      const isActive =
                        embedSeek.matchedIndex === seg.index || liveSegmentIndex === seg.index;
                      const tokens = seg.text.split(/(\s+)/);
                      let charPos = 0;

                      return (
                        <div
                          key={seg.index}
                          className={`w-full text-left px-3 py-2 rounded-2xl border text-xs leading-relaxed transition-colors flex items-start gap-2.5 ${
                            isActive
                              ? "bg-blue-50/80 dark:bg-blue-950/40 border-[#2563EB] dark:border-blue-500 text-slate-900 dark:text-white"
                              : "bg-slate-50/70 dark:bg-slate-900/60 border-transparent hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => jumpToExactSegment(seg, 0)}
                            className="font-mono-tabular text-[11px] font-bold text-[#2563EB] dark:text-blue-400 hover:underline shrink-0 mt-0.5 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>{seg.stamp}</span>
                          </button>

                          <div className="flex-1 flex flex-wrap gap-y-0.5">
                            {tokens.map((tok, ti) => {
                              const currentPos = charPos;
                              charPos += tok.length;
                              if (/^\s+$/.test(tok)) {
                                return <span key={ti}>{tok}</span>;
                              }
                              const wordKey = `${seg.index}-${ti}`;
                              const wordFraction =
                                seg.text.length > 0 ? currentPos / seg.text.length : 0;
                              const isWordActive = activeWordKey === wordKey;

                              return (
                                <button
                                  key={ti}
                                  type="button"
                                  onClick={() => jumpToExactSegment(seg, wordFraction, wordKey)}
                                  className={`rounded px-0.5 transition-colors cursor-pointer ${
                                    isWordActive
                                      ? "bg-[#2563EB] text-white font-bold"
                                      : "hover:bg-blue-100 dark:hover:bg-slate-700 hover:text-[#2563EB] dark:hover:text-blue-300"
                                  }`}
                                >
                                  {tok}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Analysis Output Workspace */}
      {activeAnalysis && (
        <section className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-700/70">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular font-semibold">
                CEFR {activeAnalysis.estimatedLevel} Â· {activeAnalysis.keyThemes.join(" Â· ")}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {activeAnalysis.title}
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700 rounded-2xl self-start overflow-x-auto no-scrollbar max-w-full">
              {(
                [
                  ["summary", t.summaryUi],
                  ["expressions", t.expressionsTab],
                  ["vocab", t.vocabTab],
                  ["grammar", t.grammarTab],
                  ["practice", t.practiceTab],
                  ["quiz", t.quizTab],
                  ["prompt", t.promptTab],
                ] as const
              ).map(([tabKey, labelObj]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setResultTab(tabKey)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    resultTab === tabKey
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tText(labelObj, user.language)}
                </button>
              ))}
            </div>
          </div>

          {resultTab === "summary" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2 p-5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {tText(t.summaryEs, user.language)}
                    </h3>
                    <button
                      type="button"
                      onClick={() => speakSpanish(activeAnalysis.summarySpanish)}
                      className="text-xs font-bold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1 cursor-pointer hover:opacity-80"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{tText(UI_STRINGS.grammar.listenBtn, user.language)}</span>
                    </button>
                  </div>
                  <p
                    dir="ltr"
                    className="text-base leading-relaxed text-slate-800 dark:text-slate-100"
                  >
                    {activeAnalysis.summarySpanish}
                  </p>
                </div>

                <div className="space-y-4 p-5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-2xl">
                  <div className="space-y-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {tText(t.summaryUi, user.language)}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeAnalysis.summaryUiLang}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    <div className="font-extrabold text-[#2563EB] dark:text-blue-400">
                      CEFR {activeAnalysis.estimatedLevel}
                    </div>
                    <p>{activeAnalysis.levelRationale}</p>
                  </div>
                </div>
              </div>

              {activeAnalysis.culturalNote && (
                <div className="p-4 rounded-2xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/60 flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#F97316] dark:text-orange-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-[#F97316] dark:text-orange-300">
                      {tText(t.culturalNoteTitle, user.language)}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {activeAnalysis.culturalNote}
                    </p>
                  </div>
                </div>
              )}

              {/* Prompt Answer + Handwritten Image Upload & Grading */}
              {renderPromptWorkspace()}
            </div>
          )}

          {resultTab === "expressions" && (
            <div className="space-y-4">
              {(!activeAnalysis.commonExpressions ||
                activeAnalysis.commonExpressions.length === 0) ? (
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
                  {tText(t.noExpressionsNote, user.language)}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeAnalysis.commonExpressions.map((exp, ei) => {
                    const match = findTimestampMatch(
                      transcriptSegments,
                      [exp.exampleFromVideo, exp.expression],
                      exp.timestampSeconds,
                      exp.timestampLabel
                    );
                    return (
                      <div
                        key={ei}
                        className="p-5 border border-slate-200/80 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-blue-500 rounded-2xl space-y-3 bg-slate-50/70 dark:bg-slate-900/70 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              jumpToVideoMoment(
                                [exp.exampleFromVideo, exp.expression],
                                exp.timestampSeconds,
                                exp.timestampLabel
                              )
                            }
                            className="text-start group cursor-pointer"
                            title={tText(t.watchInVideo, user.language)}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <MessageSquareQuote className="w-4 h-4 text-[#7C3AED] dark:text-violet-400 shrink-0" />
                              <span
                                dir="ltr"
                                className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 underline decoration-blue-400/50 underline-offset-4"
                              >
                                {exp.expression}
                              </span>
                            </div>
                            <span className="inline-block mt-1.5 px-2.5 py-0.5 text-[11px] font-bold rounded-lg bg-violet-50 dark:bg-violet-950/60 text-[#7C3AED] dark:text-violet-300 border border-violet-200 dark:border-violet-800">
                              {exp.register}
                            </span>
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            {canJumpToVideo && (
                              <button
                                type="button"
                                onClick={() =>
                                  jumpToVideoMoment(
                                    [exp.exampleFromVideo, exp.expression],
                                    exp.timestampSeconds,
                                    exp.timestampLabel
                                  )
                                }
                                className="px-2.5 py-1 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>{tText(t.watchInVideo, user.language)}</span>
                                {match.found && (
                                  <span dir="ltr" className="font-mono-tabular opacity-80">
                                    Â· {match.label}
                                  </span>
                                )}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => speakSpanish(exp.expression)}
                              aria-label={`Pronounce ${exp.expression}`}
                              className="p-1.5 text-[#2563EB] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm font-bold text-[#7C3AED] dark:text-violet-300">
                          {exp.meaningUiLang}
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            jumpToVideoMoment(
                              [exp.exampleFromVideo, exp.expression],
                              exp.timestampSeconds,
                              exp.timestampLabel
                            )
                          }
                          dir="ltr"
                          className="w-full text-left text-xs italic text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:border-[#2563EB] border border-slate-200/70 dark:border-slate-700 px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                        >
                          â€œ{exp.exampleFromVideo}â€
                        </button>

                        <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white">
                              {tText(t.nuanceLabel, user.language)}:{" "}
                            </span>
                            {exp.nuanceUiLang}
                          </div>
                          {exp.alternativeSpanish && (
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white">
                                {tText(t.alternativeLabel, user.language)}{" "}
                              </span>
                              <span dir="ltr" className="font-semibold text-[#2563EB] dark:text-blue-400">
                                {exp.alternativeSpanish}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {resultTab === "vocab" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeAnalysis.vocabulary.map((v, vi) => {
                const match = findTimestampMatch(
                  transcriptSegments,
                  [v.exampleFromVideo, v.term],
                  v.timestampSeconds,
                  v.timestampLabel
                );
                return (
                  <div
                    key={vi}
                    className="p-5 border border-slate-200/80 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-blue-500 rounded-2xl space-y-2.5 bg-slate-50/70 dark:bg-slate-900/70 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          jumpToVideoMoment(
                            [v.exampleFromVideo, v.term],
                            v.timestampSeconds,
                            v.timestampLabel
                          )
                        }
                        className="text-start group cursor-pointer"
                        title={tText(t.watchInVideo, user.language)}
                      >
                        <span
                          dir="ltr"
                          className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 underline decoration-blue-400/50 underline-offset-4"
                        >
                          {v.term}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 ms-2 font-mono-tabular">
                          {v.partOfSpeech}
                        </span>
                      </button>

                      <div className="flex items-center gap-1 shrink-0">
                        {canJumpToVideo && (
                          <button
                            type="button"
                            onClick={() =>
                              jumpToVideoMoment(
                                [v.exampleFromVideo, v.term],
                                v.timestampSeconds,
                                v.timestampLabel
                              )
                            }
                            className="px-2.5 py-1 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>{tText(t.watchInVideo, user.language)}</span>
                            {match.found && (
                              <span dir="ltr" className="font-mono-tabular opacity-80">
                                Â· {match.label}
                              </span>
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => speakSpanish(v.term)}
                          aria-label={`Pronounce ${v.term}`}
                          className="p-1.5 text-[#2563EB] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-[#7C3AED] dark:text-violet-300">
                      {v.meaningUiLang}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        jumpToVideoMoment(
                          [v.exampleFromVideo, v.term],
                          v.timestampSeconds,
                          v.timestampLabel
                        )
                      }
                      className="w-full text-left text-xs italic text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:border-[#2563EB] border border-slate-200/70 dark:border-slate-700 px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                      dir="ltr"
                    >
                      â€œ{v.exampleFromVideo}â€
                    </button>

                    <p className="text-xs text-slate-500 dark:text-slate-400">{v.usageNote}</p>
                  </div>
                );
              })}
            </div>
          )}

          {resultTab === "grammar" && (
            <div className="space-y-4">
              {activeAnalysis.grammarPoints.map((gp, gi) => {
                const match = findTimestampMatch(
                  transcriptSegments,
                  [gp.quoteFromVideo, gp.structure],
                  gp.timestampSeconds,
                  gp.timestampLabel
                );
                return (
                  <div
                    key={gi}
                    className="p-5 border border-slate-200/80 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-blue-500 rounded-2xl space-y-2.5 bg-slate-50/70 dark:bg-slate-900/70 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          jumpToVideoMoment(
                            [gp.quoteFromVideo, gp.structure],
                            gp.timestampSeconds,
                            gp.timestampLabel
                          )
                        }
                        dir="ltr"
                        className="text-base font-extrabold text-slate-900 dark:text-white hover:text-[#2563EB] dark:hover:text-blue-400 text-left cursor-pointer underline decoration-blue-400/50 underline-offset-4"
                      >
                        {String(gi + 1).padStart(2, "0")}. {gp.structure}
                      </button>

                      {canJumpToVideo && (
                        <button
                          type="button"
                          onClick={() =>
                            jumpToVideoMoment(
                              [gp.quoteFromVideo, gp.structure],
                              gp.timestampSeconds,
                              gp.timestampLabel
                            )
                          }
                          className="px-2.5 py-1 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>{tText(t.watchInVideo, user.language)}</span>
                          {match.found && (
                            <span dir="ltr" className="font-mono-tabular opacity-80">
                              Â· {match.label}
                            </span>
                          )}
                        </button>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {gp.explanationUiLang}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        jumpToVideoMoment(
                          [gp.quoteFromVideo, gp.structure],
                          gp.timestampSeconds,
                          gp.timestampLabel
                        )
                      }
                      dir="ltr"
                      className="w-full text-left text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      â€œ{gp.quoteFromVideo}â€
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {resultTab === "practice" && (() => {
            const flashcardDeck = [
              ...(activeAnalysis.commonExpressions || []).map((e) => ({
                front: e.expression,
                badge: e.register,
                meaning: e.meaningUiLang,
                example: e.exampleFromVideo,
              })),
              ...(activeAnalysis.vocabulary || []).map((v) => ({
                front: v.term,
                badge: v.partOfSpeech,
                meaning: v.meaningUiLang,
                example: v.exampleFromVideo,
              })),
            ];
            const safeIdx =
              flashcardDeck.length > 0 ? Math.min(flashcardIdx, flashcardDeck.length - 1) : 0;
            const currentCard = flashcardDeck[safeIdx];
            const masteredCount = Object.values(masteredCards).filter(Boolean).length;

            const startShadowingSpeech = (idx: number) => {
              const win = window as unknown as {
                SpeechRecognition?: new () => {
                  lang: string;
                  interimResults: boolean;
                  maxAlternatives: number;
                  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
                  onerror: () => void;
                  onend: () => void;
                  start: () => void;
                };
                webkitSpeechRecognition?: new () => {
                  lang: string;
                  interimResults: boolean;
                  maxAlternatives: number;
                  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
                  onerror: () => void;
                  onend: () => void;
                  start: () => void;
                };
              };
              const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
              if (!RecognitionCtor) {
                setShadowingHeard((prev) => ({
                  ...prev,
                  [idx]: "Speech recognition unavailable in this browser â€” listen & repeat aloud!",
                }));
                return;
              }
              const rec = new RecognitionCtor();
              rec.lang = "es-ES";
              rec.interimResults = false;
              rec.maxAlternatives = 1;
              setShadowingRecIdx(idx);
              rec.onresult = (ev) => {
                const spoken = ev.results?.[0]?.[0]?.transcript || "";
                setShadowingHeard((prev) => ({ ...prev, [idx]: spoken }));
              };
              rec.onerror = () => setShadowingRecIdx(null);
              rec.onend = () => setShadowingRecIdx(null);
              rec.start();
            };

            return (
              <div className="space-y-8">
                {/* 1. Interactive Flashcards */}
                {currentCard && (
                  <div className="p-5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-3xl space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#7C3AED] dark:text-violet-400" />
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {tText(t.flashcardsTitle, user.language)}
                        </h3>
                      </div>
                      <span className="text-xs font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
                        {safeIdx + 1} / {flashcardDeck.length} Â· {masteredCount} âœ“
                      </span>
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setFlashcardFlipped((f) => !f)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setFlashcardFlipped((f) => !f);
                        }
                      }}
                      className="min-h-[160px] p-6 rounded-3xl bg-white dark:bg-slate-800 border-2 border-[#2563EB]/30 dark:border-blue-500/30 flex flex-col items-center justify-center text-center gap-2.5 cursor-pointer transition-all hover:border-[#2563EB] shadow-soft"
                    >
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-[#7C3AED] dark:text-violet-300">
                        {currentCard.badge}
                      </span>
                      <div
                        dir="ltr"
                        className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white"
                      >
                        {currentCard.front}
                      </div>
                      {flashcardFlipped ? (
                        <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-700 w-full max-w-lg">
                          <div className="text-sm font-bold text-[#2563EB] dark:text-blue-400">
                            {currentCard.meaning}
                          </div>
                          {currentCard.example && (
                            <p dir="ltr" className="text-xs italic text-slate-600 dark:text-slate-300">
                              â€œ{currentCard.example}â€
                            </p>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {tText(t.flashcardFlipHint, user.language)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setFlashcardFlipped(false);
                            setFlashcardIdx((prev) =>
                              prev === 0 ? flashcardDeck.length - 1 : prev - 1
                            );
                          }}
                          className="px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl inline-flex items-center gap-1 cursor-pointer hover:border-[#2563EB]"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => speakSpanish(currentCard.front)}
                          className="px-3 py-1.5 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{tText(UI_STRINGS.grammar.listenBtn, user.language)}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setFlashcardFlipped(false);
                            setFlashcardIdx((prev) => (prev + 1) % flashcardDeck.length);
                          }}
                          className="px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl inline-flex items-center gap-1 cursor-pointer hover:border-[#2563EB]"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setMasteredCards((prev) => ({ ...prev, [safeIdx]: false }));
                            setFlashcardFlipped(false);
                            setFlashcardIdx((prev) => (prev + 1) % flashcardDeck.length);
                          }}
                          className="px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:border-[#2563EB]"
                        >
                          {tText(t.flashcardReviewBtn, user.language)}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMasteredCards((prev) => ({ ...prev, [safeIdx]: true }));
                            setFlashcardFlipped(false);
                            setFlashcardIdx((prev) => (prev + 1) % flashcardDeck.length);
                          }}
                          className="px-3.5 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl inline-flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{tText(t.flashcardKnowBtn, user.language)}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Shadowing & Pronunciation Drills */}
                {activeAnalysis.shadowingSentences &&
                  activeAnalysis.shadowingSentences.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {tText(t.shadowingTitle, user.language)}
                      </h3>
                      <div className="space-y-3">
                        {activeAnalysis.shadowingSentences.map((sh, si) => (
                          <div
                            key={si}
                            className="p-4 bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-2xl space-y-2.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p
                                dir="ltr"
                                className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white"
                              >
                                {sh.sentenceSpanish}
                              </p>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => speakSpanish(sh.sentenceSpanish, { rate: 0.95 })}
                                  className="px-2.5 py-1 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>{tText(t.listenNormal, user.language)}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => speakSpanish(sh.sentenceSpanish, { rate: 0.72 })}
                                  className="px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer"
                                >
                                  {tText(t.listenSlow, user.language)}
                                </button>
                                {canJumpToVideo && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      jumpToVideoMoment(
                                        [sh.sentenceSpanish],
                                        sh.timestampSeconds,
                                        sh.timestampLabel
                                      )
                                    }
                                    className="px-2.5 py-1 text-xs font-bold text-[#F97316] dark:text-orange-300 bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <Play className="w-3 h-3 fill-current" />
                                    <span>{tText(t.watchInVideo, user.language)}</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => startShadowingSpeech(si)}
                                  className={`px-2.5 py-1 text-xs font-bold rounded-xl border inline-flex items-center gap-1 cursor-pointer ${
                                    shadowingRecIdx === si
                                      ? "bg-rose-600 text-white border-rose-600"
                                      : "bg-white dark:bg-slate-800 text-[#7C3AED] dark:text-violet-300 border-violet-200 dark:border-violet-800"
                                  }`}
                                >
                                  <Mic className="w-3.5 h-3.5" />
                                  <span>
                                    {shadowingRecIdx === si
                                      ? tText(t.listeningMic, user.language)
                                      : tText(t.speakPracticeBtn, user.language)}
                                  </span>
                                </button>
                              </div>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                              {sh.translationUiLang}
                            </p>
                            <p className="text-xs text-[#2563EB] dark:text-blue-300 bg-blue-50/70 dark:bg-blue-950/30 px-3 py-2 rounded-xl">
                              {sh.pronunciationTipUiLang}
                            </p>
                            {shadowingHeard[si] && (
                              <div
                                dir="ltr"
                                className="text-xs px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                              >
                                â€œ{shadowingHeard[si]}â€
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* 3. Fill-in-the-blank Active Recall Drills */}
                {activeAnalysis.clozeDrills && activeAnalysis.clozeDrills.length > 0 && (
                  <div className="p-5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-3xl space-y-4">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {tText(t.clozeTitle, user.language)}
                    </h3>
                    <div className="space-y-3">
                      {activeAnalysis.clozeDrills.map((cd, ci) => {
                        const userVal = (clozeInputs[ci] || "").trim();
                        const isMatch =
                          normalizeForMatch(userVal) === normalizeForMatch(cd.answer);
                        return (
                          <div
                            key={ci}
                            className="p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl space-y-2"
                          >
                            <p
                              dir="ltr"
                              className="text-sm font-bold text-slate-900 dark:text-white"
                            >
                              {ci + 1}. {cd.sentenceWithBlank}
                            </p>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                              <input
                                dir="ltr"
                                type="text"
                                value={clozeInputs[ci] || ""}
                                onChange={(e) => {
                                  setClozeChecked(false);
                                  setClozeInputs((prev) => ({ ...prev, [ci]: e.target.value }));
                                }}
                                placeholder={cd.hintUiLang}
                                className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                              />
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                ({cd.hintUiLang})
                              </span>
                            </div>
                            {clozeChecked && (
                              <div
                                className={`text-xs font-bold flex items-center gap-1.5 ${
                                  isMatch
                                    ? "text-emerald-700 dark:text-emerald-400"
                                    : "text-rose-700 dark:text-rose-400"
                                }`}
                              >
                                {isMatch ? (
                                  <>
                                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                                    <span>{tText(UI_STRINGS.grammar.correctMsg, user.language)}</span>
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-4 h-4 shrink-0" />
                                    <span>
                                      {tText(UI_STRINGS.grammar.incorrectMsg, user.language)}{" "}
                                      <span dir="ltr" className="font-extrabold">
                                        {cd.answer}
                                      </span>
                                    </span>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setClozeChecked(true)}
                        className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl shadow-sm cursor-pointer"
                      >
                        {tText(UI_STRINGS.grammar.checkAnswer, user.language)}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setClozeInputs({});
                          setClozeChecked(false);
                        }}
                        className="px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{tText(UI_STRINGS.grammar.resetSectionBtn, user.language)}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {resultTab === "quiz" && (
            <div className="max-w-2xl space-y-5">
              {activeAnalysis.comprehensionQuiz.map((q, qi) => {
                const chosen = quizAnswers[qi];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={qi}
                    className="p-5 border border-slate-200/80 dark:border-slate-700 rounded-2xl space-y-3 bg-slate-50/70 dark:bg-slate-900/70"
                  >
                    <p
                      dir="ltr"
                      className="text-sm font-extrabold text-slate-900 dark:text-white"
                    >
                      {qi + 1}. {q.question}
                    </p>
                    <div dir="ltr" className="space-y-2">
                      {q.options.map((opt, oi) => {
                        const active = chosen === oi;
                        let style = active
                          ? "border-[#2563EB] bg-blue-50/80 dark:bg-blue-950/50 text-[#2563EB] dark:text-blue-200 font-bold"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-[#2563EB]";
                        if (quizSubmitted) {
                          if (oi === q.correctIndex) {
                            style =
                              "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold";
                          } else if (active && oi !== q.correctIndex) {
                            style =
                              "border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                          }
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              if (!quizSubmitted) {
                                setQuizAnswers((prev) => ({ ...prev, [qi]: oi }));
                              }
                            }}
                            className={`w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border text-left transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="text-xs flex items-start gap-2 pt-1 text-slate-600 dark:text-slate-300">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanationUiLang || q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={handleSubmitVideoQuiz}
                className="px-6 py-3 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all cursor-pointer"
              >
                {tText(UI_STRINGS.reading.submitQuiz, user.language)}
              </button>
            </div>
          )}

          {resultTab === "prompt" && renderPromptWorkspace()}
        </section>
      )}

      {/* Collapsible Historial de vÃ­deos analizados (Unlimited + Clear All) */}
      {user.stats.videoAnalyses.length > 0 && (
        <div className="pt-2 space-y-2">
          <div className="w-full px-4 sm:px-5 py-3 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl shadow-soft flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              aria-expanded={showHistory}
              onClick={() => {
                setShowHistory((prev) => !prev);
                setConfirmClearHistory(false);
              }}
              className="flex-1 min-w-0 flex items-center justify-between gap-3 text-start cursor-pointer hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 text-sm font-extrabold text-slate-900 dark:text-white min-w-0">
                <History className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                <span className="truncate">{tText(t.savedLibraryTitle, user.language)}</span>
                <span className="text-xs font-mono-tabular px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-300 border border-blue-200/80 dark:border-blue-800 shrink-0">
                  {user.stats.videoAnalyses.length}
                </span>
              </span>
              {showHistory ? (
                <ChevronUp className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!confirmClearHistory) {
                  setConfirmClearHistory(true);
                  return;
                }
                const clearedUser = clearVideoAnalyses(user);
                onUpdateUser(clearedUser);
                setConfirmClearHistory(false);
                setShowHistory(false);
                setActiveAnalysis(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                confirmClearHistory
                  ? "bg-rose-600 hover:bg-rose-700 text-white shadow-xs"
                  : "bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/70"
              }`}
            >
              <Trash2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {confirmClearHistory
                  ? tText(t.confirmClearHistory, user.language)
                  : tText(t.clearAllHistory, user.language)}
              </span>
            </button>
          </div>

          {showHistory && (
            <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl shadow-soft p-4 divide-y divide-slate-100 dark:divide-slate-700/70 max-h-96 overflow-y-auto">
              {user.stats.videoAnalyses.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveAnalysis(item);
                    setLocalMedia(null);
                    setDiscoveredMediaUrl("");
                    setVideoUrl(item.videoUrl);
                    setVideoTitle(item.title);
                    setTranscript(item.transcript);
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                    resetPromptInputs(item);
                    setActiveWordKey("");
                    setEmbedSeek({
                      startSec: null,
                      autoplay: false,
                      nonce: 0,
                      label: "",
                      quote: "",
                      matchedIndex: -1,
                      found: true,
                      isEstimated: false,
                    });
                    playerCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`w-full py-2.5 text-start flex items-center justify-between gap-3 cursor-pointer hover:text-[#1D4ED8] dark:hover:text-blue-400 ${
                    activeAnalysis?.id === item.id
                      ? "text-[#1D4ED8] dark:text-blue-400 font-bold"
                      : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <span className="text-xs sm:text-sm truncate">{item.title}</span>
                  <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                    {item.estimatedLevel}
                    {item.quizScore !== undefined ? ` Â· ${item.quizScore}%` : ""}
                    {item.promptEvaluation ? ` Â· P:${item.promptEvaluation.score}` : ""}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

