// Komponen grup F (c60, electronic, chiral, carvone, optical, recap): bola atom berwarna bebas,
// spektrum garis, kapsul irep, tangan, token/reseptor kiral, fasor cahaya terpolarisasi.
import React from 'react';
import {C, FONT} from '../theme';
import {bond, proj, type Cam, type Item, type V3} from './vbC';

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt : v * amt))));
  return `rgb(${ch((n >> 16) & 255)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
};

/* ------------------------------------------------------------------ */
/* Bola atom berwarna bebas (kompleks kobalt, alena, dll.).              */
/* ------------------------------------------------------------------ */
export const GCOL: Record<string, string> = {
  Co: '#d9739a',
  Cl: '#2fc46e',
  O: '#ff4d63',
  N: '#4f7dff',
  H: '#f2f5ff',
  C: '#59627a',
  F: '#a8ec6a',
  Br: '#b0343f',
};
export const GFDefs: React.FC = () => (
  <defs>
    {Object.entries(GCOL).map(([k, col]) => (
      <radialGradient key={k} id={`gf-ball-${k}`} cx="36%" cy="32%" r="72%">
        <stop offset="0%" stopColor={shade(col, 0.8)} />
        <stop offset="30%" stopColor={shade(col, 0.2)} />
        <stop offset="72%" stopColor={col} />
        <stop offset="100%" stopColor={shade(col, -0.65)} />
      </radialGradient>
    ))}
  </defs>
);

export const gBall = (cam: Cam, o: {pos: V3; el: string; r?: number; label?: string | null; opacity?: number; ring?: string; ringP?: number}): Item | null => {
  const op = o.opacity ?? 1;
  if (op <= 0.005) return null;
  const p = proj(o.pos, cam);
  const rr = o.r ?? 0.34;
  const R = rr * cam.s * p.f;
  const el = o.el in GCOL ? o.el : 'C';
  const text = o.label === undefined ? null : o.label;
  const dark = el === 'H' || el === 'F';
  return {
    depth: p.depth - rr * 0.2,
    el: (
      <g opacity={op}>
        {o.ring && (o.ringP ?? 0) > 0.01 ? <circle cx={p.X} cy={p.Y} r={R + 8} fill="none" stroke={o.ring} strokeWidth={4} opacity={o.ringP} /> : null}
        <circle cx={p.X} cy={p.Y} r={R} fill={`url(#gf-ball-${el})`} />
        <ellipse cx={p.X - R * 0.32} cy={p.Y - R * 0.38} rx={R * 0.3} ry={R * 0.18} fill="#fff" opacity={0.4} transform={`rotate(-30 ${p.X - R * 0.32} ${p.Y - R * 0.38})`} />
        {text && R > 10 ? (
          <text x={p.X} y={p.Y + R * 0.03} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={R * (text.length > 1 ? 0.62 : 0.8)} fill={dark ? '#1d2440' : '#fff'}>
            {text}
          </text>
        ) : null}
      </g>
    ),
  };
};

export type GAtom = {el: string; pos: V3; r?: number; label?: string | null};
/** Molekul sederhana: atom + ikatan, dengan transformasi tf. */
export const gMol = (cam: Cam, atoms: GAtom[], bonds: [number, number, number?][], o: {tf?: (v: V3) => V3; opacity?: number; bw?: number; ring?: (i: number) => [string, number] | null} = {}): Item[] => {
  const op = o.opacity ?? 1;
  if (op <= 0.005) return [];
  const tf = o.tf ?? ((v: V3) => v);
  const P = atoms.map((a) => tf(a.pos));
  const out: (Item | null)[] = [];
  for (const [a, b, ord] of bonds) {
    const it = bond(cam, {a: P[a], b: P[b], order: ord ?? 1, width: o.bw ?? 0.12, opacity: op});
    if (it) out.push({...it, depth: Math.max(proj(P[a], cam).depth, proj(P[b], cam).depth) + 0.05});
  }
  atoms.forEach((a, i) => {
    const r = o.ring?.(i) ?? null;
    out.push(gBall(cam, {pos: P[i], el: a.el, r: a.r, label: a.label, opacity: op, ring: r?.[0], ringP: r?.[1]}));
  });
  return out.filter((x): x is Item => !!x);
};

/* ------------------------------------------------------------------ */
/* Spektrum garis (stik) — IR jingga / Raman sian.                       */
/* ------------------------------------------------------------------ */
export type Stick = {nu: number; h: number; p: number; color?: string; label?: React.ReactNode; lit?: number};
export const StickSpectrum: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  nu0: number;
  nu1: number;
  sticks: Stick[];
  color: string;
  title?: string;
  ticks?: number[];
  opacity?: number;
  t: number;
  labelSize?: number;
  down?: boolean;
}> = ({x, y, w, h, nu0, nu1, sticks, color, title, ticks = [], opacity = 1, t, labelSize = 24, down}) => {
  if (opacity <= 0.003) return null;
  const X = (nu: number) => x + ((nu0 - nu) / (nu0 - nu1)) * w;
  const base = down ? y + 12 : y + h;
  return (
    <g opacity={opacity}>
      <rect x={x - 18} y={y - 18} width={w + 36} height={h + 62} rx={14} fill="rgba(8,12,28,0.72)" stroke={C.faint} strokeWidth={1.5} />
      <line x1={x} y1={base} x2={x + w} y2={base} stroke={C.muted} strokeWidth={2} />
      {ticks.map((tk) => (
        <g key={tk}>
          <line x1={X(tk)} y1={y + h} x2={X(tk)} y2={y + h + 7} stroke={C.muted} strokeWidth={2} />
          <text x={X(tk)} y={y + h + 27} textAnchor="middle" fontFamily={FONT.mono} fontSize={18} fill={C.muted}>
            {tk}
          </text>
        </g>
      ))}
      {title ? (
        <text x={x + 4} y={y + 8} fontFamily={FONT.sans} fontWeight={700} fontSize={24} fill={color} dominantBaseline="central">
          {title}
        </text>
      ) : null}
      {sticks.map((s, k) => {
        if (s.p <= 0.003) return null;
        const xx = X(s.nu);
        const col = s.color ?? color;
        const hh = (h - 30) * s.h * clamp01(s.p);
        const y2 = down ? base + hh : base - hh;
        const lit = s.lit ?? 0;
        const br = 0.75 + 0.25 * Math.sin(t * 2.4 + k * 1.3);
        return (
          <g key={k}>
            <line x1={xx} y1={base} x2={xx} y2={y2} stroke={col} strokeWidth={14} strokeOpacity={0.16 * br + 0.2 * lit} strokeLinecap="round" />
            <line x1={xx} y1={base} x2={xx} y2={y2} stroke={col} strokeWidth={4.5} strokeLinecap="round" />
            {s.label ? (
              <text x={xx} y={down ? y2 + 26 : y2 - 22} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={labelSize} fill={col} opacity={clamp01(s.p * 2 - 1)} style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.9)', strokeWidth: 4}}>
                {s.label}
              </text>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Kapsul irep (HTML).                                                  */
/* ------------------------------------------------------------------ */
const hex2 = (a: number) => Math.round(clamp01(a) * 255).toString(16).padStart(2, '0');
export const Chip: React.FC<{children: React.ReactNode; color?: string; p?: number; lit?: number; size?: number}> = ({children, color = C.mint, p = 1, lit = 0, size = 44}) => (
  <span
    style={{
      display: 'inline-block',
      padding: '2px 18px 6px',
      margin: '0 4px',
      borderRadius: 999,
      border: `2px solid ${color}`,
      background: `${color}${hex2(0.1 + 0.12 * lit)}`,
      boxShadow: `0 0 ${10 + 24 * lit}px ${color}${hex2(0.14 + 0.3 * lit)}`,
      color,
      fontFamily: FONT.serif,
      fontStyle: 'italic',
      fontSize: size,
      lineHeight: 1.15,
      opacity: p,
      transform: `scale(${0.85 + 0.15 * p + 0.06 * lit})`,
      verticalAlign: 'middle',
    }}
  >
    {children}
  </span>
);

/* ------------------------------------------------------------------ */
/* Tangan (telapak menghadap penonton; tangan kiri: ibu jari di kanan).  */
/* ------------------------------------------------------------------ */
const HAND_SHAPES = (
  <>
    <rect x={-42} y={-20} width={84} height={82} rx={24} />
    <rect x={-43} y={-70} width={20} height={70} rx={10} />
    <rect x={-20} y={-96} width={20} height={96} rx={10} />
    <rect x={3} y={-102} width={20} height={102} rx={10} />
    <rect x={26} y={-90} width={20} height={90} rx={10} />
    <rect x={36} y={-14} width={24} height={66} rx={12} transform="rotate(28 48 48)" />
  </>
);
export const Hand: React.FC<{x: number; y: number; s?: number; right?: boolean; opacity?: number; rot?: number; tint?: string}> = ({x, y, s = 1, right, opacity = 1, rot = 0, tint = '#f0c9a8'}) =>
  opacity <= 0.001 ? null : (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${right ? -s : s} ${s})`}>
      <g fill={tint} stroke="#7a4f36" strokeWidth={9} strokeLinejoin="round">
        {HAND_SHAPES}
      </g>
      <g fill="#f3d2b6">{HAND_SHAPES}</g>
      <path d="M-30,20 Q0,34 30,16" fill="none" stroke="#c99a78" strokeWidth={3} />
      <path d="M-28,40 Q0,48 26,36" fill="none" stroke="#c99a78" strokeWidth={3} />
    </g>
  );

/* ------------------------------------------------------------------ */
/* Token kiral & reseptor ("sarung tangan" protein).                     */
/* ------------------------------------------------------------------ */
const TOKEN: [number, number][] = [
  [-1.3, -0.7],
  [1.3, -0.7],
  [1.3, 0],
  [0.8, 0],
  [0.8, 0.85],
  [0.2, 0.85],
  [0.2, 0],
  [-0.6, 0],
  [-0.6, -0.3],
  [-1.1, -0.3],
  [-1.1, 0],
  [-1.3, 0],
];
const RECEPTOR: [number, number][] = [
  [-1.8, 0],
  [-1.05, 0],
  [-1.05, -0.28],
  [-0.65, -0.28],
  [-0.65, 0],
  [0.15, 0],
  [0.15, 0.92],
  [0.85, 0.92],
  [0.85, 0],
  [1.8, 0],
  [1.8, 1.55],
  [-1.8, 1.55],
];
const polyD = (pts: [number, number][], x: number, y: number, u: number, flip = false) => `M${pts.map(([a, b]) => `${(x + (flip ? -a : a) * u).toFixed(1)},${(y + b * u).toFixed(1)}`).join(' L')} Z`;
export const Token: React.FC<{x: number; y: number; u: number; flip?: boolean; color: string; label: string; opacity?: number; glow?: number}> = ({x, y, u, flip, color, label, opacity = 1, glow = 0}) =>
  opacity <= 0.001 ? null : (
    <g opacity={opacity}>
      <path d={polyD(TOKEN, x, y, u, flip)} fill="none" stroke={color} strokeWidth={16} strokeOpacity={0.3 * glow} strokeLinejoin="round" />
      <path d={polyD(TOKEN, x, y, u, flip)} fill={color} fillOpacity={0.85} stroke="#fff" strokeOpacity={0.7} strokeWidth={2.5} strokeLinejoin="round" />
      <text x={x} y={y - 0.36 * u} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={u * 0.55} fill="#0b1022">
        {label}
      </text>
    </g>
  );
export const Receptor: React.FC<{x: number; y: number; u: number; t: number; opacity?: number; glow?: number}> = ({x, y, u, t, opacity = 1, glow = 0}) =>
  opacity <= 0.001 ? null : (
    <g opacity={opacity}>
      <path d={polyD(RECEPTOR, x, y, u)} fill="#2a2152" stroke={C.violet} strokeWidth={3} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((k) => (
        <circle key={k} cx={x + (-1.4 + 0.7 * k) * u} cy={y + (1.05 + 0.12 * Math.sin(t * 1.6 + k)) * u} r={u * 0.13} fill={C.violet} opacity={0.35} />
      ))}
      <path d={polyD(RECEPTOR, x, y, u)} fill="none" stroke={C.mint} strokeWidth={10} strokeOpacity={0.35 * glow} strokeLinejoin="round" />
    </g>
  );

/* ------------------------------------------------------------------ */
/* Fasor medan listrik (lingkaran + vektor).                             */
/* ------------------------------------------------------------------ */
/** Panah 2D dengan kepala segitiga (tanpa filter). */
export const Vec2: React.FC<{x1: number; y1: number; x2: number; y2: number; color: string; width?: number; opacity?: number; head?: number}> = ({x1, y1, x2, y2, color, width = 5, opacity = 1, head = 16}) => {
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1.5 || opacity <= 0.003) return null;
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const hh = Math.min(head, L * 0.6);
  const bx = x2 - ux * hh;
  const by = y2 - uy * hh;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${bx - uy * hh * 0.5},${by + ux * hh * 0.5} L${bx + uy * hh * 0.5},${by - ux * hh * 0.5} Z`} fill={color} />
    </g>
  );
};

/** Sel/tabung sampel polarimeter (silinder mendatar). */
export const SmallCell: React.FC<{x: number; y: number; w: number; h: number; tint: string; opacity?: number; fill?: number}> = ({x, y, w, h, tint, opacity = 1, fill = 1}) =>
  opacity <= 0.003 ? null : (
    <g opacity={opacity}>
      <rect x={x} y={y - h / 2} width={w} height={h} rx={h / 2} fill={tint} fillOpacity={0.16 * fill} stroke="#c8d6ff" strokeOpacity={0.65} strokeWidth={3} />
      <rect x={x + 14} y={y - h / 2 + 8} width={w - 28} height={6} rx={3} fill="#fff" opacity={0.18} />
      <ellipse cx={x} cy={y} rx={10} ry={h / 2} fill="rgba(200,215,255,0.08)" stroke="#c8d6ff" strokeOpacity={0.65} strokeWidth={3} />
      <ellipse cx={x + w} cy={y} rx={10} ry={h / 2} fill="rgba(200,215,255,0.08)" stroke="#c8d6ff" strokeOpacity={0.65} strokeWidth={3} />
    </g>
  );
