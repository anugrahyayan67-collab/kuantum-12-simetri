import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, win} from '../anim';
import {Card, Glow, Stage, Sub} from '../components/primitives';
import {numTag} from '../components/syA';
import {CHFCLBR, Mark, SyDefs, axisB, invLines, invPoint, molB, molPos, planeB, reflect, type SMol} from '../components/syB';
import {GroupBadge, SyText, spinArrow} from '../components/syC';
import {Render3D, VbDefs, add, mul, proj, rotZ, type Cam, type Item, type V3} from '../components/vbC';
import {GFDefs, Hand, gMol, type GAtom} from '../components/gF';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 43: kiral ⇔ tanpa Sₙ (σ = S₁, i = S₂). Tangan kiri/kanan; CHFClBr & bayangannya; operasi tak wajar = bayangan cermin;
// grup kiral C₁, Cₙ, Dₙ; kesalahan umum: metana terdistorsi (S₄, akiral) & alena ClHC=C=CHCl (kiral tanpa C asimetris);
// [Co(en)₃]³⁺ D₃ = baling-baling kiri vs kanan.

const I: React.FC<{children: React.ReactNode; c?: string}> = ({children, c}) => <span style={{fontFamily: FONT.serif, fontStyle: 'italic', color: c}}>{children}</span>;

/** CH₂ClBr (akiral): bidang cermin memuat C, Cl, Br dan menukar kedua H. */
const CH2CLBR: SMol = (() => {
  const base = CHFCLBR;
  return {atoms: [base.atoms[0], base.atoms[1], {el: 'H', pos: mul(base.atoms[2].pos, 1.0 / 1.2)}, base.atoms[3], base.atoms[4]].map((a) => ({...a})), bonds: base.bonds};
})();

/* metana terdistorsi (D₂d, sumbu S₄ = z): H di (±a, 0, c) dan (0, ±a, −c) */
const MA = 0.95;
const MC = 0.5;
const DCH4: GAtom[] = [
  {el: 'C', pos: [0, 0, 0], r: 0.36},
  {el: 'H', pos: [MA, 0, MC], r: 0.26},
  {el: 'H', pos: [-MA, 0, MC], r: 0.26},
  {el: 'H', pos: [0, MA, -MC], r: 0.26},
  {el: 'H', pos: [0, -MA, -MC], r: 0.26},
];
const DCH4_B: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
];

/* alena ClHC=C=CHCl: C=C=C pada sumbu x, substituen ujung kiri di bidang xz, ujung kanan di bidang xy */
const c60d = Math.PI / 3;
const ALLENE: GAtom[] = [
  {el: 'C', pos: [-1.31, 0, 0], r: 0.34},
  {el: 'C', pos: [0, 0, 0], r: 0.34},
  {el: 'C', pos: [1.31, 0, 0], r: 0.34},
  {el: 'H', pos: [-1.31 - 1.0 * Math.cos(c60d), 0, 1.0 * Math.sin(c60d)], r: 0.24},
  {el: 'Cl', pos: [-1.31 - 1.45 * Math.cos(c60d), 0, -1.45 * Math.sin(c60d)], r: 0.4, label: 'Cl'},
  {el: 'H', pos: [1.31 + 1.0 * Math.cos(c60d), 1.0 * Math.sin(c60d), 0], r: 0.24},
  {el: 'Cl', pos: [1.31 + 1.45 * Math.cos(c60d), -1.45 * Math.sin(c60d), 0], r: 0.4, label: 'Cl'},
];
const ALLENE_B: [number, number, number?][] = [
  [0, 1, 2],
  [1, 2, 2],
  [0, 3],
  [0, 4],
  [2, 5],
  [2, 6],
];

/* [Co(en)₃]³⁺: N atas (z+) pada 0°,120°,240°; N bawah pada 60°,180°,300°. Δ: atas θ ↔ bawah θ+60°; Λ: bayangan cermin */
const NR = 1.25;
const NZ = 0.9;
const nPos = (deg: number, up: boolean): V3 => [NR * Math.cos((deg * Math.PI) / 180), NR * Math.sin((deg * Math.PI) / 180), up ? NZ : -NZ];

export const Chiral: React.FC = () => {
  const {t, cue, word, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  /* ---------------- baris 0: tangan ---------------- */
  const hIn = ramp(t, -0.2, 1.0) * (1 - ramp(t, cue(1) - 0.6, cue(1) + 0.1, EASE_IN_OUT));
  const title = ramp(t, wordOf(0, 'kiralitas') - 0.3, wordOf(0, 'kiralitas') + 0.6);
  const tD = wordOf(0, 'ditumpuk');
  const slide = ramp(t, tD - 0.3, tD + 1.4, EASE_IN_OUT) * (1 - ramp(t, word(0, 18) - 0.2, word(0, 18) + 1.0, EASE_IN_OUT));
  const miss = win(t, tD + 1.1, word(0, 18) - 0.3, 0.4, 0.4);
  const lblL = ramp(t, word(0, 18) - 0.2, word(0, 18) + 0.4);
  const lblR = ramp(t, word(0, 21) - 0.2, word(0, 21) + 0.4);
  const mirr = ramp(t, wordOf(0, 'bayangan') - 0.3, wordOf(0, 'bayangan') + 0.5);

  /* ---------------- baris 1–2: CHFClBr ---------------- */
  const molIn = ramp(t, cue(1) - 0.3, cue(1) + 0.8) * (1 - ramp(t, cue(4) - 0.6, cue(4) + 0.1, EASE_IN_OUT));
  const yaw = 0.35 * t;
  const view = (v: V3) => rotZ(v, yaw);
  const camM: Cam = {cx: 600, cy: 480, s: 150, yaw: 0.32, pitch: -0.24};
  const cO: V3 = [0, 0, 0];
  const sProbe1 = win(t, wordOf(1, 'putaran') - 0.2, cue(2) - 0.4, 0.4, 0.5);
  const tSig = word(2, 18);
  const tInv = word(2, 22);
  const tSn = word(2, 28);
  const aS = win(t, tSig - 0.2, tSig + 1.6, 0.4, 0.5);
  const aI = win(t, tInv - 0.2, tInv + 1.6, 0.4, 0.5);
  const aN = win(t, tSn - 0.2, tSn + 2.0, 0.4, 0.5);
  const mainCard = ramp(t, wordOf(1, 'kiral') - 0.3, wordOf(1, 'kiral') + 0.5) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const condP = ramp(t, wordOf(1, 'putaran') - 0.3, wordOf(1, 'putaran') + 0.5);
  const rowsIn = ramp(t, cue(2) - 0.2, cue(2) + 0.6) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const s1 = ramp(t, word(2, 4) - 0.2, word(2, 5) + 0.3);
  const s2 = ramp(t, word(2, 10) - 0.2, word(2, 11) + 0.3);

  /* ---------------- baris 3: operasi tak wajar → bayangan cermin ---------------- */
  const p3 = ramp(t, cue(3) - 0.3, cue(3) + 0.8) * (1 - ramp(t, cue(4) - 0.6, cue(4) + 0.1, EASE_IN_OUT));
  const tMorph = wordOf(3, 'mengubah');
  const morph = ramp(t, tMorph - 0.2, tMorph + 2.0, EASE_IN_OUT);
  const tSec = word(3, 9);
  const swap = ramp(t, tSec - 0.6, tSec + 0.2, EASE_IN_OUT);
  const morph2 = ramp(t, wordOf(3, 'simetri') - 0.2, wordOf(3, 'simetri') + 1.8, EASE_IN_OUT);
  const neq = ramp(t, wordOf(3, 'cerminnya') - 0.1, wordOf(3, 'cerminnya') + 0.6) * (1 - swap);
  const eq = ramp(t, wordOf(3, 'dibedakan') - 0.2, wordOf(3, 'dibedakan') + 0.5);
  const molFade = 1 - ramp(t, cue(3) - 0.6, cue(3) + 0.0, EASE_IN_OUT);
  const camL: Cam = {cx: 560, cy: 470, s: 135, yaw: 0.32, pitch: -0.24};
  const yaw3 = 0.3 * Math.sin(0.4 * t);
  const v3 = (v: V3) => rotZ(v, yaw3 + 0.5);
  // bayangan bergerak dari kiri menembus cermin ke kanan (posisi layar diinterpolasi)
  const camMid = (p: number): Cam => ({cx: mix(560, 1360, p), cy: 470, s: 135, yaw: mix(0.32, -0.32, p), pitch: -0.24});
  const morphMol = (m: SMol, p: number): Item[] =>
    molB(camMid(p), m, {view: (v) => {
      const q = v3(v);
      return [mix(q[0], -q[0], p), q[1], q[2]];
    }});

  /* ---------------- baris 4: grup kiral ---------------- */
  const g4 = ramp(t, cue(4) - 0.2, cue(4) + 0.7) * (1 - ramp(t, cue(5) - 0.6, cue(5) + 0.1, EASE_IN_OUT));
  const kir = ramp(t, word(4, 3) - 0.3, word(4, 3) + 0.5);
  const others = ramp(t, wordOf(4, 'lain') - 0.3, wordOf(4, 'lain') + 0.6);

  /* ---------------- baris 5: kesalahan umum ---------------- */
  const g5 = ramp(t, cue(5) - 0.2, cue(5) + 0.7) * (1 - ramp(t, cue(6) - 0.6, cue(6) + 0.1, EASE_IN_OUT));
  const stamp = ramp(t, cue(5) - 0.1, cue(5) + 0.6, BACK);
  const metIn = ramp(t, wordOf(5, 'Metana') - 0.4, wordOf(5, 'Metana') + 0.5);
  const tS4 = wordOf(5, 'empatnya');
  const s4p = ramp(t, tS4 - 0.4, tS4 + 2.4, EASE_IN_OUT);
  const s4vis = ramp(t, wordOf(5, 'sumbu') - 0.3, wordOf(5, 'sumbu') + 0.4);
  const alIn = ramp(t, wordOf(5, 'alena') - 0.4, wordOf(5, 'alena') + 0.6);
  const alChiral = ramp(t, wordOf(5, 'kiral', 1) - 0.2, wordOf(5, 'kiral', 1) + 0.6);
  const camD: Cam = {cx: 470, cy: 500, s: 150, yaw: 0.55 + 0.15 * Math.sin(t * 0.5), pitch: -0.3, persp: 9};
  // S₄: putar 90° (paruh pertama) lalu pantul z → −z (paruh kedua)
  const rotP = ramp(s4p, 0, 0.5);
  const refP = ramp(s4p, 0.5, 1);
  const s4tf = (v: V3): V3 => {
    const r = rotZ(v, (Math.PI / 2) * rotP);
    return [r[0], r[1], mix(r[2], -r[2], refP)];
  };
  const yawA = 0.4 * t;
  const camA1: Cam = {cx: 1200, cy: 500, s: 92, yaw: 0.5 + yawA, pitch: -0.35, persp: 9};
  const camA2: Cam = {cx: 1640, cy: 500, s: 92, yaw: -(0.5 + yawA), pitch: -0.35, persp: 9};

  /* ---------------- baris 6: [Co(en)₃]³⁺ ---------------- */
  const g6 = ramp(t, cue(6) - 0.2, cue(6) + 0.9);
  const prop = ramp(t, wordOf(6, 'baling-baling') - 0.3, wordOf(6, 'baling-baling') + 0.6);
  const yawC = 0.45 * t;
  const camC1: Cam = {cx: 600, cy: 470, s: 120, yaw: yawC, pitch: -0.75, persp: 9};
  const camC2: Cam = {cx: 1320, cy: 470, s: 120, yaw: -yawC, pitch: -0.75, persp: 9};
  const coEn = (cam: Cam, mirror: boolean, op: number): Item[] => {
    if (op <= 0.005) return [];
    const M = (v: V3): V3 => (mirror ? [-v[0], v[1], v[2]] : v);
    const items: (Item | null)[] = [];
    const ups = [0, 120, 240].map((d) => M(nPos(d, true)));
    const dns = [60, 180, 300].map((d) => M(nPos(d, false)));
    const atoms: GAtom[] = [{el: 'Co', pos: [0, 0, 0], r: 0.42, label: 'Co'}, ...ups.map((p) => ({el: 'N', pos: p, r: 0.27})), ...dns.map((p) => ({el: 'N', pos: p, r: 0.27}))];
    items.push(...gMol(cam, atoms, [1, 2, 3, 4, 5, 6].map((k) => [0, k] as [number, number]), {opacity: op, bw: 0.09}));
    // cincin kelat: atas k ↔ bawah k (θ+60°), melengkung ke luar
    for (let k = 0; k < 3; k++) {
      const A = ups[k];
      const B = dns[k];
      const mid = mul(add(A, B), 0.5);
      const bulge = mul(mid, 1.75);
      const N = 18;
      const pts = Array.from({length: N + 1}, (_, i) => {
        const u = i / N;
        const q = add(add(mul(A, (1 - u) * (1 - u)), mul(bulge, 2 * u * (1 - u))), mul(B, u * u));
        return proj(q, cam);
      });
      const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q.X.toFixed(1)},${q.Y.toFixed(1)}`).join(' ');
      const dep = proj(bulge, cam).depth;
      items.push({
        depth: dep + 0.1,
        el: (
          <g opacity={op}>
            <path d={d} fill="none" stroke="#05070e" strokeWidth={22} strokeLinecap="round" opacity={0.6} />
            <path d={d} fill="none" stroke={C.mint} strokeWidth={15} strokeLinecap="round" opacity={dep > 0 ? 0.55 : 0.95} />
            <path d={d} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25} />
          </g>
        ),
      });
    }
    items.push(spinArrow(cam, {c: [0, 0, 1.55], n: [0, 0, mirror ? -1 : 1], r: 0.8, ph: 0, color: C.gold, opacity: op * prop, sweep: 1.4 * Math.PI}));
    return items.filter((x): x is Item => !!x);
  };

  /* ---------------- render item 3D ---------------- */
  const mItems: Item[] = [];
  if (molIn * molFade > 0.005) {
    const op = molIn * molFade;
    const oriP = molPos(CHFCLBR, {view, center: cO});
    mItems.push(
      ...molB(camM, CHFCLBR, {view, center: cO, opacity: op, tint: (i) => (i >= 2 ? [C.red, Math.max(aS * (i === 3 || i === 4 ? 1 : 0), aI, aN)] : null)}),
      ...planeB(camM, {center: cO, u: view([0, 1, 0]), v: [0, 0, 1], a: 1.5, b: 1.3, opacity: aS * op, p: aS, color: C.cyan}),
      ...molB(camM, CHFCLBR, {view: (v) => reflect(view(v), view([1, 0, 0])), center: cO, ghost: true, opacity: aS * op}),
      ...invLines(camM, oriP, {center: cO, opacity: aI * op}),
      ...molB(camM, CHFCLBR, {view: (v) => mul(view(v), -1), center: cO, ghost: true, opacity: aI * op}),
      ...axisB(camM, {center: cO, dir: view([0.6, -0.5, 0.62]), len: 1.6, color: C.violet, opacity: Math.max(aN, sProbe1) * op, spin: 1.5 * t, arrow: 1}),
    );
    const ip = invPoint(camM, {center: cO, t, opacity: aI * op, r: 10});
    if (ip) mItems.push(ip);
  }

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <GFDefs />

        {/* baris 0: tangan kiri & kanan */}
        <g opacity={hIn}>
          <SyText x={960} y={215} parts={[['kiralitas']]} size={64} color={C.pink} weight={800} opacity={title} />
          <line x1={960} y1={300} x2={960} y2={820} stroke={C.cyan} strokeWidth={3} strokeDasharray="14 10" opacity={0.7 * mirr} />
          <SyText x={960} y={850} parts={[['cermin']]} size={26} color={C.cyan} opacity={mirr} />
          <Hand x={1300} y={560} s={1.6} right opacity={0.95} />
          <Hand x={mix(620, 1300, slide)} y={560} s={1.6} opacity={0.95 - 0.35 * slide} rot={0} />
          <Mark x={1300} y={300} ok={false} p={miss} size={46} />
          <SyText x={1300} y={370} parts={[['ibu jari di sisi berlawanan']]} size={30} color={C.red} opacity={miss} />
          <SyText x={620} y={800} parts={[['tangan kiri']]} size={34} color={C.ink} opacity={lblL * (1 - slide)} />
          <SyText x={1300} y={800} parts={[['tangan kanan']]} size={34} color={C.ink} opacity={lblR} />
        </g>

        {/* baris 1–2 */}
        <Glow x={600} y={480} r={380} color="mint" opacity={0.06 * molIn * molFade} />
        <Render3D items={mItems} />
        <g opacity={molIn * molFade}>
          <SyText x={600} y={790} parts={[['CHFClBr']]} size={34} color={C.muted} />
          <SyText x={600} y={250} parts={[['S'], ['n', 'sub'], ['?  tidak ada']]} size={32} color={C.violet} opacity={sProbe1} />
        </g>

        {/* baris 3 */}
        <g opacity={p3}>
          <line x1={960} y1={220} x2={960} y2={760} stroke={C.cyan} strokeWidth={3} strokeDasharray="14 10" opacity={0.7} />
          <SyText x={960} y={190} parts={[['operasi tak wajar']]} size={30} color={C.violet} />
          <g opacity={1 - swap}>
            <Render3D items={[...molB(camL, CHFCLBR, {view: v3}), ...morphMol(CHFCLBR, morph)]} />
            <SyText x={560} y={790} parts={[['asli']]} size={30} color={C.muted} />
            <SyText x={1360} y={790} parts={[['bayangan cermin']]} size={30} color={C.muted} opacity={morph} />
            <SyText x={960} y={470} parts={[['≠']]} size={90} color={C.red} weight={800} opacity={neq} />
            <SyText x={960} y={570} parts={[['kiral']]} size={30} color={C.red} opacity={neq} />
          </g>
          <g opacity={swap}>
            <Render3D items={[...molB(camL, CH2CLBR, {view: v3}), ...(morph2 > 0.001 ? morphMol(CH2CLBR, morph2) : [])]} />
            <SyText x={560} y={790} parts={[['CH'], ['2', 'sub'], ['ClBr (punya σ)']]} size={30} color={C.muted} />
            <SyText x={960} y={470} parts={[['=']]} size={90} color={C.mint} weight={800} opacity={eq} />
            <SyText x={960} y={570} parts={[['akiral']]} size={30} color={C.mint} opacity={eq} />
          </g>
        </g>

        {/* baris 4: grup titik kiral */}
        <g opacity={g4}>
          <SyText x={960} y={215} parts={[['grup kiral: tanpa operasi tak wajar']]} size={34} color={C.mint} opacity={kir} />
          {(
            [
              [[['C'], ['1', 'sub']], 660],
              [[['C'], ['n', 'sub']], 960],
              [[['D'], ['n', 'sub']], 1260],
            ] as [[string, ('sub' | 'sup')?][], number][]
          ).map(([parts, x], k) => (
            <GroupBadge key={k} x={x} y={320} parts={parts} color={C.mint} p={ramp(t, word(4, [3, 6, 9][k]) - 0.3, word(4, [3, 6, 9][k]) + 0.5)} size={56} w={190} t={t} />
          ))}
          <SyText x={960} y={470} parts={[['grup lain: memuat σ, i, atau S'], ['n', 'sub']]} size={30} color={C.violet} opacity={others} />
          {(
            [
              [['C'], ['s', 'sub']],
              [['C'], ['i', 'sub']],
              [['S'], ['2n', 'sub']],
              [['C'], ['nv', 'sub']],
              [['C'], ['nh', 'sub']],
              [['D'], ['nh', 'sub']],
              [['D'], ['nd', 'sub']],
              [['T'], ['d', 'sub']],
              [['O'], ['h', 'sub']],
              [['I'], ['h', 'sub']],
            ] as [string, ('sub' | 'sup')?][][]
          ).map((parts, k) => {
            const x = 330 + (k % 5) * 315;
            const y = k < 5 ? 590 : 740;
            const p = ramp(t, wordOf(4, 'lain') - 0.2 + 0.08 * k, wordOf(4, 'lain') + 0.4 + 0.08 * k);
            return (
              <g key={k}>
                <GroupBadge x={x} y={y} parts={parts} color={C.red} p={p * 0.75} size={44} w={150} t={t} />
              </g>
            );
          })}
        </g>

        {/* baris 5 */}
        <g opacity={g5}>
          <g transform={`translate(960 215) rotate(${-4 * stamp}) scale(${0.7 + 0.3 * stamp})`} opacity={stamp}>
            <rect x={-230} y={-38} width={460} height={76} rx={14} fill="rgba(255,84,112,0.12)" stroke={C.red} strokeWidth={4} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={44} fill={C.red} letterSpacing={3}>
              KESALAHAN UMUM
            </text>
          </g>
          <SyText x={960} y={300} parts={[['“kiral selalu butuh C asimetris” — keliru']]} size={30} color={C.muted} opacity={stamp} />
          <g opacity={metIn}>
            <Render3D
              items={[
                ...gMol(camD, DCH4, DCH4_B, {tf: s4tf}),
                ...DCH4.slice(1).map((a, k) => numTag(camD, s4tf(a.pos), k + 1, a.r ?? 0.26, 1, C.gold)),
                ...axisB(camD, {dir: [0, 0, 1], len: 1.4, color: C.violet, opacity: s4vis, spin: 1.2 * t, arrow: 1}),
                ...DCH4.slice(1).map((a): Item => {
                  const P = proj(a.pos, camD);
                  return {depth: P.depth - 2, el: <circle cx={P.X} cy={P.Y} r={0.26 * camD.s * P.f + 6} fill="none" stroke={C.violet} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8 * s4vis} />};
                }),
              ].filter((x): x is Item => !!x)}
            />
            <SyText x={470} y={790} parts={[['metana terdistorsi: S'], ['4', 'sub'], [' → akiral']]} size={30} color={C.violet} opacity={s4vis} />
          </g>
          <g opacity={alIn}>
            <line x1={1420} y1={330} x2={1420} y2={700} stroke={C.cyan} strokeWidth={3} strokeDasharray="12 10" opacity={0.6} />
            <Render3D items={[...gMol(camA1, ALLENE, ALLENE_B), ...gMol(camA2, ALLENE.map((a) => ({...a, pos: [-a.pos[0], a.pos[1], a.pos[2]] as V3})), ALLENE_B)]} />
            <SyText x={1420} y={745} parts={[['ClHC=C=CHCl']]} size={32} color={C.ink} />
            <SyText x={1420} y={795} parts={[['kiral tanpa C asimetris']]} size={30} color={C.mint} opacity={alChiral} />
          </g>
        </g>

        {/* baris 6: [Co(en)₃]³⁺ */}
        <g opacity={g6}>
          <line x1={960} y1={230} x2={960} y2={740} stroke={C.cyan} strokeWidth={3} strokeDasharray="12 10" opacity={0.6} />
          <Glow x={600} y={470} r={300} color="mint" opacity={0.08} />
          <Glow x={1320} y={470} r={300} color="mint" opacity={0.08} />
          <Render3D items={[...coEn(camC1, false, 1), ...coEn(camC2, true, 1)]} />
          <SyText x={960} y={190} parts={[['[Co(en)'], ['3', 'sub'], [']'], ['3+', 'sup'], ['  ·  D'], ['3', 'sub'], [' · kiral']]} size={36} color={C.ink} />
          <SyText x={600} y={790} parts={[['baling-baling satu arah']]} size={30} color={C.gold} opacity={prop} />
          <SyText x={1320} y={790} parts={[['baling-baling arah sebaliknya']]} size={30} color={C.gold} opacity={prop} />
        </g>
      </Stage>

      {/* kartu syarat kiral (baris 1–2) */}
      <Card x={1440} y={300} opacity={mainCard} accent={C.pink} style={{padding: '20px 36px'}}>
        <div style={{fontSize: 56, fontWeight: 700, fontFamily: FONT.sans}}>
          kiral <span style={{color: C.gold}}>⇔</span>
          <span style={{opacity: condP}}>
            {' '}
            tanpa{' '}
            <I c={C.violet}>
              S<Sub>n</Sub>
            </I>
          </span>
        </div>
      </Card>
      <Card x={1440} y={590} opacity={rowsIn} accent={C.violet} style={{padding: '22px 34px'}}>
        {[
          {
            txt: (
              <>
                bidang cermin <I c={C.cyan}>σ</I> ={' '}
                <I c={C.violet}>
                  S<Sub>1</Sub>
                </I>
              </>
            ),
            p: s1,
            tw: tSig,
          },
          {
            txt: (
              <>
                pusat inversi <I c={C.pink}>i</I> ={' '}
                <I c={C.violet}>
                  S<Sub>2</Sub>
                </I>
              </>
            ),
            p: s2,
            tw: tInv,
          },
          {
            txt: (
              <>
                <I c={C.violet}>
                  S<Sub>n</Sub>
                </I>{' '}
                lain (S<Sub>4</Sub>, S<Sub>6</Sub>, …)
              </>
            ),
            p: ramp(t, tSn - 0.4, tSn + 0.2),
            tw: tSn,
          },
        ].map((r, k) => {
          const x = ramp(t, r.tw - 0.1, r.tw + 0.5);
          return (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 36, margin: '10px 0', opacity: 0.25 + 0.75 * r.p}}>
              <div style={{width: 40, height: 40, borderRadius: 8, border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.red, fontWeight: 800, fontSize: 30}}>
                <span style={{opacity: x, transform: `scale(${0.6 + 0.4 * x})`}}>✗</span>
              </div>
              <div>{r.txt}</div>
            </div>
          );
        })}
      </Card>
    </AbsoluteFill>
  );
};
