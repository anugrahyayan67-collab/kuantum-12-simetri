import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {BACK, EASE_IN_OUT, cyc, mix, rand, ramp, slot} from '../anim';
import {Card, Formula, Glow, Label, Part, Stage} from '../components/primitives';
import {ArcRods, Beaker, IRMorph} from '../components/gA';
import {C60_PENTS, C60_PTS, SyDefs, SyText, axisItem, c60Items} from '../components/syC';
import {apply, rotM} from '../components/syA';
import {Render3D, add, mul, norm, type Cam, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Pembuka: teka-teki C₆₀ — busur listrik → serbuk hitam → larutan merah anggur → bola C₆₀
// → 3·60 − 6 = 174 mode → spektrum IR yang diharapkan (kusut) berubah menjadi 4 pita tajam
// (527, 577, 1183, 1429 cm⁻¹) → "sudah diramalkan, hanya dari bentuk" → teori grup.

const PENT_C: V3[] = C60_PENTS.map((f) => norm(mul(f.reduce<V3>((s, i) => add(s, C60_PTS[i]), [0, 0, 0]), 1 / 5)));
// enam sumbu C₅ (pasangan segilima berseberangan)
const C5_AXES: V3[] = PENT_C.filter((v, i) => PENT_C.findIndex((w) => Math.abs(w[0] + v[0]) + Math.abs(w[1] + v[1]) + Math.abs(w[2] + v[2]) < 1e-3) > i);
const AX0 = C5_AXES[0];
const R60 = 3.47;
const VIB = C60_PTS.map((_, i) => ({ph: rand(i * 3.7) * 6.28, f: 2.2 + 1.6 * rand(i * 1.3), d: norm([rand(i) - 0.5, rand(i + 9) - 0.5, rand(i + 19) - 0.5] as V3)}));

export const Hook: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- fase A: busur listrik ----------
  const labIn = ramp(t, -0.3, 1.0);
  const labOut = 1 - ramp(t, cue(1) - 0.3, cue(1) + 0.7, EASE_IN_OUT);
  const tYear = wordOf(0, 'Tahun');
  const year = ramp(t, tYear - 0.2, tYear + 0.7);
  const tGraf = wordOf(0, 'grafit');
  const rods = ramp(t, tGraf - 0.6, tGraf + 0.4, BACK);
  const tArc = wordOf(0, 'busur');
  const arcOn = ramp(t, tArc - 0.3, tArc + 0.3) * (1 - 0.6 * ramp(t, wordOf(0, 'larut') - 0.4, wordOf(0, 'larut') + 0.6));
  const tSoot = wordOf(0, 'serbuk');
  const soot = ramp(t, tArc + 0.2, tArc + 1.0);
  const sootLab = ramp(t, tSoot - 0.3, tSoot + 0.5);
  const beaker = ramp(t, tSoot - 1.6, tSoot - 0.6, BACK);
  const tLarut = wordOf(0, 'larut');
  const red = ramp(t, tLarut - 0.1, Math.max(tLarut + 1.8, wordOf(0, 'merah') + 0.6), EASE_IN_OUT);
  const liquid = interpolateColors(red, [0, 0.35, 1], ['#26324f', '#3a2030', '#9b1b43']);
  const redLab = ramp(t, wordOf(0, 'merah') - 0.3, wordOf(0, 'merah') + 0.5);

  // ---------- fase B–F: bola C₆₀ ----------
  const ballIn = ramp(t, wordOf(1, 'Dugaan') - 0.2, wordOf(1, 'enam', 0) + 0.6, BACK);
  const tLeft = cue(2);
  const toLeft = ramp(t, tLeft - 0.4, tLeft + 1.0, EASE_IN_OUT);
  const toCenter = ramp(t, cue(5) - 0.3, cue(5) + 1.2, EASE_IN_OUT);
  const cx = mix(mix(960, 470, toLeft), 960, toCenter);
  const cy = mix(mix(470, 480, toLeft), 430, toCenter);
  const s = mix(mix(78, 60, toLeft), 64, toCenter) * (0.6 + 0.4 * ballIn);
  const cam: Cam = {cx, cy: cy + 5 * Math.sin(t * 0.8), s, yaw: 0.3 + t * 0.16, pitch: -0.35 + 0.08 * Math.sin(t * 0.3), persp: 12};
  const tVib = wordOf(2, 'bergetar');
  const vib = ramp(t, tVib - 0.6, tVib + 0.4) * (1 - ramp(t, cue(3) + 0.5, cue(3) + 2.0, EASE_IN_OUT));
  const tTeori = wordOf(5, 'teori');
  const c5 = ramp(t, tTeori + 0.2, tTeori + 2.4, EASE_IN_OUT);
  const axesP = ramp(t, wordOf(4, 'bentuk') - 0.5, wordOf(4, 'bentuk') + 0.9);
  const axesFade = 1 - 0.75 * ramp(t, cue(5) + 0.2, cue(5) + 1.2, EASE_IN_OUT);
  const ax0Glow = ramp(t, tTeori - 0.6, tTeori + 0.2);
  const R5 = rotM(AX0, (72 * c5 * Math.PI) / 180);
  const tf = (v: V3, i?: number): V3 => {
    let q = apply(R5, v);
    if (i !== undefined && vib > 0.001) {
      const w = VIB[i];
      q = add(q, mul(w.d, 0.16 * vib * Math.sin(t * w.f * 6.28 + w.ph)));
    }
    return q;
  };
  // c60Items memanggil tf per titik tanpa indeks → cari indeks lewat peta
  const idx = new Map(C60_PTS.map((v, i) => [v, i] as const));
  const ballItems = [
    ...c60Items(cam, {tf: (v) => tf(v, idx.get(v)), opacity: ballIn}),
    ...C5_AXES.map((a, k) => {
      const main = k === 0 ? ax0Glow : 0;
      return axisItem(cam, {
        a: mul(a, -(R60 + 1.0)),
        b: mul(a, R60 + 1.0),
        p: axesP,
        width: 3 + 2 * main,
        opacity: ballIn * Math.max(axesFade * 0.85, main),
      });
    }),
  ];
  const lab60 = ramp(t, wordOf(1, 'enam', 1) - 0.3, wordOf(1, 'enam', 1) + 0.5) * (1 - ramp(t, tLeft - 0.6, tLeft + 0.2, EASE_IN_OUT));
  const bola = ramp(t, wordOf(1, 'bola') - 0.3, wordOf(1, 'bola') + 0.5) * (1 - ramp(t, tLeft - 0.6, tLeft + 0.2, EASE_IN_OUT));
  const labSmall = ramp(t, tLeft + 0.6, tLeft + 1.4) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.5, EASE_IN_OUT));

  // ---------- kartu kanan ----------
  const t174a = wordOf(2, 'enam');
  const t174b = wordOf(2, 'seratus');
  const f0 = slot(t, t174a - 0.4, wordOf(3, 'tajam') + 0.2);
  const f1 = slot(t, wordOf(3, 'tajam') + 0.2, cue(4) + 0.3);
  const f2 = slot(t, cue(4) + 0.3, cue(5) + 0.2);
  const rowA = ramp(t, wordOf(4, 'tanpa') - 0.3, wordOf(4, 'tanpa') + 0.5);
  const rowB = ramp(t, wordOf(4, 'bentuk') - 0.3, wordOf(4, 'bentuk') + 0.5);

  // ---------- spektrum ----------
  const tSpek = wordOf(2, 'Spektrum');
  const spIn = ramp(t, tSpek - 0.4, tSpek + 0.4) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.7, EASE_IN_OUT));
  const draw = ramp(t, tSpek - 0.1, tSpek + 2.6, EASE_IN_OUT);
  const tKen = wordOf(3, 'Kenyataannya');
  const morph = ramp(t, tKen - 0.1, tKen + 2.2, EASE_IN_OUT);
  const labels = ramp(t, wordOf(3, 'empat') - 0.2, wordOf(3, 'empat') + 1.8);
  const capA = ramp(t, tSpek + 0.3, tSpek + 1.0) * (1 - morph);
  const capB = ramp(t, tKen + 0.6, tKen + 1.4);

  // ---------- akhir: teori grup ----------
  const tg = ramp(t, tTeori - 0.3, tTeori + 0.7, BACK);
  const tMat = wordOf(5, 'matematika');
  const mat = ramp(t, tMat - 0.3, tMat + 0.5) * (1 - ramp(t, wordOf(5, 'nol') - 0.6, wordOf(5, 'nol') - 0.1, EASE_IN_OUT));
  const nol = ramp(t, wordOf(5, 'nol') - 0.1, wordOf(5, 'nol') + 0.6);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <SyDefs />
        {/* ===== fase A ===== */}
        <g opacity={labIn * labOut}>
          <Label x={700} y={250} size={64} color={C.gold} weight={700} font="mono" opacity={year} spacing={6}>
            1990
          </Label>
          <ArcRods x={700} y={450} t={t} on={arcOn} opacity={rods} />
          <Label x={700} y={540} size={28} color={C.muted} weight={600} opacity={rods}>
            batang grafit
          </Label>
          <Label x={700} y={330} size={30} color={C.cyan} weight={600} opacity={ramp(t, tArc - 0.2, tArc + 0.5)}>
            busur listrik
          </Label>
          {/* jelaga yang melayang ke gelas */}
          {Array.from({length: 26}, (_, k) => {
            const ph = (t * (0.22 + 0.08 * rand(k * 2.1)) + rand(k * 4.3)) % 1;
            const x = mix(700, 1350, ph) + 30 * Math.sin(ph * 6 + k);
            const y = 440 - 170 * Math.sin(Math.PI * ph) + mix(0, 160, ph * ph);
            return <circle key={k} cx={x} cy={y} r={4 + 3 * rand(k)} fill="#1a1c24" stroke="#5a6078" strokeWidth={1.2} opacity={soot * cyc(ph) * (1 - 0.7 * red)} />;
          })}
          <Beaker x={1350} y={640} liquid={liquid} level={0.62} t={t} opacity={beaker} />
          {/* serbuk mengendap lalu larut */}
          {Array.from({length: 12}, (_, k) => (
            <circle key={k} cx={1300 + 100 * rand(k * 5.5)} cy={700 + 12 * rand(k * 2.9) - 30 * red * rand(k)} r={5} fill="#15161c" opacity={sootLab * (1 - red)} />
          ))}
          <Label x={1350} y={480} size={30} color={C.ink} weight={600} opacity={sootLab * (1 - redLab)}>
            serbuk hitam
          </Label>
          <Label x={1350} y={480} size={30} color="#ff6f94" weight={700} opacity={redLab}>
            larutan merah anggur
          </Label>
        </g>

        {/* ===== bola C₆₀ ===== */}
        <Glow x={cx} y={cy} r={s * 5.5} color="gold" opacity={0.12 * ballIn + 0.08 * tg} />
        <Render3D items={ballItems} />
        <SyText x={960} y={808} parts={[['C'], ['60', 'sub'], ['  ·  60 atom karbon']]} size={40} color={C.ink} opacity={lab60} />
        <Label x={1400} y={470} size={32} color={C.gold} weight={600} anchor="start" opacity={bola}>
          ≈ bola sepak
        </Label>
        <SyText x={470} y={765} parts={[['C'], ['60', 'sub']]} size={38} color={C.ink} opacity={labSmall} />
        <Label x={470} y={812} size={26} color={C.amber} weight={600} opacity={vib}>
          setiap atom ikut bergetar
        </Label>

        {/* ===== spektrum ===== */}
        <IRMorph x={910} y={430} w={820} h={290} morph={morph} draw={draw} t={t} opacity={spIn} labels={labels} />
        <Label x={1320} y={398} size={28} color={C.muted} weight={600} opacity={spIn * capA}>
          yang diharapkan: pita kusut di mana-mana
        </Label>
        <Label x={1320} y={398} size={28} color={C.amber} weight={700} opacity={spIn * capB}>
          yang teramati: hanya 4 pita tajam
        </Label>

        {/* ===== teori grup ===== */}
        <g opacity={tg} transform={`translate(960 ${790 + (1 - tg) * 20})`}>
          <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={80} fill={C.gold} letterSpacing={3} style={{paintOrder: 'stroke', stroke: 'rgba(4,6,12,0.85)', strokeWidth: 8}}>
            teori grup
          </text>
        </g>
        <Label x={960} y={862} size={32} color={C.ink} weight={500} opacity={mat}>
          matematika simetri
        </Label>
        <Label x={960} y={862} size={32} color={C.mint} weight={600} opacity={nol}>
          dari nol sampai bisa memakainya sendiri
        </Label>
        <SyText x={cx + s * 4.4} y={cy - s * 3.2} parts={[['C'], ['5', 'sub'], [' : 72°']]} size={34} color={C.gold} anchor="start" opacity={ax0Glow * (1 - ramp(t, dur - 3, dur - 2))} />
      </Stage>

      <Formula x={1320} y={250} p={f0} caption="cara bergetar molekul tak linear">
        3 × 60 − 6 <Part p={ramp(t, t174b - 0.3, t174b + 0.5)}>= <span style={{color: C.amber}}>174</span></Part>
      </Formula>
      <Formula x={1320} y={250} p={f1} accent={C.amber} caption="mode getar → pita IR">
        174 <span style={{color: C.muted}}>→</span> <span style={{color: C.amber}}>4</span>
      </Formula>
      <Card x={1320} y={250} opacity={f2} scale={0.94 + 0.06 * f2} accent={C.gold} style={{padding: '20px 34px', width: 560}}>
        <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 4, color: C.gold}}>SUDAH DIRAMALKAN</div>
        <div style={{fontSize: 32, marginTop: 10, opacity: rowA}}>
          <span style={{color: C.red, fontWeight: 700}}>✗</span> tanpa menghitung gaya ikatan
        </div>
        <div style={{fontSize: 32, marginTop: 6, opacity: rowB}}>
          <span style={{color: C.mint, fontWeight: 700}}>✓</span> hanya dari <span style={{color: C.gold, fontWeight: 700}}>bentuk</span> molekul
        </div>
      </Card>
    </AbsoluteFill>
  );
};
