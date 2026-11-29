import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Glow, Label, Stage, Sub, Sup} from '../components/primitives';
import {Render3D, VbDefs, add, mul, proj, type Cam, type Item, type V3} from '../components/vbC';
import {H2O, NH3, OP_COLOR, OpIcon, OpSym, at2D, axis3D, plane3D, rotArrow3D, symMol, type OpKind, type SymOp} from '../components/syA';
import {SyText} from '../components/syC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 02: operasi vs unsur simetri (kartu dua kolom) → NH₃ dari atas: satu sumbu (unsur) menghasilkan
// dua operasi C₃ (120°) dan C₃² (240°) → pusat massa tetap → lima jenis operasi E, Cₙ, σ, i, Sₙ.
const W2 = H2O();
const AM = NH3();
const MASS: Record<string, number> = {N: 14, H: 1};
const COM: V3 = mul(
  AM.atoms.reduce<V3>((s, a) => add(s, mul(a.pos, MASS[a.el])), [0, 0, 0]),
  1 / AM.atoms.reduce((s, a) => s + MASS[a.el], 0),
);
const C2: SymOp = {kind: 'C', axis: [0, 0, 1], deg: 180};
const TILES: {k: OpKind; cap: string; word: string; nth?: number}[] = [
  {k: 'E', cap: 'identitas', word: 'Identitas'},
  {k: 'C', cap: 'putaran', word: 'putaran'},
  {k: 'sigma', cap: 'pencerminan', word: 'pencerminan'},
  {k: 'i', cap: 'inversi', word: 'inversi'},
  {k: 'S', cap: 'putaran tak wajar', word: 'tak'},
];

export const Operation: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- kartu dua kolom ----------
  const colOut = 1 - ramp(t, cue(3) - 0.3, cue(3) + 0.5, EASE_IN_OUT);
  const hOp = ramp(t, cue(0) + 0.2, cue(0) + 1.0) * colOut;
  const hUn = ramp(t, cue(0) + 0.8, cue(0) + 1.6) * colOut;
  const bOp = ramp(t, wordOf(1, 'gerakan') - 0.3, wordOf(1, 'gerakan') + 0.6);
  const bOp2 = ramp(t, wordOf(1, 'Setiap') - 0.3, wordOf(1, 'Setiap') + 0.6);
  const bUn = ramp(t, wordOf(2, 'benda') - 0.3, wordOf(2, 'benda') + 0.6);

  // demo air (kiri)
  const wIn = ramp(t, cue(1) - 0.2, cue(1) + 0.8, BACK) * colOut;
  const tGer = wordOf(1, 'gerakan');
  const wRot = ramp(t, tGer + 0.2, tGer + 2.6, EASE_IN_OUT);
  const sej = ramp(t, wordOf(1, 'sejenis') - 0.3, wordOf(1, 'sejenis') + 0.4);
  const tet = ramp(t, wordOf(1, 'tetap') - 0.3, wordOf(1, 'tetap') + 0.4);
  const camW: Cam = {cx: 560, cy: 650, s: 125, yaw: 0.4 + 0.2 * Math.sin(t * 0.35), pitch: -0.28};
  const wItems = [
    ...axis3D(camW, {dir: [0, 0, 1], len: 1.3, p: wIn, width: 4}),
    ...rotArrow3D(camW, {at: [0, 0, 0.95], dir: [0, 0, 1], r: 0.42, from: -0.5 + wRot * Math.PI, sweep: Math.PI, p: wIn, width: 3.5}),
    ...symMol(camW, W2, {op: C2, p: wRot, numbers: wIn}),
  ];
  const oPos = at2D(camW, W2.atoms[0].pos);
  // ikon unsur (kanan)
  const icT = [wordOf(2, 'titik'), wordOf(2, 'garis'), wordOf(2, 'bidang')];
  const icP = icT.map((w) => ramp(t, w - 0.3, w + 0.5, BACK) * colOut);
  const camI = (x: number): Cam => ({cx: x, cy: 650, s: 85, yaw: 0.5 + 0.3 * Math.sin(t * 0.4), pitch: -0.32});
  const iconItems: Item[] = [
    ...axis3D(camI(1360), {dir: [0, 0, 1], len: 1.2, p: icP[1], width: 5}),
    ...rotArrow3D(camI(1360), {at: [0, 0, 0.7], dir: [0, 0, 1], r: 0.42, from: t * 1.5, sweep: 4.2, p: icP[1], width: 3.5}),
    ...plane3D(camI(1600), {u: [1, 0, 0], v: [0, 0, 1], w: 0.9, h: 0.9, p: icP[2], opacity: icP[2]}),
  ];

  // ---------- satu unsur → beberapa operasi ----------
  const banner = slot(t, cue(3) + 0.1, cue(4) + 0.4);

  // ---------- NH₃ dari atas ----------
  const aIn = ramp(t, cue(3) + 0.5, cue(3) + 1.6, BACK) * (1 - ramp(t, cue(6) - 0.4, cue(6) + 0.3, EASE_IN_OUT));
  const tSumbu = wordOf(4, 'Sumbu');
  const unsur = ramp(t, tSumbu - 0.3, tSumbu + 0.5);
  const t120 = wordOf(4, 'seratus');
  const t240 = wordOf(4, 'ratus', 1);
  const r1 = ramp(t, t120 - 0.1, t120 + 1.8, EASE_IN_OUT);
  const r2 = ramp(t, t240 - 0.1, t240 + 1.8, EASE_IN_OUT);
  // C₃² diukur dari kedudukan awal: kembali dulu (silang-pudar), lalu putar 240°
  const reset = ramp(t, t240 - 1.1, t240 - 0.3, EASE_IN_OUT);
  const ang = mix(120 * r1, 240 * r2, reset);
  const toSide = ramp(t, cue(5) - 0.3, cue(5) + 1.4, EASE_IN_OUT);
  const pitch = mix(-1.3, -0.32, toSide);
  const camA: Cam = {cx: mix(700, 760, toSide), cy: mix(590, 520, toSide) + 4 * Math.sin(t * 0.8), s: mix(185, 175, toSide), yaw: 0.25 + 0.15 * Math.sin(t * 0.3), pitch};
  // gerak sekunder: setelah pindah ke tampak samping, molekul berputar C₃ pelan (pusat massa tetap)
  const spin = 120 * ramp(t, wordOf(5, 'bergerak') - 0.2, wordOf(5, 'bergerak') + 2.4, EASE_IN_OUT);
  const opA: SymOp = {kind: 'C', axis: [0, 0, 1], deg: ang + spin};
  const comP = ramp(t, wordOf(5, 'pusat') - 0.3, wordOf(5, 'pusat') + 0.5);
  const aItems = [
    ...axis3D(camA, {dir: [0, 0, 1], len: 1.5, p: aIn, glow: 0.6 + 1.5 * unsur * (1 - toSide)}),
    ...rotArrow3D(camA, {at: [0, 0, 0.9], dir: [0, 0, 1], r: 1.45, from: -Math.PI / 2 + 0.25, sweep: Math.max(0.01, ((ang + spin) * Math.PI) / 180), p: aIn * Math.min(1, (ang + spin) / 20), width: 4}),
    ...symMol(camA, AM, {op: opA, p: 1, numbers: aIn}),
    comP > 0.005
      ? {
          depth: -100,
          el: (() => {
            const P = proj(COM, camA);
            return (
              <g opacity={comP}>
                <circle cx={P.X} cy={P.Y} r={26 + 4 * Math.sin(t * 3)} fill="url(#soft-white)" opacity={0.6} />
                <circle cx={P.X} cy={P.Y} r={9} fill="#fff" stroke={C.gold} strokeWidth={3} />
              </g>
            );
          })(),
        }
      : null,
  ];
  const comS = at2D(camA, COM);
  const f120 = slot(t, t120 - 0.3, t240 - 1.1);
  const f240 = slot(t, t240 - 1.1, cue(5) + 0.2);
  const lima = ramp(t, wordOf(5, 'lima') - 0.3, wordOf(5, 'lima') + 0.5) * aIn;

  // ---------- lima jenis ----------
  const tileHead = ramp(t, cue(6) - 0.1, cue(6) + 0.7);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        {/* demo kiri & ikon kanan */}
        <Glow x={560} y={650} r={260} color="gold" opacity={0.1 * wIn} />
        <Render3D items={wItems} opacity={wIn} />
        <Label x={560 - 180} y={840} size={28} color={C.gold} weight={600} anchor="start" opacity={sej * colOut}>
          H → tempat H
        </Label>
        <g opacity={tet * colOut}>
          <circle cx={oPos.x} cy={oPos.y} r={62 + 4 * Math.sin(t * 3)} fill="none" stroke={C.mint} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-t * 10} />
          <Label x={oPos.x + 160} y={oPos.y - 40} size={28} color={C.mint} weight={600}>
            O tetap
          </Label>
        </g>
        <Render3D items={iconItems} />
        <g opacity={icP[0]}>
          <circle cx={1120} cy={650} r={40 + 5 * Math.sin(t * 3)} fill="url(#soft-white)" opacity={0.35} />
          <circle cx={1120} cy={650} r={13} fill={C.pink} stroke="#fff" strokeWidth={2.5} />
        </g>
        {['titik', 'garis', 'bidang'].map((s, k) => (
          <Label key={k} x={1120 + k * 240} y={790} size={30} color={[C.pink, C.gold, C.cyan][k]} weight={600} opacity={icP[k]}>
            {s}
          </Label>
        ))}

        {/* NH₃ */}
        <Glow x={camA.cx} y={camA.cy} r={340} color="gold" opacity={0.1 * aIn} />
        <Render3D items={aItems} opacity={aIn} />
        <g opacity={unsur * (1 - toSide) * aIn}>
          <circle cx={camA.cx} cy={at2D(camA, [0, 0, 1.5]).y} r={30} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" strokeDashoffset={-t * 12} />
          <SyText x={camA.cx} y={828} parts={[['satu unsur: sumbu C'], ['3', 'sub']]} size={32} color={C.gold} />
          <Label x={camA.cx} y={868} size={26} color={C.muted}>
            (dilihat dari atas)
          </Label>
        </g>
        <g opacity={comP * aIn}>
          <line x1={comS.x + 12} y1={comS.y + 8} x2={comS.x + 230} y2={comS.y + 150} stroke={C.ink} strokeWidth={2} strokeDasharray="5 6" />
          <Label x={comS.x + 242} y={comS.y + 150} size={30} color={C.ink} weight={600} anchor="start">
            pusat massa
          </Label>
          <Label x={comS.x + 242} y={comS.y + 188} size={26} color={C.muted} anchor="start">
            tidak pernah bergerak
          </Label>
        </g>
        <Label x={camA.cx} y={860} size={34} color={C.gold} weight={700} opacity={lima}>
          → hanya 5 jenis operasi
        </Label>

        {/* lima jenis operasi */}
        <Label x={960} y={400} size={34} color={C.ink} weight={600} opacity={tileHead * out}>
          lima jenis operasi simetri
        </Label>
        {TILES.map((tl, k) => {
          const tw = wordOf(6, tl.word);
          const p = ramp(t, tw - 0.35, tw + 0.45, BACK);
          const x = 960 + (k - 2) * 260;
          const col = OP_COLOR[tl.k];
          const fl = 4 * Math.sin(t * 1.1 + k);
          return (
            <g key={k} opacity={Math.min(1, p * 1.4)} transform={`translate(0 ${(1 - p) * 30 + fl})`}>
              <rect x={x - 110} y={470} width={220} height={260} rx={22} fill="rgba(12,18,40,0.85)" stroke={col} strokeOpacity={0.6} strokeWidth={2.5} />
              <rect x={x - 110} y={470} width={220} height={5} rx={2} fill={col} />
              <OpIcon kind={tl.k} x={x} y={555} t={t} s={0.9} />
              <OpSym kind={tl.k} x={x} y={650} size={56} />
              <Label x={x} y={702} size={24} color={C.muted}>
                {tl.cap}
              </Label>
            </g>
          );
        })}
      </Stage>

      {/* kartu dua kolom */}
      <Card x={560} y={300} opacity={hOp} scale={0.95 + 0.05 * hOp} accent={C.gold} style={{width: 620, whiteSpace: 'normal', padding: '22px 32px'}}>
        <div style={{fontFamily: FONT.mono, fontSize: 22, letterSpacing: 4, color: C.gold}}>OPERASI SIMETRI</div>
        <div style={{fontSize: 30, marginTop: 10, lineHeight: 1.3, opacity: bOp}}>
          <b style={{color: C.gold}}>gerakan</b> yang membawa molekul ke kedudukan yang tak bisa dibedakan dari semula
        </div>
        <div style={{fontSize: 26, marginTop: 8, lineHeight: 1.3, color: C.muted, opacity: bOp2}}>atom pindah ke tempat atom sejenis, atau tetap</div>
      </Card>
      <Card x={1360} y={300} opacity={hUn} scale={0.95 + 0.05 * hUn} accent={C.blue} style={{width: 620, whiteSpace: 'normal', padding: '22px 32px'}}>
        <div style={{fontFamily: FONT.mono, fontSize: 22, letterSpacing: 4, color: C.blue}}>UNSUR SIMETRI</div>
        <div style={{fontSize: 30, marginTop: 10, lineHeight: 1.3, opacity: bUn}}>
          <b style={{color: C.blue}}>benda geometri</b> acuan operasi: titik, garis, atau bidang
        </div>
      </Card>
      <Formula x={960} y={300} p={banner} accent={C.gold} caption="bedanya halus tetapi penting" size={56}>
        1 unsur <span style={{color: C.gold}}>→</span> lebih dari 1 operasi
      </Formula>
      <Formula x={1420} y={330} p={f120} accent={C.gold} caption="H1 → tempat H2 · H2 → H3 · H3 → H1">
        C<Sub>3</Sub> : 120°
      </Formula>
      <Formula x={1420} y={330} p={f240} accent={C.gold} caption="H1 → tempat H3 · H2 → H1 · H3 → H2">
        C<Sub>3</Sub>
        <Sup>2</Sup> : 240°
      </Formula>
    </AbsoluteFill>
  );
};
