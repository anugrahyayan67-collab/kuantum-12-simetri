import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Frac, Glow, Stage, Sub, Sup} from '../components/primitives';
import {C60_PTS, CH4, GroupBadge, SyDefs, SyText, c60Items, molDraw} from '../components/syC';
import {Tick} from '../components/syD';
import {Render3D, VbDefs, add, mul, norm, proj, rotX, rotZ, type Cam, type Item, type V3} from '../components/vbC';
import {Chip, StickSpectrum, Vec2} from '../components/gF';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 41: jawaban teka-teki C₆₀. Pemanasan CH₄ (Γ₃N → Γvib = A₁ + E + 2T₂; IR 2, Raman 4),
// lalu C₆₀ (I_h, h = 120): karakter hampir semua nol → 4 T₁u → 4 pita IR (527, 577, 1183, 1429 cm⁻¹); Raman 2A_g + 8H_g.

const PHI = (1 + Math.sqrt(5)) / 2;
const C5AX = norm([0, 1, PHI]);
const rodrigues = (v: V3, k: V3, a: number): V3 => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const kv = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
  const cr: V3 = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
  return [v[0] * c + cr[0] * s + k[0] * kv * (1 - c), v[1] * c + cr[1] * s + k[1] * kv * (1 - c), v[2] * c + cr[2] * s + k[2] * kv * (1 - c)];
};

const S: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{fontFamily: FONT.serif, fontStyle: 'italic'}}>{children}</span>;
const sub = (s: string, size = 22) => (
  <tspan baselineShift="sub" fontSize={size * 0.68}>
    {s}
  </tspan>
);

const CLASSES: React.ReactNode[] = [
  <S key="e">E</S>,
  <>
    12<S>C</S>
    <Sub>5</Sub>
  </>,
  <>
    12<S>C</S>
    <Sub>5</Sub>
    <Sup>2</Sup>
  </>,
  <>
    20<S>C</S>
    <Sub>3</Sub>
  </>,
  <>
    15<S>C</S>
    <Sub>2</Sub>
  </>,
  <S key="i">i</S>,
  <>
    12<S>S</S>
    <Sub>10</Sub>
  </>,
  <>
    12<S>S</S>
    <Sub>10</Sub>
    <Sup>3</Sup>
  </>,
  <>
    20<S>S</S>
    <Sub>6</Sub>
  </>,
  <>
    15<S>σ</S>
  </>,
];
const CHI = [180, 0, 0, 0, 0, 0, 0, 0, 0, 4];

export const C60: React.FC = () => {
  const {t, cue, word, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  /* ---------------- fase CH₄ ---------------- */
  const tMet = wordOf(0, 'metana');
  const chIn = ramp(t, tMet - 0.4, tMet + 0.8, BACK) * (1 - ramp(t, cue(3) - 0.9, cue(3) - 0.1, EASE_IN_OUT));
  const tGv = wordOf(1, 'getarannya');
  const breathe = ramp(t, tGv - 0.2, tGv + 0.6) * (1 - ramp(t, cue(2) + 0.2, cue(2) + 1.0));
  const tIR = wordOf(2, 'IR', 0);
  const t2mode = ramp(t, tIR - 0.4, tIR + 0.4) * (1 - ramp(t, wordOf(2, 'kuadrat') - 0.3, wordOf(2, 'kuadrat') + 0.4));
  const ph = 2 * Math.PI * 0.9 * t;
  const chMol = {
    ...CH4,
    atoms: CH4.atoms.map((a, i) => {
      let p = a.pos;
      if (i > 0) p = mul(p, 1 + 0.13 * breathe * Math.sin(ph));
      // regangan T₂: C bergeser +z, H atas mendekat, H bawah menjauh (pusat massa ≈ tetap)
      const dz = 0.16 * t2mode * Math.sin(ph);
      p = add(p, [0, 0, i === 0 ? dz : -dz / 4]);
      return {...a, pos: p};
    }),
  };
  const camCH: Cam = {cx: 470, cy: 450, s: 150, yaw: 0.4 + 0.32 * t, pitch: -0.28, persp: 9};
  const muZ = 0.16 * t2mode * Math.sin(ph);

  // kartu kanan
  const gam3n = ramp(t, wordOf(1, 'Gamma') - 0.3, wordOf(1, 'Gamma') + 0.5) * (1 - ramp(t, cue(2) - 0.5, cue(2) + 0.1, EASE_IN_OUT));
  const pA1 = ramp(t, word(1, 6) - 0.2, word(1, 6) + 0.4);
  const pE = ramp(t, word(1, 8) - 0.2, word(1, 8) + 0.4);
  const pT1 = ramp(t, word(1, 9) - 0.2, word(1, 9) + 0.4);
  const pT2 = ramp(t, word(1, 12) - 0.2, word(1, 12) + 0.4);
  const tTr = wordOf(1, 'translasi');
  const tRo = wordOf(1, 'rotasi');
  const minus = ramp(t, tTr - 0.3, tTr + 0.4) * (1 - ramp(t, cue(2) - 0.5, cue(2) + 0.1, EASE_IN_OUT));
  const minusR = ramp(t, tRo - 0.2, tRo + 0.4);
  const vib = ramp(t, tGv - 0.3, tGv + 0.5) * (1 - ramp(t, cue(3) - 0.9, cue(3) - 0.2, EASE_IN_OUT));
  const nine = ramp(t, wordOf(1, 'sembilan') - 0.3, wordOf(1, 'sembilan') + 0.5);
  const vibUp = ramp(t, cue(2) - 0.4, cue(2) + 0.6, EASE_IN_OUT);
  const irLit = ramp(t, word(2, 7) - 0.2, word(2, 7) + 0.5);
  const raLit = ramp(t, wordOf(2, 'kuadrat') - 0.2, wordOf(2, 'kuadrat') + 0.5);
  const specCH = ramp(t, wordOf(2, 'Jadi') - 0.3, wordOf(2, 'Jadi') + 0.5) * (1 - ramp(t, cue(3) - 0.9, cue(3) - 0.2, EASE_IN_OUT));
  const irDraw = ramp(t, word(2, 11) - 0.2, word(2, 11) + 1.0);
  const raDraw = ramp(t, wordOf(2, 'empat') - 0.3, wordOf(2, 'empat') + 1.2);
  const sum9 = ramp(t, wordOf(2, 'Sembilan') - 0.3, wordOf(2, 'Sembilan') + 0.5) * (1 - ramp(t, cue(3) - 0.9, cue(3) - 0.2, EASE_IN_OUT));
  const xyz = ramp(t, wordOf(2, 'x,') - 0.3, wordOf(2, 'x,') + 0.4) * (1 - ramp(t, cue(3) - 0.9, cue(3) - 0.2, EASE_IN_OUT));

  /* ---------------- fase C₆₀ ---------------- */
  const teaser = ramp(t, -0.4, 0.6) * (1 - ramp(t, tMet - 0.5, tMet + 0.5, EASE_IN_OUT));
  const main = ramp(t, cue(3) - 0.4, cue(3) + 1.0);
  const m = ramp(t, cue(3) - 0.6, cue(3) + 0.4, EASE_IN_OUT);
  const camC: Cam = {cx: mix(960, 500, m), cy: mix(470, 470, m), s: mix(58, 76, m), yaw: 0.25 + 0.12 * t, pitch: -0.32 + 0.05 * Math.sin(t * 0.3), persp: 12};
  const tOp = wordOf(3, 'memindahkan');
  const c5p = ramp(t, tOp - 0.3, tOp + 2.4, EASE_IN_OUT);
  const c5vis = ramp(t, tOp - 0.6, tOp) * (1 - ramp(t, tOp + 2.6, tOp + 3.2));
  const view = (v: V3) => rotX(rotZ(v, 0.1 * t), 0.35);
  const tf = (v: V3) => view(rodrigues(v, C5AX, (2 * Math.PI * c5p) / 5));
  const tMir = Math.max(wordOf(3, 'cermin'), tOp + 2.9);
  const mirVis = ramp(t, tMir - 0.3, tMir + 0.4) * (1 - ramp(t, wordOf(3, 'ringkas') - 0.2, wordOf(3, 'ringkas') + 0.5));
  const lit4 = ramp(t, wordOf(4, 'empat', 1) - 0.2, wordOf(4, 'empat', 1) + 0.5);
  const tAkt = wordOf(4, 'aktif');
  const dip = ramp(t, tAkt - 0.4, tAkt + 0.4) * (1 - ramp(t, cue(5) + 0.5, cue(5) + 1.3));
  const ball = ramp(t, wordOf(6, 'bola') - 0.3, wordOf(6, 'bola') + 0.6);
  const c60op = Math.max(teaser, main);
  const items: (Item | null)[] = [...c60Items(camC, {tf, opacity: c60op, pent: 1 + 0.6 * ball})];
  // jejak posisi awal saat C₅ (atom depan): semua atom berpindah lalu kembali ke tempat yang sama
  if (c5vis > 0.01) {
    for (const v of C60_PTS) {
      const P = proj(view(v), camC);
      if (P.depth > 0.3) continue;
      items.push({depth: P.depth - 1, el: <circle cx={P.X} cy={P.Y} r={9} fill="none" stroke={C.gold} strokeWidth={2} opacity={0.7 * c5vis} />});
    }
    const a = proj(view(mul(C5AX, -4.6)), camC);
    const b = proj(view(mul(C5AX, 4.6)), camC);
    items.push({
      depth: -50,
      el: (
        <g opacity={c5vis}>
          <line x1={a.X} y1={a.Y} x2={b.X} y2={b.Y} stroke={C.gold} strokeWidth={14} strokeOpacity={0.15} strokeLinecap="round" />
          <line x1={a.X} y1={a.Y} x2={b.X} y2={b.Y} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
        </g>
      ),
    });
  }
  if (mirVis > 0.01) {
    const cs: V3[] = [
      [0, -3.9, -3.9],
      [0, 3.9, -3.9],
      [0, 3.9, 3.9],
      [0, -3.9, 3.9],
    ];
    const P = cs.map((q) => proj(view(q), camC));
    items.push({depth: 0.5, el: <polygon points={P.map((p) => `${p.X},${p.Y}`).join(' ')} fill={C.cyan} fillOpacity={0.12 * mirVis} stroke={C.cyan} strokeOpacity={0.7 * mirVis} strokeWidth={2.5} />});
    C60_PTS.forEach((v) => {
      if (Math.abs(v[0]) > 0.01) return;
      const p = proj(view(v), camC);
      items.push({depth: p.depth - 2, el: <circle cx={p.X} cy={p.Y} r={15 + 2 * Math.sin(t * 4)} fill="none" stroke={C.mint} strokeWidth={4} opacity={mirVis} />});
    });
  }
  const glowAmb = lit4 * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.5)) * (0.5 + 0.5 * Math.sin(t * 3));

  // tabel karakter Γ₃N (baris 3), kisi 174 mode (baris 4), rumus T₁u
  const tblOp = slot(t, wordOf(3, 'orde') - 0.2, cue(4) + 0.2);
  const tE = wordOf(3, 'selain');
  const nOp = ramp(t, wordOf(3, 'ringkas') - 0.3, wordOf(3, 'ringkas') + 0.5) * (1 - ramp(t, cue(5) - 0.5, cue(5) + 0.1, EASE_IN_OUT));
  const fiveP = ramp(t, wordOf(3, 'ringkas') + 0.6, wordOf(3, 'ringkas') + 1.4);
  const grid = slot(t, cue(4) + 0.2, cue(5) + 0.1);
  const minus1 = ramp(t, wordOf(4, 'memuat') - 0.3, wordOf(4, 'memuat') + 0.5) * (1 - ramp(t, cue(5) - 0.5, cue(5) + 0.1, EASE_IN_OUT));

  // spektrum IR C₆₀ (baris 5–6)
  const spec = ramp(t, cue(5) - 0.1, cue(5) + 0.7);
  const shrink = ramp(t, cue(6) - 0.3, cue(6) + 0.8, EASE_IN_OUT);
  const pk = [wordOf(5, 'dua', 0), wordOf(5, 'tujuh', 1), wordOf(5, 'delapan'), wordOf(5, 'sembilan')].map((w) => ramp(t, w - 0.3, w + 0.5));
  const match = ramp(t, wordOf(5, 'cocok') - 0.2, wordOf(5, 'cocok') + 0.6, BACK);
  const raman = ramp(t, wordOf(6, 'Raman') - 0.3, wordOf(6, 'Raman') + 0.6);
  const raTick = ramp(t, wordOf(6, 'sepuluh') - 0.1, wordOf(6, 'sepuluh') + 0.6);
  const proof = ramp(t, wordOf(6, 'bukti') - 0.3, wordOf(6, 'bukti') + 0.6, BACK);
  const irY = mix(300, 225, shrink);
  const irH = mix(300, 190, shrink);
  const IRP = [
    {nu: 527, h: 0.95},
    {nu: 577, h: 0.55},
    {nu: 1183, h: 0.42},
    {nu: 1429, h: 0.6},
  ];
  const RAM: [number, number][] = [
    [273, 0.35],
    [433, 0.42],
    [496, 0.85],
    [709, 0.3],
    [773, 0.36],
    [1099, 0.3],
    [1250, 0.32],
    [1428, 0.4],
    [1470, 1.0],
    [1575, 0.45],
  ];
  const AG = [496, 1470];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={470} y={450} r={360} color="cyan" opacity={0.1 * chIn} />
        <Glow x={camC.cx} y={camC.cy} r={420} color="gold" opacity={(0.08 + 0.03 * Math.sin(t)) * c60op} />
        <Glow x={camC.cx} y={camC.cy} r={380} color="gold" opacity={0.18 * glowAmb} />

        {/* CH₄ */}
        <g opacity={chIn}>
          <Render3D items={molDraw(camCH, chMol, {rs: 1.25, bw: 0.13})} />
          <Vec2 x1={470} y1={450} x2={470} y2={450 - 900 * muZ} color={C.amber} width={6} opacity={t2mode} />
          <GroupBadge x={470} y={745} parts={[['T'], ['d', 'sub']]} color={C.gold} p={chIn} t={t} />
          <SyText x={470} y={835} parts={[['9 mode → 2 pita IR · 4 pita Raman']]} size={30} color={C.ink} opacity={sum9} />
          <SyText x={470} y={175} parts={[['pemanasan: CH'], ['4', 'sub']]} size={32} color={C.muted} />
        </g>

        {/* spektrum mini CH₄ */}
        <g opacity={specCH}>
          <StickSpectrum
            x={1060}
            y={440}
            w={720}
            h={150}
            nu0={3300}
            nu1={1100}
            color={C.amber}
            title="IR"
            t={t}
            sticks={[
              {nu: 3019, h: 0.9, p: irDraw, label: <>T{sub('2', 24)}</>},
              {nu: 1306, h: 0.75, p: ramp(t, word(2, 11), word(2, 11) + 1.2), label: <>T{sub('2', 24)}</>},
            ]}
          />
          <StickSpectrum
            x={1060}
            y={665}
            w={720}
            h={150}
            nu0={3300}
            nu1={1100}
            color={C.cyan}
            title="Raman"
            t={t}
            sticks={[
              {nu: 2917, h: 0.95, p: raDraw, label: <>A{sub('1', 24)}</>},
              {nu: 3019, h: 0.4, p: ramp(t, wordOf(2, 'empat') + 0.2, wordOf(2, 'empat') + 1.2), label: <>T{sub('2', 24)}</>},
              {nu: 1534, h: 0.5, p: ramp(t, wordOf(2, 'empat') + 0.4, wordOf(2, 'empat') + 1.4), label: 'E'},
              {nu: 1306, h: 0.35, p: ramp(t, wordOf(2, 'empat') + 0.6, wordOf(2, 'empat') + 1.6), label: <>T{sub('2', 24)}</>},
            ]}
          />
          <SyText x={1780} y={448} parts={[['(x, y, z) → T'], ['2', 'sub']]} size={26} color={C.amber} anchor="end" opacity={xyz} />
          <SyText x={1780} y={673} parts={[['x'], ['2', 'sup'], [', xy, … → A'], ['1', 'sub'], [', E, T'], ['2', 'sub']]} size={26} color={C.cyan} anchor="end" opacity={raLit} />
        </g>

        {/* C₆₀ */}
        <Render3D items={items} />
        <Vec2 x1={camC.cx} y1={camC.cy + 50} x2={camC.cx} y2={camC.cy - 50 - 70 * Math.sin(t * 5.5) * dip} color={C.amber} width={7} opacity={dip} />
        <SyText x={960} y={830} parts={[['174 mode getaran, hanya 4 pita IR?']]} size={36} color={C.gold} opacity={teaser} />
        <g opacity={main}>
          <GroupBadge x={410} y={862} parts={[['I'], ['h', 'sub']]} color={C.gold} p={ramp(t, wordOf(3, 'grup') - 0.3, wordOf(3, 'grup') + 0.5)} t={t} />
          <SyText x={505} y={862} parts={[['h = 120']]} size={34} color={C.ink} anchor="start" font="serif" italic opacity={ramp(t, wordOf(3, 'orde') - 0.2, wordOf(3, 'orde') + 0.5)} />
          <SyText x={500} y={798} parts={[['C'], ['5', 'sub'], [': semua atom berpindah → χ = 0']]} size={30} color={C.gold} opacity={c5vis} />
          <SyText x={500} y={798} parts={[['σ: 4 atom tetap → χ = 4']]} size={30} color={C.cyan} opacity={mirVis} />
          <SyText x={500} y={798} parts={[['bola sepak: 12 segilima + 20 segienam']]} size={30} color={C.gold} opacity={ball} />
        </g>

        {/* kisi 174 mode */}
        <g opacity={grid}>
          <SyText x={1420} y={235} parts={[['3·60 − 6 = 174 mode']]} size={32} color={C.ink} />
          {Array.from({length: 174}, (_, k) => {
            const col = k % 29;
            const row = Math.floor(k / 29);
            const isT = k === 40 || k === 71 || k === 105 || k === 136;
            const x = 1056 + col * 26;
            const y = 290 + row * 26;
            const l = isT ? lit4 : 0;
            return <circle key={k} cx={x} cy={y} r={7 + 3 * l + 1.5 * l * Math.sin(t * 4 + k)} fill={isT ? C.amber : C.muted} opacity={isT ? 0.45 + 0.55 * l : 0.5 - 0.25 * lit4} />;
          })}
          <SyText x={1420} y={460} parts={[['4 mode T'], ['1u', 'sub'], [' → aktif IR']]} size={30} color={C.amber} opacity={lit4} />
        </g>

        {/* spektrum IR C₆₀ */}
        <g opacity={spec}>
          <StickSpectrum
            x={1060}
            y={irY}
            w={720}
            h={irH}
            nu0={1650}
            nu1={200}
            color={C.amber}
            title="IR C₆₀"
            t={t}
            ticks={[1500, 1200, 900, 600, 300]}
            labelSize={mix(24, 21, shrink)}
            sticks={IRP.map((q, k) => ({nu: q.nu, h: q.h, p: pk[k], label: String(q.nu), lit: match}))}
          />
          <SyText x={1230} y={irY + 8} parts={[['ramalan: 4 T'], ['1u', 'sub']]} size={26} color={C.amber} anchor="start" opacity={1 - shrink} />
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={1250 + k * 40} cy={irY + 52} r={12} fill={C.amber} fillOpacity={0.85 * pk[k]} stroke={C.amber} strokeWidth={2.5} opacity={1 - shrink} />
          ))}
          <Tick x={1252} y={irY + 106} ok s={34} p={match} opacity={1 - shrink} />
          <SyText x={1290} y={irY + 106} parts={[['cocok']]} size={30} color={C.mint} anchor="start" opacity={match * (1 - shrink)} />
          <SyText x={1420} y={irY + irH + 50} parts={[['ν̃ / cm'], ['−1', 'sup']]} size={22} color={C.muted} opacity={1 - shrink} />
        </g>
        <g opacity={raman}>
          <StickSpectrum
            x={1060}
            y={530}
            w={720}
            h={190}
            nu0={1650}
            nu1={200}
            color={C.cyan}
            title="Raman C₆₀"
            t={t}
            ticks={[1500, 1200, 900, 600, 300]}
            sticks={RAM.map(([nu, h], k) => ({nu, h, p: ramp(t, mix(cue(6), wordOf(6, 'sepuluh'), k / 9) - 0.1, mix(cue(6), wordOf(6, 'sepuluh'), k / 9) + 0.5), color: AG.includes(nu) ? C.mint : C.cyan}))}
          />
          <SyText x={1780} y={538} parts={[['2A'], ['g', 'sub'], [' + 8H'], ['g', 'sub'], [' = 10']]} size={28} color={C.cyan} anchor="end" />
          <Tick x={1800} y={600} ok s={28} p={raTick} />
          <Tick x={1800} y={236} ok s={28} p={match * shrink} />
        </g>
      </Stage>

      {/* kartu CH₄ */}
      <Formula x={1420} y={300} p={gam3n} size={54}>
        Γ<Sub>3N</Sub> ={' '}
        <span style={{opacity: pA1}}>
          <S>A</S>
          <Sub>1</Sub>
        </span>
        <span style={{opacity: pE}}>
          {' '}
          + <S>E</S>
        </span>
        <span style={{opacity: pT1}}>
          {' '}
          + <span style={{color: C.violet}}>
            <S>T</S>
            <Sub>1</Sub>
          </span>
        </span>
        <span style={{opacity: pT2}}>
          {' '}
          + 3<S>T</S>
          <Sub>2</Sub>
        </span>
      </Formula>
      <Card x={1420} y={450} opacity={minus} accent={C.muted} style={{fontSize: 36, padding: '14px 30px'}}>
        <span style={{color: C.muted}}>−</span> <S>T</S>
        <Sub>2</Sub> <span style={{color: C.muted, fontSize: 28}}>translasi</span>
        <span style={{opacity: minusR}}>
          {'   '}
          <span style={{color: C.muted}}>−</span> <span style={{color: C.violet}}>
            <S>T</S>
            <Sub>1</Sub>
          </span>{' '}
          <span style={{color: C.muted, fontSize: 28}}>rotasi</span>
        </span>
      </Card>
      <Formula x={1420} y={mix(610, 300, vibUp)} p={vib} size={56} accent={C.mint} caption={<span style={{opacity: nine * (1 - vibUp)}}>1 + 2 + 2·3 = 9 mode</span>}>
        Γ<Sub>vib</Sub> = <Chip lit={raLit} color={C.mint}>A<Sub>1</Sub></Chip> + <Chip lit={raLit} color={C.mint}>E</Chip> + 2<Chip lit={irLit} color={C.amber}>T<Sub>2</Sub></Chip>
      </Formula>

      {/* tabel karakter Γ₃N C₆₀ */}
      <Card x={1420} y={300} opacity={tblOp} accent={C.blue} style={{padding: '16px 22px'}}>
        <div style={{fontSize: 24, color: C.muted, marginBottom: 6}}>
          <S>I</S>
          <Sub>h</Sub> · karakter Γ<Sub>3N</Sub> C<Sub>60</Sub>
        </div>
        <table style={{borderCollapse: 'collapse', fontSize: 25, fontFamily: FONT.serif}}>
          <tbody>
            <tr>
              {CLASSES.map((c, k) => (
                <td key={k} style={{padding: '4px 9px', textAlign: 'center', color: k === 9 ? C.cyan : C.ink, borderBottom: `1px solid ${C.faint}`}}>
                  {c}
                </td>
              ))}
            </tr>
            <tr>
              {CHI.map((v, k) => {
                const tw = k === 0 ? tE : k === 9 ? tMir : wordOf(3, 'memindahkan') + 0.12 * k;
                const p = ramp(t, tw - 0.2, tw + 0.4);
                const col = v === 0 ? C.muted : k === 9 ? C.cyan : C.mint;
                return (
                  <td key={k} style={{padding: '6px 9px', textAlign: 'center', color: col, fontFamily: FONT.mono, fontSize: 28, opacity: p, fontWeight: 600}}>
                    {v}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </Card>
      <Formula x={1420} y={590} p={nOp} size={52} accent={C.amber}>
        <S>n</S>(<S>T</S>
        <Sub>1u</Sub>) = <Frac n="1" d="120" />
        [180·3 + 15·4·1]<span style={{opacity: fiveP}}> = 5</span>
      </Formula>
      <Card x={1420} y={745} opacity={minus1} accent={C.amber} style={{fontSize: 34, padding: '14px 30px'}}>
        5 <S>T</S>
        <Sub>1u</Sub> − 1 <span style={{color: C.muted, fontSize: 28}}>(translasi)</span> = <span style={{color: C.amber, fontWeight: 700}}>4</span>{' '}
        <Chip color={C.amber} size={34} lit={1}>
          T<Sub>1u</Sub>
        </Chip>
      </Card>

      <Card x={1420} y={842} opacity={proof} scale={0.9 + 0.1 * proof} accent={C.gold} style={{fontSize: 32, padding: '14px 32px', textAlign: 'center'}}>
        bukti bentuk <span style={{color: C.gold, fontWeight: 700}}>bola sepak</span> · tanpa satu pun tetapan gaya
      </Card>
    </AbsoluteFill>
  );
};
