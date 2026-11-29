import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage, Sub, V} from '../components/primitives';
import {type Cam, type V3, proj, Render3D, rotZ, VbDefs} from '../components/vbC';
import {SyDefs} from '../components/syC';
import {CharGrid, StepTag, pulse} from '../components/gD';
import {IREP_COL, SlowTag, type Parts, Tx, displace, molE, tfMol, triad, waterModeYZ, waterYZ} from '../components/gE';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 38: karakter Γ₃N. Hanya atom yang tetap menyumbang; sumbangan per atom = teras matriks 3×3
// (E 3, C₂ −1, C₃ 0, σ 1, i −3, S₄ −1). H₂O (bidang yz): Γ₃N = 9, −1, 1, 3 → 3A₁ + A₂ + 2B₁ + 3B₂;
// − Γtrans (A₁ + B₁ + B₂) − Γrot (A₂ + B₁ + B₂) = Γvib = 2A₁ + B₂.

const W = waterYZ(true);
type OpK = 'E' | 'C2' | 'sxz' | 'syz';
const opTf = (k: OpK, u: number) => (v: V3): V3 =>
  k === 'C2' ? rotZ(v, Math.PI * u) : k === 'sxz' ? [v[0], v[1] * (1 - 2 * u), v[2]] : k === 'syz' ? [v[0] * (1 - 2 * u), v[1], v[2]] : v;

// atom yang tetap (indeks O, H1, H2) untuk tiap operasi
const FIXED: Record<OpK, boolean[]> = {E: [true, true, true], C2: [true, false, false], sxz: [true, false, false], syz: [true, true, true]};

/** Matriks 3×3 sederhana dalam SVG. */
const Mat3: React.FC<{x: number; y: number; vals: number[]; p: number; diag?: number; cell?: number}> = ({x, y, vals, p, diag = 0, cell = 64}) => {
  if (p <= 0.002) return null;
  const w = cell * 3;
  return (
    <g opacity={Math.min(1, p * 1.3)}>
      <path d={`M${x + 14},${y - 8} L${x},${y - 8} L${x},${y + w + 8} L${x + 14},${y + w + 8}`} fill="none" stroke={C.blue} strokeWidth={4} />
      <path d={`M${x + w - 14},${y - 8} L${x + w},${y - 8} L${x + w},${y + w + 8} L${x + w - 14},${y + w + 8}`} fill="none" stroke={C.blue} strokeWidth={4} />
      {diag > 0.01 ? (
        <line x1={x + cell * 0.5} y1={y + cell * 0.5} x2={x + cell * 2.5} y2={y + cell * 2.5} stroke={C.gold} strokeWidth={cell * 0.78} strokeLinecap="round" opacity={0.18 * diag} />
      ) : null}
      {vals.map((v, i) => {
        const r = Math.floor(i / 3);
        const c = i % 3;
        const col = r === c ? (v > 0 ? C.mint : v < 0 ? C.red : C.muted) : C.muted;
        return (
          <text key={i} x={x + cell * (c + 0.5)} y={y + cell * (r + 0.5)} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontSize={36} fontWeight={600} fill={col}>
            {v < 0 ? `−${-v}` : v}
          </text>
        );
      })}
    </g>
  );
};

const OPS_HEAD: Parts[] = [[['E']], [['C'], ['2', 'sub']], [['σ'], ['v', 'sub'], ['(xz)']], [['σ′'], ['v', 'sub'], ['(yz)']]];
const CONTRIB: {op: Parts; v: number}[] = [
  {op: [['E']], v: 3},
  {op: [['C'], ['2', 'sub']], v: -1},
  {op: [['C'], ['3', 'sub']], v: 0},
  {op: [['σ']], v: 1},
  {op: [['i']], v: -3},
  {op: [['S'], ['4', 'sub']], v: -1},
];
const IREPS: {k: 'a1' | 'a2' | 'b1' | 'b2'; lab: Parts; n0: number}[] = [
  {k: 'a1', lab: [['A'], ['1', 'sub']], n0: 3},
  {k: 'a2', lab: [['A'], ['2', 'sub']], n0: 1},
  {k: 'b1', lab: [['B'], ['1', 'sub']], n0: 2},
  {k: 'b2', lab: [['B'], ['2', 'sub']], n0: 3},
];
const BX = [990, 1200, 1410, 1620];

export const Gamma3N: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);
  const fadeAt = (a: number, d = 0.5) => 1 - ramp(t, a - d, a, EASE_IN_OUT);

  /* ---------------- jadwal operasi molekul ---------------- */
  // fase 1: C₂ (baris 1–2); fase 2: E, C₂, σv(xz), σ′v(yz) (baris 4–5)
  const segs: {k: OpK; a: number; b: number}[] = [
    {k: 'C2', a: cue(1) + 0.3, b: cue(3) - 0.2},
    {k: 'E', a: wordOf(4, 'E'), b: wordOf(4, 'dua') - 0.6},
    {k: 'C2', a: wordOf(4, 'dua') - 0.2, b: cue(5) - 0.5},
    {k: 'sxz', a: cue(5), b: wordOf(5, 'aksen') - 0.4},
    {k: 'syz', a: wordOf(5, 'aksen'), b: wordOf(5, 'Gamma') + 0.2},
  ];
  let tf = (v: V3) => v;
  let curK: OpK = 'E';
  let hold = 0;
  for (const s of segs) {
    const up = ramp(t, s.a, s.a + 1.3, EASE_IN_OUT);
    const down = ramp(t, s.b - 1.0, s.b, EASE_IN_OUT);
    const u = Math.max(0, up - down);
    if (t >= s.a - 0.1 && t <= s.b + 0.1) {
      tf = opTf(s.k, u);
      curK = s.k;
      hold = Math.min(ramp(t, s.a + 1.0, s.a + 1.5), 1 - ramp(t, s.b - 1.2, s.b - 0.8, EASE_IN_OUT));
    }
  }
  const mol = tfMol(W, tf);
  const dirs = [tf([1, 0, 0]), tf([0, 1, 0]), tf([0, 0, 1])] as [V3, V3, V3];

  /* ---------------- fase & panel ---------------- */
  const molOn = ramp(t, 0, 0.9);
  const triadP = [0, 1, 2].map((k) => ap(wordOf(0, 'panah') + 0.35 * k));
  const basis = Math.min(ap(wordOf(0, 'basis')), fadeAt(cue(1) + 0.4));
  const opsRibbon = Math.min(ap(wordOf(0, 'hitung')), fadeAt(cue(1) + 0.6));
  // baris 1: kunci
  const keyCard = slot(t, cue(1) - 0.1, wordOf(2, 'matriks') - 0.2);
  const tagMoved = ap(wordOf(1, 'menyumbang', 0)) * (1 - ramp(t, cue(3) - 1.4, cue(3) - 0.8, EASE_IN_OUT));
  const tagFixed = ap(wordOf(1, 'Hanya')) * (1 - ramp(t, cue(3) - 1.4, cue(3) - 0.8, EASE_IN_OUT));
  // baris 2: matriks C₂ pada O
  const matP = Math.min(ap(wordOf(2, 'matriks')), fadeAt(cue(3) + 0.2, 0.6));
  const matDiag = ap(wordOf(2, 'teras'));
  const trForm = Math.min(ap(wordOf(2, 'Satu')), fadeAt(cue(3) + 0.2, 0.6));
  const trVal = ap(wordOf(2, 'putaran'));
  // baris 3: tabel sumbangan
  const contribIn = ramp(t, cue(3) - 0.2, cue(3) + 0.6) * fadeAt(cue(4) + 0.2, 0.7);
  const cT = [wordOf(3, 'tiga', 0), wordOf(3, 'minus', 0), wordOf(3, 'nol'), wordOf(3, 'sigma'), wordOf(3, 'minus', 1), wordOf(3, 'minus', 2)];
  const ruleCard = slot(t, wordOf(3, 'Rumusnya') - 0.2, cue(6) - 0.2);
  // baris 4–5: tabel air
  const gridIn = ramp(t, cue(4) - 0.1, cue(4) + 0.8) * fadeAt(cue(6) + 0.4, 0.8);
  const nT = [wordOf(4, 'tiga', 0), wordOf(4, 'oksigen'), wordOf(5, 'oksigen'), wordOf(5, 'ketiga')];
  const sT = [wordOf(4, 'kali', 0), wordOf(4, 'kali', 1), wordOf(5, 'satu', 0) - 0.3, wordOf(5, 'tiga', 0) - 0.3];
  const xT = [wordOf(4, 'sembilan'), wordOf(4, 'minus', 1), wordOf(5, 'satu', 0), wordOf(5, 'tiga', 0)];
  const colOfOp = curK === 'E' ? 0 : curK === 'C2' ? 1 : curK === 'sxz' ? 2 : 3;
  const phase2 = ramp(t, cue(4) - 0.3, cue(4) + 0.2);
  const gammaLine = ap(wordOf(5, 'Gamma'), 0.6);
  const gammaY = mix(700, 236, ramp(t, cue(6) - 0.2, cue(6) + 0.8, EASE_IN_OUT));
  // baris 6–7: token irep
  const boxIn = ramp(t, cue(6) + 0.1, cue(6) + 0.9);
  const fillT = [wordOf(6, 'tiga', 0), wordOf(6, 'satu', 1), wordOf(6, 'dua', 1), wordOf(6, 'tiga', 1)];
  const check = Math.min(ap(wordOf(6, 'sembilan')), fadeAt(cue(7) + 0.6, 0.6));
  const trRow = ap(wordOf(7, 'translasi'));
  const roRow = ap(wordOf(7, 'rotasi'));
  // waktu pengurangan: [irep, waktu, jenis]
  const tr = {a1: wordOf(7, 'satu', 0), b1: wordOf(7, 'satu', 1), b2: wordOf(7, 'dua', 0)};
  const ro = {b2: wordOf(7, 'dua', 1), b1: wordOf(7, 'satu', 2), a2: wordOf(7, 'dua', 2)};
  const removals: Record<string, {at: number; col: string}[]> = {
    a1: [{at: tr.a1, col: C.mint}],
    a2: [{at: ro.a2, col: C.gold}],
    b1: [{at: tr.b1, col: C.mint}, {at: ro.b1, col: C.gold}],
    b2: [{at: tr.b2, col: C.mint}, {at: ro.b2, col: C.gold}],
  };
  const result = ap(wordOf(7, 'getaran'), 0.7);
  const tGuess = wordOf(7, 'Persis');
  const modesOn = ap(tGuess - 0.4, 0.8);

  /* ---------------- kamera ---------------- */
  const cam: Cam = {cx: 470, cy: 470, s: 250, yaw: -Math.PI / 2 + 0.42 + 0.12 * Math.sin(t * 0.25), pitch: -0.18, persp: 9};
  const bigMolOn = molOn * (1 - modesOn);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={470} y={470} r={380} color="cyan" opacity={0.08 * molOn} />

        {/* ===== molekul besar dengan 9 panah ===== */}
        <g opacity={bigMolOn}>
          {(() => {
            const A = proj([0, 0, -1.25], cam);
            const B = proj([0, 0, 1.15], cam);
            const showAx = Math.max(curK === 'C2' ? hold : 0, 0);
            return (
              <g opacity={showAx}>
                <line x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} stroke={C.gold} strokeWidth={4} strokeDasharray="14 9" strokeLinecap="round" />
                <Tx x={B.X + 34} y={B.Y + 6} parts={[['C'], ['2', 'sub']]} size={32} color={C.gold} font="serif" italic />
              </g>
            );
          })()}
          <Render3D
            items={[
              ...molE(cam, mol),
              ...mol.atoms.flatMap((a, k) => triad(cam, {pos: a.pos, len: 0.52, opacity: triadP[k], start: k ? 0.2 : 0.28, dirs})),
            ]}
          />
          {/* penanda tetap / pindah */}
          {mol.atoms.map((a, k) => {
            const p = proj(a.pos, cam);
            const fixed = FIXED[curK][k];
            const ph1 = k === 0 ? tagFixed : tagMoved;
            const ph2 = phase2 * hold;
            const ringOp = Math.max(ph1 * (k === 0 ? 1 : 0), ph2 * (fixed ? 1 : 0));
            const xOp = Math.max(ph1 * (k === 0 ? 0 : 1), ph2 * (fixed ? 0 : 1));
            return (
              <g key={k}>
                <circle cx={p.X} cy={p.Y} r={k === 0 ? 58 : 44} fill="none" stroke={C.mint} strokeWidth={4} opacity={ringOp} />
                <g opacity={xOp} transform={`translate(${p.X + (k === 0 ? 0 : k === 1 ? -70 : 70)} ${p.Y + 88})`}>
                  <rect x={-58} y={-20} width={116} height={40} rx={20} fill={`${C.red}22`} stroke={C.red} strokeWidth={2} />
                  <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={22} fontWeight={700} fill={C.red}>
                    pindah → 0
                  </text>
                </g>
                <g opacity={ringOp} transform={`translate(${p.X} ${p.Y - (k === 0 ? 84 : 66)})`}>
                  <rect x={-50} y={-20} width={100} height={40} rx={20} fill={`${C.mint}22`} stroke={C.mint} strokeWidth={2} />
                  <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={22} fontWeight={700} fill={C.mint}>
                    tetap
                  </text>
                </g>
              </g>
            );
          })}
          <Label x={470} y={830} size={30} color={C.muted} opacity={basis}>
            3 atom × 3 panah = 9 fungsi basis
          </Label>
        </g>

        {/* ===== baris 0: pita operasi ===== */}
        <g opacity={opsRibbon}>
          <StepTag x={1340} y={250} text="hitung χ untuk tiap operasi" p={1} color={C.blue} />
          {OPS_HEAD.map((h, i) => (
            <g key={i} opacity={ap(wordOf(0, 'hitung') + 0.25 * i)}>
              <rect x={985 + i * 180} y={330} width={150} height={92} rx={18} fill="rgba(10,14,30,0.75)" stroke={C.faint} strokeWidth={2} />
              <Tx x={1060 + i * 180} y={376} parts={h} size={i < 2 ? 40 : 30} color={C.ink} font="serif" italic />
            </g>
          ))}
        </g>

        {/* ===== baris 1: kunci ===== */}
        <g opacity={keyCard}>
          <rect x={940} y={260} width={860} height={300} rx={24} fill="rgba(10,14,30,0.78)" stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} />
          <StepTag x={1370} y={260} text="KUNCI" p={1} />
          <Label x={1370} y={350} size={36} color={C.red} weight={600} opacity={ap(wordOf(1, 'berpindah'))}>
            atom pindah → angkanya di luar diagonal
          </Label>
          <Label x={1370} y={410} size={30} color={C.muted} opacity={ap(wordOf(1, 'teras'))}>
            sumbangan ke teras: 0
          </Label>
          <Label x={1370} y={490} size={36} color={C.mint} weight={600} opacity={ap(wordOf(1, 'Hanya'))}>
            hanya atom tetap yang menyumbang
          </Label>
        </g>

        {/* ===== baris 2: matriks C₂ pada atom O ===== */}
        <g opacity={matP}>
          <Label x={1150} y={250} size={28} color={C.blue} weight={600}>
            panah O oleh C₂: x → −x, y → −y, z → z
          </Label>
          <Mat3 x={1000} y={300} vals={[-1, 0, 0, 0, -1, 0, 0, 0, 1]} p={1} diag={matDiag} />
          <Label x={1150} y={540} size={30} color={C.gold} opacity={matDiag}>
            teras = −1 − 1 + 1 = −1
          </Label>
        </g>
        <g opacity={trForm}>
          <Tx x={1570} y={380} parts={[['Tr C(θ) = 1 + 2 cos θ']]} size={36} color={C.ink} font="serif" italic />
          <Tx x={1570} y={450} parts={[['θ = 180° → 1 + 2(−1) = −1']]} size={30} color={C.gold} font="serif" opacity={trVal} />
        </g>

        {/* ===== baris 3: sumbangan per atom ===== */}
        <g opacity={contribIn}>
          <StepTag x={1360} y={560} text="sumbangan per atom tetap" p={1} color={C.gold} />
          {CONTRIB.map((c, i) => {
            const p = ap(cT[i]);
            const x = 960 + i * 136;
            const col = c.v > 0 ? C.mint : c.v < 0 ? C.red : C.muted;
            return (
              <g key={i} opacity={p} transform={`translate(0 ${(1 - p) * 16})`}>
                <rect x={x} y={600} width={120} height={180} rx={18} fill="rgba(10,14,30,0.78)" stroke={col} strokeOpacity={0.55} strokeWidth={2} />
                <Tx x={x + 60} y={648} parts={c.op} size={36} color={C.ink} font="serif" italic />
                <line x1={x + 18} y1={684} x2={x + 102} y2={684} stroke={C.faint} strokeWidth={2} />
                <Tx x={x + 60} y={732} parts={[[c.v < 0 ? `−${-c.v}` : String(c.v)]]} size={46} color={col} font="serif" />
              </g>
            );
          })}
        </g>

        {/* ===== baris 4–5: tabel air ===== */}
        <CharGrid
          x={900}
          y={236}
          cw={[240, 150, 150, 180, 180]}
          hh={80}
          rh={76}
          head={[[['H'], ['2', 'sub'], ['O']], ...OPS_HEAD]}
          rows={[
            {lab: [['atom tetap']], labCol: C.muted, cells: [{v: 3, color: C.ink}, {v: 1, color: C.ink}, {v: 1, color: C.ink}, {v: 3, color: C.ink}]},
            {lab: [['× sumbangan']], labCol: C.muted, cells: [{v: 3}, {v: -1}, {v: 1}, {v: 1}]},
            {lab: [['χ'], ['3N', 'sub']], labCol: C.gold, cells: [{v: 9}, {v: -1}, {v: 1}, {v: 3}]},
          ]}
          frame={gridIn}
          opacity={gridIn}
          hp={() => 1}
          lp={() => 1}
          cp={(r, c) => ap(r === 0 ? nT[c] : r === 1 ? sT[c] : xT[c], 0.4)}
          colLit={(c) => (c === colOfOp + 1 ? hold * phase2 : 0)}
          colLitCol={C.blue}
          rowLit={(r) => (r === 2 ? pulse(t, wordOf(5, 'Gamma'), 2.4) : 0)}
          size={36}
          headSize={30}
          t={t}
        />

        {/* ===== baris 6–7: token irep ===== */}
        <g opacity={boxIn}>
          {IREPS.map((I, b) => {
            const col = IREP_COL[I.k];
            const rem = removals[I.k];
            const fillP = ap(fillT[b]);
            const final = I.n0 - rem.length;
            // angka jumlah (silang-pudar per tahap)
            const stages = [I.n0, ...rem.map((_, j) => I.n0 - j - 1)];
            const sw = [0, ...rem.map((r) => ramp(t, r.at - 0.1, r.at + 0.35))];
            return (
              <g key={b}>
                <Tx x={BX[b]} y={330} parts={I.lab} size={40} color={col} font="serif" italic />
                <rect x={BX[b] - 88} y={360} width={176} height={150} rx={20} fill="rgba(10,14,30,0.75)" stroke={col} strokeOpacity={0.5 + 0.4 * result * (final > 0 ? 1 : 0)} strokeWidth={2.5} />
                {Array.from({length: I.n0}, (_, j) => {
                  const pIn = ramp(t, fillT[b] - 0.2 + 0.18 * j, fillT[b] + 0.3 + 0.18 * j, BACK);
                  // token terakhir dihapus lebih dulu
                  const ri = I.n0 - 1 - j;
                  const r = rem[ri];
                  const gone = r ? ramp(t, r.at - 0.1, r.at + 0.7, EASE_IN_OUT) : 0;
                  const flash = r ? pulse(t, r.at, 0.9) : 0;
                  const cx = BX[b] + (j - (I.n0 - 1) / 2) * 50;
                  const cy = 435 - 46 * gone;
                  return (
                    <g key={j} opacity={pIn * (1 - gone)}>
                      <circle cx={cx} cy={cy} r={20 + 6 * flash} fill={col} fillOpacity={0.35} stroke={r ? interpolateCol(flash, col, r.col) : col} strokeWidth={3 + 3 * flash} />
                    </g>
                  );
                })}
                {stages.map((n, j) => {
                  const w = (j === 0 ? fillP : sw[j]) * (j + 1 < stages.length ? 1 - sw[j + 1] : 1);
                  return (
                    <Tx key={j} x={BX[b]} y={548} parts={[[String(n)]]} size={34} color={n === 0 ? C.muted : C.ink} font="mono" opacity={w} />
                  );
                })}
              </g>
            );
          })}
          <Label x={1305} y={606} size={30} color={C.mint} opacity={check}>
            3 + 1 + 2 + 3 = 9 ✓
          </Label>
        </g>

        {/* baris pengurangan */}
        <g opacity={trRow * boxIn}>
          <Tx x={900} y={650} anchor="start" parts={[['− translasi (x, y, z): A'], ['1', 'sub'], [' + B'], ['1', 'sub'], [' + B'], ['2', 'sub']]} size={32} color={C.mint} font="serif" />
        </g>
        <g opacity={roRow * boxIn}>
          <Tx x={900} y={716} anchor="start" parts={[['− rotasi (R'], ['x', 'sub'], [', R'], ['y', 'sub'], [', R'], ['z', 'sub'], ['): B'], ['2', 'sub'], [' + B'], ['1', 'sub'], [' + A'], ['2', 'sub']]} size={32} color={C.gold} font="serif" />
        </g>

        {/* ===== akhir: tiga mode kecil ===== */}
        {(['sym', 'bend', 'asym'] as const).map((k, i) => {
          const op = modesOn * ap(tGuess - 0.3 + 0.3 * i);
          if (op <= 0.003) return null;
          const c: Cam = {cx: 190 + i * 285, cy: 470, s: 118, yaw: -Math.PI / 2 + 0.3, pitch: -0.12, persp: 9};
          const m = displace(W, waterModeYZ(k), 0.11, Math.sin(t * 2 * Math.PI * (0.5 + 0.06 * i)));
          return (
            <g key={k} opacity={op}>
              <Render3D items={molE(c, m)} />
              <Tx x={190 + i * 285} y={620} parts={k === 'asym' ? [['b'], ['2', 'sub']] : [['a'], ['1', 'sub']]} size={36} color={k === 'asym' ? IREP_COL.b2 : IREP_COL.a1} font="serif" italic />
            </g>
          );
        })}
        <SlowTag x={120} y={300} t={t} opacity={modesOn} />
      </Stage>

      {/* kartu rumus karakter */}
      <Formula x={470} y={830} p={Math.min(ruleCard, 1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT))} size={44} accent={C.gold}>
        <V>χ</V>(<V>R</V>) = <V>N</V>
        <Sub>tetap</Sub> × sumbangan
      </Formula>
      <Formula x={1340} y={gammaY} p={gammaLine * (1 - result * 0)} size={46} accent={C.gold}>
        Γ<Sub>3N</Sub> = (9, −1, 1, 3)
      </Formula>
      <Formula x={1290} y={830} p={result} size={56} accent={C.mint} caption="persis tiga mode yang kita tebak">
        Γ<Sub>vib</Sub> = 2<V>A</V>
        <Sub>1</Sub> + <V>B</V>
        <Sub>2</Sub>
      </Formula>
    </AbsoluteFill>
  );
};

// warna kontinu antara dua warna hex
const interpolateCol = (p: number, a: string, b: string) => {
  const q = Math.max(0, Math.min(1, p));
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = h(a);
  const B = h(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * q)).join(',')})`;
};
