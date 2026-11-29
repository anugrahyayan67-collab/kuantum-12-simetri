import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Frac, Glow, Stage, Sub} from '../components/primitives';
import {CalcLine, CharGrid, chCol, gridGeo, hc, mn, pulse, Tk, type GRow, type P} from '../components/gD';
import {Check} from '../components/moB';
import {lobeD, PhaseP, PoADefs} from '../components/poA';
import {SyText} from '../components/syC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Hasil kali langsung: χ(Γa×Γb) = χa·χb. C₂v: A₂ × B₁ = (1,−1,−1,1) = B₂; Γ×Γ = A₁ (abelian).
// C₃v: E × E = (4, 1, 0) → A₁ + A₂ + E.

const CW2 = [220, 150, 150, 200, 220];
const G2 = gridGeo(460, 200, CW2, 70, 72, 4);
const HEAD2: P[] = [[['C'], ['2v', 'sub']], [['E']], [['C'], ['2', 'sub']], [['σ'], ['v', 'sub'], ['(xz)']], [['σ'], ['v', 'sub'], ['′(yz)']]];
const A2 = [1, 1, -1, -1];
const B1 = [1, -1, 1, -1];
const B2 = [1, -1, -1, 1];
const ROWS2: GRow[] = [
  {lab: [['A'], ['2', 'sub']], cells: A2.map((v) => ({v}))},
  {lab: [['B'], ['1', 'sub']], cells: B1.map((v) => ({v}))},
  {lab: [['A'], ['2', 'sub'], [' × B'], ['1', 'sub']], labCol: C.gold, cells: []},
  {lab: [['B'], ['2', 'sub']], labCol: C.mint, cells: B2.map((v) => ({v}))},
];

const CW3 = [220, 150, 170, 170];
const HEAD3: P[] = [[['C'], ['3v', 'sub']], [['E']], [['2C'], ['3', 'sub']], [['3σ'], ['v', 'sub']]];
const ROWS3: GRow[] = [
  {lab: [['E']], cells: [{v: 2}, {v: -1}, {v: 0}]},
  {lab: [['E']], cells: [{v: 2}, {v: -1}, {v: 0}]},
  {lab: [['E × E']], labCol: C.gold, cells: [{v: 4, color: C.gold}, {v: 1, color: C.gold}, {v: 0, color: C.gold}]},
];

const IR = ['A₁', 'A₂', 'B₁', 'B₂'];
const VEC: Record<string, number[]> = {'A₁': [1, 1, 1, 1], 'A₂': A2, 'B₁': B1, 'B₂': B2};
const prodName = (a: string, b: string) => {
  const v = VEC[a].map((x, i) => x * VEC[b][i]);
  return IR.find((k) => VEC[k].every((x, i) => x === v[i])) ?? '?';
};

export const Product: React.FC = () => {
  const {t, cue, word: w, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const tk = (a: number) => ramp(t, a - 0.2, a + 0.35);

  // ---------- baris 0–1: p_x × p_y ----------
  const vis0 = ramp(t, 0.2, 1.4) * (1 - ramp(t, cue(2) - 0.6, cue(2), EASE_IN_OUT));
  const fA = ramp(t, w(0, 12) - 0.3, w(0, 13) + 0.3);
  const fB = ramp(t, w(0, 15) - 0.3, w(0, 16) + 0.3);
  const prodP = ramp(t, w(0, 16), w(0, 16) + 1.0, EASE_IN_OUT);
  const opP = ramp(t, w(0, 19) - 0.3, w(0, 20) + 0.4);
  const askP = ramp(t, cue(1) - 0.3, cue(1) + 0.5);
  const intro = ramp(t, 0.3, 1.3) * (1 - ramp(t, w(0, 12) - 0.7, w(0, 12) - 0.1, EASE_IN_OUT));

  // ---------- baris 2: A₂ × B₁ ----------
  const tab2 = ramp(t, cue(2) - 0.2, cue(2) + 0.7) * (1 - ramp(t, cue(3) - 0.5, cue(3) + 0.1, EASE_IN_OUT));
  const lp2 = (r: number) => ramp(t, [w(2, 4), w(2, 7), w(2, 9), w(2, 32)][r] - 0.3, [w(2, 4), w(2, 7), w(2, 9), w(2, 32)][r] + 0.4, BACK);
  const cp2 = (r: number, c: number) => (r === 3 ? ramp(t, w(2, 32) + c * 0.12, w(2, 32) + 0.4 + c * 0.12) : lp2(r));
  const pT = [w(2, 9), w(2, 12), w(2, 16), w(2, 20)];
  const rT = [w(2, 26), w(2, 27), w(2, 29), w(2, 31)];
  const PSTR = ['1·1', '1·(−1)', '(−1)·1', '(−1)·(−1)'];
  const colLit2 = (c: number) => (c >= 1 ? Math.min(ramp(t, pT[c - 1] - 0.3, pT[c - 1] + 0.2), 1 - ramp(t, (pT[c] ?? w(2, 25)) - 0.4, pT[c] ?? w(2, 25))) : 0);
  const match = ramp(t, w(2, 33) - 0.3, w(2, 33) + 0.5);
  const rowLit2 = (r: number) => (r === 2 || r === 3 ? match * (0.7 + 0.3 * Math.sin(t * 2.5)) : 0);

  // ---------- baris 3: tabel perkalian C₂v ----------
  const mt = ramp(t, cue(3) - 0.1, cue(3) + 0.8) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.1, EASE_IN_OUT));
  const fill = (r: number, c: number) => ramp(t, w(3, 9) - 0.2 + (r * 4 + c) * 0.07, w(3, 9) + 0.3 + (r * 4 + c) * 0.07);
  const diag = ramp(t, w(3, 16) - 0.3, w(3, 19) + 0.3);
  const MX = 960 - 275;
  const MY = 280;
  const MS = 110;
  const MR = 74;

  // ---------- baris 4: E × E ----------
  const tab3 = ramp(t, cue(4) - 0.1, cue(4) + 0.8);
  const lp3 = (r: number) => ramp(t, [w(4, 11), w(4, 13), w(4, 15)][r] - 0.3, [w(4, 11), w(4, 13), w(4, 15)][r] + 0.4, BACK);
  const cp3 = (r: number, c: number) => (r < 2 ? lp3(r) : tk([w(4, 16), w(4, 17), w(4, 18)][c]));
  const redT = [w(4, 19), w(4, 20), w(4, 21)];
  const sumP = ramp(t, w(4, 22) - 0.3, w(4, 22) + 0.4);
  const reducible = ramp(t, w(4, 6) - 0.3, w(4, 6) + 0.5) * (1 - ramp(t, w(4, 11) - 0.4, w(4, 11), EASE_IN_OUT));

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <PoADefs />
        <Glow x={960} y={460} r={520} color="violet" opacity={0.04 + 0.02 * Math.sin(t * 0.7)} />

        {/* ===== judul pembuka ===== */}
        <g opacity={intro}>
          <SyText x={960} y={400} parts={[['Γ'], ['a', 'sub'], ['  ×  Γ'], ['b', 'sub']]} size={96} color={C.gold} font="serif" italic />
          <SyText x={960} y={520} parts={[['hasil kali langsung']]} size={44} color={C.ink} weight={600} opacity={ramp(t, w(0, 2) - 0.3, w(0, 2) + 0.5)} />
          <SyText x={960} y={590} parts={[['simetri dari hasil kali dua fungsi']]} size={32} color={C.muted} opacity={ramp(t, w(0, 9) - 0.3, w(0, 9) + 0.5)} />
        </g>
        {/* ===== p_x × p_y = xy ===== */}
        <g opacity={vis0}>
          <PhaseP x={400} y={450} L={130} ang={0} t={t} opacity={fA} />
          <SyText x={400} y={620} parts={[['p'], ['x', 'sub']]} size={38} color={C.ink} font="serif" italic opacity={fA} />
          <SyText x={565} y={450} parts={[['×']]} size={56} color={C.gold} opacity={fB} />
          <PhaseP x={730} y={450} L={130} ang={-Math.PI / 2} t={t} opacity={fB} />
          <SyText x={730} y={620} parts={[['p'], ['y', 'sub']]} size={38} color={C.ink} font="serif" italic opacity={fB} />
          <SyText x={890} y={450} parts={[['=']]} size={56} color={C.gold} opacity={prodP} />
          <g opacity={prodP} transform={`translate(1110 450) rotate(${8 * Math.sin(t * 0.6)}) scale(${0.7 + 0.3 * prodP}) translate(-1110 -450)`}>
            {[-Math.PI / 4, (3 * Math.PI) / 4, Math.PI / 4, (-3 * Math.PI) / 4].map((a, k) => (
              <path key={k} d={lobeD(1110, 450, a, 120)} fill={`url(#poA-${k < 2 ? 'gold' : 'violet'})`} stroke={k < 2 ? C.gold : C.violet} strokeWidth={3} />
            ))}
            <circle cx={1110} cy={450} r={5} fill={C.ink} />
          </g>
          <SyText x={1110} y={620} parts={[['xy']]} size={38} color={C.ink} font="serif" italic opacity={prodP} />
          <SyText x={1110} y={680} parts={[['simetrinya?']]} size={32} color={C.gold} opacity={askP} />
          <g opacity={opP}>
            <rect x={1300} y={410} width={420} height={80} rx={40} fill="rgba(10,14,30,0.85)" stroke={C.violet} strokeWidth={2.5} />
            <SyText x={1510} y={449} parts={[['orbital × operator μ̂']]} size={32} color={C.violet} />
          </g>
        </g>

        {/* ===== A₂ × B₁ ===== */}
        <CharGrid x={460} y={200} cw={CW2} head={HEAD2} headCol={[C.gold, C.ink, C.gold, C.cyan, C.cyan]} rows={ROWS2} rh={72} frame={tab2} opacity={tab2} hp={() => 1} lp={lp2} cp={cp2} colLit={colLit2} rowLit={rowLit2} rowLitCol={() => C.mint} t={t} size={36} headSize={32} />
        <g opacity={tab2}>
          {[0, 1, 2, 3].map((c) => {
            const v = A2[c] * B1[c];
            const show = tk(pT[c]);
            const r = ramp(t, rT[c] - 0.25, rT[c] + 0.35, EASE_IN_OUT);
            return (
              <g key={c}>
                <SyText x={G2.cx(c + 1)} y={G2.ry(2)} parts={[[PSTR[c]]]} size={c === 3 ? 28 : 31} color={C.ink} font="serif" opacity={show * (1 - r)} />
                <SyText x={G2.cx(c + 1)} y={G2.ry(2)} parts={[[mn(v)]]} size={38} color={chCol(v)} font="serif" weight={700} opacity={r} />
              </g>
            );
          })}
          <SyText x={G2.x + G2.w + 30} y={(G2.ry(2) + G2.ry(3)) / 2} parts={[['=']]} size={44} color={C.mint} opacity={match} anchor="start" />
        </g>

        {/* ===== tabel perkalian ===== */}
        <g opacity={mt}>
          <SyText x={MX + MS / 2} y={MY + MR / 2} parts={[['×']]} size={34} color={C.gold} />
          {IR.map((a, k) => (
            <g key={k}>
              <SyText x={MX + MS * (k + 1.5)} y={MY + MR / 2} parts={[[a]]} size={34} color={C.gold} font="serif" italic />
              <SyText x={MX + MS / 2} y={MY + MR * (k + 1.5)} parts={[[a]]} size={34} color={C.gold} font="serif" italic />
            </g>
          ))}
          <line x1={MX + 10} y1={MY + MR} x2={MX + MS * 5 - 10} y2={MY + MR} stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} />
          <line x1={MX + MS} y1={MY + 10} x2={MX + MS} y2={MY + MR * 5 - 10} stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} />
          {IR.map((a, r) =>
            IR.map((b, c) => {
              const d = r === c ? diag : 0;
              const x = MX + MS * (c + 1.5);
              const y = MY + MR * (r + 1.5);
              return (
                <g key={`${r}${c}`} opacity={fill(r, c)}>
                  {d > 0.01 ? <rect x={x - 46} y={y - 28} width={92} height={56} rx={28} fill={C.mint} opacity={0.18 * d} stroke={C.mint} strokeOpacity={d} strokeWidth={2.5} /> : null}
                  <SyText x={x} y={y} parts={[[prodName(a, b)]]} size={32} color={hc(d, C.ink, C.mint)} font="serif" italic />
                </g>
              );
            }),
          )}
          <SyText x={960} y={MY - 40} parts={[['C'], ['2v', 'sub'], [' (abelian): hasil kali selalu irep lagi']]} size={32} color={C.ink} opacity={ramp(t, w(3, 2) - 0.3, w(3, 2) + 0.5)} />
          <SyText x={960} y={MY + MR * 5 + 50} parts={[['diagonal: Γ × Γ = A'], ['1', 'sub']]} size={34} color={C.mint} weight={700} opacity={diag} />
        </g>

        {/* ===== E × E ===== */}
        <CharGrid x={300} y={230} cw={CW3} head={HEAD3} headCol={[C.gold, C.ink, C.gold, C.cyan]} rows={ROWS3} rh={72} frame={tab3} opacity={tab3} hp={() => 1} lp={lp3} cp={cp3} rowLit={(r) => (r === 2 ? 0.6 * pulse(t, w(4, 15), 2.6) + 0.3 * sumP : 0)} t={t} size={36} />
        <SyText x={660} y={600} parts={[['dimensi 2 × 2 = 4 → biasanya tereduksi']]} size={32} color={C.gold} opacity={reducible} />
        <SyText x={1500} y={240} parts={[['reduksi (h = 6)']]} size={30} color={C.muted} opacity={tk(redT[0])} />
      </Stage>

      {(
        [
          [<>A<Sub>1</Sub></>, '4 + 2 + 0', C.mint],
          [<>A<Sub>2</Sub></>, '4 + 2 − 0', C.mint],
          [<>E</>, '8 − 2 + 0', C.mint],
        ] as [React.ReactNode, string, string][]
      ).map(([lab, s, col], k) => (
        <CalcLine key={k} x={1170} y={320 + k * 90} size={38} opacity={tab3}>
          <Tk p={tk(redT[k])} color={C.gold}>
            {lab}:
          </Tk>
          <Tk p={tk(redT[k])}>
            <Frac n="1" d="6" />({s}) =
          </Tk>
          <Tk p={tk(redT[k] + 0.3)} color={col}>
            1
          </Tk>
        </CalcLine>
      ))}

      <Formula x={960} y={790} p={slot(t, w(1, 2) - 0.3, cue(2))} accent={C.gold} size={58}>
        χ<Sub>a×b</Sub>(<i>R</i>) = χ<Sub>a</Sub>(<i>R</i>) · χ<Sub>b</Sub>(<i>R</i>)
      </Formula>
      <Formula x={960} y={790} p={slot(t, w(2, 33) - 0.3, cue(3))} accent={C.mint} size={60}>
        A<Sub>2</Sub> × B<Sub>1</Sub> = <span style={{color: C.mint}}>B<Sub>2</Sub></span>
      </Formula>
      <Formula x={960} y={790} p={slot(t, w(4, 22) - 0.3, dur + 5)} accent={C.mint} size={60} caption="dimensi: 1 + 1 + 2 = 4 ✓">
        E × E = <span style={{color: C.mint}}>A<Sub>1</Sub> + A<Sub>2</Sub> + E</span>
      </Formula>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <Check x={G2.x + G2.w + 90} y={(G2.ry(2) + G2.ry(3)) / 2} p={match * tab2} r={18} />
      </svg>
    </AbsoluteFill>
  );
};
