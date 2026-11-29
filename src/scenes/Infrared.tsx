import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub, Sup, V} from '../components/primitives';
import {type Cam, add, mul, proj, Render3D, VbDefs} from '../components/vbC';
import {SyDefs} from '../components/syC';
import {Vec, dipole} from '../components/syD';
import {CharGrid} from '../components/gD';
import {MiniSpec, SlowTag, Tx, displace, molE, waterModeYZ, waterYZ} from '../components/gE';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 39: aturan seleksi IR & Raman. ∫ψ₀ μ ψ₁ ≠ 0 ⇔ Γ₀ × Γμ × Γ₁ ⊃ A₁; Γ₀ = A₁ → aktif IR bila
// Γmode = Γ(x, y, z); Raman: Γmode = Γ(fungsi kuadrat). H₂O (gas, NIST): ν₁ 3657 (a₁), ν₂ 1595 (a₁),
// ν₃ 3756 (b₂) cm⁻¹ — ketiganya aktif IR dan Raman.

const W = waterYZ(false);
const WQ = {...W, atoms: W.atoms.map((a, i) => ({...a, q: i === 0 ? -0.66 : 0.33}))};

export const Infrared: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);
  const fadeAt = (a: number, d = 0.5) => 1 - ramp(t, a - d, a, EASE_IN_OUT);

  // baris 0
  const qCard = slot(t, 0.3, cue(1) - 0.1);
  // baris 1–2: IR
  const irMol = Math.min(ramp(t, cue(1) - 0.2, cue(1) + 0.8), fadeAt(cue(3) + 0.2, 0.7));
  const muArrow = ap(wordOf(1, 'dipol'));
  const intCard = slot(t, wordOf(1, 'Secara') - 0.2, wordOf(2, 'aturannya') - 0.2);
  const gs = ap(wordOf(2, 'dasar'));
  const opx = ap(wordOf(2, 'seperti'));
  const irRule = slot(t, wordOf(2, 'aturannya') - 0.2, cue(4) - 0.3);
  // baris 3: Raman
  const raMol = Math.min(ramp(t, cue(3) - 0.2, cue(3) + 0.8), fadeAt(cue(4) + 0.2, 0.7));
  const ellP = ap(wordOf(3, 'polarisabilitas'));
  const raRule = slot(t, wordOf(3, 'Mode') - 0.2, cue(4) - 0.3);
  // baris 4–5: tabel
  const tabIn = ramp(t, cue(4) - 0.1, cue(4) + 0.8);
  const colsLit = ap(wordOf(4, 'kolom', 0));
  const a1Lit = ap(wordOf(5, 'satu'));
  const b2Lit = ap(wordOf(5, 'dua'));
  const specIn = ap(wordOf(5, 'Ketiga'), 0.7);
  const tabY = 210;

  const camL: Cam = {cx: 480, cy: 450, s: 240, yaw: -Math.PI / 2 + 0.35 + 0.1 * Math.sin(t * 0.3), pitch: -0.15, persp: 9};
  const sAsym = Math.sin(t * 2 * Math.PI * 0.55);
  const mIR = displace(WQ, waterModeYZ('asym'), 0.13, sAsym);
  const mu = dipole(mIR);
  const mu0 = dipole(WQ);
  const dmu = add(mu, mul(mu0, -1));
  const o = proj([0, 0, 0], camL);
  const tipIR = proj(mul(dmu, 16), camL);
  const sSym = Math.sin(t * 2 * Math.PI * 0.5);
  const mRA = displace(W, waterModeYZ('sym'), 0.13, sSym);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />

        {/* ===== IR: dipol berubah ===== */}
        <g opacity={irMol}>
          <Glow x={480} y={450} r={340} color="gold" opacity={0.08} />
          <Render3D items={molE(camL, mIR)} />
          <g opacity={muArrow}>
            <Vec x1={o.X} y1={o.Y + 10} x2={tipIR.X} y2={tipIR.Y + 10} color={C.amber} width={7} head={22} opacity={Math.min(1, Math.hypot(...dmu) * 30)} />
            <Label x={480} y={760} size={30} color={C.amber} weight={600}>
              Δμ berosilasi → menyerap IR
            </Label>
          </g>
          <SlowTag x={150} y={220} t={t} />
        </g>

        {/* ===== Raman: polarisabilitas berubah ===== */}
        <g opacity={raMol}>
          <Glow x={480} y={450} r={340} color="cyan" opacity={0.08} />
          <ellipse cx={480} cy={450} rx={230 * (1 + 0.14 * sSym)} ry={160 * (1 + 0.1 * sSym)} fill={C.cyan} fillOpacity={0.07} stroke={C.cyan} strokeWidth={3} strokeDasharray="10 8" opacity={ellP} />
          <Render3D items={molE(camL, mRA)} />
          <Label x={480} y={760} size={30} color={C.cyan} weight={600} opacity={ellP}>
            awan elektron mengembang-menyusut → Raman
          </Label>
          <SlowTag x={150} y={220} t={t} />
        </g>

        {/* catatan baris 2 */}
        <g opacity={Math.min(intCard, 1)}>
          <Tx x={1340} y={470} parts={[['Γ'], ['0', 'sub'], [' = A'], ['1', 'sub'], ['  (getaran dasar: simetris total)']]} size={30} color={C.mint} font="serif" opacity={gs} />
          <Tx x={1340} y={530} parts={[['Γ'], ['μ', 'sub'], [' = Γ(x), Γ(y), Γ(z)']]} size={30} color={C.amber} font="serif" opacity={opx} />
        </g>

        {/* ===== tabel C₂v dengan kolom fungsi ===== */}
        <CharGrid
          x={400}
          y={tabY}
          cw={[150, 110, 110, 150, 150, 200, 250]}
          hh={76}
          rh={66}
          split={5}
          head={[
            [['C'], ['2v', 'sub']],
            [['E']],
            [['C'], ['2', 'sub']],
            [['σ'], ['v', 'sub'], ['(xz)']],
            [['σ′'], ['v', 'sub'], ['(yz)']],
            [['linear']],
            [['kuadrat']],
          ]}
          rows={[
            {lab: [['A'], ['1', 'sub']], cells: [{v: 1}, {v: 1}, {v: 1}, {v: 1}, {parts: [['z']]}, {parts: [['x'], ['2', 'sup'], [', y'], ['2', 'sup'], [', z'], ['2', 'sup']]}]},
            {lab: [['A'], ['2', 'sub']], cells: [{v: 1}, {v: 1}, {v: -1}, {v: -1}, {parts: [['R'], ['z', 'sub']]}, {parts: [['xy']]}]},
            {lab: [['B'], ['1', 'sub']], cells: [{v: 1}, {v: -1}, {v: 1}, {v: -1}, {parts: [['x, R'], ['y', 'sub']]}, {parts: [['xz']]}]},
            {lab: [['B'], ['2', 'sub']], cells: [{v: 1}, {v: -1}, {v: -1}, {v: 1}, {parts: [['y, R'], ['x', 'sub']]}, {parts: [['yz']]}]},
          ]}
          frame={tabIn}
          opacity={tabIn}
          hp={() => 1}
          lp={() => 1}
          cp={() => 1}
          colLit={(c) => (c >= 5 ? colsLit * (1 - 0.6 * Math.max(a1Lit, 0)) : 0)}
          colLitCol={C.gold}
          rowLit={(r) => (r === 0 ? a1Lit : r === 3 ? b2Lit : 0)}
          rowLitCol={(r) => (r === 0 ? C.mint : C.blue)}
          size={32}
          headSize={28}
          t={t}
        />
        <g opacity={colsLit * tabIn * (1 - specIn)}>
          <Label x={1170} y={tabY + 76 + 66 * 4 + 50} size={28} color={C.amber} weight={600}>
            IR ↑
          </Label>
          <Label x={1395} y={tabY + 76 + 66 * 4 + 50} size={28} color={C.cyan} weight={600}>
            Raman ↑
          </Label>
        </g>

        {/* ===== spektrum air ===== */}
        <g opacity={specIn}>
          <MiniSpec x={250} y={660} w={640} h={130} title="IR" color={C.amber} t={t} sticks={[{nu: 3756, h: 0.8, p: 1, label: '3'}, {nu: 3657, h: 0.3, p: 1, label: '1'}, {nu: 1595, h: 0.9, p: 1, label: '2'}]} />
          <MiniSpec x={1030} y={660} w={640} h={130} title="Raman" color={C.cyan} t={t} sticks={[{nu: 3756, h: 0.3, p: 1, label: '3'}, {nu: 3657, h: 0.9, p: 1, label: '1'}, {nu: 1595, h: 0.4, p: 1, label: '2'}]} />
          <Tx x={960} y={600} parts={[['ν'], ['1', 'sub'], [', ν'], ['2', 'sub'], [' (a'], ['1', 'sub'], [')  dan  ν'], ['3', 'sub'], [' (b'], ['2', 'sub'], ['): aktif keduanya']]} size={30} color={C.gold} font="serif" />
        </g>
      </Stage>

      {/* kartu */}
      <Formula x={960} y={460} p={qCard} size={58} accent={C.gold} caption="jawabannya: teorema integral lenyap">
        Mode mana yang terlihat?
      </Formula>
      <Formula x={1340} y={300} p={intCard} size={46} accent={C.amber} caption="keadaan dasar · dipol · keadaan tereksitasi">
        ∫ <V>ψ</V>
        <Sub>0</Sub> <V>μ</V> <V>ψ</V>
        <Sub>1</Sub> d<V>τ</V> ≠ 0 ⇔ Γ<Sub>0</Sub> × Γ<Sub>μ</Sub> × Γ<Sub>1</Sub> ⊃ <V>A</V>
        <Sub>1</Sub>
      </Formula>
      <Formula x={1340} y={300} p={irRule} size={44} accent={C.amber} caption="Γ₀ = A₁ (simetris total) · μ seperti x, y, z">
        aktif IR ⇔ Γ<Sub>mode</Sub> = Γ(<V>x</V>), Γ(<V>y</V>), Γ(<V>z</V>)
      </Formula>
      <Formula x={1340} y={560} p={raRule} size={44} accent={C.cyan} caption="polarisabilitas α bertransformasi seperti fungsi kuadrat">
        aktif Raman ⇔ Γ<Sub>mode</Sub> = Γ(<V>x</V>
        <Sup>2</Sup>), Γ(<V>xy</V>), …
      </Formula>
    </AbsoluteFill>
  );
};
