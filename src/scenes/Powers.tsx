import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp, slot} from '../anim';
import {Card, Formula, Glow, Stage, Sub, Sup} from '../components/primitives';
import {H_CORNERS, cornerItem, cubeItems, EMPTY_CORNERS} from '../components/gA';
import {Stamp} from '../components/grupD';
import {CH4_S4, Mark, SyDefs, applyOps, axisB, molB, planeB, scr, type SymOp} from '../components/syB';
import {Render3D, VbDefs, mul, proj, type Cam, type Item, type V3} from '../components/vbC';
import {RichLabel} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 07: pangkat S₄ — ikuti satu H metana: S₄ → S₄² = C₂ (dua cermin saling hapus) → S₄³ = S₄⁻¹ → S₄⁴ = E;
// n genap: Sₙⁿ = E, n ganjil: Sₙⁿ = σh → Sₙ ganjil selalu disertai Cₙ dan σh; hanya Sₙ genap bisa bersembunyi (CH₄).
const C4: SymOp = {k: 'C', axis: [0, 0, 1], angle: Math.PI / 2};
const SH: SymOp = {k: 's', normal: [0, 0, 1]};
const SC = 1.5;
const K = (1.09 / Math.sqrt(3)) * SC;
const CH4B = {atoms: CH4_S4.atoms.map((a) => ({...a, pos: mul(a.pos, SC)})), bonds: CH4_S4.bonds};
const MX = 700;
const NX = 1420;
const H1 = CH4B.atoms[1].pos;
const POW: V3[] = [0, 1, 2, 3].map((n) => {
  let q = H1;
  for (let k = 0; k < n; k++) q = applyOps(q, [
    [C4, 1],
    [SH, 1],
  ]);
  return q;
});
const POW_LAB: [string, ('sub' | 'sup')?][][] = [
  [['E']],
  [['S'], ['4', 'sub']],
  [['S'], ['4', 'sub'], ['2', 'sup'], [' = C'], ['2', 'sub']],
  [['S'], ['4', 'sub'], ['3', 'sup']],
];

/** Garis coret yang tumbuh di atas teks HTML. */
const Strike: React.FC<{p: number; children: React.ReactNode}> = ({p, children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    {children}
    <span style={{position: 'absolute', left: '-4%', top: '52%', height: 4, width: `${108 * p}%`, background: C.red, borderRadius: 2, opacity: Math.min(1, p * 3)}} />
  </span>
);

export const Powers: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const bump = (p: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));

  // ---------- empat kali S₄ ----------
  const T = [wordOf(1, 'putaran', 0), wordOf(1, 'pencerminan', 0), wordOf(3, 'tiga', 0), wordOf(3, 'kembali')];
  const stepOps = (tt: number): [SymOp, number][] =>
    T.flatMap((s) => [
      [C4, ramp(tt, s - 0.1, s + 1.3, EASE_IN_OUT)],
      [SH, ramp(tt, s + 1.4, s + 2.5, EASE_IN_OUT)],
    ] as [SymOp, number][]);
  const ops = stepOps(t);
  const cubeIn = ramp(t, -0.3, 0.9) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.2, EASE_IN_OUT));
  const back = ramp(t, cue(5) + 0.2, cue(5) + 1.4, EASE_IN_OUT);
  const cubeOp = Math.max(cubeIn, back);
  const camC: Cam = {cx: MX, cy: 510, s: 200, yaw: 0.42 + 0.1 * Math.sin(0.3 * t), pitch: -0.36, persp: 9};
  const flash = Math.max(...T.map((s) => bump(ramp(t, s + 1.4, s + 2.5))));
  const trackOn = ramp(t, cue(0) + 0.5, cue(0) + 1.3) * cubeIn;
  // jejak H1
  const trail: string[] = [];
  const t0 = T[0] - 0.2;
  const nS = 90;
  for (let i = 0; i <= nS; i++) {
    const tt = t0 + ((Math.max(t, t0) - t0) * i) / nS;
    const P = proj(applyOps(H1, stepOps(tt)), camC);
    trail.push(`${i ? 'L' : 'M'}${P.X.toFixed(1)},${P.Y.toFixed(1)}`);
  }
  const visit = [0, 1, 2, 3].map((k) => (k === 0 ? trackOn : ramp(t, T[k - 1] + 2.4, T[k - 1] + 2.9) * cubeIn));
  const fullCircle = ramp(t, T[3] + 2.4, T[3] + 3.0) * cubeIn;
  const c2Lab = ramp(t, cue(2) - 0.2, cue(2) + 0.6) * (1 - ramp(t, cue(3) + 0.5, cue(3) + 1.2)) * cubeIn;

  const items: Item[] = [
    ...cubeItems(camC, {k: K, opacity: cubeOp}),
    ...EMPTY_CORNERS.map((c) => cornerItem(camC, mul(c, K), {opacity: cubeOp * 0.8})),
    ...planeB(camC, {u: [1, 0, 0], v: [0, 1, 0], a: 1.42, b: 1.42, opacity: cubeIn * (0.35 + 0.65 * flash), flash}),
    ...axisB(camC, {dir: [0, 0, 1], len: 1.6, color: C.violet, width: 4, spin: 1.4 * t, arrow: 1, ringR: 0.2, ringAt: 0.9, opacity: cubeOp}),
    ...axisB(camC, {dir: [0, 0, 1], len: 1.6, color: C.gold, width: 9, opacity: 0.45 * c2Lab}),
    ...molB(camC, CH4B, {ops, opacity: cubeOp, numOp: 1, tint: (i) => (i === 1 ? [C.gold, trackOn] : null)}),
    ...H_CORNERS.map((c) => cornerItem(camC, mul(c, K), {opacity: back, ok: back})),
  ].filter((x): x is Item => !!x);
  const zTop = scr(camC, [0, 0, 1.6]);

  // ---------- kartu ----------
  const fDer = slot(t, cue(1) - 0.2, cue(2));
  const d1 = ramp(t, cue(1), cue(1) + 0.6);
  const d2 = ramp(t, wordOf(1, 'pencerminan', 0) - 0.3, wordOf(1, 'pencerminan', 0) + 0.4);
  const d3 = ramp(t, wordOf(1, 'menghapus') - 0.3, wordOf(1, 'menghapus') + 0.5);
  const strike = ramp(t, wordOf(1, 'menghapus') + 0.1, wordOf(1, 'menghapus') + 0.9);
  const d4 = ramp(t, wordOf(1, 'seratus') - 0.3, wordOf(1, 'seratus') + 0.5);
  const fC2 = slot(t, cue(2), cue(3));
  const listP = [ramp(t, cue(3) + 0.1, cue(3) + 0.7), ramp(t, cue(3) + 0.4, cue(3) + 1.0), ramp(t, T[2] + 2.3, T[2] + 2.9), ramp(t, T[3] + 2.3, T[3] + 2.9)];
  const listOut = 1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT);
  const tBaru = wordOf(3, 'baru');
  const newHi = ramp(t, tBaru - 0.3, tBaru + 0.5);
  const tbl = ramp(t, cue(4) - 0.1, cue(4) + 0.7) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.3, EASE_IN_OUT));
  const rowE = ramp(t, wordOf(4, 'genap') - 0.3, wordOf(4, 'genap') + 0.5);
  const rowO = ramp(t, wordOf(4, 'ganjil', 0) - 0.3, wordOf(4, 'ganjil', 0) + 0.5);
  const fOdd = slot(t, cue(5), dur + 1);
  const hideRows = [0, 1, 2].map((k) => ramp(t, wordOf(5, 'genap') + 0.6 + k * 0.4, wordOf(5, 'genap') + 1.1 + k * 0.4) * back);
  const hide = ramp(t, wordOf(5, 'bersembunyi') - 0.3, wordOf(5, 'bersembunyi') + 0.5);

  const LIST: {parts: React.ReactNode; isNew: boolean}[] = [
    {parts: <>S<Sub>4</Sub></>, isNew: true},
    {parts: <>S<Sub>4</Sub><Sup>2</Sup> = C<Sub>2</Sub></>, isNew: false},
    {parts: <>S<Sub>4</Sub><Sup>3</Sup> = S<Sub>4</Sub><Sup>−1</Sup></>, isNew: true},
    {parts: <>S<Sub>4</Sub><Sup>4</Sup> = <i>E</i></>, isNew: false},
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={MX} y={510} r={420} color="violet" opacity={(0.07 + 0.02 * Math.sin(t)) * cubeOp} />
        <Render3D items={items} />
        <path d={trail.join(' ')} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="7 6" opacity={0.85 * trackOn * (1 - 0.5 * fullCircle)} />
        {POW.map((q, k) => {
          const P = scr(camC, q);
          const off: [number, number] = [P[0] > MX ? 40 : -40, P[1] > 510 ? 46 : -46];
          return (
            <RichLabel key={k} x={P[0] + off[0]} y={P[1] + off[1]} parts={k === 0 ? [['awal · E']] : POW_LAB[k]} size={30} color={k === 0 ? C.ink : k === 2 ? C.gold : C.violet} anchor={off[0] > 0 ? 'start' : 'end'} font="serif" italic opacity={visit[k]} />
          );
        })}
        <RichLabel x={zTop[0] - 30} y={zTop[1] - 10} parts={[['S'], ['4', 'sub']]} size={38} color={C.violet} font="serif" italic anchor="end" opacity={cubeOp * (1 - c2Lab)} />
        <RichLabel x={zTop[0] - 30} y={zTop[1] - 10} parts={[['S'], ['4', 'sub'], [' & C'], ['2', 'sub']]} size={38} color={C.gold} font="serif" italic anchor="end" opacity={c2Lab} />
        <RichLabel x={MX} y={865} parts={[['ikuti H nomor 1']]} size={30} color={C.gold} opacity={trackOn * (1 - fullCircle)} />
        <RichLabel x={MX} y={865} parts={[['empat langkah → kembali ke awal']]} size={30} color={C.mint} opacity={fullCircle} />

        {/* metana: S₄ tersembunyi */}
        {[
          {ok: true, parts: [['S'], ['4', 'sub'], [' ada']]},
          {ok: false, parts: [['C'], ['4', 'sub'], [' tidak ada']]},
          {ok: false, parts: [['σ'], ['h', 'sub'], [' tidak ada']]},
        ].map((r, k) => (
          <g key={k} opacity={hideRows[k]}>
            <Mark x={NX - 170} y={520 + k * 80} ok={r.ok} p={hideRows[k]} size={26} />
            <RichLabel x={NX - 125} y={520 + k * 80} parts={r.parts as [string, ('sub' | 'sup')?][]} size={34} color={C.ink} anchor="start" />
          </g>
        ))}
      </Stage>

      {/* turunan S₄² */}
      <Card x={NX} y={330} opacity={fDer} scale={0.95 + 0.05 * fDer} accent={C.violet} style={{padding: '22px 36px'}}>
        <div style={{fontSize: 56, fontFamily: FONT.serif, lineHeight: 1.4}}>
          <div style={{opacity: d1}}>
            S<Sub>4</Sub>
            <Sup>2</Sup> = (σ<Sub>h</Sub>C<Sub>4</Sub>)(σ<Sub>h</Sub>C<Sub>4</Sub>)
          </div>
          <div style={{opacity: d2}}>
            = <Strike p={strike}>σ<Sub>h</Sub>σ<Sub>h</Sub></Strike> C<Sub>4</Sub>C<Sub>4</Sub>
          </div>
          <div style={{opacity: d3}}>
            = <i>E</i> · C<Sub>4</Sub>
            <Sup>2</Sup>
            <span style={{opacity: d4}}>
              {' '}
              = <span style={{color: C.gold}}>putar 180°</span>
            </span>
          </div>
        </div>
      </Card>
      <Formula x={NX} y={330} p={fC2} accent={C.gold} caption={<>sumbu S<Sub>4</Sub> otomatis memuat C<Sub>2</Sub></>}>
        S<Sub>4</Sub>
        <Sup>2</Sup> = C<Sub>2</Sub>
      </Formula>
      {/* daftar pangkat S₄ */}
      {LIST.map((r, k) => (
        <div
          key={k}
          style={{
            position: 'absolute',
            left: NX - 220,
            top: 260 + k * 100,
            opacity: listP[k] * listOut,
            transform: `translateY(${(1 - listP[k]) * 16}px)`,
            fontFamily: FONT.serif,
            fontSize: 56,
            color: C.ink,
            padding: '4px 22px',
            borderRadius: 14,
            border: `2px solid ${r.isNew ? C.violet : 'transparent'}`,
            borderColor: r.isNew ? `rgba(160,131,255,${newHi})` : 'transparent',
            background: r.isNew ? `rgba(160,131,255,${0.14 * newHi})` : undefined,
            whiteSpace: 'nowrap',
          }}
        >
          {r.parts}
        </div>
      ))}
      <div style={{position: 'absolute', left: NX - 220, top: 680, fontFamily: FONT.sans, fontSize: 30, color: C.violet, fontWeight: 600, opacity: newHi * listOut}}>
        dua operasi baru dari satu sumbu
      </div>
      {/* tabel n genap / ganjil */}
      <Card x={960} y={450} opacity={tbl} scale={0.95 + 0.05 * tbl} accent={C.violet} style={{padding: '26px 40px'}}>
        <div style={{display: 'grid', gridTemplateColumns: '220px 300px 520px', rowGap: 18, alignItems: 'center', fontSize: 34}}>
          <div style={{fontFamily: FONT.mono, fontSize: 22, color: C.muted, letterSpacing: 3}}>n</div>
          <div style={{fontFamily: FONT.mono, fontSize: 22, color: C.muted, letterSpacing: 3}}>
            S<Sub>n</Sub>
            <Sup>n</Sup>
          </div>
          <div style={{fontFamily: FONT.mono, fontSize: 22, color: C.muted, letterSpacing: 3}}>JUMLAH PENCERMINAN</div>
          <div style={{opacity: rowE, color: C.mint, fontWeight: 600}}>genap</div>
          <div style={{opacity: rowE, fontFamily: FONT.serif, fontSize: 56}}>
            = <i>E</i>
          </div>
          <div style={{opacity: rowE, color: C.muted}}>genap → saling menghapus</div>
          <div style={{opacity: rowO, color: C.red, fontWeight: 600}}>ganjil</div>
          <div style={{opacity: rowO, fontFamily: FONT.serif, fontSize: 56}}>
            = σ<Sub>h</Sub>
          </div>
          <div style={{opacity: rowO, color: C.muted}}>ganjil → tersisa satu cermin</div>
        </div>
      </Card>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: tbl}}>
        {[
          {n: 4, y: 680, p: rowE, col: C.mint, lab: 'S₄⁴: 4 cermin → berpasangan saling hapus'},
          {n: 3, y: 780, p: rowO, col: C.red, lab: 'S₃³: 3 cermin → sisa satu σh'},
        ].map((r) => (
          <g key={r.n} opacity={r.p}>
            {Array.from({length: r.n}, (_, j) => {
              const ph = ((t * 0.5 + j / r.n) % 1 + 1) % 1;
              const lit = 0.45 + 0.55 * Math.max(0, Math.sin(Math.PI * ph));
              const paired = r.n === 4 || j < 2;
              return (
                <g key={j} transform={`translate(${520 + j * 70} ${r.y})`}>
                  <path d="M-14,-30 L14,-20 L14,30 L-14,20 Z" fill={C.cyan} fillOpacity={0.15 + 0.3 * lit} stroke={C.cyan} strokeWidth={2.5} />
                  {!paired ? <circle r={30} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="5 5" strokeDashoffset={-t * 10} /> : null}
                </g>
              );
            })}
            {Array.from({length: Math.floor(r.n / 2)}, (_, j) => (
              <path key={j} d={`M${520 + j * 140},${r.y + 40} Q${555 + j * 140},${r.y + 62} ${590 + j * 140},${r.y + 40}`} fill="none" stroke={r.col} strokeWidth={3} />
            ))}
            <text x={850} y={r.y + 4} dominantBaseline="central" fontFamily={FONT.sans} fontSize={30} fontWeight={600} fill={C.ink}>
              {r.lab}
            </text>
          </g>
        ))}
      </svg>
      <Formula x={NX} y={300} p={fOdd} accent={C.violet} caption={<>S<Sub>n</Sub> ganjil selalu disertai C<Sub>n</Sub> dan σ<Sub>h</Sub></>}>
        hanya S<Sub>n</Sub> genap bersembunyi
      </Formula>
      <Stamp x={NX} y={790} p={hide} color={C.violet} rot={-4} size={34} text="S₄ BERSEMBUNYI" sub="pada metana" />
    </AbsoluteFill>
  );
};
