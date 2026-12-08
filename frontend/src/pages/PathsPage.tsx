import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Compass,
  FileText,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import {
  GeneratedInvestigation,
  GUIDED_PATHS,
  NODE_MAP,
  runGraphInvestigation,
} from '../data/knowledgeGraph';
import { CATEGORY_CONFIG } from '../data/metadata';

const SAMPLE_QUESTIONS = [
  'How did modern Large Language Models emerge?',
  'How does a machine actually learn from scratch?',
  'How did computers learn to see images?',
  'How do Diffusion models generate art from text?',
  'Why did Transformers replace RNNs and LSTMs?',
];

export const PathsPage: React.FC = () => {
  const { loadSubgraph, selectNode, audienceDepth, setAudienceDepth } = useAtlas();
  const [question, setQuestion] = useState(SAMPLE_QUESTIONS[0]);
  const [investigation, setInvestigation] = useState<GeneratedInvestigation>(() =>
    runGraphInvestigation(SAMPLE_QUESTIONS[0]),
  );

  const handleInvestigate = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setInvestigation(runGraphInvestigation(trimmed));
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0B0E14] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* ================= MODULE 5: EVIDENCE-BACKED INVESTIGATION MODE ================= */}
        <section className="relative overflow-hidden rounded-2xl border border-rose-500/25 bg-gradient-to-br from-[#171B29] via-[#121622] to-[#0C0F18] p-6 shadow-atlas-card">
          <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-rose-500/10 blur-3xl" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-500/35">
                <Compass className="h-3.5 w-3.5" />
                Investigation Mode · Graph-Grounded Synthesis
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Zero fabricated connections · 100% backed by NeuraAtlas graph evidence
              </div>
            </div>

            <h1 className="mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
              Ask a Question. Uncover the Evidence Board.
            </h1>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleInvestigate(question);
              }}
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-white/15 bg-[#0A0E16] px-4 py-3 focus-within:border-violet-400">
                <Search className="h-4 w-4 text-violet-400" />
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask e.g. 'How did modern Large Language Models emerge?'"
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-atlas-glow transition hover:bg-violet-500"
              >
                <Sparkles className="h-4 w-4" />
                Generate Evidence Trail
              </button>
            </form>

            {/* Quick question chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {SAMPLE_QUESTIONS.map((sq) => (
                <button
                  key={sq}
                  onClick={() => handleInvestigate(sq)}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                >
                  {sq}
                </button>
              ))}
            </div>
          </div>

          {/* Generated Investigation Case Board Result */}
          <AnimatePresence mode="wait">
            <motion.div
              key={investigation.headline + investigation.nodeIds.join(',')}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 rounded-2xl border border-white/10 bg-[#0D111B]/90 p-5"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 md:flex-row md:items-center">
                <div>
                  <h2 className="font-serif text-xl font-bold text-white">{investigation.headline}</h2>
                  <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-300">
                    {audienceDepth === 'beginner'
                      ? investigation.summaryBeginner
                      : investigation.summaryTechnical}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <div className="flex rounded-lg bg-slate-900 p-0.5 text-[10px] ring-1 ring-white/10">
                    <button
                      onClick={() => setAudienceDepth('beginner')}
                      className={`rounded px-2 py-1 font-bold ${
                        audienceDepth === 'beginner' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      Simpler
                    </button>
                    <button
                      onClick={() => setAudienceDepth('technical')}
                      className={`rounded px-2 py-1 font-bold ${
                        audienceDepth === 'technical' ? 'bg-violet-500/20 text-violet-300' : 'text-slate-400'
                      }`}
                    >
                      Technical
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      loadSubgraph(
                        investigation.nodeIds,
                        investigation.headline,
                        investigation.nodeIds[investigation.nodeIds.length - 1],
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-red-glow transition hover:bg-rose-500"
                  >
                    <Network className="h-3.5 w-3.5" />
                    Open Case on Investigation Board
                  </button>
                </div>
              </div>

              {/* Chronological Evidence Steps */}
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {investigation.steps.map(({ node, role }, idx) => {
                  const cat = CATEGORY_CONFIG[node.category];
                  return (
                    <button
                      key={node.id}
                      onClick={() => selectNode(node.id, true)}
                      className="group flex flex-col rounded-xl border border-white/10 bg-[#141A27] p-3.5 text-left transition hover:border-violet-400/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-rose-300">
                          {idx + 1}. {role}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">{node.year}</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white group-hover:text-violet-300">
                          {node.label}
                        </span>
                        <span
                          className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase"
                          style={{ backgroundColor: cat.bgTint, color: cat.color }}
                        >
                          {cat.label}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-slate-400">
                        {audienceDepth === 'beginner' ? node.beginnerSummary : node.technicalSummary}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Supporting Primary Papers */}
              {investigation.keyPapers.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                  <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    <FileText className="h-3.5 w-3.5" /> Supporting Papers:
                  </span>
                  {investigation.keyPapers.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => selectNode(p.id, true)}
                      className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/20"
                    >
                      {p.shortLabel || p.label}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* ================= CURATED GUIDED INVESTIGATION JOURNEYS ================= */}
        <section className="space-y-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-white">Curated Investigation Case Files</h2>
            <p className="text-xs text-slate-400">
              Hand-crafted detective journeys designed to reveal how major breakthroughs connect step by step.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {GUIDED_PATHS.map((path) => (
              <div
                key={path.id}
                className="investigation-card flex flex-col justify-between rounded-2xl p-5 shadow-atlas-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                        path.difficulty === 'Beginner'
                          ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                          : path.difficulty === 'Intermediate'
                            ? 'bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/35'
                            : 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/35'
                      }`}
                    >
                      {path.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" /> {path.estimatedMinutes} min · {path.nodeIds.length} nodes
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-bold text-white">{path.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{path.description}</p>

                  {/* Preview steps */}
                  <div className="mt-4 space-y-2 border-l-2 border-rose-500/40 pl-3">
                    {path.narrativeSteps.slice(0, 4).map((st) => (
                      <div key={st.nodeId} className="text-xs">
                        <span className="font-bold text-slate-100">{st.clueTitle}:</span>{' '}
                        <span className="text-slate-400">{st.insight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                  <div className="flex -space-x-1 overflow-hidden">
                    {path.nodeIds.slice(0, 5).map((nid) => (
                      <span
                        key={nid}
                        className="rounded-full border border-[#0B0E14] bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300"
                      >
                        {NODE_MAP[nid]?.shortLabel || nid}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => loadSubgraph(path.nodeIds, path.title, path.nodeIds[0])}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-violet-500"
                  >
                    Investigate Path <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
