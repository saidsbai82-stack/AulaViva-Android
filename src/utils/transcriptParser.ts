export interface ParsedTranscriptFile {
  text: string;
  format: string;
}

function stripTags(input: string): string {
  return input
    .replace(/<[^>]+>/g, "")
    .replace(/\{\\[^}]+\}/g, "")
    .trim();
}

function formatMmSs(hours: number, minutes: number, seconds: number): string {
  const totalMins = hours * 60 + minutes;
  return `${String(totalMins).padStart(2, "0")}:${String(Math.floor(seconds)).padStart(2, "0")}`;
}

function parseTimestampToken(token: string): string | null {
  const clean = token.trim().replace(",", ".");
  const parts = clean.split(":").map((p) => parseFloat(p));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 3) {
    return formatMmSs(parts[0], parts[1], parts[2]);
  }
  if (parts.length === 2) {
    return formatMmSs(0, parts[0], parts[1]);
  }
  return null;
}

function parseSrtOrVtt(raw: string): string {
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/^\uFEFF/, "");
  const blocks = normalized.split(/\n{2,}/);
  const output: string[] = [];

  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;

    // Skip WebVTT headers/notes/styles
    if (
      lines[0].startsWith("WEBVTT") ||
      lines[0].startsWith("NOTE") ||
      lines[0].startsWith("STYLE") ||
      lines[0].startsWith("REGION")
    ) {
      continue;
    }

    let timeIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeIdx === -1) {
      // SBV style: 0:00:01.000,0:00:04.000
      timeIdx = lines.findIndex((l) => /^\d+:\d{2}:\d{2}[.,]\d+,\d+:\d{2}:\d{2}[.,]\d+/.test(l));
    }

    if (timeIdx !== -1) {
      const timeLine = lines[timeIdx];
      const startPart = timeLine.includes("-->")
        ? timeLine.split("-->")[0]
        : timeLine.split(",")[0];
      const stamp = parseTimestampToken(startPart);
      const textLines = lines
        .slice(timeIdx + 1)
        .map(stripTags)
        .filter(Boolean);
      if (textLines.length > 0) {
        const joined = textLines.join(" ");
        output.push(stamp ? `[${stamp}] ${joined}` : joined);
      }
    } else {
      const cleaned = lines
        .filter((l) => !/^\d+$/.test(l) && !l.startsWith("Kind:") && !l.startsWith("Language:"))
        .map(stripTags)
        .filter(Boolean);
      if (cleaned.length > 0) {
        output.push(cleaned.join(" "));
      }
    }
  }

  return output.join("\n");
}

function parseLrc(raw: string): string {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    // Skip metadata tags like [ar:...], [ti:...]
    if (/^\[[a-zA-Z]+:[^\]]*\]$/.test(trimmed)) continue;
    const match = trimmed.match(/^\[(\d{1,3}:\d{2})(?:[.:]\d+)?\]\s*(.*)$/);
    if (match) {
      const content = stripTags(match[2]);
      if (content) out.push(`[${match[1]}] ${content}`);
    } else {
      out.push(stripTags(trimmed));
    }
  }
  return out.join("\n");
}

function parseAssOrSsa(raw: string): string {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  for (const line of lines) {
    if (!line.startsWith("Dialogue:")) continue;
    const parts = line.slice("Dialogue:".length).split(",");
    if (parts.length < 10) continue;
    const startStamp = parseTimestampToken(parts[1] || "");
    const rawText = parts.slice(9).join(",").replace(/\\N/g, " ");
    const clean = stripTags(rawText);
    if (clean) {
      out.push(startStamp ? `[${startStamp}] ${clean}` : clean);
    }
  }
  return out.join("\n");
}

function parseJsonTranscript(raw: string): string {
  const data = JSON.parse(raw) as unknown;
  if (typeof data === "string") return data.trim();
  if (Array.isArray(data)) {
    return data
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object") {
          const obj = item as Record<string, unknown>;
          const txt = String(obj.text ?? obj.transcript ?? obj.content ?? "").trim();
          const start = typeof obj.start === "number" ? obj.start : typeof obj.offset === "number" ? obj.offset : null;
          if (!txt) return "";
          if (start !== null) {
            const mins = Math.floor(start / 60);
            const secs = Math.floor(start % 60);
            return `[${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}] ${txt}`;
          }
          return txt;
        }
        return "";
      })
      .filter(Boolean)
      .join("\n");
  }
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (typeof obj.transcript === "string") return obj.transcript.trim();
    if (typeof obj.text === "string") return obj.text.trim();
    if (Array.isArray(obj.segments)) return parseJsonTranscript(JSON.stringify(obj.segments));
    if (Array.isArray(obj.events)) {
      return obj.events
        .map((ev: Record<string, unknown>) => {
          const segs = Array.isArray(ev.segs) ? ev.segs : [];
          return segs.map((s: Record<string, unknown>) => String(s.utf8 || "")).join("").trim();
        })
        .filter(Boolean)
        .join("\n");
    }
  }
  return raw.trim();
}

export function parseTranscriptFile(fileName: string, rawContent: string): ParsedTranscriptFile {
  const ext = fileName.split(".").pop()?.toLowerCase() || "txt";
  const cleanedRaw = rawContent.replace(/^\uFEFF/, "");

  if (ext === "srt" || ext === "vtt" || ext === "sbv") {
    return { text: parseSrtOrVtt(cleanedRaw), format: ext.toUpperCase() };
  }
  if (ext === "lrc") {
    return { text: parseLrc(cleanedRaw), format: "LRC" };
  }
  if (ext === "ass" || ext === "ssa") {
    return { text: parseAssOrSsa(cleanedRaw), format: ext.toUpperCase() };
  }
  if (ext === "json") {
    try {
      return { text: parseJsonTranscript(cleanedRaw), format: "JSON" };
    } catch {
      return { text: cleanedRaw.trim(), format: "JSON" };
    }
  }

  return { text: cleanedRaw.trim(), format: ext.toUpperCase() };
}
