import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, cyc, mix, ramp, smoothPath} from '../anim';
import {Card, Glow, Label, Stage} from '../components/primitives';
import {Render3D, SvgChem, VbDefs, type Cam} from '../components/vbC';
import {CARVONE_R, CARVONE_S, symMol} from '../components/syA';
import {Mark} from '../components/syB';
import {Receptor, Token, Vec2} from '../components/gF';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 44: (R)-karvon (mint) & (S)-karvon (jintan) berhadapan di kedua sisi cermin; rumus & ikatan sama, titik didih sama;
// reseptor penciuman (protein) kiral = "sarung tangan"; satu-satunya pembeda tanpa benda kiral lain: cahaya terpolarisasi.

const MIR = 960;

/** Daun mint: dua helai bergerigi halus dengan tulang daun, bergoyang pelan. */
const MintLeaf: React.FC<{x: number; y: number; t: number; p: number}> = ({x, y, t, p}) => {
  const leaf = (rot: number, k: number, sc: number) => (
    <g key={k} transform={`rotate(${rot + 4 * Math.sin(t * 1.3 + k)}) scale(${sc})`}>
      <path d="M0,0 C26,-14 40,-48 0,-92 C-40,-48 -26,-14 0,0 Z" fill="#3fbf6a" stroke="#9cf0b4" strokeWidth={2} />
      <path d="M0,-4 L0,-84" stroke="#c9ffd8" strokeWidth={2} opacity={0.8} />
      {[-1, 1].map((s) => [20, 38, 56].map((yy, j) => <path key={`${s}${j}`} d={`M0,${-yy} Q${s * 12},${-yy - 8} ${s * 20},${-yy - 16}`} fill="none" stroke="#c9ffd8" strokeWidth={1.4} opacity={0.65} />))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${(0.6 + 0.4 * p) * 1.35})`} opacity={p}>
      <path d="M0,0 Q4,22 -2,40" stroke="#2f9a52" strokeWidth={4} fill="none" />
      {leaf(-32, 0, 0.82)}
      {leaf(28, 1, 0.9)}
    </g>
  );
};

/** Biji jintan (caraway): butir melengkung cokelat berusuk. */
const Caraway: React.FC<{x: number; y: number; t: number; p: number}> = ({x, y, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${(0.6 + 0.4 * p) * 1.3})`} opacity={p}>
    {[
      [-24, -26, -30],
      [20, -34, 18],
      [-10, 2, 8],
      [30, -2, -22],
      [4, 26, 40],
    ].map(([dx, dy, r], k) => (
      <g key={k} transform={`translate(${dx} ${dy + 2 * Math.sin(t * 1.5 + k)}) rotate(${r})`}>
        <path d="M-30,5 C-18,-17 18,-17 30,5 C16,-3 -16,-3 -30,5 Z" fill="#9a6634" stroke="#e0b07a" strokeWidth={1.6} />
        <path d="M-24,1 C-12,-11 12,-11 24,1" fill="none" stroke="#f0cf9c" strokeWidth={1.3} opacity={0.75} />
        <path d="M-20,3 C-10,-6 10,-6 20,3" fill="none" stroke="#6a4220" strokeWidth={1.2} opacity={0.7} />
      </g>
    ))}
  </g>
);

/** Asap aroma yang naik bergelombang (siklus cyc agar tidak muncul mendadak). */
const Wisps: React.FC<{x: number; y: number; t: number; p: number; color: string; seed: number}> = ({x, y, t, p, color, seed}) => (
  <g opacity={p}>
    {[0, 1, 2].map((k) => {
      const ph = (((t * 0.35 + k / 3 + seed) % 1) + 1) % 1;
      const pts = Array.from({length: 12}, (_, i) => {
        const u = i / 11;
        return [x + (k - 1) * 26 + 16 * Math.sin(u * 6 + t * 1.8 + k + seed * 5), y - 30 - u * 120 - ph * 60] as [number, number];
      });
      return <path key={k} d={smoothPath(pts)} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" opacity={0.55 * cyc(ph)} />;
    })}
  </g>
);


/** Termometer kecil: kolom naik ke tingkat lv (0..1). */
const Thermo: React.FC<{x: number; y: number; lv: number; color: string; opacity: number; t: number}> = ({x, y, lv, color, opacity, t}) =>
  opacity <= 0.003 ? null : (
    <g opacity={opacity}>
      <rect x={x - 16} y={y - 170} width={32} height={190} rx={16} fill="rgba(200,215,255,0.06)" stroke="#c8d6ff" strokeOpacity={0.6} strokeWidth={3} />
      <circle cx={x} cy={y + 34} r={28} fill={color} stroke="#c8d6ff" strokeOpacity={0.6} strokeWidth={3} />
      <rect x={x - 7} y={y + 10 - 170 * lv - 2 * Math.sin(t * 2)} width={14} height={170 * lv + 20 + 2 * Math.sin(t * 2)} rx={7} fill={color} />
      {[0, 1, 2, 3, 4].map((k) => (
        <line key={k} x1={x + 16} y1={y - 20 - 34 * k} x2={x + 28} y2={y - 20 - 34 * k} stroke="#c8d6ff" strokeOpacity={0.5} strokeWidth={2} />
      ))}
    </g>
  );

/** Bidang polarisasi: panah dua arah bersudut ang (rad, 0 = tegak). */
const Pol: React.FC<{x: number; y: number; ang: number; len?: number; color: string; opacity?: number}> = ({x, y, ang, len = 62, color, opacity = 1}) => {
  const dx = len * Math.sin(ang);
  const dy = -len * Math.cos(ang);
  return (
    <g opacity={opacity}>
      <ellipse cx={x} cy={y} rx={len * 0.5} ry={len * 1.05} fill="none" stroke={C.faint} strokeWidth={2} />
      <Vec2 x1={x} y1={y} x2={x + dx} y2={y + dy} color={color} width={5} head={16} />
      <Vec2 x1={x} y1={y} x2={x - dx} y2={y - dy} color={color} width={5} head={16} />
    </g>
  );
};

export const Carvone: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- molekul ----------
  const inL = ramp(t, -0.2, 1.3, BACK);
  const inR = ramp(t, 0.4, 1.9, BACK);
  const name = ramp(t, wordOf(0, 'karvon') - 0.3, wordOf(0, 'karvon') + 0.5, BACK) * (1 - ramp(t, cue(1) + 0.4, cue(1) + 1.1, EASE_IN_OUT));
  const formula = ramp(t, wordOf(1, 'atom') - 0.3, wordOf(1, 'atom') + 0.5) * (1 - ramp(t, cue(3) - 0.5, cue(3) + 0.3, EASE_IN_OUT));
  const same = ramp(t, wordOf(1, 'ikatan') - 0.2, wordOf(1, 'persis') + 0.3);
  const mirror = ramp(t, wordOf(1, 'bayangan') - 0.4, wordOf(1, 'cermin') + 0.4, EASE_IN_OUT);
  const mint = ramp(t, wordOf(2, 'mint') - 0.3, wordOf(2, 'mint') + 0.5);
  const jin = ramp(t, wordOf(2, 'jintan') - 0.3, wordOf(2, 'jintan') + 0.5);
  const tTd = wordOf(2, 'titik');
  const thermo = ramp(t, tTd - 0.4, tTd + 0.4) * (1 - ramp(t, cue(3) - 0.4, cue(3) + 0.3, EASE_IN_OUT));
  const lvl = 0.72 * ramp(t, tTd, tTd + 1.6, EASE_IN_OUT);
  const eqT = ramp(t, wordOf(2, 'persis') - 0.2, wordOf(2, 'persis') + 0.5, BACK);

  // reseptor (baris 3)
  const tR = wordOf(3, 'reseptor');
  const up = ramp(t, tR - 0.6, tR + 0.6, EASE_IN_OUT) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.6, EASE_IN_OUT));
  const recIn = ramp(t, tR - 0.2, tR + 0.6, BACK) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.1, EASE_IN_OUT));
  const protK = ramp(t, wordOf(3, 'protein', 1) - 0.3, wordOf(3, 'protein', 1) + 0.5);
  const tokGo = ramp(t, wordOf(3, 'Interaksi') - 0.2, wordOf(3, 'Interaksi') + 1.6, EASE_IN_OUT);
  const fitOk = ramp(t, wordOf(3, 'Interaksi') + 1.5, wordOf(3, 'Interaksi') + 2.0);
  const U = 58;
  const SEAT = 735;
  const RX = [MIR - 470, MIR + 470];
  const rY = mix(560, SEAT, tokGo);
  const sY = Math.min(mix(560, SEAT, tokGo), SEAT - 1.13 * U) - 6 * Math.sin(t * 9) * ramp(t, wordOf(3, 'Interaksi') + 1.2, wordOf(3, 'Interaksi') + 1.6) * (1 - ramp(t, wordOf(3, 'Interaksi') + 2.4, wordOf(3, 'Interaksi') + 3.0));

  // cahaya terpolarisasi (baris 4)
  const l4 = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const tC = wordOf(4, 'cahaya');
  const rot = ramp(t, tC - 0.4, tC + 2.2, EASE_IN_OUT);
  const lightCard = ramp(t, wordOf(4, 'membedakan') - 0.3, wordOf(4, 'membedakan') + 0.6);
  const ALPHA = 0.55;

  // kamera: dua kamera yaw berlawanan → layar kanan tepat cermin layar kiri
  const dx = 470;
  const sh = ramp(t, tR - 0.6, tR + 0.6, EASE_IN_OUT);
  const s = mix(84, 62, sh);
  const yaw = -0.5 + t * 0.11;
  const cy = mix(450, 330, sh) + 6 * Math.sin(t * 0.8);
  const camL: Cam = {cx: MIR - dx, cy, s, yaw, pitch: -0.55};
  const camR: Cam = {cx: MIR + dx, cy, s, yaw: -yaw, pitch: -0.55};
  const glowPulse = 0.85 + 0.15 * Math.sin(t * 1.2);
  const iconOp = 1 - ramp(t, cue(3) - 0.5, cue(3) + 0.3, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <Glow x={MIR - dx} y={cy} r={340} color="mint" opacity={0.14 * inL * glowPulse + 0.1 * mint} />
        <Glow x={MIR + dx} y={cy} r={340} color="gold" opacity={0.12 * inR * glowPulse + 0.1 * jin} />

        {/* cermin vertikal */}
        <g opacity={mirror}>
          <defs>
            <linearGradient id="cv-mirror" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C.cyan} stopOpacity="0.02" />
              <stop offset="50%" stopColor={C.cyan} stopOpacity="0.2" />
              <stop offset="100%" stopColor={C.cyan} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={`M${MIR - 22},${180 + (1 - mirror) * 330} L${MIR + 22},${205 + (1 - mirror) * 330} L${MIR + 22},${850 - (1 - mirror) * 330} L${MIR - 22},${825 - (1 - mirror) * 330} Z`} fill="url(#cv-mirror)" stroke={C.cyan} strokeOpacity={0.7} strokeWidth={2.5} />
          {[0, 1].map((k) => {
            const ph = (((t * 0.22 + k * 0.5) % 1) + 1) % 1;
            const yy = 220 + ph * 560;
            return <path key={k} d={`M${MIR - 18},${yy} L${MIR + 18},${yy + 18} L${MIR + 18},${yy + 64} L${MIR - 18},${yy + 46} Z`} fill="#fff" opacity={0.12 * cyc(ph)} />;
          })}
          <Label x={MIR} y={160} size={26} color={C.cyan} weight={600} spacing={3} opacity={1 - sh}>
            CERMIN
          </Label>
        </g>

        {/* dua karvon */}
        <Render3D items={symMol(camL, CARVONE_R, {opacity: inL})} />
        <Render3D items={symMol(camR, CARVONE_S, {opacity: inR})} />
        <Label x={MIR} y={250} size={64} color={C.gold} weight={800} opacity={name}>
          karvon
        </Label>
        <Wisps x={MIR - dx} y={260} t={t} p={name} color={C.mint} seed={0.1} />
        <Wisps x={MIR + dx} y={260} t={t} p={name} color="#e2a868" seed={0.6} />

        {/* rumus molekul sama */}
        {[-1, 1].map((sd) => (
          <g key={sd} opacity={formula}>
            <SvgChem x={MIR + sd * dx} y={200} size={44} color={C.ink} opacity={1 - same} parts={[['C'], ['10', 'sub'], ['H'], ['14', 'sub'], ['O']]} />
            <SvgChem x={MIR + sd * dx} y={200} size={46} color={C.gold} opacity={same} parts={[['C'], ['10', 'sub'], ['H'], ['14', 'sub'], ['O']]} />
          </g>
        ))}
        <Label x={MIR} y={200} size={50} color={C.gold} weight={700} opacity={same * formula}>
          =
        </Label>

        {/* ikon aroma */}
        <g opacity={iconOp}>
          <MintLeaf x={MIR - dx - 170} y={830} t={t} p={mint} />
          <Label x={MIR - dx - 80} y={760} size={34} color={C.mint} weight={700} anchor="start" opacity={mint}>
            (R)-karvon
          </Label>
          <Label x={MIR - dx - 80} y={806} size={28} color={C.muted} anchor="start" opacity={mint}>
            bau daun mint
          </Label>
          <Caraway x={MIR + dx + 170} y={808} t={t} p={jin} />
          <Label x={MIR + dx + 80} y={760} size={34} color="#e2a868" weight={700} anchor="end" opacity={jin}>
            (S)-karvon
          </Label>
          <Label x={MIR + dx + 80} y={806} size={28} color={C.muted} anchor="end" opacity={jin}>
            bau jintan
          </Label>
        </g>
        <Wisps x={MIR - dx - 170} y={750} t={t} p={mint * iconOp} color={C.mint} seed={0.3} />
        <Wisps x={MIR + dx + 170} y={760} t={t} p={jin * iconOp} color="#e2a868" seed={0.8} />

        {/* titik didih sama (simetris terhadap cermin) */}
        <Thermo x={MIR - 110} y={520} lv={lvl} color={C.red} opacity={thermo} t={t} />
        <Thermo x={MIR + 110} y={520} lv={lvl} color={C.red} opacity={thermo} t={t} />
        <Label x={MIR} y={420} size={56} color={C.gold} weight={800} opacity={thermo * eqT}>
          =
        </Label>
        <Label x={MIR} y={640} size={28} color={C.ink} opacity={thermo}>
          titik didih
        </Label>

        {/* reseptor penciuman */}
        <Receptor x={RX[0]} y={SEAT} u={U} t={t} opacity={recIn} glow={fitOk} />
        <Receptor x={RX[1]} y={SEAT} u={U} t={t} opacity={recIn} />
        <Token x={RX[0]} y={rY} u={U} color={C.mint} label="R" opacity={recIn} glow={fitOk} />
        <Token x={RX[1]} y={sY} u={U} flip color={C.amber} label="S" opacity={recIn} />
        <g opacity={recIn}>
          <Mark x={RX[0] + 170} y={SEAT - 40} ok p={fitOk} size={34} />
          <Mark x={RX[1] - 170} y={SEAT - 40} ok={false} p={fitOk} size={34} />
          <Label x={MIR} y={600} size={30} color={C.violet} weight={600}>
            reseptor penciuman
          </Label>
          <Label x={MIR} y={645} size={28} color={C.violet} opacity={protK}>
            protein · kiral
          </Label>
          <Label x={RX[0]} y={SEAT + 125} size={28} color={C.mint} opacity={fitOk}>
            pas: bau mint
          </Label>
          <Label x={RX[1]} y={SEAT + 125} size={28} color="#e2a868" opacity={fitOk}>
            tidak pas
          </Label>
        </g>

        {/* polarimeter mini: berkas lewat sampel, bidang berputar berlawanan */}
        <g opacity={l4}>
          {[-1, 1].map((sd) => {
            const x0 = MIR + sd * dx;
            const col = sd < 0 ? C.mint : '#e2a868';
            const ang = sd * ALPHA * rot;
            return (
              <g key={sd}>
                <line x1={x0 - 330} y1={680} x2={x0 + 330} y2={680} stroke="#fff6c8" strokeWidth={10} strokeOpacity={0.12} strokeLinecap="round" />
                <line x1={x0 - 330} y1={680} x2={x0 + 330} y2={680} stroke="#fff6c8" strokeWidth={2.5} strokeOpacity={0.7} strokeDasharray="10 8" strokeDashoffset={-t * 60} />
                <Pol x={x0 - 240} y={680} ang={0} color="#fff6c8" />
                <rect x={x0 - 110} y={640} width={220} height={80} rx={40} fill={col} fillOpacity={0.18} stroke="#c8d6ff" strokeOpacity={0.6} strokeWidth={3} />
                <Pol x={x0 + 240} y={680} ang={ang} color={col} />
                <path
                  d={`M${x0 + 240},${680 - 86} A86,86 0 0 ${sd > 0 ? 1 : 0} ${x0 + 240 + 86 * Math.sin(ang)},${680 - 86 * Math.cos(ang)}`}
                  fill="none"
                  stroke={col}
                  strokeWidth={3}
                  opacity={Math.min(1, rot * 3)}
                />
                <Label x={x0 + 240} y={800} size={34} color={col} weight={700} opacity={rot}>
                  {sd < 0 ? '(−) ke kiri' : '(+) ke kanan'}
                </Label>
                <Label x={x0} y={800} size={26} color={C.muted}>
                  larutan
                </Label>
              </g>
            );
          })}
        </g>
      </Stage>
      <Card x={MIR} y={520} opacity={lightCard} accent={C.gold} style={{fontSize: 34, padding: '14px 30px', textAlign: 'center'}}>
        satu-satunya pembeda: <span style={{color: C.gold, fontWeight: 700}}>cahaya terpolarisasi</span>
      </Card>
    </AbsoluteFill>
  );
};
