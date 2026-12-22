import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Cloud,
  Flame,
  Headphones,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  Maximize2,
  Menu,
  Minimize2,
  Newspaper,
  Palette,
  ShieldCheck,
  Star,
  User,
  X,
} from "lucide-react";
import { UI_STRINGS, tText } from "../i18n";
import type { NavSection, UserProfile } from "../types";
import { BrandCrest } from "./BrandCrest";
import { applyDesignTheme, getDesignTheme, type DesignTheme } from "../utils/designTheme";

interface BottomTab {
  id: NavSection | "more";
  Icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  glow: string;
  label: { ar: string; es: string; en: string; fr: string };
}

const BOTTOM_TABS: BottomTab[] = [
  { id: "dashboard", Icon: Home, gradient: "from-[#49C8D4] to-[#008998]", glow: "rgba(0,137,152,.35)", label: { ar: "الرئيسية", es: "Inicio", en: "Home", fr: "Accueil" } },
  { id: "grammar", Icon: BookOpen, gradient: "from-[#83B3F7] to-[#396CE2]", glow: "rgba(57,108,226,.35)", label: { ar: "القواعد", es: "Gramática", en: "Grammar", fr: "Grammaire" } },
  { id: "reading", Icon: Newspaper, gradient: "from-[#BAA0F9] to-[#8349E4]", glow: "rgba(131,73,228,.35)", label: { ar: "قراءة", es: "Lectura", en: "Reading", fr: "Lecture" } },
  { id: "listening", Icon: Headphones, gradient: "from-[#FBB987] to-[#E37832]", glow: "rgba(227,120,50,.35)", label: { ar: "استماع", es: "Escucha", en: "Listening", fr: "Écoute" } },
  { id: "more", Icon: LayoutGrid, gradient: "from-[#76E19D] to-[#2E9D56]", glow: "rgba(46,157,86,.35)", label: { ar: "المزيد", es: "Más", en: "More", fr: "Plus" } },
];

interface TopNavProps {
  user: UserProfile;
  activeSection: NavSection;
  isTrialRestricted?: boolean;
  isAdmin?: boolean;
  pendingAccessCount?: number;
  onOpenAdminAccess?: () => void;
  onRequestUnlock?: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenProfileModal: () => void;
  onLogout: () => void;
}

interface SectionNavItem {
  id: NavSection;
  key: keyof typeof UI_STRINGS.nav;
  iconSrc?: string;
  imgScaleClass?: string;
}

const TOP_SECTION_ITEMS: SectionNavItem[] = [
  {
    id: "grammar",
    key: "grammar",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_h333k0h333k0h333_0dd5cd5f.jpg",
    imgScaleClass: "scale-[1.18]",
  },
  {
    id: "vocabulary",
    key: "vocabulary",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_h333k0h333k0h333__1__2b619c6f.jpg",
    imgScaleClass: "scale-[1.18]",
  },
  {
    id: "listening",
    key: "listening",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_h333k0h333k0h333__2__34405e11.jpg",
    imgScaleClass: "scale-[1.18]",
  },
  {
    id: "reading",
    key: "reading",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_h333k0h333k0h333__3__ace7eb15.jpg",
    imgScaleClass: "scale-[1.18]",
  },
  {
    id: "production",
    key: "production",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_4kq9b4kq9b4kq9b4_03e10415.jpg",
    imgScaleClass: "scale-[1.24]",
  },
  {
    id: "dictionary",
    key: "dictionary",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_4kq9b4kq9b4kq9b4__1__c9ccfbc0.jpg",
    imgScaleClass: "scale-[1.24]",
  },
  {
    id: "videos",
    key: "videos",
    iconSrc: "/assets/aistudio/Gemini_Generated_Image_4kq9b4kq9b4kq9b4__2__8fa14f35.jpg",
    imgScaleClass: "scale-[1.24]",
  },
];

const DRAWER_NAV_ITEMS: SectionNavItem[] = [
  { id: "dashboard", key: "dashboard" },
  ...TOP_SECTION_ITEMS,
];

export const TopNav: React.FC<TopNavProps> = ({
  user,
  activeSection,
  isTrialRestricted = false,
  isAdmin = false,
  pendingAccessCount = 0,
  onOpenAdminAccess,
  onRequestUnlock,
  onNavigate,
  onOpenProfileModal,
  onLogout,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [designTheme, setDesignTheme] = useState<DesignTheme>(() => getDesignTheme());


  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    syncFullscreen();
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser/iframe blocks fullscreen
    }
  };

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setDrawerOpen(false);
  };

  const fullscreenLabel = isFullscreen
    ? tText(UI_STRINGS.nav.exitFullscreen, user.language)
    : tText(UI_STRINGS.nav.enterFullscreen, user.language);

  const renderIconOnlyModules = () => (
    <nav aria-label="Sections navigation" className="flex items-center justify-center gap-1.5 sm:gap-2">
      {TOP_SECTION_ITEMS.map((item) => {
        const active = activeSection === item.id;
        const label = tText(UI_STRINGS.nav[item.key], user.language);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.id)}
            aria-label={label}
            title={label}
            className={`group relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
              active
                ? "ring-4 ring-[#38BDF8] dark:ring-sky-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 shadow-[0_5px_0_#0284C7] -translate-y-1 scale-110"
                : "border-2 border-white dark:border-slate-700/80 hover:-translate-y-0.5 hover:scale-105 shadow-[0_4px_0_#BFDBFE] dark:shadow-[0_4px_0_#020617]"
            }`}
          >
            <span className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-white flex items-center justify-center">
              <img
                src={item.iconSrc}
                alt=""
                draggable={false}
                className={`w-full h-full object-cover ${item.imgScaleClass || "scale-110"} select-none`}
              />
            </span>
            <span
              role="tooltip"
              className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 whitespace-nowrap px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold shadow-lg"
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#E0F2FE]/85 dark:bg-slate-900/90 backdrop-blur-lg rounded-b-[2rem] shadow-lip-sm transition-colors">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* Zone 1: Brand Crest + AulaViva Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect("dashboard")}
            className="flex items-center gap-2.5 text-start whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-xl"
          >
            <BrandCrest className="w-9 h-9" />
            <div className="leading-tight">
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                Aula<span className="text-aulaviva-gradient">Viva</span>
              </span>
              <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Español A1 – B2
              </span>
            </div>
          </button>

          {/* Zone 2 (Desktop): Top Icon-Only Section Bar with Hover Labels */}
          <div className="hidden xl:flex items-center justify-center">
            {renderIconOnlyModules()}
          </div>

          {/* Zone 3: XP/Streak + Fullscreen Toggle (Desktop) + User Profile Pill + Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="star-pill hidden sm:flex items-center gap-2.5 text-sm font-mono-tabular rounded-full px-4 py-1.5 whitespace-nowrap shrink-0">
              <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400">
                <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-bob" />
                {user.stats.streakDays}
              </span>
              <span aria-hidden="true" className="text-amber-300 dark:text-amber-700">·</span>
              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500 animate-bob" />
                {user.stats.xp} XP
              </span>
            </div>

            {isAdmin && onOpenAdminAccess && (
              <button
                type="button"
                onClick={onOpenAdminAccess}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200/80 dark:hover:bg-amber-900/70 border border-amber-300/80 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" />
                <span className="hidden sm:inline">{tText(UI_STRINGS.googleAccess.adminNavBtn, user.language)}</span>
                {pendingAccessCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-mono-tabular leading-none">
                    {pendingAccessCount}
                  </span>
                )}
              </button>
            )}

            {isTrialRestricted && onRequestUnlock && (
              <button
                type="button"
                onClick={onRequestUnlock}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-aulaviva-amber hover:brightness-105 text-slate-950 text-xs font-extrabold shadow-sm shadow-amber-500/20 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span>{tText(UI_STRINGS.trial.navUnlockPill, user.language)}</span>
              </button>
            )}

            {/* Desktop Fullscreen Toggle */}
            <button
              type="button"
              onClick={() => void handleToggleFullscreen()}
              aria-label={fullscreenLabel}
              title={fullscreenLabel}
              className="group relative hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-slate-800 hover:bg-blue-50/90 dark:hover:bg-slate-700 border border-blue-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-[#1D4ED8] dark:hover:text-blue-300 shadow-2xs transition-colors shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
              <span
                role="tooltip"
                className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 whitespace-nowrap px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold shadow-lg"
              >
                {fullscreenLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProfileModal}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 hover:bg-blue-50/80 dark:hover:bg-slate-700 border border-blue-200/80 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 shadow-2xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user.photoUrl ? (
                <img
                  src={user.photoUrl}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover shrink-0 border border-blue-200 dark:border-slate-600"
                />
              ) : (
                <User className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
              )}
              <span className="hidden min-[430px]:inline max-w-[96px] truncate">{user.name}</span>
              {user.isCloud && (
                <Cloud
                  className="w-3.5 h-3.5 text-emerald-500 shrink-0"
                  aria-label={tText(UI_STRINGS.profile.cloudSynced, user.language)}
                />
              )}
              <span className="px-1.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 font-mono-tabular text-[11px] font-bold text-[#1D4ED8] dark:text-blue-300">
                {user.level}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={tText(UI_STRINGS.profile.menuLabel, user.language)}
              className="p-2.5 rounded-full bg-aulaviva-gradient hover:opacity-95 text-white shadow-md shadow-blue-700/20 transition-all cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sub-bar at top for tablet/mobile screens (< xl) — Icon-Only Section Bar with Hover/Focus Labels */}
        <div className="topnav-subbar xl:hidden border-t border-blue-100/70 dark:border-slate-800/80 px-2 sm:px-3 py-1.5 flex items-center justify-center">
          {renderIconOnlyModules()}
        </div>
      </header>

      {/* Floating bottom navigation (mobile, Daftari theme only) */}
      <nav
        aria-label="Bottom navigation"
        className="daftari-only md:hidden fixed bottom-3 inset-x-3 z-40 rounded-[2rem] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-100 dark:border-slate-800 shadow-[0_12px_40px_rgba(6,66,62,0.18)] px-2 pt-2 pb-2.5"
      >
        <ul className="flex items-end justify-between">
          {BOTTOM_TABS.map((tab) => {
            const active = tab.id !== "more" && activeSection === tab.id;
            const label = tab.label[user.language];
            return (
              <li key={tab.id} className="flex-1 flex justify-center">
                <button
                  type="button"
                  onClick={() => (tab.id === "more" ? setDrawerOpen(true) : handleSelect(tab.id))}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className="flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`flex items-center justify-center rounded-[14px] transition-all duration-200 ${
                      active ? "w-12 h-12 -translate-y-1.5 bg-[#EEFAFE] dark:bg-slate-800" : "w-10 h-10"
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center rounded-xl bg-gradient-to-br ${tab.gradient} text-white ${
                        active ? "w-10 h-10" : "w-9 h-9"
                      }`}
                      style={{ boxShadow: `0 6px 12px ${tab.glow}` }}
                    >
                      <tab.Icon className="w-5 h-5" />
                    </span>
                  </span>
                  <span
                    className={`text-[11px] font-semibold leading-none ${
                      active ? "text-[#06423E] dark:text-white" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {label}
                  </span>
                  <span className={`h-[3px] w-4 rounded-full ${active ? "bg-[#008998]" : "bg-transparent"}`} />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs">
          <div
            className="flex-1"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="w-full max-w-sm bg-[#F8FAFC] dark:bg-[#0F172A] border-s border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col h-full overflow-y-auto">
            {/* Drawer Header */}
            <div className="bg-aulaviva-gradient p-5 flex items-center justify-between gap-3 text-white">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={tText(UI_STRINGS.profile.close, user.language)}
                className="w-9 h-9 rounded-2xl bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 min-w-0">
                <div className="text-end min-w-0">
                  <div className="text-sm font-bold text-white truncate">{user.name}</div>
                  {user.email && (
                    <div className="text-[11px] text-blue-100/90 truncate">{user.email}</div>
                  )}
                  <div className="text-xs font-mono-tabular text-blue-100">
                    {user.level} · {user.stats.xp} XP
                  </div>
                </div>
                {user.photoUrl ? (
                  <img
                    src={user.photoUrl}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-2xl object-cover border-2 border-white/40 shrink-0"
                  />
                ) : (
                  <BrandCrest className="w-11 h-11" />
                )}
              </div>
            </div>

            {/* Drawer Navigation Cards */}
            <div className="p-4 space-y-2.5 flex-1">
              {DRAWER_NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full p-3.5 rounded-2xl border text-start transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      active
                        ? "bg-blue-50 dark:bg-blue-950/60 border-[#1D4ED8] dark:border-sky-500 text-slate-900 dark:text-white shadow-soft"
                        : "bg-white dark:bg-slate-800 border-blue-100/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 hover:border-blue-300 dark:hover:border-sky-600"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">
                        {tText(UI_STRINGS.nav[item.key], user.language)}
                      </div>
                    </div>
                    {item.iconSrc ? (
                      <div className="w-10 h-10 rounded-2xl overflow-hidden bg-white border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0">
                        <img
                          src={item.iconSrc}
                          alt=""
                          draggable={false}
                          className={`w-full h-full object-cover ${item.imgScaleClass || "scale-110"}`}
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400 flex items-center justify-center shrink-0">
                        <Home className="w-5 h-5" />
                      </div>
                    )}
                  </button>
                );
              })}

              {isAdmin && onOpenAdminAccess && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAdminAccess();
                  }}
                  className="w-full p-3.5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 hover:border-amber-400 text-start transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-amber-900 dark:text-amber-200">
                      {tText(UI_STRINGS.googleAccess.adminNavBtn, user.language)}
                    </span>
                    {pendingAccessCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-mono-tabular font-bold">
                        {pendingAccessCount}
                      </span>
                    )}
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-900/60 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </button>
              )}

              {/* Profile / Configuration Settings Card */}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenProfileModal();
                }}
                className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-violet-600 text-start transition-all flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {tText(UI_STRINGS.profile.modalTitle, user.language)}
                </div>
                <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">
                  <User className="w-5 h-5" />
                </div>
              </button>
              <div className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {{ ar: "التصميم", es: "Diseño", en: "Design", fr: "Design" }[user.language]}
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#49C8D4] to-[#008998] flex items-center justify-center text-white shrink-0">
                    <Palette className="w-5 h-5" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2" role="radiogroup">
                  {(["classic", "daftari"] as const).map((th, idx) => (
                    <button
                      key={th}
                      type="button"
                      role="radio"
                      aria-checked={designTheme === th}
                      onClick={() => {
                        applyDesignTheme(th);
                        setDesignTheme(th);
                      }}
                      className={`py-2.5 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                        designTheme === th
                          ? "bg-[#0B7F83] border-[#0B7F83] text-white"
                          : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      Theme {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sign Out Footer */}
            <div className="p-4 border-t border-slate-200/80 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onLogout();
                }}
                className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 hover:border-rose-400 text-start transition-colors flex items-center justify-between gap-3 cursor-pointer"
              >
                <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
                  {tText(UI_STRINGS.profile.logout, user.language)}
                </span>
                <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0">
                  <LogOut className="w-5 h-5" />
                </div>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
