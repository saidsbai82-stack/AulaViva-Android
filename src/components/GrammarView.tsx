import { apiFetch } from "../utils/apiFetch";
import { apiUrl } from "../utils/apiUrl";
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  Loader2,
  Lock,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  XCircle,
} from "lucide-react";
import { GRAMMAR_LESSONS } from "../data/curriculum";
import { UI_STRINGS, tText } from "../i18n";
import { loadGeneratedContent, updateGeneratedContent } from "../services/generatedContent";
import { markDailyTaskBySection, recordActivity } from "../storage";
import type {
  BookExerciseItem,
  BookExerciseMode,
  BookExerciseSection,
  CefrLevel,
  GrammarLesson,
  UserProfile,
} from "../types";
import { formatAiErrorMessage } from "../utils/aiErrors";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { speakSpanish } from "../utils/speech";
import { ZoomableImage } from "./ZoomableImage";
import { TrialExclusiveBanner } from "./TrialExclusiveBanner";
import { VerbConjugator } from "./VerbConjugator";

interface GrammarViewProps {
  user: UserProfile;
  isAdmin?: boolean;
  initialLevelFilter?: CefrLevel;
  isTrialRestricted?: boolean;
  onRequestUnlock?: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

const LEVEL_FILTERS: CefrLevel[] = ["A1", "A2", "B1", "B2"];

function normalizeBookValue(
  raw: string,
  opts?: { strictAccents?: boolean; strictCase?: boolean }
): string {
  let s = raw
    .trim()
    .replace(/^â€“\s*/, "")
    .replace(/[.,!?;:Â¿Â¡"Â«Â»()]/g, "")
    .replace(/\s+/g, " ");
  if (
    s === "âˆ…" ||
    s === "0" ||
    s === "-" ||
    s.toLowerCase() === "nada" ||
    s.toLowerCase() === "sin artÃ­culo" ||
    s.toLowerCase() === "sin articulo"
  ) {
    s = "Ã˜";
  }
  if (!opts?.strictCase) {
    s = s.toLowerCase();
  }
  return s;
}

function formatSolucionario(answer: string): string {
  return answer
    .split(" || ")
    .map((variant) => variant.split(" | ").join(" Â· "))
    .join("  /  ");
}

function getGradableItemCount(lesson: GrammarLesson): number {
  const secs = lesson.bookSections || [];
  return secs.reduce(
    (sum, sec) => sum + sec.items.filter((item) => !item.isExample).length,
    0
  );
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith("[") && part.endsWith("]")) {
      return (
        <span
          key={idx}
          className="underline decoration-[#2563EB]/70 dark:decoration-blue-400/80 decoration-2 underline-offset-4 font-semibold text-slate-900 dark:text-white"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const GrammarView: React.FC<GrammarViewProps> = ({
  user,
  isAdmin = false,
  initialLevelFilter = user.level,
  isTrialRestricted = false,
  onRequestUnlock,
  onUpdateUser,
}) => {
  const [levelFilter, setLevelFilter] = useState<CefrLevel>(isAdmin ? initialLevelFilter : user.level);
  const [activeSectionTab, setActiveSectionTab] = useState<"lessons" | "conjugator">("lessons");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson | null>(null);
  const [activeTab, setActiveTab] = useState<"explain" | "practice">("explain");
  const [activeSectionFilter, setActiveSectionFilter] = useState<string>("all");

  const [partAnswers, setPartAnswers] = useState<Record<string, string>>({});
  const [orderAnswers, setOrderAnswers] = useState<Record<string, string[]>>({});
  const [checkedSections, setCheckedSections] = useState<Record<string, boolean>>({});
  const [visibleSolucionario, setVisibleSolucionario] = useState<Record<string, boolean>>({});
  const [focusedBlankKey, setFocusedBlankKey] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const [generatedLessons, setGeneratedLessons] = useState<GrammarLesson[]>(() =>
    loadGeneratedContent(user.id).grammarLessons
  );
  const [extraSectionsMap, setExtraSectionsMap] = useState<Record<string, BookExerciseSection[]>>(
    () => loadGeneratedContent(user.id).extraGrammarSections
  );
  const [genTopic, setGenTopic] = useState("");
  const [generatingLesson, setGeneratingLesson] = useState(false);
  const [generatingExercises, setGeneratingExercises] = useState(false);
  const [extraExerciseMode, setExtraExerciseMode] = useState<"fill" | "choice" | "order">("fill");
  const [genError, setGenError] = useState("");

  useEffect(() => {
    const saved = loadGeneratedContent(user.id);
    setGeneratedLessons(saved.grammarLessons);
    setExtraSectionsMap(saved.extraGrammarSections);
  }, [user.id]);

  useEffect(() => {
    setLevelFilter(isAdmin ? initialLevelFilter : user.level);
    setSelectedLesson(null);
    setActiveSectionTab("lessons");
  }, [initialLevelFilter, isTrialRestricted, isAdmin, user.level]);

  const isRtl = user.language === "ar";
  const t = UI_STRINGS.grammar;

  const orderedLessons = useMemo(
    () => [...GRAMMAR_LESSONS, ...generatedLessons].sort((a, b) => a.unitNumber - b.unitNumber),
    [generatedLessons]
  );

  const freeTrialLessonIds = useMemo(() => {
    const ids = new Set<string>();
    (["A1", "A2", "B1", "B2"] as CefrLevel[]).forEach((lvl) => {
      const first = orderedLessons.find((l) => l.level === lvl);
      if (first) ids.add(first.id);
    });
    return ids;
  }, [orderedLessons]);

  const isLessonLocked = (lesson: GrammarLesson) =>
    isTrialRestricted && !freeTrialLessonIds.has(lesson.id);

  useEffect(() => {
    if (isTrialRestricted && selectedLesson && !freeTrialLessonIds.has(selectedLesson.id)) {
      setSelectedLesson(null);
    }
  }, [isTrialRestricted, selectedLesson, freeTrialLessonIds]);

  const levelOrderedLessons = useMemo(() => {
    return orderedLessons.filter(
      (lesson) => lesson.level === levelFilter
    );
  }, [orderedLessons, levelFilter]);

  const displayNumberById = useMemo(() => {
    const map = new Map<string, number>();
    levelOrderedLessons.forEach((lesson, idx) => {
      map.set(lesson.id, idx + 1);
    });
    return map;
  }, [levelOrderedLessons]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const prefixLower = tText(t.unitPrefix, user.language).toLowerCase();
    return levelOrderedLessons.filter((lesson) => {
      if (!q) return true;
      const displayNum = displayNumberById.get(lesson.id) ?? lesson.unitNumber;
      const displayStr = String(displayNum);
      const subText = tText(lesson.subtitle, user.language).toLowerCase();
      return (
        displayStr === q ||
        displayStr.includes(q) ||
        `${prefixLower} ${displayStr}`.includes(q) ||
        `lecciÃ³n ${displayStr}`.includes(q) ||
        `leccion ${displayStr}`.includes(q) ||
        `lesson ${displayStr}`.includes(q) ||
        `leÃ§on ${displayStr}`.includes(q) ||
        `Ø¯Ø±Ø³ ${displayStr}`.includes(q) ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.es.toLowerCase().includes(q) ||
        subText.includes(q)
      );
    });
  }, [levelOrderedLessons, displayNumberById, searchQuery, user.language, t.unitPrefix]);

  const openLesson = (lesson: GrammarLesson, initialTab: "explain" | "practice" = "explain") => {
    if (isTrialRestricted && !freeTrialLessonIds.has(lesson.id)) {
      onRequestUnlock?.();
      return;
    }
    setSelectedLesson(lesson);
    setActiveTab(initialTab);
    setActiveSectionFilter("all");
    setPartAnswers({});
    setOrderAnswers({});
    setCheckedSections({});
    setVisibleSolucionario({});
    setFocusedBlankKey(null);
    setSavedBanner(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const evaluateBookItem = (sec: BookExerciseSection, item: BookExerciseItem): boolean => {
    const opts = {
      strictAccents: sec.strictAccents,
      strictCase: sec.strictCase,
    };
    const variants = item.answer.split(" || ").map((v) => v.trim());

    if (sec.mode === "order") {
      const joined = (orderAnswers[`${sec.section}-${item.num}`] || []).join(" ");
      const normUser = normalizeBookValue(joined, opts);
      return variants.some((v) => normUser === normalizeBookValue(v, opts));
    }

    if (sec.mode === "match" && sec.matchPrefixes) {
      const userParts = [0, 1].map((idx) => partAnswers[`${sec.section}-${item.num}-${idx}`] || "");
      return variants.some((variant) => {
        const expectedParts = variant.split(" | ");
        return expectedParts.every(
          (exp, idx) => normalizeBookValue(userParts[idx], opts) === normalizeBookValue(exp, opts)
        );
      });
    }

    if (sec.mode === "classify" || sec.mode === "match") {
      const val = partAnswers[`${sec.section}-${item.num}-0`] || "";
      const normUser = normalizeBookValue(val, opts);
      return variants.some((v) => normUser === normalizeBookValue(v, opts));
    }

    if (sec.mode === "choice") {
      const matches = [...item.prompt.matchAll(/\(([^()]*\/[^()]*)\)/g)];
      const count = matches.length;
      const userParts = Array.from(
        { length: count },
        (_, idx) => partAnswers[`${sec.section}-${item.num}-${idx}`] || ""
      );
      return variants.some((variant) => {
        const expectedParts = variant.split(" | ");
        return (
          expectedParts.length === count &&
          expectedParts.every(
            (exp, idx) => normalizeBookValue(userParts[idx], opts) === normalizeBookValue(exp, opts)
          )
        );
      });
    }

    const blanks = (item.prompt.match(/___/g) || []).length;
    const userParts = Array.from(
      { length: blanks },
      (_, idx) => partAnswers[`${sec.section}-${item.num}-${idx}`] || ""
    );
    return variants.some((variant) => {
      const expectedParts = variant.split(" | ");
      return (
        expectedParts.length === blanks &&
        expectedParts.every(
          (exp, idx) => normalizeBookValue(userParts[idx], opts) === normalizeBookValue(exp, opts)
        )
      );
    });
  };

  const getSectionScore = (sec: BookExerciseSection) => {
    const gradable = sec.items.filter((it) => !it.isExample);
    const correct = gradable.filter((it) => evaluateBookItem(sec, it)).length;
    return { correct, total: gradable.length };
  };

  const handleSetPart = (secKey: string, partKey: string, value: string) => {
    setPartAnswers((prev) => ({ ...prev, [partKey]: value }));
    setCheckedSections((prev) => ({ ...prev, [secKey]: false }));
  };

  const handleToggleZeroArticle = (secKey: string, partKey: string) => {
    setPartAnswers((prev) => ({
      ...prev,
      [partKey]: prev[partKey] === "Ã˜" ? "" : "Ã˜",
    }));
    setCheckedSections((prev) => ({ ...prev, [secKey]: false }));
  };

  const handleAddOrderToken = (secKey: string, itemKey: string, token: string) => {
    setOrderAnswers((prev) => {
      const current = prev[itemKey] || [];
      return { ...prev, [itemKey]: [...current, token] };
    });
    setCheckedSections((prev) => ({ ...prev, [secKey]: false }));
  };

  const handleRemoveOrderTokenAt = (secKey: string, itemKey: string, index: number) => {
    setOrderAnswers((prev) => {
      const current = prev[itemKey] || [];
      return { ...prev, [itemKey]: current.filter((_, i) => i !== index) };
    });
    setCheckedSections((prev) => ({ ...prev, [secKey]: false }));
  };

  const handleResetOrderItem = (secKey: string, itemKey: string) => {
    setOrderAnswers((prev) => ({ ...prev, [itemKey]: [] }));
    setCheckedSections((prev) => ({ ...prev, [secKey]: false }));
  };

  const handleCheckSection = (secKey: string) => {
    setCheckedSections((prev) => ({ ...prev, [secKey]: true }));
  };

  const handleResetSection = (sec: BookExerciseSection) => {
    setPartAnswers((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(next)) {
        if (key.startsWith(`${sec.section}-`)) delete next[key];
      }
      return next;
    });
    setOrderAnswers((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(next)) {
        if (key.startsWith(`${sec.section}-`)) delete next[key];
      }
      return next;
    });
    setCheckedSections((prev) => ({ ...prev, [sec.section]: false }));
  };

  const handleToggleSolucionario = (secKey: string) => {
    setVisibleSolucionario((prev) => ({ ...prev, [secKey]: !prev[secKey] }));
  };

  const handleInsertWordBankTerm = (sec: BookExerciseSection, rawTerm: string) => {
    const cleanTerm = rawTerm.replace(/\s*\(x\d+\)$/i, "").trim();
    if (focusedBlankKey && focusedBlankKey.startsWith(`${sec.section}-`)) {
      handleSetPart(sec.section, focusedBlankKey, cleanTerm);
      return;
    }
    for (const item of sec.items) {
      if (item.isExample) continue;
      const blanks = (item.prompt.match(/___/g) || []).length;
      for (let i = 0; i < blanks; i++) {
        const key = `${sec.section}-${item.num}-${i}`;
        if (!partAnswers[key]?.trim()) {
          handleSetPart(sec.section, key, cleanTerm);
          setFocusedBlankKey(key);
          return;
        }
      }
    }
  };

  const activeBookSections = useMemo(() => {
    if (!selectedLesson) return [];
    const base = selectedLesson.bookSections || [];
    const extra = extraSectionsMap[selectedLesson.id] || [];
    return [...base, ...extra];
  }, [selectedLesson, extraSectionsMap]);

  const handleGenerateLesson = async () => {
    const targetLevel: CefrLevel = levelFilter;
    setGeneratingLesson(true);
    setGenError("");
    try {
      const res = await apiFetch(apiUrl("/api/gemini/generate-grammar"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          userLevel: targetLevel,
          topic: genTopic.trim(),
          existingTitles: orderedLessons
            .filter((l) => l.level === targetLevel)
            .slice(-15)
            .map((l) => l.title),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate grammar lesson.");

      const nextUnitNum =
        orderedLessons.reduce((max, l) => Math.max(max, l.unitNumber), 126) + 1;

      const safeExplanation = Array.isArray(data.explanation)
        ? data.explanation.map((sec: Record<string, unknown>) => {
            const tbl = sec.table as { headers?: string[]; rows?: string[][] } | undefined;
            const hasTable =
              tbl &&
              Array.isArray(tbl.headers) &&
              tbl.headers.length > 0 &&
              Array.isArray(tbl.rows) &&
              tbl.rows.length > 0;
            return {
              heading: (sec.heading as GrammarLesson["subtitle"]) || {
                ar: data.title || "Ø´Ø±Ø­ Ø§Ù„Ù‚Ø§Ø¹Ø¯Ø©",
                es: data.title || "ExplicaciÃ³n",
                en: data.title || "Explanation",
                fr: data.title || "Explication",
              },
              body: (sec.body as GrammarLesson["subtitle"]) || {
                ar: "",
                es: "",
                en: "",
                fr: "",
              },
              ...(hasTable ? { table: { headers: tbl.headers!, rows: tbl.rows! } } : {}),
            };
          })
        : [];

      const safeBookSections: BookExerciseSection[] = Array.isArray(data.bookSections)
        ? data.bookSections.map((sec: Record<string, unknown>, sIdx: number) => {
            const rawMode = String(sec.mode || "fill").toLowerCase();
            const mode: BookExerciseMode =
              rawMode === "choice" || rawMode === "order" ? rawMode : "fill";
            const rawItems = Array.isArray(sec.items) ? sec.items : [];
            return {
              section: String(sec.section || String.fromCharCode(65 + sIdx)),
              instruction: String(sec.instruction || "Completa los ejercicios."),
              mode,
              ...(Array.isArray(sec.wordBank) && sec.wordBank.length > 0
                ? { wordBank: sec.wordBank.map(String) }
                : {}),
              ...(typeof sec.example === "string" && sec.example.trim()
                ? { example: sec.example.trim() }
                : {}),
              items: rawItems.map((it: Record<string, unknown>, idx: number) => ({
                num: Number(it.num) || idx + 1,
                prompt: String(it.prompt || ""),
                answer: String(it.answer || ""),
              })),
            };
          })
        : [];

      const newLesson: GrammarLesson = {
        id: `gram-ai-${Date.now()}`,
        unitNumber: nextUnitNum,
        level: targetLevel,
        title: String(data.title || genTopic.trim() || `LecciÃ³n ${nextUnitNum}`),
        subtitle: data.subtitle || {
          ar: String(data.title || ""),
          es: String(data.title || ""),
          en: String(data.title || ""),
          fr: String(data.title || ""),
        },
        durationMin: Number(data.durationMin) || 12,
        explanation: safeExplanation,
        examples: Array.isArray(data.examples) ? data.examples : [],
        exercises: [],
        bookSections: safeBookSections,
      };

      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        grammarLessons: [...prev.grammarLessons, newLesson],
      }));
      setGeneratedLessons(nextSaved.grammarLessons);
      setGenTopic("");
      openLesson(newLesson, "explain");
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGeneratingLesson(false);
    }
  };

  const handleDeleteGeneratedLesson = (lessonId: string) => {
    const nextSaved = updateGeneratedContent(user.id, (prev) => {
      const nextExtra = { ...prev.extraGrammarSections };
      delete nextExtra[lessonId];
      return {
        ...prev,
        grammarLessons: prev.grammarLessons.filter((l) => l.id !== lessonId),
        extraGrammarSections: nextExtra,
      };
    });
    setGeneratedLessons(nextSaved.grammarLessons);
    setExtraSectionsMap(nextSaved.extraGrammarSections);
    if (selectedLesson?.id === lessonId) {
      setSelectedLesson(null);
    }
  };

  const handleGenerateExtraExercises = async () => {
    if (!selectedLesson) return;
    setGeneratingExercises(true);
    setGenError("");
    try {
      const existingCount = activeBookSections.length;
      const nextLabel = `${String.fromCharCode(65 + (existingCount % 26))}${existingCount >= 26 ? existingCount : ""}`;
      const res = await apiFetch(apiUrl("/api/gemini/generate-grammar-exercises"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          lessonTitle: `${selectedLesson.title} (${tText(selectedLesson.subtitle, "es")})`,
          userLevel: selectedLesson.level,
          nextSectionLabel: nextLabel,
          preferredMode: extraExerciseMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate exercises.");

      const rawMode = String(data.mode || extraExerciseMode).toLowerCase();
      const mode: BookExerciseMode =
        rawMode === "choice" || rawMode === "order" ? rawMode : "fill";
      const rawItems = Array.isArray(data.items) ? data.items : [];
      if (rawItems.length === 0) {
        throw new Error("No exercise items were generated. Please try again.");
      }

      const uniqueSectionKey = activeBookSections.some((s) => s.section === String(data.section || nextLabel))
        ? `${nextLabel}-${Date.now().toString().slice(-3)}`
        : String(data.section || nextLabel);

      const newSection: BookExerciseSection = {
        section: uniqueSectionKey,
        instruction: String(data.instruction || "Completa los ejercicios adicionales."),
        mode,
        ...(Array.isArray(data.wordBank) && data.wordBank.length > 0
          ? { wordBank: data.wordBank.map(String) }
          : {}),
        ...(typeof data.example === "string" && data.example.trim()
          ? { example: data.example.trim() }
          : {}),
        items: rawItems.map((it: Record<string, unknown>, idx: number) => ({
          num: Number(it.num) || idx + 1,
          prompt: String(it.prompt || ""),
          answer: String(it.answer || ""),
        })),
      };

      const nextSaved = updateGeneratedContent(user.id, (prev) => ({
        ...prev,
        extraGrammarSections: {
          ...prev.extraGrammarSections,
          [selectedLesson.id]: [...(prev.extraGrammarSections[selectedLesson.id] || []), newSection],
        },
      }));
      setExtraSectionsMap(nextSaved.extraGrammarSections);
      setActiveSectionFilter(newSection.section);
      setActiveTab("practice");
    } catch (err) {
      setGenError(formatAiErrorMessage(err, user.language));
    } finally {
      setGeneratingExercises(false);
    }
  };

  const handleSaveLessonScore = () => {
    if (!selectedLesson) return;
    const secs = activeBookSections;
    const gradableItems = secs.flatMap((sec) =>
      sec.items
        .filter((it) => !it.isExample)
        .map((it) => ({ sec, it }))
    );

    if (gradableItems.length === 0) {
      const prevBest = user.stats.grammarScores[selectedLesson.id] ?? 0;
      const nextStats = recordActivity(user.stats, {
        xpEarned: 20,
        attempts: 1,
        correct: 1,
      });
      nextStats.grammarScores = {
        ...nextStats.grammarScores,
        [selectedLesson.id]: Math.max(prevBest, 100),
      };
      const updated = markDailyTaskBySection(
        { ...user, stats: nextStats },
        "grammar"
      );
      onUpdateUser(updated);
      setSavedBanner("100%");
      return;
    }

    const allChecked: Record<string, boolean> = {};
    for (const sec of secs) allChecked[sec.section] = true;
    setCheckedSections(allChecked);

    let correctCount = 0;
    for (const { sec, it } of gradableItems) {
      if (evaluateBookItem(sec, it)) correctCount += 1;
    }
    const total = gradableItems.length;
    const pct = Math.round((correctCount / total) * 100);
    const prevBest = user.stats.grammarScores[selectedLesson.id] ?? 0;
    const nextStats = recordActivity(user.stats, {
      xpEarned: pct >= 60 ? 35 : 15,
      attempts: total,
      correct: correctCount,
    });
    nextStats.grammarScores = {
      ...nextStats.grammarScores,
      [selectedLesson.id]: Math.max(prevBest, pct),
    };

    let updated: UserProfile = {
      ...user,
      stats: nextStats,
    };
    if (pct >= 60) {
      updated = markDailyTaskBySection(updated, "grammar");
    }
    onUpdateUser(updated);
    setSavedBanner(`${pct}% (${correctCount}/${total})`);
  };

  if (!selectedLesson) {
    return (
      <div className="space-y-6 screen-enter">
        <div className="flex flex-col gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {tText(t.title, user.language)}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                {tText(t.subtitle, user.language)}
              </p>
            </div>

            {/* Section Mode Toggle: Lessons vs Verb Conjugator */}
            <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-2xl self-start shrink-0">
              <button
                type="button"
                onClick={() => setActiveSectionTab("lessons")}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeSectionTab === "lessons"
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{tText(t.tabLessons, user.language)}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSectionTab("conjugator")}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeSectionTab === "conjugator"
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Languages className="w-4 h-4 shrink-0" />
                <span>{tText(t.tabConjugator, user.language)}</span>
              </button>
            </div>
          </div>

          {activeSectionTab === "lessons" && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tText(t.searchPlaceholder, user.language)}
                  className="w-full ps-10 pe-3.5 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] shadow-sm"
                />
              </div>

              {isAdmin && (
              <div className="flex items-center gap-1 p-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-2xl self-start overflow-x-auto no-scrollbar max-w-full">
                {LEVEL_FILTERS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      levelFilter === lvl
                        ? "bg-[#2563EB] text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
              )}
            </div>
          )}
        </div>

        {activeSectionTab === "conjugator" ? (
          <VerbConjugator user={user} />
        ) : (
          <>
            {!isTrialRestricted && (
          <div className="bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700/80 rounded-3xl p-4 shadow-soft flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={genTopic}
              onChange={(e) => setGenTopic(e.target.value)}
              placeholder={tText(t.topicPlaceholder, user.language)}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
            <button
              type="button"
              disabled={generatingLesson}
              onClick={handleGenerateLesson}
              className="px-4 py-2.5 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {generatingLesson ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 text-orange-300" />
              )}
              <span>
                {generatingLesson
                  ? tText(t.generatingLesson, user.language)
                  : `${tText(t.generateLessonBtn, user.language)} (${levelFilter})`}
              </span>
            </button>
          </div>
        )}

        {genError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200">
            {genError}
          </div>
        )}

        {isTrialRestricted && onRequestUnlock && (
          <TrialExclusiveBanner
            language={user.language}
            title={tText(UI_STRINGS.trial.bannerTitle, user.language)}
            description={tText(UI_STRINGS.trial.bannerDesc, user.language)}
            onRequestUnlock={onRequestUnlock}
          />
        )}

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono-tabular font-semibold">
          <span>
            {filteredLessons.length} / {levelOrderedLessons.length} {tText(t.unitsAvailable, user.language)}
          </span>
        </div>

        {filteredLessons.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            {tText(t.noResults, user.language)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLessons.map((lesson) => {
              const bestScore = user.stats.grammarScores[lesson.id];
              const isUserLevel = lesson.level === user.level;
              const locked = isLessonLocked(lesson);
              const displayNumber = displayNumberById.get(lesson.id) ?? lesson.unitNumber;
              return (
                <div
                  key={lesson.id}
                  onClick={() => {
                    if (locked) onRequestUnlock?.();
                  }}
                  className={`border rounded-3xl shadow-soft p-5 text-start transition-all flex flex-col justify-between gap-4 ${
                    locked
                      ? "bg-white/75 dark:bg-slate-800/65 border-slate-200/80 dark:border-slate-700/70 opacity-90 hover:border-amber-400 cursor-pointer"
                      : isUserLevel
                      ? "bg-white dark:bg-slate-800 border-[#2563EB]/60 ring-2 ring-[#2563EB]/15 dark:border-blue-500/60 hover:border-[#2563EB]"
                      : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700/80 hover:border-[#2563EB] dark:hover:border-blue-500"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        dir={isRtl ? "rtl" : "ltr"}
                        className="inline-flex items-center font-mono-tabular font-extrabold text-xs px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300"
                      >
                        {tText(t.unitPrefix, user.language)} {displayNumber} - {lesson.level}
                      </span>
                      {locked ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 shrink-0">
                          <Lock className="w-3.5 h-3.5" />
                        </span>
                      ) : isTrialRestricted ? (
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                          {tText(UI_STRINGS.trial.freeTag, user.language)}
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5 shrink-0">
                          {lesson.id.startsWith("gram-ai-") && (
                            <>
                              <span className="px-2 py-0.5 rounded-lg bg-violet-100 dark:bg-violet-950/60 text-[#7C3AED] dark:text-violet-300 text-[10px] font-bold">
                                {tText(t.customBadge, user.language)}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteGeneratedLesson(lesson.id);
                                }}
                                title={tText(t.deleteGenerated, user.language)}
                                aria-label={tText(t.deleteGenerated, user.language)}
                                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                          {bestScore !== undefined && (
                            <span className="text-xs font-mono-tabular font-bold text-emerald-600 dark:text-emerald-400">
                              {bestScore}%
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <h2 dir="ltr" className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-white text-start leading-snug">
                      {tText(lesson.subtitle, user.language)}
                    </h2>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLesson(lesson, "explain");
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors text-center inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        locked
                          ? "bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-800 dark:hover:text-amber-300"
                          : "bg-blue-50 dark:bg-blue-950/60 hover:bg-[#2563EB] text-[#2563EB] dark:text-blue-300 hover:text-white"
                      }`}
                    >
                      {locked && <Lock className="w-3 h-3 shrink-0" />}
                      <span>{tText(t.tabExplanation, user.language)}</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLesson(lesson, "practice");
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all text-center inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        locked
                          ? "bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 hover:bg-amber-100"
                          : "bg-aulaviva-gradient hover:opacity-95 text-white shadow-xs"
                      }`}
                    >
                      {locked && <Lock className="w-3 h-3 shrink-0" />}
                      <span>{tText(t.tabExercises, user.language)}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
          </>
        )}
      </div>
    );
  }

  const currentIndex = levelOrderedLessons.findIndex((l) => l.id === selectedLesson.id);
  const selectedDisplayNumber =
    displayNumberById.get(selectedLesson.id) ?? selectedLesson.unitNumber;
  const prevLesson =
    currentIndex > 0 ? levelOrderedLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < levelOrderedLessons.length - 1
      ? levelOrderedLessons[currentIndex + 1]
      : null;

  const bookSections = activeBookSections;
  // Show exercise numbers that follow the lesson number within the level (e.g. 13.1 -> 10.1)
  const sectionLabel = (section: string) =>
    section.replace(/^\d+\.(?=\d)/, `${selectedDisplayNumber}.`);
  const visibleSections =
    activeSectionFilter === "all"
      ? bookSections
      : bookSections.filter((s) => s.section === activeSectionFilter);

  return (
    <div className="space-y-6 screen-enter">
      {/* Lesson Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedLesson(null)}
            className="text-xs font-bold text-[#2563EB] dark:text-blue-400 hover:opacity-80 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>{tText(t.backToLessons, user.language)}</span>
          </button>
          <h1 dir={isRtl ? "rtl" : "ltr"} className="font-display text-2xl font-extrabold text-slate-900 dark:text-white text-start">
            <span className="font-mono-tabular text-[#2563EB] dark:text-blue-400">
              {tText(t.unitPrefix, user.language)} {selectedDisplayNumber} - {selectedLesson.level}
            </span>
          </h1>
          <p dir="ltr" className="text-base font-bold text-slate-800 dark:text-slate-100 text-start">
            {tText(selectedLesson.subtitle, user.language)}
            <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">Â·</span>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{selectedLesson.title}</span>
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 p-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-2xl self-start shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("explain")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "explain"
                ? "bg-[#2563EB] text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {tText(t.tabExplanation, user.language)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("practice")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "practice"
                ? "bg-[#2563EB] text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {tText(t.tabExercises, user.language)}
          </button>
        </div>
      </div>

      {activeTab === "explain" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Explanation + Tables */}
          <div className="lg:col-span-7 space-y-5">
            {selectedLesson.explanation.map((sec, i) => (
              <section
                key={i}
                className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  {tText(sec.heading, user.language)}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                  {tText(sec.body, user.language)}
                </p>
                {sec.table && (
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-2xl">
                    <table dir="ltr" className="w-full text-sm text-left">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                        <tr>
                          {sec.table.headers.map((h, hi) => (
                            <th key={hi} className="px-4 py-3 text-xs font-extrabold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-700/70">
                        {sec.table.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-slate-50/60 dark:hover:bg-slate-900/40 transition-colors">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-4 py-2.5 text-sm ${
                                  ci === 0
                                    ? "font-bold text-[#2563EB] dark:text-blue-400"
                                    : "font-mono-tabular text-slate-800 dark:text-slate-100"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Examples + CTA to Exercises */}
          <div className="lg:col-span-5 space-y-5">
            <section className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-4">
              <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                {tText(t.examplesHeading, user.language)}
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-slate-700/70">
                {selectedLesson.examples.map((ex, i) => (
                  <div key={i} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p dir="ltr" className="text-base font-bold text-slate-900 dark:text-white">
                        {ex.spanish}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakSpanish(ex.spanish)}
                        title={tText(t.listenBtn, user.language)}
                        className="px-3 py-1.5 text-xs font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-xl transition-colors inline-flex items-center gap-1 shrink-0 whitespace-nowrap cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{tText(t.listenBtn, user.language)}</span>
                      </button>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tText(ex.translation, user.language)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <button
              type="button"
              onClick={() => setActiveTab("practice")}
              className="w-full py-3.5 px-5 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{tText(t.startExercisesBtn, user.language)}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      ) : bookSections.length === 0 ? (
        /* Reference-only unit (Unit 126: ConjugaciÃ³n verbal con vos) */
        <div className="max-w-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-6 space-y-5">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-[#2563EB] dark:text-blue-400 shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {tText(t.unit126Note, user.language)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleSaveLessonScore}
              className="px-5 py-2.5 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tText(t.markReviewedBtn, user.language)}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("explain")}
              className="px-4 py-2.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-bold rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tText(t.tabExplanation, user.language)}
            </button>
            {savedBanner && (
              <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5 font-mono-tabular">
                <CheckCircle2 className="w-4 h-4" />
                <span>{tText(t.bestScore, user.language)}: {savedBanner}</span>
              </span>
            )}
          </div>
        </div>
      ) : (
        /* Textbook Numbered Exercise Sections */
        <div className="max-w-4xl space-y-6">
          {!isTrialRestricted && (
            <div className="bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700/80 rounded-3xl p-4 shadow-soft flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                {(["fill", "choice", "order"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setExtraExerciseMode(m)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      extraExerciseMode === m
                        ? "bg-white dark:bg-slate-800 text-[#2563EB] dark:text-blue-400 shadow-2xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {tText(m === "choice" ? t.exerciseTypes.mcq : t.exerciseTypes[m], user.language)}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={generatingExercises}
                onClick={handleGenerateExtraExercises}
                className="px-4 py-2 bg-aulaviva-gradient hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {generatingExercises ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-orange-300" />
                )}
                <span>
                  {generatingExercises
                    ? tText(t.generatingExercises, user.language)
                    : tText(t.generateExercisesBtn, user.language)}
                </span>
              </button>
            </div>
          )}

          {genError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200">
              {genError}
            </div>
          )}

          {bookSections.length > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-2xl overflow-x-auto no-scrollbar max-w-full">
                <button
                  type="button"
                  onClick={() => setActiveSectionFilter("all")}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeSectionFilter === "all"
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tText(t.bookSections, user.language)} ({bookSections.length})
                </button>
                {bookSections.map((sec) => (
                  <button
                    key={sec.section}
                    type="button"
                    onClick={() => setActiveSectionFilter(sec.section)}
                    className={`px-3.5 py-1.5 text-xs font-mono-tabular font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      activeSectionFilter === sec.section
                        ? "bg-[#2563EB] text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {sectionLabel(sec.section)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {visibleSections.map((sec) => {
            const isChecked = !!checkedSections[sec.section];
            const showKey = !!visibleSolucionario[sec.section];
            const { correct, total } = getSectionScore(sec);

            return (
              <section
                key={sec.section}
                className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl shadow-soft p-5 sm:p-6 space-y-5"
              >
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700/70">
                  <div className="space-y-1.5" dir="ltr">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono-tabular flex-wrap">
                      <span className="font-extrabold px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300">
                        {sectionLabel(sec.section)}
                      </span>
                      <span aria-hidden="true">Â·</span>
                      <span>
                        {tText(t.hitsLabel, user.language)}: {isChecked ? `${correct} / ${total}` : `â€” / ${total}`}
                      </span>
                      {sec.allowZeroArticle && (
                        <>
                          <span aria-hidden="true">Â·</span>
                          <span>{tText(t.zeroArticleBtn, user.language)}</span>
                        </>
                      )}
                      {sec.strictAccents && (
                        <>
                          <span aria-hidden="true">Â·</span>
                          <span>Tildes estrictas</span>
                        </>
                      )}
                      {sec.strictCase && (
                        <>
                          <span aria-hidden="true">Â·</span>
                          <span>MayÃºsculas estrictas</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {sec.instruction}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handleCheckSection(sec.section)}
                      className="px-4 py-2 text-xs font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {tText(t.checkSectionBtn, user.language)}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleSolucionario(sec.section)}
                      className="px-3.5 py-2 text-xs font-bold bg-orange-50 dark:bg-orange-950/40 hover:bg-orange-100 dark:hover:bg-orange-900/50 border border-orange-200 dark:border-orange-800/70 text-[#F97316] dark:text-orange-300 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>
                        {tText(showKey ? t.hideSolucionario : t.showSolucionario, user.language)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleResetSection(sec)}
                      title={tText(t.resetSectionBtn, user.language)}
                      className="px-2.5 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Optional illustration */}
                {sec.image && !sec.imageSide && (
                  <div className="bg-white border border-slate-200 dark:border-slate-700 rounded-2xl p-2">
                    <ZoomableImage
                      src={sec.image}
                      alt={`Ilustraciones del ejercicio ${sectionLabel(sec.section)}`}
                      className="block w-full h-auto"
                    />
                  </div>
                )}

                {/* Optional Context / Table / Reference Note */}
                {sec.example && !sec.image && !sec.items.some((i) => i.image) && !(sec.items.some((i) => i.isExample) && sec.example.length < 90) && (
                  <div
                    dir="ltr"
                    className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    {sec.example}
                  </div>
                )}

                {/* Optional Recuadro Word Bank */}
                {sec.wordBank && sec.wordBank.length > 0 && (
                  <div className="bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-4 space-y-2.5">
                    <div className="text-xs font-bold text-[#7C3AED] dark:text-violet-400">
                      {tText(t.wordBankLabel, user.language)}
                    </div>
                    <div dir="ltr" className="flex flex-wrap gap-2">
                      {sec.wordBank.map((term, wi) => (
                        <button
                          key={`${term}-${wi}`}
                          type="button"
                          onClick={() => handleInsertWordBankTerm(sec, term)}
                          className="px-3 py-1.5 text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-blue-400 text-slate-800 dark:text-slate-100 rounded-xl shadow-xs transition-colors cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section Items */}
                <div dir="ltr" className={sec.imageSide ? "flex flex-col md:flex-row md:items-start gap-5" : ""}>
                {sec.image && sec.imageSide && (
                  <ZoomableImage
                    src={sec.image}
                    alt={`IlustraciÃ³n del ejercicio ${sectionLabel(sec.section)}`}
                    className="block w-full max-w-[280px] h-auto mx-auto md:mx-0 shrink-0 md:sticky md:top-24 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white"
                  />
                )}
                <div
                  className={
                    sec.items.some((i) => i.image)
                      ? "grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4"
                      : "flex-1 min-w-0 w-full divide-y divide-slate-100 dark:divide-slate-700/70"
                  }
                >
                  {sec.items.map((item) => {
                    const isModel = !!item.isExample;
                    const itemCorrect = !isModel && isChecked && evaluateBookItem(sec, item);
                    const itemIncorrect = !isModel && isChecked && !itemCorrect;

                    return (
                      <div
                        key={item.num}
                        className={
                          item.image
                            ? "min-w-0 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3"
                            : "py-3.5 first:pt-0 last:pb-0 space-y-2"
                        }
                      >
                        {item.image && (
                          <div className="h-44 flex items-center justify-center bg-white rounded-xl p-2">
                            <ZoomableImage
                              src={item.image}
                              alt={`IlustraciÃ³n ${item.num}`}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className={item.modelInImage ? "hidden" : "flex items-start gap-3"}>
                          <span className="font-mono-tabular text-xs font-bold text-slate-400 pt-1.5 w-6 shrink-0">
                            {item.num}.
                          </span>

                          <div className="flex-1 min-w-0 space-y-2">
                            {item.sublabel && (
                              <div className="text-xs text-slate-500 dark:text-slate-400 italic">
                                {item.sublabel}
                              </div>
                            )}

                            {/* Mode: FILL */}
                            {sec.mode === "fill" && (() => {
                              const segments = item.prompt.split("___");
                              const firstVariantParts = item.answer.split(" || ")[0].split(" | ");
                              return (
                                <div className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-loose flex flex-wrap items-center gap-y-2">
                                  {segments.map((seg, bi) => {
                                    const partKey = `${sec.section}-${item.num}-${bi}`;
                                    const val = partAnswers[partKey] || "";
                                    const expectedSample = firstVariantParts[bi] || "";
                                    const isLong = expectedSample.length > 22;

                                    return (
                                      <React.Fragment key={bi}>
                                        {seg && <span>{renderFormattedText(seg)}</span>}
                                        {bi < segments.length - 1 && (
                                          isModel ? (
                                            <span className="inline-flex items-center mx-1.5 font-bold underline decoration-slate-400 underline-offset-4 text-slate-800 dark:text-slate-100">
                                              {expectedSample}
                                            </span>
                                          ) : (
                                            <span className="inline-flex items-center gap-1 mx-1.5">
                                              <input
                                                type="text"
                                                dir="ltr"
                                                value={val}
                                                onFocus={() => setFocusedBlankKey(partKey)}
                                                onChange={(e) => handleSetPart(sec.section, partKey, e.target.value)}
                                                aria-label={`${sec.section} item ${item.num} blank ${bi + 1}`}
                                                className={`px-2.5 py-1 text-sm rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                                                  isLong ? "w-56 sm:w-72" : "w-28 sm:w-36"
                                                } ${
                                                  itemCorrect
                                                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200"
                                                    : itemIncorrect
                                                    ? "bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-200"
                                                    : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                                                }`}
                                              />
                                              {sec.allowZeroArticle && (
                                                <button
                                                  type="button"
                                                  onClick={() => handleToggleZeroArticle(sec.section, partKey)}
                                                  title={tText(t.zeroArticleBtn, user.language)}
                                                  className={`px-2 py-1 text-xs font-mono-tabular font-bold rounded-xl border transition-colors shrink-0 cursor-pointer ${
                                                    val === "Ã˜"
                                                      ? "bg-[#2563EB] text-white border-[#2563EB]"
                                                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
                                                  }`}
                                                >
                                                  Ã˜
                                                </button>
                                              )}
                                            </span>
                                          )
                                        )}
                                      </React.Fragment>
                                    );
                                  })}
                                  {isModel && (
                                    <span className="ms-2 text-xs font-bold text-[#2563EB] dark:text-blue-400 font-mono-tabular">
                                      ({tText(t.exampleLabel, user.language)})
                                    </span>
                                  )}
                                </div>
                              );
                            })()}

                            {/* Mode: CHOICE */}
                            {sec.mode === "choice" && (() => {
                              const regex = /\(([^()]*\/[^()]*)\)/g;
                              const nodes: React.ReactNode[] = [];
                              let lastIndex = 0;
                              let groupIdx = 0;
                              const firstVariantParts = item.answer.split(" || ")[0].split(" | ");

                              for (const match of item.prompt.matchAll(regex)) {
                                const mIndex = match.index ?? 0;
                                if (mIndex > lastIndex) {
                                  nodes.push(
                                    <span key={`t-${lastIndex}`}>
                                      {renderFormattedText(item.prompt.slice(lastIndex, mIndex))}
                                    </span>
                                  );
                                }
                                const currentGroup = groupIdx;
                                const opts = match[1].split("/").map((o) => o.trim());
                                const partKey = `${sec.section}-${item.num}-${currentGroup}`;
                                const chosen = isModel
                                  ? firstVariantParts[currentGroup] || ""
                                  : partAnswers[partKey] || "";

                                nodes.push(
                                  <span
                                    key={`g-${currentGroup}`}
                                    className="inline-flex items-center gap-1 mx-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl align-middle"
                                  >
                                    {opts.map((opt) => {
                                      const isSelected = chosen.toLowerCase() === opt.toLowerCase();
                                      return (
                                        <button
                                          key={opt}
                                          type="button"
                                          disabled={isModel}
                                          onClick={() => handleSetPart(sec.section, partKey, opt)}
                                          className={`px-2.5 py-0.5 text-xs sm:text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                                            isModel ? "cursor-default" : "cursor-pointer"
                                          } ${
                                            isSelected
                                              ? isModel
                                                ? "bg-slate-800 dark:bg-blue-900 text-white font-bold"
                                                : itemCorrect
                                                ? "bg-emerald-600 text-white font-bold"
                                                : itemIncorrect
                                                ? "bg-rose-600 text-white font-bold"
                                                : "bg-[#2563EB] text-white font-bold"
                                              : "text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
                                          }`}
                                        >
                                          {opt}
                                        </button>
                                      );
                                    })}
                                  </span>
                                );
                                groupIdx += 1;
                                lastIndex = mIndex + match[0].length;
                              }
                              if (lastIndex < item.prompt.length) {
                                nodes.push(
                                  <span key={`t-${lastIndex}`}>
                                    {renderFormattedText(item.prompt.slice(lastIndex))}
                                  </span>
                                );
                              }
                              return (
                                <div className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-loose flex flex-wrap items-center">
                                  {nodes}
                                  {isModel && (
                                    <span className="ms-2 text-xs font-bold text-[#2563EB] dark:text-blue-400 font-mono-tabular">
                                      ({tText(t.exampleLabel, user.language)})
                                    </span>
                                  )}
                                </div>
                              );
                            })()}

                            {/* Mode: CLASSIFY */}
                            {sec.mode === "classify" && sec.categories && (() => {
                              const partKey = `${sec.section}-${item.num}-0`;
                              const chosen = isModel ? item.answer : partAnswers[partKey] || "";
                              return (
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                                    {item.prompt}
                                    {isModel && (
                                      <span className="ms-2 text-xs font-bold text-[#2563EB] dark:text-blue-400 font-mono-tabular">
                                        ({tText(t.exampleLabel, user.language)})
                                      </span>
                                    )}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    {sec.categories.map((cat) => {
                                      const active = chosen === cat;
                                      return (
                                        <button
                                          key={cat}
                                          type="button"
                                          disabled={isModel}
                                          onClick={() => handleSetPart(sec.section, partKey, cat)}
                                          className={`px-3 py-1.5 text-xs font-mono-tabular font-bold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
                                            isModel ? "cursor-default" : "cursor-pointer"
                                          } ${
                                            active
                                              ? isModel
                                                ? "bg-slate-800 dark:bg-blue-900 text-white border-slate-800 dark:border-blue-700"
                                                : itemCorrect
                                                ? "bg-emerald-600 text-white border-emerald-600"
                                                : itemIncorrect
                                                ? "bg-rose-600 text-white border-rose-600"
                                                : "bg-[#2563EB] text-white border-[#2563EB]"
                                              : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#2563EB]"
                                          }`}
                                        >
                                          {cat}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })()}

                            {/* Mode: ORDER */}
                            {sec.mode === "order" && (() => {
                              const tokens = item.prompt.split(" / ").map((tk) => tk.trim()).filter(Boolean);
                              const itemKey = `${sec.section}-${item.num}`;
                              const selected = orderAnswers[itemKey] || [];
                              return (
                                <div className="space-y-2">
                                  {isModel ? (
                                    <div className="text-sm sm:text-base text-slate-800 dark:text-slate-100">
                                      <span className="text-slate-400 me-2">{item.prompt} â†’</span>
                                      <span className="font-bold text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-0.5 rounded-lg">
                                        {item.answer}
                                      </span>
                                      <span className="ms-2 text-xs font-bold text-[#2563EB] dark:text-blue-400 font-mono-tabular">
                                        ({tText(t.exampleLabel, user.language)})
                                      </span>
                                    </div>
                                  ) : (
                                    <>
                                      <div
                                        className={`min-h-[42px] px-3 py-1.5 rounded-2xl border flex flex-wrap gap-1.5 items-center ${
                                          itemCorrect
                                            ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400"
                                            : itemIncorrect
                                            ? "bg-rose-50 dark:bg-rose-950/30 border-rose-400"
                                            : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                                        }`}
                                      >
                                        {selected.length === 0 ? (
                                          <span className="text-xs text-slate-400">...</span>
                                        ) : (
                                          selected.map((tk, idx) => (
                                            <button
                                              key={`${tk}-${idx}`}
                                              type="button"
                                              onClick={() => handleRemoveOrderTokenAt(sec.section, itemKey, idx)}
                                              className="px-2.5 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-rose-400 rounded-lg text-sm font-semibold text-slate-900 dark:text-white cursor-pointer"
                                            >
                                              {tk}
                                            </button>
                                          ))
                                        )}
                                      </div>
                                      <div className="flex flex-wrap gap-1.5 items-center">
                                        {tokens.map((tk, ti) => {
                                          const usedCount = selected.filter((s) => s === tk).length;
                                          const totalCount = tokens.filter((t0) => t0 === tk).length;
                                          const disabled = usedCount >= totalCount;
                                          return (
                                            <button
                                              key={`${tk}-${ti}`}
                                              type="button"
                                              disabled={disabled}
                                              onClick={() => handleAddOrderToken(sec.section, itemKey, tk)}
                                              className={`px-2.5 py-1 text-xs sm:text-sm rounded-xl border transition-colors ${
                                                disabled
                                                  ? "bg-slate-100 dark:bg-slate-900 text-slate-400 border-transparent cursor-not-allowed"
                                                  : "bg-white dark:bg-slate-800 text-slate-800 dark:text-white border-slate-200 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-blue-400 cursor-pointer"
                                              }`}
                                            >
                                              {tk}
                                            </button>
                                          );
                                        })}
                                        {selected.length > 0 && (
                                          <button
                                            type="button"
                                            onClick={() => handleResetOrderItem(sec.section, itemKey)}
                                            className="px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                                          >
                                            <RotateCcw className="w-3 h-3" />
                                            <span>{tText(t.resetOrder, user.language)}</span>
                                          </button>
                                        )}
                                      </div>
                                    </>
                                  )}
                                </div>
                              );
                            })()}

                            {/* Mode: MATCH */}
                            {sec.mode === "match" && sec.matchChoices && sec.matchPrefixes && (() => {
                              const prefixKey = `${sec.section}-${item.num}-0`;
                              const endKey = `${sec.section}-${item.num}-1`;
                              const modelParts = item.answer.split(" | ");
                              const selectCls = `px-3 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                                itemCorrect
                                  ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200"
                                  : itemIncorrect
                                  ? "bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-200"
                                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                              }`;
                              return (
                                <div className="space-y-2">
                                  <div className="text-sm sm:text-base text-slate-800 dark:text-slate-100">
                                    {item.prompt}
                                    {isModel && (
                                      <span className="ms-2 text-xs font-bold text-slate-500 font-mono-tabular">
                                        ({tText(t.exampleLabel, user.language)})
                                      </span>
                                    )}
                                  </div>
                                  {isModel ? (
                                    <div className="text-sm sm:text-base font-bold underline decoration-slate-400 underline-offset-4 text-slate-800 dark:text-slate-100">
                                      {modelParts[0]} â†’ {modelParts[1]}
                                    </div>
                                  ) : (
                                    <div dir="ltr" className="flex flex-col sm:flex-row gap-2">
                                      <select
                                        value={partAnswers[prefixKey] || ""}
                                        onChange={(e) => handleSetPart(sec.section, prefixKey, e.target.value)}
                                        className={`${selectCls} sm:w-28`}
                                      >
                                        <option value="">â€¦</option>
                                        {sec.matchPrefixes!.map((px) => (
                                          <option key={px} value={px}>
                                            {px}
                                          </option>
                                        ))}
                                      </select>
                                      <select
                                        value={partAnswers[endKey] || ""}
                                        onChange={(e) => handleSetPart(sec.section, endKey, e.target.value)}
                                        className={`${selectCls} sm:flex-1 min-w-0`}
                                      >
                                        <option value="">{tText(t.selectMatchPlaceholder, user.language)}</option>
                                        {sec.matchChoices!.map((ch) => (
                                          <option key={ch} value={ch}>
                                            {ch}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                  )}
                                </div>
                              );
                            })()}

                            {sec.mode === "match" && sec.matchChoices && !sec.matchPrefixes && (() => {
                              const partKey = `${sec.section}-${item.num}-0`;
                              const chosen = isModel ? item.answer : partAnswers[partKey] || "";
                              return (
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                  <span className="text-sm sm:text-base text-slate-800 dark:text-slate-100">
                                    {item.prompt}
                                    {isModel && (
                                      <span className="ms-2 text-xs font-bold text-[#2563EB] dark:text-blue-400 font-mono-tabular">
                                        ({tText(t.exampleLabel, user.language)})
                                      </span>
                                    )}
                                  </span>
                                  {isModel ? (
                                    <span className="text-sm font-bold underline decoration-slate-400 underline-offset-4 text-slate-800 dark:text-slate-100 shrink-0">
                                      {chosen}
                                    </span>
                                  ) : (
                                    <select
                                      dir="ltr"
                                      value={chosen}
                                      onChange={(e) => handleSetPart(sec.section, partKey, e.target.value)}
                                      className={`px-3 py-2 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2563EB] sm:w-72 shrink-0 ${
                                        itemCorrect
                                          ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200"
                                          : itemIncorrect
                                          ? "bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-200"
                                          : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                                      }`}
                                    >
                                      <option value="">{tText(t.selectMatchPlaceholder, user.language)}</option>
                                      {sec.matchChoices.map((ch) => (
                                        <option key={ch} value={ch}>
                                          {ch}
                                        </option>
                                      ))}
                                    </select>
                                  )}
                                </div>
                              );
                            })()}

                            {/* Feedback & Solucionario */}
                            {(itemCorrect || itemIncorrect || showKey) && !isModel && (
                              <div className="flex flex-wrap items-center gap-2 text-xs pt-0.5">
                                {itemCorrect && (
                                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                    <span>{tText(t.correctMsg, user.language)}</span>
                                  </span>
                                )}
                                {itemIncorrect && (
                                  <span className="inline-flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-300 flex-wrap">
                                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                                    <span>{tText(t.incorrectMsg, user.language)}</span>
                                    <span className="font-mono-tabular text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 px-2.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                                      {formatSolucionario(item.answer)}
                                    </span>
                                  </span>
                                )}
                                {showKey && !itemIncorrect && (
                                  <span className="font-mono-tabular text-[#F97316] dark:text-orange-300 bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/70 px-2.5 py-0.5 rounded-lg">
                                    {formatSolucionario(item.answer)}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                </div>
              </section>
            );
          })}

          {/* Save Unit Score Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={handleSaveLessonScore}
              className="px-6 py-3.5 bg-aulaviva-gradient hover:opacity-95 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/20 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tText(t.saveLessonScore, user.language)}
            </button>

            {savedBanner && (
              <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2 font-mono-tabular">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {tText(t.bestScore, user.language)}: {savedBanner}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {isTrialRestricted && onRequestUnlock && (
        <TrialExclusiveBanner
          language={user.language}
          onRequestUnlock={onRequestUnlock}
        />
      )}

      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => openLesson(prevLesson)}
            className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 hover:border-[#2563EB] dark:hover:border-blue-500 rounded-2xl shadow-soft text-start transition-all flex items-center gap-2.5 cursor-pointer max-w-[48%]"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
            ) : (
              <ArrowLeft className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
            )}
            <div className="min-w-0">
              <div className="text-[11px] font-mono-tabular font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                {isLessonLocked(prevLesson) && <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
                <span>{tText(t.prevUnit, user.language)} Â· {displayNumberById.get(prevLesson.id) ?? prevLesson.unitNumber}</span>
              </div>
              <div dir="ltr" className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                {prevLesson.title}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <button
            type="button"
            onClick={() => openLesson(nextLesson)}
            className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 hover:border-[#2563EB] dark:hover:border-blue-500 rounded-2xl shadow-soft text-end transition-all flex items-center gap-2.5 cursor-pointer max-w-[48%]"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-mono-tabular font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                {isLessonLocked(nextLesson) && <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
                <span>{tText(t.nextUnit, user.language)} Â· {displayNumberById.get(nextLesson.id) ?? nextLesson.unitNumber}</span>
              </div>
              <div dir="ltr" className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                {nextLesson.title}
              </div>
            </div>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
            ) : (
              <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
            )}
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};

