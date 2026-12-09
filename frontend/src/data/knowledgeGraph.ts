import { CORE_NODES } from './nodesCore';
import { ADVANCED_NODES } from './nodesAdvanced';
import { EXPANDED_AI_EDGES, EXPANDED_AI_NODES } from './nodesExpandedAI';
import { IMAGE_PROCESSING_EDGES, IMAGE_PROCESSING_NODES } from './nodesImageProcessing';
import { GPU_COMPUTE_EDGES, GPU_COMPUTE_NODES } from './nodesGpuCompute';
import { NLP_AUDIO_VIDEO_EDGES, NLP_AUDIO_VIDEO_NODES } from './nodesNlpAudioVideo';
import { XR_SPATIAL_EDGES, XR_SPATIAL_NODES } from './nodesXrSpatial';
import { DSA_EDGES, DSA_NODES } from './nodesDsa';
import { BI_EDGES, BI_NODES } from './nodesBusinessIntel';
import { ALL_EDGES as AI_EDGES } from './edges';
import { GUIDED_PATHS } from './paths';
import { AtlasId, KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

export const ALL_NODES: KnowledgeNode[] = [
  ...CORE_NODES,
  ...ADVANCED_NODES,
  ...EXPANDED_AI_NODES,
  ...IMAGE_PROCESSING_NODES,
  ...GPU_COMPUTE_NODES,
  ...NLP_AUDIO_VIDEO_NODES,
  ...XR_SPATIAL_NODES,
  ...DSA_NODES,
  ...BI_NODES,
];
export const ALL_EDGES: KnowledgeEdge[] = [
  ...AI_EDGES,
  ...EXPANDED_AI_EDGES,
  ...IMAGE_PROCESSING_EDGES,
  ...GPU_COMPUTE_EDGES,
  ...NLP_AUDIO_VIDEO_EDGES,
  ...XR_SPATIAL_EDGES,
  ...DSA_EDGES,
  ...BI_EDGES,
];
export { GUIDED_PATHS };

export const NODE_MAP: Record<string, KnowledgeNode> = Object.fromEntries(
  ALL_NODES.map((n) => [n.id, n]),
);

export const EDGE_MAP: Record<string, KnowledgeEdge> = Object.fromEntries(
  ALL_EDGES.map((e) => [e.id, e]),
);

export const STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isStarterNode).map((n) => n.id);
export const IP_STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isImageProcessingStarter).map((n) => n.id);
export const GPU_STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isGpuStarter).map((n) => n.id);
export const NLP_AUDIO_STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isNlpAudioStarter).map((n) => n.id);
export const XR_STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isXrStarter).map((n) => n.id);
export const DSA_STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isDsaStarter).map((n) => n.id);
export const BI_STARTER_NODE_IDS: string[] = ALL_NODES.filter((n) => n.isBiStarter).map((n) => n.id);
export const UNIFIED_STARTER_NODE_IDS: string[] = Array.from(
  new Set([
    ...STARTER_NODE_IDS.slice(0, 6),
    'bi-dimensional-star-schema',
    'bi-columnar-warehouses',
    'bi-augmented-ai-analytics',
    'dsa-arrays-linked-lists',
    'dsa-graphs-bfs-dfs',
    'dsa-shortest-paths-astar',
    'dsa-dynamic-programming',
    'ip-digital-image',
    'ip-2d-convolution',
    'ip-fourier-fft',
    'vid-optical-flow',
    'vid-generative-video',
    'aud-waveform-sampling',
    'aud-mel-spectrogram',
    'aud-asr-whisper',
    'gpu-cpu-vs-gpu',
    'gpu-im2col-conv',
    'gpu-tensor-cores',
    'xr-virtuality-continuum',
    'xr-visual-slam',
    'xr-rendering-latency',
    'xr-neural-3d-worlds',
    'xr-spatial-ai-agents',
  ]),
);

export function getStarterNodeIdsForAtlas(atlas: AtlasId): string[] {
  if (atlas === 'image-processing') return IP_STARTER_NODE_IDS;
  if (atlas === 'gpu-compute') return GPU_STARTER_NODE_IDS;
  if (atlas === 'nlp-audio') return NLP_AUDIO_STARTER_NODE_IDS;
  if (atlas === 'xr-spatial') return XR_STARTER_NODE_IDS;
  if (atlas === 'dsa-core') return DSA_STARTER_NODE_IDS;
  if (atlas === 'bi-analytics') return BI_STARTER_NODE_IDS;
  if (atlas === 'unified') return UNIFIED_STARTER_NODE_IDS;
  return STARTER_NODE_IDS;
}

export function nodeBelongsToAtlas(node: KnowledgeNode, atlas: AtlasId): boolean {
  if (atlas === 'unified') return true;
  const atlases = node.atlases ?? ['ai-ml'];
  return atlases.includes(atlas);
}

/** Returns all edges touching nodeId */
export function getConnectedEdges(nodeId: string): KnowledgeEdge[] {
  return ALL_EDGES.filter((e) => e.source === nodeId || e.target === nodeId);
}

/** Returns neighbor node IDs directly connected to nodeId */
export function getNeighborIds(nodeId: string): string[] {
  const ids = new Set<string>();
  for (const e of ALL_EDGES) {
    if (e.source === nodeId) ids.add(e.target);
    if (e.target === nodeId) ids.add(e.source);
  }
  return Array.from(ids);
}

/** BFS shortest undirected path between two nodes */
export function findShortestPath(startId: string, endId: string): { nodeIds: string[]; edgeIds: string[] } | null {
  if (startId === endId) return { nodeIds: [startId], edgeIds: [] };
  const visited = new Set<string>([startId]);
  const queue: { id: string; nodes: string[]; edges: string[] }[] = [
    { id: startId, nodes: [startId], edges: [] },
  ];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    for (const edge of ALL_EDGES) {
      let next: string | null = null;
      if (edge.source === curr.id) next = edge.target;
      else if (edge.target === curr.id) next = edge.source;

      if (next && !visited.has(next)) {
        const nextNodes = [...curr.nodes, next];
        const nextEdges = [...curr.edges, edge.id];
        if (next === endId) {
          return { nodeIds: nextNodes, edgeIds: nextEdges };
        }
        visited.add(next);
        queue.push({ id: next, nodes: nextNodes, edges: nextEdges });
      }
    }
  }
  return null;
}

export interface FocusLearningPath {
  rootId: string;
  targetId: string;
  nodeIds: string[];
  edgeIds: string[];
  /** Index in nodeIds where THIS learner should start (first unsolved prerequisite, or root) */
  recommendedStartIndex: number;
  startReason: string;
}

/**
 * Picks the canonical foundation root node for any target concept & active Atlas.
 */
export function getFoundationRootForNode(targetNodeId: string, activeAtlas: AtlasId): string {
  const node = NODE_MAP[targetNodeId];
  const atlases = node?.atlases ?? ['ai-ml'];
  if (atlases.includes('bi-analytics') || (activeAtlas === 'bi-analytics' && node?.domains.includes('business-intelligence'))) {
    return 'bi-foundations-oltp-olap';
  }
  if (atlases.includes('dsa-core') || (activeAtlas === 'dsa-core' && node?.domains.includes('dsa'))) {
    return 'dsa-big-o-complexity';
  }
  if (atlases.includes('xr-spatial') || (activeAtlas === 'xr-spatial' && node?.domains.includes('xr-spatial'))) {
    return 'xr-virtuality-continuum';
  }
  if (node?.domains.includes('audio-speech')) {
    return 'aud-waveform-sampling';
  }
  if (activeAtlas === 'nlp-audio' && node?.domains.includes('nlp')) {
    return 'nlp';
  }
  if (atlases.includes('gpu-compute') || (activeAtlas === 'gpu-compute' && node?.domains.includes('gpu-hardware'))) {
    return 'gpu-cpu-vs-gpu';
  }
  if (
    atlases.includes('image-processing') ||
    (activeAtlas === 'image-processing' &&
      (node?.domains.includes('image-processing') || node?.domains.includes('video-animation')))
  ) {
    return 'ip-digital-image';
  }
  return 'artificial-intelligence';
}

/**
 * Computes a clean, prerequisite-aware, verified-edge path from the Atlas Foundation Root
 * all the way to targetNodeId, and identifies the exact starting point for this learner.
 */
export function computeFocusLearningPath(
  targetNodeId: string,
  activeAtlas: AtlasId,
  solvedNodeIds: string[] = [],
): FocusLearningPath | null {
  const targetNode = NODE_MAP[targetNodeId];
  if (!targetNode) return null;

  const rootId = getFoundationRootForNode(targetNodeId, activeAtlas);

  // 1. Try walking the primary prerequisite chain backwards to build a true pedagogical backbone
  const prereqBackbone: string[] = [];
  const seenPrereq = new Set<string>();
  let cursor: string | null = targetNodeId;

  while (cursor && !seenPrereq.has(cursor) && prereqBackbone.length < 7) {
    seenPrereq.add(cursor);
    prereqBackbone.unshift(cursor);
    if (cursor === rootId) break;
    const curNode: KnowledgeNode | undefined = NODE_MAP[cursor];
    if (!curNode || curNode.prerequisites.length === 0) break;

    // Prefer prerequisite in same atlas / closest lower tier
    const candidates: KnowledgeNode[] = curNode.prerequisites
      .map((pid: string) => NODE_MAP[pid])
      .filter((n: KnowledgeNode | undefined): n is KnowledgeNode => n !== undefined && !seenPrereq.has(n.id));
    if (candidates.length === 0) break;

    candidates.sort((a: KnowledgeNode, b: KnowledgeNode) => {
      const aRoot = a.id === rootId ? -10 : 0;
      const bRoot = b.id === rootId ? -10 : 0;
      const aSameAtlas = (a.atlases ?? ['ai-ml']).some((x) => (curNode.atlases ?? ['ai-ml']).includes(x)) ? -3 : 0;
      const bSameAtlas = (b.atlases ?? ['ai-ml']).some((x) => (curNode.atlases ?? ['ai-ml']).includes(x)) ? -3 : 0;
      return aRoot - bRoot || aSameAtlas - bSameAtlas || a.puzzleTier - b.puzzleTier;
    });
    cursor = candidates[0].id;
  }

  if (prereqBackbone[0] !== rootId) {
    prereqBackbone.unshift(rootId);
  }

  // 2. Stitch consecutive waypoints with real verified graph edges (avoiding loops)
  let finalNodeIds: string[] = [];
  let finalEdgeIds: string[] = [];

  const stitchWaypoints = (waypoints: string[]): { nodeIds: string[]; edgeIds: string[] } | null => {
    const outNodes: string[] = [waypoints[0]];
    const outEdges: string[] = [];
    const usedNodes = new Set<string>([waypoints[0]]);

    for (let i = 0; i < waypoints.length - 1; i++) {
      const seg = findShortestPath(waypoints[i], waypoints[i + 1]);
      if (!seg) return null;
      for (let k = 1; k < seg.nodeIds.length; k++) {
        const nid = seg.nodeIds[k];
        if (usedNodes.has(nid)) return null; // avoid backtracking loop
        usedNodes.add(nid);
        outNodes.push(nid);
        outEdges.push(seg.edgeIds[k - 1]);
      }
    }
    return { nodeIds: outNodes, edgeIds: outEdges };
  };

  const stitched = stitchWaypoints(prereqBackbone);
  const directShortest = findShortestPath(rootId, targetNodeId);

  if (stitched && stitched.nodeIds.length <= 8) {
    finalNodeIds = stitched.nodeIds;
    finalEdgeIds = stitched.edgeIds;
  } else if (directShortest) {
    finalNodeIds = directShortest.nodeIds;
    finalEdgeIds = directShortest.edgeIds;
  } else {
    finalNodeIds = [targetNodeId];
    finalEdgeIds = [];
  }

  // 3. Identify the exact recommended starting point for THIS learner
  const solvedSet = new Set(solvedNodeIds);
  const firstUnsolvedIdx = finalNodeIds.findIndex((id) => !solvedSet.has(id));
  const recommendedStartIndex =
    firstUnsolvedIdx === -1 ? finalNodeIds.length - 1 : firstUnsolvedIdx;

  const targetShort = targetNode.shortLabel || targetNode.label;
  const startNode = NODE_MAP[finalNodeIds[recommendedStartIndex]];
  const startShort = startNode?.shortLabel || startNode?.label || 'Foundation';

  let startReason: string;
  if (finalNodeIds.length === 1) {
    startReason = `${targetShort} is a ground-floor foundation root — start right here!`;
  } else if (recommendedStartIndex === finalNodeIds.length - 1) {
    startReason = `You already mastered all ${finalNodeIds.length - 1} prerequisites — jump straight into ${targetShort}!`;
  } else if (recommendedStartIndex === 0) {
    startReason = `Start at the foundation root (${startShort}) and step forward ${finalNodeIds.length - 1} hops to master ${targetShort}.`;
  } else {
    startReason = `You already solved the first ${recommendedStartIndex} step${recommendedStartIndex === 1 ? '' : 's'} — start at ${startShort} and follow the trail to ${targetShort}.`;
  }

  return {
    rootId: finalNodeIds[0],
    targetId: targetNodeId,
    nodeIds: finalNodeIds,
    edgeIds: finalEdgeIds,
    recommendedStartIndex,
    startReason,
  };
}

export interface GeneratedInvestigation {
  query: string;
  headline: string;
  summaryBeginner: string;
  summaryTechnical: string;
  nodeIds: string[];
  edgeIds: string[];
  keyPapers: KnowledgeNode[];
  steps: { node: KnowledgeNode; role: string }[];
  matchedPathId?: string;
}

/**
 * Strictly graph-grounded investigation synthesizer.
 * Never fabricates connections: every returned node, edge, and paper comes directly
 * from the verified NeuraAtlas knowledge graph.
 */
export function runGraphInvestigation(rawQuery: string): GeneratedInvestigation {
  const q = rawQuery.trim().toLowerCase();

  // Check if query matches one of our curated deep-dive investigations closely
  if (q.includes('llm') || q.includes('large language') || q.includes('chatgpt') || q.includes('gpt')) {
    return buildFromGuidedPath(rawQuery, 'case-llms-emerged');
  }
  if (q.includes('see') || q.includes('vision') || q.includes('image') && !q.includes('generat') && !q.includes('paint') && !q.includes('diffus')) {
    return buildFromGuidedPath(rawQuery, 'case-how-machines-see');
  }
  if (q.includes('generat') || q.includes('diffus') || q.includes('paint') || q.includes('gan') || q.includes('art')) {
    return buildFromGuidedPath(rawQuery, 'case-generative-images');
  }
  if (q.includes('scratch') || q.includes('beginner') || q.includes('neuron') || q.includes('learn') && !q.includes('reinforce')) {
    return buildFromGuidedPath(rawQuery, 'case-bottom-up-beginner');
  }

  // Dynamic keyword matching over graph nodes + 1-hop evidence expansion
  const tokens = q.split(/\W+/).filter((t) => t.length >= 2);
  const scored = ALL_NODES.map((node) => {
    const haystack = `${node.label} ${node.tagline} ${node.beginnerSummary} ${node.domains.join(' ')} ${node.category}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (node.label.toLowerCase().includes(t)) score += 6;
      else if (haystack.includes(t)) score += 2;
    }
    return { node, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const seedNodes = scored.length > 0 ? scored.slice(0, 4).map((s) => s.node) : [NODE_MAP['transformer'], NODE_MAP['self-attention'], NODE_MAP['gpt-3']];

  const nodeIdSet = new Set<string>(seedNodes.map((n) => n.id));
  // Expand 1 hop along verified edges to gather supporting evidence & papers
  for (const seed of seedNodes) {
    const neighbors = getNeighborIds(seed.id);
    for (const nb of neighbors.slice(0, 4)) {
      nodeIdSet.add(nb);
    }
  }

  const orderedNodes = Array.from(nodeIdSet)
    .map((id) => NODE_MAP[id])
    .filter(Boolean)
    .sort((a, b) => a.year - b.year);

  const relevantEdges = ALL_EDGES.filter(
    (e) => nodeIdSet.has(e.source) && nodeIdSet.has(e.target),
  );
  const keyPapers = orderedNodes.filter((n) => n.category === 'paper');

  return {
    query: rawQuery,
    headline: `Evidence Trail: "${rawQuery}"`,
    summaryBeginner: `NeuraAtlas traced ${orderedNodes.length} connected concepts and ${relevantEdges.length} verified relationships in the knowledge graph starting from ${seedNodes[0].label}. Follow the chronological clues below to see what came before it and what emerged from it.`,
    summaryTechnical: `Graph-grounded subgraph synthesis across ${orderedNodes.length} entities (${orderedNodes[0]?.year}–${orderedNodes[orderedNodes.length - 1]?.year}) backed by ${relevantEdges.length} typed provenance edges and ${keyPapers.length} primary publications.`,
    nodeIds: orderedNodes.map((n) => n.id),
    edgeIds: relevantEdges.map((e) => e.id),
    keyPapers,
    steps: orderedNodes.slice(0, 7).map((node, idx) => ({
      node,
      role: idx === 0 ? 'Historical Origin' : node.category === 'paper' ? 'Primary Evidence' : `Connected Clue #${idx + 1}`,
    })),
  };
}

function buildFromGuidedPath(query: string, pathId: string): GeneratedInvestigation {
  const path = GUIDED_PATHS.find((p) => p.id === pathId)!;
  const nodeSet = new Set(path.nodeIds);
  const edges = ALL_EDGES.filter((e) => nodeSet.has(e.source) && nodeSet.has(e.target));
  const nodes = path.nodeIds.map((id) => NODE_MAP[id]).filter(Boolean);
  const keyPapers = nodes.filter((n) => n.category === 'paper');

  return {
    query,
    headline: path.title,
    summaryBeginner: path.description,
    summaryTechnical: `Verified evidence chain spanning ${nodes.length} nodes and ${edges.length} typed graph relationships (${Math.min(...nodes.map((n) => n.year))}–${Math.max(...nodes.map((n) => n.year))}), anchored by ${keyPapers.length} primary publications.`,
    nodeIds: path.nodeIds,
    edgeIds: edges.map((e) => e.id),
    keyPapers,
    steps: path.narrativeSteps.map((st) => ({
      node: NODE_MAP[st.nodeId],
      role: st.clueTitle,
    })),
    matchedPathId: path.id,
  };
}
