import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Stage, Sub} from '../components/primitives';
import {hc, pulse} from '../components/gD';
import {Check} from '../components/moB';
import {lobeD, PhaseP, PhaseS, PoADefs} from '../components/poA';
import {SyText} from '../components/syC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Teorema integral lenyap: ∫f dτ ≠ 0 hanya bila f ⊃ A₁ (Gauss genap: √π ≈ 1,77; x·e^(−x²) ganjil: +0,5 − 0,5 = 0).
// ∫fg ≠ 0 hanya bila Γf × Γg ⊃ A₁ ⇔ Γf = Γg (s + p_z: a₁·a₁ ≠ 0; s + p_x: a₁·b₁ = 0). ∫ψᵢ μ ψf: Γᵢ×Γμ×Γf ⊃ A₁.

type PP = [string, ('sub' | 'sup')?][];
const GX = 700; // pusat grafik
const GY = 560; // sumbu x grafik
const SX = 120; // px per satuan x
const SY = 230; // px per satuan y
const OY = 470;
const SR = 95;
const PL = 150;

const Pill: React.FC<{x: number; y: number; parts: PP; color: string; p: number; w?: number}> = ({x, y, parts, color, p, w = 92}) =>
  p <= 0.001 ? null : (
    <g opacity={Math.min(1, p * 1.4)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * p})`}>
      <rect x={-w / 2} y={-26} width={w} height={52} rx={26} fill="rgba(10,14,30,0.9)" stroke={color} strokeWidth={2.5} />
      <SyText x={0} y={-2} parts={parts} size={32} color={color} font="serif" italic />
    </g>
  );

export const Overlap: React.FC = () => {
  const {t, cue, word: w, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- baris 0: judul ----------
  const intP = ramp(t, 0.3, 1.6) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.3, EASE_IN_OUT));
  const titleP = ramp(t, w(0, 11) - 0.3, w(0, 11) + 0.6);

  // ---------- baris 1–2: grafik fungsi ----------
  const gIn = ramp(t, cue(1) - 0.2, cue(1) + 0.8) * (1 - ramp(t, cue(3) - 0.6, cue(3), EASE_IN_OUT));
  const areaP = ramp(t, w(1, 0) - 0.2, w(1, 5) + 0.3);
  const numP = ramp(t, w(1, 7) - 0.3, w(1, 7) + 0.4, BACK);
  const flip1 = ramp(t, w(1, 13) - 0.2, w(1, 14) + 0.6, EASE_IN_OUT);
  const keepP = ramp(t, w(1, 14) + 0.4, w(1, 14) + 0.9);
  const a1P = ramp(t, w(1, 23) - 0.3, w(1, 23) + 0.5, BACK);
  const m = ramp(t, cue(2) - 0.2, w(2, 4) + 0.4, EASE_IN_OUT); // genap → ganjil
  const flip2 = ramp(t, w(2, 5), w(2, 7) + 0.5, EASE_IN_OUT);
  const posP = ramp(t, w(2, 10) - 0.3, w(2, 10) + 0.5);
  const negP = ramp(t, w(2, 16) - 0.3, w(2, 16) + 0.5);
  const merge = ramp(t, w(2, 20) - 0.2, w(2, 22) + 0.4, EASE_IN_OUT);
  const zero = ramp(t, w(2, 22) - 0.2, w(2, 22) + 0.4, BACK);
  // flip visual: sx = cos(π·flip) — fungsi genap tampak sama, ganjil berganti tanda (warna tertukar)
  const flipA = Math.cos(Math.PI * flip1) * Math.cos(Math.PI * flip2);
  const f = (x: number) => Math.exp(-x * x) * mix(1, 1.7 * x, m);
  const N = 120;
  const xs = Array.from({length: N + 1}, (_, i) => -3 + (6 * i) / N);
  const px = (x: number) => GX + SX * x * flipA;
  const curve = xs.map((x, i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)},${(GY - SY * f(x)).toFixed(1)}`).join(' ');
  const area = (sgn: 1 | -1) =>
    `M${px(-3).toFixed(1)},${GY} ` + xs.map((x) => `L${px(x).toFixed(1)},${(GY - SY * (sgn > 0 ? Math.max(0, f(x)) : Math.min(0, f(x)))).toFixed(1)}`).join(' ') + ` L${px(3).toFixed(1)},${GY} Z`;
  const posCol = hc(m, C.gold, C.gold);
  const evenNum = 1 - m;
  const mirrorVis = Math.max(Math.sin(Math.PI * flip1), Math.sin(Math.PI * flip2), 0.25);

  // ---------- baris 3–4: tumpang tindih ----------
  const panA = ramp(t, w(3, 7) - 0.4, w(3, 8) + 0.4) * (1 - ramp(t, cue(5) - 0.6, cue(5), EASE_IN_OUT));
  const near = ramp(t, w(3, 9) - 0.2, w(3, 10) + 0.8, EASE_IN_OUT);
  const ovA = ramp(t, w(3, 13) - 0.3, w(3, 15) + 0.4);
  const rowA = ramp(t, w(3, 22) - 0.3, w(3, 22) + 0.5, BACK);
  const panB = ramp(t, w(4, 15) - 0.4, w(4, 15) + 0.4) * (1 - ramp(t, cue(5) - 0.6, cue(5), EASE_IN_OUT));
  const nearB = ramp(t, w(4, 15), w(4, 16) + 0.9, EASE_IN_OUT);
  const rowB = ramp(t, w(4, 18) - 0.3, w(4, 18) + 0.5, BACK);
  const posB = ramp(t, w(4, 19) - 0.3, w(4, 19) + 0.4);
  const mergeB = ramp(t, w(4, 21) - 0.2, w(4, 22) + 0.5, EASE_IN_OUT);
  const zeroB = ramp(t, w(4, 22) - 0.2, w(4, 23) + 0.3, BACK);
  const sameLit = pulse(t, w(4, 12), 2.2);
  const sAx = mix(360, 470, near);
  const pAx = mix(760, 650, near);
  const sBx = mix(1180, 1290, nearB);
  const pBx = mix(1560, 1450, nearB);
  const pul = 0.75 + 0.25 * Math.sin(t * 2.6);

  // ---------- baris 5: tiga fungsi ----------
  const tri = ramp(t, cue(5) - 0.1, cue(5) + 0.6) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));
  const triP = [w(5, 4), w(5, 6), w(5, 9)].map((a) => ramp(t, a - 0.3, a + 0.4, BACK));
  const triA1 = ramp(t, w(5, 19) - 0.3, w(5, 20) + 0.4, BACK);
  const triFlow = (t * 0.5) % 1;

  // ---------- baris 6: tiga pertanyaan ----------
  const cards = [w(6, 9), w(6, 13), w(6, 18)].map((a) => ramp(t, a - 0.4, a + 0.4, BACK));
  const qIn = ramp(t, w(6, 5) - 0.3, w(6, 6) + 0.3);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <PoADefs />
        <defs>
          <clipPath id="ov-sa">
            <circle cx={sAx} cy={OY} r={SR} />
          </clipPath>
          <clipPath id="ov-sb">
            <circle cx={sBx} cy={OY} r={SR} />
          </clipPath>
        </defs>
        <Glow x={960} y={470} r={520} color="gold" opacity={0.035 + 0.02 * Math.sin(t * 0.7)} />

        {/* ===== judul ===== */}
        <g opacity={intP}>
          <SyText x={960} y={430} parts={[['∫ f dτ']]} size={140} color={C.gold} font="serif" italic opacity={0.85 + 0.15 * Math.sin(t * 1.6)} />
          <SyText x={960} y={600} parts={[['teorema integral lenyap']]} size={48} color={C.ink} weight={700} opacity={titleP} />
        </g>

        {/* ===== grafik ===== */}
        <g opacity={gIn}>
          <line x1={GX - 3.4 * SX} y1={GY} x2={GX + 3.4 * SX} y2={GY} stroke={C.muted} strokeWidth={2.5} />
          <line x1={GX} y1={GY - SY * 1.15} x2={GX} y2={GY + SY * 0.95} stroke={C.cyan} strokeWidth={8} strokeOpacity={0.18 * mirrorVis} />
          <line x1={GX} y1={GY - SY * 1.15} x2={GX} y2={GY + SY * 0.95} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.4 + 0.6 * mirrorVis} />
          <SyText x={GX + 22} y={GY - SY * 1.15 + 10} parts={[['σ']]} size={34} color={C.cyan} font="serif" italic anchor="start" />
          <path d={area(1)} fill={posCol} opacity={0.35 * areaP * Math.max(evenNum, posP)} />
          <path d={area(-1)} fill={C.violet} opacity={0.4 * areaP * negP} />
          <path d={curve} fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          <SyText x={GX + 3.4 * SX + 24} y={GY} parts={[['x']]} size={30} color={C.muted} font="serif" italic anchor="start" />
          {/* label tanda bagian ganjil */}
          <SyText x={GX + 0.75 * SX * flipA} y={GY - 120} parts={[['+']]} size={44} color={C.gold} weight={800} opacity={posP * m} />
          <SyText x={GX - 0.75 * SX * flipA} y={GY + 120} parts={[['−']]} size={44} color={C.violet} weight={800} opacity={negP * m} />
        </g>
        {/* angka integral (kanan) */}
        <g opacity={gIn}>
          <g opacity={numP * evenNum}>
            <rect x={1340} y={330} width={380} height={110} rx={24} fill="rgba(10,14,30,0.88)" stroke={C.gold} strokeWidth={2.5} />
            <SyText x={1530} y={384} parts={[['∫ f dτ = 1,77']]} size={46} color={C.gold} font="serif" />
            <SyText x={1530} y={480} parts={[['angka tetap setelah σ']]} size={30} color={C.mint} opacity={keepP} />
            <Check x={1760} y={384} p={keepP} r={18} />
            <Pill x={1530} y={570} parts={[['A'], ['1', 'sub'], [' · simetris total']]} color={C.mint} p={a1P} w={330} />
          </g>
          <SyText x={mix(1460, 1530, merge)} y={mix(340, 420, merge)} parts={[['+0,5']]} size={46} color={C.gold} font="serif" weight={700} opacity={posP * m * (1 - merge)} />
          <SyText x={mix(1600, 1530, merge)} y={mix(500, 420, merge)} parts={[['−0,5']]} size={46} color={C.violet} font="serif" weight={700} opacity={negP * m * (1 - merge)} />
          {zero > 0.01 ? <circle cx={1530} cy={420} r={58 + 16 * (1 - zero)} fill="none" stroke={C.red} strokeWidth={3} opacity={zero * 0.7} /> : null}
          <SyText x={1530} y={420} parts={[['∫ = 0']]} size={48} color={C.red} font="serif" italic opacity={zero} />
          <SyText x={1530} y={250} parts={[['berganti tanda oleh cermin']]} size={30} color={C.violet} opacity={ramp(t, w(2, 3) - 0.3, w(2, 3) + 0.5)} />
        </g>

        {/* ===== panel A: s + p_z ===== */}
        <g opacity={panA}>
          <line x1={260} y1={OY} x2={860} y2={OY} stroke={C.faint} strokeWidth={2} strokeDasharray="6 10" />
          <PhaseS x={sAx} y={OY} r={SR} sign={1} t={t} />
          <PhaseP x={pAx} y={OY} L={PL} ang={Math.PI} t={t} />
          {ovA > 0.01 ? <path d={lobeD(pAx, OY, Math.PI, PL)} clipPath="url(#ov-sa)" fill={C.cyan} opacity={0.6 * ovA * pul} stroke={C.cyan} strokeWidth={3} /> : null}
          <SyText x={sAx} y={OY + 135} parts={[['s']]} size={34} color={C.ink} font="serif" italic />
          <SyText x={pAx} y={OY + 135} parts={[['p'], ['z', 'sub']]} size={34} color={C.ink} font="serif" italic />
          <Pill x={sAx} y={OY - 180} parts={[['a'], ['1', 'sub']]} color={C.mint} p={rowA} />
          <Pill x={pAx} y={OY - 180} parts={[['a'], ['1', 'sub']]} color={C.mint} p={rowA} />
          <SyText x={(sAx + pAx) / 2} y={OY - 180} parts={[['×']]} size={36} color={C.mint} opacity={rowA} />
          <SyText x={560} y={OY + 210} parts={[['S ≠ 0  (memuat A'], ['1', 'sub'], [')']]} size={38} color={C.cyan} font="serif" opacity={ovA} />
        </g>

        {/* ===== panel B: s + p_x ===== */}
        <g opacity={panB}>
          <line x1={1080} y1={OY} x2={1680} y2={OY} stroke={C.faint} strokeWidth={2} strokeDasharray="6 10" />
          <PhaseS x={sBx} y={OY} r={SR} sign={1} t={t} />
          <PhaseP x={pBx} y={OY} L={PL} ang={-Math.PI / 2} t={t} />
          {posB > 0.01 ? <path d={lobeD(pBx, OY, -Math.PI / 2, PL)} clipPath="url(#ov-sb)" fill={C.gold} opacity={0.75 * posB * (1 - 0.5 * zeroB)} stroke="#fff3c4" strokeWidth={3} /> : null}
          {posB > 0.01 ? <path d={lobeD(pBx, OY, Math.PI / 2, PL)} clipPath="url(#ov-sb)" fill={C.violet} opacity={0.8 * posB * (1 - 0.5 * zeroB)} stroke="#e2d8ff" strokeWidth={3} /> : null}
          <SyText x={sBx - 30} y={OY + 135} parts={[['s']]} size={34} color={C.ink} font="serif" italic />
          <SyText x={pBx + 60} y={OY + 135} parts={[['p'], ['x', 'sub']]} size={34} color={C.ink} font="serif" italic />
          <Pill x={sBx - 40} y={OY - 180} parts={[['a'], ['1', 'sub']]} color={C.mint} p={rowB} />
          <Pill x={pBx + 60} y={OY - 180} parts={[['b'], ['1', 'sub']]} color={C.red} p={rowB} />
          <SyText x={(sBx + pBx) / 2 + 10} y={OY - 180} parts={[['×']]} size={36} color={C.red} opacity={rowB} />
          <SyText x={mix(1640, 1660, mergeB)} y={mix(OY - 70, OY + 210, mergeB)} parts={[['+']]} size={46} color={C.gold} weight={800} opacity={posB * (1 - mergeB)} />
          <SyText x={mix(1640, 1660, mergeB)} y={mix(OY + 70, OY + 210, mergeB)} parts={[['−']]} size={46} color={C.violet} weight={800} opacity={posB * (1 - mergeB)} />
          <SyText x={1380} y={OY + 210} parts={[['S = 0  (b'], ['1', 'sub'], [' ≠ A'], ['1', 'sub'], [')']]} size={38} color={C.red} font="serif" opacity={zeroB} />
        </g>
        <SyText x={960} y={250} parts={[['irep sama → boleh bertumpang tindih']]} size={32} color={C.mint} opacity={Math.max(sameLit, 0) * panA} />

        {/* ===== tiga fungsi ===== */}
        <g opacity={tri}>
          {(
            [
              [[['ψ'], ['awal', 'sub']], C.cyan, 520],
              [[['μ̂']], C.amber, 960],
              [[['ψ'], ['akhir', 'sub']], C.pink, 1400],
            ] as [PP, string, number][]
          ).map(([pp, col, x], k) => (
            <g key={k} opacity={triP[k]} transform={`translate(${x} 430) scale(${0.85 + 0.15 * triP[k]})`}>
              <rect x={-130} y={-70} width={260} height={140} rx={30} fill="rgba(10,14,30,0.88)" stroke={col} strokeWidth={3} />
              <SyText x={0} y={-4} parts={pp} size={58} color={col} font="serif" italic />
              <SyText x={0} y={110} parts={[[['keadaan awal', 'operator dipol', 'keadaan akhir'][k]]]} size={28} color={C.muted} />
            </g>
          ))}
          <SyText x={740} y={430} parts={[['×']]} size={56} color={C.ink} opacity={triP[1]} />
          <SyText x={1180} y={430} parts={[['×']]} size={56} color={C.ink} opacity={triP[2]} />
          {/* aliran menuju A₁ */}
          <path d="M520,520 Q960,690 1400,520" fill="none" stroke={C.mint} strokeWidth={3} strokeDasharray="12 12" strokeDashoffset={-triFlow * 24} opacity={triA1} />
          <g opacity={triA1}>
            <rect x={860} y={590} width={200} height={64} rx={32} fill="rgba(94,240,176,0.12)" stroke={C.mint} strokeWidth={3} />
            <SyText x={960} y={621} parts={[['⊃ A'], ['1', 'sub']]} size={40} color={C.mint} font="serif" italic />
          </g>
        </g>

        {/* ===== tiga pertanyaan ===== */}
        <SyText x={960} y={240} parts={[['satu teorema, tiga pertanyaan besar']]} size={38} color={C.gold} weight={700} opacity={qIn} />
        {(
          [
            ['orbital mana', 'yang bergabung?', C.cyan, 'bagian 5'],
            ['getaran mana', 'yang terlihat?', C.amber, 'bagian 6'],
            ['transisi mana', 'yang diizinkan?', C.pink, 'bagian 6'],
          ] as [string, string, string, string][]
        ).map(([a, b, col, tag], k) => {
          const p = cards[k];
          if (p <= 0.001) return null;
          const x = 420 + k * 540;
          const y = 520;
          const br = Math.sin(t * 2 + k);
          return (
            <g key={k} opacity={Math.min(1, p * 1.4)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * p})`}>
              <rect x={-220} y={-210} width={440} height={400} rx={28} fill="rgba(10,14,30,0.85)" stroke={col} strokeWidth={2.5} />
              <rect x={-220} y={-210} width={440} height={6} rx={3} fill={col} />
              {/* ikon */}
              {k === 0 ? (
                <g>
                  <circle cx={-45 + 8 * br} cy={-80} r={50} fill={col} opacity={0.25} stroke={col} strokeWidth={3} />
                  <circle cx={45 - 8 * br} cy={-80} r={50} fill={col} opacity={0.25} stroke={col} strokeWidth={3} />
                </g>
              ) : k === 1 ? (
                <g>
                  <circle cx={-70 - 14 * br} cy={-80} r={24} fill={C.ink} />
                  <circle cx={70 + 14 * br} cy={-80} r={24} fill={C.ink} />
                  <circle cx={0} cy={-80} r={34} fill={C.red} />
                  <line x1={-46 - 14 * br} y1={-80} x2={-34} y2={-80} stroke={col} strokeWidth={6} />
                  <line x1={34} y1={-80} x2={46 + 14 * br} y2={-80} stroke={col} strokeWidth={6} />
                </g>
              ) : (
                <g>
                  <path d="M-100,-40 L100,-40" stroke={C.muted} strokeWidth={4} />
                  <path d="M-100,-130 L100,-130" stroke={C.muted} strokeWidth={4} />
                  <path d={`M-20,-48 L-20,-118`} stroke={col} strokeWidth={5} markerEnd="url(#arrow-red)" />
                  <path d={`M40,-85 q12,-14 24,0 t24,0 t24,0`} fill="none" stroke={col} strokeWidth={4} opacity={0.6 + 0.4 * br} />
                </g>
              )}
              <SyText x={0} y={40} parts={[[a]]} size={38} color={C.ink} weight={700} />
              <SyText x={0} y={90} parts={[[b]]} size={34} color={col} />
              <SyText x={0} y={150} parts={[[tag]]} size={24} color={C.muted} font="mono" />
            </g>
          );
        })}
      </Stage>

      <Formula x={960} y={790} p={slot(t, w(1, 15) - 0.3, cue(2))} accent={C.mint} size={56}>
        ∫ <i>f</i> d<i>τ</i> ≠ 0 hanya bila <i>f</i> ⊃ <span style={{color: C.mint}}>A<Sub>1</Sub></span>
      </Formula>
      <Formula x={960} y={790} p={slot(t, w(3, 16) - 0.3, cue(4) + 3)} accent={C.cyan} size={56}>
        ∫ <i>f g</i> d<i>τ</i> ≠ 0 hanya bila Γ<Sub>f</Sub> × Γ<Sub>g</Sub> ⊃ <span style={{color: C.mint}}>A<Sub>1</Sub></span>
      </Formula>
      <Formula x={960} y={790} p={slot(t, cue(4) + 3, cue(5))} accent={C.mint} size={58}>
        Γ<Sub>f</Sub> × Γ<Sub>g</Sub> ⊃ A<Sub>1</Sub> ⇔ Γ<Sub>f</Sub> = Γ<Sub>g</Sub>
      </Formula>
      <Formula x={960} y={790} p={slot(t, w(5, 15) - 0.3, cue(6))} accent={C.pink} size={56}>
        Γ<Sub>awal</Sub> × Γ<Sub>μ</Sub> × Γ<Sub>akhir</Sub> ⊃ <span style={{color: C.mint}}>A<Sub>1</Sub></span>
      </Formula>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <Check x={1100} y={621} p={triA1 * tri} r={18} />
      </svg>
    </AbsoluteFill>
  );
};
