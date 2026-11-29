import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Formula, Glow, Stage} from '../components/primitives';
import {GcDefs, MirrorLine, TX, TopNH3, hpos, op2, type Op2, type P, type V2} from '../components/gC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 19: C₃v tidak komutatif. Posisi tetap P1 (atas), P2 (kiri bawah), P3 (kanan bawah); C₃ berlawanan jarum jam (tampak atas).
// Kiri: C₃ dulu lalu σv(1) = σv·C₃ → H2 tetap → setara cermin melalui posisi 2.
// Kanan: σv(1) dulu lalu C₃ = C₃·σv → H3 tetap → setara cermin melalui posisi 3.
const C3: Op2 = {k: 'C', ang: 120};
const SV1: Op2 = {k: 's', phi: 90};
const R = 130;

const RotArc: React.FC<{cx: number; cy: number; r: number; p: number; glow: number}> = ({cx, cy, r, p, glow}) => {
  if (glow <= 0.01) return null;
  const a0 = -20;
  const a1 = a0 + 120 * Math.max(0.08, p);
  const pt = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = pt(a0);
  const [x1, y1] = pt(a1);
  return (
    <path
      d={`M${x0},${y0} A${r},${r} 0 0 0 ${x1},${y1}`}
      fill="none"
      stroke={C.gold}
      strokeWidth={4}
      strokeLinecap="round"
      markerEnd="url(#arrow-gold)"
      opacity={glow}
    />
  );
};

const StepTag: React.FC<{x: number; y: number; n: string; parts: P; color: string; p: number; lit: number}> = ({x, y, n, parts, color, p, lit}) =>
  p <= 0.002 ? null : (
    <g opacity={Math.min(1, p * 1.5)}>
      <rect x={x - 95} y={y - 30} width={190} height={60} rx={30} fill="rgba(10,14,30,0.9)" stroke={color} strokeOpacity={0.4 + 0.6 * lit} strokeWidth={2 + lit} />
      <text x={x - 62} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={26} fill={C.muted}>
        {n}
      </text>
      <TX x={x + 18} y={y} parts={parts} size={34} color={color} italic />
    </g>
  );

export const C3v: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- pembuka: satu amonia besar ----------
  const intro = ramp(t, -0.3, 1.0);
  const split = ramp(t, cue(2) - 0.8, cue(2) + 0.4, EASE_IN_OUT);
  const nums = ramp(t, wordOf(1, 'nomor') - 0.3, wordOf(1, 'nomor') + 0.5);
  const hiT = [wordOf(1, 'satu'), wordOf(1, 'dua'), wordOf(1, 'tiga', 1)];
  const hi = hiT.map((x) => Math.sin(Math.PI * ramp(t, x - 0.2, x + 0.9, (y) => y)));
  const badge = ramp(t, wordOf(0, 'tiga') - 0.3, wordOf(0, 'tiga') + 0.5, BACK);

  // ---------- panel kiri: C₃ lalu σv(1) ----------
  const tA1 = wordOf(2, 'tiga');
  const tA2 = wordOf(2, 'sigma');
  const a1 = ramp(t, tA1 - 0.1, tA1 + 1.4, EASE_IN_OUT);
  const a2 = ramp(t, tA2 + 0.1, tA2 + 1.5, EASE_IN_OUT);
  const note = ramp(t, wordOf(2, 'Catat') - 0.2, wordOf(2, 'Catat') + 0.6);
  // ---------- panel kanan: σv(1) lalu C₃ ----------
  const rightIn = ramp(t, cue(3) - 0.4, cue(3) + 0.5);
  const tB1 = wordOf(3, 'sigma');
  const tB2 = wordOf(3, 'baru');
  const b1 = ramp(t, tB1 - 0.1, tB1 + 1.3, EASE_IN_OUT);
  const b2 = ramp(t, tB2 + 0.1, tB2 + 1.5, EASE_IN_OUT);
  const diff = ramp(t, wordOf(3, 'berbeda') - 0.3, wordOf(3, 'berbeda') + 0.5, BACK);
  const eqA = ramp(t, wordOf(3, 'pertama') - 0.2, wordOf(3, 'pertama') + 0.7);
  const eqB = ramp(t, wordOf(3, 'kedua', 1) - 0.2, wordOf(3, 'kedua', 1) + 0.7);
  const formula = ramp(t, cue(4) - 0.2, cue(4) + 0.6);
  const komut = ramp(t, wordOf(4, 'komutatif') - 0.4, wordOf(4, 'komutatif') + 0.4);
  // ---------- akhir: petunjuk degenerasi ----------
  const tEnd = cue(5);
  const dim = 1 - 0.8 * ramp(t, tEnd - 0.2, tEnd + 0.8, EASE_IN_OUT);
  const lvl = ramp(t, tEnd + 0.3, tEnd + 1.3);
  const merge = ramp(t, wordOf(5, 'memaksa') - 0.3, wordOf(5, 'memaksa') + 1.4, EASE_IN_OUT);
  const deg2 = ramp(t, wordOf(5, 'berdegenerasi') - 0.3, wordOf(5, 'berdegenerasi') + 0.5, BACK);

  const LX = mix(960, 540, split);
  const RX = 1380;
  const CY = mix(450, 380, split);
  const sc = mix(1.3, 1.15, split);

  const posA: V2[] = [0, 1, 2].map((k) => op2(op2(hpos(k), C3, a1), SV1, a2));
  const posB: V2[] = [0, 1, 2].map((k) => op2(op2(hpos(k), SV1, b1), C3, b2));
  const winA2 = Math.min(ramp(t, tA2 - 0.5, tA2), 1 - ramp(t, tA2 + 1.6, tA2 + 2.4)) * 0.85 + 0.15;
  const winB1 = Math.min(ramp(t, tB1 - 0.5, tB1), 1 - ramp(t, tB1 + 1.4, tB1 + 2.2)) * 0.85 + 0.15;
  const glowA1 = Math.sin(Math.PI * ramp(t, tA1 - 0.3, tA1 + 1.8, (x) => x));
  const glowB2 = Math.sin(Math.PI * ramp(t, tB2 - 0.1, tB2 + 1.9, (x) => x));
  const sway = 0.012 * Math.sin(t * 0.8);
  const rotS = (v: V2): V2 => [v[0] * Math.cos(sway) - v[1] * Math.sin(sway), v[0] * Math.sin(sway) + v[1] * Math.cos(sway)];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <GcDefs />
        <Glow x={LX} y={CY} r={330} color="cyan" opacity={0.07 + 0.03 * Math.sin(t * 0.9)} />
        <Glow x={RX} y={CY} r={330} color="gold" opacity={(0.06 + 0.03 * Math.sin(t * 1.1)) * rightIn} />
        <Motes x={140} y={200} w={1640} h={620} t={t} n={22} color={C.cyan} opacity={0.3} />

        {/* ===== panel kiri ===== */}
        <g opacity={dim * intro}>
          <MirrorLine cx={LX} cy={CY} phi={90} L={R * sc + 50} p={winA2 * split} label={[['σ'], ['v', 'sub'], ['(1)']]} labelOff={1.1} />
          <MirrorLine cx={LX} cy={CY} phi={30} L={R * sc + 50} p={eqA} color={C.mint} />
          <RotArc cx={LX} cy={CY} r={R * sc + 62} p={a1} glow={glowA1} />
          <TopNH3 cx={LX} cy={CY} r={R * sc} pos={posA.map(rotS)} numbers={nums} scale={sc} ghost={split} hiNum={hi} />
          <StepTag x={LX - 110} y={CY + R + 105} n="1." parts={[['C'], ['3', 'sub']]} color={C.gold} p={ramp(t, tA1 - 0.5, tA1)} lit={glowA1} />
          <StepTag x={LX + 110} y={CY + R + 105} n="2." parts={[['σ'], ['v', 'sub'], ['(1)']]} color={C.cyan} p={ramp(t, tA2 - 0.5, tA2)} lit={Math.sin(Math.PI * a2)} />
          <g opacity={note}>
            <TX x={LX} y={CY + R + 158} parts="akhir: 3 di atas, 2 tetap, 1 kanan" size={28} color={C.muted} font="sans" weight={500} />
          </g>
          <g opacity={eqA}>
            <TX x={LX} y={CY + R + 200} parts={[['= σ'], ['v', 'sub'], [' melalui posisi 2']]} size={32} color={C.mint} font="serif" italic />
          </g>
        </g>
        <g opacity={badge * (1 - split)}>
          <TX x={960} y={175} parts={[['C'], ['3v', 'sub'], ['  ·  amonia dari atas sumbu C'], ['3', 'sub']]} size={36} color={C.gold} font="serif" italic />
        </g>

        {/* ===== panel kanan ===== */}
        <g opacity={dim * rightIn}>
          <line x1={960} y1={250} x2={960} y2={720} stroke={C.faint} strokeWidth={2} strokeDasharray="6 10" />
          <MirrorLine cx={RX} cy={CY} phi={90} L={R * 1.15 + 50} p={winB1} label={[['σ'], ['v', 'sub'], ['(1)']]} labelOff={1.1} />
          <MirrorLine cx={RX} cy={CY} phi={150} L={R * 1.15 + 50} p={eqB} color={C.mint} />
          <RotArc cx={RX} cy={CY} r={R * 1.15 + 62} p={b2} glow={glowB2} />
          <TopNH3 cx={RX} cy={CY} r={R * 1.15} pos={posB.map(rotS)} numbers={1} scale={1.15} ghost={1} />
          <StepTag x={RX - 110} y={CY + R + 105} n="1." parts={[['σ'], ['v', 'sub'], ['(1)']]} color={C.cyan} p={ramp(t, tB1 - 0.5, tB1)} lit={Math.sin(Math.PI * b1)} />
          <StepTag x={RX + 110} y={CY + R + 105} n="2." parts={[['C'], ['3', 'sub']]} color={C.gold} p={ramp(t, tB2 - 0.5, tB2)} lit={glowB2} />
          <g opacity={diff}>
            <TX x={RX} y={CY + R + 158} parts="akhir: 2 di atas, 1 kiri, 3 tetap" size={28} color={C.muted} font="sans" weight={500} />
          </g>
          <g opacity={eqB}>
            <TX x={RX} y={CY + R + 200} parts={[['= σ'], ['v', 'sub'], [' melalui posisi 3']]} size={32} color={C.mint} font="serif" italic />
          </g>
          <g opacity={diff}>
            <circle cx={960} cy={CY} r={40} fill="rgba(10,14,30,0.92)" stroke={C.red} strokeWidth={3} />
            <text x={960} y={CY + 2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontSize={48} fill={C.red}>
              ≠
            </text>
          </g>
        </g>

        {/* ===== degenerasi ===== */}
        <g opacity={lvl}>
          <rect x={1340} y={240} width={420} height={460} rx={22} fill="rgba(14,20,44,0.88)" stroke={C.violet} strokeOpacity={0.5} strokeWidth={2} />
          <TX x={1550} y={285} parts="tingkat energi amonia" size={28} color={C.muted} font="sans" weight={500} />
          <line x1={1380} y1={650} x2={1380} y2={330} stroke={C.muted} strokeWidth={2} markerEnd="url(#arrow-muted)" />
          <TX x={1400} y={340} parts="E" size={26} color={C.muted} italic anchor="start" />
          <line x1={1460} y1={600} x2={1640} y2={600} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
          <TX x={1690} y={600} parts={[['a'], ['1', 'sub']]} size={32} color={C.ink} italic />
          {[0, 1].map((k) => {
            const y = mix(k ? 420 : 470, 445, merge);
            const x0 = mix(k ? 1500 : 1460, 1460, merge);
            return <line key={k} x1={x0} y1={y + (k ? -5 : 5) * merge} x2={x0 + 180 - (k ? 40 : 0) * (1 - merge)} y2={y + (k ? -5 : 5) * merge} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />;
          })}
          <g opacity={deg2}>
            <TX x={1690} y={445} parts="e" size={32} color={C.gold} italic />
            <TX x={1550} y={385} parts="×2 · berdegenerasi" size={28} color={C.gold} font="sans" weight={600} />
          </g>
        </g>
      </Stage>
      <Formula x={mix(960, 760, lvl)} y={812} p={formula} accent={C.red} size={60} caption={<span style={{opacity: komut}}>urutan penting → grup tidak komutatif</span>}>
        <i style={{color: C.cyan}}>σ</i>
        <sub style={{fontSize: '0.62em', verticalAlign: '-0.32em', lineHeight: 0, color: C.cyan}}>v</sub>
        <span> · </span>
        <i style={{color: C.gold}}>C</i>
        <sub style={{fontSize: '0.62em', verticalAlign: '-0.32em', lineHeight: 0, color: C.gold}}>3</sub>
        <span style={{color: C.red}}> ≠ </span>
        <i style={{color: C.gold}}>C</i>
        <sub style={{fontSize: '0.62em', verticalAlign: '-0.32em', lineHeight: 0, color: C.gold}}>3</sub>
        <span> · </span>
        <i style={{color: C.cyan}}>σ</i>
        <sub style={{fontSize: '0.62em', verticalAlign: '-0.32em', lineHeight: 0, color: C.cyan}}>v</sub>
      </Formula>
    </AbsoluteFill>
  );
};
