import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp} from '../anim';
import {Glow, Label, Stage} from '../components/primitives';
import {FEdge, FNode, W_CH4, W_CHFCLBR, W_CO2, W_NH3, type PP} from '../components/gB';
import {molDraw, SyDefs} from '../components/syC';
import {Render3D, VbDefs, type Cam} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// Bab 12: diagram alir grup titik lengkap. Linear? (i → D∞h / C∞v) → ≥ 2 Cₙ (n ≥ 3)? (C₅ → I_h, C₄ + i → O_h, C₃ + S₄ → T_d)
// → ada Cₙ? (tidak: σ → C_s, i → C_i, C₁) → n C₂ ⊥ Cₙ? ya: σh → D_nh, nσd → D_nd, D_n; tidak: σh → C_nh, nσv → C_nv, S₂ₙ, C_n.
const QX = 250;
const ROW = {q1: 235, q2: 395, q3: 555, q4: 760, d: 690, c: 838};
const PX0 = 640;
const PDX = 262;
const PW = 228;

type Pill = {cond: PP; g: PP; at: number; col?: string};

export const Flowchart: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const at = (a: number, d = 0.6) => ramp(t, a - 0.25, a + d);
  const fl = (a: number) => Math.sin(Math.PI * ramp(t, a - 0.25, a + 1.3, (x) => x));
  const rowLit = (a: number, b: number) => ramp(t, a - 0.3, a + 0.4) * (1 - ramp(t, b - 0.4, b + 0.3));

  const ghost = ramp(t, wordOf(0, 'pertanyaan-pertanyaan') - 0.3, wordOf(0, 'pertanyaan-pertanyaan') + 1.0) * (1 - ramp(t, cue(2), cue(2) + 1.0));
  const urut = ramp(t, wordOf(0, 'berurutan,') - 0.3, wordOf(0, 'berurutan,') + 0.6);
  const lompat = ramp(t, wordOf(0, 'melompat.') - 0.4, wordOf(0, 'melompat.') + 0.4) * (1 - ramp(t, cue(1) + 0.4, cue(1) + 1.2));

  const tQ1 = wordOf(1, 'linear?');
  const tQ2 = wordOf(2, 'adakah');
  const tQ3 = wordOf(3, 'adakah');
  const tQ4 = wordOf(4, 'pilih');
  const tPerp = wordOf(4, 'tegak');

  const rows: {y: number; from: number; label: string; edgeAt: number; pills: Pill[]; lit: number}[] = [
    {
      y: ROW.q1,
      from: tQ1,
      label: 'Ya',
      edgeAt: wordOf(1, 'Jika'),
      lit: rowLit(cue(1), cue(2)),
      pills: [
        {cond: [['ada '], ['i']], g: [['D'], ['∞h', 'sub']], at: wordOf(1, 'Ada,', 0)},
        {cond: [['tanpa '], ['i']], g: [['C'], ['∞v', 'sub']], at: wordOf(1, 'Tidak')},
      ],
    },
    {
      y: ROW.q2,
      from: tQ2,
      label: 'Ya',
      edgeAt: wordOf(2, 'Jika'),
      lit: rowLit(cue(2), cue(3)),
      pills: [
        {cond: [['ada C'], ['5', 'sub']], g: [['I'], ['h', 'sub']], at: wordOf(2, 'lima,')},
        {cond: [['C'], ['4', 'sub'], [' + '], ['i']], g: [['O'], ['h', 'sub']], at: wordOf(2, 'empat', 0)},
        {cond: [['hanya C'], ['3', 'sub'], [' + S'], ['4', 'sub']], g: [['T'], ['d', 'sub']], at: wordOf(2, 'Hanya')},
      ],
    },
    {
      y: ROW.q3,
      from: tQ3,
      label: 'Tidak',
      edgeAt: wordOf(3, 'tidak:'),
      lit: rowLit(cue(3), cue(4)),
      pills: [
        {cond: [['ada σ']], g: [['C'], ['s', 'sub']], at: wordOf(3, 'cermin,')},
        {cond: [['ada '], ['i']], g: [['C'], ['i', 'sub']], at: wordOf(3, 'inversi,')},
        {cond: [['tidak keduanya']], g: [['C'], ['1', 'sub']], at: wordOf(3, 'keduanya,')},
      ],
    },
    {
      y: ROW.d,
      from: tQ4,
      label: 'Ya',
      edgeAt: wordOf(4, 'ya,'),
      lit: rowLit(wordOf(4, 'ya,'), cue(6)),
      pills: [
        {cond: [['ada σ'], ['h', 'sub']], g: [['D'], ['nh', 'sub']], at: wordOf(5, 'sigma', 0)},
        {cond: [['ada '], ['n'], [' σ'], ['d', 'sub']], g: [['D'], ['nd', 'sub']], at: wordOf(5, 'bidang', 0)},
        {cond: [['tanpa σ']], g: [['D'], ['n', 'sub']], at: wordOf(5, 'Tanpa')},
      ],
    },
    {
      y: ROW.c,
      from: tQ4,
      label: 'Tidak',
      edgeAt: cue(6),
      lit: rowLit(cue(6), dur + 5),
      pills: [
        {cond: [['ada σ'], ['h', 'sub']], g: [['C'], ['nh', 'sub']], at: wordOf(6, 'sigma', 0)},
        {cond: [['ada '], ['n'], [' σ'], ['v', 'sub']], g: [['C'], ['nv', 'sub']], at: wordOf(6, 'bidang')},
        {cond: [['S'], ['2n', 'sub'], [' berimpit']], g: [['S'], ['2n', 'sub']], at: wordOf(6, 'berimpit')},
        {cond: [['selain itu']], g: [['C'], ['n', 'sub']], at: wordOf(6, 'Selain')},
      ],
    },
  ];
  const familyD = at(wordOf(4, 'keluarga'), 0.6);
  const familyC = at(wordOf(6, 'keluarga'), 0.6);

  // ikon molekul di kanan (baris aktif)
  const icon = (a: number, b: number) => ramp(t, a - 0.3, a + 0.6) * (1 - ramp(t, b - 0.5, b + 0.1, EASE_IN_OUT));
  const icons = [
    {mol: W_CO2, y: ROW.q1, p: icon(cue(1), cue(2)), s: 60, pitch: -0.1},
    {mol: W_CH4, y: ROW.q2, p: icon(cue(2), cue(3)), s: 70, pitch: -0.3},
    {mol: W_CHFCLBR, y: ROW.q3, p: icon(cue(3), cue(4)), s: 52, pitch: -0.3},
    {mol: W_NH3, y: 690, p: icon(cue(4), dur + 3), s: 78, pitch: -0.25},
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={700} y={540} r={620} color="cyan" opacity={0.05 + 0.02 * Math.sin(t * 0.7)} />

        {/* ghost (baris 0) */}
        <g opacity={ghost}>
          {[ROW.q1, ROW.q2, ROW.q3, ROW.q4].map((y, k) => (
            <g key={k}>
              <rect x={QX - 150} y={y - 36} width={300} height={72} rx={14} fill="none" stroke={C.faint} strokeWidth={2} strokeDasharray="7 8" />
              <circle cx={QX - 190} cy={y} r={24} fill="rgba(10,15,34,0.9)" stroke={C.gold} strokeWidth={2.5} opacity={ramp(urut, k * 0.2, k * 0.2 + 0.4)} />
              <Label x={QX - 190} y={y + 1} size={28} color={C.gold} weight={700} opacity={ramp(urut, k * 0.2, k * 0.2 + 0.4)}>
                {String(k + 1)}
              </Label>
            </g>
          ))}
        </g>
        {/* larangan melompat */}
        <g opacity={lompat}>
          <path d={`M${QX + 160},${ROW.q1 + 10} C${QX + 360},${ROW.q1 + 120} ${QX + 360},${ROW.q4 - 120} ${QX + 160},${ROW.q4 - 10}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
          <path d={`M${QX + 282},${(ROW.q1 + ROW.q4) / 2 - 22} l44,44 M${QX + 326},${(ROW.q1 + ROW.q4) / 2 - 22} l-44,44`} stroke={C.red} strokeWidth={7} strokeLinecap="round" />
          <Label x={QX + 400} y={(ROW.q1 + ROW.q4) / 2} size={32} color={C.red} weight={700} anchor="start">
            jangan melompat
          </Label>
        </g>

        {/* tulang punggung pertanyaan */}
        <FEdge pts={[[QX, ROW.q1 + 36], [QX, ROW.q2 - 36]]} p={at(cue(2) - 0.2, 0.6)} label="Tidak" lx={QX + 14} ly={(ROW.q1 + ROW.q2) / 2} anchor="start" t={t} lit={rowLit(cue(2) - 0.2, cue(2) + 1.4)} />
        <FEdge pts={[[QX, ROW.q2 + 36], [QX, ROW.q3 - 36]]} p={at(cue(3) - 0.2, 0.6)} label="Tidak" lx={QX + 14} ly={(ROW.q2 + ROW.q3) / 2} anchor="start" t={t} lit={rowLit(cue(3) - 0.2, cue(3) + 1.4)} />
        <FEdge pts={[[QX, ROW.q3 + 36], [QX, ROW.q4 - 44]]} p={at(cue(4) - 0.2, 0.6)} label="Ya" lx={QX + 14} ly={(ROW.q3 + ROW.q4) / 2} anchor="start" t={t} lit={rowLit(cue(4) - 0.2, cue(4) + 1.4)} />

        {/* cabang */}
        {rows.map((r, k) => {
          const qy = k === 3 || k === 4 ? ROW.q4 : r.y;
          const startX = QX + (k >= 3 ? 150 : 150);
          const pts: [number, number][] = k >= 3 ? [[startX, qy + (k === 3 ? -14 : 14)], [startX + 70, qy + (k === 3 ? -14 : 14)], [startX + 70, r.y], [PX0 - PW / 2, r.y]] : [[startX, r.y], [PX0 - PW / 2, r.y]];
          return (
            <g key={k}>
              <FEdge pts={pts} p={at(r.edgeAt - 0.2, 0.6)} label={r.label} lx={k >= 3 ? startX + 62 : startX + 40} ly={k >= 3 ? (qy + r.y) / 2 : r.y - 22} anchor={k >= 3 ? 'end' : 'start'} t={t} lit={r.lit} />
              {r.pills.slice(1).map((pl, j) => (
                <FEdge key={j} pts={[[PX0 + j * PDX + PW / 2, r.y], [PX0 + (j + 1) * PDX - PW / 2, r.y]]} p={at(pl.at - 0.35, 0.4)} t={t} lit={r.lit * 0.6} />
              ))}
              {r.pills.map((pl, j) => (
                <FNode
                  key={j}
                  x={PX0 + j * PDX}
                  y={r.y}
                  w={PW}
                  h={78}
                  kind="r"
                  p={at(pl.at, 0.5)}
                  flash={fl(pl.at)}
                  lit={0.35 + 0.65 * r.lit}
                  color={C.gold}
                  litColor={C.gold}
                  lines={[
                    {parts: pl.cond, size: 25, color: C.muted, dy: -17},
                    {parts: pl.g, size: 36, dy: 15, font: 'serif', italic: true},
                  ]}
                />
              ))}
            </g>
          );
        })}

        {/* label keluarga */}
        <Label x={PX0 + 3 * PDX - 20} y={ROW.d} size={32} color={C.gold} weight={700} anchor="start" opacity={familyD}>
          keluarga D
        </Label>
        <Label x={PX0 + 3 * PDX - 20} y={(ROW.d + ROW.c) / 2 + 2} size={30} color={C.cyan} weight={700} anchor="start" opacity={familyC}>
          keluarga C
        </Label>

        {/* simpul pertanyaan */}
        <FNode x={QX} y={ROW.q1} w={300} kind="q" p={at(tQ1)} lit={rowLit(cue(1), cue(2))} flash={fl(tQ1)} lines={[{parts: [['1 · Linear?']], size: 30}]} />
        <FNode
          x={QX}
          y={ROW.q2}
          w={300}
          kind="q"
          p={at(tQ2)}
          lit={rowLit(cue(2), cue(3))}
          flash={fl(tQ2)}
          lines={[{parts: [['2 · ≥ 2 C'], ['n', 'sub'], [', '], ['n'], [' ≥ 3?']], size: 28}]}
        />
        <FNode x={QX} y={ROW.q3} w={300} kind="q" p={at(tQ3)} lit={rowLit(cue(3), cue(4))} flash={fl(tQ3)} lines={[{parts: [['3 · Ada C'], ['n', 'sub'], [' sejati?']], size: 28}]} />
        <FNode
          x={QX}
          y={ROW.q4}
          w={300}
          h={88}
          kind="q"
          p={at(tQ4)}
          lit={rowLit(cue(4), dur + 5)}
          flash={fl(tQ4)}
          lines={[
            {parts: [['4 · sumbu utama C'], ['n', 'sub']], size: 22, color: C.gold, dy: -18},
            {parts: [['n'], [' C'], ['2', 'sub'], [' ⊥ C'], ['n', 'sub'], ['?']], size: 28, dy: 16, op: ramp(t, tPerp - 0.3, tPerp + 0.5)},
          ]}
        />

        {/* ikon molekul */}
        {icons.map((q, k) => {
          const cam: Cam = {cx: k === 3 ? 1745 : 1700, cy: q.y + 4 * Math.sin(t + k), s: q.s, yaw: 0.5 * t + k, pitch: q.pitch, persp: 9};
          return (
            <g key={k} opacity={q.p}>
              <Glow x={k === 3 ? 1745 : 1700} y={q.y} r={120} color="cyan" opacity={0.12} />
              <Render3D items={molDraw(cam, q.mol, {opacity: 1, rs: 1.2})} />
            </g>
          );
        })}
      </Stage>
    </AbsoluteFill>
  );
};

void BACK;
