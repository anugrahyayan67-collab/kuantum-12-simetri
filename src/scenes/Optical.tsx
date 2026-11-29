import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Frac, Glow, Label, Stage, Sub, V} from '../components/primitives';
import {SmallCell, Vec2} from '../components/gF';
import {Tx} from '../components/gE';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 50: aktivitas optik. Linear = L + R melingkar (amplitudo sama); n_L ≠ n_R → beda fase δ
// → bidang resultan berputar α = δ/2. Akiral: operasi tak wajar menukar L ⇄ R → α = 0.
// Enantiomer ±α, rasemat 0; [α] = α/(l·c); ee = [α]sampel/[α]murni × 100 %.

const W = 2 * Math.PI * 0.45;
const UP = -Math.PI / 2; // arah "atas" di layar

/** Diagram fasor: dua vektor melingkar (L sian, R merah muda) dan jumlahnya (emas). */
const Phasor: React.FC<{x: number; y: number; R: number; t: number; alpha: number; opacity?: number; parts?: number; showLR?: number; label?: string; labelCol?: string}> = ({
  x,
  y,
  R,
  t,
  alpha,
  opacity = 1,
  showLR = 1,
  label,
  labelCol = C.gold,
}) => {
  if (opacity <= 0.003) return null;
  const r = R * 0.5;
  const aL = UP + W * t + alpha;
  const aR = UP - W * t + alpha;
  const L = [r * Math.cos(aL), r * Math.sin(aL)];
  const Rv = [r * Math.cos(aR), r * Math.sin(aR)];
  const S = [L[0] + Rv[0], L[1] + Rv[1]];
  const ax = [Math.cos(UP + alpha), Math.sin(UP + alpha)];
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={R + 14} fill="rgba(10,14,30,0.6)" stroke={C.faint} strokeWidth={2} />
      {/* bidang polarisasi */}
      <line x1={x - ax[0] * R} y1={y - ax[1] * R} x2={x + ax[0] * R} y2={y + ax[1] * R} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={0.55} />
      {/* acuan vertikal */}
      <line x1={x} y1={y - R - 8} x2={x} y2={y - R + 14} stroke={C.muted} strokeWidth={3} opacity={0.7} />
      <g opacity={showLR}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={C.cyan} strokeWidth={2} strokeOpacity={0.35} />
        <Vec2 x1={x} y1={y} x2={x + L[0]} y2={y + L[1]} color={C.cyan} width={5} head={16} />
        <circle cx={x + L[0]} cy={y + L[1]} r={r} fill="none" stroke={C.pink} strokeWidth={2} strokeOpacity={0.3} />
        <Vec2 x1={x + L[0]} y1={y + L[1]} x2={x + S[0]} y2={y + S[1]} color={C.pink} width={5} head={16} />
      </g>
      <Vec2 x1={x} y1={y} x2={x + S[0]} y2={y + S[1]} color={C.gold} width={7} head={20} />
      {label ? (
        <text x={x} y={y + R + 50} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={600} fontSize={26} fill={labelCol}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

export const Optical: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);
  const fadeAt = (a: number, d = 0.5) => 1 - ramp(t, a - d, a, EASE_IN_OUT);
  const D2R = Math.PI / 180;

  /* baris 0: fasor besar */
  const bigIn = ramp(t, 0.2, 1.0) * fadeAt(cue(1) + 0.4, 0.8);
  const lrP = ap(wordOf(0, 'melingkar'));
  const lLab = ap(wordOf(0, 'kiri'));
  const rLab = ap(wordOf(0, 'kanan'));
  const sumLab = ap(wordOf(0, 'amplitudo'));

  /* baris 1–3: polarimeter */
  const polIn = ramp(t, cue(1) - 0.1, cue(1) + 0.8) * fadeAt(cue(4) + 0.3, 0.8);
  const nDiff = ap(wordOf(1, 'Indeks'));
  const lagGrow = ramp(t, cue(2) + 0.3, wordOf(2, 'berputar') + 0.3, EASE_IN_OUT);
  const achiral = ramp(t, cue(3) - 0.2, cue(3) + 1.2, EASE_IN_OUT);
  const alphaOut = 28 * D2R * lagGrow * (1 - achiral);
  const arcP = ap(wordOf(2, 'berputar')) * (1 - achiral);
  const rotLab = ap(wordOf(2, 'rotasi')) * (1 - achiral);
  const mirror = ap(wordOf(3, 'menukar')) * fadeAt(cue(4) + 0.3, 0.8);

  /* baris 4: enantiomer & rasemat */
  const enIn = ap(cue(4) + 0.3, 0.8) * fadeAt(cue(5) + 0.3, 0.8);
  const racP = ap(wordOf(4, 'rasemat'));

  /* baris 5–6: rumus */
  const specCard = slot(t, wordOf(5, 'rotasi', 0) - 0.2, cue(6) - 0.2);
  const cellIn = ap(cue(5) + 0.3, 0.8) * fadeAt(cue(6) + 0.3, 0.8);
  const eeCard = ap(wordOf(6, 'kelebihan', 0) - 0.2, 0.7);
  const exP = ap(wordOf(6, 'Sampel', 1), 0.8);
  const ex50 = ap(wordOf(6, 'lima'), 0.6);

  // gelombang di dalam sel (dua komponen dengan panjang gelombang berbeda)
  const wave = (y0: number, lam: number, col: string, ph: number) => {
    const pts: string[] = [];
    for (let k = 0; k <= 80; k++) {
      const x = 720 + (460 * k) / 80;
      pts.push(`${k ? 'L' : 'M'}${x.toFixed(1)},${(y0 + 18 * Math.sin(((x - 720) / lam) * 2 * Math.PI - t * 4 + ph)).toFixed(1)}`);
    }
    return <path d={pts.join(' ')} fill="none" stroke={col} strokeWidth={3} opacity={0.8} />;
  };

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* ===== fasor besar ===== */}
        <g opacity={bigIn}>
          <Glow x={600} y={470} r={360 + 30 * Math.sin(t * 1.3)} color="gold" opacity={0.08 + 0.04 * Math.sin(t * 2.8)} />
          <Phasor x={600} y={470} R={230} t={t} alpha={0} showLR={0.35 + 0.65 * lrP} />
          <Label x={1180} y={360} size={34} color={C.cyan} weight={700} opacity={lLab}>
            putar kiri (L)
          </Label>
          <Label x={1180} y={430} size={34} color={C.pink} weight={700} opacity={rLab}>
            putar kanan (R)
          </Label>
          <Label x={1180} y={530} size={34} color={C.gold} weight={700} opacity={sumLab}>
            L + R = bergetar di satu bidang
          </Label>
          <Label x={1180} y={590} size={28} color={C.muted} opacity={sumLab}>
            amplitudo sama → jumlahnya linear
          </Label>
        </g>

        {/* ===== polarimeter ===== */}
        <g opacity={polIn}>
          {/* berkas cahaya */}
          <line x1={120} y1={470} x2={1800} y2={470} stroke={C.gold} strokeWidth={6} opacity={0.18} />
          <Phasor x={360} y={470} R={120} t={t} alpha={0} label="masuk" labelCol={C.muted} />
          <SmallCell x={720} y={470} w={460} h={170} tint={C.violet} />
          <g opacity={nDiff}>
            {wave(440, 64, C.cyan, 0)}
            {wave(500, 54, C.pink, 1)}
            <Tx x={950} y={600} parts={[['n'], ['L', 'sub'], [' ≠ n'], ['R', 'sub'], ['  → laju berbeda']]} size={30} color={C.ink} font="serif" italic opacity={1 - achiral} />
          </g>
          <Label x={950} y={350} size={28} color={C.violet} weight={600} opacity={1 - achiral}>
            larutan kiral
          </Label>
          <Label x={950} y={350} size={28} color={C.muted} weight={600} opacity={achiral}>
            larutan akiral
          </Label>
          <Phasor x={1540} y={470} R={120} t={t} alpha={alphaOut} label="keluar" labelCol={C.muted} />
          {/* busur α */}
          {arcP > 0.01 ? (
            <g opacity={arcP}>
              <path
                d={`M ${1540} ${470 - 150} A 150 150 0 0 1 ${1540 + 150 * Math.sin(alphaOut)} ${470 - 150 * Math.cos(alphaOut)}`}
                fill="none"
                stroke={C.gold}
                strokeWidth={4}
              />
              <Tx x={1540 + 80} y={290} parts={[['α']]} size={40} color={C.gold} font="serif" italic />
            </g>
          ) : null}
          <Label x={1540} y={720} size={34} color={C.gold} weight={700} opacity={rotLab}>
            rotasi optik
          </Label>
          <Label x={1540} y={720} size={34} color={C.mint} weight={700} opacity={achiral}>
            α = 0
          </Label>
        </g>
        {/* cermin menukar L ⇄ R */}
        <g opacity={mirror}>
          <rect x={700} y={680} width={500} height={150} rx={22} fill="rgba(10,14,30,0.82)" stroke={C.violet} strokeWidth={2} />
          <line x1={950} y1={700} x2={950} y2={810} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" />
          <Label x={830} y={740} size={34} color={C.cyan} weight={700}>
            L
          </Label>
          <Label x={1070} y={740} size={34} color={C.pink} weight={700}>
            R
          </Label>
          <path d={`M 860 790 Q 950 ${790 + 20 * Math.sin(t * 2)} 1040 790`} fill="none" stroke={C.ink} strokeWidth={3} />
          <Label x={950} y={705} size={22} color={C.muted}>
            operasi tak wajar
          </Label>
        </g>

        {/* ===== enantiomer & rasemat ===== */}
        <g opacity={enIn}>
          <Phasor x={480} y={460} R={130} t={t} alpha={28 * D2R} label="enantiomer (+)" />
          <Phasor x={960} y={460} R={130} t={t} alpha={-28 * D2R} label="enantiomer (−)" />
          <g opacity={racP}>
            <Phasor x={1440} y={460} R={130} t={t} alpha={0} label="rasemat 50 : 50" labelCol={C.mint} />
            <Label x={1440} y={700} size={30} color={C.mint} weight={700}>
              +α − α = 0
            </Label>
          </g>
          <Label x={720} y={700} size={30} color={C.gold} opacity={ap(wordOf(4, 'berlawanan'))}>
            sudut sama, arah berlawanan
          </Label>
        </g>

        {/* ===== sel dengan panjang l ===== */}
        <g opacity={cellIn}>
          <SmallCell x={320} y={560} w={560} h={150} tint={C.violet} />
          <line x1={320} y1={680} x2={880} y2={680} stroke={C.gold} strokeWidth={3} />
          <line x1={320} y1={666} x2={320} y2={694} stroke={C.gold} strokeWidth={3} />
          <line x1={880} y1={666} x2={880} y2={694} stroke={C.gold} strokeWidth={3} />
          <Tx x={600} y={715} parts={[['l (dm)']]} size={30} color={C.gold} font="serif" italic />
          <Tx x={600} y={560} parts={[['c (g/mL)']]} size={30} color={C.violet} font="serif" italic />
        </g>

        {/* ===== contoh ee ===== */}
        <g opacity={exP}>
          {[
            {x: 520, a: 40, lab: 'murni', col: C.gold},
            {x: 920, a: 20, lab: 'sampel', col: C.cyan},
          ].map((d) => (
            <g key={d.lab}>
              <circle cx={d.x} cy={560} r={120} fill="rgba(10,14,30,0.6)" stroke={C.faint} strokeWidth={2} />
              <line x1={d.x} y1={560} x2={d.x} y2={440} stroke={C.muted} strokeWidth={3} strokeDasharray="6 6" />
              <line x1={d.x} y1={560} x2={d.x + 120 * Math.sin(d.a * D2R * ramp(t, wordOf(6, 'Sampel', 1), wordOf(6, 'Sampel', 1) + 1.4, EASE_IN_OUT))} y2={560 - 120 * Math.cos(d.a * D2R * ramp(t, wordOf(6, 'Sampel', 1), wordOf(6, 'Sampel', 1) + 1.4, EASE_IN_OUT))} stroke={d.col} strokeWidth={6} strokeLinecap="round" />
              <Label x={d.x} y={720} size={30} color={d.col} weight={700}>
                {d.lab}
              </Label>
            </g>
          ))}
          <Label x={720} y={800} size={34} color={C.mint} weight={700} opacity={ex50}>
            setengah dari murni → ee = 50 %
          </Label>
        </g>
      </Stage>

      <Formula x={1380} y={560} p={specCard} size={56} accent={C.gold} caption="rotasi jenis: ciri khas setiap senyawa kiral">
        [<V>α</V>] = <Frac n={<V>α</V>} d={<span><V>l</V> · <V>c</V></span>} />
      </Formula>
      <Formula x={1400} y={560} p={eeCard} size={46} accent={C.mint} caption="kelebihan enantiomer">
        ee = <Frac n={<span>[<V>α</V>]<Sub>sampel</Sub></span>} d={<span>[<V>α</V>]<Sub>murni</Sub></span>} /> × 100 %
      </Formula>
    </AbsoluteFill>
  );
};
