import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Glow, Label, Stage, Sub} from '../components/primitives';
import {ColVec, Hand, Mat3} from '../components/gB';
import {proj, Render3D, rotZ, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 08: operasi sebagai matriks. Turunan matriks putaran (ρ, φ, θ) → Cₙ(z), Sₙ(z); σ(xy) = diag(1,1,−1); i = −I; E = I;
// det +1 (sejati) / −1 (tak sejati, tangan kanan → kiri); Tr C(θ) = 1 + 2cosθ, Tr S(θ) = −1 + 2cosθ.
const deg = Math.PI / 180;
const PHI0 = 25 * deg;
const TH = 55 * deg;
const O2 = {x: 450, y: 540};
const RR = 210;
const RX = 1370; // pusat panel kanan

const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;
const cs = (s: string, a = 'θ') => (
  <>
    {s} {it(a)}
  </>
);
const Line: React.FC<{p: number; children: React.ReactNode; size?: number; color?: string; dy?: number}> = ({p, children, size = 56, color = C.ink, dy = 14}) => (
  <div style={{opacity: p, transform: `translateY(${(1 - p) * dy}px)`, fontSize: size, color, fontFamily: FONT.serif, lineHeight: 1.3, whiteSpace: 'nowrap', textAlign: 'center'}}>{children}</div>
);

export const Matrix: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);

  /* ================= panel 2D (baris 0–2) ================= */
  const p2D = ramp(t, -0.3, 0.9) * (1 - ramp(t, cue(3) - 0.4, cue(3) + 0.5, EASE_IN_OUT));
  void wordOf(0, 'memindahkan');
  const ptIn = ramp(t, 0.2, 1.0, BACK);
  const tBaru = wordOf(0, 'baru');
  const prev = ramp(t, tBaru - 0.4, tBaru + 1.2, EASE_IN_OUT) * (1 - ramp(t, cue(1) - 0.3, cue(1) + 0.4, EASE_IN_OUT));
  const tRho = wordOf(1, 'rho', 0);
  const rhoP = ramp(t, tRho - 0.3, tRho + 0.7);
  const tSud = wordOf(1, 'sudut');
  const phiP = ramp(t, tSud - 0.2, tSud + 0.8);
  const projX = ramp(t, wordOf(1, 'cos') - 0.5, wordOf(1, 'cos') + 0.4);
  const projY = ramp(t, wordOf(1, 'sin') - 0.5, wordOf(1, 'sin') + 0.4);
  const tRot = wordOf(2, 'diputar');
  const rotP = ramp(t, tRot - 0.1, tRot + 1.8, EASE_IN_OUT);
  const sumP = ramp(t, wordOf(2, 'plus', 0) - 0.3, wordOf(2, 'plus', 0) + 0.5);
  const ang = PHI0 + TH * rotP;
  const P2 = (a: number, r = 1): [number, number] => [O2.x + RR * r * Math.cos(a), O2.y - RR * r * Math.sin(a)];
  const [px, py] = P2(ang);
  const [gx, gy] = P2(PHI0 + TH * prev);
  const arc = (a0: number, a1: number, r: number) => {
    const n = 40;
    return Array.from({length: n + 1}, (_, i) => {
      const [x, y] = P2(a0 + ((a1 - a0) * i) / n, r);
      return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  };

  /* ================= panel 3D (baris 3–5) ================= */
  const p3D = ramp(t, cue(3) - 0.3, cue(3) + 0.6) * (1 - ramp(t, wordOf(6, 'plus') - 0.9, wordOf(6, 'plus') - 0.2, EASE_IN_OUT));
  const cam: Cam = {cx: 470, cy: 560, s: 190, yaw: -0.55 + 0.12 * Math.sin(t * 0.3), pitch: -0.42, persp: 9};
  const P0: V3 = [Math.cos(PHI0), Math.sin(PHI0), 0.85];
  // fase A: Cₙ lalu Sₙ (baris 3)
  const cRot = ramp(t, wordOf(3, 'Koordinat') - 0.1, wordOf(3, 'Koordinat') + 1.8, EASE_IN_OUT);
  const sRef = ramp(t, wordOf(3, 'pembalikan') - 0.2, wordOf(3, 'pembalikan') + 1.2, EASE_IN_OUT);
  const rz = rotZ(P0, TH * cRot);
  const pA: V3 = [rz[0], rz[1], rz[2] * (1 - 2 * sRef)];
  const opA = ramp(t, cue(3) - 0.2, cue(3) + 0.5) * (1 - ramp(t, cue(4) - 0.5, cue(4), EASE_IN_OUT));
  // fase B: σ(xy) (baris 4)
  const tSig = wordOf(4, 'Sigma');
  const sigP = ramp(t, tSig - 0.2, tSig + 1.3, EASE_IN_OUT);
  const pB: V3 = [P0[0], P0[1], P0[2] * (1 - 2 * sigP)];
  const opB = ramp(t, cue(4) - 0.1, cue(4) + 0.5) * (1 - ramp(t, cue(5) - 0.5, cue(5), EASE_IN_OUT));
  const planeFlash = ramp(t, wordOf(4, 'Pencerminan') - 0.3, wordOf(4, 'Pencerminan') + 0.6);
  // fase C: i dan E (baris 5)
  const tInv = wordOf(5, 'Inversi');
  const invP = ramp(t, tInv - 0.1, tInv + 1.5, EASE_IN_OUT);
  const pC: V3 = [P0[0] * (1 - 2 * invP), P0[1] * (1 - 2 * invP), P0[2] * (1 - 2 * invP)];
  const opC = ramp(t, cue(5) - 0.1, cue(5) + 0.5);
  const tE = wordOf(5, 'dan');
  const eFlash = Math.sin(Math.PI * ramp(t, tE - 0.1, tE + 1.6, (x) => x));
  const planeOp = Math.max(0.35 * ramp(t, cue(3), cue(3) + 0.8), planeFlash) * (1 - 0.7 * ramp(t, cue(5) - 0.4, cue(5) + 0.4));

  const ax = (a: V3, b: V3, col: string, op: number): Item => {
    const A = proj(a, cam);
    const B = proj(b, cam);
    return {depth: (A.depth + B.depth) / 2 + 0.5, el: <line x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} stroke={col} strokeWidth={2.5} opacity={op} strokeLinecap="round" />};
  };
  const disk = (() => {
    const n = 48;
    const pts = Array.from({length: n}, (_, i) => proj([1.35 * Math.cos((2 * Math.PI * i) / n), 1.35 * Math.sin((2 * Math.PI * i) / n), 0], cam));
    return {depth: 1.5, el: <polygon points={pts.map((q) => `${q.X.toFixed(1)},${q.Y.toFixed(1)}`).join(' ')} fill={C.cyan} fillOpacity={0.12 * planeOp} stroke={C.cyan} strokeOpacity={0.6 * planeOp} strokeWidth={2} />};
  })();
  const ptItem = (q: V3, col: string, op: number, r = 13): Item | null => {
    if (op <= 0.003) return null;
    const Q = proj(q, cam);
    return {
      depth: Q.depth - 0.5,
      el: (
        <g opacity={op}>
          <circle cx={Q.X} cy={Q.Y} r={r * 2.4} fill={col} opacity={0.14 + 0.08 * pulse} />
          <circle cx={Q.X} cy={Q.Y} r={r} fill={col} stroke="#fff" strokeWidth={2} />
        </g>
      ),
    };
  };
  const dropLine = (q: V3, col: string, op: number): Item | null => {
    if (op <= 0.003) return null;
    const A = proj(q, cam);
    const B = proj([q[0], q[1], 0], cam);
    return {depth: A.depth, el: <line x1={A.X} y1={A.Y} x2={B.X} y2={B.Y} stroke={col} strokeWidth={2.5} strokeDasharray="6 6" opacity={op * 0.8} />};
  };
  const ringZ = (() => {
    const n = 60;
    const pts = Array.from({length: n + 1}, (_, i) => proj([Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n), 0.85], cam));
    const op = opA * ramp(t, wordOf(3, 'Koordinat') - 0.3, wordOf(3, 'Koordinat') + 0.5) * (1 - sRef * 0.6);
    return {depth: 0, el: <path d={pts.map((q, i) => `${i ? 'L' : 'M'}${q.X.toFixed(1)},${q.Y.toFixed(1)}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={2} strokeDasharray="4 7" opacity={0.7 * op} />};
  })();
  const items3: (Item | null)[] = [
    disk,
    ax([-1.6, 0, 0], [1.6, 0, 0], C.muted, 0.8),
    ax([0, -1.6, 0], [0, 1.6, 0], C.muted, 0.8),
    ax([0, 0, -1.4], [0, 0, 1.5], interpolateZ(opA), 0.9),
    ringZ,
    ptItem(P0, C.muted, 0.35 * Math.max(opA, opB, opC)),
    ptItem(pA, interpolateA(sRef), opA),
    dropLine(pA, C.gold, opA * ramp(t, wordOf(3, 'berubah') - 0.3, wordOf(3, 'berubah') + 0.4)),
    ptItem(pB, C.cyan, opB),
    dropLine(pB, C.cyan, opB),
    ptItem(pC, C.pink, opC * (1 + 0.0 * eFlash)),
  ];
  // garis inversi melalui pusat
  const iA = proj(P0, cam);
  const iB = proj([-P0[0], -P0[1], -P0[2]], cam);
  const oC = proj([0, 0, 0], cam);
  const lab3 = (q: V3, txt: string, col: string, op: number, dx = 34, dy = -30) => {
    const Q = proj(q, cam);
    return (
      <Label x={Q.X + dx} y={Q.Y + dy} size={30} color={col} opacity={op} weight={600} font="serif" italic anchor="start">
        {txt}
      </Label>
    );
  };

  /* ================= kartu kanan ================= */
  const tLin = wordOf(0, 'linear');
  const cardA = slot(t, tLin - 0.4, cue(1) + 0.2);
  const cardAmat = ramp(t, wordOf(0, 'matriks') - 0.3, wordOf(0, 'matriks') + 0.5);
  const cardB = slot(t, wordOf(1, 'cos') - 0.6, cue(2) + 0.6);
  const bx = ramp(t, wordOf(1, 'cos') - 0.2, wordOf(1, 'cos') + 0.5);
  const by = ramp(t, wordOf(1, 'sin') - 0.2, wordOf(1, 'sin') + 0.5);
  const cardC = slot(t, cue(2) + 0.6, cue(3) + 0.1);
  const c1 = ramp(t, wordOf(2, 'menjadi') - 0.2, wordOf(2, 'menjadi') + 0.5);
  const c2 = ramp(t, wordOf(2, 'rumus') - 0.2, wordOf(2, 'rumus') + 0.6);
  const c3 = ramp(t, wordOf(2, 'baru', 0) - 0.2, wordOf(2, 'baru', 0) + 0.6);
  const c4 = ramp(t, wordOf(2, 'baru', 1) - 0.2, wordOf(2, 'baru', 1) + 0.6);
  // baris 3: matriks C dan S
  const matIn = ramp(t, cue(3) + 0.1, cue(3) + 0.8) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.1, EASE_IN_OUT));
  const row3 = ramp(t, wordOf(3, 'berubah') - 0.3, wordOf(3, 'berubah') + 0.4);
  const capC = ramp(t, wordOf(3, 'matriks') - 0.3, wordOf(3, 'matriks') + 0.5);
  const sIn = ramp(t, wordOf(3, 'tambahkan') - 0.4, wordOf(3, 'tambahkan') + 0.4);
  const sHi = ramp(t, wordOf(3, 'pembalikan') - 0.2, wordOf(3, 'pembalikan') + 0.5);
  // baris 4–5: σ, i, E
  const stackOut = 1 - ramp(t, wordOf(6, 'Determinan') - 0.7, wordOf(6, 'Determinan') - 0.1, EASE_IN_OUT);
  const sgIn = ramp(t, wordOf(4, 'Sigma') - 0.3, wordOf(4, 'Sigma') + 0.5) * stackOut;
  const sgHi = ramp(t, wordOf(4, 'minus') - 0.2, wordOf(4, 'minus') + 0.5);
  const iIn = ramp(t, tInv - 0.2, tInv + 0.6) * stackOut;
  const eIn = ramp(t, tE - 0.2, tE + 0.6) * stackOut;
  // baris 6: determinan & tangan
  const p6 = ramp(t, cue(6) - 0.1, cue(6) + 0.6) * (1 - ramp(t, cue(7) - 0.5, cue(7) + 0.1, EASE_IN_OUT));
  const detCard = ramp(t, wordOf(6, 'Determinan') - 0.3, wordOf(6, 'Determinan') + 0.5);
  const d1 = ramp(t, wordOf(6, 'plus') - 0.2, wordOf(6, 'plus') + 0.5);
  const d2 = ramp(t, wordOf(6, 'minus') - 0.2, wordOf(6, 'minus') + 0.5);
  const handRot = ramp(t, wordOf(6, 'plus') - 0.2, wordOf(6, 'plus') + 2.4, EASE_IN_OUT);
  const tKan = wordOf(6, 'kanan');
  const mirP = ramp(t, tKan - 0.6, tKan + 1.4, EASE_IN_OUT);
  const kiriL = ramp(t, wordOf(6, 'kiri') - 0.2, wordOf(6, 'kiri') + 0.5);
  // baris 7: teras
  const p7 = ramp(t, cue(7) - 0.1, cue(7) + 0.7);
  const diagHi = ramp(t, wordOf(7, 'diagonal') - 0.3, wordOf(7, 'diagonal') + 0.6);
  const trC = ramp(t, wordOf(7, 'satu', 0) - 0.3, wordOf(7, 'satu', 0) + 0.5);
  const trS = ramp(t, wordOf(7, 'minus') - 0.3, wordOf(7, 'minus') + 0.5);
  const tIng = wordOf(7, 'Ingat');
  const chips = (k: number) => ramp(t, tIng - 0.6 + k * 0.22, tIng + 0.0 + k * 0.22, BACK);
  const vib = ramp(t, wordOf(7, 'getaran') - 0.3, wordOf(7, 'getaran') + 0.5);

  const cosT = cs('cos');
  const sinT = cs('sin');
  const neg = (x: React.ReactNode) => <>−{x}</>;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <Glow x={O2.x} y={O2.y} r={420} color="violet" opacity={0.06 + 0.02 * Math.sin(t * 0.7)} />

        {/* ---------- panel 2D ---------- */}
        <g opacity={p2D}>
          {[-1, -0.5, 0.5, 1].map((k) => (
            <g key={k} opacity={0.18}>
              <line x1={O2.x + k * RR} y1={O2.y - 1.3 * RR} x2={O2.x + k * RR} y2={O2.y + 1.3 * RR} stroke={C.faint} strokeWidth={1.5} />
              <line x1={O2.x - 1.3 * RR} y1={O2.y - k * RR} x2={O2.x + 1.3 * RR} y2={O2.y - k * RR} stroke={C.faint} strokeWidth={1.5} />
            </g>
          ))}
          <line x1={O2.x - 1.35 * RR} y1={O2.y} x2={O2.x + 1.35 * RR} y2={O2.y} stroke={C.muted} strokeWidth={3} markerEnd="url(#arrow-muted)" />
          <line x1={O2.x} y1={O2.y + 1.3 * RR} x2={O2.x} y2={O2.y - 1.35 * RR} stroke={C.muted} strokeWidth={3} markerEnd="url(#arrow-muted)" />
          <Label x={O2.x + 1.42 * RR} y={O2.y + 30} size={34} color={C.muted} font="serif" italic>
            x
          </Label>
          <Label x={O2.x + 30} y={O2.y - 1.42 * RR} size={34} color={C.muted} font="serif" italic>
            y
          </Label>
          {/* lingkaran jari-jari ρ */}
          <circle cx={O2.x} cy={O2.y} r={RR} fill="none" stroke={C.cyan} strokeWidth={2} strokeDasharray="5 9" strokeDashoffset={-t * 12} opacity={0.55 * rhoP} />
          {/* pratinjau baris 0 */}
          <path d={arc(PHI0, PHI0 + TH * prev, 1)} fill="none" stroke={C.ink} strokeWidth={3} strokeDasharray="3 8" opacity={0.6 * prev} />
          <g opacity={prev}>
            <circle cx={gx} cy={gy} r={11} fill={C.ink} />
            <Label x={gx + 18} y={gy - 26} size={30} color={C.ink} anchor="start" font="serif" italic>
              (x′, y′, z′)
            </Label>
          </g>
          {/* jari-jari */}
          <line x1={O2.x} y1={O2.y} x2={mix(O2.x, px, rhoP)} y2={mix(O2.y, py, rhoP)} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" opacity={rhoP} />
          <Label x={mix(O2.x, px, 0.55) - 26} y={mix(O2.y, py, 0.55) - 8} size={36} color={C.cyan} font="serif" italic weight={600} opacity={rhoP}>
            ρ
          </Label>
          {/* sudut φ */}
          <path d={arc(0, PHI0 * phiP, 0.3)} fill="none" stroke={C.mint} strokeWidth={4} opacity={phiP} />
          <Label x={P2(PHI0 / 2, 0.42)[0] + 8} y={P2(PHI0 / 2, 0.42)[1]} size={32} color={C.mint} font="serif" italic weight={600} opacity={phiP}>
            φ
          </Label>
          {/* sudut θ */}
          <path d={arc(PHI0, ang, 0.5)} fill="none" stroke={C.gold} strokeWidth={5} opacity={Math.min(1, rotP * 3)} />
          <Label x={P2(PHI0 + TH / 2, 0.64)[0]} y={P2(PHI0 + TH / 2, 0.64)[1]} size={34} color={C.gold} font="serif" italic weight={600} opacity={rotP}>
            θ
          </Label>
          <path d={arc(0, PHI0 + TH, 1.16)} fill="none" stroke={C.ink} strokeWidth={2.5} opacity={0.6 * sumP} />
          <Label x={P2(0.5 * (PHI0 + TH), 1.28)[0] + 10} y={P2(0.5 * (PHI0 + TH), 1.28)[1]} size={30} color={C.ink} font="serif" italic opacity={sumP}>
            φ + θ
          </Label>
          {/* proyeksi */}
          <line x1={px} y1={py} x2={px} y2={O2.y} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8 * projX} />
          <line x1={px} y1={py} x2={O2.x} y2={py} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8 * projY} />
          <Label x={px} y={O2.y + 32} size={30} color={C.cyan} font="serif" italic weight={600} opacity={projX * (1 - rotP)}>
            x
          </Label>
          <Label x={px} y={O2.y + 32} size={30} color={C.gold} font="serif" italic weight={600} opacity={projX * rotP}>
            x′
          </Label>
          <Label x={O2.x - 30} y={py} size={30} color={C.cyan} font="serif" italic weight={600} opacity={projY * (1 - rotP)}>
            y
          </Label>
          <Label x={O2.x - 30} y={py} size={30} color={C.gold} font="serif" italic weight={600} opacity={projY * rotP}>
            y′
          </Label>
          {/* titik */}
          <g opacity={ptIn}>
            <circle cx={px} cy={py} r={28 + 6 * pulse} fill={C.blue} opacity={0.16} />
            <circle cx={px} cy={py} r={12} fill={C.blue} stroke="#fff" strokeWidth={2} />
            <Label x={px + 22} y={py - 28} size={30} color={C.blue} anchor="start" font="serif" italic opacity={1 - Math.max(rhoP, prev)}>
              (x, y, z)
            </Label>
          </g>
        </g>

        {/* ---------- panel 3D ---------- */}
        <g opacity={p3D}>
          <Render3D items={items3} />
          <line x1={iA.X} y1={iA.Y} x2={iB.X} y2={iB.Y} stroke={C.pink} strokeWidth={2.5} strokeDasharray="7 7" opacity={opC * ramp(t, tInv - 0.3, tInv + 0.4)} />
          <circle cx={oC.X} cy={oC.Y} r={7} fill={C.pink} opacity={opC} />
          <circle cx={proj(pC, cam).X} cy={proj(pC, cam).Y} r={20 + 40 * eFlash} fill="none" stroke={C.ink} strokeWidth={3} opacity={eFlash * 0.8} />
          {lab3([1.6, 0, 0], 'x', C.muted, 1, 14, 18)}
          {lab3([0, 1.6, 0], 'y', C.muted, 1, 10, -18)}
          {lab3([0, 0, 1.5], 'z', C.muted, 1, 12, -6)}
          {lab3(pA, 'z′ = z', C.gold, opA * ramp(t, wordOf(3, 'berubah') - 0.2, wordOf(3, 'berubah') + 0.5) * (1 - sRef))}
          {lab3(pA, 'z′ = −z', C.violet, opA * sRef)}
          {lab3(pB, 'z′ = −z', C.cyan, opB * sigP)}
          {lab3(pC, '(−x, −y, −z)', C.pink, opC * invP, 26, 32)}
          <Label x={cam.cx} y={830} size={30} color={C.cyan} opacity={opB * planeFlash}>
            bidang cermin xy
          </Label>
        </g>

        {/* ---------- tangan (baris 6) ---------- */}
        <g opacity={p6}>
          <Label x={470} y={238} size={30} color={C.gold} weight={600} opacity={d1}>
            putar: tetap tangan kanan
          </Label>
          <Hand x={330} y={380} s={0.95} color={C.gold} opacity={d1 * 0.45} />
          <g transform={`rotate(${110 * handRot} 610 380)`}>
            <Hand x={610} y={380} s={0.95} color={C.gold} opacity={d1} />
          </g>
          <path d="M410,330 Q470,290 530,330" fill="none" stroke={C.gold} strokeWidth={3} opacity={d1 * 0.8} markerEnd="url(#arrow-gold)" />
          <line x1={470} y1={540} x2={470} y2={830} stroke={C.cyan} strokeWidth={3} strokeDasharray="10 8" opacity={ramp(t, tKan - 0.8, tKan - 0.2)} />
          <Hand x={330} y={680} s={0.95} color={C.gold} opacity={ramp(t, tKan - 0.8, tKan - 0.2)} />
          <Hand x={mix(470, 610, mirP)} y={680} s={0.95} flip={-mirP} color={C.violet} opacity={mirP} />
          <Label x={330} y={792} size={28} color={C.gold} opacity={ramp(t, tKan - 0.4, tKan + 0.2)}>
            kanan
          </Label>
          <Label x={610} y={792} size={28} color={C.violet} opacity={kiriL}>
            kiri
          </Label>
        </g>

        {/* ---------- diagonal (baris 7) ---------- */}
        <Glow x={480} y={500} r={360} color="gold" opacity={0.08 * p7 * diagHi} />
      </Stage>

      {/* ===== kartu kanan ===== */}
      {cardA > 0.001 ? (
        <Card x={RX} y={470} opacity={cardA} accent={C.blue} style={{padding: '26px 40px'}}>
          <div style={{fontSize: 30, color: C.muted, textAlign: 'center', marginBottom: 14, fontFamily: FONT.sans}}>operasi linear = perkalian matriks</div>
          <div style={{fontSize: 46, fontFamily: FONT.serif, whiteSpace: 'nowrap', textAlign: 'center'}}>
            <ColVec items={[it('x′'), it('y′'), it('z′')]} size={42} />
            <span style={{opacity: cardAmat}}>
              {' = '}
              <Mat3
                size={42}
                rows={[
                  [it('a'), it('b'), it('c')],
                  [it('d'), it('e'), it('f')],
                  [it('g'), it('h'), it('k')],
                ]}
              />
            </span>
            <ColVec items={[it('x'), it('y'), it('z')]} size={42} />
          </div>
          <div style={{fontSize: 28, color: C.blue, textAlign: 'center', marginTop: 12, opacity: cardAmat, fontFamily: FONT.sans}}>matriks 3 × 3</div>
        </Card>
      ) : null}

      {cardB > 0.001 ? (
        <Card x={RX} y={470} opacity={cardB} accent={C.cyan} style={{padding: '26px 44px'}}>
          <Line p={bx}>
            {it('x')} = <span style={{color: C.cyan}}>{it('ρ')}</span> cos <span style={{color: C.mint}}>{it('φ')}</span>
          </Line>
          <Line p={by}>
            {it('y')} = <span style={{color: C.cyan}}>{it('ρ')}</span> sin <span style={{color: C.mint}}>{it('φ')}</span>
          </Line>
        </Card>
      ) : null}

      {cardC > 0.001 ? (
        <Card x={RX} y={470} opacity={cardC} accent={C.gold} style={{padding: '24px 40px'}}>
          <Line p={c1}>
            {it('x′')} = {it('ρ')} cos({it('φ')} + <span style={{color: C.gold}}>{it('θ')}</span>)
          </Line>
          <Line p={c2} size={42} color={C.muted}>
            = {it('ρ')} cos {it('φ')} cos {it('θ')} − {it('ρ')} sin {it('φ')} sin {it('θ')}
          </Line>
          <div style={{height: 12}} />
          <Line p={c3} color={C.gold}>
            {it('x′')} = {it('x')} cos {it('θ')} − {it('y')} sin {it('θ')}
          </Line>
          <Line p={c4} color={C.gold}>
            {it('y′')} = {it('x')} sin {it('θ')} + {it('y')} cos {it('θ')}
          </Line>
        </Card>
      ) : null}

      {matIn > 0.001 ? (
        <>
          <Card x={RX} y={320} opacity={matIn} accent={C.gold} style={{padding: '18px 34px'}}>
            <div style={{fontSize: 44, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              <span style={{color: C.gold}}>
                {it('C')}
                <Sub>
                  <i>n</i>
                </Sub>
              </span>
              ({it('z')}) ={' '}
              <Mat3
                size={42}
                rows={[
                  [cosT, neg(sinT), '0'],
                  [sinT, cosT, '0'],
                  ['0', '0', '1'],
                ]}
                cellOp={(r) => (r === 2 ? row3 : 1)}
                cellHi={(r, c) => (r === 2 && c === 2 ? row3 * (1 - capC * 0.5) : 0)}
              />
            </div>
            <div style={{fontSize: 26, color: C.muted, textAlign: 'center', marginTop: 8, opacity: capC, fontFamily: FONT.sans}}>
              {it('θ')} = 360° / {it('n')} · putaran sejati
            </div>
          </Card>
          <Card x={RX} y={640} opacity={matIn * sIn} accent={C.violet} style={{padding: '18px 34px'}}>
            <div style={{fontSize: 44, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              <span style={{color: C.violet}}>
                {it('S')}
                <Sub>
                  <i>n</i>
                </Sub>
              </span>
              ({it('z')}) ={' '}
              <Mat3
                size={42}
                rows={[
                  [cosT, neg(sinT), '0'],
                  [sinT, cosT, '0'],
                  ['0', '0', '−1'],
                ]}
                cellHi={(r, c) => (r === 2 && c === 2 ? sHi : 0)}
                hiColor={C.violet}
              />
            </div>
            <div style={{fontSize: 26, color: C.muted, textAlign: 'center', marginTop: 8, fontFamily: FONT.sans}}>putar, lalu balik tanda z</div>
          </Card>
        </>
      ) : null}

      {[
        {
          p: sgIn,
          y: 290,
          col: C.cyan,
          lab: (
            <>
              <span style={{color: C.cyan}}>σ</span>({it('xy')}) ={' '}
            </>
          ),
          rows: [
            ['1', '0', '0'],
            ['0', '1', '0'],
            ['0', '0', '−1'],
          ],
          hi: (r: number, c: number) => (r === c ? (r === 2 ? sgHi : 0.6 * sgHi) : 0),
        },
        {
          p: iIn,
          y: 510,
          col: C.pink,
          lab: (
            <>
              <span style={{color: C.pink}}>{it('i')}</span> = −{it('I')} ={' '}
            </>
          ),
          rows: [
            ['−1', '0', '0'],
            ['0', '−1', '0'],
            ['0', '0', '−1'],
          ],
          hi: (r: number, c: number) => (r === c ? ramp(t, tInv + 0.2, tInv + 1.0) : 0),
        },
        {
          p: eIn,
          y: 730,
          col: C.ink,
          lab: (
            <>
              {it('E')} = {it('I')} ={' '}
            </>
          ),
          rows: [
            ['1', '0', '0'],
            ['0', '1', '0'],
            ['0', '0', '1'],
          ],
          hi: () => 0,
        },
      ].map((m, k) =>
        m.p > 0.001 ? (
          <Card key={k} x={RX} y={m.y} opacity={m.p} accent={m.col} scale={0.94 + 0.06 * m.p} style={{padding: '14px 32px', width: 560, textAlign: 'center'}}>
            <div style={{fontSize: 44, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              {m.lab}
              <Mat3 size={40} rows={m.rows} color={m.col === C.ink ? C.blue : m.col} cellHi={m.hi} hiColor={m.col} />
            </div>
          </Card>
        ) : null,
      )}

      {p6 * detCard > 0.001 ? (
        <Card x={RX} y={470} opacity={p6 * detCard} accent={C.violet} style={{padding: '28px 44px'}}>
          <div style={{fontSize: 32, color: C.muted, textAlign: 'center', fontFamily: FONT.sans, marginBottom: 12}}>determinan</div>
          <Line p={d1} color={C.gold}>
            det = +1 <span style={{fontSize: 34, color: C.muted, fontFamily: FONT.sans}}>sejati: </span>
            <span style={{fontSize: 46}}>
              {it('E')}, {it('C')}
              <Sub>
                <i>n</i>
              </Sub>
            </span>
          </Line>
          <Line p={d2} color={C.violet}>
            det = −1 <span style={{fontSize: 34, color: C.muted, fontFamily: FONT.sans}}>tak sejati: </span>
            <span style={{fontSize: 46}}>
              σ, {it('i')}, {it('S')}
              <Sub>
                <i>n</i>
              </Sub>
            </span>
          </Line>
          <div style={{fontSize: 28, color: C.violet, textAlign: 'center', marginTop: 12, opacity: kiriL, fontFamily: FONT.sans}}>tangan kanan → tangan kiri</div>
        </Card>
      ) : null}

      {/* ===== teras (baris 7) ===== */}
      {p7 > 0.001 ? (
        <>
          <Card x={480} y={330} opacity={p7} accent={C.gold} style={{padding: '16px 28px'}}>
            <div style={{fontSize: 40, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              <span style={{color: C.gold}}>{it('C')}</span>({it('θ')}){' '}
              <Mat3
                size={38}
                rows={[
                  [cosT, neg(sinT), '0'],
                  [sinT, cosT, '0'],
                  ['0', '0', '1'],
                ]}
                cellHi={(r, c) => (r === c ? diagHi : 0)}
                cellOp={(r, c) => (r === c ? 1 : 1 - 0.55 * diagHi)}
              />
            </div>
          </Card>
          <Card x={480} y={600} opacity={p7} accent={C.violet} style={{padding: '16px 28px'}}>
            <div style={{fontSize: 40, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              <span style={{color: C.violet}}>{it('S')}</span>({it('θ')}){' '}
              <Mat3
                size={38}
                rows={[
                  [cosT, neg(sinT), '0'],
                  [sinT, cosT, '0'],
                  ['0', '0', '−1'],
                ]}
                cellHi={(r, c) => (r === c ? diagHi : 0)}
                cellOp={(r, c) => (r === c ? 1 : 1 - 0.55 * diagHi)}
                hiColor={C.violet}
                color={C.violet}
              />
            </div>
          </Card>
          <Card x={RX} y={300} opacity={p7 * trC} accent={C.gold} scale={0.92 + 0.08 * trC} style={{padding: '18px 36px'}}>
            <div style={{fontSize: 58, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              Tr <span style={{color: C.gold}}>{it('C')}</span>({it('θ')}) = 1 + 2 cos {it('θ')}
            </div>
          </Card>
          <Card x={RX} y={460} opacity={p7 * trS} accent={C.violet} scale={0.92 + 0.08 * trS} style={{padding: '18px 36px'}}>
            <div style={{fontSize: 58, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
              Tr <span style={{color: C.violet}}>{it('S')}</span>({it('θ')}) = −1 + 2 cos {it('θ')}
            </div>
          </Card>
          {[
            {s: <>{it('E')}</>, v: '3', c: C.ink, sub: 'θ = 0°'},
            {s: <>{it('C')}<Sub>2</Sub></>, v: '−1', c: C.gold, sub: '1 + 2(−1)'},
            {s: <>{it('C')}<Sub>3</Sub></>, v: '0', c: C.gold, sub: '1 + 2(−½)'},
            {s: <>σ</>, v: '+1', c: C.cyan, sub: 'S₁: −1 + 2'},
            {s: <>{it('i')}</>, v: '−3', c: C.pink, sub: 'S₂: −1 − 2'},
            {s: <>{it('S')}<Sub>4</Sub></>, v: '−1', c: C.violet, sub: '−1 + 0'},
          ].map((q, k) => {
            const p = chips(k) * p7;
            if (p <= 0.001) return null;
            return (
              <div
                key={k}
                style={{
                  position: 'absolute',
                  left: 1000 + k * 148,
                  top: 650,
                  width: 132,
                  transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * p})`,
                  opacity: Math.min(1, p * 1.5),
                  borderRadius: 16,
                  border: `2px solid ${q.c}`,
                  background: 'linear-gradient(160deg, rgba(22,30,58,0.92), rgba(8,11,24,0.92))',
                  textAlign: 'center',
                  padding: '10px 0 8px',
                  fontFamily: FONT.serif,
                }}
              >
                <div style={{fontSize: 38, color: q.c, lineHeight: 1.1}}>{q.s}</div>
                <div style={{fontSize: 44, color: C.ink, fontWeight: 600, lineHeight: 1.2}}>{q.v}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: RX, top: 752, transform: 'translate(-50%,-50%)', opacity: chips(5) * p7, fontSize: 28, color: C.muted, fontFamily: FONT.serif, whiteSpace: 'nowrap'}}>
            <span style={{color: C.cyan}}>σ</span> = <i>S</i><Sub>1</Sub> (<i>θ</i> = 0°): −1 + 2 = +1{'   ·   '}
            <span style={{color: C.pink}}><i>i</i></span> = <i>S</i><Sub>2</Sub> (<i>θ</i> = 180°): −1 − 2 = −3
          </div>
          <div style={{position: 'absolute', left: RX, top: 828, transform: 'translate(-50%,-50%)', opacity: vib * p7, fontSize: 30, color: C.amber, fontFamily: FONT.sans, whiteSpace: 'nowrap'}}>
            teras = karakter → dipakai lagi untuk getaran
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// warna sumbu z: abu → emas saat Cₙ diperagakan; warna titik fase A: emas → ungu saat Sₙ (interpolasi kontinu)
function interpolateZ(op: number) {
  return interpolateColors(op, [0, 1], [C.muted, C.gold]);
}
function interpolateA(s: number) {
  return interpolateColors(s, [0, 1], [C.gold, C.violet]);
}
