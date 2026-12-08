import React from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  FolderKanban,
  Network,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ALL_NODES, NODE_MAP } from '../data/knowledgeGraph';
import { CATEGORY_CONFIG, PUZZLE_TIERS } from '../data/metadata';

export const LibraryPage: React.FC = () => {
  const {
    savedNodeIds,
    toggleSaveNode,
    solvedNodeIds,
    resetPuzzleProgress,
    snapshots,
    restoreSnapshot,
    deleteSnapshot,
    selectNode,
  } = useAtlas();

  const savedNodes = savedNodeIds.map((id) => NODE_MAP[id]).filter(Boolean);
  const solvedNodes = solvedNodeIds.map((id) => NODE_MAP[id]).filter(Boolean);

  return (
    <div className="h-full overflow-y-auto bg-[#0B0E14] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
              <FolderKanban className="h-3.5 w-3.5" />
              Personal Knowledge Vault
            </div>
            <h1 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">My Library & Progress</h1>
            <p className="mt-1 text-sm text-slate-400">
              Your pinned concepts, bookmarked papers, saved investigation board configurations, and bottom-up puzzle mastery.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121723] px-4 py-2.5">
            <Award className="h-5 w-5 text-amber-400" />
            <div>
              <div className="font-mono text-sm font-bold text-white">{solvedNodes.length * 100} Discovery XP</div>
              <div className="text-[11px] text-slate-400">
                {solvedNodes.length} solved · {savedNodes.length} pinned · {snapshots.length} boards
              </div>
            </div>
          </div>
        </div>

        {/* ================= SAVED BOARD SNAPSHOTS ================= */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-white">Saved Investigation Boards ({snapshots.length})</h2>
          {snapshots.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#101521] p-6 text-center text-xs text-slate-400">
              No saved board configurations yet. Click <span className="font-semibold text-amber-300">"Save Board"</span> in the Explore workspace to preserve custom node arrangements and expanded clues!
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {snapshots.map((snap) => (
                <div
                  key={snap.id}
                  className="investigation-card flex flex-col justify-between rounded-2xl p-4 shadow-atlas-card"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-violet-200">
                        {snap.visualMode} · {snap.visibleNodeIds.length} nodes
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {new Date(snap.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-base font-bold text-white">{snap.name}</h3>
                    {snap.note && <p className="mt-1 text-xs text-slate-400">{snap.note}</p>}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <button
                      onClick={() => restoreSnapshot(snap.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-500"
                    >
                      <Network className="h-3.5 w-3.5" /> Restore Board
                    </button>
                    <button
                      onClick={() => deleteSnapshot(snap.id)}
                      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-500/15 hover:text-rose-300"
                      title="Delete snapshot"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ================= BOOKMARKED CONCEPTS & PAPERS ================= */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-white">Pinned Concepts & Papers ({savedNodes.length})</h2>
          {savedNodes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#101521] p-6 text-center text-xs text-slate-400">
              Click the bookmark icon on any node or research paper to pin it here for quick study.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {savedNodes.map((n) => {
                const cat = CATEGORY_CONFIG[n.category];
                return (
                  <div
                    key={n.id}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121724] p-4 transition hover:border-violet-400/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded px-2 py-0.5 text-[10px] font-bold uppercase"
                          style={{ backgroundColor: cat.bgTint, color: cat.color }}
                        >
                          {cat.label}
                        </span>
                        <button
                          onClick={() => toggleSaveNode(n.id)}
                          className="text-amber-300 hover:text-amber-200"
                          title="Unpin"
                        >
                          <Bookmark className="h-4 w-4" fill="currentColor" />
                        </button>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-white">{n.label}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">{n.tagline}</p>
                    </div>
                    <button
                      onClick={() => selectNode(n.id, true)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200"
                    >
                      Inspect on Board →
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ================= PUZZLE MASTERY BY LAYER ================= */}
        <section className="rounded-2xl border border-white/10 bg-[#111622] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-white">Bottom-Up Puzzle Mastery</h2>
              <p className="text-xs text-slate-400">
                Track your unlocked AI concepts across all five conceptual tiers.
              </p>
            </div>
            <button
              onClick={resetPuzzleProgress}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-rose-500/15 hover:text-rose-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Progress
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-5">
            {PUZZLE_TIERS.map((tier) => {
              const items = ALL_NODES.filter(
                (n) =>
                  n.puzzleTier === tier.tier &&
                  ['field', 'subfield', 'concept', 'algorithm', 'architecture', 'model'].includes(n.category),
              );
              const done = items.filter((n) => solvedNodeIds.includes(n.id)).length;
              const ratio = items.length ? Math.round((done / items.length) * 100) : 0;

              return (
                <div key={tier.tier} className="rounded-xl border border-white/10 bg-[#0C1019] p-3.5">
                  <div className="font-mono text-[10px] font-bold" style={{ color: tier.accent }}>
                    {tier.code}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-100">{tier.title}</div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${ratio}%`, backgroundColor: tier.accent }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-400">
                    <span>
                      {done}/{items.length}
                    </span>
                    <span>{ratio}%</span>
                  </div>
                </div>
              );
            })}
          </div>

          {solvedNodes.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
              {solvedNodes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => selectNode(n.id, true)}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-500/30 hover:bg-emerald-500/25"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {n.shortLabel || n.label}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Editorial Attribution & Offline Data Note */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 pb-6 text-xs text-slate-500">
          <span>
            <strong className="text-slate-300">NeuraAtlas</strong> — Created by{' '}
            <strong className="text-amber-200/90">Charith J De Silva</strong>
          </span>
          <span className="font-mono text-[10.5px]">
            Offline-First Android & Mobile PWA · Progress stored locally
          </span>
        </footer>
      </div>
    </div>
  );
};
