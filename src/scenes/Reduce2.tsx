import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Frac, Glow, Stage, Sub} from '../components/primitives';
import {CalcLine, CharGrid, gridGeo, pulse, StepTag, Tk, type GRow, type P} from '../components/gD';
import {axisItem, H2O, molDraw, planeItem, SyDefs, SyText, type SMol} from '../components/syC';
import {Render3D, rotZ, sphere, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// H₂O (bidang yz), basis dua 1s H: E 2, C₂ 0, σv(xz) 0, σv′(yz) 2 → Γ = (2,0,0,2) → A₁ + B₂.

const TX = 900;
const TY = 176;
const CW = [180, 130, 130, 190, 210];
const RH = 60;
const G = gridGeo(TX, TY, CW, 70, RH, 5);
const HEAD: P[] = [[['C'], ['2v', 'sub']], [['E']], [['C'], ['2', 'sub']], [['σ'], ['v', 'sub'], ['(xz)']], [['σ'], ['v', 'sub'], ['′(yz)']]];
const ROWS: GRow[] = [
  {lab: [['A'], ['1', 'sub']], cells: [{v: 1}, {v: 1}, {v: 1}, {v: 1}]},
  {lab: [['A'], ['2', 'sub']], cells: [{v: 1}, {v: 1}, {v: -1}, {v: -1}]},
  {lab: [['B'], ['1', 'sub']], cells: [{v: 1}, {v: -1}, {v: 1}, {v: -1}]},
  {lab: [['B'], ['2', 'sub']], cells: [{v: 1}, {v: -1}, {v: -1}, {v: 1}]},
  {lab: [['Γ']], labCol: C.blue, cells: [{v: 2, color: C.blue}, {v: 0, color: C.blue}, {v: 0, color: C.blue}, {v: 2, color: C.blue}]},
];

const WATER: SMol = {...H2O, atoms: H2O.atoms.map((a, i) => ({...a, label: i === 0 ? 'O' : String(i)}))};
const opC2 = (v: V3, u: number) => rotZ(v, Math.PI * u);
const opXZ = (v: V3, u: number): V3 => [v[0], v[1] * (1 - 2 * u), v[2]];
const opYZ = (v: V3, u: number): V3 => [v[0] * (1 - 2 * u), v[1], v[2]];

export const Reduce2: React.FC = () => {
  const {t, cue, word: w, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- molekul ----------
  const molIn = ramp(t, 0.2, 1.6);
  const basis = ramp(t, w(0, 11) - 0.3, w(0, 14) + 0.3);
  const uE = pulse(t, w(1, 5), 1.8);
  const u1 = ramp(t, w(1, 9), w(1, 12), EASE_IN_OUT);
  const u2 = ramp(t, w(1, 14), w(1, 18), EASE_IN_OUT);
  const u3 = ramp(t, w(1, 20), w(1, 27), EASE_IN_OUT);
  const tf = (v: V3) => opYZ(opXZ(opC2(v, u1), u2), u3);
  const cam: Cam = {cx: 430, cy: 480, s: 230, yaw: 1.32 + 0.16 * Math.sin(t * 0.32), pitch: -0.28, persp: 9};
  const c2Vis = Math.max(0.15 * molIn, Math.sin(Math.PI * ramp(t, w(1, 9) - 0.4, w(1, 13) + 0.2, (x) => x)));
  const xzVis = Math.sin(Math.PI * ramp(t, w(1, 14) - 0.4, w(1, 19) + 0.2, (x) => x));
  const yzVis = Math.sin(Math.PI * ramp(t, w(1, 20) - 0.4, w(1, 29) + 0.4, (x) => x));
  const qm = ramp(t, w(4, 12) - 0.3, w(4, 12) + 0.5) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.2, EASE_IN_OUT));
  const shimmer = qm * (0.5 + 0.5 * Math.sin(t * 2.4));
  const items: (Item | null)[] = [
    ...molDraw(cam, WATER, {tf, opacity: molIn, rs: 1.25}),
    ...[1, 2].map((i) => sphere(cam, {center: tf(WATER.atoms[i].pos), r: 0.5, color: 'blue', opacity: 0.38 * basis * (1 - 0.6 * shimmer), glow: 0.4 + 0.4 * uE})),
    ...[1, 2].map((i) => sphere(cam, {center: tf(WATER.atoms[i].pos), r: 0.5, color: i === 1 ? 'gold' : 'violet', opacity: 0.4 * shimmer})),
    axisItem(cam, {a: [0, 0, -1.0], b: [0, 0, 1.4], opacity: c2Vis * molIn, width: 4}),
    planeItem(cam, {corners: [[-1.3, 0, -1.0], [1.3, 0, -1.0], [1.3, 0, 1.3], [-1.3, 0, 1.3]], opacity: xzVis, depthBias: 3}),
    planeItem(cam, {corners: [[0, -1.4, -1.0], [0, 1.4, -1.0], [0, 1.4, 1.3], [0, -1.4, 1.3]], opacity: yzVis, depthBias: 3}),
  ];
  const opTag = (a: number, b: number) => Math.min(ramp(t, a - 0.3, a + 0.3), 1 - ramp(t, b - 0.4, b));
  const keep = (a: number) => pulse(t, a, 2.2);

  // ---------- tabel ----------
  const tab = ramp(t, cue(0) + 0.4, cue(0) + 1.8);
  const gT = [w(1, 8), w(1, 13), w(1, 19), w(1, 29)];
  const cp = (r: number, c: number) => (r < 4 ? 1 : ramp(t, gT[c] - 0.2, gT[c] + 0.4, BACK));
  const lp = (r: number) => (r < 4 ? 1 : ramp(t, w(1, 0) - 0.3, w(1, 0) + 0.4));
  const colLit = (c: number) => (c >= 1 ? Math.min(ramp(t, gT[c - 1] - 2.0, gT[c - 1] - 1.4), 1 - ramp(t, gT[c - 1] + 0.3, gT[c - 1] + 0.9)) : 0);
  const gamLit = Math.min(ramp(t, cue(2) - 0.3, cue(2) + 0.4), 1 - ramp(t, cue(3) - 0.3, cue(3) + 0.3));
  const T3 = [w(3, 0), w(3, 8), w(3, 16), w(3, 20), cue(4)];
  const rowLit = (r: number) => (r === 4 ? gamLit : r < 4 ? Math.min(ramp(t, T3[r] - 0.3, T3[r] + 0.3), 1 - ramp(t, T3[r + 1] - 0.3, T3[r + 1] + 0.1)) : 0);
  const rowLitCol = (r: number) => (r === 4 ? C.blue : [C.mint, C.red, C.red, C.mint][r]);
  const gOne = ramp(t, w(2, 10) - 0.3, w(2, 13) + 0.3);
  const hChip = ramp(t, w(2, 7) - 0.3, w(2, 9) + 0.3, BACK);

  const tk = (a: number) => ramp(t, a - 0.2, a + 0.35);
  const Res: React.FC<{v: number; p: number}> = ({v, p}) => (
    <Tk p={p} color={v ? C.mint : C.muted}>
      <span style={{display: 'inline-block', padding: '0 14px', borderRadius: 30, border: `2px solid ${v ? C.mint : C.muted}`, background: v ? 'rgba(94,240,176,0.12)' : 'transparent'}}>{v}</span>
    </Tk>
  );
  const rowY = [604, 684, 764, 844];
  const calc: {lab: React.ReactNode; col: string; t0: number; q: number; a: number; b: number; s: string; r: number; v: number}[] = [
    {lab: <>A<Sub>1</Sub></>, col: C.mint, t0: w(3, 0), q: w(3, 2), a: w(3, 4), b: w(3, 6), s: '2 + 2', r: w(3, 7), v: 1},
    {lab: <>A<Sub>2</Sub></>, col: C.red, t0: w(3, 8), q: w(3, 10), a: w(3, 12), b: w(3, 14), s: '2 − 2', r: w(3, 15), v: 0},
    {lab: <>B<Sub>1</Sub></>, col: C.red, t0: w(3, 16), q: w(3, 17), a: w(3, 17) + 0.3, b: w(3, 18), s: '2 − 2', r: w(3, 19), v: 0},
    {lab: <>B<Sub>2</Sub></>, col: C.mint, t0: w(3, 20), q: w(3, 22), a: w(3, 24), b: w(3, 26), s: '2 + 2', r: w(3, 27), v: 1},
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={430} y={480} r={380} color="cyan" opacity={0.05 + 0.02 * Math.sin(t * 0.8)} />
        <Render3D items={items} />
        <SyText x={430} y={230} parts={[['basis: φ'], ['1', 'sub'], [', φ'], ['2', 'sub'], ['  (1s H)']]} size={34} color={C.blue} font="serif" opacity={basis * (1 - opTag(w(1, 0), cue(2)))} />
        <StepTag x={430} y={230} text="E  ·  diam" color={C.ink} p={opTag(w(1, 5), w(1, 9))} />
        <StepTag x={430} y={230} text="C₂  ·  putar 180°" color={C.gold} p={opTag(w(1, 9), w(1, 14))} />
        <StepTag x={430} y={230} text="σv(xz)" color={C.cyan} p={opTag(w(1, 14), w(1, 20))} />
        <StepTag x={430} y={230} text="σv′(yz) · bidang molekul" color={C.cyan} p={opTag(w(1, 20), cue(2))} />
        <SyText x={430} y={300} parts={[['hitung yang tetap di tempat']]} size={30} color={C.muted} opacity={opTag(w(1, 0), w(1, 5) + 0.5)} />
        {/* jumlah tetap */}
        {[
          [w(1, 8), '2 tetap', C.mint],
          [w(1, 13), '0 tetap · bertukar', C.red],
          [w(1, 19), '0 tetap · bertukar', C.red],
          [w(1, 29), '2 tetap', C.mint],
        ].map(([a, s, col], k) => (
          <SyText key={k} x={430} y={760} parts={[[s as string]]} size={36} color={col as string} weight={700} opacity={keep(a as number)} />
        ))}
        <g opacity={hChip * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT))}>
          <rect x={330} y={730} width={200} height={60} rx={30} fill="rgba(10,14,30,0.9)" stroke={C.gold} strokeWidth={2.5} />
          <SyText x={430} y={759} parts={[['h = 4']]} size={36} color={C.gold} font="serif" italic />
        </g>
        <SyText x={560} y={420} parts={[['?']]} size={80} color={C.gold} font="serif" opacity={qm * (0.7 + 0.3 * Math.sin(t * 3))} />

        <CharGrid
          x={TX}
          y={TY}
          cw={CW}
          hh={70}
          rh={RH}
          head={HEAD}
          headCol={[C.gold, C.ink, C.gold, C.cyan, C.cyan]}
          rows={ROWS}
          frame={tab}
          opacity={tab}
          hp={() => 1}
          lp={lp}
          cp={cp}
          colLit={colLit}
          rowLit={rowLit}
          rowLitCol={rowLitCol}
          t={t}
          size={34}
          headSize={32}
        />
        {[1, 2, 3, 4].map((c) => (
          <SyText key={c} x={G.cx(c)} y={TY - 24} parts={[['g = 1']]} size={24} color={C.gold} font="mono" opacity={gOne} />
        ))}
      </Stage>

      {calc.map((c, k) => (
        <CalcLine key={k} x={940} y={rowY[k]} size={38} opacity={tab}>
          <Tk p={tk(c.t0)} color={c.col}>
            {c.lab}:
          </Tk>
          <Tk p={tk(c.q)}>
            <Frac n="1" d="4" />
          </Tk>
          <Tk p={tk(c.a)}>({c.s})</Tk>
          <Tk p={tk(c.b + 0.2)}>=</Tk>
          <Res v={c.v} p={tk(c.r)} />
        </CalcLine>
      ))}

      <Formula x={430} y={790} p={slot(t, w(4, 0) - 0.2, cue(5))} accent={C.mint} size={60}>
        Γ = <span style={{color: C.mint}}>A<Sub>1</Sub> + B<Sub>2</Sub></span>
      </Formula>
      <Formula x={430} y={790} p={slot(t, w(5, 4) - 0.3, dur + 5)} accent={C.mint} size={52} caption="= banyaknya fungsi basis ✓">
        cek dimensi: 1 + 1 = 2
      </Formula>
    </AbsoluteFill>
  );
};
