import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, Copy, ExternalLink, HelpCircle, ShieldAlert, X } from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import { EDGE_MAP, NODE_MAP } from '../../data/knowledgeGraph';
import { CATEGORY_CONFIG, RELATIONSHIP_CONFIG } from '../../data/metadata';
import { resolveIdentifierUrl } from '../../data/verificationSources';

export const EdgeEvidencePanel: React.FC = () => {
  const { selectedEdgeId, selectEdge, selectNode } = useAtlas();
  const [copiedEvId, setCopiedEvId] = React.useState<string | null>(null);
  if (!selectedEdgeId) return null;
  const edge = EDGE_MAP[selectedEdgeId];
  if (!edge) return null;

  const source = NODE_MAP[edge.source];
  const target = NODE_MAP[edge.target];
  if (!source || !target) return null;
  const relCfg = RELATIONSHIP_CONFIG[edge.type];

  const statusBadge =
    edge.status === 'verified'
      ? {
          icon: CheckCircle2,
          label: 'Verified Evidence',
          cls: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40',
        }
      : edge.status === 'inferred'
        ? {
            icon: HelpCircle,
            label: 'Inferred · Reviewable',
            cls: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/40',
          }
        : {
            icon: ShieldAlert,
            label: 'Unverified',
            cls: 'bg-slate-700/60 text-slate-300 ring-1 ring-slate-600',
          };

  const StatusIcon = statusBadge.icon;

  return (
    <aside className="flex h-full min-h-0 w-full max-w-full min-w-0 flex-col overflow-hidden border-l border-white/10 bg-[#121722]">
      <div className="flex shrink-0 items-start justify-between border-b border-white/10 px-4 py-3.5 sm:px-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-rose-500/20 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-rose-300 ring-1 ring-rose-500/40">
              {edge.type}
            </span>
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge.cls}`}>
              <StatusIcon className="h-3 w-3" />
              {statusBadge.label}
            </span>
          </div>
          <h2 className="mt-2 font-serif text-lg font-semibold text-slate-100">
            Relationship Evidence File
          </h2>
        </div>
        <button
          onClick={() => selectEdge(null)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
          aria-label="Close evidence panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        {/* Source -> Target visual link */}
        <div className="rounded-xl border border-white/10 bg-[#0C1018] p-4">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => selectNode(source.id)}
              className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-left transition hover:bg-white/10"
            >
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Source Node</div>
                <div className="text-sm font-semibold text-slate-100">{source.label}</div>
              </div>
              <span
                className="rounded px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: CATEGORY_CONFIG[source.category].bgTint,
                  color: CATEGORY_CONFIG[source.category].color,
                }}
              >
                {CATEGORY_CONFIG[source.category].label}
              </span>
            </button>

            <div className="flex items-center justify-center gap-2 py-0.5 font-mono text-xs text-rose-400">
              <div className="h-px flex-1 bg-rose-500/30" />
              <span className="flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 ring-1 ring-rose-500/30">
                {relCfg.label} <ArrowRight className="h-3 w-3" />
              </span>
              <div className="h-px flex-1 bg-rose-500/30" />
            </div>

            <button
              onClick={() => selectNode(target.id)}
              className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-left transition hover:bg-white/10"
            >
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Target Node</div>
                <div className="text-sm font-semibold text-slate-100">{target.label}</div>
              </div>
              <span
                className="rounded px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: CATEGORY_CONFIG[target.category].bgTint,
                  color: CATEGORY_CONFIG[target.category].color,
                }}
              >
                {CATEGORY_CONFIG[target.category].label}
              </span>
            </button>
          </div>
        </div>

        {/* Relationship Definition */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Precise Ontology Definition
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">{relCfg.definition}</p>
        </div>

        {/* Explanation */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-violet-300">
            Why This Connection Exists
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{edge.explanation}</p>
        </div>

        {/* Primary Evidence Sources */}
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Supporting Primary Evidence ({edge.evidence.length})
            </h3>
            {edge.verifiedDate && (
              <span className="font-mono text-[10px] text-slate-500">Verified {edge.verifiedDate}</span>
            )}
          </div>

          <div className="mt-2.5 space-y-3">
            {edge.evidence.map((ev) => (
              <div
                key={ev.id}
                className="investigation-card rounded-xl p-3.5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs font-semibold text-amber-100">{ev.title}</div>
                  <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {ev.year}
                  </span>
                </div>
                {ev.identifier && (
                  <div className="mt-1 font-mono text-[10px] text-violet-300">{ev.identifier}</div>
                )}
                <blockquote className="mt-2 border-l-2 border-rose-500/60 pl-2.5 text-xs italic leading-relaxed text-slate-300">
                  "{ev.excerpt}"
                </blockquote>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const ref = `${ev.title} (${ev.year})${ev.identifier ? ` — ${ev.identifier}` : ''}`;
                      navigator.clipboard?.writeText(ref).catch(() => {});
                      setCopiedEvId(ev.id);
                      window.setTimeout(() => setCopiedEvId(null), 1600);
                    }}
                    className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copiedEvId === ev.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" /> Copied Ref
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy Title & DOI
                      </>
                    )}
                  </button>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`https://scholar.google.com/scholar?q=${encodeURIComponent(`${ev.title} ${ev.year}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      Verify on Scholar <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                    <a
                      href={ev.url || resolveIdentifierUrl(ev.identifier, ev.title)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 transition hover:text-amber-200"
                    >
                      Open Source <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
