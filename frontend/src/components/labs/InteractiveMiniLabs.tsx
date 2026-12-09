import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Info, Play, RotateCcw, Sliders } from 'lucide-react';
import { InteractiveLabType, KnowledgeNode } from '../../types/knowledge';
import {
  ColorChannelsLab,
  HistogramContrastLab,
  MorphologyGridLab,
  SpatialKernelLab,
} from './ImageProcessingLabs';
import { MathFormula } from '../common/MathFormula';

/* =========================================================================
   SHARED "WHAT IS HAPPENING?" LIVE EXPLAINER BOX
   ========================================================================= */
const LiveExplainer: React.FC<{ title?: string; text: string }> = ({
  title = 'What is happening right now',
  text,
}) => (
  <div className="mt-3 rounded-lg border border-amber-200/15 bg-[#090C12] px-3 py-2.5">
    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
      <Info className="h-3 w-3 shrink-0" />
      <span>{title}</span>
    </div>
    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-300">{text}</p>
  </div>
);

/* =========================================================================
   1. ARTIFICIAL NEURON SANDBOX ("Should I carry an umbrella?")
   ========================================================================= */
const NeuronSandbox: React.FC = () => {
  const [clouds, setClouds] = useState(0.8);
  const [forecast, setForecast] = useState(0.6);
  const [wClouds, setWClouds] = useState(2.2);
  const [wForecast, setWForecast] = useState(2.5);
  const [bias, setBias] = useState(-2.4);

  const term1 = clouds * wClouds;
  const term2 = forecast * wForecast;
  const z = term1 + term2 + bias;
  const prob = 1 / (1 + Math.exp(-z));
  const fires = prob >= 0.5;

  const liveExplanation = fires
    ? `Your weighted evidence (${term1.toFixed(2)} from clouds + ${term2.toFixed(2)} from the rain app) outweighs the hesitation bias (${bias.toFixed(1)}), pushing total score z = ${z.toFixed(2)} above 0. Sigmoid squashes z into ${Math.round(prob * 100)}% confidence, so the neuron fires: Take Umbrella!`
    : `Your weighted evidence (${term1.toFixed(2)} + ${term2.toFixed(2)}) isn't strong enough to beat the bias (${bias.toFixed(1)}), leaving z = ${z.toFixed(2)} below 0. Sigmoid converts that to ${Math.round(prob * 100)}% (< 50%), so the neuron stays quiet. Try raising a clue or weight!`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-sky-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
            Interactive Example · Artificial Neuron
          </span>
        </div>
        <span
          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
            fires
              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
              : 'bg-slate-800 text-slate-300 ring-1 ring-slate-700'
          }`}
        >
          {fires ? 'FIRES · Take Umbrella' : 'QUIET · Leave Home'} ({Math.round(prob * 100)}%)
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-2.5 rounded-lg bg-slate-900/70 p-3">
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-300">Clue 1: Dark Clouds (x₁)</span>
              <span className="font-mono text-sky-300">{clouds.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={clouds}
              onChange={(e) => setClouds(parseFloat(e.target.value))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Weight (w₁)</span>
              <span className="font-mono text-amber-200">{wClouds.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-3}
              max={4}
              step={0.2}
              value={wClouds}
              onChange={(e) => setWClouds(parseFloat(e.target.value))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
        </div>

        <div className="space-y-2.5 rounded-lg bg-slate-900/70 p-3">
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-300">Clue 2: Rain App (x₂)</span>
              <span className="font-mono text-sky-300">{forecast.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={forecast}
              onChange={(e) => setForecast(parseFloat(e.target.value))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Weight (w₂)</span>
              <span className="font-mono text-amber-200">{wForecast.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-3}
              max={4}
              step={0.2}
              value={wForecast}
              onChange={(e) => setWForecast(parseFloat(e.target.value))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2 rounded-lg bg-slate-900/70 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Threshold Bias (b)</span>
            <span className="font-mono text-amber-300">{bias.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={-5}
            max={2}
            step={0.2}
            value={bias}
            onChange={(e) => setBias(parseFloat(e.target.value))}
            className="atlas-slider mt-1 w-full"
          />
        </div>
        <div className="rounded-lg border border-white/10 bg-[#0B0E14] px-3 py-1.5 text-right font-mono text-[11px]">
          <div className="text-slate-400">z = {z.toFixed(2)}</div>
          <div className={fires ? 'font-bold text-emerald-400' : 'font-bold text-slate-300'}>
            σ(z) = {prob.toFixed(2)}
          </div>
        </div>
      </div>

      <LiveExplainer text={liveExplanation} />
    </div>
  );
};

/* =========================================================================
   2. GRADIENT DESCENT VALLEY SIMULATOR
   ========================================================================= */
const GradientDescentLab: React.FC = () => {
  const [x, setX] = useState(-3.4);
  const [lr, setLr] = useState(0.3);
  const [steps, setSteps] = useState(0);
  const [autoRunning, setAutoRunning] = useState(false);

  const lossAt = (val: number) => 0.22 * val * val + 0.25 * Math.sin(1.6 * val) + 0.5;
  const gradAt = (val: number) => 0.44 * val + 0.4 * Math.cos(1.6 * val);

  const takeStep = () => {
    setX((prev) => {
      const next = prev - lr * gradAt(prev);
      return Math.max(-4.3, Math.min(4.3, next));
    });
    setSteps((s) => s + 1);
  };

  useEffect(() => {
    if (!autoRunning) return;
    const id = window.setInterval(() => {
      setX((prev) => {
        const g = gradAt(prev);
        if (Math.abs(g) < 0.03) {
          setAutoRunning(false);
          return prev;
        }
        const next = prev - lr * g;
        return Math.max(-4.3, Math.min(4.3, next));
      });
      setSteps((s) => s + 1);
    }, 340);
    return () => window.clearInterval(id);
  }, [autoRunning, lr]);

  const toSvgX = (val: number) => ((val + 4.5) / 9) * 280 + 10;
  const toSvgY = (loss: number) => 122 - Math.min(loss, 5.2) * 20;

  const curvePath = Array.from({ length: 65 }, (_, i) => {
    const vx = -4.4 + (i / 64) * 8.8;
    return `${i === 0 ? 'M' : 'L'} ${toSvgX(vx).toFixed(1)} ${toSvgY(lossAt(vx)).toFixed(1)}`;
  }).join(' ');

  const currentLoss = lossAt(x);
  const currentGrad = gradAt(x);

  const liveExplanation =
    Math.abs(currentGrad) < 0.08
      ? `Converged at the bottom of a valley! The slope ∇L is nearly zero (${currentGrad.toFixed(2)}), meaning the model's weight x = ${x.toFixed(2)} now produces minimal prediction error (Loss ${currentLoss.toFixed(2)}).`
      : lr > 1.7
        ? `Learning rate η = ${lr.toFixed(2)} is very aggressive: multiplying slope (${currentGrad.toFixed(2)}) by a huge step jumps right past the valley bottom and causes oscillation!`
        : `At weight x = ${x.toFixed(2)}, the slope is ${currentGrad > 0 ? 'sloping UP to the right (+)' : 'sloping DOWN to the right (−)'} (${currentGrad.toFixed(2)}). Because we subtract η·∇L, the next step moves ${currentGrad > 0 ? 'LEFT' : 'RIGHT'} downhill by ${Math.abs(lr * currentGrad).toFixed(2)} to shrink the mistake.`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-teal-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
            Interactive Example · Gradient Descent
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-300">
          Step {steps} · Loss {currentLoss.toFixed(2)}
        </span>
      </div>

      <svg viewBox="0 0 300 135" className="mt-3 h-32 w-full rounded-lg bg-[#090D15] ring-1 ring-white/5">
        <path d={curvePath} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="10" y1="122" x2="290" y2="122" stroke="rgba(148,163,184,0.18)" strokeDasharray="3 3" />
        <motion.circle
          animate={{ cx: toSvgX(x), cy: toSvgY(currentLoss) }}
          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          r="7"
          fill="#E05252"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-[140px] flex-1">
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Learning Rate (η)</span>
            <span className="font-mono text-amber-200">{lr.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0.05}
            max={2.4}
            step={0.05}
            value={lr}
            onChange={(e) => setLr(parseFloat(e.target.value))}
            className="atlas-slider mt-1 w-full"
          />
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={takeStep}
            className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-white"
          >
            Take Step
          </button>
          <button
            type="button"
            onClick={() => setAutoRunning((v) => !v)}
            className="flex items-center gap-1 rounded-lg bg-teal-600/20 px-2.5 py-1.5 text-xs font-semibold text-teal-300 ring-1 ring-teal-500/40 transition hover:bg-teal-600/30"
          >
            <Play className="h-3 w-3" />
            {autoRunning ? 'Pause' : 'Roll'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoRunning(false);
              setX(-3.4);
              setSteps(0);
            }}
            className="rounded-lg bg-slate-800 p-1.5 text-slate-300 transition hover:bg-slate-700"
            title="Reset marble"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <LiveExplainer text={liveExplanation} />
    </div>
  );
};

/* =========================================================================
   3. SELF-ATTENTION VISUALIZER (Winograd Pronoun Resolution!)
   ========================================================================= */
const AttentionVisualizerLab: React.FC = () => {
  const [ending, setEnding] = useState<'tired' | 'wide'>('tired');
  const [activeIdx, setActiveIdx] = useState<number>(7);

  const tokens =
    ending === 'tired'
      ? ['The', 'animal', "didn't", 'cross', 'the', 'street', 'because', 'it', 'was', 'too', 'tired']
      : ['The', 'animal', "didn't", 'cross', 'the', 'street', 'because', 'it', 'was', 'too', 'wide'];

  const getWeights = (idx: number): number[] => {
    if (idx === 7) {
      return ending === 'tired'
        ? [0.02, 0.56, 0.03, 0.04, 0.01, 0.06, 0.02, 0.06, 0.02, 0.02, 0.16]
        : [0.01, 0.07, 0.02, 0.04, 0.02, 0.58, 0.02, 0.05, 0.02, 0.02, 0.15];
    }
    if (idx === 10) {
      return ending === 'tired'
        ? [0.02, 0.42, 0.05, 0.06, 0.01, 0.03, 0.03, 0.25, 0.04, 0.04, 0.05]
        : [0.01, 0.04, 0.03, 0.08, 0.02, 0.48, 0.02, 0.21, 0.03, 0.04, 0.04];
    }
    return tokens.map((_, i) => (i === idx ? 0.36 : Math.abs(i - idx) === 1 ? 0.16 : 0.04));
  };

  const rawWeights = getWeights(activeIdx);
  const sum = rawWeights.reduce((a, b) => a + b, 0);
  const weights = rawWeights.map((w) => w / sum);
  const topIdx = weights.indexOf(Math.max(...weights));

  const liveExplanation =
    activeIdx === 7
      ? ending === 'tired'
        ? `The pronoun "it" sends a Query vector across every word simultaneously. Because "tired" describes living creatures, "it" gives ${Math.round(weights[1] * 100)}% of its attention budget to "animal" (and ${Math.round(weights[10] * 100)}% to "tired"), absorbing "animal's" Value vector so the Transformer knows exactly who is tired!`
        : `Flipping ONE word ("tired" → "wide") completely rewires the attention matrix! Now "it" assigns ${Math.round(weights[5] * 100)}% weight to "street" instead of "animal"—all in a single parallel matrix multiply, with zero word-by-word RNN loops.`
      : `Token "${tokens[activeIdx]}" compares its Query against every other word's Key via dot-product + Softmax. Its strongest contextual pull (${Math.round(weights[topIdx] * 100)}%) is on "${tokens[topIdx]}", blending that word's meaning into its updated representation.`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-rose-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
            Interactive Example · Self-Attention
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-900 p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => {
              setEnding('tired');
              setActiveIdx(7);
            }}
            className={`rounded-md px-2 py-0.5 font-semibold transition ${
              ending === 'tired' ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            "...too tired"
          </button>
          <button
            type="button"
            onClick={() => {
              setEnding('wide');
              setActiveIdx(7);
            }}
            className={`rounded-md px-2 py-0.5 font-semibold transition ${
              ending === 'wide' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            "...too wide"
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {tokens.map((tok, i) => {
          const w = weights[i];
          const isSelected = i === activeIdx;
          return (
            <motion.button
              type="button"
              key={`${tok}-${i}`}
              layout
              onClick={() => setActiveIdx(i)}
              className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                isSelected
                  ? 'bg-slate-100 text-slate-950 ring-2 ring-amber-300'
                  : 'text-slate-100 ring-1 ring-white/10 hover:ring-rose-400/50'
              }`}
              style={
                !isSelected
                  ? { backgroundColor: `rgba(217, 83, 79, ${Math.min(0.88, w * 1.5)})` }
                  : undefined
              }
            >
              <span>{tok}</span>
              <span className="ml-1 font-mono text-[9px] opacity-85">{Math.round(w * 100)}%</span>
            </motion.button>
          );
        })}
      </div>

      <LiveExplainer text={liveExplanation} />
    </div>
  );
};

/* =========================================================================
   4. CNN CONVOLUTION EDGE FILTER LAB
   ========================================================================= */
const ConvolutionFilterLab: React.FC = () => {
  const [filterType, setFilterType] = useState<'vertical' | 'horizontal'>('vertical');

  const grid = [
    [1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ];

  const kernel =
    filterType === 'vertical'
      ? [
          [-1, 0, 1],
          [-1, 0, 1],
          [-1, 0, 1],
        ]
      : [
          [1, 1, 1],
          [0, 0, 0],
          [-1, -1, -1],
        ];

  const output = [0, 1, 2].map((r) =>
    [0, 1, 2].map((c) => {
      let sum = 0;
      for (let kr = 0; kr < 3; kr++) {
        for (let kc = 0; kc < 3; kc++) {
          sum += grid[r + kr][c + kc] * kernel[kr][kc];
        }
      }
      return sum;
    }),
  );

  const liveExplanation =
    filterType === 'vertical'
      ? `The 3×3 Vertical Edge filter subtracts left pixels (−1) from right pixels (+1) as it slides across the letter "T". Notice how the middle stem lights up strongly (+3 / −3 on the left & right boundaries), while the flat top crossbar cancels out to 0!`
      : `The 3×3 Horizontal Edge filter subtracts bottom pixels (−1) from top pixels (+1). Now the top horizontal bar of the "T" triggers a bright +2 row response while the vertical stem fades to 0. Real CNNs learn dozens of these filters automatically!`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-pink-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-pink-300">
            Interactive Example · CNN Filter Scan
          </span>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-900 p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setFilterType('vertical')}
            className={`rounded px-2 py-0.5 font-semibold ${
              filterType === 'vertical' ? 'bg-pink-600 text-white' : 'text-slate-400'
            }`}
          >
            Vertical Edges
          </button>
          <button
            type="button"
            onClick={() => setFilterType('horizontal')}
            className={`rounded px-2 py-0.5 font-semibold ${
              filterType === 'horizontal' ? 'bg-pink-600 text-white' : 'text-slate-400'
            }`}
          >
            Horizontal Edges
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-around gap-4">
        <div className="text-center">
          <div className="mb-1 text-[10px] font-semibold uppercase text-slate-400">5×5 Input ("T")</div>
          <div className="grid grid-cols-5 gap-1">
            {grid.flat().map((v, idx) => (
              <div
                key={idx}
                className={`h-5 w-5 rounded-sm ${v ? 'bg-slate-200' : 'bg-slate-800'}`}
              />
            ))}
          </div>
        </div>
        <div className="font-mono text-sm text-pink-400">∗</div>
        <div className="text-center">
          <div className="mb-1 text-[10px] font-semibold uppercase text-slate-400">3×3 Feature Map</div>
          <div className="grid grid-cols-3 gap-1">
            {output.flat().map((v, idx) => (
              <div
                key={idx}
                className="flex h-7 w-7 items-center justify-center rounded font-mono text-[10px] font-bold"
                style={{
                  backgroundColor:
                    Math.abs(v) > 0 ? `rgba(244, 114, 182, ${Math.min(0.85, Math.abs(v) * 0.28)})` : '#1E293B',
                  color: Math.abs(v) > 0 ? '#FFFFFF' : '#64748B',
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>

      <LiveExplainer text={liveExplanation} />
    </div>
  );
};

/* =========================================================================
   5. LLM NEXT-TOKEN TEMPERATURE LAB
   ========================================================================= */
const TokenPredictorLab: React.FC = () => {
  const [temperature, setTemperature] = useState(0.7);
  const logits = [
    { token: 'intelligence', logit: 4.1 },
    { token: 'learning', logit: 3.5 },
    { token: 'imagination', logit: 2.3 },
    { token: 'coffee', logit: 1.1 },
  ];

  const exps = logits.map((item) => Math.exp(item.logit / Math.max(0.15, temperature)));
  const total = exps.reduce((a, b) => a + b, 0);
  const topPct = Math.round((exps[0] / total) * 100);
  const surprisePct = Math.round((exps[3] / total) * 100);

  const liveExplanation =
    temperature <= 0.4
      ? `Low temperature (${temperature.toFixed(1)}) sharpens Softmax: the safest top word "intelligence" grabs ${topPct}% probability. Great for math, code, and factual extraction.`
      : temperature >= 1.2
        ? `High temperature (${temperature.toFixed(1)}) flattens the curve: unusual words like "imagination" and even "coffee" (${surprisePct}%) gain real chances—producing creative writing, or quirky hallucinations if pushed too far!`
        : `Balanced temperature (${temperature.toFixed(1)}): the model divides every raw logit by ${temperature.toFixed(1)} before Softmax, letting "intelligence" (${topPct}%) lead while keeping natural variety like "learning" and "imagination" alive.`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Interactive Example · Next-Token Prediction
          </span>
        </div>
        <span className="font-mono text-[11px] text-amber-200">Temp = {temperature.toFixed(1)}</span>
      </div>
      <p className="mt-1.5 font-mono text-xs text-slate-300">
        Prompt: <span className="text-slate-100">"The future of artificial ___"</span>
      </p>

      <div className="mt-3 space-y-2">
        {logits.map((item, idx) => {
          const pct = Math.round((exps[idx] / total) * 100);
          return (
            <div key={item.token} className="space-y-0.5">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-slate-200">{item.token}</span>
                <span className="text-amber-300">{pct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-400"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3">
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>0.2 Focused & Safe</span>
          <span>1.6 Creative & Surprising</span>
        </div>
        <input
          type="range"
          min={0.2}
          max={1.6}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="atlas-slider mt-1 w-full"
        />
      </div>

      <LiveExplainer text={liveExplanation} />
    </div>
  );
};

/* =========================================================================
   6. UNIVERSAL STEP-BY-STEP INTERACTIVE CONCEPT WALKTHROUGH (100% COVERAGE!)
   ========================================================================= */
interface WalkthroughStep {
  badge: string;
  title: string;
  visualData: string;
  isLatex?: boolean;
  whatIsHappening: string;
}

const CUSTOM_WALKTHROUGHS: Record<string, WalkthroughStep[]> = {
  backpropagation: [
    {
      badge: 'STEP 1 · FORWARD PASS',
      title: 'Network Makes an Initial Guess',
      visualData: 'Input(cat photo) → Layer 1 → Layer 2 → Output: 32% Cat (Wrong! Target = 100%)',
      whatIsHappening:
        'Data flows forward from pixels to prediction. The network is only 32% confident it sees a cat, giving a Loss error of 1.14. Notice every layer caches its activations in memory so we can inspect them backward.',
    },
    {
      badge: 'STEP 2 · CHAIN RULE BACKWARD',
      title: 'Send Error Blame Backward Layer by Layer',
      visualData: '∂Loss/∂w₂ = -0.68  ←──  ∂Loss/∂w₁ = (∂Loss/∂a₂) × (∂a₂/∂w₁) = -0.21',
      whatIsHappening:
        'Instead of guessing which of the million weights messed up, Backpropagation applies the calculus Chain Rule from output back to input—calculating every weight’s exact responsibility in a single backward sweep.',
    },
    {
      badge: 'STEP 3 · WEIGHT UPDATE',
      title: 'Nudge Every Weight in the Helpful Direction',
      visualData: 'w_new = w_old − η · gradient  →  Next pass: 68% Cat (Loss drops 1.14 → 0.39!)',
      whatIsHappening:
        'Weights that hurt the prediction are turned down; helpful feature weights are turned up. Repeat this across thousands of images and hidden layers naturally discover ears, whiskers, and faces!',
    },
  ],
  'activation-function': [
    {
      badge: 'STEP 1 · WITHOUT ACTIVATION',
      title: 'Linear Layers Collapse Into One Flat Line',
      visualData: 'y = W₂(W₁x) = (W₂W₁)x  →  Can only draw a single straight line!',
      whatIsHappening:
        'Even if you stack 100 matrix multiplications with zero activation function, mathematically they multiply down into ONE single straight-line equation—failing even the simple XOR pattern.',
    },
    {
      badge: 'STEP 2 · APPLY ReLU(x) = max(0, x)',
      title: 'Add a Sharp Hinge Bend at Zero',
      visualData: 'Input [-2.4, -0.3, +1.5, +4.0]  ──ReLU──▶  [0, 0, +1.5, +4.0]',
      whatIsHappening:
        'Negative signals are silenced to zero while positive signals pass through cleanly with slope 1. Combining many bent hinges across neurons lets the network wrap curved shapes around complex data.',
    },
    {
      badge: 'STEP 3 · DEEP COMPOSITION',
      title: 'Curves Compose Into Rich Concepts',
      visualData: 'Hinges (L1) → Polygons (L2) → Curved Faces & Grammar (Deep Layers)',
      whatIsHappening:
        'Each subsequent layer bends the already-bent space of the previous layer. That is why ReLU and GELU unlock universal function approximation in deep networks and Transformers.',
    },
  ],
  'loss-function': [
    {
      badge: 'STEP 1 · MODEL PREDICTION',
      title: 'Compare Model Probabilities vs. Truth',
      visualData: 'True Label: "Dog" (100%)  |  Model Guess: Dog 20%, Cat 70%, Fox 10%',
      whatIsHappening:
        'The model only gave 20% probability to the true answer "Dog". We need a single differentiable score telling the optimizer how surprised the model was.',
    },
    {
      badge: 'STEP 2 · COMPUTE CROSS-ENTROPY',
      title: 'Convert Surprise Into a Numeric Penalty',
      visualData: 'Loss = −log(0.20) = 1.61   (if guess were 95%, Loss = −log(0.95) = 0.05!)',
      whatIsHappening:
        'Logarithmic Cross-Entropy punishes confident wrong answers steeply and rewards confident right answers with a near-zero penalty—giving Gradient Descent a smooth hill to climb down.',
    },
    {
      badge: 'STEP 3 · GUIDES LEARNING',
      title: 'Shrink Loss Across Every Training Step',
      visualData: 'Epoch 1: Loss 2.30  →  Epoch 10: Loss 0.42  →  Epoch 50: Loss 0.06',
      whatIsHappening:
        'Every time the loss drops, the model’s internal weights have shifted closer to the real statistical patterns of the world.',
    },
  ],
  'residual-connections': [
    {
      badge: 'STEP 1 · THE DEPTH PROBLEM',
      title: 'Plain 50-Layer Networks Lose the Signal',
      visualData: 'x → [Layer 1] → ... → [Layer 50]  →  Gradient shrinks to 0.00001!',
      whatIsHappening:
        'Multiplying gradients through 50 nonlinear layers causes early-layer gradients to vanish, making deeper plain networks ironically perform WORSE than shallower ones.',
    },
    {
      badge: 'STEP 2 · ADD SKIP WIRE (+ x)',
      title: 'Bypass Wire Carries Original Signal Directly',
      visualData: 'y = F(x) + x   (Layer only learns the small refinement F(x)!)',
      whatIsHappening:
        'Instead of forcing a layer to reconstruct the entire image or sentence from scratch, the skip wire hands it the intact input x. If a layer has nothing useful to add, F(x) simply learns 0.',
    },
    {
      badge: 'STEP 3 · GRADIENT SUPERHIGHWAY',
      title: 'Backprop Flows Unscathed Across 150+ Layers',
      visualData: '∂y / ∂x = ∂F(x)/∂x + 1   (The "+1" keeps gradients alive all the way down!)',
      whatIsHappening:
        'That simple "+ 1" identity path lets error signals reach Layer 1 cleanly—powering ResNet-152, every Transformer block, and modern 100-layer LLMs.',
    },
  ],
  lstm: [
    {
      badge: 'STEP 1 · FORGET GATE',
      title: 'Decide What Old Context to Erase',
      visualData: 'Sentence changes subject: "Alice left. Bob arrived..."  →  Forget(Alice) = 0.05',
      whatIsHappening:
        'A sigmoid gate inspects the new word ("Bob") and outputs a number between 0 and 1—wiping out stale memory when the topic changes while keeping relevant clues near 1.0.',
    },
    {
      badge: 'STEP 2 · INPUT GATE & CELL HIGHWAY',
      title: 'Write Important New Clues Onto Protected Memory',
      visualData: 'Cell State c_t = (Old Memory × Forget) + (New Clue "Bob=male" × Input)',
      whatIsHappening:
        'Because updates are ADDITIVE onto the Cell State conveyor belt (instead of repeated matrix squashing), clues survive 100+ words without vanishing gradients.',
    },
    {
      badge: 'STEP 3 · OUTPUT GATE',
      title: 'Reveal Only What Is Needed Right Now',
      visualData: '"...Bob said ___ was ready"  →  Output Gate recalls "he"!',
      whatIsHappening:
        'The Output Gate filters the internal memory binder to predict the exact right pronoun for the current step.',
    },
  ],
  bert: [
    {
      badge: 'STEP 1 · MASK RANDOM WORDS',
      title: 'Hide 15% of Tokens in a Sentence',
      visualData: '"He sat on the river [MASK] and watched the boats."',
      whatIsHappening:
        'During self-supervised pretraining on Wikipedia and books, BERT creates millions of automatic fill-in-the-blank puzzles without needing human labelers.',
    },
    {
      badge: 'STEP 2 · BIDIRECTIONAL SELF-ATTENTION',
      title: 'Read Clues Before AND After the Blank',
      visualData: '← "river" (water)  +  [MASK]  +  "boats" (water) →',
      whatIsHappening:
        'Unlike GPT which only sees left-side words, BERT attends in BOTH directions simultaneously—immediately distinguishing a "river bank" from a "financial bank".',
    },
    {
      badge: 'STEP 3 · PREDICT & TRANSFER',
      title: 'Fill the Blank & Fine-Tune Anywhere',
      visualData: '[MASK] → "bank" (96% confidence)  →  Fine-tune on Search / QA in minutes',
      whatIsHappening:
        'Mastering billions of context-rich blanks forces BERT to encode grammar, facts, and nuance—creating a reusable backbone for search and understanding.',
    },
  ],
  'diffusion-models': [
    {
      badge: 'STEP 1 · FORWARD CORRUPTION (TRAINING)',
      title: 'Sprinkle Known Gaussian Static Onto Clean Photos',
      visualData: 'Clean Cat Photo (t=0)  →  Noisy Cat (t=500)  →  Pure TV Static (t=1000)',
      whatIsHappening:
        'We take real images and add tiny measured amounts of random static ε, then ask a neural denoiser one simple question: "Guess the exact static noise we just added!"',
    },
    {
      badge: 'STEP 2 · REVERSE DENOISING (GENERATION)',
      title: 'Start From Pure Static & Subtract Predicted Noise',
      visualData: 'Pure Static + Prompt("astronaut cat")  ──Subtract ε_θ──▶  Rough Silhouette',
      whatIsHappening:
        'At generation time, we feed pure random noise plus your text prompt (via Transformer cross-attention). Removing the predicted noise step-by-step pulls structure out of chaos.',
    },
    {
      badge: 'STEP 3 · FINE DETAIL SCULPTING',
      title: '25–50 Gentle Steps Reveal Crisp Photorealism',
      visualData: 'Rough Shapes (t=30) → Textures & Lighting (t=10) → Sharp HD Image (t=0)',
      whatIsHappening:
        'Early steps decide global layout and composition; final steps refine eyes, reflections, and fur—avoiding GAN mode collapse completely.',
    },
  ],
  rlhf: [
    {
      badge: 'STEP 1 · SUPERVISED FINE-TUNING (SFT)',
      title: 'Teach Basic Assistant Style From Examples',
      visualData: 'Raw Base LLM (autocompletes internet)  ──SFT──▶  Answers questions politely',
      whatIsHappening:
        'First, human experts write clean question-and-answer demonstrations so the pretrained model shifts from raw document continuation to helpful dialogue.',
    },
    {
      badge: 'STEP 2 · HUMAN PREFERENCE REWARD MODEL',
      title: 'Humans Rank Two Answers: Which Is Better?',
      visualData: 'Answer A (accurate & concise)  >  Answer B (rambles & invents facts)',
      whatIsHappening:
        'It is far easier for humans to compare two responses than write a math formula for "helpfulness." A separate Reward Model learns to score any reply just like human raters.',
    },
    {
      badge: 'STEP 3 · RL POLICY OPTIMIZATION (PPO / DPO)',
      title: 'Steer the LLM Toward High-Reward Replies',
      visualData: 'Maximize Reward(answer)  −  β · KL_Penalty(stay fluent & grounded)',
      whatIsHappening:
        'Reinforcement Learning tunes the LLM to maximize human-preference scores while a KL penalty prevents it from gaming the reward with weird gibberish.',
    },
  ],
  'query-key-value': [
    {
      badge: 'STEP 1 · PROJECT THREE ROLES',
      title: 'Every Token Creates a Q, K, and V Vector',
      visualData: 'Word "tired" → Query("who is tired?") · Key("adjective") · Value("fatigue meaning")',
      whatIsHappening:
        'Multiplying each token embedding by three learned weight matrices W_Q, W_K, W_V separates "what I am searching for" from "what label I advertise" and "what content I share".',
    },
    {
      badge: 'STEP 2 · MATCH QUERY AGAINST ALL KEYS',
      title: 'Compute Relevance Scores Across the Sentence',
      visualData: 'Q("it") · K("animal") = High Match (8.4)  |  Q("it") · K("the") = Low (0.3)',
      whatIsHappening:
        'Just like typing a search query into YouTube and matching it against video titles (Keys), the dot product measures how strongly two tokens belong together.',
    },
    {
      badge: 'STEP 3 · BLEND THE VALUES',
      title: 'Pull Meaning From the Winning Value Vectors',
      visualData: 'New Vector("it") = 0.56·V("animal") + 0.16·V("tired") + ...',
      whatIsHappening:
        'Instead of copying raw words, Self-Attention builds a custom weighted blend of Value payloads—giving "it" the precise contextual meaning it needs in this sentence.',
    },
  ],
};

function buildWalkthroughForNode(node: KnowledgeNode): WalkthroughStep[] {
  if (CUSTOM_WALKTHROUGHS[node.id]) {
    return CUSTOM_WALKTHROUGHS[node.id];
  }
  return [
    {
      badge: 'STEP 1 · THE PROBLEM BEFORE IT',
      title: `Why ${node.shortLabel || node.label} Was Needed`,
      visualData: `Era: ${node.year} · Domain: ${node.domains[0]?.replace('-', ' ').toUpperCase() || 'AI'}`,
      whatIsHappening: node.whyItExists,
    },
    {
      badge: 'STEP 2 · HOW IT WORKS INSIDE',
      title: 'Core Mechanism & Mental Model',
      visualData: node.technical?.formula || node.analogy,
      isLatex: Boolean(node.technical?.formula),
      whatIsHappening: node.beginnerSummary,
    },
    {
      badge: 'STEP 3 · REAL-WORLD IMPACT',
      title: 'Where You Experience It Today',
      visualData: node.realWorldExample,
      whatIsHappening: `${node.technicalSummary} This breakthrough became a key building block linking earlier ideas to modern AI systems.`,
    },
  ];
}

const UniversalConceptWalkthrough: React.FC<{ node: KnowledgeNode }> = ({ node }) => {
  const steps = buildWalkthroughForNode(node);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    setStepIdx(0);
  }, [node.id]);

  const current = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Interactive Walkthrough · {node.shortLabel || node.label}
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          Step {stepIdx + 1} of {steps.length}
        </span>
      </div>

      {/* Step selector tabs */}
      <div className="mt-3 grid grid-cols-3 gap-1">
        {steps.map((st, idx) => (
          <button
            key={st.badge}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`rounded-lg px-2 py-1.5 text-left text-[10px] font-semibold transition ${
              idx === stepIdx
                ? 'bg-slate-200 text-slate-950'
                : idx < stepIdx
                  ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
                  : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-slate-200'
            }`}
          >
            <div className="truncate font-mono text-[9px] opacity-80">0{idx + 1}</div>
            <div className="truncate">{st.title}</div>
          </button>
        ))}
      </div>

      {/* Interactive visual trace card */}
      <motion.div
        key={`${node.id}-${stepIdx}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="mt-3 rounded-lg border border-white/10 bg-[#0A0E16] p-3"
      >
        <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-rose-300">
          {current.badge}
        </div>
        <div className="mt-1 text-xs font-bold text-slate-100">{current.title}</div>
        <div className="mt-2 rounded-md border border-white/5 bg-black/45 px-3 py-2">
          {current.isLatex ? (
            <MathFormula latex={current.visualData} />
          ) : (
            <div className="font-mono text-[11px] leading-relaxed text-amber-200/95">
              {current.visualData}
            </div>
          )}
        </div>
      </motion.div>

      <LiveExplainer title="What is happening in this step" text={current.whatIsHappening} />

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          disabled={stepIdx === 0}
          className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10 disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Previous
        </button>
        <button
          type="button"
          onClick={() => setStepIdx((i) => (i + 1) % steps.length)}
          className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/15"
        >
          {stepIdx === steps.length - 1 ? 'Replay Step 1' : 'Next Step'}
          {stepIdx === steps.length - 1 ? (
            <RotateCcw className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   10. LIVE GPU vs. CPU PARALLELISM & PRECISION RACE LAB
   ========================================================================= */
const GpuParallelismLab: React.FC = () => {
  type GpuWorkload = 'vision-conv' | 'ai-gemm' | 'flash-attn';
  const [workload, setWorkload] = useState<GpuWorkload>('vision-conv');
  const [fp16Tensor, setFp16Tensor] = useState<boolean>(true);
  const [running, setRunning] = useState<boolean>(false);
  const [cpuDone, setCpuDone] = useState<number>(64);
  const [gpuDone, setGpuDone] = useState<number>(64);

  const TOTAL_TILES = 64;

  const workloadInfo: Record<
    GpuWorkload,
    { label: string; cpuMs: number; gpuFp32Ms: number; gpuFp16Ms: number; desc: string }
  > = {
    'vision-conv': {
      label: '2D Image Conv (4K)',
      cpuMs: 142,
      gpuFp32Ms: 4.8,
      gpuFp16Ms: 1.9,
      desc: 'Each output pixel patch is independent: the CPU loops 4 tiles at a time, while GPU warps + im2col process all 64 tiles in parallel.',
    },
    'ai-gemm': {
      label: 'AI Matrix (GEMM)',
      cpuMs: 480,
      gpuFp32Ms: 14.0,
      gpuFp16Ms: 3.1,
      desc: 'Dense matrix multiplication (C = A·B) has huge data reuse in SRAM; turning on FP16 Tensor Cores multiplies whole 4×4 tiles per clock!',
    },
    'flash-attn': {
      label: 'FlashAttention (SRAM)',
      cpuMs: 620,
      gpuFp32Ms: 19.5,
      gpuFp16Ms: 4.2,
      desc: 'Keeping Q, K, V tiles inside fast on-chip SRAM avoids slow HBM round-trips, letting FP16 Tensor Cores blast through long sequences.',
    },
  };

  const info = workloadInfo[workload];
  const gpuMs = fp16Tensor ? info.gpuFp16Ms : info.gpuFp32Ms;
  const speedup = Math.round(info.cpuMs / gpuMs);

  const startRace = () => {
    setCpuDone(0);
    setGpuDone(0);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setGpuDone((g) => Math.min(TOTAL_TILES, g + (fp16Tensor ? 32 : 16)));
      setCpuDone((c) => {
        const next = Math.min(TOTAL_TILES, c + 2);
        if (next >= TOTAL_TILES) {
          setRunning(false);
        }
        return next;
      });
    }, 65);
    return () => window.clearInterval(id);
  }, [running, fp16Tensor]);

  return (
    <div className="rounded-xl border border-emerald-500/25 bg-[#0D131C] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Interactive Race · CPU vs. GPU Parallelism
          </span>
        </div>
        <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-500/40">
          {speedup}× GPU Speedup
        </span>
      </div>

      {/* Workload & Precision Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {(Object.keys(workloadInfo) as GpuWorkload[]).map((wk) => (
            <button
              key={wk}
              type="button"
              onClick={() => {
                setWorkload(wk);
                setRunning(false);
                setCpuDone(TOTAL_TILES);
                setGpuDone(TOTAL_TILES);
              }}
              className={`rounded-lg px-2 py-1 text-[10.5px] font-semibold transition ${
                workload === wk
                  ? 'bg-emerald-500/25 text-emerald-100 ring-1 ring-emerald-400/50'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {workloadInfo[wk].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setFp16Tensor((v) => !v)}
          className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold transition ${
            fp16Tensor
              ? 'bg-amber-500/25 text-amber-200 ring-1 ring-amber-400/50'
              : 'bg-white/5 text-slate-400 ring-1 ring-white/10'
          }`}
        >
          {fp16Tensor ? 'FP16 Tensor Cores ON' : 'FP32 Scalar CUDA'}
        </button>
      </div>

      {/* Side-by-Side 8x8 Tile Execution Grids */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-white/10 bg-[#090D14] p-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="font-bold text-sky-300">CPU (4 Cores)</span>
            <span className="text-slate-400">{info.cpuMs} ms</span>
          </div>
          <div className="mt-2 grid grid-cols-8 gap-0.5">
            {Array.from({ length: TOTAL_TILES }).map((_, idx) => (
              <div
                key={`cpu-${idx}`}
                className={`h-2.5 rounded-[2px] transition-colors duration-75 ${
                  idx < cpuDone ? 'bg-sky-400' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
          <div className="mt-1.5 text-[10px] text-slate-400">
            Sequential tiles: <span className="font-mono text-sky-200">{cpuDone}/{TOTAL_TILES}</span>
          </div>
        </div>

        <div className="rounded-lg border border-emerald-500/25 bg-[#09120F] p-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="font-bold text-emerald-300">GPU (Parallel SIMT)</span>
            <span className="text-emerald-200">{gpuMs} ms</span>
          </div>
          <div className="mt-2 grid grid-cols-8 gap-0.5">
            {Array.from({ length: TOTAL_TILES }).map((_, idx) => (
              <div
                key={`gpu-${idx}`}
                className={`h-2.5 rounded-[2px] transition-colors duration-75 ${
                  idx < gpuDone
                    ? fp16Tensor
                      ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.65)]'
                      : 'bg-teal-400'
                    : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
          <div className="mt-1.5 text-[10px] text-slate-400">
            Parallel warps: <span className="font-mono text-emerald-300">{gpuDone}/{TOTAL_TILES}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={startRace}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
        >
          <Play className="h-3.5 w-3.5" />
          {running ? 'Running Race...' : 'Run CPU vs. GPU Race'}
        </button>
        <span className="font-mono text-[10px] text-slate-400">
          VRAM Traffic: <strong className="text-amber-200">{fp16Tensor ? '50% (FP16)' : '100% (FP32)'}</strong>
        </span>
      </div>

      <LiveExplainer
        text={`${info.desc} With ${fp16Tensor ? 'FP16 Tensor Cores enabled (half VRAM bandwidth + hardware 4×4 matrix units)' : 'standard FP32 CUDA cores'}, the GPU finishes in ${gpuMs} ms vs. ${info.cpuMs} ms on CPU (${speedup}× faster).`}
      />
    </div>
  );
};

/* =========================================================================
   11. LIVE AUDIO WAVEFORM & 2D MEL-SPECTROGRAM LAB (HTML5 CANVAS!)
   ========================================================================= */
const AudioSpectrogramLab: React.FC = () => {
  const waveRef = useRef<HTMLCanvasElement | null>(null);
  const specRef = useRef<HTMLCanvasElement | null>(null);
  const [pitchHz, setPitchHz] = useState<number>(320);
  const [harmonics, setHarmonics] = useState<number>(3);
  const [sampleRateHz, setSampleRateHz] = useState<number>(4000);
  const [chirpSweep, setChirpSweep] = useState<boolean>(true);

  const maxHarmonicHz = pitchHz * harmonics;
  const nyquistHz = sampleRateHz / 2;
  const isAliased = maxHarmonicHz > nyquistHz;

  useEffect(() => {
    const wc = waveRef.current;
    const sc = specRef.current;
    if (!wc || !sc) return;

    // 1. Draw 1D Time-Domain Waveform + discrete PCM sample dots
    const wctx = wc.getContext('2d');
    if (wctx) {
      const W = wc.width;
      const H = wc.height;
      wctx.fillStyle = '#090C13';
      wctx.fillRect(0, 0, W, H);
      wctx.strokeStyle = 'rgba(148,163,184,0.18)';
      wctx.beginPath();
      wctx.moveTo(0, H / 2);
      wctx.lineTo(W, H / 2);
      wctx.stroke();

      const durationSec = 0.014;
      const evalWave = (t: number) => {
        const fBase = chirpSweep ? pitchHz * (0.75 + 0.65 * (t / durationSec)) : pitchHz;
        let v = 0;
        for (let h = 1; h <= harmonics; h++) {
          v += (Math.sin(2 * Math.PI * fBase * h * t) * 0.72) / h;
        }
        return v * 0.65;
      };

      // Smooth continuous wave
      wctx.strokeStyle = '#f472b6';
      wctx.lineWidth = 2;
      wctx.beginPath();
      for (let x = 0; x < W; x++) {
        const t = (x / W) * durationSec;
        const y = H / 2 - evalWave(t) * (H * 0.42);
        if (x === 0) wctx.moveTo(x, y);
        else wctx.lineTo(x, y);
      }
      wctx.stroke();

      // Discrete PCM sample dots at selected sampleRateHz
      const numSamples = Math.max(8, Math.min(72, Math.round(sampleRateHz * durationSec)));
      for (let i = 0; i < numSamples; i++) {
        const t = (i / (numSamples - 1)) * durationSec;
        const x = (t / durationSec) * W;
        const y = H / 2 - evalWave(t) * (H * 0.42);
        wctx.strokeStyle = isAliased ? 'rgba(248,113,113,0.45)' : 'rgba(56,189,248,0.45)';
        wctx.lineWidth = 1;
        wctx.beginPath();
        wctx.moveTo(x, H / 2);
        wctx.lineTo(x, y);
        wctx.stroke();
        wctx.fillStyle = isAliased ? '#f87171' : '#fde68a';
        wctx.beginPath();
        wctx.arc(x, y, 2.5, 0, Math.PI * 2);
        wctx.fill();
      }
    }

    // 2. Draw 2D Mel-Spectrogram Heatmap (Time X vs. Mel Frequency Y)
    const sctx = sc.getContext('2d');
    if (sctx) {
      const W = sc.width;
      const H = sc.height;
      sctx.fillStyle = '#0B0613';
      sctx.fillRect(0, 0, W, H);

      const cols = 42;
      const rows = 18;
      const cw = W / cols;
      const ch = H / rows;
      const maxDisplayHz = 3200;

      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const fBase = chirpSweep ? pitchHz * (0.7 + 0.9 * u) : pitchHz;

        for (let r = 0; r < rows; r++) {
          // Mel-like perceptual vertical frequency axis (bottom = low Hz, top = high Hz)
          const melFrac = 1 - r / (rows - 1);
          const binHz = 700 * (Math.pow(10, (melFrac * 1950) / 2595) - 1);
          const clampedBinHz = Math.min(maxDisplayHz, binHz);

          let energy = 0.04;
          for (let h = 1; h <= harmonics; h++) {
            let targetF = fBase * h;
            // Show realistic Nyquist fold-back aliasing if harmonic exceeds f_s / 2!
            if (targetF > nyquistHz) {
              targetF = Math.abs(nyquistHz - (targetF - nyquistHz));
            }
            const dist = Math.abs(clampedBinHz - targetF);
            energy += Math.exp(-(dist * dist) / (2 * 135 * 135)) * (1 / (0.65 + 0.35 * h));
          }
          energy = Math.min(1, energy);

          // Magma colormap
          let color = '#140924';
          if (energy > 0.78) color = '#fef08a';
          else if (energy > 0.55) color = '#f97316';
          else if (energy > 0.32) color = '#db2777';
          else if (energy > 0.16) color = '#581c87';

          sctx.fillStyle = color;
          sctx.fillRect(c * cw, r * ch, cw - 0.6, ch - 0.6);
        }
      }
    }
  }, [pitchHz, harmonics, sampleRateHz, chirpSweep, nyquistHz, isAliased]);

  return (
    <div className="rounded-xl border border-pink-500/25 bg-[#0E111B] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-pink-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-pink-300">
            Interactive Lab · 1D Sound → 2D Mel-Spectrogram
          </span>
        </div>
        <span
          className={`rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold ${
            isAliased
              ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/50'
              : 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
          }`}
        >
          {isAliased ? `ALIASING! (${maxHarmonicHz} > ${nyquistHz} Hz)` : `Nyquist Safe (≤ ${nyquistHz} Hz)`}
        </span>
      </div>

      {/* Live 1D Waveform Canvas */}
      <div className="mt-3 space-y-2">
        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px] text-slate-400">
            <span>1D PCM WAVEFORM (TIME DOMAIN)</span>
            <span className="text-pink-300">{sampleRateHz} Hz Sampling</span>
          </div>
          <canvas
            ref={waveRef}
            width={340}
            height={72}
            className="w-full rounded-lg border border-white/10 bg-[#090C13]"
          />
        </div>

        {/* Live 2D Mel-Spectrogram Heatmap Canvas */}
        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px] text-slate-400">
            <span>2D MEL-SPECTROGRAM (WHISPER / CNN INPUT)</span>
            <span className="text-amber-300">Freq ↑ · Time →</span>
          </div>
          <canvas
            ref={specRef}
            width={340}
            height={92}
            className="w-full rounded-lg border border-white/10 bg-[#0B0613]"
          />
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Fundamental Pitch (f₀)</span>
            <span className="font-mono text-pink-300">{pitchHz} Hz</span>
          </div>
          <input
            type="range"
            min={160}
            max={900}
            step={20}
            value={pitchHz}
            onChange={(e) => setPitchHz(parseInt(e.target.value, 10))}
            className="atlas-slider mt-1 w-full"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Harmonic Overtones</span>
            <span className="font-mono text-amber-200">{harmonics} bands</span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={harmonics}
            onChange={(e) => setHarmonics(parseInt(e.target.value, 10))}
            className="atlas-slider mt-1 w-full"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-300">Sample Rate (fₛ)</span>
            <span className="font-mono text-sky-300">{sampleRateHz} Hz</span>
          </div>
          <input
            type="range"
            min={1000}
            max={8000}
            step={500}
            value={sampleRateHz}
            onChange={(e) => setSampleRateHz(parseInt(e.target.value, 10))}
            className="atlas-slider mt-1 w-full"
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={() => setChirpSweep((v) => !v)}
            className={`w-full rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
              chirpSweep
                ? 'bg-pink-500/20 text-pink-200 ring-1 ring-pink-400/45'
                : 'bg-white/5 text-slate-300 ring-1 ring-white/10'
            }`}
          >
            {chirpSweep ? 'Rising Speech Pitch: ON' : 'Steady Musical Tone'}
          </button>
        </div>
      </div>

      <LiveExplainer
        text={
          isAliased
            ? `Your highest harmonic (${maxHarmonicHz} Hz) exceeds the Nyquist limit (${nyquistHz} Hz = sample rate / 2)! Watch the red sample dots miss peaks and fold the top bright band downward on the 2D Mel-Spectrogram as false aliasing artifacts.`
            : `STFT slices the 1D wave above and stacks its ${harmonics} harmonic frequency bands vertically on the 2D Mel-Spectrogram (${chirpSweep ? 'curving upward as pitch rises' : 'forming crisp horizontal stripes'}). Whisper and audio CNNs literally read this 2D heatmap like a photograph!`
        }
      />
    </div>
  );
};

/* =========================================================================
   12. LIVE XR LAB: EYE-TRACKED FOVEATED RENDERING & STEREO 3D DEPTH
   ========================================================================= */
const XrStereoFoveatedLab: React.FC = () => {
  const [mode, setMode] = useState<'foveated' | 'stereo'>('foveated');
  const [gazeX, setGazeX] = useState<number>(0.55);
  const [gazeY, setGazeY] = useState<number>(0.48);
  const [foveaRadius, setFoveaRadius] = useState<number>(36);
  const [depthMeters, setDepthMeters] = useState<number>(1.2);
  const [ipdMm, setIpdMm] = useState<number>(63);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Compute GPU shading savings for Foveated mode
  const totalArea = 340 * 145;
  const rInner = foveaRadius;
  const rMid = foveaRadius * 1.9;
  const areaInner = Math.min(totalArea, Math.PI * rInner * rInner);
  const areaMid = Math.min(totalArea - areaInner, Math.max(0, Math.PI * rMid * rMid - areaInner));
  const areaOuter = Math.max(0, totalArea - areaInner - areaMid);
  const effectiveLoad = (areaInner * 1.0 + areaMid * 0.25 + areaOuter * 0.08) / totalArea;
  const gpuSavedPct = Math.round((1 - effectiveLoad) * 100);
  const speedupX = (1 / Math.max(0.14, effectiveLoad)).toFixed(1);

  // Compute stereo disparity in pixels: d = (f * B) / Z
  const focalPx = 420;
  const baselineM = ipdMm / 1000;
  const disparityPx = Math.round((focalPx * baselineM) / depthMeters);
  const vergenceDeg = ((2 * Math.atan(baselineM / (2 * depthMeters)) * 180) / Math.PI).toFixed(1);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const W = c.width;
    const H = c.height;

    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, W, H);

    if (mode === 'foveated') {
      const gx = gazeX * W;
      const gy = gazeY * H;

      // Render a tiled headset viewport where tile size adapts to distance from eye gaze!
      const cell = 6;
      for (let y = 0; y < H; y += cell) {
        for (let x = 0; x < W; x += cell) {
          const dist = Math.hypot(x + cell / 2 - gx, y + cell / 2 - gy);
          const isInner = dist <= rInner;
          const isMid = !isInner && dist <= rMid;

          // Synthetic 3D room checker + horizon mountains
          const snap = isInner ? 1 : isMid ? 2 : 4;
          const sx = Math.floor(x / (cell * snap)) * (cell * snap);
          const sy = Math.floor(y / (cell * snap)) * (cell * snap);
          const isFloor = sy > H * 0.56;
          const checker = ((Math.floor(sx / 18) + Math.floor(sy / 14)) % 2) === 0;

          if (isFloor) {
            ctx.fillStyle = checker
              ? isInner
                ? '#0e7490'
                : isMid
                  ? '#155e75'
                  : '#164e63'
              : '#0f172a';
          } else {
            const horizon = Math.sin(sx * 0.03) * 18 + H * 0.42;
            ctx.fillStyle = sy > horizon ? (isInner ? '#4f46e5' : isMid ? '#3730a3' : '#1e1b4b') : '#0b1120';
          }
          ctx.fillRect(x, y, cell, cell);
        }
      }

      // Draw crisp glowing object inside scene
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(gx, gy, rMid, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(gx, gy, rInner, 0, Math.PI * 2);
      ctx.stroke();

      // Gaze reticle
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(gx, gy, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('100% FOVEA', Math.min(W - 68, Math.max(6, gx - 28)), Math.max(12, gy - rInner - 5));
    } else {
      // STEREO 3D MODE: Side-by-side Left Eye & Right Eye viewports showing live horizontal disparity!
      const half = W / 2;
      const drawEye = (offsetX: number, label: string, shiftSign: number, accent: string) => {
        ctx.fillStyle = '#0B111C';
        ctx.fillRect(offsetX + 4, 4, half - 8, H - 8);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(offsetX + 4, 4, half - 8, H - 8);

        // Background horizon grid (far away = minimal shift)
        ctx.strokeStyle = 'rgba(148,163,184,0.2)';
        ctx.beginPath();
        ctx.moveTo(offsetX + 6, H * 0.62);
        ctx.lineTo(offsetX + half - 6, H * 0.62);
        ctx.stroke();

        // Virtual 3D cube shifted by +/- disparity/2 based on depth Z & IPD!
        const cx = offsetX + half / 2 + shiftSign * Math.min(44, disparityPx * 0.45);
        const cy = H * 0.52;
        const size = Math.max(16, Math.min(46, Math.round(38 / Math.sqrt(depthMeters))));

        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.25;
        ctx.fillRect(cx - size / 2, cy - size / 2, size, size);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - size / 2, cy - size / 2, size, size);

        // Center crosshair reference
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(offsetX + half / 2, 16);
        ctx.lineTo(offsetX + half / 2, H - 16);
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = 'bold 9.5px monospace';
        ctx.fillText(label, offsetX + 10, 18);
      };

      drawEye(0, 'LEFT EYE', 1, '#38bdf8');
      drawEye(half, 'RIGHT EYE', -1, '#a78bfa');
    }
  }, [mode, gazeX, gazeY, rInner, rMid, depthMeters, disparityPx]);

  return (
    <div className="rounded-xl border border-cyan-500/25 bg-[#0C121D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
            Interactive XR Lab · {mode === 'foveated' ? 'Foveated Gaze' : 'Stereo 3D Depth'}
          </span>
        </div>
        <span className="rounded-md bg-cyan-500/20 px-2 py-0.5 font-mono text-[10.5px] font-bold text-cyan-200 ring-1 ring-cyan-400/40">
          {mode === 'foveated' ? `${gpuSavedPct}% GPU Saved (${speedupX}×)` : `Disparity ${disparityPx} px · ${vergenceDeg}°`}
        </span>
      </div>

      {/* Mode Switcher */}
      <div className="mt-2.5 flex gap-1.5">
        <button
          type="button"
          onClick={() => setMode('foveated')}
          className={`flex-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
            mode === 'foveated'
              ? 'bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-400/50'
              : 'bg-white/5 text-slate-400 hover:text-slate-200'
          }`}
        >
          Eye-Tracked Foveated Shading
        </button>
        <button
          type="button"
          onClick={() => setMode('stereo')}
          className={`flex-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
            mode === 'stereo'
              ? 'bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-400/50'
              : 'bg-white/5 text-slate-400 hover:text-slate-200'
          }`}
        >
          Stereo 3D Parallax & IPD
        </button>
      </div>

      {/* Live Interactive Canvas */}
      <canvas
        ref={canvasRef}
        width={340}
        height={145}
        onPointerDown={(e) => {
          if (mode !== 'foveated') return;
          const r = e.currentTarget.getBoundingClientRect();
          setGazeX(Math.max(0.1, Math.min(0.9, (e.clientX - r.left) / r.width)));
          setGazeY(Math.max(0.15, Math.min(0.85, (e.clientY - r.top) / r.height)));
        }}
        onPointerMove={(e) => {
          if (mode !== 'foveated' || e.buttons !== 1) return;
          const r = e.currentTarget.getBoundingClientRect();
          setGazeX(Math.max(0.1, Math.min(0.9, (e.clientX - r.left) / r.width)));
          setGazeY(Math.max(0.15, Math.min(0.85, (e.clientY - r.top) / r.height)));
        }}
        className={`mt-2.5 w-full rounded-lg border border-white/10 bg-[#090D16] ${
          mode === 'foveated' ? 'cursor-crosshair' : ''
        }`}
      />

      {mode === 'foveated' ? (
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-300">Eye Gaze Horizontal (click canvas!)</span>
              <span className="font-mono text-cyan-300">{Math.round(gazeX * 100)}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={85}
              value={Math.round(gazeX * 100)}
              onChange={(e) => setGazeX(parseInt(e.target.value, 10) / 100)}
              className="atlas-slider mt-1 w-full"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-300">Sharp Fovea Radius</span>
              <span className="font-mono text-amber-200">{foveaRadius} px</span>
            </div>
            <input
              type="range"
              min={22}
              max={60}
              value={foveaRadius}
              onChange={(e) => setFoveaRadius(parseInt(e.target.value, 10))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-300">Object Distance (Z)</span>
              <span className="font-mono text-cyan-300">{depthMeters.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.0}
              step={0.1}
              value={depthMeters}
              onChange={(e) => setDepthMeters(parseFloat(e.target.value))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-300">Eye Spacing (IPD)</span>
              <span className="font-mono text-amber-200">{ipdMm} mm</span>
            </div>
            <input
              type="range"
              min={54}
              max={74}
              step={1}
              value={ipdMm}
              onChange={(e) => setIpdMm(parseInt(e.target.value, 10))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
        </div>
      )}

      <LiveExplainer
        text={
          mode === 'foveated'
            ? `Click or drag anywhere on the VR lens view! Only the green inner fovea ring renders at 100% crispness while outer periphery pixels drop to coarse tiles—saving ${gpuSavedPct}% of GPU shading work (${speedupX}× speedup) completely invisibly to human vision.`
            : `At Z = ${depthMeters.toFixed(1)} m with ${ipdMm} mm eye spacing, the golden cube shifts ${disparityPx} px horizontally between Left and Right eyes (vergence ${vergenceDeg}°). Pull the cube closer (< 1 m) to watch stereo disparity surge!`
        }
      />
    </div>
  );
};

/* ============================================================================
   13. DSA SORTING & BINARY SEARCH LIVE ALGORITHM VISUALIZER LAB
   ============================================================================ */
type DsaAlgoMode = 'bubble' | 'merge' | 'quick' | 'binary-search';

interface DsaStep {
  arr: number[];
  highlightA: number;
  highlightB: number;
  sortedFrom?: number;
  foundIdx?: number;
  lo?: number;
  hi?: number;
  comparisons: number;
  swaps: number;
  note: string;
}

function buildDsaSteps(initial: number[], mode: DsaAlgoMode, targetVal: number): DsaStep[] {
  const steps: DsaStep[] = [];
  const a = [...initial];
  let comparisons = 0;
  let swaps = 0;

  if (mode === 'binary-search') {
    a.sort((x, y) => x - y);
    let lo = 0;
    let hi = a.length - 1;
    steps.push({ arr: [...a], highlightA: -1, highlightB: -1, lo, hi, comparisons: 0, swaps: 0, note: `Sorted array ready. Searching for ${targetVal} in [${lo}..${hi}].` });
    while (lo <= hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      comparisons += 1;
      if (a[mid] === targetVal) {
        steps.push({ arr: [...a], highlightA: mid, highlightB: mid, foundIdx: mid, lo, hi, comparisons, swaps: 0, note: `Found ${targetVal} at index ${mid} in just ${comparisons} comparisons (O(log n))!` });
        return steps;
      } else if (a[mid] < targetVal) {
        steps.push({ arr: [...a], highlightA: mid, highlightB: hi, lo, hi, comparisons, swaps: 0, note: `a[${mid}]=${a[mid]} < ${targetVal} → discard entire left half!` });
        lo = mid + 1;
      } else {
        steps.push({ arr: [...a], highlightA: lo, highlightB: mid, lo, hi, comparisons, swaps: 0, note: `a[${mid}]=${a[mid]} > ${targetVal} → discard entire right half!` });
        hi = mid - 1;
      }
    }
    steps.push({ arr: [...a], highlightA: -1, highlightB: -1, lo, hi, comparisons, swaps: 0, note: `Target ${targetVal} not found after ${comparisons} halving checks.` });
    return steps;
  }

  steps.push({ arr: [...a], highlightA: -1, highlightB: -1, comparisons: 0, swaps: 0, note: 'Unsorted input ready.' });

  if (mode === 'bubble') {
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < a.length - i - 1; j++) {
        comparisons += 1;
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps += 1;
          steps.push({ arr: [...a], highlightA: j, highlightB: j + 1, comparisons, swaps, note: `Swap ${a[j + 1]} & ${a[j]} (O(n²) pairwise pass).` });
        }
      }
    }
  } else if (mode === 'merge') {
    const mergeSort = (l: number, r: number) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);
      const merged: number[] = [];
      let i = l;
      let j = m + 1;
      while (i <= m && j <= r) {
        comparisons += 1;
        if (a[i] <= a[j]) merged.push(a[i++]);
        else merged.push(a[j++]);
      }
      while (i <= m) merged.push(a[i++]);
      while (j <= r) merged.push(a[j++]);
      for (let k = 0; k < merged.length; k++) {
        a[l + k] = merged[k];
        swaps += 1;
      }
      steps.push({ arr: [...a], highlightA: l, highlightB: r, comparisons, swaps, note: `Merged sorted halves [${l}..${m}] + [${m + 1}..${r}] in O(n log n).` });
    };
    mergeSort(0, a.length - 1);
  } else if (mode === 'quick') {
    const qs = (l: number, r: number) => {
      if (l >= r) return;
      const pivot = a[r];
      let p = l;
      for (let i = l; i < r; i++) {
        comparisons += 1;
        if (a[i] < pivot) {
          [a[i], a[p]] = [a[p], a[i]];
          swaps += 1;
          p += 1;
        }
      }
      [a[p], a[r]] = [a[r], a[p]];
      swaps += 1;
      steps.push({ arr: [...a], highlightA: p, highlightB: r, comparisons, swaps, note: `Partitioned around pivot ${pivot} → placed cleanly at index ${p}.` });
      qs(l, p - 1);
      qs(p + 1, r);
    };
    qs(0, a.length - 1);
  }

  steps.push({ arr: [...a], highlightA: -1, highlightB: -1, sortedFrom: 0, comparisons, swaps, note: `Sorted cleanly in ${comparisons} comparisons and ${swaps} writes!` });
  return steps;
}

const DEFAULT_DSA_INPUT = [74, 28, 91, 14, 62, 45, 83, 19, 55, 37, 96, 23];

const DsaSortingLab: React.FC = () => {
  const [algo, setAlgo] = useState<DsaAlgoMode>('merge');
  const [seedArr, setSeedArr] = useState<number[]>(DEFAULT_DSA_INPUT);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  const targetVal = 62;
  const steps = useMemo(() => buildDsaSteps(seedArr, algo, targetVal), [seedArr, algo]);
  const current = steps[Math.min(stepIdx, steps.length - 1)] ?? steps[0];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, algo === 'bubble' ? 140 : 420);
    return () => window.clearInterval(id);
  }, [playing, steps.length, algo]);

  const shuffleInput = () => {
    setPlaying(false);
    setStepIdx(0);
    const next = [...seedArr];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setSeedArr(next);
  };

  return (
    <div className="rounded-xl border border-violet-500/25 bg-[#0D131C] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-violet-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
            Live Lab · Sorting &amp; Binary Search Complexity Race
          </span>
        </div>
        <span className="rounded bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-200">
          {algo === 'bubble' ? 'O(n²)' : algo === 'binary-search' ? 'O(log n)' : 'O(n log n)'}
        </span>
      </div>

      {/* Algorithm Switcher */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(
          [
            { id: 'bubble', label: 'Bubble Sort O(n²)' },
            { id: 'merge', label: 'Merge Sort O(n log n)' },
            { id: 'quick', label: 'Quicksort O(n log n)' },
            { id: 'binary-search', label: 'Binary Search O(log n)' },
          ] as { id: DsaAlgoMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setAlgo(m.id);
              setPlaying(false);
              setStepIdx(0);
            }}
            className={`rounded-lg px-2.5 py-1 text-[10.5px] font-semibold transition ${
              algo === m.id
                ? 'bg-violet-600 text-white'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Live Bar Chart Visualizer */}
      <div className="theme-preserve-dark mt-3 flex h-36 items-end justify-between gap-1.5 rounded-xl border border-white/10 bg-[#070B12] px-3 pt-4 pb-2">
        {current.arr.map((val, idx) => {
          const isFound = current.foundIdx === idx;
          const isHighlight = idx === current.highlightA || idx === current.highlightB;
          const outOfRange =
            algo === 'binary-search' &&
            current.lo !== undefined &&
            current.hi !== undefined &&
            (idx < current.lo || idx > current.hi);
          const isDone = current.sortedFrom === 0;
          return (
            <div key={`bar-${idx}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="font-mono text-[9px] text-slate-400">{val}</span>
              <div
                className="w-full rounded-t transition-all duration-200"
                style={{
                  height: `${Math.max(12, Math.round((val / 100) * 86))}%`,
                  backgroundColor: isFound || isDone
                    ? '#10b981'
                    : isHighlight
                      ? '#f59e0b'
                      : outOfRange
                        ? '#1e293b'
                        : '#6366f1',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Playback Controls & Live Counters */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
          >
            {playing ? 'Pause' : stepIdx >= steps.length - 1 ? 'Replay' : 'Run Race'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
            }}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            Step →
          </button>
          <button
            type="button"
            onClick={shuffleInput}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
          >
            Shuffle
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-amber-300">Comparisons: {current.comparisons}</span>
          <span className="text-cyan-300">Writes: {current.swaps}</span>
        </div>
      </div>

      <LiveExplainer text={current.note} />
    </div>
  );
};

/* ============================================================================
   14. BUSINESS INTELLIGENCE LIVE OLAP SLICE-DICE & KPI EXPLORER LAB
   ============================================================================ */
type BiRegionFilter = 'All' | 'North America' | 'Europe' | 'APAC';
type BiGroupAxis = 'quarter' | 'product';

interface BiFactRow {
  region: Exclude<BiRegionFilter, 'All'>;
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  product: 'Cloud AI' | 'Analytics Suite' | 'Edge Hardware';
  revenueK: number;
  costK: number;
  customers: number;
}

const BI_SAMPLE_FACTS: BiFactRow[] = [
  { region: 'North America', quarter: 'Q1', product: 'Cloud AI', revenueK: 820, costK: 230, customers: 145 },
  { region: 'North America', quarter: 'Q2', product: 'Cloud AI', revenueK: 960, costK: 265, customers: 168 },
  { region: 'North America', quarter: 'Q3', product: 'Cloud AI', revenueK: 1120, costK: 300, customers: 194 },
  { region: 'North America', quarter: 'Q4', product: 'Cloud AI', revenueK: 1340, costK: 350, customers: 228 },
  { region: 'North America', quarter: 'Q1', product: 'Analytics Suite', revenueK: 540, costK: 175, customers: 210 },
  { region: 'North America', quarter: 'Q4', product: 'Edge Hardware', revenueK: 610, costK: 390, customers: 96 },
  { region: 'Europe', quarter: 'Q1', product: 'Cloud AI', revenueK: 490, costK: 155, customers: 92 },
  { region: 'Europe', quarter: 'Q2', product: 'Analytics Suite', revenueK: 620, costK: 190, customers: 140 },
  { region: 'Europe', quarter: 'Q3', product: 'Cloud AI', revenueK: 710, costK: 215, customers: 126 },
  { region: 'Europe', quarter: 'Q4', product: 'Edge Hardware', revenueK: 580, costK: 420, customers: 84 },
  { region: 'APAC', quarter: 'Q1', product: 'Analytics Suite', revenueK: 380, costK: 120, customers: 112 },
  { region: 'APAC', quarter: 'Q2', product: 'Cloud AI', revenueK: 590, costK: 165, customers: 134 },
  { region: 'APAC', quarter: 'Q3', product: 'Cloud AI', revenueK: 740, costK: 195, customers: 165 },
  { region: 'APAC', quarter: 'Q4', product: 'Cloud AI', revenueK: 930, costK: 240, customers: 204 },
];

const BiOlapKpiLab: React.FC = () => {
  const [region, setRegion] = useState<BiRegionFilter>('All');
  const [groupBy, setGroupBy] = useState<BiGroupAxis>('product');
  const [showSql, setShowSql] = useState<boolean>(true);

  const filtered = useMemo(
    () => (region === 'All' ? BI_SAMPLE_FACTS : BI_SAMPLE_FACTS.filter((r) => r.region === region)),
    [region],
  );

  const totals = useMemo(() => {
    const rev = filtered.reduce((s, r) => s + r.revenueK, 0);
    const cost = filtered.reduce((s, r) => s + r.costK, 0);
    const cust = filtered.reduce((s, r) => s + r.customers, 0);
    const margin = rev > 0 ? ((rev - cost) / rev) * 100 : 0;
    return { rev, cost, profit: rev - cost, margin, cust };
  }, [filtered]);

  const buckets = useMemo(() => {
    const map = new Map<string, { label: string; rev: number; profit: number }>();
    for (const r of filtered) {
      const key = groupBy === 'quarter' ? r.quarter : r.product;
      const cur = map.get(key) ?? { label: key, rev: 0, profit: 0 };
      cur.rev += r.revenueK;
      cur.profit += r.revenueK - r.costK;
      map.set(key, cur);
    }
    const list = Array.from(map.values());
    if (groupBy === 'quarter') {
      const order = ['Q1', 'Q2', 'Q3', 'Q4'];
      list.sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
    } else {
      list.sort((a, b) => b.rev - a.rev);
    }
    return list;
  }, [filtered, groupBy]);

  const maxRev = Math.max(1, ...buckets.map((b) => b.rev));
  const sqlText = `SELECT ${groupBy === 'quarter' ? 'd.quarter' : 'p.product_line'}, SUM(f.revenue) AS rev, ROUND(100.0*SUM(f.profit)/SUM(f.revenue),1) AS margin_pct\nFROM gold.fact_sales f${
    region !== 'All' ? `\nWHERE f.region = '${region}'` : ''
  }\nGROUP BY 1 ORDER BY ${groupBy === 'quarter' ? '1 ASC' : '2 DESC'};`;

  return (
    <div className="rounded-xl border border-amber-400/25 bg-[#0D131C] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Live Lab · OLAP Slice, Drill-Down &amp; Semantic KPI Explorer
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowSql((v) => !v)}
          className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300 hover:bg-white/10"
        >
          {showSql ? 'Hide SQL' : 'Show SQL'}
        </button>
      </div>

      {/* OLAP Slice (Region) & Roll-Up / Drill-Down Axis */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {(['All', 'North America', 'Europe', 'APAC'] as BiRegionFilter[]).map((reg) => (
            <button
              key={reg}
              type="button"
              onClick={() => setRegion(reg)}
              className={`rounded-lg px-2 py-1 text-[10.5px] font-semibold transition ${
                region === reg
                  ? 'bg-amber-500/25 text-amber-100 ring-1 ring-amber-400/50'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {reg === 'All' ? 'All Regions' : reg}
            </button>
          ))}
        </div>

        <div className="flex gap-1 rounded-lg bg-[#080B12] p-0.5 text-[10.5px]">
          <button
            type="button"
            onClick={() => setGroupBy('product')}
            className={`rounded-md px-2 py-1 font-semibold transition ${
              groupBy === 'product' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Drill: Product
          </button>
          <button
            type="button"
            onClick={() => setGroupBy('quarter')}
            className={`rounded-md px-2 py-1 font-semibold transition ${
              groupBy === 'quarter' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Roll-Up: Quarter
          </button>
        </div>
      </div>

      {/* Live Governed KPI Strip */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-white/10 bg-[#080B12] px-2.5 py-2">
          <div className="font-mono text-[9.5px] uppercase text-slate-400">Net Revenue</div>
          <div className="mt-0.5 font-mono text-sm font-bold text-emerald-300">
            ${(totals.rev / 1000).toFixed(2)}M
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#080B12] px-2.5 py-2">
          <div className="font-mono text-[9.5px] uppercase text-slate-400">Gross Margin</div>
          <div className="mt-0.5 font-mono text-sm font-bold text-amber-300">
            {totals.margin.toFixed(1)}%
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#080B12] px-2.5 py-2">
          <div className="font-mono text-[9.5px] uppercase text-slate-400">Active Accounts</div>
          <div className="mt-0.5 font-mono text-sm font-bold text-cyan-300">{totals.cust}</div>
        </div>
      </div>

      {/* Clean Horizontal Bar Breakdown */}
      <div className="mt-3 space-y-2 rounded-xl border border-white/10 bg-[#080B12] p-3">
        {buckets.map((b) => {
          const marginPct = b.rev > 0 ? Math.round((b.profit / b.rev) * 100) : 0;
          return (
            <div key={b.label} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-200">{b.label}</span>
                <span className="font-mono text-[10.5px] text-slate-300">
                  ${(b.rev / 1000).toFixed(2)}M · <span className={marginPct < 45 ? 'text-rose-300' : 'text-emerald-300'}>{marginPct}% margin</span>
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(8, Math.round((b.rev / maxRev) * 100))}%`,
                    backgroundColor: marginPct < 45 ? '#f43f5e' : '#10b981',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {showSql && (
        <pre className="mt-2.5 overflow-x-auto rounded-lg border border-white/10 bg-[#070A10] p-2.5 font-mono text-[10px] leading-relaxed text-amber-200">
          {sqlText}
        </pre>
      )}

      <LiveExplainer
        text={
          region === 'Europe' && groupBy === 'product'
            ? 'Aha! Slicing to Europe and Drilling Down to Product immediately exposes why European margin dipped: Edge Hardware runs at just 28% gross margin vs. 70% for Cloud AI!'
            : `OLAP Slice (${region}) + ${groupBy === 'product' ? 'Product Drill-Down' : 'Quarterly Roll-Up'} recalculated $${(totals.rev / 1000).toFixed(2)}M across ${filtered.length} fact rows. Try slicing to "Europe" + "Drill: Product" to spot a hidden margin dip!`
        }
      />
    </div>
  );
};

export const InteractiveMiniLab: React.FC<{
  labType?: InteractiveLabType;
  node?: KnowledgeNode;
}> = ({ labType, node }) => {
  const effectiveLab = labType ?? node?.interactiveLab ?? null;
  switch (effectiveLab) {
    case 'neuron-sandbox':
      return <NeuronSandbox />;
    case 'gradient-descent':
      return <GradientDescentLab />;
    case 'attention-visualizer':
      return <AttentionVisualizerLab />;
    case 'convolution-filter':
      return <ConvolutionFilterLab />;
    case 'token-predictor':
      return <TokenPredictorLab />;
    case 'ip-color-channels':
      return <ColorChannelsLab />;
    case 'ip-histogram-contrast':
      return <HistogramContrastLab />;
    case 'ip-spatial-kernel':
      return <SpatialKernelLab />;
    case 'ip-morphology':
      return <MorphologyGridLab />;
    case 'gpu-parallel-lab':
      return <GpuParallelismLab />;
    case 'audio-spectrogram-lab':
      return <AudioSpectrogramLab />;
    case 'xr-stereo-lab':
      return <XrStereoFoveatedLab />;
    case 'dsa-sorting-lab':
      return <DsaSortingLab />;
    case 'bi-kpi-olap-lab':
      return <BiOlapKpiLab />;
    default:
      return node ? <UniversalConceptWalkthrough node={node} /> : null;
  }
};
