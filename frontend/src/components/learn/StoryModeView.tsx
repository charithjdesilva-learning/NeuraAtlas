import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Lightbulb,
  MapPin,
  Network,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import { ATLAS_STORIES } from '../../data/stories';
import { ATLAS_CATALOG } from '../../data/boards';
import { NODE_MAP } from '../../data/knowledgeGraph';
import { CATEGORY_CONFIG } from '../../data/metadata';

export const StoryModeView: React.FC = () => {
  const {
    activeAtlas,
    switchAtlas,
    completedStoryChapters,
    completeStoryChapter,
    loadSubgraph,
    selectNode,
  } = useAtlas();

  const story = ATLAS_STORIES[activeAtlas] ?? ATLAS_STORIES['ai-ml'];
  const completedIds = completedStoryChapters[story.atlasId] || [];

  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState<number | null>(null);

  // Offline Hands-Free Read-Aloud Audio Narration (Web Speech API — ideal for resting your eyes!)
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speechState, setSpeechState] = useState<'idle' | 'speaking' | 'paused'>('idle');
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [activeSpokenPart, setActiveSpokenPart] = useState<number | null>(null);
  const speechSessionRef = useRef<number>(0);

  const stopNarration = useCallback(() => {
    speechSessionRef.current += 1;
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore synthesis errors
      }
    }
    setSpeechState('idle');
    setActiveSpokenPart(null);
  }, [speechSupported]);

  // Stop speech cleanly on unmount
  useEffect(() => () => stopNarration(), [stopNarration]);

  // When switching Atlas, jump to the first uncompleted chapter (or Ch 1)
  useEffect(() => {
    stopNarration();
    const done = completedStoryChapters[story.atlasId] || [];
    const firstIncomplete = story.chapters.findIndex((c) => !done.includes(c.id));
    setChapterIdx(firstIncomplete >= 0 ? firstIncomplete : 0);
    setSelectedChoiceIdx(null);
  }, [story.atlasId]); // eslint-disable-line react-hooks/exhaustive-deps

  const chapter = story.chapters[Math.min(chapterIdx, story.chapters.length - 1)] ?? story.chapters[0];
  const isChapterDone = completedIds.includes(chapter.id);
  const progressPct = Math.round((completedIds.length / story.chapters.length) * 100);

  const startNarration = useCallback(
    (rateOverride?: number) => {
      if (!speechSupported) return;
      const rate = rateOverride ?? speechRate;
      speechSessionRef.current += 1;
      const session = speechSessionRef.current;

      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }

      const parts = [
        `Chapter ${chapter.number}: ${chapter.title}.`,
        ...chapter.paragraphs,
        `The Aha takeaway: ${chapter.ahaMoment}`,
      ];

      setSpeechState('speaking');

      const speakPart = (idx: number) => {
        if (speechSessionRef.current !== session) return;
        if (idx >= parts.length) {
          setSpeechState('idle');
          setActiveSpokenPart(null);
          return;
        }
        // Map utterance index: 0 = title (-1), 1..paragraphs.length = paragraph index, last = aha (99)
        setActiveSpokenPart(idx === 0 ? -1 : idx <= chapter.paragraphs.length ? idx - 1 : 99);
        const utter = new SpeechSynthesisUtterance(parts[idx]);
        utter.rate = rate;
        utter.onend = () => speakPart(idx + 1);
        utter.onerror = () => {
          if (speechSessionRef.current === session) {
            setSpeechState('idle');
            setActiveSpokenPart(null);
          }
        };
        window.speechSynthesis.speak(utter);
      };

      speakPart(0);
    },
    [chapter, speechRate, speechSupported],
  );

  const togglePauseNarration = () => {
    if (!speechSupported) return;
    if (speechState === 'speaking') {
      window.speechSynthesis.pause();
      setSpeechState('paused');
    } else if (speechState === 'paused') {
      window.speechSynthesis.resume();
      setSpeechState('speaking');
    } else {
      startNarration();
    }
  };

  const goToChapter = (nextIdx: number) => {
    stopNarration();
    const clamped = Math.max(0, Math.min(story.chapters.length - 1, nextIdx));
    setChapterIdx(clamped);
    setSelectedChoiceIdx(null);
  };

  const handleChoose = (idx: number) => {
    setSelectedChoiceIdx(idx);
    const chosen = chapter.choices[idx];
    if (chosen?.isBreakthrough && !isChapterDone) {
      completeStoryChapter(story.atlasId, chapter.id, [chapter.focusNodeId]);
    }
  };

  const handleOpenSceneOnBoard = () => {
    loadSubgraph(
      chapter.keyNodeIds,
      `${story.title} · Ch. ${chapter.number}: ${chapter.title}`,
      chapter.focusNodeId,
    );
  };

  return (
    <div className="space-y-6">
      {/* ================= ALL 6 ATLAS STORY SHELF ================= */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#11151E] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300">
              One Atlas · One Story ({ATLAS_CATALOG.length} Interactive Narratives)
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Learn each subject as a memorable human journey—then jump straight onto the live board.
            </p>
          </div>
          <span className="rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-200">
            {completedIds.length}/{story.chapters.length} Chapters Completed ({progressPct}%)
          </span>
        </div>

        <div className="mt-3.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ATLAS_CATALOG.map((atlas) => {
            const s = ATLAS_STORIES[atlas.id];
            if (!s) return null;
            const active = atlas.id === activeAtlas;
            const doneCount = (completedStoryChapters[atlas.id] || []).length;
            const allDone = doneCount >= s.chapters.length;
            return (
              <button
                key={atlas.id}
                type="button"
                onClick={() => switchAtlas(atlas.id)}
                className={`flex flex-col justify-between rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-amber-400/55 bg-amber-400/10 ring-1 ring-amber-400/35'
                    : 'border-white/10 bg-[#0C1018] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-amber-300">
                      {atlas.shortName}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold ${
                        allDone
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {allDone && <CheckCircle2 className="h-2.5 w-2.5" />}
                      {doneCount}/{s.chapters.length}
                    </span>
                  </div>
                  <div className="mt-1 font-serif text-sm font-bold text-[#F5F1EA]">{s.title}</div>
                  <div className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">{s.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= ACTIVE STORY HEADER + CHAPTER TIMELINE ================= */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#11151E] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200 ring-1 ring-amber-400/30">
              <BookOpen className="h-3 w-3" />
              Atlas Story · ~{story.estimatedMinutes} min read
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#F5F1EA] sm:text-3xl">
              {story.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-amber-200/90">{story.subtitle}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{story.tagline}</p>
          </div>

          <button
            type="button"
            onClick={handleOpenSceneOnBoard}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-atlas-glow transition hover:bg-violet-500"
          >
            <Network className="h-4 w-4" />
            Open This Scene on Board
          </button>
        </div>

        {/* Chapter Strip */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {story.chapters.map((ch, idx) => {
            const active = idx === chapterIdx;
            const done = completedIds.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goToChapter(idx)}
                className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-left transition ${
                  active
                    ? 'border-amber-400/60 bg-amber-400/15 text-[#F5F1EA] ring-1 ring-amber-400/35'
                    : done
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400/50'
                      : 'border-white/10 bg-[#0C1018] text-slate-300 hover:border-white/25'
                }`}
              >
                <span className="font-mono text-[10px] font-bold uppercase opacity-75">
                  Ch {ch.number}
                </span>
                {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                <span className="max-w-[140px] truncate text-xs font-semibold">{ch.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= BOOK-STYLE CHAPTER READER ================= */}
      <motion.article
        key={chapter.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mx-auto max-w-4xl rounded-2xl border border-white/[0.08] bg-[#121722] p-5 shadow-xl sm:p-8"
      >
        {/* Chapter Meta */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-amber-400/15 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200 ring-1 ring-amber-400/30">
              Chapter {chapter.number} of {story.chapters.length}
            </span>
            <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300">
              {chapter.era}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-amber-300/80" />
              {chapter.setting}
            </span>
          </div>

          {isChapterDone && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </span>
          )}
        </div>

        {/* Chapter Title + Eye-Rest Hands-Free Audio Narration Bar */}
        <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h3 className="font-serif text-2xl font-bold leading-snug text-[#F5F1EA] sm:text-3xl">
              {chapter.title}
            </h3>
            <p className="mt-1 text-xs italic text-slate-400">{story.protagonistLens}</p>
          </div>

          {speechSupported && (
            <div className="flex shrink-0 flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0C1018] p-1.5">
              <button
                type="button"
                onClick={togglePauseNarration}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  speechState === 'speaking'
                    ? 'bg-emerald-600 text-white'
                    : speechState === 'paused'
                      ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                      : 'bg-violet-600 text-white hover:bg-violet-500'
                }`}
                title="Listen to this chapter hands-free (works 100% offline to rest your eyes)"
              >
                {speechState === 'speaking' ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause Audio
                  </>
                ) : speechState === 'paused' ? (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Resume
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    Listen (Eye-Rest)
                  </>
                )}
              </button>

              {speechState !== 'idle' && (
                <button
                  type="button"
                  onClick={stopNarration}
                  className="rounded-lg bg-white/5 p-1.5 text-slate-300 transition hover:bg-rose-500/20 hover:text-rose-200"
                  title="Stop audio narration"
                  aria-label="Stop narration"
                >
                  <Square className="h-3.5 w-3.5" />
                </button>
              )}

              <div className="flex items-center gap-0.5 border-l border-white/10 pl-1.5">
                {[0.85, 1.0, 1.15, 1.3].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setSpeechRate(r);
                      if (speechState !== 'idle') startNarration(r);
                    }}
                    className={`rounded px-1.5 py-1 font-mono text-[10px] font-bold transition ${
                      speechRate === r
                        ? 'bg-amber-400/20 text-amber-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                    title={`Narration speed ${r}x`}
                  >
                    {r}×
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Narrative Story Paragraphs (wide comfortable reading leading + active audio highlight!) */}
        <div className="mt-5 space-y-4 text-[15.5px] leading-[1.82] text-slate-200">
          {chapter.paragraphs.map((para, i) => (
            <p
              key={`${chapter.id}-p-${i}`}
              className={`rounded-lg transition-all ${
                activeSpokenPart === i
                  ? 'border-l-2 border-amber-400 bg-amber-400/[0.07] py-1.5 pl-3.5'
                  : ''
              }`}
            >
              {para}
            </p>
          ))}
        </div>

        {/* The "Aha!" Mental Model Takeaway */}
        <div
          className={`mt-6 rounded-xl border border-amber-400/30 bg-amber-400/[0.08] p-4 transition sm:p-5 ${
            activeSpokenPart === 99 ? 'ring-2 ring-amber-400/60' : ''
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-widest text-amber-300">
            <Lightbulb className="h-4 w-4 shrink-0" />
            The “Aha!” Takeaway
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#F5F1EA]">
            {chapter.ahaMoment}
          </p>
        </div>

        {/* Interactive Story Scene Choice */}
        <div className="mt-6 rounded-xl border border-white/10 bg-[#0C1018] p-4 sm:p-5">
          <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-widest text-violet-300">
            <Sparkles className="h-4 w-4 shrink-0" />
            Interactive Scene Choice — What Do You Try Next?
          </div>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-[#F5F1EA]">
            {chapter.scenePrompt}
          </p>

          <div className="mt-3.5 space-y-2">
            {chapter.choices.map((opt, idx) => {
              const picked = selectedChoiceIdx === idx;
              const showRight = picked && opt.isBreakthrough;
              const showWrong = picked && !opt.isBreakthrough;
              return (
                <button
                  key={`${chapter.id}-opt-${idx}`}
                  type="button"
                  onClick={() => handleChoose(idx)}
                  className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs leading-relaxed transition sm:text-[13px] ${
                    showRight
                      ? 'border-emerald-400/60 bg-emerald-500/15 font-semibold text-emerald-100'
                      : showWrong
                        ? 'border-rose-400/50 bg-rose-500/10 text-rose-200'
                        : 'border-white/10 bg-[#121722] text-slate-200 hover:border-amber-300/40'
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[10px] font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {selectedChoiceIdx !== null && chapter.choices[selectedChoiceIdx] && (
            <div
              className={`mt-3.5 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-[13px] ${
                chapter.choices[selectedChoiceIdx].isBreakthrough
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-amber-400/35 bg-amber-500/10 text-amber-200'
              }`}
            >
              {chapter.choices[selectedChoiceIdx].feedback}
            </div>
          )}
        </div>

        {/* Concepts Unlocked in This Chapter (Clickable Graph Links!) */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Concepts Featured in This Chapter (Click to Inspect on Board)
            </span>
            <button
              type="button"
              onClick={handleOpenSceneOnBoard}
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:underline"
            >
              <Compass className="h-3.5 w-3.5" />
              Pin All {chapter.keyNodeIds.length} on Corkboard
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {chapter.keyNodeIds.map((nid) => {
              const node = NODE_MAP[nid];
              if (!node) return null;
              const cat = CATEGORY_CONFIG[node.category];
              return (
                <button
                  key={nid}
                  type="button"
                  onClick={() => selectNode(nid, true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0C1018] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-amber-300/45"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span>{node.shortLabel || node.label}</span>
                  <span className="font-mono text-[10px] text-slate-400">{node.year}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Chapter Navigation */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => goToChapter(chapterIdx - 1)}
            disabled={chapterIdx === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous Chapter
          </button>

          <div className="flex items-center gap-2">
            {!isChapterDone && (
              <button
                type="button"
                onClick={() => completeStoryChapter(story.atlasId, chapter.id, [chapter.focusNodeId])}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Mark Read
              </button>
            )}

            {chapterIdx < story.chapters.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  if (!isChapterDone) {
                    completeStoryChapter(story.atlasId, chapter.id, [chapter.focusNodeId]);
                  }
                  goToChapter(chapterIdx + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-500"
              >
                Next Chapter
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!isChapterDone) {
                    completeStoryChapter(story.atlasId, chapter.id, [chapter.focusNodeId]);
                  }
                  handleOpenSceneOnBoard();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Story Complete · Explore Board
              </button>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};
