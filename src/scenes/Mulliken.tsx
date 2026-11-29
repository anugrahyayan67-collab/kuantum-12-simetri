import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Card, Glow, Stage, Sub} from '../components/primitives';
import {CellHi, GcDefs, OP, TX, TableFrame, chiColor, fmt, geom, opColor, type P} from '../components/gC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 25: aturan lambang Mulliken. Huruf = dimensi (A/B 1, E 2, T 3, G 4, H 5); E irep ≠ E identitas;
// A/B: χ(Cₙ) = +1/−1; indeks 1/2: C₂ ⊥ (atau σv); g/u: i; ′/″: σh; huruf kecil untuk orbital (t₂g).
const LETTERS: {L: string; n: number; col: string}[] = [
  {L: 'A, B', n: 1, col: C.mint},
  {L: 'E', n: 2, col: C.gold},
  {L: 'T', n: 3, col: C.amber},
  {L: 'G', n: 4, col: C.violet},
  {L: 'H', n: 5, col: C.pink},
];
const C3V = geom(1080, 280, [170, 140, 170, 170], [84, 88, 88, 88]);
const C3V_ROWS: {lab: P; ch: string[]}[] = [
  {lab: OP.A1, ch: ['1', '1', '1']},
  {lab: OP.A2, ch: ['1', '1', '−1']},
  {lab: [['E']], ch: ['2', '−1', '0']},
];
const C2V = geom(1010, 260, [150, 120, 120, 170, 170], [84, 96, 96, 96, 96]);
const C2V_ROWS: {lab: P; ch: number[]}[] = [
  {lab: OP.A1, ch: [1, 1, 1, 1]},
  {lab: OP.A2, ch: [1, 1, -1, -1]},
  {lab: OP.B1, ch: [1, -1, 1, -1]},
  {lab: OP.B2, ch: [1, -1, -1, 1]},
];

const RuleCard: React.FC<{p: number; accent: string; title: string; children: React.ReactNode}> = ({p, accent, title, children}) => (
  <Card x={500} y={470} opacity={Math.min(1, p * 1.4)} scale={0.94 + 0.06 * p} accent={accent} style={{padding: '30px 40px', width: 700, whiteSpace: 'normal'}}>
    <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 36, color: accent, marginBottom: 18}}>{title}</div>
    <div style={{fontFamily: FONT.sans, fontSize: 32, lineHeight: 1.55, color: C.ink}}>{children}</div>
  </Card>
);
const S: React.FC<{children: React.ReactNode; color?: string}> = ({children, color}) => <i style={{fontFamily: FONT.serif, color}}>{children}</i>;

export const Mulliken: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- L0 ----------
  const intro = ramp(t, -0.2, 1.0) * (1 - ramp(t, cue(1) - 0.6, cue(1) + 0.1, EASE_IN_OUT));
  const title = ramp(t, wordOf(0, 'Mulliken') - 0.3, wordOf(0, 'Mulliken') + 0.5, BACK);
  // ---------- L1–L2: huruf & dimensi ----------
  const listIn = ramp(t, cue(1) - 0.2, cue(1) + 0.6) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const tL = [wordOf(1, 'satu,'), wordOf(1, 'dua,'), wordOf(1, 'tiga.'), wordOf(1, 'ikosahedral'), wordOf(1, 'lima.')];
  const rowP = (k: number) => ramp(t, tL[k] - (k === 0 ? 0.9 : 0.4), tL[k] + 0.3, BACK);
  const eFocus = ramp(t, cue(2) - 0.3, cue(2) + 0.5);
  // ---------- L2: peringatan E ≠ E ----------
  const warn = ramp(t, wordOf(2, 'tertukar') - 0.3, wordOf(2, 'tertukar') + 0.6) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const eIrep = Math.sin(Math.PI * ramp(t, wordOf(2, 'irep') - 0.3, wordOf(2, 'irep') + 2.0, (x) => x));
  const eId = Math.sin(Math.PI * ramp(t, wordOf(2, 'identitas') - 0.3, wordOf(2, 'identitas') + 2.0, (x) => x));
  const ctx = ramp(t, wordOf(2, 'Konteks') - 0.3, wordOf(2, 'Konteks') + 0.5);
  // ---------- L3–L4: tabel C₂v ----------
  const c2v = ramp(t, cue(3) - 0.2, cue(3) + 0.7) * (1 - ramp(t, cue(5) - 0.6, cue(5) + 0.1, EASE_IN_OUT));
  const cnHi = ramp(t, wordOf(3, 'utama') - 0.3, wordOf(3, 'utama') + 0.5) * (1 - ramp(t, cue(4) - 0.2, cue(4) + 0.3));
  const aHi = Math.sin(Math.PI * ramp(t, wordOf(3, 'simetris', 0) - 0.3, wordOf(3, 'simetris', 0) + 1.8, (x) => x));
  const bHi = Math.sin(Math.PI * ramp(t, wordOf(3, 'antisimetris') - 0.3, wordOf(3, 'antisimetris') + 1.8, (x) => x));
  const svHi = ramp(t, wordOf(4, 'sigma') - 0.3, wordOf(4, 'sigma') + 0.5) * (1 - ramp(t, cue(5) - 0.4, cue(5)));
  const i1 = Math.sin(Math.PI * ramp(t, wordOf(4, 'simetris', 0) - 0.3, wordOf(4, 'simetris', 0) + 1.6, (x) => x));
  const i2 = Math.sin(Math.PI * ramp(t, wordOf(4, 'antisimetris') - 0.3, wordOf(4, 'antisimetris') + 1.6, (x) => x));
  const cardAB = slot(t, cue(3) - 0.1, cue(4) - 0.1);
  const cardIdx = slot(t, cue(4) - 0.1, cue(5) - 0.1);
  const noC2 = ramp(t, wordOf(4, 'tegak') - 0.3, wordOf(4, 'tegak') + 0.5);
  // ---------- L5: g/u ----------
  const cardGU = slot(t, cue(5) - 0.1, cue(6) - 0.1);
  const invIn = ramp(t, cue(5) - 0.2, cue(5) + 0.6) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));
  const tInv = wordOf(5, 'inversi');
  const inv = ramp(t, tInv - 0.2, tInv + 1.6, EASE_IN_OUT);
  const guLab = ramp(t, tInv + 1.2, tInv + 1.9, BACK);
  // ---------- L6: aksen, huruf kecil, t₂g ----------
  const cardPr = slot(t, cue(6) - 0.1, wordOf(6, 'kecil') - 0.2);
  const tT2g = wordOf(6, 'dua');
  const t2g = ramp(t, wordOf(6, 'kecil') - 0.3, wordOf(6, 'kecil') + 0.6, BACK);
  const call = (k: number) => ramp(t, tT2g - 0.2 + k * 0.6, tT2g + 0.4 + k * 0.6, BACK);
  const caps = ramp(t, wordOf(6, 'besar') - 0.3, wordOf(6, 'besar') + 0.6);
  const t2gX = 760;

  const chips: [P, string][] = [
    [OP.A1, C.mint],
    [OP.B2, C.mint],
    [[['E']], C.gold],
    [[['T'], ['2', 'sub']], C.amber],
    [[['A'], ['g', 'sub']], C.mint],
    [[['t'], ['2g', 'sub']], C.amber],
    [[['a'], ['1', 'sub'], ['′']], C.mint],
    [[['H'], ['g', 'sub']], C.pink],
  ];

  // orbital 2D untuk inversi: p (u) dan d (g)
  const pc = (x: number, y: number, ang: number, col1: string, col2: string, op: number) => {
    const a = (ang * Math.PI) / 180;
    const dx = Math.cos(a) * 62;
    const dy = -Math.sin(a) * 62;
    return (
      <g opacity={op}>
        <ellipse cx={x + dx} cy={y + dy} rx={58} ry={34} transform={`rotate(${-ang} ${x + dx} ${y + dy})`} fill={col1} fillOpacity={0.75} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
        <ellipse cx={x - dx} cy={y - dy} rx={58} ry={34} transform={`rotate(${-ang} ${x - dx} ${y - dy})`} fill={col2} fillOpacity={0.75} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      </g>
    );
  };
  // fase setelah inversi: p berganti (emas ↔ ungu), d tetap
  const pA = 1 - inv;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <GcDefs />
        <Glow x={500} y={470} r={480} color="violet" opacity={0.05 + 0.02 * Math.sin(t * 0.7)} />
        <Glow x={1420} y={470} r={440} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 1.1)} />
        <Motes x={140} y={200} w={1640} h={640} t={t} n={22} color={C.gold} opacity={0.3} />

        {/* ===== L0 ===== */}
        <g opacity={intro}>
          {chips.map(([parts, col], k) => {
            const a = (k / chips.length) * Math.PI * 2 + t * 0.25;
            return <TX key={k} x={960 + 520 * Math.cos(a)} y={480 + 230 * Math.sin(a)} parts={parts} size={52} color={col} italic opacity={ramp(t, 0.2 + k * 0.15, 0.8 + k * 0.15)} />;
          })}
          <g opacity={title}>
            <TX x={960} y={460} parts="lambang Mulliken" size={72} color={C.ink} font="sans" weight={800} />
            <TX x={960} y={540} parts="nama irep yang bisa dibaca" size={32} color={C.muted} font="sans" weight={500} />
          </g>
        </g>

        {/* ===== L1–L2: huruf & dimensi ===== */}
        <g opacity={listIn}>
          <TX x={480} y={225} parts="huruf besar = dimensi" size={36} color={C.ink} font="sans" weight={700} />
          {LETTERS.map((l, k) => {
            const y = 320 + k * 110;
            const p = rowP(k);
            const dim = k === 1 ? 1 : 1 - 0.6 * eFocus;
            return (
              <g key={k} opacity={p * dim}>
                <TX x={250} y={y} parts={l.L} size={54} color={l.col} italic anchor="middle" />
                {Array.from({length: l.n}, (_, j) => (
                  <circle key={j} cx={400 + j * 52} cy={y} r={17 + 2 * Math.sin(t * 2.4 + j + k)} fill={l.col} fillOpacity={0.3} stroke={l.col} strokeWidth={2.5} />
                ))}
                <TX x={720} y={y} parts={`dimensi ${l.n}`} size={30} color={C.muted} font="sans" weight={500} anchor="start" />
              </g>
            );
          })}
          <TX x={480} y={870} parts={[['G, H: grup ikosahedral (I'], ['h', 'sub'], [', mis. C'], ['60', 'sub'], [')']]} size={28} color={C.violet} font="sans" weight={500} opacity={rowP(3)} />
        </g>

        {/* ===== L2: E ≠ E ===== */}
        <g opacity={warn}>
          <TableFrame g={C3V} p={1} accent={C.gold} />
          <TX x={C3V.cx[0]} y={C3V.cy[0]} parts={[['C'], ['3v', 'sub']]} size={36} color={C.violet} italic />
          {[[['E']], [['2C'], ['3', 'sub']], [['3σ'], ['v', 'sub']]].map((parts, k) => (
            <TX key={k} x={C3V.cx[k + 1]} y={C3V.cy[0]} parts={parts as P} size={34} color={k === 0 ? C.ink : k === 1 ? C.gold : C.cyan} italic />
          ))}
          {C3V_ROWS.map((r, i) => (
            <React.Fragment key={i}>
              <TX x={C3V.cx[0]} y={C3V.cy[i + 1]} parts={r.lab} size={36} color={i === 2 ? C.gold : C.ink} italic />
              {r.ch.map((v, c) => (
                <TX key={c} x={C3V.cx[c + 1]} y={C3V.cy[i + 1]} parts={v} size={34} color={chiColor(v)} font="serif" weight={500} />
              ))}
            </React.Fragment>
          ))}
          <CellHi g={C3V} r0={3} c0={0} p={Math.max(eIrep, 0.25)} color={C.gold} fill={0.15} />
          <CellHi g={C3V} r0={0} c0={1} p={Math.max(eId, 0.25)} color={C.ink} fill={0.12} />
          <TX x={C3V.cx[0] + 40} y={C3V.y + C3V.H + 40} parts="↑ irep (dimensi 2)" size={28} color={C.gold} font="sans" weight={600} opacity={Math.max(eIrep, ctx)} />
          <TX x={C3V.cx[1]} y={C3V.y - 40} parts="operasi identitas" size={28} color={C.ink} font="sans" weight={600} opacity={Math.max(eId, ctx)} />
          <TX x={C3V.x + C3V.W / 2} y={C3V.y + C3V.H + 95} parts="baris = irep · kolom = operasi" size={30} color={C.muted} font="sans" weight={500} opacity={ctx} />
        </g>

        {/* ===== L3–L4: tabel C₂v ===== */}
        <g opacity={c2v}>
          <TableFrame g={C2V} p={1} accent={C.violet} />
          <TX x={C2V.cx[0]} y={C2V.cy[0]} parts={[['C'], ['2v', 'sub']]} size={36} color={C.violet} italic />
          {['E', 'C2', 'sxz', 'syz'].map((k, i) => (
            <TX key={k} x={C2V.cx[i + 1]} y={C2V.cy[0]} parts={OP[k]} size={32} color={opColor(k)} italic />
          ))}
          <CellHi g={C2V} r0={0} c0={2} r1={4} p={cnHi} color={C.gold} fill={0.08} />
          <CellHi g={C2V} r0={0} c0={3} r1={4} p={svHi} color={C.cyan} fill={0.08} />
          <CellHi g={C2V} r0={1} c0={0} r1={2} p={aHi} color={C.mint} fill={0.1} />
          <CellHi g={C2V} r0={3} c0={0} r1={4} p={bHi} color={C.red} fill={0.1} />
          {[1, 3].map((r) => (
            <CellHi key={`i${r}`} g={C2V} r0={r} c0={0} p={i1} color={C.mint} fill={0.12} />
          ))}
          {[2, 4].map((r) => (
            <CellHi key={`j${r}`} g={C2V} r0={r} c0={0} p={i2} color={C.red} fill={0.12} />
          ))}
          {C2V_ROWS.map((r, i) => (
            <React.Fragment key={i}>
              <TX x={C2V.cx[0]} y={C2V.cy[i + 1]} parts={r.lab} size={38} color={C.ink} italic />
              {r.ch.map((v, c) => (
                <TX key={c} x={C2V.cx[c + 1]} y={C2V.cy[i + 1]} parts={fmt(v)} size={34} color={chiColor(v)} font="serif" weight={500} />
              ))}
            </React.Fragment>
          ))}
          <TX x={C2V.x + C2V.W / 2} y={C2V.y + C2V.H + 50} parts={[['C'], ['2v', 'sub'], [' tak punya C'], ['2', 'sub'], [' ⊥ → indeks memakai σ'], ['v', 'sub']]} size={28} color={C.cyan} font="sans" weight={500} opacity={noC2 * cardIdx} />
        </g>

        {/* ===== L5: inversi ===== */}
        <g opacity={invIn}>
          {[0, 1].map((k) => {
            const x = k === 0 ? 1200 : 1600;
            const y = 450;
            return (
              <g key={k}>
                <circle cx={x} cy={y} r={150} fill="rgba(14,20,44,0.7)" stroke={C.faint} strokeWidth={1.5} />
                {k === 0 ? (
                  <>
                    {pc(x, y, 35, C.gold, C.violet, pA)}
                    {pc(x, y, 35, C.violet, C.gold, inv)}
                  </>
                ) : (
                  <>
                    {pc(x, y, 45, C.gold, C.gold, 1)}
                    {pc(x, y, 135, C.violet, C.violet, 1)}
                  </>
                )}
                <circle cx={x} cy={y} r={9} fill={C.pink} />
                <line x1={x - 110} y1={y + 80} x2={x + 110} y2={y - 80} stroke={C.pink} strokeWidth={2.5} strokeDasharray="7 7" opacity={Math.sin(Math.PI * inv)} />
                <TX x={x} y={y + 205} parts={k === 0 ? 'p: berganti tanda → u' : 'd: tetap → g'} size={32} color={k === 0 ? C.red : C.mint} font="sans" weight={600} opacity={guLab} />
              </g>
            );
          })}
          <TX x={1400} y={235} parts="operasi i (pusat inversi)" size={32} color={C.pink} font="sans" weight={600} />
        </g>

        {/* ===== L6: t₂g ===== */}
        <g opacity={t2g}>
          <TX x={t2gX} y={400} parts={[['t'], ['2g', 'sub']]} size={150} color={C.amber} italic />
          {[
            {x: -120, y: 560, lab: 't', txt: 'dimensi 3 · huruf kecil = orbital', col: C.amber},
            {x: 10, y: 640, lab: '2', txt: 'indeks 1/2 (sumbu C₂ / σ)', col: C.gold},
            {x: 90, y: 720, lab: 'g', txt: 'genap terhadap i', col: C.mint},
          ].map((c, k) => (
            <g key={k} opacity={call(k)}>
              <TX x={1000} y={c.y - 220} parts={c.lab} size={44} color={c.col} italic anchor="middle" />
              <TX x={1050} y={c.y - 220} parts={c.txt} size={32} color={C.ink} font="sans" weight={500} anchor="start" />
            </g>
          ))}
          <TX x={960} y={720} parts={[['huruf besar (T'], ['2g', 'sub'], [', A'], ['1', 'sub'], [') → keadaan & getaran']]} size={30} color={C.muted} font="sans" weight={500} opacity={caps} />
        </g>
      </Stage>

      <RuleCard p={cardAB} accent={C.gold} title="A atau B: sumbu utama Cₙ">
        <S color={C.mint}>A</S> : <S>χ</S>(<S>C</S>
        <Sub>n</Sub>) = <b style={{color: C.mint}}>+1</b> simetris
        <br />
        <S color={C.red}>B</S> : <S>χ</S>(<S>C</S>
        <Sub>n</Sub>) = <b style={{color: C.red}}>−1</b> antisimetris
      </RuleCard>
      <RuleCard p={cardIdx} accent={C.cyan} title="indeks 1 atau 2">
        terhadap <S color={C.gold}>C</S>
        <Sub>2</Sub> ⊥ sumbu utama
        <br />
        (atau <S color={C.cyan}>σ</S>
        <Sub>v</Sub> bila tak ada)
        <br />
        <b style={{color: C.mint}}>1</b> simetris · <b style={{color: C.red}}>2</b> antisimetris
      </RuleCard>
      <RuleCard p={cardGU} accent={C.pink} title="g atau u: pusat inversi i">
        <S color={C.mint}>g</S> (genap): <S>χ</S>(<S>i</S>) = +1
        <br />
        <S color={C.red}>u</S> (ganjil): <S>χ</S>(<S>i</S>) = −1
        <br />
        <span style={{color: C.muted, fontSize: 28}}>hanya pada grup yang punya i</span>
      </RuleCard>
      <RuleCard p={cardPr} accent={C.cyan} title="aksen ′ atau ″: bidang σh">
        <S>A</S>′ : simetris terhadap <S color={C.cyan}>σ</S>
        <Sub>h</Sub>
        <br />
        <S>A</S>″ : antisimetris terhadap <S color={C.cyan}>σ</S>
        <Sub>h</Sub>
        <br />
        <span style={{color: C.muted, fontSize: 28}}>
          contoh: <S>a</S>
          <Sub>1</Sub>′, <S>E</S>″ (grup D<Sub>3h</Sub>)
        </span>
      </RuleCard>
    </AbsoluteFill>
  );
};
