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
  {x: W * 0.14, y: H * 0.74, r: 170, n: 3, w: 0.05},
  {x: W * 0.87, y: H * 0.26, r: 135, n: 6, w: -0.04},
  {x: W * 0.6, y: H * 0.88, r: 100, n: 4, w: 0.06},
  {x: W * 0.36, y: H * 0.14, r: 80, n: 5, w: -0.07},
];

// Bintang: titik kecil berkelip yang hanyut sangat pelan (lapisan terjauh).
const STARS = Array.from({length: 150}, (_, i) => ({
  x: rand(i * 2.37 + 11) * W,
  y: rand(i * 6.13 + 4) * H,
  r: 0.7 + rand(i * 3.3 + 7) * 1.6,
  ph: rand(i * 4.9 + 2) * Math.PI * 2,
  sp: 0.6 + rand(i * 1.1 + 5) * 1.6,
  c: rand(i * 7.3 + 1) > 0.8 ? C.gold : rand(i * 5.1) > 0.5 ? C.cyan : '#cfe0ff',
}));

// Debu cahaya yang naik pelan sambil bergoyang (seperti seri fisika).
const DUST = Array.from({length: 60}, (_, i) => ({
  x: rand(i * 3.1 + 21) * W,
  y: rand(i * 5.7 + 9) * H,
  r: 1.2 + rand(i * 9.3) * 2.4,
  s: 5 + rand(i * 1.7) * 12,
  ph: rand(i * 2.9) * Math.PI * 2,
  c: [C.cyan, C.gold, C.mint, C.violet][i % 4],
}));

// "Gelembung" bernuansa simetri: lingkaran, segitiga, heksagon tipis yang naik pelan sambil berputar.
const BUBBLES = Array.from({length: 26}, (_, i) => ({
  x: rand(i * 4.3 + 1) * W,
  r: 5 + rand(i * 2.1) * 11,
  s: 16 + rand(i * 6.7) * 24,
  ph: rand(i * 8.9) * 10,
  n: [0, 3, 6, 4][i % 4],
  c: [C.cyan, C.gold, C.mint, C.violet][(i * 3) % 4],
}));

// Rumus besar transparan yang hanyut mendatar (tekstur latar, khas seri fisika).
const FORMULAS = [
  'nᵢ = (1/h) Σ g χ(R) χᵢ(R)',
  'Γ = A₁ + B₁ + B₂',
  'Σ χ(R)² = h',
  'det R = ±1',
  'χ(E) = dimensi',
  'σ² = E    i² = E',
  '∫ ψ* μ ψ dτ ≠ 0',
  'Γ₃N = Γtrans + Γrot + Γvib',
];
const FORM = FORMULAS.map((txt, i) => ({
  txt,
  y: 150 + i * 100,
  size: 54 + (i % 3) * 22,
  speed: (8 + (i % 4) * 3.5) * (i % 2 ? -1 : 1),
  off: rand(i * 7.7 + 3) * (W + 900),
  c: [C.gold, C.cyan, C.mint, C.violet][i % 4],
}));

const poly = (n: number, r: number, a0: number) =>
  Array.from({length: n}, (_, k) => {
    const a = a0 + (2 * Math.PI * k) / n;
    return `${k ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  }).join(' ') + 'Z';

// Oktahedron kawat yang berputar pelan di pojok (proyeksi sederhana).
const OCTA: [number, number, number][] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const OCTA_E: [number, number][] = [];
for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) if (Math.abs(OCTA[a].reduce((s, v, k) => s + v * OCTA[b][k], 0)) < 0.1) OCTA_E.push([a, b]);
const Wire: React.FC<{cx: number; cy: number; r: number; t: number; col: string; op: number; ph: number}> = ({cx, cy, r, t, col, op, ph}) => {
  const ay = t * 0.18 + ph;
  const ax = 0.5 + 0.2 * Math.sin(t * 0.11 + ph);
  const pts = OCTA.map(([x, y, z]) => {
    const x1 = x * Math.cos(ay) + z * Math.sin(ay);
    const z1 = -x * Math.sin(ay) + z * Math.cos(ay);
    const y1 = y * Math.cos(ax) - z1 * Math.sin(ax);
    const z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
    return [cx + r * x1, cy + r * y1, z2];
  });
  return (
    <g opacity={op}>
      {OCTA_E.map(([a, b], k) => (
        <path key={k} d={`M${pts[a][0].toFixed(1)},${pts[a][1].toFixed(1)} L${pts[b][0].toFixed(1)},${pts[b][1].toFixed(1)}`} stroke={col} strokeWidth={1.6} strokeOpacity={0.55 + 0.45 * ((pts[a][2] + pts[b][2]) / 4 + 0.5)} />
      ))}
      {pts.map((p, k) => (
        <circle key={k} cx={p[0]} cy={p[1]} r={3.5 + 1.5 * p[2]} fill={col} />
      ))}
    </g>
  );
};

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
        {/* bintang berkelip (lapisan terjauh) */}
        {STARS.map((s, i) => {
          const x = (((s.x - t * 1.5) % W) + W) % W;
          const tw = 0.5 + 0.5 * Math.sin(t * s.sp + s.ph);
          return <circle key={`s${i}`} cx={x} cy={s.y} r={s.r} fill={s.c} opacity={(0.12 + 0.45 * tw * tw) * Math.min(1, x / 60, (W - x) / 60)} />;
        })}
        {/* kisi heksagonal: dibungkus dengan periode tepat (√3·r, 3r) agar tidak meloncat */}
        <g mask="url(#hexmask)" style={{translate: `${(t * 4) % HEX_PX}px ${(t * 2.3) % HEX_PY}px`}}>
          <path d={HEX_GRID} fill="none" stroke="#8fb4ff" strokeOpacity={0.075} strokeWidth={1.2} />
        </g>
        {/* gelombang tipis yang berjalan di atas & bawah */}
        {[0, 1].map((k) => {
          const base = k ? 1010 : 170;
          const pts = Array.from({length: 49}, (_, i) => {
            const x = (i / 48) * W;
            const y = base + 18 * Math.sin(x * 0.006 + t * (k ? 0.7 : -0.55) + k * 2) * Math.sin(x * 0.0017 + t * 0.2);
            return `${i ? 'L' : 'M'}${x.toFixed(0)},${y.toFixed(1)}`;
          }).join(' ');
          return <path key={`w${k}`} d={pts} fill="none" stroke={k ? C.gold : C.cyan} strokeOpacity={0.1} strokeWidth={2} />;
        })}
        {/* oktahedron kawat berputar di pojok */}
        <Wire cx={1760} cy={880} r={120} t={t} col={C.cyan} op={0.16} ph={0} />
        <Wire cx={170} cy={250} r={85} t={-t * 1.3} col={C.gold} op={0.14} ph={1.7} />
        {/* cincin unsur simetri yang berputar pelan, dengan titik yang mengorbit */}
        {RINGS.map((g, i) => {
          const a = (t * g.w * 180) / Math.PI;
          return (
            <g key={`r${i}`} transform={`translate(${g.x + 30 * Math.sin(t * 0.03 + i)} ${g.y + 24 * Math.cos(t * 0.025 + i)}) rotate(${a})`} opacity={0.12}>
              <circle r={g.r} fill="none" stroke={C.gold} strokeWidth={1.8} strokeDasharray="4 14" />
              {Array.from({length: g.n}, (_, k) => {
                const b = (2 * Math.PI * k) / g.n;
                return <line key={k} x1={0} y1={0} x2={g.r * Math.cos(b)} y2={g.r * Math.sin(b)} stroke={C.cyan} strokeWidth={1.4} />;
              })}
              {Array.from({length: g.n}, (_, k) => {
                const b = (2 * Math.PI * k) / g.n;
                return <circle key={`d${k}`} cx={g.r * Math.cos(b)} cy={g.r * Math.sin(b)} r={6} fill={C.cyan} />;
              })}
            </g>
          );
        })}
        {/* rumus besar transparan yang hanyut mendatar */}
        {FORM.map((g, i) => {
          const span = W + 900;
          const x = ((((g.off + t * g.speed) % span) + span) % span) - 450;
          const edge = Math.min(1, (x + 450) / 350, (W + 450 - x) / 350);
          return (
            <text key={`f${i}`} x={x} y={g.y + 12 * Math.sin(t * 0.3 + i)} fontFamily="'Source Serif 4', serif" fontStyle="italic" fontSize={g.size} fill={g.c} opacity={0.06 * Math.max(0, edge)}>
              {g.txt}
            </text>
          );
        })}
        {/* simbol simetri melayang naik (memudar di kedua ujung → tanpa muncul mendadak) */}
        {GHOSTS.map((g, i) => {
          const span = H + 240;
          const u = ((t * g.v + g.off) % span + span) % span;
          const frac = u / span;
          const y = H + 120 - u;
          const x = g.x + 26 * Math.sin(t * 0.07 + g.off);
          const op = 0.12 * Math.sin(Math.PI * frac) * (0.6 + 0.4 * Math.sin(t * 0.5 + i));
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
        {/* gelembung bentuk simetri yang naik */}
        {BUBBLES.map((b, i) => {
          const span = H + 120;
          const y = H + 60 - ((((b.ph * 100 + t * b.s) % span) + span) % span);
          const x = b.x + 20 * Math.sin(t * 0.7 + i * 1.7);
          const edge = Math.min(1, (H + 60 - y) / 200, (y + 60) / 260);
          const r = b.r * (1 + 0.25 * (1 - y / H));
          return (
            <g key={`b${i}`} opacity={0.28 * Math.max(0, edge)} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              {b.n ? <path d={poly(b.n, r, t * 0.4 + i)} fill="none" stroke={b.c} strokeWidth={1.6} strokeLinejoin="round" /> : <circle r={r} fill="none" stroke={b.c} strokeWidth={1.6} />}
              <circle cx={-r * 0.3} cy={-r * 0.3} r={Math.max(1.2, r * 0.22)} fill="#fff" opacity={0.6} />
            </g>
          );
        })}
        {/* debu cahaya naik */}
        {DUST.map((d, i) => {
          const y = (((d.y - t * d.s) % H) + H) % H;
          const tw = 0.35 + 0.35 * Math.sin(t * 0.9 + d.ph);
          return <circle key={`d${i}`} cx={d.x + 14 * Math.sin(t * 0.2 + d.ph)} cy={y} r={d.r} fill={d.c} opacity={tw * Math.min(1, y / 120, (H - y) / 120)} />;
        })}
        {BOKEH.map((b, i) => {
          const x = ((b.x + t * 10 * b.speed * b.depth) % (W + 80)) - 40;
          const y = b.y + Math.sin(t * 0.3 * b.speed + b.phase) * 30 * b.depth;
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.8 * b.speed + b.phase));
          return <circle key={i} cx={x} cy={y} r={b.r * b.depth} fill={b.hue} opacity={0.06 + 0.2 * b.depth * tw} />;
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
