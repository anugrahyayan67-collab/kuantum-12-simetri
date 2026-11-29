import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Glow, Stage} from '../components/primitives';
import {GcDefs, Matrix, OP, OpChip, TX, TableFrame, chiColor, diag3, fmt, geom, opColor} from '../components/gC';
import {H2O, SyDefs, molDraw} from '../components/syC';
import {arrow3} from '../components/syD';
import {Render3D, VbDefs, pOrb, proj, rotZ, type Cam, type Item, type V3} from '../components/vbC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 21: representasi matriks C₂v pada basis (x, y, z): E = I, C₂ = diag(−1,−1,1), σv(xz) = diag(1,−1,1), σv′(yz) = diag(−1,1,1).
// C₂·σv(xz) = σv′(yz). Fungsi basis: p_z (1,1,1,1), p_x (1,−1,1,−1), p_y (1,−1,−1,1).
const OPS = ['E', 'C2', 'sxz', 'syz'];
const D = [
  [1, 1, 1],
  [-1, -1, 1],
  [1, -1, 1],
  [-1, 1, 1],
];
const MATS = D.map(([a, b, c]) => diag3(a, b, c));
const opF = [
  (v: V3) => v,
  (v: V3, u: number) => rotZ(v, Math.PI * u),
  (v: V3, u: number): V3 => [v[0], v[1] * Math.cos(Math.PI * u), v[2]],
  (v: V3, u: number): V3 => [v[0] * Math.cos(Math.PI * u), v[1], v[2]],
];
const O: V3 = H2O.atoms[0].pos;
const AX_COL = [C.pink, C.amber, C.blue];
const GRID: [number, number][] = [
  [1290, 330],
  [1660, 330],
  [1290, 620],
  [1660, 620],
];
const CH = [
  [1, 1, 1, 1],
  [1, -1, 1, -1],
  [1, -1, -1, 1],
];
const TG = geom(1090, 300, [150, 140, 140, 150, 150], [80, 86, 86, 86]);

/** Urutan empat operasi (maju–tahan–kembali) mulai s, tiap operasi d detik. */
const opSeq = (t: number, s: number, d: number) =>
  [0, 1, 2, 3].map((k) => {
    const a = s + k * d;
    const fw = 0.42 * d;
    const back = 0.3 * d;
    return {a, done: a + fw, u: ramp(t, a, a + fw, EASE_IN_OUT) - ramp(t, a + d - back - 0.05, a + d - 0.05, EASE_IN_OUT)};
  });

export const Rep: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- L0: grup → sesuatu yang dihitung ----------
  const l0 = ramp(t, -0.2, 1.0) * (1 - ramp(t, cue(1) + 1.5, cue(1) + 2.3, EASE_IN_OUT));
  const act = ramp(t, wordOf(0, 'bertindak') - 0.3, wordOf(0, 'bertindak') + 0.6);
  // ---------- L1: basis & bentuk umum ----------
  const basis = ramp(t, wordOf(1, 'basis') - 0.4, wordOf(1, 'basis') + 0.6);
  const gen = slot(t, wordOf(1, 'matriks') - 0.4, cue(2) + 0.2);
  // ---------- L2: empat matriks ----------
  const tM = [wordOf(2, 'identitas'), wordOf(2, 'membalik', 0), wordOf(2, 'membalik', 1), wordOf(2, 'membalik', 2)];
  const matIn = (k: number) => ramp(t, tM[k] - (k === 0 ? 0.5 : 1.2), tM[k] - (k === 0 ? 0 : 0.6), BACK);
  const gridOut = 1 - ramp(t, cue(3) - 0.2, cue(3) + 0.5, EASE_IN_OUT);
  const opU = [0, 1, 2, 3].map((k) => (k === 0 ? 0 : ramp(t, tM[k] - 0.3, tM[k] + 0.9, EASE_IN_OUT) - ramp(t, tM[k] + 2.0, tM[k] + 2.7, EASE_IN_OUT)));
  const flash = [0, 1, 2, 3].map((k) => Math.sin(Math.PI * ramp(t, tM[k] - 0.4, tM[k] + 2.4, (x) => x)));
  // ---------- L3: perkalian ----------
  const prod = ramp(t, cue(3) + 0.2, cue(3) + 1.0) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT));
  const tMul = wordOf(3, 'dikali', 1);
  const rowP = (r: number) => ramp(t, tMul - 0.2 + r * 0.7, tMul + 0.3 + r * 0.7, BACK);
  const rowHi = (r: number) => Math.sin(Math.PI * ramp(t, tMul - 0.4 + r * 0.7, tMul + 0.8 + r * 0.7, (x) => x));
  const tabOk = ramp(t, wordOf(3, 'menghasilkan') - 0.2, wordOf(3, 'menghasilkan') + 0.6);
  // ---------- L4: definisi ----------
  const defP = slot(t, cue(4) - 0.1, cue(5) - 0.1);
  const other = ramp(t, wordOf(4, 'berbeda') - 0.3, wordOf(4, 'berbeda') + 0.5);
  // ---------- L5–L6: orbital p ----------
  const tab = ramp(t, cue(5) - 0.2, cue(5) + 0.7);
  const basisFade = 1 - ramp(t, cue(5) - 0.4, cue(5) + 0.4, EASE_IN_OUT);
  const sz = opSeq(t, wordOf(5, 'tidak') - 0.2, 1.35);
  const sx = opSeq(t, cue(6) + 0.2, 1.2);
  const tPy = wordOf(6, 'Orbital', 1);
  const sy = opSeq(t, tPy - 0.1, 1.05);
  const pzOn = ramp(t, wordOf(5, 'p') - 0.4, wordOf(5, 'p') + 0.3) * (1 - ramp(t, cue(6) - 0.4, cue(6), EASE_IN_OUT));
  const pxOn = ramp(t, cue(6) - 0.2, cue(6) + 0.3) * (1 - ramp(t, tPy - 0.5, tPy - 0.1, EASE_IN_OUT));
  const pyOn = ramp(t, tPy - 0.2, tPy + 0.3);
  const seqs = [sz, sx, sy];
  const rowOn = [ramp(t, cue(5) + 0.2, cue(5) + 0.8), ramp(t, cue(6) - 0.2, cue(6) + 0.4), ramp(t, tPy - 0.3, tPy + 0.3)];
  const cellP = (r: number, c: number) => ramp(t, seqs[r][c].done - 0.1, seqs[r][c].done + 0.35, BACK);

  // ---------- 3D ----------
  // operasi aktif: matriks (L2) atau orbital (L5–L6) — tidak pernah tumpang tindih
  const U = [0, 1, 2, 3].map((k) => opU[k] + sz[k].u + sx[k].u + sy[k].u);
  const tf = (v: V3) => opF[3](opF[2](opF[1](v, U[1]), U[2]), U[3]);
  const molIn = ramp(t, -0.3, 1.2);
  const cam: Cam = {cx: 540, cy: 530, s: 170, yaw: 0.66 + 0.16 * Math.sin(t * 0.3), pitch: -0.3, persp: 9};
  const axV: V3[] = [
    [1.25, 0, 0],
    [0, 1.25, 0],
    [0, 0, 1.25],
  ];
  // sumbu yang dibalik oleh operasi aktif (untuk sorotan)
  const flipHi = [0, 1, 2].map((a) => Math.max(...[1, 2, 3].map((k) => (D[k][a] < 0 ? Math.min(1, opU[k] * 1.5) : 0))));
  const pd = (d: V3) => tf(d);
  const items: (Item | null)[] = [
    ...molDraw(cam, H2O, {tf, opacity: molIn, rs: 1.15}),
    ...axV.map((v, a) => arrow3(cam, {a: tf(O), b: tf([O[0] + v[0], O[1] + v[1], O[2] + v[2]]), color: AX_COL[a], width: 5 + 3 * flipHi[a], opacity: basis * basisFade, head: 20, depth: -50})),
    ...(pzOn > 0.01 ? pOrb(cam, {origin: tf(O), dir: pd([0, 0, 1]), len: 1.0, wid: 0.3, opacity: 0.85 * pzOn, glow: 0.5 + 0.3 * Math.sin(t * 2.2)}) : []),
    ...(pxOn > 0.01 ? pOrb(cam, {origin: tf(O), dir: pd([1, 0, 0]), len: 1.0 * Math.max(0.02, Math.hypot(...pd([1, 0, 0]))), wid: 0.3, opacity: 0.85 * pxOn, glow: 0.5 + 0.3 * Math.sin(t * 2.2)}) : []),
    ...(pyOn > 0.01 ? pOrb(cam, {origin: tf(O), dir: pd([0, 1, 0]), len: 1.0 * Math.max(0.02, Math.hypot(...pd([0, 1, 0]))), wid: 0.3, opacity: 0.85 * pyOn, glow: 0.5 + 0.3 * Math.sin(t * 2.2)}) : []),
  ];
  const axLab = axV.map((v) => proj(tf([O[0] + v[0] * 1.18, O[1] + v[1] * 1.18, O[2] + v[2] * 1.18]), cam));

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <GcDefs />
        <Glow x={540} y={470} r={420} color="gold" opacity={0.05 + 0.02 * Math.sin(t * 1.0)} />
        <Glow x={1450} y={470} r={480} color="violet" opacity={0.05 + 0.02 * Math.sin(t * 0.7)} />
        <Motes x={140} y={200} w={1640} h={640} t={t} n={20} color={C.blue} opacity={0.35} />

        <Render3D items={items} />
        <g opacity={basis * basisFade}>
          {['x', 'y', 'z'].map((s, a) => (
            <TX key={s} x={axLab[a].X} y={axLab[a].Y} parts={s} size={34} color={AX_COL[a]} italic />
          ))}
        </g>
        {/* label operasi yang sedang berjalan di bawah molekul */}
        {[1, 2, 3].map((k) => (
          <OpChip key={k} x={540} y={790} k={OPS[k]} size={34} p={Math.min(1, Math.abs(U[k]) * 3)} glow={Math.abs(U[k])} />
        ))}

        {/* ===== L0 ===== */}
        <g opacity={l0}>
          {OPS.map((k, i) => (
            <OpChip key={k} x={1170 + i * 150} y={330} k={k} size={32} p={ramp(t, 0.3 + i * 0.2, 0.9 + i * 0.2, BACK)} />
          ))}
          <g opacity={act}>
            <path d="M1395,395 L1395,470" stroke={C.muted} strokeWidth={4} markerEnd="url(#arrow-muted)" />
            <TX x={1395} y={540} parts="angka yang bisa dihitung" size={34} color={C.blue} font="sans" weight={600} />
            <Matrix x={1395} y={650} m={[['?', '?', '?'], ['?', '?', '?'], ['?', '?', '?']]} cell={44} size={26} col={() => C.blue} bracket={C.blue} />
          </g>
        </g>

        {/* ===== L2: empat matriks ===== */}
        <g opacity={gridOut}>
          {MATS.map((m, k) => {
            const [x, y] = GRID[k];
            const p = matIn(k);
            return (
              <g key={k} opacity={p}>
                <TX x={x - 125} y={y} parts={[...(OP[OPS[k]] ?? []), [' =']]} size={32} color={opColor(OPS[k])} italic anchor="end" />
                <Matrix x={x} y={y} m={m} cell={64} size={32} p={1} bracket={C.blue} diag={flash[k]} diagColor={C.blue} t={t} />
              </g>
            );
          })}
        </g>

        {/* ===== L3: perkalian ===== */}
        <g opacity={prod}>
          <TX x={1250} y={300} parts={[['C'], ['2', 'sub']]} size={32} color={C.gold} italic />
          <TX x={1490} y={300} parts={[['σ'], ['v', 'sub'], ['(xz)']]} size={32} color={C.cyan} italic />
          <TX x={1730} y={300} parts={[['σ'], ['v', 'sub'], ['′(yz)']]} size={32} color={C.cyan} italic />
          <Matrix x={1250} y={460} m={MATS[1]} cell={58} size={30} bracket={C.blue} />
          <TX x={1370} y={460} parts="·" size={48} color={C.ink} />
          <Matrix x={1490} y={460} m={MATS[2]} cell={58} size={30} bracket={C.blue} />
          <TX x={1610} y={460} parts="=" size={44} color={C.ink} />
          <Matrix x={1730} y={460} m={MATS[3]} cell={58} size={30} bracket={C.blue} op={(r, c) => (r === c ? rowP(r) : rowP(2))} />
          {[0, 1, 2].map((r) => (
            <g key={r} opacity={rowHi(r)}>
              {[1250, 1490, 1730].map((x) => (
                <circle key={x} cx={x + (r - 1) * 58} cy={460 + (r - 1) * 58} r={25} fill={C.gold} fillOpacity={0.12} stroke={C.gold} strokeWidth={2.5} />
              ))}
            </g>
          ))}
          {[0, 1, 2].map((r) => (
            <TX key={`m${r}`} x={1490} y={590 + r * 44} parts={`${fmt(D[1][r])} × ${fmt(D[2][r])} = ${fmt(D[3][r])}`} size={30} color={r === 0 ? C.pink : r === 1 ? C.amber : C.blue} font="mono" weight={500} opacity={rowP(r)} />
          ))}
          <g opacity={tabOk}>
            <rect x={1170} y={735} width={640} height={70} rx={16} fill="rgba(14,20,44,0.85)" stroke={C.mint} strokeOpacity={0.6} strokeWidth={2} />
            <TX x={1490} y={770} parts={[['tabel perkalian: σ'], ['v', 'sub'], ['(xz) · C'], ['2', 'sub'], [' = σ'], ['v', 'sub'], ['′(yz)  ✓']]} size={30} color={C.mint} font="sans" weight={500} />
          </g>
        </g>

        {/* ===== L4 catatan ===== */}
        <g opacity={other * defP}>
          <TX x={1450} y={590} parts="basis (x, y, z) → matriks 3 × 3" size={30} color={C.muted} font="sans" weight={500} />
          <TX x={1450} y={640} parts="basis lain → representasi lain" size={30} color={C.blue} font="sans" weight={600} />
        </g>

        {/* ===== L5–L6: deret karakter ===== */}
        <TableFrame g={TG} p={tab} accent={C.blue} />
        <g opacity={tab}>
          {OPS.map((k, c) => (
            <TX key={k} x={TG.cx[c + 1]} y={TG.cy[0]} parts={OP[k]} size={30} color={opColor(k)} italic />
          ))}
          {[
            [['p'], ['z', 'sub']],
            [['p'], ['x', 'sub']],
            [['p'], ['y', 'sub']],
          ].map((parts, r) => (
            <TX key={r} x={TG.cx[0]} y={TG.cy[r + 1]} parts={parts as never} size={34} color={C.gold} italic opacity={rowOn[r]} />
          ))}
          {CH.map((row, r) =>
            row.map((v, c) => <TX key={`${r}${c}`} x={TG.cx[c + 1]} y={TG.cy[r + 1]} parts={fmt(v)} size={34} color={chiColor(v)} font="serif" weight={500} opacity={cellP(r, c)} />),
          )}
          <TX x={TG.x + TG.W / 2} y={TG.y + TG.H + 50} parts="+1: tidak berubah   −1: berganti tanda" size={28} color={C.muted} font="sans" weight={500} opacity={ramp(t, sz[3].done, sz[3].done + 0.6)} />
        </g>
      </Stage>
      <Formula x={1450} y={330} p={gen} accent={C.blue} size={56} caption="setiap operasi R → satu matriks D(R)">
        (<i>x′</i>, <i>y′</i>, <i>z′</i>) = <i style={{color: C.blue}}>D</i>(<i>R</i>) · (<i>x</i>, <i>y</i>, <i>z</i>)
      </Formula>
      <Formula x={1450} y={400} p={defP} accent={C.blue} size={60} caption="himpunan matriks seperti ini = representasi grup">
        <i style={{color: C.blue}}>D</i>(<i>A</i>) <i style={{color: C.blue}}>D</i>(<i>B</i>) = <i style={{color: C.blue}}>D</i>(<i>AB</i>)
      </Formula>
    </AbsoluteFill>
  );
};
