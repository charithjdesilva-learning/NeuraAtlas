import React from 'react';
import { KnowledgeNode } from '../../types/knowledge';

/**
 * Renders a bespoke, cinema-graded visual exhibit plate tailored uniquely to each
 * Image Processing and AI concept—eliminating repeated stock photos and turning
 * the Image Processing corkboard into a rich wall of visual darkroom prints & Polaroids.
 */
export const ExhibitVisualPlate: React.FC<{ node: KnowledgeNode; isLocked?: boolean }> = ({
  node,
  isLocked = false,
}) => {
  const id = node.id;

  const renderGraphic = () => {
    // ==================== VR, AR & SPATIAL COMPUTING EXHIBITS ====================
    if (id === 'xr-virtuality-continuum') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#091119" />
          <text x="12" y="15" fill="#22d3ee" fontSize="7.5" fontFamily="monospace">MILGRAM VIRTUALITY CONTINUUM</text>
          <defs>
            <linearGradient id="xr-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <rect x="16" y="48" width="188" height="14" rx="7" fill="url(#xr-grad)" opacity="0.88" />
          {[
            { x: 26, label: 'REAL', sub: '0%' },
            { x: 78, label: 'AR', sub: 'Overlay' },
            { x: 132, label: 'MR', sub: 'Blended' },
            { x: 186, label: 'VR', sub: '100%' },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy="55" r="5" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
              <text x={pt.x} y="38" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="bold" fontFamily="monospace">{pt.label}</text>
              <text x={pt.x} y="78" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="monospace">{pt.sub}</text>
            </g>
          ))}
          <text x="12" y="110" fill="#67e8f9" fontSize="7" fontFamily="monospace">REALITY → GLASSES → PASSTHROUGH → VR</text>
        </svg>
      );
    }

    if (id === 'xr-stereoscopy-optics') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b101b" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">BINOCULAR STEREO · IPD 63mm</text>
          {/* Left & Right eye pancake lenses converging on 3D cube */}
          <circle cx="64" cy="84" r="15" fill="#0c4a6e" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.6" />
          <circle cx="156" cy="84" r="15" fill="#4c1d95" fillOpacity="0.6" stroke="#a78bfa" strokeWidth="1.6" />
          <text x="58" y="87" fill="#e0f2fe" fontSize="8" fontFamily="monospace">L</text>
          <text x="152" y="87" fill="#ede9fe" fontSize="8" fontFamily="monospace">R</text>
          {/* Sight lines converging on 3D object */}
          <line x1="64" y1="69" x2="110" y2="34" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="156" y1="69" x2="110" y2="34" stroke="#a78bfa" strokeWidth="1.4" strokeDasharray="3 2" />
          <rect x="99" y="23" width="22" height="22" rx="3" fill="#f59e0b" fillOpacity="0.85" stroke="#fef3c7" strokeWidth="1.2" />
          <text x="12" y="113" fill="#bae6fd" fontSize="7" fontFamily="monospace">DISPARITY d = f·B / Z · PANCAKE OPTICS</text>
        </svg>
      );
    }

    if (id === 'xr-6dof-tracking-imu') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c1218" />
          <text x="12" y="15" fill="#34d399" fontSize="7.5" fontFamily="monospace">6-DoF POSE · SE(3) + 1000Hz IMU</text>
          {/* 3D XYZ axes + pitch/yaw/roll curved rings */}
          <g transform="translate(110, 62)">
            <ellipse rx="46" ry="14" fill="none" stroke="#38bdf8" strokeWidth="1.3" strokeOpacity="0.7" />
            <ellipse rx="18" ry="38" fill="none" stroke="#f472b6" strokeWidth="1.3" strokeOpacity="0.7" />
            <line x1="0" y1="0" x2="54" y2="0" stroke="#ef4444" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="-38" stroke="#22c55e" strokeWidth="2" />
            <line x1="0" y1="0" x2="-34" y2="24" stroke="#3b82f6" strokeWidth="2" />
            <circle r="6" fill="#fbbf24" />
            <text x="56" y="4" fill="#fca5a5" fontSize="8" fontFamily="monospace">X</text>
            <text x="-4" y="-42" fill="#86efac" fontSize="8" fontFamily="monospace">Y</text>
            <text x="-46" y="30" fill="#93c5fd" fontSize="8" fontFamily="monospace">Z</text>
          </g>
          <text x="12" y="113" fill="#a7f3d0" fontSize="7" fontFamily="monospace">PITCH·YAW·ROLL + X·Y·Z SENSOR FUSION</text>
        </svg>
      );
    }

    if (id === 'xr-visual-slam') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#091018" />
          <text x="12" y="15" fill="#22d3ee" fontSize="7.5" fontFamily="monospace">VISUAL SLAM · 3D POINT CLOUD</text>
          {/* Camera frustum trajectory loop + mapped 3D keypoints */}
          <path d="M 32 76 C 48 34, 152 30, 178 66 C 188 86, 62 96, 36 78" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="4 2" />
          {[
            [42, 34], [74, 28], [112, 30], [148, 34], [186, 46],
            [56, 60], [96, 56], [134, 64], [164, 84], [88, 88], [124, 92],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3 : 2} fill={i % 2 === 0 ? '#22d3ee' : '#34d399'} />
          ))}
          {/* Active camera frustum */}
          <polygon points="104,54 128,42 128,66" fill="#f472b6" fillOpacity="0.45" stroke="#f472b6" strokeWidth="1.4" />
          <text x="12" y="112" fill="#67e8f9" fontSize="7" fontFamily="monospace">KEYPOINTS + BUNDLE ADJ + LOOP CLOSURE</text>
        </svg>
      );
    }

    if (id === 'xr-depth-occlusion') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b0f19" />
          <text x="12" y="15" fill="#a78bfa" fontSize="7.5" fontFamily="monospace">LiDAR DEPTH · Z-BUFFER OCCLUSION</text>
          {/* Virtual glowing sphere partially OCCLUDED behind real sofa silhouette */}
          <circle cx="116" cy="54" r="24" fill="#06b6d4" fillOpacity="0.85" stroke="#cffafe" strokeWidth="1.4" />
          {/* Foreground real sofa blocking bottom-left of sphere */}
          <path d="M 24 94 L 24 62 Q 24 54, 34 54 L 116 54 Q 124 54, 124 62 L 124 94 Z" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="38" y="78" fill="#fde68a" fontSize="8" fontFamily="monospace">REAL SOFA</text>
          <text x="144" y="48" fill="#67e8f9" fontSize="7" fontFamily="monospace">Z_virt</text>
          <text x="12" y="112" fill="#ddd6fe" fontSize="7" fontFamily="monospace">ToF Z = c·Δt / 2 · REAL BLOCKS VIRTUAL</text>
        </svg>
      );
    }

    if (id === 'xr-rendering-latency') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#110d17" />
          <text x="12" y="15" fill="#fb7185" fontSize="7.5" fontFamily="monospace">MOTION-TO-PHOTON &lt; 20 ms</text>
          {/* Pipeline bars: IMU -> GPU -> Timewarp -> OLED */}
          {[
            { x: 14, w: 28, label: 'IMU', ms: '1ms', fill: '#38bdf8' },
            { x: 46, w: 68, label: 'GPU 90Hz', ms: '9ms', fill: '#10b981' },
            { x: 118, w: 38, label: 'ATW', ms: '1ms', fill: '#f59e0b' },
            { x: 160, w: 44, label: 'OLED', ms: '2ms', fill: '#f472b6' },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y="36" width={b.w} height="34" rx="3" fill={b.fill} fillOpacity="0.32" stroke={b.fill} strokeWidth="1.3" />
              <text x={b.x + b.w / 2} y="51" textAnchor="middle" fill="#f8fafc" fontSize="7.2" fontWeight="bold" fontFamily="monospace">{b.label}</text>
              <text x={b.x + b.w / 2} y="63" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">{b.ms}</text>
            </g>
          ))}
          {/* 20ms safe threshold line */}
          <line x1="14" y1="84" x2="204" y2="84" stroke="#34d399" strokeWidth="2" />
          <text x="14" y="96" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">TOTAL ~13 ms ✓ ZERO SICKNESS</text>
          <text x="12" y="113" fill="#fda4af" fontSize="7" fontFamily="monospace">ASYNCHRONOUS TIMEWARP + OPTICAL FLOW</text>
        </svg>
      );
    }

    if (id === 'xr-foveated-rendering') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0a0f18" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">EYE-TRACKED FOVEATED SHADING</text>
          {/* Coarse outer periphery grid */}
          <rect x="14" y="24" width="192" height="72" rx="4" fill="#1e293b" stroke="#475569" />
          {/* Concentric foveal target rings */}
          <circle cx="126" cy="58" r="36" fill="#0ea5e9" fillOpacity="0.18" stroke="#38bdf8" strokeDasharray="3 2" />
          <circle cx="126" cy="58" r="20" fill="#10b981" fillOpacity="0.28" stroke="#34d399" strokeWidth="1.4" />
          <circle cx="126" cy="58" r="8" fill="#fbbf24" fillOpacity="0.88" stroke="#fef3c7" strokeWidth="1.2" />
          <text x="22" y="42" fill="#94a3b8" fontSize="7" fontFamily="monospace">15% RES</text>
          <text x="148" y="42" fill="#6ee7b7" fontSize="7" fontFamily="monospace">100% 5°</text>
          <text x="12" y="112" fill="#fde68a" fontSize="7" fontFamily="monospace">~70% FEWER PIXELS · 3.5× GPU BOOST</text>
        </svg>
      );
    }

    if (id === 'xr-hand-body-tracking') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c111a" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">21-JOINT 3D HAND + EYE GAZE</text>
          {/* Minimal glowing 3D hand skeleton pinching */}
          <g stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round">
            <line x1="90" y1="90" x2="72" y2="62" />
            <line x1="72" y1="62" x2="96" y2="44" />
            <line x1="90" y1="90" x2="98" y2="54" />
            <line x1="98" y1="54" x2="100" y2="42" />
            <line x1="90" y1="90" x2="114" y2="50" />
            <line x1="114" y1="50" x2="122" y2="30" />
            <line x1="90" y1="90" x2="130" y2="58" />
            <line x1="90" y1="90" x2="142" y2="70" />
          </g>
          {/* Glowing pinch spark between thumb and index */}
          <circle cx="98" cy="43" r="6" fill="#fbbf24" fillOpacity="0.85" />
          <circle cx="90" cy="90" r="3.5" fill="#f472b6" />
          <text x="12" y="112" fill="#bae6fd" fontSize="7" fontFamily="monospace">IR STEREO CNN · ZERO-FATIGUE PINCH</text>
        </svg>
      );
    }

    if (id === 'xr-spatial-audio-hrtf') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#100b18" />
          <text x="12" y="15" fill="#f472b6" fontSize="7.5" fontFamily="monospace">3D BINAURAL HRTF ACOUSTICS</text>
          {/* Top-down listener head + 3D floating sound source ripples */}
          <circle cx="92" cy="64" r="16" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
          <polygon points="92,42 86,50 98,50" fill="#38bdf8" />
          {/* Sound source rear-right */}
          <circle cx="164" cy="42" r="5" fill="#fbbf24" />
          <circle cx="164" cy="42" r="14" fill="none" stroke="#f472b6" strokeWidth="1.3" strokeOpacity="0.75" />
          <circle cx="164" cy="42" r="24" fill="none" stroke="#f472b6" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="164" y1="42" x2="108" y2="62" stroke="#34d399" strokeWidth="1.3" strokeDasharray="3 2" />
          <text x="12" y="112" fill="#fbcfe8" fontSize="7" fontFamily="monospace">ITD · ILD · PINNA CONVOLUTION (360°)</text>
        </svg>
      );
    }

    if (id === 'xr-passthrough-optics') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b111a" />
          <text x="12" y="15" fill="#67e8f9" fontSize="7.5" fontFamily="monospace">PASSTHROUGH vs. WAVEGUIDE GLASS</text>
          {/* Left: VST Camera Passthrough */}
          <rect x="14" y="26" width="88" height="64" rx="4" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.3" />
          <text x="22" y="42" fill="#c7d2fe" fontSize="7.5" fontWeight="bold" fontFamily="monospace">VIDEO VST</text>
          <text x="22" y="56" fill="#94a3b8" fontSize="6.8" fontFamily="monospace">12 ms R1 Cam</text>
          <text x="22" y="69" fill="#34d399" fontSize="6.8" fontFamily="monospace">✓ Opaque MR/VR</text>
          {/* Right: OST Waveguide bounce ray */}
          <rect x="118" y="26" width="88" height="64" rx="4" fill="#082f49" stroke="#22d3ee" strokeWidth="1.3" />
          <text x="126" y="42" fill="#cffafe" fontSize="7.5" fontWeight="bold" fontFamily="monospace">WAVEGUIDE</text>
          <path d="M 124 72 L 142 54 L 160 72 L 178 54 L 196 72" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="126" y="84" fill="#67e8f9" fontSize="6.8" fontFamily="monospace">Light AR Glass</text>
          <text x="12" y="112" fill="#cbd5e1" fontSize="7" fontFamily="monospace">OCCLUSION POWER vs. ALL-DAY GLASSES</text>
        </svg>
      );
    }

    if (id === 'xr-neural-3d-worlds') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0f0b19" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">3D GAUSSIAN SPLATTING · 100 FPS</text>
          {/* Soft translucent glowing anisotropic 3D Gaussian ellipsoids */}
          <g style={{ mixBlendMode: 'screen' }}>
            <ellipse cx="76" cy="60" rx="34" ry="18" transform="rotate(-18 76 60)" fill="#38bdf8" fillOpacity="0.55" />
            <ellipse cx="118" cy="52" rx="36" ry="16" transform="rotate(24 118 52)" fill="#ec4899" fillOpacity="0.55" />
            <ellipse cx="146" cy="68" rx="28" ry="14" transform="rotate(-12 146 68)" fill="#fbbf24" fillOpacity="0.6" />
            <ellipse cx="102" cy="72" rx="26" ry="12" transform="rotate(8 102 72)" fill="#34d399" fillOpacity="0.55" />
          </g>
          <text x="12" y="112" fill="#fde68a" fontSize="7" fontFamily="monospace">PHOTOS → CUDA SPLATS → VR WALKTHROUGH</text>
        </svg>
      );
    }

    if (id === 'xr-spatial-ai-agents') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0a1219" />
          <text x="12" y="15" fill="#34d399" fontSize="7.5" fontFamily="monospace">EMBODIED SPATIAL AI COPILOT</text>
          {/* AR glasses frame overlaying 3D holographic callout */}
          <rect x="20" y="34" width="76" height="44" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.8" />
          <rect x="124" y="34" width="76" height="44" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.8" />
          <path d="M 96 52 Q 110 44, 124 52" fill="none" stroke="#22d3ee" strokeWidth="2" />
          {/* Holographic target box inside lenses */}
          <rect x="38" y="46" width="38" height="20" rx="3" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeDasharray="3 2" />
          <text x="43" y="59" fill="#a7f3d0" fontSize="6.8" fontFamily="monospace">TURN 90°</text>
          <circle cx="162" cy="56" r="10" fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" />
          <text x="12" y="112" fill="#6ee7b7" fontSize="7" fontFamily="monospace">SLAM + AUDIO + VLM + 3D AR OVERLAYS</text>
        </svg>
      );
    }

    // ==================== VIDEO, ANIMATION, NLP & AUDIO EXHIBITS ====================
    if (id === 'vid-frames-codecs') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111a" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">I-FRAME + P/B MOTION VECTORS</text>
          {/* Filmstrip frames across time t */}
          {[
            { label: 'I', color: '#f59e0b', fill: '#78350f' },
            { label: 'P', color: '#38bdf8', fill: '#0c4a6e' },
            { label: 'B', color: '#a78bfa', fill: '#3b0764' },
            { label: 'P', color: '#38bdf8', fill: '#0c4a6e' },
          ].map((f, i) => (
            <g key={i} transform={`translate(${14 + i * 50}, 26)`}>
              <rect width="42" height="58" rx="3" fill={f.fill} fillOpacity="0.6" stroke={f.color} strokeWidth="1.4" />
              <text x="16" y="42" fill="#f8fafc" fontSize="14" fontWeight="bold" fontFamily="monospace">{f.label}</text>
              {i < 3 && <path d="M 43 29 L 50 29" stroke="#fbbf24" strokeWidth="1.8" />}
            </g>
          ))}
          <text x="12" y="108" fill="#cbd5e1" fontSize="7" fontFamily="monospace">W × H × T · 100× TEMPORAL COMPRESSION</text>
        </svg>
      );
    }

    if (id === 'vid-optical-flow') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b1019" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">DENSE PIXEL VELOCITY (u, v)</text>
          {/* Vector arrow field swirling around a moving circle */}
          <circle cx="110" cy="60" r="22" fill="#0ea5e9" fillOpacity="0.18" stroke="#38bdf8" strokeDasharray="3 3" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => {
              const x = 26 + c * 32;
              const y = 30 + r * 20;
              const inObj = Math.hypot(x - 110, y - 60) < 34;
              const dx = inObj ? 16 : 6;
              const dy = inObj ? -5 : 2;
              return (
                <g key={`f-${r}-${c}`}>
                  <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={inObj ? '#fbbf24' : '#38bdf8'} strokeWidth={inObj ? 2 : 1.1} />
                  <circle cx={x + dx} cy={y + dy} r={inObj ? 2.2 : 1.3} fill={inObj ? '#fde68a' : '#7dd3fc'} />
                </g>
              );
            }),
          )}
          <text x="12" y="112" fill="#fde68a" fontSize="7" fontFamily="monospace">Ix·u + Iy·v + It = 0 · RAFT FLOW</text>
        </svg>
      );
    }

    if (id === 'vid-object-tracking') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c1118" />
          <text x="12" y="15" fill="#34d399" fontSize="7.5" fontFamily="monospace">KALMAN + SAM 2 STREAMING ID</text>
          {/* Trajectory trail across 3 time positions */}
          <path d="M 38 78 Q 108 32, 178 58" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="24" y="64" width="28" height="28" rx="3" fill="#065f46" fillOpacity="0.3" stroke="#34d399" strokeOpacity="0.45" />
          <rect x="92" y="34" width="32" height="32" rx="3" fill="#065f46" fillOpacity="0.45" stroke="#34d399" strokeOpacity="0.7" />
          <rect x="160" y="42" width="36" height="36" rx="3" fill="#10b981" fillOpacity="0.28" stroke="#6ee7b7" strokeWidth="1.8" />
          <rect x="160" y="31" width="32" height="11" rx="1.5" fill="#10b981" />
          <text x="163" y="39" fill="#022c22" fontSize="7" fontWeight="bold" fontFamily="monospace">ID #42</text>
          <text x="12" y="112" fill="#a7f3d0" fontSize="7" fontFamily="monospace">PERSISTENT MASK & MOTION MEMORY</text>
        </svg>
      );
    }

    if (id === 'vid-spatiotemporal-3d') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#110e1b" />
          <text x="12" y="15" fill="#c084fc" fontSize="7.5" fontFamily="monospace">3D SPACETIME TUBELET TOKENS</text>
          {/* 3 stacked oblique video frames forming a 3D cube */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${24 + i * 24}, ${38 - i * 8})`}>
              <rect width="74" height="54" rx="3" fill="#3b0764" fillOpacity="0.45" stroke="#a855f7" strokeWidth="1.2" />
              <rect x="10" y="12" width="22" height="18" fill="#f59e0b" fillOpacity="0.45" stroke="#fbbf24" />
            </g>
          ))}
          <path d="M 150 56 L 172 56" stroke="#fbbf24" strokeWidth="2" />
          <polygon points="176,56 168,51 168,61" fill="#fbbf24" />
          {/* Transformer token strip */}
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x="182" y={28 + k * 17} width="24" height="12" rx="2" fill="#7c3aed" stroke="#ddd6fe" strokeWidth="0.9" />
          ))}
          <text x="12" y="112" fill="#e9d5ff" fontSize="7" fontFamily="monospace">ViViT / TimeSformer · SPACE × TIME</text>
        </svg>
      );
    }

    if (id === 'vid-animation-rigging') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d1018" />
          <text x="12" y="15" fill="#f472b6" fontSize="7.5" fontFamily="monospace">SKELETAL RIG & BÉZIER SPLINES</text>
          {/* Animated skeleton joints + Bezier motion arc */}
          <path d="M 24 88 C 68 24, 146 24, 194 74" fill="none" stroke="#f472b6" strokeWidth="2" strokeDasharray="4 3" />
          {/* Rigged stick figure pose */}
          <g stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round">
            <line x1="110" y1="36" x2="110" y2="66" />
            <line x1="110" y1="46" x2="86" y2="56" />
            <line x1="110" y1="46" x2="136" y2="38" />
            <line x1="110" y1="66" x2="94" y2="92" />
            <line x1="110" y1="66" x2="128" y2="90" />
          </g>
          {[
            [110, 32],
            [110, 46],
            [110, 66],
            [86, 56],
            [136, 38],
            [94, 92],
            [128, 90],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i === 0 ? 5.5 : 3.2} fill="#fbbf24" stroke="#0f172a" strokeWidth="1" />
          ))}
          <text x="12" y="112" fill="#fbcfe8" fontSize="7" fontFamily="monospace">KEYFRAMES · IK · 3D GAUSSIAN SPLAT</text>
        </svg>
      );
    }

    if (id === 'vid-generative-video') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#120c1a" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">3D LATENT DiT · NOISE → CINEMA</text>
          {/* Left: noisy static frame */}
          <rect x="14" y="28" width="46" height="56" rx="3" fill="#1e1b4b" stroke="#6366f1" />
          {Array.from({ length: 24 }).map((_, i) => (
            <rect key={i} x={18 + (i % 6) * 6.5} y={32 + Math.floor(i / 6) * 12} width="4" height="8" fill={i % 2 === 0 ? '#818cf8' : '#f472b6'} fillOpacity="0.65" />
          ))}
          {/* Center: DiT denoising arrow */}
          <path d="M 66 56 L 96 56" stroke="#fbbf24" strokeWidth="2.4" />
          <polygon points="100,56 92,51 92,61" fill="#fbbf24" />
          <text x="69" y="48" fill="#fde68a" fontSize="7.5" fontFamily="monospace">DiT</text>
          {/* Right: coherent glowing 3-frame video stack */}
          <rect x="106" y="34" width="66" height="46" rx="3" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.55" />
          <rect x="118" y="28" width="70" height="48" rx="3" fill="#1e293b" stroke="#a78bfa" strokeOpacity="0.75" />
          <rect x="130" y="22" width="74" height="52" rx="3" fill="#0c4a6e" stroke="#fbbf24" strokeWidth="1.5" />
          <circle cx="154" cy="40" r="9" fill="#fbbf24" />
          <path d="M 131 64 L 156 48 L 178 60 L 203 44 L 203 73 L 131 73 Z" fill="#10b981" fillOpacity="0.65" />
          <text x="12" y="110" fill="#fde68a" fontSize="7" fontFamily="monospace">SORA · VEO · 3D VAE + TRANSFORMER</text>
        </svg>
      );
    }

    if (id === 'aud-waveform-sampling') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c1018" />
          <text x="12" y="15" fill="#ec4899" fontSize="7.5" fontFamily="monospace">1D PCM WAVEFORM · NYQUIST 2f</text>
          <line x1="12" y1="62" x2="208" y2="62" stroke="#334155" strokeDasharray="3 3" />
          {/* Continuous sound wave + discrete sample stems */}
          <path
            d="M 14 62 Q 34 22, 54 62 T 94 62 T 134 62 T 174 62 T 206 62"
            fill="none"
            stroke="#f472b6"
            strokeWidth="2.2"
          />
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 16 + i * 12.5;
            const y = 62 - Math.sin(i * 0.78) * 32;
            return (
              <g key={i}>
                <line x1={x} y1="62" x2={x} y2={y} stroke="#38bdf8" strokeWidth="1.1" strokeOpacity="0.7" />
                <circle cx={x} cy={y} r="2.3" fill="#fde68a" />
              </g>
            );
          })}
          <text x="12" y="112" fill="#f9a8d4" fontSize="7" fontFamily="monospace">16 kHz SPEECH · 48 kHz HI-FI AUDIO</text>
        </svg>
      );
    }

    if (id === 'aud-mel-spectrogram') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d0816" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">1D SOUND → 2D MEL-SPECTROGRAM</text>
          {/* Vibrant Magma-palette spectrogram bands */}
          {Array.from({ length: 18 }).map((_, col) =>
            Array.from({ length: 7 }).map((__, row) => {
              const energy = Math.max(
                0.1,
                Math.sin(col * 0.45 + row * 0.8) * 0.5 + (row === 5 || row === 3 ? 0.55 : 0.2),
              );
              const fill = energy > 0.8 ? '#fef08a' : energy > 0.55 ? '#f97316' : energy > 0.35 ? '#be185d' : '#3b0764';
              return (
                <rect
                  key={`${col}-${row}`}
                  x={14 + col * 10.6}
                  y={24 + row * 10.5}
                  width="9.4"
                  height="9.2"
                  rx="1"
                  fill={fill}
                />
              );
            }),
          )}
          <text x="12" y="112" fill="#fed7aa" fontSize="7" fontFamily="monospace">STFT + MEL FILTERBANK · VISION BRIDGE</text>
        </svg>
      );
    }

    if (id === 'aud-mfcc-hmm') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c1119" />
          <text x="12" y="15" fill="#93c5fd" fontSize="7.5" fontFamily="monospace">MFCC CEPSTRUM + HMM STATES</text>
          {/* 3-state Hidden Markov Model phoneme chain */}
          {['/k/', '/æ/', '/t/'].map((ph, i) => (
            <g key={ph} transform={`translate(${44 + i * 64}, 58)`}>
              <circle r="19" fill="#1e3a8a" fillOpacity="0.55" stroke="#60a5fa" strokeWidth="1.6" />
              <text x="0" y="4" textAnchor="middle" fill="#eff6ff" fontSize="11" fontFamily="monospace">{ph}</text>
              <path d="M -8 -18 C -14 -34, 14 -34, 8 -18" fill="none" stroke="#fbbf24" strokeWidth="1.2" />
              {i < 2 && <line x1="20" y1="0" x2="43" y2="0" stroke="#34d399" strokeWidth="1.8" />}
            </g>
          ))}
          <text x="12" y="110" fill="#bfdbfe" fontSize="7" fontFamily="monospace">CLASSICAL 13-D VOCAL-TRACT ASR</text>
        </svg>
      );
    }

    if (id === 'aud-asr-whisper') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111a" />
          <text x="12" y="15" fill="#34d399" fontSize="7.5" fontFamily="monospace">MEL → TRANSFORMER → TEXT</text>
          {/* Mini Spectrogram input */}
          <rect x="14" y="30" width="44" height="54" rx="3" fill="#4c1d95" stroke="#f472b6" />
          <path d="M 18 68 Q 36 42, 54 58" stroke="#fbbf24" strokeWidth="2.5" fill="none" />
          {/* Encoder-Decoder block */}
          <path d="M 62 57 L 80 57" stroke="#94a3b8" strokeWidth="1.6" />
          <rect x="82" y="30" width="52" height="54" rx="4" fill="#065f46" fillOpacity="0.55" stroke="#34d399" strokeWidth="1.4" />
          <text x="89" y="53" fill="#d1fae5" fontSize="7.5" fontWeight="bold" fontFamily="monospace">WHISPER</text>
          <text x="90" y="66" fill="#6ee7b7" fontSize="6.5" fontFamily="monospace">99 LANGS</text>
          <path d="M 138 57 L 154 57" stroke="#94a3b8" strokeWidth="1.6" />
          {/* Decoded Text Tokens */}
          <rect x="156" y="34" width="50" height="18" rx="2" fill="#1e293b" stroke="#38bdf8" />
          <text x="161" y="46" fill="#bae6fd" fontSize="7.5" fontFamily="monospace">"Hello</text>
          <rect x="156" y="58" width="50" height="18" rx="2" fill="#1e293b" stroke="#38bdf8" />
          <text x="161" y="70" fill="#bae6fd" fontSize="7.5" fontFamily="monospace">world!"</text>
          <text x="12" y="111" fill="#a7f3d0" fontSize="7" fontFamily="monospace">680,000 HOURS · SPEECH → NLP BRIDGE</text>
        </svg>
      );
    }

    if (id === 'aud-tts-vocoders') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#120d1a" />
          <text x="12" y="15" fill="#f472b6" fontSize="7.5" fontFamily="monospace">TEXT → MEL → NEURAL VOCODER</text>
          {/* Dilated Causal Conv WaveNet Tree */}
          <rect x="14" y="34" width="44" height="44" rx="3" fill="#1e293b" stroke="#a78bfa" />
          <text x="20" y="59" fill="#ddd6fe" fontSize="8" fontFamily="monospace">"Hi!"</text>
          <path d="M 62 56 L 80 56" stroke="#f472b6" strokeWidth="1.8" />
          <rect x="82" y="30" width="56" height="52" rx="4" fill="#831843" fillOpacity="0.55" stroke="#f472b6" />
          <text x="89" y="53" fill="#fce7f3" fontSize="7.2" fontWeight="bold" fontFamily="monospace">VOCODER</text>
          <text x="89" y="66" fill="#fbcfe8" fontSize="6.5" fontFamily="monospace">HiFi-GAN</text>
          <path d="M 142 56 L 156 56" stroke="#34d399" strokeWidth="1.8" />
          {/* Synthesized crisp waveform */}
          <path d="M 158 56 Q 165 28, 172 56 T 186 56 T 200 56 T 210 56" fill="none" stroke="#34d399" strokeWidth="2.4" />
          <text x="12" y="111" fill="#fbcfe8" fontSize="7" fontFamily="monospace">WAVENET · FLOW MATCHING · VOICE AI</text>
        </svg>
      );
    }

    if (id === 'aud-audio-codecs') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0a111a" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">RVQ AUDIO TOKENS · SPEECH LLM</text>
          {/* Residual Vector Quantization discrete token rows */}
          {[0, 1, 2].map((q) => (
            <g key={q}>
              <text x="12" y={40 + q * 22} fill="#94a3b8" fontSize="7" fontFamily="monospace">Q{q + 1}</text>
              {[0, 1, 2, 3, 4, 5].map((t) => (
                <rect
                  key={t}
                  x={32 + t * 28}
                  y={28 + q * 22}
                  width="22"
                  height="15"
                  rx="2.5"
                  fill={q === 0 ? '#f59e0b' : q === 1 ? '#ec4899' : '#38bdf8'}
                  fillOpacity={0.35 + ((t + q) % 3) * 0.2}
                  stroke={q === 0 ? '#fbbf24' : q === 1 ? '#f472b6' : '#7dd3fc'}
                />
              ))}
            </g>
          ))}
          <text x="12" y="112" fill="#fde68a" fontSize="7" fontFamily="monospace">ENCODEC · MUSICGEN · NATIVE VOICE</text>
        </svg>
      );
    }

    if (id === 'nlp-tfidf-bow') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111a" />
          <text x="12" y="15" fill="#fb923c" fontSize="7.5" fontFamily="monospace">TF-IDF / BM25 TERM WEIGHTS</text>
          {[
            { word: '"the"', w: 12, color: '#475569' },
            { word: '"neural"', w: 96, color: '#38bdf8' },
            { word: '"cuda"', w: 132, color: '#fb923c' },
            { word: '"nyquist"', w: 148, color: '#fbbf24' },
          ].map((item, i) => (
            <g key={item.word} transform={`translate(12, ${28 + i * 19})`}>
              <text x="0" y="10" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">{item.word}</text>
              <rect x="52" y="1" width={item.w} height="11" rx="2" fill={item.color} fillOpacity="0.82" />
            </g>
          ))}
          <text x="12" y="113" fill="#fed7aa" fontSize="7" fontFamily="monospace">SPARSE IR · HYBRID RAG SEARCH</text>
        </svg>
      );
    }

    if (id === 'nlp-syntax-ner') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c1018" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">DEPENDENCY TREE & NER SPANS</text>
          {/* Dependency arcs */}
          <path d="M 44 52 Q 80 26, 114 52" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M 114 52 Q 150 26, 180 52" fill="none" stroke="#34d399" strokeWidth="1.6" />
          {/* Tagged entity chips */}
          <rect x="14" y="56" width="58" height="26" rx="4" fill="#1e3a8a" stroke="#60a5fa" />
          <text x="20" y="68" fill="#fff" fontSize="8" fontFamily="monospace">NVIDIA</text>
          <text x="20" y="78" fill="#93c5fd" fontSize="6.5" fontFamily="monospace">B-ORG</text>

          <rect x="84" y="56" width="56" height="26" rx="4" fill="#1e293b" stroke="#94a3b8" />
          <text x="90" y="68" fill="#e2e8f0" fontSize="8" fontFamily="monospace">built</text>
          <text x="90" y="78" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">VERB</text>

          <rect x="152" y="56" width="54" height="26" rx="4" fill="#065f46" stroke="#34d399" />
          <text x="158" y="68" fill="#fff" fontSize="8" fontFamily="monospace">CUDA</text>
          <text x="158" y="78" fill="#6ee7b7" fontSize="6.5" fontFamily="monospace">B-TECH</text>
          <text x="12" y="111" fill="#bae6fd" fontSize="7" fontFamily="monospace">RAW PROSE → KNOWLEDGE GRAPH</text>
        </svg>
      );
    }

    if (id === 'word2vec') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c111a" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">DENSE SEMANTIC VECTOR SPACE</text>
          {/* Parallelogram King - Man + Woman = Queen */}
          <line x1="50" y1="84" x2="112" y2="84" stroke="#64748b" strokeDasharray="3 3" />
          <line x1="88" y1="38" x2="150" y2="38" stroke="#fbbf24" strokeWidth="1.6" />
          <line x1="50" y1="84" x2="88" y2="38" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="112" y1="84" x2="150" y2="38" stroke="#f472b6" strokeWidth="1.8" />
          <circle cx="50" cy="84" r="4.5" fill="#38bdf8" />
          <text x="22" y="96" fill="#bae6fd" fontSize="8" fontFamily="monospace">Man</text>
          <circle cx="112" cy="84" r="4.5" fill="#f472b6" />
          <text x="116" y="96" fill="#fbcfe8" fontSize="8" fontFamily="monospace">Woman</text>
          <circle cx="88" cy="38" r="4.5" fill="#fbbf24" />
          <text x="58" y="34" fill="#fde68a" fontSize="8" fontFamily="monospace">King</text>
          <circle cx="150" cy="38" r="5" fill="#34d399" stroke="#ecfdf5" strokeWidth="1" />
          <text x="158" y="40" fill="#a7f3d0" fontSize="8.5" fontWeight="bold" fontFamily="monospace">Queen</text>
          <text x="12" y="113" fill="#cbd5e1" fontSize="7" fontFamily="monospace">KING − MAN + WOMAN ≈ QUEEN</text>
        </svg>
      );
    }

    if (id === 'nlp-seq2seq-beam') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#100e1b" />
          <text x="12" y="15" fill="#c084fc" fontSize="7.5" fontFamily="monospace">ENCODER → CONTEXT → BEAM DEC</text>
          {/* Encoder states */}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={14 + i * 24} y="42" width="18" height="28" rx="3" fill="#4c1d95" stroke="#a78bfa" />
          ))}
          {/* Context bottleneck arrow */}
          <circle cx="106" cy="56" r="10" fill="#f59e0b" fillOpacity="0.85" />
          <text x="103" y="59" fill="#451a03" fontSize="8" fontWeight="bold" fontFamily="monospace">h</text>
          {/* Beam search branching tree */}
          <path d="M 118 56 L 146 38 M 118 56 L 146 74 M 146 38 L 194 32 M 146 38 L 194 50" stroke="#34d399" strokeWidth="1.6" />
          <circle cx="194" cy="32" r="4" fill="#34d399" />
          <circle cx="194" cy="50" r="3" fill="#64748b" />
          <circle cx="146" cy="74" r="3" fill="#64748b" />
          <text x="12" y="111" fill="#ddd6fe" fontSize="7" fontFamily="monospace">TRANSLATION · SPARKED ATTENTION</text>
        </svg>
      );
    }

    // ==================== GPU & AI HARDWARE EXHIBITS ====================
    if (id === 'gpu-cpu-vs-gpu') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b111a" />
          <text x="14" y="16" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">CPU (4 CORES)</text>
          <text x="116" y="16" fill="#34d399" fontSize="7.5" fontFamily="monospace">GPU (THOUSANDS SIMT)</text>
          {/* Left: 4 large CPU cores */}
          {[0, 1].map((r) =>
            [0, 1].map((c) => (
              <rect key={`c-${r}-${c}`} x={16 + c * 38} y={24 + r * 38} width="32" height="32" rx="4" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.4" />
            )),
          )}
          <line x1="102" y1="14" x2="102" y2="108" stroke="#334155" strokeDasharray="3 3" />
          {/* Right: dense 8x6 array of green GPU ALU cores */}
          {Array.from({ length: 48 }).map((_, i) => (
            <rect
              key={`g-${i}`}
              x={114 + (i % 8) * 11.5}
              y={24 + Math.floor(i / 8) * 12.5}
              width="8.5"
              height="9.5"
              rx="1.2"
              fill={i % 5 === 0 ? '#34d399' : '#10b981'}
              fillOpacity={0.55 + (i % 4) * 0.13}
            />
          ))}
          <text x="14" y="112" fill="#cbd5e1" fontSize="7" fontFamily="monospace">LOW LATENCY vs. MASSIVE THROUGHPUT</text>
        </svg>
      );
    }

    if (id === 'gpu-parallel-pixels') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b1019" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">2M PIXELS · 1 PARALLEL SHADER PASS</text>
          {Array.from({ length: 36 }).map((_, i) => {
            const c = i % 9;
            const r = Math.floor(i / 9);
            const hue = (c * 24 + r * 30) % 360;
            return (
              <rect
                key={i}
                x={14 + c * 21.5}
                y={22 + r * 20}
                width="17"
                height="16"
                rx="2"
                fill={`hsl(${hue}, 78%, 54%)`}
                fillOpacity="0.82"
              />
            );
          })}
          <text x="12" y="113" fill="#fde68a" fontSize="7" fontFamily="monospace">EMBARRASSINGLY PARALLEL PIXEL GRID</text>
        </svg>
      );
    }

    if (id === 'gpu-cuda-simt') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0a1210" />
          <text x="12" y="15" fill="#4ade80" fontSize="7.5" fontFamily="monospace">CUDA GRID · SM BLOCKS · 32-WARP</text>
          {[0, 1, 2].map((b) => (
            <g key={b} transform={`translate(${14 + b * 66}, 24)`}>
              <rect width="58" height="72" rx="4" fill="#0f231a" stroke="#22c55e" strokeWidth="1.2" />
              <text x="6" y="12" fill="#86efac" fontSize="6.8" fontFamily="monospace">SM #{b + 1}</text>
              {[0, 1, 2, 3].map((w) => (
                <g key={w}>
                  <rect x="6" y={18 + w * 12.5} width="46" height="8" rx="1.5" fill="#16a34a" fillOpacity={0.45 + w * 0.14} />
                  <line x1="18" y1={18 + w * 12.5} x2="18" y2={26 + w * 12.5} stroke="#052e16" strokeWidth="0.8" />
                  <line x1="30" y1={18 + w * 12.5} x2="30" y2={26 + w * 12.5} stroke="#052e16" strokeWidth="0.8" />
                  <line x1="42" y1={18 + w * 12.5} x2="42" y2={26 + w * 12.5} stroke="#052e16" strokeWidth="0.8" />
                </g>
              ))}
            </g>
          ))}
          <text x="12" y="112" fill="#bbf7d0" fontSize="7" fontFamily="monospace">SIMT LOCKSTEP THREAD SCHEDULER</text>
        </svg>
      );
    }

    if (id === 'gpu-memory-hierarchy') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#110e18" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">SRAM (33 TB/s) vs. HBM (3 TB/s)</text>
          {/* Roofline performance chart */}
          <line x1="22" y1="98" x2="206" y2="98" stroke="#475569" strokeWidth="1.2" />
          <line x1="22" y1="24" x2="22" y2="98" stroke="#475569" strokeWidth="1.2" />
          {/* Memory-bound slope + compute-bound flat ceiling */}
          <path d="M 24 96 L 104 34 L 204 34" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          <circle cx="104" cy="34" r="4" fill="#f87171" />
          <line x1="104" y1="34" x2="104" y2="98" stroke="#f87171" strokeDasharray="3 3" strokeOpacity="0.65" />
          <text x="30" y="84" fill="#fca5a5" fontSize="7" fontFamily="monospace">MEM BOUND</text>
          <text x="118" y="50" fill="#6ee7b7" fontSize="7" fontFamily="monospace">COMPUTE PEAK</text>
          <text x="90" y="111" fill="#cbd5e1" fontSize="7" fontFamily="monospace">ROOFLINE · FLOPs/BYTE</text>
        </svg>
      );
    }

    if (id === 'gpu-gemm-matrices') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111b" />
          <text x="12" y="15" fill="#93c5fd" fontSize="7.5" fontFamily="monospace">TILED GEMM · C = A · B + C</text>
          {/* Matrix A */}
          <rect x="14" y="30" width="46" height="58" rx="3" fill="#1d4ed8" fillOpacity="0.35" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="14" y="46" width="46" height="12" fill="#38bdf8" fillOpacity="0.55" />
          <text x="33" y="102" fill="#93c5fd" fontSize="9" fontFamily="monospace">A</text>
          <text x="66" y="63" fill="#e2e8f0" fontSize="12" fontFamily="monospace">×</text>
          {/* Matrix B */}
          <rect x="82" y="30" width="52" height="58" rx="3" fill="#7c3aed" fillOpacity="0.35" stroke="#a78bfa" strokeWidth="1.3" />
          <rect x="102" y="30" width="12" height="58" fill="#c084fc" fillOpacity="0.55" />
          <text x="104" y="102" fill="#c4b5fd" fontSize="9" fontFamily="monospace">B</text>
          <text x="140" y="63" fill="#e2e8f0" fontSize="12" fontFamily="monospace">=</text>
          {/* Matrix C */}
          <rect x="156" y="30" width="50" height="58" rx="3" fill="#065f46" fillOpacity="0.4" stroke="#34d399" strokeWidth="1.3" />
          <rect x="174" y="46" width="12" height="12" fill="#fbbf24" />
          <text x="177" y="102" fill="#6ee7b7" fontSize="9" fontFamily="monospace">C</text>
        </svg>
      );
    }

    if (id === 'gpu-im2col-conv') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0e121b" />
          <text x="10" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">2D PIXELS → im2col → GPU GEMM</text>
          {/* Left: 2D Image Grid with 3x3 patch */}
          <rect x="14" y="26" width="54" height="54" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <rect x="20" y="32" width="24" height="24" fill="#f59e0b" fillOpacity="0.45" stroke="#fbbf24" strokeWidth="1.4" />
          <rect x="34" y="44" width="24" height="24" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.2" />
          {/* Arrow */}
          <path d="M 74 53 L 98 53" stroke="#f87171" strokeWidth="2" markerEnd="none" />
          <polygon points="102,53 94,48 94,58" fill="#f87171" />
          {/* Right: Unrolled Columns Matrix + Kernel */}
          <rect x="108" y="24" width="38" height="62" rx="2" fill="#0f2922" stroke="#34d399" strokeWidth="1.2" />
          <rect x="112" y="28" width="9" height="54" fill="#fbbf24" fillOpacity="0.7" />
          <rect x="124" y="28" width="9" height="54" fill="#38bdf8" fillOpacity="0.7" />
          <rect x="136" y="28" width="7" height="54" fill="#a78bfa" fillOpacity="0.65" />
          <text x="150" y="57" fill="#fff" fontSize="10" fontFamily="monospace">×</text>
          <rect x="162" y="36" width="44" height="36" rx="3" fill="#4c1d95" fillOpacity="0.6" stroke="#c084fc" strokeWidth="1.2" />
          <text x="170" y="57" fill="#ede9fe" fontSize="7.5" fontFamily="monospace">cuDNN</text>
          <text x="14" y="108" fill="#94a3b8" fontSize="7" fontFamily="monospace">VISION + CNN BRIDGE · 100× SPEEDUP</text>
        </svg>
      );
    }

    if (id === 'gpu-tensor-cores') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c0f1a" />
          <text x="12" y="15" fill="#34d399" fontSize="7.5" fontFamily="monospace">4×4 TENSOR CORE · SYSTOLIC ARRAY</text>
          {/* Glowing 4x4 Systolic Matrix Array */}
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <g key={`tc-${r}-${c}`}>
                <rect
                  x={52 + c * 29}
                  y={24 + r * 20}
                  width="22"
                  height="15"
                  rx="2.5"
                  fill={(r + c) % 2 === 0 ? '#10b981' : '#0ea5e9'}
                  fillOpacity="0.72"
                  stroke="#a7f3d0"
                  strokeWidth="0.9"
                />
                <text x={57 + c * 29} y={34 + r * 20} fill="#022c22" fontSize="6.5" fontWeight="bold" fontFamily="monospace">
                  FMA
                </text>
              </g>
            )),
          )}
          {/* Incoming Activation Arrows */}
          {[0, 1, 2, 3].map((r) => (
            <line key={`in-${r}`} x1="20" y1={31 + r * 20} x2="48" y2={31 + r * 20} stroke="#fbbf24" strokeWidth="1.8" />
          ))}
          <text x="12" y="114" fill="#fde68a" fontSize="7" fontFamily="monospace">1 CLOCK CYCLE = 64 FMA · 10–30× LEAP</text>
        </svg>
      );
    }

    if (id === 'gpu-mixed-precision') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d1119" />
          <text x="12" y="15" fill="#f472b6" fontSize="7.5" fontFamily="monospace">BIT-WIDTH · FP32 → BF16 → FP8</text>
          {/* FP32 bar */}
          <text x="12" y="37" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">FP32</text>
          <rect x="44" y="27" width="160" height="14" rx="2" fill="#334155" stroke="#64748b" />
          <rect x="44" y="27" width="44" height="14" rx="2" fill="#3b82f6" />
          {/* BF16 bar */}
          <text x="12" y="63" fill="#fde68a" fontSize="7.5" fontFamily="monospace">BF16</text>
          <rect x="44" y="53" width="82" height="14" rx="2" fill="#065f46" stroke="#34d399" />
          <rect x="44" y="53" width="44" height="14" rx="2" fill="#10b981" />
          <text x="132" y="63" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">2× VRAM · 4× SPEED</text>
          {/* FP8 bar */}
          <text x="12" y="89" fill="#f9a8d4" fontSize="7.5" fontFamily="monospace">FP8</text>
          <rect x="44" y="79" width="42" height="14" rx="2" fill="#831843" stroke="#f472b6" />
          <text x="94" y="89" fill="#f9a8d4" fontSize="7.5" fontFamily="monospace">4× VRAM · 8× SPEED</text>
          <text x="12" y="112" fill="#cbd5e1" fontSize="7" fontFamily="monospace">SAME DYNAMIC RANGE · LESS TRAFFIC</text>
        </svg>
      );
    }

    if (id === 'gpu-flash-attention') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#120d19" />
          <text x="12" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">FLASHATTENTION · SRAM TILING</text>
          {/* HBM Slow Tank */}
          <rect x="14" y="28" width="54" height="68" rx="4" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="24" y="43" fill="#c7d2fe" fontSize="7.5" fontFamily="monospace">HBM</text>
          <text x="20" y="56" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">Q, K, V</text>
          <text x="22" y="86" fill="#a5b4fc" fontSize="6.5" fontFamily="monospace">O(N) MEM</text>
          {/* Fast Bidirectional SRAM Tile Stream */}
          <path d="M 72 52 L 108 52" stroke="#fbbf24" strokeWidth="2.2" />
          <polygon points="112,52 104,47 104,57" fill="#fbbf24" />
          <path d="M 112 72 L 76 72" stroke="#34d399" strokeWidth="2.2" />
          <polygon points="72,72 80,67 80,77" fill="#34d399" />
          {/* On-Chip Fast SRAM Block */}
          <rect x="116" y="24" width="90" height="76" rx="5" fill="#2e1065" stroke="#f59e0b" strokeWidth="1.6" />
          <text x="124" y="39" fill="#fde68a" fontSize="7.5" fontFamily="monospace">ON-CHIP SRAM</text>
          <rect x="124" y="46" width="74" height="18" rx="2" fill="#f59e0b" fillOpacity="0.3" stroke="#fbbf24" />
          <text x="130" y="58" fill="#fef3c7" fontSize="6.8" fontFamily="monospace">FUSED SOFTMAX</text>
          <rect x="124" y="70" width="74" height="20" rx="2" fill="#10b981" fillOpacity="0.28" stroke="#34d399" />
          <text x="132" y="83" fill="#d1fae5" fontSize="6.8" fontFamily="monospace">NO N×N IN HBM!</text>
          <text x="12" y="113" fill="#fcd34d" fontSize="7" fontFamily="monospace">IO-AWARE · EXACT · 3–5× FASTER</text>
        </svg>
      );
    }

    if (id === 'gpu-kv-cache-inference') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111a" />
          <text x="12" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">PAGED KV CACHE · TOKENS/SEC</text>
          {/* Cached Token Blocks */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={14 + i * 32}
              y={30}
              width="26"
              height="26"
              rx="3"
              fill={i < 4 ? '#0ea5e9' : '#f59e0b'}
              fillOpacity={i < 4 ? 0.35 : 0.78}
              stroke={i < 4 ? '#38bdf8' : '#fde68a'}
              strokeWidth="1.2"
            />
          ))}
          <text x="18" y="46" fill="#bae6fd" fontSize="7" fontFamily="monospace">KV₁</text>
          <text x="50" y="46" fill="#bae6fd" fontSize="7" fontFamily="monospace">KV₂</text>
          <text x="82" y="46" fill="#bae6fd" fontSize="7" fontFamily="monospace">KV₃</text>
          <text x="114" y="46" fill="#bae6fd" fontSize="7" fontFamily="monospace">KV₄</text>
          <text x="145" y="46" fill="#451a03" fontSize="7" fontWeight="bold" fontFamily="monospace">NEW</text>
          {/* Bandwidth Gauge */}
          <rect x="14" y="72" width="190" height="18" rx="4" fill="#1e293b" />
          <rect x="14" y="72" width="152" height="18" rx="4" fill="#10b981" fillOpacity="0.7" />
          <text x="22" y="84" fill="#ecfdf5" fontSize="7.2" fontFamily="monospace">HBM STREAMING: 3.35 TB/s</text>
          <text x="12" y="111" fill="#94a3b8" fontSize="7" fontFamily="monospace">DECODE SPEED ≈ VRAM BW / WEIGHTS</text>
        </svg>
      );
    }

    if (id === 'gpu-distributed-clusters') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#091018" />
          <text x="12" y="15" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">NVLINK 900 GB/s · 3D PARALLEL</text>
          {/* 4x2 interconnected GPU cluster mesh */}
          {[0, 1].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const x = 22 + c * 48;
              const y = 30 + r * 42;
              return (
                <g key={`n-${r}-${c}`}>
                  {c < 3 && <line x1={x + 28} y1={y + 13} x2={x + 48} y2={y + 13} stroke="#10b981" strokeWidth="1.6" />}
                  {r === 0 && <line x1={x + 14} y1={y + 26} x2={x + 14} y2={y + 42} stroke="#38bdf8" strokeWidth="1.6" />}
                  <rect x={x} y={y} width="28" height="26" rx="4" fill="#0f2922" stroke="#34d399" strokeWidth="1.3" />
                  <text x={x + 5} y={y + 16} fill="#a7f3d0" fontSize="7" fontFamily="monospace">GPU</text>
                </g>
              );
            }),
          )}
          <text x="12" y="113" fill="#bae6fd" fontSize="7" fontFamily="monospace">ALLREDUCE · TENSOR + DATA PARALLEL</text>
        </svg>
      );
    }

    if (id === 'gpu-compute-scaling') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c0e18" />
          <text x="12" y="15" fill="#fde68a" fontSize="7.5" fontFamily="monospace">COMPUTE BOOM · 10⁸× FLOPs</text>
          {/* Exponential scaling curve 2012 -> 2025 */}
          <line x1="18" y1="98" x2="206" y2="98" stroke="#334155" strokeWidth="1" />
          <path d="M 22 94 Q 88 92, 132 68 T 202 22" fill="none" stroke="#f59e0b" strokeWidth="2.6" />
          <circle cx="42" cy="92" r="3.5" fill="#38bdf8" />
          <text x="26" y="84" fill="#7dd3fc" fontSize="6.5" fontFamily="monospace">2012 AlexNet</text>
          <circle cx="118" cy="74" r="3.5" fill="#a78bfa" />
          <text x="90" y="64" fill="#ddd6fe" fontSize="6.5" fontFamily="monospace">2017 Transf.</text>
          <circle cx="196" cy="25" r="4" fill="#34d399" />
          <text x="136" y="34" fill="#a7f3d0" fontSize="6.5" fontFamily="monospace">Frontier LLMs</text>
          <text x="12" y="113" fill="#cbd5e1" fontSize="7" fontFamily="monospace">THE BITTER LESSON · SILICON × AI</text>
        </svg>
      );
    }

    // ==================== IMAGE PROCESSING EXHIBITS ====================
    if (id === 'ip-color-spaces') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d1118" />
          {/* Additive RGB glowing light beams */}
          <g style={{ mixBlendMode: 'screen' }}>
            <circle cx="94" cy="48" r="30" fill="#ef4444" fillOpacity="0.82" />
            <circle cx="126" cy="48" r="30" fill="#22c55e" fillOpacity="0.82" />
            <circle cx="110" cy="74" r="30" fill="#3b82f6" fillOpacity="0.82" />
          </g>
          {/* Bottom Hue rainbow calibration strip */}
          <defs>
            <linearGradient id="hue-strip" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="25%" stopColor="#eab308" />
              <stop offset="50%" stopColor="#22c55e" />
              <stop offset="75%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <rect x="14" y="104" width="192" height="7" rx="2" fill="url(#hue-strip)" opacity="0.9" />
          <text x="14" y="16" fill="#e2e8f0" fillOpacity="0.7" fontSize="8" fontFamily="monospace">RGB / HSV / LUMINANCE</text>
        </svg>
      );
    }

    if (id === 'ip-histograms') {
      const bars = [6, 12, 26, 48, 62, 42, 28, 19, 34, 58, 76, 68, 44, 24, 15, 9];
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c111a" />
          {[28, 54, 80, 102].map((y) => (
            <line key={y} x1="12" y1={y} x2="208" y2={y} stroke="#475569" strokeOpacity="0.25" strokeDasharray="2 3" />
          ))}
          {bars.map((h, i) => (
            <rect
              key={i}
              x={16 + i * 11.8}
              y={102 - h}
              width="9"
              height={h}
              rx="1.5"
              fill={i < 5 ? '#38bdf8' : i < 11 ? '#93c5fd' : '#fbbf24'}
              fillOpacity="0.85"
            />
          ))}
          {/* Smooth CDF equalization S-curve */}
          <path d="M 16 102 C 62 96, 98 56, 145 28 C 172 18, 192 16, 206 16" fill="none" stroke="#f87171" strokeWidth="2.2" />
          <text x="14" y="15" fill="#cbd5e1" fontSize="8" fontFamily="monospace">INTENSITY CDF · 0..255</text>
        </svg>
      );
    }

    if (id === 'ip-thresholding') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          {/* Left half grayscale gradient photo */}
          <defs>
            <linearGradient id="gray-half" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="110" height="120" fill="url(#gray-half)" />
          <circle cx="58" cy="58" r="28" fill="#cbd5e1" opacity="0.85" />
          <rect x="24" y="76" width="68" height="28" fill="#334155" />
          {/* Right half stark binary Otsu mask */}
          <rect x="110" y="0" width="110" height="120" fill="#05070a" />
          <circle cx="164" cy="58" r="28" fill="#f8fafc" />
          <rect x="132" y="76" width="64" height="28" fill="#05070a" stroke="#f8fafc" strokeWidth="1.5" />
          {/* Center red threshold divider */}
          <line x1="110" y1="0" x2="110" y2="120" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
          <text x="116" y="16" fill="#fca5a5" fontSize="8" fontFamily="monospace">T* OTSU MASK</text>
        </svg>
      );
    }

    if (id === 'ip-spatial-filtering') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <defs>
            <filter id="gblur"><feGaussianBlur stdDeviation="3.4" /></filter>
          </defs>
          <rect width="220" height="120" fill="#101722" />
          {/* Left half sharp + noisy */}
          <rect x="14" y="24" width="84" height="76" rx="3" fill="#1e293b" stroke="#475569" />
          <polygon points="28,90 56,42 84,90" fill="#38bdf8" />
          {[22, 36, 48, 66, 78, 88, 30, 62].map((nx, i) => (
            <circle key={i} cx={nx} cy={32 + ((i * 19) % 58)} r="1.8" fill="#f8fafc" />
          ))}
          {/* Right half smooth Gaussian blur */}
          <rect x="122" y="24" width="84" height="76" rx="3" fill="#1e293b" stroke="#38bdf8" />
          <polygon points="136,90 164,42 192,90" fill="#38bdf8" filter="url(#gblur)" />
          {/* Gaussian bell curve overlay */}
          <path d="M 80 108 C 98 108, 102 36, 110 36 C 118 36, 122 108, 140 108" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <text x="14" y="15" fill="#94a3b8" fontSize="8" fontFamily="monospace">NOISY RAW → GAUSSIAN σ</text>
        </svg>
      );
    }

    if (id === 'ip-2d-convolution') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d131f" />
          {/* 5x5 source pixel grid */}
          {Array.from({ length: 25 }, (_, i) => {
            const r = Math.floor(i / 5);
            const c = i % 5;
            const inKernel = r >= 1 && r <= 3 && c >= 1 && c <= 3;
            return (
              <rect
                key={i}
                x={18 + c * 17}
                y={20 + r * 17}
                width="15"
                height="15"
                rx="2"
                fill={inKernel ? '#ef4444' : '#1e293b'}
                fillOpacity={inKernel ? 0.38 : 0.9}
                stroke={inKernel ? '#f87171' : '#334155'}
              />
            );
          })}
          {/* Projection rays to output pixel */}
          <path d="M 86 37 L 154 55 M 86 86 L 154 69" stroke="#f87171" strokeDasharray="3 2" strokeWidth="1.3" />
          {/* Output feature map */}
          {Array.from({ length: 9 }, (_, i) => {
            const r = Math.floor(i / 3);
            const c = i % 3;
            const isCenter = r === 1 && c === 1;
            return (
              <rect
                key={i}
                x={136 + c * 20}
                y={34 + r * 20}
                width="18"
                height="18"
                rx="2"
                fill={isCenter ? '#f59e0b' : '#1e293b'}
                stroke={isCenter ? '#fde68a' : '#475569'}
              />
            );
          })}
          <text x="18" y="13" fill="#fca5a5" fontSize="8" fontFamily="monospace">3×3 SLIDING KERNEL (I * K)</text>
        </svg>
      );
    }

    if (id === 'ip-sobel-edges') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#05070c" />
          {/* Glowing Sobel outline of sun, mountains, and cabin */}
          <circle cx="164" cy="34" r="16" fill="none" stroke="#f8fafc" strokeWidth="2.6" opacity="0.92" />
          <path d="M 0 78 Q 48 48 96 72 T 220 66" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
          <polygon points="44,64 78,36 112,64" fill="none" stroke="#f8fafc" strokeWidth="2.5" />
          <rect x="52" y="64" width="52" height="38" fill="none" stroke="#f8fafc" strokeWidth="2.4" />
          <rect x="68" y="74" width="20" height="16" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <text x="10" y="16" fill="#cbd5e1" fontSize="8" fontFamily="monospace">|∇I| = √(Gx² + Gy²)</text>
        </svg>
      );
    }

    if (id === 'ip-canny-edge') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#06090f" />
          {/* Razor-thin 1px white/cyan thinned Canny contours */}
          <path d="M 18 96 C 42 52, 74 28, 114 48 S 176 86, 204 34" fill="none" stroke="#38bdf8" strokeWidth="1.3" />
          <path d="M 30 88 L 78 36 L 128 84 L 184 54" fill="none" stroke="#f8fafc" strokeWidth="1.2" />
          <circle cx="154" cy="36" r="14" fill="none" stroke="#f8fafc" strokeWidth="1.2" />
          <path d="M 62 70 Q 110 98 158 76" fill="none" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="10" y="15" fill="#7dd3fc" fontSize="8" fontFamily="monospace">1-PX NMS + HYSTERESIS</text>
        </svg>
      );
    }

    if (id === 'ip-morphology') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b1019" />
          {/* Before (left) noisy shape */}
          <rect x="24" y="34" width="58" height="58" rx="4" fill="#fbbf24" fillOpacity="0.85" />
          <rect x="46" y="56" width="12" height="12" fill="#0b1019" />
          <rect x="14" y="24" width="6" height="6" fill="#fbbf24" />
          <rect x="90" y="84" width="6" height="6" fill="#fbbf24" />
          {/* Arrow */}
          <path d="M 102 62 L 124 62" stroke="#f87171" strokeWidth="2.2" />
          <polygon points="128,62 120,57 120,67" fill="#f87171" />
          {/* After (right) cleaned solid shape */}
          <rect x="138" y="34" width="58" height="58" rx="4" fill="#34d399" fillOpacity="0.9" />
          <text x="14" y="15" fill="#fde68a" fontSize="8" fontFamily="monospace">OPEN / CLOSE CLEANUP</text>
        </svg>
      );
    }

    if (id === 'ip-fourier-fft') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <defs>
            <radialGradient id="fft-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="16%" stopColor="#fbbf24" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="220" height="120" fill="#05070d" />
          {/* Authentic 2D FFT starburst axes & symmetric harmonics */}
          <line x1="110" y1="6" x2="110" y2="114" stroke="#93c5fd" strokeOpacity="0.55" strokeWidth="1.6" />
          <line x1="10" y1="60" x2="210" y2="60" stroke="#93c5fd" strokeOpacity="0.55" strokeWidth="1.6" />
          <line x1="48" y1="16" x2="172" y2="104" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="110" cy="60" r="46" fill="url(#fft-glow)" />
          <circle cx="110" cy="60" r="24" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeDasharray="2 3" />
          <circle cx="72" cy="36" r="3.5" fill="#f87171" />
          <circle cx="148" cy="84" r="3.5" fill="#f87171" />
          <text x="10" y="15" fill="#93c5fd" fontSize="8" fontFamily="monospace">2D LOG SPECTRUM · F(u,v)</text>
        </svg>
      );
    }

    if (id === 'ip-image-pyramids') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d131f" />
          <rect x="14" y="24" width="84" height="84" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
          <rect x="108" y="48" width="54" height="54" rx="2" fill="#1e293b" stroke="#818cf8" strokeWidth="1.5" />
          <rect x="170" y="70" width="32" height="32" rx="2" fill="#1e293b" stroke="#f472b6" strokeWidth="1.4" />
          <text x="26" y="70" fill="#7dd3fc" fontSize="11" fontFamily="monospace" fontWeight="700">1×</text>
          <text x="122" y="79" fill="#a5b4fc" fontSize="9.5" fontFamily="monospace" fontWeight="700">½×</text>
          <text x="176" y="90" fill="#f9a8d4" fontSize="8" fontFamily="monospace" fontWeight="700">¼×</text>
          <text x="14" y="15" fill="#cbd5e1" fontSize="8" fontFamily="monospace">GAUSSIAN / LAPLACIAN OCTAVES</text>
        </svg>
      );
    }

    if (id === 'ip-segmentation') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0f172a" />
          <path d="M 0 0 L 96 0 L 82 58 L 0 68 Z" fill="#0284c7" fillOpacity="0.6" stroke="#f8fafc" strokeWidth="1.6" />
          <path d="M 96 0 L 220 0 L 220 52 L 136 66 L 82 58 Z" fill="#059669" fillOpacity="0.58" stroke="#f8fafc" strokeWidth="1.6" />
          <path d="M 0 68 L 82 58 L 122 120 L 0 120 Z" fill="#d97706" fillOpacity="0.6" stroke="#f8fafc" strokeWidth="1.6" />
          <path d="M 82 58 L 136 66 L 220 52 L 220 120 L 122 120 Z" fill="#e11d48" fillOpacity="0.52" stroke="#f8fafc" strokeWidth="1.6" />
          <text x="10" y="15" fill="#f8fafc" fontSize="8" fontFamily="monospace">WATERSHED BASIN REGIONS</text>
        </svg>
      );
    }

    if (id === 'ip-sift-hog') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#10151f" />
          <polygon points="36,102 98,30 162,102" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
          <rect x="132" y="54" width="60" height="48" fill="#172033" stroke="#475569" />
          {[
            { cx: 98, cy: 32, r: 14, dx: 12, dy: -8 },
            { cx: 54, cy: 82, r: 10, dx: -9, dy: -6 },
            { cx: 134, cy: 56, r: 12, dx: 10, dy: 9 },
            { cx: 186, cy: 56, r: 9, dx: 8, dy: -5 },
            { cx: 158, cy: 96, r: 11, dx: -8, dy: 7 },
          ].map((k, i) => (
            <g key={i}>
              <circle cx={k.cx} cy={k.cy} r={k.r} fill="none" stroke="#fbbf24" strokeWidth="1.6" />
              <line x1={k.cx} y1={k.cy} x2={k.cx + k.dx} y2={k.cy + k.dy} stroke="#ef4444" strokeWidth="2" />
              <circle cx={k.cx} cy={k.cy} r="2.2" fill="#ef4444" />
            </g>
          ))}
          <text x="10" y="15" fill="#fde68a" fontSize="8" fontFamily="monospace">SIFT 128-D KEYPOINTS</text>
        </svg>
      );
    }

    // ==================== AI & ML UNIQUE EXHIBITS ====================
    if (id === 'transformer') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111b" />
          {[36, 82, 134, 182].map((x1, i) =>
            [36, 82, 134, 182].map((x2, j) => (
              <line
                key={`${i}-${j}`}
                x1={x1}
                y1="28"
                x2={x2}
                y2="88"
                stroke={i === 2 && j === 0 ? '#ef4444' : i === 1 && j === 3 ? '#fbbf24' : '#60a5fa'}
                strokeOpacity={i === 2 && j === 0 ? 0.95 : 0.35}
                strokeWidth={i === 2 && j === 0 ? 2.4 : 1.1}
              />
            )),
          )}
          {[36, 82, 134, 182].map((x) => (
            <React.Fragment key={x}>
              <rect x={x - 13} y="16" width="26" height="14" rx="3" fill="#1e293b" stroke="#93c5fd" />
              <rect x={x - 13} y="86" width="26" height="14" rx="3" fill="#1e293b" stroke="#f87171" />
            </React.Fragment>
          ))}
        </svg>
      );
    }

    if (id === 'bert') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0e1420" />
          <path d="M 36 52 Q 74 16 110 50" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 184 52 Q 146 16 110 50" fill="none" stroke="#f43f5e" strokeWidth="2" />
          <rect x="16" y="54" width="44" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" />
          <text x="38" y="70" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">river</text>
          <rect x="82" y="50" width="56" height="32" rx="4" fill="#fbbf24" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="110" y="70" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace" fontWeight="700">[MASK]</text>
          <rect x="160" y="54" width="44" height="24" rx="4" fill="#1e293b" stroke="#f43f5e" />
          <text x="182" y="70" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">boats</text>
          <text x="110" y="106" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">← BIDIRECTIONAL ENCODER →</text>
        </svg>
      );
    }

    if (id === 'gpt-3') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d111a" />
          {/* Causal triangular attention matrix (left) */}
          {Array.from({ length: 16 }, (_, i) => {
            const r = Math.floor(i / 4);
            const c = i % 4;
            const visible = c <= r;
            return (
              <rect
                key={i}
                x={18 + c * 17}
                y={24 + r * 17}
                width="14"
                height="14"
                rx="2"
                fill={visible ? '#fb923c' : '#1e293b'}
                fillOpacity={visible ? 0.78 : 0.4}
              />
            );
          })}
          {/* Next-token probability bars (right) */}
          {[
            { w: 72, col: '#fbbf24', label: 'intel...' },
            { w: 46, col: '#fb923c', label: 'learn...' },
            { w: 24, col: '#f87171', label: 'agent...' },
          ].map((b, idx) => (
            <g key={idx}>
              <rect x="112" y={30 + idx * 24} width={b.w} height="13" rx="2" fill={b.col} />
              <text x="112" y={27 + idx * 24} fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">{b.label}</text>
            </g>
          ))}
          <text x="18" y="15" fill="#fdba74" fontSize="8" fontFamily="monospace">CAUSAL DECODER · P(xₜ | x&lt;t)</text>
        </svg>
      );
    }

    if (id === 'cnn') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d1320" />
          <rect x="16" y="22" width="44" height="74" rx="2" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.6" />
          <rect x="24" y="34" width="16" height="16" fill="#ef4444" fillOpacity="0.4" stroke="#f87171" />
          <path d="M 40 34 L 84 30 M 40 50 L 84 62" stroke="#f87171" strokeDasharray="3 2" />
          <rect x="84" y="28" width="34" height="60" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="132" y="38" width="24" height="42" rx="2" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
          <rect x="170" y="46" width="16" height="26" rx="2" fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" />
        </svg>
      );
    }

    if (id === 'resnet') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0e121c" />
          {/* Stacked Conv Layers */}
          <rect x="64" y="24" width="92" height="22" rx="4" fill="#1e293b" stroke="#60a5fa" />
          <text x="110" y="38" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">Conv + ReLU</text>
          <rect x="64" y="64" width="92" height="22" rx="4" fill="#1e293b" stroke="#60a5fa" />
          <text x="110" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">Conv F(x)</text>
          <line x1="110" y1="46" x2="110" y2="64" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Radiant amber identity skip highway */}
          <path d="M 40 16 L 40 100 L 100 100" fill="none" stroke="#fbbf24" strokeWidth="3" />
          <circle cx="110" cy="100" r="10" fill="#fbbf24" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="2" />
          <text x="110" y="104" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">+</text>
          <line x1="110" y1="86" x2="110" y2="90" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="14" y="62" fill="#fde68a" fontSize="9" fontFamily="monospace">x</text>
        </svg>
      );
    }

    if (id === 'rnn' || id === 'lstm') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d131d" />
          {/* Top protected LSTM cell state highway */}
          {id === 'lstm' && (
            <line x1="14" y1="28" x2="206" y2="28" stroke="#34d399" strokeWidth="2.8" />
          )}
          {[42, 110, 178].map((cx, i) => (
            <g key={cx}>
              <rect x={cx - 22} y="46" width="44" height="36" rx="6" fill="#1e293b" stroke={id === 'lstm' ? '#34d399' : '#f472b6'} strokeWidth="1.6" />
              <text x={cx} y="67" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontFamily="monospace" fontWeight="700">
                h{i + 1}
              </text>
              {i < 2 && <line x1={cx + 22} y1="64" x2={cx + 46} y2="64" stroke="#f87171" strokeWidth="2" />}
            </g>
          ))}
          <text x="14" y="106" fill="#94a3b8" fontSize="8" fontFamily="monospace">
            {id === 'lstm' ? 'PROTECTED CELL STATE + GATES' : 'SEQUENTIAL HIDDEN LOOP'}
          </text>
        </svg>
      );
    }

    if (id === 'vit') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d121d" />
          {/* 4x3 image patches */}
          {Array.from({ length: 12 }, (_, i) => {
            const r = Math.floor(i / 4);
            const c = i % 4;
            return (
              <rect
                key={i}
                x={18 + c * 22}
                y={26 + r * 22}
                width="19"
                height="19"
                rx="2"
                fill={i === 2 || i === 9 ? '#ef4444' : '#1e293b'}
                fillOpacity={i === 2 || i === 9 ? 0.45 : 0.9}
                stroke={i === 2 || i === 9 ? '#f87171' : '#38bdf8'}
              />
            );
          })}
          <path d="M 72 35 Q 112 10 132 58" fill="none" stroke="#f87171" strokeWidth="1.8" />
          <rect x="132" y="34" width="72" height="50" rx="5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.6" />
          <text x="168" y="62" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">Encoder</text>
        </svg>
      );
    }

    if (id === 'diffusion-models' || id === 'stable-diffusion') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b0f18" />
          {/* 3-stage darkroom denoising strip: static -> form -> sharp image */}
          <rect x="12" y="28" width="54" height="66" rx="2" fill="#1e293b" stroke="#64748b" strokeDasharray="2 2" />
          {[18, 28, 38, 48, 56, 24, 34, 46, 54, 20, 42, 58].map((px, i) => (
            <circle key={i} cx={px} cy={36 + ((i * 17) % 50)} r="1.6" fill="#cbd5e1" />
          ))}
          <rect x="83" y="28" width="54" height="66" rx="2" fill="#1b192b" stroke="#a78bfa" />
          <circle cx="110" cy="61" r="16" fill="#a78bfa" fillOpacity="0.3" stroke="#c4b5fd" strokeDasharray="3 2" />
          <rect x="154" y="28" width="54" height="66" rx="2" fill="#231926" stroke="#fbbf24" />
          <circle cx="181" cy="54" r="14" fill="#fbbf24" />
          <polygon points="158,92 178,66 204,92" fill="#34d399" fillOpacity="0.7" />
          <text x="12" y="17" fill="#fde68a" fontSize="8" fontFamily="monospace">t=1000 STATIC → t=0 IMAGE</text>
        </svg>
      );
    }

    if (id === 'gan') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#10131e" />
          <rect x="18" y="38" width="66" height="44" rx="5" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="51" y="64" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace" fontWeight="700">Forger G</text>
          <path d="M 84 52 L 132 52" stroke="#34d399" strokeWidth="2" />
          <path d="M 132 68 L 84 68" stroke="#f87171" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="136" y="38" width="66" height="44" rx="5" fill="#1e293b" stroke="#f43f5e" strokeWidth="1.6" />
          <text x="169" y="64" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="monospace" fontWeight="700">Critic D</text>
        </svg>
      );
    }

    if (id === 'vae') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d121d" />
          <polygon points="18,22 76,44 76,78 18,100" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="110" cy="61" r="18" fill="#fbbf24" fillOpacity="0.22" stroke="#fbbf24" strokeDasharray="3 2" />
          <text x="110" y="65" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">z~N</text>
          <polygon points="144,44 202,22 202,100 144,78" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
        </svg>
      );
    }

    if (id === 'clip-multimodal') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c111b" />
          {Array.from({ length: 16 }, (_, i) => {
            const r = Math.floor(i / 4);
            const c = i % 4;
            const diag = r === c;
            return (
              <rect
                key={i}
                x={62 + c * 24}
                y={18 + r * 22}
                width="20"
                height="18"
                rx="2"
                fill={diag ? '#34d399' : '#1e293b'}
                fillOpacity={diag ? 0.9 : 0.7}
                stroke={diag ? '#a7f3d0' : '#334155'}
              />
            );
          })}
          <text x="12" y="62" fill="#93c5fd" fontSize="8" fontFamily="monospace">IMG</text>
          <text x="110" y="114" textAnchor="middle" fill="#fde68a" fontSize="8" fontFamily="monospace">TEXT EMBEDDINGS</text>
        </svg>
      );
    }

    if (id === 'alphago') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#c79e63" />
          {[20, 40, 60, 80, 100].map((y) => (
            <line key={y} x1="20" y1={y} x2="200" y2={y} stroke="#3b2611" strokeWidth="1" />
          ))}
          {[40, 72, 104, 136, 168].map((x) => (
            <line key={x} x1={x} y1="12" x2={x} y2="108" stroke="#3b2611" strokeWidth="1" />
          ))}
          <circle cx="72" cy="40" r="8" fill="#111" />
          <circle cx="104" cy="60" r="8" fill="#f8fafc" stroke="#333" />
          <circle cx="136" cy="40" r="8" fill="#f8fafc" stroke="#333" />
          <circle cx="136" cy="80" r="8" fill="#111" />
          <circle cx="104" cy="80" r="10" fill="#10b981" fillOpacity="0.45" stroke="#065f46" strokeWidth="2" />
          <circle cx="104" cy="80" r="5" fill="#111" />
        </svg>
      );
    }

    if (id === 'q-learning-dqn' || id === 'policy-gradient-ppo' || id === 'rlhf') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d131d" />
          <path d="M 18 96 C 56 96, 78 24, 114 24 C 150 24, 166 96, 202 96" fill="#34d399" fillOpacity="0.18" stroke="#34d399" strokeWidth="2.2" />
          <line x1="88" y1="14" x2="88" y2="104" stroke="#f87171" strokeDasharray="3 3" />
          <line x1="140" y1="14" x2="140" y2="104" stroke="#f87171" strokeDasharray="3 3" />
          <text x="114" y="16" textAnchor="middle" fill="#fca5a5" fontSize="8" fontFamily="monospace">
            {id === 'rlhf' ? 'HUMAN REWARD + KL' : id === 'q-learning-dqn' ? 'Q*(s,a) VALUE' : 'PPO CLIP [1−ε, 1+ε]'}
          </text>
        </svg>
      );
    }

    if (id === 'rag' || id === 'multi-agent-systems') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c111b" />
          <rect x="16" y="20" width="52" height="22" rx="3" fill="#1e293b" stroke="#34d399" />
          <rect x="16" y="50" width="52" height="22" rx="3" fill="#1e293b" stroke="#38bdf8" />
          <rect x="16" y="80" width="52" height="22" rx="3" fill="#1e293b" stroke="#fbbf24" />
          <path d="M 68 31 L 128 60 M 68 61 L 128 60 M 68 91 L 128 60" stroke="#f87171" strokeWidth="1.6" />
          <circle cx="158" cy="60" r="24" fill="#1e293b" stroke="#f87171" strokeWidth="2" />
          <text x="158" y="64" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            {id === 'rag' ? 'LLM' : 'AGENT'}
          </text>
        </svg>
      );
    }

    if (id === 'svm' || id === 'decision-trees-rf' || id === 'k-means') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d121c" />
          {/* Scatter boundary exhibit */}
          <line x1="24" y1="106" x2="196" y2="16" stroke="#fbbf24" strokeWidth="2.2" />
          <line x1="10" y1="92" x2="178" y2="4" stroke="#fbbf24" strokeOpacity="0.4" strokeDasharray="3 3" />
          <line x1="42" y1="118" x2="210" y2="30" stroke="#fbbf24" strokeOpacity="0.4" strokeDasharray="3 3" />
          {[[42, 34], [64, 28], [52, 54], [84, 38]].map(([x, y], i) => (
            <circle key={`a-${i}`} cx={x} cy={y} r="5" fill="#38bdf8" />
          ))}
          {[[136, 78], [164, 68], [150, 96], [182, 84]].map(([x, y], i) => (
            <circle key={`b-${i}`} cx={x} cy={y} r="5" fill="#f43f5e" />
          ))}
        </svg>
      );
    }

    // ==================== BUSINESS INTELLIGENCE & ANALYTICS EXHIBITS ====================
    if (id === 'bi-foundations-oltp-olap' || id === 'bi-relational-sql' || id === 'paper-codd-1970') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b101b" />
          <text x="12" y="15" fill="#fde68a" fontSize="7.5" fontFamily="monospace">
            {id === 'bi-relational-sql' ? 'ANALYTICAL SQL · WINDOW OVER()' : 'OLTP (WRITES) → OLAP (INSIGHTS)'}
          </text>
          <rect x="14" y="26" width="76" height="62" rx="5" fill="#0ea5e9" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="22" y="40" fill="#bae6fd" fontSize="7.5" fontWeight="bold" fontFamily="monospace">OLTP (App)</text>
          <rect x="22" y="47" width="60" height="8" rx="2" fill="#38bdf8" fillOpacity="0.4" />
          <rect x="22" y="59" width="60" height="8" rx="2" fill="#38bdf8" fillOpacity="0.3" />
          <rect x="22" y="71" width="60" height="8" rx="2" fill="#38bdf8" fillOpacity="0.2" />
          <path d="M 94 57 L 122 57" stroke="#fbbf24" strokeWidth="2" markerEnd="none" />
          <polygon points="122,52 130,57 122,62" fill="#fbbf24" />
          <rect x="134" y="26" width="72" height="62" rx="5" fill="#f59e0b" fillOpacity="0.16" stroke="#fbbf24" strokeWidth="1.3" />
          <text x="141" y="40" fill="#fef3c7" fontSize="7.5" fontWeight="bold" fontFamily="monospace">OLAP (BI)</text>
          <rect x="143" y="64" width="12" height="18" rx="1.5" fill="#34d399" />
          <rect x="159" y="54" width="12" height="28" rx="1.5" fill="#fbbf24" />
          <rect x="175" y="46" width="12" height="36" rx="1.5" fill="#a78bfa" />
          <text x="12" y="109" fill="#94a3b8" fontSize="7" fontFamily="monospace">RELATIONAL TABLES · JOINS · CTEs</text>
        </svg>
      );
    }

    if (id === 'bi-dimensional-star-schema') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b111c" />
          <text x="12" y="15" fill="#fde68a" fontSize="7.5" fontFamily="monospace">KIMBALL STAR SCHEMA</text>
          <line x1="110" y1="62" x2="42" y2="38" stroke="#fbbf24" strokeWidth="1.5" />
          <line x1="110" y1="62" x2="178" y2="38" stroke="#fbbf24" strokeWidth="1.5" />
          <line x1="110" y1="62" x2="42" y2="88" stroke="#fbbf24" strokeWidth="1.5" />
          <line x1="110" y1="62" x2="178" y2="88" stroke="#fbbf24" strokeWidth="1.5" />
          {/* Center Fact */}
          <rect x="82" y="46" width="56" height="32" rx="5" fill="#d97706" fillOpacity="0.45" stroke="#fbbf24" strokeWidth="1.7" />
          <text x="110" y="60" textAnchor="middle" fill="#fef3c7" fontSize="7.5" fontWeight="bold" fontFamily="monospace">FACT</text>
          <text x="110" y="71" textAnchor="middle" fill="#fde68a" fontSize="6.5" fontFamily="monospace">Sales ($)</text>
          {/* 4 Dimensions */}
          {[
            { x: 14, y: 26, l: 'Dim_Date' },
            { x: 150, y: 26, l: 'Dim_Prod' },
            { x: 14, y: 78, l: 'Dim_Cust' },
            { x: 150, y: 78, l: 'Dim_Store' },
          ].map((d) => (
            <g key={d.l}>
              <rect x={d.x} y={d.y} width="56" height="20" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
              <text x={d.x + 28} y={d.y + 13} textAnchor="middle" fill="#bae6fd" fontSize="6.5" fontFamily="monospace">{d.l}</text>
            </g>
          ))}
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">1-HOP JOINS · SCD TYPE 2 HISTORY</text>
        </svg>
      );
    }

    if (id === 'bi-etl-elt-pipelines' || id === 'bi-data-lakehouse' || id === 'paper-lakehouse-2021') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b101b" />
          <text x="12" y="15" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">
            {id === 'bi-etl-elt-pipelines' ? 'MODERN ELT · dbt SQL DAG' : 'MEDALLION LAKEHOUSE · ICEBERG'}
          </text>
          {[
            { x: 14, label: 'BRONZE', sub: 'Raw Data', c: '#d97706', bg: '#78350f' },
            { x: 82, label: 'SILVER', sub: 'Cleaned', c: '#94a3b8', bg: '#334155' },
            { x: 150, label: 'GOLD', sub: 'Star KPIs', c: '#fbbf24', bg: '#854d0e' },
          ].map((tier, idx) => (
            <g key={tier.label}>
              <rect x={tier.x} y="32" width="56" height="54" rx="6" fill={tier.bg} fillOpacity="0.45" stroke={tier.c} strokeWidth="1.5" />
              <text x={tier.x + 28} y="54" textAnchor="middle" fill="#f8fafc" fontSize="7.5" fontWeight="bold" fontFamily="monospace">{tier.label}</text>
              <text x={tier.x + 28} y="68" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">{tier.sub}</text>
              {idx < 2 && <line x1={tier.x + 56} y1="59" x2={tier.x + 68} y2="59" stroke="#34d399" strokeWidth="1.8" />}
            </g>
          ))}
          <text x="12" y="109" fill="#94a3b8" fontSize="7" fontFamily="monospace">ACID PARQUET · TIME TRAVEL · BI+ML</text>
        </svg>
      );
    }

    if (id === 'bi-columnar-warehouses') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0a101b" />
          <text x="12" y="15" fill="#7dd3fc" fontSize="7.5" fontFamily="monospace">COLUMNAR PARQUET · 50× SCAN</text>
          {[
            { x: 18, l: 'Date', active: false },
            { x: 56, l: 'Region', active: true },
            { x: 94, l: 'SKU', active: false },
            { x: 132, l: 'Rev $', active: true },
            { x: 170, l: 'Notes', active: false },
          ].map((col) => (
            <g key={col.l}>
              <rect
                x={col.x}
                y="24"
                width="32"
                height="68"
                rx="4"
                fill={col.active ? '#10b981' : '#1e293b'}
                fillOpacity={col.active ? 0.34 : 0.7}
                stroke={col.active ? '#34d399' : '#475569'}
                strokeWidth={col.active ? 1.6 : 1}
              />
              <text x={col.x + 16} y="37" textAnchor="middle" fill={col.active ? '#d1fae5' : '#94a3b8'} fontSize="6.5" fontWeight="bold" fontFamily="monospace">{col.l}</text>
              <text x={col.x + 16} y="64" textAnchor="middle" fill={col.active ? '#6ee7b7' : '#64748b'} fontSize="6" fontFamily="monospace">{col.active ? 'READ' : 'SKIP'}</text>
            </g>
          ))}
          <text x="12" y="111" fill="#cbd5e1" fontSize="7" fontFamily="monospace">COLUMN PRUNING + SIMD VECTORIZED</text>
        </svg>
      );
    }

    if (id === 'bi-olap-cubes-slice-dice' || id === 'paper-gray-datacube-1997') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c101b" />
          <text x="12" y="15" fill="#c4b5fd" fontSize="7.5" fontFamily="monospace">OLAP DATA CUBE · SLICE &amp; DICE</text>
          {/* Isometric 3D cube */}
          <polygon points="110,24 162,44 110,64 58,44" fill="#8b5cf6" fillOpacity="0.38" stroke="#c4b5fd" strokeWidth="1.4" />
          <polygon points="58,44 110,64 110,98 58,78" fill="#38bdf8" fillOpacity="0.28" stroke="#7dd3fc" strokeWidth="1.4" />
          <polygon points="162,44 110,64 110,98 162,78" fill="#f59e0b" fillOpacity="0.32" stroke="#fde68a" strokeWidth="1.4" />
          <text x="110" y="47" textAnchor="middle" fill="#ede9fe" fontSize="7" fontFamily="monospace">TIME</text>
          <text x="82" y="75" textAnchor="middle" fill="#e0f2fe" fontSize="7" fontFamily="monospace">REGION</text>
          <text x="138" y="75" textAnchor="middle" fill="#fef3c7" fontSize="7" fontFamily="monospace">PROD</text>
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">ROLL-UP · DRILL-DOWN · LIVE LAB</text>
        </svg>
      );
    }

    if (id === 'bi-kpi-metrics-semantic' || id === 'bi-data-visualization-dashboards') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b1019" />
          <text x="12" y="15" fill="#fde68a" fontSize="7.5" fontFamily="monospace">
            {id === 'bi-kpi-metrics-semantic' ? 'SEMANTIC LAYER · 1 SOURCE TRUTH' : 'EXECUTIVE DASHBOARD · TUFTE'}
          </text>
          {/* 3 KPI tiles */}
          <rect x="14" y="23" width="60" height="24" rx="4" fill="#1e293b" stroke="#34d399" strokeWidth="1.1" />
          <text x="20" y="34" fill="#94a3b8" fontSize="6" fontFamily="monospace">REVENUE</text>
          <text x="20" y="43" fill="#6ee7b7" fontSize="8" fontWeight="bold" fontFamily="monospace">$14.8M</text>
          <rect x="80" y="23" width="60" height="24" rx="4" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.1" />
          <text x="86" y="34" fill="#94a3b8" fontSize="6" fontFamily="monospace">MARGIN</text>
          <text x="86" y="43" fill="#fde68a" fontSize="8" fontWeight="bold" fontFamily="monospace">64.2%</text>
          <rect x="146" y="23" width="60" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.1" />
          <text x="152" y="34" fill="#94a3b8" fontSize="6" fontFamily="monospace">NDR</text>
          <text x="152" y="43" fill="#7dd3fc" fontSize="8" fontWeight="bold" fontFamily="monospace">118%</text>
          {/* Trend sparkline */}
          <path d="M 16 88 L 48 80 L 82 83 L 116 68 L 152 62 L 200 54" fill="none" stroke="#34d399" strokeWidth="2.2" />
          <circle cx="200" cy="54" r="3.5" fill="#34d399" />
          <text x="12" y="111" fill="#94a3b8" fontSize="7" fontFamily="monospace">HIGH DATA-INK · ZERO METRIC DRIFT</text>
        </svg>
      );
    }

    if (id === 'bi-ab-testing-causal' || id === 'bi-data-governance-quality' || id === 'bi-augmented-ai-analytics') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b101b" />
          <text x="12" y="15" fill="#f9a8d4" fontSize="7.5" fontFamily="monospace">
            {id === 'bi-ab-testing-causal'
              ? 'A/B EXPERIMENT · CAUSAL LIFT'
              : id === 'bi-data-governance-quality'
                ? 'DATA GOVERNANCE · LINEAGE & SLA'
                : 'AI DATA ANALYST · TEXT-TO-SQL'}
          </text>
          {id === 'bi-ab-testing-causal' ? (
            <>
              <path d="M 22 92 Q 74 26, 126 92" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.8" />
              <path d="M 86 92 Q 138 22, 192 92" fill="#34d399" fillOpacity="0.28" stroke="#34d399" strokeWidth="1.8" />
              <text x="58" y="46" fill="#bae6fd" fontSize="7" fontFamily="monospace">Control A</text>
              <text x="132" y="38" fill="#a7f3d0" fontSize="7" fontFamily="monospace">Lift +4.8%</text>
            </>
          ) : id === 'bi-data-governance-quality' ? (
            <>
              <rect x="20" y="30" width="52" height="54" rx="5" fill="#1e293b" stroke="#34d399" strokeWidth="1.4" />
              <text x="46" y="55" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">SLA ✓</text>
              <text x="46" y="68" textAnchor="middle" fill="#94a3b8" fontSize="6" fontFamily="monospace">Fresh</text>
              <rect x="84" y="30" width="52" height="54" rx="5" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.4" />
              <text x="110" y="55" textAnchor="middle" fill="#fde68a" fontSize="7.5" fontFamily="monospace">RBAC</text>
              <text x="110" y="68" textAnchor="middle" fill="#94a3b8" fontSize="6" fontFamily="monospace">PII Mask</text>
              <rect x="148" y="30" width="52" height="54" rx="5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.4" />
              <text x="174" y="55" textAnchor="middle" fill="#ddd6fe" fontSize="7.5" fontFamily="monospace">DAG</text>
              <text x="174" y="68" textAnchor="middle" fill="#94a3b8" fontSize="6" fontFamily="monospace">Lineage</text>
            </>
          ) : (
            <>
              <rect x="14" y="28" width="192" height="22" rx="4" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.2" />
              <text x="22" y="42" fill="#ede9fe" fontSize="7" fontFamily="monospace">"Why did EU margin dip in Q4?"</text>
              <rect x="14" y="60" width="192" height="28" rx="4" fill="#064e3b" fillOpacity="0.45" stroke="#34d399" strokeWidth="1.3" />
              <text x="22" y="72" fill="#6ee7b7" fontSize="6.5" fontFamily="monospace">SELECT prod, SUM(margin) FROM gold_sales</text>
              <text x="22" y="83" fill="#fde68a" fontSize="6.5" fontFamily="monospace">→ Verified via Semantic Layer + RBAC ✓</text>
            </>
          )}
          <text x="12" y="111" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            {id === 'bi-ab-testing-causal'
              ? 'p-VALUE · COHORTS · NO PEEKING'
              : id === 'bi-data-governance-quality'
                ? 'DATA CONTRACTS · ZERO SILENT BUGS'
                : 'RAG SEMANTIC SQL · VERIFIED CHARTS'}
          </text>
        </svg>
      );
    }

    // ==================== DATA STRUCTURES & ALGORITHMS EXHIBITS ====================
    if (id === 'dsa-big-o-complexity') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c101b" />
          <text x="12" y="15" fill="#c4b5fd" fontSize="7.5" fontFamily="monospace">BIG-O GROWTH CURVES</text>
          <line x1="20" y1="98" x2="206" y2="98" stroke="#334155" strokeWidth="1" />
          <line x1="20" y1="22" x2="20" y2="98" stroke="#334155" strokeWidth="1" />
          {/* O(1) */}
          <line x1="20" y1="92" x2="202" y2="92" stroke="#34d399" strokeWidth="1.8" />
          <text x="174" y="88" fill="#6ee7b7" fontSize="6.5" fontFamily="monospace">O(1)</text>
          {/* O(log n) */}
          <path d="M 20 94 Q 70 84, 202 80" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="158" y="76" fill="#7dd3fc" fontSize="6.5" fontFamily="monospace">O(log n)</text>
          {/* O(n log n) */}
          <path d="M 20 96 Q 115 74, 196 42" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <text x="142" y="45" fill="#fde68a" fontSize="6.5" fontFamily="monospace">O(n log n)</text>
          {/* O(n^2) */}
          <path d="M 20 96 Q 72 86, 118 24" fill="none" stroke="#f87171" strokeWidth="2.2" />
          <text x="98" y="29" fill="#fca5a5" fontSize="6.5" fontFamily="monospace">O(n²)</text>
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">INPUT SIZE n → SCALABILITY</text>
        </svg>
      );
    }

    if (id === 'dsa-arrays-linked-lists') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b111b" />
          <text x="12" y="15" fill="#7dd3fc" fontSize="7.5" fontFamily="monospace">ARRAY (CONTIGUOUS RAM · O(1))</text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={16 + i * 31} y="22" width="28" height="22" rx="3" fill="#0ea5e9" fillOpacity="0.24" stroke="#38bdf8" strokeWidth="1.2" />
              <text x={24 + i * 31} y="36" fill="#e0f2fe" fontSize="7.5" fontFamily="monospace">{(i + 1) * 7}</text>
            </g>
          ))}
          <text x="12" y="62" fill="#f9a8d4" fontSize="7.5" fontFamily="monospace">LINKED LIST (POINTERS · O(1) SPLICE)</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={16 + i * 68} y="70" width="44" height="22" rx="4" fill="#ec4899" fillOpacity="0.2" stroke="#f472b6" strokeWidth="1.2" />
              <line x1={46 + i * 68} y1="70" x2={46 + i * 68} y2="92" stroke="#f472b6" strokeWidth="1" />
              <text x={24 + i * 68} y="84" fill="#fce7f3" fontSize="7.5" fontFamily="monospace">N{i + 1}</text>
              {i < 2 && <line x1={60 + i * 68} y1="81" x2={82 + i * 68} y2="81" stroke="#fbbf24" strokeWidth="1.6" />}
            </g>
          ))}
          <text x="12" y="111" fill="#94a3b8" fontSize="7" fontFamily="monospace">L1 CACHE LOCALITY vs. DYNAMIC LINKS</text>
        </svg>
      );
    }

    if (id === 'dsa-stacks-queues') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c101a" />
          <text x="14" y="15" fill="#c4b5fd" fontSize="7.5" fontFamily="monospace">STACK (LIFO)</text>
          <text x="116" y="15" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">QUEUE (FIFO)</text>
          {/* Stack bucket */}
          <path d="M 22 26 L 22 96 L 82 96 L 82 26" fill="none" stroke="#8b5cf6" strokeWidth="1.6" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="27" y={74 - i * 19} width="50" height="15" rx="3" fill="#8b5cf6" fillOpacity={0.28 + i * 0.2} stroke="#c4b5fd" strokeWidth="1" />
          ))}
          {/* Queue pipe */}
          <line x1="112" y1="44" x2="206" y2="44" stroke="#10b981" strokeWidth="1.4" />
          <line x1="112" y1="74" x2="206" y2="74" stroke="#10b981" strokeWidth="1.4" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={118 + i * 28} y="49" width="22" height="20" rx="3" fill="#10b981" fillOpacity={0.3 + i * 0.18} stroke="#6ee7b7" strokeWidth="1" />
          ))}
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">DFS / CALL STACK · BFS / SCHEDULER</text>
        </svg>
      );
    }

    if (id === 'dsa-hash-tables') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c111b" />
          <text x="12" y="15" fill="#fde68a" fontSize="7.5" fontFamily="monospace">HASH MAP · h(key) mod m → O(1)</text>
          <rect x="12" y="28" width="52" height="18" rx="3" fill="#f59e0b" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="1.2" />
          <text x="18" y="40" fill="#fef3c7" fontSize="7" fontFamily="monospace">"attn"</text>
          <rect x="12" y="62" width="52" height="18" rx="3" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="18" y="74" fill="#e0f2fe" fontSize="7" fontFamily="monospace">"gpu"</text>
          <rect x="82" y="44" width="38" height="24" rx="5" fill="#6d28d9" fillOpacity="0.45" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="90" y="59" fill="#ede9fe" fontSize="7.5" fontFamily="monospace">h(k)</text>
          <line x1="64" y1="37" x2="82" y2="52" stroke="#fbbf24" strokeWidth="1.4" />
          <line x1="64" y1="71" x2="82" y2="60" stroke="#38bdf8" strokeWidth="1.4" />
          {[0, 1, 2, 3].map((b) => (
            <g key={b}>
              <rect x="148" y={22 + b * 20} width="58" height="16" rx="3" fill={b === 1 || b === 3 ? '#10b981' : '#1e293b'} fillOpacity={b === 1 || b === 3 ? 0.35 : 0.8} stroke={b === 1 || b === 3 ? '#34d399' : '#475569'} strokeWidth="1" />
              <text x="154" y={33 + b * 20} fill="#e2e8f0" fontSize="6.5" fontFamily="monospace">[{b}] {b === 1 ? 'val₁' : b === 3 ? 'val₂' : '—'}</text>
            </g>
          ))}
          <line x1="120" y1="51" x2="148" y2="50" stroke="#fbbf24" strokeWidth="1.4" />
          <line x1="120" y1="60" x2="148" y2="90" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">LOAD FACTOR α ≤ 0.75 · CHAINING</text>
        </svg>
      );
    }

    if (id === 'dsa-binary-search-divide' || id === 'dsa-sorting-algorithms' || id === 'paper-quicksort-1961') {
      const bars = [22, 46, 30, 68, 40, 82, 56, 92];
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b101b" />
          <text x="12" y="15" fill="#a78bfa" fontSize="7.5" fontFamily="monospace">
            {id === 'dsa-binary-search-divide' ? 'BINARY SEARCH · HALVING O(log n)' : 'DIVIDE & CONQUER SORT · O(n log n)'}
          </text>
          {bars.map((h, i) => (
            <rect
              key={i}
              x={20 + i * 23}
              y={98 - h * 0.72}
              width="16"
              height={h * 0.72}
              rx="2.5"
              fill={i === 3 ? '#f59e0b' : i < 3 ? '#38bdf8' : '#34d399'}
              fillOpacity="0.82"
            />
          ))}
          <line x1="108" y1="22" x2="108" y2="100" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2" />
          <text x="12" y="112" fill="#cbd5e1" fontSize="7" fontFamily="monospace">
            {id === 'dsa-binary-search-divide' ? 'LO ← MID → HI · 10⁹ IN 30 STEPS' : 'PIVOT / MERGE · Ω(n log n) OPTIMAL'}
          </text>
        </svg>
      );
    }

    if (id === 'dsa-trees-bst-heaps' || id === 'dsa-tries-strings') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0b111a" />
          <text x="12" y="15" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">
            {id === 'dsa-tries-strings' ? 'PREFIX TRIE · O(|w|) LOOKUP' : 'BALANCED BST & MIN-HEAP'}
          </text>
          <line x1="110" y1="32" x2="66" y2="60" stroke="#34d399" strokeWidth="1.5" />
          <line x1="110" y1="32" x2="154" y2="60" stroke="#34d399" strokeWidth="1.5" />
          <line x1="66" y1="60" x2="42" y2="88" stroke="#38bdf8" strokeWidth="1.4" />
          <line x1="66" y1="60" x2="90" y2="88" stroke="#38bdf8" strokeWidth="1.4" />
          <line x1="154" y1="60" x2="132" y2="88" stroke="#a78bfa" strokeWidth="1.4" />
          <line x1="154" y1="60" x2="178" y2="88" stroke="#a78bfa" strokeWidth="1.4" />
          {[
            { x: 110, y: 32, t: id === 'dsa-tries-strings' ? '•' : '50', c: '#f59e0b' },
            { x: 66, y: 60, t: id === 'dsa-tries-strings' ? 'n' : '25', c: '#34d399' },
            { x: 154, y: 60, t: id === 'dsa-tries-strings' ? 't' : '75', c: '#34d399' },
            { x: 42, y: 88, t: id === 'dsa-tries-strings' ? 'e' : '12', c: '#38bdf8' },
            { x: 90, y: 88, t: id === 'dsa-tries-strings' ? 'o' : '38', c: '#38bdf8' },
            { x: 132, y: 88, t: id === 'dsa-tries-strings' ? 'r' : '64', c: '#a78bfa' },
            { x: 178, y: 88, t: id === 'dsa-tries-strings' ? 'o' : '90', c: '#a78bfa' },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r="10" fill="#111827" stroke={n.c} strokeWidth="1.6" />
              <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#f8fafc" fontSize="7.5" fontFamily="monospace">{n.t}</text>
            </g>
          ))}
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            {id === 'dsa-tries-strings' ? 'AUTOCOMPLETE · BPE TOKENIZERS' : 'LOGARITHMIC HEIGHT · B+ TREES'}
          </text>
        </svg>
      );
    }

    if (id === 'dsa-graphs-bfs-dfs' || id === 'dsa-shortest-paths-astar' || id === 'paper-dijkstra-1959' || id === 'paper-astar-1968') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0a0f1a" />
          <text x="12" y="15" fill="#fde68a" fontSize="7.5" fontFamily="monospace">
            {id === 'dsa-graphs-bfs-dfs' ? 'GRAPHS · BFS / DFS / DAG TOPO' : 'DIJKSTRA & A* · f(n)=g(n)+h(n)'}
          </text>
          {/* Graph edges */}
          <line x1="34" y1="64" x2="86" y2="38" stroke="#475569" strokeWidth="1.5" />
          <line x1="34" y1="64" x2="88" y2="86" stroke="#f59e0b" strokeWidth="2.4" />
          <line x1="86" y1="38" x2="146" y2="42" stroke="#475569" strokeWidth="1.5" />
          <line x1="88" y1="86" x2="146" y2="42" stroke="#f59e0b" strokeWidth="2.4" />
          <line x1="146" y1="42" x2="192" y2="66" stroke="#f59e0b" strokeWidth="2.4" />
          <line x1="88" y1="86" x2="192" y2="66" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 2" />
          {[
            { x: 34, y: 64, l: 'S', c: '#34d399' },
            { x: 86, y: 38, l: 'A', c: '#64748b' },
            { x: 88, y: 86, l: 'B', c: '#fbbf24' },
            { x: 146, y: 42, l: 'C', c: '#fbbf24' },
            { x: 192, y: 66, l: 'G', c: '#f87171' },
          ].map((v) => (
            <g key={v.l}>
              <circle cx={v.x} cy={v.y} r="10.5" fill="#0f172a" stroke={v.c} strokeWidth="1.8" />
              <text x={v.x} y={v.y + 3} textAnchor="middle" fill="#f8fafc" fontSize="8" fontWeight="bold" fontFamily="monospace">{v.l}</text>
            </g>
          ))}
          <text x="12" y="112" fill="#94a3b8" fontSize="7" fontFamily="monospace">OPTIMAL ROUTE · O((V+E) log V)</text>
        </svg>
      );
    }

    if (id === 'dsa-dynamic-programming' || id === 'dsa-greedy-union-find') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0c101a" />
          <text x="12" y="15" fill="#f9a8d4" fontSize="7.5" fontFamily="monospace">
            {id === 'dsa-dynamic-programming' ? 'DP MEMO TABLE · BELLMAN OPTIMAL' : 'GREEDY MST & UNION-FIND α(n)'}
          </text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={26 + c * 34}
                y={26 + r * 22}
                width="28"
                height="18"
                rx="3"
                fill={r === 2 && c === 4 ? '#10b981' : (r + c) % 2 === 0 ? '#8b5cf6' : '#38bdf8'}
                fillOpacity={r === 2 && c === 4 ? 0.75 : 0.25}
                stroke={r === 2 && c === 4 ? '#6ee7b7' : '#64748b'}
                strokeWidth="1"
              />
            )),
          )}
          <text x="12" y="111" fill="#cbd5e1" fontSize="7" fontFamily="monospace">
            {id === 'dsa-dynamic-programming' ? 'OVERLAPPING SUBPROBLEMS → O(n·W)' : 'PATH COMPRESSION · KRUSKAL MST'}
          </text>
        </svg>
      );
    }

    if (id === 'backpropagation' || id === 'gradient-descent' || id === 'adam-optimizer') {
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full">
          <rect width="220" height="120" fill="#0d121d" />
          <path d="M 16 24 Q 110 132 204 24" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
          <path d="M 42 52 L 66 72 L 94 82 L 110 85" fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="42" cy="52" r="4.5" fill="#f87171" />
          <circle cx="110" cy="85" r="6" fill="#34d399" stroke="#fff" strokeWidth="1.5" />
          <text x="14" y="16" fill="#93c5fd" fontSize="8" fontFamily="monospace">
            {id === 'backpropagation' ? '∂L/∂w REVERSE CHAIN' : '∇L DESCENT VALLEY'}
          </text>
        </svg>
      );
    }

    if (node.category === 'researcher') {
      const initials = node.label
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#1a1410]">
          <img
            src="/detective/photo-mainframe.jpg"
            alt={node.label}
            draggable={false}
            className="h-full w-full object-cover opacity-35 sepia-[0.75] contrast-125"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/75 via-black/25 to-transparent">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-200/50 bg-[#1a1410]/80 font-editorial text-lg font-bold text-amber-100">
              {initials}
            </div>
            <span className="mt-1 font-typewriter text-[8px] uppercase tracking-widest text-amber-200/80">
              PIONEER · {node.year}
            </span>
          </div>
        </div>
      );
    }

    // Fallback documentary photograph (varied between mainframe & chalkboard)
    const useMainframe = node.year <= 2012 || id.includes('alexnet') || id.includes('mlp');
    return (
      <img
        src={useMainframe ? '/detective/photo-mainframe.jpg' : '/detective/photo-chalkboard.jpg'}
        alt={node.label}
        draggable={false}
        className="h-full w-full object-cover brightness-[0.82] contrast-[1.12] sepia-[0.18]"
      />
    );
  };

  return (
    <div className={`relative h-full w-full overflow-hidden ${isLocked ? 'blur-sm brightness-50' : ''}`}>
      {renderGraphic()}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_rgba(0,0,0,0.55)]" />
    </div>
  );
};
