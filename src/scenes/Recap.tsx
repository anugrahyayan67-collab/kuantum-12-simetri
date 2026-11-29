import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Glow, Label, Stage} from '../components/primitives';
import {OpIcon, type OpKind} from '../components/syA';
import {GroupBadge} from '../components/syC';
import {Hand} from '../components/gF';
import {Tx} from '../components/gE';
import {wlColor} from '../components/viz';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 46: rangkuman — lima tonggak (operasi & matriks → grup titik & kepolaran → representasi, irep,
// rumus reduksi, tabel karakter → integral lenyap: OM, IR/Raman, transisi → kiralitas) lalu rantai
// bentuk → grup → tabel → label → sifat terukur; teaser spektroskopi molekul.

const XS = [270, 615, 960, 1305, 1650];
const COLS = [C.gold, C.cyan, C.mint, C.amber, C.pink];
const TITLES = ['operasi simetri', 'grup titik', 'representasi', 'integral lenyap', 'kiralitas'];
const NOTES = [
  ['E, Cₙ, σ, i, Sₙ', 'matriks: det & teras'],
  ['diagram alir', 'meramal kepolaran'],
  ['irep & tabel karakter', 'rumus reduksi'],
  ['OM · IR/Raman', 'transisi diizinkan'],
  ['tanpa Sₙ', 'aktivitas optik'],
];
const CHAIN = ['bentuk molekul', 'grup titik', 'tabel karakter', 'label irep', 'sifat terukur'];

export const Recap: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const ap = (a: number, d = 0.5) => ramp(t, a - 0.25, a + d);

  const cardT = [cue(1), cue(2), cue(3), cue(4), cue(5)];
  const cardsOut = 1 - ramp(t, cue(7) - 0.3, cue(7) + 0.6, EASE_IN_OUT);
  const subT = [
    [wordOf(1, 'lima'), wordOf(1, 'matriks')],
    [wordOf(2, 'diagram'), wordOf(2, 'kepolaran')],
    [wordOf(3, 'tabel'), wordOf(3, 'reduksi')],
    [wordOf(4, 'orbital'), wordOf(4, 'transisi')],
    [wordOf(5, 'kiralitas'), wordOf(5, 'optik')],
  ];
  const active = (k: number) => {
    const a = cardT[k];
    const b = k < 4 ? cardT[k + 1] : cue(6);
    return Math.min(ramp(t, a - 0.2, a + 0.6), 1 - ramp(t, b - 0.4, b + 0.2, EASE_IN_OUT));
  };
  const chainT = [wordOf(6, 'bentuk'), wordOf(6, 'grup'), wordOf(6, 'tabel'), wordOf(6, 'label'), wordOf(6, 'sifat')];
  const chainOut = 1 - ramp(t, cue(7) - 0.3, cue(7) + 0.6, EASE_IN_OUT);
  const before = ap(wordOf(6, 'Semuanya'), 0.6) * chainOut;
  const tease = ap(cue(7) + 0.2, 0.9);
  const dyCards = mix(110, 0, ramp(t, cue(6) - 0.6, cue(6) + 0.4, EASE_IN_OUT));
  const thread = ramp(t, 0.3, cue(1) - 0.2, EASE_IN_OUT);
  const threadOut = 1 - ramp(t, cue(1) - 0.4, cue(1) + 0.6, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <Glow x={960} y={420} r={620} color="gold" opacity={0.06} />

        {/* benang merah (baris 0) */}
        <g opacity={threadOut}>
          <path
            d={`M 160 ${490} ${Array.from({length: 40}, (_, k) => {
              const x = 160 + (1600 * (k + 1)) / 40;
              return `L ${x.toFixed(1)} ${(490 + 40 * Math.sin(k * 0.5 + t * 1.2)).toFixed(1)}`;
            }).join(' ')}`}
            fill="none"
            stroke={C.red}
            strokeWidth={5}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 100"
            strokeDashoffset={100 * (1 - thread)}
          />
          <Label x={960} y={600} size={34} color={C.red} weight={700} opacity={ramp(t, 0.6, 1.4)}>
            benang merah: 46 bab dalam satu rantai
          </Label>
        </g>
        <g transform={`translate(0 ${dyCards})`}>
        {/* garis jalur di belakang kartu */}
        <line x1={XS[0]} y1={380} x2={XS[0] + (XS[4] - XS[0]) * ramp(t, cue(1), cue(5) + 1, EASE_IN_OUT)} y2={380} stroke={C.faint} strokeWidth={4} opacity={cardsOut} />

        {/* lima kartu tonggak */}
        {XS.map((x, k) => {
          const p = ramp(t, cardT[k] - 0.2, cardT[k] + 0.6, BACK) * cardsOut;
          if (p <= 0.003) return null;
          const act = active(k);
          const col = COLS[k];
          return (
            <g key={k} opacity={Math.min(1, p * 1.4)} transform={`translate(${x} ${380}) scale(${0.85 + 0.15 * p + 0.04 * act}) translate(${-x} ${-380})`}>
              <rect x={x - 155} y={210} width={310} height={340} rx={24} fill="rgba(10,14,30,0.82)" stroke={col} strokeOpacity={0.35 + 0.55 * act} strokeWidth={2.5 + 1.5 * act} />
              <circle cx={x} cy={210} r={26} fill={col} />
              <text x={x} y={211} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={800} fontSize={24} fill="#0b1022">
                {k + 1}
              </text>
              {/* ikon */}
              <g>
                {k === 0
                  ? (['E', 'C', 'sigma', 'i', 'S'] as OpKind[]).map((kind, j) => <OpIcon key={kind} kind={kind} x={x - 112 + j * 56} y={320} s={0.55} t={t + j} />)
                  : null}
                {k === 1 ? <GroupBadge x={x} y={320} parts={[['C'], ['2v', 'sub']]} color={C.cyan} p={1} size={44} t={t} /> : null}
                {k === 2
                  ? [
                      [1, 1, 1],
                      [1, 1, -1],
                      [2, -1, 0],
                    ].map((row, r) =>
                      row.map((v, c) => (
                        <text key={`${r}${c}`} x={x - 60 + c * 60} y={278 + r * 38} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontSize={28} fontWeight={600} fill={v > 0 ? C.mint : v < 0 ? C.red : C.muted}>
                          {v < 0 ? `−${-v}` : v}
                        </text>
                      )),
                    )
                  : null}
                {k === 3 ? (
                  <g>
                    {[0, 1, 2].map((j) => (
                      <line key={j} x1={x - 90 + j * 60} y1={350} x2={x - 90 + j * 60} y2={350 - (30 + 40 * Math.abs(Math.sin(t * 1.5 + j)))} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
                    ))}
                    <line x1={x + 70} y1={350} x2={x + 110} y2={350} stroke={C.mint} strokeWidth={4} />
                    <line x1={x + 70} y1={290} x2={x + 110} y2={290} stroke={C.mint} strokeWidth={4} />
                    <line x1={x + 90} y1={345} x2={x + 90} y2={300} stroke={C.gold} strokeWidth={4} />
                    <path d={`M${x + 82},${306} L${x + 90},${292} L${x + 98},${306} Z`} fill={C.gold} />
                  </g>
                ) : null}
                {k === 4 ? (
                  <g>
                    <Hand x={x - 55} y={325} s={0.55} />
                    <Hand x={x + 55} y={325} s={0.55} right />
                    <line x1={x} y1={270} x2={x} y2={380} stroke={C.cyan} strokeWidth={3} strokeDasharray="6 6" />
                  </g>
                ) : null}
              </g>
              <Label x={x} y={430} size={30} color={col} weight={700}>
                {TITLES[k]}
              </Label>
              <Label x={x} y={478} size={24} color={C.ink} opacity={ap(subT[k][0])}>
                {NOTES[k][0]}
              </Label>
              <Label x={x} y={515} size={24} color={C.muted} opacity={ap(subT[k][1])}>
                {NOTES[k][1]}
              </Label>
            </g>
          );
        })}

        </g>
        {/* rantai penalaran */}
        {CHAIN.map((s, k) => {
          const p = ap(chainT[k], 0.6) * chainOut;
          if (p <= 0.003) return null;
          const x = 220 + k * 370;
          const lit = Math.max(0, 1 - Math.abs(t - chainT[k] - 0.6) / 1.4);
          return (
            <g key={k} opacity={p}>
              <rect x={x - 150} y={620} width={300} height={78} rx={39} fill="rgba(10,14,30,0.85)" stroke={C.gold} strokeOpacity={0.5 + 0.5 * lit} strokeWidth={2.5 + 2 * lit} />
              <Label x={x} y={660} size={28} color={C.ink} weight={600}>
                {s}
              </Label>
              {k < 4 ? (
                <g opacity={ap(chainT[k + 1] - 0.3)}>
                  <line x1={x + 155} y1={659} x2={x + 208} y2={659} stroke={C.gold} strokeWidth={4} />
                  <path d={`M${x + 214},659 L${x + 200},650 L${x + 200},668 Z`} fill={C.gold} />
                </g>
              ) : null}
            </g>
          );
        })}
        <Label x={960} y={780} size={32} color={C.gold} weight={600} opacity={before}>
          semuanya sebelum persamaan Schrödinger diselesaikan
        </Label>

        {/* teaser spektroskopi */}
        <g opacity={tease}>
          {[430, 486, 520, 589, 656].map((nm, k) => (
            <rect key={nm} x={560 + k * 190} y={320} width={14} height={260} rx={7} fill={wlColor(nm)} opacity={0.45 + 0.4 * Math.abs(Math.sin(t * 1.3 + k))} />
          ))}
          <Tx x={960} y={680} parts={[['berikutnya: spektroskopi molekul']]} size={44} color={C.ink} font="sans" weight={700} />
          <Label x={960} y={740} size={28} color={C.muted}>
            label simetri jadi bahasa sehari-hari
          </Label>
        </g>
      </Stage>
    </AbsoluteFill>
  );
};
