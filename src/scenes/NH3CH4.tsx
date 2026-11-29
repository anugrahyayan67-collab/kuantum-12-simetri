import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Card, Formula, Glow, Label, Stage, Sub, Sup} from '../components/primitives';
import {type Cam, type Item, type V3, hybrid, mul, pOrb, Render3D, sphere, VbDefs} from '../components/vbC';
import {SyDefs} from '../components/syC';
import {type Mol, nh3} from '../components/syD';
import {EAxis} from '../components/moB';
import {Dash} from '../components/moC';
import {CUBE_TETRA, Lvl, Pair, PesV, type PesBox, pesY} from '../components/poB';
import {Chip, IREP_COL, molE, type Parts, Strike, Tx, ir} from '../components/gE';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 36: NH₃ (C₃v) (2a₁)²(1e)⁴(3a₁)², 3a₁ = pasangan bebas; PES ≈ 10,9 / 16 / 27 eV.
// CH₄ (T_d): C 2s a₁, 2p t₂; SALC 4H a₁ + t₂; (2a₁)²(1t₂)⁶; PES ≈ 14 (t₂) dan ≈ 23 (a₁) eV, luas ≈ 3 : 1.
// Tingkat terisi digambar pada skala energi PES; tingkat lain kualitatif.

const XA = 300;
const XM = 680;
const XH = 1070;
// NH₃
const YN = (E: number) => 330 + (E - 10.9) * ((800 - 330) / (27 - 10.9));
const PES_N: PesBox = {x: 1300, y0: YN(8.5), y1: YN(29.5), e0: 8.5, e1: 29.5, w: 290};
const PK_N: [number, number, number][] = [
  [10.9, 0.62, 0.35],
  [16, 1, 0.55],
  [27, 0.36, 0.6],
];
// CH₄
const YC = (E: number) => 360 + (E - 14) * ((760 - 360) / (23 - 14));
const PES_C: PesBox = {x: 1300, y0: YC(10.8), y1: YC(25.3), e0: 10.8, e1: 25.3, w: 300};
const PK_C: [number, number, number][] = [
  [14, 1, 0.8],
  [23, (1 / 3) * (0.8 / 0.5), 0.5],
];

const ch4Mol = (): Mol => ({
  atoms: [{pos: [0, 0, 0], el: 'C'}, ...CUBE_TETRA.map((d) => ({pos: mul(d, 1.09), el: 'H'}))],
  bonds: [1, 2, 3, 4].map((b) => ({a: 0, b})),
});

/** Kumpulan garis degenerat di sekitar x. */
const xs = (x: number, n: number, gap: number) => Array.from({length: n}, (_, i) => x + (i - (n - 1) / 2) * gap);

export const NH3CH4: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);
  const pulse = (a: number, d = 1.4) => Math.sin(Math.PI * ramp(t, a - 0.2, a + d, (x) => x));
  const sh = (a: number, b: number) => Math.min(ramp(t, a - 0.25, a + 0.3), 1 - ramp(t, b - 0.25, b + 0.05, EASE_IN_OUT));

  // ================= NH₃ =================
  const nOut = 1 - ramp(t, cue(3) - 0.7, cue(3) - 0.05, EASE_IN_OUT);
  const nIn = ramp(t, -0.4, 0.8) * nOut;
  const t2s = wordOf(0, 'dua', 0);
  const t2pz = wordOf(0, 'z');
  const t2pxy = wordOf(0, 'x');
  const chA = ap(wordOf(0, 'satu,'));
  const chE = ap(wordOf(0, 'e.', 0));
  const tSalc = wordOf(0, 'SALC');
  const hA = ap(wordOf(0, 'satu', 1));
  const hE = ap(wordOf(0, 'e.', 1));
  const nCol = ap(wordOf(0, 'nitrogen'));
  const n2a = ap(wordOf(1, 'dua', 0));
  const n1e = ap(wordOf(1, 'satu', 1));
  const n3a = ap(wordOf(1, 'tiga', 0));
  const nAnti = ap(cue(1) + 0.3) * 0.9;
  const confCard = ramp(t, cue(1) - 0.2, cue(1) + 0.5) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.1, EASE_IN_OUT));
  const tLP = wordOf(1, 'Orbital');
  const lpLit = Math.min(ramp(t, tLP - 0.2, tLP + 0.5), 1 - ramp(t, cue(2) + 1, cue(2) + 2, EASE_IN_OUT));
  const nE = (a: number, d: number) => ramp(t, a + d, a + d + 0.45);
  // PES NH₃
  const npesIn = ramp(t, cue(2) - 0.4, cue(2) + 0.5) * nOut;
  const predict = ap(wordOf(2, 'tiga'));
  const degen = pulse(wordOf(2, 'berdegenerasi'), 1.8);
  const tObs = wordOf(2, 'Teramati');
  const nUpto = 8.5 + 21 * ramp(t, tObs - 0.3, tObs + 1.6, EASE_IN_OUT);
  const nPk = [ap(wordOf(2, 'sepuluh')), ap(wordOf(2, 'enam')), ap(wordOf(2, 'tujuh'))];
  // panel 3D NH₃
  const nPanel = ramp(t, -0.3, 1.0) * (1 - ramp(t, cue(2) - 0.6, cue(2), EASE_IN_OUT));
  const camN: Cam = {cx: 1520, cy: 540, s: 200, yaw: 0.5 + t * 0.12, pitch: -0.32, persp: 9};
  const N = nh3();
  const NP = N.atoms[0].pos;
  const br = 1 + 0.04 * Math.sin(t * 2.2);
  const o2s = sh(t2s, t2pz);
  const o2pz = Math.max(sh(t2pz, t2pxy), sh(wordOf(1, 'dua', 1) - 0.2, wordOf(1, 'pasangan') + 0.1));
  const o2pxy = sh(t2pxy, tSalc);
  const sA = sh(wordOf(0, 'satu', 1), wordOf(0, 'e.', 1));
  const sE = sh(wordOf(0, 'e.', 1), cue(1) + 0.6);
  const lp = ramp(t, wordOf(1, 'pasangan') - 0.2, wordOf(1, 'pasangan') + 0.5);
  const nItems: (Item | null)[] = [
    sphere(camN, {center: NP, r: 0.5 * br, color: 'gold', opacity: 0.55 * o2s, glow: o2s}),
    ...pOrb(camN, {origin: NP, dir: [0, 0, 1], len: 0.85 * br, wid: 0.32, opacity: 0.8 * o2pz}),
    ...pOrb(camN, {origin: NP, dir: [1, 0, 0], len: 0.85 * br, wid: 0.32, opacity: 0.8 * o2pxy}),
    ...pOrb(camN, {origin: NP, dir: [0, 1, 0], len: 0.85 * br, wid: 0.32, opacity: 0.8 * o2pxy}),
    ...N.atoms.slice(1).flatMap((a, k) => [
      sphere(camN, {center: a.pos, r: 0.36 * br, color: 'gold', opacity: 0.6 * sA}),
      sphere(camN, {center: a.pos, r: (k === 0 ? 0.42 : 0.28) * br, color: k === 0 ? 'gold' : 'violet', opacity: 0.6 * sE}),
    ]),
    ...hybrid(camN, {origin: NP, dir: [0, 0, 1], len: 1.0 * br, wid: 0.36, color: 'gold', opacity: 0.85 * lp * nPanel, small: 0.3, glow: lp}),
    ...molE(camN, N),
  ];
  const nLab: [number, Parts][] = [
    [o2s, [['N 2s']]],
    [sh(t2pz, t2pxy), [['N 2p'], ['z', 'sub']]],
    [o2pxy, [['N 2p'], ['x', 'sub'], [', 2p'], ['y', 'sub'], ['  (pasangan e)']]],
    [sA, [['SALC '], ['a₁', 'sub'], [': φ₁ + φ₂ + φ₃']]],
    [sE, [['SALC '], ['e', 'sub'], [': 2φ₁ − φ₂ − φ₃, …']]],
    [Math.min(lp, 1 - ramp(t, cue(2) - 0.8, cue(2) - 0.2, EASE_IN_OUT)), [['3a'], ['1', 'sub'], [' = pasangan elektron bebas']]],
  ];

  // ================= CH₄ =================
  const cIn = ramp(t, cue(3) - 0.2, cue(3) + 0.7);
  const c2s = ap(wordOf(3, 'dua', 0));
  const c2p = ap(wordOf(3, 'dua', 1));
  const cchA = ap(wordOf(3, 'satu,'));
  const cchT = ap(wordOf(3, 'dua.', 0));
  const ctSalc = wordOf(3, 'SALC');
  const chA2 = ap(wordOf(3, 'satu', 1));
  const chT2 = ap(wordOf(3, 'dua.', 1));
  const hCol = ap(ctSalc);
  const td = ap(wordOf(3, 'd,'));
  const twoLv = ap(wordOf(4, 'dua', 0));
  const tA = wordOf(4, 'satu', 2);
  const tT = wordOf(4, 'berdegenerasi');
  const ca1 = ap(wordOf(4, 'tingkat', 1) - 0.2);
  const ct2 = ap(wordOf(4, 'tingkat', 2) - 0.2);
  const cAnti = ap(wordOf(4, 'tingkat', 0)) * 0.9;
  const cE = (a: number, d: number) => ramp(t, a + d, a + d + 0.45);
  const tripleLit = pulse(wordOf(4, 'tiga.'), 1.8);
  const twoBadge = Math.min(twoLv, 1 - ramp(t, cue(5) - 0.3, cue(5) + 0.3, EASE_IN_OUT));
  // panel 3D CH₄
  const cPanel = cIn * (1 - ramp(t, cue(5) - 0.6, cue(5), EASE_IN_OUT));
  const camC: Cam = {cx: 1520, cy: 520, s: 190, yaw: 0.3 + t * 0.12, pitch: -0.3, persp: 9};
  const M = ch4Mol();
  const o2sC = sh(wordOf(3, 'dua', 0), wordOf(3, 'dua', 1));
  const o2pC = sh(wordOf(3, 'dua', 1), ctSalc);
  const sAC = sh(wordOf(3, 'satu', 1), wordOf(3, 'dua.', 1));
  const sTC = sh(wordOf(3, 'dua.', 1), cue(4) + 0.6);
  const cItems: (Item | null)[] = [
    sphere(camC, {center: [0, 0, 0], r: 0.5 * br, color: 'gold', opacity: 0.55 * o2sC, glow: o2sC}),
    ...([[1, 0, 0], [0, 1, 0], [0, 0, 1]] as V3[]).flatMap((d) => pOrb(camC, {origin: [0, 0, 0], dir: d, len: 0.8 * br, wid: 0.28, opacity: 0.75 * o2pC})),
    ...M.atoms.slice(1).flatMap((a) => [
      sphere(camC, {center: a.pos, r: 0.34 * br, color: 'gold', opacity: 0.6 * sAC}),
      sphere(camC, {center: a.pos, r: 0.34 * br, color: a.pos[0] > 0 ? 'gold' : 'violet', opacity: 0.6 * sTC}),
    ]),
    ...molE(camC, M),
  ];
  const cLab: [number, Parts][] = [
    [o2sC, [['C 2s  →  '], ['a₁', 'sub']]],
    [o2pC, [['C 2p'], ['x', 'sub'], [', 2p'], ['y', 'sub'], [', 2p'], ['z', 'sub'], ['  →  t'], ['2', 'sub']]],
    [sAC, [['SALC '], ['a₁', 'sub'], [': φ₁ + φ₂ + φ₃ + φ₄']]],
    [sTC, [['SALC '], ['t₂', 'sub'], [' (satu dari tiga): mirip p'], ['x', 'sub']]],
  ];
  // anggapan naif & PES CH₄
  const tNaive = cue(5);
  const naiveIn = ramp(t, tNaive - 0.2, tNaive + 0.6);
  const tAns = wordOf(5, 'Spektrum');
  const naiveMove = ramp(t, tAns - 0.3, tAns + 0.7, EASE_IN_OUT);
  const strike = ramp(t, wordOf(5, 'menjawab') - 0.1, wordOf(5, 'menjawab') + 0.5);
  const cpesIn = ramp(t, tAns - 0.1, tAns + 0.6);
  const cUpto = 10.8 + 14.5 * ramp(t, tAns + 0.1, wordOf(5, 'dua', 0) + 0.3, EASE_IN_OUT);
  const cPk = [ap(wordOf(5, 'empat', 1)), ap(wordOf(5, 'tiga', 0))];
  const ratio = ap(wordOf(5, 'banding', 1));
  const proof = ap(cue(6) + 0.3);
  const proofLit = pulse(wordOf(6, 'label'), 1.8);

  const occN = [
    {y: YN(27), at: wordOf(1, 'dua', 0), n: 1},
    {y: YN(16), at: wordOf(1, 'satu', 1), n: 2},
    {y: YN(10.9), at: wordOf(1, 'tiga', 0), n: 1},
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <EAxis x={120} y0={860} y1={200} opacity={Math.max(nIn, cIn)} />

        {/* ================= NH₃ ================= */}
        <g opacity={nIn}>
          <Tx x={XA} y={178} parts={[['N']]} size={32} color="#7fa0ff" opacity={nCol} />
          <Tx x={XM} y={866} parts={[['NH'], ['3', 'sub'], ['  ·  C'], ['3v', 'sub']]} size={30} opacity={n2a} />
          <Tx x={XH} y={178} parts={[['3 H (SALC)']]} size={28} opacity={ap(tSalc)} />
          {/* N */}
          <Lvl x={XA} y={770} w={110} color={C.blue} p={ap(t2s)} lit={pulse(t2s)} t={t} />
          <Tx x={XA - 70} y={770} parts={[['2s']]} size={28} anchor="end" opacity={ap(t2s)} />
          <Chip x={XA} y={810} parts={ir('a', '1')} color={IREP_COL.a1} opacity={chA} w={56} size={22} />
          {[
            {x: XA - 95, at: t2pxy, lab: [['2p'], ['x', 'sub']] as Parts, chip: chE, parts: ir('e'), col: IREP_COL.e},
            {x: XA, at: t2pxy + 0.3, lab: [['2p'], ['y', 'sub']] as Parts, chip: chE, parts: ir('e'), col: IREP_COL.e},
            {x: XA + 95, at: t2pz, lab: [['2p'], ['z', 'sub']] as Parts, chip: chA, parts: ir('a', '1'), col: IREP_COL.a1},
          ].map((q, i) => (
            <g key={i}>
              <Lvl x={q.x} y={365} w={76} color={C.blue} p={ap(q.at)} lit={pulse(q.at)} t={t} />
              <Tx x={q.x} y={331} parts={q.lab} size={26} opacity={ap(q.at)} />
              <Chip x={q.x} y={403} parts={q.parts} color={q.col} opacity={q.chip} w={50} size={22} />
            </g>
          ))}
          {/* SALC H */}
          <Lvl x={XH - 75} y={290} w={70} color={C.blue} p={hA} lit={pulse(wordOf(0, 'satu', 1))} t={t} />
          <Chip x={XH - 75} y={250} parts={ir('a', '1')} color={IREP_COL.a1} opacity={hA} w={56} size={22} />
          {xs(XH + 50, 2, 80).map((x, k) => (
            <Lvl key={k} x={x} y={290} w={66} color={C.blue} p={hE} lit={pulse(wordOf(0, 'e.', 1))} t={t} />
          ))}
          <Chip x={XH + 50} y={250} parts={ir('e')} color={IREP_COL.e} opacity={hE} w={56} size={22} />
          {/* penghubung */}
          {[
            [XA + 55, 770, YN(27), -75, n2a],
            [XH - 110, 290, YN(27), 75, n2a],
            [XA - 55, 365, YN(16), -84, n1e],
            [XH + 10, 290, YN(16), 84, n1e],
            [XA + 133, 365, YN(10.9), -75, n3a],
            [XH - 110, 290, YN(10.9), 75, n3a],
            [XA + 133, 365, 215, -75, nAnti],
            [XH - 110, 290, 215, 75, nAnti],
            [XA - 55, 365, 172, -84, nAnti],
            [XH + 10, 290, 172, 84, nAnti],
          ].map(([x1, y1, y2, dx, op], i) => (
            <Dash key={i} x1={x1} y1={y1} x2={XM + dx} y2={y2} t={t} opacity={op} width={2.5} />
          ))}
          {/* OM */}
          <Lvl x={XM} y={YN(27)} w={150} color={C.cyan} p={n2a} t={t} lit={npesIn * nPk[2] * 0.8} />
          <Tx x={XM + 92} y={YN(27)} parts={[['2a'], ['1', 'sub']]} size={28} anchor="start" color={C.cyan} font="serif" italic opacity={n2a} />
          {xs(XM, 2, 84).map((x, k) => (
            <Lvl key={k} x={x} y={YN(16)} w={72} color={C.cyan} p={n1e} t={t} lit={Math.max(degen, npesIn * nPk[1] * 0.8)} />
          ))}
          <Tx x={XM + 92} y={YN(16)} parts={[['1e']]} size={28} anchor="start" color={C.cyan} font="serif" italic opacity={n1e} />
          <Lvl x={XM} y={YN(10.9)} w={150} color="#9fd8ff" p={n3a} t={t} lit={Math.max(lpLit, npesIn * nPk[0] * 0.8)} />
          <Tx x={XM + 92} y={YN(10.9)} parts={[['3a'], ['1', 'sub']]} size={28} anchor="start" color="#9fd8ff" font="serif" italic opacity={n3a} />
          <Label x={XM + 92} y={YN(10.9) - 30} size={21} anchor="start" color={C.gold} opacity={lpLit}>
            pasangan bebas
          </Label>
          <g opacity={nAnti}>
            <Lvl x={XM} y={215} w={150} color={C.red} t={t} />
            <Tx x={XM + 92} y={215} parts={[['4a'], ['1', 'sub'], ['*', 'sup']]} size={26} anchor="start" color={C.red} font="serif" italic />
            {xs(XM, 2, 84).map((x, k) => (
              <Lvl key={k} x={x} y={172} w={72} color={C.red} t={t} />
            ))}
            <Tx x={XM + 92} y={172} parts={[['2e'], ['*', 'sup']]} size={26} anchor="start" color={C.red} font="serif" italic />
          </g>
          {/* elektron */}
          {occN.map((o, k) =>
            xs(XM, o.n, 84).map((x, j) => <Pair key={`${k}-${j}`} x={x} y={o.y} a={nE(o.at, j * 0.3)} b={nE(o.at, 0.25 + j * 0.3 + o.n * 0.15)} t={t} sp={14} len={38} />),
          )}
          {/* ramalan: tiga panah */}
          {[YN(10.9), YN(16), YN(27)].map((y, k) => (
            <Dash key={k} x1={XM + 165} y1={y} x2={PES_N.x - 6} y2={y} t={t} color={C.gold} opacity={predict * npesIn} width={2.5} />
          ))}
          <Label x={XM + 300} y={YN(16) + 30} size={22} anchor="start" color={C.gold} opacity={degen}>
            ×2 (berdegenerasi)
          </Label>
        </g>
        <Glow x={1520} y={540} r={320} color="cyan" opacity={0.08 * nPanel} />
        <Render3D items={nItems} opacity={nPanel} />
        {nLab.map(([op, parts], i) => (
          <Tx key={i} x={1520} y={800} parts={parts} size={30} opacity={op * nPanel} />
        ))}
        <g opacity={npesIn}>
          <PesV b={PES_N} peaks={PK_N} upto={nUpto} t={t} />
          <Label x={PES_N.x + 10} y={PES_N.y0 - 26} size={22} anchor="start" color={C.muted}>
            PES amonia · energi ionisasi ↓
          </Label>
          {PK_N.map(([E, h], i) => (
            <text key={i} x={PES_N.x + h * PES_N.w + 22} y={pesY(PES_N, E)} dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={26} fill={C.gold} opacity={nPk[i]}>
              {['≈ 10,9', '≈ 16', '≈ 27'][i]} eV
            </text>
          ))}
          <Label x={PES_N.x + 150} y={pesY(PES_N, 13.4)} size={22} color={C.muted} opacity={predict * (1 - ramp(t, tObs, tObs + 0.8))}>
            ramalan: 3 pita
          </Label>
        </g>

        {/* ================= CH₄ ================= */}
        <g opacity={cIn}>
          <Tx x={XA} y={178} parts={[['C']]} size={32} color="#aab4d0" />
          <Tx x={XM} y={866} parts={[['CH'], ['4', 'sub'], ['  ·  T'], ['d', 'sub']]} size={30} opacity={ca1} />
          <Tx x={XH} y={178} parts={[['4 H (SALC)']]} size={28} opacity={hCol} />
          <Lvl x={XA} y={720} w={110} color={C.blue} p={c2s} lit={pulse(wordOf(3, 'dua', 0))} t={t} />
          <Tx x={XA - 70} y={720} parts={[['2s']]} size={28} anchor="end" opacity={c2s} />
          <Chip x={XA} y={760} parts={ir('a', '1')} color={IREP_COL.a1} opacity={cchA} w={56} size={22} />
          {xs(XA, 3, 95).map((x, k) => (
            <Lvl key={k} x={x} y={400} w={76} color={C.blue} p={c2p} lit={pulse(wordOf(3, 'dua', 1))} t={t} />
          ))}
          <Tx x={XA} y={364} parts={[['2p  (×3)']]} size={26} opacity={c2p} />
          <Chip x={XA} y={440} parts={ir('t', '2')} color={IREP_COL.t2} opacity={cchT} w={56} size={22} />
          <Lvl x={XH - 95} y={330} w={64} color={C.blue} p={chA2} lit={pulse(wordOf(3, 'satu', 1))} t={t} />
          <Chip x={XH - 95} y={290} parts={ir('a', '1')} color={IREP_COL.a1} opacity={chA2} w={56} size={22} />
          {xs(XH + 45, 3, 64).map((x, k) => (
            <Lvl key={k} x={x} y={330} w={54} color={C.blue} p={chT2} lit={pulse(wordOf(3, 'dua.', 1))} t={t} />
          ))}
          <Chip x={XH + 45} y={290} parts={ir('t', '2')} color={IREP_COL.t2} opacity={chT2} w={56} size={22} />
          {[
            [XA + 55, 720, YC(23), -75, ca1],
            [XH - 127, 330, YC(23), 75, ca1],
            [XA + 133, 400, YC(14), -128, ct2],
            [XH - 18, 330, YC(14), 128, ct2],
            [XA + 55, 720, 215, -75, cAnti],
            [XH - 127, 330, 215, 75, cAnti],
            [XA + 133, 400, 170, -128, cAnti],
            [XH - 18, 330, 170, 128, cAnti],
          ].map(([x1, y1, y2, dx, op], i) => (
            <Dash key={i} x1={x1} y1={y1} x2={XM + dx} y2={y2} t={t} opacity={op} width={2.5} />
          ))}
          <Lvl x={XM} y={YC(23)} w={150} color={C.cyan} p={ca1} t={t} lit={Math.max(cpesIn * cPk[1] * 0.8, proofLit)} />
          <Tx x={XM + 92} y={YC(23)} parts={[['2a'], ['1', 'sub']]} size={28} anchor="start" color={C.cyan} font="serif" italic opacity={ca1} />
          {xs(XM, 3, 84).map((x, k) => (
            <Lvl key={k} x={x} y={YC(14)} w={72} color={C.cyan} p={ct2} t={t} lit={Math.max(tripleLit, cpesIn * cPk[0] * 0.8, proofLit)} />
          ))}
          <Tx x={XM + 134} y={YC(14)} parts={[['1t'], ['2', 'sub']]} size={28} anchor="start" color={C.cyan} font="serif" italic opacity={ct2} />
          <g opacity={cAnti}>
            <Lvl x={XM} y={215} w={150} color={C.red} t={t} />
            <Tx x={XM + 92} y={215} parts={[['3a'], ['1', 'sub'], ['*', 'sup']]} size={26} anchor="start" color={C.red} font="serif" italic />
            {xs(XM, 3, 84).map((x, k) => (
              <Lvl key={k} x={x} y={170} w={72} color={C.red} t={t} />
            ))}
            <Tx x={XM + 134} y={170} parts={[['2t'], ['2', 'sub'], ['*', 'sup']]} size={26} anchor="start" color={C.red} font="serif" italic />
          </g>
          <Pair x={XM} y={YC(23)} a={cE(tA, 0)} b={cE(tA, 0.3)} t={t} sp={14} len={38} />
          {xs(XM, 3, 84).map((x, j) => (
            <Pair key={j} x={x} y={YC(14)} a={cE(tT, j * 0.3)} b={cE(tT, 0.9 + j * 0.3)} t={t} sp={14} len={38} />
          ))}
          <Label x={XM + 134} y={YC(14) + 34} size={22} anchor="start" color={C.gold} opacity={tripleLit}>
            ×3 berimpit
          </Label>
          <g opacity={twoBadge}>
            <rect x={XM + 250} y={500} width={230} height={56} rx={28} fill={`${C.gold}22`} stroke={C.gold} strokeWidth={2.5} />
            <Label x={XM + 365} y={528} size={28} color={C.gold} weight={700}>
              2 tingkat terisi
            </Label>
          </g>
          {[YC(14), YC(23)].map((y, k) => (
            <Dash key={k} x1={XM + 175} y1={y} x2={PES_C.x - 6} y2={y} t={t} color={C.gold} opacity={cPk[k] * cpesIn} width={2.5} />
          ))}
        </g>
        <Glow x={1520} y={520} r={320} color="cyan" opacity={0.08 * cPanel} />
        <Render3D items={cItems} opacity={cPanel} />
        {cLab.map(([op, parts], i) => (
          <Tx key={i} x={1520} y={800} parts={parts} size={29} opacity={op * cPanel} />
        ))}
        {/* lencana T_d */}
        <g opacity={td * cPanel}>
          <rect x={1700} y={230} width={110} height={58} rx={29} fill="rgba(10,14,30,0.9)" stroke={C.mint} strokeWidth={3} />
          <Tx x={1755} y={258} parts={[['T'], ['d', 'sub']]} size={36} color={C.mint} font="serif" italic />
        </g>

        {/* anggapan naif → dicoret */}
        <g opacity={naiveIn * (1 - ramp(t, cue(6) - 0.4, cue(6) + 0.2, EASE_IN_OUT))} transform={`translate(${1560 - 20 * naiveMove} ${480 - 285 * naiveMove}) scale(${1 - 0.3 * naiveMove})`}>
          <rect x={-250} y={-120} width={500} height={240} rx={18} fill="rgba(14,18,38,0.9)" stroke={C.muted} strokeWidth={2} />
          <Tx x={0} y={-80} parts={[['4 ikatan C–H identik']]} size={30} color={C.ink} />
          <path
            d={`M-180,70 ${Array.from({length: 61}, (_, i) => {
              const x = -180 + i * 6;
              return `L${x},${(70 - 100 * Math.exp(-(((x - 0) / 22) ** 2))).toFixed(1)}`;
            }).join(' ')}`}
            fill="none"
            stroke={C.ink}
            strokeWidth={3}
          />
          <Label x={130} y={-10} size={26} color={C.muted}>
            → 1 pita?
          </Label>
          <Strike x1={-230} x2={230} y={0} p={strike} width={7} tilt={-60} />
          <Strike x1={-230} x2={230} y={0} p={strike} width={7} tilt={60} />
        </g>

        {/* PES CH₄ */}
        <g opacity={cpesIn * (1 - ramp(t, dur - 1, dur, EASE_IN_OUT))}>
          <PesV b={PES_C} peaks={PK_C} upto={cUpto} t={t} />
          {PK_C.map(([E, h], i) => (
            <g key={i} opacity={cPk[i]}>
              <text x={PES_C.x + h * PES_C.w + 22} y={pesY(PES_C, E)} dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={26} fill={C.gold}>
                {['≈ 14', '≈ 23'][i]} eV
              </text>
              <Tx x={PES_C.x + h * PES_C.w + 22} y={pesY(PES_C, E) + 34} parts={i ? [['a'], ['1', 'sub'], [' · 2 e⁻']] : [['t'], ['2', 'sub'], [' · 6 e⁻']]} size={24} anchor="start" color={C.muted} opacity={ratio} />
            </g>
          ))}
          <g opacity={ratio}>
            <text x={1700} y={pesY(PES_C, 18.5)} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={54} fill={C.gold}>
              3 : 1
            </text>
            <Label x={1700} y={pesY(PES_C, 18.5) + 46} size={22} color={C.muted}>
              luas pita
            </Label>
          </g>
        </g>
      </Stage>

      <Formula x={1520} y={230} p={confCard} size={56} accent={C.cyan} caption="konfigurasi valensi amonia">
        (2<i>a</i>
        <Sub>1</Sub>)<Sup>2</Sup>(1<i>e</i>)<Sup>4</Sup>(3<i>a</i>
        <Sub>1</Sub>)<Sup>2</Sup>
      </Formula>
      <Card x={1010} y={630} opacity={proof} accent={C.gold} style={{padding: '12px 26px', boxShadow: `0 0 ${30 * proofLit}px ${C.gold}66`}}>
        <div style={{fontSize: 28}}>
          label simetri terukur langsung: <span style={{color: C.cyan}}>2 pita</span>
        </div>
      </Card>
    </AbsoluteFill>
  );
};
