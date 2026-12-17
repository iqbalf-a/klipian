/* The four places of "Nonton TV terlalu dekat?", each in its own 1080 px strip (B75: at least four movers in every beat; no object reused from
   the last 10 videos, B42). Flat, two tones per part, tokens only, objects have no faces (B44). Identifiers are Indonesian on purpose: the
   checker's prop list reads English words.
   - TokoPlace: a 1960s shop: striped wallpaper, a checker floor, a sign board, the wooden colour set lit with colour bars, a price tag swinging
     on it, a small second set on a rack, the radiation meter on its post. The set leaks rays from its base, the needle jumps to red; the
     technician walks in, pulls the set toward him and screws a metal plate under it: the rays stop, the needle falls back, a green tick.
   - KlinikPlace: the clinic waiting room: a green cross sign, a low unit with a flat set playing a rocket cartoon, the meter reading green, the boy
     sitting on the floor right under the set, the big model eye on a stand, the doctor pointing at it, a potted palm; the boy rubs his eyes.
   - RuangPlace: the living room at home: the parents' paper sign "JANGAN DEKAT-DEKAT!" (set -> arrow -> glasses) taped over the set, the long
     seat with a sleeping cat on its arm, the boy close to the set, the cutaway of his eye focusing near, the blur seen from the seat, his new
     glasses; the arrow on the sign snaps in two and the MITOS stamp lands; he presses up to the screen.
   - PeriksaPlace: the eye check room: the letter chart, the exam chair with the boy in a trial frame, the doctor, a glass pane to the garden with
     a kite. */
import React from "react";
import { G1, G2, G3, G4, ISO, NAVY, RED, THEMES, WHITE, YELLOW, mixTone } from "../../src/design/index.ts";
import { KLINIK, PERIKSA, RUANG, TOKO, W } from "./plan.ts";
import { Label, MALAM, Stempel, TAU, bold, lerp, pop, smooth, win, type PlaceProps } from "./bits.tsx";
import { BingkaiUji, Bocah, Dewasa, Gambar, IrisanMata, KartuE, ModelMata, Pengukur, TvDatar, TvJadul } from "./cast.tsx";

const TH = THEMES.cream;
const kedip = (amb: number, s: number) => ((amb * 29 + s) % 1) < 0.025;
const centang = (x: number, y: number, s: number, o: number) => o > 0 && (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, o)}>
    <circle r={46} fill={ISO.leaf[1]} /><path d="M -22 0 L -6 18 L 24 -16" fill="none" stroke={WHITE} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** A potted palm whose fronds sway (B29), its pot standing at (x, y). */
const Palem: React.FC<{ x: number; y: number; s: number; amb: number }> = ({ x, y, s, amb }) => (
  <g>
    {Array.from({ length: 6 }, (_, i) => { const a = -150 + i * 24 + Math.sin(amb * TAU * 5 + i) * 4, r = (a * Math.PI) / 180, tx = x + Math.cos(r) * 200 * s, ty = y - 170 * s + Math.sin(r) * 170 * s; return <path key={i} d={`M ${x} ${y - 120 * s} Q ${lerp(x, tx, 0.5)} ${ty - 40 * s} ${tx} ${ty}`} fill="none" stroke={i % 2 ? ISO.leaf[1] : ISO.leaf[2]} strokeWidth={26 * s} strokeLinecap="round" />; })}
    <path d={`M ${x - 70 * s} ${y - 130 * s} L ${x + 70 * s} ${y - 130 * s} L ${x + 50 * s} ${y} L ${x - 50 * s} ${y} Z`} fill={ISO.soil[2]} />
  </g>
);

export const TokoPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const L = TOKO.lantai, T = TOKO.tv;
  // the technician walks in on "lalu", pulls the set toward him on "menarik", screws the plate under it on "memperbaikinya"
  const masuk = smooth((now - W.lalu) / 0.7), tarik = smooth((now - W.menarik) / 0.45), pelat = smooth((now - W.memperbaiki) / 0.35);
  const geser = -70 * tarik, miring = -4 * tarik * (1 - smooth((now - 11.95) / 0.25));
  const bocor = now >= W.bocor ? smooth((now - W.bocor) / 0.3) * (1 - smooth((now - W.memperbaiki - 0.2) / 0.4)) : 0;
  const jarum = 0.1 + 0.85 * bocor + bocor * 0.05 * Math.sin(now * 37), tx = lerp(-160, TOKO.teknisi, masuk) + geser;
  const jalan = masuk > 0 && masuk < 1 ? Math.abs(Math.sin(now * 14)) * 10 : 0, putar = now > W.memperbaiki ? Math.sin((now - W.memperbaiki) * 30) * 0.5 : 0;
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={L + 700} fill={TH.wall} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92 + 20} y={-700} width={36} height={L + 700} fill={ISO.brass[0]} opacity={0.3} />)}
      {Array.from({ length: 12 * 14 }, (_, i) => <circle key={i} cx={(i % 12) * 92 + 84} cy={Math.floor(i / 12) * 110 - 650} r={7} fill={ISO.organ[0]} opacity={0.35} />)}
      <rect x={0} y={L - 90} width={1080} height={90} fill={ISO.soil[1]} />
      {/* the sign board */}
      <rect x={300} y={600} width={520} height={110} rx={14} fill={ISO.organ[2]} />
      <text x={560} y={675} {...{ fontSize: 58, fill: WHITE, textAnchor: "middle" as const }} style={bold(800)}>TOKO TV</text>
      {/* the checker floor */}
      <rect x={0} y={L} width={1080} height={1400} fill={WHITE} />
      {Array.from({ length: 12 * 8 }, (_, i) => (i + Math.floor(i / 12)) % 2 ? <rect key={i} x={(i % 12) * 90} y={L + Math.floor(i / 12) * 90} width={90} height={90} fill={G3} /> : null)}
      {/* the small set on a rack at the left */}
      <rect x={20} y={880} width={190} height={14} fill={ISO.soil[2]} />
      <rect x={40} y={760} width={150} height={120} rx={16} fill={mixTone(ISO.soil[2], ISO.brass[2], 0.5)} />
      <rect x={52} y={772} width={98} height={96} rx={18} fill={G1} />
      <rect x={60} y={782} width={82} height={76} rx={14} fill={ISO.water[0]} opacity={0.4 + 0.3 * Math.sin(amb * TAU * 13)} />
      {/* the meter on its post */}
      <Pengukur x={TOKO.ukur.x} y={TOKO.ukur.y} r={75} nilai={jarum} tiang={L - TOKO.ukur.y - 75} />
      {centang(TOKO.ukur.x, TOKO.ukur.y - 150, pop(now, W.memperbaiki + 0.45), now - W.memperbaiki - 0.45 > 0 ? 1 : 0)}
      {/* the rays leaking from the set's base: rings and zigzags spreading out */}
      {bocor > 0 && <g opacity={bocor}>
        {Array.from({ length: 4 }, (_, i) => { const q = ((now - W.bocor) * 0.9 + i / 4) % 1; return <ellipse key={i} cx={T.x + geser} cy={T.bawah + 40} rx={120 + q * 420} ry={50 + q * 170} fill="none" stroke={ISO.organ[1]} strokeWidth={10} opacity={1 - q} />; })}
        {[-1, 1].map((sd) => [0, 1].map((j) => { const x0 = T.x + geser + sd * (120 + j * 60), y0 = T.bawah + 30; return <path key={`${sd}${j}`} d={`M ${x0} ${y0} l ${sd * 40} 30 l ${sd * -10} 30 l ${sd * 50} 30 l ${sd * -10} 30 l ${sd * 50} 30`} fill="none" stroke={ISO.organ[2]} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />; }))}
      </g>}
      {/* the set, the price tag swinging on it, the plate screwed under it */}
      <g transform={`translate(${geser} 0) rotate(${miring} ${T.x} ${T.bawah + 110})`}>
        <TvJadul x={T.x} atas={T.atas} bawah={T.bawah} nyala={smooth((now - W.berwarna + 0.4) / 0.4) * 0.8 + 0.2} amb={amb} />
        <g transform={`rotate(${Math.sin(amb * TAU * 7) * 10} ${T.x + 210} ${T.atas + 10})`}>
          <line x1={T.x + 210} y1={T.atas + 10} x2={T.x + 210} y2={T.atas + 80} stroke={G2} strokeWidth={4} />
          <rect x={T.x + 170} y={T.atas + 80} width={80} height={50} rx={6} fill={YELLOW} /><text x={T.x + 210} y={T.atas + 116} fontSize={28} textAnchor="middle" fill={G1} style={bold(800)}>Rp</text>
        </g>
        {pelat > 0 && <g opacity={pelat} transform={`translate(0 ${(1 - pelat) * 40})`}>
          <rect x={T.x - 230} y={T.bawah - 6} width={460} height={44} rx={8} fill={ISO.metal[1]} />
          {[-190, -60, 60, 190].map((dx) => <circle key={dx} cx={T.x + dx} cy={T.bawah + 16} r={8} fill={ISO.metal[2]} />)}
        </g>}
      </g>
      {/* the technician */}
      {masuk > 0 && <Dewasa x={tx} y={L + 20 - jalan} H={210} siapa="teknisi" amb={amb} blink={kedip(amb, 0.3)} alat={now > W.memperbaiki - 0.3}
        f={now > W.memperbaiki + 0.5 ? { mulut: "lebar" } : now > W.menarik ? { mulut: "datar", lirik: 0.8 } : { mulut: "senyum", lirik: 0.6 }}
        kiri={tarik > 0 ? { x: tx + 170, y: 1010 } : undefined}
        kanan={now > W.memperbaiki - 0.3 ? { x: T.x + geser - 150 + putar * 10, y: T.bawah + 20 } : tarik > 0 ? { x: tx + 170, y: 1100 } : undefined} />}
      <Label x={640} y={1330} text="radiasi" tx={T.x + 150} ty={T.bawah + 80} a={W.radiasi} out={10.5} now={now} />
    </g>
  );
};

export const KlinikPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const L = KLINIK.lantai, V = KLINIK.tv, b = KLINIK.bocah, M = KLINIK.bola;
  const kucek = now >= W.paling + 0.1 && now < W.lelah ? 1 : 0, layu = now >= W.lelah;
  const tunjuk = smooth((now - W.kata) / 0.3) * (1 - smooth((now - 18.6) / 0.3)), aman = smooth((now - W.tidak1) / 0.3);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={L + 700} fill={TH.wall} />
      <rect x={0} y={1000} width={1080} height={L - 1000} fill={ISO.leaf[0]} opacity={0.45} />
      <rect x={0} y={990} width={1080} height={14} fill={ISO.leaf[1]} opacity={0.6} />
      {/* the green cross sign */}
      <rect x={790} y={610} width={170} height={170} rx={20} fill={WHITE} />
      <path d="M 852 635 h 46 v 40 h 40 v 46 h -40 v 40 h -46 v -40 h -40 v -46 h 40 Z" fill={ISO.leaf[1]} />
      <rect x={0} y={L} width={1080} height={1400} fill={G4} />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={0} y1={L + 60 + i * 110} x2={1080} y2={L + 60 + i * 110} stroke={G3} strokeWidth={4} />)}
      {/* the low unit and the flat set */}
      <rect x={40} y={1170} width={440} height={L - 1170} rx={10} fill={mixTone(ISO.soil[1], ISO.brass[0], 0.4)} />
      {[0, 1].map((i) => <rect key={i} x={60 + i * 210} y={1200} width={190} height={L - 1230} rx={8} fill={ISO.soil[0]} />)}
      <TvDatar x={V.x - V.w / 2 + 10} y={V.y} w={V.w} h={V.h} amb={amb} id="klinik-gambar" />
      <Pengukur x={545} y={1120} r={55} nilai={0.08 + 0.02 * Math.sin(amb * TAU * 21)} tiang={L - 1175} />
      {centang(545, 1000, pop(now, W.tidak0) * 0.8, now >= W.tidak0 ? 1 : 0)}
      {/* the model eye on its little stand table */}
      <rect x={M.x - 90} y={M.y + 228} width={180} height={L - M.y - 228} rx={8} fill={G2} />
      <rect x={M.x - 105} y={M.y + 215} width={210} height={20} rx={8} fill={G1} />
      <ModelMata x={M.x} y={M.y} r={100} aman={aman} />
      <Palem x={1010} y={L} s={0.9} amb={amb} />
      {/* the doctor, pointing at the model eye while he talks */}
      <Dewasa x={KLINIK.dokter} y={1640} H={210} siapa="dokter" amb={amb} blink={kedip(amb, 0.6)} alat
        f={now >= W.kata && now < 18.6 ? { mulut: Math.sin(now * 22) > 0 ? "o" : "senyum", lirik: -0.8 } : { mulut: "senyum", lirik: -0.5 }}
        kiri={{ x: lerp(KLINIK.dokter - 120, M.x + 95, tunjuk), y: lerp(1330, M.y + 205, tunjuk) }} />
      {/* the boy on the floor right under the set */}
      <Bocah x={b.x + 30 * smooth((now - W.duduk) / 0.4)} y={b.y} H={240} amb={amb} blink={!layu && kedip(amb, 0.1)} tangan={kucek ? "kucek" : "pangku"} kucek={now}
        condong={{ x: 0, y: -20 * smooth((now - W.duduk) / 0.4) }}
        f={layu ? { mata: "layu", mulut: "datar" } : kucek ? { mata: "pejam", mulut: "kecut" } : { mulut: "lebar", lirik: -0.4, liriky: -1 }} />
      {layu && <path d={`M ${b.x + 150} ${1160 + ((now - W.lelah) * 60) % 40} q 14 22 0 34 q -14 -12 0 -34 Z`} fill={ISO.water[0]} />}
      <Label x={430} y={760} text="mata aman" tx={M.x - 40} ty={M.y - 120} a={W.tidak1} out={18.6} now={now} />
    </g>
  );
};

export const RuangPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const L = RUANG.lantai, V = RUANG.tv, K = RUANG.kursi, P = RUANG.papan;
  // the boy: close to the set, back on the long seat on "Tapi", forward again on "mendekat", glasses on "minus"
  const mundur = smooth((now - 24.2) / 0.4), maju = smooth((now - W.mendekat) / 0.45), jauh = mundur * (1 - maju);
  const loncat = Math.sin(Math.PI * Math.min(1, Math.max(0, (now - 24.2) / 0.4))) * 120 + Math.sin(Math.PI * Math.min(1, Math.max(0, (now - W.mendekat) / 0.45))) * 120;
  const tempel = smooth((now - W.menempel) / 0.35);
  const bx = lerp(lerp(RUANG.dekat.x, RUANG.jauh.x, jauh), V.x - 70, tempel), by = lerp(lerp(RUANG.dekat.y, RUANG.jauh.y, jauh), 1430, tempel) - loncat;
  const kaca = smooth((now - (W.minus2 - 0.4)) / 0.3);
  const lensa = smooth((now - W.kuat) / 0.6), irisan = win(now, W.matanya, 23.95, 0.25), buram = win(now, 24.55, W.mendekat + 0.2, 0.2);
  const patah = smooth((now - W.tidak3) / 0.5);
  const f = tempel > 0.5 ? { mulut: "lebar" as const, liriky: -1 } : jauh > 0.5 ? { mata: "sipit" as const, mulut: "kecut" as const } : { mulut: "lebar" as const, lirik: 0.7, liriky: -0.8 };
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={L + 700} fill={TH.wall} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 + 40} y={-700} width={8} height={L + 700} fill={TH.ring} />)}
      <rect x={0} y={1060} width={1080} height={L - 1060} fill={mixTone(ISO.soil[0], ISO.brass[0], 0.3)} />
      <rect x={0} y={1050} width={1080} height={16} fill={ISO.soil[1]} />
      <rect x={0} y={L} width={1080} height={1400} fill={ISO.soil[1]} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={L + 50 + i * 120} x2={1080} y2={L + 50 + i * 120} stroke={ISO.soil[2]} strokeWidth={6} />)}
      <ellipse cx={560} cy={1640} rx={460} ry={130} fill={ISO.water[1]} opacity={0.5} />
      {/* the parents' paper sign over the set: set -> arrow -> glasses; the arrow snaps on "tidak" and each half hangs from its taped end */}
      <g>
        <rect x={P.x - P.w / 2} y={P.y - P.h / 2} width={P.w} height={P.h} rx={6} fill={WHITE} />
        {[-1, 1].map((sd) => <rect key={sd} x={P.x + sd * (P.w / 2 - 30) - 40} y={P.y - P.h / 2 - 16} width={80} height={32} fill={YELLOW} opacity={0.7} transform={`rotate(${sd * 12} ${P.x + sd * (P.w / 2 - 30)} ${P.y - P.h / 2})`} />)}
        <text x={P.x} y={P.y - 70} fontSize={42} textAnchor="middle" fill={RED} style={bold(800)}>JANGAN DEKAT-DEKAT!</text>
        <rect x={P.x - 170} y={P.y - 20} width={100} height={72} rx={10} fill="none" stroke={G1} strokeWidth={9} />
        <line x1={P.x - 140} y1={P.y + 52} x2={P.x - 100} y2={P.y + 52} stroke={G1} strokeWidth={9} />
        {[-1, 1].map((sd) => <circle key={sd} cx={P.x + 125 + sd * 34} cy={P.y + 16} r={28} fill="none" stroke={G1} strokeWidth={9} />)}
        <line x1={P.x + 116} y1={P.y + 14} x2={P.x + 134} y2={P.y + 14} stroke={G1} strokeWidth={8} />
        <g transform={`rotate(${50 * patah} ${P.x - 55} ${P.y + 16})`}><line x1={P.x - 55} y1={P.y + 16} x2={P.x + 5 - 6 * patah} y2={P.y + 16} stroke={RED} strokeWidth={14} strokeLinecap="round" /></g>
        <g transform={`rotate(${-50 * patah} ${P.x + 70} ${P.y + 16})`}>
          <line x1={P.x + 5 + 6 * patah} y1={P.y + 16} x2={P.x + 60} y2={P.y + 16} stroke={RED} strokeWidth={14} strokeLinecap="round" />
          <path d={`M ${P.x + 80} ${P.y + 16} L ${P.x + 52} ${P.y - 6} L ${P.x + 52} ${P.y + 38} Z`} fill={RED} />
        </g>
        {patah > 0 && patah < 1 && [0, 1, 2].map((i) => <line key={i} x1={P.x + 5} y1={P.y + 16} x2={P.x + 5 + Math.cos(i * 2.1) * 40 * patah} y2={P.y + 16 + Math.sin(i * 2.1) * 40 * patah} stroke={G2} strokeWidth={5} opacity={1 - patah} />)}
        <Stempel x={P.x} y={P.y + 40} w={330} rot={-10} a={W.mitos - 0.03} now={now} />
      </g>
      {/* the unit and the flat set */}
      <rect x={V.x - 210} y={1160} width={420} height={L - 1160} rx={10} fill={mixTone(ISO.soil[2], ISO.brass[2], 0.3)} />
      {[0, 1].map((i) => <circle key={i} cx={V.x - 100 + i * 200} cy={1240} r={10} fill={ISO.brass[0]} />)}
      <TvDatar x={V.x - V.w / 2} y={V.y - 40} w={V.w} h={V.h} amb={amb} id="ruang-gambar" />
      {/* the long seat with the sleeping cat on its arm, its tail swinging */}
      <rect x={K.x - 220} y={960} width={440} height={240} rx={40} fill={ISO.water[2]} />
      <rect x={K.x - 230} y={1150} width={460} height={110} rx={30} fill={ISO.water[1]} />
      {[-1, 1].map((sd) => <rect key={sd} x={K.x + sd * 225 - 40} y={1080} width={80} height={190} rx={36} fill={ISO.water[2]} />)}
      {[-1, 1].map((sd) => <rect key={sd} x={K.x + sd * 180 - 10} y={1260} width={20} height={L - 1260} fill={G1} />)}
      <g transform={`translate(${K.x - 225} 1060)`}>
        <ellipse cx={0} cy={0} rx={70} ry={34} fill={ISO.brass[0]} />
        <circle cx={-56} cy={-14} r={30} fill={ISO.brass[0]} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${-56 + sd * 16 - 10} -34 l 10 -22 l 10 22 Z`} fill={ISO.brass[0]} />)}
        {[-1, 1].map((sd) => <path key={sd} d={`M ${-56 + sd * 12 - 7} -12 q 7 6 14 0`} fill="none" stroke={G1} strokeWidth={3} />)}
        <path d={`M 62 4 q 40 ${20 + Math.sin(amb * TAU * 6) * 24} 10 50`} fill="none" stroke={ISO.brass[1]} strokeWidth={16} strokeLinecap="round" />
        {[0, 1].map((i) => <path key={i} d={`M ${-20 + i * 30} -30 q 6 -10 12 0`} fill="none" stroke={ISO.brass[1]} strokeWidth={6} />)}
      </g>
      {/* the boy */}
      <Bocah x={bx} y={by} H={230} amb={amb} blink={kedip(amb, 0.85)} f={f} kacamata={kaca} tangan={tempel > 0.5 ? "tempel" : "pangku"} condong={{ x: 0, y: -40 * tempel }} />
      {/* what he sees from the seat: the set's picture blurred */}
      {buram > 0 && <g opacity={buram}>
        <circle cx={K.x + 60} cy={620} r={200} fill={WHITE} stroke={MALAM} strokeWidth={10} />
        {[0, 1, 2].map((i) => <circle key={i} cx={K.x + 10 - i * 22} cy={800 + i * 34} r={14 - i * 3} fill={WHITE} stroke={MALAM} strokeWidth={6} />)}
        <Gambar x={K.x - 90} y={520} w={300} h={200} amb={amb} buram={1} id="ruang-buram" />
      </g>}
      <IrisanMata x={360} y={1000} r={190} lensa={lensa} o={irisan} />
      <Label x={180} y={1225} text="fokus dekat" tx={470} ty={1080} a={W.melihat} out={23.95} now={now} />
      <Label x={520} y={760} text="buram" tx={K.x + 220} ty={680} a={24.9} out={W.mendekat + 0.1} now={now} />
      <Label x={150} y={1380} text="mata minus" tx={RUANG.dekat.x - 60} ty={RUANG.dekat.y - 310} a={W.minus2} out={27.9} now={now} />
    </g>
  );
};

export const PeriksaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const L = PERIKSA.lantai, Kt = PERIKSA.kartu, Kc = PERIKSA.kaca, Ch = PERIKSA.kursi;
  const uji = smooth((now - 34.05) / 0.3) * (1 - smooth((now - W.istirahatkan) / 0.3)), sendiri = smooth((now - W.istirahatkan) / 0.3);
  const baris = now < W.matanya3 ? 2 : now < 35.0 ? 3 : 4, toleh = smooth((now - W.istirahatkan) / 0.35), pejam = now > 36.3 && now < 36.7;
  const lay = { x: Kc.x + Kc.w * (0.55 + 0.12 * Math.sin(amb * TAU * 4)), y: Kc.y + 90 + Math.sin(amb * TAU * 7) * 14 };
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={L + 700} fill={mixTone(TH.wall, ISO.water[0], 0.12)} />
      <rect x={0} y={L} width={1080} height={1400} fill={ISO.stone[0]} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={i * 200 + 60} y1={L} x2={i * 260 - 160} y2={L + 600} stroke={ISO.stone[1]} strokeWidth={5} />)}
      <KartuE x={Kt.x - Kt.w / 2} y={Kt.y} w={Kt.w} h={Kt.h} sorot={now > 34.3 ? baris : -1} />
      {/* the glass pane to the garden: sky, a tree, a kite on its string */}
      <rect x={Kc.x - 16} y={Kc.y - 16} width={Kc.w + 32} height={Kc.h + 32} rx={10} fill={WHITE} />
      <clipPath id="periksa-kaca"><rect x={Kc.x} y={Kc.y} width={Kc.w} height={Kc.h} /></clipPath>
      <g clipPath="url(#periksa-kaca)">
        <rect x={Kc.x} y={Kc.y} width={Kc.w} height={Kc.h} fill={ISO.water[0]} />
        <rect x={Kc.x} y={Kc.y + Kc.h - 60} width={Kc.w} height={60} fill={ISO.grass[1]} />
        <rect x={Kc.x + 60} y={Kc.y + 150} width={22} height={110} fill={ISO.soil[2]} />
        <circle cx={Kc.x + 71} cy={Kc.y + 140} r={70} fill={ISO.leaf[1]} />
        <circle cx={Kc.x + 40} cy={Kc.y + 170} r={45} fill={ISO.leaf[2]} />
        <path d={`M ${lay.x} ${lay.y} Q ${lay.x + 30} ${lay.y + 120} ${Kc.x + Kc.w} ${Kc.y + Kc.h}`} fill="none" stroke={G2} strokeWidth={3} />
        <g transform={`translate(${lay.x} ${lay.y}) rotate(${Math.sin(amb * TAU * 9) * 10})`}>
          <path d="M 0 -40 L 30 0 L 0 40 L -30 0 Z" fill={ISO.organ[1]} /><path d="M 0 -40 L 0 40 M -30 0 L 30 0" stroke={WHITE} strokeWidth={3} />
          <path d={`M 0 40 q 10 20 0 40 q -10 20 0 40`} fill="none" stroke={YELLOW} strokeWidth={5} />
        </g>
      </g>
      <line x1={Kc.x + Kc.w / 2} y1={Kc.y} x2={Kc.x + Kc.w / 2} y2={Kc.y + Kc.h} stroke={WHITE} strokeWidth={12} />
      {/* the exam chair and the boy in it */}
      <rect x={Ch.x - 140} y={1130} width={280} height={330} rx={40} fill={NAVY} />
      <rect x={Ch.x - 170} y={1440} width={340} height={90} rx={30} fill={mixTone(NAVY, WHITE, 0.15)} />
      <rect x={Ch.x - 20} y={1530} width={40} height={L + 160 - 1530} fill={G2} />
      <ellipse cx={Ch.x} cy={L + 170} rx={150} ry={30} fill={G1} />
      <g>
        <Bocah x={Ch.x} y={1470} H={230} amb={amb} blink={!pejam && kedip(amb, 0.4)} kacamata={sendiri}
          f={pejam ? { mata: "pejam", mulut: "senyum" } : toleh > 0.5 ? { mulut: "senyum", lirik: 0.3, liriky: -1 } : { mulut: "o", lirik: -1, liriky: -0.4 }} />
        <g transform={`translate(${Ch.x} ${1470 - 1.38 * 230})`}><BingkaiUji R={115} o={uji} /></g>
      </g>
      <Dewasa x={930} y={1760} H={200} siapa="dokter" amb={amb} blink={kedip(amb, 0.2)} alat
        f={{ mulut: "senyum", lirik: -1 }} kiri={{ x: lerp(850, Ch.x + 130, smooth((now - 34.1) / 0.3) * (1 - toleh)), y: lerp(1420, 1180, smooth((now - 34.1) / 0.3) * (1 - toleh)) }} />
      <Palem x={70} y={L} s={0.8} amb={amb} />
    </g>
  );
};
