import React, { useEffect, useRef, useState } from 'react';
import { Info, RotateCcw, Sliders } from 'lucide-react';

const SCENE_W = 160;
const SCENE_H = 100;

/**
 * Generates a crisp, vibrant deterministic RGB sample image (twilight sky, golden sun,
 * layered mountains, red-roofed cabin & bright window) so real pixel processing is immediately clear.
 */
function buildSampleSceneData(): Uint8ClampedArray {
  const data = new Uint8ClampedArray(SCENE_W * SCENE_H * 4);
  for (let y = 0; y < SCENE_H; y++) {
    for (let x = 0; x < SCENE_W; x++) {
      const i = (y * SCENE_W + x) * 4;
      // Twilight gradient sky
      let r = 28 + Math.round((y / SCENE_H) * 58);
      let g = 52 + Math.round((y / SCENE_H) * 76);
      let b = 128 + Math.round(((SCENE_H - y) / SCENE_H) * 84);

      // Bright golden sun at (122, 26)
      const dSun = Math.hypot(x - 122, y - 26);
      if (dSun < 14) {
        r = 252;
        g = 214;
        b = 92;
      } else if (dSun < 24) {
        const glow = 1 - (dSun - 14) / 10;
        r = Math.min(255, r + Math.round(glow * 120));
        g = Math.min(255, g + Math.round(glow * 90));
      }

      // Distant mountain ridge
      const ridge1 = 56 + Math.sin(x * 0.055) * 14 + Math.cos(x * 0.11) * 7;
      if (y > ridge1) {
        r = 46;
        g = 86;
        b = 78;
      }

      // Foreground hillside
      const ridge2 = 72 + Math.sin(x * 0.04 + 1.4) * 9;
      if (y > ridge2) {
        r = 42;
        g = 128;
        b = 68;
      }

      // Red-roofed house (high-contrast crisp edges great for Sobel & Sharpen!)
      if (x >= 34 && x <= 74 && y >= 54 && y <= 84) {
        r = 228;
        g = 220;
        b = 205;
        // Glowing warm window
        if (x >= 46 && x <= 62 && y >= 63 && y <= 75) {
          r = 248;
          g = 196;
          b = 66;
        }
      }
      // Red triangular roof
      if (y >= 38 && y < 54) {
        const halfW = ((y - 38) / 16) * 24;
        if (Math.abs(x - 54) <= halfW) {
          r = 208;
          g = 58;
          b = 54;
        }
      }

      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
  return data;
}

const BASE_SCENE = buildSampleSceneData();

const LabExplainer: React.FC<{ text: string }> = ({ text }) => (
  <div className="mt-3 rounded-lg border border-amber-200/15 bg-[#090C12] px-3 py-2.5">
    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
      <Info className="h-3 w-3 shrink-0" />
      <span>What is happening to the pixels</span>
    </div>
    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-300">{text}</p>
  </div>
);

/* =========================================================================
   1. LIVE RGB / GRAYSCALE COLOR CHANNELS LAB
   ========================================================================= */
export const ColorChannelsLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<'rgb' | 'r' | 'g' | 'b' | 'gray'>('rgb');
  const [rGain, setRGain] = useState(1);
  const [gGain, setGGain] = useState(1);
  const [bGain, setBGain] = useState(1);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const out = ctx.createImageData(SCENE_W, SCENE_H);
    for (let i = 0; i < BASE_SCENE.length; i += 4) {
      const r = BASE_SCENE[i];
      const g = BASE_SCENE[i + 1];
      const b = BASE_SCENE[i + 2];

      if (mode === 'gray') {
        const y = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
        out.data[i] = y;
        out.data[i + 1] = y;
        out.data[i + 2] = y;
      } else if (mode === 'r') {
        out.data[i] = r;
        out.data[i + 1] = 0;
        out.data[i + 2] = 0;
      } else if (mode === 'g') {
        out.data[i] = 0;
        out.data[i + 1] = g;
        out.data[i + 2] = 0;
      } else if (mode === 'b') {
        out.data[i] = 0;
        out.data[i + 1] = 0;
        out.data[i + 2] = b;
      } else {
        out.data[i] = Math.min(255, Math.round(r * rGain));
        out.data[i + 1] = Math.min(255, Math.round(g * gGain));
        out.data[i + 2] = Math.min(255, Math.round(b * bGain));
      }
      out.data[i + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
  }, [mode, rGain, gGain, bGain]);

  const explanation =
    mode === 'gray'
      ? 'Converted 3 color numbers per pixel into 1 luminance number using Y = 0.299R + 0.587G + 0.114B. Notice the green grass & golden sun stay bright while deep blue sky darkens—matching real human eye sensitivity!'
      : mode === 'r'
        ? 'Isolating ONLY the Red channel (G=0, B=0): the red cabin roof and golden sun glow brightly while the blue sky drops near black.'
        : mode === 'g'
          ? 'Isolating ONLY the Green channel: the hillside grass and yellow sun carry strong green values, while the red roof appears dark.'
          : mode === 'b'
            ? 'Isolating ONLY the Blue channel: the twilight sky lights up bright blue while the yellow sun and red roof fade out.'
            : `Blending R×${rGain.toFixed(1)}, G×${gGain.toFixed(1)}, B×${bGain.toFixed(1)} across all ${(SCENE_W * SCENE_H).toLocaleString()} pixels. Every single pixel is just three 0–255 integers stacked together!`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-sky-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
            Interactive Pixel Lab · Color Channels
          </span>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-900 p-0.5 text-[10px]">
          {(
            [
              { id: 'rgb', label: 'RGB' },
              { id: 'r', label: 'Red' },
              { id: 'g', label: 'Green' },
              { id: 'b', label: 'Blue' },
              { id: 'gray', label: 'Grayscale' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded px-2 py-0.5 font-semibold transition ${
                mode === m.id ? 'bg-slate-200 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
        <canvas
          ref={canvasRef}
          width={SCENE_W}
          height={SCENE_H}
          className="h-28 w-full rounded-lg border border-white/10 object-cover [image-rendering:pixelated]"
        />
        <div className="space-y-2 rounded-lg bg-slate-900/70 p-2.5 text-[11px]">
          <div>
            <div className="flex justify-between">
              <span className="text-rose-300">Red Gain</span>
              <span className="font-mono text-slate-300">{Math.round(rGain * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1.5}
              step={0.1}
              value={rGain}
              onChange={(e) => {
                setMode('rgb');
                setRGain(parseFloat(e.target.value));
              }}
              className="atlas-slider mt-0.5 w-full"
            />
          </div>
          <div>
            <div className="flex justify-between">
              <span className="text-emerald-300">Green Gain</span>
              <span className="font-mono text-slate-300">{Math.round(gGain * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1.5}
              step={0.1}
              value={gGain}
              onChange={(e) => {
                setMode('rgb');
                setGGain(parseFloat(e.target.value));
              }}
              className="atlas-slider mt-0.5 w-full"
            />
          </div>
          <div>
            <div className="flex justify-between">
              <span className="text-sky-300">Blue Gain</span>
              <span className="font-mono text-slate-300">{Math.round(bGain * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1.5}
              step={0.1}
              value={bGain}
              onChange={(e) => {
                setMode('rgb');
                setBGain(parseFloat(e.target.value));
              }}
              className="atlas-slider mt-0.5 w-full"
            />
          </div>
        </div>
      </div>

      <LabExplainer text={explanation} />
    </div>
  );
};

/* =========================================================================
   2. LIVE HISTOGRAM, CONTRAST & BINARY THRESHOLD LAB
   ========================================================================= */
export const HistogramContrastLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(1.0);
  const [useThreshold, setUseThreshold] = useState(false);
  const [threshold, setThreshold] = useState(118);
  const [bins, setBins] = useState<number[]>(Array(16).fill(0));

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const out = ctx.createImageData(SCENE_W, SCENE_H);
    const nextBins = Array(16).fill(0);

    for (let i = 0; i < BASE_SCENE.length; i += 4) {
      const gray = 0.299 * BASE_SCENE[i] + 0.587 * BASE_SCENE[i + 1] + 0.114 * BASE_SCENE[i + 2];
      const adj = Math.max(0, Math.min(255, Math.round((gray - 128) * contrast + 128 + brightness)));
      const binIdx = Math.min(15, Math.floor(adj / 16));
      nextBins[binIdx]++;

      const finalVal = useThreshold ? (adj >= threshold ? 255 : 0) : adj;
      out.data[i] = finalVal;
      out.data[i + 1] = finalVal;
      out.data[i + 2] = finalVal;
      out.data[i + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
    setBins(nextBins);
  }, [brightness, contrast, useThreshold, threshold]);

  const maxBin = Math.max(1, ...bins);

  const explanation = useThreshold
    ? `Binary Thresholding at T = ${threshold}: every pixel brighter than ${threshold} snaps to pure white (255) and darker pixels snap to black (0). Notice the red cutoff line splitting the histogram into foreground objects vs. background!`
    : contrast > 1.35
      ? `High Contrast (${contrast.toFixed(1)}×) stretches the histogram outward toward 0 (blacks) and 255 (whites), making edges pop—at the risk of clipping extreme highlights.`
      : brightness < -25
        ? `Lowering Brightness (${brightness}) shifts the entire histogram left toward 0 (underexposed shadow crushing).`
        : `Each bar counts how many pixels fall into that brightness range (0 = pitch black on left, 255 = pure white on right). Toggle "Threshold Mask" to test binary segmentation!`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Interactive Pixel Lab · Histogram & Threshold
          </span>
        </div>
        <button
          type="button"
          onClick={() => setUseThreshold((v) => !v)}
          className={`rounded-md px-2.5 py-1 text-[10.5px] font-bold transition ${
            useThreshold ? 'bg-rose-600 text-white' : 'bg-white/10 text-slate-300 hover:text-white'
          }`}
        >
          {useThreshold ? 'Threshold Mask: ON' : 'Enable Threshold Mask'}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <canvas
          ref={canvasRef}
          width={SCENE_W}
          height={SCENE_H}
          className="h-28 w-full rounded-lg border border-white/10 object-cover [image-rendering:pixelated]"
        />
        <div className="flex flex-col justify-between rounded-lg bg-[#090C12] p-2.5 ring-1 ring-white/5">
          <div className="flex justify-between font-mono text-[9.5px] text-slate-400">
            <span>0 (Dark)</span>
            <span>Live Intensity Histogram</span>
            <span>255 (Bright)</span>
          </div>
          <div className="relative mt-1.5 flex h-16 items-end gap-0.5">
            {bins.map((cnt, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-sm bg-sky-400/75 transition-all duration-150"
                style={{ height: `${Math.max(4, Math.round((cnt / maxBin) * 100))}%` }}
              />
            ))}
            {useThreshold && (
              <div
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-rose-500 shadow-[0_0_8px_#e05252]"
                style={{ left: `${(threshold / 255) * 100}%` }}
              />
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {useThreshold ? (
          <div className="sm:col-span-2">
            <div className="flex justify-between text-[11px]">
              <span className="text-rose-300">Binary Cutoff Threshold (T)</span>
              <span className="font-mono text-amber-200">{threshold} / 255</span>
            </div>
            <input
              type="range"
              min={15}
              max={240}
              step={1}
              value={threshold}
              onChange={(e) => setThreshold(parseInt(e.target.value, 10))}
              className="atlas-slider mt-1 w-full"
            />
          </div>
        ) : (
          <>
            <div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-300">Brightness</span>
                <span className="font-mono text-amber-200">{brightness > 0 ? `+${brightness}` : brightness}</span>
              </div>
              <input
                type="range"
                min={-75}
                max={75}
                step={5}
                value={brightness}
                onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
                className="atlas-slider mt-1 w-full"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-300">Contrast</span>
                <span className="font-mono text-amber-200">{contrast.toFixed(1)}×</span>
              </div>
              <input
                type="range"
                min={0.4}
                max={2.2}
                step={0.1}
                value={contrast}
                onChange={(e) => setContrast(parseFloat(e.target.value))}
                className="atlas-slider mt-1 w-full"
              />
            </div>
          </>
        )}
      </div>

      <LabExplainer text={explanation} />
    </div>
  );
};

/* =========================================================================
   3. REAL-IMAGE 2D SPATIAL CONVOLUTION KERNEL LAB
   ========================================================================= */
type KernelPreset = 'identity' | 'blur' | 'sharpen' | 'sobel' | 'emboss';

const KERNEL_SPECS: Record<
  KernelPreset,
  { label: string; matrix: number[][]; divisor: number; explain: string }
> = {
  identity: {
    label: 'Original',
    matrix: [
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ],
    divisor: 1,
    explain: 'The Identity kernel puts 1 on the center pixel and 0 on all 8 neighbors—passing the image through untouched.',
  },
  blur: {
    label: 'Gaussian Blur',
    matrix: [
      [1, 2, 1],
      [2, 4, 2],
      [1, 2, 1],
    ],
    divisor: 16,
    explain: 'Each pixel becomes a weighted average of itself (4/16) and its 8 neighbors (sum = 16/16). High-frequency pixel noise cancels out while smooth shapes remain!',
  },
  sharpen: {
    label: 'Sharpen',
    matrix: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
    divisor: 1,
    explain: 'Boosts the center pixel (×5) while subtracting its 4 direct neighbors (−1 each). Flat areas stay unchanged (5 − 4 = 1), while edges along the cabin roof and mountains get crisp contrast!',
  },
  sobel: {
    label: 'Sobel Edges',
    matrix: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
    divisor: 1,
    explain: 'Runs both horizontal Gx (shown) and vertical Gy Sobel kernels and computes √(Gx² + Gy²). Flat sky and grass drop to pure black (0) while sharp boundaries around the sun, roof, window, and ridges glow bright white!',
  },
  emboss: {
    label: 'Emboss',
    matrix: [
      [-2, -1, 0],
      [-1, 1, 1],
      [0, 1, 2],
    ],
    divisor: 1,
    explain: 'Asymmetric diagonal weights subtract top-left pixels and add bottom-right pixels, creating a directional 3D carved relief effect along diagonal edges.',
  },
};

export const SpatialKernelLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [preset, setPreset] = useState<KernelPreset>('sobel');

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const out = ctx.createImageData(SCENE_W, SCENE_H);
    const spec = KERNEL_SPECS[preset];

    const getRGB = (x: number, y: number, ch: number) => {
      const cx = Math.max(0, Math.min(SCENE_W - 1, x));
      const cy = Math.max(0, Math.min(SCENE_H - 1, y));
      return BASE_SCENE[(cy * SCENE_W + cx) * 4 + ch];
    };

    const getGray = (x: number, y: number) =>
      0.299 * getRGB(x, y, 0) + 0.587 * getRGB(x, y, 1) + 0.114 * getRGB(x, y, 2);

    for (let y = 0; y < SCENE_H; y++) {
      for (let x = 0; x < SCENE_W; x++) {
        const idx = (y * SCENE_W + x) * 4;
        if (preset === 'sobel') {
          const gx =
            -getGray(x - 1, y - 1) +
            getGray(x + 1, y - 1) -
            2 * getGray(x - 1, y) +
            2 * getGray(x + 1, y) -
            getGray(x - 1, y + 1) +
            getGray(x + 1, y + 1);
          const gy =
            -getGray(x - 1, y - 1) -
            2 * getGray(x, y - 1) -
            getGray(x + 1, y - 1) +
            getGray(x - 1, y + 1) +
            2 * getGray(x, y + 1) +
            getGray(x + 1, y + 1);
          const mag = Math.min(255, Math.round(Math.hypot(gx, gy) * 0.9));
          out.data[idx] = mag;
          out.data[idx + 1] = mag;
          out.data[idx + 2] = mag;
        } else {
          for (let ch = 0; ch < 3; ch++) {
            let acc = 0;
            for (let ky = -1; ky <= 1; ky++) {
              for (let kx = -1; kx <= 1; kx++) {
                acc += getRGB(x + kx, y + ky, ch) * spec.matrix[ky + 1][kx + 1];
              }
            }
            const val = preset === 'emboss' ? acc / spec.divisor + 110 : acc / spec.divisor;
            out.data[idx + ch] = Math.max(0, Math.min(255, Math.round(val)));
          }
        }
        out.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(out, 0, 0);
  }, [preset]);

  const spec = KERNEL_SPECS[preset];

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Interactive Pixel Lab · 3×3 Spatial Kernel
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1">
        {(Object.keys(KERNEL_SPECS) as KernelPreset[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setPreset(k)}
            className={`rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition ${
              preset === k
                ? 'bg-slate-100 text-slate-950'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {KERNEL_SPECS[k].label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row">
        <canvas
          ref={canvasRef}
          width={SCENE_W}
          height={SCENE_H}
          className="h-28 w-full flex-1 rounded-lg border border-white/10 object-cover [image-rendering:pixelated]"
        />
        <div className="shrink-0 rounded-lg border border-white/10 bg-[#090C12] p-2.5 text-center">
          <div className="mb-1.5 font-mono text-[9.5px] text-slate-400">
            3×3 Kernel {spec.divisor > 1 ? `(÷ ${spec.divisor})` : ''}
          </div>
          <div className="grid grid-cols-3 gap-1">
            {spec.matrix.flat().map((v, idx) => (
              <div
                key={idx}
                className={`flex h-7 w-7 items-center justify-center rounded font-mono text-[11px] font-bold ${
                  v > 0
                    ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-500/35'
                    : v < 0
                      ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-500/35'
                      : 'bg-slate-800/80 text-slate-500'
                }`}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>

      <LabExplainer text={spec.explain} />
    </div>
  );
};

/* =========================================================================
   4. INTERACTIVE MORPHOLOGY LAB (Erosion, Dilation, Opening, Closing)
   ========================================================================= */
const INITIAL_MORPH_GRID: number[][] = [
  [0, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 1],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 0, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
];

// 3×3 Cross (+) structuring element: preserves thick shapes cleanly while erasing 1px noise & sealing 1px pinholes
const CROSS_OFFSETS: [number, number][] = [
  [0, 0],
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

function applyErode(g: number[][]): number[][] {
  return g.map((row, r) =>
    row.map((_, c) => {
      for (const [dr, dc] of CROSS_OFFSETS) {
        if ((g[r + dr]?.[c + dc] ?? 0) === 0) return 0;
      }
      return 1;
    }),
  );
}

function applyDilate(g: number[][]): number[][] {
  return g.map((row, r) =>
    row.map((_, c) => {
      for (const [dr, dc] of CROSS_OFFSETS) {
        if ((g[r + dr]?.[c + dc] ?? 0) === 1) return 1;
      }
      return 0;
    }),
  );
}

export const MorphologyGridLab: React.FC = () => {
  const [grid, setGrid] = useState<number[][]>(() => INITIAL_MORPH_GRID.map((r) => [...r]));
  const [lastOp, setLastOp] = useState<string>(
    'Initial noisy mask: notice the 3 stray white noise dots outside and the 1 dark pinhole inside the square! Try "Open" or "Close" (or click cells to edit).',
  );

  const toggleCell = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? (v ? 0 : 1) : v))),
    );
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0E131D] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-teal-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
            Interactive Pixel Lab · Binary Morphology
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setGrid(INITIAL_MORPH_GRID.map((r) => [...r]));
            setLastOp('Reset to initial binary mask with 3 stray noise specks and 1 interior pinhole.');
          }}
          className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 text-[10px] text-slate-300 hover:bg-white/10"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
        <div className="grid grid-cols-9 gap-1 rounded-lg bg-[#090C12] p-2 ring-1 ring-white/10">
          {grid.map((row, r) =>
            row.map((val, c) => (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => toggleCell(r, c)}
                className={`h-5 w-5 rounded-[3px] transition ${
                  val ? 'bg-amber-300 hover:bg-amber-200' : 'bg-slate-800 hover:bg-slate-700'
                }`}
                aria-label={`Toggle pixel ${r},${c}`}
              />
            )),
          )}
        </div>

        <div className="grid w-full flex-1 grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setGrid((g) => applyErode(g));
              setLastOp('Erosion (A ⊖ B): A pixel stays white ONLY if its entire 3×3 neighborhood is white—instantly erasing isolated white noise dots while shrinking borders by 1 pixel.');
            }}
            className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
          >
            Erode (Shrink)
          </button>
          <button
            type="button"
            onClick={() => {
              setGrid((g) => applyDilate(g));
              setLastOp('Dilation (A ⊕ B): Any pixel touching at least one white neighbor turns white—sealing dark pinholes and expanding object boundaries outward by 1 pixel.');
            }}
            className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
          >
            Dilate (Grow)
          </button>
          <button
            type="button"
            onClick={() => {
              setGrid((g) => applyDilate(applyErode(g)));
              setLastOp('Opening = Erode → Dilate: Erosion wipes out the stray white noise specks first, then Dilation restores the main square back to its original size without bringing the specks back!');
            }}
            className="rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
          >
            Open (Denoise)
          </button>
          <button
            type="button"
            onClick={() => {
              setGrid((g) => applyErode(applyDilate(g)));
              setLastOp('Closing = Dilate → Erode: Dilation fills the dark interior pinhole first, then Erosion trims the outer border back to its original size—leaving a solid filled mask!');
            }}
            className="rounded-lg border border-sky-500/35 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500/25"
          >
            Close (Fill Holes)
          </button>
        </div>
      </div>

      <LabExplainer text={lastOp} />
    </div>
  );
};
