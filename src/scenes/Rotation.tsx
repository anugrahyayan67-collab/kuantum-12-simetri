import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Frac, Glow, Label, Stage, Sub, Sup} from '../components/primitives';
import {Render3D, SvgChem, VbDefs, type Cam} from '../components/vbC';
import {BENZENE, H2O, NH3, at2D, axis3D, rotArrow3D, symMol} from '../components/syA';
import {SyText} from '../components/syC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 03: identitas E (seperti nol) → Cₙ = 360°/n (piringan) → H₂O C₂, NH₃ C₃, benzena C₆ (langkah 60°)
// → Cₙᵏ, Cₙⁿ = E → C₆² = C₃, C₆³ = C₂ di sumbu yang sama → sumbu utama = z, berlawanan jarum jam dari +z.
const W2 = H2O();
const AM = NH3();
const BZ = BENZENE();
const PY = 560;
const PX = [380, 960, 1500];
const DIAL_N = [2, 3, 4, 6];
const FX = 1400;
const FY = 250;

/** Sudut bertahap: `n` langkah sebesar `step` derajat, tiap langkah `per` detik mulai t0. */
const steps = (t: number, t0: number, n: number, step: number, per: number, move = 0.65) => {
  let a = 0;
  for (let k = 0; k < n; k++) a += step * ramp(t, t0 + k * per, t0 + k * per + per * move, EASE_IN_OUT);
  return a;
};

/** Piringan 360°/n: n jari-jari, satu sektor emas, penunjuk yang menyapu sektor itu berulang. */
const Dial: React.FC<{x: number; y: number; r: number; t: number; p: number}> = ({x, y, r, t, p}) => {
  const per = 2.0;
  const u = Math.max(0, t) / per;
  return (
    <g opacity={p}>
      <circle cx={x} cy={y} r={r} fill="rgba(12,18,40,0.6)" stroke={C.faint} strokeWidth={3} />
      <circle cx={x} cy={y} r={r + 14} fill="none" stroke={C.gold} strokeOpacity={0.25} strokeWidth={2} strokeDasharray="4 10" strokeDashoffset={-t * 12} />
      {DIAL_N.map((n, k) => {
        const d = Math.abs(((((u - k) % 4) + 4 + 2) % 4) - 2);
        const w = Math.max(0, Math.min(1, 1.6 - 1.6 * d));
        if (w <= 0.005) return null;
        const ang = (2 * Math.PI) / n;
        const loc = (((u - k) % 4) + 4) % 4;
        const sweep = ang * EASE_IN_OUT(Math.max(0, Math.min(1, (loc + 0.45) / 0.9)));
        const a0 = -Math.PI / 2;
        const pt = (a: number, rr: number) => `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
        return (
          <g key={n} opacity={w}>
            <path d={`M${x},${y} L${pt(a0, r)} A${r},${r} 0 ${ang > Math.PI ? "1" : "0"} 1 ${pt(a0 + ang, r)} Z`} fill={C.gold} fillOpacity={0.16} />
            {Array.from({length: n}, (_, j) => (
              <line key={j} x1={x} y1={y} x2={x + r * Math.cos(a0 + j * ang)} y2={y + r * Math.sin(a0 + j * ang)} stroke={C.muted} strokeWidth={2.5} />
            ))}
            {Array.from({length: n}, (_, j) => (
              <circle key={j} cx={x + r * Math.cos(a0 + j * ang)} cy={y + r * Math.sin(a0 + j * ang)} r={11} fill="#f2f5ff" stroke="#0b1022" strokeWidth={2} />
            ))}
            <line x1={x} y1={y} x2={x + r * 0.86 * Math.cos(a0 + sweep)} y2={y + r * 0.86 * Math.sin(a0 + sweep)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
            <text x={x} y={y + r + 62} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontSize={40} fontWeight={600} fill={C.ink}>
              <tspan fontFamily={FONT.serif} fontStyle="italic">n</tspan> = {n}
              <tspan fill={C.gold}> → {360 / n}°</tspan>
            </text>
          </g>
        );
      })}
      <circle cx={x} cy={y} r={9} fill={C.gold} />
    </g>
  );
};

export const Rotation: React.FC = () => {

export const Rotation: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- E ----------
  const eMol = ramp(t, -0.3, 1.0, BACK) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.3, EASE_IN_OUT));
  const fE = slot(t, 0.3, cue(1));
  const zero = ramp(t, wordOf(0, 'apa-apa') - 0.3, wordOf(0, 'apa-apa') + 0.5);
  const nol = ramp(t, wordOf(0, 'nol') - 0.3, wordOf(0, 'nol') + 0.5) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.2, EASE_IN_OUT));
  const grupLab = ramp(t, wordOf(0, 'grup') - 0.3, wordOf(0, 'grup') + 0.5) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.2, EASE_IN_OUT));
  const camE: Cam = {cx: 700, cy: 520 + 6 * Math.sin(t * 0.8), s: 200, yaw: 0.45 + 0.3 * Math.sin(t * 0.35), pitch: -0.3};

  // ---------- Cₙ & piringan ----------
  const dial = ramp(t, cue(1) - 0.2, cue(1) + 0.8) * (1 - ramp(t, cue(2) - 0.5, cue(2) + 0.2, EASE_IN_OUT));
  const fCn = slot(t, cue(1), cue(2));
  const lipat = ramp(t, wordOf(1, 'lipat') - 0.3, wordOf(1, 'lipat') + 0.5);

  // ---------- tiga panel ----------
  const panelsOut = 1 - ramp(t, cue(3) - 0.4, cue(3) + 0.4, EASE_IN_OUT);
  const wIn = ramp(t, wordOf(2, 'Air') - 0.4, wordOf(2, 'Air') + 0.5, BACK) * panelsOut;
  const wRot = ramp(t, wordOf(2, 'seratus') - 0.1, wordOf(2, 'seratus') + 1.9, EASE_IN_OUT);
  const aIn = ramp(t, wordOf(2, 'Amonia') - 0.4, wordOf(2, 'Amonia') + 0.5, BACK) * panelsOut;
  const aRot = ramp(t, wordOf(2, 'Amonia') + 0.5, wordOf(2, 'Amonia') + 2.3, EASE_IN_OUT);
  const tBz = wordOf(2, 'Benzena');
  const bIn = ramp(t, tBz - 0.4, tBz + 0.5, BACK);
  const tB0 = wordOf(2, 'putaran', 1) - 0.1;

  // ---------- benzena di tengah ----------
  const toMid = ramp(t, cue(3) - 0.4, cue(3) + 0.8, EASE_IN_OUT);
  const tK = wordOf(3, 'diulang') - 0.2;
  const kSteps = steps(t, tK, 6, 60, 0.95);
  const fK = slot(t, cue(3), wordOf(3, 'Jelas') - 0.1);
  const fKn = slot(t, wordOf(3, 'Jelas') - 0.1, cue(4));
  const kCount = [1, 2, 3, 4, 5, 6].map((k) => ramp(t, tK + (k - 1) * 0.95 + 0.4, tK + (k - 1) * 0.95 + 0.7) * (k < 6 ? 1 - ramp(t, tK + k * 0.95 + 0.4, tK + k * 0.95 + 0.7) : 1 - ramp(t, cue(4) - 0.4, cue(4) + 0.1, EASE_IN_OUT)));
  // C₆² dan C₆³ (diukur dari kedudukan awal)
  const t120 = wordOf(4, 'seratus');
  const tC3 = wordOf(4, 'tiga', 1);
  const r120 = steps(t, t120 - 0.3, 2, 60, 0.9);
  const reset = ramp(t, tC3 + 0.5, tC3 + 1.3, EASE_IN_OUT);
  const r180 = steps(t, tC3 + 1.5, 3, 60, 0.85);
  const ang4 = mix(r120, r180, reset);
  const fC62 = slot(t, cue(4), tC3 + 1.0);
  const fC63 = slot(t, tC3 + 1.0, cue(5));
  // sumbu yang sama
  const lab6 = ramp(t, wordOf(5, 'enam') - 0.3, wordOf(5, 'enam') + 0.4);
  const lab3 = ramp(t, wordOf(5, 'tiga') - 0.3, wordOf(5, 'tiga') + 0.4);
  const lab2 = ramp(t, wordOf(5, 'dua') - 0.3, wordOf(5, 'dua') + 0.4);
  const labsOut = 1 - ramp(t, cue(6) - 0.3, cue(6) + 0.4, EASE_IN_OUT);
  const fSame = slot(t, cue(5), cue(6));
  // sumbu utama & arah putar
  const main = ramp(t, wordOf(6, 'utama') - 0.4, wordOf(6, 'utama') + 0.5);
  const zLab = ramp(t, wordOf(6, 'z') - 0.4, wordOf(6, 'z') + 0.4, BACK);
  const tArah = wordOf(6, 'Arah');
  const topView = ramp(t, tArah - 0.3, tArah + 1.8, EASE_IN_OUT);
  const ccw = steps(t, tArah + 1.6, 6, 60, 1.25);
  const fMain = slot(t, cue(6), dur + 1);
  const ccwLab = ramp(t, wordOf(6, 'berlawanan') - 0.3, wordOf(6, 'berlawanan') + 0.5);

  // sudut benzena total
  const bAng = steps(t, tB0, 6, 60, 1.05) * (1 - toMid) + toMid * (kSteps + ang4 + ccw);
  // catatan: setelah 6 langkah (360°) kedudukan sama → pergantian ke kSteps tidak terlihat (dicampur saat diam)

  const camW: Cam = {cx: PX[0], cy: PY + 4 * Math.sin(t * 0.8), s: 150, yaw: 0.4 + 0.2 * Math.sin(t * 0.3), pitch: -0.3};
  const camA: Cam = {cx: PX[1], cy: PY + 30 + 4 * Math.sin(t * 0.8 + 1), s: 150, yaw: 0.3 + 0.2 * Math.sin(t * 0.3 + 1), pitch: -0.38};
  const camB: Cam = {
    cx: mix(PX[2], 760, toMid),
    cy: mix(PY + 40, 540, toMid) + 4 * Math.sin(t * 0.8 + 2),
    s: mix(80, 112, toMid),
    yaw: 0.25 + 0.05 * Math.sin(t * 0.3),
    pitch: mix(mix(-0.72, -0.62, toMid), -1.45, topView),
  };

  const wItems = [
    ...axis3D(camW, {dir: [0, 0, 1], len: 1.55, p: wIn}),
    ...rotArrow3D(camW, {at: [0, 0, 1.12], dir: [0, 0, 1], r: 0.48, from: -0.4 + wRot * Math.PI, sweep: Math.PI, p: wIn}),
    ...symMol(camW, W2, {op: {kind: 'C', axis: [0, 0, 1], deg: 180}, p: wRot, numbers: wIn}),
  ];
  const aItems = [
    ...axis3D(camA, {dir: [0, 0, 1], len: 1.55, p: aIn}),
    ...rotArrow3D(camA, {at: [0, 0, 1.12], dir: [0, 0, 1], r: 0.48, from: -0.4 + aRot * 2.094, sweep: 2.094, p: aIn}),
    ...symMol(camA, AM, {op: {kind: 'C', axis: [0, 0, 1], deg: 120}, p: aRot, numbers: aIn}),
  ];
  const sweepK = (Math.PI * (kSteps + ang4)) / 180;
  const bItems = [
    ...axis3D(camB, {dir: [0, 0, 1], len: 2.7, p: bIn, width: 5 + 2 * main, glow: 0.5 + main}),
    ...rotArrow3D(camB, {at: [0, 0, 1.9], dir: [0, 0, 1], r: 0.8, from: -0.4 + (bAng * Math.PI) / 180, sweep: 1.6, p: bIn * (1 - topView)}),
    ...rotArrow3D(camB, {at: [0, 0, 0], dir: [0, 0, 1], r: 3.15, from: 0, sweep: Math.max(0.01, sweepK), p: bIn * toMid * Math.min(1, sweepK * 4) * (1 - topView), width: 4}),
    ...rotArrow3D(camB, {at: [0, 0, 0.2], dir: [0, 0, 1], r: 3.2, from: (ccw * Math.PI) / 180, sweep: 4.4, p: bIn * topView, width: 5}),
    ...symMol(camB, BZ, {op: {kind: 'C', axis: [0, 0, 1], deg: bAng}, p: 1, numbers: bIn, hR: 0.25}),
  ];

  const tW2 = at2D(camW, [0, 0, 1.55]);
  const tA2 = at2D(camA, [0, 0, 1.55]);
  const tB2 = at2D(camB, [0, 0, 2.7]);
  const act = (p: number) => p * (1 - 0.0 * toMid);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        {/* E: molekul diam (hanya bergoyang pelan) */}
        <Glow x={700} y={520} r={330} color="white" opacity={0.08 * eMol} />
        <Render3D items={symMol(camE, W2, {numbers: eMol})} opacity={eMol} />
        <g opacity={zero * eMol}>
          <circle cx={700} cy={520} r={250} fill="none" stroke={C.ink} strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="10 12" strokeDashoffset={-t * 6} />
          <Label x={700} y={815} size={32} color={C.ink} weight={600}>
            putar 0° · semua atom diam
          </Label>
        </g>

        {/* piringan Cₙ */}
        <Dial x={700} y={520} r={175} t={t - cue(1)} p={dial} />

        {/* panel */}
        {[0, 1, 2].map((i) => (
          <Glow key={i} x={i === 2 ? camB.cx : PX[i]} y={i === 2 ? camB.cy : PY} r={300} color="gold" opacity={0.1 * [wIn, aIn, bIn][i]} />
        ))}
        <Render3D items={wItems} opacity={act(wIn)} />
        <Render3D items={aItems} opacity={act(aIn)} />
        <Render3D items={bItems} />
        <g opacity={wIn}>
          <SvgChem x={PX[0]} y={845} size={36} parts={[['H'], ['2', 'sub'], ['O  ·  C'], ['2', 'sub'], ['  180°']]} color={C.ink} />
        </g>
        <g opacity={aIn}>
          <SvgChem x={PX[1]} y={845} size={36} parts={[['NH'], ['3', 'sub'], ['  ·  C'], ['3', 'sub'], ['  120°']]} color={C.ink} />
        </g>
        <g opacity={bIn * panelsOut}>
          <SvgChem x={PX[2]} y={845} size={36} parts={[['C'], ['6', 'sub'], ['H'], ['6', 'sub'], ['  ·  C'], ['6', 'sub'], ['  60°']]} color={C.ink} />
        </g>

        {/* penghitung k */}
        {[1, 2, 3, 4, 5, 6].map((k) => (
          <g key={k} opacity={kCount[k - 1]}>
            <SyText x={1200} y={560} parts={k < 6 ? [['C'], ['6', 'sub'], [String(k), 'sup']] : [['C'], ['6', 'sub'], ['6', 'sup'], [' = E']]} size={64} color={k < 6 ? C.gold : C.mint} font="serif" italic anchor="start" />
            <Label x={1200} y={630} size={30} color={C.muted} anchor="start">
              {`${k} × 60° = ${k * 60}°`}
            </Label>
          </g>
        ))}
        {/* label sumbu yang sama */}
        <g opacity={labsOut}>
          <SyText x={tB2.x + 30} y={tB2.y + 10} parts={[['C'], ['6', 'sub']]} size={40} color={C.gold} font="serif" italic anchor="start" opacity={lab6} />
          <SyText x={tB2.x + 30} y={tB2.y + 62} parts={[['C'], ['3', 'sub']]} size={40} color={C.gold} font="serif" italic anchor="start" opacity={lab3} />
          <SyText x={tB2.x + 30} y={tB2.y + 114} parts={[['C'], ['2', 'sub']]} size={40} color={C.gold} font="serif" italic anchor="start" opacity={lab2} />
        </g>
        {/* z & sumbu utama */}
        <text x={tB2.x + 24} y={tB2.y - 18} fontFamily={FONT.serif} fontStyle="italic" fontWeight={600} fontSize={52} fill={C.gold} opacity={zLab * (1 - topView)} dominantBaseline="central">
          z
        </text>
        <Label x={tB2.x - 30} y={tB2.y - 4} size={30} color={C.gold} weight={700} anchor="end" opacity={main * (1 - topView)}>
          sumbu utama
        </Label>
        <g opacity={topView}>
          <circle cx={camB.cx} cy={camB.cy} r={16} fill="#0b1022" stroke={C.gold} strokeWidth={3} />
          <circle cx={camB.cx} cy={camB.cy} r={5} fill={C.gold} />
          <Label x={camB.cx + 36} y={camB.cy - 30} size={30} color={C.gold} weight={600} anchor="start" font="serif" italic>
            +z ke arah kita
          </Label>
        </g>
        <Label x={1330} y={600} size={32} color={C.ink} weight={600} opacity={ccwLab}>
          dilihat dari ujung +z:
        </Label>
        <Label x={1330} y={648} size={36} color={C.gold} weight={700} opacity={ccwLab}>
          berlawanan jarum jam ↺
        </Label>
        <Label x={tW2.x} y={tW2.y - 30} size={1} opacity={0}>
          {''}
        </Label>
        <Label x={tA2.x} y={tA2.y - 30} size={1} opacity={0}>
          {''}
        </Label>
      </Stage>

      <Formula x={FX} y={FY} p={fE} accent={C.ink} caption="identitas · tidak melakukan apa-apa">
        <i>E</i>
      </Formula>
      <Card x={FX} y={440} opacity={nol} scale={0.94 + 0.06 * nol} accent={C.mint} style={{padding: '16px 30px'}}>
        <div style={{fontSize: 30, color: C.muted}}>seperti angka nol dalam penjumlahan</div>
        <div style={{fontSize: 48, fontFamily: FONT.serif, textAlign: 'center', marginTop: 4}}>
          <i>a</i> + 0 = <i>a</i>
        </div>
      </Card>
      <Card x={FX} y={610} opacity={grupLab} accent={C.gold} style={{padding: '12px 26px'}}>
        <div style={{fontSize: 28}}>wajib ada agar operasi membentuk <b style={{color: C.gold}}>grup</b></div>
      </Card>
      <Formula x={FX} y={FY} p={fCn} caption={<span style={{opacity: lipat}}>sumbu putar lipat <i>n</i></span>}>
        C<Sub>n</Sub> : putar <Frac n="360°" d={<i>n</i>} />
      </Formula>
      <Formula x={FX} y={FY} p={fK} caption={<>C<Sub>n</Sub> diulang <i>k</i> kali</>}>
        C<Sub>n</Sub>
        <Sup>k</Sup>
      </Formula>
      <Formula x={FX} y={FY} p={fKn} accent={C.mint} caption="diulang n kali → kembali ke awal">
        C<Sub>n</Sub>
        <Sup>n</Sup> = <i>E</i>
      </Formula>
      <Formula x={FX} y={FY} p={fC62} caption="2 × 60° = 120°">
        C<Sub>6</Sub>
        <Sup>2</Sup> = C<Sub>3</Sub>
      </Formula>
      <Formula x={FX} y={FY} p={fC63} caption="3 × 60° = 180°">
        C<Sub>6</Sub>
        <Sup>3</Sup> = C<Sub>2</Sub>
      </Formula>
      <Formula x={FX} y={FY} p={fSame} caption="satu garis, tiga sumbu">
        C<Sub>6</Sub> ⊃ C<Sub>3</Sub>, C<Sub>2</Sub>
      </Formula>
      <Formula x={FX} y={FY} p={fMain} caption={<>sumbu dengan <i>n</i> terbesar</>}>
        sumbu utama <span style={{color: C.gold}}>→</span> <i>z</i>
      </Formula>
    </AbsoluteFill>
  );
};
