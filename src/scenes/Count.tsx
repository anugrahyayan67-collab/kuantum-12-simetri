import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, ramp, slot} from '../anim';
import {Card, Formula, Glow, Label, Stage, Sub} from '../components/primitives';
import {Counter, CUBE_H, reflU, rotU, W_CH4, W_H2O, W_NH3} from '../components/gB';
import {numTag} from '../components/syA';
import {axisItem, molDraw, planeItem, spinArrow, SyDefs, SyText, type SMol} from '../components/syC';
import {Ring, Tick} from '../components/syD';
import {mul, norm, proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 09: mendaftar operasi. H₂O: E, C₂, 2σv → 4; NH₃: E, C₃, C₃², 3σv → 6;
// CH₄: E + 8C₃ + 3C₂ + 6S₄ + 6σd = 24 (T_d). Orde grup h = 4, 6, 24.
const LX = 560;
const LY = 480;
const TX = 1370; // kolom tabel
const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;

const hx = (a: number) => Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
type Row = {sym: React.ReactNode; desc: string; n: string; col: string; p: number; lit?: number; no?: boolean};
const Tally: React.FC<{rows: Row[]; y0: number; op: number}> = ({rows, y0, op}) => (
  <>
    {rows.map((r, k) =>
      r.p * op <= 0.001 ? null : (
        <div
          key={k}
          style={{
            position: 'absolute',
            left: TX,
            top: y0 + k * 78,
            width: 740,
            transform: `translate(-50%,-50%) translateX(${(1 - r.p) * 30}px)`,
            opacity: Math.min(1, r.p * 1.5) * op,
            display: 'grid',
            gridTemplateColumns: '210px 1fr 110px',
            alignItems: 'center',
            padding: '6px 22px',
            borderRadius: 14,
            background: `linear-gradient(90deg, ${r.col}${hx(0.08 + 0.12 * (r.lit ?? 0))}, rgba(8,11,24,0.6))`,
            border: `2px solid ${r.col}${hx(0.4 + 0.6 * (r.lit ?? 0))}`,
            boxShadow: `0 0 ${24 * (r.lit ?? 0)}px ${r.col}88`,
            fontFamily: FONT.sans,
          }}
        >
          <span style={{fontSize: 44, color: r.col, fontFamily: FONT.serif, whiteSpace: 'nowrap', textDecoration: r.no ? 'line-through' : undefined}}>{r.sym}</span>
          <span style={{fontSize: 28, color: C.muted, whiteSpace: 'nowrap'}}>{r.desc}</span>
          <span style={{fontSize: 46, color: r.no ? C.red : C.ink, fontWeight: 700, textAlign: 'right'}}>{r.n}</span>
        </div>
      ),
    )}
  </>
);

export const Count: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const yaw0 = 0.45 + 0.18 * Math.sin(t * 0.3);

  /* ---------- baris 0: pratinjau tiga molekul ---------- */
  const intro = ramp(t, -0.2, 1.0) * (1 - ramp(t, cue(1) - 0.6, cue(1) + 0.1, EASE_IN_OUT));
  const mata = ramp(t, wordOf(0, 'mata') - 0.3, wordOf(0, 'mata') + 0.5);
  const licik = ramp(t, wordOf(0, 'licik') - 0.3, wordOf(0, 'licik') + 0.5);

  /* ---------- baris 1: air ---------- */
  const opW = ramp(t, cue(1) - 0.4, cue(1) + 0.4) * (1 - ramp(t, cue(2) - 0.5, cue(2) + 0.0, EASE_IN_OUT));
  const wAx = ramp(t, wordOf(1, 'sumbu') - 0.3, wordOf(1, 'sumbu') + 0.5);
  const wRot = ramp(t, wordOf(1, 'sumbu') + 0.3, wordOf(1, 'sumbu') + 1.9, EASE_IN_OUT);
  const tWB = wordOf(1, 'bidang');
  const wPl1 = ramp(t, tWB - 0.4, tWB + 0.3);
  const wPl2 = ramp(t, tWB + 0.1, tWB + 0.8);
  const wRef = ramp(t, tWB + 0.6, tWB + 1.8, EASE_IN_OUT);
  const tWI = wordOf(1, 'inversi.');
  const wInv = ramp(t, tWI - 0.6, tWI + 0.2);
  const tWE = wordOf(1, 'Ditambah');
  const wE = ramp(t, tWE - 0.2, tWE + 0.5);
  const wSum = ramp(t, wordOf(1, 'empat') - 0.3, wordOf(1, 'empat') + 0.5, BACK);
  const camW: Cam = {cx: LX, cy: LY, s: 205, yaw: yaw0, pitch: -0.2, persp: 9};
  const tfW = (v: V3) => reflU(rotU(v, [0, 0, 1], Math.PI * wRot), [1, 0, 0], wRef);

  /* ---------- baris 2: amonia ---------- */
  const opN = ramp(t, cue(2) - 0.1, cue(2) + 0.6) * (1 - ramp(t, cue(3) - 0.5, cue(3) + 0.0, EASE_IN_OUT));
  const tNS = wordOf(2, 'Sumbu');
  const nAx = ramp(t, tNS - 0.3, tNS + 0.5);
  const tNm = wordOf(2, 'memberi');
  const nR1 = ramp(t, tNm - 0.1, tNm + 1.3, EASE_IN_OUT);
  const tNk = wordOf(2, 'kuadrat.');
  const nR2 = ramp(t, tNk - 0.6, tNk + 0.8, EASE_IN_OUT);
  const tNb = wordOf(2, 'bidang');
  const nPl = (k: number) => ramp(t, tNb - 0.3 + k * 0.3, tNb + 0.4 + k * 0.3);
  const nBond = ramp(t, wordOf(2, 'ikatan') - 0.3, wordOf(2, 'ikatan') + 0.5);
  const tNE = wordOf(2, 'Ditambah');
  const nE = ramp(t, tNE - 0.2, tNE + 0.5);
  const nSum = ramp(t, wordOf(2, 'enam') - 0.3, wordOf(2, 'enam') + 0.5, BACK);
  const camN: Cam = {cx: LX, cy: LY + 10, s: 210, yaw: yaw0, pitch: -0.3, persp: 9};
  const tfN = (v: V3) => rotU(v, [0, 0, 1], (2 * Math.PI) / 3 * (nR1 + nR2));

  /* ---------- baris 3–5: metana ---------- */
  const opM = ramp(t, cue(3) - 0.1, cue(3) + 0.6) * (1 - ramp(t, cue(6) - 0.5, cue(6) + 0.1, EASE_IN_OUT));
  const tM4 = wordOf(3, 'Empat', 0);
  const mC3 = (k: number) => ramp(t, tM4 - 0.2 + k * 0.45, tM4 + 0.5 + k * 0.45);
  const tMm = wordOf(3, 'memberi');
  const mR3 = ramp(t, tMm - 0.1, tMm + 1.4, EASE_IN_OUT);
  const m8 = ramp(t, wordOf(3, 'delapan.') - 0.3, wordOf(3, 'delapan.') + 0.8, EASE_IN_OUT);
  const tMS = wordOf(3, 'Tiga', 1);
  const mS4 = (k: number) => ramp(t, tMS - 0.2 + k * 0.3, tMS + 0.5 + k * 0.3);
  const tMS2 = wordOf(3, 'masing-masing', 1);
  const mS4r = ramp(t, tMS2 - 0.1, tMS2 + 1.0, EASE_IN_OUT);
  const mS4f = ramp(t, tMS2 + 0.9, tMS2 + 1.8, EASE_IN_OUT);
  const m6 = ramp(t, wordOf(3, 'enam.') - 0.3, wordOf(3, 'enam.') + 0.8, EASE_IN_OUT);
  const tMk = wordOf(4, 'sekaligus');
  const mC2 = ramp(t, tMk - 0.3, tMk + 0.6);
  const mC2r = ramp(t, tMk + 0.4, tMk + 1.8, EASE_IN_OUT);
  const m3 = ramp(t, wordOf(4, 'lagi.') - 0.3, wordOf(4, 'lagi.') + 0.7, EASE_IN_OUT);
  const tMc = wordOf(4, 'cermin');
  const mSd = (k: number) => ramp(t, tMc - 0.6 + k * 0.28, tMc + 0.1 + k * 0.28);
  const mKar = Math.sin(Math.PI * ramp(t, wordOf(4, 'karbon') - 0.3, wordOf(4, 'karbon') + 2.0, (x) => x));
  const m6b = ramp(t, wordOf(4, 'enam', 1) - 0.3, wordOf(4, 'enam', 1) + 0.8, EASE_IN_OUT);
  const tME = wordOf(5, 'Ditambah');
  const mE = ramp(t, tME - 0.2, tME + 0.5);
  const dimEls = 1 - 0.55 * ramp(t, cue(5) - 0.3, cue(5) + 0.6);
  const camM: Cam = {cx: LX, cy: LY, s: 200, yaw: yaw0 + 0.25, pitch: -0.22, persp: 9};
  const zA: V3 = [0, 0, 1];
  // C₃ di sumbu H1; S₄ di sumbu z (putar 90° lalu cermin xy); C₂ di sumbu z (setelah S₄)
  const tfM = (v: V3) => {
    let q = rotU(v, CUBE_H[0], (2 * Math.PI) / 3 * mR3);
    q = rotU(q, zA, (Math.PI / 2) * mS4r);
    q = reflU(q, zA, mS4f);
    q = rotU(q, zA, Math.PI * mC2r);
    return q;
  };
  const sdN: V3[] = [
    [1, -1, 0],
    [1, 1, 0],
    [1, 0, -1],
    [1, 0, 1],
    [0, 1, -1],
    [0, 1, 1],
  ];
  const planeCorners = (n0: V3, r = 1.25): V3[] => {
    const n = norm(n0);
    // dua vektor di bidang: sumbu koordinat yang ⊥ n dan n × itu
    const ax: V3 = n[2] === 0 ? [0, 0, 1] : n[1] === 0 ? [0, 1, 0] : [1, 0, 0];
    const b: V3 = norm([n[1] * ax[2] - n[2] * ax[1], n[2] * ax[0] - n[0] * ax[2], n[0] * ax[1] - n[1] * ax[0]]);
    return [
      [ax[0] * r + b[0] * r, ax[1] * r + b[1] * r, ax[2] * r + b[2] * r],
      [ax[0] * r - b[0] * r, ax[1] * r - b[1] * r, ax[2] * r - b[2] * r],
      [-ax[0] * r - b[0] * r, -ax[1] * r - b[1] * r, -ax[2] * r - b[2] * r],
      [-ax[0] * r + b[0] * r, -ax[1] * r + b[1] * r, -ax[2] * r + b[2] * r],
    ];
  };

  /* ---------- baris 5: jumlah ---------- */
  const sumCard = slot(t, cue(5) - 0.1, cue(6) + 0.1);
  const terms = [wordOf(5, 'satu'), wordOf(5, 'delapan'), wordOf(5, 'tiga'), wordOf(5, 'enam', 0), wordOf(5, 'enam', 1), wordOf(5, 'puluh')].map((w) => ramp(t, w - 0.25, w + 0.4));
  const lit = (k: number) => Math.sin(Math.PI * ramp(t, [wordOf(5, 'satu'), wordOf(5, 'delapan'), wordOf(5, 'tiga'), wordOf(5, 'enam', 0), wordOf(5, 'enam', 1)][k] - 0.3, [wordOf(5, 'satu'), wordOf(5, 'delapan'), wordOf(5, 'tiga'), wordOf(5, 'enam', 0), wordOf(5, 'enam', 1)][k] + 1.1, (x) => x));

  /* ---------- baris 6: orde grup ---------- */
  const p6 = ramp(t, cue(6) - 0.1, cue(6) + 0.7);
  const ordeC = ramp(t, wordOf(6, 'orde', 0) - 0.3, wordOf(6, 'orde', 0) + 0.5);
  const hW = ramp(t, wordOf(6, 'empat,') - 0.3, wordOf(6, 'empat,') + 0.5, BACK);
  const hN = ramp(t, wordOf(6, 'enam,') - 0.3, wordOf(6, 'enam,') + 0.5, BACK);
  const hM = ramp(t, wordOf(6, 'puluh') - 0.3, wordOf(6, 'puluh') + 0.5, BACK);
  const rumus = ramp(t, wordOf(6, 'rumus') - 0.4, wordOf(6, 'rumus') + 0.4);

  const mini = (mol: SMol, x: number, y: number, s: number, op: number, ph: number, pitch = -0.3): Item[] =>
    molDraw({cx: x, cy: y, s, yaw: ph + 0.4 * t, pitch, persp: 9}, mol, {opacity: op});

  /* ---------- item 3D ---------- */
  const wItems: (Item | null)[] = [
    planeItem(camW, {corners: [[-1.15, 0, 1.2], [1.15, 0, 1.2], [1.15, 0, -1.0], [-1.15, 0, -1.0]], opacity: wPl1 * opW}),
    planeItem(camW, {corners: [[0, -0.9, 1.2], [0, 0.9, 1.2], [0, 0.9, -1.0], [0, -0.9, -1.0]], opacity: wPl2 * opW * (0.6 + 0.4 * Math.sin(Math.PI * wRef))}),
    axisItem(camW, {a: [0, 0, -1.25], b: [0, 0, 1.45], opacity: wAx * opW, p: wAx, width: 5}),
    spinArrow(camW, {c: [0, 0, 1.2], n: [0, 0, 1], r: 0.32, ph: t * 1.4, opacity: wAx * opW}),
    ...molDraw(camW, W_H2O, {tf: tfW, opacity: opW, rs: 1.15}),
    numTag(camW, tfW(W_H2O.atoms[1].pos), 1, 0.42, opW),
    numTag(camW, tfW(W_H2O.atoms[2].pos), 2, 0.42, opW),
  ];
  const nItems: (Item | null)[] = [
    ...[0, 1, 2].map((k) => {
      const a = (k * 120 * Math.PI) / 180;
      const u: V3 = [Math.cos(a), Math.sin(a), 0];
      return planeItem(camN, {corners: [[1.25 * u[0], 1.25 * u[1], 1.25], [-0.55 * u[0], -0.55 * u[1], 1.25], [-0.55 * u[0], -0.55 * u[1], -0.9], [1.25 * u[0], 1.25 * u[1], -0.9]], opacity: nPl(k) * opN * 0.9});
    }),
    axisItem(camN, {a: [0, 0, -1.2], b: [0, 0, 1.5], opacity: nAx * opN, p: nAx, width: 5}),
    spinArrow(camN, {c: [0, 0, 1.25], n: [0, 0, 1], r: 0.32, ph: t * 1.4, opacity: nAx * opN}),
    ...molDraw(camN, W_NH3, {tf: tfN, opacity: opN, rs: 1.15, ring: (i) => (i > 0 ? [C.cyan, nBond * opN] : null)}),
    ...[1, 2, 3].map((i) => numTag(camN, tfN(W_NH3.atoms[i].pos), i, 0.42, opN)),
  ];
  const mItems: (Item | null)[] = [
    ...sdN.map((n, k) => planeItem(camM, {corners: planeCorners(n), opacity: mSd(k) * opM * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, mSd(k)))) * dimEls * (k === 0 ? 1 + mKar : 1), depthBias: 0.5})),
    ...CUBE_H.map((h, k) => axisItem(camM, {a: mul(norm(h), -1.15), b: mul(norm(h), 1.55), opacity: mC3(k) * opM * dimEls * (1 - 0.15 * Math.min(k, 1)), p: mC3(k), width: k === 0 ? 4.5 : 3, color: C.gold})),
    spinArrow(camM, {c: mul(norm(CUBE_H[0]), 1.3), n: CUBE_H[0], r: 0.26, ph: t * 1.4, opacity: mC3(0) * opM * dimEls}),
    ...([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ] as V3[]).map((d, k) => axisItem(camM, {a: mul(d, -1.45), b: mul(d, 1.45), opacity: mS4(k) * opM * dimEls, p: mS4(k), width: 3.5, color: C.violet})),
    ...([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ] as V3[]).map((d, k) => axisItem(camM, {a: mul(d, -1.45), b: mul(d, 1.45), opacity: mC2 * opM * dimEls * 0.9, p: 1, width: 1.6, color: C.gold})),
    spinArrow(camM, {c: [0, 0, 1.2], n: [0, 0, 1], r: 0.3, ph: -t * 1.2, opacity: mS4(2) * opM * dimEls, color: C.violet}),
    ...molDraw(camM, W_CH4, {tf: tfM, opacity: opM, rs: 1.15, ring: (i) => (i === 1 || i === 2 ? [C.cyan, mKar * opM] : null)}),
    ...[1, 2, 3, 4].map((i) => numTag(camM, tfM(W_CH4.atoms[i].pos), i, 0.42, opM)),
  ];
  const cW = proj([0, 0, 0.25], camW);

  // ---------- tabel kanan ----------
  const nWc = wRot + 2 * wPl2 + wE; // menghitung 1 + 2 + 1
  const nNc = 2 * ramp(t, tNk - 0.3, tNk + 0.5, EASE_IN_OUT) + 3 * nPl(2) + nE;
  const nMc = 8 * m8 + 6 * m6 + 3 * m3 + 6 * m6b + mE;
  const rowsW: Row[] = [
    {sym: <>{it('C')}<Sub>2</Sub></>, desc: 'satu sumbu', n: '1', col: C.gold, p: wAx},
    {sym: <>σ<Sub>v</Sub>, σ<Sub>v</Sub>′</>, desc: 'dua bidang', n: '2', col: C.cyan, p: wPl1},
    {sym: <>{it('i')}</>, desc: 'tidak ada', n: '0', col: C.pink, p: wInv, no: true},
    {sym: <>{it('E')}</>, desc: 'identitas', n: '1', col: C.ink, p: wE},
  ];
  const rowsN: Row[] = [
    {sym: <>{it('C')}<Sub>3</Sub>, {it('C')}<Sub>3</Sub><sup style={{fontSize: '0.6em'}}>2</sup></>, desc: 'satu sumbu', n: '2', col: C.gold, p: nAx},
    {sym: <>3σ<Sub>v</Sub></>, desc: 'memuat N–H', n: '3', col: C.cyan, p: nPl(0)},
    {sym: <>{it('E')}</>, desc: 'identitas', n: '1', col: C.ink, p: nE},
  ];
  const rowsM: Row[] = [
    {sym: <>{it('E')}</>, desc: 'identitas', n: '1', col: C.ink, p: mE, lit: lit(0)},
    {sym: <>8{it('C')}<Sub>3</Sub></>, desc: '4 sumbu × 2', n: '8', col: C.gold, p: mC3(0), lit: lit(1)},
    {sym: <>3{it('C')}<Sub>2</Sub></>, desc: 'sumbu yang sama', n: '3', col: C.gold, p: mC2, lit: lit(2)},
    {sym: <>6{it('S')}<Sub>4</Sub></>, desc: '3 sumbu × 2', n: '6', col: C.violet, p: mS4(0), lit: lit(3)},
    {sym: <>6σ<Sub>d</Sub></>, desc: 'memuat C + 2 H', n: '6', col: C.cyan, p: mSd(0), lit: lit(4)},
  ];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={LX} y={LY} r={420} color="gold" opacity={(0.06 + 0.02 * Math.sin(t * 0.8)) * (1 - intro)} />

        {/* baris 0 */}
        <g opacity={intro}>
          {[
            {m: W_H2O, x: 480, s: 175, name: [['H'], ['2', 'sub'], ['O']] as [string, ('sub' | 'sup')?][]},
            {m: W_NH3, x: 960, s: 175, name: [['NH'], ['3', 'sub']] as [string, ('sub' | 'sup')?][]},
            {m: W_CH4, x: 1440, s: 140, name: [['CH'], ['4', 'sub']] as [string, ('sub' | 'sup')?][]},
          ].map((q, k) => {
            const a = ramp(t, 0.2 + k * 0.5, 1.0 + k * 0.5, BACK);
            return (
              <g key={k} opacity={a}>
                <Glow x={q.x} y={470} r={200} color={k === 2 ? 'violet' : 'cyan'} opacity={0.12 + (k === 2 ? 0.12 * licik : 0)} />
                <Render3D items={mini(q.m, q.x, 470 + 8 * Math.sin(t + k), q.s, 1, k * 1.3)} />
                <SyText x={q.x} y={700} parts={q.name} size={40} color={C.muted} />
              </g>
            );
          })}
          <Label x={1440} y={760} size={30} color={C.violet} opacity={licik} weight={600}>
            yang licik
          </Label>
          <Label x={480} y={760} size={30} color={C.cyan} opacity={licik} weight={600}>
            sederhana
          </Label>
          <Label x={960} y={230} size={44} color={C.gold} opacity={mata} weight={700}>
            latih mata: daftar semua operasi
          </Label>
        </g>

        {/* molekul besar */}
        <Render3D items={wItems} />
        <g opacity={opW * wInv}>
          <circle cx={cW.X} cy={cW.Y} r={9} fill={C.pink} />
        </g>
        <g opacity={opW}>
          <Tick x={cW.X + 40} y={cW.Y + 46} ok={false} p={wInv} s={22} />
          <SyText x={LX} y={830} parts={[['H'], ['2', 'sub'], ['O']]} size={44} color={C.ink} />
        </g>
        <Render3D items={nItems} />
        <SyText x={LX} y={830} parts={[['NH'], ['3', 'sub']]} size={44} color={C.ink} opacity={opN} />
        <Render3D items={mItems} />
        <SyText x={LX} y={840} parts={[['CH'], ['4', 'sub']]} size={44} color={C.ink} opacity={opM} />
        <g opacity={opM}>
          <SyText x={LX + 300} y={250} parts={[['C'], ['3', 'sub']]} size={36} color={C.gold} font="serif" italic opacity={mC3(0) * dimEls} />
          <SyText x={LX - 300} y={250} parts={[['S'], ['4', 'sub']]} size={36} color={C.violet} font="serif" italic opacity={mS4(0) * dimEls} />
          <SyText x={LX - 300} y={290} parts={[['= C'], ['2', 'sub']]} size={30} color={C.gold} font="serif" italic opacity={mC2 * dimEls} />
          <SyText x={LX + 300} y={720} parts={[['σ'], ['d', 'sub']]} size={36} color={C.cyan} font="serif" italic opacity={mSd(0) * dimEls} />
        </g>

        {/* baris 6: orde */}
        <g opacity={p6}>
          {[
            {m: W_H2O, x: 480, s: 160, h: hW, v: '4', name: [['H'], ['2', 'sub'], ['O']] as [string, ('sub' | 'sup')?][], g: [['C'], ['2v', 'sub']] as [string, ('sub' | 'sup')?][]},
            {m: W_NH3, x: 960, s: 160, h: hN, v: '6', name: [['NH'], ['3', 'sub']] as [string, ('sub' | 'sup')?][], g: [['C'], ['3v', 'sub']] as [string, ('sub' | 'sup')?][]},
            {m: W_CH4, x: 1440, s: 125, h: hM, v: '24', name: [['CH'], ['4', 'sub']] as [string, ('sub' | 'sup')?][], g: [['T'], ['d', 'sub']] as [string, ('sub' | 'sup')?][]},
          ].map((q, k) => (
            <g key={k}>
              <Glow x={q.x} y={450} r={190} color="gold" opacity={0.08 + 0.12 * q.h} />
              <Render3D items={mini(q.m, q.x, 450 + 6 * Math.sin(t + k), q.s, 1, k * 1.1)} />
              <SyText x={q.x} y={620} parts={q.name} size={36} color={C.muted} />
              <Ring x={q.x} y={720} p={ramp(q.h, 0.2, 1)} color={C.gold} r={90} />
            </g>
          ))}
        </g>
      </Stage>

      {/* ---------- tabel & penghitung ---------- */}
      {[
        {op: opW, rows: rowsW, v: nWc, sum: wSum},
        {op: opN, rows: rowsN, v: nNc, sum: nSum},
        {op: opM * (1 - 0.0 * sumCard), rows: rowsM, v: nMc, sum: ramp(t, terms[5], terms[5] + 0.01)},
      ].map((g, k) =>
        g.op > 0.001 ? (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: TX, top: 215, transform: 'translate(-50%,-50%)', opacity: g.op, display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT.sans, fontSize: 34, color: C.muted, whiteSpace: 'nowrap'}}>
              jumlah operasi
              <span style={{transform: `scale(${1 + 0.18 * Math.sin(Math.PI * Math.min(1, g.sum))})`, display: 'inline-block'}}>
                <Counter v={g.v} size={76} color={C.gold} />
              </span>
            </div>
            <Tally rows={g.rows} y0={k === 2 ? 320 : 340} op={g.op} />
          </React.Fragment>
        ) : null,
      )}

      <Formula x={TX} y={770} p={sumCard * opM} accent={C.gold} size={58}>
        <span style={{opacity: terms[0]}}>1</span>
        <span style={{opacity: terms[1], color: C.gold}}> + 8</span>
        <span style={{opacity: terms[2], color: C.gold}}> + 3</span>
        <span style={{opacity: terms[3], color: C.violet}}> + 6</span>
        <span style={{opacity: terms[4], color: C.cyan}}> + 6</span>
        <span style={{opacity: terms[5]}}>
          {' '}= <b style={{color: C.gold}}>24</b>
        </span>
      </Formula>

      <Formula x={960} y={240} p={ordeC * p6} accent={C.gold} size={56} caption="banyaknya operasi dalam grup">
        orde grup <span style={{color: C.gold}}>{it('h')}</span>
      </Formula>
      {[
        {x: 480, h: hW, v: '4', g: <>{it('C')}<Sub>2v</Sub></>},
        {x: 960, h: hN, v: '6', g: <>{it('C')}<Sub>3v</Sub></>},
        {x: 1440, h: hM, v: '24', g: <>{it('T')}<Sub>d</Sub></>},
      ].map((q, k) =>
        q.h * p6 > 0.001 ? (
          <Card key={k} x={q.x} y={720} opacity={Math.min(1, q.h * 1.5) * p6} scale={0.8 + 0.2 * q.h} accent={C.gold} style={{padding: '12px 30px', fontSize: 50, fontFamily: FONT.serif}}>
            <span style={{color: C.muted, fontSize: 36}}>{q.g}</span>
            {'  '}
            <span style={{color: C.gold}}>{it('h')}</span> = {q.v}
          </Card>
        ) : null,
      )}
      <div style={{position: 'absolute', left: 960, top: 850, transform: 'translate(-50%,-50%)', opacity: rumus * p6, fontSize: 32, color: C.mint, fontFamily: FONT.sans, whiteSpace: 'nowrap'}}>
        {it('h')} akan muncul di setiap rumus berikutnya
      </div>
    </AbsoluteFill>
  );
};
