import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, Formula, Frac, Glow, Label, Stage, Sub} from '../components/primitives';
import {dce, square, W_SF4} from '../components/gB';
import {axisItem, GroupBadge, molDraw, planeItem, SyDefs, SyText, type SMol} from '../components/syC';
import {arrow3, bondMoment, Ring, Vec} from '../components/syD';
import {proj, Render3D, VbDefs, type Cam, type Item, type V3} from '../components/vbC';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Bab 16: polar atau tidak. SF₄ C₂v polar (0,63 D); XeF₄ D₄h nonpolar; cis-C₂H₂Cl₂ C₂v 1,90 D, trans C₂h 0;
// PhCl 1,69 D; μ = 2μ₁cos(φ/2): orto 2,93, meta 1,69, para 0 D; terukur 2,50 / 1,72 / 0 D; orto meleset ≈ 17 %.
// Momen ikatan & dipol (IUPAC) dari δ− ke δ+.
const DIP = '#ffb066';
const deg = Math.PI / 180;
const it = (s: React.ReactNode) => <i style={{fontFamily: FONT.serif}}>{s}</i>;
const MU = 1.69;
const KPX = 52; // px per debye

/** Pasangan (δ−, δ+) setiap ikatan berdasarkan elektronegativitas sederhana. */
const EN: Record<string, number> = {H: 2.2, C: 2.55, S: 2.58, Xe: 2.6, Cl: 3.16, F: 3.98, N: 3.04, O: 3.44};
const moments = (m: SMol): [V3, V3][] =>
  m.bonds
    .map(([a, b]) => [m.atoms[a], m.atoms[b]] as const)
    .filter(([A, B]) => Math.abs((EN[A.el] ?? 2.5) - (EN[B.el] ?? 2.5)) > 0.3)
    .map(([A, B]) => ((EN[A.el] ?? 2.5) > (EN[B.el] ?? 2.5) ? [A.pos, B.pos] : [B.pos, A.pos]));

/** Cincin benzena datar dengan Cl pada sudut layar (derajat) + vektor momen & resultan. */
const Ring2D: React.FC<{x: number; y: number; cl: number[]; p: number; vec: number; res: number; t: number; label?: React.ReactNode}> = ({x, y, cl, p, vec, res, t}) => {
  const R = 78;
  const verts = Array.from({length: 6}, (_, k) => cl[0] + 60 * k);
  const vx = (a: number, r = R): [number, number] => [x + r * Math.cos(a * deg), y + r * Math.sin(a * deg)];
  // momen tiap C–Cl: dari Cl (δ−) ke arah cincin
  const ms = cl.map((a) => [-Math.cos(a * deg) * MU * KPX, -Math.sin(a * deg) * MU * KPX] as [number, number]);
  const sx = ms.reduce((s, m) => s + m[0], 0);
  const sy = ms.reduce((s, m) => s + m[1], 0);
  return (
    <g opacity={p}>
      <polygon points={verts.map((a) => vx(a).join(',')).join(' ')} fill="none" stroke="#9aa6c6" strokeWidth={6} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={R * 0.58} fill="none" stroke="#9aa6c6" strokeWidth={3} strokeDasharray="8 7" opacity={0.6} strokeDashoffset={-t * 6} />
      {cl.map((a, k) => {
        const [x1, y1] = vx(a);
        const [x2, y2] = vx(a, R + 70);
        return (
          <g key={k}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9aa6c6" strokeWidth={6} strokeLinecap="round" />
            <circle cx={x2} cy={y2} r={24} fill="#2fc46e" />
            <text x={x2} y={y2 + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={700} fontSize={19} fill="#0b1022">
              Cl
            </text>
          </g>
        );
      })}
      {ms.map((m, k) => (
        <Vec key={k} x1={x} y1={y} x2={x + m[0] * vec} y2={y + m[1] * vec} color={C.amber} width={5} head={18} opacity={1} />
      ))}
      {cl.length === 2 ? (
        <g opacity={res}>
          <line x1={x + ms[0][0]} y1={y + ms[0][1]} x2={x + sx} y2={y + sy} stroke={C.amber} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} />
          <line x1={x + ms[1][0]} y1={y + ms[1][1]} x2={x + sx} y2={y + sy} stroke={C.amber} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} />
          <Vec x1={x} y1={y} x2={x + sx * res} y2={y + sy * res} color={DIP} width={9} head={28} />
        </g>
      ) : null}
      <circle cx={x} cy={y} r={6} fill={C.ink} opacity={0.8} />
    </g>
  );
};

export const Polar: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  const sec = (a: number, b: number) => ramp(t, a - 0.4, a + 0.4) * (1 - ramp(t, b - 0.5, b, EASE_IN_OUT));

  /* ---------- baris 0–1: SF₄ & XeF₄ ---------- */
  const sA = sec(-0.2, cue(2));
  const sf = ramp(t, wordOf(0, 'Belerang') - 0.4, wordOf(0, 'Belerang') + 0.4);
  const sfAx = ramp(t, wordOf(0, 'termasuk') - 0.3, wordOf(0, 'termasuk') + 0.5);
  const sfMu = ramp(t, wordOf(0, 'Polar,') - 0.3, wordOf(0, 'Polar,') + 1.0, BACK);
  const camS: Cam = {cx: 520, cy: 470, s: 150, yaw: 0.5 + 0.3 * Math.sin(t * 0.35), pitch: -0.15, persp: 9};
  const xe = ramp(t, cue(1) - 0.3, cue(1) + 0.4);
  const xeB = ramp(t, wordOf(1, 'ikatannya') - 0.5, wordOf(1, 'ikatannya') + 0.4);
  const xeSum = ramp(t, wordOf(1, 'nonpolar,') - 0.3, wordOf(1, 'nonpolar,') + 1.2, EASE_IN_OUT);
  const XEF4 = square('Xe', 'F', 1.95);
  const camX: Cam = {cx: 1280, cy: 470, s: 105, yaw: 0.3 * t, pitch: -0.55, persp: 9};

  /* ---------- baris 2: dikloroetena ---------- */
  const sB = sec(cue(2), cue(3));
  const cisP = ramp(t, wordOf(2, 'Cis') - 0.4, wordOf(2, 'Cis') + 0.4);
  const cisMu = ramp(t, wordOf(2, 'polar,') - 0.3, wordOf(2, 'polar,') + 0.9, BACK);
  const trP = ramp(t, wordOf(2, 'Trans') - 0.4, wordOf(2, 'Trans') + 0.4);
  const trI = ramp(t, wordOf(2, 'inversi,') - 0.4, wordOf(2, 'inversi,') + 0.4);
  const trZero = ramp(t, wordOf(2, 'nol.') - 0.3, wordOf(2, 'nol.') + 0.6);
  const camCis: Cam = {cx: 520, cy: 470, s: 120, yaw: 0.3 * Math.sin(t * 0.4), pitch: -0.75, persp: 9};
  const camTr: Cam = {cx: 1400, cy: 470, s: 120, yaw: 0.3 * Math.sin(t * 0.4 + 1), pitch: -0.75, persp: 9};

  /* ---------- baris 3–5: diklorobenzena ---------- */
  const tPh = wordOf(3, 'Klorobenzena');
  const sPh = ramp(t, cue(3) + 0.2, cue(3) + 1.0) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2, EASE_IN_OUT));
  const vecPh = ramp(t, wordOf(3, 'momen', 1) - 0.3, wordOf(3, 'momen', 1) + 0.8, EASE_IN_OUT);
  const sumIntro = ramp(t, wordOf(3, 'menjumlahkan') - 0.3, wordOf(3, 'menjumlahkan') + 0.6) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.2));
  const sC = ramp(t, cue(4) - 0.2, cue(4) + 0.5) * (1 - ramp(t, cue(6) - 0.2, cue(6) + 0.6, EASE_IN_OUT));
  const fCard = slot(t, wordOf(4, 'cos') - 0.5, cue(6) + 0.6);
  const oP = ramp(t, wordOf(4, 'orto,') - 0.4, wordOf(4, 'orto,') + 0.4);
  const oV = ramp(t, wordOf(4, 'enam') - 0.3, wordOf(4, 'enam') + 0.8, EASE_IN_OUT);
  const oR = ramp(t, wordOf(4, 'hasilnya') - 0.3, wordOf(4, 'hasilnya') + 1.0, EASE_IN_OUT);
  const mP = ramp(t, wordOf(5, 'meta,') - 0.4, wordOf(5, 'meta,') + 0.4);
  const mV = ramp(t, wordOf(5, 'seratus', 0) - 0.3, wordOf(5, 'seratus', 0) + 0.6, EASE_IN_OUT);
  const mR = ramp(t, wordOf(5, 'satu') - 0.4, wordOf(5, 'satu') + 0.8, EASE_IN_OUT);
  const pP = ramp(t, wordOf(5, 'para,') - 0.4, wordOf(5, 'para,') + 0.4);
  const pV = ramp(t, wordOf(5, 'seratus', 1) - 0.3, wordOf(5, 'seratus', 1) + 0.6, EASE_IN_OUT);
  const pR = ramp(t, wordOf(5, 'nol.') - 0.3, wordOf(5, 'nol.') + 0.6);

  /* ---------- baris 6: tabel ---------- */
  const sD = ramp(t, cue(6) + 0.4, cue(6) + 1.2);
  const meas = ramp(t, wordOf(6, 'terukur:') - 0.2, wordOf(6, 'terukur:') + 0.6);
  const mRows = [wordOf(6, 'lima,'), wordOf(6, 'dua,'), wordOf(6, 'nol.')].map((w) => ramp(t, w - 0.3, w + 0.4));
  const cocok = ramp(t, wordOf(6, 'cocok,') - 0.3, wordOf(6, 'cocok,') + 0.5);
  const meleset = ramp(t, wordOf(6, 'meleset') - 0.3, wordOf(6, 'meleset') + 0.5);
  const paraHi = ramp(t, wordOf(6, 'Tetapi') - 0.3, wordOf(6, 'Tetapi') + 0.5);
  const hukum = ramp(t, wordOf(6, 'Penjumlahan') - 0.3, wordOf(6, 'Penjumlahan') + 0.6, BACK);

  const sfItems: (Item | null)[] = [
    axisItem(camS, {a: [0, 0, -1.6], b: [0, 0, 1.8], opacity: sfAx * sf, p: sfAx, width: 4}),
    ...molDraw(camS, W_SF4, {opacity: sf, rs: 1.2}),
    ...moments(W_SF4).map(([a, b]) => bondMoment(camS, {from: a, to: b, offset: 22, trim: 0.18, opacity: sf * 0.85 * (1 - 0.5 * sfMu), width: 4})),
    arrow3(camS, {a: [0, 0, -0.1], b: [0, 0, -0.1 + 1.45 * sfMu], color: DIP, width: 9, head: 30, opacity: Math.min(1, sfMu * 8) * sf, depth: -70}),
  ];
  const xeItems: (Item | null)[] = [
    planeItem(camX, {corners: [[2.5, 0, 0], [0, 2.5, 0], [-2.5, 0, 0], [0, -2.5, 0]], opacity: 0.5 * xe, depthBias: 3}),
    ...molDraw(camX, XEF4, {opacity: xe, rs: 1.25}),
    ...moments(XEF4).map(([a, b]) => bondMoment(camX, {from: a, to: b, offset: 0, trim: 0.2, opacity: xeB * (1 - xeSum), width: 5})),
  ];
  // momen XeF₄ dirangkai ujung-ke-pangkal (layar) → persegi tertutup
  const xeVecs = moments(XEF4).map(([a, b]) => {
    const A = proj(a, camX);
    const B = proj(b, camX);
    return [(B.X - A.X) * 0.55, (B.Y - A.Y) * 0.55] as [number, number];
  });
  const chain: [number, number][] = [[0, 0]];
  xeVecs.forEach((v) => chain.push([chain[chain.length - 1][0] + v[0], chain[chain.length - 1][1] + v[1]]));
  const ccx = chain.slice(0, 4).reduce((s, q) => s + q[0], 0) / 4;
  const ccy = chain.slice(0, 4).reduce((s, q) => s + q[1], 0) / 4;
  const CX = 1640;
  const CY = 470;

  const dceItems = (cam: Cam, cis: boolean, op: number, mu: number): (Item | null)[] => {
    const m = dce(cis);
    return [
      ...molDraw(cam, m, {opacity: op, rs: 1.2}),
      ...moments(m).map(([a, b]) => bondMoment(cam, {from: a, to: b, offset: 20, trim: 0.15, opacity: op * 0.85, width: 4})),
      cis ? arrow3(cam, {a: [0, 0.5, 0], b: [0, 0.5 - 1.5 * mu, 0], color: DIP, width: 9, head: 30, opacity: Math.min(1, mu * 8) * op, depth: -70}) : null,
      cis ? axisItem(cam, {a: [0, -2.0, 0], b: [0, 2.2, 0], opacity: op * 0.8, width: 3}) : null,
    ];
  };
  const trC = proj([0, 0, 0], camTr);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <VbDefs />
        <SyDefs />
        <Glow x={960} y={480} r={760} color="gold" opacity={0.04 + 0.02 * Math.sin(t * 0.8)} />

        {/* ===== SF₄ & XeF₄ ===== */}
        <g opacity={sA}>
          <Render3D items={sfItems} />
          <SyText x={520} y={700} parts={[['SF'], ['4', 'sub'], ['  jungkat-jungkit']]} size={34} color={C.ink} opacity={sf} />
          <GroupBadge x={440} y={780} parts={[['C'], ['2v', 'sub']]} color={C.mint} p={sfAx} size={40} w={130} t={t} />
          <SyText x={620} y={780} parts={[['polar · 0,63 D']]} size={32} color={DIP} opacity={sfMu} />
          <Label x={proj([0, 0, 1.4], camS).X + 50} y={proj([0, 0, 1.4], camS).Y} size={38} color={DIP} font="serif" italic weight={600} opacity={sfMu} anchor="start">
            μ
          </Label>

          <g opacity={xe}>
            <Render3D items={xeItems} />
            <SyText x={1280} y={700} parts={[['XeF'], ['4', 'sub'], ['  bujur sangkar']]} size={34} color={C.ink} />
            <GroupBadge x={1200} y={780} parts={[['D'], ['4h', 'sub']]} color={C.red} p={ramp(t, wordOf(1, 'empat') - 0.2, wordOf(1, 'empat') + 0.6, BACK)} size={40} w={130} t={t} />
            <SyText x={1380} y={780} parts={[['nonpolar']]} size={32} color={C.red} opacity={ramp(t, wordOf(1, 'nonpolar,') - 0.2, wordOf(1, 'nonpolar,') + 0.5)} />
            {xeVecs.map((v, k) => (
              <Vec key={k} x1={CX + chain[k][0] - ccx} y1={CY + chain[k][1] - ccy} x2={CX + chain[k][0] - ccx + v[0]} y2={CY + chain[k][1] - ccy + v[1]} color={C.amber} width={5} head={16} opacity={xeSum} />
            ))}
            <Label x={CX} y={CY + 110} size={32} color={C.mint} weight={700} opacity={xeSum}>
              Σ = 0
            </Label>
          </g>
        </g>

        {/* ===== dikloroetena ===== */}
        <g opacity={sB}>
          <Render3D items={dceItems(camCis, true, cisP, cisMu)} />
          <SyText x={520} y={700} parts={[['cis-1,2-dikloroetena']]} size={32} color={C.ink} opacity={cisP} />
          <GroupBadge x={430} y={780} parts={[['C'], ['2v', 'sub']]} color={C.mint} p={cisP} size={40} w={130} t={t} />
          <SyText x={620} y={780} parts={[['≈ 1,90 D']]} size={34} color={DIP} opacity={cisMu} />
          <Render3D items={dceItems(camTr, false, trP, 0)} />
          <g opacity={trI * trP}>
            <circle cx={trC.X} cy={trC.Y} r={16 + 6 * pulse} fill={C.pink} opacity={0.3} />
            <circle cx={trC.X} cy={trC.Y} r={8} fill={C.pink} />
            <Label x={trC.X} y={trC.Y - 40} size={30} color={C.pink} font="serif" italic>
              i
            </Label>
          </g>
          <Ring x={trC.X} y={trC.Y} p={ramp(t, wordOf(2, 'nol.') - 0.1, wordOf(2, 'nol.') + 1.0)} color={C.mint} r={120} />
          <SyText x={1400} y={700} parts={[['trans-1,2-dikloroetena']]} size={32} color={C.ink} opacity={trP} />
          <GroupBadge x={1310} y={780} parts={[['C'], ['2h', 'sub']]} color={C.red} p={trP} size={40} w={130} t={t} />
          <SyText x={1500} y={780} parts={[['tepat 0']]} size={34} color={C.mint} opacity={trZero} />
        </g>

        {/* ===== klorobenzena ===== */}
        <g opacity={sPh}>
          <Ring2D x={960} y={500} cl={[-90]} p={1} vec={vecPh} res={0} t={t} />
          <SyText x={960} y={720} parts={[['klorobenzena  μ = 1,69 D']]} size={36} color={C.ink} opacity={ramp(t, tPh - 0.3, tPh + 0.4)} />
          <Label x={1060} y={500 + 0.5 * MU * KPX} size={28} color={C.amber} anchor="start" opacity={vecPh}>
            momen C–Cl (dari Cl ke cincin)
          </Label>
        </g>
        <Label x={960} y={240} size={38} color={C.amber} weight={600} opacity={sumIntro}>
          perkiraan: jumlahkan momen ikatan sebagai vektor
        </Label>

        {/* ===== orto, meta, para ===== */}
        <g opacity={sC}>
          {[
            {x: 400, cl: [-120, -60], p: oP, v: oV, r: oR, name: 'orto · 60°', val: '≈ 2,93 D', vp: oR},
            {x: 960, cl: [-150, -30], p: mP, v: mV, r: mR, name: 'meta · 120°', val: '≈ 1,69 D', vp: mR},
            {x: 1520, cl: [-90, 90], p: pP, v: pV, r: 0, name: 'para · 180°', val: '0', vp: pR},
          ].map((q, k) => (
            <g key={k}>
              <Glow x={q.x} y={500} r={200} color="gold" opacity={0.07 * q.p} />
              <Ring2D x={q.x} y={k === 2 ? 500 : 470} cl={q.cl} p={q.p} vec={q.v} res={q.r} t={t} />
              <Label x={q.x} y={700} size={32} color={C.muted} opacity={q.p}>
                {q.name}
              </Label>
              <Label x={q.x} y={760} size={44} color={k === 2 ? C.mint : DIP} weight={700} opacity={q.vp}>
                {q.val}
              </Label>
              {k === 2 ? <Ring x={q.x} y={500} p={ramp(t, wordOf(5, 'nol.') - 0.1, wordOf(5, 'nol.') + 1.0)} color={C.mint} r={110} /> : null}
            </g>
          ))}
        </g>
      </Stage>

      <Formula x={960} y={225} p={fCard * sC} accent={DIP} size={58}>
        {it('μ')} = 2{it('μ')}
        <Sub>1</Sub> cos <Frac n={it('φ')} d="2" />
      </Formula>

      {/* tabel ramalan vs terukur */}
      {sD > 0.001 ? (
        <Card x={960} y={470} opacity={sD} scale={1.22} accent={C.gold} style={{padding: '22px 40px'}}>
          <div style={{display: 'grid', gridTemplateColumns: '200px 220px 220px', rowGap: 10, fontSize: 40, fontFamily: FONT.sans, textAlign: 'center', alignItems: 'center'}}>
            <span style={{fontSize: 28, color: C.muted}}>D</span>
            <span style={{fontSize: 28, color: DIP}}>ramalan vektor</span>
            <span style={{fontSize: 28, color: C.mint, opacity: meas}}>terukur</span>
            {[
              ['orto', '2,93', '2,50'],
              ['meta', '1,69', '1,72'],
              ['para', '0', '0'],
            ].map((r, k) => {
              const hi = [meleset, cocok, paraHi][k];
              const col = [C.red, C.mint, C.gold][k];
              return (
                <React.Fragment key={k}>
                  <span style={{color: C.ink, fontWeight: 600}}>{r[0]}</span>
                  <span style={{color: DIP}}>{r[1]}</span>
                  <span style={{color: C.mint, opacity: mRows[k], borderRadius: 12, boxShadow: `0 0 0 ${3 * hi}px ${col}`, padding: '0 10px'}}>{r[2]}</span>
                </React.Fragment>
              );
            })}
          </div>
          <div style={{fontSize: 30, color: C.red, textAlign: 'center', marginTop: 14, opacity: meleset, fontFamily: FONT.sans}}>orto meleset ≈ 17 % (kedua Cl saling memengaruhi)</div>
          <div style={{fontSize: 30, color: C.gold, textAlign: 'center', marginTop: 6, opacity: paraHi, fontFamily: FONT.sans}}>
            para tepat 0: dijamin simetri (<i style={{fontFamily: FONT.serif}}>D</i>
            <Sub>2h</Sub>)
          </div>
        </Card>
      ) : null}
      <Formula x={960} y={790} p={hukum * sD} accent={C.gold} size={52}>
        penjumlahan vektor = <span style={{color: DIP}}>model</span> · simetri = <span style={{color: C.gold}}>hukum</span>
      </Formula>
    </AbsoluteFill>
  );
};

void mix;
