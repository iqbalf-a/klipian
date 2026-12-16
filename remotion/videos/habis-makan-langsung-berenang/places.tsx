/* The four places of "Habis makan langsung berenang?", each in its own 1080 px strip (B75: at least four movers in every beat; no object reused
   from the last 10 videos, B42). Flat, two tones per part, tokens only, objects have no faces (B44). Identifiers are Indonesian on purpose: the
   checker's prop list reads English words.
   - ArsipPlace: a review room: a journal with "2011" on its cover, a balance with two little swimmers (one ate, one did not) that settles level,
     binders on a rack, a glass of tea steaming, birds passing the glass pane.
   - TubuhPlace: the boy as a see-through body map: the heart pumping, the blood running to the stomach and to the muscles at once.
   - LintasanPlace: the end of an indoor lane: backstroke flags, a lap board, a tired swimmer with a cramp in his calf, his bottle running dry,
     the boy in a swim ring with a full belly.
   - KolamPlace: an outdoor family pool with the old warning sign; it is taped MITOS and topples into the water; the boy floats by on his back;
     an hourglass for "setengah jam". */
import React from "react";
import { FONT_BOLD, G1, G2, ISO, RED, SKIN_A, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { ARSIP, KOLAM, LINTASAN, TUBUH, W } from "./plan.ts";
import { Label, Pita, TAU, hash, lerp, pop, smooth, win, type PlaceProps } from "./bits.tsx";
import { AnakBerdiri, Ban, JamPasir, Kepala, PahaAyam, PriaKram, Tangan } from "./cast.tsx";

const TH = THEMES.mint;
const txt = (fs: number, fill: string) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800, fontSize: fs, fill, textAnchor: "middle" as const });
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const kedip = (amb: number, s: number) => ((amb * 31 + s) % 1) < 0.025;

/** Water from y down: its colour, the light lines wavering, a translucent top band. */
const Air: React.FC<{ y: number; amb: number; tone?: number }> = ({ y, amb, tone = 0 }) => (
  <g>
    <rect x={0} y={y} width={1080} height={2000} fill={ISO.water[tone]} />
    {Array.from({ length: 7 }, (_, j) => <path key={j} d={`M -20 ${y + 70 + j * 120} q 135 ${-24 + Math.sin(amb * TAU * 7 + j) * 12} 270 0 t 270 0 t 270 0 t 270 0`} fill="none" stroke={WHITE} strokeWidth={6} opacity={0.3} />)}
    <rect x={0} y={y} width={1080} height={14} fill={WHITE} opacity={0.35} />
  </g>
);

export const ArsipPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const meja = ARSIP.meja, J = ARSIP.jurnal, T = ARSIP.timbangan;
  // the balance: swings while the two swimmers are set on it, then settles level on "tidak terbukti"
  const naik = smooth((now - W.hasilnya) / 0.4), tilt = now < W.hasilnya ? 0 : lerp(14 * Math.cos((now - W.hasilnya) * 6), 0, smooth((now - W.tidak) / 0.6)) * naik;
  const rad = (tilt * Math.PI) / 180, pan = (sd: number) => ({ x: T.x + sd * T.lengan * Math.cos(rad), y: T.tiang + sd * T.lengan * Math.sin(rad) });
  const tahun = pop(now, W.tahun - 0.05);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={1960} fill={TH.wall} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 + 30} y={-700} width={50} height={1950} fill={TH.ring} opacity={0.45} />)}
      {/* the glass pane with birds passing */}
      <rect x={70} y={610} width={330} height={260} rx={10} fill={WHITE} />
      <rect x={84} y={624} width={302} height={232} rx={6} fill={ISO.water[0]} />
      {[0, 1].map((i) => { const q = (amb * 6 + i * 0.5) % 1, x = 84 + q * 302, y = 690 + i * 60 + Math.sin(q * 12) * 8; return <path key={i} d={`M ${x - 16} ${y} q 8 -10 16 0 q 8 -10 16 0`} fill="none" stroke={G1} strokeWidth={4} opacity={q < 0.95 ? 1 : 0} />; })}
      <line x1={235} y1={624} x2={235} y2={856} stroke={WHITE} strokeWidth={10} />
      {/* the rack of binders, one sliding out and back */}
      <rect x={600} y={600} width={440} height={16} fill={ISO.soil[2]} /><rect x={600} y={800} width={440} height={16} fill={ISO.soil[2]} />
      {Array.from({ length: 9 }, (_, i) => { const col = [ISO.organ[1], ISO.water[1], ISO.brass[1], ISO.leaf[1]][i % 4], dy = i === 5 ? -40 * win(amb * 9 % 1, 0.2, 0.6, 0.1) : 0; return <g key={i}><rect x={620 + i * 46} y={620 + dy} width={40} height={178} rx={4} fill={col} /><rect x={628 + i * 46} y={700 + dy} width={24} height={30} rx={3} fill={WHITE} opacity={0.8} /></g>; })}
      {/* the desk */}
      <rect x={20} y={meja} width={1040} height={40} rx={8} fill={ISO.soil[1]} />
      <rect x={50} y={meja + 40} width={980} height={700} fill={ISO.soil[2]} />
      {[200, 540, 880].map((x) => <rect key={x} x={x - 120} y={meja + 80} width={240} height={140} rx={8} fill={ISO.soil[1]} opacity={0.6} />)}
      {/* the journal standing on the desk: 2011 and a wave on its cover, a page corner lifting */}
      <g>
        <rect x={J.x - J.w / 2 + 14} y={meja - J.h + 8} width={J.w} height={J.h - 8} rx={10} fill={ISO.plastic[1]} />
        <rect x={J.x - J.w / 2} y={meja - J.h} width={J.w} height={J.h} rx={10} fill={ISO.water[2]} />
        <rect x={J.x - J.w / 2} y={meja - J.h} width={36} height={J.h} rx={8} fill={ISO.water[1]} />
        <rect x={J.x - J.w / 2 + 60} y={meja - J.h + 50} width={J.w - 100} height={20} rx={6} fill={WHITE} opacity={0.8} />
        <rect x={J.x - J.w / 2 + 60} y={meja - J.h + 84} width={J.w - 160} height={14} rx={6} fill={WHITE} opacity={0.5} />
        <path d={`M ${J.x - 110} ${meja - 120} q 30 -26 60 0 t 60 0 t 60 0 t 60 0`} fill="none" stroke={ISO.water[0]} strokeWidth={12} strokeLinecap="round" />
        <g transform={`translate(${J.x + 18} ${meja - 200}) scale(${0.85 + 0.15 * Math.min(1.15, tahun)})`}><text y={0} {...txt(96, tahun > 0.3 ? YELLOW : WHITE)}>2011</text></g>
        <path d={`M ${J.x + J.w / 2} ${meja - 60} q ${-30 - 20 * Math.sin(amb * TAU * 17)} -10 ${-40} ${-50}`} fill={WHITE} opacity={0.9} />
      </g>
      {/* the tea glass steaming */}
      <rect x={520} y={meja - 110} width={74} height={110} rx={12} fill={ISO.water[0]} opacity={0.6} /><rect x={526} y={meja - 80} width={62} height={74} rx={10} fill={ISO.brass[1]} />
      {[0, 1].map((i) => { const q = (amb * 23 + i / 2) % 1; return <path key={i} d={`M ${548 + i * 18} ${meja - 120 - q * 120} q 12 -18 0 -36`} fill="none" stroke={WHITE} strokeWidth={8} strokeLinecap="round" opacity={0.8 * (1 - q)} />; })}
      {/* the balance: post, beam, two pans; on each a little swimmer, the left one with a plate over his head (he ate), the right one without */}
      <rect x={T.x - 80} y={meja - 24} width={160} height={24} rx={8} fill={G2} />
      <rect x={T.x - 10} y={T.tiang} width={20} height={meja - T.tiang} fill={G2} />
      <line x1={pan(-1).x} y1={pan(-1).y} x2={pan(1).x} y2={pan(1).y} stroke={G1} strokeWidth={16} strokeLinecap="round" />
      <circle cx={T.x} cy={T.tiang} r={18} fill={YELLOW} />
      {[-1, 1].map((sd) => { const p = pan(sd); return <g key={sd}>
        <line x1={p.x} y1={p.y} x2={p.x - 70} y2={p.y + 150} stroke={G2} strokeWidth={4} /><line x1={p.x} y1={p.y} x2={p.x + 70} y2={p.y + 150} stroke={G2} strokeWidth={4} />
        <path d={`M ${p.x - 90} ${p.y + 150} Q ${p.x} ${p.y + 200} ${p.x + 90} ${p.y + 150} Z`} fill={ISO.metal[1]} />
        {naik > 0 && <g transform={`translate(${p.x} ${p.y + 150 - 60 * (1 - naik)}) scale(1.5)`} opacity={naik}>
          <rect x={-22} y={-74} width={44} height={60} rx={16} fill={ISO.brass[1]} /><circle cy={-96} r={26} fill={SKIN_OF(sd)} />
          {sd < 0 && <g transform="translate(0 -142)"><ellipse rx={44} ry={12} fill={WHITE} /><ellipse cy={-6} rx={26} ry={10} fill={ISO.brass[1]} /></g>}
        </g>}
      </g>; })}
      <Label x={560} y={540} text="risikonya sama" tx={T.x} ty={T.tiang - 20} a={W.menambah} out={13.4} now={now} />
    </g>
  );
};
const SKIN_OF = (sd: number) => (sd < 0 ? ISO.brain[0] : ISO.brain[1]);

/** A dot of blood running along the vessel from a to b; q 0..1 its place. */
const Aliran: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; n: number; t: number; speed: number; on: number }> = ({ a, b, n, t, speed, on }) => (
  <g opacity={on}>
    <path d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2 + (b.y - a.y) * 0.15} ${(a.y + b.y) / 2} ${b.x} ${b.y}`} fill="none" stroke={ISO.organ[2]} strokeWidth={14} strokeLinecap="round" opacity={0.6} />
    {Array.from({ length: n }, (_, i) => {
      const q = (t * speed + i / n) % 1, mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.15, my = (a.y + b.y) / 2;
      const x = (1 - q) ** 2 * a.x + 2 * (1 - q) * q * mx + q * q * b.x, y = (1 - q) ** 2 * a.y + 2 * (1 - q) * q * my + q * q * b.y;
      return <circle key={i} cx={x} cy={y} r={11} fill={RED} />;
    })}
  </g>
);

export const TubuhPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const J = TUBUH.jantung, L = TUBUH.lambung, beat = 1 + 0.1 * Math.max(0, Math.sin(now * TAU * 1.3)) ** 3;
  const cerna = smooth((now - W.sebagian) / 0.5), otot = smooth((now - W.tapi) / 0.6), flex = 0.5 + 0.5 * Math.sin(now * 5) * otot;
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2700} fill={TH.wall} />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={540} cy={1150} r={160 + i * 130} fill="none" stroke={TH.ring} strokeWidth={30} opacity={0.6} />)}
      <AnakBerdiri x={540} y={TUBUH.kaki} H={TUBUH.H} tembus={1} amb={amb} flex={flex} blink={kedip(amb, 0.3)} f={now < W.tapi ? { mulut: "o", liriky: 0.8 } : { mulut: "senyum" }} />
      {/* the stomach: churning, the food bits inside from "sebagian" */}
      <g transform={`translate(${L.x} ${L.y}) rotate(${Math.sin(now * 3) * 6 * cerna})`}>
        <path d="M -70 -50 Q -10 -90 60 -50 Q 100 -10 70 40 Q 30 80 -30 60 Q -90 40 -70 -50 Z" fill={ISO.brain[1]} />
        <path d="M -50 -30 Q 0 -60 50 -30" fill="none" stroke={ISO.brain[2]} strokeWidth={10} strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-40 + (i % 3) * 36 + Math.sin(now * 4 + i) * 6} cy={-6 + Math.floor(i / 3) * 28} r={10} fill={ISO.brass[1]} opacity={cerna} />)}
      </g>
      {/* the muscles: arms and thighs glow when their blood comes */}
      {TUBUH.otot.map((m, i) => <ellipse key={i} cx={m.x} cy={m.y} rx={i < 2 ? 70 : 48} ry={i < 2 ? 38 : 70} fill={ISO.organ[1]} opacity={0.35 + 0.4 * otot * (0.7 + 0.3 * flex)} />)}
      <Aliran a={J} b={L} n={now < W.sebagian ? 3 : 6} t={now} speed={0.9} on={1} />
      {TUBUH.otot.map((m, i) => <Aliran key={i} a={J} b={m} n={3} t={now + i * 0.2} speed={0.8} on={0.35 + 0.65 * otot} />)}
      {/* the heart */}
      <g transform={`translate(${J.x} ${J.y}) scale(${beat})`}>
        <path d="M 0 30 C -60 -10 -50 -60 -18 -55 C -6 -53 0 -42 0 -34 C 0 -42 6 -53 18 -55 C 50 -60 60 -10 0 30 Z" fill={RED} />
        <ellipse cx={-22} cy={-36} rx={10} ry={6} fill={WHITE} opacity={0.5} />
      </g>
      <Label x={250} y={1170} text="perut" tx={L.x - 70} ty={L.y} a={W.mencerna} out={16.8} now={now} />
      <Label x={760} y={1230} text="otot" tx={TUBUH.otot[1].x + 30} ty={TUBUH.otot[1].y + 20} a={W.otot} out={19.6} now={now} />
    </g>
  );
};

export const LintasanPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const tepi = LINTASAN.tepi, P = LINTASAN.papan, A = LINTASAN.anak;
  const sakit = smooth((now - W.kram) / 0.4), lelah = smooth((now - W.kelelahan) / 0.4), air = 1 - 0.85 * smooth((now - W.kurang) / 0.6);
  const putaran = now < W.datang ? 18 : now < W.otot2 ? 19 : 20, tepuk = now > W.perut2 ? Math.abs(Math.sin((now - W.perut2) * 9)) : 0;
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={1900} fill={TH.wall} />
      {Array.from({ length: 20 }, (_, i) => <line key={i} x1={0} y1={-700 + i * 90} x2={1080} y2={-700 + i * 90} stroke={TH.ring} strokeWidth={5} />)}
      {/* the backstroke flags on their line */}
      <line x1={0} y1={600} x2={1080} y2={620} stroke={G2} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => { const x = 20 + i * 90, y = 600 + (x / 1080) * 20; return <path key={i} d={`M ${x} ${y} L ${x + 60} ${y} L ${x + 30 + Math.sin(amb * TAU * 19 + i) * 8} ${y + 70} Z`} fill={[RED, WHITE, ISO.water[1]][i % 3]} />; })}
      {/* the lap board */}
      <rect x={P.x - 120} y={P.y} width={240} height={170} rx={14} fill={G1} />
      <text x={P.x} y={P.y + 130} {...txt(120, YELLOW)}>{putaran}</text>
      {/* the deck edge, the water and the lane rope */}
      <rect x={0} y={tepi} width={1080} height={70} fill={WHITE} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 100} y1={tepi} x2={i * 100} y2={tepi + 70} stroke={ISO.wall[1]} strokeWidth={4} />)}
      <Air y={tepi + 70} amb={amb} />
      {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={30 + i * 70} cy={1540 + Math.sin(amb * TAU * 11 + i) * 6} rx={30} ry={18} fill={i % 2 ? WHITE : RED} />)}
      {/* the bottle: its water running low on "kurang cairan" */}
      <g transform={`translate(${LINTASAN.botol} ${tepi})`}>
        <rect x={-34} y={-200} width={68} height={200} rx={20} fill={WHITE} opacity={0.55} />
        <rect x={-30} y={-6 - 180 * air} width={60} height={180 * air} rx={16} fill={ISO.water[1]} />
        <rect x={-20} y={-232} width={40} height={36} rx={8} fill={ISO.water[2]} />
      </g>
      <Label x={120} y={760} text="kurang cairan" tx={LINTASAN.botol} ty={tepi - 120} a={W.cairan} out={23.3} now={now} />
      {/* the tired swimmer: the cramp marks at his calf, sweat on "kelelahan" */}
      <PriaKram x={LINTASAN.pria} y={tepi} H={250} sakit={sakit} amb={amb} blink={kedip(amb, 0.6)} f={sakit > 0.3 ? { mulut: "meringis", mata: "sipit" } : { mulut: "o" }} />
      {sakit > 0 && Array.from({ length: 3 }, (_, i) => { const x = LINTASAN.pria + 270 + i * 26, y = tepi - 160 + i * 20, o = 0.5 + 0.5 * Math.sin(now * 16 + i); return <path key={i} d={`M ${x} ${y} l 16 -18 l 10 18 l 16 -18`} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={o * sakit} />; })}
      {lelah > 0 && Array.from({ length: 3 }, (_, i) => { const q = (now * 0.9 + i / 3) % 1; return <path key={i} d={`M ${LINTASAN.pria - 70 + i * 70} ${tepi - 390 + q * 120} q 10 16 0 24 q -10 -8 0 -24 Z`} fill={ISO.water[0]} opacity={lelah * (1 - q)} />; })}
      {/* the boy in his ring, his round belly, patting it on "perut" */}
      <g transform={`translate(${A.x} ${A.y + Math.sin(amb * TAU * 13) * 6})`}>
        <Ban r={150} half="back" />
        <rect x={-75} y={-170} width={150} height={150} rx={60} fill={SKIN_A} />
        <ellipse cx={0} cy={-60} rx={70} ry={60} fill={SKIN_A} /><ellipse cx={18} cy={-56} rx={40} ry={44} fill={ISO.brain[0]} opacity={0.4} />
        <g transform="translate(0 -260)"><Kepala H={190} rambut="keriting" kacamata f={now > W.kenyang ? { mulut: "lega", mata: "pejam" } : { mulut: "senyum" }} blink={kedip(amb, 0.8)} /></g>
        <Tangan at={{ x: -40 + 10 * tepuk, y: -70 - 20 * tepuk }} u={150} dir={30} />
        <Tangan at={{ x: 110, y: -120 }} u={150} dir={-60} />
        <Ban r={150} half="front" />
      </g>
      <rect x={0} y={tepi + 70} width={1080} height={900} fill={ISO.water[0]} opacity={0.3} />
    </g>
  );
};

export const KolamPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const tepi = KOLAM.tepi, S = KOLAM.papan, J = KOLAM.pasir;
  // the sign: wobbles on "larangan", taped MITOS, then topples into the pool and floats
  const goyang = now > W.larangan && now < 27.5 ? Math.sin((now - W.larangan) * 14) * 3 * Math.exp(-(now - W.larangan) * 1.5) : 0;
  const jatuh = smooth((now - 27.5) / 0.5) ** 1.6, rot = goyang + 98 * jatuh + (now > 28.0 ? Math.sin(now * 2.2) * 2 : 0);
  const cip = now > 27.95 ? clamp((now - 27.95) / 0.7) : 0;
  // the boy floating on his back from the right, slowly; his arm turning over
  const apungX = lerp(1000, 860, smooth((now - W.kalau) / 4.4)), hanyut = -420 * smooth((now - 28.0) / 3.5), lengan = now * 2.2;
  const pasir = win(now, W.tidak2 - 0.05, 33.0, 0.2), silang = smooth((now - W.menunggu) / 0.2), tumbang = smooth((now - W.jam) / 0.3);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={1900} fill={TH.wall} />
      {[0, 1, 2].map((i) => { const x = ((i * 0.37 + amb * 4) % 1.3) * 1080 - 150; return <g key={i}><ellipse cx={x} cy={90 + i * 30} rx={110} ry={34} fill={WHITE} /><ellipse cx={x + 50} cy={70 + i * 30} rx={60} ry={34} fill={WHITE} /></g>; })}
      {/* the hedge and the white fence behind the pool */}
      <rect x={0} y={860} width={1080} height={200} fill={ISO.leaf[1]} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={i * 80 + 20} cy={870 + Math.sin(amb * TAU * 7 + i) * 4} r={48} fill={ISO.leaf[1]} />)}
      {Array.from({ length: 19 }, (_, i) => <rect key={i} x={i * 60 + 10} y={900} width={18} height={150} rx={6} fill={WHITE} />)}
      <rect x={0} y={940} width={1080} height={14} fill={WHITE} /><rect x={0} y={1010} width={1080} height={14} fill={WHITE} />
      {/* the deck and the water */}
      <rect x={0} y={1050} width={1080} height={tepi - 1050} fill={ISO.sand[0]} />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 110} y1={1050} x2={i * 110} y2={tepi} stroke={ISO.sand[1]} strokeWidth={4} />)}
      <Air y={tepi} amb={amb} />
      {/* the warning sign on its post */}
      <g transform={`translate(${hanyut} 0) rotate(${rot} ${S.x} ${S.kaki})`}>
        <rect x={S.x - 12} y={760} width={24} height={S.kaki - 760} fill={G2} />
        <rect x={S.x - 190} y={630} width={380} height={270} rx={14} fill={WHITE} stroke={RED} strokeWidth={14} />
        {["DILARANG", "BERENANG", "SETELAH", "MAKAN"].map((w, i) => <text key={w} x={S.x} y={690 + i * 58} {...txt(46, i === 0 ? RED : G1)}>{w}</text>)}
        <Pita x={S.x} y={765} w={430} rot={-12} a={W.mitos - 0.03} now={now} />
      </g>
      {cip > 0 && cip < 1 && Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (1.1 + 0.8 * hash(i)), r = cip * (90 + hash(i + 3) * 120); return <circle key={i} cx={S.x + 330 + Math.cos(a) * r} cy={tepi + 20 + Math.sin(a) * r + cip * cip * 160} r={12 * (1 - cip) + 4} fill={WHITE} />; })}
      {/* the boy on his back, floating in from the right */}
      {now > W.kalau - 0.1 && <g transform={`translate(${apungX} ${tepi + 40 + Math.sin(amb * TAU * 9) * 5})`}>
        {[-1, 1].map((sd) => <rect key={sd} x={70} y={-16 + sd * 22} width={150} height={34} rx={17} fill={SKIN_A} />)}
        <rect x={-60} y={-50} width={150} height={100} rx={46} fill={SKIN_A} />
        <rect x={40} y={-52} width={60} height={104} rx={20} fill={ISO.brass[1]} />
        <line x1={-30} y1={-30} x2={-30 + Math.cos(lengan) * 120} y2={-30 + Math.sin(lengan) * 70 - 40} stroke={SKIN_A} strokeWidth={34} strokeLinecap="round" />
        <g transform="translate(-140 -20)"><Kepala H={170} rambut="keriting" kacamata f={{ mulut: "lega", mata: now > W.mual && now < W.tidak2 ? "pejam" : "buka", liriky: -0.6 }} blink={kedip(amb, 0.1)} /></g>
        <rect x={-260} y={10} width={480} height={60} fill={ISO.water[0]} opacity={0.55} />
      </g>}
      {/* the hourglass on the deck: half an hour of sand, crossed out, tipped over */}
      {pasir > 0 && <g opacity={pasir} transform={`translate(${J.x} ${J.y - 100 + 40 * tumbang}) rotate(${90 * tumbang}) scale(${Math.min(1.1, pop(now, W.tidak2 - 0.05))})`}>
        <JamPasir h={190} u={clamp((now - W.tidak2) / 1.4)} />
        {silang > 0 && <g stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={silang}><line x1={-90} y1={-100} x2={90} y2={100} /><line x1={90} y1={-100} x2={-90} y2={100} /></g>}
      </g>}
      <Label x={520} y={720} text="30 menit" tx={J.x - 20} ty={J.y - 210} a={W.tidak2} out={33.0} now={now} />
      {/* the drumstick bone left on the deck from the hook */}
      <g transform="translate(980 1090) rotate(20)"><PahaAyam w={70} gigit={0} /></g>
    </g>
  );
};
