import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Filter,
  Flag,
  GitBranch,
  GraduationCap,
  Layers,
  List,
  Maximize2,
  Network,
  Pin,
  RotateCcw,
  Search,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { GraphCanvasHandle, KnowledgeGraphCanvas } from '../components/graph/KnowledgeGraphCanvas';
import { DetectiveBoardCanvas } from '../components/graph/DetectiveBoardCanvas';
import { NodeInvestigationPanel } from '../components/panels/NodeInvestigationPanel';
import { EdgeEvidencePanel } from '../components/panels/EdgeEvidencePanel';
import { TimelineBar } from '../components/explore/TimelineBar';
import { ALL_EDGES, ALL_NODES, getNeighborIds, NODE_MAP } from '../data/knowledgeGraph';
import { CATEGORY_CONFIG, DOMAINS } from '../data/metadata';
import { ATLAS_CATALOG, getAllNodeIdsForAtlas, getBoardById, getBoardsForAtlas } from '../data/boards';
import { LayoutMode, NodeCategory } from '../types/knowledge';

const CATEGORY_ORDER: NodeCategory[] = [
  'field',
  'subfield',
  'concept',
  'algorithm',
  'architecture',
  'model',
  'paper',
  'researcher',
  'dataset',
  'application',
];

export const ExplorePage: React.FC = () => {
  const {
    activeAtlas,
    activeBoardId,
    switchAtlas,
    openBoard,
    visualMode,
    setVisualMode,
    layoutMode,
    setLayoutMode,
    puzzleFogMode,
    setPuzzleFogMode,
    hideUnrelated,
    setHideUnrelated,
    visibleNodeIds,
    selectedNodeId,
    selectedEdgeId,
    tracedPath,
    clearTracedPath,
    startGuidedFocus,
    exitGuidedFocus,
    activeCategories,
    toggleCategory,
    resetCategories,
    activeDomain,
    setActiveDomain,
    searchQuery,
    setSearchQuery,
    historyStack,
    breadcrumbTrail,
    goBack,
    selectNode,
    selectEdge,
    expandNode,
    resetBoard,
    revealAllNodes,
    saveSnapshot,
    solvedNodeIds,
  } = useAtlas();

  const canvasRef = useRef<GraphCanvasHandle | null>(null);

  // Track effective CSS viewport width (updates live whenever the user zooms the browser!)
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Docked left sidebar when plenty of room (>= 1240px); slide-over drawer when zoomed in / narrower
  const isLeftOverlay = viewportWidth < 1240;
  // Docked right panel when >= 920px; slide-over / bottom drawer when zoomed in deeply
  const isRightOverlay = viewportWidth < 920;

  const [leftOpen, setLeftOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1240 : true,
  );
  const [mobileListMode, setMobileListMode] = useState<boolean>(false);
  const [snapshotModalOpen, setSnapshotModalOpen] = useState<boolean>(false);
  const [snapshotName, setSnapshotName] = useState<string>('');
  const [snapshotNote, setSnapshotNote] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState<boolean>(false);
  const [boardMenuOpen, setBoardMenuOpen] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const boardMenuRef = useRef<HTMLDivElement | null>(null);

  // Resizable Right Investigation Panel width (drag left edge OR click Wide toggle for wide KaTeX equations!)
  const [rightPanelWidth, setRightPanelWidth] = useState<number>(430);
  const [isResizingRight, setIsResizingRight] = useState<boolean>(false);

  const atlasBoards = useMemo(() => getBoardsForAtlas(activeAtlas), [activeAtlas]);
  const atlasAllNodeIds = useMemo(() => getAllNodeIdsForAtlas(activeAtlas, ALL_NODES), [activeAtlas]);
  const atlasSolvedCount = useMemo(
    () => atlasAllNodeIds.filter((id) => solvedNodeIds.includes(id)).length,
    [atlasAllNodeIds, solvedNodeIds],
  );
  const currentBoard = getBoardById(activeBoardId) || atlasBoards[0];
  const defaultOverviewBoard = ATLAS_CATALOG.find((a) => a.id === activeAtlas)?.defaultBoardId;

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (boardMenuRef.current && !boardMenuRef.current.contains(e.target as Node)) {
        setBoardMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBoardMenuOpen(false);
        setShortcutsOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((v) => !v);
      } else if (e.key.toLowerCase() === 'c') {
        setVisualMode(visualMode === 'detective' ? 'investigation' : 'detective');
      } else if (e.key.toLowerCase() === 'f') {
        canvasRef.current?.fitView();
      } else if (tracedPath && tracedPath.nodeIds.length > 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const ids = tracedPath.nodeIds;
        const cur = selectedNodeId ? ids.indexOf(selectedNodeId) : tracedPath.recommendedStartIndex;
        const nextIdx = Math.max(0, Math.min(ids.length - 1, (cur >= 0 ? cur : 0) + (e.key === 'ArrowRight' ? 1 : -1)));
        const nextId = ids[nextIdx];
        if (nextId) {
          selectNode(nextId);
          window.setTimeout(() => canvasRef.current?.centerOnNode(nextId), 60);
        }
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [visualMode, setVisualMode, tracedPath, selectedNodeId, selectNode]);

  const startResizeRightPanel = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsResizingRight(true);
    const startX = e.clientX;
    const startW = rightPanelWidth;
    const maxW = Math.min(780, Math.floor(window.innerWidth * 0.66));

    const onMove = (ev: PointerEvent) => {
      const next = Math.max(340, Math.min(maxW, startW + (startX - ev.clientX)));
      setRightPanelWidth(next);
    };
    const onUp = () => {
      setIsResizingRight(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const isWidePanel = rightPanelWidth >= 560;
  const toggleWidePanel = () => {
    const maxW = Math.min(640, Math.floor(window.innerWidth * 0.56));
    setRightPanelWidth(isWidePanel ? 430 : Math.max(580, maxW));
  };

  // When viewport shrinks (e.g., user zooms browser in), auto-collapse docked left bar so canvas never gets crushed
  const prevIsLeftOverlayRef = useRef(isLeftOverlay);
  useEffect(() => {
    if (!prevIsLeftOverlayRef.current && isLeftOverlay) {
      setLeftOpen(false);
    }
    prevIsLeftOverlayRef.current = isLeftOverlay;
  }, [isLeftOverlay]);

  const hasDetailPanel = Boolean(selectedNodeId || selectedEdgeId);

  // Compute actual available center toolbar width so buttons NEVER overlap or wrap awkwardly
  // even on medium desktop windows (920–1240px) or when the user drags the right panel wide!
  const dockedLeftWidth = leftOpen && !isLeftOverlay ? 256 : 0;
  const dockedRightWidth = hasDetailPanel && !isRightOverlay ? rightPanelWidth : 0;
  const centerBarWidth = Math.max(300, viewportWidth - dockedLeftWidth - dockedRightWidth);
  const isCompactToolbar = centerBarWidth < 720;
  const isUltraCompactToolbar = centerBarWidth < 460;

  // Instant search across the ENTIRE knowledge base (even unexpanded nodes!)
  const globalSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_NODES.filter((n) =>
      `${n.label} ${n.tagline} ${n.category} ${n.year}`.toLowerCase().includes(q),
    ).slice(0, 7);
  }, [searchQuery]);

  const handleSaveSnapshot = (e: React.FormEvent) => {
    e.preventDefault();
    saveSnapshot(snapshotName || `Case Board (${visibleNodeIds.length} nodes)`, snapshotNote);
    setSnapshotName('');
    setSnapshotNote('');
    setSnapshotModalOpen(false);
  };

  const toggleLeftSidebar = () => {
    setLeftOpen((prev) => {
      const next = !prev;
      // On narrow/zoomed viewports, close right panel when opening left drawer so it's crystal clear
      if (next && isRightOverlay && hasDetailPanel) {
        selectNode(null);
        selectEdge(null);
      }
      return next;
    });
  };

  return (
    <div className="relative flex h-full min-h-0 w-full flex-col overflow-hidden">
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Dim backdrop when left sidebar opens as an overlay drawer (e.g., when browser is zoomed in!) */}
        {leftOpen && isLeftOverlay && (
          <div
            onClick={() => setLeftOpen(false)}
            className={`${viewportWidth < 700 ? 'fixed' : 'absolute'} inset-0 z-40 bg-black/55 backdrop-blur-[2px]`}
          />
        )}

        {/* ================= LEFT EXPLORATION & FILTER SIDEBAR ================= */}
        <AnimatePresence initial={false}>
          {leftOpen && (
            <motion.aside
              initial={isLeftOverlay ? { x: -272, opacity: 0.5 } : { width: 0, opacity: 0 }}
              animate={isLeftOverlay ? { x: 0, opacity: 1 } : { width: 256, opacity: 1 }}
              exit={isLeftOverlay ? { x: -272, opacity: 0 } : { width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex h-full min-h-0 shrink-0 flex-col overflow-hidden border-r border-white/10 bg-[#0F141F] ${
                isLeftOverlay
                  ? `${viewportWidth < 700 ? 'fixed' : 'absolute'} inset-y-0 left-0 z-50 w-[272px] max-w-[85vw] shadow-2xl`
                  : 'z-20'
              }`}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Filter className="h-3.5 w-3.5 text-violet-400" />
                  <span>Exploration</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLeftOpen(false)}
                  className="rounded-md p-1 text-slate-400 hover:bg-white/5 hover:text-white"
                  title="Collapse sidebar"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Guaranteed independent smooth scroll at every browser zoom level */}
              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3.5 py-3.5">
                {/* Dedicated Boards inside Current Atlas */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Boards in This Atlas ({atlasBoards.length})
                    </span>
                  </div>
                  <div className="mt-2 space-y-1">
                    {atlasBoards.map((board) => {
                      const active = board.id === activeBoardId;
                      return (
                        <button
                          key={board.id}
                          type="button"
                          onClick={() => openBoard(board.id)}
                          className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                            active
                              ? 'bg-amber-400/15 font-semibold text-amber-200 ring-1 ring-amber-400/35'
                              : 'bg-white/[0.02] text-slate-300 hover:bg-white/[0.07]'
                          }`}
                        >
                          <span className="truncate">{board.shortName}</span>
                          <span className="shrink-0 font-mono text-[9px] uppercase text-slate-400">
                            {board.level === 'Overview' ? 'Main' : board.level.slice(0, 3)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Visual Mode Switcher: Detective Corkboard vs Dark Web vs Academic */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Visual Board Mode
                    </span>
                    {visualMode === 'detective' && (
                      <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-rose-300">
                        RED STRING
                      </span>
                    )}
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => setVisualMode('detective')}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                        visualMode === 'detective'
                          ? 'bg-gradient-to-r from-rose-600/30 to-amber-600/20 text-amber-100 ring-1 ring-rose-400/60 shadow-red-glow'
                          : 'bg-[#090C13] text-slate-300 ring-1 ring-white/5 hover:ring-rose-400/40'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Pin className="h-3.5 w-3.5 text-rose-400" />
                        Detective Corkboard
                      </span>
                      <span className="font-mono text-[9px] uppercase text-amber-300/90">
                        {visualMode === 'detective' ? 'Active' : 'Enable'}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#090C13] p-1 ring-1 ring-white/5">
                      <button
                        type="button"
                        onClick={() => setVisualMode('investigation')}
                        className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                          visualMode === 'investigation'
                            ? 'bg-violet-600/25 text-violet-200 ring-1 ring-violet-400/45'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Compass className="h-3.5 w-3.5" />
                        Dark Web
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisualMode('academic')}
                        className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                          visualMode === 'academic'
                            ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-500/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <GraduationCap className="h-3.5 w-3.5" />
                        Academic
                      </button>
                    </div>
                  </div>
                </div>

                {/* Graph Layout Switcher */}
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Board Layout
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-[#090C13] p-1 ring-1 ring-white/5">
                    {(
                      [
                        { id: 'cose', label: 'Web' },
                        { id: 'breadthfirst', label: 'Tree' },
                        { id: 'concentric', label: 'Layers' },
                      ] as { id: LayoutMode; label: string }[]
                    ).map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setLayoutMode(l.id)}
                        className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
                          layoutMode === l.id
                            ? 'bg-violet-600/30 text-violet-200 ring-1 ring-violet-400/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom-Up Puzzle Fog Mode toggle */}
                <div className="rounded-xl border border-violet-500/20 bg-violet-500/[0.06] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                      <span className="text-xs font-bold text-violet-100">Puzzle Fog Mode</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPuzzleFogMode(!puzzleFogMode)}
                      className={`relative h-5 w-9 shrink-0 rounded-full transition ${
                        puzzleFogMode ? 'bg-violet-500' : 'bg-slate-700'
                      }`}
                      aria-label="Toggle Puzzle Fog Mode"
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                          puzzleFogMode ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-slate-400">
                    Locks advanced concepts until you solve their prerequisites ({atlasSolvedCount}/{atlasAllNodeIds.length} solved).
                  </p>
                </div>

                {/* Domain Filter */}
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Domain Subgraph
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveDomain('all')}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        activeDomain === 'all'
                          ? 'bg-violet-600 text-white'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      All Domains
                    </button>
                    {DOMAINS.map((dom) => (
                      <button
                        key={dom.id}
                        type="button"
                        onClick={() => setActiveDomain(dom.id)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          activeDomain === dom.id
                            ? 'bg-violet-600 text-white'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {dom.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Node Type Filters */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Node Types
                    </span>
                    <button
                      type="button"
                      onClick={resetCategories}
                      className="text-[10px] font-semibold text-violet-300 hover:underline"
                    >
                      All
                    </button>
                  </div>
                  <div className="mt-2 space-y-1">
                    {CATEGORY_ORDER.map((catId) => {
                      const cfg = CATEGORY_CONFIG[catId];
                      const enabled = activeCategories.includes(catId);
                      const countOnBoard = visibleNodeIds.filter((id) => NODE_MAP[id]?.category === catId).length;
                      return (
                        <button
                          key={catId}
                          type="button"
                          onClick={() => toggleCategory(catId)}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                            enabled
                              ? 'bg-white/[0.04] text-slate-200 hover:bg-white/[0.08]'
                              : 'text-slate-600 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: enabled ? cfg.color : '#334155' }}
                            />
                            <span>{cfg.plural}</span>
                          </div>
                          <span className="font-mono text-[10px] text-slate-500">{countOnBoard}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Board Presets */}
                <div className="space-y-2 border-t border-white/10 pt-3 pb-2">
                  <button
                    type="button"
                    onClick={revealAllNodes}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                  >
                    <Network className="h-3.5 w-3.5 text-violet-400" />
                    Reveal All {atlasAllNodeIds.length} Nodes
                  </button>
                  <button
                    type="button"
                    onClick={resetBoard}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-400 transition hover:bg-white/10 hover:text-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Starter Board
                  </button>
                  <div className="pt-2 text-center font-mono text-[9.5px] tracking-wide text-slate-500">
                    Created by Charith J De Silva
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ================= CENTER INTERACTIVE BOARD COLUMN ================= */}
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {/* Dedicated Non-Overlapping Board Action Strip (adapts to actual center column width at every zoom & panel size!) */}
          <div className="z-40 flex shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-white/10 bg-[#0D111A] px-2.5 py-2 sm:gap-2">
            {/* Left controls: Filters Toggle + Back History + Board Switcher */}
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLeftSidebar}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
                  !isCompactToolbar ? 'px-2.5' : ''
                } ${
                  leftOpen
                    ? 'border-violet-400/50 bg-violet-600/20 text-violet-100'
                    : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-violet-400/40'
                }`}
                title={leftOpen ? 'Hide Exploration Sidebar' : 'Open Exploration & Filters Sidebar'}
                aria-label="Filters"
              >
                <Filter className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                {!isCompactToolbar && <span>Filters</span>}
              </button>

              {!isCompactToolbar && (
                <button
                  type="button"
                  onClick={goBack}
                  disabled={historyStack.length === 0}
                  className={`flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold transition ${
                    historyStack.length > 0
                      ? 'text-slate-100 hover:border-violet-400/40'
                      : 'cursor-not-allowed text-slate-500 opacity-50'
                  }`}
                  title="Return to previous exploration state"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {centerBarWidth >= 860 && <span>Back</span>}
                </button>
              )}

              {/* Current Board Switcher Dropdown (jump cleanly between Overview & Deep-Dive Boards!) */}
              <div ref={boardMenuRef} className="relative min-w-0 shrink-0">
                <button
                  type="button"
                  onClick={() => setBoardMenuOpen((v) => !v)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-300/25 bg-amber-400/[0.07] py-1.5 text-xs font-semibold text-amber-100 transition hover:border-amber-300/50 hover:bg-amber-400/[0.12] ${
                    isCompactToolbar ? 'px-2' : 'px-2.5'
                  }`}
                  title="Switch Board inside this Atlas"
                >
                  <Layers className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span
                    className={`truncate ${
                      isUltraCompactToolbar
                        ? 'max-w-[108px]'
                        : isCompactToolbar
                          ? 'max-w-[138px]'
                          : 'max-w-[175px]'
                    }`}
                  >
                    {currentBoard?.shortName || 'Overview Board'}
                  </span>
                  <ChevronDown className={`h-3 w-3 shrink-0 text-amber-300/80 transition ${boardMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {boardMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="fixed top-[106px] right-3 left-3 z-50 overflow-hidden rounded-xl border border-white/15 bg-[#121621] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.88)] sm:absolute sm:top-full sm:right-auto sm:left-0 sm:mt-1.5 sm:w-80"
                    >
                      <div className="px-2.5 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-widest text-slate-400">
                        Boards in {ATLAS_CATALOG.find((a) => a.id === activeAtlas)?.shortName}
                      </div>
                      <div className="max-h-72 space-y-1 overflow-y-auto">
                        {atlasBoards.map((board) => {
                          const active = board.id === activeBoardId;
                          return (
                            <button
                              key={board.id}
                              type="button"
                              onClick={() => {
                                openBoard(board.id);
                                setBoardMenuOpen(false);
                              }}
                              className={`w-full rounded-lg px-2.5 py-2 text-left transition ${
                                active
                                  ? 'bg-amber-400/15 text-white ring-1 ring-amber-300/35'
                                  : 'text-slate-300 hover:bg-white/[0.06]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#F5F1EA]">{board.shortName}</span>
                                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-amber-200">
                                  {board.level}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-slate-400">
                                {board.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {defaultOverviewBoard && activeBoardId !== defaultOverviewBoard && centerBarWidth >= 920 && (
                <button
                  type="button"
                  onClick={() => openBoard(defaultOverviewBoard)}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Return to Atlas Overview Board"
                >
                  ← Overview
                </button>
              )}
            </div>

            {/* Global Concept & Paper Search (full-width row 2 whenever center column is compact, inline flex-1 when wide) */}
            <div
              className={
                isCompactToolbar
                  ? 'relative order-last w-full'
                  : 'relative min-w-[155px] max-w-[240px] flex-1'
              }
            >
              <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#090C13] px-2.5 py-1.5 focus-within:border-violet-400/60">
                <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    activeAtlas === 'image-processing'
                      ? 'Search image, video & animation...'
                      : activeAtlas === 'gpu-compute'
                        ? 'Search GPU, CUDA & hardware...'
                        : activeAtlas === 'nlp-audio'
                          ? 'Search NLP, speech & audio...'
                          : activeAtlas === 'xr-spatial'
                            ? 'Search VR, AR, SLAM & optics...'
                            : activeAtlas === 'dsa-core'
                              ? 'Search Big-O, trees, graphs & DP...'
                              : activeAtlas === 'bi-analytics'
                                ? 'Search SQL, Star Schema, OLAP, KPIs & BI...'
                                : activeAtlas === 'unified'
                                  ? 'Search all concepts...'
                                  : 'Search AI & ML concepts...'
                  }
                  className="min-w-0 flex-1 bg-transparent text-xs text-slate-100 placeholder-slate-500 outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {/* Instant Jump Dropdown across full knowledge graph */}
              {searchFocused && globalSearchMatches.length > 0 && (
                <div className="glass-panel absolute top-full left-0 z-50 mt-1.5 w-full overflow-hidden rounded-xl shadow-2xl sm:w-80">
                  <div className="border-b border-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Jump to Concept ({globalSearchMatches.length})
                  </div>
                  {globalSearchMatches.map((m) => {
                    const onBoard = visibleNodeIds.includes(m.id);
                    const cat = CATEGORY_CONFIG[m.category];
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          selectNode(m.id);
                          setSearchQuery('');
                          setSearchFocused(false);
                          window.setTimeout(() => canvasRef.current?.centerOnNode(m.id), 140);
                        }}
                        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left transition hover:bg-white/10"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-slate-100">{m.label}</div>
                          <div className="truncate text-[10px] text-slate-400">{m.tagline}</div>
                        </div>
                        <span
                          className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase"
                          style={{ backgroundColor: cat.bgTint, color: cat.color }}
                        >
                          {onBoard ? cat.label : `+ Add ${cat.label}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Action Controls */}
            <div className="flex shrink-0 items-center gap-1.5">
              {/* Quick 1-click Detective Corkboard Mode Toggle */}
              <button
                type="button"
                onClick={() =>
                  setVisualMode(visualMode === 'detective' ? 'investigation' : 'detective')
                }
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg py-1.5 text-xs font-bold transition ${
                  isCompactToolbar ? 'px-2' : 'gap-1.5 px-2.5'
                } ${
                  visualMode === 'detective'
                    ? 'bg-rose-600 text-white ring-1 ring-rose-300/60 shadow-red-glow hover:bg-rose-500'
                    : 'border border-rose-500/35 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20'
                }`}
                title="Toggle realistic Detective Corkboard with pinned photos, documents & red strings"
              >
                <Pin className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isCompactToolbar
                    ? visualMode === 'detective'
                      ? 'Cork'
                      : 'Board'
                    : visualMode === 'detective'
                      ? 'Corkboard ON'
                      : 'Detective Board'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (hideUnrelated || tracedPath) {
                    exitGuidedFocus();
                  } else {
                    const path = startGuidedFocus(selectedNodeId || undefined, true);
                    if (path) {
                      window.setTimeout(() => canvasRef.current?.fitView(), 140);
                    }
                  }
                }}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg border py-1.5 text-xs font-semibold transition ${
                  isCompactToolbar ? 'px-2' : 'px-2.5'
                } ${
                  hideUnrelated || tracedPath
                    ? 'border-amber-400/60 bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/30'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-amber-300/40 hover:text-white'
                }`}
                title="Trace from foundation root, pinpoint where to start, and navigate step-by-step to this target node"
              >
                {hideUnrelated || tracedPath ? <EyeOff className="h-3.5 w-3.5 text-amber-300" /> : <Eye className="h-3.5 w-3.5 text-amber-300" />}
                {centerBarWidth >= 900 && <span>{hideUnrelated || tracedPath ? 'Focus ON' : 'Focus'}</span>}
              </button>

              {!isUltraCompactToolbar && (
                <button
                  type="button"
                  onClick={() => setSnapshotModalOpen(true)}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/40 ${
                    isCompactToolbar ? 'px-2' : 'px-2.5'
                  }`}
                  title="Save current board configuration"
                >
                  <BookmarkPlus className="h-3.5 w-3.5 text-amber-300" />
                  {centerBarWidth >= 960 && <span>Save</span>}
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileListMode((v) => !v)}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg border py-1.5 text-xs font-semibold transition ${
                  isCompactToolbar ? 'px-2' : 'px-2.5'
                } ${
                  mobileListMode
                    ? 'border-violet-400/60 bg-violet-600/25 text-white'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
                }`}
                title="Switch between Board Canvas and Accessible List Explorer"
              >
                {mobileListMode ? <Network className="h-3.5 w-3.5" /> : <List className="h-3.5 w-3.5" />}
                {!isCompactToolbar && <span>{mobileListMode ? 'Board' : 'List'}</span>}
              </button>
            </div>
          </div>

          {/* Interactive Canvas Container */}
          <div className="relative min-h-0 flex-1 overflow-hidden">
            {mobileListMode ? (
              <div className="h-full overflow-y-auto overscroll-contain bg-[#0B0E14] px-4 py-5">
                <div className="mx-auto max-w-3xl space-y-2.5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-200">
                      Accessible List Explorer ({visibleNodeIds.length} active nodes)
                    </h3>
                    <span className="text-xs text-slate-400">Tap any card to inspect or expand</span>
                  </div>
                  {visibleNodeIds.map((id) => {
                    const n = NODE_MAP[id];
                    if (!n) return null;
                    const cat = CATEGORY_CONFIG[n.category];
                    const hidden = getNeighborIds(id).filter((x) => !visibleNodeIds.includes(x)).length;
                    return (
                      <div
                        key={id}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                          selectedNodeId === id
                            ? 'border-violet-500/60 bg-violet-500/10'
                            : 'border-white/10 bg-[#131824] hover:border-white/20'
                        }`}
                      >
                        <button type="button" onClick={() => selectNode(id)} className="min-w-0 flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span
                              className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                              style={{ backgroundColor: cat.bgTint, color: cat.color }}
                            >
                              {cat.label}
                            </span>
                            <span className="font-mono text-[10px] text-slate-500">{n.year}</span>
                          </div>
                          <div className="mt-1 text-sm font-bold text-slate-100">{n.label}</div>
                          <div className="mt-0.5 text-xs text-slate-400">{n.tagline}</div>
                        </button>
                        {hidden > 0 && (
                          <button
                            type="button"
                            onClick={() => expandNode(id)}
                            className="shrink-0 rounded-lg bg-violet-600/25 px-2.5 py-1.5 text-xs font-semibold text-violet-200 ring-1 ring-violet-500/40"
                          >
                            +{hidden} Clues
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : visualMode === 'detective' ? (
              <DetectiveBoardCanvas canvasRef={canvasRef} />
            ) : (
              <KnowledgeGraphCanvas canvasRef={canvasRef} />
            )}

            {/* ================= GUIDED FOCUS · ROOT-TO-TARGET STEPPER HUD ================= */}
            {!mobileListMode && tracedPath && tracedPath.nodeIds.length > 0 && (() => {
              const stepIds = tracedPath.nodeIds;
              const rawIdx = selectedNodeId ? stepIds.indexOf(selectedNodeId) : -1;
              const currentIdx = rawIdx >= 0 ? rawIdx : tracedPath.recommendedStartIndex;
              const startIdx = tracedPath.recommendedStartIndex;
              const targetIdx = stepIds.length - 1;
              const currentNode = NODE_MAP[stepIds[currentIdx]];
              const nextNode = currentIdx < targetIdx ? NODE_MAP[stepIds[currentIdx + 1]] : null;
              const targetNode = NODE_MAP[tracedPath.targetId];

              // Find the verified connecting edge from current step -> next step
              const nextEdge =
                nextNode &&
                ALL_EDGES.find(
                  (e) =>
                    (e.source === stepIds[currentIdx] && e.target === stepIds[currentIdx + 1]) ||
                    (e.target === stepIds[currentIdx] && e.source === stepIds[currentIdx + 1]),
                );

              const navigateToStep = (idx: number) => {
                const clamped = Math.max(0, Math.min(targetIdx, idx));
                const id = stepIds[clamped];
                selectNode(id);
                window.setTimeout(() => canvasRef.current?.centerOnNode(id), 60);
              };

              return (
                <div className="pointer-events-none absolute top-3 left-1/2 z-30 w-[min(96%,760px)] -translate-x-1/2">
                  <div className="pointer-events-auto rounded-xl border border-amber-300/35 bg-[#121622] px-3.5 py-2.5 shadow-[0_22px_50px_rgba(0,0,0,0.88)]">
                    {/* Top bar: Title + Quick Start / Prev / Next / Exit */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200 ring-1 ring-amber-400/35">
                          <Compass className="h-3 w-3" />
                          Guided Focus
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-300">
                          Step {currentIdx + 1}/{stepIds.length}
                        </span>
                        <span className="hidden text-xs text-slate-400 sm:inline">
                          Goal:{' '}
                          <strong className="text-amber-100">
                            {targetNode?.shortLabel || targetNode?.label}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {currentIdx !== startIdx && (
                          <button
                            type="button"
                            onClick={() => navigateToStep(startIdx)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2 py-1 text-[10.5px] font-bold text-emerald-200 ring-1 ring-emerald-400/40 transition hover:bg-emerald-500/30"
                            title="Jump to your recommended starting point"
                          >
                            Start Here
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => navigateToStep(currentIdx - 1)}
                          disabled={currentIdx <= 0}
                          className="inline-flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-semibold text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          Prev
                        </button>
                        {currentIdx < targetIdx ? (
                          <button
                            type="button"
                            onClick={() => navigateToStep(currentIdx + 1)}
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-amber-300"
                          >
                            Next Step
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-400/40">
                            <Flag className="h-3 w-3" />
                            At Goal
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={exitGuidedFocus}
                          className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
                          title="Exit Guided Focus and show full board"
                          aria-label="Exit Guided Focus"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Interactive Stepper Chain: Root -> Start Here -> ... -> Goal */}
                    <div className="mt-2 flex items-center gap-1 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      {stepIds.map((id, idx) => {
                        const n = NODE_MAP[id];
                        if (!n) return null;
                        const isActive = idx === currentIdx;
                        const isStart = idx === startIdx;
                        const isGoal = idx === targetIdx;
                        const isSolvedStep = solvedNodeIds.includes(id);

                        return (
                          <React.Fragment key={`focus-step-${id}`}>
                            <button
                              type="button"
                              onClick={() => navigateToStep(idx)}
                              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                                isActive
                                  ? 'bg-amber-400/25 text-white ring-1 ring-amber-300'
                                  : isStart
                                    ? 'bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/40 hover:bg-emerald-500/25'
                                    : isSolvedStep
                                      ? 'bg-white/[0.06] text-emerald-300 hover:bg-white/10'
                                      : 'bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                              }`}
                            >
                              <span className="font-mono text-[9.5px] opacity-75">{idx + 1}</span>
                              {isSolvedStep && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                              <span className="whitespace-nowrap">{n.shortLabel || n.label}</span>
                              {isStart && (
                                <span className="rounded bg-emerald-400 px-1 py-0.5 font-mono text-[8.5px] font-bold uppercase text-slate-950">
                                  Start
                                </span>
                              )}
                              {isGoal && (
                                <span className="rounded bg-rose-500/90 px-1 py-0.5 font-mono text-[8.5px] font-bold uppercase text-white">
                                  Goal
                                </span>
                              )}
                            </button>
                            {idx < targetIdx && (
                              <ChevronRight className="h-3 w-3 shrink-0 text-amber-400/70" />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>

                    {/* Context & Next-Step Guidance Line */}
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-1.5 text-[11px] leading-snug text-slate-300">
                      {currentIdx === targetIdx ? (
                        <span className="text-emerald-200">
                          <strong className="text-emerald-300">Goal Reached:</strong> You navigated from{' '}
                          <span className="text-white">{NODE_MAP[tracedPath.rootId]?.shortLabel}</span> to{' '}
                          <span className="text-white">{currentNode?.label}</span>. Explore its Lab, Math & Verify tabs on the right!
                        </span>
                      ) : nextEdge ? (
                        <span className="line-clamp-1">
                          <strong className="text-amber-300">
                            {currentIdx === startIdx ? 'Start Point → ' : 'Next Link → '}
                            {nextNode?.shortLabel}:
                          </strong>{' '}
                          {nextEdge.explanation}
                        </span>
                      ) : (
                        <span className="line-clamp-1 text-amber-100/90">{tracedPath.startReason}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Bottom-Left Breadcrumb Trail */}
            {!mobileListMode && (
              <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden max-w-[56%] items-center gap-1 overflow-x-auto lg:flex">
                <div className="glass-panel pointer-events-auto flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] shadow-lg">
                  <span className="mr-0.5 font-mono text-[10px] uppercase text-slate-500">Trail:</span>
                  {breadcrumbTrail.map((id, idx) => {
                    const n = NODE_MAP[id];
                    if (!n) return null;
                    const isLast = idx === breadcrumbTrail.length - 1;
                    return (
                      <React.Fragment key={`${id}-${idx}`}>
                        <button
                          type="button"
                          onClick={() => {
                            selectNode(id);
                            canvasRef.current?.centerOnNode(id);
                          }}
                          className={`whitespace-nowrap rounded px-1.5 py-0.5 font-medium transition ${
                            isLast
                              ? 'bg-violet-500/25 text-violet-200'
                              : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                          }`}
                        >
                          {n.shortLabel || n.label}
                        </button>
                        {!isLast && <ChevronRight className="h-3 w-3 shrink-0 text-slate-600" />}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom-Right Zoom & Deterministic Arrange Cluster */}
            {!mobileListMode && (
              <div className="glass-panel absolute right-3 bottom-3 z-20 flex items-center gap-1 rounded-xl p-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => canvasRef.current?.zoomIn()}
                  className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Zoom In"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => canvasRef.current?.zoomOut()}
                  className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Zoom Out"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => canvasRef.current?.fitView()}
                  className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Fit Board to Screen"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
                <div className="mx-0.5 h-4 w-px bg-white/10" />
                <button
                  type="button"
                  onClick={() => canvasRef.current?.runLayout()}
                  className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Snap board back to the clean canonical layout"
                >
                  <Layers className="h-3.5 w-3.5 text-violet-400" />
                  <span className="hidden sm:inline">Arrange</span>
                </button>
                <div className="mx-0.5 hidden h-4 w-px bg-white/10 sm:block" />
                <button
                  type="button"
                  onClick={() => setShortcutsOpen(true)}
                  className="hidden h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold text-slate-400 transition hover:bg-white/10 hover:text-white sm:flex"
                  title="Keyboard Shortcuts (?)"
                  aria-label="Keyboard Shortcuts"
                >
                  ?
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dim backdrop when right detail panel opens as an overlay drawer on zoomed/narrow viewports */}
        {hasDetailPanel && isRightOverlay && (
          <div
            onClick={() => {
              selectNode(null);
              selectEdge(null);
            }}
            className={`${viewportWidth < 700 ? 'fixed' : 'absolute'} inset-0 z-40 bg-black/55 backdrop-blur-[1px]`}
          />
        )}

        {/* ================= RIGHT INVESTIGATION / EVIDENCE PANEL (DRAG-TO-RESIZE + MOBILE BOTTOM SHEET!) ================= */}
        {hasDetailPanel && (
          <motion.div
            key={viewportWidth < 700 ? 'mobile-detail-sheet' : 'desktop-detail-panel'}
            initial={viewportWidth < 700 ? { y: 36, opacity: 0 } : { opacity: 0 }}
            animate={
              viewportWidth < 700
                ? { y: 0, opacity: 1 }
                : {
                    opacity: 1,
                    width: isRightOverlay
                      ? Math.min(rightPanelWidth, Math.floor(viewportWidth * 0.9))
                      : rightPanelWidth,
                  }
            }
            transition={{ duration: 0.16 }}
            className={
              viewportWidth < 700
                ? 'fixed inset-x-0 bottom-0 z-50 flex h-[78dvh] w-full max-w-[100vw] min-w-0 flex-col overflow-hidden rounded-t-2xl border-t border-white/15 bg-[#121722] pb-[env(safe-area-inset-bottom)] shadow-2xl'
                : isRightOverlay
                  ? 'absolute inset-y-0 right-0 z-50 h-full min-h-0 shrink-0 shadow-2xl'
                  : 'relative z-30 h-full min-h-0 shrink-0'
            }
          >
            {/* Mobile bottom-sheet grab handle */}
            {viewportWidth < 700 && (
              <div className="flex shrink-0 justify-center bg-[#121722] pt-2 pb-1">
                <div className="h-1 w-10 rounded-full bg-white/20" />
              </div>
            )}
            {/* Tactile Draggable Left-Edge Resize Handle */}
            {viewportWidth >= 700 && (
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Drag to resize investigation panel"
                onPointerDown={startResizeRightPanel}
                onDoubleClick={toggleWidePanel}
                title="Drag to resize panel (double-click to toggle wide equation view)"
                className={`group absolute inset-y-0 -left-1.5 z-50 flex w-3 cursor-col-resize items-center justify-center ${
                  isResizingRight ? 'bg-amber-400/20' : ''
                }`}
              >
                <div
                  className={`h-14 w-1 rounded-full transition-colors ${
                    isResizingRight
                      ? 'bg-amber-300'
                      : 'bg-white/15 group-hover:bg-amber-300/80'
                  }`}
                />
              </div>
            )}

            {selectedEdgeId ? (
              <EdgeEvidencePanel />
            ) : (
              <NodeInvestigationPanel
                isWidePanel={isWidePanel}
                onToggleWidePanel={toggleWidePanel}
              />
            )}
          </motion.div>
        )}
      </div>

      {/* ================= KEYBOARD SHORTCUTS OVERLAY (?) ================= */}
      {shortcutsOpen && (
        <div
          onClick={() => setShortcutsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#121622] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F5F1EA]">Keyboard Shortcuts</h3>
                <p className="text-[11px] text-slate-400">Fast navigation across all 8 Atlases</p>
              </div>
              <button
                type="button"
                onClick={() => setShortcutsOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close shortcuts"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3.5 space-y-2 text-xs">
              {[
                { key: '⌘K / Ctrl+K', desc: 'Open Quick Jump (Concepts, Stories, Atlases & Themes)' },
                { key: 'C', desc: 'Toggle Detective Corkboard / Investigation Graph' },
                { key: 'F', desc: 'Fit entire board cleanly to screen' },
                { key: '← / →', desc: 'Step backward / forward during Guided Focus' },
                { key: '?', desc: 'Show or hide this shortcuts cheat sheet' },
                { key: 'Esc', desc: 'Close active dropdown or modal' },
              ].map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0C1018] px-3 py-2"
                >
                  <span className="text-slate-300">{row.desc}</span>
                  <kbd className="shrink-0 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10.5px] font-bold text-amber-200">
                    {row.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= BOTTOM HISTORICAL TIMELINE ================= */}
      <TimelineBar />

      {/* ================= SAVE SNAPSHOT MODAL ================= */}
      <AnimatePresence>
        {snapshotModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onSubmit={handleSaveSnapshot}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#141A26] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-white">Save Board Configuration</h3>
                <button
                  type="button"
                  onClick={() => setSnapshotModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/5 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Preserves all {visibleNodeIds.length} visible nodes, your dragged positions, and visual mode in My Library.
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">Snapshot Title</label>
                  <input
                    type="text"
                    required
                    value={snapshotName}
                    onChange={(e) => setSnapshotName(e.target.value)}
                    placeholder="e.g., Transformer Attention Deep Dive"
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#0B0E14] px-3 py-2 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">Investigation Note (Optional)</label>
                  <textarea
                    rows={2}
                    value={snapshotNote}
                    onChange={(e) => setSnapshotNote(e.target.value)}
                    placeholder="Key hypothesis or clues discovered so far..."
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#0B0E14] px-3 py-2 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSnapshotModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-atlas-glow hover:bg-violet-500"
                >
                  Save to My Library
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
