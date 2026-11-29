import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub, V} from '../components/primitives';
import {type Cam, type Item, pOrb, Render3D, sphere, VbDefs} from '../components/vbC';
import {SyDefs} from '../components/syC';
import {Chip, IREP_COL, molE, type Parts, Tx, ir, waterYZ} from '../components/gE';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 34: persamaan sekuler terpecah menjadi blok irep. H₂O, basis 6 fungsi (molekul di bidang yz):
// O 2s a₁, 2pₓ b₁, 2p_y b₂, 2p_z a₁, SALC H a₁, SALC H b₂. 21 unsur unik, 11 nol oleh simetri.
// Blok: a₁ 3×3, b₂ 2×2, b₁ 1×1.

type Basis = {lab: Parts; irep: 'a1' | 'b1' | 'b2'};
const BASIS: Basis[] = [
  {lab: [['2s']], irep: 'a1'},
  {lab: [['2p'], ['x', 'sub']], irep: 'b1'},
  {lab: [['2p'], ['y', 'sub']], irep: 'b2'},
  {lab: [['2p'], ['z', 'sub']], irep: 'a1'},
  {lab: [['H'], ['a₁', 'sub']], irep: 'a1'},
  {lab: [['H'], ['b₂', 'sub']], irep: 'b2'},
];
const IREP_PARTS = {a1: ir('a', '1'), b1: ir('b', '1'), b2: ir('b', '2')};
// posisi sesudah ditata ulang: 2s, 2p_z, H a₁ | 2p_y, H b₂ | 2pₓ
const NEWPOS = [0, 5, 3, 1, 2, 4];
const CELL = 74;
const GX = 1090;
const GY = 300;

export const MoBlocks: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- kartu baris 0–1 ----------
  const psiCard = slot(t, wordOf(0, 'kombinasi') - 0.3, wordOf(0, 'persamaan'));
  const detCard = slot(t, wordOf(0, 'persamaan'), wordOf(1, 'irep,') + 0.6);
  const zeroCard = slot(t, wordOf(1, 'teorema') - 0.2, cue(2) + 0.2);
  const zeroHit = ramp(t, wordOf(1, 'nol') - 0.2, wordOf(1, 'nol') + 0.5, BACK);

  // ---------- molekul air + orbital basis ----------
  const waterOut = 1 - ramp(t, wordOf(4, 'Untuk') - 0.4, wordOf(4, 'Untuk') + 0.4, EASE_IN_OUT);
  const wIn = ramp(t, -0.4, 1.0) * waterOut;
  const cam: Cam = {cx: 440, cy: 470, s: 230, yaw: -Math.PI / 2 + 0.42 + 0.22 * Math.sin(t * 0.33), pitch: -0.18, persp: 9};
  const w = waterYZ();
  const O = w.atoms[0].pos;
  const H1 = w.atoms[1].pos;
  const H2 = w.atoms[2].pos;
  // momen orbital: [mulai, selesai, jenis]
  const orbT: [number, number, number][] = [
    [wordOf(0, 'kombinasi'), wordOf(0, 'persamaan'), 3],
    [wordOf(1, 'pusat'), wordOf(1, 'SALC'), 3],
    [wordOf(1, 'SALC'), wordOf(1, 'teorema'), 4],
    [wordOf(3, 's,', 0), wordOf(3, 'x,'), 0],
    [wordOf(3, 'x,'), wordOf(3, 'y,'), 1],
    [wordOf(3, 'y,'), wordOf(3, 'z'), 2],
    [wordOf(3, 'z'), wordOf(3, 'SALC'), 3],
    [wordOf(3, 'SALC'), wordOf(3, 'hidrogen'), 4],
    [wordOf(3, 'hidrogen'), wordOf(3, 'Dari') + 0.4, 5],
  ];
  const orbW = (k: number) => orbT.reduce((m, [a, b, kind]) => (kind === k ? Math.max(m, Math.min(ramp(t, a - 0.25, a + 0.3), 1 - ramp(t, b - 0.25, b + 0.05, EASE_IN_OUT))) : m), 0);
  const ow = [0, 1, 2, 3, 4, 5].map(orbW);
  const both = ramp(t, wordOf(0, 'kombinasi') - 0.2, wordOf(0, 'kombinasi') + 0.5) * (1 - ramp(t, wordOf(0, 'persamaan') - 0.3, wordOf(0, 'persamaan'), EASE_IN_OUT));
  const br = 1 + 0.04 * Math.sin(t * 2.2);
  const orbItems: (Item | null)[] = [
    sphere(cam, {center: O, r: 0.52 * br, color: 'gold', opacity: 0.55 * ow[0], glow: ow[0]}),
    ...pOrb(cam, {origin: O, dir: [1, 0, 0], len: 0.95 * br, wid: 0.36, opacity: 0.8 * ow[1]}),
    ...pOrb(cam, {origin: O, dir: [0, 1, 0], len: 0.95 * br, wid: 0.36, opacity: 0.8 * ow[2]}),
    ...pOrb(cam, {origin: O, dir: [0, 0, 1], len: 0.95 * br, wid: 0.36, opacity: 0.8 * ow[3]}),
    sphere(cam, {center: H1, r: 0.42 * br, color: 'gold', opacity: 0.6 * Math.max(ow[4], both, ow[5])}),
    sphere(cam, {center: H2, r: 0.42 * br, color: 'gold', opacity: 0.6 * Math.max(ow[4], both)}),
    sphere(cam, {center: H2, r: 0.42 * br, color: 'violet', opacity: 0.6 * ow[5]}),
  ];
  const irepOf = [0, 1, 2, 0, 0, 2]; // a1 b1 b2 a1 a1 b2
  const chipCol = [IREP_COL.a1, IREP_COL.b1, IREP_COL.b2];
  const chipParts = [IREP_PARTS.a1, IREP_PARTS.b1, IREP_PARTS.b2];
  const labelsOn = ramp(t, wordOf(1, 'berlabel') - 0.3, wordOf(1, 'berlabel') + 0.4);
  const orbName: Parts[] = [[['O 2s']], [['O 2p'], ['x', 'sub']], [['O 2p'], ['y', 'sub']], [['O 2p'], ['z', 'sub']], [['SALC H '], ['a₁', 'sub']], [['SALC H '], ['b₂', 'sub']]];

  // ---------- baris 2: matriks besar abstrak terpecah ----------
  const absIn = ramp(t, cue(2) - 0.2, cue(2) + 0.6) * (1 - ramp(t, cue(3) - 0.5, cue(3), EASE_IN_OUT));
  const split = ramp(t, wordOf(2, 'terpecah') - 0.1, wordOf(2, 'blok-blok') + 0.6, EASE_IN_OUT);
  const solveT = wordOf(2, 'Setiap', 1);
  const solveP = (k: number) => Math.sin(Math.PI * ramp(t, solveT + k * 0.55, solveT + 0.9 + k * 0.55, (x) => x));
  const solved = (k: number) => ramp(t, solveT + 0.4 + k * 0.55, solveT + 0.8 + k * 0.55);
  const ABS = [4, 3, 2];
  const absBlockOf = (i: number) => (i < 4 ? 0 : i < 7 ? 1 : 2);
  const absCol = [C.mint, C.blue, C.gold];

  // ---------- baris 3–4: matriks 6×6 air ----------
  const gridIn = ramp(t, cue(3) - 0.1, cue(3) + 0.7);
  const tLab = [wordOf(3, 's,', 0), wordOf(3, 'x,'), wordOf(3, 'y,'), wordOf(3, 'z'), wordOf(3, 'SALC'), wordOf(3, 'hidrogen')];
  const labIn = (k: number) => ramp(t, tLab[k] - 0.35, tLab[k] + 0.25);
  const labLit = (k: number) => Math.sin(Math.PI * ramp(t, tLab[k] - 0.3, tLab[k] + 1.0, (x) => x));
  const tri = ramp(t, wordOf(3, 'Dari') - 0.1, wordOf(3, 'Dari') + 0.7);
  const tSeb = wordOf(3, 'sebelas');
  const reorder = ramp(t, cue(4) + 0.1, wordOf(4, 'diganti') + 0.4, EASE_IN_OUT);
  const blkT = [wordOf(4, 'tiga', 0), wordOf(4, 'dua', 0), wordOf(4, 'satu', 0)];
  const blk = blkT.map((a) => ramp(t, a - 0.3, a + 0.4, BACK));
  const triOff = ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT);
  const count21 = tri * (1 - triOff);
  const count11 = ramp(t, tSeb - 0.2, tSeb + 0.5) * (1 - triOff);
  // nomor urut sel nol di segitiga atas (untuk stagger)
  const zeroOrder: Record<string, number> = {};
  let zc = 0;
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (BASIS[i].irep !== BASIS[j].irep) zeroOrder[`${i}-${j}`] = zc++;
  const pos = (k: number) => mix(k, NEWPOS[k], reorder);
  const blockOfNew = (p: number) => (p < 3 ? 0 : p < 5 ? 1 : 2);

  // ---------- penghematan ----------
  const save = ramp(t, wordOf(4, 'besar') - 0.2, wordOf(4, 'besar') + 0.6);
  const save2 = ramp(t, wordOf(4, 'penghematannya') - 0.3, wordOf(4, 'penghematannya') + 0.5, BACK);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={440} y={470} r={420} color="cyan" opacity={(0.08 + 0.03 * Math.sin(t * 0.8)) * wIn} />
        <Render3D items={[...orbItems, ...molE(cam, w)]} opacity={wIn} />
        {/* label orbital yang sedang tampil */}
        {ow.map((v, k) => (
          <g key={k} opacity={v * wIn}>
            <Tx x={440} y={760} parts={orbName[k]} size={34} color={C.ink} />
            <Chip x={440} y={818} parts={chipParts[irepOf[k]]} color={chipCol[irepOf[k]]} opacity={Math.max(labelsOn, gridIn)} w={70} size={28} />
          </g>
        ))}
        <g opacity={both * wIn}>
          <Tx x={440} y={822} parts={[['c'], ['1', 'sub'], ['·2p'], ['z', 'sub'], ['  +  c'], ['2', 'sub'], ['·(H 1s + H 1s)']]} size={30} color={C.ink} font="serif" />
        </g>

        {/* baris 2: matriks besar → blok */}
        <g opacity={absIn}>
          {Array.from({length: 9}, (_, i) =>
            Array.from({length: 9}, (_, j) => {
              const same = absBlockOf(i) === absBlockOf(j);
              const s = 46;
              const x = 1150 + j * s;
              const y = 245 + i * s;
              const b = absBlockOf(i);
              const lit = same ? solveP(b) : 0;
              return (
                <g key={`${i}-${j}`}>
                  <rect
                    x={x + 2}
                    y={y + 2}
                    width={s - 4}
                    height={s - 4}
                    rx={6}
                    fill={same ? absCol[b] : C.faint}
                    fillOpacity={same ? 0.18 + 0.35 * split + 0.3 * lit : 0.35 * (1 - split) + 0.06}
                    stroke={same ? absCol[b] : C.muted}
                    strokeOpacity={same ? 0.3 + 0.6 * split : 0.3 * (1 - split)}
                    strokeWidth={1.5}
                  />
                  <text x={x + s / 2} y={y + s / 2 + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={20} fill={C.muted} opacity={same ? 0 : split}>
                    0
                  </text>
                </g>
              );
            }),
          )}
          {ABS.map((n, k) => {
            const off = ABS.slice(0, k).reduce((a, b) => a + b, 0);
            return (
              <g key={k}>
                <rect x={1150 + off * 46 - 3} y={245 + off * 46 - 3} width={n * 46 + 6} height={n * 46 + 6} rx={9} fill="none" stroke={absCol[k]} strokeWidth={3.5} opacity={split} />
                <Label x={1150 + (off + n) * 46 + 50} y={245 + (off + n / 2) * 46} size={30} color={C.mint} opacity={solved(k)} weight={700}>
                  ✓
                </Label>
              </g>
            );
          })}
          <Label x={1357} y={690} size={28} color={C.muted}>
            satu blok untuk setiap irep
          </Label>
        </g>

        {/* baris 3–4: matriks 6×6 air */}
        <g opacity={gridIn}>
          {BASIS.map((b, k) => {
            const p = pos(k);
            const lit = labLit(k);
            const col = IREP_COL[b.irep];
            return (
              <g key={k} opacity={labIn(k)}>
                {/* kolom atas */}
                <Tx x={GX + p * CELL + CELL / 2} y={GY - 66} parts={b.lab} size={24} color={C.ink} opacity={1} />
                <Chip x={GX + p * CELL + CELL / 2} y={GY - 28} parts={IREP_PARTS[b.irep]} color={col} w={54} size={22} lit={lit} />
                {/* baris kiri */}
                <Tx x={GX - 82} y={GY + p * CELL + CELL / 2} parts={b.lab} size={24} color={C.ink} anchor="end" />
                <Chip x={GX - 40} y={GY + p * CELL + CELL / 2} parts={IREP_PARTS[b.irep]} color={col} w={54} size={22} lit={lit} />
              </g>
            );
          })}
          {BASIS.map((bi, i) =>
            BASIS.map((bj, j) => {
              const zero = bi.irep !== bj.irep;
              const upper = j >= i;
              const zKey = `${Math.min(i, j)}-${Math.max(i, j)}`;
              const zo = zero ? zeroOrder[zKey] : 0;
              const zp = zero ? ramp(t, tSeb + zo * 0.12, tSeb + 0.4 + zo * 0.12) : 0;
              const ring = zero && upper ? Math.sin(Math.PI * ramp(t, tSeb + zo * 0.12, tSeb + 1.0 + zo * 0.12, (x) => x)) : 0;
              const pi = pos(i);
              const pj = pos(j);
              const x = GX + pj * CELL;
              const y = GY + pi * CELL;
              const appear = Math.min(labIn(i), labIn(j));
              const dimLow = upper ? 1 : 1 - 0.55 * count21;
              const bcol = IREP_COL[bi.irep];
              const bFill = zero ? 0 : blk[blockOfNew(NEWPOS[i])];
              return (
                <g key={`${i}-${j}`} opacity={appear * dimLow}>
                  <rect
                    x={x + 3}
                    y={y + 3}
                    width={CELL - 6}
                    height={CELL - 6}
                    rx={8}
                    fill={zero ? C.faint : bcol}
                    fillOpacity={zero ? 0.25 * (1 - zp) + 0.08 : 0.1 + 0.32 * Math.min(1, bFill)}
                    stroke={upper ? C.gold : C.blue}
                    strokeOpacity={upper ? 0.25 + 0.6 * count21 : 0.3}
                    strokeWidth={upper ? 1.5 + 1.5 * count21 : 1.5}
                  />
                  {ring > 0.01 ? <rect x={x + 1} y={y + 1} width={CELL - 2} height={CELL - 2} rx={10} fill="none" stroke={C.red} strokeWidth={4} opacity={ring} /> : null}
                  <text x={x + CELL / 2} y={y + CELL / 2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontSize={26} fill={C.ink} opacity={1 - zp}>
                    H
                    <tspan baselineShift="sub" fontSize={16}>
                      {`${i + 1}${j + 1}`}
                    </tspan>
                  </text>
                  <text x={x + CELL / 2} y={y + CELL / 2 + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={28} fill={C.muted} opacity={zp}>
                    0
                  </text>
                </g>
              );
            }),
          )}
          {/* bingkai blok */}
          {[
            [0, 3, IREP_COL.a1, ir('a', '1'), '3×3'],
            [3, 2, IREP_COL.b2, ir('b', '2'), '2×2'],
            [5, 1, IREP_COL.b1, ir('b', '1'), '1×1'],
          ].map(([o, n, col, parts, txt], k) => (
            <g key={k} opacity={Math.min(1, blk[k])}>
              <rect
                x={GX + (o as number) * CELL - 4}
                y={GY + (o as number) * CELL - 4}
                width={(n as number) * CELL + 8}
                height={(n as number) * CELL + 8}
                rx={12}
                fill="none"
                stroke={col as string}
                strokeWidth={4.5}
              />
            </g>
          ))}
        </g>

        {/* penghitung 21 / 11 */}
        <g opacity={count21}>
          <text x={1700} y={380} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={76} fill={C.gold}>
            21
          </text>
          <Label x={1700} y={438} size={26} color={C.muted}>
            unsur unik
          </Label>
          <Label x={1700} y={472} size={22} color={C.muted} font="mono">
            (H
            <tspan baselineShift="sub" fontSize={15}>
              ij
            </tspan>{' '}
            = H
            <tspan baselineShift="sub" fontSize={15}>
              ji
            </tspan>
            )
          </Label>
        </g>
        <g opacity={count11}>
          <text x={1700} y={580} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={76} fill={C.red}>
            11
          </text>
          <Label x={1700} y={638} size={26} color={C.muted}>
            nol oleh simetri
          </Label>
          <Label x={1700} y={672} size={22} color={C.muted}>
            tanpa dihitung
          </Label>
        </g>
        {/* label blok */}
        {[
          [1.5, IREP_COL.a1, ir('a', '1'), '3×3'],
          [4, IREP_COL.b2, ir('b', '2'), '2×2'],
          [5.5, IREP_COL.b1, ir('b', '1'), '1×1'],
        ].map(([c, col, parts, txt], k) => (
          <g key={k} opacity={Math.min(1, blk[k]) * gridIn}>
            <Chip x={1640} y={GY + (c as number) * CELL} parts={parts as Parts} color={col as string} w={60} size={26} />
            <Label x={1700} y={GY + (c as number) * CELL} size={30} anchor="start" color={col as string} font="mono" weight={600}>
              {txt as string}
            </Label>
          </g>
        ))}

        {/* penghematan */}
        <g opacity={save}>
          <Label x={440} y={235} size={28} color={C.muted}>
            beban diagonalisasi ∝ n³
          </Label>
          {(() => {
            const s = 34;
            return (
              <>
                <rect x={170} y={300} width={6 * s} height={6 * s} rx={10} fill={C.blue} fillOpacity={0.18} stroke={C.blue} strokeWidth={3} />
                <Label x={170 + 3 * s} y={300 + 3 * s} size={34} color={C.ink} font="mono" weight={600}>
                  6×6
                </Label>
                <Label x={170 + 3 * s} y={560} size={30} color={C.blue} font="mono">
                  6³ = 216
                </Label>
                <g opacity={save2} transform={`translate(${(1 - save2) * 30} 0)`}>
                  {[
                    [3, 0, C.mint],
                    [2, 3, C.blue],
                    [1, 5, C.gold],
                  ].map(([n, o, col], k) => (
                    <rect key={k} x={470 + (o as number) * s} y={300 + (o as number) * s} width={(n as number) * s} height={(n as number) * s} rx={8} fill={col as string} fillOpacity={0.25} stroke={col as string} strokeWidth={3} />
                  ))}
                  <Label x={470 + 3 * s} y={560} size={30} color={C.mint} font="mono">
                    27 + 8 + 1 = 36
                  </Label>
                  <Label x={440} y={640} size={40} color={C.gold} weight={700}>
                    ≈ 6× lebih ringan
                  </Label>
                </g>
              </>
            );
          })()}
        </g>
      </Stage>

      <Formula x={1340} y={420} p={psiCard} size={60} accent={C.cyan} caption="orbital molekul = kombinasi linear orbital atom">
        <V>ψ</V> = <V>c</V>
        <Sub>1</Sub>
        <V>φ</V>
        <Sub>1</Sub> + <V>c</V>
        <Sub>2</Sub>
        <V>φ</V>
        <Sub>2</Sub> + <V>c</V>
        <Sub>3</Sub>
        <V>φ</V>
        <Sub>3</Sub> + ⋯
      </Formula>
      <Formula x={1340} y={420} p={detCard} size={62} accent={C.blue} caption="persamaan sekuler → koefisien c dan energi E">
        det(<V>H</V>
        <Sub>ij</Sub> − <V>E</V>
        <V>S</V>
        <Sub>ij</Sub>) = 0
      </Formula>
      <Formula x={1340} y={420} p={zeroCard} size={58} accent={C.mint} caption="teorema integral lenyap: irep berbeda → nol">
        <V>H</V>
        <Sub>ij</Sub> = <V>S</V>
        <Sub>ij</Sub> ={' '}
        <span style={{display: 'inline-block', color: C.red, transform: `scale(${1 + 0.3 * zeroHit * (1 - ramp(t, wordOf(1, 'nol') + 0.5, wordOf(1, 'nol') + 1.2))})`}}>0</span>
        <span style={{fontSize: '0.5em', color: C.muted, fontFamily: FONT.sans}}>
          {'  '}bila Γ<Sub>i</Sub> ≠ Γ<Sub>j</Sub>
        </span>
      </Formula>
    </AbsoluteFill>
  );
};
