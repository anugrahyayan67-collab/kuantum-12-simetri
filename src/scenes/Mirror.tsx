import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp, slot, win} from '../anim';
import {Formula, Glow, Stage, Sub, Sup} from '../components/primitives';
import {BF3, H2O, PTCL4, SyDefs, axisB, molB, molPos, planeB, ringB, scr, type SymOp} from '../components/syB';
import {Render3D, VbDefs, angleArc, type Cam, type Item} from '../components/vbC';
import {RichLabel} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 04: pencerminan σ — definisi (air, jarak sama di kedua sisi) → nama menurut sumbu utama (σh, σv, σd)
// → σh pada BF₃ (bidang molekul) → dua σv air, yang satu menukar H, yang lain tidak → σd pada [PtCl₄]²⁻
// (D₄h: membagi sudut 90° antara dua C₂ ⊥) → σ² = E.
const S_YZ: SymOp = {k: 's', normal: [1, 0, 0]}; // ⊥ bidang molekul air (menukar H₁ ↔ H₂)
const S_XZ: SymOp = {k: 's', normal: [0, 1, 0]}; // bidang molekul air
const S_H: SymOp = {k: 's', normal: [0, 0, 1]};
const S_D: SymOp = {k: 's', normal: [Math.SQRT1_2, -Math.SQRT1_2, 0]};
const MX = 760;
const NX = 1480;
const NY = 560;

/** Skema kecil 2D: sumbu utama emas + jenis bidang. */
const Mini: React.FC<{x: number; y: number; kind: 'h' | 'v' | 'd'; t: number; p: number}> = ({x, y, kind, t, p}) => {
  if (p <= 0.003) return null;
  const sw = 6 * Math.sin(t * 1.2);
  return (
    <g opacity={p} transform={`translate(${x} ${y})`}>
      {kind === 'h' ? <path d="M-70,8 L40,8 L70,-12 L-40,-12 Z" fill={C.cyan} fillOpacity={0.2} stroke={C.cyan} strokeWidth={2.5} /> : null}
      {kind === 'v' ? <path d={`M${-8 + sw * 0.3},-52 L${36 + sw},-36 L${36 + sw},48 L${-8 + sw * 0.3},32 Z`} fill={C.cyan} fillOpacity={0.2} stroke={C.cyan} strokeWidth={2.5} /> : null}
      {kind === 'd' ? (
        <g>
          <line x1={-64} y1={14} x2={64} y2={-14} stroke={C.gold} strokeWidth={2.5} strokeDasharray="7 6" opacity={0.8} />
          <line x1={-40} y1={-20} x2={40} y2={20} stroke={C.gold} strokeWidth={2.5} strokeDasharray="7 6" opacity={0.8} />
          <path d="M-30,-50 L30,-38 L30,46 L-30,34 Z" fill={C.cyan} fillOpacity={0.2} stroke={C.cyan} strokeWidth={2.5} />
        </g>
      ) : null}
      <line x1={0} y1={-60} x2={0} y2={60} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const Mirror: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const bump = (p: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));

  // ---------- air (baris 0–1 lalu 3–4) ----------
  const phW = ramp(t, -0.4, 0.8) * (1 - ramp(t, cue(2) - 0.7, cue(2) + 0.1, EASE_IN_OUT)) + ramp(t, cue(3) - 0.2, cue(3) + 0.8) * (1 - ramp(t, cue(5) - 0.7, cue(5) + 0.1, EASE_IN_OUT));
  const camW: Cam = {cx: MX, cy: 520, s: 230, yaw: 0.62 + 0.16 * Math.sin(0.3 * t), pitch: -0.26};
  const pYZ = ramp(t, wordOf(0, 'Setiap') - 0.3, wordOf(0, 'Setiap') + 0.8);
  const tPan = wordOf(0, 'dipantulkan');
  const r0 = ramp(t, tPan - 0.1, tPan + 1.9, EASE_IN_OUT);
  const dist = win(t, wordOf(0, 'jarak') - 0.2, cue(1) - 0.3);
  const ax = ramp(t, wordOf(1, 'sumbu') - 0.4, wordOf(1, 'sumbu') + 0.5);
  const pXZ = ramp(t, wordOf(3, 'molekul') - 0.4, wordOf(3, 'molekul') + 0.6);
  const vLab = ramp(t, wordOf(3, 'vertikal') - 0.3, wordOf(3, 'vertikal') + 0.5);
  const tMen = wordOf(4, 'menukar');
  const rB = ramp(t, tMen - 0.2, tMen + 1.8, EASE_IN_OUT); // ⊥ : menukar
  const tMem = wordOf(4, 'membiarkan');
  const rA = ramp(t, tMem - 0.2, tMem + 1.8, EASE_IN_OUT); // bidang molekul: tetap
  const focusB = ramp(t, tMen - 0.6, tMen) * (1 - ramp(t, tMem - 0.6, tMem));
  const focusA = ramp(t, tMem - 0.6, tMem);
  const water: Item[] = [
    ...planeB(camW, {u: [0, 1, 0], v: [0, 0, 1], a: 1.25, b: 1.2, p: pYZ, flash: Math.max(bump(r0), bump(rB)), opacity: 1 - 0.6 * focusA}),
    ...planeB(camW, {u: [1, 0, 0], v: [0, 0, 1], a: 1.45, b: 1.2, p: pXZ, flash: bump(rA), opacity: 1 - 0.6 * focusB}),
    ...axisB(camW, {dir: [0, 0, 1], len: 1.38, p: ax, spin: 1.3 * t, arrow: ax, ringR: 0.28}),
    ...molB(camW, H2O, {
      ops: [
        [S_YZ, r0],
        [S_YZ, rB],
        [S_XZ, rA],
      ],
      tint: () => [C.cyan, bump(rA)],
    }),
    ringB(camW, {u: [1, 0, 0], v: [0, 0, 1], r: 0.2 + 1.3 * rA, opacity: 0.8 * bump(rA)}),
  ].filter((x): x is Item => !!x);
  const yzTop = scr(camW, [0, 1.25, 1.2]);
  const xzTop = scr(camW, [1.45, 0, 1.2]);
  const c2Top = scr(camW, [0, 0, 1.38]);
  // garis jarak d | d
  const hp = molPos(H2O, {ops: [[S_YZ, r0]]});
  const hA = scr(camW, hp[1]);
  const hB = scr(camW, hp[2]);
  const foot = scr(camW, [0, hp[1][1], hp[1][2]]);

  // ---------- BF₃ ----------
  const phB = ramp(t, cue(2) - 0.2, cue(2) + 0.8) * (1 - ramp(t, cue(3) - 0.7, cue(3) + 0.1, EASE_IN_OUT));
  const camB: Cam = {cx: MX, cy: 520, s: 205, yaw: 0.3 + 0.16 * t, pitch: -0.5};
  const bAx = ramp(t, cue(2) + 0.1, cue(2) + 1.0);
  const pH = ramp(t, wordOf(2, 'tegak') - 0.3, wordOf(2, 'tegak') + 0.8);
  const tBid = wordOf(2, 'bidang');
  const rBF = ramp(t, tBid - 0.2, tBid + 1.6, EASE_IN_OUT);
  const bf3: Item[] = [
    ...planeB(camB, {u: [1, 0, 0], v: [0, 1, 0], a: 1.95, b: 1.95, p: pH, flash: bump(rBF)}),
    ...axisB(camB, {dir: [0, 0, 1], len: 1.45, p: bAx, spin: 1.3 * t, arrow: bAx, ringR: 0.3}),
    ...molB(camB, BF3, {ops: [[S_H, rBF]], tint: (i) => (i > 0 ? [C.cyan, bump(rBF)] : null)}),
    ringB(camB, {u: [1, 0, 0], v: [0, 1, 0], r: 0.2 + 1.8 * rBF, opacity: 0.85 * bump(rBF)}),
  ].filter((x): x is Item => !!x);
  const c3Top = scr(camB, [0, 0, 1.45]);
  const hCorner = scr(camB, [1.95, -1.95, 0]);

  // ---------- [PtCl₄]²⁻ ----------
  const phP = ramp(t, cue(5) - 0.2, cue(5) + 0.8);
  const camP: Cam = {cx: MX, cy: 530, s: 168, yaw: -0.5 + 0.1 * Math.sin(0.35 * t), pitch: -0.55};
  const c2s = ramp(t, wordOf(5, 'membagi') - 0.6, wordOf(5, 'membagi') + 0.4);
  const pD = ramp(t, wordOf(5, 'dihedral') - 0.3, wordOf(5, 'dihedral') + 0.8);
  const tMb = wordOf(5, 'membagi');
  const rD = ramp(t, tMb + 0.1, tMb + 1.9, EASE_IN_OUT);
  const arcs = ramp(t, wordOf(5, 'sudut') - 0.2, wordOf(5, 'sudut') + 0.9);
  const tDua = wordOf(6, 'dua');
  const rD2 = ramp(t, tDua - 0.2, tDua + 1.6, EASE_IN_OUT);
  const D: [number, number, number] = [Math.SQRT1_2, Math.SQRT1_2, 0];
  const ptcl: Item[] = [
    ...axisB(camP, {dir: [0, 0, 1], len: 1.3, p: phP, spin: 1.3 * t, arrow: phP * 0.9, ringR: 0.28}),
    ...axisB(camP, {dir: [1, 0, 0], len: 2.25, p: c2s, width: 3, dash: true, opacity: 0.85}),
    ...axisB(camP, {dir: [0, 1, 0], len: 2.25, p: c2s, width: 3, dash: true, opacity: 0.85}),
    ...planeB(camP, {u: D, v: [0, 0, 1], a: 2.2, b: 1.15, p: pD, flash: Math.max(bump(rD), bump(rD2))}),
    ...molB(camP, PTCL4, {
      ops: [
        [S_D, rD],
        [S_D, rD2],
      ],
    }),
    angleArc(camP, {center: [0, 0, 0], u: [1, 0, 0], v: D, r: 0.95, labelR: 1.32, label: '45°', size: 30, p: arcs, opacity: arcs * (1 - ramp(t, cue(6) - 0.3, cue(6) + 0.4)), color: C.cyan}),
    angleArc(camP, {center: [0, 0, 0], u: D, v: [0, 1, 0], r: 0.95, labelR: 1.32, label: '45°', size: 30, p: arcs, opacity: arcs * (1 - ramp(t, cue(6) - 0.3, cue(6) + 0.4)), color: C.cyan}),
  ].filter((x): x is Item => !!x);
  const c2x = scr(camP, [2.45, 0, 0]);
  const c2y = scr(camP, [0, -2.45, 0]);
  const dTop = scr(camP, [D[0] * 2.2, D[1] * 2.2, 1.15]);
  const c4Top = scr(camP, [0, 0, 1.3]);

  // ---------- kartu & catatan ----------
  const f0 = slot(t, cue(0) - 0.3, cue(1));
  const f2 = slot(t, cue(2), cue(3));
  const f3 = slot(t, cue(3), cue(5));
  const f5 = slot(t, cue(5), cue(6));
  const f6 = slot(t, cue(6), dur + 2);
  const minis = [wordOf(1, 'letaknya'), wordOf(1, 'letaknya') + 0.5, wordOf(1, 'letaknya') + 1.0].map((w) => win(t, w - 0.3, cue(2) - 0.5));
  const n0 = win(t, wordOf(0, 'jarak') - 0.2, cue(1) - 0.4);
  const n1 = win(t, wordOf(1, 'label') - 0.3, cue(2) - 0.5);
  const n2 = win(t, tBid + 0.6, cue(3) - 0.6);
  const n3 = win(t, wordOf(3, 'dua') - 0.2, cue(4) - 0.3);
  const n4b = win(t, tMen + 0.6, tMem - 0.3);
  const n4a = win(t, tMem + 0.6, cue(5) - 0.6);
  const n5 = win(t, tMb + 1.4, cue(6) - 0.4);
  const n6 = win(t, tDua + 1.2, dur);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={MX} y={520} r={430} color="cyan" opacity={0.07 + 0.025 * Math.sin(t * 0.9)} />

        <g opacity={phW}>
          <Render3D items={water} />
          <RichLabel x={yzTop[0] + 10} y={yzTop[1] - 30} parts={[['σ']]} size={40} color={C.cyan} opacity={pYZ * (1 - vLab)} />
          <RichLabel x={yzTop[0] + 10} y={yzTop[1] - 30} parts={[['σ'], ['v', 'sub'], ['′']]} size={40} color={C.cyan} opacity={pYZ * vLab} />
          <RichLabel x={xzTop[0] + 34} y={xzTop[1] - 22} parts={[['σ'], ['v', 'sub']]} size={40} color={C.cyan} opacity={pXZ} />
          <RichLabel x={c2Top[0] + 48} y={c2Top[1] - 6} parts={[['C'], ['2', 'sub'], [' sumbu utama']]} size={32} color={C.gold} opacity={ax * (1 - ramp(t, cue(2) - 0.5, cue(2)))} anchor="start" />
          <RichLabel x={c2Top[0] - 30} y={c2Top[1] + 20} parts={[['C'], ['2', 'sub']]} size={32} color={C.gold} opacity={ax * ramp(t, cue(2) - 0.5, cue(2))} anchor="end" />
          <g opacity={dist}>
            <line x1={hA[0]} y1={hA[1] + 40} x2={foot[0]} y2={foot[1] + 40} stroke={C.cyan} strokeWidth={3} />
            <line x1={foot[0]} y1={foot[1] + 40} x2={hB[0]} y2={hB[1] + 40} stroke={C.mint} strokeWidth={3} />
            <RichLabel x={(hA[0] + foot[0]) / 2} y={(hA[1] + foot[1]) / 2 + 70} parts={[['d']]} size={34} color={C.cyan} font="serif" italic />
            <RichLabel x={(hB[0] + foot[0]) / 2} y={(hB[1] + foot[1]) / 2 + 70} parts={[['d']]} size={34} color={C.mint} font="serif" italic />
          </g>
          <RichLabel x={MX} y={850} parts={[['H'], ['2', 'sub'], ['O']]} size={34} color={C.muted} opacity={ramp(t, 0.2, 1.2)} />
        </g>

        <g opacity={phB}>
          <Render3D items={bf3} />
          <RichLabel x={c3Top[0] - 46} y={c3Top[1] - 6} parts={[['C'], ['3', 'sub']]} size={36} color={C.gold} opacity={bAx} />
          <RichLabel x={hCorner[0] + 20} y={hCorner[1] + 26} parts={[['σ'], ['h', 'sub']]} size={40} color={C.cyan} opacity={pH} />
          <RichLabel x={MX} y={860} parts={[['BF'], ['3', 'sub'], [' · datar']]} size={34} color={C.muted} />
        </g>

        <g opacity={phP}>
          <Render3D items={ptcl} />
          <RichLabel x={c2x[0] + 28} y={c2x[1]} parts={[['C'], ['2', 'sub']]} size={32} color={C.gold} opacity={c2s} anchor="start" />
          <RichLabel x={c2y[0] - 24} y={c2y[1] + 10} parts={[['C'], ['2', 'sub']]} size={32} color={C.gold} opacity={c2s} anchor="end" />
          <RichLabel x={c4Top[0] - 46} y={c4Top[1] - 6} parts={[['C'], ['4', 'sub']]} size={34} color={C.gold} opacity={phP} />
          <RichLabel x={dTop[0] + 14} y={dTop[1] - 28} parts={[['σ'], ['d', 'sub']]} size={40} color={C.cyan} opacity={pD} />
          <RichLabel x={MX} y={860} parts={[['[PtCl'], ['4', 'sub'], [']'], ['2−', 'sup'], [' · persegi datar · D'], ['4h', 'sub']]} size={34} color={C.muted} />
        </g>

        {/* skema penamaan */}
        {(['h', 'v', 'd'] as const).map((k, i) => (
          <g key={k}>
            <Mini x={NX - 220} y={360 + i * 165} kind={k} t={t} p={minis[i]} />
            <RichLabel x={NX - 120} y={345 + i * 165} parts={[['σ'], [k, 'sub']]} size={44} color={C.cyan} anchor="start" font="serif" italic opacity={minis[i]} />
            <RichLabel x={NX - 120} y={390 + i * 165} parts={[[['⊥ sumbu utama', 'memuat sumbu utama', 'memuat sumbu, di antara dua C'][i]], ...(i === 2 ? [['2', 'sub'] as [string, 'sub']] : [])]} size={26} color={C.ink} anchor="start" opacity={minis[i]} />
          </g>
        ))}
        <RichLabel x={NX} y={850} parts={[['nama ini muncul di label grup titik']]} size={28} color={C.gold} opacity={n1} />

        {/* catatan */}
        <RichLabel x={NX} y={NY} parts={[['jarak sama di kedua sisi']]} size={32} color={C.ink} opacity={n0} />
        <RichLabel x={NX} y={NY + 48} parts={[['H'], ['1', 'sub'], [' ↔ H'], ['2', 'sub']]} size={30} color={C.mint} opacity={n0} />
        <RichLabel x={NX} y={NY} parts={[['z → −z']]} size={34} color={C.cyan} opacity={n2} />
        <RichLabel x={NX} y={NY + 48} parts={[['semua atom tetap di tempat']]} size={30} color={C.ink} opacity={n2} />
        <RichLabel x={NX} y={NY} parts={[['dua σ'], ['v', 'sub'], [' pada air']]} size={32} color={C.cyan} opacity={n3} />
        <RichLabel x={NX} y={NY + 48} parts={[['bidang molekul + bidang ⊥']]} size={30} color={C.ink} opacity={n3} />
        <RichLabel x={NX} y={NY} parts={[['σ'], ['v', 'sub'], ['′ (bidang ⊥):']]} size={32} color={C.cyan} opacity={n4b} />
        <RichLabel x={NX} y={NY + 48} parts={[['H'], ['1', 'sub'], [' ↔ H'], ['2', 'sub'], [' bertukar']]} size={30} color={C.ink} opacity={n4b} />
        <RichLabel x={NX} y={NY} parts={[['σ'], ['v', 'sub'], [' (bidang molekul):']]} size={32} color={C.cyan} opacity={n4a} />
        <RichLabel x={NX} y={NY + 48} parts={[['semua atom tetap di tempat']]} size={30} color={C.ink} opacity={n4a} />
        <RichLabel x={NX} y={NY} parts={[['Cl'], ['1', 'sub'], [' ↔ Cl'], ['2', 'sub'], ['   Cl'], ['3', 'sub'], [' ↔ Cl'], ['4', 'sub']]} size={32} color={C.ink} opacity={n5} />
        <RichLabel x={NX} y={NY + 48} parts={[['90° antara dua C'], ['2', 'sub'], [' → 45° + 45°']]} size={30} color={C.cyan} opacity={n5} />
        <RichLabel x={NX} y={NY} parts={[['dua kali → kembali ke awal']]} size={32} color={C.mint} opacity={n6} />
      </Stage>

      <Formula x={NX} y={300} p={f0} accent={C.cyan} caption="pencerminan pada bidang">
        σ
      </Formula>
      <Formula x={NX} y={300} p={f2} accent={C.cyan} caption="⊥ sumbu utama · horizontal">
        σ<Sub>h</Sub>
      </Formula>
      <Formula x={NX} y={300} p={f3} accent={C.cyan} caption="memuat sumbu utama · vertikal">
        σ<Sub>v</Sub>
      </Formula>
      <Formula x={NX} y={300} p={f5} accent={C.cyan} caption={<>membagi dua sudut antara dua C<Sub>2</Sub></>}>
        σ<Sub>d</Sub>
      </Formula>
      <Formula x={NX} y={300} p={f6} accent={C.mint}>
        σ<Sup>2</Sup> = <i>E</i>
      </Formula>
    </AbsoluteFill>
  );
};
