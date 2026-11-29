import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Frac, Glow, Label, Stage, Sub, V} from '../components/primitives';
import {type Cam, type Item, type V3, add, mul, proj, Render3D, rotX, rotY, rotZ, VbDefs} from '../components/vbC';
import {c60Items, spinArrow, SyDefs} from '../components/syC';
import {Vec, co2} from '../components/syD';
import {Chip, IREP_COL, SlowTag, type WMode, displace, ir, molE, tfMol, triad, waterModeYZ, waterYZ} from '../components/gE';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 37: 3N koordinat − 3 translasi − 3 rotasi (2 untuk linear) = 3N − 6 getaran.
// H₂O (bidang yz): ν₁ regangan simetris a₁, ν₂ tekukan a₁, ν₃ regangan asimetris b₂ (berganti tanda oleh C₂).

const W = waterYZ(true);
const PANELS: {kind: WMode; name: string; irep: 'a1' | 'b2'; f: number}[] = [
  {kind: 'sym', name: 'regangan simetris', irep: 'a1', f: 0.55},
  {kind: 'bend', name: 'tekukan', irep: 'a1', f: 0.4},
  {kind: 'asym', name: 'regangan asimetris', irep: 'b2', f: 0.58},
];
const PX = [380, 960, 1540];
const AMP = 0.11;
const C2 = (v: V3, u: number) => rotZ(v, Math.PI * u);

export const Modes: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);

  // ---------- baris 0–2a: molekul besar ----------
  const bigOut = 1 - ramp(t, wordOf(2, 'regangan', 0) - 0.6, wordOf(2, 'regangan', 0), EASE_IN_OUT);
  const bigIn = ramp(t, -0.4, 0.8) * bigOut;
  const puzzle = Math.min(ap(wordOf(0, 'teka-teki')), 1 - ramp(t, wordOf(0, 'Molekul') - 0.3, wordOf(0, 'Molekul') + 0.3, EASE_IN_OUT));
  const triT = wordOf(0, 'tiga', 1);
  const triP = (k: number) => ap(triT + k * 0.35);
  const card3N = slot(t, wordOf(0, 'koordinat') - 0.3, cue(1));
  // translasi & rotasi
  const tTr = wordOf(1, 'translasi');
  const tRo = wordOf(1, 'rotasi');
  const bump = (a: number, d: number) => Math.sin(Math.PI * ramp(t, a, a + d, EASE_IN_OUT));
  const trB = [0, 1, 2].map((k) => bump(tTr - 0.2 + k * 0.85, 1.0));
  const roB = [0, 1, 2].map((k) => bump(tRo - 0.2 + k * 0.7, 0.9));
  const shift: V3 = [0.45 * trB[0], 0.45 * trB[1], 0.4 * trB[2]];
  const camB: Cam = {cx: 620, cy: 480, s: 240, yaw: -Math.PI / 2 + 0.45 + 0.18 * Math.sin(t * 0.3), pitch: -0.2, persp: 9};
  const bigTf = (v: V3) => add(rotX(rotY(rotZ(v, 0.7 * roB[0]), 0.6 * roB[1]), 0.6 * roB[2]), shift);
  const bigMol = tfMol(W, bigTf);
  const trArrows = ap(tTr) * (1 - ramp(t, tRo - 0.4, tRo, EASE_IN_OUT));
  const roArrows = ap(tRo) * (1 - ramp(t, wordOf(1, 'Sisanya') - 0.3, wordOf(1, 'Sisanya') + 0.2, EASE_IN_OUT));
  const triOn = Math.min(triP(0), 1 - 0.75 * ramp(t, tTr - 0.5, tTr, EASE_IN_OUT));
  // tabel hitung kanan
  const rowsIn = ramp(t, cue(1) - 0.2, cue(1) + 0.5) * (1 - ramp(t, wordOf(2, 'regangan', 0) - 0.6, wordOf(2, 'regangan', 0), EASE_IN_OUT));
  const rTr = ap(tTr);
  const rRo = ap(tRo);
  const rLin = ap(wordOf(1, 'linear'));
  const rVib = ap(wordOf(1, 'Sisanya'));
  const wN = ap(wordOf(2, 'sembilan'));
  const wV = ap(wordOf(2, 'tiga', 1));
  const camL: Cam = {cx: 1640, cy: 470, s: 70, yaw: 0.3, pitch: -0.25, persp: 9};

  // ---------- panel tiga mode ----------
  const tName = [wordOf(2, 'regangan', 0), wordOf(2, 'tekukan'), wordOf(2, 'asimetris')];
  const panelOut = 1 - ramp(t, cue(5) + 0.4, wordOf(5, 'besar') - 0.2, EASE_IN_OUT);
  const pIn = tName.map((a) => ap(a - 0.2, 0.7) * panelOut);
  const tSync = wordOf(3, 'frekuensi');
  const sync = Math.sin(Math.PI * ramp(t, tSync - 0.2, wordOf(3, 'terkunci') + 0.8, (x) => x));
  const qChip = ap(wordOf(3, 'irep')) * (1 - ramp(t, cue(4) - 0.2, cue(4) + 0.4, EASE_IN_OUT));
  const dispOn = ap(cue(3) - 0.2);
  // operasi C₂ pada panel
  const opStart = [wordOf(4, 'tidak') - 0.1, wordOf(4, 'tidak') + 0.25, wordOf(4, 'berganti') - 0.5];
  const freeze = opStart.map((a) => Math.min(ramp(t, a - 0.5, a), 1 - ramp(t, a + 3.4, a + 4.0, EASE_IN_OUT)));
  const rotU = opStart.map((a) => ramp(t, a + 0.1, a + 1.5, EASE_IN_OUT));
  const ghost = opStart.map((a) => Math.min(ramp(t, a - 0.3, a + 0.2), 1 - ramp(t, a + 3.2, a + 3.8, EASE_IN_OUT)));
  const verdict = opStart.map((a) => Math.min(ramp(t, a + 1.5, a + 2.0, BACK), 1 - ramp(t, a + 3.4, a + 4.0, EASE_IN_OUT)));
  const chipT = [wordOf(4, 'satu.'), wordOf(4, 'satu.') + 0.25, wordOf(4, 'dua.')];
  const chipOn = chipT.map((a) => ap(a - 0.2));

  // ---------- baris 5 ----------
  const c60 = ap(wordOf(5, 'besar')) * (1 - ramp(t, dur - 1, dur, EASE_IN_OUT));
  const redCard = ap(wordOf(5, 'rumus'), 0.6);
  const c60In = Math.max(c60, puzzle);
  const camC60: Cam = puzzle > 0.01 && c60 < 0.01 ? {cx: 1480, cy: 430, s: 50, yaw: t * 0.25, pitch: -0.3, persp: 30} : {cx: 960, cy: 420, s: 52, yaw: t * 0.25, pitch: -0.3, persp: 30};
  const c60X = mix(1480, 960, c60);
  const camC: Cam = {...camC60, cx: c60X, cy: mix(470, 360, c60)};

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        {/* teka-teki & molekul besar C₆₀ */}
        <Glow x={c60X} y={mix(470, 360, c60)} r={300} color="gold" opacity={0.1 * c60In} />
        <Render3D items={c60Items(camC, {opacity: c60In})} />
        <Label x={1480} y={720} size={30} color={C.gold} opacity={puzzle}>
          teka-teki pembuka: getaran C₆₀
        </Label>
        <Label x={960} y={600} size={30} color={C.gold} opacity={c60 * (1 - redCard)}>
          C₆₀: 3·60 − 6 = 174 mode — tebak satu per satu?
        </Label>

        {/* molekul besar */}
        <g opacity={bigIn}>
          <Glow x={620} y={480} r={360} color="cyan" opacity={0.08} />
          <Render3D
            items={[
              ...molE(camB, bigMol),
              ...bigMol.atoms.flatMap((a, k) => triad(camB, {pos: a.pos, len: 0.5, opacity: triP(k) * triOn, start: k ? 0.18 : 0.26})),
            ]}
          />
          {/* panah translasi */}
          {(['x', 'y', 'z'] as const).map((ax, k) => {
            const d: V3 = k === 0 ? [1, 0, 0] : k === 1 ? [0, 1, 0] : [0, 0, 1];
            const A = proj(add(shift, mul(d, 0.95)), camB);
            const B = proj(add(shift, mul(d, 1.5)), camB);
            return (
              <g key={ax} opacity={trArrows * (0.35 + 0.65 * trB[k])}>
                <Vec x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} color={C.mint} width={7} head={24} />
              </g>
            );
          })}
          <Render3D
            items={[
              spinArrow(camB, {c: [0, 0, 1.15], n: [0, 0, 1], r: 0.35, ph: t * 1.2, color: C.gold, opacity: roArrows * (0.35 + 0.65 * roB[0])}),
              spinArrow(camB, {c: [0, 1.25, 0], n: [0, 1, 0], r: 0.35, ph: t * 1.2, color: C.gold, opacity: roArrows * (0.35 + 0.65 * roB[1])}),
              spinArrow(camB, {c: [1.0, 0, 0], n: [1, 0, 0], r: 0.35, ph: t * 1.2, color: C.gold, opacity: roArrows * (0.35 + 0.65 * roB[2])}),
            ]}
          />
          <Label x={620} y={820} size={30} color={C.mint} opacity={trArrows}>
            translasi: seluruh molekul bergeser
          </Label>
          <Label x={620} y={820} size={30} color={C.gold} opacity={roArrows}>
            rotasi: seluruh molekul berputar
          </Label>
          <Label x={620} y={820} size={30} color={C.muted} opacity={triOn * (1 - trArrows) * ramp(t, triT, triT + 1) * (1 - roArrows)}>
            3 panah per atom × 3 atom
          </Label>
        </g>

        {/* tabel hitung */}
        <g opacity={rowsIn}>
          {[
            {lab: 'translasi', v: '3', col: C.mint, p: rTr, y: 300},
            {lab: 'rotasi', v: '3', col: C.gold, p: rRo, y: 400},
            {lab: 'getaran', v: '3N − 6', col: C.pink, p: rVib, y: 520},
          ].map((r, k) => (
            <g key={k} opacity={r.p} transform={`translate(${(1 - r.p) * 30} 0)`}>
              <rect x={1150} y={r.y - 40} width={360} height={80} rx={16} fill="rgba(12,16,34,0.85)" stroke={r.col} strokeOpacity={0.6} strokeWidth={2} />
              <Label x={1180} y={r.y} size={32} anchor="start" color={r.col} weight={600}>
                {r.lab}
              </Label>
              <text x={1485} y={r.y} textAnchor="end" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontWeight={600} fontSize={40} fill={C.ink}>
                {r.v}
              </text>
            </g>
          ))}
          <line x1={1150} y1={462} x2={1510} y2={462} stroke={C.muted} strokeWidth={2} opacity={rVib} />
          {/* linear: 2 rotasi */}
          <g opacity={rLin * (1 - wN)}>
            <Render3D items={molE(camL, co2())} />
            <Label x={1640} y={540} size={24} color={C.muted}>
              linear: rotasi 2
            </Label>
            <Label x={1640} y={575} size={24} color={C.muted}>
              → 3N − 5
            </Label>
          </g>
          <g opacity={wN}>
            <Label x={1330} y={640} size={34} color={C.ink} font="mono">
              air: 3 × 3 = 9
            </Label>
          </g>
          <g opacity={wV}>
            <Label x={1330} y={700} size={34} color={C.pink} font="mono" weight={600}>
              9 − 3 − 3 = 3 mode
            </Label>
          </g>
        </g>

        {/* tiga panel mode */}
        {PANELS.map((P, i) => {
          const op = pIn[i];
          if (op <= 0.003) return null;
          const cx = PX[i];
          const cam: Cam = {cx, cy: 420, s: 160, yaw: -Math.PI / 2 + 0.28 + 0.1 * Math.sin(t * 0.3 + i), pitch: -0.12, persp: 9};
          const mode = waterModeYZ(P.kind);
          const sv = Math.sin(t * 2 * Math.PI * P.f);
          const s = mix(sv, 1, freeze[i]);
          const u = rotU[i];
          const tf = (v: V3) => C2(v, u);
          const m = tfMol(displace(W, mode, AMP, s), tf);
          const base = tfMol(W, tf);
          const lit = 0.5 + 0.5 * sync;
          const arrows = W.atoms.map((a, k) => {
            const A = proj(m.atoms[k].pos, cam);
            const B = proj(add(m.atoms[k].pos, mul(C2(mode[k], u), 2.6 * s * (0.5 + 0.5 * dispOn))), cam);
            return <Vec key={k} x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} color={C.pink} width={5} head={18} opacity={dispOn * (0.85 + 0.15 * sync)} halo={false} />;
          });
          const ghosts = W.atoms.map((a, k) => {
            const A = proj(base.atoms[k].pos, cam);
            const B = proj(add(base.atoms[k].pos, mul(mode[k], 2.6)), cam);
            return <Vec key={k} x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} color={C.ink} width={3} head={14} opacity={0.5 * ghost[i] * rotU[i]} halo={false} />;
          });
          const plus = P.irep === 'a1';
          const axA = proj([0, 0, -1.0], cam);
          const axB = proj([0, 0, 0.9], cam);
          return (
            <g key={i} opacity={op}>
              <rect x={cx - 265} y={190} width={530} height={480} rx={22} fill="rgba(10,15,34,0.6)" stroke={IREP_COL[P.irep]} strokeOpacity={0.3 + 0.3 * sync} strokeWidth={2.5} />
              <Glow x={cx} y={420} r={200} color="cyan" opacity={0.06 + 0.06 * lit} />
              <g opacity={ghost[i]}>
                <line x1={axA.X} y1={axA.Y} x2={axB.X} y2={axB.Y} stroke={C.gold} strokeWidth={3.5} strokeDasharray="12 8" strokeLinecap="round" />
                <Label x={axB.X + 26} y={axB.Y + 8} size={28} color={C.gold} font="serif" italic>
                  C₂
                </Label>
              </g>
              <Render3D items={molE(cam, m)} />
              {ghosts}
              {arrows}
              {/* sinkron: semua atom mencapai simpangan maksimum bersamaan */}
              {W.atoms.map((a, k) => {
                const p = proj(m.atoms[k].pos, cam);
                return <circle key={k} cx={p.X} cy={p.Y} r={34 + 10 * Math.abs(sv)} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={sync * Math.abs(sv) * (1 - freeze[i])} />;
              })}
              <SlowTag x={cx - 250} y={218} t={t} />
              <Label x={cx} y={600} size={32} color={C.ink} weight={700}>
                {P.name}
              </Label>
              <g opacity={qChip}>
                <rect x={cx + 165} y={198} width={80} height={40} rx={20} fill={`${C.muted}22`} stroke={C.muted} strokeWidth={2} />
                <Label x={cx + 205} y={218} size={26} color={C.muted} weight={700}>
                  ?
                </Label>
              </g>
              <Chip x={cx + 205} y={218} parts={ir(P.irep[0], P.irep[1])} color={IREP_COL[P.irep]} opacity={chipOn[i]} w={70} size={28} />
              <g opacity={verdict[i]}>
                <rect x={cx - 150} y={622} width={300} height={40} rx={20} fill={`${plus ? C.mint : C.red}22`} stroke={plus ? C.mint : C.red} strokeWidth={2} />
                <Label x={cx} y={642} size={24} color={plus ? C.mint : C.red} weight={700}>
                  {plus ? 'C₂: sama → +1' : 'C₂: panah terbalik → −1'}
                </Label>
              </g>
            </g>
          );
        })}
      </Stage>

      <Formula x={1330} y={400} p={card3N} size={60} accent={C.blue} caption="N atom × 3 arah (x, y, z)">
        3<V>N</V> koordinat
      </Formula>
      <Formula x={960} y={720} p={redCard} size={56} accent={C.mint} caption="rumus reduksi pada basis 3N koordinat">
        <V>n</V>
        <Sub>i</Sub> = <Frac n="1" d={<V>h</V>} /> Σ <V>g</V>·<V>χ</V>(<V>R</V>)·<V>χ</V>
        <Sub>i</Sub>(<V>R</V>)
      </Formula>
    </AbsoluteFill>
  );
};
