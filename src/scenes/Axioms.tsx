import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, cyc, EASE_IN_OUT, mix, ramp} from '../anim';
import {Formula, Glow, Stage} from '../components/primitives';
import {GcDefs, OpChip, Panel, TopNH3, TX, hpos, op2} from '../components/gC';
import {Motes} from '../components/vbD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 17: empat syarat grup (tertutup, identitas, invers, asosiatif); komutatif tidak disyaratkan; AB = B dulu lalu A.
const PW = 400;
const PX = [100, 540, 980, 1420];
const PY = 240;
const PH = 560;

const Water2D: React.FC<{cx: number; cy: number; s?: number; opacity?: number; swap?: number}> = ({cx, cy, s = 1, opacity = 1, swap = 0}) => {
  const hx = 74 * s;
  const hy = 58 * s;
  const k = Math.cos(Math.PI * swap);
  return (
    <g opacity={opacity}>
      {[-1, 1].map((sg, i) => (
        <line key={i} x1={cx} y1={cy} x2={cx + sg * hx * k} y2={cy + hy} stroke="#8b97b8" strokeWidth={9 * s} strokeLinecap="round" />
      ))}
      <circle cx={cx} cy={cy} r={34 * s} fill="url(#atom-O)" />
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={28 * s} fill="#fff">
        O
      </text>
      {[-1, 1].map((sg, i) => (
        <g key={`h${i}`}>
          <circle cx={cx + sg * hx * k} cy={cy + hy} r={24 * s} fill="url(#gc-H)" />
          <text x={cx + sg * hx * k} y={cy + hy + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={24 * s} fill="#1d2440">
            {i + 1}
          </text>
        </g>
      ))}
    </g>
  );
};

export const Axioms: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- fase 1: kata "grup" & definisi ----------
  const p1 = ramp(t, -0.2, 1.2) * (1 - ramp(t, cue(2) - 0.7, cue(2) + 0.1, EASE_IN_OUT));
  const def = ramp(t, wordOf(1, 'himpunan') - 0.3, wordOf(1, 'himpunan') + 0.7);
  const mulP = ramp(t, wordOf(1, 'perkalian') - 0.3, wordOf(1, 'perkalian') + 0.6, BACK);
  const fourP = (k: number) => ramp(t, wordOf(1, 'empat') - 0.2 + k * 0.18, wordOf(1, 'empat') + 0.4 + k * 0.18, BACK);
  const titleY = mix(400, 300, def);

  // ---------- fase 2: empat kartu ----------
  const pOut = 1 - ramp(t, cue(6) - 0.6, cue(6) + 0.2, EASE_IN_OUT);
  const pin = (k: number) => ramp(t, cue(2 + k) - 0.5, cue(2 + k) + 0.5, BACK) * pOut;
  const lit = (k: number) => ramp(t, cue(2 + k) - 0.3, cue(2 + k) + 0.5) * (1 - 0.75 * ramp(t, cue(3 + k) - 0.4, cue(3 + k) + 0.4));

  // 1 tertutup
  const tB = wordOf(2, 'berurutan');
  const sp1 = ramp(t, tB - 0.4, tB + 0.9, EASE_IN_OUT);
  const sp2 = ramp(t, tB + 0.9, tB + 2.2, EASE_IN_OUT);
  const res1 = ramp(t, tB + 1.9, tB + 2.6, BACK);
  // 2 identitas
  const tE = wordOf(3, 'unsur');
  const idP = ramp(t, tE - 0.3, tE + 0.6, BACK);
  // 3 invers
  const tC3 = wordOf(4, 'adalah', 0);
  const tC32 = wordOf(4, 'kuadrat');
  const rot = 120 * ramp(t, tC3 - 0.2, tC3 + 1.1, EASE_IN_OUT) + 240 * ramp(t, tC32 - 0.1, tC32 + 1.5, EASE_IN_OUT);
  const sigP = ramp(t, wordOf(4, 'sigma', 0) - 0.3, wordOf(4, 'sigma', 0) + 0.5, BACK);
  const sigFlip = ramp(t, wordOf(4, 'sigma', 1) - 0.1, wordOf(4, 'sigma', 1) + 0.8, EASE_IN_OUT) + ramp(t, wordOf(4, 'sendiri') + 0.1, wordOf(4, 'sendiri') + 1.0, EASE_IN_OUT);
  // 4 asosiatif
  const tAB = wordOf(5, 'lalu');
  const tBC = wordOf(5, 'hasil');
  const box1 = ramp(t, cue(5) + 0.4, tAB + 0.3);
  const box2 = ramp(t, tBC - 0.4, tBC + 0.4);
  const eqP = ramp(t, wordOf(5, 'sama') - 0.3, wordOf(5, 'sama') + 0.5, BACK);

  // ---------- fase 3: penutup ----------
  const p3 = ramp(t, cue(6) - 0.1, cue(6) + 0.8);
  const ne = ramp(t, wordOf(6, 'harus') - 0.3, wordOf(6, 'harus') + 0.6, BACK);
  const read = ramp(t, wordOf(6, 'membacanya') - 0.3, wordOf(6, 'membacanya') + 0.6);
  const stB = ramp(t, wordOf(6, 'dulu') - 0.3, wordOf(6, 'dulu') + 0.6, BACK);
  const stA = ramp(t, wordOf(6, 'baru') - 0.2, wordOf(6, 'baru') + 0.6, BACK);
  const opq = ramp(t, wordOf(6, 'operator') - 0.3, wordOf(6, 'operator') + 0.6);
  const flow = ramp(t, wordOf(6, 'dulu') - 0.2, wordOf(6, 'baru') + 0.5, EASE_IN_OUT);

  const orbit = ['E', 'C2', 'sxz', 'syz'];
  const cx = (k: number) => PX[k] + PW / 2;
  const VY = 520; // pusat visual kartu

  // ring tertutup: posisi chip
  const ringPos = (k: number): [number, number] => {
    const a = -Math.PI / 2 + (k * Math.PI) / 2;
    return [cx(0) + 105 * Math.cos(a), VY + 105 * Math.sin(a)];
  };
  const [c2x, c2y] = ringPos(1);
  const [sxx, sxy] = ringPos(2);
  const [syx, syy] = ringPos(3);
  const sparkX = sp2 > 0.001 ? mix(sxx, syx, sp2) : mix(c2x, sxx, sp1);
  const sparkY = sp2 > 0.001 ? mix(sxy, syy, sp2) + 40 * Math.sin(Math.PI * sp2) : mix(c2y, sxy, sp1) + 30 * Math.sin(Math.PI * sp1);
  const sparkOp = Math.min(ramp(t, tB - 0.5, tB - 0.2), 1 - ramp(t, tB + 2.2, tB + 2.6));

  const nh3Pos = [0, 1, 2].map((k) => op2(hpos(k), {k: 'C', ang: rot}, 1));
  const header = (k: number, num: string, title: string, col: string) => (
    <g>
      <circle cx={PX[k] + 52} cy={PY + 54} r={26} fill="rgba(10,14,30,0.95)" stroke={col} strokeWidth={3} />
      <text x={PX[k] + 52} y={PY + 55} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={28} fill={col}>
        {num}
      </text>
      <text x={PX[k] + 94} y={PY + 55} dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={36} fill={C.ink}>
        {title}
      </text>
    </g>
  );
  const COLS = [C.gold, C.mint, C.violet, C.cyan];
  const abc = (s: string, x: number, y: number, col: string = C.ink): React.ReactNode => <TX x={x} y={y} parts={s} size={46} color={col} italic />;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <GcDefs />
        <Glow x={960} y={500} r={620} color="violet" opacity={0.06 + 0.02 * Math.sin(t * 0.6)} />
        <Motes x={160} y={220} w={1600} h={660} t={t} n={26} color={C.gold} opacity={0.35} />

        {/* ===== fase 1 ===== */}
        <g opacity={p1}>
          <text x={960} y={titleY} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={800} fontSize={120} fill={C.ink} letterSpacing={4}>
            grup
          </text>
          {orbit.map((k, i) => {
            const a = t * 0.35 + (i * Math.PI) / 2;
            const rx = 330;
            const ry = 110;
            return <OpChip key={k} x={960 + rx * Math.cos(a)} y={titleY + ry * Math.sin(a)} k={k} p={ramp(t, 0.2 + i * 0.25, 0.9 + i * 0.25) * (1 - 0.6 * def)} size={32} />;
          })}
          <g opacity={def}>
            <TX x={960} y={500} parts={[['himpunan  G = { E, C'], ['2', 'sub'], [', σ'], ['v', 'sub'], [', σ'], ['v', 'sub'], ['′ }']]} size={48} color={C.ink} font="serif" />
          </g>
          <g opacity={mulP}>
            <TX x={960} y={590} parts="+ satu aturan gabung:  A · B  (“perkalian”)" size={38} color={C.gold} font="sans" weight={500} />
          </g>
          {[0, 1, 2, 3].map((k) => (
            <g key={k} opacity={fourP(k)}>
              <circle cx={780 + k * 120} cy={720} r={36} fill="rgba(10,14,30,0.9)" stroke={COLS[k]} strokeWidth={3} />
              <text x={780 + k * 120} y={721} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={34} fill={COLS[k]}>
                {k + 1}
              </text>
            </g>
          ))}
          <g opacity={fourP(3)}>
            <TX x={960} y={800} parts="empat syarat" size={32} color={C.muted} font="sans" weight={500} />
          </g>
        </g>

        {/* ===== fase 2: kartu ===== */}
        {/* 1 tertutup */}
        <Panel x={PX[0]} y={PY} w={PW} h={PH} p={pin(0)} accent={COLS[0]} lit={lit(0)}>
          {header(0, '1', 'tertutup', COLS[0])}
          <circle cx={cx(0)} cy={VY} r={160} fill={C.gold} fillOpacity={0.05 + 0.03 * Math.sin(t * 1.5)} stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 8" />
          <TX x={cx(0) + 140} y={VY - 135} parts={[['C'], ['2v', 'sub']]} size={30} color={C.gold} italic opacity={0.85} />
          {orbit.map((k, i) => {
            const [x, y] = ringPos(i);
            const g = i === 1 ? sp1 * (1 - sp2 * 0.5) : i === 2 ? Math.max(Math.sin(Math.PI * sp1) , sp2 * (1 - sp2)) : i === 3 ? res1 : 0;
            return <OpChip key={k} x={x} y={y} k={k} size={26} glow={g} />;
          })}
          <circle cx={sparkX} cy={sparkY} r={12} fill="#fff" opacity={sparkOp} />
          <circle cx={sparkX} cy={sparkY} r={26} fill={C.gold} opacity={0.3 * sparkOp} />
          <g opacity={res1}>
            <TX x={cx(0)} y={PY + PH - 70} parts={[['σ'], ['v', 'sub'], ['(xz) · C'], ['2', 'sub'], [' = σ'], ['v', 'sub'], ['′(yz)']]} size={34} color={C.ink} italic />
          </g>
          <text x={cx(0)} y={PY + PH - 26} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fill={C.muted} opacity={res1}>
            hasilnya tetap di dalam grup
          </text>
        </Panel>

        {/* 2 identitas */}
        <Panel x={PX[1]} y={PY} w={PW} h={PH} p={pin(1)} accent={COLS[1]} lit={lit(1)}>
          {header(1, '2', 'identitas', COLS[1])}
          {[0, 1, 2].map((k) => {
            const ph = (t * 0.45 + k / 3) % 1;
            return <circle key={k} cx={cx(1)} cy={VY + 10} r={60 + 110 * ph} fill="none" stroke={C.mint} strokeWidth={2.5} opacity={0.5 * cyc(ph) * idP} />;
          })}
          <Water2D cx={cx(1)} cy={VY - 20} s={1.15} />
          <OpChip x={cx(1)} y={VY + 120} k="E" size={34} p={idP} glow={0.5 + 0.5 * Math.sin(t * 2)} />
          <g opacity={idP}>
            <TX x={cx(1)} y={PY + PH - 70} parts="E · A = A · E = A" size={36} color={C.ink} italic />
          </g>
          <text x={cx(1)} y={PY + PH - 26} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fill={C.muted} opacity={idP}>
            tidak mengubah apa pun
          </text>
        </Panel>

        {/* 3 invers */}
        <Panel x={PX[2]} y={PY} w={PW} h={PH} p={pin(2)} accent={COLS[2]} lit={lit(2)}>
          {header(2, '3', 'invers', COLS[2])}
          <TopNH3 cx={cx(2)} cy={VY - 50} r={72} pos={nh3Pos} scale={0.62} ghost={0.8} />
          <OpChip x={cx(2) - 110} y={VY + 90} k="C3" size={28} p={ramp(t, tC3 - 0.4, tC3 + 0.3, BACK)} glow={Math.sin(Math.PI * ramp(t, tC3 - 0.2, tC3 + 1.1, (x) => x))} />
          <OpChip x={cx(2) + 110} y={VY + 90} k="C32" size={28} p={ramp(t, tC32 - 0.4, tC32 + 0.3, BACK)} glow={Math.sin(Math.PI * ramp(t, tC32 - 0.1, tC32 + 1.5, (x) => x))} />
          <g opacity={ramp(t, tC32 - 0.2, tC32 + 0.5)}>
            <path d={`M${cx(2) - 50},${VY + 80} L${cx(2) + 46},${VY + 80}`} stroke={C.violet} strokeWidth={3} markerEnd="url(#arrow-violet)" />
            <path d={`M${cx(2) + 50},${VY + 100} L${cx(2) - 46},${VY + 100}`} stroke={C.violet} strokeWidth={3} markerEnd="url(#arrow-violet)" />
          </g>
          <g opacity={sigP}>
            <OpChip x={cx(2) - 60} y={VY + 180} k="sv" size={28} glow={Math.sin(Math.PI * Math.min(1, sigFlip / 2))} />
            <path d={`M${cx(2) - 26},${VY + 164} C${cx(2) + 14},${VY + 134} ${cx(2) + 24},${VY + 226} ${cx(2) - 22},${VY + 198}`} fill="none" stroke={C.violet} strokeWidth={3} markerEnd="url(#arrow-violet)" />
            <text x={cx(2) + 44} y={VY + 182} dominantBaseline="central" fontFamily={FONT.sans} fontSize={24} fill={C.muted}>
              diri sendiri
            </text>
          </g>
          <g opacity={ramp(t, tC32 + 0.8, tC32 + 1.5)}>
            <TX x={cx(2)} y={PY + PH - 50} parts={[['C'], ['3', 'sub'], ['2', 'sup'], [' · C'], ['3', 'sub'], [' = E']]} size={36} color={C.ink} italic />
          </g>
        </Panel>

        {/* 4 asosiatif */}
        <Panel x={PX[3]} y={PY} w={PW} h={PH} p={pin(3)} accent={COLS[3]} lit={lit(3)}>
          {header(3, '4', 'asosiatif', COLS[3])}
          {(() => {
            const x0 = cx(3);
            const y1 = VY - 70;
            const y2 = VY + 80;
            return (
              <g>
                <rect x={x0 - 118} y={y1 - 38} width={130 * box1} height={76} rx={14} fill={C.cyan} fillOpacity={0.12} stroke={C.cyan} strokeWidth={2.5} opacity={Math.min(1, box1 * 3)} />
                {abc('(', x0 - 130, y1, C.muted)}
                {abc('A', x0 - 85, y1)}
                {abc('B', x0 - 25, y1)}
                {abc(')', x0 + 20, y1, C.muted)}
                {abc('C', x0 + 75, y1)}
                <g opacity={eqP}>{abc('=', x0, VY + 5, C.gold)}</g>
                <g opacity={box2}>
                  <rect x={x0 - 10} y={y2 - 38} width={130} height={76} rx={14} fill={C.cyan} fillOpacity={0.12} stroke={C.cyan} strokeWidth={2.5} />
                  {abc('A', x0 - 75, y2)}
                  {abc('(', x0 - 25, y2, C.muted)}
                  {abc('B', x0 + 25, y2)}
                  {abc('C', x0 + 85, y2)}
                  {abc(')', x0 + 130, y2, C.muted)}
                </g>
              </g>
            );
          })()}
          <text x={cx(3)} y={PY + PH - 40} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fill={C.muted} opacity={eqP}>
            pengelompokan bebas
          </text>
        </Panel>

        {/* ===== fase 3: urutan ===== */}
        <g opacity={p3}>
          {[0, 1, 2, 3].map((k) => (
            <g key={k} opacity={0.9}>
              <circle cx={760 + k * 130} cy={250} r={26} fill="rgba(10,14,30,0.9)" stroke={COLS[k]} strokeWidth={2.5} />
              <text x={760 + k * 130} y={251} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={24} fill={COLS[k]}>
                {k + 1}
              </text>
            </g>
          ))}
          <text x={960} y={310} textAnchor="middle" fontFamily={FONT.sans} fontSize={28} fill={C.muted}>
            tidak disyaratkan:
          </text>
          {/* garis waktu B lalu A */}
          <g opacity={read}>
            <rect x={560} y={600} width={800} height={180} rx={22} fill="rgba(14,20,44,0.85)" stroke={C.blue} strokeOpacity={0.5} strokeWidth={2} />
            <TX x={700} y={690} parts="A B" size={64} color={C.ink} italic />
            <g opacity={stB}>
              <rect x={850} y={640} width={180} height={100} rx={18} fill={C.cyan} fillOpacity={0.12} stroke={C.cyan} strokeWidth={2.5} />
              <TX x={940} y={672} parts="1." size={26} color={C.muted} font="mono" />
              <TX x={940} y={710} parts="B dulu" size={34} color={C.cyan} font="sans" />
            </g>
            <g opacity={stA}>
              <rect x={1130} y={640} width={180} height={100} rx={18} fill={C.gold} fillOpacity={0.12} stroke={C.gold} strokeWidth={2.5} />
              <TX x={1220} y={672} parts="2." size={26} color={C.muted} font="mono" />
              <TX x={1220} y={710} parts="baru A" size={34} color={C.gold} font="sans" />
            </g>
            <path d={`M1036,690 L${1036 + 86 * flow},690`} stroke={C.ink} strokeWidth={3} markerEnd="url(#arrow-ink)" opacity={Math.min(1, flow * 8)} />
            {/* panah baca kanan → kiri di bawah "A B" */}
            <path d="M735,745 C715,770 685,770 665,745" fill="none" stroke={C.muted} strokeWidth={2.5} markerEnd="url(#arrow-muted)" opacity={stB} />
          </g>
        </g>
      </Stage>
      <Formula x={960} y={440} p={ne} accent={C.red} size={66}>
        <i>A B</i> <span style={{color: C.red}}>≠</span> <i>B A</i>
        <span style={{fontFamily: FONT.sans, fontSize: 32, color: C.mint, marginLeft: 24}}>boleh!</span>
      </Formula>
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 855,
          transform: 'translate(-50%,-50%)',
          opacity: opq,
          fontFamily: FONT.sans,
          fontSize: 30,
          color: C.muted,
          whiteSpace: 'nowrap',
        }}
      >
        seperti operator kuantum: <i style={{fontFamily: FONT.serif, color: C.ink}}>A B ψ = A (B ψ)</i>
      </div>
    </AbsoluteFill>
  );
};
