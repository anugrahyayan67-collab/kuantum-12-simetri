import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Glow, Op, Stage, Sub} from '../components/primitives';
import {H2CO, SyDefs, SyText, molDraw} from '../components/syC';
import {Tick} from '../components/syD';
import {Render3D, TETRA, VbDefs, mul, proj, type Cam, type Item, type V3} from '../components/vbC';
import {Vial, wlColor} from '../components/viz';
import {GFDefs, Vec2, gMol, type GAtom} from '../components/gF';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 42: aturan seleksi elektronik. Γawal × Γ(x,y,z) × Γakhir ⊃ A₁; polarisasi (z diserap, x lewat);
// Laporte g ↔ u; [Co(H₂O)₆]²⁺ O_h ε ≈ 5 vs [CoCl₄]²⁻ T_d ε ≈ 600 (≈ 120×); kopling vibronik.

const S: React.FC<{children: React.ReactNode; c?: string}> = ({children, c}) => <span style={{fontFamily: FONT.serif, fontStyle: 'italic', color: c}}>{children}</span>;

const OCT: V3[] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];
const octAtoms = (d: number, coShift: V3 = [0, 0, 0], ligShift: V3 = [0, 0, 0]): GAtom[] => [
  {el: 'Co', pos: coShift, r: 0.42, label: 'Co'},
  ...OCT.map((v) => ({el: 'O', pos: [v[0] * d + ligShift[0], v[1] * d + ligShift[1], v[2] * d + ligShift[2]] as V3, r: 0.32})),
];
const octBonds: [number, number][] = [1, 2, 3, 4, 5, 6].map((k) => [0, k]);
const tetAtoms = (d: number): GAtom[] => [{el: 'Co', pos: [0, 0, 0], r: 0.42, label: 'Co'}, ...TETRA.map((v) => ({el: 'Cl', pos: mul(v, d), r: 0.4, label: 'Cl'}))];
const tetBonds: [number, number][] = [1, 2, 3, 4].map((k) => [0, k]);

/** Tingkat energi (garis tebal berlabel). */
const Lvl: React.FC<{x1: number; x2: number; y: number; color: string; label: React.ReactNode; opacity?: number; lit?: number}> = ({x1, x2, y, color, label, opacity = 1, lit = 0}) =>
  opacity <= 0.003 ? null : (
    <g opacity={opacity}>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={14} strokeOpacity={0.12 + 0.25 * lit} strokeLinecap="round" />
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <text x={x2 + 22} y={y} dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontSize={38} fill={color}>
        {label}
      </text>
    </g>
  );

/** Panah transisi (lurus, tanpa filter) dengan silang merah bila terlarang. */
const Trans: React.FC<{x: number; y1: number; y2: number; ok: boolean; p: number; t: number}> = ({x, y1, y2, ok, p, t}) => {
  if (p <= 0.003) return null;
  const col = ok ? C.mint : C.red;
  const ye = mix(y1, y2, Math.min(1, p * 1.2));
  return (
    <g>
      <Vec2 x1={x} y1={y1} x2={x} y2={ye} color={col} width={6} head={20} opacity={Math.min(1, p * 4)} />
      <g opacity={ok ? 0 : ramp(p, 0.75, 1)}>
        <Tick x={x + 34} y={(y1 + y2) / 2} ok={false} s={30} p={ramp(p, 0.75, 1)} />
      </g>
      <g opacity={ok ? ramp(p, 0.75, 1) : 0}>
        <Tick x={x + 34} y={(y1 + y2) / 2} ok s={30} p={ramp(p, 0.75, 1)} />
      </g>
      <circle cx={x} cy={ye} r={9 + 2 * Math.sin(t * 5)} fill={col} opacity={0.5 * Math.min(1, p * 4)} />
    </g>
  );
};

/** Gelombang cahaya terpolarisasi: vektor E pada titik sampel, arah (dx, dy) per satuan amplitudo. */
const PolWave: React.FC<{x0: number; x1: number; y: number; dir: [number, number]; amp: number; t: number; color: string; decayAt?: number; decay?: number; opacity?: number; grow?: number}> = ({
  x0,
  x1,
  y,
  dir,
  amp,
  t,
  color,
  decayAt = 99999,
  decay = 0,
  opacity = 1,
  grow = 1,
}) => {
  if (opacity <= 0.003) return null;
  const N = 180;
  const xe = mix(x0, x1, grow);
  const pts: string[] = [];
  const vecs: React.ReactNode[] = [];
  for (let k = 0; k <= N; k++) {
    const x = x0 + ((x1 - x0) * k) / N;
    if (x > xe) break;
    const env = x > decayAt ? Math.exp((-(x - decayAt) / 90) * decay) : 1;
    const e = amp * env * Math.sin(0.028 * x - 6 * t);
    const X = x + dir[0] * e;
    const Y = y - dir[1] * e;
    pts.push(`${k ? 'L' : 'M'}${X.toFixed(1)},${Y.toFixed(1)}`);
    if (k % 4 === 0) vecs.push(<line key={k} x1={x} y1={y} x2={X} y2={Y} stroke={color} strokeWidth={2.5} opacity={0.55} />);
  }
  return (
    <g opacity={opacity}>
      <line x1={x0} y1={y} x2={xe} y2={y} stroke={C.muted} strokeWidth={1.5} strokeDasharray="6 8" opacity={0.6} />
      {vecs}
      <path d={pts.join(' ')} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

export const Electronic: React.FC = () => {
  const {t, cue, word, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  /* ---------- fase 1: transisi & syarat ---------- */
  const ph1 = ramp(t, -0.3, 0.8) * (1 - ramp(t, cue(2) - 0.6, cue(2) + 0.1, EASE_IN_OUT));
  const cyc1 = (((t - 0.5) / 3.2) % 1 + 1) % 1;
  const hit = ramp(cyc1, 0.45, 0.6, EASE_IN_OUT);
  const jumpBack = ramp(cyc1, 0.85, 1);
  const eY = mix(mix(690, 360, hit), 690, jumpBack);
  const photonX = mix(110, 470, ramp(cyc1, 0, 0.5));
  const photonOp = Math.min(ramp(cyc1, 0, 0.08), 1 - ramp(cyc1, 0.46, 0.55));
  const strip = ramp(t, wordOf(0, 'warna') - 0.4, wordOf(0, 'warna') + 0.6) * (1 - ramp(t, cue(1) - 0.3, cue(1) + 0.4, EASE_IN_OUT));
  const tAw = wordOf(1, 'awal', 0);
  const intg = ramp(t, wordOf(1, 'diizinkan') - 0.3, wordOf(1, 'diizinkan') + 0.5) * (1 - ramp(t, cue(2) - 0.6, cue(2) + 0.1, EASE_IN_OUT));
  const fG = ramp(t, wordOf(1, 'hasil') - 0.3, wordOf(1, 'hasil') + 0.5) * (1 - ramp(t, cue(2) - 0.6, cue(2) + 0.1, EASE_IN_OUT));
  const fa = ramp(t, wordOf(1, 'awal', 1) - 0.2, wordOf(1, 'awal', 1) + 0.4);
  const fx = ramp(t, wordOf(1, 'x,') - 0.2, wordOf(1, 'x,') + 0.4);
  const ff = ramp(t, wordOf(1, 'akhir', 1) - 0.2, wordOf(1, 'akhir', 1) + 0.4);
  const fA = ramp(t, wordOf(1, 'memuat') - 0.2, wordOf(1, 'memuat') + 0.5, BACK);
  const lblA = ramp(t, tAw - 0.3, tAw + 0.4);
  const lblF = ramp(t, wordOf(1, 'akhir', 0) - 0.3, wordOf(1, 'akhir', 0) + 0.4);

  /* ---------- fase 2: polarisasi ---------- */
  const ph2 = ramp(t, cue(2) - 0.2, cue(2) + 0.7) * (1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT));
  const growA = ramp(t, cue(2) + 0.2, cue(2) + 2.4);
  const growB = ramp(t, cue(2) + 0.8, cue(2) + 3.0);
  const absorb = ramp(t, wordOf(2, 'menyerap') - 0.4, wordOf(2, 'menyerap') + 0.8);
  const tz = wordOf(2, 'z', 0);
  const zOk = ramp(t, tz - 0.2, tz + 0.6);
  const xNo = ramp(t, wordOf(2, 'sepanjang') - 0.2, wordOf(2, 'sepanjang') + 0.6);
  const camA: Cam = {cx: 980, cy: 345, s: 62, yaw: 0.5 + 0.25 * Math.sin(t * 0.6), pitch: -0.2, persp: 9};
  const camB: Cam = {cx: 980, cy: 640, s: 62, yaw: 0.5 + 0.25 * Math.sin(t * 0.6), pitch: -0.2, persp: 9};
  const excite = absorb * (0.6 + 0.4 * Math.sin(t * 4));

  /* ---------- fase 3: Laporte ---------- */
  const ph3 = ramp(t, cue(3) - 0.2, cue(3) + 0.7) * (1 - ramp(t, cue(4) - 0.6, cue(4) + 0.1, EASE_IN_OUT));
  const tLap = wordOf(3, 'Laporte');
  const gIn = ramp(t, word(3, 20) - 0.4, word(3, 20) + 0.4);
  const okP = ramp(t, wordOf(3, 'diizinkan') - 0.2, wordOf(3, 'diizinkan') + 1.0);
  const ggP = ramp(t, word(3, 24) - 0.2, word(3, 26) + 0.8);
  const uuP = ramp(t, word(3, 28) - 0.2, word(3, 30) + 0.8);
  const muU = ramp(t, wordOf(3, 'dipol') - 0.3, wordOf(3, 'dipol') + 0.5);
  const parOk = ramp(t, word(3, 20) - 0.2, word(3, 22) + 0.4);
  const parNo = ramp(t, wordOf(3, 'terlarang') - 0.3, wordOf(3, 'terlarang') + 0.5);

  /* ---------- fase 4–5: kompleks kobalt ---------- */
  const ph4 = ramp(t, cue(4) - 0.2, cue(4) + 0.7);
  const dOrb = slot(t, cue(4) - 0.2, cue(5) + 0.2) * ph4;
  const dg = ramp(t, wordOf(4, 'g.') - 0.3, wordOf(4, 'g.') + 0.6);
  const octIn = ramp(t, wordOf(4, 'oktahedral') - 0.4, wordOf(4, 'oktahedral') + 0.6, BACK);
  const invO = ramp(t, wordOf(4, 'inversi') - 0.3, wordOf(4, 'inversi') + 0.5) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.2));
  const pinkV = ramp(t, wordOf(4, 'Larutan') - 0.3, wordOf(4, 'Larutan') + 0.6);
  const eps5 = ramp(t, wordOf(4, 'lima') - 0.4, wordOf(4, 'lima') + 0.8);
  const tetIn = ramp(t, cue(5) + 0.2, cue(5) + 1.2, BACK);
  const invT = ramp(t, wordOf(5, 'inversi') - 0.4, wordOf(5, 'inversi') + 0.5);
  const dp = ramp(t, wordOf(5, 'bercampur') - 0.3, wordOf(5, 'bercampur') + 0.5);
  const blueV = ramp(t, wordOf(5, 'biru') - 0.4, wordOf(5, 'biru') + 0.6);
  const eps600 = ramp(t, wordOf(5, 'biru') - 0.2, wordOf(5, 'kali') + 0.4, EASE_IN_OUT);
  const x120 = ramp(t, wordOf(5, 'kali') - 0.2, wordOf(5, 'kali') + 0.6, BACK);
  const ph45 = ph4 * (1 - ramp(t, cue(6) - 0.6, cue(6) + 0.2, EASE_IN_OUT));

  /* ---------- fase 6: kopling vibronik ---------- */
  const v6 = ramp(t, cue(6) - 0.4, cue(6) + 1.0, EASE_IN_OUT);
  const vib = ramp(t, wordOf(6, 'bergetar') - 0.4, wordOf(6, 'bergetar') + 0.5);
  const uMode = ramp(t, wordOf(6, 'Getaran') - 0.3, wordOf(6, 'Getaran') + 0.5);
  const lend = ramp(t, wordOf(6, 'meminjamkan') - 0.3, wordOf(6, 'meminjamkan') + 0.5);
  const kv = ramp(t, wordOf(6, 'kopling') - 0.3, wordOf(6, 'kopling') + 0.6, BACK);
  const sv = Math.sin(2 * Math.PI * 0.55 * t);
  const disp = (0.05 * vib + 0.25 * uMode) * sv; // getaran u: Co ke atas, ligan ke bawah
  const camO: Cam = {cx: mix(330, 620, v6), cy: mix(440, 450, v6), s: mix(80, 140, v6), yaw: 0.6 + 0.25 * t, pitch: -0.32, persp: 9};
  const coShift: V3 = [0, 0, disp];
  const ligShift: V3 = [0, 0, -disp / 6];
  const oAt = octAtoms(1.95, coShift, ligShift);
  const octItems: (Item | null)[] = gMol(camO, oAt, octBonds, {opacity: octIn * Math.max(ph45, v6)});
  // inversi: garis putus melalui pusat yang menghubungkan ligan berseberangan
  const iOp = Math.max(invO, uMode) * octIn;
  const iWeak = 1 - Math.min(1, Math.abs(disp) * 6 * uMode);
  if (iOp > 0.01) {
    const c0 = proj([0, 0, 0], camO);
    [1, 3, 5].forEach((k) => {
      const a = proj(oAt[k].pos, camO);
      const b = proj(oAt[k + 1].pos, camO);
      octItems.push({depth: -30, el: <line x1={a.X} y1={a.Y} x2={b.X} y2={b.Y} stroke={C.pink} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.75 * iOp} />});
    });
    // bayangan inversi atom Co (bila tergeser, tidak jatuh di tempatnya)
    const coInv = proj([-coShift[0], -coShift[1], -coShift[2]], camO);
    const coP = proj(coShift, camO);
    octItems.push({
      depth: -40,
      el: (
        <g opacity={iOp}>
          <circle cx={c0.X} cy={c0.Y} r={9} fill={C.pink} opacity={0.4 + 0.6 * iWeak} />
          <circle cx={coInv.X} cy={coInv.Y} r={0.42 * camO.s * coInv.f} fill="none" stroke={C.pink} strokeWidth={3} strokeDasharray="6 6" opacity={uMode * 0.9} />
          <line x1={coP.X} y1={coP.Y} x2={coInv.X} y2={coInv.Y} stroke={C.pink} strokeWidth={2} opacity={uMode * 0.6} />
        </g>
      ),
    });
  }
  const camT: Cam = {cx: 1110, cy: 440, s: 80, yaw: -0.4 - 0.22 * t, pitch: -0.25, persp: 9};
  const tAt = tetAtoms(1.75);
  const tetItems: (Item | null)[] = gMol(camT, tAt, tetBonds, {opacity: tetIn * ph45});
  if (invT * ph45 > 0.01) {
    const c0 = proj([0, 0, 0], camT);
    tAt.slice(1).forEach((a, k) => {
      const A = proj(a.pos, camT);
      const B = proj(mul(a.pos, -1), camT);
      tetItems.push({
        depth: -30,
        el: (
          <g key={k} opacity={invT * ph45}>
            <line x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} stroke={C.pink} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.7} />
            <circle cx={B.X} cy={B.Y} r={0.4 * camT.s * B.f} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 6" />
          </g>
        ),
      });
    });
    tetItems.push({depth: -40, el: <circle cx={c0.X} cy={c0.Y} r={9} fill={C.pink} opacity={invT * ph45} />});
  }
  const epsScale = 1050 / 600;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <GFDefs />

        {/* fase 1: dua tingkat + foton */}
        <g opacity={ph1}>
          <Glow x={470} y={eY} r={90} color="cyan" opacity={0.5} />
          <Lvl x1={340} x2={640} y={690} color={C.muted} label={<>ψ<tspan baselineShift="sub" fontSize={24} opacity={lblA}>awal</tspan></>} />
          <Lvl x1={340} x2={640} y={360} color={C.violet} label={<>ψ<tspan baselineShift="sub" fontSize={24} opacity={lblF}>akhir</tspan></>} lit={hit * (1 - jumpBack)} />
          <SyText x={490} y={800} parts={[['foton diserap → elektron naik tingkat']]} size={28} color={C.muted} />
          <circle cx={480} cy={eY} r={14} fill={C.cyan} />
          <g opacity={photonOp}>
            <path
              d={Array.from({length: 40}, (_, k) => {
                const x = photonX - 150 + k * 4;
                const env = Math.sin((Math.PI * k) / 39);
                return `${k ? 'L' : 'M'}${x.toFixed(1)},${(525 + 26 * env * Math.sin(k * 0.7 - t * 9)).toFixed(1)}`;
              }).join(' ')}
              fill="none"
              stroke={wlColor(510)}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </g>
          <Vec2 x1={420} y1={680} x2={420} y2={375} color={C.mint} width={4} opacity={0.6 * hit * (1 - jumpBack)} />
        </g>
        <g opacity={strip}>
          <rect x={1060} y={300} width={720} height={60} rx={10} fill="url(#rainbow-h)" opacity={0.9} />
          <rect x={1060} y={300} width={150} height={60} rx={10} fill="#5b3cc4" opacity={0.85} />
          <SyText x={1135} y={392} parts={[['ultraviolet']]} size={26} color={C.violet} />
          <SyText x={1490} y={392} parts={[['tampak']]} size={26} color={C.ink} />
          <rect x={1060 + 150 + 0.43 * 570 - 20} y={300} width={40} height={60} fill="#04060c" opacity={0.7 + 0.15 * Math.sin(t * 3)} />
          <SyText x={1490} y={262} parts={[['pita serapan → warna']]} size={28} color={C.muted} />
        </g>

        {/* fase 2: polarisasi */}
        <g opacity={ph2}>
          <Glow x={980} y={345} r={150} color="gold" opacity={0.7 * excite} />
          <PolWave x0={160} x1={1640} y={345} dir={[0, 1]} amp={70} t={t} color={C.gold} decayAt={1000} decay={absorb} grow={growA} />
          <PolWave x0={160} x1={1640} y={640} dir={[0.32, 0.5]} amp={78} t={t} color={C.cyan} grow={growB} />
          <Render3D items={[...molDraw(camA, H2CO, {rs: 1.1}), ...molDraw(camB, H2CO, {rs: 1.1})]} />
          <Vec2 x1={1090} y1={400} x2={1090} y2={290} color={C.ink} width={3} head={12} />
          <SyText x={1090} y={270} parts={[['z']]} size={28} font="serif" italic />
          <SyText x={250} y={265} parts={[['E ∥ z']]} size={34} color={C.gold} font="serif" italic />
          <SyText x={250} y={540} parts={[['E ∥ x']]} size={34} color={C.cyan} font="serif" italic />
          <Tick x={1700} y={345} ok s={34} p={zOk} />
          <SyText x={1700} y={410} parts={[['diserap']]} size={28} color={C.mint} opacity={zOk} />
          <Tick x={1700} y={640} ok={false} s={34} p={xNo} />
          <SyText x={1700} y={705} parts={[['lewat']]} size={28} color={C.red} opacity={xNo} />
        </g>

        {/* fase 3: Laporte */}
        <g opacity={ph3}>
          <Lvl x1={300} x2={540} y={760} color={C.blue} label="g" opacity={gIn} />
          <Lvl x1={300} x2={540} y={420} color={C.blue} label="g" opacity={gIn} />
          <Lvl x1={680} x2={920} y={600} color={C.amber} label="u" opacity={gIn} />
          <Lvl x1={680} x2={920} y={270} color={C.amber} label="u" opacity={gIn} />
          <Trans x={600} y1={755} y2={605} ok p={okP} t={t} />
          <Trans x={620} y1={415} y2={280} ok p={okP} t={t} />
          <Trans x={370} y1={750} y2={432} ok={false} p={ggP} t={t} />
          <Trans x={790} y1={590} y2={282} ok={false} p={uuP} t={t} />
        </g>

        {/* fase 4–5 */}
        <g opacity={dOrb}>
          {[0, 1, 2, 3].map((k) => {
            const a = (Math.PI / 4) * (2 * k + 1) + 0.1 * Math.sin(t * 0.8);
            const cx = 1580 + 92 * Math.cos(a);
            const cy = 400 - 92 * Math.sin(a);
            const plus = k % 2 === 0;
            return (
              <g key={k}>
                <ellipse cx={cx} cy={cy} rx={78} ry={42} transform={`rotate(${(-a * 180) / Math.PI} ${cx} ${cy})`} fill={plus ? C.gold : C.violet} fillOpacity={0.55} stroke={plus ? C.gold : C.violet} strokeWidth={3} />
                <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={34} fill="#0b1022">
                  {plus ? '+' : '−'}
                </text>
              </g>
            );
          })}
          <g opacity={dg}>
            <line x1={1580 + 92 * 0.707} y1={400 - 92 * 0.707} x2={1580 - 92 * 0.707} y2={400 + 92 * 0.707} stroke={C.pink} strokeWidth={3} strokeDasharray="7 7" />
            <circle cx={1580} cy={400} r={9} fill={C.pink} />
          </g>
          <SyText x={1580} y={580} parts={[['d'], ['xy', 'sub'], [': + → + (g)']]} size={32} color={C.ink} opacity={dg} />
        </g>
        <g opacity={ph45}>
          <Render3D items={octItems} />
          <Render3D items={tetItems} />
          <SyText x={330} y={622} parts={[['[Co(H'], ['2', 'sub'], ['O)'], ['6', 'sub'], [']'], ['2+', 'sup']]} size={30} color={C.ink} opacity={octIn} />
          <SyText x={330} y={664} parts={[['O'], ['h', 'sub'], [' · punya i']]} size={26} color={C.pink} opacity={octIn * invO} />
          <Vial x={650} y={440} w={110} h={240} color="#f4b4cc" glow={0.6 * pinkV} opacity={pinkV} t={t} />
          <SyText x={650} y={600} parts={[['merah muda pucat']]} size={26} color="#f4b4cc" opacity={pinkV} />
          <SyText x={1110} y={622} parts={[['[CoCl'], ['4', 'sub'], [']'], ['2−', 'sup']]} size={30} color={C.ink} opacity={tetIn} />
          <SyText x={1110} y={664} parts={[['T'], ['d', 'sub'], [' · tanpa i']]} size={26} color={C.red} opacity={tetIn * invT} />
          <Vial x={1450} y={440} w={110} h={240} color="#2e55ff" glow={blueV} opacity={blueV} t={t} />
          <SyText x={1450} y={600} parts={[['biru pekat']]} size={26} color="#6f8cff" opacity={blueV} />
          <SyText x={1110} y={215} parts={[['d + p bercampur → sebagian diizinkan']]} size={28} color={C.mint} opacity={dp} />
          {/* batang ε (skala linear) */}
          <g opacity={eps5}>
            <line x1={560} y1={700} x2={560} y2={850} stroke={C.muted} strokeWidth={2} />
            <SyText x={540} y={730} parts={[['oktahedral  ε ≈ 5']]} size={28} color="#f4b4cc" anchor="end" />
            <rect x={560} y={712} width={Math.max(6, 5 * epsScale) * eps5} height={36} rx={6} fill="#f4b4cc" />
          </g>
          <g opacity={blueV}>
            <SyText x={540} y={815} parts={[['tetrahedral  ε ≈ 600']]} size={28} color="#6f8cff" anchor="end" />
            <rect x={560} y={797} width={600 * epsScale * eps600} height={36} rx={6} fill="#2e55ff" />
            <rect x={560} y={797} width={600 * epsScale * eps600} height={10} rx={5} fill="#fff" opacity={0.2} />
          </g>
          <SyText x={1640} y={815} parts={[['≈ 120×']]} size={40} color={C.gold} anchor="start" opacity={x120} />
        </g>

        {/* fase 6 */}
        <g opacity={v6}>
          <Render3D items={octItems} />
          <SyText x={620} y={760} parts={[['getaran u (gerak lambat)']]} size={28} color={C.amber} opacity={uMode} />
          <SyText x={620} y={810} parts={[['pusat inversi: ada ↔ hilang sesaat']]} size={28} color={C.pink} opacity={uMode} />
        </g>
      </Stage>

      {/* kartu fase 1 */}
      <Formula x={1420} y={330} p={intg} size={58} accent={C.violet}>
        ∫ ψ<Sub>akhir</Sub> <Op color={C.amber}>μ</Op> ψ<Sub>awal</Sub> d<S>τ</S> ≠ 0
      </Formula>
      <Formula x={1420} y={580} p={fG} size={58} accent={C.mint} caption="syarat transisi diizinkan">
        <span style={{opacity: fa}}>
          Γ<Sub>awal</Sub>
        </span>
        <span style={{opacity: fx}}>
          {' '}
          × <span style={{color: C.amber}}>Γ(x, y, z)</span>
        </span>
        <span style={{opacity: ff}}>
          {' '}
          × Γ<Sub>akhir</Sub>
        </span>
        <span style={{opacity: fA, color: C.mint}}>
          {' '}
          ⊃ <S>A</S>
          <Sub>1</Sub>
        </span>
      </Formula>
      <Card x={1420} y={830} opacity={ph2 * zOk} accent={C.gold} style={{fontSize: 32, padding: '12px 28px'}}>
        hanya <S c={C.gold}>z</S> memenuhi syarat → serapan terpolarisasi ∥ <S c={C.gold}>z</S>
      </Card>

      {/* kartu Laporte */}
      <Card x={1450} y={250} opacity={ph3 * ramp(t, tLap - 0.3, tLap + 0.5, BACK)} accent={C.gold} style={{fontSize: 46, fontWeight: 700, padding: '14px 36px'}}>
        aturan Laporte: <S c={C.blue}>g</S> ↔ <S c={C.amber}>u</S>
      </Card>
      <Card x={1450} y={400} opacity={ph3 * muU} accent={C.amber} style={{fontSize: 36, padding: '14px 32px'}}>
        <Op color={C.amber}>μ</Op> ∝ (<S>x</S>, <S>y</S>, <S>z</S>) bersifat <S c={C.amber}>u</S>
      </Card>
      <Formula x={1450} y={560} p={ph3 * parOk} size={56} accent={C.mint}>
        <S c={C.blue}>g</S> × <S c={C.amber}>u</S> × <S c={C.amber}>u</S> = <S c={C.mint}>g</S> <span style={{color: C.mint, fontSize: 40}}>✓</span>
      </Formula>
      <Formula x={1450} y={730} p={ph3 * parNo} size={56} accent={C.red}>
        <S c={C.blue}>g</S> × <S c={C.amber}>u</S> × <S c={C.blue}>g</S> = <S c={C.red}>u</S> <span style={{color: C.red, fontSize: 40}}>✗</span>
      </Formula>

      {/* kartu vibronik */}
      <Card x={1400} y={360} opacity={v6 * lend} accent={C.amber} style={{fontSize: 34, padding: '16px 30px', textAlign: 'center', lineHeight: 1.45}}>
        getaran <S c={C.amber}>u</S> × keadaan <S c={C.blue}>g</S>
        <br />
        → sedikit karakter <S c={C.amber}>u</S> → ε kecil, tidak nol
      </Card>
      <Formula x={1400} y={580} p={v6 * kv} size={64} accent={C.gold}>
        kopling vibronik
      </Formula>
    </AbsoluteFill>
  );
};
