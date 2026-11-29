// Komponen grup C (struktur grup, representasi, tabel karakter):
// tabel bergaris tipis, matriks berkurung, lambang operasi bersubskrip, amonia tampak atas (2D).
import React from 'react';
import {C, FONT} from '../theme';

export type P = [string, ('sub' | 'sup')?][];

/* ------------------------------------------------------------------ */
/* Lambang operasi & warna.                                             */
/* ------------------------------------------------------------------ */
export const OP: Record<string, P> = {
  E: [['E']],
  C2: [['C'], ['2', 'sub']],
  C3: [['C'], ['3', 'sub']],
  C32: [['C'], ['3', 'sub'], ['2', 'sup']],
  sv: [['σ'], ['v', 'sub']],
  sv2: [['σ'], ['v', 'sub'], ['′']],
  sv3: [['σ'], ['v', 'sub'], ['″']],
  sxz: [['σ'], ['v', 'sub'], ['(xz)']],
  syz: [['σ'], ['v', 'sub'], ['′(yz)']],
  A1: [['A'], ['1', 'sub']],
  A2: [['A'], ['2', 'sub']],
  B1: [['B'], ['1', 'sub']],
  B2: [['B'], ['2', 'sub']],
};
export const opColor = (k: string) => (k === 'E' ? C.ink : k.startsWith('C') ? C.gold : k.startsWith('s') ? C.cyan : C.ink);

/** Teks SVG bersubskrip/superskrip (tspan baselineShift). */
export const TX: React.FC<{
  x: number;
  y: number;
  parts: P | string;
  size?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  opacity?: number;
  font?: 'sans' | 'serif' | 'mono';
  italic?: boolean;
}> = ({x, y, parts, size = 32, color = C.ink, anchor = 'middle', weight = 600, opacity = 1, font = 'serif', italic}) => {
  if (opacity <= 0.002) return null;
  const ps: P = typeof parts === 'string' ? [[parts]] : parts;
  return (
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
      style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.88)', strokeWidth: size * 0.1}}
    >
      {ps.map(([s, k], i) =>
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
};

/** Kapsul operasi (lambang berwarna di dalam pil gelap). */
export const OpChip: React.FC<{x: number; y: number; k: string; p?: number; size?: number; w?: number; glow?: number; color?: string}> = ({x, y, k, p = 1, size = 34, w, glow = 0, color}) => {
  if (p <= 0.002) return null;
  const col = color ?? opColor(k);
  const ww = w ?? (k.length > 2 ? size * 3.6 : size * 2.1);
  const h = size * 1.5;
  const s = 0.8 + 0.2 * Math.min(1, p);
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0.01 ? <rect x={-ww / 2 - 9} y={-h / 2 - 9} width={ww + 18} height={h + 18} rx={(h + 18) / 2} fill={col} opacity={0.18 * glow} /> : null}
      <rect x={-ww / 2} y={-h / 2} width={ww} height={h} rx={h / 2} fill="rgba(10,14,30,0.92)" stroke={col} strokeWidth={2.5} strokeOpacity={0.7 + 0.3 * glow} />
      <TX x={0} y={-1} parts={OP[k] ?? k} size={size} color={col} italic />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Tabel.                                                               */
/* ------------------------------------------------------------------ */
export type Geom = {x: number; y: number; colW: number[]; rowH: number[]; cx: number[]; cy: number[]; x0: number[]; y0: number[]; W: number; H: number};
export const geom = (x: number, y: number, colW: number[], rowH: number[]): Geom => {
  const x0 = colW.map((_, i) => x + colW.slice(0, i).reduce((a, b) => a + b, 0));
  const y0 = rowH.map((_, i) => y + rowH.slice(0, i).reduce((a, b) => a + b, 0));
  return {
    x,
    y,
    colW,
    rowH,
    x0,
    y0,
    cx: x0.map((v, i) => v + colW[i] / 2),
    cy: y0.map((v, i) => v + rowH[i] / 2),
    W: colW.reduce((a, b) => a + b, 0),
    H: rowH.reduce((a, b) => a + b, 0),
  };
};

/** Bingkai tabel: latar, garis kepala tebal, garis kolom pertama, kisi tipis. p = munculnya (garis tergambar). */
export const TableFrame: React.FC<{g: Geom; p: number; accent?: string; grid?: number; headRows?: number; headCols?: number}> = ({g, p, accent = C.violet, grid = 1, headRows = 1, headCols = 1}) => {
  if (p <= 0.002) return null;
  const draw = Math.min(1, p * 1.2);
  const hy = g.y0[headRows] ?? g.y + g.H;
  const vx = g.x0[headCols] ?? g.x + g.W;
  return (
    <g opacity={Math.min(1, p * 2)}>
      <rect x={g.x - 12} y={g.y - 8} width={g.W + 24} height={g.H + 16} rx={18} fill="rgba(12,18,40,0.8)" stroke={accent} strokeOpacity={0.4} strokeWidth={2} />
      {/* kisi tipis */}
      {g.y0.slice(headRows + 1).map((yy, i) => (
        <line key={`h${i}`} x1={g.x} y1={yy} x2={g.x + g.W * draw} y2={yy} stroke={C.faint} strokeOpacity={0.55 * grid} strokeWidth={1.2} />
      ))}
      {g.x0.slice(headCols + 1).map((xx, i) => (
        <line key={`v${i}`} x1={xx} y1={g.y} x2={xx} y2={g.y + g.H * draw} stroke={C.faint} strokeOpacity={0.55 * grid} strokeWidth={1.2} />
      ))}
      <line x1={g.x} y1={hy} x2={g.x + g.W * draw} y2={hy} stroke={C.muted} strokeOpacity={0.75} strokeWidth={2.5} />
      <line x1={vx} y1={g.y} x2={vx} y2={g.y + g.H * draw} stroke={C.muted} strokeOpacity={0.75} strokeWidth={2.5} />
    </g>
  );
};

/** Sorotan persegi membulat pada rentang sel (baris r0..r1, kolom c0..c1). */
export const CellHi: React.FC<{g: Geom; r0: number; c0: number; r1?: number; c1?: number; p: number; color?: string; fill?: number; pad?: number}> = ({g, r0, c0, r1, c1, p, color = C.gold, fill = 0.14, pad = 4}) => {
  if (p <= 0.002) return null;
  const rr = r1 ?? r0;
  const cc = c1 ?? c0;
  const x = g.x0[c0] + pad;
  const y = g.y0[r0] + pad;
  const w = g.x0[cc] + g.colW[cc] - g.x0[c0] - 2 * pad;
  const h = g.y0[rr] + g.rowH[rr] - g.y0[r0] - 2 * pad;
  return <rect x={x} y={y} width={w} height={h} rx={10} fill={color} fillOpacity={fill * p} stroke={color} strokeOpacity={0.9 * p} strokeWidth={2.5} />;
};

/** Karakter ±1 berwarna (+1 mint, −1 merah, lain putih). */
export const chiColor = (v: number | string) => {
  const s = String(v);
  if (s === '1') return C.mint;
  if (s === '-1' || s === '−1') return C.red;
  return C.ink;
};
export const fmt = (v: number | string) => (typeof v === 'number' ? (v < 0 ? `−${Math.abs(v)}` : String(v)) : v.replace('-', '−'));

/* ------------------------------------------------------------------ */
/* Matriks.                                                             */
/* ------------------------------------------------------------------ */
export type Entry = number | string | {frac: [string, string]; sign?: string};

const EntryEl: React.FC<{e: Entry; x: number; y: number; size: number; color: string; opacity: number}> = ({e, x, y, size, color, opacity}) => {
  if (opacity <= 0.002) return null;
  if (typeof e === 'object') {
    const fs = size * 0.62;
    const sg = e.sign ?? '';
    const sw = sg ? fs * 0.7 : 0;
    const nw = Math.max(e.frac[0].length, e.frac[1].length) * fs * 0.55 + 6;
    const cx = x + sw / 2;
    return (
      <g opacity={opacity}>
        {sg ? <TX x={cx - nw / 2 - 2} y={y} parts={sg} size={size * 0.8} color={color} anchor="end" font="serif" weight={500} /> : null}
        <TX x={cx} y={y - fs * 0.62} parts={e.frac[0]} size={fs} color={color} font="serif" weight={500} />
        <line x1={cx - nw / 2} y1={y} x2={cx + nw / 2} y2={y} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
        <TX x={cx} y={y + fs * 0.66} parts={e.frac[1]} size={fs} color={color} font="serif" weight={500} />
      </g>
    );
  }
  return <TX x={x} y={y} parts={fmt(e)} size={size} color={color} font="serif" weight={500} opacity={opacity} />;
};

/** Warna bawaan entri: −1 merah, 0 redup, lain putih. */
export const entryColor = (e: Entry) => {
  if (typeof e === 'object') return C.ink;
  const s = String(e);
  if (s === '-1' || s === '−1') return C.red;
  if (s === '0') return C.muted;
  return C.ink;
};

/**
 * Matriks berkurung siku. (x, y) = pusat. op(r, c) = opasitas entri, col(r, c) = warna.
 * diag = sorotan diagonal (0..1); blocks = kotak blok berwarna.
 */
export const Matrix: React.FC<{
  x: number;
  y: number;
  m: Entry[][];
  cell?: number;
  size?: number;
  p?: number;
  op?: (r: number, c: number) => number;
  col?: (r: number, c: number) => string;
  diag?: number;
  diagColor?: string;
  blocks?: {r: number; c: number; n: number; color: string; p: number}[];
  bracket?: string;
  t?: number;
}> = ({x, y, m, cell = 72, size = 34, p = 1, op, col, diag = 0, diagColor = C.gold, blocks = [], bracket = C.muted, t = 0}) => {
  if (p <= 0.002) return null;
  const R = m.length;
  const Cc = m[0].length;
  const w = Cc * cell;
  const h = R * cell;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const br = 14;
  const breathe = 0.85 + 0.15 * Math.sin(t * 2.2);
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      {blocks.map((b, i) =>
        b.p > 0.002 ? (
          <rect
            key={i}
            x={x0 + b.c * cell + 4}
            y={y0 + b.r * cell + 4}
            width={b.n * cell - 8}
            height={b.n * cell - 8}
            rx={12}
            fill={b.color}
            fillOpacity={0.13 * b.p}
            stroke={b.color}
            strokeOpacity={0.9 * b.p}
            strokeWidth={2.5}
          />
        ) : null,
      )}
      {diag > 0.002
        ? Array.from({length: Math.min(R, Cc)}, (_, i) => (
            <circle key={`d${i}`} cx={x0 + (i + 0.5) * cell} cy={y0 + (i + 0.5) * cell} r={cell * 0.4} fill={diagColor} fillOpacity={0.12 * diag * breathe} stroke={diagColor} strokeOpacity={0.85 * diag} strokeWidth={2.2} />
          ))
        : null}
      <path d={`M${x0 + br},${y0 - 6} L${x0},${y0 - 6} L${x0},${y0 + h + 6} L${x0 + br},${y0 + h + 6}`} fill="none" stroke={bracket} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x0 + w - br},${y0 - 6} L${x0 + w},${y0 - 6} L${x0 + w},${y0 + h + 6} L${x0 + w - br},${y0 + h + 6}`} fill="none" stroke={bracket} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      {m.map((row, r) =>
        row.map((e, c) => (
          <EntryEl key={`${r}-${c}`} e={e} x={x0 + (c + 0.5) * cell} y={y0 + (r + 0.5) * cell} size={size} color={col ? col(r, c) : entryColor(e)} opacity={op ? op(r, c) : 1} />
        )),
      )}
    </g>
  );
};

export const diag3 = (a: number, b: number, c: number): Entry[][] => [
  [a, 0, 0],
  [0, b, 0],
  [0, 0, c],
];

/* ------------------------------------------------------------------ */
/* Amonia tampak atas (2D) dan operasi 2D.                              */
/* ------------------------------------------------------------------ */
export type V2 = [number, number];
export type Op2 = {k: 'C'; ang: number} | {k: 's'; phi: number};
/** Terapkan operasi 2D sebagian (u 0..1). Putaran: berlawanan jarum jam (derajat, sumbu y layar ke atas). Cermin: garis bersudut phi (derajat). */
export const op2 = (v: V2, o: Op2, u: number): V2 => {
  if (o.k === 'C') {
    const a = (o.ang * u * Math.PI) / 180;
    return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  }
  const ph = (o.phi * Math.PI) / 180;
  const ex: V2 = [Math.cos(ph), Math.sin(ph)];
  const par = v[0] * ex[0] + v[1] * ex[1];
  const per = -v[0] * ex[1] + v[1] * ex[0];
  const k = Math.cos(Math.PI * u);
  return [par * ex[0] - per * k * ex[1], par * ex[1] + per * k * ex[0]];
};
/** Sudut posisi Hk (derajat, berlawanan jarum jam dari kanan): 1 di atas, 2 kiri bawah, 3 kanan bawah. */
export const HANG = [90, 210, 330];
export const hpos = (k: number): V2 => [Math.cos((HANG[k] * Math.PI) / 180), Math.sin((HANG[k] * Math.PI) / 180)];

/** Garis cermin (sian, putus-putus halus) melalui pusat dengan sudut phi. */
export const MirrorLine: React.FC<{cx: number; cy: number; phi: number; L: number; p: number; color?: string; label?: P; labelOff?: number}> = ({cx, cy, phi, L, p, color = C.cyan, label, labelOff = 1.1}) => {
  if (p <= 0.002) return null;
  const a = (phi * Math.PI) / 180;
  const dx = Math.cos(a) * L * Math.min(1, p * 1.3);
  const dy = -Math.sin(a) * L * Math.min(1, p * 1.3);
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={color} strokeWidth={14} strokeOpacity={0.12} strokeLinecap="round" />
      <line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={color} strokeWidth={3} strokeDasharray="14 9" strokeLinecap="round" />
      {label ? <TX x={cx + Math.cos(a) * L * labelOff} y={cy - Math.sin(a) * L * labelOff} parts={label} size={28} color={color} italic /> : null}
    </g>
  );
};

/** Amonia dilihat dari atas sumbu C₃: N di tengah, tiga H bernomor. pos[k] = posisi satuan atom bernomor k+1. */
export const TopNH3: React.FC<{cx: number; cy: number; r: number; pos: V2[]; p?: number; numbers?: number; scale?: number; ghost?: number; hiNum?: number[]}> = ({
  cx,
  cy,
  r,
  pos,
  p = 1,
  numbers = 1,
  scale = 1,
  ghost = 0,
  hiNum = [0, 0, 0],
}) => {
  if (p <= 0.002) return null;
  const R = 34 * scale;
  return (
    <g opacity={Math.min(1, p * 1.4)}>
      {ghost > 0.01
        ? HANG.map((_, k) => {
            const q = hpos(k);
            return <circle key={`g${k}`} cx={cx + q[0] * r} cy={cy - q[1] * r} r={R + 8} fill="none" stroke={C.muted} strokeOpacity={0.45 * ghost} strokeWidth={2} strokeDasharray="5 6" />;
          })
        : null}
      {pos.map((q, k) => (
        <line key={`b${k}`} x1={cx} y1={cy} x2={cx + q[0] * r} y2={cy - q[1] * r} stroke="#8b97b8" strokeWidth={10 * scale} strokeLinecap="round" />
      ))}
      <circle cx={cx} cy={cy} r={46 * scale} fill="url(#gc-N)" />
      <ellipse cx={cx - 14 * scale} cy={cy - 16 * scale} rx={13 * scale} ry={8 * scale} fill="#fff" opacity={0.4} transform={`rotate(-30 ${cx - 14 * scale} ${cy - 16 * scale})`} />
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={34 * scale} fill="#fff">
        N
      </text>
      {pos.map((q, k) => {
        const X = cx + q[0] * r;
        const Y = cy - q[1] * r;
        return (
          <g key={`h${k}`}>
            <circle cx={X} cy={Y} r={R} fill="url(#gc-H)" />
            <ellipse cx={X - R * 0.32} cy={Y - R * 0.38} rx={R * 0.3} ry={R * 0.18} fill="#fff" opacity={0.5} transform={`rotate(-30 ${X - R * 0.32} ${Y - R * 0.38})`} />
            {numbers > 0.01 ? (
              <g opacity={numbers}>
                {hiNum[k] > 0.01 ? <circle cx={X} cy={Y} r={R + 9} fill="none" stroke={C.gold} strokeWidth={4} opacity={hiNum[k]} /> : null}
                <text x={X} y={Y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={R * 1.05} fill="#1d2440">
                  {k + 1}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** Gradien untuk TopNH3 (pasang sekali di dalam <Stage>). */
export const GcDefs: React.FC = () => (
  <defs>
    <radialGradient id="gc-N" cx="36%" cy="32%" r="72%">
      <stop offset="0%" stopColor="#c9d6ff" />
      <stop offset="30%" stopColor="#7c9bff" />
      <stop offset="72%" stopColor="#4f7dff" />
      <stop offset="100%" stopColor="#1a2b66" />
    </radialGradient>
    <radialGradient id="gc-H" cx="36%" cy="32%" r="72%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="40%" stopColor="#f2f5ff" />
      <stop offset="100%" stopColor="#7d86a8" />
    </radialGradient>
  </defs>
);

/* ------------------------------------------------------------------ */
/* Kartu SVG bernomor (judul + isi).                                    */
/* ------------------------------------------------------------------ */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; p: number; accent?: string; lit?: number; children?: React.ReactNode}> = ({x, y, w, h, p, accent = C.gold, lit = 0, children}) => {
  if (p <= 0.002) return null;
  const s = 0.94 + 0.06 * Math.min(1, p);
  return (
    <g opacity={Math.min(1, p * 1.4)} transform={`translate(${x + w / 2} ${y + h / 2}) scale(${s}) translate(${-x - w / 2} ${-y - h / 2})`}>
      {lit > 0.01 ? <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={26} fill={accent} opacity={0.08 * lit} /> : null}
      <rect x={x} y={y} width={w} height={h} rx={20} fill="rgba(14,20,44,0.86)" stroke={accent} strokeOpacity={0.3 + 0.6 * lit} strokeWidth={2 + lit} />
      <rect x={x + 22} y={y} width={w - 44} height={4} rx={2} fill={accent} opacity={0.35 + 0.6 * lit} />
      {children}
    </g>
  );
};
