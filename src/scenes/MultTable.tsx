import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Card, Formula, Glow, Stage} from '../components/primitives';
import {CellHi, GcDefs, TX, TableFrame, geom, opColor} from '../components/gC';
import {H2O, molDraw, planeItem, axisItem, SyDefs} from '../components/syC';
import {arrow3} from '../components/syD';
import {Render3D, VbDefs, proj, rotZ, type Cam, type Item, type V3} from '../components/vbC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 18: tabel perkalian C₂v. Sel (baris R, kolom S) = R·S (S dulu, lalu R).
// σv(xz)·C₂: (x,y,z) → (−x,−y,z) → (−x,y,z) = σv′(yz). Tiap operasi sekali per baris/kolom; simetris → abelian.
const OPS = ['E', 'C2', 'sxz', 'syz'];
const T = [
  ['E', 'C2', 'sxz', 'syz'],
  ['C2', 'E', 'syz', 'sxz'],
  ['sxz', 'syz', 'E', 'C2'],
  ['syz', 'sxz', 'C2', 'E'],
];
const G = geom(110, 215, [200, 190, 190, 190, 190], [104, 110, 110, 110, 110]);
const P0: V3 = [0.95, 0.75, 1.0];

export const MultTable: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- tabel ----------
  const frame = ramp(t, wordOf(0, 'tabel') - 0.6, wordOf(0, 'tabel') + 0.8);
  const corner = ramp(t, wordOf(0, 'dua') - 0.3, wordOf(0, 'dua') + 0.5, BACK);
  const tHead = wordOf(1, 'keempat');
  const headP = (k: number) => ramp(t, tHead + k * 0.45, tHead + 0.5 + k * 0.45, BACK);
  const tBox = wordOf(1, 'kotak');
  const boxDemo = Math.sin(Math.PI * ramp(t, tBox - 0.2, tBox + 2.4, (x) => x));
  const tRowE = wordOf(2, 'Baris');
  const tDiag = wordOf(2, 'Diagonalnya');
  const tInv = wordOf(2, 'invers');
  const tKey = wordOf(3, 'sigma');
  const tFill = wordOf(4, 'persis');
  const tRest = cue(5);
  const rest: [number, number][] = [
    [1, 2],
    [1, 3],
    [2, 3],
    [3, 1],
    [3, 2],
  ];
  const cellP = (r: number, c: number) => {
    if (r === 0) return ramp(t, tRowE - 0.1 + c * 0.22, tRowE + 0.4 + c * 0.22, BACK);
    if (c === 0) return ramp(t, tRowE + 0.9 + r * 0.22, tRowE + 1.4 + r * 0.22, BACK);
    if (r === c) return ramp(t, tDiag - 0.1 + r * 0.25, tDiag + 0.4 + r * 0.25, BACK);
    if (r === 2 && c === 1) return ramp(t, tFill - 0.2, tFill + 0.5, BACK);
    const k = rest.findIndex(([a, b]) => a === r && b === c);
    return ramp(t, tRest + 0.3 + k * 0.3, tRest + 0.8 + k * 0.3, BACK);
  };
  const diagGlow = ramp(t, tDiag - 0.2, tDiag + 0.6) * (1 - ramp(t, cue(3) - 0.3, cue(3) + 0.3));
  const keyHi = ramp(t, tKey - 0.3, tKey + 0.4) * (1 - ramp(t, tRest - 0.2, tRest + 0.4));
  // sudoku: sorot baris σv lalu kolom C₂
  const tSud = wordOf(5, 'tepat');
  const rowHi = ramp(t, tSud - 0.2, tSud + 0.4) * (1 - ramp(t, tSud + 1.8, tSud + 2.3));
  const colHi = ramp(t, tSud + 1.9, tSud + 2.5) * (1 - ramp(t, cue(6) - 0.3, cue(6) + 0.2));
  const sudoku = ramp(t, wordOf(5, 'sudoku') - 0.3, wordOf(5, 'sudoku') + 0.5, BACK);
  // simetri diagonal
  const tSym = wordOf(6, 'simetris');
  const mirror = ramp(t, tSym - 0.3, tSym + 1.0, EASE_IN_OUT);
  const pairs: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ];
  const pairPulse = (k: number) => Math.sin(Math.PI * ramp(t, tSym + 0.6 + k * 0.45, tSym + 1.5 + k * 0.45, (x) => x));
  const abel = ramp(t, wordOf(6, 'abelian') - 0.3, wordOf(6, 'abelian') + 0.6);

  // ---------- 3D: air lalu satu titik ----------
  const tRot = wordOf(3, 'Putar');
  const tRef = wordOf(3, 'cerminkan');
  const u1 = ramp(t, tRot - 0.1, tRot + 1.6, EASE_IN_OUT);
  const u2 = ramp(t, tRef - 0.1, tRef + 1.4, EASE_IN_OUT);
  const demo = ramp(t, cue(3) - 0.4, cue(3) + 0.5) * (1 - ramp(t, tRest - 0.4, tRest + 0.3, EASE_IN_OUT));
  const water = ramp(t, -0.3, 1.2) * (1 - 0.75 * demo);
  const cam: Cam = {cx: 1500, cy: 430, s: 145, yaw: 0.62 + 0.12 * Math.sin(t * 0.3), pitch: -0.32, persp: 9};
  const pt = (() => {
    const a = rotZ(P0, Math.PI * u1);
    return [a[0], a[1] * Math.cos(Math.PI * u2), a[2]] as V3;
  })();
  const stage1 = rotZ(P0, Math.PI);
  const final: V3 = [-P0[0], P0[1], P0[2]];
  const xzP = Math.max(0.25 * demo, Math.sin(Math.PI * ramp(t, tRef - 0.4, tRef + 2.0, (x) => x))) * demo;
  const yzP = ramp(t, tFill - 0.3, tFill + 0.6) * demo;
  const c2P = Math.max(0.3 * demo, Math.sin(Math.PI * ramp(t, tRot - 0.4, tRot + 2.0, (x) => x))) * demo;
  const items: (Item | null)[] = [
    ...molDraw(cam, H2O, {opacity: water, rs: 1.1}),
    axisItem(cam, {a: [0, 0, -1.2], b: [0, 0, 1.8], opacity: Math.max(c2P, 0.4 * water), width: 4}),
    planeItem(cam, {corners: [[-1.5, 0, -1.1], [1.5, 0, -1.1], [1.5, 0, 1.7], [-1.5, 0, 1.7]], opacity: xzP, depthBias: 3}),
    planeItem(cam, {corners: [[0, -1.5, -1.1], [0, 1.5, -1.1], [0, 1.5, 1.7], [0, -1.5, 1.7]], opacity: yzP, color: C.mint, depthBias: 3}),
    arrow3(cam, {a: [0, 0, 0], b: [1.5, 0, 0], color: C.pink, width: 4, opacity: demo * 0.9, head: 16}),
    arrow3(cam, {a: [0, 0, 0], b: [0, 1.5, 0], color: C.amber, width: 4, opacity: demo * 0.9, head: 16}),
    arrow3(cam, {a: [0, 0, 0], b: [0, 0, 1.6], color: C.blue, width: 4, opacity: demo * 0.9, head: 16}),
  ];
  const sP = (q: V3) => proj(q, cam);
  const ax = [sP([1.72, 0, 0]), sP([0, 1.72, 0]), sP([0, 0, 1.8])];
  const dot = sP(pt);
  const g0 = sP(P0);
  const g1 = sP(stage1);
  const gF = sP(final);
  const step1 = ramp(t, wordOf(4, 'menjadi', 0) - 0.2, wordOf(4, 'menjadi', 0) + 0.5);
  const step2 = ramp(t, wordOf(4, 'menjadi', 1) - 0.2, wordOf(4, 'menjadi', 1) + 0.5);
  const step3 = ramp(t, tFill - 0.2, tFill + 0.5, BACK);
  const ptOn = ramp(t, wordOf(3, 'titik') - 0.3, wordOf(3, 'titik') + 0.4) * demo;
  const trail = Array.from({length: 24}, (_, i) => {
    const s = i / 23;
    const a = rotZ(P0, Math.PI * u1 * s);
    return sP(a);
  });

  const cellText = (r: number, c: number) => T[r][c];
  const isE = (r: number, c: number) => T[r][c] === 'E';

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <GcDefs />
        <Glow x={540} y={460} r={520} color="violet" opacity={0.05 + 0.02 * Math.sin(t * 0.7)} />
        <Glow x={1440} y={460} r={380} color="gold" opacity={0.05 + 0.025 * Math.sin(t * 1.1)} />
        <Motes x={1100} y={220} w={700} h={600} t={t} n={14} color={C.cyan} opacity={0.3} />

        {/* ===== tabel ===== */}
        <TableFrame g={G} p={frame} accent={C.violet} />
        <TX x={G.cx[0]} y={G.cy[0]} parts={[['C'], ['2v', 'sub']]} size={46} color={C.violet} italic opacity={corner} />
        {OPS.map((k, i) => (
          <React.Fragment key={k}>
            <TX x={G.cx[i + 1]} y={G.cy[0]} parts={k === 'sxz' ? [['σ'], ['v', 'sub'], ['(xz)']] : k === 'syz' ? [['σ'], ['v', 'sub'], ['′(yz)']] : k === 'C2' ? [['C'], ['2', 'sub']] : 'E'} size={40} color={opColor(k)} italic opacity={headP(i)} />
            <TX x={G.cx[0]} y={G.cy[i + 1]} parts={k === 'sxz' ? [['σ'], ['v', 'sub'], ['(xz)']] : k === 'syz' ? [['σ'], ['v', 'sub'], ['′(yz)']] : k === 'C2' ? [['C'], ['2', 'sub']] : 'E'} size={40} color={opColor(k)} italic opacity={headP(i)} />
          </React.Fragment>
        ))}
        {/* keterangan baris × kolom */}
        <g opacity={boxDemo}>
          <CellHi g={G} r0={0} c0={2} p={1} color={C.gold} fill={0.1} />
          <CellHi g={G} r0={3} c0={0} p={1} color={C.gold} fill={0.1} />
          <CellHi g={G} r0={3} c0={2} p={1} color={C.gold} fill={0.2} />
          <TX x={G.cx[2]} y={G.y + G.H + 46} parts="baris · kolom" size={28} color={C.gold} font="sans" weight={500} />
        </g>
        {/* diagonal & kotak kunci */}
        {[1, 2, 3, 4].map((i) => (
          <CellHi key={i} g={G} r0={i} c0={i} p={diagGlow} color={C.mint} fill={0.12} />
        ))}
        <CellHi g={G} r0={3} c0={2} p={keyHi} color={C.gold} fill={0.18 + 0.06 * Math.sin(t * 3)} />
        <CellHi g={G} r0={3} c0={1} c1={4} p={rowHi} color={C.cyan} fill={0.08} />
        <CellHi g={G} r0={1} c0={2} r1={4} p={colHi} color={C.cyan} fill={0.08} />
        {pairs.map(([a, b], k) => {
          const pp = pairPulse(k);
          return (
            <React.Fragment key={k}>
              <CellHi g={G} r0={a + 1} c0={b + 1} p={pp} color={C.gold} fill={0.15} />
              <CellHi g={G} r0={b + 1} c0={a + 1} p={pp} color={C.gold} fill={0.15} />
            </React.Fragment>
          );
        })}
        {mirror > 0.002 ? (
          <line
            x1={G.x0[1]}
            y1={G.y0[1]}
            x2={G.x0[1] + (G.W - G.colW[0]) * mirror}
            y2={G.y0[1] + (G.H - G.rowH[0]) * mirror}
            stroke={C.gold}
            strokeWidth={3}
            strokeDasharray="12 9"
            opacity={0.85}
          />
        ) : null}
        {T.map((row, r) =>
          row.map((k, c) => {
            const p = cellP(r, c);
            const e = isE(r, c);
            return (
              <TX
                key={`${r}${c}`}
                x={G.cx[c + 1]}
                y={G.cy[r + 1]}
                parts={k === 'sxz' ? [['σ'], ['v', 'sub'], ['(xz)']] : k === 'syz' ? [['σ'], ['v', 'sub'], ['′(yz)']] : k === 'C2' ? [['C'], ['2', 'sub']] : 'E'}
                size={38}
                color={e ? C.mint : opColor(cellText(r, c))}
                italic
                opacity={p}
              />
            );
          }),
        )}
        <TX x={G.x + G.W / 2} y={G.y + G.H + 46} parts="E pada diagonal: setiap operasi = inversnya sendiri" size={27} color={C.mint} font="sans" weight={500} opacity={ramp(t, tInv - 0.3, tInv + 0.5) * (1 - ramp(t, cue(3) - 0.3, cue(3) + 0.3))} />

        {/* ===== 3D ===== */}
        <Render3D items={items} />
        <g opacity={demo}>
          <TX x={ax[0].X} y={ax[0].Y} parts="x" size={28} color={C.pink} italic />
          <TX x={ax[1].X} y={ax[1].Y} parts="y" size={28} color={C.amber} italic />
          <TX x={ax[2].X} y={ax[2].Y - 6} parts="z" size={28} color={C.blue} italic />
        </g>
        <g opacity={ptOn}>
          <path d={trail.map((p, i) => `${i ? 'L' : 'M'}${p.X.toFixed(1)},${p.Y.toFixed(1)}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.7 * Math.min(1, u1 * 6)} />
          <circle cx={g0.X} cy={g0.Y} r={9} fill="none" stroke={C.muted} strokeWidth={2} opacity={Math.min(1, u1 * 5)} />
          <circle cx={g1.X} cy={g1.Y} r={9} fill="none" stroke={C.gold} strokeWidth={2} opacity={Math.min(1, u2 * 5)} />
          <circle cx={gF.X} cy={gF.Y} r={22} fill="none" stroke={C.mint} strokeWidth={3} opacity={step3} />
          <circle cx={dot.X} cy={dot.Y} r={24} fill={C.gold} opacity={0.25} />
          <circle cx={dot.X} cy={dot.Y} r={11} fill="#fff" />
        </g>
        {/* langkah koordinat */}
        <g opacity={demo}>
          <TX x={1330} y={745} parts="(x, y, z)" size={34} color={C.ink} font="mono" weight={500} anchor="start" opacity={ptOn} />
          <TX x={1290} y={797} parts={[['C'], ['2', 'sub']]} size={30} color={C.gold} italic anchor="end" opacity={step1} />
          <TX x={1312} y={797} parts="→" size={32} color={C.gold} font="sans" anchor="start" opacity={step1} />
          <TX x={1350} y={797} parts="(−x, −y, z)" size={34} color={C.ink} font="mono" weight={500} anchor="start" opacity={step1} />
          <TX x={1290} y={849} parts={[['σ'], ['v', 'sub'], ['(xz)']]} size={30} color={C.cyan} italic anchor="end" opacity={step2} />
          <TX x={1312} y={849} parts="→" size={32} color={C.cyan} font="sans" anchor="start" opacity={step2} />
          <TX x={1350} y={849} parts="(−x, y, z)" size={34} color={C.ink} font="mono" weight={500} anchor="start" opacity={step2} />
        </g>
      </Stage>
      <Card x={1690} y={849} opacity={step3 * demo} accent={C.mint} style={{padding: '12px 22px', fontSize: 32, fontFamily: FONT.serif}}>
        = <i style={{color: C.mint}}>σ</i>
        <sub style={{fontSize: '0.62em', verticalAlign: '-0.32em', lineHeight: 0, color: C.mint}}>v</sub>
        <i style={{color: C.mint}}>′(yz)</i>
      </Card>
      <Formula x={1500} y={770} p={abel} accent={C.gold} size={62} caption="urutan tidak berpengaruh → grup abelian (komutatif)">
        <i>A B</i> = <i>B A</i>
      </Formula>
      <Formula x={1500} y={770} p={Math.min(slot(t, tRest + 0.4, tSym - 0.1), Math.max(sudoku, ramp(t, tSud - 0.3, tSud + 0.4)))} accent={C.cyan} size={58} caption="seperti sudoku: tak ada yang terulang">
        <span style={{fontFamily: FONT.sans, fontSize: 46}}>1× per baris · 1× per kolom</span>
      </Formula>
    </AbsoluteFill>
  );
};
