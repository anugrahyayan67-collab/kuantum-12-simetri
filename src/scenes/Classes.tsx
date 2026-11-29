import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Card, Formula, Glow, Stage, Sup} from '../components/primitives';
import {GcDefs, MirrorLine, OpChip, OP, TX, TopNH3, hpos} from '../components/gC';
import {CH4, SyDefs, molDraw, sBall} from '../components/syC';
import {GroupBadge} from '../components/syC';
import {Render3D, VbDefs, bond, mul, type Cam, type V3} from '../components/vbC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 20: subgrup {E, C₃, C₃²} ⊂ C₃v; Lagrange (pembagi 6: 1, 2, 3, 6); T_d → C₃v (CH₄ → CH₃Cl);
// kelas B = X⁻¹AX; C₃ membawa σv ke σv lain; kelas {E}, {2C₃}, {3σv}.
const SET_X = 520;
const SET_Y = 470;
const CHIPS: {k: string; x: number; y: number}[] = [
  {k: 'E', x: -150, y: -110},
  {k: 'C3', x: -200, y: 30},
  {k: 'C32', x: -90, y: 140},
  {k: 'sv', x: 110, y: -140},
  {k: 'sv2', x: 170, y: 10},
  {k: 'sv3', x: 100, y: 150},
];
// metana tanpa H atas (H atas digambar terpisah agar bisa diganti Cl)
const CH4_BASE = {atoms: CH4.atoms.filter((_, i) => i !== 1), bonds: [[0, 1], [0, 2], [0, 3]] as [number, number][]};

export const Classes: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- L0–L2: himpunan & Lagrange ----------
  const setOut = 1 - ramp(t, cue(3) - 0.6, cue(3) + 0.2, EASE_IN_OUT);
  const title = ramp(t, -0.2, 1.0) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.3, EASE_IN_OUT));
  const wSub = ramp(t, 0.3, 1.1, BACK);
  const wKel = ramp(t, 0.8, 1.6, BACK);
  const wHi = Math.sin(Math.PI * ramp(t, wordOf(0, 'subgrup') - 0.3, wordOf(0, 'subgrup') + 1.6, (x) => x));
  const wNote = ramp(t, wordOf(0, 'tabel') - 0.3, wordOf(0, 'tabel') + 0.5);
  const setP = ramp(t, cue(1) - 0.4, cue(1) + 0.7) * setOut;
  const chipP = (i: number) => ramp(t, cue(1) - 0.2 + i * 0.12, cue(1) + 0.4 + i * 0.12, BACK) * setOut;
  const tHim = wordOf(1, 'himpunan');
  const subLit = [ramp(t, tHim, tHim + 0.5), ramp(t, wordOf(1, 'tiga', 1) - 0.2, wordOf(1, 'tiga', 1) + 0.4), ramp(t, wordOf(1, 'kuadrat') - 0.2, wordOf(1, 'kuadrat') + 0.4)];
  const subRing = ramp(t, wordOf(1, 'subgrup', 1) - 0.3, wordOf(1, 'subgrup', 1) + 0.9, EASE_IN_OUT);
  const lagP = ramp(t, cue(2) - 0.3, cue(2) + 0.6) * setOut;
  const tSix = wordOf(2, 'enam', 0);
  const nT = [wordOf(2, 'satu'), wordOf(2, 'dua'), wordOf(2, 'tiga', 1), wordOf(2, 'empat'), wordOf(2, 'lima'), wordOf(2, 'enam', 1)];
  const numP = (k: number) => ramp(t, tSix - 0.2 + k * 0.12, tSix + 0.3 + k * 0.12, BACK);
  const okP = [nT[0], nT[1], nT[2], -1, -1, nT[5]].map((x) => (x < 0 ? 0 : ramp(t, x - 0.2, x + 0.4)));
  const noP = [3, 4].map((k) => ramp(t, nT[k] - 0.2, nT[k] + 0.5));
  const examples = ramp(t, nT[5] + 0.4, nT[5] + 1.2);

  // ---------- L3: CH₄ → CH₃Cl ----------
  const molP = ramp(t, cue(3) - 0.3, cue(3) + 0.7) * (1 - ramp(t, cue(4) - 0.6, cue(4) + 0.1, EASE_IN_OUT));
  const tCl = wordOf(3, 'klor');
  const sw = ramp(t, tCl - 0.2, tCl + 1.2, EASE_IN_OUT);
  const tdB = ramp(t, wordOf(3, 'metana') - 0.3, wordOf(3, 'metana') + 0.5, BACK);
  const c3B = ramp(t, wordOf(3, 'menurunkan') - 0.2, wordOf(3, 'menurunkan') + 0.6, BACK);
  const subNote = ramp(t, wordOf(3, 'subgrup') - 0.2, wordOf(3, 'subgrup') + 0.5);
  const rmNote = ramp(t, wordOf(3, 'menghapus') - 0.3, wordOf(3, 'menghapus') + 0.5);
  const cam: Cam = {cx: 640, cy: 540, s: 118, yaw: 0.4 + t * 0.25, pitch: -0.28, persp: 9};
  const topH: V3 = mul(CH4.atoms[1].pos, mix(1, 1.62, sw));
  const ch = [
    ...molDraw(cam, CH4_BASE, {opacity: molP, rs: 1.25}),
    bond(cam, {a: [0, 0, 0], b: topH, width: 0.12, opacity: molP, trimA: 0.1, trimB: 0.12}),
    sBall(cam, {pos: topH, el: 'H', rs: 1.25, opacity: molP * (1 - sw), label: null}),
    sBall(cam, {pos: topH, el: 'Cl', rs: 1.25, opacity: molP * sw, label: 'Cl'}),
  ];

  // ---------- L4–L6: kelas ----------
  const clsP = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const defP = ramp(t, wordOf(4, 'sekelas') - 0.3, wordOf(4, 'sekelas') + 0.6);
  const tView = wordOf(5, 'diputar');
  const one = ramp(t, cue(5) - 0.2, cue(5) + 0.6);
  const rotOne = ramp(t, tView - 0.4, tView + 1.6, EASE_IN_OUT);
  const tBring = wordOf(6, 'membawa');
  const rotAll = ramp(t, tBring - 0.2, tBring + 1.8, EASE_IN_OUT);
  const allP = ramp(t, wordOf(6, 'ketiga') - 0.3, wordOf(6, 'ketiga') + 0.5);
  const c3Pair = ramp(t, wordOf(6, 'kuadrat') - 0.3, wordOf(6, 'kuadrat') + 0.5);
  const tK = wordOf(6, 'kelas:');
  const boxP = (k: number) => ramp(t, tK + 0.2 + k * 0.6, tK + 0.8 + k * 0.6, BACK);
  const NX = 560;
  const NY = 450;
  const NR = 150;
  const lineAngles = [90, 210, 330];
  const nh3 = [0, 1, 2].map((k) => hpos(k));
  const c3Glow = Math.max(Math.sin(Math.PI * rotOne), Math.sin(Math.PI * rotAll));

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <GcDefs />
        <Glow x={560} y={470} r={480} color="violet" opacity={0.06 + 0.02 * Math.sin(t * 0.7)} />
        <Glow x={1400} y={470} r={420} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 1.0)} />
        <Motes x={140} y={200} w={1640} h={640} t={t} n={22} color={C.gold} opacity={0.3} />

        {/* ===== judul ===== */}
        <g opacity={title}>
          <g opacity={wSub}>
            <TX x={720} y={460} parts="subgrup" size={80} color={C.mint} font="sans" weight={700} />
          </g>
          <g opacity={wKel}>
            <TX x={1200} y={460} parts="kelas" size={80} color={C.gold} font="sans" weight={700} />
          </g>
          <g opacity={Math.min(wSub, wKel)}>
            <TX x={960} y={460} parts="&" size={60} color={C.muted} font="sans" weight={500} />
          </g>
          <rect x={560} y={400} width={800} height={120} rx={60} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={0.6 * wHi} />
          <g opacity={wNote}>
            <TX x={960} y={580} parts="→ langsung terlihat di tabel karakter" size={32} color={C.muted} font="sans" weight={500} />
          </g>
        </g>

        {/* ===== himpunan C₃v ===== */}
        <g opacity={setP}>
          <ellipse cx={SET_X} cy={SET_Y} rx={330} ry={250} fill="rgba(14,20,44,0.75)" stroke={C.violet} strokeOpacity={0.6} strokeWidth={2.5} />
          <TX x={SET_X + 240} y={SET_Y - 230} parts={[['C'], ['3v', 'sub'], ['  (orde 6)']]} size={34} color={C.violet} italic />
          <ellipse
            cx={SET_X - 150}
            cy={SET_Y + 20}
            rx={120 + 6 * Math.sin(t * 1.4)}
            ry={200}
            transform={`rotate(-12 ${SET_X - 150} ${SET_Y + 20})`}
            fill={C.mint}
            fillOpacity={0.08 * subRing}
            stroke={C.mint}
            strokeWidth={3}
            strokeDasharray={`${1300 * subRing} 1400`}
          />
          <g opacity={subRing}>
            <TX x={SET_X - 150} y={SET_Y + 255} parts={[['subgrup C'], ['3', 'sub'], ['  (orde 3)']]} size={30} color={C.mint} font="sans" weight={600} />
          </g>
        </g>
        {CHIPS.map((c, i) => (
          <OpChip key={c.k} x={SET_X + c.x} y={SET_Y + c.y} k={c.k} p={chipP(i)} size={34} glow={i < 3 ? subLit[i] : 0} />
        ))}

        {/* ===== Lagrange ===== */}
        <g opacity={lagP}>
          <TX x={1440} y={250} parts="Teorema Lagrange" size={40} color={C.gold} font="sans" weight={700} />
          <TX x={1440} y={305} parts="orde subgrup membagi habis orde grup" size={30} color={C.muted} font="sans" weight={500} />
          {[1, 2, 3, 4, 5, 6].map((n, k) => {
            const x = 1440 + (k - 2.5) * 100;
            const y = 420;
            const ok = k === 3 || k === 4 ? 0 : okP[k];
            const no = k === 3 ? noP[0] : k === 4 ? noP[1] : 0;
            return (
              <g key={n} opacity={numP(k)}>
                <circle cx={x} cy={y} r={40} fill="rgba(10,14,30,0.9)" stroke={C.faint} strokeWidth={2.5} />
                <circle cx={x} cy={y} r={40} fill={C.mint} fillOpacity={0.15 * ok} stroke={C.mint} strokeWidth={3} opacity={ok} />
                <circle cx={x} cy={y} r={40} fill="none" stroke={C.red} strokeWidth={3} opacity={no} />
                <TX x={x} y={y} parts={String(n)} size={40} color={C.ink} font="sans" weight={700} opacity={1 - 0.5 * no} />
                <line x1={x - 30} y1={y + 30} x2={x - 30 + 60 * no} y2={y - 30 * (2 * no - 1)} stroke={C.red} strokeWidth={4} strokeLinecap="round" opacity={Math.min(1, no * 4)} />
              </g>
            );
          })}
          <g opacity={examples}>
            {[
              [[['{E}']], '1'],
              [[['{E, σ'], ['v', 'sub'], ['}']], '2'],
              [[['{E, C'], ['3', 'sub'], [', C'], ['3', 'sub'], ['2', 'sup'], ['}']], '3'],
              [[['C'], ['3v', 'sub']], '6'],
            ].map(([parts, n], k) => (
              <g key={k}>
                <TX x={1250} y={530 + k * 62} parts={`orde ${n}:`} size={28} color={C.muted} font="sans" weight={500} anchor="start" />
                <TX x={1400} y={530 + k * 62} parts={parts as never} size={32} color={C.ink} italic anchor="start" />
              </g>
            ))}
          </g>
        </g>

        {/* ===== CH₄ → CH₃Cl ===== */}
        <Render3D items={ch} />
        <g opacity={molP}>
          <TX x={640} y={760} parts={[['CH'], ['4', 'sub']]} size={40} color={C.ink} font="sans" opacity={1 - sw} />
          <TX x={640} y={760} parts={[['CH'], ['3', 'sub'], ['Cl']]} size={40} color={C.mint} font="sans" opacity={sw} />
          <GroupBadge x={1180} y={420} parts={[['T'], ['d', 'sub']]} color={C.gold} p={tdB} t={t} />
          <TX x={1180} y={500} parts="24 operasi" size={28} color={C.muted} font="sans" weight={500} opacity={tdB} />
          <path d={`M1290,420 L${1290 + 170 * c3B},420`} stroke={C.muted} strokeWidth={4} markerEnd="url(#arrow-muted)" opacity={Math.min(1, c3B * 6)} />
          <GroupBadge x={1580} y={420} parts={[['C'], ['3v', 'sub']]} color={C.cyan} p={c3B} t={t} />
          <TX x={1580} y={500} parts="6 operasi" size={28} color={C.muted} font="sans" weight={500} opacity={c3B} />
          <TX x={1380} y={590} parts={[['C'], ['3v', 'sub'], [' ⊂ T'], ['d', 'sub'], ['   (subgrup)']]} size={34} color={C.cyan} italic opacity={subNote} />
          <TX x={1380} y={660} parts="substitusi hanya menghapus operasi" size={30} color={C.muted} font="sans" weight={500} opacity={rmNote} />
        </g>

        {/* ===== kelas: tiga bidang amonia ===== */}
        <g opacity={clsP}>
          {lineAngles.map((a, k) => (
            <MirrorLine key={k} cx={NX} cy={NY} phi={a + 120 * rotAll} L={NR + 70} p={k === 0 ? Math.max(one, allP) : allP} color={C.cyan} label={[OP.sv, OP.sv2, OP.sv3][k]} labelOff={1.13} />
          ))}
          {/* salinan σv(1) yang ikut diputar oleh X = C₃ */}
          <MirrorLine cx={NX} cy={NY} phi={90 + 120 * rotOne} L={NR + 70} p={Math.min(one, 1 - allP) * Math.min(1, rotOne * 8)} color={C.gold} />
          <TopNH3 cx={NX} cy={NY} r={NR} pos={nh3} numbers={1} scale={1.2} />
          <path d={`M${NX + 175},${NY - 40} A180,180 0 0 0 ${NX + 120},${NY - 135}`} fill="none" stroke={C.gold} strokeWidth={4} markerEnd="url(#arrow-gold)" opacity={c3Glow} />
          <TX x={NX + 210} y={NY - 120} parts={[['X = C'], ['3', 'sub']]} size={30} color={C.gold} italic opacity={c3Glow} />
          <TX x={NX} y={NY + NR + 120} parts="A dan B: operasi yang sama, sudut pandang berbeda" size={28} color={C.muted} font="sans" weight={500} opacity={ramp(t, tView - 0.2, tView + 0.6) * (1 - boxP(0))} />
        </g>
        {[
          {parts: [['{ E }']], col: C.ink},
          {parts: [['{ C'], ['3', 'sub'], [', C'], ['3', 'sub'], ['2', 'sup'], [' }']], col: C.gold},
          {parts: [['{ σ'], ['v', 'sub'], [', σ'], ['v', 'sub'], ['′, σ'], ['v', 'sub'], ['″ }']], col: C.cyan},
        ].map((b, k) => {
          const w = [170, 260, 330][k];
          const x = [1090, 1340, 1660][k];
          const p = boxP(k);
          const hi = k === 2 ? Math.max(p, allP * 0.6) : k === 1 ? Math.max(p, c3Pair * 0.6) : p;
          return (
            <g key={k} opacity={Math.min(1, hi * 1.5)} transform={`translate(${x} 640) scale(${0.85 + 0.15 * hi})`}>
              <rect x={-w / 2} y={-55} width={w} height={110} rx={18} fill={b.col} fillOpacity={0.1} stroke={b.col} strokeWidth={3} />
              <TX x={0} y={-12} parts={b.parts as never} size={34} color={b.col} italic />
              <TX x={0} y={30} parts={k === 0 ? 'kelas 1' : k === 1 ? 'kelas 2' : 'kelas 3'} size={24} color={C.muted} font="sans" weight={500} />
            </g>
          );
        })}
      </Stage>
      <Formula x={1380} y={350} p={defP} accent={C.gold} size={64} caption="A dan B sekelas bila ada X dalam grup">
        <i>B</i> = <i>X</i>
        <Sup>−1</Sup> <i>A</i> <i>X</i>
      </Formula>
      <Card x={1380} y={790} opacity={boxP(2)} accent={C.mint} style={{padding: '10px 26px', fontSize: 30, fontFamily: FONT.sans}}>
        6 operasi → <b style={{color: C.mint}}>3 kelas</b>
      </Card>
    </AbsoluteFill>
  );
};
