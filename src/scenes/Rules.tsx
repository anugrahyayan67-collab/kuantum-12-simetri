import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Glow, Stage, Sub, Sup} from '../components/primitives';
import {CalcLine, CharGrid, gridGeo, hc, pulse, Sq, Tk, type GRow, type P} from '../components/gD';
import {Check, XMark} from '../components/moB';
import {SyText} from '../components/syC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Aturan tabel karakter: #irep = #kelas (C₂v 4/4, C₃v 3/3); Σd² = h (C₃v 1+1+4 = 6; T_d 1+1+4+9+9 = 24 → maks 3);
// ortogonal: A₁·A₂ di C₃v = 1·1·1 + 2·1·1 + 3·1·(−1) = 0; Σ g χ² = h (E: 4 + 2 + 0 = 6).

const TX = 230;
const TY = 210;
const CW = [150, 180, 200, 200];
const G = gridGeo(TX, TY, CW, 72, 70, 3);
const HEAD: P[] = [[['C'], ['3v', 'sub']], [['E']], [['2C'], ['3', 'sub']], [['3σ'], ['v', 'sub']]];
const ROWS: GRow[] = [
  {lab: [['A'], ['1', 'sub']], cells: [{v: 1}, {v: 1}, {v: 1}]},
  {lab: [['A'], ['2', 'sub']], cells: [{v: 1}, {v: 1}, {v: -1}]},
  {lab: [['E']], cells: [{v: 2}, {v: -1}, {v: 0}]},
];

/** Kisi kecil n×n (sel bulat) untuk aturan "tabel persegi". */
const MiniGrid: React.FC<{x: number; y: number; n: number; s: number; p: number; colP: number; rowP: number; sq: number; t: number; label: P; col: string}> = ({x, y, n, s, p, colP, rowP, sq, t, label, col}) => {
  if (p <= 0.001) return null;
  const W = n * s;
  return (
    <g opacity={Math.min(1, p * 1.4)}>
      {Array.from({length: n}, (_, r) =>
        Array.from({length: n}, (_, c) => {
          const k = Math.max(ramp(colP, c / n, (c + 1) / n, (v) => v) * (r === 0 ? 1 : 0.35), ramp(rowP, r / n, (r + 1) / n, (v) => v));
          return (
            <rect key={`${r}${c}`} x={x - W / 2 + c * s + 5} y={y - W / 2 + r * s + 5} width={s - 10} height={s - 10} rx={10} fill={col} opacity={0.1 + 0.4 * k + 0.04 * Math.sin(t * 2 + r + c)} stroke={col} strokeOpacity={0.4 + 0.5 * k} strokeWidth={2} />
          );
        }),
      )}
      {/* tanda kelas (atas) dan irep (kiri) */}
      {Array.from({length: n}, (_, c) => (
        <circle key={`c${c}`} cx={x - W / 2 + c * s + s / 2} cy={y - W / 2 - 26} r={9} fill={C.gold} opacity={ramp(colP, c / n, (c + 1) / n, (v) => v)} />
      ))}
      {Array.from({length: n}, (_, r) => (
        <circle key={`r${r}`} cx={x - W / 2 - 26} cy={y - W / 2 + r * s + s / 2} r={9} fill={C.mint} opacity={ramp(rowP, r / n, (r + 1) / n, (v) => v)} />
      ))}
      <rect x={x - W / 2 - 8} y={y - W / 2 - 8} width={W + 16} height={W + 16} rx={14} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - sq)} pathLength={1000} />
      <SyText x={x} y={y + W / 2 + 50} parts={label} size={34} color={C.ink} font="serif" />
    </g>
  );
};

export const Rules: React.FC = () => {
  const {t, cue, word, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- daftar aturan (kanan) ----------
  const listIn = (k: number) => ramp(t, word(0, 7) - 0.2 + k * 0.35, word(0, 7) + 0.4 + k * 0.35, BACK);
  const act = [
    Math.min(ramp(t, cue(1) - 0.3, cue(1) + 0.4), 1 - ramp(t, cue(2) - 0.4, cue(2) + 0.2)),
    Math.min(ramp(t, cue(2) - 0.3, cue(2) + 0.4), 1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2)),
    ramp(t, cue(4) - 0.3, cue(4) + 0.4),
  ];
  const done = [ramp(t, word(1, 27) - 0.2, word(1, 27) + 0.6), ramp(t, word(2, 24) - 0.2, word(2, 24) + 0.6), ramp(t, word(5, 31) - 0.2, word(5, 31) + 0.6)];
  const items: P[] = [
    [['banyak irep = banyak kelas']],
    [['Σ d'], ['2', 'sup'], [' = h']],
    [['baris-baris ortogonal']],
  ];

  // ---------- baris 0: tabel tidak sembarangan ----------
  const tab0 = ramp(t, 0.3, 1.5) * (1 - ramp(t, cue(1) - 0.6, cue(1) + 0.1, EASE_IN_OUT));
  const tab4 = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const tabP = Math.max(tab0, tab4);
  const wrong = pulse(t, word(0, 5), 3.0);
  const cp = (r: number, c: number) => (r === 2 && c === 0 ? 1 - wrong : 1);

  // ---------- baris 1: persegi ----------
  const g2 = ramp(t, word(1, 8) - 0.4, word(1, 8) + 0.4) * (1 - ramp(t, cue(2) - 0.6, cue(2), EASE_IN_OUT));
  const g3 = ramp(t, word(1, 16) - 0.4, word(1, 16) + 0.4) * (1 - ramp(t, cue(2) - 0.6, cue(2), EASE_IN_OUT));
  const c2col = ramp(t, word(1, 12) - 0.2, word(1, 13) + 0.3, EASE_IN_OUT);
  const c2row = ramp(t, word(1, 14) - 0.2, word(1, 15) + 0.3, EASE_IN_OUT);
  const c3col = ramp(t, word(1, 20) - 0.2, word(1, 21) + 0.3, EASE_IN_OUT);
  const c3row = ramp(t, word(1, 22) - 0.2, word(1, 23) + 0.3, EASE_IN_OUT);
  const sqr = ramp(t, word(1, 26) - 0.2, word(1, 27) + 0.8, EASE_IN_OUT);

  // ---------- baris 2: Σd² = 6 ----------
  const b2 = 1 - ramp(t, cue(3) - 0.6, cue(3), EASE_IN_OUT);
  const s1 = ramp(t, word(2, 13) - 0.2, word(2, 13) + 0.5, BACK) * b2;
  const s2 = ramp(t, word(2, 16) - 0.2, word(2, 16) + 0.5, BACK) * b2;
  const s3 = ramp(t, word(2, 19) - 0.2, word(2, 19) + 0.5, BACK) * b2;
  const six = ramp(t, word(2, 23) - 0.3, word(2, 23) + 0.5) * b2;

  // ---------- baris 3: T_d ----------
  const b3 = ramp(t, cue(3) - 0.1, cue(3) + 0.6) * (1 - ramp(t, cue(4) - 0.6, cue(4), EASE_IN_OUT));
  const tdSq = [1, 1, 2, 3, 3];
  const tdT = [word(3, 6), word(3, 6) + 0.35, word(3, 11), word(3, 13), word(3, 13) + 0.35];
  const tdX = [270, 340, 440, 590, 750];
  const ghost = ramp(t, word(3, 17) - 0.3, word(3, 17) + 0.4) * b3;
  const ghostX = ramp(t, word(3, 17), word(3, 17) + 0.6);
  const ih = ramp(t, word(3, 24) - 0.3, word(3, 24) + 0.6, BACK) * b3;

  // ---------- baris 4–6: ortogonalitas ----------
  const pairLit = ramp(t, word(4, 8) - 0.3, word(4, 10) + 0.3);
  const rowLit = (r: number) => {
    const ab = Math.min(Math.max(pairLit, ramp(t, cue(5) - 0.3, cue(5) + 0.3)), 1 - ramp(t, cue(6) - 0.3, cue(6) + 0.3, EASE_IN_OUT));
    const ee = ramp(t, word(6, 3) - 0.3, word(6, 3) + 0.4);
    return r === 0 ? ab : r === 1 ? ab : ee;
  };
  const rowLitCol = (r: number) => (r === 2 ? C.gold : r === 0 ? C.mint : C.red);
  const perp = ramp(t, word(4, 5) - 0.3, word(4, 5) + 0.6) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.2, EASE_IN_OUT));
  const gLit = Math.max(pulse(t, word(5, 14), 1.4), pulse(t, word(5, 20), 1.4), pulse(t, cue(6) + 2.6, 1.6));
  const prod5 = (k: number) => ramp(t, [word(5, 10), word(5, 13), word(5, 19)][k] - 0.2, [word(5, 12), word(5, 18), word(5, 25)][k] + 0.2) * (1 - ramp(t, cue(6) - 0.4, cue(6) + 0.1, EASE_IN_OUT));
  const prod6 = (k: number) => ramp(t, word(6, 8) - 0.2 + k * 0.5, word(6, 8) + 0.4 + k * 0.5);
  const colHi = (c: number) => (c >= 1 ? Math.max(pulse(t, [word(5, 10), word(5, 14), word(5, 20)][c - 1], 1.8), 0) : 0);
  const tool = ramp(t, word(6, 21) - 0.3, word(6, 21) + 0.6, BACK);

  const PROD5 = ['1·1·1', '2·1·1', '3·1·(−1)'];
  const PROD6 = ['1·2·2', '2·(−1)·(−1)', '3·0·0'];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <Glow x={720} y={450} r={480} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 0.7)} />

        {/* daftar aturan */}
        {items.map((it, k) => {
          const y = 250 + k * 92;
          const a = act[k];
          const p = listIn(k);
          return p > 0.001 ? (
            <g key={k} opacity={Math.min(1, p * 1.4)}>
              <rect x={1330} y={y - 34} width={490} height={68} rx={20} fill="rgba(10,14,30,0.8)" stroke={hc(a, C.faint, C.gold)} strokeWidth={2 + 1.5 * a} />
              <circle cx={1372} cy={y} r={22} fill={hc(done[k], 'rgba(10,14,30,1)', C.mint)} fillOpacity={0.25 + 0.3 * done[k]} stroke={hc(a, C.muted, C.gold)} strokeWidth={2.5} />
              <SyText x={1372} y={y} parts={[[String(k + 1)]]} size={26} color={hc(a, C.muted, C.gold)} font="mono" />
              <SyText x={1410} y={y} parts={it} size={k === 1 ? 30 : 26} color={hc(a, C.muted, C.ink)} anchor="start" font={k === 1 ? 'serif' : 'sans'} />
              <Check x={1785} y={y} r={14} p={done[k]} width={5} />
            </g>
          ) : null;
        })}

        {/* tabel C3v */}
        <CharGrid
          x={TX}
          y={TY}
          cw={CW}
          head={HEAD}
          headCol={[C.gold, C.ink, C.gold, C.cyan]}
          rows={ROWS}
          frame={tabP}
          opacity={tabP}
          hp={() => 1}
          lp={() => 1}
          cp={cp}
          rowLit={rowLit}
          rowLitCol={rowLitCol}
          colLit={colHi}
          t={t}
        />
        {/* sel yang salah diisi */}
        <g opacity={wrong * tab0}>
          <SyText x={G.cx(1)} y={G.ry(2)} parts={[['3']]} size={38} color={C.red} font="serif" />
          <XMark x={G.cx(1) + 46} y={G.ry(2) - 20} r={12} p={wrong} width={5} />
        </g>
        <SyText x={G.cx(1) + G.w / 2 - 75} y={G.y + G.h + 50} parts={[['tidak bisa diisi sembarangan']]} size={30} color={C.red} opacity={wrong * tab0} />
        {/* bobot kelas g */}
        {[1, 2, 3].map((c) => (
          <SyText key={c} x={G.cx(c)} y={G.y - 30} parts={[['g = ' + c]]} size={26} color={C.gold} font="mono" opacity={tab4 * (0.35 + 0.65 * gLit)} />
        ))}
        {/* ⊥ ikon ortogonal */}
        <g opacity={perp} transform="translate(1100 600)">
          <line x1={0} y1={0} x2={150} y2={0} stroke={C.mint} strokeWidth={6} strokeLinecap="round" markerEnd="url(#arrow-mint)" />
          <line x1={0} y1={0} x2={0} y2={-150} stroke={C.red} strokeWidth={6} strokeLinecap="round" markerEnd="url(#arrow-red)" />
          <path d="M0,-30 L30,-30 L30,0" fill="none" stroke={C.ink} strokeWidth={2.5} />
          <SyText x={165} y={30} parts={[['A'], ['1', 'sub']]} size={30} color={C.mint} font="serif" italic />
          <SyText x={-34} y={-150} parts={[['A'], ['2', 'sub']]} size={30} color={C.red} font="serif" italic />
        </g>

        {/* baris 1: kisi persegi */}
        <MiniGrid x={430} y={450} n={4} s={66} p={g2} colP={c2col} rowP={c2row} sq={sqr} t={t} label={[['C'], ['2v', 'sub'], [': 4 kelas · 4 irep']]} col={C.cyan} />
        <MiniGrid x={930} y={450} n={3} s={66} p={g3} colP={c3col} rowP={c3row} sq={sqr} t={t} label={[['C'], ['3v', 'sub'], [': 3 kelas · 3 irep']]} col={C.violet} />

        {/* baris 2: kotak luas */}
        <Sq x={330} y={440} n={1} u={80} color={C.mint} p={s1} t={t} label="A₁: 1²" />
        <Sq x={500} y={440} n={1} u={80} color={C.red} p={s2} t={t} label="A₂: 1²" />
        <Sq x={720} y={440} n={2} u={80} color={C.gold} p={s3} t={t} label="E: 2²" />
        <SyText x={1000} y={440} parts={[['= 6 = h']]} size={52} color={C.mint} font="serif" italic opacity={six} />
        <SyText x={660} y={300} parts={[['luas total = orde grup']]} size={30} color={C.muted} opacity={Math.max(s1 * 0.6, six)} />

        {/* baris 3: T_d */}
        <g opacity={b3}>
          <SyText x={560} y={250} parts={[['T'], ['d', 'sub'], ['  (h = 24)']]} size={40} color={C.gold} font="serif" italic />
          {tdSq.map((n, k) => (
            <Sq key={k} x={tdX[k]} y={430} n={n} u={40} color={n === 1 ? C.mint : n === 2 ? C.gold : C.amber} p={ramp(t, tdT[k] - 0.3, tdT[k] + 0.4, BACK)} t={t} label={`${n}²`} />
          ))}
          <g opacity={ghost}>
            <rect x={960} y={350} width={160} height={160} rx={8} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
            <SyText x={1040} y={545} parts={[['4² = 16?']]} size={30} color={C.red} font="serif" />
            <XMark x={1040} y={430} r={40} p={ghostX} width={8} />
          </g>
          <SyText x={560} y={620} parts={[['degenerasi maksimum = 3']]} size={34} color={C.amber} opacity={ramp(t, word(3, 13), word(3, 13) + 0.6)} />
          <g opacity={ih}>
            <rect x={790} y={660} width={430} height={64} rx={32} fill="rgba(10,14,30,0.85)" stroke={C.violet} strokeWidth={2.5} />
            <SyText x={1005} y={692} parts={[['I'], ['h', 'sub'], [' : G (4), H (5)']]} size={32} color={C.violet} font="serif" />
          </g>
        </g>
      </Stage>

      {/* hasil kali per kolom (baris 5 & 6) */}
      {[0, 1, 2].map((k) => (
        <CalcLine key={`a${k}`} x={G.cx(k + 1)} y={G.y + G.h + 56} anchor="center" size={36} opacity={prod5(k)}>
          <Tk p={1} color={C.ink}>
            {PROD5[k]}
          </Tk>
        </CalcLine>
      ))}
      {[0, 1, 2].map((k) => (
        <CalcLine key={`b${k}`} x={G.cx(k + 1)} y={G.y + G.h + 56} anchor="center" size={34} opacity={prod6(k)}>
          <Tk p={1} color={C.gold}>
            {PROD6[k]}
          </Tk>
        </CalcLine>
      ))}
      <CalcLine x={G.cx(0)} y={G.y + G.h + 56} anchor="center" size={30} opacity={Math.max(prod5(0), prod6(0))}>
        <span style={{color: C.muted, fontFamily: 'Outfit'}}>g·χ·χ</span>
      </CalcLine>

      {/* kartu rumus (satu slot) */}
      <Formula x={700} y={790} p={slot(t, word(0, 7), cue(1))} accent={C.gold} size={44} caption="dipakai untuk memeriksa pekerjaan">
        tiga aturan tabel karakter
      </Formula>
      <Formula x={700} y={790} p={slot(t, word(1, 4) - 0.3, cue(2))} accent={C.gold} size={56}>
        banyaknya irep = banyaknya kelas
      </Formula>
      <Formula x={700} y={790} p={slot(t, word(2, 6) - 0.3, cue(3))} accent={C.mint} size={58}>
        <Tk p={1}>
          Σ <i>d</i>
          <Sub>i</Sub>
          <Sup>2</Sup> = <i>h</i>
        </Tk>
        <Tk p={s1}>: 1² </Tk>
        <Tk p={s2}>+ 1² </Tk>
        <Tk p={s3}>+ 2² </Tk>
        <Tk p={six} color={C.mint}>
          = 6
        </Tk>
      </Formula>
      <Formula x={700} y={790} p={slot(t, word(3, 6) - 0.3, cue(4))} accent={C.amber} size={58}>
        1² + 1² + 2² + 3² + 3² = <span style={{color: C.amber}}>24</span>
      </Formula>
      <Formula x={700} y={790} p={slot(t, word(4, 6) - 0.3, cue(5))} accent={C.mint} size={58}>
        Σ <i>g</i> χ<Sub>i</Sub>(<i>R</i>) χ<Sub>j</Sub>(<i>R</i>) = 0
      </Formula>
      <Formula x={700} y={790} p={slot(t, word(5, 26) - 0.3, cue(6))} accent={C.mint} size={60}>
        1 + 2 − 3 = <Tk p={ramp(t, word(5, 31) - 0.6, word(5, 31) + 0.05)} color={C.mint}>0</Tk>
      </Formula>
      <Formula x={700} y={790} p={slot(t, word(6, 8) + 0.5, dur + 5)} accent={C.gold} size={58}>
        E·E: 4 + 2 + 0 = 6 = <i>h</i>
        <Tk p={tool} color={C.gold} gap={0.3}>
          <span style={{fontFamily: 'Outfit', fontSize: 30}}>→ alat hitung</span>
        </Tk>
      </Formula>
    </AbsoluteFill>
  );
};
