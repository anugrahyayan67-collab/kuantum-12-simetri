import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Card, Glow, Label, Stage, Sub} from '../components/primitives';
import {type Cam, type Item, type V3, hybrid, norm, pOrb, Render3D, sphere, VbDefs} from '../components/vbC';
import {SyDefs} from '../components/syC';
import {plane3} from '../components/syD';
import {EAxis} from '../components/moB';
import {Dash} from '../components/moC';
import {Lvl, Pair, PesV, type PesBox, pesY} from '../components/poB';
import {Chip, IREP_COL, molE, type Parts, Tx, ir, waterYZ} from '../components/gE';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 35: diagram OM air (molekul di bidang yz). O: 2s, 2p_z a₁; 2pₓ b₁; 2p_y b₂. SALC H: a₁ + b₂.
// Terisi (2a₁)²(1b₂)²(3a₁)²(1b₁)²; PES 12,6 (1b₁), 14,7 (3a₁), 18,5 (1b₂), 32,2 (2a₁) eV; 1b₁–3a₁ = 2,1 eV.
// Tingkat terisi digambar pada skala energi PES (Y(E)); tingkat lain kualitatif.

const Y = (E: number) => 345 + (E - 12.6) * ((830 - 345) / (32.2 - 12.6));
const XO = 300;
const XM = 680;
const XH = 1055;
const Y2P = Y(12.6);
const Y2S = 795;
const YH = 290;
const P_X = [XO - 95, XO, XO + 95]; // 2pₓ, 2p_y, 2p_z
const H_X = [XH - 55, XH + 55]; // a₁, b₂
type MO = {key: string; lab: Parts; y: number; col: string};
const MOS: MO[] = [
  {key: '2a1', lab: [['2a'], ['1', 'sub']], y: Y(32.2), col: C.cyan},
  {key: '1b2', lab: [['1b'], ['2', 'sub']], y: Y(18.5), col: C.cyan},
  {key: '3a1', lab: [['3a'], ['1', 'sub']], y: Y(14.7), col: C.cyan},
  {key: '1b1', lab: [['1b'], ['1', 'sub']], y: Y(12.6), col: C.muted},
  {key: '4a1', lab: [['4a'], ['1', 'sub'], ['*', 'sup']], y: 228, col: C.red},
  {key: '2b2', lab: [['2b'], ['2', 'sub'], ['*', 'sup']], y: 180, col: C.red},
];
const PES: PesBox = {x: 1290, y0: Y(10.5), y1: Y(34), e0: 10.5, e1: 34, w: 300};
const PEAKS: [number, number, number][] = [
  [12.6, 1, 0.28],
  [14.7, 0.72, 0.5],
  [18.5, 0.6, 0.6],
  [32.2, 0.38, 0.65],
];
const PES_LAB = ['12,6', '14,7', '18,5', '32,2'];

export const WaterMO: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);
  const pulse = (a: number, d = 1.4) => Math.sin(Math.PI * ramp(t, a - 0.2, a + d, (x) => x));

  // ---------- kolom orbital atom ----------
  const frame = ramp(t, cue(0) - 0.2, cue(0) + 1.0);
  const oCol = ap(wordOf(0, 'kiri'));
  const t2s = wordOf(0, 'dua', 0);
  const t2pz = wordOf(0, 'z');
  const t2px = wordOf(0, 'x');
  const t2py = wordOf(0, 'y', 1);
  const chipA = ap(wordOf(0, 'satu,', 0));
  const chipB1 = ap(wordOf(0, 'satu,', 1));
  const chipB2 = ap(wordOf(0, 'dua.'));
  const hA = ap(wordOf(1, 'satu'));
  const hB = ap(wordOf(1, 'dua.'));
  const hCol = ap(wordOf(1, 'kanan'));

  // ---------- blok ----------
  const tBa = wordOf(2, 'Blok', 0);
  const tBb = wordOf(2, 'Blok', 1);
  const tBc = wordOf(3, 'Blok');
  const litA = Math.min(ramp(t, tBa - 0.2, tBa + 0.5), 1 - ramp(t, tBb - 0.4, tBb, EASE_IN_OUT));
  const litB = Math.min(ramp(t, tBb - 0.2, tBb + 0.5), 1 - ramp(t, tBc - 0.4, tBc, EASE_IN_OUT));
  const litC = Math.min(ramp(t, tBc - 0.2, tBc + 0.5), 1 - ramp(t, cue(4) - 0.4, cue(4), EASE_IN_OUT));
  const moIn: Record<string, number> = {
    '2a1': ap(wordOf(2, 'orbital') - 0.2),
    '3a1': ap(wordOf(2, 'orbital') + 0.15),
    '4a1': ap(wordOf(2, 'orbital') + 0.5),
    '1b2': ap(wordOf(2, 'ikatan', 0)),
    '2b2': ap(wordOf(2, 'ikatan', 1)),
    '1b1': ap(wordOf(3, 'mengikat') - 0.8),
  };
  const links: [number, number, string, number][] = [
    [XO + 55, Y2S, '2a1', 0],
    [H_X[0] - 40, YH, '2a1', 1],
    [P_X[2] + 40, Y2P, '3a1', 0],
    [H_X[0] - 40, YH, '3a1', 1],
    [P_X[2] + 40, Y2P, '4a1', 0],
    [H_X[0] - 40, YH, '4a1', 1],
    [P_X[1] + 40, Y2P, '1b2', 0],
    [H_X[1] - 40, YH, '1b2', 1],
    [P_X[1] + 40, Y2P, '2b2', 0],
    [H_X[1] - 40, YH, '2b2', 1],
    [P_X[0] + 40, Y2P, '1b1', 0],
  ];

  // ---------- elektron ----------
  const eT: Record<string, number> = {
    '2a1': wordOf(4, 'dua', 0),
    '1b2': wordOf(4, 'satu', 1),
    '3a1': wordOf(4, 'tiga'),
    '1b1': wordOf(4, 'satu', 3),
  };
  const e = (k: string, d: number) => ramp(t, eT[k] - 0.1 + d, eT[k] + 0.45 + d);
  const four = wordOf(4, 'empat');
  const fourLit = ramp(t, four - 0.2, four + 0.5) * (1 - ramp(t, cue(5) + 1, cue(5) + 2, EASE_IN_OUT));

  // ---------- PES ----------
  const pesIn = ramp(t, cue(5) - 0.3, cue(5) + 0.6) * (1 - ramp(t, wordOf(6, 'Gambar') - 0.5, wordOf(6, 'Gambar') + 0.1, EASE_IN_OUT));
  const upto = 10.5 + 23.5 * ramp(t, cue(5) + 0.2, wordOf(5, 'valensi') + 0.4, EASE_IN_OUT);
  const pkT = [wordOf(5, 'enam'), wordOf(5, 'tujuh'), wordOf(5, 'lima'), wordOf(5, 'puluh') + 0.6];
  const pk = pkT.map((a) => ap(a - 0.3));
  const occKeys = ['1b1', '3a1', '1b2', '2a1'];
  const linkOut = 1 - ramp(t, cue(6) + 0.2, cue(6) + 1.2, EASE_IN_OUT);

  // ---------- telinga kelinci ----------
  const tEar = wordOf(6, 'telinga');
  const tDiag = wordOf(6, 'Diagram');
  const earIn = ramp(t, tEar - 0.3, tEar + 0.6) * (1 - ramp(t, tDiag - 0.3, tDiag + 0.3, EASE_IN_OUT));
  const setara = ap(wordOf(6, 'setara'));
  const twoIn = ramp(t, tDiag - 0.1, tDiag + 0.7) * (1 - ramp(t, wordOf(7, 'campuran') - 0.4, wordOf(7, 'campuran') + 0.4, EASE_IN_OUT));
  const t1b1 = wordOf(6, 'satu', 0);
  const t3a1 = wordOf(6, 'tiga');
  const gap = ap(wordOf(6, 'terpisah'));
  const gapOut = 1 - ramp(t, wordOf(7, 'Tetapi') - 0.3, wordOf(7, 'Tetapi') + 0.3, EASE_IN_OUT);
  const tMix = wordOf(7, 'campuran');
  const mixIn = ramp(t, tMix - 0.2, tMix + 0.6);
  const morph = ramp(t, tMix + 0.4, wordOf(7, 'telinga') + 0.3, EASE_IN_OUT);
  const spec = ap(wordOf(7, 'spektroskopi'), 0.6);
  const specLit = Math.max(pulse(wordOf(7, 'spektroskopi'), 1.6), pulse(wordOf(7, 'cocok'), 1.6));

  // ---------- 3D air di panel kanan ----------
  const panelIn = ramp(t, -0.3, 1.0) * (1 - ramp(t, cue(5) - 0.6, cue(5), EASE_IN_OUT));
  const cam: Cam = {cx: 1510, cy: 520, s: 190, yaw: -Math.PI / 2 + 0.5 + 0.25 * Math.sin(t * 0.3), pitch: -0.2, persp: 9};
  const w = waterYZ();
  const O = w.atoms[0].pos;
  const H1 = w.atoms[1].pos;
  const H2 = w.atoms[2].pos;
  const sh = (a: number, b: number) => Math.min(ramp(t, a - 0.25, a + 0.3), 1 - ramp(t, b - 0.25, b + 0.05, EASE_IN_OUT));
  const o2s = sh(t2s, t2pz);
  const o2pz = Math.max(sh(t2pz, t2px), sh(tBa, tBb));
  const o2px = Math.max(sh(t2px, t2py), sh(wordOf(3, 'x'), cue(4) + 0.5));
  const o2py = Math.max(sh(t2py, cue(1) + 0.3), sh(tBb, tBc));
  const sA = Math.max(sh(wordOf(1, 'satu'), wordOf(1, 'dua.')), sh(tBa, tBb));
  const sB = Math.max(sh(wordOf(1, 'dua.'), cue(2) - 0.1), sh(tBb, tBc));
  const planeOp = ap(wordOf(3, 'tegak')) * (1 - ramp(t, cue(4) + 0.2, cue(4) + 0.8, EASE_IN_OUT));
  const br = 1 + 0.04 * Math.sin(t * 2.2);
  const panelItems: (Item | null)[] = [
    plane3(cam, {c: [0, 0, -0.2], u: [0, 1, 0], v: [0, 0, 1], w: 1.25, h: 0.95, opacity: planeOp, depth: 0.5}),
    sphere(cam, {center: O, r: 0.5 * br, color: 'gold', opacity: 0.55 * o2s, glow: o2s}),
    ...pOrb(cam, {origin: O, dir: [0, 0, 1], len: 0.9 * br, wid: 0.34, opacity: 0.8 * o2pz}),
    ...pOrb(cam, {origin: O, dir: [1, 0, 0], len: 0.9 * br, wid: 0.34, opacity: 0.8 * o2px, glow: planeOp}),
    ...pOrb(cam, {origin: O, dir: [0, 1, 0], len: 0.9 * br, wid: 0.34, opacity: 0.8 * o2py}),
    sphere(cam, {center: H1, r: 0.4 * br, color: 'gold', opacity: 0.6 * Math.max(sA, sB)}),
    sphere(cam, {center: H2, r: 0.4 * br, color: 'gold', opacity: 0.6 * sA}),
    sphere(cam, {center: H2, r: 0.4 * br, color: 'violet', opacity: 0.6 * sB}),
    ...molE(cam, w),
  ];
  const panelLab: [number, Parts][] = [
    [o2s, [['O 2s']]],
    [Math.max(sh(t2pz, t2px)), [['O 2p'], ['z', 'sub']]],
    [o2px, [['O 2p'], ['x', 'sub'], [' ⊥ bidang molekul']]],
    [sh(t2py, cue(1) + 0.3), [['O 2p'], ['y', 'sub']]],
    [sh(wordOf(1, 'satu'), wordOf(1, 'dua.')), [['SALC '], ['a₁', 'sub'], [': φ₁ + φ₂']]],
    [sh(wordOf(1, 'dua.'), cue(2) - 0.1), [['SALC '], ['b₂', 'sub'], [': φ₁ − φ₂']]],
    [sh(tBa, tBb), [['blok '], ['a₁', 'sub'], [': 2s, 2p'], ['z', 'sub'], [', SALC a'], ['1', 'sub']]],
    [sh(tBb, tBc), [['blok '], ['b₂', 'sub'], [': 2p'], ['y', 'sub'], [', SALC b'], ['2', 'sub']]],
  ];

  // mini 3D telinga kelinci & dua orbital
  const camE: Cam = {cx: 1510, cy: 500, s: 175, yaw: -Math.PI / 2 + 0.95 + 0.2 * Math.sin(t * 0.35), pitch: -0.25, persp: 9};
  const camL: Cam = {cx: 1345, cy: 480, s: 130, yaw: -Math.PI / 2 + 0.95 + 0.2 * Math.sin(t * 0.35), pitch: -0.25, persp: 9};
  const camR: Cam = {...camL, cx: 1690};
  const EAR: V3[] = [norm([0.816, 0, 0.577]), norm([-0.816, 0, 0.577])];

  const elecY = (k: string) => MOS.find((m) => m.key === k)!.y;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <EAxis x={120} y0={860} y1={200} opacity={frame} />
        {/* judul kolom */}
        <g opacity={frame}>
          <Label x={XO} y={178} size={32} weight={700} color={C.red} opacity={oCol}>
            O
          </Label>
          <Tx x={XM} y={890 - 26} parts={[['H'], ['2', 'sub'], ['O']]} size={30} color={C.ink} opacity={Math.max(moIn['2a1'], 0)} />
          <Tx x={XH} y={178} parts={[['2 H (SALC)']]} size={28} color={C.ink} opacity={hCol} />
        </g>

        {/* garis penghubung */}
        {links.map(([x, y, k, side], i) => {
          const m = MOS.find((q) => q.key === k)!;
          const op = moIn[k];
          return <Dash key={i} x1={x} y1={y} x2={side ? XM + 75 : XM - 75} y2={m.y} t={t} opacity={op} width={2.5} />;
        })}

        {/* orbital atom O */}
        <g opacity={oCol}>
          <Lvl x={XO} y={Y2S} w={110} color={C.blue} p={ap(t2s)} lit={Math.max(litA, pulse(t2s))} t={t} />
          <Tx x={XO - 70} y={Y2S} parts={[['2s']]} size={28} anchor="end" opacity={ap(t2s)} />
          <Chip x={XO} y={Y2S + 40} parts={ir('a', '1')} color={IREP_COL.a1} opacity={chipA} w={56} size={22} lit={litA} />
          {[
            {x: P_X[0], lab: [['2p'], ['x', 'sub']] as Parts, at: t2px, chip: chipB1, parts: ir('b', '1'), col: IREP_COL.b1, lit: litC},
            {x: P_X[1], lab: [['2p'], ['y', 'sub']] as Parts, at: t2py, chip: chipB2, parts: ir('b', '2'), col: IREP_COL.b2, lit: litB},
            {x: P_X[2], lab: [['2p'], ['z', 'sub']] as Parts, at: t2pz, chip: chipA, parts: ir('a', '1'), col: IREP_COL.a1, lit: litA},
          ].map((q, i) => (
            <g key={i}>
              <Lvl x={q.x} y={Y2P} w={76} color={C.blue} p={ap(q.at)} lit={Math.max(q.lit, pulse(q.at))} t={t} />
              <Tx x={q.x} y={Y2P - 34} parts={q.lab} size={26} opacity={ap(q.at)} />
              <Chip x={q.x} y={Y2P + 38} parts={q.parts} color={q.col} opacity={q.chip} w={56} size={22} lit={q.lit} />
            </g>
          ))}
        </g>

        {/* SALC H */}
        <g opacity={hCol}>
          {[
            {x: H_X[0], p: hA, parts: ir('a', '1'), col: IREP_COL.a1, lit: litA, ph: [1, 1]},
            {x: H_X[1], p: hB, parts: ir('b', '2'), col: IREP_COL.b2, lit: litB, ph: [1, -1]},
          ].map((q, i) => (
            <g key={i} opacity={q.p}>
              <Lvl x={q.x} y={YH} w={76} color={C.blue} p={q.p} lit={Math.max(q.lit, pulse(i ? wordOf(1, 'dua.') : wordOf(1, 'satu')))} t={t} />
              <Chip x={q.x} y={YH - 40} parts={q.parts} color={q.col} w={56} size={22} lit={q.lit} />
              {q.ph.map((s, k) => (
                <circle key={k} cx={q.x - 16 + 32 * k} cy={YH + 34} r={11 + 0.8 * Math.sin(t * 2.5 + k)} fill={s > 0 ? C.gold : C.violet} fillOpacity={0.55} stroke={s > 0 ? C.gold : C.violet} strokeWidth={2} />
              ))}
            </g>
          ))}
        </g>

        {/* orbital molekul */}
        {MOS.map((m) => {
          const p = moIn[m.key];
          const occ = occKeys.indexOf(m.key);
          const lit = Math.max(occ >= 0 ? fourLit : 0, occ >= 0 ? pk[occ] * pesIn * 0.8 : 0, m.key === '1b1' ? Math.max(litC, pulse(t1b1, 2)) : 0, m.key === '3a1' ? pulse(t3a1, 2) : 0);
          return (
            <g key={m.key} opacity={p}>
              <Lvl x={XM} y={m.y} w={150} color={m.col} p={p} lit={lit} t={t} />
              <Tx x={XM + 92} y={m.y} parts={m.lab} size={28} anchor="start" color={m.col === C.muted ? '#b9c2de' : m.col} font="serif" italic />
            </g>
          );
        })}
        <Label x={XM + 205} y={Y(12.6)} size={22} anchor="start" color={C.muted} opacity={moIn['1b1']}>
          tak mengikat
        </Label>
        {/* elektron */}
        {occKeys.map((k) => (
          <Pair key={k} x={XM} y={elecY(k)} a={e(k, 0)} b={e(k, 0.35)} t={t} sp={16} len={40} />
        ))}
        {/* nomor empat tingkat */}
        {occKeys.map((k, i) => (
          <g key={k} opacity={fourLit}>
            <circle cx={XM - 108} cy={elecY(k)} r={17} fill="rgba(10,14,30,0.9)" stroke={C.gold} strokeWidth={2.5} />
            <text x={XM - 108} y={elecY(k) + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={20} fill={C.gold}>
              {4 - i}
            </text>
          </g>
        ))}

        {/* panel 3D */}
        <Glow x={1510} y={520} r={330} color="cyan" opacity={0.08 * panelIn} />
        <Render3D items={panelItems} opacity={panelIn} />
        {panelLab.map(([op, parts], i) => (
          <Tx key={i} x={1510} y={790} parts={parts} size={30} opacity={op * panelIn} />
        ))}

        {/* PES */}
        <g opacity={pesIn}>
          <PesV b={PES} peaks={PEAKS} upto={upto} t={t} />
          <Label x={PES.x + 10} y={PES.y0 - 26} size={22} anchor="start" color={C.muted}>
            spektrum fotoelektron · energi ionisasi ↓
          </Label>
          {PEAKS.map(([E, h], i) => (
            <g key={i} opacity={pk[i]}>
              <text x={PES.x + h * PES.w + 22} y={pesY(PES, E)} dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={26} fill={C.gold}>
                {PES_LAB[i]} eV
              </text>
            </g>
          ))}
        </g>
        {occKeys.map((k, i) => (
          <Dash key={k} x1={XM + 160} y1={elecY(k)} x2={PES.x - 6} y2={elecY(k)} t={t} opacity={pk[i] * linkOut} color={C.gold} width={2.5} />
        ))}

        {/* selisih 2,1 eV */}
        <g opacity={gap * gapOut}>
          <line x1={XM + 175} y1={Y(12.6)} x2={XM + 175} y2={Y(14.7)} stroke={C.gold} strokeWidth={3} />
          <line x1={XM + 165} y1={Y(12.6)} x2={XM + 185} y2={Y(12.6)} stroke={C.gold} strokeWidth={3} />
          <line x1={XM + 165} y1={Y(14.7)} x2={XM + 185} y2={Y(14.7)} stroke={C.gold} strokeWidth={3} />
          <text x={XM + 198} y={(Y(12.6) + Y(14.7)) / 2 + 10} dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={28} fill={C.gold}>
            2,1 eV
          </text>
        </g>

        {/* telinga kelinci sp³ */}
        <g opacity={earIn}>
          <Glow x={1510} y={500} r={300} color="mint" opacity={0.08} />
          <Render3D items={[...EAR.flatMap((d) => hybrid(camE, {origin: O, dir: d, len: 0.95, wid: 0.32, color: 'mint', opacity: 0.85, small: 0})), ...molE(camE, w)]} />
          <Label x={1510} y={760} size={30} color={C.mint} weight={700}>
            telinga kelinci (sp³)
          </Label>
          <Label x={1510} y={800} size={26} color={C.muted} opacity={setara}>
            dua pasangan bebas setara?
          </Label>
        </g>
        <g opacity={twoIn}>
          <Render3D items={[...pOrb(camL, {origin: O, dir: [1, 0, 0], len: 0.95, wid: 0.34, opacity: 0.85, glow: pulse(t1b1, 2)}), ...molE(camL, w)]} />
          <Render3D items={[...hybrid(camR, {origin: O, dir: [0, 0, 1], len: 0.95, wid: 0.36, color: 'gold', opacity: 0.85, small: 0.35, glow: pulse(t3a1, 2)}), ...molE(camR, w)]} />
          <Tx x={1345} y={720} parts={[['1b'], ['1', 'sub']]} size={40} color="#b9c2de" font="serif" italic />
          <Tx x={1690} y={720} parts={[['3a'], ['1', 'sub']]} size={40} color={C.cyan} font="serif" italic opacity={ap(t3a1)} />
          <Label x={1345} y={770} size={24} color={C.muted}>
            12,6 eV
          </Label>
          <Label x={1690} y={770} size={24} color={C.muted} opacity={ap(t3a1)}>
            14,7 eV
          </Label>
        </g>
        {/* campuran → telinga kelinci */}
        <g opacity={mixIn}>
          <Glow x={1510} y={480} r={300} color="mint" opacity={0.08 * morph} />
          <Render3D
            items={[
              ...pOrb(camE, {origin: O, dir: [1, 0, 0], len: 0.9, wid: 0.32, opacity: 0.8 * (1 - morph)}),
              ...hybrid(camE, {origin: O, dir: [0, 0, 1], len: 0.9, wid: 0.34, color: 'gold', opacity: 0.8 * (1 - morph), small: 0.35}),
              ...EAR.flatMap((d) => hybrid(camE, {origin: O, dir: d, len: 0.95, wid: 0.32, color: 'mint', opacity: 0.85 * morph, small: 0})),
              ...molE(camE, w),
            ]}
          />
          <Tx x={1510} y={730} parts={[['3a'], ['1', 'sub'], ['  ±  1b'], ['1', 'sub'], ['  →  telinga kelinci']]} size={32} color={C.mint} font="serif" />
        </g>
      </Stage>

      <Card x={1510} y={822} opacity={spec} accent={C.gold} style={{padding: '12px 26px', boxShadow: `0 0 ${30 * specLit}px ${C.gold}66`}}>
        <div style={{fontSize: 27, color: C.ink}}>
          spektroskopi: pita 1b<Sub>1</Sub> dan 3a<Sub>1</Sub> terpisah, bukan dua yang setara
        </div>
      </Card>
    </AbsoluteFill>
  );
};
