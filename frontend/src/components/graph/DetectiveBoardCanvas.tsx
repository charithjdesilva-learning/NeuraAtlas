import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Map as MapIcon, X } from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import { ALL_EDGES, getNeighborIds, NODE_MAP } from '../../data/knowledgeGraph';
import { RELATIONSHIP_CONFIG } from '../../data/metadata';
import { KnowledgeNode, LayoutMode } from '../../types/knowledge';
import { GraphCanvasHandle } from './KnowledgeGraphCanvas';
import { computeDeterministicLayout } from '../../utils/deterministicLayout';
import { ExhibitVisualPlate } from './ExhibitVisualPlate';

interface Props {
  canvasRef: React.RefObject<GraphCanvasHandle | null>;
}

interface Coord {
  x: number;
  y: number;
}

const PIN_OFFSET_Y = 13;

/** Deterministic organic tilt (-4.2deg to +4.2deg) & variation hash per artifact */
function hashString(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  return hash;
}

function getCardTilt(id: string): number {
  return ((hashString(id) % 85) - 42) / 10; // -4.2 to +4.2 deg for genuine hand-pinned wall look
}

/** Chooses the most authentic physical corkboard archetype per node so both AI & Image Processing have rich visual diversity */
type CardArchetype = 'postit' | 'polaroid' | 'clipping' | 'darkroom' | 'folder';

const DARKROOM_NODE_IDS = new Set([
  'ip-2d-convolution',
  'ip-sobel-edges',
  'ip-canny-edge',
  'ip-fourier-fft',
  'ip-spatial-filtering',
  'ip-segmentation',
  'ip-sift-hog',
  'vid-optical-flow',
  'vid-object-tracking',
  'vid-spatiotemporal-3d',
  'aud-mel-spectrogram',
  'aud-tts-vocoders',
  'aud-audio-codecs',
  'nlp-seq2seq-beam',
  'xr-6dof-tracking-imu',
  'xr-visual-slam',
  'xr-rendering-latency',
  'xr-spatial-audio-hrtf',
  'xr-passthrough-optics',
  'xr-neural-3d-worlds',
  'dsa-arrays-linked-lists',
  'dsa-hash-tables',
  'dsa-sorting-algorithms',
  'dsa-graphs-bfs-dfs',
  'dsa-shortest-paths-astar',
  'dsa-dynamic-programming',
  'bi-dimensional-star-schema',
  'bi-columnar-warehouses',
  'bi-data-lakehouse',
  'bi-olap-cubes-slice-dice',
  'bi-ab-testing-causal',
  'bi-augmented-ai-analytics',
  'gpu-cuda-simt',
  'gpu-memory-hierarchy',
  'gpu-im2col-conv',
  'gpu-tensor-cores',
  'gpu-flash-attention',
  'gpu-distributed-clusters',
  'backpropagation',
  'gradient-descent',
  'q-learning-dqn',
  'policy-gradient-ppo',
  'svm',
  'decision-trees-rf',
]);

const POLAROID_NODE_IDS = new Set([
  'ip-color-spaces',
  'ip-histograms',
  'ip-thresholding',
  'ip-morphology',
  'ip-image-pyramids',
  'vid-frames-codecs',
  'vid-animation-rigging',
  'vid-generative-video',
  'aud-mfcc-hmm',
  'aud-asr-whisper',
  'nlp-tfidf-bow',
  'nlp-syntax-ner',
  'xr-stereoscopy-optics',
  'xr-depth-occlusion',
  'xr-foveated-rendering',
  'xr-hand-body-tracking',
  'xr-spatial-ai-agents',
  'dsa-stacks-queues',
  'dsa-binary-search-divide',
  'dsa-trees-bst-heaps',
  'dsa-tries-strings',
  'dsa-greedy-union-find',
  'bi-relational-sql',
  'bi-etl-elt-pipelines',
  'bi-kpi-metrics-semantic',
  'bi-data-visualization-dashboards',
  'bi-data-governance-quality',
  'gpu-parallel-pixels',
  'gpu-gemm-matrices',
  'gpu-mixed-precision',
  'gpu-kv-cache-inference',
  'gpu-compute-scaling',
  'k-means',
  'rlhf',
  'rag',
]);

function getCardArchetype(node: KnowledgeNode): CardArchetype {
  if (node.category === 'paper') return 'clipping';
  if (node.category === 'field' || node.category === 'subfield' || node.category === 'dataset') return 'folder';
  if (node.category === 'architecture' || DARKROOM_NODE_IDS.has(node.id)) return 'darkroom';
  if (
    node.category === 'model' ||
    node.category === 'researcher' ||
    node.category === 'application' ||
    POLAROID_NODE_IDS.has(node.id)
  ) {
    return 'polaroid';
  }
  return 'postit';
}

/** Distinct physical widths per artifact archetype so the board NEVER looks like uniform UI cards */
function getArtifactWidth(node: KnowledgeNode): number {
  switch (getCardArchetype(node)) {
    case 'postit':
      return 164; // Square Post-it sticky note
    case 'polaroid':
      return 178; // Instant Polaroid snapshot
    case 'clipping':
      return 208; // Torn newspaper/journal column clipping
    case 'darkroom':
      return 228; // Landscape darkroom photographic exhibit
    default:
      return 198; // Manila case folder
  }
}

/** Short red-marker detective margin scribble per key node */
function getDetectiveMarginNote(node: KnowledgeNode): string {
  const map: Record<string, string> = {
    transformer: 'NO RNN! ALL PARALLEL',
    'self-attention': 'WORDS LINK DIRECTLY',
    cnn: 'SLIDING EDGE FILTERS',
    rnn: 'MEMORY LOOP (SLOW)',
    lstm: 'GATED MEMORY CELL',
    resnet: 'SKIP WIRE -> 152 LAYERS',
    'gpt-3': 'NEXT-TOKEN SCALE',
    bert: 'READS BOTH WAYS!',
    vit: '16x16 IMAGE PATCHES',
    'diffusion-models': 'REVERSE STATIC NOISE',
    backpropagation: 'CHAIN RULE BLAME',
    'gradient-descent': 'WALK DOWNHILL',
    perceptron: 'WEIGHTED SWITCH',
    'ip-2d-convolution': '3x3 SLIDING KERNEL',
    'ip-sobel-edges': 'Gx + Gy GRADIENTS',
    'ip-canny-edge': 'NMS + HYSTERESIS',
    'ip-fourier-fft': 'SPATIAL -> WAVES',
    'ip-sift-hog': 'SCALE-INVARIANT 128D',
    'gpu-cpu-vs-gpu': '4 CORES vs. 16,384',
    'gpu-parallel-pixels': '2M PIXELS AT ONCE',
    'gpu-cuda-simt': '32-THREAD SIMT WARPS',
    'gpu-memory-hierarchy': 'SRAM vs. HBM WALL',
    'gpu-im2col-conv': '2D CONV → GPU GEMM',
    'gpu-gemm-matrices': 'C = A · B + C ENGINE',
    'gpu-tensor-cores': '4×4 MATRIX / 1 CYCLE',
    'gpu-mixed-precision': 'FP16 / BF16 · 4× FAST',
    'gpu-flash-attention': 'SRAM TILING · O(N)',
    'gpu-kv-cache-inference': 'VRAM BW = TOKENS/S',
    'gpu-distributed-clusters': '900 GB/s NVLINK',
    'gpu-compute-scaling': '10⁸× FLOPS BOOM',
    'vid-frames-codecs': 'W × H × T · 100×',
    'vid-optical-flow': 'PIXEL VELOCITY (u,v)',
    'vid-object-tracking': 'ID #42 · SAM 2 MEMORY',
    'vid-spatiotemporal-3d': '3D TUBELET TOKENS',
    'vid-animation-rigging': 'SPLINES · IK · SPLATS',
    'vid-generative-video': '3D DiT · SORA / VEO',
    'aud-waveform-sampling': '16–48 kHz NYQUIST',
    'aud-mel-spectrogram': 'SOUND → 2D IMAGE!',
    'aud-mfcc-hmm': '13-D VOCAL FINGERPRINT',
    'aud-asr-whisper': '680K HRS · 99 LANGS',
    'aud-tts-vocoders': 'MEL → LIFELIKE VOICE',
    'aud-audio-codecs': 'RVQ AUDIO TOKENS',
    'nlp-tfidf-bow': 'BM25 HYBRID SEARCH',
    'nlp-syntax-ner': 'GRAMMAR & ENTITIES',
    'nlp-seq2seq-beam': 'SPARKED ATTENTION!',
    'xr-virtuality-continuum': 'AR · MR · VR SPECTRUM',
    'xr-stereoscopy-optics': 'IPD 63mm · PANCAKE',
    'xr-6dof-tracking-imu': '1000Hz IMU + CAMS',
    'xr-visual-slam': '3D ROOM MAP + ANCHORS',
    'xr-depth-occlusion': 'REAL BLOCKS VIRTUAL',
    'xr-rendering-latency': '< 20ms · TIMEWARP',
    'xr-foveated-rendering': '5° FOVEA · 70% SAVED',
    'xr-hand-body-tracking': 'EYE GAZE + PINCH',
    'xr-spatial-audio-hrtf': '360° HRTF ACOUSTICS',
    'xr-passthrough-optics': 'VST vs. WAVEGUIDES',
    'xr-neural-3d-worlds': '100 FPS CUDA SPLATS',
    'xr-spatial-ai-agents': '3D AR AI COPILOT',
    'dsa-big-o-complexity': 'O(1) → O(n log n) → O(2ⁿ)',
    'dsa-arrays-linked-lists': 'L1 CACHE vs. POINTERS',
    'dsa-stacks-queues': 'LIFO STACK · FIFO QUEUE',
    'dsa-hash-tables': 'O(1) BUCKET LOOKUP',
    'dsa-binary-search-divide': '10⁹ ITEMS IN 30 STEPS',
    'dsa-sorting-algorithms': 'Ω(n log n) · LIVE LAB',
    'dsa-trees-bst-heaps': 'B+ TREES & MIN-HEAP',
    'dsa-tries-strings': 'O(|w|) AUTOCOMPLETE',
    'dsa-graphs-bfs-dfs': 'DAG TOPO → AUTOGRAD!',
    'dsa-shortest-paths-astar': 'f(n) = g(n) + h(n)',
    'dsa-dynamic-programming': 'MEMOIZE → CRUSH O(2ⁿ)',
    'dsa-greedy-union-find': 'KRUSKAL MST · O(α(n))',
    'bi-foundations-oltp-olap': 'OLTP WRITES vs. OLAP',
    'bi-relational-sql': 'JOINS · CTEs · OVER()',
    'bi-dimensional-star-schema': 'FACT + DIMENSIONS',
    'bi-etl-elt-pipelines': 'dbt SQL DAG PIPELINES',
    'bi-columnar-warehouses': 'PARQUET · 50× SCAN',
    'bi-data-lakehouse': 'BRONZE → SILVER → GOLD',
    'bi-olap-cubes-slice-dice': 'SLICE · DICE · LIVE LAB',
    'bi-kpi-metrics-semantic': '1 GOVERNED METRIC',
    'bi-data-visualization-dashboards': 'TUFTE DATA-INK CLARITY',
    'bi-ab-testing-causal': 'CAUSAL LIFT & COHORTS',
    'bi-data-governance-quality': 'LINEAGE · SLA · RBAC',
    'bi-augmented-ai-analytics': 'SEMANTIC TEXT-TO-SQL',
    'ip-morphology': 'ERODE & DILATE',
  };
  return map[node.id] || `KEY CLUE · ${node.year}`;
}

function computeCorkboardLayout(nodeIds: string[], layoutMode: LayoutMode): Record<string, Coord> {
  return computeDeterministicLayout(nodeIds, layoutMode, 'corkboard');
}

export const DetectiveBoardCanvas: React.FC<Props> = ({ canvasRef }) => {
  const {
    activeAtlas,
    activeBoardId,
    layoutMode,
    visibleNodeIds,
    selectedNodeId,
    selectedEdgeId,
    lastExpandedAnchorId,
    tracedPath,
    hideUnrelated,
    activeCategories,
    activeDomain,
    searchQuery,
    timelineMaxYear,
    puzzleFogMode,
    solvedNodeIds,
    isNodeUnlockedInPuzzle,
    nodePositionsRef,
    pendingRestorePositions,
    clearPendingRestorePositions,
    selectNode,
    selectEdge,
    expandNode,
  } = useAtlas();

  const viewportRef = useRef<HTMLDivElement | null>(null);

  const [pan, setPan] = useState<Coord>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(0.78);
  const [positions, setPositions] = useState<Record<string, Coord>>({});
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [hoveredEdgeId, setHoveredEdgeId] = useState<string | null>(null);
  const [hoveredEdgePointer, setHoveredEdgePointer] = useState<Coord | null>(null);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [minimapOpen, setMinimapOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 700 : true,
  );
  const [isMinimapDragging, setIsMinimapDragging] = useState<boolean>(false);

  const cameraAnimRef = useRef<number | null>(null);
  const layoutAnimRef = useRef<number | null>(null);
  const positionsRef = useRef<Record<string, Coord>>({});
  positionsRef.current = positions;

  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const panRef = useRef(pan);
  panRef.current = pan;

  const cancelCameraAnim = useCallback(() => {
    if (cameraAnimRef.current !== null) {
      window.cancelAnimationFrame(cameraAnimRef.current);
      cameraAnimRef.current = null;
    }
  }, []);

  const cancelLayoutAnim = useCallback(() => {
    if (layoutAnimRef.current !== null) {
      window.cancelAnimationFrame(layoutAnimRef.current);
      layoutAnimRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cancelCameraAnim();
      cancelLayoutAnim();
    };
  }, [cancelCameraAnim, cancelLayoutAnim]);

  const animateCameraTo = useCallback(
    (targetPan: Coord, targetZoom: number, durationMs = 340) => {
      cancelCameraAnim();
      const startPan = { ...panRef.current };
      const startZoom = zoomRef.current;

      if (
        durationMs <= 0 ||
        (Math.abs(targetPan.x - startPan.x) < 1 &&
          Math.abs(targetPan.y - startPan.y) < 1 &&
          Math.abs(targetZoom - startZoom) < 0.002)
      ) {
        panRef.current = targetPan;
        zoomRef.current = targetZoom;
        setPan(targetPan);
        setZoom(targetZoom);
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / durationMs);
        const ease = 1 - Math.pow(1 - rawT, 3); // Cubic ease-out
        const nextZoom = startZoom + (targetZoom - startZoom) * ease;
        const nextPan = {
          x: startPan.x + (targetPan.x - startPan.x) * ease,
          y: startPan.y + (targetPan.y - startPan.y) * ease,
        };
        zoomRef.current = nextZoom;
        panRef.current = nextPan;
        setZoom(nextZoom);
        setPan(nextPan);
        if (rawT < 1) {
          cameraAnimRef.current = window.requestAnimationFrame(step);
        } else {
          cameraAnimRef.current = null;
        }
      };
      cameraAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelCameraAnim],
  );

  const animatePositionsTo = useCallback(
    (targetMap: Record<string, Coord>, durationMs = 420) => {
      cancelLayoutAnim();
      const startMap: Record<string, Coord> = {};
      const keys = Object.keys(targetMap);
      let hasMovement = false;

      for (const id of keys) {
        const cur = positionsRef.current[id];
        if (cur) {
          startMap[id] = { ...cur };
          if (Math.hypot(targetMap[id].x - cur.x, targetMap[id].y - cur.y) > 2) {
            hasMovement = true;
          }
        } else {
          startMap[id] = { ...targetMap[id] };
        }
      }

      Object.entries(targetMap).forEach(([id, pos]) => {
        nodePositionsRef.current[id] = { ...pos };
      });

      if (!hasMovement || durationMs <= 0) {
        positionsRef.current = targetMap;
        setPositions(targetMap);
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / durationMs);
        const ease = 1 - Math.pow(1 - rawT, 3);
        const frame: Record<string, Coord> = {};
        for (const id of keys) {
          const s = startMap[id];
          const t = targetMap[id];
          frame[id] = {
            x: s.x + (t.x - s.x) * ease,
            y: s.y + (t.y - s.y) * ease,
          };
        }
        positionsRef.current = frame;
        setPositions(frame);
        if (rawT < 1) {
          layoutAnimRef.current = window.requestAnimationFrame(step);
        } else {
          layoutAnimRef.current = null;
        }
      };
      layoutAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelLayoutAnim, nodePositionsRef],
  );

  const panStartRef = useRef<{ clientX: number; clientY: number; startPan: Coord } | null>(null);
  const dragNodeRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    startPos: Coord;
    moved: boolean;
  } | null>(null);

  const filteredVisibleIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleNodeIds.filter((id) => {
      const node = NODE_MAP[id];
      if (!node) return false;
      if (!activeCategories.includes(node.category)) return false;
      if (activeDomain !== 'all' && !node.domains.includes(activeDomain)) return false;
      if (node.year > timelineMaxYear) return false;
      if (q && !`${node.label} ${node.tagline} ${node.category}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [visibleNodeIds, activeCategories, activeDomain, timelineMaxYear, searchQuery]);

  const filteredSet = useMemo(() => new Set(filteredVisibleIds), [filteredVisibleIds]);

  const visibleEdges = useMemo(
    () => ALL_EDGES.filter((e) => filteredSet.has(e.source) && filteredSet.has(e.target)),
    [filteredSet],
  );

  const fitAllCards = useCallback(
    (coords: Record<string, Coord>, ids: string[], animate = true) => {
      const el = viewportRef.current;
      if (!el || ids.length === 0) return;
      const valid = ids.map((id) => coords[id]).filter(Boolean);
      if (valid.length === 0) return;

      const minX = Math.min(...valid.map((p) => p.x)) - 150;
      const maxX = Math.max(...valid.map((p) => p.x)) + 150;
      const minY = Math.min(...valid.map((p) => p.y)) - 48;
      const maxY = Math.max(...valid.map((p) => p.y)) + 245;

      const w = Math.max(320, maxX - minX);
      const h = Math.max(260, maxY - minY);
      const vw = el.clientWidth || 900;
      const vh = el.clientHeight || 650;
      const isNarrow = vw < 520;
      const padX = isNarrow ? 20 : 72;
      const padY = isNarrow ? 52 : 98;
      const minZ = isNarrow ? 0.24 : 0.36;

      const nextZoom = Math.max(minZ, Math.min(0.96, Math.min((vw - padX) / w, (vh - padY) / h)));
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const nextPan = {
        x: vw / 2 - cx * nextZoom,
        y: vh / 2 - cy * nextZoom,
      };

      if (animate) {
        animateCameraTo(nextPan, nextZoom, 380);
      } else {
        cancelCameraAnim();
        zoomRef.current = nextZoom;
        panRef.current = nextPan;
        setZoom(nextZoom);
        setPan(nextPan);
      }
    },
    [animateCameraTo, cancelCameraAnim],
  );

  const initializedRef = useRef(false);

  useEffect(() => {
    if (pendingRestorePositions) {
      const next: Record<string, Coord> = {};
      for (const id of filteredVisibleIds) {
        if (pendingRestorePositions[id]) next[id] = { ...pendingRestorePositions[id] };
      }
      const computedFallback = computeCorkboardLayout(filteredVisibleIds, layoutMode);
      const merged = { ...computedFallback, ...next };
      setPositions(merged);
      clearPendingRestorePositions();
      initializedRef.current = true;
      window.requestAnimationFrame(() => fitAllCards(merged, filteredVisibleIds));
      return;
    }

    setPositions((prev) => {
      const missing = filteredVisibleIds.filter((id) => !prev[id]);

      if (!initializedRef.current || missing.length >= Math.max(7, filteredVisibleIds.length * 0.65)) {
        const wasInitialized = initializedRef.current;
        initializedRef.current = true;
        const fresh = computeCorkboardLayout(filteredVisibleIds, layoutMode);
        Object.entries(fresh).forEach(([id, pos]) => {
          nodePositionsRef.current[id] = { ...pos };
        });
        window.requestAnimationFrame(() => fitAllCards(fresh, filteredVisibleIds, wasInitialized));
        return fresh;
      }

      if (missing.length === 0) return prev;

      const next = { ...prev };
      const anchorCoord = (lastExpandedAnchorId && prev[lastExpandedAnchorId]) || { x: 0, y: 0 };
      const radius = 290 + Math.min(missing.length * 16, 100);

      missing.forEach((id, idx) => {
        const angle = (2 * Math.PI * idx) / missing.length - Math.PI / 2;
        let candidate = {
          x: anchorCoord.x + Math.cos(angle) * radius,
          y: anchorCoord.y + Math.sin(angle) * (radius * 0.82),
        };
        for (let tries = 0; tries < 8; tries++) {
          const collides = Object.entries(next).some(
            ([otherId, p]) =>
              otherId !== id && Math.hypot(p.x - candidate.x, p.y - candidate.y) < 235,
          );
          if (!collides) break;
          candidate = {
            x: candidate.x + Math.cos(angle + tries * 0.45) * 95,
            y: candidate.y + Math.sin(angle + tries * 0.45) * 85,
          };
        }
        next[id] = candidate;
        nodePositionsRef.current[id] = { ...candidate };
      });
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredVisibleIds, pendingRestorePositions]);

  // Re-run clean deterministic layout & smooth glide whenever the user switches to a different Board!
  const prevBoardIdRef = useRef<string>(activeBoardId);
  useEffect(() => {
    if (prevBoardIdRef.current !== activeBoardId) {
      prevBoardIdRef.current = activeBoardId;
      const fresh = computeCorkboardLayout(filteredVisibleIds, layoutMode);
      animatePositionsTo(fresh, 380);
      window.requestAnimationFrame(() => fitAllCards(fresh, filteredVisibleIds, true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBoardId]);
  const prevLayoutRef = useRef<LayoutMode>(layoutMode);
  useEffect(() => {
    if (prevLayoutRef.current !== layoutMode) {
      prevLayoutRef.current = layoutMode;
      const fresh = computeCorkboardLayout(filteredVisibleIds, layoutMode);
      animatePositionsTo(fresh, 440);
      window.requestAnimationFrame(() => fitAllCards(fresh, filteredVisibleIds, true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layoutMode]);

  useImperativeHandle(
    canvasRef,
    () => ({
      zoomIn: () => {
        const el = viewportRef.current;
        const cx = (el?.clientWidth || 900) / 2;
        const cy = (el?.clientHeight || 650) / 2;
        const curZ = zoomRef.current;
        const nextZ = Math.min(1.85, curZ * 1.22);
        const ratio = nextZ / curZ;
        const curP = panRef.current;
        animateCameraTo(
          { x: cx - (cx - curP.x) * ratio, y: cy - (cy - curP.y) * ratio },
          nextZ,
          240,
        );
      },
      zoomOut: () => {
        const el = viewportRef.current;
        const cx = (el?.clientWidth || 900) / 2;
        const cy = (el?.clientHeight || 650) / 2;
        const curZ = zoomRef.current;
        const nextZ = Math.max(0.22, curZ * 0.82);
        const ratio = nextZ / curZ;
        const curP = panRef.current;
        animateCameraTo(
          { x: cx - (cx - curP.x) * ratio, y: cy - (cy - curP.y) * ratio },
          nextZ,
          240,
        );
      },
      fitView: () => fitAllCards(positionsRef.current, filteredVisibleIds, true),
      runLayout: (mode?: LayoutMode) => {
        const fresh = computeCorkboardLayout(filteredVisibleIds, mode ?? layoutMode);
        animatePositionsTo(fresh, 440);
        window.requestAnimationFrame(() => fitAllCards(fresh, filteredVisibleIds, true));
      },
      centerOnNode: (nodeId: string) => {
        const el = viewportRef.current;
        const pos = positionsRef.current[nodeId];
        if (!el || !pos) return;
        const targetZoom = Math.max(zoomRef.current, 0.92);
        animateCameraTo(
          {
            x: el.clientWidth / 2 - pos.x * targetZoom,
            y: el.clientHeight / 2 - (pos.y + 80) * targetZoom,
          },
          targetZoom,
          380,
        );
      },
    }),
    [animateCameraTo, animatePositionsTo, fitAllCards, filteredVisibleIds, layoutMode],
  );

  // Mac 2-finger pinch-to-zoom, 2-finger trackpad pan, & mouse-wheel zoom (Figma/Miro feel!)

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const zoomAtPoint = (clientX: number, clientY: number, scaleFactor: number) => {
      const rect = el.getBoundingClientRect();
      const mouseX = clientX - rect.left;
      const mouseY = clientY - rect.top;
      const currentZoom = zoomRef.current;
      const nextZoom = Math.max(0.22, Math.min(2.0, currentZoom * scaleFactor));
      const ratio = nextZoom / currentZoom;
      const curPan = panRef.current;
      const nextPan = {
        x: mouseX - (mouseX - curPan.x) * ratio,
        y: mouseY - (mouseY - curPan.y) * ratio,
      };
      zoomRef.current = nextZoom;
      panRef.current = nextPan;
      setZoom(nextZoom);
      setPan(nextPan);
    };

    const onNativeWheel = (e: WheelEvent) => {
      // Always capture wheel/pinch inside the board so Mac 2-finger pinch zooms the MAP, not the whole browser page!
      e.preventDefault();
      cancelCameraAnim();

      // 1. Mac Trackpad 2-finger Pinch-to-Zoom (browsers send ctrlKey: true on trackpad pinch!)
      if (e.ctrlKey || e.metaKey) {
        const clampedDelta = Math.max(-45, Math.min(45, e.deltaY));
        const factor = Math.exp(-clampedDelta * 0.012);
        zoomAtPoint(e.clientX, e.clientY, factor);
        return;
      }

      // 2. Mac Trackpad 2-finger Pan (when horizontal deltaX is present or Shift is held)
      if (Math.abs(e.deltaX) > 1 || e.shiftKey) {
        const curPan = panRef.current;
        const nextPan = {
          x: curPan.x - e.deltaX,
          y: curPan.y - e.deltaY,
        };
        panRef.current = nextPan;
        setPan(nextPan);
        return;
      }

      // 3. Standard Vertical Scroll / Mouse Wheel -> smooth clamped zoom anchored at cursor
      const clampedDelta = Math.max(-80, Math.min(80, e.deltaY));
      const factor = Math.exp(-clampedDelta * 0.0026);
      zoomAtPoint(e.clientX, e.clientY, factor);
    };

    // Prevent Safari macOS native trackpad pinch from zooming the whole page
    let lastGestureScale = 1;
    const onGestureStart = (e: Event) => {
      e.preventDefault();
      lastGestureScale = 1;
    };
    const onGestureChange = (e: Event) => {
      e.preventDefault();
      const ge = e as unknown as { scale?: number; clientX?: number; clientY?: number };
      const scale = ge.scale ?? 1;
      const ratio = scale / (lastGestureScale || 1);
      lastGestureScale = scale;
      const rect = el.getBoundingClientRect();
      zoomAtPoint(ge.clientX ?? rect.left + rect.width / 2, ge.clientY ?? rect.top + rect.height / 2, ratio);
    };

    // Native Mobile 2-Finger Touch Pinch-to-Zoom & Midpoint Pan (Android Chrome & iOS Safari)
    let pinchStartDist = 0;
    let pinchLastMid: Coord | null = null;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        cancelCameraAnim();
        setIsPanning(false);
        dragNodeRef.current = null;
        setDraggingNodeId(null);
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        pinchStartDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        pinchLastMid = { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 };
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStartDist > 0 && pinchLastMid) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        const mid = { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 };

        // Pan smoothly with 2-finger midpoint shift
        const dx = mid.x - pinchLastMid.x;
        const dy = mid.y - pinchLastMid.y;
        const shiftedPan = { x: panRef.current.x + dx, y: panRef.current.y + dy };
        panRef.current = shiftedPan;
        setPan(shiftedPan);

        // Scale around midpoint
        const ratio = dist / pinchStartDist;
        if (Math.abs(ratio - 1) > 0.002) {
          zoomAtPoint(mid.x, mid.y, ratio);
          pinchStartDist = dist;
        }
        pinchLastMid = mid;
      }
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        pinchStartDist = 0;
        pinchLastMid = null;
      }
    };

    el.addEventListener('wheel', onNativeWheel, { passive: false });
    el.addEventListener('gesturestart', onGestureStart, { passive: false });
    el.addEventListener('gesturechange', onGestureChange, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);
    return () => {
      el.removeEventListener('wheel', onNativeWheel);
      el.removeEventListener('gesturestart', onGestureStart);
      el.removeEventListener('gesturechange', onGestureChange);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [cancelCameraAnim]);

  // Re-center gently if container resizes (browser zoom / sidebar drawer)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    let lastW = el.clientWidth;
    let lastH = el.clientHeight;
    const ro = new ResizeObserver(() => {
      const nextW = el.clientWidth;
      const nextH = el.clientHeight;
      if (Math.abs(nextW - lastW) > 12 || Math.abs(nextH - lastH) > 12) {
        const dx = (nextW - lastW) / 2;
        const dy = (nextH - lastH) / 2;
        lastW = nextW;
        lastH = nextH;
        setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('[data-evidence-card="true"], [data-red-string="true"], [data-board-hud="true"]')) {
      return;
    }
    cancelCameraAnim();
    setIsPanning(true);
    panStartRef.current = { clientX: e.clientX, clientY: e.clientY, startPan: { ...panRef.current } };
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragNodeRef.current) {
      const drag = dragNodeRef.current;
      const screenDist = Math.hypot(e.clientX - drag.startClientX, e.clientY - drag.startClientY);
      // Use SCREEN pixels (7px) so Mac trackpad clicks never accidentally trigger drags when zoomed out!
      if (!drag.moved && screenDist < 7) return;
      if (!drag.moved) {
        drag.moved = true;
        setDraggingNodeId(drag.id);
        try {
          viewportRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // ignore if pointer already released
        }
      }
      const dx = (e.clientX - drag.startClientX) / zoomRef.current;
      const dy = (e.clientY - drag.startClientY) / zoomRef.current;
      const updated = { x: drag.startPos.x + dx, y: drag.startPos.y + dy };
      nodePositionsRef.current[drag.id] = updated;
      setPositions((prev) => ({ ...prev, [drag.id]: updated }));
      return;
    }

    if (isPanning && panStartRef.current) {
      const dx = e.clientX - panStartRef.current.clientX;
      const dy = e.clientY - panStartRef.current.clientY;
      const nextPan = {
        x: panStartRef.current.startPan.x + dx,
        y: panStartRef.current.startPan.y + dy,
      };
      panRef.current = nextPan;
      setPan(nextPan);
    }
  };

  const handleBoardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewportRef.current?.hasPointerCapture(e.pointerId)) {
      try {
        viewportRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    if (dragNodeRef.current) {
      const drag = dragNodeRef.current;
      dragNodeRef.current = null;
      setDraggingNodeId(null);
      if (!drag.moved) {
        selectNode(drag.id);
      }
      return;
    }
    if (isPanning) {
      const moved =
        panStartRef.current &&
        Math.hypot(e.clientX - panStartRef.current.clientX, e.clientY - panStartRef.current.clientY) > 7;
      setIsPanning(false);
      panStartRef.current = null;
      if (!moved) {
        selectNode(null);
      }
    }
  };

  const startCardDrag = (e: React.PointerEvent, nodeId: string) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    cancelLayoutAnim();
    const currentPos = positions[nodeId] || { x: 0, y: 0 };
    dragNodeRef.current = {
      id: nodeId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPos: { ...currentPos },
      moved: false,
    };
  };

  const activeFocusId = hoveredNodeId || selectedNodeId;
  const hoveredEdge = hoveredEdgeId ? visibleEdges.find((e) => e.id === hoveredEdgeId) ?? null : null;
  const activeNeighborSet = useMemo(() => {
    if (hoveredEdge) {
      return new Set<string>([hoveredEdge.source, hoveredEdge.target]);
    }
    if (!activeFocusId) return null;
    const set = new Set<string>([activeFocusId]);
    for (const edge of visibleEdges) {
      if (edge.source === activeFocusId) set.add(edge.target);
      if (edge.target === activeFocusId) set.add(edge.source);
    }
    return set;
  }, [activeFocusId, hoveredEdge, visibleEdges]);

  const tracedNodeSet = useMemo(() => (tracedPath ? new Set(tracedPath.nodeIds) : null), [tracedPath]);
  const tracedEdgeSet = useMemo(() => (tracedPath ? new Set(tracedPath.edgeIds) : null), [tracedPath]);

  return (
    <div
      ref={viewportRef}
      onPointerDown={handleBoardPointerDown}
      onPointerMove={handleBoardPointerMove}
      onPointerUp={handleBoardPointerUp}
      onPointerCancel={handleBoardPointerUp}
      className={`bg-detective-corkboard relative h-full w-full touch-none select-none overflow-hidden ${
        isPanning || draggingNodeId ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Camera-locked subtle matte cork texture: physically pans AND zooms with the pinned cards! */}
      <div
        className="corkboard-moving-surface pointer-events-none absolute inset-0 will-change-[background-position,background-size]"
        style={{
          backgroundPosition: `${pan.x}px ${pan.y}px`,
          backgroundSize: `${Math.round(580 * zoom)}px auto`,
        }}
      />

      {/* Warm overhead desk-lamp light pool & subtle vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 62% at 50% 42%, rgba(255, 228, 182, 0.09) 0%, rgba(22, 14, 9, 0.25) 56%, rgba(8, 5, 3, 0.78) 100%)',
        }}
      />

      {/* World Container transformed by pan + zoom */}
      <div
        className="absolute top-0 left-0 origin-top-left will-change-transform"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
        }}
      >
        {/* Subtle world-space corkboard pencil marks, pinholes & archival sector lines that travel with the board */}
        <svg
          className="pointer-events-none absolute top-0 left-0 overflow-visible"
          width="1"
          height="1"
          style={{ zIndex: 2 }}
        >
          {/* Faint chalk/pencil investigation sector arcs & grid ticks */}
          {[-700, -350, 0, 350, 700].map((gx) => (
            <g key={`gx-${gx}`} opacity="0.16">
              <line x1={gx} y1={-900} x2={gx} y2={900} stroke="#e7d2b0" strokeWidth="0.9" strokeDasharray="4 14" />
            </g>
          ))}
          {[-450, 0, 450].map((gy) => (
            <line key={`gy-${gy}`} x1={-1200} y1={gy} x2={1200} y2={gy} stroke="#e7d2b0" strokeOpacity="0.12" strokeWidth="0.9" strokeDasharray="4 14" />
          ))}
          {/* Subtle pencil era annotations written lightly on the cork surface */}
          <text x={-690} y={-410} fill="#e7d2b0" fillOpacity="0.22" fontSize="14" fontFamily='"Special Elite", monospace' letterSpacing="3">
            {activeAtlas === 'image-processing'
              ? 'SECTOR I · PIXELS & SPATIAL FILTERS'
              : activeAtlas === 'gpu-compute'
                ? 'SECTOR I · PARALLEL SILICON & SHADERS'
                : activeAtlas === 'nlp-audio'
                  ? 'SECTOR I · SOUND WAVES & CLASSICAL NLP'
                  : activeAtlas === 'xr-spatial'
                    ? 'SECTOR I · OPTICS, STEREO & 6-DoF'
                    : activeAtlas === 'dsa-core'
                      ? 'SECTOR I · BIG-O, RAM & HASHING'
                      : activeAtlas === 'bi-analytics'
                        ? 'SECTOR I · OLTP/OLAP, SQL & STAR SCHEMAS'
                        : 'SECTOR I · FOUNDATIONS (1950s–1980s)'}
          </text>
          <text x={-105} y={-410} fill="#e7d2b0" fillOpacity="0.22" fontSize="14" fontFamily='"Special Elite", monospace' letterSpacing="3">
            {activeAtlas === 'image-processing'
              ? 'SECTOR II · EDGES, FLOW & MOTION'
              : activeAtlas === 'gpu-compute'
                ? 'SECTOR II · CUDA, HBM WALL & im2col'
                : activeAtlas === 'nlp-audio'
                  ? 'SECTOR II · SPECTROGRAMS & SEQ2SEQ'
                  : activeAtlas === 'xr-spatial'
                    ? 'SECTOR II · SLAM, DEPTH & TIMEWARP'
                    : activeAtlas === 'dsa-core'
                      ? 'SECTOR II · SORTING, TREES & TRIES'
                      : activeAtlas === 'bi-analytics'
                        ? 'SECTOR II · ELT, PARQUET & LAKEHOUSE'
                        : 'SECTOR II · DEEP ARCHITECTURES'}
          </text>
          <text x={450} y={-410} fill="#e7d2b0" fillOpacity="0.22" fontSize="14" fontFamily='"Special Elite", monospace' letterSpacing="3">
            {activeAtlas === 'image-processing'
              ? 'SECTOR III · ANIMATION & GENERATIVE VIDEO'
              : activeAtlas === 'gpu-compute'
                ? 'SECTOR III · TENSOR CORES & AI CLUSTERS'
                : activeAtlas === 'nlp-audio'
                  ? 'SECTOR III · WHISPER, TTS & VOICE AI'
                  : activeAtlas === 'xr-spatial'
                    ? 'SECTOR III · 3D AUDIO, 3DGS & SPATIAL AI'
                    : activeAtlas === 'dsa-core'
                      ? 'SECTOR III · GRAPHS, A* & DYNAMIC PROG.'
                      : activeAtlas === 'bi-analytics'
                        ? 'SECTOR III · OLAP, KPIs, A/B & AI BI'
                        : 'SECTOR III · ATTENTION & FRONTIER'}
          </text>
          {/* Tiny scattered old pinholes & subtle thumbtack rings on the cork */}
          {[
            [-540, -220], [-210, -290], [160, -240], [520, -180],
            [-610, 190], [-140, 260], [280, 240], [640, 140],
          ].map(([px, py], i) => (
            <g key={`hole-${i}`} opacity="0.34">
              <circle cx={px} cy={py} r={2.2} fill="#0e0906" />
              <circle cx={px + 8} cy={py - 5} r={1.4} fill="#0e0906" />
            </g>
          ))}
        </svg>
        {/* ================= INTERACTIVE HIT LAYER FOR RED STRINGS (zIndex 15: BEHIND cards so strings NEVER steal clicks meant for cards, while 100% clickable on exposed yarn!) ================= */}
        <svg
          className="pointer-events-none absolute top-0 left-0 overflow-visible"
          width="1"
          height="1"
          style={{ zIndex: 15 }}
        >
          {visibleEdges.map((edge) => {
            const p1 = positions[edge.source];
            const p2 = positions[edge.target];
            if (!p1 || !p2) return null;
            const x1 = p1.x;
            const y1 = p1.y + PIN_OFFSET_Y;
            const x2 = p2.x;
            const y2 = p2.y + PIN_OFFSET_Y;
            const dist = Math.hypot(x2 - x1, y2 - y1);
            const sag = Math.min(82, Math.max(20, dist * 0.155));
            const cx = (x1 + x2) / 2;
            const cy = (y1 + y2) / 2 + sag;
            const pathD = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

            return (
              <path
                key={`hit-${edge.id}`}
                data-red-string="true"
                d={pathD}
                fill="none"
                stroke="transparent"
                strokeWidth={18}
                className="pointer-events-auto cursor-pointer"
                onClick={(ev) => {
                  ev.stopPropagation();
                  selectEdge(edge.id);
                }}
                onMouseEnter={(ev) => {
                  setHoveredEdgeId(edge.id);
                  const rect = viewportRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredEdgePointer({ x: ev.clientX - rect.left, y: ev.clientY - rect.top });
                  }
                }}
                onMouseMove={(ev) => {
                  const rect = viewportRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredEdgePointer({ x: ev.clientX - rect.left, y: ev.clientY - rect.top });
                  }
                }}
                onMouseLeave={() => {
                  setHoveredEdgeId(null);
                  setHoveredEdgePointer(null);
                }}
              />
            );
          })}
        </svg>

        {/* ================= VISUAL KNOTTED RED YARN STRINGS LAYER (in front of pinned photos, thumbtack-to-thumbtack, pointer-events-none so card clicks NEVER get occluded!) ================= */}
        <svg
          className="pointer-events-none absolute top-0 left-0 overflow-visible"
          width="1"
          height="1"
          style={{ zIndex: 38 }}
        >
          {visibleEdges.map((edge) => {
            const p1 = positions[edge.source];
            const p2 = positions[edge.target];
            if (!p1 || !p2) return null;

            const x1 = p1.x;
            const y1 = p1.y + PIN_OFFSET_Y;
            const x2 = p2.x;
            const y2 = p2.y + PIN_OFFSET_Y;

            const dist = Math.hypot(x2 - x1, y2 - y1);
            const sag = Math.min(82, Math.max(20, dist * 0.155));
            const cx = (x1 + x2) / 2;
            const cy = (y1 + y2) / 2 + sag;

            const pathD = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
            const shadowD = `M ${x1 + 3} ${y1 + 10} Q ${cx + 5} ${cy + 14} ${x2 + 3} ${y2 + 10}`;

            const midX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
            const midY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
            const tagTilt = ((hashString(edge.id) % 11) - 5) * 0.7;

            const isSelectedEdge = selectedEdgeId === edge.id;
            const isHoveredEdge = hoveredEdgeId === edge.id;
            const isTraced = tracedEdgeSet?.has(edge.id) ?? false;
            const isConnectedToActive =
              activeFocusId === edge.source || activeFocusId === edge.target || isHoveredEdge;

            const dimmed =
              (hoveredEdge && !isHoveredEdge) ||
              (tracedEdgeSet && !isTraced) ||
              (hideUnrelated && activeFocusId && !isConnectedToActive && !isSelectedEdge);

            const baseYarn = isTraced
              ? '#D97706'
              : isHoveredEdge || isSelectedEdge
                ? '#F87171'
                : isConnectedToActive
                  ? '#DC2626'
                  : '#991B1B';

            const highlightYarn = isTraced ? '#FDE68A' : isHoveredEdge || isConnectedToActive || isSelectedEdge ? '#FECACA' : '#DC2626';
            const strokeWidth = isHoveredEdge || isSelectedEdge || isTraced ? 4.8 : isConnectedToActive ? 3.5 : 2.6;
            const relCfg = RELATIONSHIP_CONFIG[edge.type];

            // Compute directional tangent angle at the quadratic Bezier midpoint (t=0.5)
            // Derivative of Q(t) at t=0.5 is simply (P2 - P0)!
            const dirAngleDeg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
            // Point slightly past midpoint (t=0.62) for the directional arrowhead
            const tArr = 0.62;
            const invT = 1 - tArr;
            const arrX = invT * invT * x1 + 2 * invT * tArr * cx + tArr * tArr * x2;
            const arrY = invT * invT * y1 + 2 * invT * tArr * cy + tArr * tArr * y2;
            const arrAngleDeg =
              (Math.atan2(
                2 * invT * (cy - y1) + 2 * tArr * (y2 - cy),
                2 * invT * (cx - x1) + 2 * tArr * (x2 - cx),
              ) *
                180) /
              Math.PI;

            return (
              <g
                key={edge.id}
                className="pointer-events-none transition-opacity duration-200"
                style={{ opacity: dimmed ? 0.14 : isHoveredEdge || isConnectedToActive || isSelectedEdge || isTraced ? 1 : 0.84 }}
              >
                {/* Deep cast shadow of hanging yarn onto the corkboard & photos beneath */}
                <path
                  d={shadowD}
                  fill="none"
                  stroke="rgba(0,0,0,0.58)"
                  strokeWidth={strokeWidth + 2}
                  strokeLinecap="round"
                />

                {/* Core thick wool yarn cord */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={baseYarn}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                />

                {/* Twisted wool texture strand */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={highlightYarn}
                  strokeOpacity={isHoveredEdge || isConnectedToActive || isSelectedEdge ? 0.92 : 0.4}
                  strokeWidth={1.4}
                  strokeDasharray={isHoveredEdge || isConnectedToActive || isSelectedEdge || isTraced ? '5 10' : '2 4'}
                  strokeLinecap="round"
                  className={isHoveredEdge || isConnectedToActive || isSelectedEdge || isTraced ? 'yarn-flow' : undefined}
                />

                {/* Directional crimson arrow along the string showing Source -> Target flow */}
                {(isHoveredEdge || isConnectedToActive || isSelectedEdge || isTraced) && (
                  <>
                    <g transform={`translate(${arrX}, ${arrY}) rotate(${arrAngleDeg})`}>
                      <polygon
                        points="7,0 -5,-5 -2,0 -5,5"
                        fill={isTraced ? '#FDE68A' : isHoveredEdge ? '#FFFFFF' : '#FCA5A5'}
                        stroke={baseYarn}
                        strokeWidth={1}
                      />
                    </g>
                    {/* Live animated signal bead gliding Source -> Target along the yarn */}
                    <circle
                      r={isHoveredEdge || isTraced || isSelectedEdge ? 3.8 : 2.8}
                      fill={isTraced ? '#FDE68A' : '#FFE4E6'}
                      style={{ filter: 'drop-shadow(0 0 6px rgba(248,113,113,0.95))' }}
                    >
                      <animateMotion
                        dur={isTraced || isHoveredEdge ? '1.6s' : '2.4s'}
                        repeatCount="indefinite"
                        path={pathD}
                      />
                    </circle>
                  </>
                )}

                {/* Tiny red yarn wrap knot around both thumbtack pins */}
                <circle cx={x1} cy={y1} r={isHoveredEdge ? 6 : 4.2} fill="none" stroke={baseYarn} strokeWidth={isHoveredEdge ? 2.4 : 1.8} />
                <circle cx={x2} cy={y2} r={isHoveredEdge ? 6 : 4.2} fill="none" stroke={baseYarn} strokeWidth={isHoveredEdge ? 2.4 : 1.8} />

                {/* Hand-typed masking-tape tag stuck onto the middle of red strings (clickable directly!) */}
                {(isHoveredEdge || isConnectedToActive || isSelectedEdge || isTraced || zoom >= 0.62) && (
                  <g
                    data-red-string="true"
                    className="pointer-events-auto cursor-pointer"
                    onClick={(ev) => {
                      ev.stopPropagation();
                      selectEdge(edge.id);
                    }}
                    onMouseEnter={(ev) => {
                      setHoveredEdgeId(edge.id);
                      const rect = viewportRef.current?.getBoundingClientRect();
                      if (rect) {
                        setHoveredEdgePointer({ x: ev.clientX - rect.left, y: ev.clientY - rect.top });
                      }
                    }}
                    onMouseMove={(ev) => {
                      const rect = viewportRef.current?.getBoundingClientRect();
                      if (rect) {
                        setHoveredEdgePointer({ x: ev.clientX - rect.left, y: ev.clientY - rect.top });
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredEdgeId(null);
                      setHoveredEdgePointer(null);
                    }}
                    transform={`translate(${midX}, ${midY}) rotate(${isHoveredEdge ? 0 : Math.max(-10, Math.min(10, tagTilt || dirAngleDeg * 0.04))})`}
                  >
                    <rect
                      x={-38}
                      y={-10}
                      width={76}
                      height={19}
                      rx={1.5}
                      fill={isHoveredEdge || isSelectedEdge ? '#B91C1C' : isTraced ? '#92400E' : '#EFE3C2'}
                      stroke={isHoveredEdge || isSelectedEdge ? '#FECACA' : '#8C6D46'}
                      strokeWidth={isHoveredEdge ? 1.3 : 0.8}
                      style={{ filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.65))' }}
                    />
                    <text
                      x={0}
                      y={3}
                      textAnchor="middle"
                      fill={isHoveredEdge || isSelectedEdge || isTraced ? '#FFFBEB' : '#291B10'}
                      fontSize="8.2"
                      fontWeight="700"
                      fontFamily='"Special Elite", "Courier New", monospace'
                    >
                      {relCfg.label.toUpperCase()}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* ================= DISTINCT PHYSICAL EVIDENCE ARTIFACTS ================= */}
        {filteredVisibleIds.map((id) => {
          const node = NODE_MAP[id];
          const pos = positions[id];
          if (!node || !pos) return null;

          const isSelected = selectedNodeId === id;
          const isHovered = hoveredNodeId === id;
          const isDragging = draggingNodeId === id;
          const isTraced = tracedNodeSet?.has(id) ?? false;
          const isNeighbor = activeNeighborSet?.has(id) ?? false;
          const isSolved = solvedNodeIds.includes(id);
          const isLocked = puzzleFogMode && !isNodeUnlockedInPuzzle(id);
          const hiddenCount = getNeighborIds(id).filter((n) => !visibleNodeIds.includes(n)).length;

          const dimmed =
            (hoveredEdge && !isNeighbor) ||
            (tracedNodeSet && !isTraced) ||
            (hideUnrelated && activeFocusId && !isNeighbor);

          const isLinkedToHoveredEdge = Boolean(hoveredEdge && (hoveredEdge.source === id || hoveredEdge.target === id));
          const tracedStepIndex = tracedPath ? tracedPath.nodeIds.indexOf(id) : -1;
          const isRecommendedStart =
            tracedPath !== null && tracedStepIndex === tracedPath.recommendedStartIndex;
          const isTracedGoal =
            tracedPath !== null && tracedStepIndex === tracedPath.nodeIds.length - 1;

          const tilt = isSelected || isDragging || isLinkedToHoveredEdge ? 0 : getCardTilt(id);

          return (
            <PhysicalArtifact
              key={id}
              node={node}
              pos={pos}
              tilt={tilt}
              isSelected={isSelected || isLinkedToHoveredEdge}
              isHovered={isHovered}
              isDragging={isDragging}
              isTraced={isTraced}
              tracedStepIndex={tracedStepIndex}
              isRecommendedStart={isRecommendedStart}
              isTracedGoal={isTracedGoal}
              isSolved={isSolved}
              isLocked={isLocked}
              dimmed={Boolean(dimmed)}
              hiddenCount={hiddenCount}
              onPointerDown={(e) => startCardDrag(e, id)}
              onDoubleClick={(e) => {
                e.stopPropagation();
                expandNode(id);
              }}
              onExpandClick={(e) => {
                e.stopPropagation();
                expandNode(id);
              }}
              onHoverStart={() => setHoveredNodeId(id)}
              onHoverEnd={() => setHoveredNodeId((curr) => (curr === id ? null : curr))}
            />
          );
        })}
      </div>

      {/* Rich Archival Connection Preview Tooltip when hovering ANY Red Yarn String */}
      {hoveredEdge && hoveredEdgePointer && (() => {
        const src = NODE_MAP[hoveredEdge.source];
        const tgt = NODE_MAP[hoveredEdge.target];
        const rel = RELATIONSHIP_CONFIG[hoveredEdge.type];
        const primaryEv = hoveredEdge.evidence[0];
        const vw = viewportRef.current?.clientWidth || 900;
        const vh = viewportRef.current?.clientHeight || 650;
        const cardW = 310;
        const left = Math.max(12, Math.min(vw - cardW - 12, hoveredEdgePointer.x - cardW / 2));
        const showBelow = hoveredEdgePointer.y < 165;
        const top = showBelow
          ? Math.min(vh - 165, hoveredEdgePointer.y + 18)
          : Math.max(12, hoveredEdgePointer.y - 154);

        return (
          <div
            className="pointer-events-none absolute z-50 w-[310px] rounded-xl border border-amber-200/35 bg-[#18110C]/95 p-3.5 text-left shadow-[0_22px_44px_rgba(0,0,0,0.9)] backdrop-blur-md"
            style={{ left, top }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded bg-rose-600/90 px-2 py-0.5 font-typewriter text-[10px] font-bold uppercase tracking-wider text-amber-50">
                {rel.label}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold ${
                  hoveredEdge.status === 'verified'
                    ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                }`}
              >
                {hoveredEdge.status === 'verified' ? '✓ Verified Proof' : 'Inferred Link'}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-bold text-amber-50">
              <span>{src?.shortLabel || src?.label}</span>
              <span className="font-mono text-rose-400">──▶</span>
              <span>{tgt?.shortLabel || tgt?.label}</span>
            </div>

            <p className="mt-1.5 text-[11px] leading-relaxed text-amber-100/85">
              {hoveredEdge.explanation}
            </p>

            {primaryEv && (
              <div className="mt-2 border-t border-amber-200/15 pt-1.5 font-mono text-[9.5px] text-amber-300/85">
                Source: {primaryEv.title} ({primaryEv.year})
              </div>
            )}
            <div className="mt-1 text-[9.5px] font-semibold text-rose-300/90">
              Click red string to inspect full Evidence File
            </div>
          </div>
        );
      })()}

      {/* ================= INTERACTIVE RADAR MINIMAP + LIVE ZOOM HUD ================= */}
      {filteredVisibleIds.length > 0 && (() => {
        const coordsList = filteredVisibleIds
          .map((id) => ({ id, pos: positions[id] }))
          .filter((item): item is { id: string; pos: Coord } => Boolean(item.pos));
        if (coordsList.length === 0) return null;

        const minX = Math.min(...coordsList.map((c) => c.pos.x)) - 220;
        const maxX = Math.max(...coordsList.map((c) => c.pos.x)) + 220;
        const minY = Math.min(...coordsList.map((c) => c.pos.y)) - 120;
        const maxY = Math.max(...coordsList.map((c) => c.pos.y)) + 280;
        const worldW = Math.max(500, maxX - minX);
        const worldH = Math.max(360, maxY - minY);

        const mapW = 168;
        const mapH = 104;
        const scale = Math.min((mapW - 14) / worldW, (mapH - 14) / worldH);
        const offsetX = (mapW - worldW * scale) / 2;
        const offsetY = (mapH - worldH * scale) / 2;

        const toMapX = (wx: number) => offsetX + (wx - minX) * scale;
        const toMapY = (wy: number) => offsetY + (wy - minY) * scale;

        const vw = viewportRef.current?.clientWidth || 1000;
        const vh = viewportRef.current?.clientHeight || 680;
        const viewWorldLeft = -pan.x / zoom;
        const viewWorldTop = -pan.y / zoom;
        const viewWorldW = vw / zoom;
        const viewWorldH = vh / zoom;

        const rectX = Math.max(2, Math.min(mapW - 12, toMapX(viewWorldLeft)));
        const rectY = Math.max(2, Math.min(mapH - 12, toMapY(viewWorldTop)));
        const rectW = Math.max(14, Math.min(mapW - rectX - 2, viewWorldW * scale));
        const rectH = Math.max(10, Math.min(mapH - rectY - 2, viewWorldH * scale));

        const jumpFromMinimapEvent = (ev: React.PointerEvent<SVGSVGElement>, smooth: boolean) => {
          const bounds = ev.currentTarget.getBoundingClientRect();
          const mx = ev.clientX - bounds.left;
          const my = ev.clientY - bounds.top;
          const targetWorldX = minX + (mx - offsetX) / scale;
          const targetWorldY = minY + (my - offsetY) / scale;
          const nextPan = {
            x: vw / 2 - targetWorldX * zoomRef.current,
            y: vh / 2 - targetWorldY * zoomRef.current,
          };
          if (smooth) {
            animateCameraTo(nextPan, zoomRef.current, 240);
          } else {
            cancelCameraAnim();
            panRef.current = nextPan;
            setPan(nextPan);
          }
        };

        return (
          <div
            data-board-hud="true"
            className="absolute right-3 bottom-14 z-20 hidden flex-col items-end sm:flex"
          >
            {minimapOpen ? (
              <div className="overflow-hidden rounded-xl border border-amber-200/20 bg-[#120E0B]/90 shadow-[0_14px_34px_rgba(0,0,0,0.78)] backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 px-2.5 py-1">
                  <div className="flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-amber-200/90">
                    <MapIcon className="h-3 w-3 text-rose-400" />
                    <span>Atlas Map</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold tabular-nums text-amber-100">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setMinimapOpen(false)}
                      className="rounded p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                      title="Minimize radar map"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <svg
                  width={mapW}
                  height={mapH}
                  className="block cursor-crosshair select-none"
                  onPointerDown={(ev) => {
                    ev.stopPropagation();
                    ev.currentTarget.setPointerCapture(ev.pointerId);
                    setIsMinimapDragging(true);
                    jumpFromMinimapEvent(ev, true);
                  }}
                  onPointerMove={(ev) => {
                    if (!isMinimapDragging) return;
                    ev.stopPropagation();
                    jumpFromMinimapEvent(ev, false);
                  }}
                  onPointerUp={(ev) => {
                    ev.stopPropagation();
                    setIsMinimapDragging(false);
                    if (ev.currentTarget.hasPointerCapture(ev.pointerId)) {
                      ev.currentTarget.releasePointerCapture(ev.pointerId);
                    }
                  }}
                >
                  <rect width={mapW} height={mapH} fill="#16110D" />
                  {/* Miniature red yarn threads */}
                  {visibleEdges.map((edge) => {
                    const p1 = positions[edge.source];
                    const p2 = positions[edge.target];
                    if (!p1 || !p2) return null;
                    const traced = tracedEdgeSet?.has(edge.id);
                    return (
                      <line
                        key={`mini-e-${edge.id}`}
                        x1={toMapX(p1.x)}
                        y1={toMapY(p1.y)}
                        x2={toMapX(p2.x)}
                        y2={toMapY(p2.y)}
                        stroke={traced ? '#F59E0B' : '#B91C1C'}
                        strokeOpacity={traced ? 0.95 : 0.45}
                        strokeWidth={traced ? 1.4 : 0.85}
                      />
                    );
                  })}
                  {/* Miniature pinned exhibit cards */}
                  {coordsList.map(({ id, pos }) => {
                    const selected = id === selectedNodeId;
                    const traced = tracedNodeSet?.has(id);
                    const solved = solvedNodeIds.includes(id);
                    return (
                      <circle
                        key={`mini-n-${id}`}
                        cx={toMapX(pos.x)}
                        cy={toMapY(pos.y)}
                        r={selected ? 3.8 : traced ? 3.2 : 2.3}
                        fill={
                          selected
                            ? '#FB7185'
                            : traced
                              ? '#FBBF24'
                              : solved
                                ? '#34D399'
                                : '#E7D5B4'
                        }
                        stroke={selected ? '#FFFFFF' : 'none'}
                        strokeWidth={selected ? 1 : 0}
                      />
                    );
                  })}
                  {/* Live interactive viewport frame */}
                  <rect
                    x={rectX}
                    y={rectY}
                    width={rectW}
                    height={rectH}
                    rx={2.5}
                    fill="rgba(245, 158, 11, 0.12)"
                    stroke="#FBBF24"
                    strokeWidth={1.2}
                    strokeOpacity={0.85}
                  />
                </svg>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMinimapOpen(true)}
                className="flex items-center gap-1.5 rounded-lg border border-amber-200/20 bg-[#14100D]/90 px-2.5 py-1.5 font-mono text-[10px] font-bold text-amber-100 shadow-lg backdrop-blur-md transition hover:border-amber-300/45"
                title="Open Interactive Radar Minimap"
              >
                <MapIcon className="h-3 w-3 text-rose-400" />
                <span>Map · {Math.round(zoom * 100)}%</span>
              </button>
            )}
          </div>
        );
      })()}

      {/* Empty filter fallback */}
      {filteredVisibleIds.length === 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-xl border border-amber-200/20 bg-[#18110c]/95 px-6 py-4 text-center shadow-2xl">
            <p className="font-typewriter text-base text-amber-100">NO EVIDENCE PINNED FOR THIS FILTER</p>
            <p className="mt-1 text-xs text-amber-200/60">Advance the historical timeline or reset filters to unseal case files.</p>
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   PHYSICAL ARTIFACTS — 5 COMPLETELY DISTINCT REAL-WORLD OBJECT ARCHETYPES
   ========================================================================= */
interface ArtifactProps {
  node: KnowledgeNode;
  pos: Coord;
  tilt: number;
  isSelected: boolean;
  isHovered: boolean;
  isDragging: boolean;
  isTraced: boolean;
  tracedStepIndex: number;
  isRecommendedStart: boolean;
  isTracedGoal: boolean;
  isSolved: boolean;
  isLocked: boolean;
  dimmed: boolean;
  hiddenCount: number;
  onPointerDown: (e: React.PointerEvent) => void;
  onDoubleClick: (e: React.MouseEvent) => void;
  onExpandClick: (e: React.MouseEvent) => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

const PhysicalArtifact: React.FC<ArtifactProps> = ({
  node,
  pos,
  tilt,
  isSelected,
  isHovered,
  isDragging,
  isTraced,
  tracedStepIndex,
  isRecommendedStart,
  isTracedGoal,
  isSolved,
  isLocked,
  dimmed,
  hiddenCount,
  onPointerDown,
  onDoubleClick,
  onExpandClick,
  onHoverStart,
  onHoverEnd,
}) => {
  const width = getArtifactWidth(node);
  const archetype = getCardArchetype(node);
  const zIndex = isDragging ? 48 : isSelected ? 34 : isHovered ? 28 : 20;
  const marginNote = getDetectiveMarginNote(node);
  const yearShort = `'${String(node.year).slice(-2)}`;

  const pinClass =
    isSelected || isTraced
      ? 'bg-gradient-to-br from-amber-200 via-amber-500 to-amber-800'
      : node.category === 'paper'
        ? 'bg-gradient-to-br from-yellow-200 via-amber-500 to-amber-900'
        : 'bg-gradient-to-br from-red-400 via-red-600 to-red-950';

  const selectionRing = isSelected
    ? 'ring-2 ring-rose-400/90 shadow-[0_26px_44px_-8px_rgba(0,0,0,0.9),0_0_32px_rgba(224,82,82,0.45)]'
    : isTraced
      ? 'ring-2 ring-amber-400 shadow-[0_22px_38px_-8px_rgba(0,0,0,0.85)]'
      : '';

  // Subtle physical red-marker lead pull tab tucked at bottom-right (replaces artificial SaaS button!)
  const LeadTab = hiddenCount > 0 && (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onExpandClick}
      title={`Pull ${hiddenCount} connected lead${hiddenCount === 1 ? '' : 's'} onto the corkboard`}
      className="absolute -right-2 -bottom-2.5 z-40 -rotate-3 rounded-sm border border-[#7f1d1d]/70 bg-[#f6e8c8] px-1.5 py-0.5 font-hand text-[13px] font-bold leading-none text-[#991b1b] shadow-md transition hover:scale-110 hover:bg-[#b91c1c] hover:text-white"
    >
      +{hiddenCount} leads
    </button>
  );

  // Glossy 3D thumbtack positioned precisely at (width/2, PIN_OFFSET_Y) so red yarn knots straight onto it
  const Thumbtack = (
    <div
      className={`thumbtack-pin pointer-events-none absolute top-[5px] left-1/2 z-40 h-4 w-4 -translate-x-1/2 rounded-full ring-1 ring-black/50 ${pinClass}`}
    >
      <div className="absolute top-[2px] left-[3px] h-1.5 w-1.5 rounded-full bg-white/80" />
    </div>
  );

  // Numbered step badge shown on the card when Guided Focus / Root-to-Target trail is active
  const TracedStepBadge = tracedStepIndex >= 0 && (
    <div
      className={`pointer-events-none absolute -top-3.5 -left-2 z-50 flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-lg ring-1 ${
        isRecommendedStart
          ? 'bg-emerald-500 text-slate-950 ring-emerald-200'
          : isTracedGoal
            ? 'bg-rose-600 text-white ring-rose-300'
            : 'bg-amber-400 text-slate-950 ring-amber-200'
      }`}
    >
      <span>Step {tracedStepIndex + 1}</span>
      {isRecommendedStart ? (
        <span>· Start</span>
      ) : isTracedGoal ? (
        <span>· Goal</span>
      ) : tracedStepIndex === 0 ? (
        <span>· Root</span>
      ) : null}
    </div>
  );

  return (
    <motion.div
      data-evidence-card="true"
      initial={{ scale: 0.74, opacity: 0, y: -16 }}
      animate={{
        scale: isDragging ? 1.05 : isSelected ? 1.035 : isHovered ? 1.028 : 1,
        y: isDragging ? -6 : isHovered ? -4 : 0,
        opacity: dimmed ? 0.2 : isLocked ? 0.52 : 1,
        rotate: tilt,
      }}
      transition={{ type: 'spring', stiffness: 330, damping: 24 }}
      onPointerDown={onPointerDown}
      onDoubleClick={onDoubleClick}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      style={{
        position: 'absolute',
        left: pos.x - width / 2,
        top: pos.y,
        width,
        zIndex,
      }}
      className="group cursor-grab active:cursor-grabbing"
    >
      {TracedStepBadge}
      {/* ====================================================================
          ARCHETYPE 1: SQUARE CURLED POST-IT STICKY NOTE (Core Concepts)
         ==================================================================== */}
      {archetype === 'postit' && (
        <div
          className={`postit-note relative min-h-[152px] px-3.5 pt-6 pb-3.5 text-[#1e1710] ${selectionRing}`}
          style={
            hashString(node.id) % 3 === 0
              ? { background: 'linear-gradient(155deg, #efe7b6 0%, #e4d898 68%, #d6c57a 100%)' }
              : undefined
          }
        >
          {Thumbtack}
          <div className="font-typewriter text-[8.5px] uppercase tracking-widest text-[#7c5818]">
            {node.year} · NOTE
          </div>
          <h3 className="mt-1 font-hand text-[21px] font-bold leading-[1.05] text-[#1c140d]">
            {isLocked ? (
              <span className="inline-flex items-center gap-1 text-stone-700">
                <Lock className="h-3.5 w-3.5" /> {node.shortLabel || node.label}
              </span>
            ) : (
              <span className="decoration-[#b91c1c]/65 decoration-2 underline-offset-2 underline">
                {node.shortLabel || node.label}
              </span>
            )}
          </h3>
          <p className="mt-1.5 line-clamp-3 font-hand text-[14.5px] leading-[1.15] text-[#3a2a19]">
            {isLocked ? 'Locked clue — solve earlier pieces first.' : node.tagline}
          </p>
          {isSolved && (
            <div className="rubber-stamp pointer-events-none absolute right-2 bottom-2.5 -rotate-12 px-1 py-0.5 font-typewriter text-[7.5px] font-bold text-emerald-900">
              SOLVED
            </div>
          )}
          {LeadTab}
        </div>
      )}

      {/* ====================================================================
          ARCHETYPE 2: INSTANT-FILM POLAROID SNAPSHOT (Models, Pioneers, Visual Labs)
         ==================================================================== */}
      {archetype === 'polaroid' && (
        <div className={`polaroid-frame relative rounded-[2px] p-2.5 pb-4 text-[#1c1712] ${selectionRing}`}>
          {/* Ripped masking tape corner */}
          <div className="masking-tape pointer-events-none absolute -top-2.5 left-3 z-30 h-4 w-12 -rotate-12" />
          {Thumbtack}

          {/* Unique per-concept visual plate inside Polaroid frame */}
          <div className="relative mt-1.5 h-[112px] w-full overflow-hidden bg-[#14100d] shadow-inner">
            <ExhibitVisualPlate node={node} isLocked={isLocked} />
            <span className="pointer-events-none absolute right-1.5 bottom-1 font-mono text-[9.5px] font-bold tracking-widest text-amber-400/95 drop-shadow-[0_0_4px_rgba(245,158,11,0.85)]">
              {yearShort}
            </span>
          </div>

          {/* Wide Polaroid bottom chin with handwritten Sharpie label */}
          <div className="mt-2 px-0.5 text-center">
            <h3 className="font-hand text-[20px] font-bold leading-none text-[#1a1410]">
              {node.shortLabel || node.label}
            </h3>
            <div className="mt-1 font-typewriter text-[8.5px] uppercase tracking-wider text-[#6e241c]">
              {marginNote}
            </div>
          </div>

          {isSolved && (
            <div className="rubber-stamp pointer-events-none absolute top-5 right-2.5 rotate-12 bg-[#f8f5ee]/70 px-1 py-0.5 font-typewriter text-[7.5px] font-bold text-emerald-900">
              VERIFIED
            </div>
          )}
          {LeadTab}
        </div>
      )}

      {/* ====================================================================
          ARCHETYPE 3: TORN ACADEMIC / NEWSPAPER CLIPPING (Research Papers)
         ==================================================================== */}
      {archetype === 'clipping' && (
        <div className={`relative ${isSelected ? 'drop-shadow-[0_0_16px_rgba(224,82,82,0.75)]' : ''}`}>
          <div className="torn-clipping relative px-3.5 pt-6 pb-7 text-[#1d1711]">
            {Thumbtack}
            <div className="border-b border-[#4a3b2a]/40 pb-1 font-typewriter text-[8px] uppercase tracking-widest text-[#5e4a35]">
              {node.paperDetails?.venue?.split('(')[0].trim() || 'ARCHIVE JOURNAL'} · {node.year}
            </div>
            <h3 className="mt-1.5 font-editorial text-[14px] font-extrabold leading-[1.15] text-[#17120c]">
              {node.shortLabel || node.label}
            </h3>
            {node.paperDetails && (
              <div className="mt-1 font-serif text-[9.5px] italic text-[#4d3e2f]">
                {node.paperDetails.authors.slice(0, 2).join(', ')}
                {node.paperDetails.authors.length > 2 ? ' et al.' : ''}
              </div>
            )}
            <p className="mt-1.5 line-clamp-3 font-serif text-[10px] leading-[1.3] text-[#2e241a]">
              {node.paperDetails?.keyContribution || node.tagline}
            </p>
            <div className="rubber-stamp pointer-events-none absolute right-3 bottom-5 -rotate-6 px-1.5 py-0.5 font-typewriter text-[7.5px] font-bold text-[#991b1b]">
              PRIMARY PROOF
            </div>
          </div>
          {LeadTab}
        </div>
      )}

      {/* ====================================================================
          ARCHETYPE 4: DARKROOM PHOTO EXHIBIT + RED CHINAGRAPH (Architectures & Visual Algos)
         ==================================================================== */}
      {archetype === 'darkroom' && (
        <div className={`darkroom-exhibit relative rounded-[1px] ${selectionRing}`}>
          {/* Diagonal masking tape strips on top corners */}
          <div className="masking-tape pointer-events-none absolute -top-2.5 left-2 z-30 h-3.5 w-11 -rotate-12" />
          <div className="masking-tape pointer-events-none absolute -top-2.5 right-2 z-30 h-3.5 w-10 rotate-12" />
          {Thumbtack}

          <div className="relative h-[126px] w-full overflow-hidden bg-[#0b0f18]">
            <ExhibitVisualPlate node={node} isLocked={isLocked} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

            {/* Handwritten red chinagraph marker scribble right across the photo! */}
            <div className="pointer-events-none absolute top-5 left-2.5 -rotate-3 font-hand text-[14px] font-bold tracking-wide text-rose-400 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              {marginNote}
            </div>

            {/* Bottom title & taped year tag */}
            <div className="absolute right-2.5 bottom-2 left-2.5">
              <div className="font-typewriter text-[8.5px] uppercase tracking-widest text-amber-200/80">
                EXHIBIT · {node.year}
              </div>
              <h3 className="font-editorial text-[16px] font-bold leading-tight text-[#f8f3e8] drop-shadow">
                {node.shortLabel || node.label}
              </h3>
            </div>
          </div>

          {/* Taped typewriter caption strip along the bottom edge */}
          <div className="bg-[#ede5d4] px-2.5 py-1.5">
            <p className="line-clamp-2 font-typewriter text-[9px] leading-snug text-[#2b2219]">
              {node.tagline}
            </p>
          </div>
          {LeadTab}
        </div>
      )}

      {/* ====================================================================
          ARCHETYPE 5: AGED MANILA CASE FOLDER (Fields, Subfields & Datasets)
         ==================================================================== */}
      {archetype === 'folder' && (
        <div className={`manila-folder-card relative rounded-[3px] border border-[#9e7d47] px-3.5 pt-6 pb-3.5 text-[#1e150c] ${selectionRing}`}>
          {/* Classic cardboard folder tab sticking up on top-left */}
          <div className="manila-folder-card absolute -top-[18px] left-2 rounded-t-[4px] border border-b-0 border-[#9e7d47] px-2.5 py-0.5 font-typewriter text-[8px] font-bold uppercase tracking-wider text-[#4d3317]">
            {node.category === 'field' ? 'MASTER DOSSIER' : node.category === 'dataset' ? 'EVIDENCE DATA' : 'CASE FILE'}
          </div>
          {Thumbtack}

          <div className="flex items-center justify-between border-b border-[#5c3e1b]/30 pb-1">
            <span className="font-typewriter text-[8.5px] uppercase tracking-widest text-[#634320]">
              EST. {node.year}
            </span>
            <span className="rubber-stamp px-1 py-0.2 font-typewriter text-[7.5px] font-bold text-[#8c1d18]">
              {isSolved ? 'CLEARED' : 'OPEN'}
            </span>
          </div>

          <h3 className="mt-2 font-typewriter text-[14.5px] font-bold leading-snug text-[#1c130a]">
            {node.shortLabel || node.label}
          </h3>

          <p className="mt-1 line-clamp-2 font-hand text-[14px] leading-[1.12] text-[#3d2b18]">
            {node.tagline}
          </p>
          {LeadTab}
        </div>
      )}
    </motion.div>
  );
};
