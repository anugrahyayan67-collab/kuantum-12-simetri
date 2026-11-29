import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Glow, Label, Op, Stage} from '../components/primitives';
import {ParityPlot} from '../components/gA';
import {Stamp} from '../components/grupD';
import {SyText} from '../components/syC';
import {H2O, at2D, axis3D, opAt, plane3D, rotArrow3D, symMol, type SymOp} from '../components/syA';
import {Render3D, VbDefs, angleArc, dot3, lerp3, type Cam, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 01: mengapa simetri penting — C₂ air (H1 ⇄ H2, tampak sama), Ĥ tidak berubah (tarikan elektron ke H1
// menjadi tarikan sama besar ke H2), [Ĥ, R̂] = 0 → fungsi eigen bersama → label (genap/ganjil; a₁, b₂, e, t₂g)
// → empat kegunaan → semuanya sebelum Schrödinger diselesaikan → daftar simetri air.
const W = H2O();
const C2: SymOp = {kind: 'C', axis: [0, 0, 1], deg: 180};
const LABELS: {main: string; sub: string}[] = [
  {main: 'a', sub: '1'},
  {main: 'b', sub: '2'},
  {main: 'e', sub: ''},
  {main: 't', sub: '2g'},
];
const CARD_X = [380, 790, 1200, 1610];
const CARD_Y = 600;
const CW = 360;
const CHh = 270;

/** Ikon sederhana untuk empat kegunaan. */
const UseIcon: React.FC<{k: number; x: number; y: number; t: number}> = ({k, x, y, t}) => {
  if (k === 0) {
    const b = 2 * Math.sin(t * 2);
    return (
      <g transform={`translate(${x} ${y})`}>
        <line x1={-110} y1={40} x2={-30} y2={40} stroke={C.muted} strokeWidth={5} strokeLinecap="round" />
        <line x1={-60} y1={-30 + b} x2={20} y2={-30 + b} stroke={C.mint} strokeWidth={5} strokeLinecap="round" />
        <line x1={40} y1={-30 + b} x2={120} y2={-30 + b} stroke={C.mint} strokeWidth={5} strokeLinecap="round" />
        <text x={30} y={-62} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.mint}>
          e · 2 keadaan
        </text>
      </g>
    );
  }
  if (k === 1) {
    const f = (u: number) => 1.4 * u * Math.exp(-u * u);
    const pts = (a: number, b: number) => {
      const p: string[] = [];
      for (let i = 0; i <= 30; i++) {
        const u = a + ((b - a) * i) / 30;
        p.push(`${(u * 50).toFixed(1)},${(-f(u) * 70).toFixed(1)}`);
      }
      return p;
    };
    const s = 1 + 0.04 * Math.sin(t * 2);
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={`M-125,0 L${pts(-2.5, 0).join(' L')} Z`} fill={C.red} fillOpacity={0.3} />
        <path d={`M0,0 L${pts(0, 2.5).join(' L')} L125,0 Z`} fill={C.mint} fillOpacity={0.3} />
        <path d={`M${pts(-2.5, 2.5).join(' L')}`} fill="none" stroke={C.ink} strokeWidth={3.5} />
        <line x1={-130} y1={0} x2={130} y2={0} stroke={C.muted} strokeWidth={2} />
        <text x={70} y={-50} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={26} fill={C.mint}>+</text>
        <text x={-70} y={50} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={30} fill={C.red}>−</text>
      </g>
    );
  }
  if (k === 2) {
    const p = 0.5 + 0.5 * Math.sin(t * 2.2);
    return (
      <g transform={`translate(${x} ${y})`}>
        <line x1={-110} y1={55} x2={110} y2={55} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
        <line x1={-110} y1={-55} x2={110} y2={-55} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
        <line x1={-55} y1={50} x2={-55} y2={-30 - 18 * p} stroke={C.mint} strokeWidth={5} strokeLinecap="round" />
        <path d={`M-67,${-30 - 18 * p} L-55,${-48 - 18 * p} L-43,${-30 - 18 * p} Z`} fill={C.mint} />
        <line x1={55} y1={50} x2={55} y2={-40} stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeDasharray="10 8" />
        <path d="M43,-36 L55,-54 L67,-36 Z" fill={C.red} />
        <g stroke={C.red} strokeWidth={5} strokeLinecap="round">
          <line x1={40} y1={-12} x2={70} y2={18} />
          <line x1={70} y1={-12} x2={40} y2={18} />
        </g>
      </g>
    );
  }
  const cell = 26;
  return (
    <g transform={`translate(${x - 3 * cell} ${y - 3 * cell})`}>
      {Array.from({length: 36}, (_, i) => {
        const r = Math.floor(i / 6);
        const c = i % 6;
        const inBlock = (r < 2 && c < 2) || (r >= 2 && r < 5 && c >= 2 && c < 5) || (r === 5 && c === 5);
        const w = 0.6 + 0.4 * Math.sin(t * 2 - (r + c) * 0.5);
        return inBlock ? (
          <rect key={i} x={c * cell + 2} y={r * cell + 2} width={cell - 4} height={cell - 4} rx={4} fill={C.blue} opacity={0.4 + 0.5 * w} />
        ) : (
          <text key={i} x={c * cell + cell / 2} y={r * cell + cell / 2 + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={15} fill={C.muted} opacity={0.6}>
            0
          </text>
        );
      })}
    </g>
  );
};

const USES = [
  {title: 'degenerasi', word: 'degenerasi'},
  {title: 'integral pasti nol', word: 'nol'},
  {title: 'aturan seleksi', word: 'diizinkan'},
  {title: 'pecah jadi blok kecil', word: 'dipecah'},
];

export const Why: React.FC = () => {
  const {t, cue, wordOf, word, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- molekul & putaran ----------
  const molIn = ramp(t, -0.3, 1.0, BACK);
  const tGaris = wordOf(0, 'garis');
  const axIn = ramp(t, tGaris - 0.3, tGaris + 0.7, EASE_IN_OUT);
  const arc = ramp(t, wordOf(0, 'sudut') - 0.3, wordOf(0, 'sudut') + 0.7) * (1 - ramp(t, cue(1) - 0.3, cue(1) + 0.4, EASE_IN_OUT));
  const tSet = wordOf(0, 'setengah');
  const rot = ramp(t, tSet - 0.1, Math.max(tSet + 2.4, cue(1) + 0.6), EASE_IN_OUT);
  const swap = ramp(t, wordOf(1, 'bertukar') - 0.3, wordOf(1, 'bertukar') + 0.4) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.2, EASE_IN_OUT));
  const same = ramp(t, wordOf(1, 'persis') - 0.3, wordOf(1, 'persis') + 0.5) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.1, EASE_IN_OUT));

  // perpindahan ke kiri atas (bagian label), lalu kembali di akhir
  const toSmall = ramp(t, cue(4) - 0.4, cue(4) + 1.0, EASE_IN_OUT);
  const molOut = 1 - ramp(t, cue(6) - 0.5, cue(6) + 0.3, EASE_IN_OUT);
  const back = ramp(t, wordOf(7, 'Langkah') - 0.3, wordOf(7, 'Langkah') + 1.0, EASE_IN_OUT);
  const molOp = molIn * Math.max(molOut, back);
  const cx = mix(mix(640, 380, toSmall), 640, back);
  const cy = mix(mix(510, 430, toSmall), 640, back);
  const s = mix(mix(205, 110, toSmall), 165, back);
  const cam: Cam = {cx, cy: cy + 5 * Math.sin(t * 0.8), s, yaw: 0.42 + 0.25 * Math.sin(t * 0.3), pitch: -0.28};

  // ---------- elektron & Ĥ ----------
  const tTar = wordOf(2, 'tarikan', 0);
  const eIn = ramp(t, tTar - 0.3, tTar + 0.5) * (1 - ramp(t, cue(3) + 0.3, cue(3) + 1.0, EASE_IN_OUT));
  const tBer = wordOf(2, 'berubah', 1);
  const pe = ramp(t, tBer - 0.2, tBer + 2.0, EASE_IN_OUT);
  const pos = W.atoms.map((a) => opAt(C2, a.pos, rot));
  const hFirst = pos[1]; // atom bernomor 1 (setelah putaran berada di kanan)
  const e0: V3 = lerp3(lerp3(pos[0], hFirst, 0.55), [hFirst[0], -0.55, hFirst[2] + 0.35], 0.6);
  const eNow = opAt(C2, e0, pe);
  const hTarget = opAt(C2, hFirst, pe);
  const eqLab = ramp(t, wordOf(2, 'sama') - 0.3, wordOf(2, 'sama') + 0.5) * eIn;

  const items = [
    ...axis3D(cam, {dir: [0, 0, 1], len: 1.5, p: axIn, glow: 0.5 + 2 * rot * (1 - rot) * 2}),
    ...rotArrow3D(cam, {at: [0, 0, 1.1], dir: [0, 0, 1], r: 0.45, from: -0.5 + rot * Math.PI, sweep: Math.PI, p: axIn}),
    angleArc(cam, {center: W.atoms[0].pos, u: W.atoms[1].pos.map((v, i) => v - W.atoms[0].pos[i]) as V3, v: W.atoms[2].pos.map((v, i) => v - W.atoms[0].pos[i]) as V3, r: 0.42, opacity: arc, p: arc, color: C.muted, width: 3}),
    ...symMol(cam, W, {op: C2, p: rot, numbers: ramp(t, 0.5, 1.4)}),
    dot3(cam, {pos: eNow, r: 11, opacity: eIn}),
    // planes for the final list
    ...plane3D(cam, {u: [1, 0, 0], v: [0, 0, 1], w: 1.2, h: 1.0, center: [0, 0, -0.1], p: ramp(t, wordOf(7, 'simetri') + 0.6, wordOf(7, 'simetri') + 1.4), opacity: back}),
    ...plane3D(cam, {u: [0, 1, 0], v: [0, 0, 1], w: 1.0, h: 1.0, center: [0, 0, -0.1], p: ramp(t, wordOf(7, 'simetri') + 1.2, wordOf(7, 'simetri') + 2.0), opacity: back}),
  ];
  const E2 = at2D(cam, eNow);
  const H2 = at2D(cam, hTarget);
  const hA = at2D(cam, pos[1]);
  const hB = at2D(cam, pos[2]);
  const hy = Math.max(hA.y, hB.y);
  const top = at2D(cam, [0, 0, 1.5]);

  // ---------- kartu kanan ----------
  const hCard = slot(t, wordOf(2, 'Hamilton') - 0.3, wordOf(3, 'komut') - 0.2);
  const comm = slot(t, wordOf(3, 'komut') - 0.2, cue(4) + 0.2);
  const eigen = ramp(t, wordOf(3, 'eigen') - 0.3, wordOf(3, 'eigen') + 0.5) * (1 - ramp(t, cue(4) - 0.2, cue(4) + 0.4, EASE_IN_OUT));
  const labCard = slot(t, cue(4) + 0.2, cue(5) + 0.2);
  const tPar = wordOf(4, 'paritas');
  const plots = ramp(t, tPar - 0.4, tPar + 0.5) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.4, EASE_IN_OUT));
  const flip = 0.5 - 0.5 * Math.cos((Math.PI * Math.max(0, t - tPar - 0.6)) / 2.0);
  const gen = ramp(t, wordOf(4, 'genap') - 0.3, wordOf(4, 'genap') + 0.5);
  const gan = ramp(t, wordOf(4, 'ganjil') - 0.3, wordOf(4, 'ganjil') + 0.5);

  // kapsul label
  const capT = [word(5, 6), word(5, 8), word(5, 10), word(5, 12)];
  const capUp = ramp(t, cue(6) - 0.3, cue(6) + 0.9, EASE_IN_OUT);
  const capOut = 1 - ramp(t, cue(7) - 0.3, cue(7) + 0.5, EASE_IN_OUT);
  const pulse = ramp(t, wordOf(5, 'bukan') - 0.3, wordOf(5, 'bukan') + 0.4) * (1 - capUp);
  // empat kegunaan
  const useP = USES.map((u) => ramp(t, wordOf(6, u.word) - 0.4, wordOf(6, u.word) + 0.5, BACK));
  const usesOut = 1 - ramp(t, cue(7) - 0.3, cue(7) + 0.6, EASE_IN_OUT);
  const before = slot(t, cue(7) + 0.4, dur + 1);
  const listT = wordOf(7, 'mendaftar');
  const LIST: [string, ('sub' | 'sup')?][][] = [[['E']], [['C'], ['2', 'sub']], [['σ'], ['v', 'sub']], [['σ'], ['v', 'sub'], ['′']]];
  const LCOL = [C.ink, C.gold, C.cyan, C.cyan];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <Glow x={cx} y={cy} r={s * 1.8} color="gold" opacity={0.12 * molOp} />
        <Render3D items={items} opacity={molOp} />
        {/* label sumbu & putaran */}
        <g opacity={molOp * (1 - toSmall) * (1 - back)}>
          <SyText x={top.x + 26} y={top.y - 4} parts={[['C'], ['2', 'sub'], ['  setengah putaran']]} size={32} color={C.gold} anchor="start" opacity={axIn} />
          <Label x={cx + 40} y={cy + 230} size={26} color={C.muted} opacity={arc}>
            garis bagi sudut H–O–H
          </Label>
        </g>
        <g opacity={swap}>
          <path d={`M${hA.x},${hy + 50} Q${(hA.x + hB.x) / 2},${hy + 140} ${hB.x},${hy + 50}`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="8 7" strokeDashoffset={-t * 20} markerEnd="url(#arrow-gold)" markerStart="url(#arrow-gold)" />
          <Label x={(hA.x + hB.x) / 2} y={hy + 130} size={30} color={C.gold} weight={600}>
            H1 ⇄ H2
          </Label>
        </g>
        {/* tarikan elektron */}
        <g opacity={eIn}>
          <line x1={E2.x} y1={E2.y} x2={H2.x} y2={H2.y} stroke={C.cyan} strokeWidth={3.5} strokeDasharray="7 6" strokeDashoffset={-t * 18} />
          <Label x={(E2.x + H2.x) / 2 + 26} y={(E2.y + H2.y) / 2 - 22} size={30} color={C.cyan} weight={600} font="serif" italic>
            r
          </Label>
          <Label x={E2.x} y={E2.y - 34} size={26} color={C.cyan} weight={600}>
            e⁻
          </Label>
        </g>
        <Label x={640} y={790} size={30} color={C.mint} weight={600} opacity={eqLab}>
          tarikan ke H1 → tarikan sama besar ke H2
        </Label>

        {/* plot paritas */}
        <g opacity={plots}>
          <ParityPlot x={1060} y={600} w={400} h={250} odd={false} flip={flip} color={C.mint} t={t} opacity={gen} />
          <ParityPlot x={1540} y={600} w={400} h={250} odd flip={flip} color={C.red} t={t} opacity={gan} />
          <Label x={1060} y={740} size={34} color={C.mint} weight={700} opacity={gen}>
            genap
          </Label>
          <Label x={1060} y={790} size={28} color={C.ink} font="serif" italic opacity={gen}>
            ψ(−x) = ψ(x)
          </Label>
          <Label x={1540} y={740} size={34} color={C.red} weight={700} opacity={gan}>
            ganjil
          </Label>
          <Label x={1540} y={790} size={28} color={C.ink} font="serif" italic opacity={gan}>
            ψ(−x) = −ψ(x)
          </Label>
          <Label x={1300} y={455} size={26} color={C.muted} opacity={gen}>
            cerminkan x → −x
          </Label>
        </g>

        {/* kapsul lambang */}
        {LABELS.map((L, k) => {
          const p = ramp(t, capT[k] - 0.3, capT[k] + 0.4, BACK);
          if (p <= 0.003) return null;
          const x = mix(930 + k * 230, 690 + k * 180, capUp);
          const y = mix(560, 330, capUp);
          const sc = mix(1, 0.72, capUp) * (1 + 0.08 * pulse * Math.sin(t * 6 + k));
          return (
            <g key={k} opacity={Math.min(1, p * 1.5) * capOut} transform={`translate(${x} ${y + (1 - p) * 20}) scale(${sc})`}>
              <rect x={-90} y={-46} width={180} height={92} rx={46} fill="rgba(10,14,30,0.92)" stroke={C.mint} strokeWidth={3} />
              <rect x={-100} y={-56} width={200} height={112} rx={56} fill={C.mint} opacity={0.06 + 0.12 * pulse} />
              <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontWeight={600} fontSize={60} fill={C.mint}>
                {L.main}
                {L.sub ? (
                  <tspan baselineShift="sub" fontSize={36}>
                    {L.sub}
                  </tspan>
                ) : null}
              </text>
            </g>
          );
        })}

        {/* empat kegunaan */}
        {USES.map((u, k) => {
          const p = useP[k];
          if (p <= 0.003) return null;
          const x = CARD_X[k];
          return (
            <g key={k} opacity={Math.min(1, p * 1.4) * usesOut} transform={`translate(0 ${(1 - p) * 30 + 3 * Math.sin(t * 1.1 + k)})`}>
              <rect x={x - CW / 2} y={CARD_Y - CHh / 2} width={CW} height={CHh} rx={20} fill="rgba(12,18,40,0.88)" stroke={C.mint} strokeOpacity={0.5} strokeWidth={2.5} />
              <rect x={x - CW / 2} y={CARD_Y - CHh / 2} width={CW} height={5} rx={2} fill={C.mint} />
              <circle cx={x - CW / 2 + 32} cy={CARD_Y - CHh / 2 + 38} r={18} fill={C.mint} />
              <text x={x - CW / 2 + 32} y={CARD_Y - CHh / 2 + 39} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={20} fill="#0b1022">
                {k + 1}
              </text>
              <text x={x - CW / 2 + 62} y={CARD_Y - CHh / 2 + 39} dominantBaseline="central" fontFamily={FONT.sans} fontWeight={600} fontSize={28} fill={C.ink}>
                {u.title}
              </text>
              <UseIcon k={k} x={x} y={CARD_Y + 30} t={t} />
            </g>
          );
        })}

        {/* daftar simetri air */}
        {LIST.map((parts, k) => {
          const p = ramp(t, listT - 0.2 + k * 0.45, listT + 0.5 + k * 0.45, BACK) * back;
          return (
            <g key={k} opacity={p}>
              <SyText x={1180} y={540 + k * 72} parts={parts} size={48} color={LCOL[k]} font="serif" italic anchor="start" />
              <Label x={1330} y={540 + k * 72} size={36} color={C.mint} weight={700}>
                ✓
              </Label>
            </g>
          );
        })}
      </Stage>

      <Stamp x={1420} y={460} p={same} color={C.mint} rot={-4} text="TAMPAK SAMA ✓" />
      <Card x={1400} y={300} opacity={hCard} scale={0.94 + 0.06 * hCard} accent={C.cyan} style={{width: 560, whiteSpace: 'normal', padding: '22px 32px'}}>
        <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 4, color: C.cyan}}>OPERATOR HAMILTON</div>
        <div style={{fontSize: 34, marginTop: 10, lineHeight: 1.3}}>
          <Op>H</Op> sesudah putaran <span style={{color: C.mint, fontWeight: 700}}>sama persis</span> dengan sebelumnya
        </div>
      </Card>
      <Formula x={1400} y={300} p={comm} accent={C.gold} caption="operator putaran komut dengan Hamiltonian">
        [ <Op>H</Op> , <Op color={C.gold}>R</Op> ] = 0
      </Formula>
      <Card x={1400} y={470} opacity={eigen} scale={0.94 + 0.06 * eigen} accent={C.mint} style={{padding: '16px 30px'}}>
        <div style={{fontSize: 34}}>
          → <span style={{color: C.mint, fontWeight: 700}}>fungsi eigen bersama</span>
        </div>
      </Card>
      <Card x={1300} y={280} opacity={labCard} scale={0.94 + 0.06 * labCard} accent={C.mint} style={{width: 640, whiteSpace: 'normal', padding: '20px 32px'}}>
        <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 4, color: C.mint}}>LABEL SIMETRI</div>
        <div style={{fontSize: 32, marginTop: 8, lineHeight: 1.3}}>setiap keadaan stasioner diberi label menurut perilakunya terhadap operasi simetri</div>
      </Card>
      <Card x={960} y={300} opacity={before} scale={0.94 + 0.06 * before} accent={C.gold} style={{padding: '20px 40px', textAlign: 'center'}}>
        <div style={{fontSize: 30, color: C.muted}}>semua ini diketahui sebelum</div>
        <div style={{fontSize: 58, fontFamily: FONT.serif, marginTop: 4}}>
          <Op>H</Op>
          <i>ψ</i> = <i>Eψ</i>
          <span style={{fontSize: 30, fontFamily: FONT.sans, color: C.gold}}> diselesaikan</span>
        </div>
      </Card>
    </AbsoluteFill>
  );
};
