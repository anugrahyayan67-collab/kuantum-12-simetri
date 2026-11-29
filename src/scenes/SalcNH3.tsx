import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Formula, Frac, Glow, Label, Stage, Sub, V} from '../components/primitives';
import {CalcLine, S1, Tk, pulse} from '../components/gD';
import {Tx} from '../components/gE';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 33: SALC amonia (tampak atas). A₁ ∝ φ₁ + φ₂ + φ₃; E: 2φ₁ − φ₂ − φ₃ dan φ₂ − φ₃
// (dari P^E φ₂ = 2φ₂ − φ₁ − φ₃, dibuang komponen searah fungsi pertama: + ½(2φ₁ − φ₂ − φ₃) = ³⁄₂(φ₂ − φ₃)).
// Kedua fungsi E berenergi sama; mirip p_y dan p_x, dan berpasangan dengan 2p_x, 2p_y N (juga e).

const ANG = [90, 210, 330].map((a) => (a * Math.PI) / 180);
const pos = (cx: number, cy: number, R: number) => ANG.map((a) => [cx + R * Math.cos(a), cy - R * Math.sin(a)] as [number, number]);

/** Segitiga NH₃ tampak atas dengan tiga 1s berkoefisien. */
const Tri: React.FC<{cx: number; cy: number; R: number; c: number[]; t: number; opacity?: number; r0?: number; node?: number; lobes?: number; lobeKind?: 'x' | 'y'}> = ({
  cx,
  cy,
  R,
  c,
  t,
  opacity = 1,
  r0 = 46,
  node = 0,
  lobes = 0,
  lobeKind = 'y',
}) => {
  if (opacity <= 0.002) return null;
  const P = pos(cx, cy, R);
  const L = R * 0.95;
  return (
    <g opacity={opacity}>
      {/* cuping p di belakang */}
      {lobes > 0.01 ? (
        <g opacity={lobes * 0.75}>
          {lobeKind === 'y' ? (
            <>
              <ellipse cx={cx} cy={cy - L * 0.55} rx={L * 0.33} ry={L * 0.55} fill={C.gold} fillOpacity={0.1} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" />
              <ellipse cx={cx} cy={cy + L * 0.55} rx={L * 0.33} ry={L * 0.55} fill={C.violet} fillOpacity={0.1} stroke={C.violet} strokeWidth={2.5} strokeDasharray="6 6" />
            </>
          ) : (
            <>
              <ellipse cx={cx - L * 0.55} cy={cy + R * 0.3} rx={L * 0.55} ry={L * 0.33} fill={C.gold} fillOpacity={0.1} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" />
              <ellipse cx={cx + L * 0.55} cy={cy + R * 0.3} rx={L * 0.55} ry={L * 0.33} fill={C.violet} fillOpacity={0.1} stroke={C.violet} strokeWidth={2.5} strokeDasharray="6 6" />
            </>
          )}
        </g>
      ) : null}
      {P.map(([x, y], k) => (
        <line key={k} x1={cx} y1={cy} x2={x} y2={y} stroke={C.muted} strokeWidth={5} strokeOpacity={0.45} />
      ))}
      {/* garis simpul melalui H₁ dan N */}
      {node > 0.01 ? <line x1={cx} y1={cy - R * 1.45} x2={cx} y2={cy + R * 0.95} stroke={C.ink} strokeWidth={3} strokeDasharray="10 9" opacity={node * 0.8} /> : null}
      <circle cx={cx} cy={cy} r={r0 * 0.55} fill={C.blue} stroke="#0b1430" strokeWidth={3} />
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="central" fontSize={r0 * 0.45} fontWeight={700} fill="#0b1430" fontFamily="sans-serif">
        N
      </text>
      {P.map(([x, y], k) => (
        <g key={`s${k}`}>
          <S1 x={x} y={y} c={c[k]} r0={r0} t={t} ph={k} />
          <text x={x + (k === 0 ? 0 : k === 1 ? -r0 * 1.5 : r0 * 1.5)} y={y + (k === 0 ? -r0 * 1.55 : r0 * 1.1)} textAnchor="middle" dominantBaseline="central" fontFamily="serif" fontStyle="italic" fontSize={28} fill={C.muted}>
            φ<tspan baselineShift="sub" fontSize={18}>{k + 1}</tspan>
          </text>
        </g>
      ))}
    </g>
  );
};

const lerp3 = (a: number[], b: number[], p: number) => a.map((v, i) => v + (b[i] - v) * p);

export const SalcNH3: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);

  // keadaan koefisien
  const toA1 = ramp(t, wordOf(1, 'phi', 0) - 0.3, wordOf(1, 'phi', 2) + 0.3, EASE_IN_OUT);
  const toE1 = ramp(t, wordOf(2, 'phi', 0) - 0.2, wordOf(2, 'phi', 2) + 0.4, EASE_IN_OUT);
  const toE2 = ramp(t, wordOf(3, 'hasilnya') - 0.2, wordOf(3, 'hasilnya') + 1.4, EASE_IN_OUT);
  const c0 = [0.02, 0.02, 0.02];
  const cA = [1, 1, 1];
  const cE1 = [2, -1, -1];
  const cE2 = [0, 1, -1];
  let c = lerp3(c0, cA, toA1);
  c = lerp3(c, cE1, toE1);
  c = lerp3(c, cE2, toE2);
  const beat = 1 + 0.08 * Math.sin(t * 3.2) * toA1 * (1 - toE1);
  const node = ap(wordOf(3, 'simpul'));

  // tata letak: satu segitiga besar → dua segitiga kecil (baris 4–5)
  const split = ramp(t, cue(4) - 0.3, cue(4) + 1.1, EASE_IN_OUT);
  const bigOp = ramp(t, 0, 0.8) * (1 - split);
  const pairOp = split;
  const lobes = ap(wordOf(4, 'mirip'), 0.8);
  const level = ap(wordOf(4, 'energi'));
  const nOrb = ap(wordOf(5, 'nitrogen'), 0.7);
  const match = ap(wordOf(5, 'menjodohkan'), 0.7);

  // kartu
  const cardA = slot(t, wordOf(1, 'phi', 0), cue(2) - 0.2);
  const cardE1 = slot(t, wordOf(2, 'phi', 0), cue(3) + 0.1);
  const needOne = ap(wordOf(3, 'satu'));
  const calc = [wordOf(3, 'Proyeksikan'), wordOf(3, 'kurangkan'), wordOf(3, 'hasilnya')];
  const calcIn = Math.min(ap(calc[0]), 1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT));
  const cardE2 = slot(t, wordOf(3, 'hasilnya') + 0.2, cue(4) - 0.2);
  const ring = pulse(t, wordOf(1, 'berdenyut'), 2.4);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <Glow x={mix(600, 760, split)} y={480} r={420} color="cyan" opacity={0.08} />

        {/* segitiga besar */}
        <g opacity={bigOp} transform={`translate(600 480) scale(${beat}) translate(-600 -480)`}>
          <Tri cx={600} cy={500} R={210} c={c} t={t} node={node} />
          <circle cx={600} cy={500} r={250} fill="none" stroke={C.mint} strokeWidth={4} opacity={ring * 0.7} />
        </g>
        <Label x={600} y={830} size={28} color={C.muted} opacity={bigOp * ap(cue(0) + 0.5)}>
          NH₃ dilihat dari atas sumbu C₃ · tiga orbital 1s H
        </Label>

        {/* dua fungsi E berdampingan */}
        <g opacity={pairOp}>
          <Tri cx={420} cy={470} R={150} c={cE1} t={t} r0={38} lobes={lobes} lobeKind="y" />
          <Tri cx={1000} cy={470} R={150} c={cE2} t={t} r0={38} lobes={lobes} lobeKind="x" node={1} />
          <Tx x={420} y={720} parts={[['2φ'], ['1', 'sub'], [' − φ'], ['2', 'sub'], [' − φ'], ['3', 'sub']]} size={32} color={C.gold} font="serif" italic />
          <Tx x={1000} y={720} parts={[['φ'], ['2', 'sub'], [' − φ'], ['3', 'sub']]} size={32} color={C.gold} font="serif" italic />
          <Tx x={420} y={770} parts={[['mirip p'], ['y', 'sub']]} size={28} color={C.muted} font="sans" opacity={lobes} />
          <Tx x={1000} y={770} parts={[['mirip p'], ['x', 'sub']]} size={28} color={C.muted} font="sans" opacity={lobes} />

          {/* tingkat energi */}
          <g opacity={level}>
            <line x1={1380} y1={640} x2={1700} y2={640} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
            <circle cx={1480} cy={640} r={12} fill={C.gold} />
            <circle cx={1600} cy={640} r={12} fill={C.gold} />
            <Tx x={1540} y={690} parts={[['e'], [' (berdegenerasi dua)']]} size={28} color={C.gold} font="serif" italic />
            <Label x={1540} y={580} size={26} color={C.muted}>
              energi sama
            </Label>
          </g>
          {/* orbital p N */}
          <g opacity={nOrb}>
            <rect x={1340} y={210} width={400} height={290} rx={22} fill="rgba(10,14,30,0.78)" stroke={C.blue} strokeOpacity={0.6} strokeWidth={2} />
            <Tx x={1540} y={250} parts={[['nitrogen: 2p'], ['x', 'sub'], [', 2p'], ['y', 'sub']]} size={28} color={C.blue} font="sans" weight={700} />
            {[0, 1].map((k) => {
              const x = 1460 + k * 160;
              const y = 380;
              return (
                <g key={k}>
                  {k === 0 ? (
                    <>
                      <ellipse cx={x} cy={y - 42} rx={26} ry={42} fill={C.gold} fillOpacity={0.3} stroke={C.gold} strokeWidth={2.5} />
                      <ellipse cx={x} cy={y + 42} rx={26} ry={42} fill={C.violet} fillOpacity={0.3} stroke={C.violet} strokeWidth={2.5} />
                    </>
                  ) : (
                    <>
                      <ellipse cx={x - 42} cy={y} rx={42} ry={26} fill={C.gold} fillOpacity={0.3} stroke={C.gold} strokeWidth={2.5} />
                      <ellipse cx={x + 42} cy={y} rx={42} ry={26} fill={C.violet} fillOpacity={0.3} stroke={C.violet} strokeWidth={2.5} />
                    </>
                  )}
                  <circle cx={x} cy={y} r={9} fill={C.blue} />
                </g>
              );
            })}
            <Tx x={1540} y={472} parts={[['juga e']]} size={26} color={C.gold} font="serif" italic />
          </g>
          {/* garis jodoh */}
          <g opacity={match}>
            <path d="M 560 330 C 900 150, 1200 200, 1340 300" fill="none" stroke={C.mint} strokeWidth={4} strokeDasharray="10 8" />
            <path d="M 1140 360 C 1220 330, 1280 360, 1340 400" fill="none" stroke={C.mint} strokeWidth={4} strokeDasharray="10 8" />
            <Label x={960} y={190} size={30} color={C.mint} weight={700}>
              e ↔ e: dijodohkan simetri
            </Label>
          </g>
        </g>
        <g opacity={needOne * (1 - split)}>
          <Label x={1340} y={660} size={28} color={C.gold}>
            E berdimensi dua → butuh satu fungsi lagi
          </Label>
        </g>
      </Stage>

      {/* kartu kombinasi */}
      <Formula x={1340} y={360} p={cardA} size={54} accent={C.mint} caption="ketiganya sefase">
        <V>A</V>
        <Sub>1</Sub>: <V>φ</V>
        <Sub>1</Sub> + <V>φ</V>
        <Sub>2</Sub> + <V>φ</V>
        <Sub>3</Sub>
      </Formula>
      <Formula x={1340} y={360} p={cardE1} size={54} accent={C.gold} caption="satu besar sefase, dua berlawanan berbobot setengah">
        <V>E</V>: 2<V>φ</V>
        <Sub>1</Sub> − <V>φ</V>
        <Sub>2</Sub> − <V>φ</V>
        <Sub>3</Sub>
      </Formula>
      <CalcLine x={1340} y={470} anchor="center" size={34} opacity={calcIn} card accent={C.gold}>
        <Tk p={ap(calc[0])}>
          <V>P</V>
          <sup>E</sup>
          <V>φ</V>
          <Sub>2</Sub> ∝ 2<V>φ</V>
          <Sub>2</Sub> − <V>φ</V>
          <Sub>1</Sub> − <V>φ</V>
          <Sub>3</Sub>
        </Tk>
        <br />
        <Tk p={ap(calc[1])}>
          + <Frac n="1" d="2" />
          (2<V>φ</V>
          <Sub>1</Sub> − <V>φ</V>
          <Sub>2</Sub> − <V>φ</V>
          <Sub>3</Sub>)
        </Tk>
        <br />
        <Tk p={ap(calc[2])} color={C.gold}>
          = <Frac n="3" d="2" />
          (<V>φ</V>
          <Sub>2</Sub> − <V>φ</V>
          <Sub>3</Sub>)
        </Tk>
      </CalcLine>
      <Formula x={1340} y={220} p={cardE2} size={50} accent={C.gold} caption="simpul melewati H₁ dan N">
        <V>E</V>: <V>φ</V>
        <Sub>2</Sub> − <V>φ</V>
        <Sub>3</Sub>
      </Formula>
    </AbsoluteFill>
  );
};
