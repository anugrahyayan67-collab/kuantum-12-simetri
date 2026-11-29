// Komponen grup D (c3vtable, rules, reduce, reduce2, product, vanish, salc, salcnh3):
// tabel karakter SVG yang terisi sel demi sel, token hitungan HTML yang muncul saat diucapkan,
// kotak luas (Σd² = h), dan orbital 1s berfase 2D untuk SALC.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT} from '../theme';
import {SyText} from './syC';

export type P = [string, ('sub' | 'sup')?][];
const cl = (v: number) => Math.max(0, Math.min(1, v));

/** Angka dengan tanda minus tipografis. */
export const mn = (v: number) => (v < 0 ? `−${-v}` : String(v));
/** Silang warna kontinu (tanpa ambang). */
export const hc = (p: number, a: string, b: string) => interpolateColors(cl(p), [0, 1], [a, b]);
/** Warna karakter: +  mint, −  merah, 0 abu. */
export const chCol = (v: number) => (v > 0 ? C.mint : v < 0 ? C.red : C.muted);
/** Denyut 0→1→0 di sekitar detik a (untuk sorotan sesaat). */
export const pulse = (t: number, a: number, len = 1.6) => {
  const u = cl((t - a + 0.25) / len);
  return Math.sin(Math.PI * u);
};

/* ------------------------------------------------------------------ */
/* Tabel karakter SVG                                                   */
/* ------------------------------------------------------------------ */
export type GCell = {v?: number; parts?: P; color?: string; size?: number; italic?: boolean; font?: 'sans' | 'serif' | 'mono'};
export type GRow = {lab: P; labCol?: string; cells: GCell[]};

export const gridGeo = (x: number, y: number, cw: number[], hh: number, rh: number, nRows: number) => {
  const xs = cw.map((_, i) => x + cw.slice(0, i).reduce((a, b) => a + b, 0));
  return {
    cx: (c: number) => xs[c] + cw[c] / 2,
    x0: (c: number) => xs[c],
    ry: (r: number) => y + hh + rh * r + rh / 2,
    hy: y + hh / 2,
    w: cw.reduce((a, b) => a + b, 0),
    h: hh + rh * nRows,
    x,
    y,
  };
};

export const CharGrid: React.FC<{
  x: number;
  y: number;
  cw: number[];
  hh?: number;
  rh?: number;
  head: (P | null)[];
  headCol?: string[];
  rows: GRow[];
  frame: number;
  hp: (c: number) => number;
  lp: (r: number) => number;
  cp: (r: number, c: number) => number;
  rowLit?: (r: number) => number;
  rowLitCol?: (r: number) => string;
  colLit?: (c: number) => number;
  colLitCol?: string;
  cellLit?: (r: number, c: number) => number;
  split?: number;
  size?: number;
  headSize?: number;
  t?: number;
  opacity?: number;
  rowsShown?: number;
}> = ({x, y, cw, hh = 76, rh = 70, head, headCol, rows, frame, hp, lp, cp, rowLit, rowLitCol, colLit, colLitCol = C.gold, cellLit, split, size = 38, headSize = 36, t = 0, opacity = 1, rowsShown}) => {
  if (opacity <= 0.001 || frame <= 0.001) return null;
  const n = rowsShown ?? rows.length;
  const g = gridGeo(x, y, cw, hh, rh, n);
  const br = 0.5 + 0.5 * Math.sin(t * 1.7);
  return (
    <g opacity={opacity * Math.min(1, frame * 1.3)}>
      {/* latar & bingkai */}
      <rect x={x - 6} y={y - 6} width={g.w + 12} height={g.h + 12} rx={20} fill="rgba(10,14,30,0.72)" stroke={C.faint} strokeWidth={2} />
      <rect x={x - 6} y={y - 6} width={g.w + 12} height={hh + 6} rx={20} fill="rgba(255,194,74,0.05)" />
      {/* sorotan kolom */}
      {cw.map((w, c) => {
        const L = colLit?.(c) ?? 0;
        return L > 0.01 ? (
          <rect key={`cl${c}`} x={g.x0(c) + 4} y={y + 4} width={w - 8} height={g.h - 8} rx={12} fill={colLitCol} opacity={(0.1 + 0.04 * br) * L} stroke={colLitCol} strokeOpacity={0.55 * L} strokeWidth={2} />
        ) : null;
      })}
      {/* sorotan baris */}
      {rows.slice(0, n).map((_, r) => {
        const L = rowLit?.(r) ?? 0;
        const col = rowLitCol?.(r) ?? C.gold;
        return L > 0.01 ? (
          <rect key={`rl${r}`} x={x + 4} y={g.ry(r) - rh / 2 + 4} width={g.w - 8} height={rh - 8} rx={12} fill={col} opacity={(0.1 + 0.05 * br) * L} stroke={col} strokeOpacity={0.6 * L} strokeWidth={2} />
        ) : null;
      })}
      {/* garis */}
      <line x1={x} y1={y + hh} x2={x + g.w * frame} y2={y + hh} stroke={C.gold} strokeOpacity={0.55} strokeWidth={2.5} />
      <line x1={x + cw[0]} y1={y + 8} x2={x + cw[0]} y2={y + 8 + (g.h - 16) * frame} stroke={C.gold} strokeOpacity={0.4} strokeWidth={2} />
      {split !== undefined ? <line x1={g.x0(split)} y1={y + 12} x2={g.x0(split)} y2={y + g.h - 12} stroke={C.faint} strokeWidth={2} strokeDasharray="4 8" /> : null}
      {rows.slice(1, n).map((_, r) => (
        <line key={`rs${r}`} x1={x + 14} y1={y + hh + rh * (r + 1)} x2={x + g.w - 14} y2={y + hh + rh * (r + 1)} stroke={C.faint} strokeOpacity={0.45 * Math.max(lp(r + 1), 0)} strokeWidth={1.5} />
      ))}
      {/* kepala */}
      {head.map((h, c) =>
        h ? (
          <SyText key={`h${c}`} x={g.cx(c)} y={g.hy} parts={h} size={c === 0 ? headSize + 2 : headSize} color={headCol?.[c] ?? (c === 0 ? C.gold : C.ink)} font="serif" italic={c === 0} opacity={hp(c)} />
        ) : null,
      )}
      {/* baris */}
      {rows.slice(0, n).map((row, r) => (
        <g key={`r${r}`}>
          <SyText x={g.cx(0)} y={g.ry(r)} parts={row.lab} size={size} color={row.labCol ?? C.ink} font="serif" italic opacity={lp(r)} />
          {row.cells.map((cell, c) => {
            const p = cp(r, c);
            if (p <= 0.001) return null;
            const parts = cell.parts ?? [[mn(cell.v ?? 0)]];
            const col = cell.color ?? (cell.v !== undefined ? chCol(cell.v) : C.ink);
            const k = cellLit?.(r, c) ?? 0;
            return (
              <g key={c} opacity={Math.min(1, p * 1.4)} transform={`translate(${g.cx(c + 1)} ${g.ry(r)}) scale(${0.8 + 0.2 * p})`}>
                {k > 0.01 ? <rect x={-cw[c + 1] / 2 + 10} y={-rh / 2 + 9} width={cw[c + 1] - 20} height={rh - 18} rx={14} fill="none" stroke={C.gold} strokeWidth={3} opacity={k} /> : null}
                <SyText x={0} y={0} parts={parts} size={cell.size ?? size} color={col} font={cell.font ?? (cell.v !== undefined ? 'serif' : 'serif')} italic={cell.italic ?? cell.v === undefined} weight={600} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Token hitungan (HTML)                                                */
/* ------------------------------------------------------------------ */
/** Satu token yang muncul halus (opacity + geser kecil); `lit` menyorot warnanya. */
export const Tk: React.FC<{p: number; children: React.ReactNode; color?: string; lit?: number; litCol?: string; gap?: number}> = ({p, children, color = C.ink, lit = 0, litCol = C.gold, gap = 0.08}) => (
  <span
    style={{
      display: 'inline-block',
      opacity: cl(p),
      transform: `translateY(${(1 - cl(p)) * 12}px)`,
      color: lit > 0.001 ? hc(lit, color, litCol) : color,
      margin: `0 ${gap}em`,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

/** Baris hitungan polos (tanpa kartu) di posisi absolut. */
export const CalcLine: React.FC<{x: number; y: number; children: React.ReactNode; size?: number; opacity?: number; anchor?: 'left' | 'center' | 'right'; card?: boolean; accent?: string}> = ({
  x,
  y,
  children,
  size = 44,
  opacity = 1,
  anchor = 'left',
  card,
  accent = C.gold,
}) =>
  opacity <= 0.001 ? null : (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${anchor === 'left' ? '0%' : anchor === 'center' ? '-50%' : '-100%'}, -50%)`,
        opacity,
        fontFamily: FONT.serif,
        fontSize: size,
        lineHeight: 1.2,
        color: C.ink,
        whiteSpace: 'nowrap',
        padding: card ? '10px 26px' : 0,
        borderRadius: 16,
        background: card ? 'linear-gradient(160deg, rgba(22,30,58,0.78), rgba(8,11,24,0.78))' : undefined,
        border: card ? `1px solid ${accent}44` : undefined,
      }}
    >
      {children}
    </div>
  );

/* ------------------------------------------------------------------ */
/* Kotak luas d² (aturan Σd² = h)                                        */
/* ------------------------------------------------------------------ */
export const Sq: React.FC<{x: number; y: number; n: number; u: number; color: string; p: number; t?: number; label?: string; labelSize?: number}> = ({x, y, n, u, color, p, t = 0, label, labelSize = 30}) => {
  if (p <= 0.001) return null;
  const s = n * u;
  const k = 0.6 + 0.4 * cl(p);
  const br = 0.5 + 0.5 * Math.sin(t * 2 + x * 0.02);
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={6} fill={color} opacity={0.16 + 0.05 * br} />
      {Array.from({length: n - 1}, (_, i) => (
        <g key={i}>
          <line x1={x - s / 2 + u * (i + 1)} y1={y - s / 2} x2={x - s / 2 + u * (i + 1)} y2={y + s / 2} stroke={color} strokeOpacity={0.35} strokeWidth={1.5} />
          <line x1={x - s / 2} y1={y - s / 2 + u * (i + 1)} x2={x + s / 2} y2={y - s / 2 + u * (i + 1)} stroke={color} strokeOpacity={0.35} strokeWidth={1.5} />
        </g>
      ))}
      <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={6} fill="none" stroke={color} strokeWidth={3} />
      {label ? (
        <text x={x} y={y + s / 2 + labelSize * 0.9} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontSize={labelSize} fill={color}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Orbital 1s berfase (2D) — untuk SALC                                  */
/* ------------------------------------------------------------------ */
/** Bola 1s dengan koefisien c: jari-jari ∝ √|c|, emas (+) / ungu (−) bersilang-pudar menurut tanda. */
export const S1: React.FC<{x: number; y: number; c: number; r0?: number; t?: number; opacity?: number; ph?: number; showSign?: boolean}> = ({x, y, c, r0 = 52, t = 0, opacity = 1, ph = 0, showSign = true}) => {
  if (opacity <= 0.001) return null;
  const a = Math.abs(c);
  const r = r0 * Math.sqrt(Math.min(a, 2.2)) * (1 + 0.03 * Math.sin(t * 2.4 + ph));
  const pos = cl(0.5 + c * 4); // + → 1, − → 0, kontinu di sekitar nol
  const col = hc(pos, C.violet, C.gold);
  const fillOp = cl(a * 3);
  return (
    <g opacity={opacity}>
      {/* lingkaran kosong (koefisien nol) */}
      <circle cx={x} cy={y} r={r0 * 0.55} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="6 7" opacity={1 - fillOp} />
      {r > 1 ? (
        <g opacity={fillOp}>
          <circle cx={x} cy={y} r={r + 9} fill="none" stroke={col} strokeWidth={14} strokeOpacity={0.12} />
          <circle cx={x} cy={y} r={r} fill={col} fillOpacity={0.32} stroke={col} strokeWidth={3} />
          <circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.35} fill="#fff" opacity={0.18} />
          {showSign ? (
            <g>
              <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={Math.max(22, r * 0.62)} fill={C.gold} opacity={pos} style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.85)', strokeWidth: 4}}>
                +
              </text>
              <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={Math.max(22, r * 0.62)} fill={C.violet} opacity={1 - pos} style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.85)', strokeWidth: 4}}>
                −
              </text>
            </g>
          ) : null}
        </g>
      ) : null}
    </g>
  );
};

/** Judul langkah kecil (kapsul) di SVG. */
export const StepTag: React.FC<{x: number; y: number; text: string; color?: string; p: number; anchor?: 'start' | 'middle'}> = ({x, y, text, color = C.gold, p, anchor = 'middle'}) => {
  if (p <= 0.001) return null;
  const w = text.length * 15 + 44;
  const x0 = anchor === 'middle' ? x - w / 2 : x;
  return (
    <g opacity={Math.min(1, p * 1.4)}>
      <rect x={x0} y={y - 22} width={w} height={44} rx={22} fill="rgba(10,14,30,0.85)" stroke={color} strokeWidth={2} />
      <text x={x0 + w / 2} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={24} fill={color} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};
