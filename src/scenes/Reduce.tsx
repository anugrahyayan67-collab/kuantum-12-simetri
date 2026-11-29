import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Frac, Glow, Stage, Sub} from '../components/primitives';
import {CalcLine, CharGrid, gridGeo, hc, pulse, StepTag, Tk, type GRow, type P} from '../components/gD';
import {Check} from '../components/moB';
import {SyText} from '../components/syC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Rumus reduksi nᵢ = (1/h) Σ g χ(R) χᵢ(R). NH₃ (3 × H 1s): Γ = (3, 0, 1) → A₁: 6/6 = 1, A₂: 0, E: 6/6 = 1 → Γ = A₁ + E (1 + 2 = 3).

const TX = 130;
const TY = 190;
const CW = [150, 150, 170, 170];
const RH = 64;
const G = gridGeo(TX, TY, CW, 72, RH, 4);
const HEAD: P[] = [[['C'], ['3v', 'sub']], [['E']], [['2C'], ['3', 'sub']], [['3σ'], ['v', 'sub']]];
const ROWS: GRow[] = [
  {lab: [['A'], ['1', 'sub']], cells: [{v: 1}, {v: 1}, {v: 1}]},
  {lab: [['A'], ['2', 'sub']], cells: [{v: 1}, {v: 1}, {v: -1}]},
  {lab: [['E']], cells: [{v: 2}, {v: -1}, {v: 0}]},
  {lab: [['Γ']], labCol: C.blue, cells: [{v: 3, color: C.blue}, {v: 0, color: C.blue}, {v: 1, color: C.blue}]},
];

const OUTS: {parts: P; col: string; y: number}[] = [
  {parts: [['A'], ['1', 'sub']], col: C.mint, y: 320},
  {parts: [['A'], ['2', 'sub']], col: C.red, y: 450},
  {parts: [['E']], col: C.gold, y: 580},
];

export const Reduce: React.FC = () => {
  const {t, cue, word, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const w = word;

  // ---------- baris 0–1: prisma ----------
  const pr = ramp(t, 0.2, 1.6) * (1 - ramp(t, cue(2) - 0.6, cue(2) + 0.1, EASE_IN_OUT));
  const fan = ramp(t, w(0, 8) - 0.3, w(0, 9) + 0.8, EASE_IN_OUT);
  const ask = ramp(t, w(1, 5) - 0.3, w(1, 5) + 0.5, BACK);
  const gLit = pulse(t, w(1, 3), 2.2);
  const beam = (t * 0.6) % 1;

  // ---------- baris 2: proyeksi vektor ----------
  const vp = ramp(t, cue(2) - 0.1, cue(2) + 0.8) * (1 - ramp(t, cue(3) - 0.6, cue(3), EASE_IN_OUT));
  const vecGrow = ramp(t, w(2, 3) - 0.2, w(2, 5) + 0.3, EASE_IN_OUT);
  const projP = ramp(t, w(2, 6) - 0.1, w(2, 9) + 0.3, EASE_IN_OUT);
  const ortho = ramp(t, w(2, 13) - 0.3, w(2, 13) + 0.5);
  const ans = ramp(t, w(2, 16) - 0.3, w(2, 18) + 0.3);
  const OX = 420;
  const OY = 700;
  const U = 110;
  const ang = 0.15 * Math.sin(t * 0.5);
  const vx = (3 * Math.cos(ang) - 2 * Math.sin(ang)) * vecGrow;
  const vy = (3 * Math.sin(ang) + 2 * Math.cos(ang)) * vecGrow;
  const MAP: [string, string, number][] = [
    ['vektor', 'representasi Γ', w(2, 5)],
    ['sumbu', 'irep', w(2, 9)],
    ['sumbu ⊥', 'irep ortogonal', w(2, 13)],
    ['komponen', 'nᵢ', w(2, 18)],
  ];

  // ---------- baris 3: rumus besar ----------
  const big = ramp(t, cue(3) - 0.2, cue(3) + 0.7) * (1 - ramp(t, cue(4) - 0.5, cue(4) + 0.1, EASE_IN_OUT));
  const hl = (a: number, b: number) => Math.min(ramp(t, a - 0.25, a + 0.3), 1 - ramp(t, b, b + 0.5));
  const H_n = hl(w(3, 1), w(3, 6));
  const H_h = hl(w(3, 6), w(3, 10));
  const H_s = hl(w(3, 11), w(3, 15));
  const H_g = hl(w(3, 16), w(3, 20));
  const H_c = hl(w(3, 21), w(3, 23));
  const H_ci = hl(w(3, 24), cue(4) - 0.6);
  const legend: [P, string, number][] = [
    [[['n'], ['i', 'sub'], [' = berapa kali irep i muncul']], C.mint, w(3, 1)],
    [[['h'], [' = orde grup']], C.gold, w(3, 8)],
    [[['Σ = jumlah untuk setiap kelas']], C.ink, w(3, 11)],
    [[['g'], [' = banyaknya operasi dalam kelas']], C.gold, w(3, 16)],
    [[['χ(R) = karakter representasi Γ']], C.blue, w(3, 21)],
    [[['χ'], ['i', 'sub'], ['(R) = karakter irep']], C.violet, w(3, 24)],
  ];

  // ---------- baris 4–7: NH₃ ----------
  const tab = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const gT = [w(4, 10), w(4, 11), w(4, 12)];
  const cp = (r: number, c: number) => (r < 3 ? 1 : ramp(t, gT[c] - 0.2, gT[c] + 0.4, BACK));
  const lp = (r: number) => (r < 3 ? 1 : ramp(t, gT[0] - 0.6, gT[0], BACK));
  const small = ramp(t, cue(4) + 0.2, cue(4) + 1.2) * (1 - ramp(t, cue(7) - 0.4, cue(7) + 0.2, EASE_IN_OUT));

  // token waktu
  const T5 = {lab: w(5, 1), h: w(5, 3), e: w(5, 7), c2: w(5, 10), sv: w(5, 14), sum: w(5, 20), res: w(5, 23)};
  const T6a = {lab: w(6, 1), h: w(6, 3), e: w(6, 7), c2: w(6, 8), sv: w(6, 10), res: w(6, 12)};
  const T6b = {lab: w(6, 13), h: w(6, 15), e: w(6, 19), c2: w(6, 22), sv: w(6, 24), res: w(6, 26)};
  const tk = (a: number) => ramp(t, a - 0.2, a + 0.35);
  // sorotan sel saat suku diucapkan
  const term = (a: number, b: number) => Math.min(ramp(t, a - 0.2, a + 0.2), 1 - ramp(t, b - 0.1, b + 0.3));
  const cellLit = (r: number, c: number) => {
    const sets: [number, number, number][] = [
      [0, T5.e, T5.c2],
      [1, T5.c2, T5.sv],
      [2, T5.sv, T5.sum],
      [0, T6a.e, T6a.c2],
      [1, T6a.c2, T6a.sv],
      [2, T6a.sv, T6a.res],
      [0, T6b.e, T6b.c2],
      [1, T6b.c2, T6b.sv],
      [2, T6b.sv, T6b.res],
    ];
    const irep = (k: number) => (k < 3 ? 0 : k < 6 ? 1 : 2);
    let v = 0;
    sets.forEach(([col, a, b], k) => {
      if (col === c && (r === 3 || r === irep(k))) v = Math.max(v, term(a, b));
    });
    return v;
  };
  const rowLit = (r: number) =>
    r === 0 ? term(T5.lab, cue(6)) : r === 1 ? term(T6a.lab, T6b.lab) : r === 2 ? term(T6b.lab, cue(7)) : 0.6 * pulse(t, gT[1], 3);
  const rowLitCol = (r: number) => (r === 0 ? C.mint : r === 1 ? C.red : r === 2 ? C.gold : C.blue);
  const gHead = Math.max(pulse(t, T5.c2, 1.4), pulse(t, T5.sv, 1.4));

  // ---------- baris 7 ----------
  const res = ramp(t, w(7, 1) - 0.3, w(7, 1) + 0.5);
  const dimP = ramp(t, w(7, 10) - 0.3, w(7, 15) + 0.3);
  const ok = ramp(t, w(7, 17) - 0.3, w(7, 17) + 0.4);
  const blk = ramp(t, w(7, 20) - 0.3, w(7, 20) + 0.6, BACK);
  const blk1 = pulse(t, w(7, 21), 1.8);
  const blk2 = pulse(t, w(7, 25), 1.8);

  const Res: React.FC<{v: number; p: number}> = ({v, p}) => (
    <Tk p={p} color={v ? C.mint : C.muted}>
      <span style={{display: 'inline-block', padding: '0 16px', borderRadius: 30, border: `2px solid ${v ? C.mint : C.muted}`, background: v ? 'rgba(94,240,176,0.12)' : 'transparent'}}>{v}</span>
    </Tk>
  );

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <Glow x={960} y={480} r={520} color="mint" opacity={0.035 + 0.02 * Math.sin(t * 0.7)} />

        {/* ===== prisma: Γ → irep ===== */}
        <g opacity={pr}>
          <line x1={540} y1={450} x2={720} y2={450} stroke={C.blue} strokeWidth={10} strokeOpacity={0.35} strokeLinecap="round" />
          <line x1={540} y1={450} x2={720} y2={450} stroke={C.blue} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-beam * 26} />
          <rect x={360} y={400} width={180} height={100} rx={50} fill="rgba(10,14,30,0.9)" stroke={hc(gLit, C.blue, C.gold)} strokeWidth={3} />
          <SyText x={450} y={448} parts={[['Γ']]} size={54} color={C.blue} font="serif" italic />
          <SyText x={450} y={545} parts={[['representasi tereduksi']]} size={28} color={C.muted} opacity={ramp(t, w(1, 3) - 0.3, w(1, 3) + 0.4)} />
          <polygon points="720,330 860,570 580,570" fill="rgba(160,131,255,0.1)" stroke={C.violet} strokeWidth={3} transform="translate(70 -40)" opacity={0.9} />
          {OUTS.map((o, k) => {
            const x2 = mix(870, 1180, fan);
            const y2 = mix(450, o.y, fan);
            return (
              <g key={k} opacity={fan}>
                <line x1={860} y1={450} x2={x2 - 70} y2={y2} stroke={o.col} strokeWidth={5} strokeOpacity={0.8} strokeLinecap="round" />
                <rect x={x2 - 70} y={y2 - 40} width={200} height={80} rx={40} fill="rgba(10,14,30,0.9)" stroke={o.col} strokeWidth={3} />
                <SyText x={x2} y={y2 - 2} parts={o.parts} size={44} color={o.col} font="serif" italic />
                <SyText x={x2 + 75} y={y2 - 2} parts={[['× ?']]} size={36} color={C.ink} opacity={ask * (0.75 + 0.25 * Math.sin(t * 3 + k))} />
              </g>
            );
          })}
        </g>
        <SyText x={960} y={760} parts={[['rumus reduksi']]} size={52} color={C.gold} weight={700} opacity={ramp(t, w(0, 8) - 0.3, w(0, 8) + 0.5) * (1 - ramp(t, cue(1) + 1, cue(1) + 1.6, EASE_IN_OUT))} />
        <SyText x={960} y={760} parts={[['berapa kali setiap irep terkandung di dalam Γ?']]} size={38} color={C.ink} opacity={ask * pr} />

        {/* ===== analogi proyeksi vektor ===== */}
        <g opacity={vp}>
          <line x1={OX - 40} y1={OY} x2={OX + 4.2 * U} y2={OY} stroke={C.mint} strokeWidth={3} markerEnd="url(#arrow-mint)" />
          <line x1={OX} y1={OY + 40} x2={OX} y2={OY - 3.6 * U} stroke={C.gold} strokeWidth={3} markerEnd="url(#arrow-gold)" />
          <SyText x={OX + 4.3 * U} y={OY + 34} parts={[['ê'], ['1', 'sub']]} size={34} color={C.mint} font="serif" italic />
          <SyText x={OX - 40} y={OY - 3.6 * U} parts={[['ê'], ['2', 'sub']]} size={34} color={C.gold} font="serif" italic />
          <path d={`M${OX + 28},${OY} L${OX + 28},${OY - 28} L${OX},${OY - 28}`} fill="none" stroke={C.ink} strokeWidth={2.5} opacity={ortho} />
          <line x1={OX + vx * U} y1={OY - vy * U} x2={OX + vx * U} y2={OY} stroke={C.mint} strokeWidth={2.5} strokeDasharray="7 7" opacity={projP} />
          <line x1={OX + vx * U} y1={OY - vy * U} x2={OX} y2={OY - vy * U} stroke={C.gold} strokeWidth={2.5} strokeDasharray="7 7" opacity={projP} />
          <line x1={OX} y1={OY} x2={OX + vx * U * projP} y2={OY} stroke={C.mint} strokeWidth={9} strokeLinecap="round" opacity={0.7 * projP} />
          <line x1={OX} y1={OY} x2={OX} y2={OY - vy * U * projP} stroke={C.gold} strokeWidth={9} strokeLinecap="round" opacity={0.7 * projP} />
          {vecGrow > 0.02 ? <line x1={OX} y1={OY} x2={OX + vx * U} y2={OY - vy * U} stroke={C.blue} strokeWidth={6} strokeLinecap="round" markerEnd="url(#arrow-ink)" /> : null}
          <SyText x={OX + vx * U + 30} y={OY - vy * U - 26} parts={[['v']]} size={38} color={C.blue} font="serif" italic opacity={Math.min(1, vecGrow * 3)} />
          <SyText x={OX + vx * U} y={OY + 36} parts={[['3']]} size={34} color={C.mint} font="serif" opacity={ans} />
          <SyText x={OX - 34} y={OY - vy * U} parts={[['2']]} size={34} color={C.gold} font="serif" opacity={ans} />
          {MAP.map(([a, b, tt], k) => {
            const p = ramp(t, tt - 0.3, tt + 0.4);
            return (
              <g key={k} opacity={p}>
                <SyText x={1180} y={320 + k * 100} parts={[[a]]} size={34} color={C.ink} anchor="end" />
                <SyText x={1240} y={320 + k * 100} parts={[['↔']]} size={34} color={C.gold} />
                <SyText x={1300} y={320 + k * 100} parts={[[b]]} size={34} color={k === 3 ? C.mint : C.gold} anchor="start" />
              </g>
            );
          })}
        </g>
        <StepTag x={420} y={210} text="ANALOGI: PROYEKSI VEKTOR" color={C.blue} p={vp} />

        {/* ===== legenda rumus ===== */}
        {legend.map(([pp, col, tt], k) => (
          <SyText key={k} x={k < 3 ? 300 : 1000} y={600 + (k % 3) * 70} parts={pp} size={32} color={col} anchor="start" font="serif" opacity={big * ramp(t, tt - 0.3, tt + 0.4)} />
        ))}

        {/* ===== tabel C3v + Γ ===== */}
        <CharGrid
          x={TX}
          y={TY}
          cw={CW}
          rh={RH}
          head={HEAD}
          headCol={[C.gold, C.ink, C.gold, C.cyan]}
          rows={ROWS}
          frame={tab}
          opacity={tab}
          hp={() => 1}
          lp={lp}
          cp={cp}
          rowLit={rowLit}
          rowLitCol={rowLitCol}
          cellLit={cellLit}
          t={t}
          size={36}
        />
        {[1, 2, 3].map((c) => (
          <SyText key={c} x={G.cx(c)} y={TY - 26} parts={[['g = ' + c]]} size={26} color={C.gold} font="mono" opacity={tab * (0.4 + 0.6 * gHead)} />
        ))}
        <SyText x={G.x + G.w + 30} y={G.ry(3)} parts={[['3 × H 1s']]} size={28} color={C.blue} anchor="start" opacity={lp(3)} />

        {/* ===== blok matriks ===== */}
        <g opacity={blk} transform="translate(1440 700)">
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const inB1 = r === 0 && c === 0;
              const inB2 = r > 0 && c > 0;
              return (
                <g key={`${r}${c}`}>
                  <rect x={c * 52} y={r * 52} width={46} height={46} rx={8} fill={inB1 ? C.mint : inB2 ? C.gold : 'none'} opacity={inB1 ? 0.25 + 0.4 * blk1 : inB2 ? 0.22 + 0.4 * blk2 : 1} stroke={inB1 || inB2 ? 'none' : C.faint} strokeWidth={1.5} />
                  {!inB1 && !inB2 ? <SyText x={c * 52 + 23} y={r * 52 + 23} parts={[['0']]} size={24} color={C.muted} font="serif" /> : null}
                </g>
              );
            }),
          )}
          <SyText x={185} y={30} parts={[['1 × 1 (A'], ['1', 'sub'], [')']]} size={28} color={C.mint} anchor="start" />
          <SyText x={185} y={105} parts={[['2 × 2 (E)']]} size={28} color={C.gold} anchor="start" />
        </g>
      </Stage>

      {/* rumus besar (baris 3) */}
      <Formula x={960} y={400} p={big} accent={C.gold} size={76}>
        <Tk p={1} color={C.ink} lit={H_n} litCol={C.mint}>
          <i>n</i>
          <Sub>i</Sub>
        </Tk>{' '}
        ={' '}
        <Tk p={1} color={C.ink} lit={H_h} litCol={C.gold}>
          <Frac n="1" d={<i>h</i>} />
        </Tk>
        <Tk p={1} color={C.ink} lit={H_s} litCol={C.gold}>
          <span style={{display: 'inline-block', textAlign: 'center', verticalAlign: 'middle', lineHeight: 0.9}}>
            Σ<span style={{display: 'block', fontSize: '0.32em', fontFamily: FONT.sans}}>kelas</span>
          </span>
        </Tk>
        <Tk p={1} color={C.ink} lit={H_g} litCol={C.gold}>
          <i>g</i>
        </Tk>
        <Tk p={1} color={C.ink} lit={H_c} litCol={C.blue}>
          χ(<i>R</i>)
        </Tk>
        <Tk p={1} color={C.ink} lit={H_ci} litCol={C.violet}>
          χ<Sub>i</Sub>(<i>R</i>)
        </Tk>
      </Formula>

      {/* rumus ringkas (kanan atas) */}
      <Card x={1400} y={300} opacity={small} accent={C.gold}>
        <div style={{fontFamily: FONT.serif, fontSize: 44, whiteSpace: 'nowrap'}}>
          <i>n</i>
          <Sub>i</Sub> = <Frac n="1" d="6" /> Σ <i>g</i> χ(<i>R</i>) χ<Sub>i</Sub>(<i>R</i>)
        </div>
        <div style={{fontFamily: FONT.sans, fontSize: 26, color: C.muted, textAlign: 'center', marginTop: 6}}>C₃v: h = 6</div>
      </Card>

      {/* baris hitung */}
      <CalcLine x={170} y={620} size={44} opacity={tab}>
        <Tk p={tk(T5.lab)} color={C.mint}>
          <i>n</i>(A<Sub>1</Sub>) =
        </Tk>
        <Tk p={tk(T5.h)}>
          <Frac n="1" d="6" />(
        </Tk>
        <Tk p={tk(T5.e)} lit={term(T5.e, T5.c2)}>3·1</Tk>
        <Tk p={tk(T5.c2)} lit={term(T5.c2, T5.sv)}>+ 2·0</Tk>
        <Tk p={tk(T5.sv)} lit={term(T5.sv, T5.sum)}>+ 3·1·1</Tk>
        <Tk p={tk(T5.sv + 1.2)}>)</Tk>
        <Tk p={tk(T5.sum)}>
          = <Frac n="6" d="6" /> =
        </Tk>
        <Res v={1} p={tk(T5.res)} />
      </CalcLine>
      <CalcLine x={170} y={720} size={44} opacity={tab}>
        <Tk p={tk(T6a.lab)} color={C.red}>
          <i>n</i>(A<Sub>2</Sub>) =
        </Tk>
        <Tk p={tk(T6a.h)}>
          <Frac n="1" d="6" />(
        </Tk>
        <Tk p={tk(T6a.e)} lit={term(T6a.e, T6a.c2)}>3</Tk>
        <Tk p={tk(T6a.c2)} lit={term(T6a.c2, T6a.sv)}>+ 0</Tk>
        <Tk p={tk(T6a.sv)} lit={term(T6a.sv, T6a.res)}>− 3</Tk>
        <Tk p={tk(T6a.sv + 0.6)}>) =</Tk>
        <Res v={0} p={tk(T6a.res)} />
      </CalcLine>
      <CalcLine x={170} y={820} size={44} opacity={tab}>
        <Tk p={tk(T6b.lab)} color={C.gold}>
          <i>n</i>(E) =
        </Tk>
        <Tk p={tk(T6b.h)}>
          <Frac n="1" d="6" />(
        </Tk>
        <Tk p={tk(T6b.e)} lit={term(T6b.e, T6b.c2)}>2·3</Tk>
        <Tk p={tk(T6b.c2)} lit={term(T6b.c2, T6b.sv)}>+ 0</Tk>
        <Tk p={tk(T6b.sv)} lit={term(T6b.sv, T6b.res)}>+ 0</Tk>
        <Tk p={tk(T6b.sv + 0.5)}>) =</Tk>
        <Res v={1} p={tk(T6b.res)} />
      </CalcLine>

      {/* hasil */}
      <Formula x={1480} y={430} p={slot(t, w(7, 1) - 0.3, dur + 5)} accent={C.mint} size={62}>
        Γ = <span style={{color: C.mint}}>A<Sub>1</Sub> + E</span>
      </Formula>
      <CalcLine x={1480} y={570} size={42} anchor="center" card accent={C.mint} opacity={dimP * res}>
        dimensi: <Tk p={tk(w(7, 10))}>1</Tk>
        <Tk p={tk(w(7, 11))}>+ 2</Tk>
        <Tk p={tk(w(7, 13))}>= 3</Tk>
        <Tk p={tk(w(7, 16))} color={C.muted}>
          <span style={{fontFamily: FONT.sans, fontSize: 28}}>orbital</span>
        </Tk>
      </CalcLine>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <Check x={1750} y={570} p={ok} r={18} />
      </svg>
    </AbsoluteFill>
  );
};
