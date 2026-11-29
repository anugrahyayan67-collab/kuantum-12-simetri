import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Glow, Stage, Sub} from '../components/primitives';
import {CharGrid, gridGeo, pulse, StepTag, type GRow, type P} from '../components/gD';
import {Lvl} from '../components/poB';
import {axisItem, molDraw, NH3, planeItem, spinArrow, SyDefs, SyText, type SMol} from '../components/syC';
import {arrow3} from '../components/syD';
import {pOrb, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Tabel karakter C₃v: A₁ 1,1,1 (z); A₂ 1,1,−1 (R_z); E 2,−1,0 ((x,y), (x²−y², xy), (xz, yz)).
// χ_E(C₃) = 2cos120° = −1 (vektor x,y diputar 120°); χ_E(σv) = 1 + (−1) = 0 (cermin xz). p_x, p_y N terkunci di e.

const TX = 130;
const TY = 176;
const CW = [130, 120, 140, 150, 170, 300];
const HH = 72;
const RH = 70;
const G = gridGeo(TX, TY, CW, HH, RH, 3);
const HEAD: P[] = [[['C'], ['3v', 'sub']], [['E']], [['2C'], ['3', 'sub']], [['3σ'], ['v', 'sub']], [['linear']], [['kuadrat']]];
const ROWS: GRow[] = [
  {lab: [['A'], ['1', 'sub']], cells: [{v: 1}, {v: 1}, {v: 1}, {parts: [['z']]}, {parts: [['x² + y², z²']], size: 30}]},
  {lab: [['A'], ['2', 'sub']], cells: [{v: 1}, {v: 1}, {v: -1}, {parts: [['R'], ['z', 'sub']]}, {parts: [['—']], color: C.muted}]},
  {lab: [['E']], cells: [{v: 2}, {v: -1}, {v: 0}, {parts: [['(x, y)']]}, {parts: [['(x² − y², xy), (xz, yz)']], size: 27}]},
];

const MOL: SMol = {...NH3, atoms: NH3.atoms.map((a, i) => ({...a, label: i === 0 ? 'N' : String(i)}))};
const NPOS: V3 = MOL.atoms[0].pos;
const AZ = [0, 1, 2].map((k) => Math.PI / 2 + (2 * Math.PI * k) / 3);

// panel vektor
const VX = 300;
const VY = 690;
const VR = 135;
const XCOL = '#9fb8ff';

export const C3vTable: React.FC = () => {
  const {t, cue, word, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- baris 0: kepala tabel ----------
  const frame = ramp(t, 0.6, 2.4);
  const hT = [word(0, 6), word(0, 12), word(0, 13), word(0, 17)];
  const hp = (c: number) => (c === 0 ? ramp(t, hT[0] - 0.3, hT[0] + 0.5, BACK) : c <= 3 ? ramp(t, hT[c] - 0.2, hT[c] + 0.5, BACK) : ramp(t, cue(1) + 4.5 + (c - 4) * 0.4, cue(1) + 5.2 + (c - 4) * 0.4));
  const tAng = word(0, 20);
  const coefLit = pulse(t, tAng, 2.6);

  // ---------- baris 1–2: isi baris ----------
  const rowT = [word(1, 0), word(1, 13), word(2, 2)];
  const cellT = [
    [word(1, 2), word(1, 3), word(1, 4), word(1, 9), cue(2) + 4.8],
    [word(1, 15), word(1, 16), word(1, 17), word(1, 22), cue(2) + 4.8],
    [word(2, 3), word(2, 4), word(2, 6), word(2, 12), word(2, 16)],
  ];
  const lp = (r: number) => ramp(t, rowT[r] - 0.3, rowT[r] + 0.4, BACK);
  const cp = (r: number, c: number) => ramp(t, cellT[r][c] - 0.2, cellT[r][c] + 0.4, BACK);
  const symLit = pulse(t, word(1, 5), 2.2);
  const antiLit = pulse(t, word(1, 19), 2.6);
  const dimLit = pulse(t, word(2, 9), 2.2);
  const rowLit = (r: number) =>
    r === 0 ? Math.max(symLit, 0) : r === 1 ? antiLit : Math.max(dimLit, ramp(t, cue(3) - 0.3, cue(3) + 0.5) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.2)), ramp(t, word(5, 17) - 0.3, word(5, 17) + 0.5));
  const rowCol = (r: number) => (r === 1 ? C.red : r === 2 ? C.mint : C.mint);
  // sel yang sedang dijelaskan (baris 3: C₃, baris 4: σv)
  const litC3 = Math.min(ramp(t, word(3, 1) - 0.3, word(3, 1) + 0.4), 1 - ramp(t, cue(4) - 0.4, cue(4)));
  const litSv = Math.min(ramp(t, word(4, 1) - 0.3, word(4, 1) + 0.4), 1 - ramp(t, cue(5) - 0.4, cue(5)));
  const cellLit = (r: number, c: number) => (r === 2 && c === 1 ? litC3 : r === 2 && c === 2 ? litSv : r === 2 && c === 0 ? dimLit : 0);
  const colLit = (c: number) => (c === 1 ? 0 : 0) + (c === 2 ? 0.6 * coefLit : 0) + (c === 3 ? 0.6 * coefLit : 0);

  // ---------- NH₃ 3D ----------
  const molIn = ramp(t, 0.2, 1.8);
  const yaw = 0.5 + 0.18 * t * 0.25 + 0.12 * Math.sin(t * 0.3);
  const cam: Cam = {cx: 1490, cy: 470, s: 178, yaw, pitch: -0.32, persp: 9};
  const c3Vis = Math.max(0.3 * ramp(t, hT[2], hT[2] + 1), pulse(t, hT[2], 2.2), 0.5 * coefLit);
  const svVis = Math.max(pulse(t, hT[3], 2.4), 0.6 * coefLit);
  const zArrow = ramp(t, word(1, 9) - 0.3, word(1, 9) + 0.5) * (1 - ramp(t, cue(2) - 0.3, cue(2) + 0.3));
  const rz = ramp(t, word(1, 22) - 0.3, word(1, 22) + 0.5) * (1 - ramp(t, cue(2) + 0.8, cue(2) + 1.4, EASE_IN_OUT));
  const mirT = word(1, 21);
  const flip = ramp(t, mirT - 0.1, mirT + 0.7, EASE_IN_OUT);
  const mirPlane = pulse(t, mirT - 0.2, 2.2);
  const xyOn = ramp(t, word(2, 12) - 0.3, word(2, 12) + 0.5) * (1 - ramp(t, cue(3) + 1, cue(3) + 1.6, EASE_IN_OUT));
  const pxy = ramp(t, word(5, 6) - 0.3, word(5, 6) + 0.6);
  const planeCorners = (a: number): V3[] => {
    const d: V3 = [Math.cos(a), Math.sin(a), 0];
    return [
      [-1.35 * d[0], -1.35 * d[1], -0.95],
      [1.35 * d[0], 1.35 * d[1], -0.95],
      [1.35 * d[0], 1.35 * d[1], 1.3],
      [-1.35 * d[0], -1.35 * d[1], 1.3],
    ];
  };
  const items: (Item | null)[] = [
    ...molDraw(cam, MOL, {opacity: molIn, rs: 1.2}),
    axisItem(cam, {a: [0, 0, -1.0], b: [0, 0, 1.45], opacity: c3Vis * molIn, width: 4}),
    ...AZ.map((a) => planeItem(cam, {corners: planeCorners(a), opacity: Math.max(svVis, a === AZ[0] ? mirPlane : 0) * molIn, depthBias: 3})),
    arrow3(cam, {a: [0, 0, 0.75], b: [0, 0, 0.75 + 0.75 * zArrow], color: C.mint, opacity: zArrow, width: 6}),
    spinArrow(cam, {c: [0, 0, 1.05], n: [0, 0, 1], r: 0.42, ph: t * 1.2, color: C.mint, opacity: rz * (1 - flip)}),
    spinArrow(cam, {c: [0, 0, 1.05], n: [0, 0, -1], r: 0.42, ph: -t * 1.2, color: C.red, opacity: rz * flip}),
    arrow3(cam, {a: [0, 0, -0.95], b: [0.9 * xyOn, 0, -0.95], color: XCOL, opacity: xyOn, width: 5}),
    arrow3(cam, {a: [0, 0, -0.95], b: [0, 0.9 * xyOn, -0.95], color: C.pink, opacity: xyOn, width: 5}),
    ...(pxy > 0.01 ? pOrb(cam, {origin: NPOS, dir: [1, 0, 0], len: 0.78, wid: 0.24, opacity: 0.8 * pxy, glow: 0.4 + 0.3 * Math.sin(t * 2.3)}) : []),
    ...(pxy > 0.01 ? pOrb(cam, {origin: NPOS, dir: [0, 1, 0], len: 0.78, wid: 0.24, opacity: 0.8 * pxy, glow: 0.4 + 0.3 * Math.sin(t * 2.3 + 1.5)}) : []),
  ];
  const classP = (k: number) => ramp(t, tAng + 0.4 + k * 0.5, tAng + 1.0 + k * 0.5, BACK) * (1 - ramp(t, cue(1) - 0.2, cue(1) + 0.4, EASE_IN_OUT));

  // ---------- baris 3: putaran 120° ----------
  const vecIn = ramp(t, cue(3) + 0.2, word(3, 10)) * (1 - ramp(t, cue(5) - 0.6, cue(5), EASE_IN_OUT));
  const rot = ramp(t, word(3, 10), word(3, 18) + 0.4, EASE_IN_OUT) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.4, EASE_IN_OUT));
  const th = (2 * Math.PI) / 3 * rot;
  const projP = ramp(t, word(3, 19) - 0.2, word(3, 21)) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.2, EASE_IN_OUT));
  const matR = ramp(t, word(3, 19) - 0.3, word(3, 19) + 0.5) * (1 - ramp(t, cue(4) - 0.5, cue(4), EASE_IN_OUT));
  const diagR = ramp(t, word(3, 22) - 0.3, word(3, 22) + 0.5);
  // ---------- baris 4: cermin xz ----------
  const mir = ramp(t, word(4, 5), word(4, 12) + 0.6, EASE_IN_OUT);
  const mirLine = ramp(t, word(4, 10) - 0.4, word(4, 10) + 0.4) * (1 - ramp(t, cue(5) - 0.6, cue(5), EASE_IN_OUT));
  const xKeep = pulse(t, word(4, 13), 1.8);
  const yFlip = pulse(t, word(4, 15), 1.8);
  const matS = ramp(t, word(4, 13) - 0.3, word(4, 13) + 0.5) * (1 - ramp(t, cue(5) - 0.5, cue(5), EASE_IN_OUT));
  const diagS = ramp(t, word(4, 18) - 0.3, word(4, 18) + 0.5);
  // vektor: x̂ dan ŷ setelah putar / cermin
  const xv: [number, number] = [Math.cos(th), Math.sin(th)];
  const yv: [number, number] = [-Math.sin(th), Math.cos(th) * (1 - 2 * mir)];
  const sx = (v: [number, number]) => VX + VR * v[0];
  const sy = (v: [number, number]) => VY - VR * v[1];
  const tagP = (a: number, b: number) => ramp(t, a - 0.3, a + 0.4) * (1 - ramp(t, b - 0.5, b, EASE_IN_OUT));

  // ---------- baris 5: tingkat energi ----------
  const lv = ramp(t, cue(5) - 0.1, cue(5) + 0.8);
  const merge = ramp(t, word(5, 19) - 0.2, word(5, 22) + 0.3, EASE_IN_OUT);
  const forced = ramp(t, word(5, 25) - 0.3, word(5, 25) + 0.6, BACK);
  const gap = 46 * (1 - merge) + 6 * Math.sin(t * 2.2) * (1 - merge);
  const wob = 1 - merge;

  // matriks 2×2 (SVG)
  const Matrix: React.FC<{x: number; y: number; m: string[][]; p: number; d: number; tr: string; trCol: string}> = ({x, y, m, p, d, tr, trCol}) =>
    p <= 0.001 ? null : (
      <g opacity={p}>
        <path d={`M${x - 20},${y - 70} l-14,0 l0,140 l14,0`} fill="none" stroke={C.blue} strokeWidth={3} />
        <path d={`M${x + 260},${y - 70} l14,0 l0,140 l-14,0`} fill="none" stroke={C.blue} strokeWidth={3} />
        {m.map((row, i) =>
          row.map((s, j) => (
            <g key={`${i}${j}`}>
              {i === j ? <rect x={x + j * 130 + 6} y={y - 62 + i * 70} width={110} height={54} rx={12} fill={C.gold} opacity={0.14 * d} stroke={C.gold} strokeOpacity={0.8 * d} strokeWidth={2.5} /> : null}
              <SyText x={x + 60 + j * 130} y={y - 35 + i * 70} parts={[[s]]} size={36} color={i === j ? C.ink : C.muted} font="serif" weight={500} />
            </g>
          )),
        )}
        <SyText x={x + 330} y={y} parts={[[tr]]} size={34} color={trCol} font="serif" anchor="start" opacity={d} />
      </g>
    );

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={1490} y={430} r={420} color="cyan" opacity={0.05 + 0.02 * Math.sin(t * 0.8)} />
        <CharGrid
          x={TX}
          y={TY}
          cw={CW}
          hh={HH}
          rh={RH}
          head={HEAD}
          headCol={[C.gold, C.ink, C.gold, C.cyan, C.muted, C.muted]}
          rows={ROWS}
          frame={frame}
          hp={hp}
          lp={lp}
          cp={cp}
          rowLit={rowLit}
          rowLitCol={rowCol}
          colLit={colLit}
          cellLit={cellLit}
          split={4}
          t={t}
        />
        {/* koefisien kelas */}
        {[2, 3].map((c) => (
          <circle key={c} cx={G.cx(c) - (c === 2 ? 34 : 38)} cy={G.hy} r={22} fill="none" stroke={C.gold} strokeWidth={3} opacity={coefLit} />
        ))}

        <Render3D items={items} />
        {/* kelas operasi */}
        {(
          [
            [[['{E}']], C.ink],
            [[['{C'], ['3', 'sub'], [', C'], ['3', 'sub'], ['2', 'sup'], ['}']], C.gold],
            [[['{σ'], ['v', 'sub'], [', σ'], ['v', 'sub'], ['′, σ'], ['v', 'sub'], ['″}']], C.cyan],
          ] as [P, string][]
        ).map(([pp, col], k) => (
          <SyText key={k} x={[1250, 1440, 1680][k]} y={790} parts={pp} size={32} color={col} font="serif" opacity={classP(k)} />
        ))}
        <SyText x={1490} y={735} parts={[['banyaknya operasi: 1 · 2 · 3']]} size={28} color={C.muted} opacity={classP(0)} />
        <SyText x={1490} y={780} parts={[['z tetap → +1']]} size={30} color={C.mint} opacity={zArrow} />
        <SyText x={1490} y={780} parts={[['R'], ['z', 'sub'], [' berbalik oleh cermin → −1']]} size={30} color={C.red} opacity={rz * flip} />
        <SyText x={1490} y={790} parts={[['x dan y berpasangan']]} size={30} color={C.ink} opacity={xyOn * (1 - classP(0))} />
        <SyText x={1490} y={790} parts={[['p'], ['x', 'sub'], [' dan p'], ['y', 'sub'], [' nitrogen']]} size={32} color={C.gold} opacity={pxy} />

        {/* ===== panel vektor (baris 3–4) ===== */}
        <g opacity={vecIn}>
          <circle cx={VX} cy={VY} r={VR} fill="none" stroke={C.faint} strokeWidth={2} strokeDasharray="5 9" />
          <line x1={VX - VR - 30} y1={VY} x2={VX + VR + 30} y2={VY} stroke={C.faint} strokeWidth={2} />
          <line x1={VX} y1={VY - VR - 30} x2={VX} y2={VY + VR + 30} stroke={C.faint} strokeWidth={2} />
          {/* cermin xz (tampak dari atas = garis sumbu x) */}
          <line x1={VX - VR - 40} y1={VY} x2={VX + VR + 40} y2={VY} stroke={C.cyan} strokeWidth={10} strokeOpacity={0.25 * mirLine} />
          <line x1={VX - VR - 40} y1={VY} x2={VX + VR + 40} y2={VY} stroke={C.cyan} strokeWidth={3} opacity={mirLine} />
          {/* busur 120° */}
          {rot > 0.01 ? (
            <path d={`M${VX + 55},${VY} A55,55 0 ${th > Math.PI ? 1 : 0},0 ${VX + 55 * Math.cos(th)},${VY - 55 * Math.sin(th)}`} fill="none" stroke={C.gold} strokeWidth={4} />
          ) : null}
          <SyText x={VX + 70} y={VY - 72} parts={[['120°']]} size={28} color={C.gold} opacity={ramp(rot, 0.6, 1, (x) => x) * vecIn} />
          {/* proyeksi ke sumbu asal (unsur diagonal) */}
          <line x1={sx(xv)} y1={sy(xv)} x2={sx(xv)} y2={VY} stroke={XCOL} strokeWidth={2.5} strokeDasharray="6 6" opacity={projP} />
          <line x1={sx(yv)} y1={sy(yv)} x2={VX} y2={sy(yv)} stroke={C.pink} strokeWidth={2.5} strokeDasharray="6 6" opacity={projP} />
          <SyText x={sx(xv)} y={VY + 30} parts={[['−½']]} size={28} color={XCOL} opacity={projP} />
          <SyText x={VX + 34} y={sy(yv)} parts={[['−½']]} size={28} color={C.pink} opacity={projP} />
          {/* vektor */}
          <line x1={VX} y1={VY} x2={sx(xv)} y2={sy(xv)} stroke={XCOL} strokeWidth={6 + 3 * xKeep} strokeLinecap="round" markerEnd="url(#arrow-ink)" />
          <line x1={VX} y1={VY} x2={sx(yv)} y2={sy(yv)} stroke={C.pink} strokeWidth={6 + 3 * yFlip} strokeLinecap="round" markerEnd="url(#arrow-ink)" />
          <SyText x={sx(xv) + 26 * xv[0] + 8} y={sy(xv) - 26 * xv[1] - 6} parts={[['x']]} size={32} color={XCOL} font="serif" italic />
          <SyText x={sx(yv) + 26 * yv[0] - 4} y={sy(yv) - 26 * yv[1]} parts={[['y']]} size={32} color={C.pink} font="serif" italic />
          <circle cx={VX} cy={VY} r={7} fill={C.ink} />
        </g>
        <StepTag x={300} y={516} text="PUTAR 120°" color={C.gold} p={tagP(word(3, 10), cue(4))} />
        <StepTag x={300} y={516} text="CERMIN xz" color={C.cyan} p={tagP(word(4, 5), cue(5))} />
        <Matrix x={560} y={600} m={[['−½', '−√3/2'], ['√3/2', '−½']]} p={matR} d={diagR} tr="teras = −1" trCol={C.red} />
        <Matrix x={560} y={600} m={[['1', '0'], ['0', '−1']]} p={matS} d={diagS} tr="teras = 0" trCol={C.muted} />

        {/* ===== baris 5: degenerasi ===== */}
        <g opacity={lv}>
          <line x1={250} y1={850} x2={250} y2={560} stroke={C.muted} strokeWidth={3} />
          <path d="M240,576 L250,556 L260,576" fill="none" stroke={C.muted} strokeWidth={3} />
          <SyText x={250} y={532} parts={[['E']]} size={30} color={C.muted} font="serif" italic />
          <Lvl x={420} y={700 - gap} w={170} color={C.gold} t={t} lit={merge} />
          <Lvl x={640} y={700 + gap} w={170} color={C.gold} t={t} lit={merge} />
          <SyText x={420} y={700 - gap - 40} parts={[['p'], ['x', 'sub']]} size={34} color={C.ink} font="serif" italic />
          <SyText x={640} y={700 + gap - 40} parts={[['p'], ['y', 'sub']]} size={34} color={C.ink} font="serif" italic />
          <SyText x={530} y={800} parts={[['tanpa simetri: boleh beda?']]} size={28} color={C.muted} opacity={wob} />
          <g opacity={merge}>
            <rect x={770} y={672} width={84} height={56} rx={28} fill="rgba(10,14,30,0.9)" stroke={C.mint} strokeWidth={2.5} />
            <SyText x={812} y={699} parts={[['e']]} size={36} color={C.mint} font="serif" italic />
            <SyText x={530} y={800} parts={[['energi sama — terkunci di irep E']]} size={30} color={C.mint} />
          </g>
          <SyText x={980} y={700} parts={[['dipaksa simetri']]} size={34} color={C.gold} weight={700} opacity={forced} />
        </g>
      </Stage>

      <Formula x={850} y={790} p={slot(t, word(3, 22) - 0.2, cue(4))} accent={C.gold} size={56}>
        χ(C<Sub>3</Sub>) = 2 cos 120° = <span style={{color: C.red}}>−1</span>
      </Formula>
      <Formula x={850} y={790} p={slot(t, word(4, 18) - 0.2, cue(5))} accent={C.cyan} size={56}>
        χ(σ<Sub>v</Sub>) = 1 + (−1) = <span style={{color: C.muted}}>0</span>
      </Formula>
    </AbsoluteFill>
  );
};
