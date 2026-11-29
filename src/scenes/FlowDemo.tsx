import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage} from '../components/primitives';
import {FNode, h2o2, n2f2, quad, rotU, W_CH2CL2, W_CHCL3, W_PCL5, type PP} from '../components/gB';
import {axisItem, GroupBadge, molDraw, planeItem, spinArrow, SyDefs, SyText, type SMol} from '../components/syC';
import {Tick} from '../components/syD';
import {proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 13: diagram alir dalam praktik. CH₂Cl₂ C₂v; CHCl₃ C₃v; PCl₅ D₃h; trans-N₂F₂ C₂h (i otomatis); H₂O₂ C₂;
// cis-N₂F₂ C₂v vs trans C₂h: rumus sama, grup berbeda.
const deg = Math.PI / 180;
const NX = 1260;
const NY = [240, 330, 420, 510, 600, 690];
const RES_Y = 805;
const NODES: PP[] = [
  [['linear?']],
  [['≥ 2 C'], ['n', 'sub'], [' (n ≥ 3)?']],
  [['ada C'], ['n', 'sub'], ['?']],
  [['n C'], ['2', 'sub'], [' ⊥ C'], ['n', 'sub'], ['?']],
  [['σ'], ['h', 'sub'], ['?']],
  [['n σ'], ['v', 'sub'], ['?']],
];
type Step = {node: number; yes: boolean; at: number};

export const FlowDemo: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);

  /* ---------- baris 0 ---------- */
  const intro = ramp(t, -0.2, 0.8) * (1 - ramp(t, cue(1) - 0.6, cue(1), EASE_IN_OUT));
  const lima = ramp(t, wordOf(0, 'lima') - 0.4, wordOf(0, 'lima') + 0.6);
  const chart = ramp(t, cue(1) - 0.5, cue(1) + 0.4) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));

  /* ---------- lima molekul ---------- */
  const c1 = cue(1);
  const c2 = cue(2);
  const c3 = cue(3);
  const c4 = cue(4);
  const c5 = cue(5);
  type Demo = {
    mol: SMol;
    name: PP;
    g: PP;
    a: number;
    b: number;
    steps: Step[];
    res: number;
    s: number;
    pitch: number;
    els: (cam: Cam, op: number) => (Item | null)[];
  };
  const S = (node: number, yes: boolean, at: number): Step => ({node, yes, at});
  const zAx = (cam: Cam, op: number, L = 1.6) => [axisItem(cam, {a: [0, 0, -L], b: [0, 0, L + 0.1], opacity: op, p: op, width: 4.5}), spinArrow(cam, {c: [0, 0, L - 0.15], n: [0, 0, 1], r: 0.3, ph: t * 1.4, opacity: op})];
  const demos: Demo[] = [
    {
      mol: W_CH2CL2,
      name: [['CH'], ['2', 'sub'], ['Cl'], ['2', 'sub'], ['  diklorometana']],
      g: [['C'], ['2v', 'sub']],
      a: c1,
      b: c2,
      steps: [S(0, false, wordOf(1, 'linear,')), S(1, false, wordOf(1, 'hanya')), S(2, true, wordOf(1, 'sumbu')), S(3, false, wordOf(1, 'tegak')), S(4, false, wordOf(1, 'sigma', 0)), S(5, true, wordOf(1, 'sigma', 1))],
      res: wordOf(1, 'Hasilnya'),
      s: 150,
      pitch: -0.25,
      els: (cam, op) => {
        const ax = ramp(t, wordOf(1, 'sumbu') - 0.3, wordOf(1, 'sumbu') + 0.5);
        const pl = ramp(t, wordOf(1, 'sigma', 1) - 0.3, wordOf(1, 'sigma', 1) + 0.6);
        return [
          ...zAx(cam, ax * op),
          planeItem(cam, {corners: quad([0, 0, 0.1], [1, 0, 0], [0, 0, 1], 1.7, 1.5), opacity: pl * op}),
          planeItem(cam, {corners: quad([0, 0, 0.1], [0, 1, 0], [0, 0, 1], 1.3, 1.5), opacity: pl * op}),
        ];
      },
    },
    {
      mol: W_CHCL3,
      name: [['CHCl'], ['3', 'sub'], ['  kloroform']],
      g: [['C'], ['3v', 'sub']],
      a: c2,
      b: c3,
      steps: [S(0, false, c2 + 0.4), S(1, false, c2 + 0.9), S(2, true, wordOf(2, 'Sumbu')), S(3, false, wordOf(2, 'tegak')), S(4, false, wordOf(2, 'tegak') + 0.6), S(5, true, wordOf(2, 'tegak') + 1.2)],
      res: wordOf(2, 'Hasilnya'),
      s: 140,
      pitch: -0.22,
      els: (cam, op) => {
        const ax = ramp(t, wordOf(2, 'Sumbu') - 0.3, wordOf(2, 'Sumbu') + 0.5);
        const pl = ramp(t, wordOf(2, 'sigma') - 0.3, wordOf(2, 'sigma') + 0.6);
        return [
          ...zAx(cam, ax * op),
          ...[0, 1, 2].map((k) => {
            const a = (90 + 120 * k) * deg;
            return planeItem(cam, {corners: quad([0.55 * Math.cos(a), 0.55 * Math.sin(a), 0.1], [Math.cos(a), Math.sin(a), 0], [0, 0, 1], 1.2, 1.5), opacity: pl * op * 0.8});
          }),
        ];
      },
    },
    {
      mol: W_PCL5,
      name: [['PCl'], ['5', 'sub'], ['  bipiramida segitiga']],
      g: [['D'], ['3h', 'sub']],
      a: c3,
      b: c4,
      steps: [S(0, false, wordOf(3, 'bipiramida')), S(1, false, wordOf(3, 'segitiga.')), S(2, true, wordOf(3, 'Sumbu')), S(3, true, wordOf(3, 'tegak')), S(4, true, wordOf(3, 'sigma'))],
      res: wordOf(3, 'Hasilnya'),
      s: 112,
      pitch: -0.3,
      els: (cam, op) => {
        const ax = ramp(t, wordOf(3, 'Sumbu') - 0.3, wordOf(3, 'Sumbu') + 0.5);
        const c2s = (k: number) => ramp(t, wordOf(3, 'tegak') - 0.4 + k * 0.25, wordOf(3, 'tegak') + 0.3 + k * 0.25);
        const sh = ramp(t, wordOf(3, 'sigma') - 0.4, wordOf(3, 'sigma') + 0.5);
        return [
          ...zAx(cam, ax * op, 2.4),
          ...[0, 1, 2].map((k) => {
            const a = 120 * k * deg;
            return axisItem(cam, {a: [-2.4 * Math.cos(a), -2.4 * Math.sin(a), 0], b: [2.4 * Math.cos(a), 2.4 * Math.sin(a), 0], opacity: c2s(k) * op, p: c2s(k), width: 3});
          }),
          planeItem(cam, {corners: Array.from({length: 6}, (_, i) => [2.3 * Math.cos((60 * i + 30) * deg), 2.3 * Math.sin((60 * i + 30) * deg), 0] as V3), opacity: sh * op, depthBias: 3}),
        ];
      },
    },
    {
      mol: n2f2(false),
      name: [['trans-N'], ['2', 'sub'], ['F'], ['2', 'sub']],
      g: [['C'], ['2h', 'sub']],
      a: c4,
      b: c5,
      steps: [S(0, false, c4 + 0.4), S(1, false, c4 + 1.0), S(2, true, wordOf(4, 'Sumbu')), S(3, false, wordOf(4, 'lain,')), S(4, true, wordOf(4, 'sigma'))],
      res: wordOf(4, 'Hasilnya'),
      s: 135,
      pitch: -0.5,
      els: (cam, op) => {
        const ax = ramp(t, wordOf(4, 'Sumbu') - 0.3, wordOf(4, 'Sumbu') + 0.5);
        const sh = ramp(t, wordOf(4, 'sigma') - 0.4, wordOf(4, 'sigma') + 0.5);
        return [...zAx(cam, ax * op, 1.5), planeItem(cam, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 1.9, 1.7), opacity: sh * op, depthBias: 3})];
      },
    },
    {
      mol: h2o2(),
      name: [['H'], ['2', 'sub'], ['O'], ['2', 'sub'], ['  hidrogen peroksida']],
      g: [['C'], ['2', 'sub']],
      a: c5,
      b: cue(6),
      steps: [S(0, false, c5 + 0.4), S(1, false, c5 + 1.0), S(2, true, wordOf(5, 'sumbu')), S(3, false, wordOf(5, 'dihedral,') + 0.3), S(4, false, wordOf(5, 'cermin,')), S(5, false, wordOf(5, 'cermin,') + 0.5)],
      res: wordOf(5, 'Hasilnya'),
      s: 160,
      pitch: -0.25,
      els: (cam, op) => {
        const ax = ramp(t, wordOf(5, 'sumbu') - 0.3, wordOf(5, 'sumbu') + 0.5);
        return [...zAx(cam, ax * op, 1.3)];
      },
    },
  ];
  const opOf = (d: Demo) => ramp(t, d.a - 0.4, d.a + 0.4) * (1 - ramp(t, d.b - 0.5, d.b, EASE_IN_OUT));

  /* ---------- baris 6: cis vs trans ---------- */
  const p6 = ramp(t, cue(6) - 0.2, cue(6) + 0.6);
  const cisAx = ramp(t, wordOf(6, 'bidang') - 0.4, wordOf(6, 'bidang') + 0.4);
  const cisPl = ramp(t, wordOf(6, 'sigma') - 0.4, wordOf(6, 'sigma') + 0.5);
  const cisG = ramp(t, wordOf(6, 'grupnya') - 0.2, wordOf(6, 'grupnya') + 0.6, BACK);
  const rumus = slot(t, wordOf(6, 'Rumus') - 0.3, dur + 3);
  const camCis: Cam = {cx: 520, cy: 500, s: 140, yaw: 0.35 * Math.sin(t * 0.4), pitch: -0.45, persp: 9};
  const camTr: Cam = {cx: 1400, cy: 500, s: 140, yaw: 0.35 * Math.sin(t * 0.4 + 1), pitch: -0.45, persp: 9};

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={500} y={480} r={420} color="cyan" opacity={0.06 + 0.02 * Math.sin(t * 0.8)} />

        {/* baris 0: lima molekul */}
        <g opacity={intro}>
          {demos.map((d, k) => {
            const a = ramp(t, 0.2 + k * 0.35, 0.9 + k * 0.35, BACK);
            const x = 260 + k * 350;
            const cam: Cam = {cx: x, cy: 480 + 6 * Math.sin(t + k), s: d.s * 0.62, yaw: 0.4 * t + k, pitch: d.pitch, persp: 9};
            return (
              <g key={k} opacity={a}>
                <Render3D items={molDraw(cam, d.mol, {opacity: 1, rs: 1.2})} />
                <SyText x={x} y={650} parts={d.name.filter((q) => !q[0].startsWith('  '))} size={28} color={C.muted} weight={500} />
                <Label x={x} y={700} size={34} color={C.gold} weight={700} opacity={lima}>
                  ?
                </Label>
              </g>
            );
          })}
        </g>

        {/* diagram alir mini */}
        <g opacity={chart}>
          {NY.slice(1).map((y, k) => (
            <line key={k} x1={NX} y1={NY[k] + 30} x2={NX} y2={y - 30} stroke={C.faint} strokeWidth={3} />
          ))}
          {NODES.map((parts, k) => {
            const lit = Math.max(
              0,
              ...demos.map((d) => {
                const st = d.steps.find((s) => s.node === k);
                return st ? ramp(t, st.at - 0.3, st.at + 0.3) * (1 - ramp(t, st.at + 1.2, st.at + 1.8)) * opOf(d) : 0;
              }),
            );
            return <FNode key={k} x={NX} y={NY[k]} w={330} h={62} kind="q" p={1} lit={lit} flash={lit * 0.6} lines={[{parts, size: 26}]} />;
          })}
          {demos.map((d, di) => {
            const op = opOf(d);
            if (op <= 0.001) return null;
            // penanda berjalan melewati simpul
            let y = NY[0] - 70;
            d.steps.forEach((s, j) => {
              const y0 = j === 0 ? NY[0] - 70 : NY[d.steps[j - 1].node];
              y = mix(y, NY[s.node], ramp(t, s.at - 0.5, s.at, EASE_IN_OUT)) + 0 * y0;
            });
            const resP = ramp(t, d.res - 0.3, d.res + 0.6, BACK);
            y = mix(y, RES_Y, ramp(t, d.res - 0.6, d.res, EASE_IN_OUT));
            return (
              <g key={di} opacity={op}>
                {d.steps.map((s, j) => {
                  const p = ramp(t, s.at - 0.1, s.at + 0.4);
                  return (
                    <g key={j} opacity={p}>
                      <Tick x={NX + 205} y={NY[s.node]} ok={s.yes} p={p} s={20} />
                      <Label x={NX + 236} y={NY[s.node]} size={26} anchor="start" color={s.yes ? C.mint : C.muted} weight={600}>
                        {s.yes ? 'ya' : 'tidak'}
                      </Label>
                    </g>
                  );
                })}
                <circle cx={NX - 190} cy={y} r={20 + 6 * pulse} fill={C.gold} opacity={0.25} />
                <circle cx={NX - 190} cy={y} r={10} fill={C.gold} stroke="#fff" strokeWidth={2} />
                <GroupBadge x={NX} y={RES_Y} parts={d.g} color={C.gold} p={resP} size={46} w={160} t={t} />
              </g>
            );
          })}
        </g>

        {/* molekul kiri */}
        {demos.map((d, k) => {
          const op = opOf(d);
          if (op <= 0.001) return null;
          const cam: Cam = {cx: 520, cy: 470 + 6 * Math.sin(t * 0.9), s: d.s, yaw: 0.45 + 0.28 * t, pitch: d.pitch, persp: 9};
          const items = [...d.els(cam, op), ...molDraw(cam, d.mol, {opacity: op, rs: 1.2})];
          return (
            <g key={k} opacity={op}>
              <Render3D items={items} />
              <SyText x={520} y={810} parts={d.name} size={36} color={C.ink} />
            </g>
          );
        })}
        {/* trans-N₂F₂: pusat inversi otomatis */}
        {(() => {
          const d = demos[3];
          const op = opOf(d) * ramp(t, wordOf(4, 'inversi') - 0.4, wordOf(4, 'inversi') + 0.4);
          const cam: Cam = {cx: 520, cy: 470 + 6 * Math.sin(t * 0.9), s: d.s, yaw: 0.45 + 0.28 * t, pitch: d.pitch, persp: 9};
          const o = proj([0, 0, 0], cam);
          return (
            <g opacity={op}>
              <circle cx={o.X} cy={o.Y} r={16 + 6 * pulse} fill={C.pink} opacity={0.3} />
              <circle cx={o.X} cy={o.Y} r={8} fill={C.pink} />
              <Label x={o.X + 70} y={o.Y - 130} size={30} color={C.pink} weight={600}>
                i muncul otomatis
              </Label>
            </g>
          );
        })()}
        {/* H₂O₂: tanpa cermin, tanpa i */}
        <g opacity={opOf(demos[4])}>
          <Tick x={360} y={862} ok={false} p={ramp(t, wordOf(5, 'cermin,') - 0.2, wordOf(5, 'cermin,') + 0.5)} s={22} />
          <Label x={392} y={862} size={28} color={C.muted} anchor="start" opacity={ramp(t, wordOf(5, 'cermin,') - 0.2, wordOf(5, 'cermin,') + 0.5)}>
            tanpa σ
          </Label>
          <Tick x={560} y={862} ok={false} p={ramp(t, wordOf(5, 'inversi.') - 0.2, wordOf(5, 'inversi.') + 0.5)} s={22} />
          <Label x={592} y={862} size={28} color={C.muted} anchor="start" opacity={ramp(t, wordOf(5, 'inversi.') - 0.2, wordOf(5, 'inversi.') + 0.5)}>
            tanpa i
          </Label>
        </g>

        {/* baris 6 */}
        <g opacity={p6}>
          <Render3D
            items={[
              planeItem(camCis, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 1.9, 1.6), opacity: cisPl, depthBias: 3}),
              planeItem(camCis, {corners: quad([0, 0, 0], [0, 1, 0], [0, 0, 1], 1.6, 1.2), opacity: cisPl}),
              axisItem(camCis, {a: [0, -1.8, 0], b: [0, 1.9, 0], opacity: cisAx, p: cisAx, width: 4.5}),
              ...molDraw(camCis, n2f2(true), {opacity: 1, rs: 1.2, tf: (v) => rotU(v, [0, 1, 0], Math.PI * ramp(t, wordOf(6, 'bidang') + 0.2, wordOf(6, 'bidang') + 1.8, EASE_IN_OUT))}),
            ]}
          />
          <SyText x={520} y={700} parts={[['cis-N'], ['2', 'sub'], ['F'], ['2', 'sub']]} size={38} color={C.ink} />
          <GroupBadge x={520} y={780} parts={[['C'], ['2v', 'sub']]} color={C.gold} p={cisG} size={46} w={160} t={t} />
          <Render3D
            items={[
              planeItem(camTr, {corners: quad([0, 0, 0], [1, 0, 0], [0, 1, 0], 1.9, 1.6), opacity: 0.8, depthBias: 3}),
              axisItem(camTr, {a: [0, 0, -1.5], b: [0, 0, 1.6], opacity: 1, width: 4.5}),
              ...molDraw(camTr, n2f2(false), {opacity: 1, rs: 1.2}),
            ]}
          />
          <SyText x={1400} y={700} parts={[['trans-N'], ['2', 'sub'], ['F'], ['2', 'sub']]} size={38} color={C.ink} />
          <GroupBadge x={1400} y={780} parts={[['C'], ['2h', 'sub']]} color={C.gold} p={1} size={46} w={160} t={t} />
          <SyText x={camCis.cx + 30} y={camCis.cy - 165} parts={[['C'], ['2', 'sub'], [' di bidang']]} size={30} color={C.gold} anchor="start" opacity={cisAx} />
          <SyText x={camTr.cx + 30} y={camTr.cy - 165} parts={[['C'], ['2', 'sub'], [' ⊥ bidang']]} size={30} color={C.gold} anchor="start" />
        </g>
      </Stage>

      <Formula x={960} y={215} p={rumus * p6} accent={C.gold} size={56}>
        rumus sama, <span style={{color: C.gold}}>grup berbeda</span>
      </Formula>
    </AbsoluteFill>
  );
};

void interpolateColors;
