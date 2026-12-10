import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Download,
  Eye,
  FolderKanban,
  Layers,
  Network,
  NotebookPen,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ALL_NODES, NODE_MAP } from '../data/knowledgeGraph';
import { ATLAS_CATALOG, getAllNodeIdsForAtlas } from '../data/boards';
import { ATLAS_STORIES } from '../data/stories';
import { CATEGORY_CONFIG, PUZZLE_TIERS } from '../data/metadata';

const BACKUP_KEYS = [
  'neuralatlas_solved_v1',
  'neuralatlas_saved_v1',
  'neuralatlas_snapshots_v1',
  'neuralatlas_daily_quest_v1',
  'neuraatlas_ui_settings_v1',
  'neuraatlas_story_progress_v1',
  'neuraatlas_node_notes_v1',
] as const;

export const LibraryPage: React.FC = () => {
  const {
    savedNodeIds,
    toggleSaveNode,
    solvedNodeIds,
    markNodeSolved,
    resetPuzzleProgress,
    snapshots,
    restoreSnapshot,
    deleteSnapshot,
    selectNode,
    switchAtlas,
    setActiveNav,
    completedStoryChapters,
    nodeNotes,
    setNodeNote,
    showToast,
  } = useAtlas();

  const savedNodes = savedNodeIds.map((id) => NODE_MAP[id]).filter(Boolean);
  const solvedNodes = solvedNodeIds.map((id) => NODE_MAP[id]).filter(Boolean);
  const notedEntries = useMemo(
    () =>
      Object.entries(nodeNotes)
        .filter(([id, text]) => Boolean(NODE_MAP[id] && text.trim()))
        .map(([id, text]) => ({ node: NODE_MAP[id], text })),
    [nodeNotes],
  );

  // Active-Recall Flashcard Deck (draws from pinned + solved concepts, or key foundations)
  const flashcardDeck = useMemo(() => {
    const ids = Array.from(new Set([...savedNodeIds, ...solvedNodeIds]));
    const list = ids
      .map((id) => NODE_MAP[id])
      .filter((n): n is NonNullable<typeof n> => Boolean(n && n.beginnerSummary));
    if (list.length >= 3) return list;
    const fallback = ['transformer', 'backpropagation', 'ip-2d-convolution', 'gpu-im2col-conv', 'aud-mel-spectrogram', 'xr-visual-slam']
      .map((id) => NODE_MAP[id])
      .filter((n): n is NonNullable<typeof n> => Boolean(n));
    return Array.from(new Set([...list, ...fallback]));
  }, [savedNodeIds, solvedNodeIds]);

  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeCard = flashcardDeck[cardIdx % Math.max(1, flashcardDeck.length)];

  const nextFlashcard = () => {
    setRevealed(false);
    setCardIdx((prev) => (prev + 1) % Math.max(1, flashcardDeck.length));
  };

  const handleExportBackup = () => {
    const payload: Record<string, unknown> = {
      app: 'NeuraAtlas',
      author: 'Charith J De Silva',
      exportedAt: new Date().toISOString(),
      storage: {},
    };
    const storageMap: Record<string, string> = {};
    for (const key of BACKUP_KEYS) {
      const val = localStorage.getItem(key);
      if (val !== null) storageMap[key] = val;
    }
    payload.storage = storageMap;

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuraatlas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup Exported!', 'Saved all mastery, stories, bookmarks & settings as JSON.', 'success');
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as {
          storage?: Record<string, string>;
        };
        if (!parsed.storage || typeof parsed.storage !== 'object') {
          showToast('Invalid Backup File', 'Expected a NeuraAtlas JSON backup export.', 'evidence');
          return;
        }
        let restoredCount = 0;
        for (const key of BACKUP_KEYS) {
          if (typeof parsed.storage[key] === 'string') {
            localStorage.setItem(key, parsed.storage[key]);
            restoredCount += 1;
          }
        }
        if (restoredCount > 0) {
          showToast('Backup Restored!', 'Reloading NeuraAtlas with your restored progress...', 'success');
          window.setTimeout(() => window.location.reload(), 650);
        } else {
          showToast('Nothing to Restore', 'No matching NeuraAtlas keys found in file.', 'evidence');
        }
      } catch {
        showToast('Could Not Read Backup', 'Please choose a valid .json backup exported from NeuraAtlas.', 'evidence');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const totalStoryChapters = ATLAS_CATALOG.reduce(
    (sum, a) => sum + (ATLAS_STORIES[a.id]?.chapters.length || 0),
    0,
  );
  const completedStoryCount = ATLAS_CATALOG.reduce(
    (sum, a) => sum + (completedStoryChapters[a.id]?.length || 0),
    0,
  );

  return (
    <div className="h-full overflow-y-auto bg-[#0B0E14] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* ================= HEADER & BACKUP CONTROLS ================= */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
              <FolderKanban className="h-3.5 w-3.5" />
              Personal Knowledge Vault
            </div>
            <h1 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">My Library &amp; Progress</h1>
            <p className="mt-1 text-sm text-slate-400">
              Track mastery across all {ATLAS_CATALOG.length} Atlases, review concepts with flashcards, restore board snapshots, and back up progress offline.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121722] px-3.5 py-2">
              <Award className="h-5 w-5 shrink-0 text-amber-400" />
              <div className="whitespace-nowrap">
                <div className="font-mono text-sm font-bold text-white">
                  {(solvedNodes.length + completedStoryCount) * 100} Discovery XP
                </div>
                <div className="text-[11px] text-slate-400">
                  {solvedNodes.length} solved · {completedStoryCount}/{totalStoryChapters} chapters · {savedNodes.length} pinned
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-[#121722] px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-amber-300/40"
              title="Export all local progress, notes, stories & settings to a JSON file"
            >
              <Download className="h-3.5 w-3.5 text-amber-300" />
              Export Backup
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-[#121722] px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/40"
              title="Restore progress from a previously exported NeuraAtlas JSON backup"
            >
              <Upload className="h-3.5 w-3.5 text-violet-300" />
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </div>
        </div>

        {/* ================= 6-ATLAS MASTERY & STORY TRACKER ================= */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-bold text-white">Progress Across All {ATLAS_CATALOG.length} Knowledge Atlases</h2>
            <span className="font-mono text-[11px] text-slate-400">
              {completedStoryCount}/{totalStoryChapters} Story Chapters Read
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {ATLAS_CATALOG.map((atlas) => {
              const atlasNodes = getAllNodeIdsForAtlas(atlas.id, ALL_NODES);
              const atlasSolved = atlasNodes.filter((id) => solvedNodeIds.includes(id)).length;
              const nodePct = atlasNodes.length ? Math.round((atlasSolved / atlasNodes.length) * 100) : 0;
              const story = ATLAS_STORIES[atlas.id];
              const storyDone = (completedStoryChapters[atlas.id] || []).length;
              const storyTotal = story?.chapters.length || 0;
              const storyPct = storyTotal ? Math.round((storyDone / storyTotal) * 100) : 0;

              return (
                <div
                  key={atlas.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121722] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        {atlas.shortName}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {atlasSolved}/{atlasNodes.length} concepts
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-base font-bold text-white">{atlas.name}</h3>

                    {/* Concepts Mastery Bar */}
                    <div className="mt-3 space-y-2">
                      <div>
                        <div className="flex justify-between text-[10.5px] text-slate-400">
                          <span>Concepts Mastered</span>
                          <span className="font-mono font-semibold text-slate-200">{nodePct}%</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-violet-500 transition-all duration-500"
                            style={{ width: `${nodePct}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10.5px] text-slate-400">
                          <span>Story: {story?.title}</span>
                          <span className="font-mono font-semibold text-emerald-300">
                            {storyDone}/{storyTotal}
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                            style={{ width: `${storyPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        switchAtlas(atlas.id);
                        setActiveNav('learn');
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600/20 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-500/35 transition hover:bg-emerald-600/30"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Story
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        switchAtlas(atlas.id);
                        setActiveNav('explore');
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
                    >
                      <Layers className="h-3.5 w-3.5 text-amber-300" />
                      Open Board
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= ACTIVE-RECALL FLASHCARD REVIEW DECK ================= */}
        {activeCard && (
          <section className="rounded-2xl border border-white/10 bg-[#121722] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Active-Recall Flashcard Deck
                </div>
                <h2 className="mt-1 font-serif text-xl font-bold text-white">
                  Quick Memory Check ({(cardIdx % flashcardDeck.length) + 1}/{flashcardDeck.length})
                </h2>
              </div>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[10.5px] text-slate-400">
                Test yourself before flipping!
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#0C1018] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="rounded px-2 py-0.5 text-[10px] font-bold uppercase"
                  style={{
                    backgroundColor: CATEGORY_CONFIG[activeCard.category].bgTint,
                    color: CATEGORY_CONFIG[activeCard.category].color,
                  }}
                >
                  {CATEGORY_CONFIG[activeCard.category].label} · {activeCard.year}
                </span>
                {solvedNodeIds.includes(activeCard.id) && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" /> Mastered
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-serif text-2xl font-bold text-white">{activeCard.label}</h3>
              <p className="mt-1 text-xs text-slate-400">
                Can you explain in your own words what this concept is and why it matters?
              </p>

              {revealed ? (
                <div className="mt-4 space-y-2.5 rounded-xl border border-amber-400/30 bg-amber-400/[0.08] p-4">
                  <p className="text-sm leading-relaxed text-[#F5F1EA]">{activeCard.beginnerSummary}</p>
                  {activeCard.analogy && (
                    <p className="text-xs italic text-amber-200">Analogy: {activeCard.analogy}</p>
                  )}
                </div>
              ) : (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-500"
                  >
                    <Eye className="h-4 w-4" />
                    Reveal Intuition &amp; Analogy
                  </button>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                <button
                  type="button"
                  onClick={() => selectNode(activeCard.id, true)}
                  className="text-xs font-semibold text-violet-300 hover:underline"
                >
                  Inspect on Board →
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={nextFlashcard}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                  >
                    Review Again · Next
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      markNodeSolved(activeCard.id);
                      nextFlashcard();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Got It!
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= PERSONAL STUDY NOTES VAULT ================= */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-white">
              <NotebookPen className="h-5 w-5 text-amber-300" />
              My Personal Study Notes ({notedEntries.length})
            </h2>
          </div>
          {notedEntries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#121722] p-5 text-center text-xs text-slate-400">
              No personal notes yet. Open any concept on the Explore board and type inside{' '}
              <span className="font-semibold text-amber-300">My Personal Study Notes</span>—they auto-save offline and export in your JSON backup!
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {notedEntries.map(({ node: n, text }) => {
                const cat = CATEGORY_CONFIG[n.category];
                return (
                  <div
                    key={`note-${n.id}`}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121722] p-4"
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
                          type="button"
                          onClick={() => setNodeNote(n.id, '')}
                          className="rounded p-1 text-slate-500 transition hover:bg-rose-500/15 hover:text-rose-300"
                          title="Clear note"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <h3 className="mt-2 font-serif text-sm font-bold text-white">{n.label}</h3>
                      <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-slate-300">
                        {text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectNode(n.id, true)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:underline"
                    >
                      Edit on Board →
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ================= SAVED BOARD SNAPSHOTS ================= */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-white">Saved Investigation Boards ({snapshots.length})</h2>
          {snapshots.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#121722] p-6 text-center text-xs text-slate-400">
              No saved board configurations yet. Click <span className="font-semibold text-amber-300">"Save"</span> in the Explore workspace to preserve custom node arrangements and expanded clues!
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
          <h2 className="font-serif text-xl font-bold text-white">Pinned Concepts &amp; Papers ({savedNodes.length})</h2>
          {savedNodes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#121722] p-6 text-center text-xs text-slate-400">
              Click the bookmark icon on any node or research paper to pin it here for quick study.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {savedNodes.map((n) => {
                const cat = CATEGORY_CONFIG[n.category];
                return (
                  <div
                    key={n.id}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121722] p-4 transition hover:border-violet-400/40"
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
        <section className="rounded-2xl border border-white/10 bg-[#121722] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-white">Bottom-Up Puzzle Mastery</h2>
              <p className="text-xs text-slate-400">
                Track your unlocked concepts across all five conceptual tiers.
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
                <div key={tier.tier} className="rounded-xl border border-white/10 bg-[#0C1018] p-3.5">
                  <div className="font-mono text-[10px] font-bold" style={{ color: tier.accent }}>
                    {tier.code}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-100">{tier.title}</div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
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
            Offline-First Android &amp; Mobile PWA · Progress stored locally
          </span>
        </footer>
      </div>
    </div>
  );
};
