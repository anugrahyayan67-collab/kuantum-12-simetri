import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Card, Formula, Glow, Stage, Sub, Sup} from '../components/primitives';
import {CalcLine, CharGrid, gridGeo, hc, pulse, S1, Tk, type GRow, type P} from '../components/gD';
import {axisItem, H2O, molDraw, planeItem, SyDefs, SyText, type SMol} from '../components/syC';
import {Render3D, rotZ, sphere, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// SALC air: P^Γ φ₁ = Σ χ^Γ(R) Rφ₁; Rφ₁ = φ₁, φ₂, φ₂, φ₁ (E, C₂, σv(xz), σv′(yz)).
// A₁ → 2φ₁ + 2φ₂ ∝ φ₁ + φ₂; B₂ → 2φ₁ − 2φ₂ ∝ φ₁ − φ₂; A₂, B₁ → 0.

const TX = 840;
const TY = 196;
const CW = [190, 190, 190, 210, 210];
const G = gridGeo(TX, TY, CW, 70, 66, 3);
const HEAD: (P | null)[] = [null, [['E']], [['C'], ['2', 'sub']], [['σ'], ['v', 'sub'], ['(xz)']], [['σ'], ['v', 'sub'], ['′(yz)']]];
const phi = (k: number): P => [['φ'], [String(k), 'sub']];
const ROWS: GRow[] = [
  {lab: [['R φ'], ['1', 'sub']], labCol: C.blue, cells: [1, 2, 2, 1].map((k) => ({parts: phi(k), color: C.blue}))},
  {lab: [['χ(A'], ['1', 'sub'], [')']], labCol: C.mint, cells: [1, 1, 1, 1].map((v) => ({v}))},
  {lab: [['χ(B'], ['2', 'sub'], [')']], labCol: C.gold, cells: [1, -1, -1, 1].map((v) => ({v}))},
];

const WATER: SMol = {...H2O, atoms: H2O.atoms.map((a, i) => ({...a, label: i === 0 ? 'O' : String(i)}))};
const H1: V3 = WATER.atoms[1].pos;
const H2: V3 = WATER.atoms[2].pos;

/** Molekul air 2D kecil (tampak depan) dengan dua 1s berkoefisien. sw = 0..1 tukar posisi (C₂). */
const MiniWater: React.FC<{cx: number; cy: number; c1: number; c2: number; sw: number; t: number; p: number}> = ({cx, cy, c1, c2, sw, t, p}) => {
  if (p <= 0.001) return null;
  const k = Math.cos(Math.PI * sw);
  const hx = (s: number) => cx + s * 125 * k;
  const hy = cy + 70;
  return (
    <g opacity={Math.min(1, p * 1.4)}>
      <line x1={cx} y1={cy - 30} x2={hx(-1)} y2={hy} stroke="#9aa6c6" strokeWidth={10} strokeLinecap="round" />
      <line x1={cx} y1={cy - 30} x2={hx(1)} y2={hy} stroke="#9aa6c6" strokeWidth={10} strokeLinecap="round" />
      <S1 x={hx(-1)} y={hy} c={c1} r0={62} t={t} />
      <S1 x={hx(1)} y={hy} c={c2} r0={62} t={t} ph={1.3} />
      <circle cx={hx(-1)} cy={hy} r={14} fill="#f2f5ff" />
      <circle cx={hx(1)} cy={hy} r={14} fill="#f2f5ff" />
      <circle cx={cx} cy={cy - 30} r={38} fill="#ff4d63" />
      <text x={cx} y={cy - 28} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={30} fill="#fff">
        O
      </text>
    </g>
  );
};

export const Salc: React.FC = () => {
  const {t, cue, word: w, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const tk = (a: number) => ramp(t, a - 0.2, a + 0.35);

  // ---------- molekul 3D (baris 0–5) ----------
  const molP = ramp(t, 0.2, 1.4) * (1 - ramp(t, cue(6) - 0.6, cue(6), EASE_IN_OUT));
  const cam: Cam = {cx: 400, cy: 430, s: 240, yaw: 1.32 + 0.16 * Math.sin(t * 0.32), pitch: -0.26, persp: 9};
  // operasi pada φ₁ (penanda emas bergerak, lalu kembali dengan silang-pudar)
  const ops = [
    {a: w(3, 8), b: w(3, 10)},
    {a: w(3, 12), b: w(3, 15)},
    {a: w(3, 17), b: w(3, 21)},
    {a: w(3, 23), b: w(3, 26)},
  ];
  const u = ops.map((o) => ramp(t, o.a, o.b, EASE_IN_OUT));
  const back = ops.map((o, k) => ramp(t, (ops[k + 1]?.a ?? cue(4)) - 0.55, (ops[k + 1]?.a ?? cue(4)) - 0.05, EASE_IN_OUT));
  const markerAt = (k: number): V3 => {
    const p = u[k];
    if (k === 1) return rotZ(H1, Math.PI * p);
    if (k === 2) return [H1[0], H1[1] * (1 - 2 * p), H1[2]];
    if (k === 3) return [H1[0] * (1 - 2 * p), H1[1], H1[2]];
    return H1;
  };
  const trackOn = ramp(t, w(3, 6) - 0.3, w(3, 6) + 0.4) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT));
  const curOp = (k: number) => (k === 0 ? Math.min(ramp(t, ops[0].a - 0.3, ops[0].a), 1 - back[0]) : Math.min(ramp(t, ops[k].a - 0.05, ops[k].a + 0.1), 1 - back[k]));
  const restOp = 1 - Math.max(...[0, 1, 2, 3].map(curOp));
  // SALC pada molekul 3D
  const a1Mol = ramp(t, w(4, 16) - 0.3, w(4, 16) + 0.6) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.3, EASE_IN_OUT));
  const b2Mol = ramp(t, w(5, 18) - 0.3, w(5, 18) + 0.6);
  const blue = 1 - Math.max(a1Mol, b2Mol, trackOn);
  const c2Vis = Math.max(0.12, curOp(1));
  const items: (Item | null)[] = [
    ...molDraw(cam, WATER, {opacity: molP, rs: 1.2}),
    sphere(cam, {center: H1, r: 0.5, color: 'blue', opacity: 0.4 * molP * Math.max(blue, trackOn * 0.6)}),
    sphere(cam, {center: H2, r: 0.5, color: 'blue', opacity: 0.4 * molP * Math.max(blue, trackOn)}),
    ...[0, 1, 2, 3].map((k) => sphere(cam, {center: markerAt(k), r: 0.53, color: 'gold', opacity: 0.6 * molP * trackOn * (k === 0 ? Math.max(curOp(0), restOp) : curOp(k)), glow: 0.6})),
    sphere(cam, {center: H1, r: 0.52, color: 'gold', opacity: 0.5 * molP * (a1Mol + b2Mol)}),
    sphere(cam, {center: H2, r: 0.52, color: 'gold', opacity: 0.5 * molP * a1Mol}),
    sphere(cam, {center: H2, r: 0.52, color: 'violet', opacity: 0.5 * molP * b2Mol}),
    axisItem(cam, {a: [0, 0, -1.0], b: [0, 0, 1.35], opacity: c2Vis * molP, width: 4}),
    planeItem(cam, {corners: [[-1.3, 0, -1.0], [1.3, 0, -1.0], [1.3, 0, 1.3], [-1.3, 0, 1.3]], opacity: curOp(2) * molP, depthBias: 3}),
    planeItem(cam, {corners: [[0, -1.4, -1.0], [0, 1.4, -1.0], [0, 1.4, 1.3], [0, -1.4, 1.3]], opacity: curOp(3) * molP, depthBias: 3}),
  ];

  // ---------- baris 0–2 (kanan) ----------
  const red = ramp(t, w(0, 11) - 0.3, w(0, 15) + 0.3, BACK) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.2, EASE_IN_OUT));
  const which = ramp(t, w(0, 17) - 0.3, w(0, 18) + 0.4);
  const defP = ramp(t, cue(1) - 0.1, cue(1) + 0.6) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.2, EASE_IN_OUT));
  const letters = [w(1, 9), w(1, 10), w(1, 11), w(1, 12)].map((a) => ramp(t, a - 0.25, a + 0.35, BACK));
  const salcWord = ramp(t, w(1, 14) - 0.3, w(1, 14) + 0.4);
  const projBig = ramp(t, cue(2) + 1.2, w(2, 4) + 0.4) * (1 - ramp(t, cue(3) - 0.5, cue(3) + 0.1, EASE_IN_OUT));
  const hR = Math.max(pulse(t, w(2, 9), 2.6), 0);
  const hX = pulse(t, w(2, 14), 2.6);
  const hS = pulse(t, w(2, 20), 2.0);
  const steps = [w(2, 6), w(2, 9), w(2, 14), w(2, 19)].map((a) => ramp(t, a - 0.3, a + 0.4, BACK));

  // ---------- tabel (baris 3–5) ----------
  const tab = ramp(t, cue(3) - 0.1, cue(3) + 0.7) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));
  const cellT = [
    [w(3, 10), w(3, 15), w(3, 21), w(3, 26)],
    [w(4, 4), w(4, 4) + 0.2, w(4, 4) + 0.4, w(4, 4) + 0.6],
    [w(5, 4), w(5, 5), w(5, 7), w(5, 9)],
  ];
  const lp = (r: number) => ramp(t, [w(3, 6), w(4, 1), w(5, 1)][r] - 0.3, [w(3, 6), w(4, 1), w(5, 1)][r] + 0.4, BACK);
  const cp = (r: number, c: number) => ramp(t, cellT[r][c] - 0.2, cellT[r][c] + 0.4, BACK);
  const colLit = (c: number) => (c >= 1 ? curOp(c - 1) * trackOn : 0);
  const rowLit = (r: number) => (r === 1 ? Math.min(ramp(t, cue(4), cue(4) + 0.4), 1 - ramp(t, cue(5) - 0.3, cue(5) + 0.2)) : r === 2 ? ramp(t, cue(5), cue(5) + 0.4) : 0);
  const smallF = ramp(t, cue(3) + 0.3, cue(3) + 1.2) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));

  // ---------- baris 6 ----------
  const pics = ramp(t, cue(6) - 0.1, cue(6) + 0.8);
  const swap = ramp(t, w(6, 6) - 0.2, w(6, 9) + 0.2, EASE_IN_OUT) * (1 - ramp(t, w(6, 11) - 0.6, w(6, 11) - 0.05, EASE_IN_OUT));
  const swapB = ramp(t, w(6, 13) - 0.2, w(6, 18) + 0.2, EASE_IN_OUT);
  const sumOk = pulse(t, w(6, 6), 2.4);
  const flipLit = pulse(t, w(6, 14), 2.4);
  const zA2 = ramp(t, w(6, 21) - 0.3, w(6, 21) + 0.5);
  const zB1 = ramp(t, w(6, 24) - 0.3, w(6, 24) + 0.5);
  const zRes = ramp(t, w(6, 27) - 0.3, w(6, 27) + 0.3);
  const lineY = [650, 740];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={400} y={430} r={360} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 0.8)} />
        <Render3D items={items} />
        <SyText x={400} y={180 + 30} parts={[['φ'], ['1', 'sub'], ['   ·   φ'], ['2', 'sub'], ['  (1s H)']]} size={32} color={C.blue} font="serif" opacity={molP * (1 - smallF) * ramp(t, 0.6, 1.6)} />

        {/* baris 0: hasil reduksi */}
        <g opacity={red}>
          <SyText x={1320} y={300} parts={[['dari rumus reduksi:']]} size={30} color={C.muted} />
          <rect x={1150} y={340} width={340} height={80} rx={40} fill="rgba(94,240,176,0.1)" stroke={C.mint} strokeWidth={3} />
          <SyText x={1320} y={378} parts={[['Γ = A'], ['1', 'sub'], [' + B'], ['2', 'sub']]} size={44} color={C.mint} font="serif" italic />
          <SyText x={1320} y={500} parts={[['φ'], ['1', 'sub'], [' + φ'], ['2', 'sub'], [' ?    φ'], ['1', 'sub'], [' − φ'], ['2', 'sub'], [' ?']]} size={40} color={C.gold} font="serif" italic opacity={which * (0.75 + 0.25 * Math.sin(t * 2.6))} />
          <SyText x={1320} y={570} parts={[['kombinasi mana persisnya?']]} size={32} color={C.ink} opacity={which} />
        </g>

        {/* baris 1: definisi SALC */}
        <g opacity={defP}>
          {['S', 'A', 'L', 'C'].map((ch, k) => (
            <g key={k} opacity={Math.max(salcWord, letters[k] * 0.25 + 0.25)} transform={`translate(${1110 + k * 130} 380) scale(${0.9 + 0.1 * letters[k]})`}>
              <SyText x={0} y={0} parts={[[ch]]} size={120} color={hc(letters[k], C.muted, C.gold)} font="serif" weight={700} />
            </g>
          ))}
          {[
            ['symmetry', 'simetri', 3],
            ['adapted', 'teradaptasi', 2],
            ['linear', 'linear', 1],
            ['combination', 'kombinasi', 0],
          ].map(([en, id, k], i) => (
            <SyText key={i} x={1110 + i * 130} y={480} parts={[[en as string]]} size={24} color={C.muted} font="mono" opacity={letters[k as number] * 0.9} />
          ))}
          <SyText x={1305} y={570} parts={[['kombinasi linear teradaptasi simetri']]} size={34} color={C.ink} opacity={ramp(t, w(1, 9) - 0.3, w(1, 12) + 0.3)} />
          <SyText x={1305} y={630} parts={[['bertransformasi persis seperti satu irep']]} size={30} color={C.mint} opacity={ramp(t, w(1, 3) - 0.3, w(1, 7) + 0.3)} />
        </g>

        {/* baris 2: langkah operator proyeksi */}
        {['ambil satu fungsi φ', 'kenakan setiap operasi R', 'kalikan dengan karakter χ', 'jumlahkan semuanya'].map((s, k) => (
          <g key={k} opacity={steps[k] * projBig}>
            <circle cx={1010} cy={600 + k * 64} r={20} fill="rgba(10,14,30,0.9)" stroke={C.gold} strokeWidth={2.5} />
            <SyText x={1010} y={600 + k * 64} parts={[[String(k + 1)]]} size={24} color={C.gold} font="mono" />
            <SyText x={1050} y={600 + k * 64} parts={[[s]]} size={32} color={C.ink} anchor="start" />
          </g>
        ))}

        {/* tabel */}
        <CharGrid x={TX} y={TY} cw={CW} rh={66} head={HEAD} headCol={[C.gold, C.ink, C.gold, C.cyan, C.cyan]} rows={ROWS} frame={tab} opacity={tab} hp={() => 1} lp={lp} cp={cp} colLit={colLit} rowLit={rowLit} rowLitCol={(r) => (r === 1 ? C.mint : C.gold)} t={t} size={36} headSize={32} />

        {/* baris 6: gambar SALC */}
        <g opacity={pics}>
          <MiniWater cx={620} cy={400} c1={1} c2={1} sw={swap} t={t} p={1} />
          <MiniWater cx={1300} cy={400} c1={1} c2={-1} sw={Math.max(swap, swapB)} t={t} p={1} />
          <SyText x={620} y={570} parts={[['a'], ['1', 'sub'], [':  φ'], ['1', 'sub'], [' + φ'], ['2', 'sub']]} size={40} color={C.mint} font="serif" italic />
          <SyText x={1300} y={570} parts={[['b'], ['2', 'sub'], [':  φ'], ['1', 'sub'], [' − φ'], ['2', 'sub']]} size={40} color={C.gold} font="serif" italic />
          <SyText x={620} y={250} parts={[['tidak berubah oleh operasi apa pun']]} size={30} color={C.mint} opacity={sumOk} />
          <SyText x={1300} y={250} parts={[['C'], ['2', 'sub'], [' / tukar H → berganti tanda']]} size={30} color={C.gold} opacity={flipLit} />
        </g>
      </Stage>

      {/* rumus operator proyeksi besar (baris 2) */}
      <Formula x={1320} y={420} p={projBig} accent={C.gold} size={64}>
        <i>P̂</i>
        <Sup>Γ</Sup> φ ={' '}
        <Tk p={1} lit={hS}>
          Σ<Sub>R</Sub>
        </Tk>
        <Tk p={1} lit={hX}>
          χ<Sup>Γ</Sup>(<i>R</i>)
        </Tk>
        <Tk p={1} lit={hR}>
          <i>R</i>φ
        </Tk>
      </Formula>
      {/* versi ringkas di bawah molekul */}
      <Card x={400} y={810} opacity={smallF} accent={C.gold}>
        <div style={{fontFamily: FONT.serif, fontSize: 40, whiteSpace: 'nowrap'}}>
          <i>P̂</i>
          <Sup>Γ</Sup>φ<Sub>1</Sub> = Σ χ<Sup>Γ</Sup>(<i>R</i>) <i>R</i>φ<Sub>1</Sub>
        </div>
      </Card>

      {/* hasil A₁ dan B₂ */}
      <CalcLine x={870} y={lineY[0]} size={42} opacity={tab}>
        <Tk p={tk(w(4, 1))} color={C.mint}>
          A<Sub>1</Sub>:
        </Tk>
        <Tk p={tk(w(4, 6))}>
          φ<Sub>1</Sub> + φ<Sub>2</Sub> + φ<Sub>2</Sub> + φ<Sub>1</Sub>
        </Tk>
        <Tk p={tk(w(4, 7))}>
          = 2φ<Sub>1</Sub> + 2φ<Sub>2</Sub>
        </Tk>
        <Tk p={tk(w(4, 16))} color={C.mint}>
          → φ<Sub>1</Sub> + φ<Sub>2</Sub>
        </Tk>
      </CalcLine>
      <CalcLine x={870} y={lineY[1]} size={42} opacity={tab}>
        <Tk p={tk(w(5, 1))} color={C.gold}>
          B<Sub>2</Sub>:
        </Tk>
        <Tk p={tk(w(5, 10))}>
          φ<Sub>1</Sub> − φ<Sub>2</Sub> − φ<Sub>2</Sub> + φ<Sub>1</Sub>
        </Tk>
        <Tk p={tk(w(5, 11))}>
          = 2φ<Sub>1</Sub> − 2φ<Sub>2</Sub>
        </Tk>
        <Tk p={tk(w(5, 18))} color={C.gold}>
          → φ<Sub>1</Sub> − φ<Sub>2</Sub>
        </Tk>
      </CalcLine>
      <SvgNote x={870} y={lineY[0] + 50} p={tab * ramp(t, w(4, 14) - 0.3, w(4, 15) + 0.3) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.2))} text="dinormalisasi (faktor 2 dibuang)" />

      {/* A₂ dan B₁ → 0 */}
      <CalcLine x={960} y={690} size={40} anchor="center" opacity={pics * zA2}>
        A<Sub>2</Sub>: φ<Sub>1</Sub> + φ<Sub>2</Sub> − φ<Sub>2</Sub> − φ<Sub>1</Sub> = <Tk p={zRes} color={C.muted}>0</Tk>
      </CalcLine>
      <CalcLine x={960} y={780} size={40} anchor="center" opacity={pics * zB1}>
        B<Sub>1</Sub>: φ<Sub>1</Sub> − φ<Sub>2</Sub> + φ<Sub>2</Sub> − φ<Sub>1</Sub> = <Tk p={zRes} color={C.muted}>0</Tk>
      </CalcLine>
      <CalcLine x={960} y={860} size={28} anchor="center" opacity={pics * ramp(t, w(6, 28) - 0.3, w(6, 30) + 0.3)}>
        <span style={{fontFamily: FONT.sans, color: C.mint}}>sesuai rumus reduksi: Γ = A₁ + B₂</span>
      </CalcLine>
      <div style={{display: 'none'}}>{mix(0, 1, 0)}</div>
    </AbsoluteFill>
  );
};

const SvgNote: React.FC<{x: number; y: number; p: number; text: string}> = ({x, y, p, text}) =>
  p <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x + 60, top: y, transform: 'translate(0,-50%)', opacity: p, fontFamily: FONT.sans, fontSize: 26, color: C.muted, whiteSpace: 'nowrap'}}>{text}</div>
  );
