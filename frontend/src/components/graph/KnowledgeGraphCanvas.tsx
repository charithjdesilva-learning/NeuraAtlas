import React, { useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import cytoscape, { Core, ElementDefinition } from 'cytoscape';
import { useAtlas } from '../../context/AtlasContext';
import { ALL_EDGES, getNeighborIds, NODE_MAP } from '../../data/knowledgeGraph';
import { CATEGORY_CONFIG, RELATIONSHIP_CONFIG } from '../../data/metadata';
import { LayoutMode, UiThemeId, VisualMode } from '../../types/knowledge';
import { computeDeterministicLayout } from '../../utils/deterministicLayout';

export interface GraphCanvasHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  fitView: () => void;
  runLayout: (layout?: LayoutMode) => void;
  centerOnNode: (nodeId: string) => void;
}

interface Props {
  canvasRef: React.RefObject<GraphCanvasHandle | null>;
}

function buildStylesheet(visualMode: VisualMode, uiTheme: UiThemeId): cytoscape.StylesheetStyle[] {
  const isInv = visualMode === 'investigation';
  const isLight = uiTheme === 'sepia' || uiTheme === 'sage';
  const isSepia = uiTheme === 'sepia';
  const nodeBg = isLight ? (isSepia ? '#FAF5EB' : '#F3F8F4') : isInv ? '#181E2B' : '#121826';
  const nodeText = isLight ? (isSepia ? '#29211B' : '#1B2A22') : isInv ? '#F4EFE6' : '#E2E8F0';
  const labelBg = isLight ? (isSepia ? '#EFE6D6' : '#E2ECE4') : isInv ? '#141822' : '#0D121D';
  const labelBorder = isLight
    ? isSepia
      ? 'rgba(58,44,30,0.22)'
      : 'rgba(27,42,34,0.2)'
    : isInv
      ? 'rgba(244,239,230,0.12)'
      : 'rgba(148,163,184,0.18)';
  const edgeLabelBg = isLight ? (isSepia ? '#F4EDE0' : '#E9F0EA') : '#0B0E14';
  const edgeText = isLight ? (isSepia ? '#7C2D12' : '#1E4E3B') : isInv ? '#FCA5A5' : '#94A3B8';

  return [
    {
      selector: 'node',
      style: {
        label: 'data(displayLabel)',
        'text-valign': 'bottom',
        'text-halign': 'center',
        'text-margin-y': 8,
        'font-family': '"Plus Jakarta Sans", Inter, sans-serif',
        'font-size': 12.5,
        'font-weight': 600,
        color: nodeText,
        'text-background-color': labelBg,
        'text-background-opacity': 0.92,
        'text-background-padding': '3px',
        'text-background-shape': 'roundrectangle',
        'text-border-width': 1,
        'text-border-color': labelBorder,
        'text-border-opacity': 0.9,
        'text-max-width': '135px',
        'text-wrap': 'wrap',
        width: 'data(size)',
        height: 'data(size)',
        shape: 'data(shape)',
        'background-color': nodeBg,
        'border-width': 2.5,
        'border-color': 'data(color)',
        'overlay-padding': 6,
        'transition-property': 'background-color, border-color, border-width, opacity, width, height',
        'transition-duration': 220,
      } as unknown as cytoscape.Css.Node,
    },
    {
      selector: 'node[?isSolved]',
      style: {
        'background-color': isLight ? (isSepia ? '#F2E7D3' : '#DCEBE0') : isInv ? '#221F2D' : '#172033',
        'border-width': 3,
      } as cytoscape.Css.Node,
    },
    {
      selector: 'node[?isLockedFog]',
      style: {
        opacity: 0.45,
        'border-style': 'dashed',
        'border-color': '#64748B',
        'background-color': isLight ? '#E5DDD0' : '#0F131C',
        color: '#64748B',
      } as cytoscape.Css.Node,
    },
    {
      selector: 'node[?hasHiddenNeighbors]',
      style: {
        'border-style': 'double',
      } as cytoscape.Css.Node,
    },
    {
      selector: 'node.selected-node',
      style: {
        'border-color': isLight ? '#6D28D9' : '#A78BFA',
        'border-width': 4,
        'background-color': isLight ? '#EDE4FF' : isInv ? '#2B223C' : '#1E1B4B',
        color: isLight ? '#2E1065' : '#FFFFFF',
        'text-border-color': isLight ? '#6D28D9' : '#A78BFA',
        'z-index': 999,
      } as cytoscape.Css.Node,
    },
    {
      selector: 'node.neighbor-highlight',
      style: {
        'border-width': 3.5,
        opacity: 1,
        'z-index': 50,
      } as cytoscape.Css.Node,
    },
    {
      selector: 'node.path-highlight',
      style: {
        'border-color': '#F59E0B',
        'border-width': 4,
        'background-color': '#2B2118',
        opacity: 1,
        'z-index': 120,
      } as cytoscape.Css.Node,
    },
    {
      selector: 'node.dimmed',
      style: {
        opacity: 0.16,
      } as cytoscape.Css.Node,
    },
    {
      selector: 'edge',
      style: {
        width: isInv ? 2 : 1.6,
        'line-color': 'data(edgeColor)',
        'target-arrow-color': 'data(edgeColor)',
        'target-arrow-shape': 'triangle',
        'arrow-scale': 0.9,
        'curve-style': 'bezier',
        'line-style': 'data(lineStyle)',
        opacity: isInv ? 0.68 : 0.55,
        label: 'data(relLabel)',
        'font-family': '"JetBrains Mono", monospace',
        'font-size': 8.5,
        color: edgeText,
        'text-rotation': 'autorotate',
        'text-background-color': edgeLabelBg,
        'text-background-opacity': 0.88,
        'text-background-padding': '2px',
        'text-opacity': 0.72,
        'transition-property': 'line-color, opacity, width',
        'transition-duration': 200,
      } as unknown as cytoscape.Css.Edge,
    },
    {
      selector: 'edge.selected-edge',
      style: {
        width: 3.5,
        'line-color': '#A78BFA',
        'target-arrow-color': '#A78BFA',
        opacity: 1,
        'text-opacity': 1,
        color: '#DDD6FE',
        'z-index': 999,
      } as cytoscape.Css.Edge,
    },
    {
      selector: 'edge.neighbor-highlight',
      style: {
        width: 2.8,
        opacity: 0.96,
        'text-opacity': 1,
        'z-index': 40,
      } as cytoscape.Css.Edge,
    },
    {
      selector: 'edge.path-highlight',
      style: {
        width: 4,
        'line-color': '#F59E0B',
        'target-arrow-color': '#F59E0B',
        opacity: 1,
        'text-opacity': 1,
        color: '#FDE68A',
        'z-index': 110,
      } as cytoscape.Css.Edge,
    },
    {
      selector: 'edge.dimmed',
      style: {
        opacity: 0.08,
        'text-opacity': 0,
      } as cytoscape.Css.Edge,
    },
  ];
}

export const KnowledgeGraphCanvas: React.FC<Props> = ({ canvasRef }) => {
  const {
    activeBoardId,
    visualMode,
    uiTheme,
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

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cyRef = useRef<Core | null>(null);
  const activeLayoutRef = useRef<cytoscape.Layouts | null>(null);
  const isDestroyedRef = useRef(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    label: string;
    category: string;
    hiddenCount: number;
    x: number;
    y: number;
  } | null>(null);

  // Filter visible nodes by active filters + timeline year
  const filteredVisibleIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleNodeIds.filter((id) => {
      const node = NODE_MAP[id];
      if (!node) return false;
      if (!activeCategories.includes(node.category)) return false;
      if (activeDomain !== 'all' && !node.domains.includes(activeDomain)) return false;
      if (node.year > timelineMaxYear) return false;
      if (q && !`${node.label} ${node.tagline} ${node.category}`.toLowerCase().includes(q)) {
        // Keep selected node visible if searching doesn't match it? Better: filter cleanly
        return false;
      }
      return true;
    });
  }, [visibleNodeIds, activeCategories, activeDomain, timelineMaxYear, searchQuery]);

  const filteredSet = useMemo(() => new Set(filteredVisibleIds), [filteredVisibleIds]);

  const elements = useMemo<ElementDefinition[]>(() => {
    const nodeEls: ElementDefinition[] = filteredVisibleIds.map((id) => {
      const node = NODE_MAP[id];
      const cat = CATEGORY_CONFIG[node.category];
      const neighbors = getNeighborIds(id);
      const hiddenCount = neighbors.filter((n) => !visibleNodeIds.includes(n)).length;
      const isSolved = solvedNodeIds.includes(id);
      const isLockedFog = puzzleFogMode && !isNodeUnlockedInPuzzle(id);
      const baseSize =
        node.category === 'field'
          ? 64
          : node.category === 'subfield'
            ? 54
            : node.category === 'architecture' || node.category === 'model'
              ? 48
              : 42;

      return {
        group: 'nodes',
        data: {
          id: node.id,
          displayLabel: isLockedFog
            ? `🔒 ${node.shortLabel || node.label}`
            : hiddenCount > 0
              ? `${node.shortLabel || node.label} (+${hiddenCount})`
              : node.shortLabel || node.label,
          shape: cat.shape,
          color: cat.color,
          size: baseSize,
          isSolved,
          isLockedFog,
          hasHiddenNeighbors: hiddenCount > 0,
          hiddenCount,
          categoryLabel: cat.label,
        },
      };
    });

    const edgeEls: ElementDefinition[] = ALL_EDGES.filter(
      (e) => filteredSet.has(e.source) && filteredSet.has(e.target),
    ).map((edge) => {
      const cfg = RELATIONSHIP_CONFIG[edge.type];
      return {
        group: 'edges',
        data: {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          relLabel: cfg.label,
          edgeColor: visualMode === 'investigation' ? cfg.investigationColor : cfg.academicColor,
          lineStyle: cfg.lineStyle,
        },
      };
    });

    return [...nodeEls, ...edgeEls];
  }, [
    filteredVisibleIds,
    filteredSet,
    visibleNodeIds,
    solvedNodeIds,
    puzzleFogMode,
    isNodeUnlockedInPuzzle,
    visualMode,
  ]);

  // Initialize Cytoscape once
  useEffect(() => {
    if (!containerRef.current) return;
    isDestroyedRef.current = false;
    const cy = cytoscape({
      container: containerRef.current,
      elements: [],
      style: buildStylesheet(visualMode, uiTheme),
      minZoom: 0.35,
      maxZoom: 2.6,
      userZoomingEnabled: false, // Handled cleanly below with native Mac 2-finger pinch + 2-finger pan + mouse wheel!
    });

    cyRef.current = cy;

    // Native Mac 2-finger pinch-to-zoom, 2-finger trackpad pan, & smooth wheel zoom on Cytoscape canvas
    const containerEl = containerRef.current;
    const zoomCytoscapeAt = (clientX: number, clientY: number, scaleFactor: number) => {
      if (isDestroyedRef.current || !cyRef.current) return;
      const rect = containerEl.getBoundingClientRect();
      const nextLevel = Math.max(0.35, Math.min(2.6, cy.zoom() * scaleFactor));
      cy.zoom({
        level: nextLevel,
        renderedPosition: { x: clientX - rect.left, y: clientY - rect.top },
      });
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // 1. Mac 2-finger pinch-to-zoom (ctrlKey === true)
      if (e.ctrlKey || e.metaKey) {
        const clamped = Math.max(-45, Math.min(45, e.deltaY));
        zoomCytoscapeAt(e.clientX, e.clientY, Math.exp(-clamped * 0.012));
        return;
      }
      // 2. Mac 2-finger swipe pan (horizontal deltaX or Shift)
      if (Math.abs(e.deltaX) > 1 || e.shiftKey) {
        cy.panBy({ x: -e.deltaX, y: -e.deltaY });
        return;
      }
      // 3. Vertical wheel -> smooth proportional zoom
      const clamped = Math.max(-80, Math.min(80, e.deltaY));
      zoomCytoscapeAt(e.clientX, e.clientY, Math.exp(-clamped * 0.0026));
    };

    let lastScale = 1;
    const onGestureStart = (e: Event) => {
      e.preventDefault();
      lastScale = 1;
    };
    const onGestureChange = (e: Event) => {
      e.preventDefault();
      const ge = e as unknown as { scale?: number; clientX?: number; clientY?: number };
      const scale = ge.scale ?? 1;
      const ratio = scale / (lastScale || 1);
      lastScale = scale;
      const rect = containerEl.getBoundingClientRect();
      zoomCytoscapeAt(ge.clientX ?? rect.left + rect.width / 2, ge.clientY ?? rect.top + rect.height / 2, ratio);
    };

    containerEl.addEventListener('wheel', onWheel, { passive: false });
    containerEl.addEventListener('gesturestart', onGestureStart, { passive: false });
    containerEl.addEventListener('gesturechange', onGestureChange, { passive: false });

    // Auto-resize Cytoscape cleanly whenever sidebars or viewport change
    const ro = new ResizeObserver(() => {
      if (isDestroyedRef.current || !cyRef.current) return;
      cyRef.current.resize();
    });
    ro.observe(containerRef.current);

    cy.on('tap', 'node', (evt) => {
      const id = evt.target.id();
      selectNode(id);
    });

    cy.on('dbltap', 'node', (evt) => {
      const id = evt.target.id();
      expandNode(id);
    });

    cy.on('tap', 'edge', (evt) => {
      const id = evt.target.id();
      selectEdge(id);
    });

    cy.on('tap', (evt) => {
      if (evt.target === cy) {
        selectNode(null);
      }
    });

    cy.on('dragfree', 'node', (evt) => {
      const node = evt.target;
      nodePositionsRef.current[node.id()] = { ...node.position() };
    });

    cy.on('mouseover', 'node', (evt) => {
      const n = evt.target;
      if (containerRef.current) containerRef.current.style.cursor = 'pointer';
      const rp = n.renderedPosition();
      setHoveredInfo({
        label: NODE_MAP[n.id()]?.label || n.id(),
        category: n.data('categoryLabel'),
        hiddenCount: n.data('hiddenCount'),
        x: rp.x,
        y: rp.y,
      });
    });

    cy.on('mouseout', 'node', () => {
      if (containerRef.current) containerRef.current.style.cursor = 'grab';
      setHoveredInfo(null);
    });

    cy.on('mouseover', 'edge', () => {
      if (containerRef.current) containerRef.current.style.cursor = 'pointer';
    });

    cy.on('mouseout', 'edge', () => {
      if (containerRef.current) containerRef.current.style.cursor = 'grab';
    });

    return () => {
      isDestroyedRef.current = true;
      ro.disconnect();
      containerEl.removeEventListener('wheel', onWheel);
      containerEl.removeEventListener('gesturestart', onGestureStart);
      containerEl.removeEventListener('gesturechange', onGestureChange);
      if (activeLayoutRef.current) {
        try {
          activeLayoutRef.current.stop();
        } catch {
          // ignore layout stop errors on unmount
        }
        activeLayoutRef.current = null;
      }
      cy.stop(true, false);
      cy.destroy();
      cyRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-bind callbacks so Cytoscape listeners never read stale closures
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;
    cy.off('tap', 'node');
    cy.off('dbltap', 'node');
    cy.off('tap', 'edge');
    cy.on('tap', 'node', (evt) => selectNode(evt.target.id()));
    cy.on('dbltap', 'node', (evt) => expandNode(evt.target.id()));
    cy.on('tap', 'edge', (evt) => selectEdge(evt.target.id()));
  }, [selectNode, expandNode, selectEdge]);

  // Update visual theme stylesheet live WITHOUT resetting positions
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;
    cy.style(buildStylesheet(visualMode, uiTheme));
  }, [visualMode, uiTheme]);

  const runFullLayout = (mode: LayoutMode, animate = true) => {
    const cy = cyRef.current;
    if (!cy || isDestroyedRef.current || cy.nodes().length === 0) return;

    if (activeLayoutRef.current) {
      try {
        activeLayoutRef.current.stop();
      } catch {
        // ignore
      }
      activeLayoutRef.current = null;
    }

    const nodeIds = cy.nodes().map((n) => n.id());
    const canonicalPositions = computeDeterministicLayout(nodeIds, mode, 'graph');

    const layout = cy.layout({
      name: 'preset',
      positions: canonicalPositions,
      animate,
      animationDuration: animate ? 420 : 0,
      animationEasing: 'ease-out-cubic',
      fit: true,
      padding: 48,
    });

    activeLayoutRef.current = layout;
    layout.one('layoutstop', () => {
      if (isDestroyedRef.current || !cyRef.current) return;
      cy.resize();
      cy.fit(cy.elements(), 48);
      cy.nodes().forEach((n) => {
        nodePositionsRef.current[n.id()] = { ...n.position() };
      });
    });
    layout.run();
  };

  // Sync elements incrementally, preserving user positions and animating newly expanded nodes smoothly!
  const hasInitialLayoutRef = useRef(false);

  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;

    const existingIds = new Set(cy.elements().map((e) => e.id()));
    const incomingIds = new Set(elements.map((e) => e.data.id as string));

    // Remove deleted elements
    cy.elements().forEach((el) => {
      if (!incomingIds.has(el.id())) {
        el.remove();
      }
    });

    // Update existing elements' data & collect new ones
    const toAdd: ElementDefinition[] = [];
    for (const el of elements) {
      const id = el.data.id as string;
      if (existingIds.has(id)) {
        cy.getElementById(id).data(el.data);
      } else {
        toAdd.push(el);
      }
    }

    const newNodeIds = toAdd.filter((e) => e.group === 'nodes').map((e) => e.data.id as string);

    if (toAdd.length > 0) {
      cy.add(toAdd);
    }

    // If restoring a saved snapshot with explicit positions
    if (pendingRestorePositions) {
      cy.nodes().forEach((n) => {
        const pos = pendingRestorePositions[n.id()];
        if (pos) {
          n.position(pos);
          nodePositionsRef.current[n.id()] = { ...pos };
        }
      });
      cy.animate({ fit: { eles: cy.elements(), padding: 70 } }, { duration: 450 });
      clearPendingRestorePositions();
      hasInitialLayoutRef.current = true;
      return;
    }

    // First mount layout or major reset when most nodes are brand new
    if (!hasInitialLayoutRef.current || newNodeIds.length >= Math.max(8, cy.nodes().length * 0.7)) {
      const animate = hasInitialLayoutRef.current;
      hasInitialLayoutRef.current = true;
      runFullLayout(layoutMode, animate);
      return;
    }

    // Progressive Expansion: place new nodes radially around anchor node and animate smoothly!
    if (newNodeIds.length > 0) {
      const anchor = lastExpandedAnchorId ? cy.getElementById(lastExpandedAnchorId) : null;
      const anchorPos =
        anchor && anchor.length > 0
          ? anchor.position()
          : { x: cy.width() / 2, y: cy.height() / 2 };

      const radius = 155 + Math.min(newNodeIds.length * 14, 90);
      newNodeIds.forEach((id, index) => {
        const node = cy.getElementById(id);
        const saved = nodePositionsRef.current[id];
        if (saved) {
          node.position(saved);
          return;
        }
        const angle = (2 * Math.PI * index) / newNodeIds.length - Math.PI / 2;
        const targetPos = {
          x: anchorPos.x + radius * Math.cos(angle),
          y: anchorPos.y + radius * Math.sin(angle),
        };
        // Start from anchor position and fan out gracefully!
        node.position({ x: anchorPos.x, y: anchorPos.y });
        node.style('opacity', 0);
        node.animate(
          {
            position: targetPos,
            style: { opacity: 1 },
          },
          {
            duration: 460,
            easing: 'ease-out-cubic',
            complete: () => {
              node.removeStyle('opacity');
              nodePositionsRef.current[id] = { ...node.position() };
            },
          },
        );
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elements, pendingRestorePositions]);

  // Re-run clean deterministic layout whenever the user switches Boards!
  const prevBoardRef = useRef<string>(activeBoardId);
  useEffect(() => {
    if (prevBoardRef.current !== activeBoardId) {
      prevBoardRef.current = activeBoardId;
      runFullLayout(layoutMode, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBoardId]);

  // Re-run layout when user explicitly switches layout mode
  const prevLayoutRef = useRef<LayoutMode>(layoutMode);
  useEffect(() => {
    if (prevLayoutRef.current !== layoutMode) {
      prevLayoutRef.current = layoutMode;
      runFullLayout(layoutMode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layoutMode]);

  // Selection, neighborhood highlighting, Hide Unrelated, and Traced Lineage highlights
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;

    cy.elements().removeClass('selected-node selected-edge neighbor-highlight path-highlight dimmed');

    if (tracedPath) {
      const pathNodeSet = new Set(tracedPath.nodeIds);
      const pathEdgeSet = new Set(tracedPath.edgeIds);
      cy.nodes().forEach((n) => {
        if (pathNodeSet.has(n.id())) n.addClass('path-highlight');
        else n.addClass('dimmed');
      });
      cy.edges().forEach((e) => {
        if (pathEdgeSet.has(e.id())) e.addClass('path-highlight');
        else e.addClass('dimmed');
      });
      return;
    }

    if (selectedEdgeId) {
      const edge = cy.getElementById(selectedEdgeId);
      if (edge.length > 0) {
        edge.addClass('selected-edge');
        edge.connectedNodes().addClass('neighbor-highlight');
        if (hideUnrelated) {
          cy.elements().not(edge).not(edge.connectedNodes()).addClass('dimmed');
        }
      }
      return;
    }

    if (selectedNodeId) {
      const node = cy.getElementById(selectedNodeId);
      if (node.length > 0) {
        node.addClass('selected-node');
        const neighborhood = node.closedNeighborhood();
        neighborhood.not(node).addClass('neighbor-highlight');
        if (hideUnrelated) {
          cy.elements().not(neighborhood).addClass('dimmed');
        }
      }
    }
  }, [selectedNodeId, selectedEdgeId, hideUnrelated, tracedPath, elements]);

  // Expose imperative graph actions to Explore toolbar
  useImperativeHandle(
    canvasRef,
    () => ({
      zoomIn: () => {
        const cy = cyRef.current;
        if (!cy) return;
        cy.animate({ zoom: { level: Math.min(cy.zoom() * 1.25, 2.4), renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } } }, { duration: 220 });
      },
      zoomOut: () => {
        const cy = cyRef.current;
        if (!cy) return;
        cy.animate({ zoom: { level: Math.max(cy.zoom() * 0.8, 0.4), renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } } }, { duration: 220 });
      },
      fitView: () => {
        const cy = cyRef.current;
        if (!cy) return;
        cy.animate({ fit: { eles: cy.elements(), padding: 68 } }, { duration: 400 });
      },
      runLayout: (mode?: LayoutMode) => {
        runFullLayout(mode ?? layoutMode);
      },
      centerOnNode: (nodeId: string) => {
        const cy = cyRef.current;
        if (!cy) return;
        const n = cy.getElementById(nodeId);
        if (n.length > 0) {
          cy.animate({ center: { eles: n }, zoom: Math.max(cy.zoom(), 1.15) }, { duration: 400 });
        }
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layoutMode],
  );

  return (
    <div
      className={`relative h-full w-full overflow-hidden transition-colors duration-500 ${
        visualMode === 'investigation' ? 'bg-investigation-grid' : 'bg-academic-grid'
      }`}
    >
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Subtle hover tooltip */}
      {hoveredInfo && (
        <div
          className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full rounded-lg border border-white/10 bg-[#111622]/95 px-3 py-1.5 shadow-xl backdrop-blur-md transition-opacity"
          style={{ left: hoveredInfo.x, top: Math.max(54, hoveredInfo.y - 34) }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-100">
            <span>{hoveredInfo.label}</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              {hoveredInfo.category}
            </span>
          </div>
          <div className="mt-0.5 text-[10px] text-violet-300/90">
            {hoveredInfo.hiddenCount > 0
              ? `Double-click to expand ${hoveredInfo.hiddenCount} hidden clue${hoveredInfo.hiddenCount === 1 ? '' : 's'}`
              : 'Click to inspect evidence & details'}
          </div>
        </div>
      )}

      {/* Empty filter fallback */}
      {filteredVisibleIds.length === 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="glass-panel rounded-2xl px-6 py-4 text-center">
            <p className="text-sm font-semibold text-slate-200">No nodes match current filters or timeline year</p>
            <p className="mt-1 text-xs text-slate-400">Try advancing the timeline slider or resetting your filters.</p>
          </div>
        </div>
      )}
    </div>
  );
};
