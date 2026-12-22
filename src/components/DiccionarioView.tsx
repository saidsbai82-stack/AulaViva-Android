import { apiFetch } from "../utils/apiFetch";
import { apiUrl } from "../utils/apiUrl";
import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Languages,
  Loader2,
  Search,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { DICTIONARY_ENTRIES, searchDictionary } from "../data/dictionary";
import { UI_STRINGS, tText } from "../i18n";
import type { CefrLevel, LocalizedText, UiLanguage, UserProfile } from "../types";
import { getApiAuthHeaders } from "../utils/apiAuth";
import { speakSpanish } from "../utils/speech";

interface DiccionarioViewProps {
  user: UserProfile;
}

interface AiDictionaryLookupResult {
  spanish: string;
  partOfSpeech: string;
  level: string;
  translations: LocalizedText;
  examples: {
    spanish: string;
    ar: string;
    es: string;
    en: string;
    fr: string;
  }[];
  synonyms: string[];
  note: LocalizedText;
}

const LANG_SCOPE_OPTIONS: { id: "all" | UiLanguage; labelEs: string; native: string }[] = [
  { id: "all", labelEs: "4 idiomas", native: "ES Â· AR Â· EN Â· FR" },
  { id: "es", labelEs: "EspaÃ±ol", native: "EspaÃ±ol" },
  { id: "ar", labelEs: "Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©", native: "Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©" },
  { id: "en", labelEs: "English", native: "English" },
  { id: "fr", labelEs: "FranÃ§ais", native: "FranÃ§ais" },
];

export const DiccionarioView: React.FC<DiccionarioViewProps> = ({ user }) => {
  const [query, setQuery] = useState("");
  const [langFilter, setLangFilter] = useState<"all" | UiLanguage>("all");
  const [levelFilter, setLevelFilter] = useState<"all" | CefrLevel>("all");
  const [kindFilter, setKindFilter] = useState<"all" | "word" | "phrase">("all");
  const [visibleLimit, setVisibleLimit] = useState(48);
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiResult, setAiResult] = useState<AiDictionaryLookupResult | null>(null);

  const t = UI_STRINGS.dictionary;

  const matches = useMemo(
    () =>
      searchDictionary(DICTIONARY_ENTRIES, query, {
        langFilter,
        levelFilter,
        kindFilter,
      }),
    [query, langFilter, levelFilter, kindFilter]
  );

  const displayedMatches = matches.slice(0, visibleLimit);

  const handleSpeak = (text: string) => {
    speakSpanish(text, {
      onStart: () => setSpeakingText(text),
      onEnd: () => setSpeakingText((curr) => (curr === text ? null : curr)),
      onError: () => setSpeakingText((curr) => (curr === text ? null : curr)),
    });
  };

  const handleAiLookup = async (customQuery?: string) => {
    const q = (customQuery ?? query).trim();
    if (q.length < 2) return;
    setAiLoading(true);
    setAiError("");
    try {
      const res = await apiFetch(apiUrl("/api/gemini/dictionary-lookup"), {
        method: "POST",
        headers: await getApiAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          query: q,
          sourceHintLang: langFilter,
          userLevel: user.level,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Dictionary lookup failed.");
      }
      setAiResult(data as AiDictionaryLookupResult);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Dictionary lookup failed.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6 screen-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
            <Languages className="w-4 h-4" />
            <span>ES Â· AR Â· EN Â· FR</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tText(t.title, user.language)}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            {tText(t.subtitle, user.language)}
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200/80 dark:border-slate-700 shadow-2xs text-xs font-mono-tabular font-bold text-slate-700 dark:text-slate-200 shrink-0 self-start md:self-auto">
          {DICTIONARY_ENTRIES.length} {tText(t.entriesCount, user.language)}
        </div>
      </div>

      {/* Search Bar & Filters */}
      <section className="bg-white dark:bg-slate-800 border border-blue-100/80 dark:border-slate-700/80 rounded-3xl p-5 sm:p-6 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
            <input
              type="text"
              dir="auto"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleLimit(48);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && matches.length === 0 && query.trim().length >= 2) {
                  void handleAiLookup();
                }
              }}
              placeholder={tText(t.searchPlaceholder, user.language)}
              className="w-full ps-11 pe-10 py-3 text-sm sm:text-base bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setAiResult(null);
                  setAiError("");
                }}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={aiLoading || query.trim().length < 2}
            onClick={() => void handleAiLookup()}
            className="px-5 py-3 rounded-2xl bg-aulaviva-gradient hover:opacity-95 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-700/20 transition inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default"
          >
            {aiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-amber-300" />
            )}
            <span>{aiLoading ? tText(t.aiLookingUp, user.language) : tText(t.aiLookupBtn, user.language)}</span>
          </button>
        </div>

        {/* Language Scope, Level, Kind Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* 4-Language Scope */}
          <div className="flex flex-wrap items-center gap-1.5">
            {LANG_SCOPE_OPTIONS.map((opt) => {
              const active = langFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLangFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-amber-500 text-slate-950 shadow-2xs"
                      : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-slate-700"
                  }`}
                >
                  {opt.id === "all" ? tText(t.allLanguages, user.language) : opt.native}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Level filter */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
              {(["all", "A1", "A2", "B1", "B2"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    levelFilter === lvl
                      ? "bg-white dark:bg-slate-800 text-[#1D4ED8] dark:text-sky-400 shadow-2xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  {lvl === "all" ? tText(t.allKinds, user.language) : lvl}
                </button>
              ))}
            </div>

            {/* Kind filter */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
              {(
                [
                  { id: "all" as const, label: tText(t.allKinds, user.language) },
                  { id: "word" as const, label: tText(t.wordsOnly, user.language) },
                  { id: "phrase" as const, label: tText(t.phrasesOnly, user.language) },
                ] as const
              ).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setKindFilter(k.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    kindFilter === k.id
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Smart Lookup Result Card */}
      {aiError && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200">
          {aiError}
        </div>
      )}

      {aiResult && (
        <section className="rounded-3xl bg-gradient-to-br from-amber-50/90 via-white to-blue-50/70 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 border-2 border-amber-300/90 dark:border-amber-600/60 p-6 shadow-soft space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tText(t.aiResultBadge, user.language)}</span>
                <span className="px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-700 font-mono-tabular">
                  {aiResult.level} Â· {aiResult.partOfSpeech}
                </span>
              </div>
              <h2 dir="ltr" className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                {aiResult.spanish}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleSpeak(aiResult.spanish)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition cursor-pointer ${
                speakingText === aiResult.spanish
                  ? "bg-[#1D4ED8] text-white"
                  : "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-600"
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>{tText(UI_STRINGS.vocabulary.listenWord, user.language)}</span>
            </button>
          </div>

          {/* 4-Language Translation Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div dir="ltr" className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700">
              <div className="text-[11px] font-extrabold text-[#1D4ED8] dark:text-sky-400">ESPAÃ‘OL</div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-1">
                {aiResult.translations.es}
              </p>
            </div>
            <div dir="rtl" className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700">
              <div className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©</div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-1">
                {aiResult.translations.ar}
              </p>
            </div>
            <div dir="ltr" className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700">
              <div className="text-[11px] font-extrabold text-violet-700 dark:text-violet-400">ENGLISH</div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-1">
                {aiResult.translations.en}
              </p>
            </div>
            <div dir="ltr" className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700">
              <div className="text-[11px] font-extrabold text-amber-700 dark:text-amber-400">FRANÃ‡AIS</div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-1">
                {aiResult.translations.fr}
              </p>
            </div>
          </div>

          {/* Examples */}
          {aiResult.examples?.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {tText(t.exampleLabel, user.language)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiResult.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-700 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p dir="ltr" className="text-sm font-bold text-slate-900 dark:text-white">
                        â€œ{ex.spanish}â€
                      </p>
                      <button
                        type="button"
                        onClick={() => handleSpeak(ex.spanish)}
                        className="p-1 text-slate-400 hover:text-[#1D4ED8] cursor-pointer shrink-0"
                        aria-label={ex.spanish}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {ex[user.language] || ex.es}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Synonyms & Usage Note */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-amber-200/60 dark:border-slate-700">
            {aiResult.synonyms?.length > 0 && (
              <div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  {tText(t.synonymsLabel, user.language)}
                </div>
                <div dir="ltr" className="flex flex-wrap gap-1.5">
                  {aiResult.synonyms.map((syn) => (
                    <button
                      key={syn}
                      type="button"
                      onClick={() => {
                        setQuery(syn);
                        void handleAiLookup(syn);
                      }}
                      className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-amber-400 cursor-pointer"
                    >
                      {syn}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {aiResult.note && (
              <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {tText(t.notesLabel, user.language)}:{" "}
                </span>
                {tText(aiResult.note, user.language)}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
        <span>
          {matches.length} {tText(t.entriesCount, user.language)}
        </span>
      </div>

      {/* Empty Local Match State */}
      {matches.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-amber-500 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            {tText(t.noLocalMatches, user.language)}
          </p>
          {query.trim().length >= 2 && (
            <button
              type="button"
              disabled={aiLoading}
              onClick={() => void handleAiLookup()}
              className="px-5 py-2.5 rounded-2xl bg-aulaviva-gradient text-white text-sm font-bold shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
              <span>{tText(t.aiLookupBtn, user.language)}</span>
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedMatches.map((entry) => {
              const isSpeaking = speakingText === entry.spanish;
              return (
                <article
                  key={entry.id}
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl p-5 shadow-soft flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                          <span className="px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-sky-300 font-mono-tabular">
                            {entry.level}
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                            {entry.pos}
                          </span>
                          {entry.domainTitle && (
                            <span className="text-slate-400 dark:text-slate-400 truncate max-w-[200px]">
                              Â· {tText(entry.domainTitle, user.language)}
                            </span>
                          )}
                        </div>
                        <h3
                          dir="ltr"
                          className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1.5"
                        >
                          {entry.spanish}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSpeak(entry.spanish)}
                        aria-label={entry.spanish}
                        className={`p-2 rounded-xl transition cursor-pointer shrink-0 ${
                          isSpeaking
                            ? "bg-[#1D4ED8] text-white"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-[#1D4ED8]"
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* 2x2 Quadrilingual Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div
                        dir="rtl"
                        className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/60 dark:border-emerald-800/40"
                      >
                        <span className="font-extrabold text-emerald-700 dark:text-emerald-400 block text-[10px]">
                          Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          {entry.translations.ar}
                        </span>
                      </div>

                      <div
                        dir="ltr"
                        className="p-2.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200/60 dark:border-blue-800/40"
                      >
                        <span className="font-extrabold text-[#1D4ED8] dark:text-sky-400 block text-[10px]">
                          ESPAÃ‘OL
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          {entry.translations.es}
                        </span>
                      </div>

                      <div
                        dir="ltr"
                        className="p-2.5 rounded-xl bg-violet-50/60 dark:bg-violet-950/25 border border-violet-200/60 dark:border-violet-800/40"
                      >
                        <span className="font-extrabold text-violet-700 dark:text-violet-400 block text-[10px]">
                          ENGLISH
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          {entry.translations.en}
                        </span>
                      </div>

                      <div
                        dir="ltr"
                        className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/60 dark:border-amber-800/40"
                      >
                        <span className="font-extrabold text-amber-700 dark:text-amber-400 block text-[10px]">
                          FRANÃ‡AIS
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          {entry.translations.fr}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Example or Usage Note */}
                  {(entry.example || entry.notes) && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 text-xs space-y-1">
                      {entry.example && (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <p dir="ltr" className="font-semibold text-slate-800 dark:text-slate-100">
                              â€œ{entry.example}â€
                            </p>
                            <button
                              type="button"
                              onClick={() => handleSpeak(entry.example!)}
                              className="p-1 text-slate-400 hover:text-[#1D4ED8] cursor-pointer shrink-0"
                              aria-label={entry.example}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {entry.exampleTranslations && (
                            <p className="text-slate-500 dark:text-slate-400">
                              {tText(entry.exampleTranslations, user.language)}
                            </p>
                          )}
                        </>
                      )}
                      {entry.notes && (
                        <p className="text-slate-500 dark:text-slate-400">
                          <span className="font-bold text-slate-700 dark:text-slate-200">
                            {tText(t.notesLabel, user.language)}:{" "}
                          </span>
                          {tText(entry.notes, user.language)}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {matches.length > visibleLimit && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + 48)}
                className="px-6 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-500 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 transition cursor-pointer"
              >
                + {Math.min(48, matches.length - visibleLimit)} / {matches.length}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

