import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp, slot} from '../anim';
import {Card, DrawPath, Glow, Stage, Sub} from '../components/primitives';
import {RoadIcon} from '../components/gA';
import {Stamp} from '../components/grupD';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Peta perjalanan: tujuh bagian sebagai tangga berwarna (warna = PARTS di ChapterHeading).
// Setiap anak tangga menyala tepat saat bagiannya disebut; seberkas cahaya "naik" ke anak tangga aktif.
type Step = {name: [string, string?]; color: string; glow: 'gold' | 'cyan' | 'violet' | 'mint' | 'white' | 'red'; head: string; detail: React.ReactNode};
const STEPS: Step[] = [
  {name: ['Operasi', 'simetri'], color: C.gold, glow: 'gold', head: 'Operasi simetri', detail: 'gerakan yang membuat molekul tampak sama, lalu ditulis sebagai matriks'},
  {name: ['Grup titik'], color: C.cyan, glow: 'cyan', head: 'Grup titik', detail: 'nama himpunan simetri · diagram alir · ramalan kepolaran'},
  {name: ['Struktur grup', '& representasi'], color: C.violet, glow: 'violet', head: 'Struktur grup & representasi', detail: 'mengapa operasi membentuk grup · bagaimana grup bertindak pada orbital'},
  {name: ['Tabel', 'karakter'], color: C.mint, glow: 'mint', head: 'Tabel karakter & rumus reduksi', detail: 'alat hitung utama teori grup'},
  {name: ['SALC &', 'orbital molekul'], color: C.blue, glow: 'white', head: 'Orbital molekul dari simetri', detail: 'kombinasi linear yang disesuaikan simetri → diagram OM'},
  {name: ['Getaran &', 'transisi'], color: C.amber, glow: 'gold', head: 'Getaran & transisi elektronik', detail: (
      <>
        di sinilah empat pita C<Sub>60</Sub> terjawab
      </>
    )},
  {name: ['Kiralitas'], color: C.pink, glow: 'red', head: 'Kiralitas & aktivitas optik', detail: 'bayangan cermin yang tidak bisa ditumpukkan'},
];
const X = (k: number) => 230 + k * 243;
const Y = (k: number) => 600 - k * 52;
const TW = 200;
const TH = 140;

export const Roadmap: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const A = [wordOf(1, 'Pertama'), wordOf(2, 'Kedua'), wordOf(3, 'Ketiga'), wordOf(4, 'Keempat'), wordOf(4, 'Kelima'), wordOf(5, 'Keenam'), wordOf(5, 'Ketujuh')];
  const tTujuh = wordOf(0, 'tujuh');
  const appear = STEPS.map((_, k) => ramp(t, tTujuh - 0.3 + k * 0.16, tTujuh + 0.5 + k * 0.16, BACK));
  const lit = A.map((a) => ramp(t, a - 0.3, a + 0.5));
  const allOn = ramp(t, cue(6) - 0.2, cue(6) + 1.2, EASE_IN_OUT);
  const focus = A.map((a, k) => lit[k] * (1 - (k < 6 ? ramp(t, A[k + 1] - 0.3, A[k + 1] + 0.5) : allOn)));
  const tBerdiri = wordOf(0, 'berdiri');
  const path = ramp(t, tBerdiri - 0.4, tBerdiri + 2.2, EASE_IN_OUT);

  // jalur tangga (garis atas anak tangga)
  const stair: string[] = [];
  STEPS.forEach((_, k) => {
    const x0 = X(k) - TW / 2;
    const x1 = X(k) + TW / 2;
    stair.push(`${k ? 'L' : 'M'}${x0},${Y(k) - 16}`, `L${x1},${Y(k) - 16}`);
  });

  // penjelajah: titik cahaya yang melompat ke anak tangga aktif
  const f = Math.max(0, lit.reduce((s, v) => s + v, 0) - 1);
  const k0 = Math.min(5, Math.floor(f));
  const fr = Math.min(1, f - k0);
  const tx = mix(X(k0), X(k0 + 1), fr);
  const ty = mix(Y(k0), Y(k0 + 1), fr) - 34 - 60 * Math.sin(Math.PI * fr) + 4 * Math.sin(t * 3);
  const travel = lit[0];

  // kartu rincian (satu slot)
  const bounds = [0.3, ...A, cue(6)];
  const cards = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => slot(t, bounds[i], bounds[i + 1]));
  const stamp = ramp(t, wordOf(6, 'pelan') - 0.3, wordOf(6, 'pelan') + 0.6);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {STEPS.map((s, k) => (
          <Glow key={k} x={X(k)} y={Y(k) + 70} r={190} color={s.glow} opacity={0.16 * Math.max(focus[k], 0.45 * allOn)} />
        ))}
        <DrawPath d={stair.join(' ')} p={path} stroke={C.muted} width={3} opacity={0.6} />
        {STEPS.map((s, k) => {
          const ap = appear[k];
          if (ap <= 0.003) return null;
          const br = 0.32 + 0.38 * lit[k] + 0.3 * Math.max(focus[k], allOn);
          const sc = 1 + 0.06 * focus[k];
          const x = X(k);
          const y = Y(k);
          return (
            <g key={k} opacity={ap} transform={`translate(${x} ${y + (1 - ap) * 30}) scale(${sc}) translate(${-x} ${-y})`}>
              {/* tiang tangga */}
              <rect x={x - TW / 2} y={y + TH} width={TW} height={870 - y - TH} fill={s.color} opacity={0.04 + 0.06 * br} />
              <rect x={x - TW / 2} y={y} width={TW} height={TH} rx={18} fill="rgba(10,14,30,0.9)" stroke={s.color} strokeWidth={2.5} strokeOpacity={0.35 + 0.65 * br} />
              <rect x={x - TW / 2} y={y} width={TW} height={5} rx={2} fill={s.color} opacity={br} />
              <circle cx={x - TW / 2 + 26} cy={y + 28} r={17} fill={s.color} opacity={0.2 + 0.8 * br} />
              <text x={x - TW / 2 + 26} y={y + 29} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={700} fontSize={20} fill="#0b1022">
                {k + 1}
              </text>
              <g opacity={0.35 + 0.65 * br}>
                <RoadIcon k={k} x={x + 10} y={y + 80} t={t + k} color={s.color} lit={Math.max(focus[k], allOn)} />
              </g>
              {s.name.map((ln, j) => (
                <text key={j} x={x} y={y + TH + 34 + j * 32} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.sans} fontWeight={600} fontSize={27} fill={C.ink} opacity={0.4 + 0.6 * br}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
        {/* penjelajah */}
        <g opacity={travel}>
          <circle cx={tx} cy={ty} r={30} fill="url(#soft-gold)" opacity={0.9} />
          <circle cx={tx} cy={ty} r={10} fill="#fff6dc" stroke={C.gold} strokeWidth={3} />
        </g>
      </Stage>

      {/* kartu rincian */}
      <Card x={170} y={330} anchor="left" opacity={cards[0]} scale={0.95 + 0.05 * cards[0]} accent={C.gold} style={{width: 600, whiteSpace: 'normal', padding: '22px 32px'}}>
        <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 4, color: C.gold}}>PETA PERJALANAN</div>
        <div style={{fontSize: 36, fontWeight: 600, marginTop: 8}}>7 bagian</div>
        <div style={{fontSize: 28, color: C.muted, marginTop: 6, lineHeight: 1.3}}>setiap bagian bertumpu pada bagian sebelumnya</div>
      </Card>
      {STEPS.map((s, k) => (
        <Card key={k} x={170} y={330} anchor="left" opacity={cards[k + 1]} scale={0.95 + 0.05 * cards[k + 1]} accent={s.color} style={{width: 600, whiteSpace: 'normal', padding: '22px 32px'}}>
          <div style={{fontFamily: FONT.mono, fontSize: 20, letterSpacing: 4, color: s.color}}>BAGIAN {k + 1}</div>
          <div style={{fontSize: 36, fontWeight: 600, marginTop: 8}}>{s.head}</div>
          <div style={{fontSize: 28, color: C.muted, marginTop: 6, lineHeight: 1.3}}>{s.detail}</div>
        </Card>
      ))}
      <Stamp x={470} y={330} p={stamp} color={C.mint} rot={-4} size={44} text="PELAN & TUNTAS" sub="setiap contoh dihitung sampai selesai" />
    </AbsoluteFill>
  );
};
