import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub} from '../components/primitives';
import {quad, reflU, rotU, W_BF3, W_H2O} from '../components/gB';
import {numTag} from '../components/syA';
import {axisItem, GroupBadge, molDraw, planeItem, spinArrow, SyDefs, SyText, type SMol} from '../components/syC';
import {arrow3, Ring, Tick} from '../components/syD';
import {proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 15: simetri dan momen dipol. μ harus tetap oleh setiap operasi: pada setiap Cₙ (miring → berubah),
// dua sumbu tak berimpit → 0, di setiap σ, σh / i → 0. Polar hanya C₁, C_s, C_n, C_nv. Simetri tahu kapan nol, bukan berapa besar.
// Arah μ (IUPAC): dari δ− ke δ+.
const DIP = '#ffb066';
const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;
const LX = 620;

export const Dipole: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sec = (a: number, b: number) => ramp(t, a - 0.4, a + 0.4) * (1 - ramp(t, b - 0.5, b, EASE_IN_OUT));

  /* ---------- baris 0–1: air ---------- */
  const sA = sec(-0.2, cue(2));
  const muG = ramp(t, wordOf(0, 'kepolaran.') - 0.4, wordOf(0, 'kepolaran.') + 1.0, BACK);
  const tOp = wordOf(1, 'operasi');
  const wRot = ramp(t, tOp - 0.1, tOp + 1.7, EASE_IN_OUT);
  const same = ramp(t, wordOf(1, 'tetap') - 0.3, wordOf(1, 'tetap') + 0.5);
  const camW: Cam = {cx: LX, cy: 480, s: 230, yaw: 0.45 + 0.15 * Math.sin(t * 0.35), pitch: -0.18, persp: 9};
  const tfW = (v: V3) => rotU(v, [0, 0, 1], Math.PI * wRot);
  // H₂O: O (δ−) di atas, H (δ+) di bawah → μ menunjuk dari O ke arah H (−z)
  const wItems: (Item | null)[] = [
    axisItem(camW, {a: [0, 0, -1.3], b: [0, 0, 1.3], opacity: ramp(t, tOp - 0.6, tOp), width: 4.5}),
    spinArrow(camW, {c: [0, 0, 1.05], n: [0, 0, 1], r: 0.3, ph: t * 1.4, opacity: ramp(t, tOp - 0.6, tOp)}),
    ...molDraw(camW, W_H2O, {tf: tfW, opacity: 1, rs: 1.2}),
    numTag(camW, tfW(W_H2O.atoms[1].pos), 1, 0.42, ramp(t, tOp - 0.6, tOp)),
    numTag(camW, tfW(W_H2O.atoms[2].pos), 2, 0.42, ramp(t, tOp - 0.6, tOp)),
    arrow3(camW, {a: [0, 0, 0.55], b: [0, 0, 0.55 - 1.5 * muG], color: DIP, width: 9, head: 30, opacity: Math.min(1, muG * 10), depth: -60}),
  ];
  const oP = proj(tfW(W_H2O.atoms[0].pos), camW);

  /* ---------- abstrak: sumbu & vektor ---------- */
  const camV: Cam = {cx: LX, cy: 500, s: 190, yaw: 0.5 + 0.15 * Math.sin(t * 0.3), pitch: -0.25, persp: 9};
  // baris 2: Cₙ
  const sB = sec(cue(2), cue(3));
  const onAx = ramp(t, wordOf(2, 'terletak') - 0.3, wordOf(2, 'terletak') + 0.6);
  const tilt = ramp(t, wordOf(2, 'miring') - 0.4, wordOf(2, 'miring') + 0.4);
  const rotB = ramp(t, wordOf(2, 'putaran.') - 0.6, wordOf(2, 'putaran.') + 1.0, EASE_IN_OUT);
  const vTilt: V3 = [0.75, 0, 1.0];
  const vRot = rotU(vTilt, [0, 0, 1], ((2 * Math.PI) / 3) * rotB);
  // baris 3: dua sumbu
  const sC = sec(cue(3), cue(4));
  const ax2 = ramp(t, wordOf(3, 'dua', 0) - 0.3, wordOf(3, 'dua', 0) + 0.6);
  const flipC = ramp(t, wordOf(3, 'keduanya') - 0.3, wordOf(3, 'keduanya') + 1.2, EASE_IN_OUT);
  const zero3 = ramp(t, wordOf(3, 'nol.') - 0.4, wordOf(3, 'nol.') + 0.6, EASE_IN_OUT);
  const vC = rotU([0, 0, 1.2], [1, 0, 0], Math.PI * flipC);
  // baris 4: cermin, σh, i
  const sD = sec(cue(4), cue(5));
  const tMir = wordOf(4, 'cermin,');
  const mirP = ramp(t, tMir - 0.3, tMir + 0.4);
  const refD = ramp(t, tMir + 0.4, tMir + 1.6, EASE_IN_OUT);
  const tSh = wordOf(4, 'sigma');
  const shP = ramp(t, tSh - 0.3, tSh + 0.4);
  const tInv = wordOf(4, 'membalik');
  const invP = ramp(t, tInv - 0.3, tInv + 1.2, EASE_IN_OUT);
  const zero4 = ramp(t, wordOf(4, 'pasti') - 0.3, wordOf(4, 'pasti') + 0.6);
  const vPl: V3 = [0.8, 0, 0.9];
  const vPlR = reflU(vPl, [0, 1, 0], refD);
  const vecs: V3[] = [
    [1.0, 0.2, 0.6],
    [-0.5, 0.8, 0.7],
    [0.2, -0.9, -0.5],
  ];

  const vItems: (Item | null)[] = [
    // B
    axisItem(camV, {a: [0, 0, -1.6], b: [0, 0, 1.7], opacity: sB + sC * 1, width: 4.5}),
    spinArrow(camV, {c: [0, 0, 1.45], n: [0, 0, 1], r: 0.3, ph: t * 1.4, opacity: sB + sC}),
    arrow3(camV, {a: [0, 0, 0], b: [0, 0, 1.25], color: DIP, width: 8, head: 26, opacity: sB * onAx * (1 - 0.6 * tilt), depth: -60}),
    arrow3(camV, {a: [0, 0, 0], b: vTilt, color: DIP, width: 7, head: 24, opacity: sB * tilt * (1 - 0.55 * rotB), depth: -61}),
    arrow3(camV, {a: [0, 0, 0], b: vRot, color: C.red, width: 7, head: 24, opacity: sB * tilt * Math.min(1, rotB * 4), depth: -62}),
    // C
    axisItem(camV, {a: [-1.8, 0, 0], b: [1.8, 0, 0], opacity: sC * ax2, p: ax2, width: 4}),
    spinArrow(camV, {c: [1.55, 0, 0], n: [1, 0, 0], r: 0.28, ph: t * 1.4, opacity: sC * ax2}),
    arrow3(camV, {a: [0, 0, 0], b: [0, 0, 1.2 * (1 - zero3)], color: DIP, width: 8, head: 26, opacity: sC * (1 - 0.5 * flipC), depth: -60}),
    arrow3(camV, {a: [0, 0, 0], b: [vC[0], vC[1] * (1 - zero3), vC[2] * (1 - zero3)], color: C.red, width: 7, head: 24, opacity: sC * Math.min(1, flipC * 4) * (1 - zero3 * 0.3), depth: -61}),
    // D
    planeItem(camV, {corners: quad([0, 0, 0], [1, 0, 0], [0, 0, 1], 1.5, 1.4), opacity: sD * mirP * (1 - shP)}),
    planeItem(camV, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 1.5, 1.5), opacity: sD * shP * (1 - invP), depthBias: 2}),
    axisItem(camV, {a: [0, 0, -1.6], b: [0, 0, 1.7], opacity: sD * shP * (1 - invP), width: 3}),
    arrow3(camV, {a: [0, 0, 0], b: vPl, color: DIP, width: 8, head: 26, opacity: sD * mirP * (1 - shP), depth: -60}),
    arrow3(camV, {a: [0, 0, 0], b: vPlR, color: C.mint, width: 5, head: 20, opacity: sD * mirP * (1 - shP) * Math.min(1, refD * 4), depth: -61}),
    arrow3(camV, {a: [0, 0, 0], b: [0, 0, 1.2 * (1 - 2 * ramp(t, tSh + 0.3, tSh + 1.4, EASE_IN_OUT))], color: C.red, width: 7, head: 24, opacity: sD * shP * (1 - invP), depth: -60}),
    ...vecs.map((v) => arrow3(camV, {a: [0, 0, 0], b: [v[0] * (1 - 2 * invP), v[1] * (1 - 2 * invP), v[2] * (1 - 2 * invP)], color: C.pink, width: 6, head: 22, opacity: sD * Math.min(1, invP * 3), depth: -60})),
  ];
  const cV = proj([0, 0, 0], camV);

  /* ---------- daftar aturan kanan ---------- */
  const listOp = 1 - ramp(t, cue(5) - 0.5, cue(5) + 0.1, EASE_IN_OUT);
  const rules: {parts: [string, ('sub' | 'sup')?][]; ok: boolean; p: number; col: string}[] = [
    {parts: [['C'], ['n', 'sub'], ['  →  μ pada sumbu']], ok: true, p: onAx, col: C.gold},
    {parts: [['2 sumbu  →  μ = 0']], ok: false, p: zero3, col: C.gold},
    {parts: [['σ  →  μ di dalam bidang']], ok: true, p: mirP, col: C.cyan},
    {parts: [['σ'], ['h', 'sub'], [' atau '], ['i'], ['  →  μ = 0']], ok: false, p: zero4, col: C.pink},
  ];

  /* ---------- baris 5–6 ---------- */
  const sE = ramp(t, cue(5) - 0.3, cue(5) + 0.5);
  const card5 = slot(t, cue(5) + 0.1, dur + 3);
  const grp = (k: number) => ramp(t, wordOf(5, 'C', 0) + k * 0.55, wordOf(5, 'C', 0) + 0.5 + k * 0.55, BACK);
  const others = ramp(t, wordOf(5, 'lain') - 0.3, wordOf(5, 'lain') + 0.5);
  const tidak = ramp(t, wordOf(6, 'besar') - 0.3, wordOf(6, 'besar') + 0.5);
  const kapan = ramp(t, wordOf(6, 'kapan') - 0.3, wordOf(6, 'kapan') + 0.5);
  const camE1: Cam = {cx: 430, cy: 470, s: 200, yaw: 0.3 * t, pitch: -0.2, persp: 9};
  const camE2: Cam = {cx: 430, cy: 470, s: 160, yaw: 0.3 * t, pitch: -0.5, persp: 9};
  const showE = (m: SMol, cam: Cam, op: number, mu: boolean) => [...molDraw(cam, m, {opacity: op, rs: 1.2}), mu ? arrow3(cam, {a: [0, 0, 0.55], b: [0, 0, -0.95], color: DIP, width: 8, head: 26, opacity: op, depth: -60}) : null];
  const e1 = ramp(t, cue(5) + 0.2, cue(5) + 0.8) * (1 - ramp(t, wordOf(5, 'lain') - 0.5, wordOf(5, 'lain') + 0.1, EASE_IN_OUT));
  const e2 = ramp(t, wordOf(5, 'lain') - 0.1, wordOf(5, 'lain') + 0.5);
  const scaleQ = 0.5 + 0.5 * Math.sin(t * 2.2);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={LX} y={490} r={420} color="gold" opacity={0.06 + 0.02 * Math.sin(t * 0.8)} />

        <g opacity={sA}>
          <Render3D items={wItems} />
          <Label x={oP.X - 60} y={oP.Y - 50} size={36} color={C.red} font="serif" italic weight={600} opacity={muG}>
            δ−
          </Label>
          <Label x={LX} y={790} size={30} color={C.muted} opacity={muG}>
            μ menunjuk dari δ− ke δ+
          </Label>
          <g opacity={same}>
            <Tick x={LX + 260} y={300} ok p={same} s={26} />
            <Label x={LX + 294} y={300} size={32} color={C.mint} anchor="start" weight={600}>
              μ tetap sama
            </Label>
          </g>
        </g>

        <g opacity={Math.max(sB, sC, sD)}>
          <Render3D items={vItems} />
          <circle cx={cV.X} cy={cV.Y} r={7} fill={C.ink} />
          <Label x={LX + 250} y={300} size={30} color={C.red} weight={600} opacity={sB * ramp(t, wordOf(2, 'putaran.') - 0.2, wordOf(2, 'putaran.') + 0.5)}>
            arahnya berubah: ditolak
          </Label>
          <SyText x={LX} y={830} parts={[['C'], ['2', 'sub'], [' yang lain membalik μ']]} size={30} color={C.red} opacity={sC * flipC * (1 - zero3)} />
          <Ring x={cV.X} y={cV.Y} p={ramp(t, wordOf(3, 'nol.') - 0.1, wordOf(3, 'nol.') + 1.0)} color={C.mint} r={110} />
          <Label x={cV.X} y={cV.Y + 70} size={40} color={C.mint} weight={700} opacity={sC * zero3}>
            μ = 0
          </Label>
          <Label x={LX} y={830} size={30} color={C.mint} weight={600} opacity={sD * mirP * (1 - shP) * refD}>
            vektor di dalam bidang tidak berubah
          </Label>
          <Label x={LX} y={830} size={30} color={C.pink} weight={600} opacity={sD * invP}>
            inversi membalik setiap vektor
          </Label>
        </g>

        {/* daftar aturan */}
        <g opacity={listOp}>
          {rules.map((r, k) => (
            <g key={k} opacity={r.p} transform={`translate(${(1 - r.p) * 30} 0)`}>
              <rect x={1150} y={270 + k * 120 - 40} width={620} height={80} rx={18} fill="rgba(14,20,44,0.75)" stroke={r.col} strokeOpacity={0.6} strokeWidth={2} />
              <Tick x={1200} y={270 + k * 120} ok={r.ok} p={r.p} s={24} />
              <SyText x={1240} y={270 + k * 120} parts={r.parts} size={34} color={C.ink} anchor="start" weight={500} />
            </g>
          ))}
        </g>

        {/* baris 5–6 */}
        <g opacity={sE}>
          <Glow x={430} y={470} r={260} color="gold" opacity={0.1} />
          <Render3D items={[...showE(W_H2O, camE1, e1, true), ...showE(W_BF3, camE2, e2, false)]} />
          <GroupBadge x={430} y={700} parts={[['C'], ['2v', 'sub']]} color={C.mint} p={e1} size={40} w={130} t={t} />
          <Label x={430} y={780} size={32} color={C.mint} opacity={e1} weight={600}>
            polar
          </Label>
          <GroupBadge x={430} y={700} parts={[['D'], ['3h', 'sub']]} color={C.red} p={e2} size={40} w={130} t={t} />
          <Label x={430} y={780} size={32} color={C.red} opacity={e2} weight={600}>
            μ = 0
          </Label>
        </g>
      </Stage>

      <Formula x={1270} y={300} p={card5 * sE} accent={C.mint} size={56} caption="grup yang mengizinkan momen dipol permanen">
        polar hanya:{' '}
        {[
          <>C<Sub>1</Sub></>,
          <>C<Sub>s</Sub></>,
          <>C<Sub><i>n</i></Sub></>,
          <>C<Sub><i>n</i>v</Sub></>,
        ].map((g, k) => (
          <span key={k} style={{opacity: grp(k), color: C.mint, fontStyle: 'italic'}}>
            {g}
            {k < 3 ? ', ' : ''}
          </span>
        ))}
      </Formula>
      <div style={{position: 'absolute', left: 1270, top: 470, transform: 'translate(-50%,-50%)', opacity: others * sE, fontSize: 36, color: C.red, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
        <i>D</i><Sub><i>n</i></Sub>, <i>D</i><Sub><i>n</i>h</Sub>, <i>D</i><Sub><i>n</i>d</Sub>, <i>C</i><Sub><i>n</i>h</Sub>, <i>C</i><Sub>i</Sub>, <i>T</i><Sub>d</Sub>, <i>O</i><Sub>h</Sub> …{' '}
        <span style={{fontFamily: FONT.sans, fontSize: 32}}>→ μ = 0</span>
      </div>
      <div style={{position: 'absolute', left: 1270, top: 660, transform: 'translate(-50%,-50%)', opacity: kapan * sE, fontSize: 48, color: C.mint, fontFamily: FONT.sans, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.4}}>
        simetri tahu <b>kapan</b> μ pasti nol
        <div style={{opacity: tidak, color: C.muted, fontSize: 42}}>
          bukan <b style={{color: C.amber, display: 'inline-block', transform: `scale(${1 + 0.05 * scaleQ})`}}>berapa besar</b> {it('μ')}
        </div>
      </div>
    </AbsoluteFill>
  );
};

void mix;
