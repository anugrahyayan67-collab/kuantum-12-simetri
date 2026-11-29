// Komponen grup E (mo, water, nh3ch4, modes, gamma3n, irraman, exclusion):
// air di bidang yz (σv′(yz) = bidang molekul, mengikuti buku), mode getaran berpusat massa tetap,
// panah koordinat x/y/z, kapsul irep, garis coret, spektrum mini, tingkat MO.
import React from 'react';
import {C, FONT} from '../theme';
import {type Cam, type Item, type V3, add, mul, norm, proj, sub} from './vbC';
import {type Mode, type Mol, Vec} from './syD';
import {molDraw} from './syC';

export const IREP_COL = {a1: C.mint, a2: C.violet, b1: C.gold, b2: C.blue, e: C.gold, t2: C.gold} as const;
export const AX_COL = {x: C.pink, y: C.violet, z: C.blue} as const;

const MASS: Record<string, number> = {H: 1, C: 12, N: 14, O: 16};
const D2R = Math.PI / 180;

/* ------------------------------------------------------------------ */
/* Air di bidang yz, O di atas, pusat massa di titik asal.               */
/* ------------------------------------------------------------------ */
const OH = 0.958;
const HALF = 52.25 * D2R;
const HY = OH * Math.sin(HALF);
const HZ = OH * Math.cos(HALF);
const OZ = (2 * HZ) / 18;
export const waterYZ = (labels = false): Mol => ({
  atoms: [
    {pos: [0, 0, OZ], el: 'O', q: -0.66},
    {pos: [0, -HY, OZ - HZ], el: 'H', q: 0.33, label: labels ? '1' : undefined},
    {pos: [0, HY, OZ - HZ], el: 'H', q: 0.33, label: labels ? '2' : undefined},
  ],
  bonds: [
    {a: 0, b: 1},
    {a: 0, b: 2},
  ],
});

/** Seimbangkan atom pusat agar pusat massa diam. */
const balance = (mol: Mol, d: Mode, centre = 0): Mode => {
  const out = d.map((v) => [...v] as V3);
  let p: V3 = [0, 0, 0];
  mol.atoms.forEach((a, i) => {
    if (i !== centre) p = add(p, mul(d[i], MASS[a.el] ?? 12));
  });
  out[centre] = mul(p, -1 / (MASS[mol.atoms[centre].el] ?? 12));
  return out;
};

export type WMode = 'sym' | 'bend' | 'asym';
/** Mode normal air (skematis) di bidang yz. */
export const waterModeYZ = (kind: WMode): Mode => {
  const m = waterYZ();
  const u1 = norm(sub(m.atoms[1].pos, m.atoms[0].pos));
  const u2 = norm(sub(m.atoms[2].pos, m.atoms[0].pos));
  // tegak lurus ikatan di bidang molekul, menutup sudut HOH
  const p1: V3 = [0, -u1[2], u1[1]];
  const p2: V3 = [0, u2[2], -u2[1]];
  const fix = (v: V3, toward: number): V3 => (v[1] * toward >= 0 ? v : mul(v, -1));
  const d: Mode =
    kind === 'sym' ? [[0, 0, 0], u1, u2] : kind === 'asym' ? [[0, 0, 0], u1, mul(u2, -1)] : [[0, 0, 0], mul(fix(p1, 1), 1.3), mul(fix(p2, -1), 1.3)];
  return balance(m, d);
};

/** Geser atom sesuai mode (amplitudo amp, simpangan s ∈ [−1, 1]). */
export const displace = (mol: Mol, mode: Mode, amp: number, s: number): Mol => ({
  ...mol,
  atoms: mol.atoms.map((a, i) => ({...a, pos: add(a.pos, mul(mode[i] ?? [0, 0, 0], amp * s))})),
});

/** Terapkan transformasi titik ke molekul. */
export const tfMol = (mol: Mol, f: (v: V3) => V3): Mol => ({...mol, atoms: mol.atoms.map((a) => ({...a, pos: f(a.pos)}))});

/* ------------------------------------------------------------------ */
/* Panah koordinat & panah 3D bertitik awal.                            */
/* ------------------------------------------------------------------ */
/** Tiga panah x, y, z pada sebuah atom (di atas molekul). dirs boleh ditransformasi. */
export const triad = (
  cam: Cam,
  o: {pos: V3; len?: number; opacity?: number; dirs?: [V3, V3, V3]; start?: number; labels?: number; width?: number},
): Item[] => {
  const op = o.opacity ?? 1;
  if (op <= 0.003) return [];
  const L = o.len ?? 0.62;
  const st = o.start ?? 0.2;
  const dirs = o.dirs ?? ([[1, 0, 0], [0, 1, 0], [0, 0, 1]] as [V3, V3, V3]);
  const keys = ['x', 'y', 'z'] as const;
  return dirs.map((d, k) => {
    const a = add(o.pos, mul(d, st));
    const b = add(o.pos, mul(d, st + L));
    const A = proj(a, cam);
    const B = proj(b, cam);
    const T = proj(add(o.pos, mul(d, st + L + 0.16)), cam);
    const col = AX_COL[keys[k]];
    return {
      depth: -40 - k,
      el: (
        <g opacity={op}>
          <Vec x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} color={col} width={o.width ?? 4.5} head={16} halo={false} />
          {(o.labels ?? 1) > 0.01 ? (
            <text
              x={T.X}
              y={T.Y}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={FONT.serif}
              fontStyle="italic"
              fontWeight={600}
              fontSize={24}
              fill={col}
              opacity={o.labels ?? 1}
              style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.9)', strokeWidth: 4}}
            >
              {keys[k]}
            </text>
          ) : null}
        </g>
      ),
    };
  });
};

/* ------------------------------------------------------------------ */
/* Teks & kapsul.                                                       */
/* ------------------------------------------------------------------ */
export type Parts = [string, ('sub' | 'sup')?][];

/** Teks SVG bersubskrip (latar gelap tipis). */
export const Tx: React.FC<{
  x: number;
  y: number;
  parts: Parts;
  size?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  opacity?: number;
  font?: 'sans' | 'serif' | 'mono';
  italic?: boolean;
}> = ({x, y, parts, size = 30, color = C.ink, anchor = 'middle', weight = 600, opacity = 1, font = 'sans', italic}) =>
  opacity <= 0.002 ? null : (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontFamily={FONT[font]}
      fontSize={size}
      fontWeight={weight}
      fill={color}
      opacity={opacity}
      fontStyle={italic ? 'italic' : undefined}
      style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.88)', strokeWidth: size * 0.12}}
    >
      {parts.map(([s, k], i) =>
        k ? (
          <tspan key={i} baselineShift={k === 'sub' ? 'sub' : 'super'} fontSize={size * 0.64}>
            {s}
          </tspan>
        ) : (
          <tspan key={i}>{s}</tspan>
        ),
      )}
    </text>
  );

/** Label irep huruf kecil/besar: irep('a', '1') → a₁. */
export const ir = (g: string, s = ''): Parts => (s ? [[g], [s, 'sub']] : [[g]]);

/** Kapsul irep berwarna (SVG). */
export const Chip: React.FC<{x: number; y: number; parts: Parts; color: string; opacity?: number; w?: number; size?: number; lit?: number}> = ({
  x,
  y,
  parts,
  color,
  opacity = 1,
  w = 64,
  size = 26,
  lit = 0,
}) =>
  opacity <= 0.002 ? null : (
    <g opacity={opacity}>
      {lit > 0.01 ? <rect x={x - w / 2 - 7} y={y - size * 0.72 - 7} width={w + 14} height={size * 1.44 + 14} rx={size * 0.72 + 7} fill={color} opacity={0.2 * lit} /> : null}
      <rect x={x - w / 2} y={y - size * 0.72} width={w} height={size * 1.44} rx={size * 0.72} fill={`${color}22`} stroke={color} strokeWidth={2} />
      <Tx x={x} y={y - 1} parts={parts} size={size} color={color} font="serif" italic weight={600} />
    </g>
  );

/** Garis coret merah yang tergambar dari kiri (p 0..1). */
export const Strike: React.FC<{x1: number; x2: number; y: number; p: number; color?: string; width?: number; tilt?: number}> = ({x1, x2, y, p, color = C.red, width = 5, tilt = -6}) =>
  p <= 0.002 ? null : (
    <line x1={x1} y1={y - tilt / 2} x2={x1 + (x2 - x1) * p} y2={y - tilt / 2 + tilt * p} stroke={color} strokeWidth={width} strokeLinecap="round" opacity={Math.min(1, p * 8)} />
  );

/* ------------------------------------------------------------------ */
/* Spektrum garis mini (IR / Raman).                                    */
/* ------------------------------------------------------------------ */
export type Stick = {nu: number; h: number; p: number; color?: string; label?: string};
/** Spektrum garis: sumbu ν̃ menurun ke kanan, puncak naik dari garis dasar. */
export const MiniSpec: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  sticks: Stick[];
  nu0?: number;
  nu1?: number;
  title: string;
  color: string;
  t: number;
  opacity?: number;
  ticks?: number[];
}> = ({x, y, w, h, sticks, nu0 = 4000, nu1 = 400, title, color, t, opacity = 1, ticks = [4000, 3000, 2000, 1000]}) => {
  if (opacity <= 0.002) return null;
  const X = (nu: number) => x + ((nu0 - nu) / (nu0 - nu1)) * w;
  const base = y + h;
  const N = 300;
  const pts: string[] = [];
  for (let k = 0; k <= N; k++) {
    const nu = nu0 + ((nu1 - nu0) * k) / N;
    let a = 0;
    for (const s of sticks) a += s.p * s.h * Math.exp(-(((nu - s.nu) / 40) ** 2));
    pts.push(`${k ? 'L' : 'M'}${X(nu).toFixed(1)},${(base - 6 - (h - 30) * a + 0.8 * Math.sin(nu * 0.11 + t * 3)).toFixed(1)}`);
  }
  return (
    <g opacity={opacity}>
      <rect x={x - 16} y={y - 44} width={w + 32} height={h + 92} rx={16} fill="rgba(8,12,28,0.72)" stroke={color} strokeOpacity={0.45} strokeWidth={2} />
      <text x={x} y={y - 18} fontFamily={FONT.sans} fontWeight={700} fontSize={26} fill={color}>
        {title}
      </text>
      <line x1={x} y1={base} x2={x + w} y2={base} stroke={C.muted} strokeWidth={2} />
      {ticks.map((tk) => (
        <g key={tk}>
          <line x1={X(tk)} y1={base} x2={X(tk)} y2={base + 7} stroke={C.muted} strokeWidth={2} />
          <text x={X(tk)} y={base + 26} textAnchor="middle" fontFamily={FONT.mono} fontSize={18} fill={C.muted}>
            {tk}
          </text>
        </g>
      ))}
      <path d={pts.join(' ')} fill="none" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
      {sticks.map((s, i) =>
        s.label ? (
          <text
            key={i}
            x={X(s.nu)}
            y={base - 6 - (h - 30) * s.h - 18}
            textAnchor="middle"
            fontFamily={FONT.serif}
            fontStyle="italic"
            fontSize={24}
            fill={s.color ?? color}
            opacity={s.p}
            style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.88)', strokeWidth: 3}}
          >
            ν
            <tspan baselineShift="sub" fontSize={16}>
              {s.label}
            </tspan>
          </text>
        ) : null,
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Lain-lain.                                                           */
/* ------------------------------------------------------------------ */
/** Tanda "gerak lambat" kecil dengan ikon jam pasir berputar. */
export const SlowTag: React.FC<{x: number; y: number; t: number; opacity?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, t, opacity = 1, anchor = 'start'}) =>
  opacity <= 0.002 ? null : (
    <g opacity={opacity}>
      <g transform={`translate(${anchor === 'start' ? x + 12 : anchor === 'end' ? x - 168 : x - 78} ${y}) rotate(${(t * 40) % 360})`}>
        <circle r={11} fill="none" stroke={C.muted} strokeWidth={2.5} />
        <line x1={0} y1={0} x2={0} y2={-8} stroke={C.muted} strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <text x={anchor === 'start' ? x + 32 : anchor === 'end' ? x - 148 : x - 58} y={y} dominantBaseline="central" fontFamily={FONT.mono} fontSize={22} fill={C.muted}>
        gerak lambat
      </text>
    </g>
  );

/** Busur penanda (kurung kurawal datar) di bawah rentang x1..x2. */
export const Brace: React.FC<{x1: number; x2: number; y: number; p: number; color?: string; h?: number}> = ({x1, x2, y, p, color = C.muted, h = 14}) => {
  if (p <= 0.002) return null;
  const m = (x1 + x2) / 2;
  const d = `M${x1},${y} Q${x1},${y + h} ${x1 + h},${y + h} L${m - h},${y + h} Q${m},${y + h} ${m},${y + 2 * h} Q${m},${y + h} ${m + h},${y + h} L${x2 - h},${y + h} Q${x2},${y + h} ${x2},${y}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={p} />;
};

/** Molekul bola-batang gaya grup C (ikatan dipangkas agar tidak menimpa atom). Pasang <SyDefs/> dari syC. */
export const molE = (cam: Cam, mol: Mol, o: {opacity?: number; rs?: number; labels?: boolean; bondColor?: string} = {}): Item[] =>
  molDraw(
    cam,
    {atoms: mol.atoms.map((a) => ({el: a.el, pos: a.pos, label: a.label})), bonds: mol.bonds.map((b) => [b.a, b.b, b.order ?? 1] as [number, number, number])},
    {rs: o.rs ?? 1.25, opacity: o.opacity, labels: o.labels, bondColor: o.bondColor},
  );
