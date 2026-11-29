import React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {rand} from '../anim';
import {C, H, MOOD_TINT, W} from '../theme';
import {TIMELINE} from '../timeline.ts';

const BOKEH = Array.from({length: 46}, (_, i) => ({
  x: rand(i * 3.1) * W,
  y: rand(i * 7.7 + 1) * H,
  r: 2 + rand(i * 1.3) * 7,
  depth: 0.2 + rand(i * 5.9) * 0.8,
  speed: 0.15 + rand(i * 2.2) * 0.5,
  phase: rand(i * 9.4) * Math.PI * 2,
  hue: rand(i * 4.4) > 0.72 ? C.gold : C.cyan,
}));

const tintAt = (t: number) => {
  const scenes = TIMELINE.scenes;
  const stops: number[] = [];
  const colors: string[] = [];
  scenes.forEach((s) => {
    stops.push(s.start + 0.01, Math.max(s.start + 0.02, s.end - 1.5));
    colors.push(MOOD_TINT[s.mood], MOOD_TINT[s.mood]);
  });
  return interpolateColors(t, stops, colors);
};

const hexPath = (cx: number, cy: number, r: number) =>
  Array.from({length: 6}, (_, k) => {
    const a = (Math.PI / 3) * k + Math.PI / 6;
    return `${k === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ') + 'Z';

// Kisi heksagonal halus — penghormatan untuk referensi sarang lebah, dan juga cincin benzena.
const HEX_GRID = (() => {
  const r = 46;
  const dx = Math.sqrt(3) * r;
  const dy = 1.5 * r;
  const parts: string[] = [];
  for (let row = -1; row < H / dy + 2; row++) {
    for (let col = -1; col < W / dx + 2; col++) {
      parts.push(hexPath(col * dx + (row % 2 ? dx / 2 : 0), row * dy, r));
    }
  }
  return parts.join(' ');
})();

const HEX_PX = Math.sqrt(3) * 46;
const HEX_PY = 3 * 46;

type GP = [string, boolean?][];
const GH_SYMS: GP[] = [
  [['C'], ['2v', true]], [['σ'], ['v', true]], [['χ(R)']], [['Γ'], ['3N', true]], [['T'], ['d', true]], [['D'], ['6h', true]],
  [['S'], ['4', true]], [['i']], [['C'], ['3', true]], [['A'], ['1', true]], [['E']], [['n'], ['i', true], [' = 1/h Σ gχχ']],
  [['O'], ['h', true]], [['σ'], ['h', true]], [['B'], ['2', true]], [['I'], ['h', true]], [['C'], ['∞v', true]], [['t'], ['2g', true]],
];
const GHOSTS = GH_SYMS.map((parts, i) => ({
  parts,
  x: 80 + rand(i * 6.3 + 2) * (W - 260),
  v: 9 + rand(i * 2.9) * 10,
  off: rand(i * 8.1 + 3) * (H + 240),
  size: 34 + rand(i * 3.7) * 30,
  col: rand(i * 1.9) > 0.5 ? C.gold : C.cyan,
}));
const RINGS = [
  {x: W * 0.16, y: H * 0.72, r: 150, n: 3, w: 0.05},
  {x: W * 0.86, y: H * 0.28, r: 120, n: 6, w: -0.04},
  {x: W * 0.58, y: H * 0.86, r: 90, n: 4, w: 0.06},
];

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const tint = tintAt(t);
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at ${50 + 8 * Math.sin(t * 0.05)}% ${42 + 6 * Math.cos(t * 0.04)}%, ${tint} 0%, ${C.bg2} 45%, ${C.bg} 100%)`,
        }}
      />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="hexfade" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="hexmask">
            <rect width={W} height={H} fill="url(#hexfade)" />
          </mask>
        </defs>
        {/* kisi heksagonal: dibungkus dengan periode tepat (√3·r, 3r) agar tidak meloncat */}
        <g mask="url(#hexmask)" style={{translate: `${(t * 4) % HEX_PX}px ${(t * 2.3) % HEX_PY}px`}}>
          <path d={HEX_GRID} fill="none" stroke="#8fb4ff" strokeOpacity={0.06} strokeWidth={1.2} />
        </g>
        {/* cincin unsur simetri yang berputar pelan */}
        {RINGS.map((g, i) => {
          const a = (t * g.w * 180) / Math.PI;
          return (
            <g key={`r${i}`} transform={`translate(${g.x + 30 * Math.sin(t * 0.03 + i)} ${g.y + 24 * Math.cos(t * 0.025 + i)}) rotate(${a})`} opacity={0.05}>
              <circle r={g.r} fill="none" stroke={C.gold} strokeWidth={1.5} strokeDasharray="4 14" />
              {Array.from({length: g.n}, (_, k) => {
                const b = (2 * Math.PI * k) / g.n;
                return <line key={k} x1={0} y1={0} x2={g.r * Math.cos(b)} y2={g.r * Math.sin(b)} stroke={C.cyan} strokeWidth={1.2} />;
              })}
            </g>
          );
        })}
        {/* simbol simetri melayang (memudar di kedua ujung → tanpa muncul mendadak) */}
        {GHOSTS.map((g, i) => {
          const span = H + 240;
          const u = ((t * g.v + g.off) % span + span) % span;
          const frac = u / span;
          const y = H + 120 - u;
          const x = g.x + 26 * Math.sin(t * 0.07 + g.off);
          const op = 0.075 * Math.sin(Math.PI * frac) * (0.6 + 0.4 * Math.sin(t * 0.5 + i));
          return (
            <text key={`g${i}`} x={x} y={y} fontFamily="'Source Serif 4', serif" fontStyle="italic" fontSize={g.size} fill={g.col} opacity={Math.max(0, op)}>
              {g.parts.map(([str, sub], k) =>
                sub ? (
                  <tspan key={k} baselineShift="sub" fontSize={g.size * 0.62}>
                    {str}
                  </tspan>
                ) : (
                  <tspan key={k}>{str}</tspan>
                ),
              )}
            </text>
          );
        })}
        {BOKEH.map((b, i) => {
          const x = ((b.x + t * 10 * b.speed * b.depth) % (W + 80)) - 40;
          const y = b.y + Math.sin(t * 0.3 * b.speed + b.phase) * 30 * b.depth;
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.8 * b.speed + b.phase));
          return <circle key={i} cx={x} cy={y} r={b.r * b.depth} fill={b.hue} opacity={0.05 + 0.18 * b.depth * tw} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 75% at 50% 48%, transparent 55%, rgba(0,0,0,0.72) 100%)'}} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'overlay'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 12} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={H} filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
