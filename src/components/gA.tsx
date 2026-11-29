import React from 'react';
import {cyc, rand} from '../anim';
import {C, FONT} from '../theme';
import {proj, wire, type Cam, type Item, type V3} from './vbC';

// Komponen grup A (pembuka + bagian 1: operasi simetri): alat busur listrik, gelas kecil,
// spektrum IR C₆₀ yang bisa "berubah wujud", kubus kawat untuk Sₙ, ikon peta jalan, plot paritas.

/* ------------------------------------------------------------------ */
/* Pembuka: busur listrik & gelas                                        */
/* ------------------------------------------------------------------ */
/** Dua batang grafit mendatar dengan busur listrik bergetar di celahnya. */
export const ArcRods: React.FC<{x: number; y: number; t: number; on: number; opacity?: number}> = ({x, y, t, on, opacity = 1}) => {
  if (opacity <= 0.003) return null;
  const gap = 46;
  const L = 250;
  const arcPath = (seed: number) => {
    const pts: string[] = [];
    const n = 9;
    for (let k = 0; k <= n; k++) {
      const u = k / n;
      const jit = k === 0 || k === n ? 0 : 13 * Math.sin(t * 23 + k * 1.7 + seed * 2.9) * Math.sin(t * 9.1 + k * 2.3 + seed);
      pts.push(`${k ? 'L' : 'M'}${(x - gap / 2 + gap * u).toFixed(1)},${(y + jit).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  const fl = 0.75 + 0.25 * Math.sin(t * 37) * Math.sin(t * 13);
  return (
    <g opacity={opacity}>
      {/* cahaya busur */}
      <circle cx={x} cy={y} r={190} fill="url(#soft-white)" opacity={0.55 * on * fl} />
      <circle cx={x} cy={y} r={90} fill="url(#soft-cyan)" opacity={0.7 * on} />
      {[0, 1].map((s) => {
        const dir = s ? 1 : -1;
        const x0 = x + dir * (gap / 2);
        const x1 = x + dir * (gap / 2 + L);
        return (
          <g key={s}>
            <rect x={Math.min(x0, x1)} y={y - 24} width={L} height={48} rx={10} fill="#3b4256" stroke="#6b7594" strokeWidth={2} />
            <rect x={Math.min(x0, x1) + 10} y={y - 18} width={L - 20} height={8} rx={4} fill="#fff" opacity={0.12} />
            {/* ujung membara */}
            <rect x={dir > 0 ? x0 : x0 - 30} y={y - 24} width={30} height={48} rx={8} fill={C.amber} opacity={0.75 * on} />
            {/* kabel */}
            <path d={`M${x1},${y} L${x1 + dir * 40},${y} L${x1 + dir * 40},${y + 120}`} fill="none" stroke="#6b7594" strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      })}
      {[0, 1, 2].map((k) => (
        <path key={k} d={arcPath(k + 1)} fill="none" stroke={k === 0 ? '#ffffff' : C.cyan} strokeWidth={k === 0 ? 4 : 2.5} strokeLinejoin="round" opacity={on * (k === 0 ? 0.95 : 0.6)} />
      ))}
      {/* percikan */}
      {Array.from({length: 14}, (_, k) => {
        const ph = (t * (0.9 + 0.5 * rand(k)) + rand(k * 3.3)) % 1;
        const a = -Math.PI / 2 + (rand(k * 7.1) - 0.5) * 2.4;
        const d = 30 + 170 * ph;
        return <circle key={k} cx={x + d * Math.cos(a)} cy={y + d * Math.sin(a) + 120 * ph * ph} r={3.2} fill={k % 3 ? C.gold : '#fff'} opacity={on * cyc(ph)} />;
      })}
    </g>
  );
};

/** Gelas kimia kecil; warna cairan diberikan dari luar (interpolasi kontinu). */
export const Beaker: React.FC<{x: number; y: number; w?: number; h?: number; liquid: string; level: number; t: number; opacity?: number}> = ({x, y, w = 170, h = 190, liquid, level, t, opacity = 1}) => {
  if (opacity <= 0.003) return null;
  const top = y - h / 2;
  const bot = y + h / 2;
  const lt = bot - 12 - (h - 40) * level;
  const wave = 4 * Math.sin(t * 1.8);
  return (
    <g opacity={opacity}>
      <ellipse cx={x} cy={bot + 6} rx={w * 0.62} ry={14} fill={liquid} opacity={0.18} />
      <path d={`M${x - w / 2 + 8},${lt + wave} Q${x},${lt - wave} ${x + w / 2 - 8},${lt + wave} L${x + w / 2 - 8},${bot - 16} Q${x + w / 2 - 8},${bot - 6} ${x + w / 2 - 20},${bot - 6} L${x - w / 2 + 20},${bot - 6} Q${x - w / 2 + 8},${bot - 6} ${x - w / 2 + 8},${bot - 16} Z`} fill={liquid} opacity={0.92} />
      <path d={`M${x - w / 2},${top} L${x - w / 2},${bot - 14} Q${x - w / 2},${bot} ${x - w / 2 + 16},${bot} L${x + w / 2 - 16},${bot} Q${x + w / 2},${bot} ${x + w / 2},${bot - 14} L${x + w / 2},${top}`} fill="rgba(200,215,255,0.05)" stroke="#c8d6ff" strokeOpacity={0.7} strokeWidth={3.5} />
      <path d={`M${x - w / 2 - 12},${top} L${x + w / 2 + 12},${top}`} stroke="#c8d6ff" strokeOpacity={0.7} strokeWidth={3.5} strokeLinecap="round" />
      <rect x={x - w / 2 + 14} y={top + 22} width={8} height={h - 70} rx={4} fill="#fff" opacity={0.15} />
      {[0, 1, 2].map((k) => (
        <line key={k} x1={x + w / 2 - 34} y1={bot - 40 - k * 36} x2={x + w / 2 - 16} y2={bot - 40 - k * 36} stroke="#c8d6ff" strokeOpacity={0.5} strokeWidth={2} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Spektrum IR C₆₀ (absorbansi naik ke atas), kurva berubah wujud          */
/* ------------------------------------------------------------------ */
export const C60_IR = [527, 577, 1183, 1429];
const TANGLE: {nu: number; a: number; w: number}[] = Array.from({length: 58}, (_, k) => ({
  nu: 420 + 1180 * rand(k * 2.17 + 0.3),
  a: 0.18 + 0.55 * rand(k * 5.31 + 1.7),
  w: 7 + 16 * rand(k * 3.9 + 2.2),
}));
const REAL: {nu: number; a: number; w: number}[] = [
  {nu: 527, a: 0.92, w: 6},
  {nu: 577, a: 0.62, w: 6},
  {nu: 1183, a: 0.55, w: 7},
  {nu: 1429, a: 0.78, w: 7},
];
/**
 * Kotak spektrum: sumbu bilangan gelombang 1600 → 400 cm⁻¹ (menurun ke kanan seperti konvensi IR).
 * morph 0 = hutan pita kusut (ramalan naif), 1 = spektrum nyata (4 pita). draw = garis tergambar dari kiri.
 */
export const IRMorph: React.FC<{x: number; y: number; w: number; h: number; morph: number; draw: number; t: number; opacity?: number; labels?: number; nu0?: number; nu1?: number}> = ({
  x,
  y,
  w,
  h,
  morph,
  draw,
  t,
  opacity = 1,
  labels = 0,
  nu0 = 1600,
  nu1 = 400,
}) => {
  if (opacity <= 0.003) return null;
  const X = (nu: number) => x + ((nu0 - nu) / (nu0 - nu1)) * w;
  const base = y + h - 16;
  const amp = h - 50;
  const N = 420;
  const nShow = Math.round(N * Math.max(0, Math.min(1, draw)));
  const A = (nu: number) => {
    let a1 = 0;
    for (const p of TANGLE) a1 += p.a * Math.exp(-(((nu - p.nu) / p.w) ** 2));
    a1 = 0.12 * Math.sin(nu * 0.21 + 1.3) * Math.sin(nu * 0.047) + Math.min(0.95, a1);
    let a2 = 0;
    for (const p of REAL) a2 += p.a * Math.exp(-(((nu - p.nu) / p.w) ** 2));
    return Math.max(0, a1 * (1 - morph) + a2 * morph);
  };
  const pts: string[] = [];
  for (let k = 0; k <= nShow; k++) {
    const nu = nu0 + ((nu1 - nu0) * k) / N;
    const yy = base - amp * A(nu) + 1.2 * Math.sin(nu * 0.13 + t * 3);
    pts.push(`${k ? 'L' : 'M'}${X(nu).toFixed(1)},${yy.toFixed(1)}`);
  }
  const ticks = [1600, 1400, 1200, 1000, 800, 600, 400];
  return (
    <g opacity={opacity}>
      <rect x={x - 16} y={y - 12} width={w + 32} height={h + 24} rx={16} fill="rgba(8,12,28,0.78)" stroke={C.faint} strokeWidth={1.5} />
      <line x1={x} y1={base + 4} x2={x + w} y2={base + 4} stroke={C.muted} strokeWidth={2} />
      {ticks.map((tk) => (
        <g key={tk}>
          <line x1={X(tk)} y1={base + 4} x2={X(tk)} y2={base + 12} stroke={C.muted} strokeWidth={2} />
          <text x={X(tk)} y={base + 36} textAnchor="middle" fontFamily={FONT.mono} fontSize={20} fill={C.muted}>
            {tk}
          </text>
        </g>
      ))}
      <text x={x + w / 2} y={base + 74} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fill={C.muted}>
        bilangan gelombang (cm
        <tspan baselineShift="super" fontSize={17}>
          −1
        </tspan>
        )
      </text>
      <text x={x + 8} y={y + 18} fontFamily={FONT.mono} fontSize={20} fill={C.muted} letterSpacing={2}>
        SERAPAN IR
      </text>
      {pts.length ? <path d={pts.join(' ')} fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" /> : null}
      {REAL.map((p, k) => {
        const q = Math.max(0, Math.min(1, labels * 4 - k));
        if (q <= 0.003) return null;
        const px = X(p.nu);
        const py = base - amp * p.a - 26;
        const dx = k === 0 ? 26 : k === 1 ? -26 : 0;
        return (
          <g key={k} opacity={q}>
            <circle cx={px} cy={base - amp * p.a} r={9 + 18 * (1 - q)} fill="none" stroke={C.amber} strokeWidth={3} opacity={0.4 + 0.6 * q} />
            <text x={px + dx} y={py - 8 * q} textAnchor="middle" fontFamily={FONT.mono} fontWeight={600} fontSize={24} fill={C.amber} style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.9)', strokeWidth: 4}}>
              {p.nu}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Kubus kawat (CH₄ di sudut berselang-seling)                           */
/* ------------------------------------------------------------------ */
export const CUBE_CORNERS: V3[] = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as V3)));
/** Sudut "terisi" (H metana) = hasil kali koordinat positif. */
export const H_CORNERS: V3[] = [
  [1, 1, 1],
  [-1, -1, 1],
  [1, -1, -1],
  [-1, 1, -1],
];
export const EMPTY_CORNERS: V3[] = CUBE_CORNERS.filter((c) => c[0] * c[1] * c[2] < 0);

export const cubeItems = (cam: Cam, o: {k: number; opacity?: number; color?: string; width?: number}): Item[] => {
  const op = o.opacity ?? 1;
  if (op <= 0.005) return [];
  const out: Item[] = [];
  for (let i = 0; i < 8; i++)
    for (let j = i + 1; j < 8; j++) {
      const a = CUBE_CORNERS[i];
      const b = CUBE_CORNERS[j];
      const d = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
      if (d !== 2) continue;
      const it = wire(cam, {a: [a[0] * o.k, a[1] * o.k, a[2] * o.k], b: [b[0] * o.k, b[1] * o.k, b[2] * o.k], color: o.color ?? '#7f8bb3', opacity: op, width: o.width ?? 2.5, dashBack: true});
      if (it) out.push(it);
    }
  return out;
};

/** Sudut kubus kosong: lingkaran kecil berongga; `hit` 0..1 mewarnainya merah (H jatuh ke sini). */
export const cornerItem = (cam: Cam, pos: V3, o: {opacity?: number; hit?: number; ok?: number}): Item | null => {
  const op = o.opacity ?? 1;
  if (op <= 0.005) return null;
  const P = proj(pos, cam);
  const hit = o.hit ?? 0;
  const ok = o.ok ?? 0;
  const r = 9 * P.f;
  const s = 18 * P.f;
  return {
    depth: P.depth - 2,
    el: (
      <g opacity={op}>
        <circle cx={P.X} cy={P.Y} r={r} fill="#0b1022" stroke={C.muted} strokeWidth={2} opacity={1 - hit} />
        {hit > 0.005 ? (
          <g opacity={hit} stroke={C.red} strokeWidth={5} strokeLinecap="round">
            <circle cx={P.X} cy={P.Y} r={s * 1.25} fill="rgba(255,84,112,0.12)" strokeWidth={3} />
            <line x1={P.X - s * 0.6} y1={P.Y - s * 0.6} x2={P.X + s * 0.6} y2={P.Y + s * 0.6} />
            <line x1={P.X + s * 0.6} y1={P.Y - s * 0.6} x2={P.X - s * 0.6} y2={P.Y + s * 0.6} />
          </g>
        ) : null}
        {ok > 0.005 ? <circle cx={P.X} cy={P.Y} r={s * 1.35} fill="none" stroke={C.mint} strokeWidth={4} opacity={ok} /> : null}
      </g>
    ),
  };
};

/* ------------------------------------------------------------------ */
/* Ikon kecil peta jalan (±100 px, pusat di (x, y))                       */
/* ------------------------------------------------------------------ */
export const RoadIcon: React.FC<{k: number; x: number; y: number; t: number; color: string; lit: number}> = ({k, x, y, t, color, lit}) => {
  const sp = 0.4 + 0.6 * lit; // gerak lebih hidup saat menyala
  const tt = t * sp;
  let g: React.ReactNode = null;
  if (k === 0) {
    // sumbu putar + elips berputar + dua atom
    const a = tt * 2.2;
    g = (
      <g>
        <line x1={0} y1={-46} x2={0} y2={46} stroke={color} strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={0} cy={-22} rx={30} ry={9} fill="none" stroke={color} strokeWidth={3} strokeDasharray="70 200" strokeDashoffset={-a * 30} />
        {[0, 1].map((j) => {
          const ph = a + j * Math.PI;
          return <circle key={j} cx={32 * Math.cos(ph)} cy={16 + 9 * Math.sin(ph)} r={8} fill="#f2f5ff" opacity={0.55 + 0.45 * Math.sin(ph)} />;
        })}
      </g>
    );
  } else if (k === 1) {
    // lencana C₂v
    g = (
      <g>
        <rect x={-54} y={-30} width={108} height={60} rx={30} fill="rgba(10,14,30,0.9)" stroke={color} strokeWidth={3} />
        <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontWeight={600} fontSize={36} fill={color}>
          C
          <tspan baselineShift="sub" fontSize={22}>
            2v
          </tspan>
        </text>
        <circle cx={0} cy={0} r={46 + 4 * Math.sin(tt * 2)} fill="none" stroke={color} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="5 8" strokeDashoffset={-tt * 10} />
      </g>
    );
  } else if (k === 2) {
    // matriks 3×3 dengan sel menyala bergiliran
    const cells = [
      ['1', '0', '0'],
      ['0', '−1', '0'],
      ['0', '0', '1'],
    ];
    g = (
      <g>
        <path d="M-44,-42 L-52,-42 L-52,42 L-44,42 M44,-42 L52,-42 L52,42 L44,42" fill="none" stroke={color} strokeWidth={3.5} strokeLinecap="round" />
        {cells.map((row, i) =>
          row.map((v, j) => {
            const on = i === j ? 0.55 + 0.45 * Math.sin(tt * 2 - i * 2.1) : 0.35;
            return (
              <text key={`${i}${j}`} x={-28 + 28 * j} y={-26 + 27 * i} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={20} fill={i === j ? color : C.muted} opacity={on}>
                {v}
              </text>
            );
          }),
        )}
      </g>
    );
  } else if (k === 3) {
    // potongan tabel karakter
    const vals = [
      [1, 1, 1, 1],
      [1, 1, -1, -1],
      [1, -1, 1, -1],
    ];
    g = (
      <g>
        <rect x={-58} y={-40} width={116} height={80} rx={8} fill="rgba(10,14,30,0.8)" stroke={color} strokeOpacity={0.6} strokeWidth={2} />
        {vals.map((row, i) =>
          row.map((v, j) => {
            const w = 0.5 + 0.5 * Math.sin(tt * 2 - (i * 4 + j) * 0.7);
            return (
              <text key={`${i}${j}`} x={-40 + 27 * j} y={-22 + 23 * i} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={17} fill={v > 0 ? C.mint : C.red} opacity={0.45 + 0.55 * w}>
                {v > 0 ? '1' : '−1'}
              </text>
            );
          }),
        )}
      </g>
    );
  } else if (k === 4) {
    // diagram OM mini
    const b = 2 * Math.sin(tt * 2);
    g = (
      <g>
        <line x1={-56} y1={-4} x2={-34} y2={-4} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
        <line x1={34} y1={-4} x2={56} y2={-4} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
        <line x1={-14} y1={-38} x2={14} y2={-38} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
        <line x1={-14} y1={30} x2={14} y2={30} stroke={color} strokeWidth={4} strokeLinecap="round" />
        {[
          [-34, -4, -14, -38],
          [-34, -4, -14, 30],
          [34, -4, 14, -38],
          [34, -4, 14, 30],
        ].map((l, j) => (
          <line key={j} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={C.muted} strokeWidth={1.5} strokeDasharray="4 4" />
        ))}
        <path d={`M-5,${38 + b} L-5,${22 + b} M-9,${26 + b} L-5,${22 + b} L-1,${26 + b}`} fill="none" stroke={C.cyan} strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M5,${22 - b} L5,${38 - b} M1,${34 - b} L5,${38 - b} L9,${34 - b}`} fill="none" stroke={C.pink} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    );
  } else if (k === 5) {
    // molekul bengkok bergetar (regang simetris)
    const s = 7 * Math.sin(tt * 5);
    const hx = 38 + s * 0.8;
    const hy = 24 + s * 0.6;
    g = (
      <g>
        <line x1={0} y1={-8} x2={-hx} y2={hy} stroke="#9aa6c6" strokeWidth={6} />
        <line x1={0} y1={-8} x2={hx} y2={hy} stroke="#9aa6c6" strokeWidth={6} />
        <circle cx={0} cy={-8} r={17} fill="#ff4d63" />
        <circle cx={-hx} cy={hy} r={11} fill="#f2f5ff" />
        <circle cx={hx} cy={hy} r={11} fill="#f2f5ff" />
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * (hx + 18)},${hy - 10} l${d * 8},${8} l${-d * 8},${8}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(tt * 5))} />
        ))}
      </g>
    );
  } else {
    // tangan kiri & kanan (bayangan cermin)
    const hand = 'M-6,30 L-6,-6 Q-6,-14 -1,-14 L-1,-30 Q-1,-36 4,-36 Q9,-36 9,-30 L9,-12 L13,-12 L13,-30 Q13,-36 18,-36 Q23,-36 23,-30 L23,-8 Q23,-2 21,4 L17,30 Z M-6,4 L-16,-8 Q-21,-13 -25,-8 Q-28,-4 -24,1 L-6,22';
    const sw = 3 * Math.sin(tt * 1.6);
    g = (
      <g>
        <line x1={0} y1={-44} x2={0} y2={44} stroke={color} strokeWidth={2} strokeDasharray="5 5" opacity={0.7} />
        <g transform={`translate(${-36 + sw} 4) scale(-1 1)`}>
          <path d={hand} fill={color} fillOpacity={0.2} stroke={color} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
        <g transform={`translate(${36 - sw} 4)`}>
          <path d={hand} fill={color} fillOpacity={0.2} stroke={color} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      </g>
    );
  }
  return <g transform={`translate(${x} ${y})`}>{g}</g>;
};

/* ------------------------------------------------------------------ */
/* Plot paritas kecil: ψ(x) dan pencerminan x → −x                        */
/* ------------------------------------------------------------------ */
export const ParityPlot: React.FC<{x: number; y: number; w: number; h: number; odd: boolean; flip: number; color: string; t: number; opacity?: number}> = ({x, y, w, h, odd, flip, color, t, opacity = 1}) => {
  if (opacity <= 0.003) return null;
  const f = (u: number) => (odd ? 1.65 * u * Math.exp(-u * u) * 1.2 : Math.exp(-u * u)) * (1 + 0.03 * Math.sin(t * 2));
  // pencerminan x → −x digambar sebagai skala horizontal 1 → −1 (melewati 0 = garis tipis)
  const sx = Math.cos(Math.PI * flip);
  const N = 80;
  const pts: string[] = [];
  for (let k = 0; k <= N; k++) {
    const u = -2.6 + (5.2 * k) / N;
    const X = x + (u / 2.6) * (w / 2) * sx;
    const Y = y - f(u) * h * 0.42;
    pts.push(`${k ? 'L' : 'M'}${X.toFixed(1)},${Y.toFixed(1)}`);
  }
  return (
    <g opacity={opacity}>
      <line x1={x - w / 2} y1={y} x2={x + w / 2} y2={y} stroke={C.muted} strokeWidth={2} />
      <line x1={x} y1={y - h / 2} x2={x} y2={y + h / 2} stroke={C.muted} strokeWidth={1.5} strokeDasharray="5 6" />
      <path d={pts.join(' ')} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};
