// Komponen grup B (matrix, count, pointgroup, families, flowchart, flowdemo, geometry3d, dipole, polar).
// Molekul memakai format syC (molDraw); sumbu dunia vbC: x kanan, y menjauh, z atas; 1 satuan ≈ 1 Å.
import React from 'react';
import {interpolateColors} from 'remotion';
import {mix, ramp} from '../anim';
import {C, FONT} from '../theme';
import {Label} from './primitives';
import {SyText, type SMol} from './syC';
import {add, mul, norm, TETRA, type V3} from './vbC';

export type PP = [string, ('sub' | 'sup')?][];
const deg = Math.PI / 180;

/* ------------------------------------------------------------------ */
/* Aljabar kecil.                                                        */
/* ------------------------------------------------------------------ */
/** Putar v di sekitar sumbu u (Rodrigues). */
export const rotU = (v: V3, u0: V3, a: number): V3 => {
  const u = norm(u0);
  const c = Math.cos(a);
  const s = Math.sin(a);
  const d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const cr: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  return [v[0] * c + cr[0] * s + u[0] * d * (1 - c), v[1] * c + cr[1] * s + u[1] * d * (1 - c), v[2] * c + cr[2] * s + u[2] * d * (1 - c)];
};
/** Pencerminan bertahap: komponen sepanjang normal n dikali (1 − 2p) → menembus bidang secara mulus. */
export const reflU = (v: V3, n0: V3, p: number): V3 => {
  const n = norm(n0);
  const d = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
  return add(v, mul(n, -2 * d * p));
};
/** Inversi bertahap (melewati pusat). */
export const invU = (v: V3, p: number): V3 => mul(v, 1 - 2 * p);
/** Pusatkan molekul pada rata-rata posisi atom. */
const centerAll = (m: SMol): SMol => {
  const c = mul(m.atoms.reduce<V3>((s, a) => add(s, a.pos), [0, 0, 0]), 1 / m.atoms.length);
  return {...m, atoms: m.atoms.map((a) => ({...a, pos: add(a.pos, mul(c, -1))}))};
};

/* ------------------------------------------------------------------ */
/* Molekul.                                                             */
/* ------------------------------------------------------------------ */
/** H₂O di bidang xz, C₂ = z (O di atas). */
export const W_H2O: SMol = {
  atoms: [
    {el: 'O', pos: [0, 0, 0.25]},
    {el: 'H', pos: [-0.958 * Math.sin(52.25 * deg), 0, 0.25 - 0.958 * Math.cos(52.25 * deg)]},
    {el: 'H', pos: [0.958 * Math.sin(52.25 * deg), 0, 0.25 - 0.958 * Math.cos(52.25 * deg)]},
  ],
  bonds: [
    [0, 1],
    [0, 2],
  ],
};

/** NH₃: C₃ = z, satu N–H di bidang xz (sudut 0°). */
export const W_NH3: SMol = (() => {
  const s = Math.sin(68 * deg);
  const c = Math.cos(68 * deg);
  return {
    atoms: [{el: 'N', pos: [0, 0, 0.3]}, ...[0, 1, 2].map((k) => ({el: 'H', pos: add([0, 0, 0.3], mul([s * Math.cos(k * 120 * deg), s * Math.sin(k * 120 * deg), -c], 1.01)) as V3}))],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
  };
})();

/** CH₄ di kubus: H di (1,1,1), (−1,−1,1), (1,−1,−1), (−1,1,−1). S₄/C₂ = x, y, z. */
export const CUBE_H: V3[] = [
  [1, 1, 1],
  [-1, -1, 1],
  [1, -1, -1],
  [-1, 1, -1],
];
export const W_CH4: SMol = {
  atoms: [{el: 'C', pos: [0, 0, 0]}, ...CUBE_H.map((v) => ({el: 'H', pos: mul(v, 1.09 / Math.sqrt(3))}))],
  bonds: [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
  ],
};

/** CHFClBr (C₁). */
export const W_CHFCLBR: SMol = {
  atoms: [
    {el: 'C', pos: [0, 0, 0]},
    {el: 'H', pos: mul(TETRA[0], 1.09)},
    {el: 'F', pos: mul(TETRA[1], 1.35)},
    {el: 'Cl', pos: mul(TETRA[2], 1.6)},
    {el: 'Br', pos: mul(TETRA[3], 1.75)},
  ],
  bonds: [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
  ],
};

/** HOCl di bidang xz (σ = bidang molekul, normal y). */
export const W_HOCL: SMol = centerAll({
  atoms: [
    {el: 'O', pos: [0, 0, 0]},
    {el: 'H', pos: [-0.96, 0, 0]},
    {el: 'Cl', pos: [1.69 * Math.cos(77 * deg), 0, 1.69 * Math.sin(77 * deg)]},
  ],
  bonds: [
    [0, 1],
    [0, 2],
  ],
});

/** H₂O₂ dengan sudut dihedral δ (rad); C₂ = z. δ = π → datar (trans). */
export const h2o2 = (dih = 112 * deg): SMol => {
  const a = Math.PI / 2 - dih / 2;
  const b = Math.PI / 2 + dih / 2;
  const s = Math.sin(95 * deg) * 0.95;
  const cx = Math.cos(95 * deg) * 0.95;
  return {
    atoms: [
      {el: 'O', pos: [-0.735, 0, 0]},
      {el: 'O', pos: [0.735, 0, 0]},
      {el: 'H', pos: [-0.735 + cx, s * Math.cos(a), s * Math.sin(a)]},
      {el: 'H', pos: [0.735 - cx, s * Math.cos(b), s * Math.sin(b)]},
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [1, 3],
    ],
  };
};

/** N₂F₂ di bidang xy, N=N sepanjang x. trans: C₂ = z; cis: C₂ = y. */
export const n2f2 = (cis: boolean): SMol => {
  const d: V3 = [Math.cos(106 * deg) * 1.41, Math.sin(106 * deg) * 1.41, 0];
  return centerAll({
    atoms: [
      {el: 'N', pos: [-0.615, 0, 0]},
      {el: 'N', pos: [0.615, 0, 0]},
      {el: 'F', pos: [-0.615 + d[0], d[1], 0]},
      {el: 'F', pos: [0.615 - d[0], cis ? d[1] : -d[1], 0]},
    ],
    bonds: [
      [0, 1, 2],
      [0, 2],
      [1, 3],
    ],
  });
};

/** CH₂Cl₂: C₂ = z; Cl di bidang xz, H di bidang yz. */
export const W_CH2CL2: SMol = (() => {
  const h = 54.75 * deg;
  return {
    atoms: [
      {el: 'C', pos: [0, 0, 0]},
      {el: 'Cl', pos: [-1.6 * Math.sin(h), 0, 1.6 * Math.cos(h)]},
      {el: 'Cl', pos: [1.6 * Math.sin(h), 0, 1.6 * Math.cos(h)]},
      {el: 'H', pos: [0, -1.09 * Math.sin(h), -1.09 * Math.cos(h)]},
      {el: 'H', pos: [0, 1.09 * Math.sin(h), -1.09 * Math.cos(h)]},
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  };
})();

/** CHCl₃: C₃ = z, H ke atas. */
export const W_CHCL3: SMol = {
  atoms: [{el: 'C', pos: [0, 0, 0.1]}, {el: 'H', pos: [0, 0, 1.19]}, ...[1, 2, 3].map((k) => ({el: 'Cl', pos: add([0, 0, 0.1], mul(TETRA[k], 1.6)) as V3}))],
  bonds: [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
  ],
};

/** PCl₅ bipiramida segitiga: C₃ = z, Cl ekuatorial pada 0°, 120°, 240°. */
export const W_PCL5: SMol = {
  atoms: [
    {el: 'P', pos: [0, 0, 0]},
    {el: 'Cl', pos: [0, 0, 1.9]},
    {el: 'Cl', pos: [0, 0, -1.9]},
    ...[0, 1, 2].map((k) => ({el: 'Cl', pos: [1.75 * Math.cos(k * 120 * deg), 1.75 * Math.sin(k * 120 * deg), 0] as V3})),
  ],
  bonds: [1, 2, 3, 4, 5].map((i) => [0, i] as [number, number]),
};

/** BF₃ di bidang xy, C₃ = z; F pada 0°, 120°, 240°. */
export const W_BF3: SMol = {
  atoms: [{el: 'B', pos: [0, 0, 0]}, ...[0, 1, 2].map((k) => ({el: 'F', pos: [1.31 * Math.cos(k * 120 * deg), 1.31 * Math.sin(k * 120 * deg), 0] as V3}))],
  bonds: [
    [0, 1],
    [0, 2],
    [0, 3],
  ],
};

/** Bujur sangkar MX₄ di bidang xy (PtCl₄²⁻, XeF₄). */
export const square = (m: string, x: string, d: number): SMol => ({
  atoms: [{el: m, pos: [0, 0, 0], label: m}, ...[0, 1, 2, 3].map((k) => ({el: x, pos: [d * Math.cos(k * 90 * deg), d * Math.sin(k * 90 * deg), 0] as V3}))],
  bonds: [1, 2, 3, 4].map((i) => [0, i] as [number, number]),
});

/** SF₄ jungkat-jungkit: C₂ = z; F ekuatorial di bidang xz (ke bawah), F aksial di bidang yz. */
export const W_SF4: SMol = {
  atoms: [
    {el: 'S', pos: [0, 0, 0.15]},
    {el: 'F', pos: [-1.55 * Math.sin(51 * deg), 0, 0.15 - 1.55 * Math.cos(51 * deg)]},
    {el: 'F', pos: [1.55 * Math.sin(51 * deg), 0, 0.15 - 1.55 * Math.cos(51 * deg)]},
    {el: 'F', pos: [0, -1.65 * Math.sin(86.5 * deg), 0.15 - 1.65 * Math.cos(86.5 * deg)]},
    {el: 'F', pos: [0, 1.65 * Math.sin(86.5 * deg), 0.15 - 1.65 * Math.cos(86.5 * deg)]},
  ],
  bonds: [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
  ],
};

/** Alena H₂C=C=CH₂ sepanjang x: CH₂ kiri di bidang xy, kanan di bidang xz. */
export const W_ALLENE: SMol = (() => {
  const c = Math.cos(59 * deg) * 1.08;
  const s = Math.sin(59 * deg) * 1.08;
  return {
    atoms: [
      {el: 'C', pos: [-1.31, 0, 0]},
      {el: 'C', pos: [0, 0, 0]},
      {el: 'C', pos: [1.31, 0, 0]},
      {el: 'H', pos: [-1.31 - c, s, 0]},
      {el: 'H', pos: [-1.31 - c, -s, 0]},
      {el: 'H', pos: [1.31 + c, 0, s]},
      {el: 'H', pos: [1.31 + c, 0, -s]},
    ],
    bonds: [
      [0, 1, 2],
      [1, 2, 2],
      [0, 3],
      [0, 4],
      [2, 5],
      [2, 6],
    ],
  };
})();

/** Etana bersilang (D₃d), C–C sepanjang z. */
export const W_ETHANE: SMol = (() => {
  const s = Math.sin(70.5 * deg) * 1.09;
  const c = Math.cos(70.5 * deg) * 1.09;
  return {
    atoms: [
      {el: 'C', pos: [0, 0, 0.77]},
      {el: 'C', pos: [0, 0, -0.77]},
      ...[0, 1, 2].map((k) => ({el: 'H', pos: [s * Math.cos(k * 120 * deg), s * Math.sin(k * 120 * deg), 0.77 + c] as V3})),
      ...[0, 1, 2].map((k) => ({el: 'H', pos: [s * Math.cos((k * 120 + 60) * deg), s * Math.sin((k * 120 + 60) * deg), -0.77 - c] as V3})),
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 5],
      [1, 6],
      [1, 7],
    ],
  };
})();

/** Sikloheksana kursi (D₃d), C₃ = z. */
export const W_CHAIR: SMol = (() => {
  const atoms: SMol['atoms'] = [];
  const bonds: SMol['bonds'] = [];
  for (let k = 0; k < 6; k++) {
    const a = k * 60 * deg;
    const up = k % 2 === 0 ? 1 : -1;
    atoms.push({el: 'C', pos: [1.45 * Math.cos(a), 1.45 * Math.sin(a), 0.25 * up]});
  }
  for (let k = 0; k < 6; k++) {
    const a = k * 60 * deg;
    const up = k % 2 === 0 ? 1 : -1;
    const P = atoms[k].pos;
    atoms.push({el: 'H', pos: [P[0], P[1], P[2] + 1.09 * up]}); // aksial
    atoms.push({el: 'H', pos: [P[0] + 1.03 * Math.cos(a), P[1] + 1.03 * Math.sin(a), P[2] - 0.33 * up]}); // ekuatorial
    bonds.push([k, (k + 1) % 6]);
    bonds.push([k, 6 + 2 * k]);
    bonds.push([k, 7 + 2 * k]);
  }
  return {atoms, bonds};
})();

/** CO₂ & HCl sepanjang z. */
export const W_CO2: SMol = {
  atoms: [
    {el: 'O', pos: [0, 0, 1.16]},
    {el: 'C', pos: [0, 0, 0]},
    {el: 'O', pos: [0, 0, -1.16]},
  ],
  bonds: [
    [0, 1, 2],
    [1, 2, 2],
  ],
};
export const W_HCL: SMol = {
  atoms: [
    {el: 'H', pos: [0, 0, 0.85]},
    {el: 'Cl', pos: [0, 0, -0.42]},
  ],
  bonds: [[0, 1]],
};

/** 1,2-dikloroetena di bidang xy, C=C sepanjang x. cis: C₂ = y. */
export const dce = (cis: boolean): SMol => {
  const c = Math.cos(60 * deg);
  const s = Math.sin(60 * deg);
  return {
    atoms: [
      {el: 'C', pos: [-0.67, 0, 0]},
      {el: 'C', pos: [0.67, 0, 0]},
      {el: 'Cl', pos: [-0.67 - 1.6 * c, 1.6 * s, 0]},
      {el: 'H', pos: [-0.67 - 1.08 * c, -1.08 * s, 0]},
      {el: 'Cl', pos: [0.67 + 1.6 * c, cis ? 1.6 * s : -1.6 * s, 0]},
      {el: 'H', pos: [0.67 + 1.08 * c, cis ? -1.08 * s : 1.08 * s, 0]},
    ],
    bonds: [
      [0, 1, 2],
      [0, 2],
      [0, 3],
      [1, 4],
      [1, 5],
    ],
  };
};

/** [Co(en)₃]³⁺ skematis (D₃): N atas pada azimut 120k, N bawah pada 120k + 60°; tiap en (N–C–C–N) menyilang miring
 *  sehingga C₂ ⊥ berada di azimut 120k + 30° dan tidak ada bidang cermin. */
export const CO_EN3: SMol = (() => {
  const atoms: SMol['atoms'] = [{el: 'Co', pos: [0, 0, 0], label: 'Co'}];
  const bonds: SMol['bonds'] = [];
  const at = (az: number, r: number, z: number): V3 => [r * Math.cos(az * deg), r * Math.sin(az * deg), z];
  for (let k = 0; k < 3; k++) {
    const b = atoms.length;
    atoms.push({el: 'N', pos: at(120 * k, 1.3, 0.95), label: null});
    atoms.push({el: 'C', pos: at(120 * k + 18, 2.15, 0.4)});
    atoms.push({el: 'C', pos: at(120 * k + 42, 2.15, -0.4)});
    atoms.push({el: 'N', pos: at(120 * k + 60, 1.3, -0.95), label: null});
    bonds.push([0, b], [0, b + 3], [b, b + 1], [b + 1, b + 2], [b + 2, b + 3]);
  }
  return {atoms, bonds};
})();

/* ------------------------------------------------------------------ */
/* Matriks 3×3 (HTML) — kurung besar, unsur ≥ 40 px.                     */
/* ------------------------------------------------------------------ */
export const Mat3: React.FC<{
  rows: React.ReactNode[][];
  size?: number;
  color?: string;
  cellOp?: (r: number, c: number) => number;
  cellHi?: (r: number, c: number) => number;
  hiColor?: string;
  colW?: number;
}> = ({rows, size = 44, color = C.blue, cellOp, cellHi, hiColor = C.gold, colW}) => {
  const n = rows[0].length;
  return (
    <span style={{display: 'inline-block', position: 'relative', verticalAlign: 'middle', padding: '0.18em 0.42em', margin: '0 0.2em'}}>
      <span style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '0.28em', borderLeft: `4px solid ${color}`, borderTop: `4px solid ${color}`, borderBottom: `4px solid ${color}`, borderRadius: '6px 0 0 6px'}} />
      <span style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: '0.28em', borderRight: `4px solid ${color}`, borderTop: `4px solid ${color}`, borderBottom: `4px solid ${color}`, borderRadius: '0 6px 6px 0'}} />
      <span style={{display: 'inline-grid', gridTemplateColumns: `repeat(${n}, ${colW ? `${colW}px` : 'auto'})`, columnGap: '0.7em', rowGap: '0.12em', fontSize: size, lineHeight: 1.18}}>
        {rows.flatMap((row, r) =>
          row.map((cell, c) => {
            const hi = cellHi ? cellHi(r, c) : 0;
            return (
              <span
                key={`${r}-${c}`}
                style={{
                  textAlign: 'center',
                  opacity: cellOp ? cellOp(r, c) : 1,
                  color: interpolateColors(hi, [0, 1], [C.ink, hiColor]),
                  textShadow: hi > 0.01 ? `0 0 ${18 * hi}px ${hiColor}` : undefined,
                  whiteSpace: 'nowrap',
                }}
              >
                {cell}
              </span>
            );
          }),
        )}
      </span>
    </span>
  );
};

/** Vektor kolom (x, y, z) dengan kurung. */
export const ColVec: React.FC<{items: React.ReactNode[]; size?: number; color?: string}> = ({items, size = 44, color = C.ink}) => (
  <Mat3 rows={items.map((x) => [x])} size={size} color={color} />
);

/* ------------------------------------------------------------------ */
/* Ikon tangan (kanan/kiri) — sarung tangan sederhana.                    */
/* ------------------------------------------------------------------ */
export const Hand: React.FC<{x: number; y: number; s?: number; left?: boolean; color?: string; opacity?: number; flip?: number}> = ({x, y, s = 1, left, color = C.gold, opacity = 1, flip}) => {
  // flip: 1 = kanan, −1 = kiri; bila diberi, menggantikan `left` agar bisa dianimasikan
  const sx = flip ?? (left ? -1 : 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={opacity}>
      <path
        d="M-38,70 C-44,30 -46,0 -40,-30 C-38,-44 -24,-44 -22,-30 L-20,-6 L-18,-62 C-17,-76 -2,-76 -1,-62 L0,-10 L2,-70 C3,-84 18,-84 19,-70 L20,-8 L23,-58 C24,-71 38,-71 39,-58 L38,4 L48,-16 C56,-30 72,-22 66,-8 C56,18 46,44 34,70 Z"
        fill={color}
        fillOpacity={0.16}
        stroke={color}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M-30,58 L26,58" stroke={color} strokeWidth={3} opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Diagram alir: simpul & panah.                                          */
/* ------------------------------------------------------------------ */
const DEC = '#8fa6ff';
export const FNode: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  kind: 'q' | 'r';
  p: number;
  lit?: number;
  flash?: number;
  color?: string;
  litColor?: string;
  lines: {parts: PP; size?: number; color?: string; dy?: number; op?: number; font?: 'sans' | 'serif'; italic?: boolean}[];
}> = ({x, y, w, h = 70, kind, p, lit = 0, flash = 0, color = DEC, litColor = C.gold, lines}) => {
  if (p <= 0.001) return null;
  const col = interpolateColors(Math.min(1, lit), [0, 1], [color, litColor]);
  const hw = w / 2;
  const hh = h / 2;
  const shape =
    kind === 'q'
      ? `M${-hw},0 L${-hw + hh * 0.7},${-hh} L${hw - hh * 0.7},${-hh} L${hw},0 L${hw - hh * 0.7},${hh} L${-hw + hh * 0.7},${hh} Z`
      : `M${-hw + hh},${-hh} L${hw - hh},${-hh} A${hh},${hh} 0 0 1 ${hw - hh},${hh} L${-hw + hh},${hh} A${hh},${hh} 0 0 1 ${-hw + hh},${-hh} Z`;
  const k = 0.86 + 0.14 * p;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={Math.min(1, p * 1.5)} transform={`scale(${k})`}>
        <path d={shape} fill={col} opacity={0.05 + 0.12 * lit + 0.22 * flash} transform="scale(1.08 1.3)" />
        <path d={shape} fill="rgba(10,15,34,0.94)" stroke={col} strokeWidth={kind === 'q' ? 3 : 3.5} strokeLinejoin="round" />
        {lines.map((l, i) => (
          <SyText
            key={i}
            x={0}
            y={l.dy ?? -2}
            parts={l.parts}
            size={l.size ?? 26}
            color={l.color ?? (kind === 'q' ? C.ink : col)}
            weight={kind === 'q' ? 500 : 600}
            font={l.font ?? 'sans'}
            italic={l.italic}
            opacity={l.op ?? 1}
          />
        ))}
      </g>
    </g>
  );
};

/** Titik di sepanjang polyline (s 0..1). */
export const along = (pts: [number, number][], s: number): [number, number] => {
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const L = segs.reduce((a, b) => a + b, 0);
  let r = Math.max(0, Math.min(1, s)) * L;
  for (let i = 0; i < segs.length; i++) {
    if (r <= segs[i] || i === segs.length - 1) {
      const u = segs[i] ? Math.min(1, r / segs[i]) : 0;
      return [mix(pts[i][0], pts[i + 1][0], u), mix(pts[i][1], pts[i + 1][1], u)];
    }
    r -= segs[i];
  }
  return pts[pts.length - 1];
};

export const FEdge: React.FC<{
  pts: [number, number][];
  p: number;
  lit?: number;
  label?: string;
  lx?: number;
  ly?: number;
  t: number;
  anchor?: 'start' | 'middle' | 'end';
  litColor?: string;
  width?: number;
}> = ({pts, p, lit = 0, label, lx, ly, t, anchor = 'middle', litColor = C.gold, width = 3}) => {
  if (p <= 0.001) return null;
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const L = segs.reduce((a, b) => a + b, 0);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  const col = interpolateColors(Math.min(1, lit), [0, 1], ['#7d89b3', litColor]);
  const e = pts[pts.length - 1];
  const e0 = pts[pts.length - 2];
  const ang = Math.atan2(e[1] - e0[1], e[0] - e0[0]);
  const hs = 12;
  return (
    <g>
      {lit > 0.01 ? <path d={d} fill="none" stroke={litColor} strokeWidth={12} strokeOpacity={0.12 * lit} strokeLinecap="round" strokeLinejoin="round" /> : null}
      <path d={d} fill="none" stroke={col} strokeWidth={width + 1.5 * lit} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
      <path
        d={`M${e[0]},${e[1]} L${e[0] - hs * Math.cos(ang - 0.45)},${e[1] - hs * Math.sin(ang - 0.45)} L${e[0] - hs * Math.cos(ang + 0.45)},${e[1] - hs * Math.sin(ang + 0.45)} Z`}
        fill={col}
        opacity={ramp(p, 0.8, 1, (x) => x)}
      />
      {lit > 0.01
        ? [0, 1, 2].map((k) => {
            const s = (((t * 0.5 + k / 3) % 1) + 1) % 1;
            const [bx, by] = along(pts, s);
            const a = Math.min(1, s * 6) * (1 - s);
            return <circle key={k} cx={bx} cy={by} r={4.5} fill="#fff6dc" opacity={Math.min(1, lit * a * 1.2)} />;
          })
        : null}
      {label ? (
        <Label x={lx ?? 0} y={ly ?? 0} size={22} color={col} anchor={anchor} weight={600} opacity={ramp(p, 0.4, 1, (x) => x)}>
          {label}
        </Label>
      ) : null}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Kapsul daftar operasi (HTML), dipakai di count & pointgroup.           */
/* ------------------------------------------------------------------ */
export const OpChip: React.FC<{x: number; y: number; p: number; color: string; children: React.ReactNode; lit?: number; size?: number}> = ({x, y, p, color, children, lit = 0, size = 34}) =>
  p <= 0.001 ? null : (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * p + 0.06 * lit})`,
        opacity: Math.min(1, p * 1.5),
        padding: '6px 18px',
        borderRadius: 14,
        border: `2px solid ${color}`,
        background: `linear-gradient(160deg, rgba(22,30,58,0.92), rgba(8,11,24,0.92))`,
        boxShadow: `0 0 ${8 + 26 * lit}px ${color}66`,
        color,
        fontFamily: FONT.serif,
        fontStyle: 'italic',
        fontSize: size,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  );

/* ------------------------------------------------------------------ */
/* Penghitung bergulir (odometer) — angka berubah mulus, tanpa lompat.     */
/* ------------------------------------------------------------------ */
export const Counter: React.FC<{v: number; size?: number; color?: string}> = ({v, size = 72, color = C.gold}) => {
  const n = Math.floor(v + 1e-6);
  const f = v - n;
  const h = size * 1.15;
  return (
    <span style={{display: 'inline-block', position: 'relative', height: h, overflow: 'hidden', verticalAlign: 'middle', minWidth: size * 1.3, textAlign: 'center'}}>
      <span style={{display: 'block', transform: `translateY(${-f * h}px)`, lineHeight: `${h}px`, fontSize: size, color, fontFamily: FONT.sans, fontWeight: 700}}>
        <span style={{display: 'block', opacity: 1 - f}}>{n}</span>
        <span style={{display: 'block', opacity: f}}>{n + 1}</span>
      </span>
    </span>
  );
};

/** CHFCl–CHFCl anti (meso): hanya pusat inversi (C_i). Etana bersilang dengan substituen berpasangan lewat i. */
export const W_CI: SMol = (() => {
  const s = Math.sin(70.5 * deg);
  const c = Math.cos(70.5 * deg);
  const top: [string, number, number][] = [
    ['H', 0, 1.09],
    ['F', 120, 1.35],
    ['Cl', 240, 1.6],
  ];
  const atoms: SMol['atoms'] = [
    {el: 'C', pos: [0, 0, 0.77]},
    {el: 'C', pos: [0, 0, -0.77]},
  ];
  for (const [el, a, d] of top) atoms.push({el, pos: [d * s * Math.cos(a * deg), d * s * Math.sin(a * deg), 0.77 + d * c]});
  for (const [el, a, d] of top) atoms.push({el, pos: [d * s * Math.cos((a + 180) * deg), d * s * Math.sin((a + 180) * deg), -0.77 - d * c]});
  return {
    atoms,
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 5],
      [1, 6],
      [1, 7],
    ],
  };
})();

/** Rangka bidang persegi 3D (pusat c, arah u, v, setengah-lebar a, b). */
export const quad = (c: V3, u: V3, v: V3, a: number, b: number): V3[] => [
  add(c, add(mul(u, a), mul(v, b))),
  add(c, add(mul(u, -a), mul(v, b))),
  add(c, add(mul(u, -a), mul(v, -b))),
  add(c, add(mul(u, a), mul(v, -b))),
];
