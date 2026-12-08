import { ALL_EDGES, NODE_MAP } from '../data/knowledgeGraph';
import { LayoutMode } from '../types/knowledge';

export interface Point2D {
  x: number;
  y: number;
}

/**
 * 100% Deterministic layout engine shared by Cytoscape Graph & Detective Corkboard.
 * Given the exact same set of nodeIds and layoutMode, ALWAYS produces the exact same
 * clean, non-overlapping canonical coordinates — regardless of previous drags!
 */
export function computeDeterministicLayout(
  nodeIds: string[],
  layoutMode: LayoutMode,
  scale: 'graph' | 'corkboard',
): Record<string, Point2D> {
  const result: Record<string, Point2D> = {};
  if (nodeIds.length === 0) return result;

  // Canonical stable ordering so layout NEVER depends on array insertion order
  const canonicalIds = [...nodeIds].sort((a, b) => {
    const na = NODE_MAP[a];
    const nb = NODE_MAP[b];
    return (
      (na?.puzzleTier ?? 0) - (nb?.puzzleTier ?? 0) ||
      (na?.year ?? 0) - (nb?.year ?? 0) ||
      a.localeCompare(b)
    );
  });

  const isCork = scale === 'corkboard';

  // ==================== 1. HIERARCHICAL TREE (TOP-TO-BOTTOM BY TIER) ====================
  if (layoutMode === 'breadthfirst') {
    const byTier: Record<number, string[]> = { 0: [], 1: [], 2: [], 3: [], 4: [] };
    for (const id of canonicalIds) {
      byTier[NODE_MAP[id]?.puzzleTier ?? 2].push(id);
    }

    const spacingX = isCork ? 285 : 155;
    const spacingY = isCork ? 265 : 135;
    let rowIdx = 0;

    for (let t = 0; t <= 4; t++) {
      const row = byTier[t];
      if (row.length === 0) continue;
      const startX = -((row.length - 1) * spacingX) / 2;
      row.forEach((id, idx) => {
        result[id] = {
          x: Math.round(startX + idx * spacingX),
          y: Math.round(rowIdx * spacingY + (isCork ? (idx % 2 === 0 ? -10 : 12) : 0)),
        };
      });
      rowIdx++;
    }
    return result;
  }

  // ==================== 2. CONCENTRIC LAYERS (RADIATING RINGS) ====================
  if (layoutMode === 'concentric') {
    result[canonicalIds[0]] = { x: 0, y: 0 };
    const rest = canonicalIds.slice(1);
    const ringCapacities = isCork ? [6, 12, 18, 24] : [7, 14, 20, 26];
    const baseRadius = isCork ? 330 : 175;
    const ringStep = isCork ? 295 : 145;

    let placed = 0;
    ringCapacities.forEach((cap, rIdx) => {
      const slice = rest.slice(placed, placed + cap);
      if (slice.length === 0) return;
      const radius = baseRadius + rIdx * ringStep;
      slice.forEach((id, i) => {
        const angle = (2 * Math.PI * i) / slice.length - Math.PI / 2 + rIdx * 0.25;
        result[id] = {
          x: Math.round(Math.cos(angle) * radius),
          y: Math.round(Math.sin(angle) * radius * (isCork ? 0.84 : 0.88)),
        };
      });
      placed += slice.length;
    });
    return result;
  }

  // ==================== 3. CANONICAL WEB (DETERMINISTIC SPRING-RELAXED) ====================
  const byTier: Record<number, string[]> = { 0: [], 1: [], 2: [], 3: [], 4: [] };
  for (const id of canonicalIds) {
    byTier[NODE_MAP[id]?.puzzleTier ?? 2].push(id);
  }
  const activeTiers = [0, 1, 2, 3, 4].filter((t) => byTier[t].length > 0);

  const colSpacing = isCork ? 385 : 195;
  const rowSpacing = isCork ? 295 : 145;

  activeTiers.forEach((t, colIdx) => {
    const col = byTier[t];
    const xBase = (colIdx - (activeTiers.length - 1) / 2) * colSpacing;
    col.forEach((id, rIdx) => {
      const yBase = (rIdx - (col.length - 1) / 2) * rowSpacing;
      result[id] = {
        x: xBase + (rIdx % 2 === 0 ? -1 : 1) * (isCork ? 30 : 18),
        y: yBase + (colIdx % 2 === 0 ? -1 : 1) * (isCork ? 20 : 12),
      };
    });
  });

  // Deterministic fixed-iteration spring/repulsion pass (zero randomness!)
  const nodeSet = new Set(canonicalIds);
  const activeEdges = ALL_EDGES.filter((e) => nodeSet.has(e.source) && nodeSet.has(e.target));
  const minDist = isCork ? 335 : 145;
  const targetEdgeDist = isCork ? 375 : 165;

  for (let iter = 0; iter < 36; iter++) {
    // Repulsion between close pairs
    for (let i = 0; i < canonicalIds.length; i++) {
      for (let j = i + 1; j < canonicalIds.length; j++) {
        const a = result[canonicalIds[i]];
        const b = result[canonicalIds[j]];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist < minDist) {
          const push = ((minDist - dist) / dist) * 0.42;
          a.x -= dx * push;
          a.y -= dy * push;
          b.x += dx * push;
          b.y += dy * push;
        }
      }
    }

    // Gentle attraction along connected edges
    for (const edge of activeEdges) {
      const a = result[edge.source];
      const b = result[edge.target];
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 0.01;
      if (dist > targetEdgeDist) {
        const pull = ((dist - targetEdgeDist) / dist) * 0.045;
        a.x += dx * pull;
        a.y += dy * pull;
        b.x -= dx * pull;
        b.y -= dy * pull;
      }
    }
  }

  // Round for clean deterministic coordinates
  for (const id of canonicalIds) {
    result[id] = {
      x: Math.round(result[id].x),
      y: Math.round(result[id].y),
    };
  }

  return result;
}
