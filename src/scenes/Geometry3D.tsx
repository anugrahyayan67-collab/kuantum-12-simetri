import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub} from '../components/primitives';
import {h2o2, quad, reflU, rotU, W_ALLENE, W_CHAIR, type PP} from '../components/gB';
import {numTag} from '../components/syA';
import {axisItem, GroupBadge, molDraw, planeItem, spinArrow, SyDefs, SyText} from '../components/syC';
import {Tick} from '../components/syD';
import {angleArc, proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 14: pakai geometri 3D. H₂O₂ datar di kertas vs dihedral ≈ 112° → C₂ (bukan C₂h); sikloheksana kursi D₃d (bukan D₆h);
// alena: dua bidang CH₂ ⊥, C₂ utama (C=C=C), dua C₂ ⊥ pada 45°, dua σd, S₄ tersembunyi → D₂d.
const deg = Math.PI / 180;
const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;
const PX = 470; // kertas
const MX = 1360; // 3D

export const Geometry3D: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  /* ---------- baris 0–2: kertas vs 3D ---------- */
  const partA = ramp(t, -0.2, 0.8) * (1 - ramp(t, cue(3) - 0.5, cue(3) + 0.1, EASE_IN_OUT));
  const paperIn = ramp(t, 0.2, 1.1);
  const geo = ramp(t, wordOf(0, 'jebakan') + 0.2, wordOf(0, 'jebakan') + 1.0);
  const peroks = 1 - ramp(t, cue(2) - 0.4, cue(2) + 0.2, EASE_IN_OUT);
  const tPad = wordOf(1, 'Padahal');
  const twist = ramp(t, tPad - 0.2, tPad + 2.0, EASE_IN_OUT);
  const dih = mix(180, 112, twist) * deg;
  const dihLab = ramp(t, wordOf(1, 'seratus') - 0.3, wordOf(1, 'seratus') + 0.5);
  const tBuk = wordOf(1, 'bukan');
  const c2Ax = ramp(t, wordOf(1, 'sehingga') - 0.3, wordOf(1, 'sehingga') + 0.5);
  const c2hX = ramp(t, tBuk - 0.2, tBuk + 0.6);
  const camH: Cam = {cx: MX, cy: 500, s: 175, yaw: 0.25 + 0.25 * Math.sin(t * 0.35), pitch: -0.25, persp: 9};
  const H = h2o2(dih);
  const a1 = Math.PI / 2 - dih / 2;
  const a2 = Math.PI / 2 + dih / 2;
  const cyc = ramp(t, cue(2) - 0.3, cue(2) + 0.5);
  const tTet = wordOf(2, 'tetapi');
  const d3d = ramp(t, tTet - 0.2, tTet + 0.6, BACK);
  const camCh: Cam = {cx: MX, cy: 480, s: 105, yaw: 0.3 * t, pitch: -0.3, persp: 9};

  const aItems: (Item | null)[] = [
    axisItem(camH, {a: [0, 0, -1.3], b: [0, 0, 1.45], opacity: c2Ax * peroks, p: c2Ax, width: 4.5}),
    spinArrow(camH, {c: [0, 0, 1.2], n: [0, 0, 1], r: 0.28, ph: t * 1.4, opacity: c2Ax * peroks}),
    angleArc(camH, {center: [0, 0, 0], u: [0, Math.cos(a1), Math.sin(a1)], v: [0, Math.cos(a2), Math.sin(a2)], r: 0.62, color: C.amber, opacity: dihLab * peroks, label: '≈ 112°', size: 32, labelR: 1.0, width: 4}),
    ...molDraw(camH, H, {opacity: geo * peroks, rs: 1.3}),
    axisItem(camCh, {a: [0, 0, -1.7], b: [0, 0, 1.8], opacity: d3d * cyc, width: 4}),
    ...molDraw(camCh, W_CHAIR, {opacity: cyc, rs: 1.15}),
  ];

  /* ---------- baris 3–6: alena ---------- */
  const partB = ramp(t, cue(3) - 0.3, cue(3) + 0.6);
  const camA: Cam = {cx: 640, cy: 480, s: 150, yaw: 0.42 + 0.14 * Math.sin(t * 0.3), pitch: -0.28, persp: 9};
  const tBid = wordOf(3, 'bidang');
  const plA = ramp(t, tBid - 0.3, tBid + 0.4);
  const perpL = ramp(t, wordOf(3, 'tegak') - 0.3, wordOf(3, 'tegak') + 0.5);
  const tSum = wordOf(4, 'Sumbu', 0);
  const mAx = ramp(t, tSum - 0.3, tSum + 0.5);
  const mRot = ramp(t, tSum + 0.6, tSum + 2.2, EASE_IN_OUT);
  const tPrp = wordOf(4, 'tegak');
  const pAx = ramp(t, tPrp - 0.3, tPrp + 0.6);
  const ang45 = ramp(t, wordOf(4, 'empat') - 0.3, wordOf(4, 'empat') + 0.6);
  const famD2 = ramp(t, wordOf(4, 'keluarga') - 0.3, wordOf(4, 'keluarga') + 0.6, BACK);
  const noSh = ramp(t, wordOf(5, 'Tidak') - 0.3, wordOf(5, 'Tidak') + 0.6) * (1 - ramp(t, wordOf(5, 'tetapi') + 0.3, wordOf(5, 'tetapi') + 1.0));
  const shGhost = noSh;
  const sigD = ramp(t, wordOf(5, 'membagi') - 0.3, wordOf(5, 'membagi') + 0.6);
  const d2dB = ramp(t, wordOf(5, 'Grupnya') - 0.2, wordOf(5, 'Grupnya') + 0.6, BACK);
  const tS4 = wordOf(6, 'tersembunyi');
  const s4Ax = ramp(t, tS4 - 0.4, tS4 + 0.4);
  const s4Rot = ramp(t, wordOf(6, 'putar') - 0.1, wordOf(6, 'putar') + 1.6, EASE_IN_OUT);
  const s4Ref = ramp(t, wordOf(6, 'cerminkan,') - 0.1, wordOf(6, 'cerminkan,') + 1.4, EASE_IN_OUT);
  const jatuh = Math.sin(Math.PI * ramp(t, wordOf(6, 'jatuh') - 0.2, wordOf(6, 'jatuh') + 1.6, (x) => x));
  const tfA = (v: V3) => reflU(rotU(rotU(v, [1, 0, 0], Math.PI * mRot), [1, 0, 0], (Math.PI / 2) * s4Rot), [1, 0, 0], s4Ref);
  const elDim = 1 - 0.6 * s4Ax;
  const bItems: (Item | null)[] = [
    planeItem(camA, {corners: quad([-1.6, 0, 0], [1, 0, 0], [0, 1, 0], 0.95, 1.05), opacity: Math.max(plA * (1 - sigD), 0) * elDim, color: C.mint}),
    planeItem(camA, {corners: quad([1.6, 0, 0], [1, 0, 0], [0, 0, 1], 0.95, 1.05), opacity: Math.max(plA * (1 - sigD), 0) * elDim, color: C.mint}),
    planeItem(camA, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 2.6, 1.3), opacity: sigD * elDim}),
    planeItem(camA, {corners: quad([0, 0, 0], [1, 0, 0], [0, 0, 1], 2.6, 1.3), opacity: sigD * elDim}),
    planeItem(camA, {corners: quad([0, 0, 0], [0, 1, 0], [0, 0, 1], 1.3, 1.3), opacity: shGhost, color: C.red}),
    planeItem(camA, {corners: quad([0, 0, 0], [0, 1, 0], [0, 0, 1], 1.3, 1.3), opacity: s4Ax * Math.max(0.35, Math.sin(Math.PI * s4Ref)), color: C.violet}),
    axisItem(camA, {a: [-3.1, 0, 0], b: [3.1, 0, 0], opacity: mAx, p: mAx, width: 5, color: undefined}),
    axisItem(camA, {a: [-3.1, 0, 0], b: [3.1, 0, 0], opacity: s4Ax, p: s4Ax, width: 6, color: C.violet}),
    spinArrow(camA, {c: [2.7, 0, 0], n: [1, 0, 0], r: 0.32, ph: t * 1.4, opacity: mAx * (1 - s4Ax)}),
    spinArrow(camA, {c: [2.7, 0, 0], n: [1, 0, 0], r: 0.32, ph: t * 1.4, opacity: s4Ax, color: C.violet}),
    ...[1, -1].map((s) => axisItem(camA, {a: [0, -1.55, -1.55 * s], b: [0, 1.55, 1.55 * s], opacity: pAx * elDim, p: pAx, width: 3.5})),
    angleArc(camA, {center: [0, 0, 0], u: [0, 1, 0], v: [0, 1, 1], r: 0.9, color: C.amber, opacity: ang45 * elDim * (1 - sigD * 0.5), label: '45°', size: 30, labelR: 1.3}),
    ...molDraw(camA, W_ALLENE, {opacity: 0.25 * s4Ax * (1 - jatuh * 0.5), rs: 1.25}),
    ...molDraw(camA, W_ALLENE, {tf: tfA, opacity: partB, rs: 1.25, ring: (i) => (i >= 3 ? [C.gold, jatuh] : null)}),
    ...[3, 4, 5, 6].map((i) => numTag(camA, tfA(W_ALLENE.atoms[i].pos), i - 2, 0.42, partB * ramp(t, tSum, tSum + 0.5))),
  ];
  const lab = (q: V3, parts: PP, col: string, op: number, dx = 0, dy = 0, size = 34) => {
    const Q = proj(q, camA);
    return <SyText x={Q.X + dx} y={Q.Y + dy} parts={parts} size={size} color={col} opacity={op} font="serif" italic />;
  };

  const card3 = slot(t, wordOf(3, 'alena:') - 0.2, cue(4) + 0.2);
  const card4 = slot(t, cue(4) + 0.2, cue(5) + 0.2);
  const card5 = slot(t, cue(5) + 0.2, cue(6) + 0.2);
  const card6 = slot(t, cue(6) + 0.2, dur + 3);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        {/* ===== kertas vs 3D ===== */}
        <g opacity={partA}>
          <g opacity={paperIn} transform={`rotate(-3 ${PX} 470)`}>
            <rect x={PX - 260} y={300} width={520} height={340} rx={10} fill="#e6eaf5" opacity={0.93} />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <line key={k} x1={PX - 240} y1={350 + k * 50} x2={PX + 240} y2={350 + k * 50} stroke="#9fb0d8" strokeWidth={1.5} opacity={0.6} />
            ))}
            {/* H–O–O–H datar */}
            <g opacity={peroks} fontFamily={FONT.sans} fontWeight={700} fontSize={48} fill="#1a2250" textAnchor="middle">
              <path d={`M${PX - 170},${525} L${PX - 70},${420} L${PX + 70},${420} L${PX + 170},${525}`} fill="none" stroke="#1a2250" strokeWidth={5} opacity={0} />
              <path d={`M${PX - 150},${510} L${PX - 80},${445} M${PX - 40},${425} L${PX + 40},${425} M${PX + 80},${405} L${PX + 150},${340}`} fill="none" stroke="#1a2250" strokeWidth={5} strokeLinecap="round" />
              <text x={PX - 170} y={545}>H</text>
              <text x={PX - 60} y={442}>O</text>
              <text x={PX + 60} y={442}>O</text>
              <text x={PX + 170} y={340}>H</text>
            </g>
            {/* segi enam datar */}
            <g opacity={cyc} fill="none" stroke="#1a2250" strokeWidth={5} strokeLinejoin="round">
              <polygon points={Array.from({length: 6}, (_, k) => `${PX + 110 * Math.cos((60 * k + 30) * deg)},${470 + 110 * Math.sin((60 * k + 30) * deg)}`).join(' ')} />
            </g>
          </g>
          <Label x={PX} y={225} size={32} color={C.muted} opacity={paperIn}>
            di kertas: tampak datar
          </Label>
          <g opacity={paperIn * peroks}>
            <SyText x={PX - 30} y={700} parts={[['datar → C'], ['2h', 'sub'], ['?']]} size={34} color={C.ink} opacity={ramp(t, cue(1), cue(1) + 0.6)} />
            <Tick x={PX + 140} y={700} ok={false} p={c2hX} s={24} />
          </g>
          <g opacity={paperIn * cyc}>
            <SyText x={PX - 30} y={700} parts={[['datar → D'], ['6h', 'sub'], ['?']]} size={34} color={C.ink} />
            <Tick x={PX + 140} y={700} ok={false} p={ramp(t, wordOf(2, 'datar') - 0.1, wordOf(2, 'datar') + 0.6)} s={24} />
          </g>

          <Glow x={MX} y={470} r={320} color="gold" opacity={0.08 * geo} />
          <Render3D items={aItems} />
          <Label x={MX} y={225} size={32} color={C.gold} opacity={geo}>
            geometri 3D sebenarnya
          </Label>
          <SyText x={MX} y={700} parts={[['H'], ['2', 'sub'], ['O'], ['2', 'sub']]} size={36} color={C.ink} opacity={geo * peroks} />
          <GroupBadge x={MX} y={785} parts={[['C'], ['2', 'sub']]} color={C.gold} p={ramp(t, tBuk - 0.6, tBuk, BACK) * peroks} size={46} w={150} t={t} />
          <SyText x={MX} y={700} parts={[['sikloheksana kursi']]} size={34} color={C.ink} opacity={cyc} />
          <GroupBadge x={MX} y={785} parts={[['D'], ['3d', 'sub']]} color={C.gold} p={d3d * cyc} size={46} w={150} t={t} />
        </g>

        {/* ===== alena ===== */}
        <g opacity={partB}>
          <Glow x={camA.cx} y={camA.cy} r={420} color="violet" opacity={0.07 + 0.02 * Math.sin(t)} />
          <Render3D items={bItems} />
          {lab([-1.6, 1.2, 0.9], [['CH'], ['2', 'sub']], C.mint, plA * (1 - sigD), 0, 0, 30)}
          {lab([1.6, 0, 1.45], [['CH'], ['2', 'sub']], C.mint, plA * (1 - sigD), 0, 0, 30)}
          {lab([3.3, 0, 0], [['C'], ['2', 'sub']], C.gold, mAx * (1 - s4Ax), 30, -30)}
          {lab([3.3, 0, 0], [['S'], ['4', 'sub']], C.violet, s4Ax, 30, -30)}
          {lab([0, 1.6, 1.6], [['C'], ['2', 'sub'], ['′']], C.gold, pAx * elDim, 20, -20, 30)}
          {lab([0, 1.6, -1.6], [['C'], ['2', 'sub'], ['″']], C.gold, pAx * elDim, 20, 20, 30)}
          {lab([-2.5, 1.2, 0], [['σ'], ['d', 'sub']], C.cyan, sigD * elDim, -10, 0, 34)}
          {lab([2.5, 0, 1.25], [['σ'], ['d', 'sub']], C.cyan, sigD * elDim, 30, 0, 34)}
          {lab([0, -1.3, -1.3], [['σ'], ['h', 'sub'], ['?']], C.red, noSh, 0, 40, 32)}
          <SyText x={camA.cx} y={845} parts={[['dua bidang CH'], ['2', 'sub'], [' saling tegak lurus']]} size={32} color={C.mint} opacity={perpL * (1 - sigD)} />
        </g>
      </Stage>

      {/* kartu alena */}
      <Formula x={1450} y={330} p={card3} accent={C.mint} size={56} caption={<>H<Sub>2</Sub>C=C=CH<Sub>2</Sub></>}>
        alena
      </Formula>
      <Formula x={1450} y={330} p={card4} accent={C.gold} size={56} caption={<>C<Sub>2</Sub> utama + 2 C<Sub>2</Sub> ⊥ (45° dari bidang CH<Sub>2</Sub>)</>}>
        keluarga <span style={{color: C.gold}}>{it('D')}<Sub>2</Sub></span>
      </Formula>
      <Formula x={1450} y={330} p={card5} accent={C.cyan} size={56} caption={<>tanpa σ<Sub>h</Sub>, dua σ<Sub>d</Sub></>}>
        <span style={{color: C.gold}}>{it('D')}<Sub>2</Sub></span> + 2<span style={{color: C.cyan}}>σ<Sub>d</Sub></span>
      </Formula>
      <Formula x={1450} y={330} p={card6} accent={C.violet} size={56} caption="putar 90° lalu cerminkan">
        <span style={{color: C.violet}}>{it('S')}<Sub>4</Sub></span> = σ<Sub>h</Sub> · <span style={{color: C.gold}}>{it('C')}<Sub>4</Sub></span>
      </Formula>
      {[
        {p: famD2 * (1 - d2dB), g: <>{it('D')}<Sub>2</Sub></>},
        {p: d2dB, g: <>{it('D')}<Sub>2d</Sub></>},
      ].map((q, k) =>
        q.p > 0.001 ? (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: 1450,
              top: 600,
              transform: `translate(-50%,-50%) scale(${0.75 + 0.25 * Math.min(1, q.p)})`,
              opacity: Math.min(1, q.p * 1.5),
              fontSize: 84,
              color: C.gold,
              fontFamily: FONT.serif,
              fontStyle: 'italic',
              padding: '4px 44px',
              border: `4px solid ${C.gold}`,
              borderRadius: 999,
              background: 'rgba(10,14,30,0.9)',
              boxShadow: `0 0 ${30 + 12 * Math.sin(t * 2)}px ${C.gold}55`,
              whiteSpace: 'nowrap',
            }}
          >
            {q.g}
          </div>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
