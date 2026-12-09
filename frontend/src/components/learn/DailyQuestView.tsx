import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  Crown,
  Flame,
  FlaskConical,
  Network,
  Pause,
  Play,
  RotateCcw,
  Target,
  Zap,
} from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import {
  BI_DAILY_CURRICULUM,
  DAILY_CURRICULUM,
  DETECTIVE_BADGES,
  DSA_DAILY_CURRICULUM,
  GPU_DAILY_CURRICULUM,
  IMAGE_PROCESSING_CURRICULUM,
  NLP_AUDIO_CURRICULUM,
  STUDY_PRESETS,
  XR_DAILY_CURRICULUM,
} from '../../data/dailyQuests';
import { NODE_MAP } from '../../data/knowledgeGraph';
import { InteractiveMiniLab } from '../labs/InteractiveMiniLabs';

function formatClock(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const DailyQuestView: React.FC = () => {
  const {
    activeAtlas,
    switchAtlas,
    dailyQuest,
    setActiveQuestDay,
    updateStudySchedule,
    toggleQuestBlock,
    completeQuestDay,
    solvedNodeIds,
    selectNode,
    setVisualMode,
  } = useAtlas();

  const isIpTrack = activeAtlas === 'image-processing';
  const isGpuTrack = activeAtlas === 'gpu-compute';
  const isNlpAudioTrack = activeAtlas === 'nlp-audio';
  const isXrTrack = activeAtlas === 'xr-spatial';
  const isDsaTrack = activeAtlas === 'dsa-core';
  const isBiTrack = activeAtlas === 'bi-analytics';
  const curriculum = isIpTrack
    ? IMAGE_PROCESSING_CURRICULUM
    : isGpuTrack
      ? GPU_DAILY_CURRICULUM
      : isNlpAudioTrack
        ? NLP_AUDIO_CURRICULUM
        : isXrTrack
          ? XR_DAILY_CURRICULUM
          : isDsaTrack
            ? DSA_DAILY_CURRICULUM
            : isBiTrack
              ? BI_DAILY_CURRICULUM
              : DAILY_CURRICULUM;
  const totalDays = curriculum.length;
  const effectiveDay = Math.max(1, Math.min(totalDays, dailyQuest.activeDay));
  const currentQuest =
    curriculum.find((d) => d.day === effectiveDay) || curriculum[0];
  const node = NODE_MAP[currentQuest.nodeId];

  // Live Study Focus / Interval Break Timer
  const [timerPhase, setTimerPhase] = useState<'focus' | 'interval'>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(dailyQuest.focusMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Sync timer duration when schedule changes and timer isn't running
  useEffect(() => {
    if (!timerRunning) {
      setSecondsLeft(
        (timerPhase === 'focus' ? dailyQuest.focusMinutes : dailyQuest.intervalMinutes) * 60,
      );
    }
  }, [dailyQuest.focusMinutes, dailyQuest.intervalMinutes, timerPhase, timerRunning]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  useEffect(() => {
    setSelectedQuizIdx(null);
  }, [currentQuest.day]);

  const completedBlocks = dailyQuest.dayBlocks[currentQuest.day] || [];
  const isDayDone = dailyQuest.completedDays.includes(currentQuest.day);

  const totalXp = solvedNodeIds.length * 100 + dailyQuest.bonusXp;
  const level = Math.floor(totalXp / 400) + 1;
  const xpIntoLevel = totalXp % 400;

  // Compute unlocked Detective Badges dynamically
  const unlockedBadges = useMemo(() => {
    const set = new Set<string>();
    if (dailyQuest.completedDays.length >= 1) set.add('first-mission');
    if (Object.values(dailyQuest.dayBlocks).some((arr) => arr.length >= 3)) {
      set.add('three-block-master');
    }
    const labIds = ['perceptron', 'gradient-descent', 'self-attention', 'cnn', 'gpt-3', 'transformer'];
    if (labIds.some((id) => solvedNodeIds.includes(id))) set.add('lab-scientist');
    if (dailyQuest.completedDays.length >= 3 || dailyQuest.streakDays >= 3) set.add('streak-3');
    if ([1, 2, 3, 4, 5, 6, 7].every((d) => dailyQuest.completedDays.includes(d))) {
      set.add('neural-architect');
    }
    if (solvedNodeIds.includes('self-attention') || solvedNodeIds.includes('transformer')) {
      set.add('transformer-sleuth');
    }
    return set;
  }, [dailyQuest, solvedNodeIds]);

  const totalDurationSec =
    (timerPhase === 'focus' ? dailyQuest.focusMinutes : dailyQuest.intervalMinutes) * 60;
  const timerProgress = Math.max(0, Math.min(100, ((totalDurationSec - secondsLeft) / Math.max(1, totalDurationSec)) * 100));

  const renderBadgeIcon = (icon: string) => {
    switch (icon) {
      case 'flame':
        return <Flame className="h-4 w-4" />;
      case 'flask':
        return <FlaskConical className="h-4 w-4" />;
      case 'compass':
        return <Compass className="h-4 w-4" />;
      case 'crown':
        return <Crown className="h-4 w-4" />;
      case 'zap':
        return <Zap className="h-4 w-4" />;
      default:
        return <Target className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* ================= TOP GAMIFICATION BAR & STUDY SCHEDULE PACING ================= */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left 7 cols: Study Rhythm & 3-Block / 6-Hour Interval Builder */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#11151E] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300/90">
                Design Your Study Rhythm
              </div>
              <h2 className="mt-0.5 font-serif text-xl font-bold text-[#F3EFE8]">
                One Day, One Concept — or Custom Study Blocks
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-amber-300/20 bg-amber-400/10 px-3 py-1.5">
              <Flame className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-xs font-bold text-amber-200">
                {dailyQuest.streakDays}-Day Streak
              </span>
            </div>
          </div>

          {/* 3 Schedule Presets */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {STUDY_PRESETS.map((preset) => {
              const active = dailyQuest.scheduleId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    updateStudySchedule({
                      scheduleId: preset.id,
                      conceptsPerDay: preset.conceptsPerDay,
                      blocksPerDay: preset.blocksPerDay,
                      focusMinutes: preset.focusMinutes,
                      intervalMinutes: preset.intervalMinutes,
                    })
                  }
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-amber-300/60 bg-amber-300/[0.08] text-white'
                      : 'border-white/[0.07] bg-[#0B0E15] text-slate-300 hover:border-white/20'
                  }`}
                >
                  <div className="text-xs font-bold text-[#F4EFE6]">{preset.name}</div>
                  <p className="mt-1 text-[10.5px] leading-snug text-slate-400">{preset.tagline}</p>
                </button>
              );
            })}
          </div>

          {/* Custom Block Duration & Break Interval Controls */}
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.06] bg-[#0A0D13] p-3.5 sm:grid-cols-4">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Concepts / Day
              </div>
              <div className="mt-1.5 flex gap-1">
                {[1, 2, 3].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => updateStudySchedule({ scheduleId: 'custom', conceptsPerDay: c })}
                    className={`flex-1 rounded py-1 font-mono text-xs font-bold transition ${
                      dailyQuest.conceptsPerDay === c
                        ? 'bg-slate-200 text-slate-950'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Study Blocks
              </div>
              <div className="mt-1.5 flex gap-1">
                {[1, 2, 3].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => updateStudySchedule({ scheduleId: 'custom', blocksPerDay: b })}
                    className={`flex-1 rounded py-1 font-mono text-xs font-bold transition ${
                      dailyQuest.blocksPerDay === b
                        ? 'bg-slate-200 text-slate-950'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {b}×
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Focus Block
              </div>
              <div className="mt-1.5 flex gap-1">
                {[20, 60, 120].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => updateStudySchedule({ scheduleId: 'custom', focusMinutes: m })}
                    className={`flex-1 rounded py-1 font-mono text-[11px] font-bold transition ${
                      dailyQuest.focusMinutes === m
                        ? 'bg-rose-600 text-white'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {m >= 60 ? `${m / 60}h` : `${m}m`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Interval Break
              </div>
              <div className="mt-1.5 flex gap-1">
                {[15, 30, 60].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => updateStudySchedule({ scheduleId: 'custom', intervalMinutes: m })}
                    className={`flex-1 rounded py-1 font-mono text-[11px] font-bold transition ${
                      dailyQuest.intervalMinutes === m
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {m >= 60 ? `${m / 60}h` : `${m}m`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Live Focus & Rest Interval Sprint Timer + XP Level */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11151E] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {timerPhase === 'focus' ? (
                  <Clock className="h-3.5 w-3.5 text-rose-400" />
                ) : (
                  <Coffee className="h-3.5 w-3.5 text-emerald-400" />
                )}
                <span>{timerPhase === 'focus' ? 'Focus Session Timer' : 'Rest Interval Timer'}</span>
              </div>
              <div className="flex gap-1 rounded-md bg-[#0A0D13] p-0.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerPhase('focus');
                  }}
                  className={`rounded px-2 py-0.5 font-semibold ${
                    timerPhase === 'focus' ? 'bg-rose-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Focus ({dailyQuest.focusMinutes}m)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerPhase('interval');
                  }}
                  className={`rounded px-2 py-0.5 font-semibold ${
                    timerPhase === 'interval' ? 'bg-emerald-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Break ({dailyQuest.intervalMinutes}m)
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-3">
              <div className="font-mono text-4xl font-bold tracking-tight text-[#F6F2EB]">
                {formatClock(secondsLeft)}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                    timerRunning
                      ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                      : 'bg-slate-100 text-slate-950 hover:bg-white'
                  }`}
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {timerRunning ? 'Pause' : 'Start'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(totalDurationSec);
                  }}
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10"
                  title="Reset timer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  timerPhase === 'focus' ? 'bg-rose-500' : 'bg-emerald-400'
                }`}
                style={{ width: `${timerProgress}%` }}
              />
            </div>
          </div>

          {/* Investigator Level & XP Bar */}
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#0A0D13] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-[#EAE4D8]">
                <Award className="h-4 w-4 text-amber-400" />
                Level {level} Investigator
              </span>
              <span className="font-mono text-[11px] text-amber-300">
                {totalXp} XP ({xpIntoLevel}/400 to Lv.{level + 1})
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                animate={{ width: `${(xpIntoLevel / 400) * 100}%` }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= TODAY'S ACTIVE CONCEPT MISSION (3 STUDY BLOCKS) ================= */}
      {node && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Active Day Lesson + 3 Interactive Blocks */}
          <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#11151E] p-5 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.07] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-200 ring-1 ring-rose-500/35">
                    DAY {currentQuest.day} OF {totalDays}
                  </span>
                  <span className="rounded bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                    {isIpTrack
                      ? 'Image & Video Track'
                      : isGpuTrack
                        ? 'GPU & AI Hardware Track'
                        : isNlpAudioTrack
                          ? 'NLP & Audio Track'
                          : isXrTrack
                            ? 'VR, AR & Spatial Track'
                            : isDsaTrack
                              ? 'DSA & Algorithms Track'
                              : isBiTrack
                                ? 'Business Intelligence Track'
                                : 'AI & ML Track'}
                  </span>
                  <span className="font-mono text-[10.5px] text-slate-400">{currentQuest.phase}</span>
                  {isDayDone && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> Completed
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#F5F1EA]">
                  {node.label}: {currentQuest.missionTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{node.beginnerSummary}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setVisualMode('detective');
                  selectNode(node.id, true);
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
              >
                <Network className="h-3.5 w-3.5" />
                Inspect on Corkboard
              </button>
            </div>

            {/* 3 Daily Study Blocks Checklist */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <span>
                  Today’s {dailyQuest.blocksPerDay}-Block Breakdown ({completedBlocks.length}/3 cleared)
                </span>
                <span className="font-mono text-amber-300">
                  {dailyQuest.focusMinutes}m focus · {dailyQuest.intervalMinutes}m interval
                </span>
              </div>

              {currentQuest.blockPrompts.map((prompt, idx) => {
                const done = completedBlocks.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleQuestBlock(currentQuest.day, idx, node.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                      done
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
                        : 'border-white/[0.07] bg-[#0B0E15] text-slate-200 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                          done ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {done ? '✓' : idx + 1}
                      </span>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Block {idx + 1} · {idx === 0 ? 'Intuition' : idx === 1 ? 'Interactive Lab' : 'Verification'}
                        </div>
                        <div className="text-xs font-medium">{prompt}</div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] font-semibold text-amber-300">
                      {done ? 'DONE' : '+35 XP'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Interactive Example + What Is Happening Explanation right inside Today's Mission! */}
            <InteractiveMiniLab labType={node.interactiveLab} node={node} />

            {/* Clue Check OR Complete Day CTA */}
            {node.quiz ? (
              <div className="rounded-xl border border-white/10 bg-[#0B0E15] p-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Block 3 · Final Clue Verification
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-100">{node.quiz.prompt}</p>
                <div className="mt-2.5 space-y-1.5">
                  {node.quiz.options.map((opt, idx) => {
                    const picked = selectedQuizIdx === idx;
                    const correct = idx === node.quiz!.correctIndex;
                    const shown = selectedQuizIdx !== null;
                    let cls = 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-amber-300/50';
                    if (shown && correct) cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-100';
                    else if (shown && picked && !correct) cls = 'border-rose-500/60 bg-rose-500/15 text-rose-100';
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedQuizIdx(idx);
                          if (idx === node.quiz!.correctIndex) {
                            completeQuestDay(currentQuest.day, node.id);
                          }
                        }}
                        className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {selectedQuizIdx !== null && (
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{node.quiz.explanation}</p>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => completeQuestDay(currentQuest.day, node.id)}
                className={`w-full rounded-xl py-3 text-xs font-bold transition ${
                  isDayDone
                    ? 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                    : 'bg-slate-100 text-slate-950 hover:bg-white'
                }`}
              >
                {isDayDone
                  ? `✓ Day ${currentQuest.day} Mastered — Advance to Day ${Math.min(28, currentQuest.day + 1)}`
                  : `Complete Day ${currentQuest.day} Mission (+175 XP)`}
              </button>
            )}

            {currentQuest.day < totalDays && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveQuestDay(currentQuest.day + 1)}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Sprint Ahead to Day {currentQuest.day + 1} →
                </button>
              </div>
            )}
          </div>

          {/* Right 5 cols: Visual Roadmap + Detective Badges */}
          <div className="space-y-5 lg:col-span-5">
            {/* Calendar Trail */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#11151E] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-bold text-[#F3EFE8]">
                  {totalDays}-Day{' '}
                  {isIpTrack
                    ? 'Image & Video'
                    : isGpuTrack
                      ? 'GPU & Hardware'
                      : isNlpAudioTrack
                        ? 'NLP & Audio'
                        : isXrTrack
                          ? 'VR & AR (XR)'
                          : isDsaTrack
                            ? 'DSA & Algorithms'
                            : isBiTrack
                              ? 'Business Intelligence'
                              : 'AI & ML'}{' '}
                  Trail
                </h3>
                <div className="flex flex-wrap gap-1 rounded-md bg-[#0A0D13] p-0.5 text-[10px]">
                  <button
                    type="button"
                    onClick={() => switchAtlas('ai-ml')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      !isIpTrack && !isGpuTrack && !isNlpAudioTrack && !isXrTrack && !isDsaTrack && !isBiTrack
                        ? 'bg-slate-200 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    AI (28d)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAtlas('image-processing')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      isIpTrack ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Vision (14d)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAtlas('gpu-compute')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      isGpuTrack ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    GPU (12d)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAtlas('nlp-audio')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      isNlpAudioTrack ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Audio (12d)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAtlas('xr-spatial')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      isXrTrack ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    VR/AR (12d)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAtlas('dsa-core')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      isDsaTrack ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    DSA (12d)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAtlas('bi-analytics')}
                    className={`rounded px-2 py-0.5 font-semibold ${
                      isBiTrack ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    BI (12d)
                  </button>
                </div>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Click any day to focus on that concept—follow 1 per day or clear 2–3 in a sprint day.
              </p>

              <div className="mt-3.5 grid grid-cols-4 gap-1.5 sm:grid-cols-7 lg:grid-cols-4">
                {curriculum.map((item) => {
                  const done =
                    dailyQuest.completedDays.includes(item.day) && solvedNodeIds.includes(item.nodeId);
                  const active = effectiveDay === item.day;
                  const itemNode = NODE_MAP[item.nodeId];
                  return (
                    <button
                      key={`${isIpTrack ? 'ip' : isGpuTrack ? 'gpu' : isNlpAudioTrack ? 'nlp-aud' : isXrTrack ? 'xr' : 'ai'}-${item.day}`}
                      type="button"
                      onClick={() => setActiveQuestDay(item.day)}
                      className={`rounded-lg border p-2 text-left transition ${
                        active
                          ? 'border-rose-400 bg-rose-500/15 text-white'
                          : done
                            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                            : 'border-white/[0.06] bg-[#0B0E15] text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[9.5px] font-bold">
                        <span>D{item.day}</span>
                        {done && <span className="text-emerald-400">✓</span>}
                      </div>
                      <div className="mt-0.5 truncate text-[10px] font-semibold">
                        {itemNode?.shortLabel || item.nodeId}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Unlockable Detective Badges */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#11151E] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-[#F3EFE8]">Investigator Badges</h3>
                <span className="font-mono text-xs text-amber-300">
                  {unlockedBadges.size}/{DETECTIVE_BADGES.length} earned
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {DETECTIVE_BADGES.map((badge) => {
                  const earned = unlockedBadges.has(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`rounded-xl border p-3 transition ${
                        earned
                          ? 'border-amber-400/40 bg-amber-400/[0.07] text-amber-100'
                          : 'border-white/[0.06] bg-[#0B0E15] text-slate-500 opacity-65'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                            earned ? 'bg-amber-400/20 text-amber-300' : 'bg-white/5 text-slate-500'
                          }`}
                        >
                          {renderBadgeIcon(badge.icon)}
                        </span>
                        <div className="text-xs font-bold leading-tight">{badge.title}</div>
                      </div>
                      <p className="mt-1.5 text-[10.5px] leading-snug opacity-80">{badge.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
