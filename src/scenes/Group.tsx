import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub} from '../components/primitives';
import {h2o2, n2f2, OpChip, quad, reflU, rotU, W_CH4, W_CHFCLBR, W_CI, W_H2O, W_HOCL, W_NH3, type PP} from '../components/gB';
import {axisItem, GroupBadge, molDraw, planeItem, spinArrow, SyDefs, SyText, type SMol} from '../components/syC';
import {proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 10: grup titik. Operasi H₂O {E, C₂, σv, σv′} = grup; semua unsur melewati pusat massa → grup titik; lambang Schoenflies
// (H₂O C₂v, NH₃ C₃v, CH₄ T_d); keluarga simetri rendah: C₁ (CHFClBr), C_s (HOCl), C_i (CHFCl–CHFCl anti), C_n (H₂O₂ C₂),
// C_nv (H₂O, NH₃), C_nh (trans-N₂F₂ C₂h); tangga simetri.
const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;
const PAN: [number, number][] = [
  [330, 345],
  [770, 345],
  [1210, 345],
  [330, 650],
  [770, 650],
  [1210, 650],
];
const RUNGS: PP[] = [
  [['C'], ['1', 'sub']],
  [['C'], ['s', 'sub']],
  [['C'], ['i', 'sub']],
  [['C'], ['n', 'sub']],
  [['C'], ['nv', 'sub']],
  [['C'], ['nh', 'sub']],
  [['D'], ['n', 'sub']],
  [['D'], ['nh', 'sub']],
  [['D'], ['nd', 'sub']],
  [['T'], ['d', 'sub'], [' O'], ['h', 'sub'], [' I'], ['h', 'sub']],
];
const LADX = 1660;
const rungY = (k: number) => 815 - k * 62;

export const Group: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);

  /* ---------- baris 0–1: H₂O & grup ---------- */
  const partA = ramp(t, -0.3, 0.8) * (1 - ramp(t, cue(2) - 0.5, cue(2) + 0.3, EASE_IN_OUT));
  const t0 = wordOf(0, 'operasi');
  const chipT = [t0 - 0.2, t0 + 0.5, t0 + 1.2, t0 + 1.9];
  const chipP = chipT.map((a) => ramp(t, a, a + 0.5, BACK));
  const opC = ramp(t, chipT[1], chipT[1] + 1.3, EASE_IN_OUT);
  const opS = ramp(t, chipT[2] + 0.2, chipT[2] + 1.3, EASE_IN_OUT);
  const opS2 = ramp(t, chipT[3] + 0.2, chipT[3] + 1.3, EASE_IN_OUT);
  const bump = (p: number) => Math.sin(Math.PI * p);
  const tG = wordOf(0, 'grup.');
  const brace = ramp(t, tG - 0.4, tG + 0.5);
  const bag3 = ramp(t, wordOf(0, 'tiga.') - 0.4, wordOf(0, 'tiga.') + 0.4);
  const allEl = ramp(t, cue(1) - 0.2, cue(1) + 0.7);
  const tTet = wordOf(1, 'tetap,');
  const fix = ramp(t, tTet - 0.4, tTet + 0.4, BACK);
  const massa = ramp(t, wordOf(1, 'massa,') - 0.3, wordOf(1, 'massa,') + 0.4);
  const gt = ramp(t, wordOf(1, 'titik', 1) - 0.3, wordOf(1, 'titik', 1) + 0.5);
  const camA: Cam = {cx: 560, cy: 480, s: 215, yaw: 0.5 + 0.18 * Math.sin(t * 0.3), pitch: -0.22, persp: 9};
  const tfA = (v: V3) => reflU(reflU(rotU(v, [0, 0, 1], Math.PI * opC), [1, 0, 0], opS), [0, 1, 0], opS2);
  const elC = Math.max(bump(opC), allEl);
  const elS = Math.max(bump(opS), allEl);
  const elS2 = Math.max(bump(opS2), allEl);
  const aItems: (Item | null)[] = [
    planeItem(camA, {corners: quad([0, 0, 0.1], [0, 1, 0], [0, 0, 1], 0.9, 1.15), opacity: elS * partA}),
    planeItem(camA, {corners: quad([0, 0, 0.1], [1, 0, 0], [0, 0, 1], 1.2, 1.15), opacity: elS2 * partA}),
    axisItem(camA, {a: [0, 0, -1.25], b: [0, 0, 1.45], opacity: elC * partA, width: 5}),
    spinArrow(camA, {c: [0, 0, 1.2], n: [0, 0, 1], r: 0.3, ph: t * 1.4, opacity: elC * partA}),
    ...molDraw(camA, W_H2O, {tf: tfA, opacity: partA, rs: 1.15}),
  ];
  const cA = proj([0, 0, 0.1], camA);

  /* ---------- baris 2: Schoenflies ---------- */
  const partB = ramp(t, cue(2) - 0.2, cue(2) + 0.6) * (1 - ramp(t, cue(3) + 0.2, cue(3) + 1.0, EASE_IN_OUT));
  const schoen = slot(t, wordOf(2, 'Schoenflies.') - 0.5, cue(3) + 1.0);
  const trio: {m: SMol; x: number; w: string; g: PP; name: PP; s: number}[] = [
    {m: W_H2O, x: 480, w: 'Air', g: [['C'], ['2v', 'sub']], name: [['H'], ['2', 'sub'], ['O']], s: 165},
    {m: W_NH3, x: 960, w: 'amonia', g: [['C'], ['3v', 'sub']], name: [['NH'], ['3', 'sub']], s: 165},
    {m: W_CH4, x: 1440, w: 'metana', g: [['T'], ['d', 'sub']], name: [['CH'], ['4', 'sub']], s: 145},
  ];

  /* ---------- baris 3–6: keluarga & tangga ---------- */
  const partC = ramp(t, cue(3) + 0.4, cue(3) + 1.3);
  const tInf = wordOf(3, 'hingga');
  const infP = slot(t, tInf - 0.3, wordOf(3, 'keluarga') + 0.2);
  const tKel = wordOf(3, 'keluarga');
  const rungP = (k: number) => ramp(t, tKel - 0.4 + k * 0.14, tKel + 0.2 + k * 0.14);
  const lowP = ramp(t, wordOf(3, 'rendah.') - 0.3, wordOf(3, 'rendah.') + 0.5);
  const tCs = cue(5);
  const tCi = wordOf(5, 'i:');
  const tCn = wordOf(5, 'n:');
  const tCnv = cue(6);
  const tCnh = wordOf(6, 'h:');
  const fam = [cue(4), tCs, tCi, tCn, tCnv, tCnh];
  const famP = fam.map((a) => ramp(t, a - 0.4, a + 0.5, BACK));
  const famLit = (k: number) => ramp(t, fam[k] - 0.3, fam[k] + 0.4) * (1 - ramp(t, (fam[k + 1] ?? dur + 9) - 0.3, (fam[k + 1] ?? dur + 9) + 0.4));
  const onlyE = ramp(t, wordOf(4, 'hanya') - 0.3, wordOf(4, 'hanya') + 0.5);
  const sub4 = ramp(t, wordOf(4, 'substituen') - 0.3, wordOf(4, 'substituen') + 0.5);
  const csEl = ramp(t, wordOf(5, 'cermin,') - 0.4, wordOf(5, 'cermin,') + 0.4);
  const csM = ramp(t, wordOf(5, 'hipoklorit.') - 0.6, wordOf(5, 'hipoklorit.') + 0.2);
  const ciEl = ramp(t, wordOf(5, 'inversi.') - 0.4, wordOf(5, 'inversi.') + 0.4);
  const ciFlip = ramp(t, wordOf(5, 'inversi.') + 0.2, wordOf(5, 'inversi.') + 1.6, EASE_IN_OUT);
  const cnEl = ramp(t, wordOf(5, 'sumbu') - 0.4, wordOf(5, 'sumbu') + 0.4);
  const cnM = ramp(t, wordOf(5, 'peroksida') - 0.6, wordOf(5, 'peroksida') + 0.2);
  const cnRot = ramp(t, wordOf(5, 'termasuk') - 0.1, wordOf(5, 'termasuk') + 1.6, EASE_IN_OUT);
  const nvAir = ramp(t, wordOf(6, 'air') - 0.4, wordOf(6, 'air') + 0.3);
  const nvAm = ramp(t, wordOf(6, 'amonia.') - 0.4, wordOf(6, 'amonia.') + 0.3);
  const nvEl = ramp(t, wordOf(6, 'bidang') - 0.4, wordOf(6, 'bidang') + 0.5);
  const nhM = ramp(t, wordOf(6, 'trans') - 0.5, wordOf(6, 'trans') + 0.3);
  const nhEl = ramp(t, wordOf(6, 'sigma', 1) - 0.4, wordOf(6, 'sigma', 1) + 0.5);

  const cam = (k: number, s: number, pitch = -0.28, dx = 0, ph = 0): Cam => ({cx: PAN[k][0] + dx, cy: PAN[k][1] - 30 + 5 * Math.sin(t * 1.1 + k), s, yaw: 0.4 + 0.32 * t + k * 0.9 + ph, pitch, persp: 9});
  const c0 = cam(0, 64);
  const c1 = cam(1, 78, -0.25, 0, 0);
  const c2 = cam(2, 66, -0.2);
  const c3 = cam(3, 92, -0.25);
  const c4a = cam(4, 70, -0.2, -95);
  const c4b = cam(4, 70, -0.3, 95, 1.3);
  const c5 = cam(5, 82, -0.6);
  const ciTf = (v: V3) => v; // posisi tetap; inversi ditunjukkan dengan garis pasangan
  const pairs = [
    [2, 5],
    [3, 6],
    [4, 7],
  ];
  const cItems: (Item | null)[] = [
    ...molDraw(c0, W_CHFCLBR, {opacity: famP[0] * partC, rs: 1.25}),
    planeItem(c1, {corners: quad([0, 0, 0.1], [1, 0, 0], [0, 0, 1], 1.45, 1.2), opacity: csEl * partC}),
    ...molDraw(c1, W_HOCL, {opacity: csM * partC, rs: 1.2}),
    ...molDraw(c2, W_CI, {tf: ciTf, opacity: famP[2] * partC, rs: 1.25}),
    axisItem(c3, {a: [0, 0, -1.3], b: [0, 0, 1.35], opacity: cnEl * partC, width: 4}),
    spinArrow(c3, {c: [0, 0, 1.1], n: [0, 0, 1], r: 0.28, ph: t * 1.4, opacity: cnEl * partC}),
    ...molDraw(c3, h2o2(), {tf: (v) => rotU(v, [0, 0, 1], Math.PI * cnRot), opacity: cnM * partC, rs: 1.25}),
    axisItem(c4a, {a: [0, 0, -1.2], b: [0, 0, 1.4], opacity: nvEl * nvAir * partC, width: 3.5}),
    planeItem(c4a, {corners: quad([0, 0, 0.1], [1, 0, 0], [0, 0, 1], 1.1, 1.1), opacity: nvEl * nvAir * partC * 0.8}),
    planeItem(c4a, {corners: quad([0, 0, 0.1], [0, 1, 0], [0, 0, 1], 0.8, 1.1), opacity: nvEl * nvAir * partC * 0.8}),
    ...molDraw(c4a, W_H2O, {opacity: nvAir * partC, rs: 1.2}),
    axisItem(c4b, {a: [0, 0, -1.1], b: [0, 0, 1.5], opacity: nvEl * nvAm * partC, width: 3.5}),
    ...[0, 1, 2].map((k) => {
      const a = (k * 120 * Math.PI) / 180;
      return planeItem(c4b, {corners: quad([0.35 * Math.cos(a), 0.35 * Math.sin(a), 0.2], [Math.cos(a), Math.sin(a), 0], [0, 0, 1], 0.85, 1.1), opacity: nvEl * nvAm * partC * 0.7});
    }),
    ...molDraw(c4b, W_NH3, {opacity: nvAm * partC, rs: 1.2}),
    planeItem(c5, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 1.6, 1.4), opacity: nhEl * partC, depthBias: 2}),
    axisItem(c5, {a: [0, 0, -1.3], b: [0, 0, 1.4], opacity: ramp(t, wordOf(6, 'sumbu', 1) - 0.3, wordOf(6, 'sumbu', 1) + 0.4) * partC, width: 4}),
    ...molDraw(c5, n2f2(false), {opacity: nhM * partC, rs: 1.2}),
  ];
  const ciCenter = proj([0, 0, 0], c2);

  const panelMeta: {name: PP; g: PP; p: number}[] = [
    {name: [['CHFClBr']], g: [['C'], ['1', 'sub']], p: famP[0]},
    {name: [['HOCl']], g: [['C'], ['s', 'sub']], p: famP[1]},
    {name: [['CHFCl–CHFCl']], g: [['C'], ['i', 'sub']], p: famP[2]},
    {name: [['H'], ['2', 'sub'], ['O'], ['2', 'sub']], g: [['C'], ['2', 'sub']], p: famP[3]},
    {name: [['H'], ['2', 'sub'], ['O · NH'], ['3', 'sub']], g: [['C'], ['nv', 'sub']], p: famP[4]},
    {name: [['trans-N'], ['2', 'sub'], ['F'], ['2', 'sub']], g: [['C'], ['2h', 'sub']], p: famP[5]},
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        {/* ===== baris 0–1 ===== */}
        <g opacity={partA}>
          <Glow x={camA.cx} y={camA.cy} r={380} color="violet" opacity={0.08 + 0.02 * Math.sin(t)} />
          <Render3D items={aItems} />
          <g opacity={fix}>
            <circle cx={cA.X} cy={cA.Y} r={40 + 10 * pulse} fill="url(#soft-white)" opacity={0.7} />
            <circle cx={cA.X} cy={cA.Y} r={9} fill="#fff" />
            <line x1={cA.X - 14} y1={cA.Y + 10} x2={cA.X - 170} y2={cA.Y + 190} stroke={C.ink} strokeWidth={2} opacity={0.7} />
          </g>
          <Label x={cA.X - 180} y={cA.Y + 218} size={32} color={C.ink} opacity={fix}>
            titik tetap
          </Label>
          <Label x={cA.X - 180} y={cA.Y + 258} size={28} color={C.muted} opacity={massa}>
            = pusat massa
          </Label>
          {/* kurung grup */}
          <g opacity={brace} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round">
            <path d="M1090,330 q-30,0 -30,30 v40 q0,22 -24,26 q24,4 24,26 v40 q0,30 30,30" />
            <path d="M1730,330 q30,0 30,30 v40 q0,22 24,26 q-24,4 -24,26 v40 q0,30 -30,30" />
          </g>
          <Label x={1410} y={600} size={46} color={C.gold} weight={700} opacity={brace * (1 - gt)}>
            grup
          </Label>
          <Label x={1410} y={600} size={46} color={C.gold} weight={700} opacity={gt}>
            grup titik
          </Label>
          <Label x={1410} y={660} size={28} color={C.muted} opacity={bag3}>
            definisi lengkapnya: Bagian 3
          </Label>
        </g>

        {/* ===== baris 2 ===== */}
        <g opacity={partB}>
          {trio.map((q, k) => {
            const a = ramp(t, wordOf(2, q.w) - 0.5, wordOf(2, q.w) + 0.3, BACK);
            const c: Cam = {cx: q.x, cy: 480 + 6 * Math.sin(t + k), s: q.s, yaw: 0.3 * t + k, pitch: -0.28, persp: 9};
            return (
              <g key={k} opacity={a}>
                <Glow x={q.x} y={480} r={200} color="gold" opacity={0.08} />
                <Render3D items={molDraw(c, q.m, {opacity: 1, rs: 1.15})} />
                <SyText x={q.x} y={660} parts={q.name} size={36} color={C.muted} />
                <GroupBadge x={q.x} y={740} parts={q.g} color={C.gold} p={ramp(t, wordOf(2, q.w) + 0.2, wordOf(2, q.w) + 0.9, BACK)} size={44} w={150} t={t} />
              </g>
            );
          })}
        </g>

        {/* ===== baris 3–6 ===== */}
        <g opacity={partC}>
          {/* bingkai panel */}
          {PAN.map(([x, y], k) => (
            <g key={k} opacity={ramp(t, tKel + 0.2 + k * 0.1, tKel + 0.9 + k * 0.1)}>
              <rect x={x - 200} y={y - 165} width={400} height={300} rx={22} fill="rgba(14,20,44,0.55)" stroke={C.faint} strokeWidth={2} strokeDasharray="7 8" opacity={0.6 * (1 - famP[k])} />
              <rect x={x - 200} y={y - 165} width={400} height={300} rx={22} fill="none" stroke={interpolateColors(famLit(k), [0, 1], ['#4a5578', C.gold])} strokeWidth={2} opacity={famP[k]} />
            </g>
          ))}
          <Render3D items={cItems} />
          {/* C_i: pasangan lewat pusat */}
          <g opacity={ciEl * partC}>
            {pairs.map(([a, b], k) => {
              const A = proj(W_CI.atoms[a].pos, c2);
              const B = proj(W_CI.atoms[b].pos, c2);
              const s = ciFlip;
              return <line key={k} x1={A.X} y1={A.Y} x2={mix(A.X, B.X, Math.min(1, s * 1.2 + 0.0001))} y2={mix(A.Y, B.Y, Math.min(1, s * 1.2 + 0.0001))} stroke={C.pink} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.85} />;
            })}
            <circle cx={ciCenter.X} cy={ciCenter.Y} r={16 + 5 * pulse} fill={C.pink} opacity={0.25} />
            <circle cx={ciCenter.X} cy={ciCenter.Y} r={8} fill={C.pink} />
          </g>
          {panelMeta.map((m, k) => (
            <g key={k}>
              <SyText x={PAN[k][0] - 190} y={PAN[k][1] + 108} parts={m.name} size={26} color={C.muted} anchor="start" opacity={m.p} weight={500} />
              <GroupBadge x={PAN[k][0] + 128} y={PAN[k][1] + 104} parts={m.g} color={C.gold} p={m.p} size={36} w={104} t={t} />
            </g>
          ))}
          <Label x={PAN[0][0] - 182} y={PAN[0][1] - 138} size={26} color={C.ink} opacity={onlyE} anchor="start">
            hanya E
          </Label>
          <Label x={PAN[0][0] + 184} y={PAN[0][1] - 138} size={24} color={C.red} opacity={sub4} anchor="end">
            4 substituen berbeda
          </Label>

          {/* tangga simetri */}
          <line x1={LADX - 105} y1={rungY(0) + 40} x2={LADX - 105} y2={rungY(9) - 40} stroke={C.faint} strokeWidth={4} strokeLinecap="round" />
          <line x1={LADX + 105} y1={rungY(0) + 40} x2={LADX + 105} y2={rungY(9) - 40} stroke={C.faint} strokeWidth={4} strokeLinecap="round" />
          {RUNGS.map((r, k) => {
            const lt = k < 6 ? famLit(k) : 0;
            const done = k < 6 ? famP[k] : 0;
            return (
              <g key={k} opacity={rungP(k)}>
                <rect x={LADX - 95} y={rungY(k) - 24} width={190} height={48} rx={24} fill={C.gold} opacity={0.05 + 0.08 * done + 0.2 * lt} stroke={interpolateColors(lt, [0, 1], [k < 6 ? '#5f6a8c' : C.faint, C.gold])} strokeWidth={2} />
                <SyText x={LADX} y={rungY(k) - 2} parts={r} size={k === 9 ? 26 : 32} color={interpolateColors(Math.max(lt, done * 0.6), [0, 1], [k < 6 ? C.muted : C.faint, C.gold])} font="serif" italic />
              </g>
            );
          })}
          <g opacity={lowP}>
            <Label x={LADX} y={rungY(0) + 58} size={26} color={C.muted}>
              simetri rendah
            </Label>
            <Label x={LADX} y={rungY(9) - 58} size={26} color={C.muted}>
              simetri tinggi
            </Label>
          </g>
        </g>
      </Stage>

      {/* chip operasi (baris 0) */}
      {[
        <>{it('E')}</>,
        <span key="c">
          C<Sub>2</Sub>
        </span>,
        <span key="s">
          σ<Sub>v</Sub>
        </span>,
        <span key="s2">
          σ<Sub>v</Sub>′
        </span>,
      ].map((el, k) => (
        <OpChip
          key={k}
          x={1170 + k * 160}
          y={428}
          p={chipP[k] * partA}
          color={[C.ink, C.gold, C.cyan, C.cyan][k]}
          lit={[0, bump(opC), bump(opS), bump(opS2)][k]}
          size={44}
        >
          {el}
        </OpChip>
      ))}

      <Formula x={960} y={240} p={schoen * partB} accent={C.gold} size={56} caption="nama grup titik">
        lambang Schoenflies
      </Formula>
      <Formula x={720} y={470} p={infP * partC} accent={C.violet} size={56} caption="tetapi molekul nyata masuk beberapa keluarga saja">
        grup titik: tak hingga banyaknya
      </Formula>
    </AbsoluteFill>
  );
};
