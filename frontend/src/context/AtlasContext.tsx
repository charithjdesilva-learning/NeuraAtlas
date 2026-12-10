import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  AtlasId,
  AudienceDepth,
  BoardSnapshot,
  DomainId,
  ExplorationHistoryEntry,
  LayoutMode,
  NavSection,
  NodeCategory,
  NodePositionMap,
  TextScale,
  UiThemeId,
  VisualMode,
} from '../types/knowledge';
import {
  ALL_NODES,
  computeFocusLearningPath,
  EDGE_MAP,
  FocusLearningPath,
  getNeighborIds,
  getStarterNodeIdsForAtlas,
  NODE_MAP,
  nodeBelongsToAtlas,
  STARTER_NODE_IDS,
} from '../data/knowledgeGraph';
import { ATLAS_CATALOG, getAllNodeIdsForAtlas, getBoardById } from '../data/boards';

const STORAGE_KEY_SOLVED = 'neuralatlas_solved_v1';
const STORAGE_KEY_SAVED = 'neuralatlas_saved_v1';
const STORAGE_KEY_SNAPSHOTS = 'neuralatlas_snapshots_v1';
const STORAGE_KEY_DAILY = 'neuralatlas_daily_quest_v1';
const STORAGE_KEY_SETTINGS = 'neuraatlas_ui_settings_v1';
const STORAGE_KEY_STORY = 'neuraatlas_story_progress_v1';
const STORAGE_KEY_NOTES = 'neuraatlas_node_notes_v1';

interface StoredUiSettings {
  uiTheme: UiThemeId;
  textScale: TextScale;
  reduceMotion: boolean;
}

export interface DailyQuestState {
  scheduleId: 'one-a-day' | 'three-blocks' | 'six-hour-sprint' | 'custom';
  conceptsPerDay: number;
  blocksPerDay: number;
  focusMinutes: number;
  intervalMinutes: number;
  activeDay: number;
  completedDays: number[];
  /** Map of day number -> completed block indices [0, 1, 2] */
  dayBlocks: Record<number, number[]>;
  streakDays: number;
  lastStudyDate: string | null;
  bonusXp: number;
}

const DEFAULT_DAILY_STATE: DailyQuestState = {
  scheduleId: 'one-a-day',
  conceptsPerDay: 1,
  blocksPerDay: 3,
  focusMinutes: 20,
  intervalMinutes: 15,
  activeDay: 1,
  completedDays: [],
  dayBlocks: {},
  streakDays: 1,
  lastStudyDate: null,
  bonusXp: 0,
};

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
  tone?: 'accent' | 'success' | 'evidence';
}

interface AtlasContextValue {
  activeAtlas: AtlasId;
  activeBoardId: string;
  switchAtlas: (atlas: AtlasId) => void;
  openBoard: (boardId: string, focusNodeId?: string) => void;
  activeNav: NavSection;
  setActiveNav: (nav: NavSection) => void;
  visualMode: VisualMode;
  setVisualMode: (mode: VisualMode) => void;
  layoutMode: LayoutMode;
  setLayoutMode: (layout: LayoutMode) => void;
  audienceDepth: AudienceDepth;
  setAudienceDepth: (depth: AudienceDepth) => void;
  puzzleFogMode: boolean;
  setPuzzleFogMode: (val: boolean) => void;
  hideUnrelated: boolean;
  setHideUnrelated: (val: boolean) => void;

  visibleNodeIds: string[];
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  lastExpandedAnchorId: string | null;
  tracedPath: FocusLearningPath | null;
  clearTracedPath: () => void;
  startGuidedFocus: (targetNodeId?: string, jumpToStart?: boolean) => FocusLearningPath | null;
  exitGuidedFocus: () => void;

  activeCategories: NodeCategory[];
  toggleCategory: (cat: NodeCategory) => void;
  resetCategories: () => void;
  activeDomain: DomainId | 'all';
  setActiveDomain: (domain: DomainId | 'all') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  timelineMaxYear: number;
  setTimelineMaxYear: (year: number) => void;

  historyStack: ExplorationHistoryEntry[];
  breadcrumbTrail: string[];
  goBack: () => void;

  solvedNodeIds: string[];
  markNodeSolved: (nodeId: string) => void;
  resetPuzzleProgress: () => void;
  isNodeUnlockedInPuzzle: (nodeId: string) => boolean;

  savedNodeIds: string[];
  toggleSaveNode: (nodeId: string) => void;

  snapshots: BoardSnapshot[];
  saveSnapshot: (name: string, note?: string) => void;
  restoreSnapshot: (snapshotId: string) => void;
  deleteSnapshot: (snapshotId: string) => void;

  nodePositionsRef: React.MutableRefObject<NodePositionMap>;
  pendingRestorePositions: NodePositionMap | null;
  clearPendingRestorePositions: () => void;

  selectNode: (nodeId: string | null, navigateToExplore?: boolean) => void;
  selectEdge: (edgeId: string | null) => void;
  expandNode: (nodeId: string) => number;
  collapseNode: (nodeId: string) => void;
  loadSubgraph: (nodeIds: string[], label: string, focusNodeId?: string) => void;
  traceLineageFromAI: (targetNodeId: string) => void;
  resetBoard: () => void;
  revealAllNodes: () => void;

  toast: ToastMessage | null;
  showToast: (title: string, subtitle?: string, tone?: ToastMessage['tone']) => void;

  // Daily Quest / Gamified Pacing
  dailyQuest: DailyQuestState;
  setActiveQuestDay: (day: number) => void;
  updateStudySchedule: (partial: Partial<Pick<DailyQuestState, 'scheduleId' | 'conceptsPerDay' | 'blocksPerDay' | 'focusMinutes' | 'intervalMinutes'>>) => void;
  toggleQuestBlock: (day: number, blockIdx: number, nodeId: string) => void;
  completeQuestDay: (day: number, nodeId: string) => void;

  // Eye-Comfort Display Settings & Themes
  uiTheme: UiThemeId;
  setUiTheme: (theme: UiThemeId) => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  reduceMotion: boolean;
  setReduceMotion: (val: boolean) => void;

  // Story Mode Progress (atlasId -> completed chapter IDs)
  completedStoryChapters: Record<string, string[]>;
  completeStoryChapter: (atlasId: AtlasId, chapterId: string, nodeIds?: string[]) => void;

  // Personal Study Notes per Concept (persisted locally & backed up in JSON export)
  nodeNotes: Record<string, string>;
  setNodeNote: (nodeId: string, note: string) => void;
}

const ALL_CATEGORIES: NodeCategory[] = [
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

const AtlasContext = createContext<AtlasContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AtlasProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeAtlas, setActiveAtlas] = useState<AtlasId>('ai-ml');
  const [activeBoardId, setActiveBoardId] = useState<string>('ai-overview');
  const [activeNav, setActiveNav] = useState<NavSection>('explore');
  const [visualMode, setVisualMode] = useState<VisualMode>('investigation');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('cose');
  const [audienceDepth, setAudienceDepth] = useState<AudienceDepth>('beginner');
  const [puzzleFogMode, setPuzzleFogMode] = useState<boolean>(false);
  const [hideUnrelated, setHideUnrelated] = useState<boolean>(false);

  const [visibleNodeIds, setVisibleNodeIds] = useState<string[]>(
    () => getBoardById('ai-overview')?.nodeIds ?? STARTER_NODE_IDS,
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(() =>
    typeof window !== 'undefined' && window.innerWidth < 700 ? null : 'transformer',
  );
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [lastExpandedAnchorId, setLastExpandedAnchorId] = useState<string | null>(null);
  const [tracedPath, setTracedPath] = useState<FocusLearningPath | null>(null);

  const [activeCategories, setActiveCategories] = useState<NodeCategory[]>(ALL_CATEGORIES);
  const [activeDomain, setActiveDomain] = useState<DomainId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [timelineMaxYear, setTimelineMaxYear] = useState<number>(2025);

  const [historyStack, setHistoryStack] = useState<ExplorationHistoryEntry[]>([]);
  const [breadcrumbTrail, setBreadcrumbTrail] = useState<string[]>([
    'artificial-intelligence',
    'machine-learning',
    'deep-learning',
    'transformer',
  ]);

  const [solvedNodeIds, setSolvedNodeIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEY_SOLVED, ['artificial-intelligence']),
  );
  const [savedNodeIds, setSavedNodeIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEY_SAVED, ['transformer', 'paper-attention-2017']),
  );
  const [snapshots, setSnapshots] = useState<BoardSnapshot[]>(() =>
    loadJson<BoardSnapshot[]>(STORAGE_KEY_SNAPSHOTS, []),
  );
  const [dailyQuest, setDailyQuest] = useState<DailyQuestState>(() => ({
    ...DEFAULT_DAILY_STATE,
    ...loadJson<Partial<DailyQuestState>>(STORAGE_KEY_DAILY, {}),
  }));

  const [uiSettings, setUiSettings] = useState<StoredUiSettings>(() => ({
    uiTheme: 'midnight',
    textScale: 'standard',
    reduceMotion: false,
    ...loadJson<Partial<StoredUiSettings>>(STORAGE_KEY_SETTINGS, {}),
  }));

  const [completedStoryChapters, setCompletedStoryChapters] = useState<Record<string, string[]>>(() =>
    loadJson<Record<string, string[]>>(STORAGE_KEY_STORY, {}),
  );

  const [nodeNotes, setNodeNotes] = useState<Record<string, string>>(() =>
    loadJson<Record<string, string>>(STORAGE_KEY_NOTES, {}),
  );

  const setNodeNote = useCallback((nodeId: string, note: string) => {
    setNodeNotes((prev) => {
      const next = { ...prev };
      if (note.trim() === '') delete next[nodeId];
      else next[nodeId] = note;
      return next;
    });
  }, []);

  const setUiTheme = useCallback((uiTheme: UiThemeId) => {
    setUiSettings((prev) => ({ ...prev, uiTheme }));
  }, []);

  const setTextScale = useCallback((textScale: TextScale) => {
    setUiSettings((prev) => ({ ...prev, textScale }));
  }, []);

  const setReduceMotion = useCallback((reduceMotion: boolean) => {
    setUiSettings((prev) => ({ ...prev, reduceMotion }));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(uiSettings));
    } catch {
      // ignore
    }
    const root = document.documentElement;
    root.dataset.theme = uiSettings.uiTheme;
    root.dataset.reduceMotion = uiSettings.reduceMotion ? 'true' : 'false';
    root.style.fontSize =
      uiSettings.textScale === 'large'
        ? '114%'
        : uiSettings.textScale === 'comfortable'
          ? '107%'
          : '100%';
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        uiSettings.uiTheme === 'sepia'
          ? '#ECE3D2'
          : uiSettings.uiTheme === 'sage'
            ? '#DFEAE1'
            : uiSettings.uiTheme === 'twilight'
              ? '#201D1A'
              : '#0D1017',
      );
    }
  }, [uiSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STORY, JSON.stringify(completedStoryChapters));
    } catch {
      // ignore
    }
  }, [completedStoryChapters]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(nodeNotes));
    } catch {
      // ignore
    }
  }, [nodeNotes]);

  const nodePositionsRef = useRef<NodePositionMap>({});
  const [pendingRestorePositions, setPendingRestorePositions] = useState<NodePositionMap | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (title: string, subtitle?: string, tone: ToastMessage['tone'] = 'accent') => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), title, subtitle, tone });
      toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
    },
    [],
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SOLVED, JSON.stringify(solvedNodeIds));
    } catch {
      // ignore storage quota errors
    }
  }, [solvedNodeIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedNodeIds));
    } catch {
      // ignore
    }
  }, [savedNodeIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SNAPSHOTS, JSON.stringify(snapshots));
    } catch {
      // ignore
    }
  }, [snapshots]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DAILY, JSON.stringify(dailyQuest));
    } catch {
      // ignore
    }
  }, [dailyQuest]);

  const pushHistory = useCallback(
    (label: string) => {
      setHistoryStack((prev) => [
        ...prev.slice(-24),
        {
          visibleNodeIds: [...visibleNodeIds],
          selectedNodeId,
          selectedEdgeId,
          label,
        },
      ]);
    },
    [visibleNodeIds, selectedNodeId, selectedEdgeId],
  );

  const selectNode = useCallback(
    (nodeId: string | null, navigateToExplore = false) => {
      if (nodeId && nodeId !== selectedNodeId) {
        pushHistory(`Inspect ${NODE_MAP[nodeId]?.shortLabel || nodeId}`);
        if (!visibleNodeIds.includes(nodeId) && selectedNodeId) {
          setLastExpandedAnchorId(selectedNodeId);
        }
        setVisibleNodeIds((prev) => (prev.includes(nodeId) ? prev : [...prev, nodeId]));
        setBreadcrumbTrail((prev) => {
          const without = prev.filter((id) => id !== nodeId);
          return [...without.slice(-5), nodeId];
        });
      }
      setSelectedNodeId(nodeId);
      setSelectedEdgeId(null);
      if (navigateToExplore) {
        setActiveNav('explore');
      }
    },
    [selectedNodeId, visibleNodeIds, pushHistory],
  );

  const selectEdge = useCallback(
    (edgeId: string | null) => {
      if (edgeId && edgeId !== selectedEdgeId) {
        const edge = EDGE_MAP[edgeId];
        pushHistory(`Evidence: ${edge?.type ?? edgeId}`);
      }
      setSelectedEdgeId(edgeId);
      if (edgeId) setSelectedNodeId(null);
    },
    [selectedEdgeId, pushHistory],
  );

  const expandNode = useCallback(
    (nodeId: string): number => {
      const neighbors = getNeighborIds(nodeId);
      const hidden = neighbors.filter((id) => !visibleNodeIds.includes(id));
      if (hidden.length === 0) {
        showToast(
          `${NODE_MAP[nodeId]?.shortLabel || nodeId} fully expanded`,
          'All direct graph connections are already on the board.',
          'accent',
        );
        return 0;
      }
      pushHistory(`Expand ${NODE_MAP[nodeId]?.shortLabel || nodeId}`);
      setLastExpandedAnchorId(nodeId);
      setVisibleNodeIds((prev) => Array.from(new Set([...prev, nodeId, ...hidden])));
      setSelectedNodeId(nodeId);
      setSelectedEdgeId(null);
      showToast(
        `Expanded ${NODE_MAP[nodeId]?.shortLabel || nodeId}`,
        `Revealed ${hidden.length} connected clue${hidden.length === 1 ? '' : 's'} around this node.`,
        'evidence',
      );
      return hidden.length;
    },
    [visibleNodeIds, pushHistory, showToast],
  );

  const collapseNode = useCallback(
    (nodeId: string) => {
      const neighbors = getNeighborIds(nodeId);
      // Remove neighbors that aren't starter nodes and only connect via this node among visible nodes
      const removable = neighbors.filter((nbId) => {
        if (STARTER_NODE_IDS.includes(nbId) || nbId === nodeId) return false;
        const nbNeighborsVisible = getNeighborIds(nbId).filter((x) => visibleNodeIds.includes(x));
        return nbNeighborsVisible.length <= 1;
      });
      if (removable.length === 0) {
        showToast('Nothing to collapse', 'Connected nodes are either core anchors or shared by other branches.');
        return;
      }
      pushHistory(`Collapse ${NODE_MAP[nodeId]?.shortLabel || nodeId}`);
      setVisibleNodeIds((prev) => prev.filter((id) => !removable.includes(id)));
      showToast(
        `Collapsed ${removable.length} leaf clue${removable.length === 1 ? '' : 's'}`,
        `Board focused around ${NODE_MAP[nodeId]?.shortLabel || nodeId}.`,
      );
    },
    [visibleNodeIds, pushHistory, showToast],
  );

  const loadSubgraph = useCallback(
    (nodeIds: string[], label: string, focusNodeId?: string) => {
      pushHistory(label);
      const unique = Array.from(new Set(nodeIds.filter((id) => Boolean(NODE_MAP[id]))));
      setVisibleNodeIds(unique);
      setSelectedNodeId(focusNodeId ?? unique[0] ?? null);
      setSelectedEdgeId(null);
      setTracedPath(null);
      setTimelineMaxYear(2025);
      setActiveDomain('all');
      setActiveCategories(ALL_CATEGORIES);
      setActiveNav('explore');
      showToast(`Loaded "${label}"`, `${unique.length} connected nodes pinned to the investigation board.`, 'evidence');
    },
    [pushHistory, showToast],
  );

  const startGuidedFocus = useCallback(
    (explicitTargetId?: string, jumpToStart = true): FocusLearningPath | null => {
      const board = getBoardById(activeBoardId);
      const targetId =
        explicitTargetId ??
        selectedNodeId ??
        board?.focusNodeId ??
        visibleNodeIds[0];
      if (!targetId) return null;

      const path = computeFocusLearningPath(targetId, activeAtlas, solvedNodeIds);
      if (!path) return null;

      pushHistory(`Guided Focus → ${NODE_MAP[targetId]?.shortLabel || targetId}`);
      setVisibleNodeIds((prev) => Array.from(new Set([...prev, ...path.nodeIds])));
      setTracedPath(path);
      setHideUnrelated(true);
      const entryNodeId = jumpToStart
        ? path.nodeIds[path.recommendedStartIndex]
        : targetId;
      setSelectedNodeId(entryNodeId);
      setSelectedEdgeId(null);
      setActiveNav('explore');
      setBreadcrumbTrail(path.nodeIds.slice(0, 6));

      const startLabel = NODE_MAP[path.nodeIds[path.recommendedStartIndex]]?.shortLabel || 'Root';
      const targetLabel = NODE_MAP[targetId]?.shortLabel || targetId;
      showToast(
        `Guided Focus · ${path.nodeIds.length} Steps to ${targetLabel}`,
        `Start at ${startLabel} and step forward to reach ${targetLabel}.`,
        'accent',
      );
      return path;
    },
    [activeAtlas, activeBoardId, selectedNodeId, visibleNodeIds, solvedNodeIds, pushHistory, showToast],
  );

  const exitGuidedFocus = useCallback(() => {
    setTracedPath(null);
    setHideUnrelated(false);
  }, []);

  const traceLineageFromAI = useCallback(
    (targetNodeId: string) => {
      startGuidedFocus(targetNodeId, false);
    },
    [startGuidedFocus],
  );

  const goBack = useCallback(() => {
    setHistoryStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setVisibleNodeIds(last.visibleNodeIds);
      setSelectedNodeId(last.selectedNodeId);
      setSelectedEdgeId(last.selectedEdgeId);
      setTracedPath(null);
      showToast('Restored previous state', `Reverted: ${last.label}`);
      return prev.slice(0, -1);
    });
  }, [showToast]);

  const openBoard = useCallback(
    (boardId: string, focusNodeId?: string) => {
      const board = getBoardById(boardId);
      if (!board) return;
      pushHistory(`Open Board: ${board.shortName}`);
      setActiveAtlas(board.atlasId);
      setActiveBoardId(board.id);
      const unique = Array.from(new Set(board.nodeIds.filter((id) => Boolean(NODE_MAP[id]))));
      setVisibleNodeIds(unique);
      const nextFocus = focusNodeId ?? board.focusNodeId ?? unique[0] ?? null;
      setSelectedNodeId(nextFocus);
      setSelectedEdgeId(null);
      setTracedPath(null);
      setHideUnrelated(false);
      setActiveDomain('all');
      setActiveCategories(ALL_CATEGORIES);
      setTimelineMaxYear(2025);
      setSearchQuery('');
      setActiveNav('explore');
      if (nextFocus) {
        setBreadcrumbTrail((prev) => [...prev.filter((id) => id !== nextFocus).slice(-4), nextFocus]);
      }
      showToast(`Entered "${board.shortName}"`, `${unique.length} curated nodes loaded on this board.`, 'evidence');
    },
    [pushHistory, showToast],
  );

  const switchAtlas = useCallback(
    (atlas: AtlasId) => {
      if (atlas === activeAtlas) return;
      const atlasDef = ATLAS_CATALOG.find((a) => a.id === atlas);
      const defaultBoard = atlasDef ? getBoardById(atlasDef.defaultBoardId) : undefined;
      pushHistory(`Switch Atlas → ${atlasDef?.shortName || atlas}`);
      setActiveAtlas(atlas);
      if (defaultBoard) setActiveBoardId(defaultBoard.id);
      const starters = defaultBoard ? defaultBoard.nodeIds : getStarterNodeIdsForAtlas(atlas);
      setVisibleNodeIds(starters);
      setSelectedEdgeId(null);
      setTracedPath(null);
      setHideUnrelated(false);
      setActiveDomain('all');
      setActiveCategories(ALL_CATEGORIES);
      setTimelineMaxYear(2025);
      setSearchQuery('');

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 700;

      if (atlas === 'image-processing') {
        setSelectedNodeId(isMobile ? null : 'ip-2d-convolution');
        setBreadcrumbTrail(['ip-digital-image', 'ip-spatial-filtering', 'ip-2d-convolution']);
        setDailyQuest((prev) => ({ ...prev, activeDay: Math.min(prev.activeDay, 14) }));
        showToast(
          'Image & Video Processing Atlas Active',
          'Includes 2D pixel filters, live canvas labs & the new Video, Motion & Animation board.',
          'accent',
        );
      } else if (atlas === 'gpu-compute') {
        setSelectedNodeId(isMobile ? null : 'gpu-im2col-conv');
        setBreadcrumbTrail(['gpu-cpu-vs-gpu', 'gpu-parallel-pixels', 'gpu-im2col-conv', 'gpu-tensor-cores']);
        setDailyQuest((prev) => ({ ...prev, activeDay: Math.min(prev.activeDay, 12) }));
        showToast(
          'GPU & AI Hardware Atlas Active',
          '12-day hardware trail, live GPU vs. CPU lab & Vision/AI silicon bridges loaded.',
          'accent',
        );
      } else if (atlas === 'nlp-audio') {
        setSelectedNodeId(isMobile ? null : 'aud-mel-spectrogram');
        setBreadcrumbTrail(['aud-waveform-sampling', 'aud-mel-spectrogram', 'aud-asr-whisper', 'transformer']);
        setDailyQuest((prev) => ({ ...prev, activeDay: Math.min(prev.activeDay, 12) }));
        showToast(
          'NLP & Audio Processing Atlas Active',
          '12-day Language & Sound trail, live Mel-Spectrogram lab & Whisper/WaveNet boards loaded.',
          'accent',
        );
      } else if (atlas === 'xr-spatial') {
        setSelectedNodeId(isMobile ? null : 'xr-stereoscopy-optics');
        setBreadcrumbTrail(['xr-virtuality-continuum', 'xr-stereoscopy-optics', 'xr-visual-slam', 'xr-neural-3d-worlds']);
        setDailyQuest((prev) => ({ ...prev, activeDay: Math.min(prev.activeDay, 12) }));
        showToast(
          'VR, AR & Spatial Computing Atlas Active',
          '12-day XR trail, live Stereo Depth & Foveated Rendering lab & SLAM/3DGS boards loaded.',
          'accent',
        );
      } else if (atlas === 'dsa-core') {
        setSelectedNodeId(isMobile ? null : 'dsa-sorting-algorithms');
        setBreadcrumbTrail(['dsa-big-o-complexity', 'dsa-arrays-linked-lists', 'dsa-sorting-algorithms', 'dsa-graphs-bfs-dfs']);
        setDailyQuest((prev) => ({ ...prev, activeDay: Math.min(prev.activeDay, 12) }));
        showToast(
          'Data Structures & Algorithms Atlas Active',
          '12-day DSA trail, live Sorting & Binary Search race lab, and Graphs/DP boards loaded.',
          'accent',
        );
      } else if (atlas === 'bi-analytics') {
        setSelectedNodeId(isMobile ? null : 'bi-olap-cubes-slice-dice');
        setBreadcrumbTrail(['bi-foundations-oltp-olap', 'bi-dimensional-star-schema', 'bi-olap-cubes-slice-dice', 'bi-augmented-ai-analytics']);
        setDailyQuest((prev) => ({ ...prev, activeDay: Math.min(prev.activeDay, 12) }));
        showToast(
          'Business Intelligence & Analytics Atlas Active',
          '12-day BI trail, live OLAP Slice & Dice KPI lab, Star Schemas, Lakehouse & AI BI loaded.',
          'accent',
        );
      } else if (atlas === 'unified') {
        setSelectedNodeId(isMobile ? null : 'gpu-im2col-conv');
        setBreadcrumbTrail(['ip-fourier-fft', 'aud-mel-spectrogram', 'gpu-im2col-conv', 'vid-generative-video']);
        showToast(
          'Unified Multimodal Bridge Active',
          'Tracing connections across GPU Silicon, Image/Video, Audio/NLP & Frontier AI.',
          'evidence',
        );
      } else {
        setSelectedNodeId(isMobile ? null : 'transformer');
        setBreadcrumbTrail(['artificial-intelligence', 'machine-learning', 'deep-learning', 'transformer']);
        showToast('AI & Machine Learning Atlas Active', 'Loaded the Overview Board and 6 deep-dive boards.', 'accent');
      }
    },
    [activeAtlas, pushHistory, showToast],
  );

  const resetBoard = useCallback(() => {
    pushHistory('Reset board');
    const board = getBoardById(activeBoardId);
    const starter = board ? board.nodeIds : getStarterNodeIdsForAtlas(activeAtlas);
    setVisibleNodeIds(starter);
    setSelectedNodeId(
      board?.focusNodeId ??
        (activeAtlas === 'image-processing'
          ? 'ip-2d-convolution'
          : activeAtlas === 'gpu-compute'
            ? 'gpu-im2col-conv'
            : activeAtlas === 'nlp-audio'
              ? 'aud-mel-spectrogram'
              : activeAtlas === 'xr-spatial'
                ? 'xr-stereoscopy-optics'
                : activeAtlas === 'dsa-core'
                  ? 'dsa-sorting-algorithms'
                  : activeAtlas === 'bi-analytics'
                    ? 'bi-olap-cubes-slice-dice'
                    : 'transformer'),
    );
    setSelectedEdgeId(null);
    setTracedPath(null);
    setHideUnrelated(false);
    setActiveDomain('all');
    setActiveCategories(ALL_CATEGORIES);
    setTimelineMaxYear(2025);
    setSearchQuery('');
    showToast('Board Reset', `Restored default layout for "${board?.shortName || 'Overview Board'}".`);
  }, [activeAtlas, activeBoardId, pushHistory, showToast]);

  const revealAllNodes = useCallback(() => {
    pushHistory('Reveal full atlas');
    const atlasNodes = getAllNodeIdsForAtlas(activeAtlas, ALL_NODES);
    setVisibleNodeIds(atlasNodes);
    setTimelineMaxYear(2025);
    setActiveDomain('all');
    setActiveCategories(ALL_CATEGORIES);
    setTracedPath(null);
    setHideUnrelated(false);
    const atlasName = ATLAS_CATALOG.find((a) => a.id === activeAtlas)?.shortName || 'Atlas';
    showToast(
      `All ${atlasNodes.length} ${atlasName} Nodes Revealed`,
      `Displaying every concept, algorithm & paper in ${atlasName}.`,
    );
  }, [activeAtlas, pushHistory, showToast]);

  const toggleCategory = useCallback((cat: NodeCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter((c) => c !== cat) : prev) : [...prev, cat],
    );
  }, []);

  const resetCategories = useCallback(() => setActiveCategories(ALL_CATEGORIES), []);

  const markNodeSolved = useCallback(
    (nodeId: string) => {
      setSolvedNodeIds((prev) => {
        if (prev.includes(nodeId)) return prev;
        showToast(
          `Clue Solved: ${NODE_MAP[nodeId]?.shortLabel || nodeId}!`,
          '+100 Discovery XP — Connected concepts unlocked on the map.',
          'success',
        );
        return [...prev, nodeId];
      });
    },
    [showToast],
  );

  const resetPuzzleProgress = useCallback(() => {
    setSolvedNodeIds(['artificial-intelligence']);
    showToast('Puzzle Progress Reset', 'Start fresh from Layer 01: The Spark of Intelligence.');
  }, [showToast]);

  const isNodeUnlockedInPuzzle = useCallback(
    (nodeId: string) => {
      if (solvedNodeIds.includes(nodeId)) return true;
      const node = NODE_MAP[nodeId];
      if (!node) return false;
      if (node.prerequisites.length === 0) return true;
      return node.prerequisites.some((pre) => solvedNodeIds.includes(pre));
    },
    [solvedNodeIds],
  );

  const toggleSaveNode = useCallback(
    (nodeId: string) => {
      setSavedNodeIds((prev) => {
        const exists = prev.includes(nodeId);
        showToast(
          exists ? 'Removed from My Library' : 'Pinned to My Library',
          NODE_MAP[nodeId]?.label,
          exists ? 'accent' : 'success',
        );
        return exists ? prev.filter((id) => id !== nodeId) : [...prev, nodeId];
      });
    },
    [showToast],
  );

  const saveSnapshot = useCallback(
    (name: string, note?: string) => {
      const snap: BoardSnapshot = {
        id: `snap-${Date.now()}`,
        name: name.trim() || `Board Snapshot #${snapshots.length + 1}`,
        createdAt: new Date().toISOString(),
        visibleNodeIds: [...visibleNodeIds],
        selectedNodeId,
        visualMode,
        layoutMode,
        positions: { ...nodePositionsRef.current },
        note,
      };
      setSnapshots((prev) => [snap, ...prev]);
      showToast('Board Configuration Saved', `"${snap.name}" stored in My Library.`, 'success');
    },
    [snapshots.length, visibleNodeIds, selectedNodeId, visualMode, layoutMode, showToast],
  );

  const restoreSnapshot = useCallback(
    (snapshotId: string) => {
      const snap = snapshots.find((s) => s.id === snapshotId);
      if (!snap) return;
      pushHistory(`Restore "${snap.name}"`);
      setVisibleNodeIds(snap.visibleNodeIds);
      setSelectedNodeId(snap.selectedNodeId);
      setSelectedEdgeId(null);
      setVisualMode(snap.visualMode);
      setLayoutMode(snap.layoutMode);
      setPendingRestorePositions(snap.positions);
      setActiveNav('explore');
      showToast('Snapshot Restored', `Loaded "${snap.name}" with saved positions.`, 'success');
    },
    [snapshots, pushHistory, showToast],
  );

  const deleteSnapshot = useCallback((snapshotId: string) => {
    setSnapshots((prev) => prev.filter((s) => s.id !== snapshotId));
  }, []);

  const clearPendingRestorePositions = useCallback(() => setPendingRestorePositions(null), []);
  const clearTracedPath = useCallback(() => {
    setTracedPath(null);
    setHideUnrelated(false);
  }, []);

  const setActiveQuestDay = useCallback((day: number) => {
    setDailyQuest((prev) => ({ ...prev, activeDay: Math.max(1, Math.min(28, day)) }));
  }, []);

  const updateStudySchedule = useCallback(
    (
      partial: Partial<
        Pick<
          DailyQuestState,
          'scheduleId' | 'conceptsPerDay' | 'blocksPerDay' | 'focusMinutes' | 'intervalMinutes'
        >
      >,
    ) => {
      setDailyQuest((prev) => ({ ...prev, ...partial }));
      showToast('Study Rhythm Updated', 'Your daily sessions & break intervals are saved.', 'accent');
    },
    [showToast],
  );

  const completeQuestDay = useCallback(
    (day: number, nodeId: string) => {
      const todayKey = new Date().toISOString().slice(0, 10);
      setSolvedNodeIds((prev) => (prev.includes(nodeId) ? prev : [...prev, nodeId]));
      setDailyQuest((prev) => {
        const alreadyDone = prev.completedDays.includes(day);
        const completedDays = alreadyDone ? prev.completedDays : [...prev.completedDays, day].sort((a, b) => a - b);
        const isNewDate = prev.lastStudyDate !== todayKey;
        const nextStreak =
          prev.lastStudyDate === null
            ? 1
            : isNewDate
              ? prev.streakDays + 1
              : Math.max(1, prev.streakDays);
        return {
          ...prev,
          completedDays,
          dayBlocks: { ...prev.dayBlocks, [day]: [0, 1, 2] },
          streakDays: nextStreak,
          lastStudyDate: todayKey,
          bonusXp: alreadyDone ? prev.bonusXp : prev.bonusXp + 75,
        };
      });
      showToast(
        `Day ${day} Mission Complete!`,
        `Mastered ${NODE_MAP[nodeId]?.shortLabel || nodeId} · +175 Total XP & Streak Active`,
        'success',
      );
    },
    [showToast],
  );

  const toggleQuestBlock = useCallback(
    (day: number, blockIdx: number, nodeId: string) => {
      setDailyQuest((prev) => {
        const existing = prev.dayBlocks[day] || [];
        const has = existing.includes(blockIdx);
        const updated = has ? existing.filter((b) => b !== blockIdx) : [...existing, blockIdx].sort();
        const allThreeDone = updated.length >= 3;
        const todayKey = new Date().toISOString().slice(0, 10);

        if (!has) {
          showToast(
            allThreeDone ? `Day ${day} Case Closed!` : `Session Block ${blockIdx + 1}/3 Complete!`,
            allThreeDone
              ? `All 3 blocks cleared for ${NODE_MAP[nodeId]?.shortLabel || nodeId}! +75 Bonus XP`
              : '+35 Focus XP earned — take your scheduled interval or continue.',
            'success',
          );
        }

        if (allThreeDone) {
          setSolvedNodeIds((sPrev) => (sPrev.includes(nodeId) ? sPrev : [...sPrev, nodeId]));
        }

        const alreadyDone = prev.completedDays.includes(day);
        return {
          ...prev,
          dayBlocks: { ...prev.dayBlocks, [day]: updated },
          completedDays:
            allThreeDone && !alreadyDone
              ? [...prev.completedDays, day].sort((a, b) => a - b)
              : prev.completedDays,
          lastStudyDate: !has ? todayKey : prev.lastStudyDate,
          streakDays: !has ? Math.max(1, prev.streakDays) : prev.streakDays,
          bonusXp: !has ? prev.bonusXp + (allThreeDone && !alreadyDone ? 75 : 35) : prev.bonusXp,
        };
      });
    },
    [showToast],
  );

  return (
    <AtlasContext.Provider
      value={{
        activeAtlas,
        activeBoardId,
        switchAtlas,
        openBoard,
        activeNav,
        setActiveNav,
        visualMode,
        setVisualMode,
        layoutMode,
        setLayoutMode,
        audienceDepth,
        setAudienceDepth,
        puzzleFogMode,
        setPuzzleFogMode,
        hideUnrelated,
        setHideUnrelated,
        visibleNodeIds,
        selectedNodeId,
        selectedEdgeId,
        lastExpandedAnchorId,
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
        timelineMaxYear,
        setTimelineMaxYear,
        historyStack,
        breadcrumbTrail,
        goBack,
        solvedNodeIds,
        markNodeSolved,
        resetPuzzleProgress,
        isNodeUnlockedInPuzzle,
        savedNodeIds,
        toggleSaveNode,
        snapshots,
        saveSnapshot,
        restoreSnapshot,
        deleteSnapshot,
        nodePositionsRef,
        pendingRestorePositions,
        clearPendingRestorePositions,
        selectNode,
        selectEdge,
        expandNode,
        collapseNode,
        loadSubgraph,
        traceLineageFromAI,
        resetBoard,
        revealAllNodes,
        toast,
        showToast,
        dailyQuest,
        setActiveQuestDay,
        updateStudySchedule,
        toggleQuestBlock,
        completeQuestDay,
        uiTheme: uiSettings.uiTheme,
        setUiTheme,
        textScale: uiSettings.textScale,
        setTextScale,
        reduceMotion: uiSettings.reduceMotion,
        setReduceMotion,
        completedStoryChapters,
        completeStoryChapter: (atlasId: AtlasId, chapterId: string, nodeIds?: string[]) => {
          setCompletedStoryChapters((prev) => {
            const list = prev[atlasId] || [];
            if (list.includes(chapterId)) return prev;
            return { ...prev, [atlasId]: [...list, chapterId] };
          });
          if (nodeIds && nodeIds.length > 0) {
            setSolvedNodeIds((prev) => Array.from(new Set([...prev, ...nodeIds])));
          }
          showToast('Chapter Completed!', 'Progress saved — continue the story or explore on the board.', 'success');
        },
        nodeNotes,
        setNodeNote,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
};

export function useAtlas(): AtlasContextValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error('useAtlas must be used inside AtlasProvider');
  return ctx;
}
