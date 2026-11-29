import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Card, Formula, Glow, Stage, Sub} from '../components/primitives';
import {EMPTY_CORNERS, H_CORNERS, cornerItem, cubeItems} from '../components/gA';
import {CH4_S4, Mark, SyDefs, atomB, axisB, invLines, invPoint, molB, planeB, rotAxis, scr, type SymOp} from '../components/syB';
import {Render3D, VbDefs, mul, type Cam, type Item, type V3} from '../components/vbC';
import {RichLabel} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 06: putaran tak wajar Sₙ = putar 360°/n lalu cermin ⊥ sumbu. CH₄ di kubus (H di sudut berselang-seling):
// C₄(z) saja → H ke sudut kosong ✗; σh(xy) saja → sudut kosong ✗; keduanya → H ke posisi H ✓ (S₄). S₁ = σ, S₂ = i.
const C4: SymOp = {k: 'C', axis: [0, 0, 1], angle: Math.PI / 2};
const C4i: SymOp = {k: 'C', axis: [0, 0, 1], angle: -Math.PI / 2};
const SH: SymOp = {k: 's', normal: [0, 0, 1]};
const SC = 1.5;
const K = (1.09 / Math.sqrt(3)) * SC;
const CH4B = {atoms: CH4_S4.atoms.map((a) => ({...a, pos: mul(a.pos, SC)})), bonds: CH4_S4.bonds};
const MX = 720;
const NX = 1440;
const PD: V3 = [0.95, 0, 0.6];

export const Improper: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const bump = (p: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));

  // ---------- demo dua langkah (baris 0–2) ----------
  const dIn = ramp(t, 0.2, 1.2, BACK) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const tPut = wordOf(1, 'putar');
  const tCer = wordOf(1, 'cerminkan');
  const st1 = ramp(t, tPut - 0.1, tPut + 1.6, EASE_IN_OUT);
  const st2 = ramp(t, tCer - 0.1, tCer + 1.5, EASE_IN_OUT);
  const camD: Cam = {cx: MX, cy: 500, s: 230, yaw: 0.35 + 0.1 * Math.sin(t * 0.3), pitch: -0.32};
  const q1 = rotAxis(PD, [0, 0, 1], (Math.PI / 2) * st1);
  const qD: V3 = [q1[0], q1[1], q1[2] * (1 - 2 * st2)];
  const after1 = rotAxis(PD, [0, 0, 1], Math.PI / 2);
  const demo: Item[] = [
    ...planeB(camD, {u: [1, 0, 0], v: [0, 1, 0], a: 1.3, b: 1.15, p: ramp(t, tCer - 0.6, tCer + 0.2), flash: bump(st2), tiles: 3}),
    ...axisB(camD, {dir: [0, 0, 1], len: 1.3, color: C.violet, width: 4, spin: 1.4 * t, arrow: dIn, ringR: 0.24}),
    atomB(camD, {pos: PD, el: 'F', label: null, ghost: true, opacity: 0.9}),
    atomB(camD, {pos: after1, el: 'F', label: null, ghost: true, opacity: 0.8 * st1 * (1 - st2)}),
    atomB(camD, {pos: qD, el: 'F', label: null, r: 0.25}),
  ].filter((x): x is Item => !!x);
  const pDs = scr(camD, PD);
  const pA1 = scr(camD, after1);
  const pEnd = scr(camD, [after1[0], after1[1], -after1[2]]);
  const l1 = ramp(t, tPut - 0.2, tPut + 0.5);
  const l2 = ramp(t, tCer - 0.2, tCer + 0.5);

  // ---------- CH₄ di kubus ----------
  const cubeIn = ramp(t, cue(3) - 0.2, cue(3) + 0.9) * (1 - ramp(t, cue(7) - 0.5, cue(7) + 0.2, EASE_IN_OUT));
  const tKar = wordOf(3, 'karbon');
  const cIn = ramp(t, tKar - 0.3, tKar + 0.5, BACK);
  const tSud = wordOf(3, 'sudut-sudut');
  const hIn = ramp(t, tSud - 0.3, tSud + 0.6, BACK);
  const emptyIn = ramp(t, wordOf(3, 'berselang-seling') - 0.2, wordOf(3, 'berselang-seling') + 0.6);
  // C₄ saja
  const tP4 = wordOf(4, 'Putar');
  const a1 = ramp(t, tP4 - 0.1, tP4 + 1.6, EASE_IN_OUT);
  const b1 = ramp(t, cue(5) - 1.4, cue(5) - 0.2, EASE_IN_OUT);
  // σh saja
  const tC5 = wordOf(5, 'Cerminkan');
  const pl5 = ramp(t, tC5 - 0.5, tC5 + 0.3);
  const a2 = ramp(t, tC5 + 0.2, tC5 + 1.7, EASE_IN_OUT);
  const b2 = ramp(t, cue(6) - 1.4, cue(6) - 0.2, EASE_IN_OUT);
  // keduanya
  const tKd = wordOf(6, 'keduanya');
  const a3 = ramp(t, tKd - 0.1, tKd + 1.5, EASE_IN_OUT);
  const a4 = ramp(t, tKd + 1.7, tKd + 3.1, EASE_IN_OUT);
  const okP = ramp(t, tKd + 3.0, tKd + 3.6);
  const plane = Math.max(pl5 * (1 - ramp(t, cue(6) - 0.4, cue(6) + 0.2)), ramp(t, tKd + 1.2, tKd + 1.8)) * cubeIn;
  const hit1 = a1 * (1 - b1);
  const hit2 = a2 * (1 - b2);
  const camC: Cam = {cx: MX, cy: 510, s: 200, yaw: 0.42 + 0.1 * Math.sin(0.3 * t), pitch: -0.36, persp: 9};
  const ghostOp = ramp(t, cue(4) - 0.3, cue(4) + 0.5) * cubeIn;
  const ch4: Item[] = [
    ...cubeItems(camC, {k: K, opacity: cubeIn}),
    ...EMPTY_CORNERS.map((c) => cornerItem(camC, mul(c, K), {opacity: emptyIn * cubeIn, hit: Math.max(hit1, hit2)})),
    ...H_CORNERS.map((c) => cornerItem(camC, mul(c, K), {opacity: okP * cubeIn, ok: okP})),
    ...planeB(camC, {u: [1, 0, 0], v: [0, 1, 0], a: 1.42, b: 1.42, p: plane, flash: Math.max(bump(a2), bump(a4)), opacity: plane}),
    ...axisB(camC, {dir: [0, 0, 1], len: 1.6, p: cubeIn * ramp(t, cue(4) - 0.4, cue(4) + 0.4), color: C.violet, width: 4, spin: 1.4 * t, arrow: 1, ringR: 0.2, ringAt: 0.9}),
    ...molB(camC, CH4B, {ghost: true, opacity: ghostOp * 0.8}),
    ...molB(camC, {atoms: [CH4B.atoms[0]], bonds: []}, {opacity: cIn * cubeIn}),
    ...molB(camC, CH4B, {
      ops: [
        [C4, a1],
        [C4i, b1],
        [SH, a2],
        [SH, b2],
        [C4, a3],
        [SH, a4],
      ],
      opacity: hIn * cubeIn,
      tint: (i) => (i > 0 ? [C.red, 0.9 * Math.max(hit1, hit2, a3 * (1 - a4))] : null),
    }),
  ].filter((x): x is Item => !!x);
  const zTop = scr(camC, [0, 0, 1.6]);
  const plC = scr(camC, [-1.42, -1.42, 0]);

  // ---------- S₁ & S₂ ----------
  const mini = (x: number, n: 1 | 2, tw: number) => {
    const op = ramp(t, tw - 0.5, tw + 0.3) * out;
    const r = ramp(t, tw + 0.1, tw + 1.5, EASE_IN_OUT);
    const m = ramp(t, tw + 1.6, tw + 2.6, EASE_IN_OUT);
    const cam: Cam = {cx: x, cy: 560, s: 150, yaw: 0.3, pitch: -0.35};
    const P0: V3 = [0.95, 0, 0.6];
    const q = rotAxis(P0, [0, 0, 1], (2 * Math.PI * r) / n);
    const qq: V3 = [q[0], q[1], q[2] * (1 - 2 * m)];
    const fin: V3 = n === 1 ? [P0[0], P0[1], -P0[2]] : [-P0[0], -P0[1], -P0[2]];
    const items: Item[] = [
      ...planeB(cam, {u: [1, 0, 0], v: [0, 1, 0], a: 1.3, b: 1.0, tiles: 2, flash: bump(m)}),
      ...axisB(cam, {dir: [0, 0, 1], len: 1.2, color: C.violet, width: 3, spin: 1.4 * t, arrow: 0.9, ringR: 0.22}),
      atomB(cam, {pos: P0, el: 'F', label: null, ghost: true, opacity: 0.9}),
      atomB(cam, {pos: qq, el: 'F', label: null, r: 0.24}),
      n === 2 ? invPoint(cam, {t, r: 7, opacity: ramp(t, tw + 2.4, tw + 2.9)}) : null,
      ...(n === 2 ? invLines(cam, [P0], {opacity: ramp(t, tw + 2.4, tw + 2.9)}) : []),
      atomB(cam, {pos: fin, el: 'F', label: null, ghost: true, opacity: 0.7 * m}),
    ].filter((x): x is Item => !!x);
    return (
      <g opacity={op}>
        <Render3D items={items} />
        <RichLabel x={x} y={790} parts={n === 1 ? [['putar 360°, lalu cermin']] : [['putar 180°, lalu cermin']]} size={28} color={C.muted} />
      </g>
    );
  };
  const tS1 = wordOf(7, 'satu');
  const tS2 = wordOf(7, 'dua', 1);
  const k1 = ramp(t, wordOf(7, 'sigma') - 0.3, wordOf(7, 'sigma') + 0.5, BACK);
  const k2 = ramp(t, wordOf(7, 'dengan', 1) - 0.1, wordOf(7, 'dengan', 1) + 0.7, BACK);

  // ---------- kartu ----------
  const f0 = slot(t, cue(0) - 0.2, cue(2));
  const f2 = slot(t, cue(2), cue(4));
  const f4 = slot(t, cue(4), cue(5));
  const f5 = slot(t, cue(5), cue(6));
  const f6 = slot(t, cue(6), cue(7));
  const rows = [
    {p: ramp(t, tP4 + 1.5, tP4 + 2.1), ok: false, parts: [['C'], ['4', 'sub'], ['(z) saja → sudut kosong']] as [string, ('sub' | 'sup')?][]},
    {p: ramp(t, tC5 + 1.6, tC5 + 2.2), ok: false, parts: [['σ'], ['h', 'sub'], ['(xy) saja → sudut kosong']] as [string, ('sub' | 'sup')?][]},
    {p: okP, ok: true, parts: [['C'], ['4', 'sub'], [' lalu σ'], ['h', 'sub'], [' → posisi H']] as [string, ('sub' | 'sup')?][]},
  ];
  const rowsOut = 1 - ramp(t, cue(7) - 0.4, cue(7) + 0.3, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={MX} y={510} r={420} color="violet" opacity={0.07 + 0.02 * Math.sin(t)} />

        <g opacity={dIn}>
          <Render3D items={demo} />
          <path d={`M${pDs[0]},${pDs[1] - 40} Q${(pDs[0] + pA1[0]) / 2 + 60},${Math.min(pDs[1], pA1[1]) - 110} ${pA1[0]},${pA1[1] - 40}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 7" opacity={l1} markerEnd="url(#arrow-gold)" />
          <line x1={pA1[0] + 40} y1={pA1[1]} x2={pEnd[0] + 40} y2={pEnd[1]} stroke={C.cyan} strokeWidth={3} strokeDasharray="8 7" opacity={l2} markerEnd="url(#arrow-cyan)" />
          <RichLabel x={MX - 330} y={300} parts={[['① putar 360°/n']]} size={32} color={C.gold} anchor="start" opacity={l1} />
          <RichLabel x={MX - 330} y={350} parts={[['② cermin ⊥ sumbu']]} size={32} color={C.cyan} anchor="start" opacity={l2} />
        </g>

        <Render3D items={ch4} />
        <RichLabel x={zTop[0] + 30} y={zTop[1] - 10} parts={[['z']]} size={40} color={C.violet} font="serif" italic anchor="start" opacity={cubeIn * ramp(t, cue(4) - 0.4, cue(4) + 0.4)} />
        <RichLabel x={plC[0] - 10} y={plC[1] + 30} parts={[['σ'], ['h', 'sub'], ['(xy)']]} size={34} color={C.cyan} anchor="end" opacity={plane} />
        <RichLabel x={MX} y={865} parts={[['CH'], ['4', 'sub'], [' · H di sudut kubus berselang-seling']]} size={30} color={C.muted} opacity={hIn * cubeIn} />

        {rows.map((r, k) => (
          <g key={k} opacity={r.p * rowsOut}>
            <Mark x={NX - 260} y={560 + k * 90} ok={r.ok} p={r.p} size={26} />
            <RichLabel x={NX - 215} y={560 + k * 90} parts={r.parts} size={30} color={C.ink} anchor="start" />
          </g>
        ))}

        {mini(470, 1, tS1)}
        {mini(1010, 2, tS2)}
      </Stage>

      <Formula x={NX} y={300} p={f0} accent={C.violet} caption="putar 360°/n, lalu cermin pada bidang ⊥ sumbu">
        <span style={{color: C.violet}}>
          S<Sub>n</Sub>
        </span>{' '}
        = σ<Sub>h</Sub> · C<Sub>n</Sub>
      </Formula>
      <Card x={NX} y={300} opacity={f2} scale={0.94 + 0.06 * f2} accent={C.violet} style={{width: 560, whiteSpace: 'normal', padding: '20px 32px'}}>
        <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 4, color: C.violet}}>YANG MENGEJUTKAN</div>
        <div style={{fontSize: 32, marginTop: 8, lineHeight: 1.3}}>
          sumbu S<Sub>n</Sub> bisa ada <b style={{color: C.violet}}>tanpa</b> C<Sub>n</Sub> dan <b style={{color: C.violet}}>tanpa</b> σ<Sub>h</Sub> secara terpisah
        </div>
      </Card>
      <Formula x={NX} y={300} p={f4} accent={C.gold} caption="putar 90° saja">
        C<Sub>4</Sub>(<i>z</i>) <span style={{color: C.red}}>✗</span>
      </Formula>
      <Formula x={NX} y={300} p={f5} accent={C.cyan} caption="cermin saja">
        σ<Sub>h</Sub>(<i>xy</i>) <span style={{color: C.red}}>✗</span>
      </Formula>
      <Formula x={NX} y={300} p={f6} accent={C.violet} caption="operasi simetri metana">
        <span style={{color: C.violet}}>
          S<Sub>4</Sub>
        </span>{' '}
        = σ<Sub>h</Sub> · C<Sub>4</Sub> <span style={{color: C.mint}}>✓</span>
      </Formula>
      <Card x={1520} y={380} opacity={k1} scale={0.9 + 0.1 * k1} accent={C.cyan} style={{padding: '18px 36px'}}>
        <div style={{fontSize: 60, fontFamily: FONT.serif}}>
          S<Sub>1</Sub> = <span style={{color: C.cyan}}>σ</span>
        </div>
      </Card>
      <Card x={1520} y={600} opacity={k2} scale={0.9 + 0.1 * k2} accent={C.pink} style={{padding: '18px 36px'}}>
        <div style={{fontSize: 60, fontFamily: FONT.serif}}>
          S<Sub>2</Sub> = <span style={{color: C.pink, fontStyle: 'italic'}}>i</span>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

