import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  GitCompare,
  GraduationCap,
  Network,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ALL_EDGES, ALL_NODES, getNeighborIds, NODE_MAP } from '../data/knowledgeGraph';
import { DOMAINS } from '../data/metadata';
import {
  CURATED_KNOWLEDGE_RESOURCES,
  generateBibTeX,
  ResourceKind,
  resolveIdentifierUrl,
} from '../data/verificationSources';
import { DomainId } from '../types/knowledge';

interface ComparisonPair {
  id: string;
  title: string;
  leftId: string;
  rightId: string;
  verdict: string;
  rows: { dimension: string; left: string; right: string }[];
}

const COMPARISONS: ComparisonPair[] = [
  {
    id: 'cnn-vs-vit',
    title: 'CNN vs. Vision Transformer (ViT)',
    leftId: 'cnn',
    rightId: 'vit',
    verdict:
      'Neither fully replaced the other: CNNs win on small datasets and edge latency; ViTs dominate web-scale pretraining and multimodal vision-language models.',
    rows: [
      { dimension: 'Core Operation', left: 'Local sliding 2D convolution filters', right: 'Global Self-Attention across 16×16 patches' },
      { dimension: 'Inductive Bias', left: 'Strong spatial locality & translation equivariance', right: 'Minimal spatial bias; learns structure from data' },
      { dimension: 'Small-Data Efficiency', left: 'Excellent — trains well with moderate datasets', right: 'Needs heavy augmentation or huge pretraining' },
      { dimension: 'Scaling & Multimodality', left: 'Saturates earlier at massive scale', right: 'Scales smoothly & fuses natively with text LLMs' },
    ],
  },
  {
    id: 'lstm-vs-transformer',
    title: 'RNN / LSTM vs. Transformer',
    leftId: 'lstm',
    rightId: 'transformer',
    verdict:
      'Transformers unlocked massive GPU parallelism for language modeling, while recurrent state-space descendants (e.g., Mamba) still inspire O(n) long-sequence research.',
    rows: [
      { dimension: 'Sequence Processing', left: 'Strictly step-by-step (token t waits for t−1)', right: 'All tokens attend to all tokens in parallel' },
      { dimension: 'Long-Range Path', left: 'O(n) sequential hops across hidden state', right: 'O(1) direct attention link between any two tokens' },
      { dimension: 'Compute Scaling', left: 'O(n) time but hard to parallelize on GPUs', right: 'O(n²) attention, blazing fast matrix math on GPUs' },
      { dimension: 'Historical Role', left: 'Dominated NLP & speech (1997–2017)', right: 'Backbone of BERT, GPT, ViT & modern AI (2017+)' },
    ],
  },
  {
    id: 'bert-vs-gpt',
    title: 'BERT (Encoder) vs. GPT (Decoder)',
    leftId: 'bert',
    rightId: 'gpt-3',
    verdict:
      'BERT excels as a compact bidirectional encoder for search, embeddings, and classification; GPT-style decoders dominate open-ended reasoning, coding, and chat.',
    rows: [
      { dimension: 'Attention Direction', left: 'Bidirectional (sees both left & right context)', right: 'Causal / Masked (only attends to past tokens)' },
      { dimension: 'Pretraining Objective', left: 'Masked Language Modeling (fill-in-the-blank)', right: 'Autoregressive next-token prediction' },
      { dimension: 'Primary Strength', left: 'Semantic search, retrieval, classification', right: 'Text/code generation, in-context few-shot reasoning' },
    ],
  },
  {
    id: 'gan-vs-diffusion',
    title: 'GAN vs. Diffusion Models',
    leftId: 'gan',
    rightId: 'diffusion-models',
    verdict:
      'Diffusion surpassed GANs in diversity, prompt fidelity, and stable training, though GAN-like adversarial losses are still used to distill fast 1-step diffusion generators.',
    rows: [
      { dimension: 'Training Mechanism', left: 'Two-player minimax duel (Generator vs Discriminator)', right: 'Iterative denoising score / noise prediction' },
      { dimension: 'Training Stability', left: 'Fragile; prone to mode collapse', right: 'Stable MSE-style objective with rich diversity' },
      { dimension: 'Sampling Speed', left: 'Fast single forward pass', right: 'Multi-step denoising (accelerated via distillation)' },
    ],
  },
  {
    id: 'hash-vs-bst',
    title: 'Hash Table vs. Balanced BST / B-Tree (DSA)',
    leftId: 'dsa-hash-tables',
    rightId: 'dsa-trees-bst-heaps',
    verdict:
      'Use a Hash Table for instant O(1) exact-key lookups; use a Balanced BST or B+ Tree whenever you need sorted order, min/max, or range scans ("between $10 and $50").',
    rows: [
      { dimension: 'Exact Lookup', left: 'O(1) expected (O(n) worst collision)', right: 'O(log n) guaranteed worst-case' },
      { dimension: 'Sorted & Range Queries', left: 'Not supported — keys are scrambled', right: 'Native O(log n + k) sorted scans & predecessor/successor' },
      { dimension: 'Real-World Home', left: 'Python dicts, Redis caches, Hash Joins', right: 'PostgreSQL / SQLite B+ Tree indexes, Linux scheduler' },
    ],
  },
  {
    id: 'greedy-vs-dp',
    title: 'Greedy Algorithms vs. Dynamic Programming (DSA)',
    leftId: 'dsa-greedy-union-find',
    rightId: 'dsa-dynamic-programming',
    verdict:
      'Greedy is simpler and faster when the Greedy Choice Property holds (Kruskal MST, Huffman); Dynamic Programming is required whenever local choices can trap you in a suboptimal global answer (0/1 Knapsack, Edit Distance).',
    rows: [
      { dimension: 'Decision Strategy', left: 'Commit to best local choice immediately', right: 'Evaluate & memoize all overlapping subproblems' },
      { dimension: 'Time & Memory', left: 'Often O(n log n) time, O(1)–O(n) space', right: 'Typically O(n·W) or O(n²) table / memo space' },
      { dimension: 'Classic Examples', left: 'Huffman coding, Dijkstra, Kruskal MST', right: '0/1 Knapsack, Git diff (LCS), RL Bellman Equation' },
    ],
  },
  {
    id: 'oltp-vs-olap',
    title: 'OLTP vs. OLAP & Columnar Warehouses (BI)',
    leftId: 'bi-foundations-oltp-olap',
    rightId: 'bi-columnar-warehouses',
    verdict:
      'Never run heavy BI aggregations on live OLTP checkout tables: OLTP protects millisecond row writes, while Columnar OLAP scans billions of rows 50× faster via column pruning & SIMD.',
    rows: [
      { dimension: 'Storage Orientation', left: 'Row-oriented (fast single-row insert/update)', right: 'Column-oriented Parquet / micro-partitions' },
      { dimension: 'Schema Design', left: 'Normalized 3NF to prevent update anomalies', right: 'Denormalized Kimball Star Schema (Fact + Dimensions)' },
      { dimension: 'Typical Engines', left: 'PostgreSQL, MySQL, DynamoDB', right: 'Snowflake, BigQuery, DuckDB, ClickHouse' },
    ],
  },
  {
    id: 'warehouse-vs-lakehouse',
    title: 'Classic Data Warehouse vs. Open Lakehouse (BI)',
    leftId: 'bi-columnar-warehouses',
    rightId: 'bi-data-lakehouse',
    verdict:
      'Open Lakehouses (Apache Iceberg / Delta Lake) bring full ACID transactions and BI speed straight onto open Parquet object storage—unifying SQL dashboards and AI/ML on one copy of data.',
    rows: [
      { dimension: 'Storage Format', left: 'Proprietary managed warehouse tables', right: 'Open Parquet + ACID Iceberg/Delta transaction logs' },
      { dimension: 'Workload Support', left: 'Structured SQL Business Intelligence', right: 'Unified SQL BI + Python/PyTorch ML & unstructured AI' },
      { dimension: 'Governance & Audit', left: 'Strong native RBAC & SQL governance', right: 'Time Travel + Medallion Bronze/Silver/Gold + open engines' },
    ],
  },
  {
    id: 'cpu-vs-gpu',
    title: 'CPU (Latency) vs. GPU Tensor Cores (Throughput)',
    leftId: 'gpu-cpu-vs-gpu',
    rightId: 'gpu-tensor-cores',
    verdict:
      'CPUs excel at sequential branching logic and OS control; GPUs pack thousands of SIMT & Tensor Cores to crush parallel pixels, 2D im2col convolutions, and Transformer matrix multiplies 50×–200× faster.',
    rows: [
      { dimension: 'Architecture Goal', left: 'Few ultra-smart cores, giant L1/L2 caches', right: 'Thousands of parallel ALUs + 4×4 matrix Tensor Cores' },
      { dimension: 'Best Workloads', left: 'Web servers, compilers, sequential logic', right: '4K image filters, CNN/LLM GEMMs, 3D Gaussian Splatting' },
      { dimension: 'Main Bottleneck', left: 'Single-thread clock & branch prediction', right: 'HBM VRAM bandwidth (solved via SRAM FlashAttention)' },
    ],
  },
];

export const ResearchPage: React.FC = () => {
  const { savedNodeIds, toggleSaveNode, selectNode, loadSubgraph } = useAtlas();
  const [subTab, setSubTab] = useState<'papers' | 'compare' | 'verify'>('papers');
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all');
  const [resourceKindFilter, setResourceKindFilter] = useState<ResourceKind | 'all'>('all');
  const [resourceQuery, setResourceQuery] = useState('');
  const [activeCompId, setActiveCompId] = useState<string>(COMPARISONS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCitation = (paperId: string, title: string, doiOrArxiv?: string, authors?: string[], year?: number) => {
    const refText = `${title}${authors?.length ? ` — ${authors.join(', ')}` : ''}${year ? ` (${year})` : ''}${doiOrArxiv ? ` | ${doiOrArxiv}` : ''}`;
    navigator.clipboard?.writeText(refText).catch(() => {});
    setCopiedId(paperId);
    window.setTimeout(() => setCopiedId((curr) => (curr === paperId ? null : curr)), 1800);
  };

  const copyBibtex = (paperId: string, bibtex: string) => {
    navigator.clipboard?.writeText(bibtex).catch(() => {});
    setCopiedId(`bib-${paperId}`);
    window.setTimeout(() => setCopiedId((curr) => (curr === `bib-${paperId}` ? null : curr)), 1800);
  };

  const filteredResources = useMemo(() => {
    const q = resourceQuery.trim().toLowerCase();
    return CURATED_KNOWLEDGE_RESOURCES.filter((res) => {
      if (resourceKindFilter !== 'all' && res.kind !== resourceKindFilter) return false;
      if (!q) return true;
      return `${res.title} ${res.author} ${res.description} ${res.kind} ${res.tags.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [resourceQuery, resourceKindFilter]);

  const papers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_NODES.filter((n) => n.category === 'paper')
      .filter((p) => {
        if (domainFilter !== 'all' && !p.domains.includes(domainFilter)) return false;
        if (!q) return true;
        const text = `${p.label} ${p.paperDetails?.authors.join(' ')} ${p.paperDetails?.abstract} ${p.paperDetails?.venue} ${p.year}`.toLowerCase();
        return text.includes(q);
      })
      .sort((a, b) => b.year - a.year);
  }, [query, domainFilter]);

  const activeComp = COMPARISONS.find((c) => c.id === activeCompId) || COMPARISONS[0];

  const openCitationSubgraph = (paperId: string) => {
    const direct = getNeighborIds(paperId);
    const secondHop = direct.flatMap((id) => getNeighborIds(id)).slice(0, 6);
    loadSubgraph([paperId, ...direct, ...secondHop], NODE_MAP[paperId]?.shortLabel || 'Paper Network', paperId);
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0B0E14] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <BookOpen className="h-3.5 w-3.5" />
              Evidence & Citation Archive
            </div>
            <h1 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
              Research Papers & Competing Paradigms
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-400">
              Inspect seminal AI publications, trace verified citation links, and compare competing architectures without losing sight of historical evidence.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-xl bg-[#121723] p-1 ring-1 ring-white/10">
            <button
              onClick={() => setSubTab('papers')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                subTab === 'papers'
                  ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Foundational Papers ({papers.length})
            </button>
            <button
              onClick={() => setSubTab('verify')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                subTab === 'verify'
                  ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Learn & Verify Hub ({CURATED_KNOWLEDGE_RESOURCES.length})
            </button>
            <button
              onClick={() => setSubTab('compare')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                subTab === 'compare'
                  ? 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
              Compare Architectures
            </button>
          </div>
        </div>

        {/* ================= PAPERS TAB ================= */}
        {subTab === 'papers' && (
          <>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121723] px-3.5 py-2.5 sm:w-96">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search paper title, author, venue, year..."
                  className="w-full bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setDomainFilter('all')}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    domainFilter === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  All Domains
                </button>
                {DOMAINS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDomainFilter(d.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      domainFilter === d.id
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {d.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {papers.map((paper) => {
                const details = paper.paperDetails;
                const isSaved = savedNodeIds.includes(paper.id);
                const cites = ALL_EDGES.filter((e) => e.source === paper.id && e.type === 'CITES')
                  .map((e) => NODE_MAP[e.target])
                  .filter(Boolean);
                const citedBy = ALL_EDGES.filter((e) => e.target === paper.id && e.type === 'CITES')
                  .map((e) => NODE_MAP[e.source])
                  .filter(Boolean);
                const introduces = ALL_EDGES.filter((e) => e.target === paper.id && e.type === 'INTRODUCED_BY')
                  .map((e) => NODE_MAP[e.source])
                  .filter(Boolean);

                return (
                  <motion.article
                    key={paper.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="investigation-card flex flex-col justify-between rounded-2xl p-5 shadow-atlas-card transition hover:border-amber-400/35"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                            {paper.year}
                          </span>
                          {details?.venue && (
                            <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                              {details.venue}
                            </span>
                          )}
                          {details?.citationsEstimate && (
                            <span className="font-mono text-[10px] text-emerald-300">
                              {details.citationsEstimate} citations
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => toggleSaveNode(paper.id)}
                          className={`rounded-lg p-1.5 transition ${
                            isSaved ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                          }`}
                          title="Save paper to Library"
                        >
                          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      <h2 className="mt-2.5 font-serif text-lg font-bold leading-snug text-white">
                        {paper.label}
                      </h2>
                      {details && (
                        <div className="mt-1 text-xs text-slate-400">
                          {details.authors.join(', ')}
                        </div>
                      )}

                      <p className="mt-3 text-xs leading-relaxed text-slate-300">
                        {details?.abstract || paper.beginnerSummary}
                      </p>

                      {details?.keyContribution && (
                        <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2 text-xs text-emerald-200">
                          <span className="font-bold">Key Contribution:</span> {details.keyContribution}
                        </div>
                      )}

                      {/* Associated concepts & citations */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {introduces.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => selectNode(n.id, true)}
                            className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-200 ring-1 ring-violet-500/30 hover:bg-violet-500/25"
                          >
                            Introduces: {n.shortLabel || n.label}
                          </button>
                        ))}
                        {cites.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => selectNode(p.id, true)}
                            className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-300 hover:bg-white/10"
                          >
                            Cites → {p.shortLabel || p.label}
                          </button>
                        ))}
                        {citedBy.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => selectNode(p.id, true)}
                            className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[10px] text-rose-200 hover:bg-rose-500/25"
                          >
                            Cited by ← {p.shortLabel || p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-black/40 px-2 py-1 font-mono text-[10px] text-amber-200 ring-1 ring-amber-300/20">
                          {details?.doi ? `DOI: ${details.doi}` : details?.arxivId || `Title Ref · ${paper.year}`}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyCitation(
                              paper.id,
                              paper.label,
                              details?.doi ? `DOI: ${details.doi}` : details?.arxivId,
                              details?.authors,
                              paper.year,
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                          title="Copy full Title & DOI / arXiv citation"
                        >
                          {copiedId === paper.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy Title & DOI
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => copyBibtex(paper.id, generateBibTeX(paper))}
                          className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                          title="Copy BibTeX entry for academic papers"
                        >
                          {copiedId === `bib-${paper.id}` ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" /> BibTeX
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> BibTeX
                            </>
                          )}
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <a
                          href={`https://scholar.google.com/scholar?q=${encodeURIComponent(paper.label)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
                          title="Verify citations & related work on Google Scholar"
                        >
                          Scholar <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={details?.url || resolveIdentifierUrl(details?.doi || details?.arxivId, paper.label)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                        >
                          Paper <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => openCitationSubgraph(paper.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
                        >
                          <Network className="h-3.5 w-3.5 text-rose-400" />
                          Citation Graph
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </>
        )}

        {/* ================= LEARN & VERIFY HUB TAB ================= */}
        {subTab === 'verify' && (
          <div className="space-y-5">
            {/* 3-Step Self-Verification Methodology Banner */}
            <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.08] via-[#111824] to-[#0D111A] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                How to Verify Every Concept & Claim Independently
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#0B101A]/80 p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase text-amber-300">01 · Primary Literature</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Open any node’s <strong className="text-white">Verify</strong> tab or click any red string to resolve exact <strong className="text-white">DOI / arXiv IDs</strong> and cross-check on Google Scholar & Semantic Scholar.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0B101A]/80 p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase text-sky-300">02 · Mathematical & Code Proof</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Inspect formal <strong className="text-white">KaTeX equations</strong> & pseudocode in the <strong className="text-white">Tech</strong> tab, then verify against PyTorch, scikit-learn, OpenCV, and textbook derivations below.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0B101A]/80 p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">03 · Live Empirical Testing</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Manipulate sliders, kernels, thresholds, and attention weights inside each node’s <strong className="text-white">Interactive Lab</strong> to observe the exact behavior firsthand.
                  </p>
                </div>
              </div>
            </div>

            {/* Search & Category Filters */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121723] px-3.5 py-2.5 sm:w-96">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={resourceQuery}
                  onChange={(e) => setResourceQuery(e.target.value)}
                  placeholder="Search textbooks, Stanford courses, OpenCV, PyTorch..."
                  className="w-full bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    'all',
                    'Free Textbook',
                    'University Course',
                    'Official Docs',
                    'Visual Guide',
                    'Research Archive',
                    'Code & Benchmarks',
                  ] as (ResourceKind | 'all')[]
                ).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setResourceKindFilter(kind)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      resourceKindFilter === kind
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {kind === 'all' ? 'All Sources' : kind}
                  </button>
                ))}
              </div>
            </div>

            {/* Curated Resources Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((res) => (
                <motion.a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="investigation-card group flex flex-col justify-between rounded-2xl p-4 shadow-atlas-card transition hover:border-emerald-400/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                        <GraduationCap className="h-3 w-3" />
                        {res.kind}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-emerald-300" />
                    </div>
                    <h3 className="mt-2.5 font-serif text-base font-bold leading-snug text-white group-hover:text-emerald-200">
                      {res.title}
                    </h3>
                    <div className="mt-0.5 text-[11px] font-medium text-amber-200/80">{res.author}</div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{res.description}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-2.5">
                    <div className="flex flex-wrap gap-1">
                      {res.domains.slice(0, 3).map((d) => (
                        <span
                          key={d}
                          className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-slate-400"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-300 group-hover:underline">
                      Open →
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {/* ================= ARCHITECTURE COMPARATOR TAB ================= */}
        {subTab === 'compare' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {COMPARISONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCompId(c.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeComp.id === c.id
                      ? 'bg-violet-600 text-white shadow-atlas-glow'
                      : 'border border-white/10 bg-[#121723] text-slate-300 hover:border-violet-400/40'
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111623] p-6 shadow-atlas-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">{activeComp.title}</h2>
                  <p className="mt-1 text-xs text-amber-200/90">
                    {activeComp.verdict}
                  </p>
                </div>
                <button
                  onClick={() =>
                    loadSubgraph(
                      [
                        activeComp.leftId,
                        activeComp.rightId,
                        ...getNeighborIds(activeComp.leftId).slice(0, 3),
                        ...getNeighborIds(activeComp.rightId).slice(0, 3),
                      ],
                      activeComp.title,
                      activeComp.rightId,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white shadow-atlas-glow hover:bg-violet-500"
                >
                  <Network className="h-3.5 w-3.5" />
                  Compare on Graph Board
                </button>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                      <th className="py-3 pr-4">Dimension</th>
                      <th className="px-4 py-3 text-sky-300">{NODE_MAP[activeComp.leftId]?.label}</th>
                      <th className="px-4 py-3 text-violet-300">{NODE_MAP[activeComp.rightId]?.label}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {activeComp.rows.map((row) => (
                      <tr key={row.dimension} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 pr-4 font-semibold text-slate-200">{row.dimension}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-slate-300">{row.left}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-slate-300">{row.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
