import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Copy,
  Expand,
  ExternalLink,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  Lightbulb,
  Link2,
  Maximize2,
  Minimize2,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import { getConnectedEdges, getNeighborIds, NODE_MAP } from '../../data/knowledgeGraph';
import { CATEGORY_CONFIG, RELATIONSHIP_CONFIG } from '../../data/metadata';
import { getDeepDiveBoardForNode } from '../../data/boards';
import {
  generateBibTeX,
  getCuratedResourcesForNode,
  getVerificationLinksForNode,
  resolveIdentifierUrl,
} from '../../data/verificationSources';
import { InteractiveMiniLab } from '../labs/InteractiveMiniLabs';
import { MathFormula } from '../common/MathFormula';

type PanelTab = 'overview' | 'connections' | 'papers' | 'history' | 'technical' | 'learning';

interface NodePanelProps {
  isWidePanel?: boolean;
  onToggleWidePanel?: () => void;
}

export const NodeInvestigationPanel: React.FC<NodePanelProps> = ({
  isWidePanel = false,
  onToggleWidePanel,
}) => {
  const {
    activeBoardId,
    openBoard,
    selectedNodeId,
    selectNode,
    selectEdge,
    visibleNodeIds,
    expandNode,
    collapseNode,
    traceLineageFromAI,
    audienceDepth,
    setAudienceDepth,
    savedNodeIds,
    toggleSaveNode,
    solvedNodeIds,
    markNodeSolved,
    visualMode,
    nodeNotes,
    setNodeNote,
  } = useAtlas();

  const [activeTab, setActiveTab] = useState<PanelTab>('overview');
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
  };

  useEffect(() => {
    setSelectedQuizOption(null);
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);
  }, [selectedNodeId, speechSupported]);

  useEffect(
    () => () => {
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    },
    [speechSupported],
  );

  const node = selectedNodeId ? NODE_MAP[selectedNodeId] : null;
  const connectedEdges = useMemo(
    () => (node ? getConnectedEdges(node.id) : []),
    [node],
  );

  // All hooks MUST run unconditionally before any early return (Rules of Hooks!)
  const relatedPapers = useMemo(() => {
    if (!node) return [];
    const paperIds = new Set<string>();
    if (node.category === 'paper') paperIds.add(node.id);
    for (const e of connectedEdges) {
      const other = e.source === node.id ? e.target : e.source;
      if (NODE_MAP[other]?.category === 'paper') paperIds.add(other);
    }
    return Array.from(paperIds).map((id) => NODE_MAP[id]).filter(Boolean);
  }, [node, connectedEdges]);

  const verificationLinks = useMemo(
    () => (node ? getVerificationLinksForNode(node) : []),
    [node],
  );

  const curatedResources = useMemo(
    () => (node ? getCuratedResourcesForNode(node, 4) : []),
    [node],
  );

  if (!node) return null;

  const cat = CATEGORY_CONFIG[node.category];
  const isSaved = savedNodeIds.includes(node.id);
  const isSolved = solvedNodeIds.includes(node.id);
  const neighbors = getNeighborIds(node.id);
  const hiddenCount = neighbors.filter((id) => !visibleNodeIds.includes(id)).length;
  const deepDiveBoard = getDeepDiveBoardForNode(node.id, activeBoardId);

  const tabs: { id: PanelTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Info', icon: BookOpen },
    { id: 'connections', label: 'Links', icon: Link2 },
    { id: 'papers', label: 'Verify', icon: ShieldCheck },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'technical', label: 'Tech', icon: Code2 },
    { id: 'learning', label: 'Learn', icon: GraduationCap },
  ];

  const handleQuizAnswer = (idx: number) => {
    setSelectedQuizOption(idx);
    if (node.quiz && idx === node.quiz.correctIndex) {
      markNodeSolved(node.id);
    }
  };

  return (
    <aside
      className={`flex h-full min-h-0 w-full max-w-full min-w-0 flex-col overflow-hidden border-l border-white/10 ${
        visualMode === 'detective'
          ? 'bg-[#17120E] border-amber-200/15'
          : visualMode === 'investigation'
            ? 'bg-[#121722]'
            : 'bg-[#0E131E]'
      }`}
    >
      {/* Top Header */}
      <div className="shrink-0 border-b border-white/10 px-4 pt-3 pb-2.5 sm:px-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
              style={{ backgroundColor: cat.bgTint, color: cat.color, border: `1px solid ${cat.color}40` }}
            >
              {cat.label}
            </span>
            <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              {node.year}
            </span>
            {isSolved && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                <CheckCircle2 className="h-3 w-3" /> Solved
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {onToggleWidePanel && (
              <button
                type="button"
                onClick={onToggleWidePanel}
                className="hidden rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-white md:inline-flex"
                title={isWidePanel ? 'Restore standard panel width' : 'Expand panel width for wide equations & labs'}
              >
                {isWidePanel ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => toggleSaveNode(node.id)}
              className={`rounded-lg p-1.5 transition ${
                isSaved
                  ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
              title={isSaved ? 'Remove from My Library' : 'Save to My Library'}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={() => selectNode(null)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
              aria-label="Close panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <h2
          className={`mt-2 text-xl font-bold leading-snug text-white ${
            visualMode !== 'academic' ? 'font-serif tracking-tight' : 'font-sans'
          }`}
        >
          {node.label}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{node.tagline}</p>

        {/* Primary Graph Actions */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            onClick={() => expandNode(node.id)}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
              hiddenCount > 0
                ? 'bg-violet-600 text-white shadow-atlas-glow hover:bg-violet-500'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Expand className="h-3.5 w-3.5" />
            {hiddenCount > 0 ? `Expand Clues (+${hiddenCount})` : 'All Clues Expanded'}
          </button>

          <button
            onClick={() => traceLineageFromAI(node.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 ring-1 ring-amber-500/30 transition hover:bg-amber-500/25"
            title="Trace learning path from foundation root to this concept & navigate step-by-step"
          >
            <GitBranch className="h-3.5 w-3.5" />
            Trace from Root
          </button>

          <button
            onClick={() => collapseNode(node.id)}
            className="rounded-lg bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-slate-200"
            title="Collapse leaf nodes"
          >
            <Minimize2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Deep-Dive Sub-Board Portal Banner (when this concept has its own dedicated board!) */}
        {deepDiveBoard && (
          <button
            type="button"
            onClick={() => openBoard(deepDiveBoard.id, node.id)}
            className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-lg border border-amber-300/30 bg-amber-400/[0.08] px-3 py-2 text-left transition hover:border-amber-300/60 hover:bg-amber-400/[0.14]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-amber-300">
                <Layers className="h-3 w-3 shrink-0" />
                Enter Dedicated Board ({deepDiveBoard.level})
              </div>
              <div className="truncate text-xs font-bold text-[#F5F1EA]">{deepDiveBoard.shortName}</div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-amber-300" />
          </button>
        )}

        {/* Depth Toggle + Tabs */}
        <div className="mt-3">
          <div className="grid grid-cols-6 gap-0.5 rounded-lg bg-[#0A0D14] p-0.5 ring-1 ring-white/5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-md px-0.5 py-1 text-[9.5px] font-semibold transition sm:flex-row sm:gap-1 sm:px-1.5 sm:py-1.5 sm:text-[10.5px] ${
                    active
                      ? 'bg-violet-600/30 text-violet-200 ring-1 ring-violet-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="min-h-0 flex-1 space-y-4 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-3.5 sm:px-5 sm:py-4">
        {/* ================= OVERVIEW TAB ================= */}
        {activeTab === 'overview' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#0B0F18] px-3 py-2 ring-1 ring-white/5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-slate-400">Depth</span>
                <div className="flex gap-1 rounded-md bg-slate-900 p-0.5 text-[11px]">
                  <button
                    onClick={() => setAudienceDepth('beginner')}
                    className={`rounded px-2 py-0.5 font-semibold transition ${
                      audienceDepth === 'beginner'
                        ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Beginner
                  </button>
                  <button
                    onClick={() => setAudienceDepth('technical')}
                    className={`rounded px-2 py-0.5 font-semibold transition ${
                      audienceDepth === 'technical'
                        ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Technical
                  </button>
                </div>
              </div>

              {speechSupported && (
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) {
                      window.speechSynthesis.cancel();
                      setIsSpeaking(false);
                      return;
                    }
                    window.speechSynthesis.cancel();
                    const text = `${node.label}. ${
                      audienceDepth === 'beginner' ? node.beginnerSummary : node.technicalSummary
                    } Analogy: ${node.analogy}`;
                    const utter = new SpeechSynthesisUtterance(text);
                    utter.onend = () => setIsSpeaking(false);
                    utter.onerror = () => setIsSpeaking(false);
                    setIsSpeaking(true);
                    window.speechSynthesis.speak(utter);
                  }}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    isSpeaking
                      ? 'bg-rose-600 text-white'
                      : 'bg-white/5 text-slate-200 hover:bg-violet-600/30 hover:text-violet-200'
                  }`}
                  title="Listen to this concept hands-free offline (Eye-Rest)"
                >
                  {isSpeaking ? <Square className="h-3 w-3" /> : <Volume2 className="h-3 w-3 text-amber-300" />}
                  <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                </button>
              )}
            </div>

            <div className={visualMode !== 'academic' ? 'investigation-card rounded-xl p-4' : 'rounded-xl border border-white/10 bg-white/[0.02] p-4'}>
              <div className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
                {audienceDepth === 'beginner' ? 'Plain-English Intuition' : 'Technical Definition'}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {audienceDepth === 'beginner' ? node.beginnerSummary : node.technicalSummary}
              </p>
            </div>

            {/* Everyday Analogy */}
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Lightbulb className="h-3.5 w-3.5" /> Mental Model & Analogy
              </div>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">{node.analogy}</p>
            </div>

            {/* Why It Exists & Real-World Example */}
            <div className="grid grid-cols-1 gap-3">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                  Why Does It Exist?
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{node.whyItExists}</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Where You See It Today
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{node.realWorldExample}</p>
              </div>
            </div>

            {/* Interactive Example & Live "What Is Happening?" Explanation for EVERY concept! */}
            <InteractiveMiniLab labType={node.interactiveLab} node={node} />

            {/* Personal Study Notes (auto-saved locally per concept & exported in Library JSON backup!) */}
            <div className="rounded-xl border border-white/10 bg-[#0B0F18] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  <NotebookPen className="h-3.5 w-3.5" />
                  My Personal Study Notes
                </div>
                <span className="font-mono text-[9.5px] text-slate-400">
                  {nodeNotes[node.id] ? 'Saved locally ✓' : 'Auto-saves offline'}
                </span>
              </div>
              <textarea
                value={nodeNotes[node.id] || ''}
                onChange={(e) => setNodeNote(node.id, e.target.value)}
                rows={2}
                placeholder="Jot down your own insight, interview cue, or question about this concept..."
                className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-[#090C13] px-2.5 py-2 text-xs leading-relaxed text-slate-100 placeholder-slate-500 outline-none focus:border-amber-400/50"
              />
            </div>

            {/* Quick Verification & Deeper Reading Portal */}
            <button
              type="button"
              onClick={() => setActiveTab('papers')}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] px-3.5 py-2.5 text-left transition hover:border-emerald-400/45 hover:bg-emerald-500/[0.1]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-emerald-100">Verify Claims & Go Deeper</div>
                  <div className="truncate text-[11px] text-slate-400">
                    {relatedPapers.length > 0
                      ? `${relatedPapers.length} linked paper${relatedPapers.length === 1 ? '' : 's'} · Scholar, arXiv, BibTeX & textbooks`
                      : 'Google Scholar, Semantic Scholar, arXiv & curated books/docs'}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
            </button>

            {/* Bottom-Up Puzzle CTA */}
            {!isSolved && (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5">
                <div>
                  <div className="text-xs font-bold text-emerald-200">Unlock this Puzzle Piece</div>
                  <div className="text-[11px] text-emerald-300/80">
                    {node.quiz ? 'Answer a 1-question clue check to earn +100 XP.' : 'Mark understood to progress your bottom-up atlas.'}
                  </div>
                </div>
                <button
                  onClick={() => (node.quiz ? setActiveTab('learning') : markNodeSolved(node.id))}
                  className="shrink-0 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  {node.quiz ? 'Solve Clue' : 'Mark Solved'}
                </button>
              </div>
            )}
          </>
        )}

        {/* ================= CONNECTIONS TAB ================= */}
        {activeTab === 'connections' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{connectedEdges.length} evidence-backed relationships</span>
              {hiddenCount > 0 && (
                <button
                  onClick={() => expandNode(node.id)}
                  className="font-semibold text-violet-300 hover:underline"
                >
                  Reveal {hiddenCount} hidden on graph
                </button>
              )}
            </div>

            {connectedEdges.map((edge) => {
              const isOutgoing = edge.source === node.id;
              const otherId = isOutgoing ? edge.target : edge.source;
              const other = NODE_MAP[otherId];
              if (!other) return null;
              const rel = RELATIONSHIP_CONFIG[edge.type];
              const otherCat = CATEGORY_CONFIG[other.category];

              return (
                <div
                  key={edge.id}
                  className="rounded-xl border border-white/10 bg-[#0D121C] p-3 transition hover:border-violet-500/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
                      {isOutgoing ? `→ ${rel.label}` : `← ${rel.label} (from)`}
                    </span>
                    <button
                      onClick={() => selectEdge(edge.id)}
                      className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-violet-300 transition hover:bg-violet-500/20"
                    >
                      Inspect Evidence
                    </button>
                  </div>

                  <button
                    onClick={() => selectNode(other.id)}
                    className="mt-1.5 flex w-full items-center justify-between text-left"
                  >
                    <span className="text-sm font-semibold text-slate-100 hover:text-violet-300">
                      {other.label}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: otherCat.bgTint, color: otherCat.color }}
                    >
                      {otherCat.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>

                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{edge.explanation}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* ================= VERIFY, PAPERS & DEEPER KNOWLEDGE TAB ================= */}
        {activeTab === 'papers' && (
          <div className="space-y-4">
            {/* Independent Fact-Check & Verification Launchpad */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verify Independently
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-200">
                  {node.paperDetails
                    ? 'Primary Paper'
                    : relatedPapers.length > 0
                      ? `${relatedPapers.length} Cited Source${relatedPapers.length === 1 ? '' : 's'}`
                      : 'Canonical Literature'}
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-300">
                Cross-check definitions, derivations, and citation history directly against primary academic repositories:
              </p>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {verificationLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    title={link.purpose}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B101A] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white"
                  >
                    <span>{link.shortLabel}</span>
                    <ExternalLink className="h-3 w-3 text-emerald-300" />
                  </a>
                ))}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-2.5">
                <button
                  type="button"
                  onClick={() => copyText(`bibtex-${node.id}`, generateBibTeX(node))}
                  className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2.5 py-1 text-[10.5px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  {copiedKey === `bibtex-${node.id}` ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" /> Copied BibTeX
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy BibTeX
                    </>
                  )}
                </button>
                <span className="text-[10px] text-slate-400">
                  + Check the <strong className="text-slate-200">Tech</strong> tab for equations & <strong className="text-slate-200">Info</strong> for live lab proof.
                </span>
              </div>
            </div>

            {node.paperDetails && (
              <div className="investigation-card rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                    PRIMARY PUBLICATION
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {node.paperDetails.citationsEstimate} citations
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-300">
                  <span className="font-semibold text-slate-100">Authors:</span>{' '}
                  {node.paperDetails.authors.join(', ')}
                </div>
                <div className="mt-1 font-mono text-[11px] text-violet-300">
                  {node.paperDetails.venue} · {node.paperDetails.arxivId || node.paperDetails.doi}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {node.paperDetails.abstract}
                </p>
                <div className="mt-2.5 rounded-lg bg-emerald-500/10 p-2.5 text-xs text-emerald-200">
                  <span className="font-bold">Breakthrough:</span> {node.paperDetails.keyContribution}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={node.paperDetails.url || resolveIdentifierUrl(node.paperDetails.doi || node.paperDetails.arxivId, node.label)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600/25 px-3 py-1.5 text-xs font-semibold text-violet-200 ring-1 ring-violet-400/40 hover:bg-violet-600/35"
                  >
                    Read Paper <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `cite-${node.id}`,
                        `${node.label} — ${node.paperDetails?.authors.join(', ')} (${node.year}) | ${node.paperDetails?.doi || node.paperDetails?.arxivId || node.paperDetails?.url}`,
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copiedKey === `cite-${node.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied Ref
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy Citation
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <FileText className="h-3.5 w-3.5" />
                  Linked Research Papers ({relatedPapers.length})
                </div>
              </div>

              {relatedPapers.length === 0 ? (
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5 text-xs text-slate-400">
                  Click any red connection string (or open the <strong className="text-slate-200">Links</strong> tab) to inspect citation evidence for each relationship, or use the direct Scholar/arXiv verification buttons above.
                </div>
              ) : (
                relatedPapers.map((p) => (
                  <div key={p.id} className="rounded-xl border border-amber-500/20 bg-[#0D121C] p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        onClick={() => selectNode(p.id)}
                        className="text-left text-xs font-bold text-amber-200 hover:underline"
                      >
                        {p.label}
                      </button>
                      <span className="font-mono text-[10px] text-slate-400">{p.year}</span>
                    </div>
                    {p.paperDetails && (
                      <>
                        <div className="mt-1 text-[11px] text-slate-400">
                          {p.paperDetails.authors.slice(0, 3).join(', ')}
                          {p.paperDetails.authors.length > 3 ? ' et al.' : ''} · {p.paperDetails.venue}
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                          {p.paperDetails.keyContribution}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <a
                            href={p.paperDetails.url || resolveIdentifierUrl(p.paperDetails.doi || p.paperDetails.arxivId, p.label)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-violet-300 hover:text-violet-200"
                          >
                            {p.paperDetails.arxivId || p.paperDetails.doi || 'Open Primary Paper'}{' '}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                `rel-${p.id}`,
                                `${p.label} (${p.year}) — ${p.paperDetails?.doi || p.paperDetails?.arxivId || p.paperDetails?.url}`,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-300 hover:bg-white/10"
                          >
                            {copiedKey === `rel-${p.id}` ? (
                              <>
                                <Check className="h-2.5 w-2.5 text-emerald-400" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-2.5 w-2.5" /> Copy DOI
                              </>
                            )}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Curated Deeper Knowledge Shelf (Free Textbooks, University Courses & Official Docs) */}
            {curatedResources.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  <BookOpen className="h-3.5 w-3.5" />
                  Go Deeper · Trusted Textbooks, Courses & Docs
                </div>
                <div className="space-y-2">
                  {curatedResources.map((res) => (
                    <a
                      key={res.id}
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl border border-white/10 bg-[#0D121C] p-3 transition hover:border-sky-400/45 hover:bg-[#111927]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-slate-100">{res.title}</div>
                        <span className="shrink-0 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-300">
                          {res.kind}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[10.5px] font-medium text-amber-200/80">{res.author}</div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{res.description}</p>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-300">
                        Open Resource <ExternalLink className="h-3 w-3" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= HISTORY TAB ================= */}
        {activeTab === 'history' && (
          <div className="relative space-y-4 pl-4 before:absolute before:top-2 before:bottom-2 before:left-1.5 before:w-px before:bg-gradient-to-b before:from-violet-500 before:via-rose-500 before:to-transparent">
            {node.history.map((item, idx) => (
              <div key={idx} className="relative rounded-xl border border-white/10 bg-[#0D121C] p-3.5">
                <div className="absolute -left-[15px] top-4 h-2.5 w-2.5 rounded-full border-2 border-[#0B0E14] bg-violet-400 shadow-atlas-glow" />
                <div className="font-mono text-[11px] font-bold text-violet-300">{item.year}</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-100">{item.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        {/* ================= TECHNICAL TAB ================= */}
        {activeTab === 'technical' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-[#0D121C] p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
                Formal Specification
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{node.technicalSummary}</p>
            </div>

            {node.technical?.formula && (
              <div className="rounded-xl border border-amber-200/15 bg-[#0A0D14] p-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300/85">
                  Core Mathematical Formulation
                </div>
                <div className="mt-2.5 rounded-lg border border-white/[0.06] bg-[#07090E] px-4 py-3 text-center">
                  <MathFormula latex={node.technical.formula} />
                </div>
                {node.technical.formulaCaption && (
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    {node.technical.formulaCaption}
                  </p>
                )}
              </div>
            )}

            {node.technical?.pseudocode && (
              <div className="rounded-xl border border-white/10 bg-[#090C13] p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                  Algorithmic Sketch
                </div>
                <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-teal-100/90">
                  {node.technical.pseudocode}
                </pre>
              </div>
            )}

            {node.technical?.keyProperties && (
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Key Properties & Strengths
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                  {node.technical.keyProperties.map((prop, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-emerald-400">•</span>
                      <span>{prop}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {node.technical?.limitations && (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                  Known Limitations & Open Challenges
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                  {node.technical.limitations.map((lim, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-rose-400">•</span>
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* ================= LEARNING & PUZZLE CHECK TAB ================= */}
        {activeTab === 'learning' && (
          <div className="space-y-4">
            {/* Prerequisites */}
            <div className="rounded-xl border border-white/10 bg-[#0D121C] p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Bottom-Up Prerequisites (Layer 0{node.puzzleTier + 1})
              </div>
              {node.prerequisites.length === 0 ? (
                <p className="mt-1.5 text-xs text-emerald-300">
                  Zero prerequisites — this is an entry-point foundation clue!
                </p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {node.prerequisites.map((preId) => {
                    const pre = NODE_MAP[preId];
                    if (!pre) return null;
                    const preDone = solvedNodeIds.includes(preId);
                    return (
                      <button
                        key={preId}
                        onClick={() => selectNode(preId)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          preDone
                            ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                            : 'bg-white/5 text-slate-200 ring-1 ring-white/10 hover:ring-violet-400/50'
                        }`}
                      >
                        {preDone ? <CheckCircle2 className="h-3 w-3" /> : <Compass className="h-3 w-3 text-slate-400" />}
                        {pre.shortLabel || pre.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {node.learningObjectives && (
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Learning Objectives
                </div>
                <ul className="mt-1.5 space-y-1.5 text-xs text-slate-300">
                  {node.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-sky-400">✓</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Puzzle Clue Knowledge Check */}
            {node.quiz ? (
              <div className="rounded-xl border border-violet-500/30 bg-[#0E1322] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
                    <Sparkles className="h-3.5 w-3.5" /> Puzzle Clue Check
                  </div>
                  {isSolved && (
                    <span className="text-[11px] font-semibold text-emerald-400">Solved (+100 XP)</span>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium leading-snug text-slate-100">
                  {node.quiz.prompt}
                </p>
                <div className="mt-3 space-y-2">
                  {node.quiz.options.map((opt, idx) => {
                    const picked = selectedQuizOption === idx;
                    const isCorrect = idx === node.quiz!.correctIndex;
                    const showResult = selectedQuizOption !== null;
                    let cls = 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-violet-400/50';
                    if (showResult && isCorrect) {
                      cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-100';
                    } else if (showResult && picked && !isCorrect) {
                      cls = 'border-rose-500/60 bg-rose-500/15 text-rose-100';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        className={`w-full rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {selectedQuizOption !== null && (
                  <div
                    className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                      selectedQuizOption === node.quiz.correctIndex
                        ? 'bg-emerald-500/15 text-emerald-200'
                        : 'bg-rose-500/15 text-rose-200'
                    }`}
                  >
                    <span className="font-bold">
                      {selectedQuizOption === node.quiz.correctIndex ? 'Clue Unlocked! ' : 'Not quite — try again! '}
                    </span>
                    {node.quiz.explanation}
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => markNodeSolved(node.id)}
                disabled={isSolved}
                className={`w-full rounded-xl px-4 py-3 text-xs font-bold transition ${
                  isSolved
                    ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                }`}
              >
                {isSolved ? '✓ Concept Mastered in Your Atlas' : 'Mark Concept as Mastered (+100 XP)'}
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
