import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Download,
  Eye,
  Flame,
  FolderHeart,
  GraduationCap,
  Layers,
  Network,
  Search,
  Settings,
  Smartphone,
  Type,
  WifiOff,
  X,
} from 'lucide-react';
import { AtlasProvider, useAtlas } from './context/AtlasContext';
import { NeuralAtlasLogo } from './components/common/NeuralAtlasLogo';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { CommandPalette } from './components/common/CommandPalette';
import { ATLAS_CATALOG, getBoardsForAtlas } from './data/boards';
import { ExplorePage } from './pages/ExplorePage';
import { NavSection, TextScale, UiThemeId } from './types/knowledge';

const LearnPage = lazy(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const ResearchPage = lazy(() => import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage })));
const PathsPage = lazy(() => import('./pages/PathsPage').then((m) => ({ default: m.PathsPage })));
const LibraryPage = lazy(() => import('./pages/LibraryPage').then((m) => ({ default: m.LibraryPage })));

const THEME_OPTIONS: {
  id: UiThemeId;
  name: string;
  tag: string;
  desc: string;
  swatches: [string, string, string];
}[] = [
  {
    id: 'midnight',
    name: 'Obsidian Midnight',
    tag: 'Default',
    desc: 'Original deep slate & warm ivory editorial dark mode.',
    swatches: ['#0B0E14', '#141822', '#E05252'],
  },
  {
    id: 'sepia',
    name: 'Warm Paper (Sepia)',
    tag: 'Low Blue Light',
    desc: 'E-ink warm parchment & espresso ink — reduces eye glare & halation.',
    swatches: ['#F4EDE0', '#FAF5EB', '#92400E'],
  },
  {
    id: 'sage',
    name: 'Sage Calm',
    tag: 'Eye-Relief Green',
    desc: 'Soft botanical eucalyptus background for relaxed long study sessions.',
    swatches: ['#E9F0EA', '#F3F8F4', '#14532D'],
  },
  {
    id: 'twilight',
    name: 'Warm Twilight',
    tag: 'Soft Dark',
    desc: 'Warm mocha-charcoal dark mode with cream text — zero harsh blue/white.',
    swatches: ['#1B1815', '#27221D', '#D97706'],
  },
];

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  mobileLabel: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'explore', label: 'Explore', mobileLabel: 'Explore', subtitle: 'Investigation Board', icon: Network },
  { id: 'learn', label: 'Learn', mobileLabel: 'Learn', subtitle: 'Bottom-Up Puzzle', icon: GraduationCap },
  { id: 'research', label: 'Research', mobileLabel: 'Research', subtitle: 'Papers & Citations', icon: BookOpen },
  { id: 'paths', label: 'Paths', mobileLabel: 'Paths', subtitle: 'AI Investigation', icon: Compass },
  { id: 'library', label: 'My Library', mobileLabel: 'Library', subtitle: 'Saved & Progress', icon: FolderHeart },
];

const AtlasShell: React.FC = () => {
  const {
    activeAtlas,
    switchAtlas,
    activeNav,
    setActiveNav,
    solvedNodeIds,
    savedNodeIds,
    dailyQuest,
    toast,
    showToast,
    uiTheme,
    setUiTheme,
    textScale,
    setTextScale,
    reduceMotion,
    setReduceMotion,
    audienceDepth,
    setAudienceDepth,
  } = useAtlas();
  const [atlasMenuOpen, setAtlasMenuOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(display-mode: standalone)').matches ||
        Boolean((window.navigator as unknown as { standalone?: boolean }).standalone)
      : false,
  );
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const [swReady, setSwReady] = useState<boolean>(false);

  const atlasMenuRef = useRef<HTMLDivElement | null>(null);
  const totalXp = solvedNodeIds.length * 100 + dailyQuest.bonusXp;
  const currentAtlasDef = ATLAS_CATALOG.find((a) => a.id === activeAtlas) || ATLAS_CATALOG[0];

  // Support Android PWA shortcut deep links (?view=learn, ?view=research, etc.)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view') as NavSection | null;
    if (view && ['explore', 'learn', 'research', 'paths', 'library'].includes(view)) {
      setActiveNav(view);
    }
  }, [setActiveNav]);

  // Listen for native Android Chrome PWA install prompt + online/offline status + Service Worker readiness
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setInstallModalOpen(false);
      showToast('NeuraAtlas Installed!', 'Ready on your home screen for 100% offline learning.', 'success');
    };
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setSwReady(true))
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [showToast]);

  const handleNativeInstall = async () => {
    if (!deferredPrompt) {
      setInstallModalOpen(true);
      return;
    }
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    }
  };

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (atlasMenuRef.current && !atlasMenuRef.current.contains(e.target as Node)) {
        setAtlasMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setAtlasMenuOpen(false);
        setInstallModalOpen(false);
        setSettingsModalOpen(false);
        setPaletteOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#0B0E14] text-slate-100">
      {/* ================= TOP NAVIGATION HEADER ================= */}
      <header className="relative z-50 flex min-h-[52px] shrink-0 items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0D1017] px-2.5 pt-[env(safe-area-inset-top)] sm:px-5">
        {/* Bespoke Brand Identity + Scalable Atlas Dropdown */}
        <div className="flex min-w-0 shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveNav('explore')}
            className="group flex shrink-0 items-center gap-2 text-left"
          >
            <NeuralAtlasLogo className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <div className="hidden lg:block">
              <div className="font-serif text-[16px] font-semibold leading-none tracking-tight text-[#F3EFE8]">
                NeuraAtlas
              </div>
              <div className="mt-0.5 text-[9.5px] font-medium tracking-wide text-slate-400">
                by Charith J De Silva
              </div>
            </div>
          </button>

          <span className="hidden text-white/20 sm:inline">/</span>

          {/* Scalable Atlas Dropdown Selector (supports unlimited Atlases cleanly) */}
          <div ref={atlasMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setAtlasMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#141822] px-2.5 py-1.5 text-xs font-semibold text-[#F2EDE5] transition hover:border-amber-300/40 hover:bg-[#1A1F2D]"
              title="Switch Knowledge Atlas"
            >
              <Layers className="h-3.5 w-3.5 text-amber-300" />
              <span className="max-w-[132px] truncate sm:max-w-[165px]">{currentAtlasDef.shortName}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                  atlasMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {atlasMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="absolute top-full left-0 z-50 mt-2 w-[min(92vw,340px)] overflow-hidden rounded-xl border border-white/15 bg-[#121621] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.88)]"
                >
                  <div className="px-2.5 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-widest text-slate-400">
                    Select Knowledge Atlas ({ATLAS_CATALOG.length})
                  </div>
                  <div className="max-h-[65dvh] space-y-1 overflow-y-auto">
                    {ATLAS_CATALOG.map((atlas) => {
                      const active = atlas.id === activeAtlas;
                      const boardCount = getBoardsForAtlas(atlas.id).length;
                      return (
                        <button
                          key={atlas.id}
                          type="button"
                          onClick={() => {
                            switchAtlas(atlas.id);
                            setAtlasMenuOpen(false);
                          }}
                          className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition ${
                            active
                              ? 'bg-amber-400/15 text-white ring-1 ring-amber-300/40'
                              : 'text-slate-300 hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-bold text-[#F5F1EA]">{atlas.name}</span>
                              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                                {boardCount} {boardCount === 1 ? 'board' : 'boards'}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[10.5px] leading-snug text-slate-400">
                              {atlas.tagline}
                            </p>
                          </div>
                          {active && <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Five Primary Navigation Areas — Desktop/Tablet Top Bar (Mobile uses ergonomic Bottom Tab Bar!) */}
        <nav className="hidden min-w-0 items-center gap-0.5 overflow-x-auto rounded-lg border border-white/[0.07] bg-[#0A0C12] p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3.5 sm:text-xs ${
                  active ? 'text-[#F6F2EB]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-md border border-white/15 bg-[#1B202C]"
                  />
                )}
                <Icon className={`relative z-10 h-3.5 w-3.5 shrink-0 ${active ? 'text-[#E05252]' : ''}`} />
                <span className="relative z-10">{item.label}</span>
                {item.id === 'library' && savedNodeIds.length > 0 && (
                  <span className="relative z-10 hidden rounded bg-white/10 px-1.5 font-mono text-[9px] text-slate-300 lg:inline">
                    {savedNodeIds.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Status: Offline Indicator + Install Android App + Streak/XP */}
        <div className="flex shrink-0 items-center gap-1.5">
          {isOffline && (
            <span
              className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2 py-1 font-mono text-[10px] font-bold text-amber-200"
              title="Working offline from local device cache"
            >
              <WifiOff className="h-3 w-3" />
              <span className="hidden sm:inline">Offline</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-[#151821] px-2 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:border-amber-200/35 hover:bg-[#1B1F2B] sm:px-2.5"
            title="Quick Jump across all Atlases, Stories, Concepts & Themes (⌘K / Ctrl+K)"
            aria-label="Quick Jump"
          >
            <Search className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden xl:inline font-mono text-[10px] text-slate-400">⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsModalOpen(true)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-[#151821] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:border-amber-200/35 hover:bg-[#1B1F2B]"
            title="Eye-Comfort Themes & Display Settings"
            aria-label="Settings"
          >
            <Settings className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden lg:inline">Settings</span>
          </button>

          <button
            type="button"
            onClick={() => setInstallModalOpen(true)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
              deferredPrompt
                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                : 'border-white/10 bg-[#151821] text-slate-200 hover:border-amber-200/35 hover:bg-[#1B1F2B]'
            }`}
            title="Install NeuraAtlas as an Offline Android / Mobile App & Credits"
          >
            {isInstalled ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            ) : deferredPrompt ? (
              <Download className="h-3.5 w-3.5 text-emerald-300" />
            ) : (
              <Smartphone className="h-3.5 w-3.5 text-amber-300" />
            )}
            <span className="hidden sm:inline">{isInstalled ? 'Offline App' : 'Install App'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveNav('learn')}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-amber-200/15 bg-[#151821] px-2.5 py-1.5 text-xs font-medium text-[#EAE4D8] transition hover:border-amber-200/35 hover:bg-[#1B1F2B] xl:flex"
            title="Open Daily Concept Quest & Study Timer"
          >
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono text-[11px] font-semibold text-amber-200">
              Day {dailyQuest.activeDay}
            </span>
            <span className="text-white/20">|</span>
            <span className="font-mono text-[11px] text-slate-300">{totalXp} XP</span>
          </button>
        </div>
      </header>

      {/* ================= MAIN WORKSPACE AREA ================= */}
      <main className="relative min-h-0 flex-1 overflow-hidden">
        <div key={activeNav} className="h-full w-full">
          {activeNav === 'explore' ? (
            <ExplorePage />
          ) : (
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center bg-[#0B0E14] text-xs font-medium text-slate-400">
                  Loading workspace...
                </div>
              }
            >
              {activeNav === 'learn' && <LearnPage />}
              {activeNav === 'research' && <ResearchPage />}
              {activeNav === 'paths' && <PathsPage />}
              {activeNav === 'library' && <LibraryPage />}
            </Suspense>
          )}
        </div>
      </main>

      {/* ================= MOBILE BOTTOM NAVIGATION BAR (< md) ================= */}
      <nav
        aria-label="Mobile Navigation"
        className="z-40 flex shrink-0 items-center justify-around border-t border-white/10 bg-[#0D1017] px-1 pt-1 pb-[max(0.35rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={`mob-${item.id}`}
              type="button"
              onClick={() => setActiveNav(item.id)}
              className={`relative flex min-w-[56px] flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-1 text-[10px] font-semibold transition ${
                active ? 'text-[#F6F2EB]' : 'text-slate-400'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-[#E05252]' : 'text-slate-400'}`} />
              <span>{item.mobileLabel}</span>
              {active && <span className="h-0.5 w-5 rounded-full bg-[#E05252]" />}
            </button>
          );
        })}
      </nav>

      {/* ================= GLOBAL COMMAND PALETTE (⌘K / Ctrl+K) ================= */}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      {/* ================= EYE-COMFORT & DISPLAY SETTINGS MODAL ================= */}
      {settingsModalOpen && (
        <div
          onClick={() => setSettingsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#121622] p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30">
                  <Eye className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#F5F1EA]">
                    Display &amp; Eye-Comfort Settings
                  </h2>
                  <p className="text-xs text-slate-400">
                    Choose a gentle color palette, text size, and motion comfort level.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettingsModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close settings"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 1. Color Theme Grid */}
            <div className="mt-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Color Theme
              </div>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {THEME_OPTIONS.map((t) => {
                  const active = uiTheme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setUiTheme(t.id);
                        showToast(`Theme: ${t.name}`, t.desc, 'accent');
                      }}
                      className={`flex flex-col rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-amber-400/60 bg-amber-400/10 ring-1 ring-amber-400/40'
                          : 'border-white/10 bg-[#0C1018] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {t.swatches.map((hex, i) => (
                            <span
                              key={`${t.id}-sw-${i}`}
                              className="h-4 w-4 rounded-full border border-black/25 shadow-sm"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-200">
                          {active ? 'Active' : t.tag}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#F5F1EA]">{t.name}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-amber-300" />}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{t.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Reading Text Size */}
            <div className="mt-5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <Type className="h-3.5 w-3.5 text-amber-300" />
                <span>Reading Text Size</span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'standard', label: 'Standard', sub: '100%' },
                    { id: 'comfortable', label: 'Comfortable', sub: '107%' },
                    { id: 'large', label: 'Large', sub: '114%' },
                  ] as { id: TextScale; label: string; sub: string }[]
                ).map((opt) => {
                  const active = textScale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTextScale(opt.id)}
                      className={`rounded-xl border px-3 py-2 text-center transition ${
                        active
                          ? 'border-amber-400/60 bg-amber-400/15 font-bold text-amber-100'
                          : 'border-white/10 bg-[#0C1018] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="font-mono text-[10px] text-slate-400">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Motion & Explanation Depth */}
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => setReduceMotion(!reduceMotion)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0C1018] px-3.5 py-2.5 text-left transition hover:border-white/20"
              >
                <div>
                  <div className="text-xs font-semibold text-[#F5F1EA]">
                    Reduce Motion &amp; Pulse Animations
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Pauses animated threads and visual pulses for calmer focus.
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    reduceMotion
                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                      : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {reduceMotion ? 'ON' : 'OFF'}
                </span>
              </button>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0C1018] px-3.5 py-2.5">
                <div>
                  <div className="text-xs font-semibold text-[#F5F1EA]">Explanation Depth</div>
                  <div className="text-[11px] text-slate-400">Default style across cards &amp; lessons.</div>
                </div>
                <div className="flex gap-1 rounded-lg bg-[#0A0D14] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setAudienceDepth('beginner')}
                    className={`rounded-md px-2.5 py-1 font-semibold transition ${
                      audienceDepth === 'beginner'
                        ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Beginner
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudienceDepth('technical')}
                    className={`rounded-md px-2.5 py-1 font-semibold transition ${
                      audienceDepth === 'technical'
                        ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Technical
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
              <span>NeuraAtlas · Created by Charith J De Silva</span>
              <button
                type="button"
                onClick={() => setSettingsModalOpen(false)}
                className="rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-violet-500"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ================= INSTALL ANDROID APP & ABOUT MODAL ================= */}
      <AnimatePresence>
        {installModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInstallModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#121622] p-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <NeuralAtlasLogo className="h-11 w-11 shrink-0" />
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#F5F1EA]">NeuraAtlas Mobile App</h2>
                    <p className="text-xs font-medium text-amber-200/90">
                      Created by Charith J De Silva
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setInstallModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Offline Readiness Status */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{swReady ? 'Offline Cache Active & Ready' : 'Offline-First Android PWA'}</span>
                </div>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase text-emerald-200">
                  {isOffline ? 'Offline' : '100% Local'}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                All 8 Knowledge Atlases, KaTeX math formulas, interactive canvas labs, Story Mode audio, and your saved progress live locally on your device—so NeuraAtlas runs smoothly on Android with zero internet connection.
              </p>

              {/* Native 1-Tap Android Install Button when browser exposes beforeinstallprompt */}
              {deferredPrompt && !isInstalled && (
                <button
                  type="button"
                  onClick={handleNativeInstall}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  <Download className="h-4 w-4" />
                  Install NeuraAtlas on This Device
                </button>
              )}

              {/* Clear Android Chrome & iOS Safari Install Guide */}
              <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#0B0F18] p-3.5 text-xs text-slate-300">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  How to Install on Android (Works Offline)
                </div>
                <ol className="list-decimal space-y-1.5 pl-4 text-[11.5px] leading-relaxed text-slate-300">
                  <li>
                    Open NeuraAtlas in <strong className="text-white">Google Chrome on Android</strong>.
                  </li>
                  <li>
                    Tap the <strong className="text-white">⋮ menu</strong> (top-right) and select{' '}
                    <strong className="text-emerald-300">Install app</strong> or{' '}
                    <strong className="text-emerald-300">Add to Home screen</strong>.
                  </li>
                  <li>
                    Launch NeuraAtlas from your Android app drawer—it opens fullscreen and works{' '}
                    <strong className="text-white">100% offline</strong> (turn on Airplane Mode to test!).
                  </li>
                </ol>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
                <span>NeuraAtlas · Created by Charith J De Silva</span>
                <button
                  type="button"
                  onClick={() => setInstallModalOpen(false)}
                  className="rounded-lg bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/15"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FLOATING TACTILE TOAST NOTIFICATION ================= */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed bottom-[106px] left-3 right-3 z-50 sm:right-auto sm:bottom-[92px] sm:left-4"
          >
            <div
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 shadow-2xl backdrop-blur-xl sm:px-4 ${
                toast.tone === 'success'
                  ? 'border-emerald-500/35 bg-[#101C18]/95 text-emerald-100'
                  : toast.tone === 'evidence'
                    ? 'border-rose-500/35 bg-[#1E1316]/95 text-rose-100'
                    : 'border-white/15 bg-[#141822]/95 text-slate-100'
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  toast.tone === 'success'
                    ? 'bg-emerald-400'
                    : toast.tone === 'evidence'
                      ? 'bg-rose-400'
                      : 'bg-amber-300'
                }`}
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">{toast.title}</div>
                {toast.subtitle && <div className="line-clamp-2 text-[11px] opacity-80">{toast.subtitle}</div>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const App: React.FC = () => (
  <ErrorBoundary>
    <AtlasProvider>
      <AtlasShell />
      <Analytics />
    </AtlasProvider>
  </ErrorBoundary>
);

export default App;
