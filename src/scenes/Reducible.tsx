import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Stage} from '../components/primitives';
import {GcDefs, Matrix, OP, TX, TopNH3, diag3, fmt, hpos, op2, opColor, type Entry, type V2} from '../components/gC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 22: (x,y,z) di C₂v diagonal → tiga rep 1D (tereduksi). NH₃, basis 3 × H 1s:
// C₃ = permutasi φ1→φ2→φ3→φ1; basis baru s = φ1+φ2+φ3, e1 = 2φ1−φ2−φ3, e2 = φ2−φ3 → blok 1×1 ⊕ 2×2
// [[1,0,0],[0,−½,−√3/2],[0,√3/2,−½]] (dihitung). Irep; dimensi irep = degenerasi.
const OPS = ['E', 'C2', 'sxz', 'syz'];
const D = [
  [1, 1, 1],
  [-1, -1, 1],
  [1, -1, 1],
  [-1, 1, 1],
];
const AX_COL = [C.pink, C.amber, C.blue];
const MX = [360, 760, 1160, 1560];
const PERM: Entry[][] = [
  [0, 0, 1],
  [1, 0, 0],
  [0, 1, 0],
];
const half = {frac: ['1', '2'] as [string, string], sign: '−'};
const BLOCK: Entry[][] = [
  [1, 0, 0],
  [0, half, {frac: ['√3', '2'], sign: '−'}],
  [0, {frac: ['√3', '2']}, half],
];
const COEF = [
  [1, 1, 1],
  [2, -1, -1],
  [0, 1, -1],
];

/** Kombinasi orbital 1s H (tampak atas): bola ∝ |c|, emas (+) / ungu (−). */
const Combo: React.FC<{cx: number; cy: number; r: number; c: number[]; rot?: number; opacity?: number}> = ({cx, cy, r, c, rot = 0, opacity = 1}) => {
  if (opacity <= 0.002) return null;
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={r + 30} fill="rgba(14,20,44,0.7)" stroke={C.faint} strokeWidth={1.5} />
      {[0, 1, 2].map((k) => {
        const q = op2(hpos(k), {k: 'C', ang: rot}, 1);
        const X = cx + q[0] * r * 0.8;
        const Y = cy - q[1] * r * 0.8;
        const v = c[k];
        const rr = 9 + 14 * Math.abs(v);
        return (
          <g key={k}>
            <line x1={cx} y1={cy} x2={X} y2={Y} stroke="#59627a" strokeWidth={3} />
            {Math.abs(v) > 0.01 ? <circle cx={X} cy={Y} r={rr} fill={v > 0 ? C.gold : C.violet} fillOpacity={0.75} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} /> : <circle cx={X} cy={Y} r={6} fill={C.faint} />}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={12} fill={C.blue} />
    </g>
  );
};

export const Reducible: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- L0–L1: matriks diagonal C₂v ----------
  const p1 = ramp(t, -0.2, 1.0) * (1 - ramp(t, cue(2) - 0.6, cue(2) + 0.2, EASE_IN_OUT));
  const matP = (k: number) => ramp(t, 0.2 + k * 0.35, 0.8 + k * 0.35, BACK);
  const diagHi = ramp(t, wordOf(0, 'diagonal') - 0.3, wordOf(0, 'diagonal') + 0.5) * (1 - ramp(t, cue(1) + 0.5, cue(1) + 1.2));
  const offFade = ramp(t, wordOf(0, 'tercampur') - 0.3, wordOf(0, 'tercampur') + 0.7);
  const tSplit = wordOf(1, 'satu');
  const split = ramp(t, tSplit - 0.4, tSplit + 0.8, EASE_IN_OUT);
  const rowsP = (a: number) => ramp(t, tSplit + 0.3 + a * 0.4, tSplit + 0.9 + a * 0.4, BACK);
  const redB = ramp(t, wordOf(1, 'tereduksi') - 0.3, wordOf(1, 'tereduksi') + 0.5, BACK);

  // ---------- L2: amonia & C₃ ----------
  const nhP = ramp(t, cue(2) - 0.2, cue(2) + 0.7) * (1 - ramp(t, wordOf(3, 'kombinasi') - 0.6, wordOf(3, 'kombinasi'), EASE_IN_OUT));
  const orbP = ramp(t, wordOf(2, 'orbital') - 0.3, wordOf(2, 'orbital') + 0.6);
  const tMove = wordOf(2, 'memindahkan');
  const rot1 = ramp(t, tMove - 0.1, tMove + 1.8, EASE_IN_OUT);
  const mapP = (k: number) => ramp(t, tMove + 1.0 + k * 0.7, tMove + 1.5 + k * 0.7, BACK);
  // ---------- L3: matriks permutasi → blok ----------
  const permIn = ramp(t, cue(3) - 0.3, cue(3) + 0.6);
  const tComb = wordOf(3, 'kombinasi');
  const morph = ramp(t, wordOf(3, 'dipecah') - 0.4, wordOf(3, 'dipecah') + 1.0, EASE_IN_OUT);
  const b1 = ramp(t, wordOf(3, 'satu', 1) - 0.2, wordOf(3, 'satu', 1) + 0.5);
  const b2 = ramp(t, wordOf(3, 'dua') - 0.2, wordOf(3, 'dua') + 0.5);
  const onesHi = ramp(t, wordOf(3, 'nol') - 0.2, wordOf(3, 'nol') + 0.5) * (1 - morph);
  const comboP = (k: number) => ramp(t, tComb - 0.2 + k * 0.5, tComb + 0.4 + k * 0.5, BACK);
  // ---------- L4 ----------
  const sHi = ramp(t, wordOf(4, 'jumlah') - 0.3, wordOf(4, 'jumlah') + 0.5) * (1 - ramp(t, wordOf(4, 'dua') - 0.3, wordOf(4, 'dua') + 0.2));
  const eHi = ramp(t, wordOf(4, 'dua') - 0.3, wordOf(4, 'dua') + 0.5) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.3));
  const tMix = wordOf(4, 'tercampur');
  const rotE = 120 * ramp(t, tMix - 0.3, tMix + 1.5, EASE_IN_OUT);
  const lock = ramp(t, wordOf(4, 'dipecah') - 0.3, wordOf(4, 'dipecah') + 0.5, BACK);
  // ---------- L5–L6 ----------
  const irepP = slot(t, cue(5) - 0.1, cue(6) - 0.1);
  const labels = ramp(t, wordOf(5, 'irep') - 0.3, wordOf(5, 'irep') + 0.5, BACK);
  const brick = ramp(t, wordOf(5, 'bata') - 0.3, wordOf(5, 'bata') + 0.5);
  const degP = slot(t, cue(6) - 0.1, dur + 5);
  const combosOut = 1 - ramp(t, cue(6) - 0.5, cue(6) + 0.2, EASE_IN_OUT);
  const lv = ramp(t, cue(6), cue(6) + 0.8);
  const merge = ramp(t, wordOf(6, 'sama') - 0.6, wordOf(6, 'sama') + 0.9, EASE_IN_OUT);

  const nhPos: V2[] = [0, 1, 2].map((k) => op2(hpos(k), {k: 'C', ang: 120}, rot1));
  const NX = 450;
  const NY = 450;
  const NR = 150;
  const RX = 1300;
  const RY = 390;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <GcDefs />
        <Glow x={500} y={460} r={460} color="violet" opacity={0.05 + 0.02 * Math.sin(t * 0.7)} />
        <Glow x={1300} y={420} r={420} color="cyan" opacity={0.04 + 0.02 * Math.sin(t * 1.1)} />
        <Motes x={140} y={200} w={1640} h={640} t={t} n={22} color={C.blue} opacity={0.35} />

        {/* ===== L0–L1 ===== */}
        <g opacity={p1}>
          {D.map((d, k) => (
            <g key={k} opacity={matP(k)}>
              <TX x={MX[k]} y={215} parts={OP[OPS[k]]} size={34} color={opColor(OPS[k])} italic />
              <Matrix
                x={MX[k]}
                y={360}
                m={diag3(d[0], d[1], d[2])}
                cell={66}
                size={34}
                bracket={C.blue}
                diag={diagHi}
                diagColor={C.blue}
                t={t}
                op={(r, c) => (r === c ? 1 : 1 - 0.75 * offFade)}
                blocks={[0, 1, 2].map((a) => ({r: a, c: a, n: 1, color: AX_COL[a], p: split}))}
              />
            </g>
          ))}
          <g opacity={offFade * (1 - split)}>
            <TX x={960} y={520} parts="unsur di luar diagonal selalu 0 → x, y, z tidak tercampur" size={30} color={C.muted} font="sans" weight={500} />
          </g>
          {[0, 1, 2].map((a, i) => (
            <g key={a} opacity={rowsP(i)}>
              <TX x={200} y={560 + i * 72} parts={['x', 'y', 'z'][a]} size={38} color={AX_COL[a]} italic />
              <TX x={240} y={560 + i * 72} parts=":" size={34} color={C.muted} font="sans" anchor="start" />
              {D.map((d, k) => (
                <TX key={k} x={MX[k]} y={560 + i * 72} parts={fmt(d[a])} size={36} color={d[a] > 0 ? C.mint : C.red} font="serif" weight={500} />
              ))}
            </g>
          ))}
          <g opacity={redB}>
            <rect x={1700} y={530} width={150} height={170} rx={16} fill="none" stroke={C.gold} strokeOpacity={0.4} strokeWidth={2} />
            <TX x={1775} y={590} parts="3 rep" size={28} color={C.gold} font="sans" weight={600} />
            <TX x={1775} y={635} parts="1 dimensi" size={26} color={C.muted} font="sans" weight={500} />
            <TX x={960} y={800} parts="3D = 1D ⊕ 1D ⊕ 1D  →  tereduksi" size={38} color={C.gold} font="sans" weight={700} />
          </g>
        </g>

        {/* ===== L2: amonia ===== */}
        <g opacity={nhP}>
          {nhPos.map((q, k) => (
            <circle key={k} cx={NX + q[0] * NR} cy={NY - q[1] * NR} r={72 + 4 * Math.sin(t * 2 + k)} fill="url(#soft-cyan)" opacity={0.9 * orbP} />
          ))}
          <TopNH3 cx={NX} cy={NY} r={NR} pos={nhPos} scale={1.15} ghost={1} />
          <path d={`M${NX + 200},${NY - 60} A210,210 0 0 0 ${NX + 120},${NY - 175}`} fill="none" stroke={C.gold} strokeWidth={4} markerEnd="url(#arrow-gold)" opacity={Math.sin(Math.PI * rot1)} />
          <TX x={NX} y={NY + NR + 115} parts={[['basis: φ'], ['1', 'sub'], [', φ'], ['2', 'sub'], [', φ'], ['3', 'sub'], ['  (1s H)']]} size={32} color={C.cyan} font="serif" italic opacity={orbP} />
          {[0, 1, 2].map((k) => (
            <TX
              key={k}
              x={1080}
              y={300 + k * 70}
              parts={[['C'], ['3', 'sub'], [':  φ'], [String(k + 1), 'sub'], ['  →  φ'], [String(((k + 1) % 3) + 1), 'sub']]}
              size={38}
              color={C.ink}
              italic
              anchor="start"
              opacity={mapP(k) * (1 - permIn)}
            />
          ))}
        </g>

        {/* ===== L3–L5: matriks ===== */}
        <g opacity={permIn}>
          <g opacity={1 - morph}>
            {[0, 1, 2].map((c) => (
              <TX key={c} x={RX + (c - 1) * 80} y={RY - 160} parts={[['φ'], [String(c + 1), 'sub']]} size={30} color={C.cyan} italic />
            ))}
          </g>
          <TX x={RX - 200} y={RY} parts={[['C'], ['3', 'sub'], [' =']]} size={38} color={C.gold} italic anchor="end" />
          <Matrix x={RX} y={RY} m={PERM} cell={80} size={40} p={1 - morph} bracket={C.blue} col={(r, c) => (PERM[r][c] === 1 ? C.gold : C.muted)} diag={0} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) =>
              PERM[r][c] === 1 ? <circle key={`${r}${c}`} cx={RX + (c - 1) * 80} cy={RY + (r - 1) * 80} r={30} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={onesHi} /> : null,
            ),
          )}
          <Matrix
            x={RX}
            y={RY}
            m={BLOCK}
            cell={100}
            size={48}
            p={morph}
            bracket={C.blue}
            blocks={[
              {r: 0, c: 0, n: 1, color: C.mint, p: Math.max(b1 * morph, sHi)},
              {r: 1, c: 1, n: 2, color: C.violet, p: Math.max(b2 * morph, eHi)},
            ]}
          />
          <g opacity={labels}>
            <rect x={RX - 140} y={RY + 162} width={80} height={46} rx={23} fill={C.mint} fillOpacity={0.15} stroke={C.mint} strokeWidth={2.5} />
            <TX x={RX - 100} y={RY + 185} parts={[['A'], ['1', 'sub']]} size={30} color={C.mint} italic />
            <rect x={RX + 10} y={RY + 162} width={80} height={46} rx={23} fill={C.mint} fillOpacity={0.15} stroke={C.mint} strokeWidth={2.5} />
            <TX x={RX + 50} y={RY + 185} parts="E" size={30} color={C.mint} italic />
          </g>
          <g opacity={lock * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.2, EASE_IN_OUT))}>
            <TX x={RX + 50} y={RY + 185} parts="tak bisa dipecah lagi" size={28} color={C.violet} font="sans" weight={600} />
          </g>
        </g>
        {/* kombinasi orbital di kiri */}
        <g opacity={combosOut}>
          {COEF.map((c, k) => (
            <g key={k} opacity={comboP(k)}>
              <Combo cx={240} cy={290 + k * 195} r={62} c={c} rot={k > 0 ? rotE : 0} />
              <rect x={150} y={290 + k * 195 - 100} width={540} height={200} rx={20} fill="none" stroke={k === 0 ? C.mint : C.violet} strokeWidth={2.5} opacity={k === 0 ? sHi : eHi} />
              <TX
                x={350}
                y={290 + k * 195}
                parts={
                  k === 0
                    ? [['φ'], ['1', 'sub'], [' + φ'], ['2', 'sub'], [' + φ'], ['3', 'sub']]
                    : k === 1
                      ? [['2φ'], ['1', 'sub'], [' − φ'], ['2', 'sub'], [' − φ'], ['3', 'sub']]
                      : [['φ'], ['2', 'sub'], [' − φ'], ['3', 'sub']]
                }
                size={38}
                color={C.ink}
                italic
                anchor="start"
              />
            </g>
          ))}
          <TX x={420} y={870} parts={[['C'], ['3', 'sub'], [' mencampur kedua fungsi ini']]} size={28} color={C.violet} font="sans" weight={500} opacity={Math.sin(Math.PI * ramp(t, tMix - 0.3, tMix + 3.0, (x) => x))} />
        </g>

        {/* ===== L6: degenerasi ===== */}
        <g opacity={lv}>
          <line x1={200} y1={760} x2={200} y2={260} stroke={C.muted} strokeWidth={2} markerEnd="url(#arrow-muted)" />
          <TX x={225} y={270} parts="E" size={28} color={C.muted} italic anchor="start" />
          <line x1={280} y1={680} x2={560} y2={680} stroke={C.mint} strokeWidth={6} strokeLinecap="round" />
          <TX x={620} y={680} parts={[['a'], ['1', 'sub'], ['  (1 fungsi)']]} size={32} color={C.mint} italic anchor="start" />
          {[0, 1].map((k) => {
            const y = mix(k ? 360 : 440, 400 + (k ? -6 : 6), merge);
            return <line key={k} x1={280} y1={y} x2={560} y2={y} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />;
          })}
          <TX x={620} y={400} parts="e  (2 fungsi)" size={32} color={C.violet} italic anchor="start" opacity={merge} />
          <TX x={420} y={480} parts="energi sama, dipaksa simetri" size={28} color={C.muted} font="sans" weight={500} opacity={merge} />
        </g>
      </Stage>
      <Formula x={RX} y={760} p={irepP} accent={C.mint} size={54} caption={<span style={{opacity: brick}}>batu bata dasar: setiap representasi = jumlah irep</span>}>
        <span style={{fontFamily: FONT.sans}}>representasi tak tereduksi = </span>
        <b style={{color: C.mint, fontFamily: FONT.sans}}>irep</b>
      </Formula>
      <Formula x={RX} y={760} p={degP} accent={C.violet} size={58}>
        <span style={{fontFamily: FONT.sans}}>dimensi irep = degenerasi</span>
        <span style={{fontSize: 34, color: C.muted, fontFamily: FONT.sans}}>
          {'  '}(E → 2, T → 3)
        </span>
      </Formula>
    </AbsoluteFill>
  );
};
