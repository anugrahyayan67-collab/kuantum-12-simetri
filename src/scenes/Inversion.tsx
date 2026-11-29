import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot, win} from '../anim';
import {Formula, Glow, Stage, Sup} from '../components/primitives';
import {BENZENE, CH4_S4, CO2, H2O, Mark, NH3, SyDefs, axisB, invLines, invPoint, molB, molPos, scr, type SMol, type SymOp} from '../components/syB';
import {C2H4, SF6} from '../components/syC';
import {Render3D, VbDefs, proj, type Cam, type Item, type V3} from '../components/vbC';
import {RichLabel} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 05: inversi i — titik ditarik lurus melalui pusat; (x,y,z) → (−x,−y,−z); sentrosimetris (pasangan atom)
// → CO₂, benzena, etilena, SF₆ punya; H₂O, NH₃, CH₄ tidak (O tanpa pasangan) → i² = E (atom di pusat diam)
// → asal label g/u (gerade/ungerade).
const INV: SymOp = {k: 'i'};
const MX = 760;
const NX = 1480;
type Panel = {mol: SMol; s: number; pitch: number; name: [string, ('sub' | 'sup')?][]; word: string};
const YES: Panel[] = [
  {mol: CO2, s: 120, pitch: -0.3, name: [['CO'], ['2', 'sub']], word: 'Karbon'},
  {mol: BENZENE, s: 68, pitch: -0.95, name: [['benzena']], word: 'benzena'},
  {mol: C2H4 as unknown as SMol, s: 110, pitch: -0.7, name: [['etilena']], word: 'etilena'},
  {mol: SF6 as unknown as SMol, s: 95, pitch: -0.35, name: [['SF'], ['6', 'sub']], word: 'belerang'},
];
const NO: Panel[] = [
  {mol: H2O, s: 175, pitch: -0.2, name: [['H'], ['2', 'sub'], ['O']], word: 'Air'},
  {mol: NH3, s: 165, pitch: -0.28, name: [['NH'], ['3', 'sub']], word: 'amonia'},
  {mol: CH4_S4, s: 165, pitch: -0.3, name: [['CH'], ['4', 'sub']], word: 'metana'},
];
const YX = [300, 720, 1140, 1560];
const NOX = [480, 960, 1440];
const P0: V3 = [1.35, -0.5, 1.05];

export const Inversion: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const bump = (p: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));

  // ---------- benzena besar (baris 0–2) ----------
  const bzOp = ramp(t, -0.4, 0.6) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const ptIn = ramp(t, 0.2, 1.1, BACK);
  const tTar = wordOf(0, 'ditarik');
  const lines = ramp(t, tTar - 0.3, tTar + 0.8);
  const inv1 = ramp(t, tTar + 0.3, tTar + 2.6, EASE_IN_OUT);
  const dimBz = ramp(t, cue(1) - 0.3, cue(1) + 0.4) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.3));
  const tPas = wordOf(2, 'pasangan');
  const pairs = ramp(t, tPas - 0.4, tPas + 0.5);
  const inv2 = ramp(t, tPas + 0.4, tPas + 2.4, EASE_IN_OUT);
  const camBz: Cam = {cx: MX, cy: 500, s: 140, yaw: 0.25 + 0.05 * t, pitch: -0.95};
  // titik P (baris 1)
  const pIn = ramp(t, cue(1) - 0.1, cue(1) + 0.6) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.2, EASE_IN_OUT));
  const pMove = ramp(t, wordOf(1, 'minus', 0) - 0.2, cue(1) + 5.2, EASE_IN_OUT);
  const camPt: Cam = {cx: MX, cy: 500, s: 150, yaw: 0.5 + 0.1 * Math.sin(t * 0.4), pitch: -0.35};
  const Pq: V3 = [P0[0] * (1 - 2 * pMove), P0[1] * (1 - 2 * pMove), P0[2] * (1 - 2 * pMove)];
  const bz: Item[] = [
    ...molB(camBz, BENZENE, {
      ops: [
        [INV, inv1],
        [INV, inv2],
      ],
      opacity: 1 - 0.75 * dimBz,
    }),
    ...invLines(camBz, molPos(BENZENE).slice(0, 6), {p: lines, opacity: (lines * (1 - 0.6 * dimBz)) * (0.6 + 0.4 * pairs)}),
    invPoint(camBz, {t, opacity: ptIn, r: 13}),
  ].filter((x): x is Item => !!x);
  const ip0 = scr(camBz, [0, 0, 0]);
  const axes: Item[] = (
    [
      [[1, 0, 0], 'x'],
      [[0, 1, 0], 'y'],
      [[0, 0, 1], 'z'],
    ] as [V3, string][]
  ).flatMap(([d]) => axisB(camPt, {dir: d, len: 2.0, p: pIn, color: C.muted, width: 2.5, opacity: pIn}));
  const PA = proj(P0, camPt);
  const PB = proj([-P0[0], -P0[1], -P0[2]], camPt);
  const PQ = proj(Pq, camPt);

  // ---------- panel ----------
  const yesOut = 1 - ramp(t, cue(4) - 0.5, cue(4) + 0.1, EASE_IN_OUT);
  const noOut = 1 - ramp(t, cue(5) - 0.5, cue(5) + 0.1, EASE_IN_OUT);
  const panel = (P: Panel, x: number, ok: boolean, k: number, fadeOut: number, line: number) => {
    const tw = wordOf(line, P.word);
    const app = ramp(t, tw - 0.4, tw + 0.4, BACK);
    const ip = ramp(t, tw + 0.2, tw + 1.6, EASE_IN_OUT);
    const mk = ramp(t, tw + 1.4, tw + 1.9);
    const op = app * fadeOut;
    if (op <= 0.001) return null;
    const cam: Cam = {cx: x, cy: 470 + (1 - app) * 30, s: P.s, yaw: 0.35 + 0.1 * Math.sin(0.4 * t + k), pitch: P.pitch};
    const items: Item[] = [
      ...(ok ? [] : molB(cam, P.mol, {ghost: true, opacity: ramp(t, tw, tw + 0.5)})),
      ...molB(cam, P.mol, {ops: [[INV, ip]], labels: P.s > 100}),
      ...invLines(cam, molPos(P.mol), {opacity: Math.min(app, bump(ip) * 0.9 + 0.2 * ip)}),
      invPoint(cam, {t, opacity: app, r: 8}),
    ].filter((x): x is Item => !!x);
    return (
      <g key={`${line}-${k}`} opacity={op}>
        <Render3D items={items} />
        <RichLabel x={x} y={690} parts={P.name} size={34} color={C.ink} />
        <Mark x={x} y={775} ok={ok} p={mk} size={34} />
      </g>
    );
  };
  // O tanpa pasangan
  const tOks = wordOf(4, 'oksigen');
  const oks = ramp(t, tOks - 0.3, tOks + 0.6) * noOut;
  const camO: Cam = {cx: NOX[0], cy: 470, s: NO[0].s, yaw: 0.35 + 0.1 * Math.sin(0.4 * t), pitch: NO[0].pitch};
  const Opos = H2O.atoms[0].pos;
  const Oa = proj(Opos, camO);

  // ---------- i² = E (CO₂) ----------
  const phC = ramp(t, cue(5) - 0.2, cue(5) + 0.7) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));
  const tK = wordOf(5, 'kali', 0);
  const i1 = ramp(t, tK - 0.4, tK + 1.2, EASE_IN_OUT);
  const i2 = ramp(t, tK + 1.5, tK + 3.1, EASE_IN_OUT);
  const tPus = wordOf(5, 'pusat');
  const cRing = ramp(t, tPus - 0.4, tPus + 0.4);
  const camC: Cam = {cx: MX, cy: 500, s: 210, yaw: 0.35 + 0.12 * Math.sin(0.3 * t), pitch: -0.3};
  const co2: Item[] = [
    ...molB(camC, CO2, {
      ops: [
        [INV, i1],
        [INV, i2],
      ],
    }),
    ...invLines(camC, molPos(CO2).slice(1), {opacity: 0.3 + 0.7 * Math.max(bump(i1), bump(i2))}),
    invPoint(camC, {t, r: 11}),
  ].filter((x): x is Item => !!x);
  const cC = scr(camC, [0, 0, 0]);
  const cnt1 = win(t, tK + 1.1, tK + 1.5, 0.3, 0.3);
  const cnt2 = ramp(t, tK + 3.0, tK + 3.4) * (1 - ramp(t, cue(6) - 0.5, cue(6)));

  // ---------- g / u ----------
  const phG = ramp(t, cue(6) - 0.2, cue(6) + 0.8);
  const gW = ramp(t, wordOf(6, 'gerade', 0) - 0.3, wordOf(6, 'gerade', 0) + 0.5);
  const uW = ramp(t, wordOf(6, 'ungerade') - 0.3, wordOf(6, 'ungerade') + 0.5);
  // inversi berulang: tukar posisi lobus (0 → 1 → 0 …) dengan gerak halus
  const ph = Math.max(0, t - cue(6) - 1.0) / 4.8;
  const tri = 1 - Math.abs(2 * (ph - Math.floor(ph)) - 1);
  const sw = EASE_IN_OUT(Math.max(0, Math.min(1, (tri - 0.3) / 0.4)));
  const lobes = (cx: number, odd: boolean, op: number) => {
    const xA = mix(1, -1, sw); // lobus yang awalnya di kanan
    const colR = C.gold;
    const colL = odd ? C.violet : C.gold;
    return (
      <g opacity={op}>
        <line x1={cx - 230} y1={470} x2={cx + 230} y2={470} stroke={C.muted} strokeWidth={2} strokeDasharray="6 7" />
        {[
          [xA, colR, '+'],
          [-xA, colL, odd ? '−' : '+'],
        ].map(([x, col, sg], j) => (
          <g key={j}>
            <ellipse cx={cx + (x as number) * 135} cy={470} rx={85} ry={58} fill={col as string} fillOpacity={0.35} stroke={col as string} strokeWidth={3} />
            <text x={cx + (x as number) * 135} y={472} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={40} fill={col as string}>
              {sg}
            </text>
          </g>
        ))}
        <circle cx={cx} cy={470} r={9} fill={C.pink} stroke="#fff" strokeWidth={2} />
      </g>
    );
  };

  // ---------- kartu ----------
  const f0 = slot(t, cue(0) - 0.3, cue(1));
  const f1 = slot(t, cue(1), cue(2));
  const f2 = slot(t, cue(2), cue(3) - 0.2);
  const f5 = slot(t, cue(5), cue(6));
  const n2 = win(t, tPas + 2.2, cue(3) - 0.7);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={MX} y={500} r={420} color="violet" opacity={0.06 + 0.02 * Math.sin(t)} />

        <g opacity={bzOp}>
          <Render3D items={bz} />
          <RichLabel x={ip0[0] + 30} y={ip0[1] - 34} parts={[['i']]} size={44} color={C.pink} opacity={ptIn * (1 - dimBz)} font="serif" italic />
        </g>
        {/* titik P → −P */}
        <g opacity={pIn}>
          <Render3D items={axes} />
          <line x1={PA.X} y1={PA.Y} x2={PB.X} y2={PB.Y} stroke={C.pink} strokeWidth={3} strokeDasharray="9 8" />
          <circle cx={PA.X} cy={PA.Y} r={12} fill="none" stroke={C.ink} strokeWidth={2.5} strokeDasharray="4 4" />
          <circle cx={PB.X} cy={PB.Y} r={12} fill="none" stroke={C.ink} strokeWidth={2.5} strokeDasharray="4 4" opacity={pMove} />
          <circle cx={PQ.X} cy={PQ.Y} r={14} fill={C.gold} stroke="#fff" strokeWidth={2.5} />
          <RichLabel x={PA.X + 24} y={PA.Y - 30} parts={[['(x, y, z)']]} size={32} color={C.ink} anchor="start" font="serif" italic />
          <RichLabel x={PB.X - 24} y={PB.Y + 34} parts={[['(−x, −y, −z)']]} size={32} color={C.gold} anchor="end" font="serif" italic opacity={pMove} />
        </g>
        <RichLabel x={NX} y={560} parts={[['setiap atom punya pasangan sejenis']]} size={30} color={C.ink} opacity={n2} />
        <RichLabel x={NX} y={606} parts={[['C'], ['1', 'sub'], [' ↔ C'], ['4', 'sub'], ['   C'], ['2', 'sub'], [' ↔ C'], ['5', 'sub'], ['   C'], ['3', 'sub'], [' ↔ C'], ['6', 'sub']]} size={30} color={C.mint} opacity={n2} />

        {YES.map((P, k) => panel(P, YX[k], true, k, yesOut, 3))}
        <RichLabel x={960} y={250} parts={[['sentrosimetris']]} size={36} color={C.mint} weight={700} opacity={ramp(t, cue(3) - 0.1, cue(3) + 0.6) * yesOut} />
        {NO.map((P, k) => panel(P, NOX[k], false, k, noOut, 4))}
        <RichLabel x={960} y={250} parts={[['tanpa pusat inversi']]} size={36} color={C.red} weight={700} opacity={ramp(t, cue(4) - 0.1, cue(4) + 0.6) * noOut} />
        <g opacity={oks}>
          <circle cx={Oa.X} cy={Oa.Y} r={58 + 4 * Math.sin(t * 3)} fill="none" stroke={C.red} strokeWidth={3.5} strokeDasharray="8 6" strokeDashoffset={-t * 10} />
          <RichLabel x={NOX[0]} y={845} parts={[['hanya satu O, tidak di pusat → tanpa pasangan']]} size={26} color={C.red} />
        </g>

        <g opacity={phC}>
          <Render3D items={co2} />
          <circle cx={cC[0]} cy={cC[1]} r={58 + 4 * Math.sin(t * 3)} fill="none" stroke={C.mint} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-t * 10} opacity={cRing} />
          <RichLabel x={cC[0]} y={cC[1] + 110} parts={[['atom di pusat tidak berpindah']]} size={30} color={C.mint} opacity={cRing} />
          <RichLabel x={MX} y={290} parts={[['1 × : O'], ['1', 'sub'], [' ↔ O'], ['2', 'sub']]} size={34} color={C.pink} opacity={cnt1} />
          <RichLabel x={MX} y={290} parts={[['2 × : kembali ke awal']]} size={34} color={C.mint} opacity={cnt2} />
        </g>

        <g opacity={phG}>
          {lobes(560, false, Math.max(0.5, gW))}
          {lobes(1360, true, Math.max(0.5, uW))}
          <RichLabel x={560} y={620} parts={[['g']]} size={64} color={C.gold} font="serif" italic opacity={gW} />
          <RichLabel x={560} y={690} parts={[['gerade · genap']]} size={32} color={C.ink} opacity={gW} />
          <RichLabel x={560} y={735} parts={[['tidak berubah tanda']]} size={26} color={C.muted} opacity={gW} />
          <RichLabel x={1360} y={620} parts={[['u']]} size={64} color={C.violet} font="serif" italic opacity={uW} />
          <RichLabel x={1360} y={690} parts={[['ungerade · ganjil']]} size={32} color={C.ink} opacity={uW} />
          <RichLabel x={1360} y={735} parts={[['berubah tanda']]} size={26} color={C.muted} opacity={uW} />
          <RichLabel x={960} y={280} parts={[['label orbital dari inversi']]} size={36} color={C.pink} weight={700} />
        </g>
      </Stage>

      <Formula x={NX} y={300} p={f0} accent={C.pink} caption="inversi melalui satu titik pusat">
        <span style={{color: C.pink, fontStyle: 'italic'}}>i</span>
      </Formula>
      <Formula x={NX} y={300} p={f1} accent={C.pink} size={56}>
        (<i>x</i>, <i>y</i>, <i>z</i>) → (−<i>x</i>, −<i>y</i>, −<i>z</i>)
      </Formula>
      <Formula x={NX} y={300} p={f2} accent={C.mint} caption="punya pusat inversi">
        sentrosimetris
      </Formula>
      <Formula x={NX} y={300} p={f5} accent={C.mint}>
        <span style={{color: C.pink, fontStyle: 'italic'}}>i</span>
        <Sup>2</Sup> = <i>E</i>
      </Formula>
    </AbsoluteFill>
  );
};
