import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Glow, Label, Stage} from '../components/primitives';
import {type Cam, type V3, add, mul, proj, Render3D, VbDefs} from '../components/vbC';
import {SyDefs} from '../components/syC';
import {type CO2Mode, Tick, Vec, co2, co2Mode, dipole} from '../components/syD';
import {pulse} from '../components/gD';
import {Brace, MiniSpec, type Parts, SlowTag, Tx, displace, molE} from '../components/gE';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 40: aturan saling meniadakan. CO₂ (D∞h): ν₁ regangan simetris (Σg⁺) hanya Raman;
// ν₂ tekukan (Πu, dua, 667 cm⁻¹) & ν₃ regangan asimetris (Σu⁺, 2349 cm⁻¹) hanya IR.
// x, y, z ganjil (u) terhadap i; fungsi kuadrat genap (g) → tak ada mode aktif keduanya.

const M = co2();
const PANELS: {k: CO2Mode; name: string; sym: Parts; nu: string; f: number; ir: boolean}[] = [
  {k: 'sym', name: 'regangan simetris', sym: [['ν'], ['1', 'sub'], ['  Σ'], ['g', 'sub'], ['+', 'sup']], nu: '', f: 0.5, ir: false},
  {k: 'bendZ', name: 'tekukan', sym: [['ν'], ['2', 'sub'], ['  Π'], ['u', 'sub']], nu: '667 cm⁻¹', f: 0.38, ir: true},
  {k: 'bendY', name: 'tekukan', sym: [['ν'], ['2', 'sub'], ['  Π'], ['u', 'sub']], nu: '667 cm⁻¹', f: 0.38, ir: true},
  {k: 'asym', name: 'regangan asimetris', sym: [['ν'], ['3', 'sub'], ['  Σ'], ['u', 'sub'], ['+', 'sup']], nu: '2349 cm⁻¹', f: 0.62, ir: true},
];
const PX = [300, 740, 1180, 1620];
const AMP = 0.16;

export const Exclusion: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);
  const fadeAt = (a: number, d = 0.5) => 1 - ramp(t, a - d, a, EASE_IN_OUT);

  /* ---- baris 0: CO₂ besar ---- */
  const bigOn = ramp(t, 0, 0.9) * fadeAt(cue(1) + 0.3, 0.8);
  const invP = ap(wordOf(0, 'inversi'));
  const badge = ap(wordOf(0, 'D', 3), 0.6);
  const camB: Cam = {cx: 960, cy: 470, s: 210, yaw: -0.35 + 0.6 * t * 0.12, pitch: -0.25 + 0.08 * Math.sin(t * 0.5), persp: 9};
  // demo inversi: O kiri ⇄ O kanan lewat pusat
  const invU = Math.sin(Math.PI * ramp(t, wordOf(0, 'inversi') + 0.2, wordOf(0, 'inversi') + 2.4, EASE_IN_OUT));
  const breath = 1 + 0.05 * Math.sin(t * 2 * Math.PI * 0.45);
  const bigMol = {...M, atoms: M.atoms.map((a) => ({...a, pos: mul(a.pos, (1 - 2 * invU) * breath) as V3}))};

  /* ---- baris 1–3: empat panel ---- */
  const tN = [wordOf(1, 'simetris'), wordOf(1, 'tekukan'), wordOf(1, 'tekukan') + 0.35, wordOf(1, 'asimetris')];
  const panelsOut = fadeAt(cue(4) + 0.4, 0.8);
  const pIn = tN.map((a) => ap(a - 0.3, 0.7) * panelsOut);
  const degBrace = Math.min(ap(wordOf(1, 'berdegenerasi')), panelsOut);
  // fokus: baris 2 → ν₁, baris 3 → tiga lainnya
  const f1 = Math.min(ap(cue(2) - 0.2), fadeAt(cue(3) + 0.3, 0.6));
  const f2 = ap(cue(3) - 0.1);
  const focus = (i: number) => (i === 0 ? f1 : f2);
  const dim = (i: number) => 1 - 0.55 * (i === 0 ? f2 * (1 - f1) : f1);
  const muZero = ap(wordOf(2, 'dipol'));
  const irNo = ap(wordOf(2, 'Tidak', 1));
  const polar = ap(wordOf(2, 'polarisabilitas'));
  const ramanYes = ap(wordOf(2, 'Raman'));
  const muOsc = ap(wordOf(3, 'dipol'));
  const irYes = ap(wordOf(3, 'IR'));
  const nuLab = [0, ap(wordOf(3, 'enam', 0)), ap(wordOf(3, 'enam', 0)), ap(wordOf(3, 'dua', 0))];
  const ramanNo = ap(wordOf(3, 'Raman'));

  /* ---- baris 4: paritas ---- */
  const parIn = Math.min(ramp(t, cue(4) + 0.5, cue(4) + 1.2), fadeAt(cue(6) + 0.3, 0.7));
  const uP = ap(wordOf(4, 'ganjil'));
  const gP = ap(wordOf(4, 'genap'));
  const flipU = 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, t - wordOf(4, 'ganjil') - 0.2) / 1.6) ;
  const flipG = 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, t - wordOf(4, 'genap') - 0.1) / 1.4);

  /* ---- baris 5: tabel & aturan ---- */
  const tabIn = Math.min(ap(cue(5) - 0.1, 0.7), fadeAt(cue(6) + 0.3, 0.7));
  const rowT = [cue(5) + 0.4, cue(5) + 1.0, cue(5) + 1.6];
  const ruleCard = slot(t, wordOf(5, 'aturan') - 0.2, cue(6) + 0.3);

  /* ---- baris 6: uji bentuk ---- */
  const testIn = ap(cue(6) + 0.6, 0.8);
  const link = ap(wordOf(6, 'sekaligus'));
  const verdict = ap(wordOf(6, 'pasti'), 0.6);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />

        {/* ===== CO₂ besar ===== */}
        <g opacity={bigOn}>
          <Glow x={960} y={470} r={360} color="cyan" opacity={0.08} />
          <Render3D items={molE(camB, bigMol)} />
          {(() => {
            const o = proj([0, 0, 0], camB);
            const l = proj(mul(M.atoms[1].pos, 1.25), camB);
            const r = proj(mul(M.atoms[2].pos, 1.25), camB);
            return (
              <g opacity={invP}>
                <line x1={l.X} y1={l.Y} x2={r.X} y2={r.Y} stroke={C.pink} strokeWidth={3} strokeDasharray="8 10" opacity={0.7} />
                <circle cx={o.X} cy={o.Y} r={12} fill={C.pink} stroke="#2a0b1e" strokeWidth={3} />
                <Label x={o.X} y={o.Y + 120} size={28} color={C.pink}>
                  pusat inversi i: O ⇄ O
                </Label>
              </g>
            );
          })()}
          <g opacity={badge} transform={`translate(960 760) scale(${0.85 + 0.15 * badge})`}>
            <rect x={-150} y={-44} width={300} height={88} rx={44} fill="rgba(255,194,74,0.12)" stroke={C.gold} strokeWidth={3} />
            <Tx x={0} y={0} parts={[['D'], ['∞h', 'sub']]} size={52} color={C.gold} font="serif" italic />
          </g>
        </g>

        {/* ===== empat panel mode ===== */}
        {PANELS.map((P, i) => {
          const op = pIn[i];
          if (op <= 0.003) return null;
          const cx = PX[i];
          const cam: Cam = {cx, cy: 410, s: 104, yaw: -0.45, pitch: -0.28, persp: 9};
          const ph = t * 2 * Math.PI * P.f;
          const s = Math.sin(ph);
          const mode = co2Mode(P.k);
          const m = displace(M, mode, AMP, s);
          const mu = dipole(m);
          const muLen = Math.hypot(mu[0], mu[1], mu[2]);
          const fc = focus(i);
          const o = proj([0, 0, 0], cam);
          const tip = proj(add([0, 0, 0], mul(mu, Math.min(4.2, 0.55 / Math.max(muLen, 0.13)))), cam);
          // polarisabilitas: elips yang memanjang bersama regangan simetris
          const rx = 150 * (1 + (P.k === 'sym' ? 0.2 * s : P.k === 'asym' ? 0.0 : 0.0));
          return (
            <g key={i} opacity={op * dim(i)}>
              <rect x={cx - 200} y={232} width={400} height={420} rx={22} fill="rgba(10,15,34,0.6)" stroke={fc > 0.01 ? C.gold : C.faint} strokeOpacity={0.35 + 0.45 * fc} strokeWidth={2.5} />
              <SlowTag x={cx - 190} y={258} t={t} />
              {/* elips polarisabilitas */}
              <ellipse cx={o.X} cy={o.Y} rx={rx} ry={62 * (1 - (P.k === 'sym' ? 0.12 * s : 0))} fill={C.cyan} fillOpacity={0.06} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="7 7" opacity={polar * (i === 0 ? 1 : 0.35 * f2)} />
              <Render3D items={molE(cam, m)} />
              {/* panah dipol sesaat */}
              <g opacity={(i === 0 ? muZero : muOsc) * (muLen > 0.002 ? 1 : 1)}>
                <Vec x1={o.X} y1={o.Y} x2={tip.X} y2={tip.Y} color={C.amber} width={6} head={18} opacity={Math.min(1, muLen * 25)} />
                <Label x={cx} y={562} size={24} color={C.amber}>
                  {i === 0 ? 'μ tetap 0' : 'μ berubah'}
                </Label>
              </g>
              <Tx x={cx} y={602} parts={P.sym} size={30} color={C.ink} font="serif" italic />
              <Label x={cx} y={632} size={22} color={C.muted}>
                {P.name}
              </Label>
              {/* status */}
              <g transform={`translate(${cx - 95} 710)`}>
                <Label x={0} y={0} size={26} color={C.amber} weight={700}>
                  IR
                </Label>
                <Tick x={0} y={46} ok={P.ir} s={24} p={P.ir ? irYes : irNo} opacity={P.ir ? irYes : irNo} />
              </g>
              <g transform={`translate(${cx + 95} 710)`}>
                <Label x={0} y={0} size={26} color={C.cyan} weight={700}>
                  Raman
                </Label>
                <Tick x={0} y={46} ok={!P.ir} s={24} p={P.ir ? ramanNo : ramanYes} opacity={P.ir ? ramanNo : ramanYes} />
              </g>
              <Label x={cx} y={830} size={28} color={C.amber} weight={600} opacity={nuLab[i]}>
                {P.nu}
              </Label>
            </g>
          );
        })}
        <Brace x1={560} x2={1360} y={216} p={degBrace} color={C.gold} h={-12} />
        <Label x={960} y={186} size={24} color={C.gold} opacity={degBrace}>
          dua tekukan berdegenerasi (bidang berbeda, frekuensi sama)
        </Label>

        {/* ===== paritas ===== */}
        <g opacity={parIn} transform={`translate(${mix(440, 0, ramp(t, cue(5) - 0.5, cue(5) + 0.4, EASE_IN_OUT))} 0)`}>
          <rect x={140} y={230} width={760} height={420} rx={24} fill="rgba(10,14,30,0.75)" stroke={C.pink} strokeOpacity={0.45} strokeWidth={2} />
          <Label x={520} y={276} size={30} color={C.pink} weight={700}>
            dikenai inversi i
          </Label>
          {/* x → −x */}
          <g opacity={uP}>
            <circle cx={300} cy={400} r={9} fill={C.pink} />
            <Vec x1={300} y1={400} x2={mix(420, 180, flipU)} y2={400} color={C.amber} width={7} head={22} />
            <Tx x={520} y={380} anchor="start" parts={[['x, y, z → −x, −y, −z']]} size={30} color={C.ink} font="serif" italic />
            <Tx x={520} y={430} anchor="start" parts={[['ganjil (u): IR']]} size={30} color={C.red} font="sans" />
          </g>
          {/* x² → x² */}
          <g opacity={gP}>
            <circle cx={300} cy={560} r={9} fill={C.pink} />
            <ellipse cx={300} cy={560} rx={100} ry={44} fill={C.cyan} fillOpacity={0.08} stroke={C.cyan} strokeWidth={3} transform={`rotate(${180 * flipG} 300 560)`} />
            <Tx x={520} y={540} anchor="start" parts={[['x'], ['2', 'sup'], [', xy, … → tetap']]} size={30} color={C.ink} font="serif" italic />
            <Tx x={520} y={590} anchor="start" parts={[['genap (g): Raman']]} size={30} color={C.mint} font="sans" />
          </g>
        </g>

        {/* ===== tabel aktivitas ===== */}
        <g opacity={tabIn}>
          <rect x={1000} y={230} width={780} height={420} rx={24} fill="rgba(10,14,30,0.75)" stroke={C.gold} strokeOpacity={0.45} strokeWidth={2} />
          {['mode', 'IR', 'Raman'].map((h, c) => (
            <Label key={h} x={[1150, 1470, 1660][c]} y={290} size={30} color={c === 1 ? C.amber : c === 2 ? C.cyan : C.gold} weight={700}>
              {h}
            </Label>
          ))}
          <line x1={1030} y1={320} x2={1750} y2={320} stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} />
          {[
            {s: [['ν'], ['1', 'sub'], ['  Σ'], ['g', 'sub'], ['+', 'sup']] as Parts, ir: false},
            {s: [['ν'], ['2', 'sub'], ['  Π'], ['u', 'sub']] as Parts, ir: true},
            {s: [['ν'], ['3', 'sub'], ['  Σ'], ['u', 'sub'], ['+', 'sup']] as Parts, ir: true},
          ].map((r, k) => {
            const p = ap(rowT[k]);
            const y = 390 + k * 90;
            return (
              <g key={k} opacity={p}>
                <Tx x={1150} y={y} parts={r.s} size={34} color={C.ink} font="serif" italic />
                <Tick x={1470} y={y} ok={r.ir} s={28} p={p} />
                <Tick x={1660} y={y} ok={!r.ir} s={28} p={p} />
              </g>
            );
          })}
        </g>

        {/* ===== uji bentuk ===== */}
        <g opacity={testIn}>
          <MiniSpec x={240} y={300} w={1000} h={170} title="IR" color={C.amber} t={t} sticks={[{nu: 3756, h: 0.8, p: 1}, {nu: 3657, h: 0.35, p: 1}, {nu: 1595, h: 0.9, p: 1}]} />
          <MiniSpec x={240} y={600} w={1000} h={170} title="Raman" color={C.cyan} t={t} sticks={[{nu: 3756, h: 0.3, p: 1}, {nu: 3657, h: 0.9, p: 1}, {nu: 1595, h: 0.45, p: 1}]} />
          {[3756, 3657, 1595].map((nu) => {
            const x = 240 + ((4000 - nu) / 3600) * 1000;
            return <line key={nu} x1={x} y1={470} x2={x} y2={760} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={link * (0.6 + 0.4 * pulse(t, wordOf(6, 'sekaligus'), 2))} />;
          })}
          <g opacity={verdict}>
            <rect x={1330} y={420} width={470} height={250} rx={24} fill="rgba(10,14,30,0.82)" stroke={C.pink} strokeWidth={2.5} />
            <Label x={1565} y={480} size={30} color={C.gold} weight={700}>
              pita sama di IR & Raman
            </Label>
            <Label x={1565} y={545} size={40} color={C.pink} weight={800}>
              ⇒ tanpa pusat inversi
            </Label>
            <Tx x={1565} y={615} parts={[['contoh: H'], ['2', 'sub'], ['O (C'], ['2v', 'sub'], [')']]} size={26} color={C.muted} font="sans" />
          </g>
        </g>
      </Stage>

      <Formula x={960} y={790} p={ruleCard} size={46} accent={C.pink} caption="molekul sentrosimetris: IR ⟂ Raman">
        aktif IR ⇒ tidak aktif Raman, dan sebaliknya
      </Formula>
    </AbsoluteFill>
  );
};

void BACK;
