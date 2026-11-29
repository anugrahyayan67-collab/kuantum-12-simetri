import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub} from '../components/primitives';
import {CO_EN3, CUBE_H, quad, rotU, square, W_ALLENE, W_BF3, W_CH4, W_CO2, W_ETHANE, W_HCL, type PP} from '../components/gB';
import {axisItem, BENZENE, c60Items, GroupBadge, molDraw, planeItem, SF6, spinArrow, SyDefs, SyText} from '../components/syC';
import {mul, norm, proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 11: keluarga D (Cₙ + n C₂ ⊥): D₃ [Co(en)₃]³⁺; D_nh BF₃ D₃h, [PtCl₄]²⁻ D₄h, benzena D₆h; D_nd alena D₂d, etana bersilang D₃d;
// linear CO₂ D∞h, HCl C∞v; grup tinggi T_d (24) CH₄, O_h (48) SF₆, I_h (120) C₆₀.
const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;
const deg = Math.PI / 180;
const MY = 500;

export const Gallery: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  const sec = (a: number, b: number) => ramp(t, a - 0.4, a + 0.4) * (1 - ramp(t, b - 0.5, b, EASE_IN_OUT));

  /* ---------- baris 0–1: D₃ [Co(en)₃]³⁺ ---------- */
  const sA = sec(-0.2, cue(2));
  const mainAx = ramp(t, wordOf(0, 'utama') - 0.3, wordOf(0, 'utama') + 0.5);
  const tTeg = wordOf(0, 'tegak');
  const perp = (k: number) => ramp(t, tTeg - 0.5 + k * 0.25, tTeg + 0.2 + k * 0.25);
  const nameCo = ramp(t, wordOf(1, 'Kompleks') - 0.3, wordOf(1, 'Kompleks') + 0.5);
  const badgeD3 = ramp(t, wordOf(1, 'tiga.') - 0.2, wordOf(1, 'tiga.') + 0.6, BACK);
  const noMir = ramp(t, wordOf(1, 'tanpa') - 0.3, wordOf(1, 'tanpa') + 0.5);
  const r3 = ramp(t, wordOf(1, 'hanya') - 0.1, wordOf(1, 'hanya') + 1.5, EASE_IN_OUT);
  const r2 = ramp(t, wordOf(1, 'contohnya,') - 0.1, wordOf(1, 'contohnya,') + 1.6, EASE_IN_OUT);
  const camA: Cam = {cx: 620, cy: MY - 10, s: 118, yaw: 0.35 + 0.12 * Math.sin(t * 0.35), pitch: -0.32, persp: 10};
  const c2ax: V3 = [Math.cos(30 * deg), Math.sin(30 * deg), 0];
  const tfA = (v: V3) => rotU(rotU(v, [0, 0, 1], (2 * Math.PI) / 3 * r3), c2ax, Math.PI * r2);
  const aItems: (Item | null)[] = [
    axisItem(camA, {a: [0, 0, -2.0], b: [0, 0, 2.2], opacity: mainAx * sA, p: mainAx, width: 5}),
    spinArrow(camA, {c: [0, 0, 1.85], n: [0, 0, 1], r: 0.42, ph: t * 1.3, opacity: mainAx * sA}),
    ...[0, 1, 2].map((k) => {
      const a = (120 * k + 30) * deg;
      const d: V3 = [Math.cos(a), Math.sin(a), 0];
      return axisItem(camA, {a: mul(d, -2.6), b: mul(d, 2.6), opacity: perp(k) * sA, p: perp(k), width: k === 0 ? 4 : 3});
    }),
    ...molDraw(camA, CO_EN3, {tf: tfA, opacity: sA, rs: 1.25}),
  ];
  const cardA = slot(t, wordOf(0, 'Cirinya:') - 0.3, cue(1) + 0.3);
  const cardB = slot(t, cue(1) + 0.3, cue(2));

  /* ---------- baris 2: D_nh ---------- */
  const sB = sec(cue(2), cue(3));
  const nh = [
    {m: W_BF3, x: 420, s: 120, w: 'Boron', g: [['D'], ['3h', 'sub']] as PP, name: [['BF'], ['3', 'sub']] as PP, ring: false, n: 3},
    {m: square('Pt', 'Cl', 1.4), x: 960, s: 115, w: 'tetrakloroplatinat', g: [['D'], ['4h', 'sub']] as PP, name: [['[PtCl'], ['4', 'sub'], [']'], ['2−', 'sup']] as PP, ring: false, n: 4},
    {m: BENZENE, x: 1500, s: 62, w: 'benzena', g: [['D'], ['6h', 'sub']] as PP, name: [['C'], ['6', 'sub'], ['H'], ['6', 'sub']] as PP, ring: true, n: 6},
  ];
  const sigH = ramp(t, wordOf(2, 'sigma') - 0.3, wordOf(2, 'sigma') + 0.5);
  const cardC = slot(t, cue(2) + 0.1, cue(3));

  /* ---------- baris 3: D_nd ---------- */
  const sC = sec(cue(3), cue(4));
  const sigD = ramp(t, wordOf(3, 'sigma') - 0.3, wordOf(3, 'sigma') + 0.6);
  const tAl = wordOf(3, 'Alena');
  const tEt = wordOf(3, 'etana');
  const camAl: Cam = {cx: 560, cy: MY, s: 120, yaw: -0.55 + 0.25 * Math.sin(t * 0.4), pitch: -0.3, persp: 10};
  const camEt: Cam = {cx: 1360, cy: MY, s: 120, yaw: 0.3 * t, pitch: -0.18, persp: 10};
  const cardD = slot(t, cue(3) + 0.1, cue(4));

  /* ---------- baris 4: linear ---------- */
  const sD = sec(cue(4), cue(5));
  const tCO2 = wordOf(4, 'dioksida,');
  const tHCl = wordOf(4, 'Tanpa');
  const iP = ramp(t, wordOf(4, 'pusat', 0) - 0.3, wordOf(4, 'pusat', 0) + 0.5);
  const camCO: Cam = {cx: 560, cy: MY, s: 130, yaw: 0.2 * Math.sin(t * 0.5), pitch: -0.15, persp: 10};
  const camHC: Cam = {cx: 1360, cy: MY, s: 140, yaw: 0.2 * Math.sin(t * 0.5 + 1), pitch: -0.15, persp: 10};
  const spinL = t * 1.6;
  const cardE = slot(t, cue(4) + 0.1, cue(5));

  /* ---------- baris 5–6: grup tinggi ---------- */
  const sE = ramp(t, cue(5) - 0.4, cue(5) + 0.4);
  const tLeb = wordOf(5, 'lebih', 0);
  const c3s = (k: number) => ramp(t, tLeb - 0.3 + k * 0.3, tLeb + 0.4 + k * 0.3);
  const toRow = ramp(t, cue(6) - 0.4, cue(6) + 0.8, EASE_IN_OUT);
  const tTd = wordOf(6, 'tetrahedron');
  const tOh = wordOf(6, 'oktahedron');
  const tIh = wordOf(6, 'ikosahedron');
  const hTd = ramp(t, wordOf(6, 'empat:') - 0.3, wordOf(6, 'empat:') + 0.5, BACK);
  const hOh = ramp(t, wordOf(6, 'delapan:') - 0.3, wordOf(6, 'delapan:') + 0.5, BACK);
  const hIh = ramp(t, wordOf(6, 'seratus') - 0.3, wordOf(6, 'seratus') + 0.8, BACK);
  const cardF = slot(t, cue(5) + 0.1, cue(6) + 0.2);
  const camT: Cam = {cx: mix(960, 420, toRow), cy: MY, s: mix(190, 125, toRow), yaw: 0.35 * t, pitch: -0.3, persp: 10};
  const camO: Cam = {cx: 960, cy: MY, s: 82, yaw: 0.3 * t + 0.4, pitch: -0.35, persp: 10};
  const camI: Cam = {cx: 1500, cy: MY, s: 30, yaw: 0.25 * t, pitch: -0.4, persp: 10};

  const badgeRow = (x: number, p: number, g: PP, name: PP, op: number, nameP = 1) => (
    <g opacity={op}>
      <SyText x={x} y={MY + 190} parts={name} size={34} color={C.muted} opacity={nameP} />
      <GroupBadge x={x} y={MY + 268} parts={g} color={C.gold} p={p} size={44} w={150} t={t} />
    </g>
  );

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={960} y={MY} r={720} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 0.6)} />

        {/* ===== D₃ ===== */}
        <g opacity={sA}>
          <Glow x={camA.cx} y={camA.cy} r={360} color="violet" opacity={0.08} />
          <Render3D items={aItems} />
          <SyText x={camA.cx + 40} y={camA.cy - 290} parts={[['C'], ['3', 'sub'], [' utama']]} size={34} color={C.gold} anchor="start" opacity={mainAx} font="serif" italic />
          <SyText x={camA.cx + 290} y={camA.cy + 120} parts={[['3 C'], ['2', 'sub'], [' ⊥']]} size={34} color={C.gold} opacity={perp(2)} />
          <g opacity={nameCo}>
            <SyText x={camA.cx} y={MY + 300} parts={[['[Co(en)'], ['3', 'sub'], [']'], ['3+', 'sup']]} size={38} color={C.ink} />
            <Label x={camA.cx} y={MY + 345} size={26} color={C.muted}>
              en = etilenadiamina (skema baling-baling)
            </Label>
          </g>
        </g>

        {/* ===== D_nh ===== */}
        <g opacity={sB}>
          {nh.map((q, k) => {
            const a = ramp(t, wordOf(2, q.w) - 0.5, wordOf(2, q.w) + 0.3, BACK);
            const cam: Cam = {cx: q.x, cy: MY - 20, s: q.s, yaw: 0.3 * t + k, pitch: -0.62, persp: 10};
            const R = q.ring ? 3.0 : q.n === 4 ? 2.1 : 1.9;
            const items: (Item | null)[] = [
              planeItem(cam, {corners: Array.from({length: 4}, (_, i) => [R * Math.cos((i * 90 + 45) * deg), R * Math.sin((i * 90 + 45) * deg), 0] as V3), opacity: sigH * a, depthBias: 3}),
              axisItem(cam, {a: [0, 0, -1.7 * (q.ring ? 1.4 : 1)], b: [0, 0, 1.8 * (q.ring ? 1.4 : 1)], opacity: a * 0.9, width: 4}),
              ...molDraw(cam, q.m, {opacity: a, rs: q.ring ? 1.25 : 1.2}),
            ];
            return (
              <g key={k}>
                <Render3D items={items} />
                {badgeRow(q.x, ramp(t, wordOf(2, q.w) + 0.3, wordOf(2, q.w) + 1.0, BACK), q.g, q.name, a)}
              </g>
            );
          })}
          <SyText x={nh[0].x - 150} y={MY + 80} parts={[['σ'], ['h', 'sub']]} size={36} color={C.cyan} font="serif" italic opacity={sigH} />
        </g>

        {/* ===== D_nd ===== */}
        <g opacity={sC}>
          <Render3D
            items={[
              planeItem(camAl, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 2.3, 1.2), opacity: sigD * ramp(t, tAl - 0.4, tAl + 0.3)}),
              planeItem(camAl, {corners: quad([0, 0, 0], [1, 0, 0], [0, 0, 1], 2.3, 1.2), opacity: sigD * ramp(t, tAl - 0.4, tAl + 0.3)}),
              axisItem(camAl, {a: [-2.9, 0, 0], b: [2.9, 0, 0], opacity: ramp(t, tAl - 0.4, tAl + 0.3), width: 4}),
              ...[1, -1].map((s) => axisItem(camAl, {a: [0, -1.4, -1.4 * s], b: [0, 1.4, 1.4 * s], opacity: 0.8 * ramp(t, tAl + 0.2, tAl + 0.9), width: 3})),
              ...molDraw(camAl, W_ALLENE, {opacity: ramp(t, tAl - 0.5, tAl + 0.3), rs: 1.25}),
            ]}
          />
          {badgeRow(560, ramp(t, wordOf(3, 'dua') - 0.2, wordOf(3, 'dua') + 0.6, BACK), [['D'], ['2d', 'sub']], [['alena  H'], ['2', 'sub'], ['C=C=CH'], ['2', 'sub']], ramp(t, tAl - 0.5, tAl + 0.3))}
          <Render3D
            items={[
              ...[0, 1, 2].map((k) => {
                const a = (k * 120 + 30) * deg;
                return planeItem(camEt, {corners: quad([0, 0, 0], [Math.cos(a), Math.sin(a), 0], [0, 0, 1], 1.5, 1.7), opacity: sigD * 0.7 * ramp(t, tEt - 0.4, tEt + 0.4)});
              }),
              axisItem(camEt, {a: [0, 0, -2.2], b: [0, 0, 2.3], opacity: ramp(t, tEt - 0.4, tEt + 0.3), width: 4}),
              spinArrow(camEt, {c: [0, 0, 2.0], n: [0, 0, 1], r: 0.35, ph: t * 1.3, opacity: ramp(t, tEt - 0.4, tEt + 0.3)}),
              ...molDraw(camEt, W_ETHANE, {opacity: ramp(t, tEt - 0.5, tEt + 0.3), rs: 1.25}),
            ]}
          />
          {badgeRow(1360, ramp(t, wordOf(3, 'tiga') - 0.2, wordOf(3, 'tiga') + 0.6, BACK), [['D'], ['3d', 'sub']], [['etana bersilang']], ramp(t, tEt - 0.5, tEt + 0.3))}
          <SyText x={camAl.cx + 260} y={MY - 170} parts={[['σ'], ['d', 'sub']]} size={36} color={C.cyan} font="serif" italic opacity={sigD} />
        </g>

        {/* ===== linear ===== */}
        <g opacity={sD}>
          {(
            [
              [camCO, W_CO2, tCO2, 1.9],
              [camHC, W_HCL, tHCl, 1.7],
            ] as const
          ).map(([cam, m, tt, L], k) => {
            const a = ramp(t, tt - 0.6, tt + 0.2);
            const items: (Item | null)[] = [
              axisItem(cam, {a: [0, 0, -L], b: [0, 0, L], opacity: a, width: 4}),
              ...[0, 1, 2].map((j) => spinArrow(cam, {c: [0, 0, L - 0.25 - j * 0.0], n: [0, 0, 1], r: 0.3, ph: spinL + (j * 2 * Math.PI) / 3, sweep: 0.9 * Math.PI, opacity: a * (j === 0 ? 1 : 0)})),
              ...molDraw(cam, m, {opacity: a, rs: 1.3, tf: (v) => rotU(v, [0, 0, 1], spinL)}),
            ];
            return <Render3D key={k} items={items} />;
          })}
          <g opacity={iP * ramp(t, tCO2 - 0.6, tCO2 + 0.2)}>
            <circle cx={proj([0, 0, 0], camCO).X} cy={proj([0, 0, 0], camCO).Y} r={16 + 6 * pulse} fill={C.pink} opacity={0.3} />
            <circle cx={proj([0, 0, 0], camCO).X} cy={proj([0, 0, 0], camCO).Y} r={8} fill={C.pink} />
            <Label x={proj([0, 0, 0], camCO).X + 110} y={proj([0, 0, 0], camCO).Y + 4} size={32} color={C.pink} font="serif" italic>
              i
            </Label>
          </g>
          <SyText x={camCO.cx - 120} y={MY - 200} parts={[['C'], ['∞', 'sub']]} size={36} color={C.gold} font="serif" italic opacity={ramp(t, tCO2 - 0.6, tCO2 + 0.2)} />
          {badgeRow(560, ramp(t, wordOf(4, 'hingga', 0) - 0.2, wordOf(4, 'hingga', 0) + 0.6, BACK), [['D'], ['∞h', 'sub']], [['CO'], ['2', 'sub']], ramp(t, tCO2 - 0.6, tCO2 + 0.2))}
          {badgeRow(1360, ramp(t, wordOf(4, 'hingga', 1) - 0.2, wordOf(4, 'hingga', 1) + 0.6, BACK), [['C'], ['∞v', 'sub']], [['HCl · tanpa '], ['i']], ramp(t, tHCl - 0.6, tHCl + 0.2))}
        </g>

        {/* ===== grup tinggi ===== */}
        <g opacity={sE}>
          <Glow x={camT.cx} y={MY} r={260} color="mint" opacity={0.1} />
          <Render3D
            items={[
              ...CUBE_H.map((h, k) => axisItem(camT, {a: mul(norm(h), -1.25), b: mul(norm(h), 1.7), opacity: c3s(k) * (1 - 0.5 * toRow), p: c3s(k), width: 3.5})),
              ...molDraw(camT, W_CH4, {opacity: 1, rs: 1.2}),
            ]}
          />
          <SyText x={camT.cx + 200} y={MY - 170} parts={[['4 C'], ['3', 'sub']]} size={36} color={C.gold} opacity={c3s(3) * (1 - toRow)} />
          {badgeRow(420, ramp(t, tTd - 0.3, tTd + 0.5, BACK), [['T'], ['d', 'sub']], [['CH'], ['4', 'sub']], toRow)}
          <g opacity={ramp(t, tOh - 0.5, tOh + 0.3)}>
            <Glow x={960} y={MY} r={260} color="mint" opacity={0.1} />
            <Render3D items={molDraw(camO, SF6, {opacity: 1, rs: 1.15})} />
            {badgeRow(960, ramp(t, tOh - 0.2, tOh + 0.5, BACK), [['O'], ['h', 'sub']], [['SF'], ['6', 'sub']], 1)}
          </g>
          <g opacity={ramp(t, tIh - 0.5, tIh + 0.3)}>
            <Glow x={1500} y={MY} r={260} color="mint" opacity={0.1} />
            <Render3D items={c60Items(camI, {opacity: 1})} />
            {badgeRow(1500, ramp(t, tIh - 0.2, tIh + 0.5, BACK), [['I'], ['h', 'sub']], [['C'], ['60', 'sub']], 1)}
          </g>
        </g>
      </Stage>

      {/* ===== kartu ===== */}
      <Formula x={1400} y={300} p={cardA} accent={C.gold} size={56} caption="selain sumbu utama ada n sumbu C₂ tegak lurus">
        keluarga <span style={{color: C.gold}}>{it('D')}</span>
      </Formula>
      <Formula x={1400} y={300} p={cardB} accent={C.gold} size={58} caption="hanya sumbu-sumbu putar">
        <span style={{color: C.gold}}>
          {it('D')}
          <Sub>
            <i>n</i>
          </Sub>
        </span>
      </Formula>
      <div style={{position: 'absolute', left: 1400, top: 470, transform: 'translate(-50%,-50%)', opacity: cardB * noMir, fontSize: 34, color: C.red, fontFamily: FONT.sans, whiteSpace: 'nowrap'}}>
        tanpa bidang cermin
      </div>
      <div style={{position: 'absolute', left: 1400, top: 600, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * badgeD3})`, opacity: Math.min(1, badgeD3 * 1.5) * sA, fontSize: 88, color: C.gold, fontFamily: FONT.serif, fontStyle: 'italic', whiteSpace: 'nowrap', padding: '6px 40px', border: `4px solid ${C.gold}`, borderRadius: 999, background: 'rgba(10,14,30,0.9)', boxShadow: `0 0 ${30 + 14 * pulse}px ${C.gold}55`}}>
        D<Sub>3</Sub>
      </div>
      <Formula x={960} y={225} p={cardC} accent={C.cyan} size={56}>
        <span style={{color: C.gold}}>
          {it('D')}
          <Sub>
            <i>n</i>h
          </Sub>
        </span>{' '}
        = {it('D')}
        <Sub>
          <i>n</i>
        </Sub>{' '}
        + <span style={{color: C.cyan}}>σ<Sub>h</Sub></span>
      </Formula>
      <Formula x={960} y={225} p={cardD} accent={C.cyan} size={56}>
        <span style={{color: C.gold}}>
          {it('D')}
          <Sub>
            <i>n</i>d
          </Sub>
        </span>{' '}
        = {it('D')}
        <Sub>
          <i>n</i>
        </Sub>{' '}
        + <i>n</i> <span style={{color: C.cyan}}>σ<Sub>d</Sub></span>
      </Formula>
      <Formula x={960} y={225} p={cardE} accent={C.gold} size={56}>
        molekul linear: sumbu <span style={{color: C.gold}}>{it('C')}<Sub>∞</Sub></span>
      </Formula>
      <Formula x={960} y={225} p={cardF} accent={C.mint} size={52} caption="lebih dari satu sumbu berorde ≥ 3">
        grup berderajat tinggi
      </Formula>
      {[
        {x: 420, p: hTd, v: '24'},
        {x: 960, p: hOh, v: '48'},
        {x: 1500, p: hIh, v: '120'},
      ].map((q, k) =>
        q.p > 0.001 ? (
          <div
            key={k}
            style={{position: 'absolute', left: q.x, top: 250, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * q.p})`, opacity: Math.min(1, q.p * 1.5), fontSize: 52, fontFamily: FONT.serif, color: C.ink, whiteSpace: 'nowrap'}}
          >
            <span style={{color: C.gold}}>{it('h')}</span> = {q.v}
          </div>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
