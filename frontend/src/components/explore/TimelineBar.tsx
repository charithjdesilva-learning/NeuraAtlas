import React, { useEffect, useState } from 'react';
import { History, Pause, Play, RotateCcw } from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import {
  BI_MILESTONES,
  DSA_MILESTONES,
  GPU_COMPUTE_MILESTONES,
  IMAGE_PROCESSING_MILESTONES,
  NLP_AUDIO_MILESTONES,
  TIMELINE_MILESTONES,
  XR_SPATIAL_MILESTONES,
} from '../../data/metadata';
import { ALL_NODES } from '../../data/knowledgeGraph';

export const TimelineBar: React.FC = () => {
  const { activeAtlas, timelineMaxYear, setTimelineMaxYear, selectNode, visibleNodeIds } = useAtlas();
  const [playing, setPlaying] = useState(false);

  const isIpAtlas = activeAtlas === 'image-processing';
  const isGpuAtlas = activeAtlas === 'gpu-compute';
  const isNlpAudioAtlas = activeAtlas === 'nlp-audio';
  const isXrAtlas = activeAtlas === 'xr-spatial';
  const isDsaAtlas = activeAtlas === 'dsa-core';
  const isBiAtlas = activeAtlas === 'bi-analytics';
  const minYear = isIpAtlas ? 1930 : isGpuAtlas ? 1995 : isNlpAudioAtlas ? 1948 : isXrAtlas ? 1965 : isDsaAtlas ? 1945 : isBiAtlas ? 1970 : 1950;
  const milestones = isIpAtlas
    ? IMAGE_PROCESSING_MILESTONES
    : isGpuAtlas
      ? GPU_COMPUTE_MILESTONES
      : isNlpAudioAtlas
        ? NLP_AUDIO_MILESTONES
        : isXrAtlas
          ? XR_SPATIAL_MILESTONES
          : isDsaAtlas
            ? DSA_MILESTONES
            : isBiAtlas
              ? BI_MILESTONES
              : TIMELINE_MILESTONES;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTimelineMaxYear(
        timelineMaxYear >= 2025 ? minYear : Math.min(2025, timelineMaxYear + 2),
      );
    }, 320);
    return () => window.clearInterval(id);
  }, [playing, timelineMaxYear, setTimelineMaxYear, minYear]);

  useEffect(() => {
    if (playing && timelineMaxYear >= 2025) {
      setPlaying(false);
    }
  }, [playing, timelineMaxYear]);

  const visibleInEra = visibleNodeIds.filter((id) => {
    const n = ALL_NODES.find((x) => x.id === id);
    return n && n.year <= timelineMaxYear;
  }).length;

  return (
    <div className="shrink-0 border-t border-white/10 bg-[#0D111A] px-3 py-1.5 sm:px-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <History className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            <span className="hidden md:inline">Timeline</span>
          </div>
          <span className="inline-block w-[88px] shrink-0 whitespace-nowrap rounded bg-violet-500/15 py-0.5 text-center font-mono text-[11px] font-bold tabular-nums text-violet-200 ring-1 ring-violet-500/30">
            {minYear}–{timelineMaxYear === 2025 ? 'Now' : timelineMaxYear}
          </span>
          <span className="hidden w-[76px] shrink-0 whitespace-nowrap font-mono text-[10px] tabular-nums text-slate-500 lg:inline-block">
            {visibleInEra}/{visibleNodeIds.length} nodes
          </span>
        </div>

        {/* Era milestone quick jumps */}
        <div className="hidden min-w-0 flex-1 items-center justify-start gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:flex">
          {milestones.map((m) => {
            const active = m.year <= timelineMaxYear;
            return (
              <button
                key={`${activeAtlas}-${m.year}-${m.nodeId}`}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  if (timelineMaxYear < m.year) setTimelineMaxYear(m.year);
                  selectNode(m.nodeId);
                }}
                className={`group flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1 text-[10px] transition ${
                  active
                    ? 'bg-white/[0.04] text-slate-300 hover:bg-violet-500/20 hover:text-violet-200'
                    : 'text-slate-600 hover:text-slate-400'
                }`}
                title={`Jump to ${m.label} (${m.year})`}
              >
                <span className="font-mono font-bold text-violet-400/90">{m.year}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrubber & Time-Lapse Play (fixed widths so slider never shifts while dragging!) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!playing && timelineMaxYear >= 2024) setTimelineMaxYear(minYear);
              setPlaying((p) => !p);
            }}
            className="inline-flex w-[32px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-violet-600/20 py-1 text-[11px] font-semibold text-violet-200 ring-1 ring-violet-500/35 transition hover:bg-violet-600/30 sm:w-[96px]"
            title={
              isIpAtlas
                ? 'Watch Image & Video Processing history unfold year by year'
                : isGpuAtlas
                  ? 'Watch GPU & AI Silicon history unfold year by year'
                  : isNlpAudioAtlas
                    ? 'Watch NLP & Audio Processing history unfold year by year'
                    : isXrAtlas
                      ? 'Watch VR, AR & Spatial Computing history unfold year by year'
                      : isDsaAtlas
                        ? 'Watch Data Structures & Algorithms history unfold year by year'
                        : isBiAtlas
                          ? 'Watch Business Intelligence & Data Analytics history unfold year by year'
                          : 'Watch AI history unfold year by year'
            }
          >
            {playing ? <Pause className="h-3 w-3 shrink-0" /> : <Play className="h-3 w-3 shrink-0" />}
            <span className="hidden sm:inline">{playing ? 'Pause' : 'Time-Lapse'}</span>
          </button>

          <input
            type="range"
            min={minYear}
            max={2025}
            step={1}
            value={timelineMaxYear}
            onChange={(e) => {
              setPlaying(false);
              setTimelineMaxYear(parseInt(e.target.value, 10));
            }}
            className="atlas-slider w-28 shrink-0 sm:w-36"
            aria-label="Filter timeline year"
          />

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTimelineMaxYear(2025);
            }}
            disabled={timelineMaxYear >= 2025}
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/5 hover:text-white ${
              timelineMaxYear < 2025 ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            title="Show all years"
            aria-hidden={timelineMaxYear >= 2025}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
