import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp} from '../anim';
import {Glow, Stage} from '../components/primitives';
import {CellHi, GcDefs, OP, TX, TableFrame, chiColor, fmt, geom, opColor, type P} from '../components/gC';
import {H2O, SyDefs, axisItem, molDraw, planeItem} from '../components/syC';
import {Render3D, VbDefs, pOrb, rotZ, type Cam, type Item, type V3} from '../components/vbC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 24: tabel karakter C₂v (molekul di bidang yz): A₁ 1,1,1,1 (z; x², y², z²); A₂ 1,1,−1,−1 (R_z; xy);
// B₁ 1,−1,1,−1 (x, R_y; xz); B₂ 1,−1,−1,1 (y, R_x; yz). p_z → A₁, p_x → B₁, p_y → B₂.
const G = geom(100, 215, [150, 115, 115, 165, 165, 250, 300], [100, 118, 118, 118, 118]);
const OPS = ['E', 'C2', 'sxz', 'syz'];
const ROWS: {lab: P; ch: number[]; lin: P[]; quad: P}[] = [
  {lab: OP.A1, ch: [1, 1, 1, 1], lin: [[['z']]], quad: [['x'], ['2', 'sup'], [', y'], ['2', 'sup'], [', z'], ['2', 'sup']]},
  {lab: OP.A2, ch: [1, 1, -1, -1], lin: [[['R'], ['z', 'sub']]], quad: [['xy']]},
  {lab: OP.B1, ch: [1, -1, 1, -1], lin: [[['x']], [[', R'], ['y', 'sub']]], quad: [['xz']]},
  {lab: OP.B2, ch: [1, -1, -1, 1], lin: [[['y']], [[', R'], ['x', 'sub']]], quad: [['yz']]},
];
const O: V3 = H2O.atoms[0].pos;

export const CharTable: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- L0–L1: bingkai & kepala ----------
  const frame = ramp(t, cue(0) - 0.4, cue(0) + 1.0);
  const corner = ramp(t, wordOf(1, 'Pojok') - 0.3, wordOf(1, 'Pojok') + 0.5, BACK);
  const tH = [wordOf(1, 'operasi:'), wordOf(1, 'dua,'), wordOf(1, 'sigma', 0), wordOf(1, 'aksen')];
  const headP = (k: number) => ramp(t, tH[k] - 0.2, tH[k] + 0.4, BACK);
  const headHi = (k: number) => Math.sin(Math.PI * ramp(t, tH[k] - 0.3, tH[k] + 1.6, (x) => x));
  const classRow = Math.sin(Math.PI * ramp(t, wordOf(1, 'kelas') - 0.3, wordOf(1, 'kelas') + 1.5, (x) => x));
  // ---------- L2: baris irep ----------
  const tR = [wordOf(2, 'satu', 1), wordOf(2, 'dua', 0), wordOf(2, 'satu', 2), wordOf(2, 'dua', 1)];
  const rowP = (r: number) => ramp(t, tR[r] - 0.2, tR[r] + 0.4, BACK);
  const tNum = wordOf(2, 'Angkanya');
  const chP = (r: number, c: number) => ramp(t, tNum - 0.3 + r * 0.35 + c * 0.08, tNum + 0.2 + r * 0.35 + c * 0.08, BACK);
  const rowHiL2 = (r: number) => Math.sin(Math.PI * ramp(t, tR[r] - 0.3, tR[r] + 1.0, (x) => x));
  // ---------- L3: arti ±1 ----------
  const tPlus = wordOf(3, 'simetris', 0);
  const tMinus = wordOf(3, 'antisimetris');
  const plusHi = Math.sin(Math.PI * ramp(t, tPlus - 0.3, tPlus + 2.0, (x) => x));
  const minusHi = Math.sin(Math.PI * ramp(t, tMinus - 0.3, tMinus + 2.2, (x) => x));
  const legend = ramp(t, tPlus - 0.3, tPlus + 0.5);
  // ---------- L4–L5: kolom fungsi ----------
  const linHead = ramp(t, wordOf(4, 'Kolom') - 0.3, wordOf(4, 'Kolom') + 0.5, BACK);
  const linT = [wordOf(4, 'Z'), wordOf(4, 'putaran'), wordOf(4, 'x'), wordOf(4, 'y', 1)];
  const linP = (r: number, j: number) => (j === 1 ? ramp(t, linT[1] - 0.2, linT[1] + 0.4, BACK) : ramp(t, linT[r] - 0.2, linT[r] + 0.4, BACK));
  const rzHi = Math.sin(Math.PI * ramp(t, linT[1] - 0.3, linT[1] + 1.8, (x) => x));
  const quadHead = ramp(t, wordOf(5, 'kuadrat', 0) - 0.3, wordOf(5, 'kuadrat', 0) + 0.5, BACK);
  const quadT = [wordOf(5, 'kuadrat', 1), wordOf(5, 'y,'), wordOf(5, 'z.') + 0.4, wordOf(5, 'z.')];
  const quadP = (r: number) => ramp(t, quadT[r] - 0.2, quadT[r] + 0.4, BACK);
  const raman = ramp(t, wordOf(5, 'Raman') - 0.3, wordOf(5, 'Raman') + 0.5) * (1 - ramp(t, cue(6) - 0.3, cue(6) + 0.3));
  const colHi5 = Math.sin(Math.PI * ramp(t, wordOf(5, 'Raman') - 0.3, wordOf(5, 'Raman') + 2.4, (x) => x));
  // ---------- L6: cocokkan orbital p ----------
  const tPz = wordOf(6, 'z');
  const tPx = wordOf(6, 'x');
  const tPy = wordOf(6, 'y:');
  const tB1 = wordOf(6, 'B', 0);
  const pzOn = ramp(t, tPz - 0.5, tPz + 0.2) * (1 - ramp(t, tPx - 0.5, tPx - 0.1, EASE_IN_OUT));
  const pxOn = ramp(t, tPx - 0.2, tPx + 0.3) * (1 - ramp(t, tPy - 0.5, tPy - 0.1, EASE_IN_OUT));
  const pyOn = ramp(t, tPy - 0.2, tPy + 0.3);
  const match = [ramp(t, wordOf(6, 'yaitu') - 0.2, wordOf(6, 'yaitu') + 0.5), ramp(t, tB1 - 0.2, tB1 + 0.5), ramp(t, tPy + 0.3, tPy + 0.9)];
  const rowHi6 = [pzOn * match[0], pxOn * match[1], pyOn * match[2]];
  const built = ramp(t, wordOf(6, 'bangun') - 0.4, wordOf(6, 'bangun') + 0.6);

  // ---------- 3D air ----------
  const opU = [0, headHi(1), headHi(2), headHi(3)];
  const c2u = ramp(t, tH[1] - 0.2, tH[1] + 1.2, EASE_IN_OUT) - ramp(t, tH[1] + 1.6, tH[2] - 0.4, EASE_IN_OUT);
  const tf = (v: V3) => rotZ(v, Math.PI * c2u);
  const cam: Cam = {cx: 1625, cy: 470, s: 150, yaw: 0.72 + 0.2 * Math.sin(t * 0.33), pitch: -0.3, persp: 9};
  const wIn = ramp(t, -0.3, 1.2);
  const glow = 0.5 + 0.3 * Math.sin(t * 2.2);
  const items: (Item | null)[] = [
    ...molDraw(cam, H2O, {tf, opacity: wIn, rs: 1.15}),
    axisItem(cam, {a: [0, 0, -1.2], b: [0, 0, 1.7], opacity: Math.max(0.3, opU[1]) * wIn, width: 4}),
    planeItem(cam, {corners: [[-1.4, 0, -1.1], [1.4, 0, -1.1], [1.4, 0, 1.5], [-1.4, 0, 1.5]], opacity: opU[2], depthBias: 3}),
    planeItem(cam, {corners: [[0, -1.4, -1.1], [0, 1.4, -1.1], [0, 1.4, 1.5], [0, -1.4, 1.5]], opacity: opU[3], depthBias: 3}),
    ...pOrb(cam, {origin: O, dir: [0, 0, 1], len: 1.0, wid: 0.3, opacity: 0.85 * pzOn, glow}),
    ...pOrb(cam, {origin: O, dir: [1, 0, 0], len: 1.0, wid: 0.3, opacity: 0.85 * pxOn, glow}),
    ...pOrb(cam, {origin: O, dir: [0, 1, 0], len: 1.0, wid: 0.3, opacity: 0.85 * pyOn, glow}),
  ];
  const orbLab: [P, string, number][] = [
    [[['p'], ['z', 'sub'], ['  →  A'], ['1', 'sub']], C.mint, match[0]],
    [[['p'], ['x', 'sub'], ['  →  B'], ['1', 'sub']], C.gold, match[1]],
    [[['p'], ['y', 'sub'], ['  →  B'], ['2', 'sub']], C.gold, match[2]],
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <GcDefs />
        <Glow x={730} y={470} r={620} color="violet" opacity={0.05 + 0.02 * Math.sin(t * 0.7)} />
        <Glow x={1625} y={470} r={300} color="gold" opacity={0.05 + 0.03 * Math.sin(t * 1.1)} />
        <Motes x={1440} y={220} w={380} h={600} t={t} n={10} color={C.gold} opacity={0.35} />

        <TableFrame g={G} p={frame} accent={C.violet} />
        {/* sorotan */}
        <CellHi g={G} r0={0} c0={1} c1={4} p={classRow} color={C.gold} fill={0.08} />
        {[0, 1, 2, 3].map((k) => (
          <CellHi key={`h${k}`} g={G} r0={0} c0={k + 1} r1={4} p={headHi(k) * 0.8} color={opColor(OPS[k])} fill={0.06} />
        ))}
        {[0, 1, 2, 3].map((r) => (
          <CellHi key={`r${r}`} g={G} r0={r + 1} c0={0} c1={6} p={Math.max(rowHiL2(r), [rowHi6[0], 0, rowHi6[1], rowHi6[2]][r])} color={r === 0 ? C.mint : C.gold} fill={0.07} />
        ))}
        <CellHi g={G} r0={2} c0={5} p={rzHi} color={C.gold} fill={0.1} />
        <CellHi g={G} r0={1} c0={6} r1={4} p={colHi5} color={C.cyan} fill={0.06} />

        {/* kepala */}
        <TX x={G.cx[0]} y={G.cy[0]} parts={[['C'], ['2v', 'sub']]} size={42} color={C.violet} italic opacity={corner} />
        {OPS.map((k, i) => (
          <TX key={k} x={G.cx[i + 1]} y={G.cy[0]} parts={OP[k]} size={36} color={opColor(k)} italic opacity={headP(i)} />
        ))}
        <TX x={G.cx[5]} y={G.cy[0]} parts="linear, rotasi" size={28} color={C.muted} font="sans" weight={600} opacity={linHead} />
        <TX x={G.cx[6]} y={G.cy[0]} parts="kuadrat" size={28} color={C.muted} font="sans" weight={600} opacity={quadHead} />

        {/* baris */}
        {ROWS.map((row, r) => (
          <React.Fragment key={r}>
            <TX x={G.cx[0]} y={G.cy[r + 1]} parts={row.lab} size={40} color={C.ink} italic opacity={rowP(r)} />
            {row.ch.map((v, c) => {
              const hi = v > 0 ? plusHi : minusHi;
              return (
                <g key={c}>
                  {hi > 0.01 ? <circle cx={G.cx[c + 1]} cy={G.cy[r + 1]} r={30} fill={chiColor(v)} fillOpacity={0.14 * hi} stroke={chiColor(v)} strokeOpacity={0.8 * hi} strokeWidth={2} /> : null}
                  <TX x={G.cx[c + 1]} y={G.cy[r + 1]} parts={fmt(v)} size={38} color={chiColor(v)} font="serif" weight={500} opacity={chP(r, c)} />
                </g>
              );
            })}
            {row.lin.length === 1 ? (
              <TX x={G.cx[5]} y={G.cy[r + 1]} parts={row.lin[0]} size={36} color={C.ink} italic opacity={linP(r, Number(r === 1))} />
            ) : (
              <>
                <TX x={G.cx[5] - 8} y={G.cy[r + 1]} parts={row.lin[0]} size={36} color={C.ink} italic anchor="end" opacity={linP(r, 0)} />
                <TX x={G.cx[5] - 8} y={G.cy[r + 1]} parts={row.lin[1]} size={36} color={C.ink} italic anchor="start" opacity={linP(r, 1)} />
              </>
            )}
            <TX x={G.cx[6]} y={G.cy[r + 1]} parts={row.quad} size={36} color={C.ink} italic opacity={quadP(r)} />
          </React.Fragment>
        ))}

        {/* catatan di bawah tabel */}
        <g opacity={legend * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.3))}>
          <TX x={400} y={845} parts="+1  simetris: tidak berubah" size={32} color={C.mint} font="sans" weight={600} />
          <TX x={1000} y={845} parts="−1  antisimetris: berganti tanda" size={32} color={C.red} font="sans" weight={600} opacity={ramp(t, tMinus - 0.3, tMinus + 0.5)} />
        </g>
        <g opacity={ramp(t, linT[1] - 0.2, linT[1] + 0.5) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.3))}>
          <TX x={730} y={845} parts={[['R'], ['z', 'sub'], [' = putaran terhadap sumbu z']]} size={32} color={C.gold} font="sans" weight={500} />
        </g>
        <g opacity={raman}>
          <TX x={730} y={845} parts="kolom kuadrat → aktivitas Raman & simetri orbital d" size={32} color={C.cyan} font="sans" weight={500} />
        </g>
        <g opacity={built}>
          <rect x={430} y={807} width={600} height={76} rx={38} fill={C.mint} fillOpacity={0.1} stroke={C.mint} strokeWidth={2.5} />
          <TX x={730} y={845} parts="tabel ini sudah kita bangun sendiri" size={32} color={C.mint} font="sans" weight={600} />
        </g>

        {/* air 3D */}
        <Render3D items={items} />
        {OPS.slice(1).map((k, i) => (
          <TX key={k} x={1625} y={235} parts={OP[k]} size={32} color={opColor(k)} italic opacity={opU[i + 1]} />
        ))}
        {orbLab.map(([parts, col, p], k) => (
          <TX key={k} x={1625} y={730 + k * 56} parts={parts} size={34} color={col} italic opacity={p} />
        ))}
      </Stage>
    </AbsoluteFill>
  );
};
