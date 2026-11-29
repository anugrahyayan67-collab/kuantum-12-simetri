import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Formula, Glow, Stage} from '../components/primitives';
import {CellHi, GcDefs, Matrix, MirrorLine, OP, TX, TableFrame, TopNH3, geom, hpos, op2, type Entry, type V2} from '../components/gC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 23: karakter χ = teras; tak bergantung basis (permutasi C₃: 0+0+0 = 0; blok: 1 − ½ − ½ = 0);
// sekelas → χ sama; NH₃ 1s H: χ(E) = 3, χ(C₃) = 0, χ(σv) = 1 (hitung atom yang tetap).
const PERM: Entry[][] = [
  [0, 0, 1],
  [1, 0, 0],
  [0, 1, 0],
];
const PERM2: Entry[][] = [
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 0],
];
const half = {frac: ['1', '2'] as [string, string], sign: '−'};
const BLOCK: Entry[][] = [
  [1, 0, 0],
  [0, half, {frac: ['√3', '2'], sign: '−'}],
  [0, {frac: ['√3', '2']}, half],
];
const SIG: Entry[][] = [
  [1, 0, 0],
  [0, 0, 1],
  [0, 1, 0],
];
const SG = geom(1060, 250, [210, 170, 170, 170], [86, 100]);
const CHI = ['3', '0', '1'];

export const Character: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- fase A: matriks ----------
  const aOut = 1 - ramp(t, cue(3) - 0.6, cue(3) + 0.1, EASE_IN_OUT);
  const m1 = ramp(t, -0.2, 1.0) * aOut;
  const tTr = wordOf(0, 'teras');
  const diag1 = ramp(t, wordOf(0, 'diagonalnya') - 0.4, wordOf(0, 'diagonalnya') + 0.4);
  const sum1 = ramp(t, wordOf(0, 'diagonalnya') + 0.2, wordOf(0, 'diagonalnya') + 1.0);
  const trLabel = ramp(t, tTr - 0.3, tTr + 0.5);
  const chiP = ramp(t, wordOf(1, 'chi') - 0.3, wordOf(1, 'chi') + 0.5, BACK);
  const tNew = wordOf(1, 'diganti');
  const m2 = ramp(t, tNew - 0.3, tNew + 0.7, BACK);
  const diag2 = ramp(t, tNew + 0.6, tNew + 1.2);
  const same = ramp(t, wordOf(1, 'tetap', 1) - 0.3, wordOf(1, 'tetap', 1) + 0.5, BACK);
  const chiOut = 1 - ramp(t, wordOf(1, 'tetap', 1) - 0.8, wordOf(1, 'tetap', 1) - 0.35, EASE_IN_OUT);
  // sekelas
  const clsIn = ramp(t, cue(2) - 0.3, cue(2) + 0.6);
  const pairOut = 1 - ramp(t, cue(2) - 0.6, cue(2) + 0.1, EASE_IN_OUT);
  const tSame = wordOf(2, 'sama');
  const clsChi = ramp(t, tSame - 0.3, tSame + 0.5, BACK);
  const sigs = ramp(t, wordOf(2, 'sudut') - 0.6, wordOf(2, 'sudut') + 0.3);

  // ---------- fase B: NH₃ & deret karakter ----------
  const bIn = ramp(t, cue(3) - 0.2, cue(3) + 0.7);
  const stripHead = (k: number) => ramp(t, wordOf(3, 'satu') - 0.3 + k * 0.25, wordOf(3, 'satu') + 0.3 + k * 0.25, BACK);
  const tE = wordOf(4, 'memindahkan', 0);
  const tChi3 = wordOf(4, 'tiga', 0);
  const tC3 = wordOf(4, 'tiga', 1);
  const tChi0 = wordOf(4, 'nol');
  const tS = wordOf(4, 'Sigma');
  const tChi1 = wordOf(4, 'satu', 1);
  const rot = ramp(t, tC3 - 0.1, tC3 + 1.4, EASE_IN_OUT) - ramp(t, tChi0 + 0.8, tS - 0.3, EASE_IN_OUT);
  const flip = ramp(t, tS - 0.1, tS + 1.3, EASE_IN_OUT);
  const eRing = ramp(t, tE - 0.3, tE + 0.4) * (1 - ramp(t, tC3 - 0.4, tC3));
  const sRing = ramp(t, tS + 1.0, tS + 1.6);
  const cellP = [ramp(t, tChi3 - 0.2, tChi3 + 0.4, BACK), ramp(t, tChi0 - 0.2, tChi0 + 0.4, BACK), ramp(t, tChi1 - 0.2, tChi1 + 0.4, BACK)];
  const colHi = [
    Math.min(ramp(t, tE - 0.3, tE + 0.3), 1 - ramp(t, tC3 - 0.4, tC3)),
    Math.min(ramp(t, tC3 - 0.3, tC3 + 0.3), 1 - ramp(t, tS - 0.4, tS)),
    Math.min(ramp(t, tS - 0.3, tS + 0.3), 1 - ramp(t, cue(5) - 0.2, cue(5) + 0.3)),
  ];
  const opLab = [eRing, Math.min(ramp(t, tC3 - 0.3, tC3 + 0.2), 1 - ramp(t, tS - 0.5, tS - 0.1)), Math.min(ramp(t, tS - 0.3, tS + 0.2), 1 - ramp(t, cue(5) - 0.3, cue(5) + 0.2))];
  // aturan praktis
  const rule = slot(t, cue(5) - 0.1, cue(6) - 0.1);
  const ruleDiag = ramp(t, wordOf(5, 'tetap') - 0.3, wordOf(5, 'tetap') + 0.5);
  const moved = ramp(t, wordOf(5, 'pindah') - 0.3, wordOf(5, 'pindah') + 0.5);
  // sidik jari
  const fp = ramp(t, wordOf(6, 'sidik', 0) - 0.4, wordOf(6, 'sidik', 0) + 0.6);
  const tabNote = ramp(t, wordOf(6, 'Tabel') - 0.3, wordOf(6, 'Tabel') + 0.5);

  const posB: V2[] = [0, 1, 2].map((k) => op2(op2(hpos(k), {k: 'C', ang: 120}, Math.max(0, rot)), {k: 's', phi: 90}, flip));
  const NX = 470;
  const NY = 440;
  const NR = 150;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <GcDefs />
        <Glow x={560} y={460} r={460} color="cyan" opacity={0.05 + 0.02 * Math.sin(t * 0.8)} />
        <Glow x={1400} y={430} r={440} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 1.1)} />
        <Motes x={140} y={200} w={1640} h={640} t={t} n={22} color={C.gold} opacity={0.3} />

        {/* ===== fase A ===== */}
        <g opacity={m1 * pairOut}>
          <TX x={520} y={220} parts={[['C'], ['3', 'sub'], ['  basis (φ'], ['1', 'sub'], [', φ'], ['2', 'sub'], [', φ'], ['3', 'sub'], [')']]} size={32} color={C.gold} italic />
          <Matrix x={520} y={420} m={PERM} cell={84} size={42} bracket={C.blue} diag={diag1} t={t} />
          <TX x={520} y={600} parts="teras = 0 + 0 + 0 = 0" size={36} color={C.gold} font="sans" weight={600} opacity={sum1} />
          <TX x={520} y={655} parts="teras = jumlah unsur diagonal" size={28} color={C.muted} font="sans" weight={500} opacity={trLabel} />
        </g>
        <g opacity={m2 * pairOut}>
          <path d="M760,420 L960,420" stroke={C.muted} strokeWidth={4} markerEnd="url(#arrow-muted)" />
          <TX x={860} y={385} parts="basis baru" size={26} color={C.muted} font="sans" weight={500} />
          <TX x={1290} y={220} parts={[['C'], ['3', 'sub'], ['  basis (s, e'], ['1', 'sub'], [', e'], ['2', 'sub'], [')']]} size={32} color={C.gold} italic />
          <Matrix x={1290} y={420} m={BLOCK} cell={84} size={42} bracket={C.blue} diag={diag2} t={t} />
          <TX x={1290} y={600} parts="teras = 1 − ½ − ½ = 0" size={36} color={C.gold} font="sans" weight={600} opacity={diag2} />
        </g>
        <g opacity={same * pairOut}>
          <rect x={700} y={710} width={520} height={86} rx={43} fill={C.mint} fillOpacity={0.1} stroke={C.mint} strokeWidth={2.5} />
          <TX x={960} y={753} parts="matriks berubah, χ tetap = 0" size={36} color={C.mint} font="sans" weight={600} />
        </g>

        {/* sekelas */}
        <g opacity={clsIn * aOut}>
          <TX x={480} y={230} parts={[['kelas {C'], ['3', 'sub'], [', C'], ['3', 'sub'], ['2', 'sup'], ['}']]} size={34} color={C.gold} italic />
          <TX x={330} y={330} parts={[['C'], ['3', 'sub']]} size={32} color={C.gold} italic />
          <Matrix x={330} y={460} m={PERM} cell={64} size={34} bracket={C.blue} diag={clsChi} t={t} />
          <TX x={640} y={330} parts={[['C'], ['3', 'sub'], ['2', 'sup']]} size={32} color={C.gold} italic />
          <Matrix x={640} y={460} m={PERM2} cell={64} size={34} bracket={C.blue} diag={clsChi} t={t} />
          <TX x={330} y={600} parts="χ = 0" size={36} color={C.muted} font="serif" italic opacity={clsChi} />
          <TX x={640} y={600} parts="χ = 0" size={36} color={C.muted} font="serif" italic opacity={clsChi} />
          <g opacity={sigs}>
            <TX x={1360} y={230} parts={[['kelas {σ'], ['v', 'sub'], [', σ'], ['v', 'sub'], ['′, σ'], ['v', 'sub'], ['″}']]} size={34} color={C.cyan} italic />
            {[0, 1, 2].map((k) => {
              const cx = 1110 + k * 250;
              const phi = [90, 210, 330][k];
              return (
                <g key={k}>
                  <MirrorLine cx={cx} cy={430} phi={phi} L={120} p={1} />
                  <TopNH3 cx={cx} cy={430} r={78} pos={[0, 1, 2].map((j) => hpos(j))} scale={0.6} hiNum={[0, 1, 2].map((j) => (j === k ? 1 : 0))} />
                  <TX x={cx} y={600} parts="χ = 1" size={36} color={C.mint} font="serif" italic />
                </g>
              );
            })}
            <TX x={1360} y={680} parts="tiap cermin membiarkan tepat satu H" size={28} color={C.muted} font="sans" weight={500} />
          </g>
        </g>

        {/* ===== fase B ===== */}
        <g opacity={bIn}>
          <MirrorLine cx={NX} cy={NY} phi={90} L={NR + 60} p={opLab[2]} label={OP.sv} labelOff={1.1} />
          <path d={`M${NX + 200},${NY - 60} A210,210 0 0 0 ${NX + 120},${NY - 175}`} fill="none" stroke={C.gold} strokeWidth={4} markerEnd="url(#arrow-gold)" opacity={opLab[1]} />
          <TopNH3 cx={NX} cy={NY} r={NR} pos={posB} scale={1.15} ghost={1} hiNum={[Math.max(eRing, sRing), eRing, eRing]} />
          <TX x={NX} y={NY + NR + 110} parts={[['basis: 1s H (φ'], ['1', 'sub'], [', φ'], ['2', 'sub'], [', φ'], ['3', 'sub'], [')']]} size={30} color={C.cyan} font="serif" italic />
          <TX x={NX} y={NY + NR + 160} parts="lingkaran emas = tetap di tempat" size={26} color={C.gold} font="sans" weight={500} opacity={Math.max(eRing, sRing)} />
        </g>
        <TableFrame g={SG} p={bIn} accent={C.blue} />
        <g opacity={bIn}>
          <TX x={SG.cx[0]} y={SG.cy[0]} parts={[['C'], ['3v', 'sub']]} size={36} color={C.violet} italic />
          <TX x={SG.cx[1]} y={SG.cy[0]} parts="E" size={36} color={C.ink} italic opacity={stripHead(0)} />
          <TX x={SG.cx[2]} y={SG.cy[0]} parts={[['2C'], ['3', 'sub']]} size={36} color={C.gold} italic opacity={stripHead(1)} />
          <TX x={SG.cx[3]} y={SG.cy[0]} parts={[['3σ'], ['v', 'sub']]} size={36} color={C.cyan} italic opacity={stripHead(2)} />
          <TX x={SG.cx[0]} y={SG.cy[1]} parts={[['Γ'], ['1s H', 'sub']]} size={36} color={C.blue} italic />
          {[0, 1, 2].map((k) => (
            <CellHi key={k} g={SG} r0={0} c0={k + 1} r1={1} p={colHi[k]} color={C.gold} fill={0.1} />
          ))}
          {CHI.map((v, k) => (
            <TX key={k} x={SG.cx[k + 1]} y={SG.cy[1]} parts={v} size={46} color={v === '0' ? C.muted : v === '1' ? C.mint : C.ink} font="serif" weight={600} opacity={cellP[k]} />
          ))}
          <TX x={SG.x + SG.W / 2} y={SG.y + SG.H + 40} parts="satu angka per kelas" size={28} color={C.muted} font="sans" weight={500} opacity={stripHead(2)} />
        </g>
        {/* aturan praktis: matriks σv */}
        <g opacity={rule}>
          <TX x={1180} y={580} parts={[['σ'], ['v', 'sub'], [' =']]} size={36} color={C.cyan} italic anchor="end" />
          <Matrix x={1340} y={600} m={SIG} cell={70} size={36} bracket={C.blue} col={(r, c) => (r === c && r === 0 ? C.mint : SIG[r][c] === 1 ? C.amber : C.muted)} />
          <circle cx={1270} cy={530} r={30} fill="none" stroke={C.mint} strokeWidth={3} opacity={ruleDiag} />
          <TX x={1500} y={560} parts="H1 tetap → 1 di diagonal" size={28} color={C.mint} font="sans" weight={500} anchor="start" opacity={ruleDiag} />
          <TX x={1500} y={640} parts="H2 ↔ H3 pindah → di luar" size={28} color={C.amber} font="sans" weight={500} anchor="start" opacity={moved} />
        </g>
        {/* sidik jari */}
        <g opacity={fp}>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <ellipse
              key={k}
              cx={SG.cx[2] + 85}
              cy={SG.cy[1]}
              rx={150 + k * 34}
              ry={60 + k * 18}
              fill="none"
              stroke={C.gold}
              strokeWidth={2}
              strokeDasharray={`${40 + k * 10} 14`}
              strokeDashoffset={-t * (12 + k * 3)}
              opacity={0.25 - k * 0.03}
            />
          ))}
        </g>
      </Stage>
      <Formula x={1415} y={650} p={ramp(t, wordOf(6, 'sidik', 0) - 0.3, wordOf(6, 'sidik', 0) + 0.6)} accent={C.gold} size={58} caption={<span style={{opacity: tabNote}}>tabel karakter = daftar sidik jari semua irep</span>}>
        <span style={{fontFamily: FONT.sans}}>sidik jari: </span>
        <b>(3, 0, 1)</b>
      </Formula>
      <Formula x={960} y={830} p={chiP * chiOut} accent={C.gold} size={56}>
        <span style={{fontFamily: FONT.sans, fontSize: 40}}>karakter </span>
        <i>χ</i>(<i>R</i>) = <span style={{fontFamily: FONT.sans, fontSize: 40}}>teras</span> <i style={{color: C.blue}}>D</i>(<i>R</i>)
      </Formula>
    </AbsoluteFill>
  );
};
