/* The four places of "Nek Romlah menepuk tangan" (B75), side by side in one world, each 1080 px wide (local px; the camera of plan.ts moves over them):
   1. the dusty field: Bima flies his kite all day, the sun crosses, a gust throws dust in his face;
   2. the veranda: Nek Romlah in her rattan rocking chair taps Bima's hand away from his eye, sleeps through the afternoon while he rubs, wakes to his red
      eyes; the next day his little brother rubs his eye and Bima taps first;
   3. the side yard with the clay hand-washing jar: Bima washes his hands, Nek Romlah lays the cold wet cloth on his eyes;
   4. the lens into the lining of the eyelid: the fingertip rubs, the cells burst histamine, the nerves itch, the vessels redden, the dirty fingertip drops
      germs.
   People are built on their skeleton (B129, cast.tsx): every hand target below is a point the arm can reach, the elbows out or back, the knees forward.
   People and things rest on what holds them (B127): the sitter's hips on the seat, the floor-sitters' crossed legs on the floor, the standing feet on the
   floor line; nobody stands in a thing. Flat, two tones per part, no outlines, tokens only. */
import React from "react";
import { COFFEE, COFFEE_LIGHT, G2, G4, HOT2, ISO, LAB, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { FLOOR_Y, LAP, PAD, S, SEAT_H, SLAPS, TERAS, W, at, redAt, sunAt } from "./plan.ts";
import { DustPuff, Slap, TAU, Tag, Zzz, hash, lerp, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { ADIK, BIMA, Depan, Duduk, ROMLAH, Samping, titik, type Hand, type Wajah } from "./cast.tsx";

const TB = titik(BIMA), TR = titik(ROMLAH), TA = titik(ADIK);
import { Capung, Gawang, Jari, KainBasah, Kentongan, Kucing, KursiGoyang, Kuman, Layangan, Padasan, Percik, Pisang, RumpunBambu, Tampah, TiangListrik } from "./props.tsx";

const PEACH = THEMES.peach, SKY = THEMES.sky;
/** Talking: the mouth opens and closes on the voice's syllables while a quoted line is spoken. */
const talk = (now: number, a: number, b: number) => (now >= a && now <= b ? 0.25 + 0.75 * Math.abs(Math.sin((now - a) * 11)) : 0);
const mix = (a: Hand, b: Hand, u: number): Hand => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) });

/* ---------- 1. the dusty field ---------- */
export const LapanganPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const g = LAP.ground, sun = sunAt(now);
  const sx = lerp(140, 940, sun), sy = 760 - 600 * Math.sin(sun * Math.PI);
  const gust = ramp(now, W.berdebu - 0.1, 0.4);
  const tug = now > W.main && now < W.berdebu ? 14 * Math.sin((now - W.main) * 7) : 0;
  const kx = 700 + 40 * Math.sin(now * 1.3) - 60 * gust, ky = 360 + 24 * Math.sin(now * 1.7) + 40 * gust;
  const rub = win(now, 18.75, 19.6, 0.15);
  const up: Hand = { x: LAP.bima + TB.sampingShoulder.x + 0.7 * TB.arm, y: g + TB.sampingShoulder.y - 0.55 * TB.arm + tug };
  const near: Hand = rub > 0 ? mix(up, { x: LAP.bima + TB.sampingEye.x - 0.1 * TB.H, y: g + TB.sampingEye.y + 0.25 * TB.H }, rub) : up;
  const far: Hand = { x: up.x - 0.15 * TB.H, y: up.y + 0.2 * TB.H };
  const face: Wajah = now < W.berdebu ? { mulut: "senyum", mata: "senang", tilt: -6 } : { mulut: "datar", mata: rub > 0.3 ? "pejam" : "sipit", alis: -0.5, tilt: 4 };
  return (
    <g>
      {/* the sky, the sun crossing on "seharian", the far rooftops behind a hedge */}
      <rect x={0} y={-700} width={1080} height={g + 700} fill={SKY.wall} />
      <rect x={0} y={g - 420} width={1080} height={420} fill={SKY.spotInner} opacity={0.5} />
      <circle cx={sx} cy={sy} r={120} fill={ISO.sun[0]} opacity={0.35} />
      <circle cx={sx} cy={sy} r={72} fill={ISO.sun[1]} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${60 + i * 190} ${g - 130 - (i % 2) * 30})`}>
          <rect x={0} y={0} width={150} height={130} fill={i % 2 ? ISO.wall[0] : PEACH.wall} />
          <path d="M -20 0 L 75 -70 L 170 0 Z" fill={i % 3 ? COFFEE_LIGHT : COFFEE} />
        </g>
      ))}
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={i * 100} cy={g - 20} r={70 + (i % 3) * 14} fill={i % 2 ? ISO.leaf[1] : ISO.leaf[2]} />)}
      <g transform={`translate(90 ${g})`}><RumpunBambu amb={amb} /></g>
      <g transform={`translate(1000 ${g + 10})`}><TiangListrik /></g>
      {[0, 1].map((i) => <path key={i} d={`M 910 ${g - 890 + i * 4} Q 500 ${g - 760 + i * 30} 0 ${g - 860 + i * 10}`} fill="none" stroke={G2} strokeWidth={4} />)}
      {/* the field: dusty ground, bare patches, grass tufts swaying, the bamboo goal */}
      <rect x={0} y={g} width={1080} height={1500} fill={ISO.sand[0]} />
      {[[200, 1420, 260], [700, 1520, 320], [420, 1700, 240], [900, 1380, 180]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.18} fill={ISO.soil[1]} opacity={0.6} />)}
      {Array.from({ length: 14 }, (_, i) => {
        const x = hash(i + 3) * 1080, y = g + 30 + hash(i + 11) * 520, sw = 8 * Math.sin(amb * TAU * 13 + i) - 18 * gust;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}>{[-1, 0, 1].map((k) => <path key={k} d={`M ${k * 8} 0 Q ${k * 14} -24 ${k * 22} -40`} fill="none" stroke={ISO.grass[1 + (i % 2)]} strokeWidth={6} strokeLinecap="round" />)}</g>;
      })}
      <g transform={`translate(640 ${g + 40})`}><Gawang w={300} h={260} /></g>
      {/* the kites: Bima's above, a far one drifting; the string sags from his hands */}
      <g transform={`translate(250 ${230 + 20 * Math.sin(now * 0.9)})`}><Layangan s={0.35} rot={-10 + 8 * Math.sin(now * 1.4)} now={now} /></g>
      <path d={`M ${near.x + 30} ${near.y - 30} Q ${(near.x + kx) / 2 + 60} ${(near.y + ky) / 2 + 90} ${kx} ${ky + 10}`} fill="none" stroke={WHITE} strokeWidth={3} />
      <g transform={`translate(${kx} ${ky})`}><Layangan s={0.95} rot={8 * Math.sin(now * 1.1) - 14 * gust} now={now} /></g>
      {/* Bima: side-on, both hands up on the string, tugging; the gust hits him on "berdebu", he squints and rubs one eye */}
      <Samping o={{ ...BIMA, dusty: ramp(now, W.berdebu, 0.8) }} x={LAP.bima} y={g} d={1} f={face} dekat={near} jauh={far} amb={amb} seed={4} lean={gust * 6} id="bimaLap" />
      {/* the gust: dust rolling in from the right over the field and into his face */}
      {Array.from({ length: 7 }, (_, i) => <DustPuff key={i} x={1000 - i * 110} y={g - 40 - (i % 3) * 120} at={W.berdebu - 0.2 + i * 0.09} now={now} dur={1.4} s={1.6} />)}
      {gust > 0 && now < 19.6 && Array.from({ length: 10 }, (_, i) => <rect key={i} x={((1100 - (now - W.berdebu) * 900 - hash(i) * 600) % 1300)} y={g - 520 + hash(i + 7) * 500} width={160 + hash(i + 2) * 160} height={6} rx={3} fill={ISO.sand[1]} opacity={0.7} />)}
    </g>
  );
};

/* ---------- 2. the veranda ---------- */
/** Bima's near hand in the veranda shots, between hanging (0) and his eye (1): it falls after the hook's tap, points at his eye on "Cuma gatal", and rises
 *  three times in aturan, each rise cut off by a tap. */
const RISES: [number, number][] = [[W.naik, W.plak], [12.9, SLAPS[1]], [13.78, SLAPS[2]]];
const TAP_U = 0.3;                                                                  // she catches his hand low, before it reaches the face
const riseAt = (t: number) => {
  for (const [a, tap] of RISES) {
    if (t >= a && t < tap) return TAP_U * smooth((t - a) / (tap - a - 0.06));
    if (t >= tap && t < tap + 0.3) return TAP_U * (1 - smooth((t - tap) / 0.25));
  }
  return (t < 3.4 ? TAP_U * (1 - smooth((t - 2.95) / 0.45)) : 0) + 0.45 * win(t, 7.0, 8.3, 0.25);
};
const B_REST: Hand = { x: TERAS.bima - TB.sampingRest.x, y: FLOOR_Y + TB.sampingRest.y }, B_EYE: Hand = { x: TERAS.bima - TB.sampingEye.x, y: FLOOR_Y + TB.sampingEye.y };
/** Nek Romlah's reach for a tap: 0 her hand on her lap, 1 on the back of Bima's hand. */
const reachAt = (t: number) => {
  if (t < 3.5) return 1 - smooth((t - 2.95) / 0.5);
  const s = SLAPS.slice(0, 3).find((x) => t > x - 0.3 && t < x + 0.5);
  return s === undefined ? 0 : smooth((t - (s - 0.24)) / 0.24) * (1 - smooth((t - (s + 0.14)) / 0.3));
};
/** The rubs of the kucek beat: both fists on his eyes, turning. */
const RUB_WIN: [number, number][] = [[24.5, 26.4], [27.25, 29.4], [30.25, 31.6]];

export const TerasPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const besok = now > 59.7;                                                          // the next day
  const asleep = !besok && now > 19.4 && now < W.bangun;
  const rock = (asleep ? 1 : 1.6) * Math.sin(amb * TAU * (asleep ? 9 : 14));
  // Nek Romlah: taps, sleeps, wakes, asks; laughs the next day
  const u = riseAt(now), bHand = mix(B_REST, B_EYE, u);
  const reach = reachAt(now);
  const lap: Hand = { x: TERAS.kursi + TR.dudukLap.x, y: FLOOR_Y - SEAT_H + TR.dudukLap.y };
  const nSh: Hand = { x: TERAS.kursi + TR.dudukShoulder.x, y: FLOOR_Y - SEAT_H + TR.dudukShoulder.y };
  const ask = win(now, W.lho - 0.3, W.quoteEnd2 + 0.2, 0.25);
  const nHand: Hand | undefined = reach > 0 ? mix(lap, { x: bHand.x - TR.hand - 4, y: bHand.y - 8 }, reach)
    : ask > 0 ? mix(lap, { x: nSh.x + 0.8 * TR.arm, y: nSh.y - 0.15 * TR.arm }, ask) : besok && now > W.kali ? { x: lap.x + 10, y: lap.y - 0.4 * TR.H + 20 * Math.sin(now * 12) } : undefined;
  const nLean = -12 + 26 * reach + 14 * ask + (asleep ? -2 : 0);
  const nFace: Wajah = asleep ? { mata: "pejam", mulut: "ngorok", buka: 0.5 + 0.5 * Math.sin(now * 2.2) }
    : besok ? (now > W.kali ? { mulut: "tawa", mata: "senang", lirik: 1 } : { mulut: "senyum", lirik: 1 })
    : now > W.bangun && now < W.bangun + 0.6 ? { mata: "kaget", mulut: "o", alis: 0.8 }
    : now > W.bangun ? { mulut: ask > 0 ? "bicara" : "datar", buka: talk(now, W.lho, W.quoteEnd2), alis: 0.7, lirik: 1 }
    : now > W.cuma - 0.1 && now < 9.6 ? { mulut: "datar", alis: 0.9, lirik: 1, tilt: now > 8.4 ? 6 * Math.sin((now - 8.4) * 12) : 0 }
    : { mulut: now > 14.3 ? "senyum" : "datar", alis: 0.4, lirik: 1 };
  const nod = asleep ? 16 + 3 * Math.sin(now * 1.1) : besok && now > W.kali ? 5 * Math.sin(now * 14) : 0;
  // Bima: side-on in the first beats, walks in dusty after the field, then straight on (kucek, merah); the next day he sits on the floor by his brother
  const tapped = SLAPS.slice(0, 3).some((x) => now > x && now < x + 0.4);
  const bFace: Wajah = tapped ? { mata: "kaget", mulut: "o", lirik: -1 }
    : now > W.cuma - 0.1 && now < W.quoteEnd + 0.2 ? { mulut: "bicara", buka: talk(now, W.cuma, W.quoteEnd), alis: -0.6, lirik: -1 }
    : u > 0.4 ? { mulut: "datar", mata: "sipit", alis: -0.3 } : { mulut: now > 5.6 || now < 3.6 ? "cemberut" : "datar", alis: -0.5, lirik: -1 };
  const walkX = at([[W.pulangnya, 1150], [21.0, TERAS.bimaFront]], now);
  const front = now >= S.kucek && !besok;
  const rubOn = RUB_WIN.reduce((a, [p, q]) => Math.max(a, win(now, p, q, 0.22)), 0);
  const red = redAt(now);
  // the wrist out and under the eye, so the fist (which runs on past the wrist) lies on the eye
  const eye = (sd: -1 | 1): Hand => ({ x: TERAS.bimaFront + TB.depanEye(sd).x + sd * 0.3 * TB.H + sd * 8 * Math.cos(now * 14) * rubOn, y: FLOOR_Y + TB.depanEye(sd).y + 0.26 * TB.H + 7 * Math.sin(now * 14) * rubOn });
  const rest = (sd: -1 | 1): Hand => ({ x: TERAS.bimaFront + sd * 0.75 * TB.H, y: FLOOR_Y + TB.hipD });
  const fFace: Wajah = rubOn > 0.4 ? { mata: "pejam", mulut: "cemberut", alis: -0.7, merah: red }
    : now > W.lho - 0.2 ? { mata: "buka", mulut: "cemberut", alis: -0.3, lirik: -1, merah: red }
    : now > S.merah ? { mata: "buka", mulut: "datar", alis: -0.2, merah: red } : { mata: "sipit", mulut: "datar", alis: -0.6, merah: red };
  const turnB = now > W.lho - 0.2 ? -10 * ramp(now, W.lho - 0.2, 0.3) : 0;
  // the next day: the brother rubs one eye, Bima's hand gets there first ("Plak!"), the brother pouts, Bima grins
  const aRub = win(now, W.adiknya + 0.25, W.plak2, 0.2), aHand: Hand = { x: TERAS.adik + TA.bersilaEye(1).x + 0.22 * TA.H, y: FLOOR_Y + TA.bersilaEye(1).y + 0.24 * TA.H };
  const bReach = win(now, W.plak2 - 0.22, W.plak2 + 0.35, 0.2);
  const aFace: Wajah = now > W.plak2 && now < W.plak2 + 0.5 ? { mata: "kaget", mulut: "o", lirik: 1 } : now > W.plak2 ? { mulut: "cemberut", alis: -0.5, lirik: 1 } : aRub > 0.3 ? { mata: "pejam", mulut: "datar" } : { mulut: "senyum", lirik: 1 };
  const bbFace: Wajah = now > W.plak2 ? { mulut: now > W.kali ? "tawa" : "senyum", mata: now > W.kali ? "senang" : "buka", lirik: -1 } : { mulut: "senyum", lirik: -1 };
  const yardSun = 0.35 + 0.1 * Math.sin(amb * TAU * 3);
  return (
    <g>
      <defs>
        <pattern id="gedek" width={64} height={64} patternUnits="userSpaceOnUse">
          <rect width={64} height={64} fill={ISO.sand[1]} />
          <rect width={32} height={32} fill={ISO.sand[0]} /><rect x={32} y={32} width={32} height={32} fill={ISO.sand[0]} />
          <rect y={14} width={32} height={4} fill={ISO.sand[2]} opacity={0.5} /><rect x={46} y={32} width={4} height={32} fill={ISO.sand[2]} opacity={0.5} />
        </pattern>
      </defs>
      {/* the eave overhead, the woven bamboo wall, the posts, the yard through the open end */}
      <rect x={0} y={-700} width={1080} height={990} fill={COFFEE_LIGHT} />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={0} y={-680 + i * 70} width={1080} height={6} fill={COFFEE} opacity={0.4} />)}
      <rect x={0} y={250} width={1080} height={44} fill={COFFEE} />
      <rect x={980} y={294} width={100} height={1010} fill={SKY.wall} />
      <rect x={980} y={980} width={100} height={330} fill={ISO.leaf[1]} />
      <rect x={980} y={294} width={100} height={1010} fill={PEACH.spotInner} opacity={yardSun} />
      <rect x={0} y={294} width={940} height={1010} fill="url(#gedek)" />
      {[0, 900, 940].map((x) => <rect key={x} x={x} y={294} width={x === 940 ? 40 : 30} height={1010} fill={COFFEE} />)}
      <g transform={`translate(110 520)`}><Kentongan sway={4 * Math.sin(amb * TAU * 8)} /></g>
      <g transform={`translate(780 640)`}><Tampah sway={3 * Math.sin(amb * TAU * 6 + 1)} /></g>
      {/* the floor: peach cement tiles, a patch of sun from the yard */}
      <rect x={0} y={1300} width={1080} height={1400} fill={PEACH.floor} />
      {[1336, 1390, 1460, 1560, 1700].map((yy) => <rect key={yy} x={0} y={yy} width={1080} height={4} fill={PEACH.floorEdge} />)}
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 135} y1={1300} x2={(i - 4) * 175 + 540} y2={1920} stroke={PEACH.floorEdge} strokeWidth={4} />)}
      <path d={`M 980 1300 L 1080 1300 L 1080 1700 L ${760 + 20 * Math.sin(amb * TAU * 3)} 1700 Z`} fill={PEACH.spotInner} opacity={0.55} />
      <g transform={`translate(${TERAS.kucing} 1330)`}><Kucing now={now} awake={besok ? 0.8 : 0} /></g>
      {/* Nek Romlah in her rocking chair (the chair and she rock together round the rockers' foot) */}
      <g transform={`rotate(${rock} ${TERAS.kursi} ${FLOOR_Y})`}>
        <g transform={`translate(${TERAS.kursi + 40} ${FLOOR_Y})`}><KursiGoyang /></g>
        <Duduk o={ROMLAH} x={TERAS.kursi} seatY={FLOOR_Y - SEAT_H} floorY={FLOOR_Y} d={1} f={nFace} dekat={nHand} amb={amb} seed={3} lean={nLean} nod={nod} id="romlahTeras" />
      </g>
      {asleep && <Zzz x={TERAS.kursi + 40} y={940} now={now} />}
      {/* Bima */}
      {now < W.pulangnya - 0.2 && (
        <Samping o={BIMA} x={TERAS.bima} y={FLOOR_Y} d={-1} f={bFace} dekat={bHand} amb={amb} seed={6} lean={u * 4} id="bimaTeras" />
      )}
      {now >= W.pulangnya - 0.2 && now < S.kucek && (
        <Samping o={{ ...BIMA, dusty: 1 }} x={walkX} y={FLOOR_Y} d={-1} f={{ mulut: "datar", mata: now > 21.6 ? "sipit" : "buka", alis: -0.3 }} amb={amb} seed={6}
          walk={1150 - walkX} moving={win(now, W.pulangnya - 0.1, 21.0, 0.15)} dekat={now > 22.2 ? mix({ x: walkX - TB.sampingRest.x, y: FLOOR_Y + TB.sampingRest.y }, { x: walkX - TB.sampingEye.x, y: FLOOR_Y + TB.sampingEye.y }, smooth((now - 22.2) / 0.6)) : undefined} id="bimaPulang" />
      )}
      {front && (
        <Depan o={{ ...BIMA, dusty: 1 }} x={TERAS.bimaFront} y={FLOOR_Y} f={fFace} amb={amb} seed={6} turn={turnB}
          kiri={rubOn > 0 ? mix(rest(-1), eye(-1), rubOn) : undefined} kanan={rubOn > 0 ? mix(rest(1), eye(1), rubOn) : undefined} id="bimaDepan" />
      )}
      {/* the next day: the brother and Bima sitting cross-legged on the floor, side by side */}
      {besok && <Depan o={ADIK} x={TERAS.adik} y={FLOOR_Y} bersila f={aFace} amb={amb} seed={9} turn={6} kanan={aRub > 0 ? mix({ x: TERAS.adik + 70, y: FLOOR_Y - 60 }, aHand, aRub) : undefined} id="adikTeras" />}
      {besok && <Depan o={BIMA} x={TERAS.bimaBesok} y={FLOOR_Y} bersila f={bbFace} amb={amb} seed={6} turn={-8} kiri={bReach > 0 ? mix({ x: TERAS.bimaBesok - 70, y: FLOOR_Y - 60 }, { x: aHand.x + TB.hand + 10, y: aHand.y - 4 }, bReach) : undefined} id="bimaBesok" />}
      {/* the taps */}
      {SLAPS.slice(0, 3).map((s, i) => <Slap key={s} x={B_REST.x + (B_EYE.x - B_REST.x) * TAP_U} y={B_REST.y + (B_EYE.y - B_REST.y) * TAP_U - 20} at={s} now={now} s={i ? 0.8 : 1} />)}
      <Slap x={aHand.x + 14} y={aHand.y - 10} at={SLAPS[3]} now={now} s={0.8} />
    </g>
  );
};

/* ---------- 3. the side yard with the clay jar ---------- */
export const PadasanPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const g = FLOOR_Y;
  const flow = win(now, 55.5, W.lalu + 0.1, 0.15);
  const bx = at([[S.besok, 420], [55.7, PAD.bima]], now), washing = now > 55.7 && now < W.lalu;
  const turned = now >= W.lalu;
  const nx = at([[W.lalu, 300], [57.3, PAD.nenek]], now);
  const hold = ramp(now, 57.1, 0.35);
  const eyeB: Hand = { x: PAD.bima - TB.sampingEye.x, y: g + TB.sampingEye.y };
  const nSh: Hand = { x: nx + TR.sampingShoulder.x, y: g + TR.sampingShoulder.y };
  const wash = (k: number): Hand => ({ x: 650 - TB.hand + 10 * Math.sin(now * 16 + k * Math.PI), y: 1190 + 6 * Math.cos(now * 16 + k * Math.PI) });
  const red = redAt(now);
  const bFace: Wajah = hold > 0.5 ? { mata: "pejam", mulut: now > W.matanya2 ? "senyum" : "datar", merah: red } : { mulut: "datar", mata: "buka", alis: -0.3, merah: red, lirik: turned ? 0 : 1 };
  const point = win(now, W.menyuruh, 56.3, 0.2);
  const low: Hand = { x: nSh.x + 0.35 * TR.arm, y: nSh.y + 0.8 * TR.arm }, holdC: Hand = { x: nSh.x + 0.5 * TR.arm, y: nSh.y + 0.6 * TR.arm };
  const nNear: Hand | undefined = hold > 0 ? mix(holdC, { x: eyeB.x - TR.hand, y: eyeB.y + 4 }, hold) : point > 0 ? mix(low, { x: nSh.x + 0.9 * TR.arm, y: nSh.y - 0.2 * TR.arm }, point) : now > 56.3 ? holdC : undefined;
  const nFar: Hand | undefined = hold > 0 ? mix(low, { x: eyeB.x - TR.hand - 14, y: eyeB.y + 16 }, hold) : undefined;
  return (
    <g>
      {/* the sky, the side wall of the house, the bamboo fence, the banana plant behind it, a dragonfly */}
      <rect x={0} y={-700} width={1080} height={2000} fill={SKY.wall} />
      <rect x={0} y={200} width={190} height={1110} fill={ISO.wall[0]} />
      <rect x={150} y={200} width={40} height={1110} fill={ISO.wall[1]} />
      <path d="M -20 220 L 230 120 L 230 170 L -20 270 Z" fill={COFFEE} />
      <g transform="translate(960 1060)"><Pisang amb={amb} s={1.05} /></g>
      <g transform="translate(330 1000)"><Pisang amb={amb + 0.3} s={0.75} /></g>
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={190 + i * 30} y={880 + (i % 3) * 8} width={24} height={430} rx={8} fill={i % 2 ? ISO.sand[1] : ISO.sand[0]} />)}
      {[960, 1180].map((y) => <rect key={y} x={190} y={y} width={890} height={14} rx={7} fill={ISO.sand[2]} />)}
      <g transform={`translate(${520 + 260 * Math.sin(amb * TAU * 5)} ${700 + 90 * Math.sin(amb * TAU * 10)}) rotate(${Math.cos(amb * TAU * 5) > 0 ? 0 : 180})`}><Capung now={now} /></g>
      {/* the ground: packed soil, the stepping stones */}
      <rect x={0} y={1300} width={1080} height={1400} fill={ISO.soil[0]} />
      {[[140, 1500], [330, 1560], [560, 1520], [780, 1600]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={90} ry={26} fill={ISO.stone[i % 2]} />)}
      <g transform={`translate(${PAD.jar} ${g - 10})`}><Padasan flow={flow} now={now} /></g>
      <Percik x={650} y={1214} now={now} o={flow * (washing ? 1 : 0.4)} />
      {/* Nek Romlah: sends him to wash (she points at the jar), then lays the wet cloth on his eyes with both hands */}
      <Samping o={ROMLAH} x={nx} y={g} d={1} f={{ mulut: "senyum", lirik: 1 }} dekat={nNear} jauh={nFar} amb={amb} seed={3} walk={nx - 300} moving={win(now, W.lalu, 57.3, 0.12)} lean={6 * hold} id="romlahPad" />
      {now > 56.3 && hold < 0.5 && <g transform={`translate(${(nNear?.x ?? holdC.x) + TR.hand * 0.6} ${(nNear?.y ?? holdC.y) + 60}) rotate(80) scale(0.45)`}><KainBasah w={200} drip={1} now={now} cold={0} /></g>}
      {/* Bima: walks to the jar, washes both hands under the spout, turns to her; the cloth over his eyes */}
      <Samping o={{ ...BIMA, dusty: 1 - ramp(now, W.cuci, 0.8) }} x={bx} y={g} d={turned ? -1 : 1} f={bFace} amb={amb} seed={6} walk={bx - 420} moving={win(now, S.besok, 55.7, 0.12)}
        dekat={washing ? wash(0) : undefined} jauh={washing ? wash(1) : undefined} id="bimaPad" />
      {hold > 0.5 && <g transform={`translate(${eyeB.x - 4} ${eyeB.y + 4}) scale(1 0.8)`}><KainBasah w={0.95 * TB.H} drip={1} now={now} cold={ramp(now, W.dingin, 0.4)} /></g>}
    </g>
  );
};

/* ---------- 4. the lens: the lining of the eyelid ---------- */
/** The mast cells in the tissue (the "sel" of the voice): where, and when each bursts (the first rub, then more on "makin dikucek"). */
const SEL = [
  { x: 190, y: 830, t: 44.6 }, { x: 430, y: 780, t: 44.72 }, { x: 660, y: 860, t: 44.84 }, { x: 880, y: 800, t: 44.96 },
  { x: 300, y: 1040, t: 48.7 }, { x: 560, y: 1070, t: 48.95 }, { x: 810, y: 1030, t: 49.2 },
];
const SURF = 560;
/** The fingertip's contact x and press (0 up .. 1 pressing) while it rubs. */
const rubOf = (now: number) => {
  const on = win(now, W.mengucek2, 45.1, 0.3) + win(now, W.makin3, 49.9, 0.3);
  return { x: 540 + 160 * Math.sin((now - W.mengucek2) * TAU * 1.4), press: Math.min(1, on) };
};
const surfPath = (fx: number, press: number, now: number) => {
  const pts = Array.from({ length: 28 }, (_, i) => { const x = i * 40; const dent = press * 36 * Math.exp(-(((x - fx) / 110) ** 2)); return `${x} ${SURF + 10 * Math.sin(i * 0.9 + now * 1.5) + dent}`; });
  return `M -20 ${SURF} L ${pts.join(" L ")} L 1100 ${SURF} L 1100 2000 L -20 2000 Z`;
};

export const MataPlace: React.FC<PlaceProps> = ({ now }) => {
  const { x: fx, press } = rubOf(now);
  const dirty = ramp(now, W.kotor - 0.2, 0.4);
  const hover = win(now, 51.4, 54.0, 0.4);
  const fy = press > 0 ? lerp(SURF - 600, SURF + 18, press) : lerp(SURF - 900, SURF - 150, hover);
  const fxx = press > 0 ? fx : 560;
  const swell = Math.min(1, ramp(now, W.merah2, 0.8) * 0.6 + ramp(now, W.banyak, 0.8) * 0.4);
  const itch = ramp(now, W.gatal4 - 0.1, 0.3);
  const drop = ramp(now, W.membawa, 0.7);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2800} fill={LAB.slate} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 100} y={-700} width={3} height={2800} fill={LAB.grid} />)}
      {/* the tissue: the surface cells, the soft layer under them */}
      <path d={surfPath(fxx, press, now)} fill={ISO.brain[0]} />
      <path d={surfPath(fxx, press, now)} fill={ISO.organ[0]} opacity={0.35 * swell} />
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={20 + i * 78} cy={SURF + 44 + (press * 30 * Math.exp(-(((20 + i * 78 - fxx) / 110) ** 2)))} rx={34} ry={22} fill={ISO.brain[1]} opacity={0.8} />)}
      {/* the nerves: thin lines up from below to the surface; they flash on "gatal" */}
      {[[260, 230, 330], [760, 720, 850]].map(([x0, a, b], i) => (
        <g key={i}>
          {[a, b].map((x1, k) => <path key={k} d={`M ${x0} 1750 Q ${x0 + (k ? 40 : -40)} 1200 ${x1} ${SURF + 70}`} fill="none" stroke={itch > 0 ? YELLOW : G4} strokeWidth={6} opacity={0.5 + 0.5 * itch * Math.abs(Math.sin(now * 9 + k))} />)}
          {itch > 0 && [a, b].map((x1, k) => <path key={`z${k}`} d={`M ${x1 - 30} ${SURF + 40} l 15 -26 l 15 26 l 15 -26 l 15 26`} fill="none" stroke={YELLOW} strokeWidth={6} strokeLinejoin="round" opacity={itch * Math.abs(Math.sin(now * 11 + k + i))} />)}
        </g>
      ))}
      {/* the vessels: they widen and darken as the histamine reaches them; red cells flowing */}
      {[1260, 1460].map((y, i) => {
        const h = 34 * (1 + 0.7 * swell);
        return (
          <g key={y}>
            <path d={`M -20 ${y} Q 270 ${y - 50} 540 ${y} T 1100 ${y}`} fill="none" stroke={ISO.brain[2]} strokeWidth={h} strokeLinecap="round" />
            <path d={`M -20 ${y} Q 270 ${y - 50} 540 ${y} T 1100 ${y}`} fill="none" stroke={ISO.organ[1]} strokeWidth={h} strokeLinecap="round" opacity={0.25 + 0.75 * swell} />
            {Array.from({ length: 8 }, (_, k) => { const x = ((now * 140 * (i ? -1 : 1) + k * 150) % 1200 + 1200) % 1200 - 60; return <ellipse key={k} cx={x} cy={y - 25 * Math.sin((x / 1080) * TAU)} rx={14} ry={9} fill={ISO.organ[2]} />; })}
          </g>
        );
      })}
      {/* the mast cells: granules inside; on their time the wall opens and the histamine spills out toward the nerves and the vessels */}
      {SEL.map((c, i) => {
        const b = ramp(now, c.t, 0.25), q = smooth((now - c.t) / 2.6), wob = Math.sin(now * 3 + i);
        return (
          <g key={i}>
            {b < 1 ? <circle cx={c.x} cy={c.y} r={46 * (1 + 0.15 * b)} fill={WHITE} opacity={0.9 - 0.6 * b} /> : <path d={`M ${c.x - 46} ${c.y} A 46 46 0 1 1 ${c.x + 30} ${c.y + 36}`} fill="none" stroke={WHITE} strokeWidth={6} opacity={0.6} />}
            <circle cx={c.x - 6} cy={c.y - 4} r={14} fill={G2} opacity={0.6} />
            {Array.from({ length: 10 }, (_, k) => {
              const a = (k / 10) * TAU + i, d = now < c.t ? 18 + (k % 3) * 8 : 26 + 190 * q * (0.6 + hash(k + i * 10) * 0.6);
              return <circle key={k} cx={c.x + Math.cos(a) * d + wob * 4 * q} cy={c.y + Math.sin(a) * d * 0.8 + 30 * q} r={now < c.t ? 6 : 9} fill={HOT2} opacity={now < c.t ? 0.8 : 0.9 * (1 - 0.4 * q)} />;
            })}
          </g>
        );
      })}
      {/* the germs: on the dirty fingertip, then dropped on the surface, wriggling */}
      {Array.from({ length: 6 }, (_, k) => {
        const sx = fxx - 60 + k * 26, sy = fy - 30 - (k % 2) * 16, lx = 420 + k * 50, ly = SURF + 12 + (k % 2) * 10;
        return <Kuman key={k} x={lerp(sx, lx, smooth(drop))} y={lerp(sy, ly, smooth(drop)) + 40 * Math.sin(smooth(drop) * Math.PI)} r={18} seed={k} o={dirty} now={now} />;
      })}
      <Jari x={fxx} y={fy} dirt={dirty} />
      <Tag x={90} y={1130} text="sel" tx={SEL[0].x} ty={SEL[0].y} a={W.sel} out={44.8} now={now} light />
      <Tag x={560} y={1120} text="histamin" tx={SEL[2].x + 60} ty={SEL[2].y + 90} a={W.histamin} out={47.8} now={now} light />
      <Tag x={560} y={300} text="kuman" tx={520} ty={SURF + 10} a={W.kuman} out={54.8} now={now} light />
    </g>
  );
};
