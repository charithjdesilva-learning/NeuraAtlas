import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  Layers,
  Lightbulb,
  Lock,
  Network,
  Unlock,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ALL_NODES, NODE_MAP, nodeBelongsToAtlas } from '../data/knowledgeGraph';
import { CATEGORY_CONFIG, PUZZLE_TIERS } from '../data/metadata';
import { ATLAS_CATALOG } from '../data/boards';
import { InteractiveMiniLab } from '../components/labs/InteractiveMiniLabs';
import { DailyQuestView } from '../components/learn/DailyQuestView';
import { StoryModeView } from '../components/learn/StoryModeView';
import { MathFormula } from '../components/common/MathFormula';

const LEARNABLE_CATEGORIES = new Set(['field', 'subfield', 'concept', 'algorithm', 'architecture', 'model']);

export const LearnPage: React.FC = () => {
  const {
    activeAtlas,
    solvedNodeIds,
    markNodeSolved,
    isNodeUnlockedInPuzzle,
    selectNode,
    audienceDepth,
    setAudienceDepth,
  } = useAtlas();

  const [learnMode, setLearnMode] = useState<'story' | 'daily' | 'puzzle'>('story');
  const currentAtlasName = ATLAS_CATALOG.find((a) => a.id === activeAtlas)?.name || 'Artificial Intelligence';
  const [unlockAllPreview, setUnlockAllPreview] = useState(false);

  const puzzleNodes = useMemo(
    () => ALL_NODES.filter((n) => LEARNABLE_CATEGORIES.has(n.category) && nodeBelongsToAtlas(n, activeAtlas)),
    [activeAtlas],
  );

  // Recommend the lowest-tier unlocked & unsolved node
  const nextRecommendedNode = useMemo(() => {
    const sorted = [...puzzleNodes].sort((a, b) => a.puzzleTier - b.puzzleTier || a.year - b.year);
    return (
      sorted.find((n) => !solvedNodeIds.includes(n.id) && isNodeUnlockedInPuzzle(n.id)) ??
      sorted.find((n) => !solvedNodeIds.includes(n.id)) ??
      sorted[0]
    );
  }, [puzzleNodes, solvedNodeIds, isNodeUnlockedInPuzzle]);

  const [activeLessonId, setActiveLessonId] = useState<string>(nextRecommendedNode?.id || 'perceptron');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const activeNode =
    puzzleNodes.find((n) => n.id === activeLessonId) || nextRecommendedNode || puzzleNodes[0];
  const solvedCount = puzzleNodes.filter((n) => solvedNodeIds.includes(n.id)).length;
  const pct = Math.round((solvedCount / puzzleNodes.length) * 100);
  const xp = solvedCount * 100;

  const rankTitle =
    pct >= 80
      ? 'Frontier AI Architect'
      : pct >= 55
        ? 'Transformer Investigator'
        : pct >= 30
          ? 'Deep Pattern Seeker'
          : pct >= 12
            ? 'Neural Apprentice'
            : 'Curious Explorer';

  const openLesson = (id: string) => {
    setActiveLessonId(id);
    setSelectedAnswer(null);
  };

  const handleAnswer = (idx: number) => {
    setSelectedAnswer(idx);
    if (activeNode.quiz && idx === activeNode.quiz.correctIndex) {
      markNodeSolved(activeNode.id);
    }
  };

  const isSolved = solvedNodeIds.includes(activeNode.id);

  return (
    <div className="h-full overflow-y-auto bg-[#0B0E14] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Mode Switcher: Story Mode (1 Atlas = 1 Story) vs Daily Quest vs 5-Layer Puzzle Tree */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300/90">
              Structured Bottom-Up Academy
            </div>
            <h1 className="mt-1 font-serif text-2xl font-bold text-[#F4EFE8] sm:text-3xl">
              Learn {currentAtlasName} Step by Step
            </h1>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-[#11151E] p-1">
            <button
              type="button"
              onClick={() => setLearnMode('story')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition ${
                learnMode === 'story'
                  ? 'bg-[#202636] text-[#F5F1EA] ring-1 ring-white/15'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-300" />
              Story Mode
            </button>
            <button
              type="button"
              onClick={() => setLearnMode('daily')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition ${
                learnMode === 'daily'
                  ? 'bg-[#202636] text-[#F5F1EA] ring-1 ring-white/15'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5 text-amber-300" />
              Daily Quest
            </button>
            <button
              type="button"
              onClick={() => setLearnMode('puzzle')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition ${
                learnMode === 'puzzle'
                  ? 'bg-[#202636] text-[#F5F1EA] ring-1 ring-white/15'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-rose-400" />
              5-Layer Puzzle Tree
            </button>
          </div>
        </div>

        {learnMode === 'story' ? (
          <StoryModeView />
        ) : learnMode === 'daily' ? (
          <DailyQuestView />
        ) : (
          <>
        {/* ================= PUZZLE HERO & PROGRESS HEADER ================= */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11151E] p-6">
          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300/90">
                Bottom-Up AI Puzzle Map
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-white">
                Solve Artificial Intelligence from the Ground Up
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                No jargon wall. Start from a single decision-making switch in Layer 01, unlock interactive labs,
                and piece together the exact chain of clues all the way to Transformers, LLMs, and Diffusion.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:min-w-[290px]">
              <div className="rounded-xl border border-white/10 bg-[#0B0E14]/80 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-bold text-amber-200">{rankTitle}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-violet-300">{xp} XP</span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-violet-400 to-amber-400"
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                  <span>
                    {solvedCount} / {puzzleNodes.length} puzzle pieces solved
                  </span>
                  <span className="font-mono text-slate-300">{pct}%</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {nextRecommendedNode && (
                  <button
                    onClick={() => openLesson(nextRecommendedNode.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-atlas-glow transition hover:bg-violet-500"
                  >
                    Next Clue: {nextRecommendedNode.shortLabel || nextRecommendedNode.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  onClick={() => setUnlockAllPreview((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10"
                  title="Toggle prerequisite locks"
                >
                  {unlockAllPreview ? <Unlock className="h-3.5 w-3.5 text-emerald-400" /> : <Lock className="h-3.5 w-3.5 text-slate-400" />}
                  {unlockAllPreview ? 'All Open' : 'Guided Locks'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MAIN SPLIT: PUZZLE LAYERS + ACTIVE LESSON LAB ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Bottom-Up 5-Layer Puzzle Map */}
          <div className="space-y-5 lg:col-span-7">
            {PUZZLE_TIERS.map((tierCfg) => {
              const tierNodes = puzzleNodes
                .filter((n) => n.puzzleTier === tierCfg.tier)
                .sort((a, b) => a.year - b.year);
              const tierSolved = tierNodes.filter((n) => solvedNodeIds.includes(n.id)).length;

              return (
                <div
                  key={tierCfg.tier}
                  className="rounded-2xl border border-white/10 bg-[#111622] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                          style={{
                            backgroundColor: `${tierCfg.accent}22`,
                            color: tierCfg.accent,
                            border: `1px solid ${tierCfg.accent}44`,
                          }}
                        >
                          {tierCfg.code}
                        </span>
                        <h2 className="text-base font-bold text-white">{tierCfg.title}</h2>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{tierCfg.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-300">
                      {tierSolved}/{tierNodes.length} solved
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {tierNodes.map((n) => {
                      const solved = solvedNodeIds.includes(n.id);
                      const unlocked = unlockAllPreview || isNodeUnlockedInPuzzle(n.id);
                      const active = activeNode.id === n.id;
                      const cat = CATEGORY_CONFIG[n.category];

                      return (
                        <motion.button
                          key={n.id}
                          whileHover={unlocked ? { y: -2 } : undefined}
                          onClick={() => unlocked && openLesson(n.id)}
                          disabled={!unlocked}
                          className={`group relative flex flex-col rounded-xl border p-3.5 text-left transition ${
                            active
                              ? 'border-violet-400 bg-violet-500/15 shadow-atlas-glow'
                              : solved
                                ? 'border-emerald-500/35 bg-emerald-500/[0.06] hover:border-emerald-400/60'
                                : unlocked
                                  ? 'border-white/10 bg-[#161C2B] hover:border-violet-400/45'
                                  : 'cursor-not-allowed border-dashed border-white/5 bg-[#0D111A] opacity-55'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                              style={{ backgroundColor: cat.bgTint, color: cat.color }}
                            >
                              {cat.label}
                            </span>
                            {solved ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            ) : unlocked ? (
                              <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[9px] font-bold text-violet-200">
                                {n.interactiveLab ? '⚡ Lab + Clue' : 'Ready'}
                              </span>
                            ) : (
                              <Lock className="h-3.5 w-3.5 text-slate-500" />
                            )}
                          </div>

                          <div className="mt-2 text-sm font-bold text-slate-100 group-hover:text-white">
                            {n.label}
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                            {unlocked
                              ? n.tagline
                              : `Solve prerequisite: ${n.prerequisites.map((p) => NODE_MAP[p]?.shortLabel || p).join(', ')}`}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 cols: Sticky Interactive Lesson & Puzzle Clue Solver */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="sticky top-6 space-y-4 rounded-2xl border border-white/10 bg-[#131825] p-5 shadow-atlas-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-300">
                        LAYER 0{activeNode.puzzleTier + 1}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{activeNode.year}</span>
                      {isSolved && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Unlocked
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-bold text-white">{activeNode.label}</h2>
                  </div>

                  <div className="flex gap-1 rounded-lg bg-[#0B0E14] p-0.5 text-[10px] ring-1 ring-white/10">
                    <button
                      onClick={() => setAudienceDepth('beginner')}
                      className={`rounded px-2 py-1 font-bold ${
                        audienceDepth === 'beginner' ? 'bg-emerald-500/25 text-emerald-200' : 'text-slate-400'
                      }`}
                    >
                      Simple
                    </button>
                    <button
                      onClick={() => setAudienceDepth('technical')}
                      className={`rounded px-2 py-1 font-bold ${
                        audienceDepth === 'technical' ? 'bg-violet-500/25 text-violet-200' : 'text-slate-400'
                      }`}
                    >
                      Deep
                    </button>
                  </div>
                </div>

                {/* Explanation */}
                <div className="investigation-card rounded-xl p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
                    {audienceDepth === 'beginner' ? 'What It Is (Zero Jargon)' : 'Technical Mechanics'}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {audienceDepth === 'beginner' ? activeNode.beginnerSummary : activeNode.technicalSummary}
                  </p>
                </div>

                {/* Everyday Analogy */}
                <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    <Lightbulb className="h-3.5 w-3.5" /> Intuitive Analogy
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-amber-100/90">{activeNode.analogy}</p>
                </div>

                {/* Why It Exists */}
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                    Why Researchers Invented It
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{activeNode.whyItExists}</p>
                </div>

                {/* Interactive Example + Live "What Is Happening?" Explanation for EVERY concept! */}
                <InteractiveMiniLab labType={activeNode.interactiveLab} node={activeNode} />

                {/* Formula peek in technical mode */}
                {audienceDepth === 'technical' && activeNode.technical?.formula && (
                  <div className="rounded-xl border border-amber-200/15 bg-[#090C12] px-4 py-3">
                    <div className="mb-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-amber-300/80">
                      Mathematical Formulation
                    </div>
                    <MathFormula latex={activeNode.technical.formula} />
                  </div>
                )}

                {/* Clue Lock Knowledge Check */}
                {activeNode.quiz ? (
                  <div className="rounded-xl border border-violet-500/30 bg-[#0D1220] p-4">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-violet-300">
                      <span className="flex items-center gap-1.5">
                        <Compass className="h-3.5 w-3.5" /> Solve Clue to Unlock Connected Concepts
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-100">
                      {activeNode.quiz.prompt}
                    </p>
                    <div className="mt-3 space-y-2">
                      {activeNode.quiz.options.map((opt, idx) => {
                        const isPicked = selectedAnswer === idx;
                        const isRight = idx === activeNode.quiz!.correctIndex;
                        const revealed = selectedAnswer !== null;
                        let style = 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-violet-400/50';
                        if (revealed && isRight) style = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-100';
                        else if (revealed && isPicked && !isRight) style = 'border-rose-500/60 bg-rose-500/15 text-rose-100';

                        return (
                          <button
                            key={idx}
                            onClick={() => handleAnswer(idx)}
                            className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {selectedAnswer !== null && (
                      <div
                        className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                          selectedAnswer === activeNode.quiz.correctIndex
                            ? 'bg-emerald-500/15 text-emerald-200'
                            : 'bg-rose-500/15 text-rose-200'
                        }`}
                      >
                        {activeNode.quiz.explanation}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => markNodeSolved(activeNode.id)}
                    disabled={isSolved}
                    className={`w-full rounded-xl py-3 text-xs font-bold transition ${
                      isSolved
                        ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                        : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                    }`}
                  >
                    {isSolved ? '✓ Puzzle Piece Solved (+100 XP)' : 'Complete Piece & Unlock Next Clues (+100 XP)'}
                  </button>
                )}

                {/* Jump directly to Explore Board */}
                <button
                  type="button"
                  onClick={() => selectNode(activeNode.id, true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/10"
                >
                  <Network className="h-3.5 w-3.5 text-rose-400" />
                  Inspect "{activeNode.shortLabel || activeNode.label}" on Investigation Board
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
};
