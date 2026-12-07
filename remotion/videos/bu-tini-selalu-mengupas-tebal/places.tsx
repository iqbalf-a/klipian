/* The four places of "Bu Tini mengupas tebal" (B75), side by side in one world, each 1080 px wide (local px; the camera of plan.ts moves over them):
   1. the warung's back porch: Bu Tini on her low stool peeling thick, the basin of peel, the bin; Dodi protests face to face, dumps the peel, and on Monday sits
      down beside her to peel thick too;
   2. the prep room: the wooden cupboard, the work top where Dodi peels thin and fries perkedel on Saturday, the louvre window whose sunbeam counts the mornings
      on the sack, and on Monday the sack carried into the dark cupboard;
   3. the front table: Pak Harun sits behind it, Dodi serves, the bite, the bitter burn, the plate pushed back across the table to Dodi;
   4. the lens into a slice of potato skin: chlorophyll and solanine made by the same light, densest in the skin and the eye; then the heat that leaves it.
   People and things rest on what holds them and never pass through each other (B127): the sitters' hips are on their stools, the standing feet on the floor
   line, the one in front with the lower feet, the bust behind the table hidden by its top. Flat, two tones per part, no outlines, tokens only. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT1, HOT2, ISO, LAB, PLASTER, RED, WHITE, YELLOW } from "../../src/design/index.ts";
import { FLOOR_Y, MORNINGS, RACIK, S, TERAS, W, WARUNG, at, greenAt, sunAt } from "./plan.ts";
import { TAU, Tag, Thought, hash, lerp, pop, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { DODI, Depan, Duduk, HARUN, Jalan, TINI, type Hand, type Wajah } from "./cast.tsx";
import { Bawang, Baskom, Dingklik, Ember, GelasTeh, Karung, Keran, KerupukGantung, Lemari, MejaKayu, Nako, Perkedel, Piring, Pita, TasAnyaman, Tong, Tumpukan, Uang, kupas } from "./props.tsx";

const SEAT_H = FLOOR_Y - 1310;
/** Talking: the mouth opens and closes on the voice's syllables while a quoted line is spoken. */
const talk = (now: number, a: number, b: number) => (now >= a && now <= b ? 0.25 + 0.75 * Math.abs(Math.sin((now - a) * 11)) : 0);

/* ---------- 1. the back porch ---------- */
/** A cloth hanging on a line, swaying on the loop clock. */
const Lap: React.FC<{ x: number; y: number; amb: number; w: number; tone: readonly [string, string, string]; ph: number }> = ({ x, y, amb, w, tone, ph }) => (
  <g transform={`translate(${x} ${y}) rotate(${3 * Math.sin(amb * TAU * 7 + ph)})`}>
    <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 + 8 * Math.sin(amb * TAU * 11 + ph)} ${w * 1.2} L ${-w / 2 + 8 * Math.sin(amb * TAU * 11 + ph + 1)} ${w * 1.15} Z`} fill={tone[0]} />
    <path d={`M ${w * 0.1} 0 L ${w / 2} 0 L ${w / 2 + 8 * Math.sin(amb * TAU * 11 + ph)} ${w * 1.2} L ${w * 0.12} ${w * 1.18} Z`} fill={tone[1]} />
    <rect x={-w / 2} y={w * 0.9} width={w} height={10} fill={tone[2]} opacity={0.6} />
  </g>
);

/** The peel ribbons flying from the tipped basin into the bin (11.9 to 12.6 s). */
const KulitTerbang: React.FC<{ now: number; from: Hand; to: Hand }> = ({ now, from, to }) => {
  if (now < W.masuk || now > W.sampah + 0.5) return null;
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => {
        const u = Math.max(0, Math.min(1, (now - W.masuk - i * 0.05) / 0.45));
        if (u <= 0 || u >= 1) return null;
        const x = lerp(from.x, to.x + (hash(i) - 0.5) * 60, u), y = lerp(from.y, to.y, u) - 160 * Math.sin(u * Math.PI);
        return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 300 + i * 40})`} d="M -22 0 Q 0 -24 22 0 Q 0 -10 -22 0 Z" fill={i % 3 === 0 ? ISO.leaf[1] : i % 3 === 1 ? ISO.sand[2] : PLASTER} />;
      })}
    </g>
  );
};

/** Bu Tini's peeling on the porch: a thick ribbon each stroke (1.24 s on the loop clock), the green layer in it. */
const strokeOf = (amb: number, off = 0.55) => (amb * 52 + off) % 1;

export const TerasPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const senin = now > S.senin;                                        // after the wipe: Monday, Dodi peels beside her
  // Dodi in the protest and the dumping (3.74 to 16.4 s): walks in, protests, takes the basin to the bin, thinks of money
  const dx = at([[W.dodi, 1190], [4.9, TERAS.dodi], [10.3, TERAS.dodi], [11.5, 820]], now);
  const walking = win(now, W.dodi - 0.05, 4.85, 0.15) + win(now, 10.35, 11.45, 0.15);
  const crouch = win(now, 9.6, 10.35, 0.3);
  const carrying = now > 10.25 && now < 13.3;
  const tip = smooth((now - W.masuk + 0.15) / 0.35) * (1 - smooth((now - 12.7) / 0.4));
  const dodiD: 1 | -1 = now > 10.3 && now < 13.2 ? 1 : -1;
  const basinHeld: Hand = { x: dx + dodiD * 96, y: 1260 - 50 * tip };
  const quote = talk(now, W.sayang, W.quoteEnd) + talk(now, W.dodi2 + 0.2, 15.3);
  const dodiFace: Wajah = now < W.protes ? { mulut: "senyum" } : now < W.quoteEnd + 0.4 ? { mulut: quote > 0 ? "bicara" : "datar", buka: quote, alis: 0.7, mata: now > W.sayang ? "kaget" : "buka" }
    : now < W.kata ? { mulut: "datar", alis: 0.2 } : { mulut: quote > 0 ? "bicara" : "masam", buka: quote, alis: -0.4, tilt: 6 * Math.sin((now - W.sama) * 9) * win(now, W.sama, 15.4, 0.2) };
  const point: Hand | undefined = now > W.sayang - 0.15 && now < W.masih ? { x: TERAS.basin + 40, y: 1300 } : now > W.masih && now < W.quoteEnd + 0.3 ? { x: dx - 150, y: 1020 } : undefined;
  const dodiHands = carrying ? { a: { x: basinHeld.x + dodiD * 60, y: basinHeld.y - 40 }, b: { x: basinHeld.x - dodiD * 50, y: basinHeld.y - 50 } }
    : crouch > 0.3 ? { a: { x: TERAS.basin + 90, y: 1390 }, b: { x: TERAS.basin + 30, y: 1390 } } : { a: point, b: now > W.masih && now < W.quoteEnd + 0.3 ? { x: dx - 120, y: 1060 } : undefined };
  // Bu Tini: peels on, looks up at Dodi, raises a brow at the protest; she watches him dump the basin; on Monday she smiles at his thick peel
  const p = strokeOf(amb);
  const working = !(now > 10.0 && now < 13.4);
  const tiniK = kupas(TERAS.tini + 130, 1222, 1, working ? p : 0.1, true, 1, 0.35);
  const tiniFace: Wajah = senin ? { mulut: now > W.tebal2 ? "senyum" : "datar", mata: now > W.sekali ? "senang" : "buka", lirik: 1 }
    : now > W.protes && now < 9.3 ? { mulut: "senyum", alis: 0.5, lirik: 1 } : now > 10.0 && now < 13.4 ? { mulut: "datar", alis: 0.3, lirik: 1 } : { mulut: "senyum", lirik: 0 };
  const tiniNod = senin ? 6 * win(now, W.sekali - 0.1, 64.3, 0.15) * Math.sin((now - W.sekali) * 12) : now > W.protes && now < 6.0 ? 5 : 0;
  // Monday: Dodi on his own stool facing her, peeling thick from "mengupas"
  const dp = now < W.mengupas2 ? 0.05 : Math.min(1, (now - W.mengupas2) / (W.sekali + 0.2 - W.mengupas2));
  const dodiK = kupas(TERAS.dodiSit - 130, 1222, 1, dp, true, 1, 0.2 + 0.25 * dp);
  const pile = senin ? 3 : now < 10.2 ? 9 : 0;
  const binOpen = win(now, 11.6, 12.75, 0.18);
  return (
    <g>
      {/* the back wall of the warung, its plinth, a back door, the tap and its bucket, a clothes line */}
      <rect x={0} y={-700} width={1080} height={2000} fill={ISO.wall[0]} />
      <rect x={0} y={1236} width={1080} height={64} fill={ISO.wall[2]} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={-600 + i * 300} width={1080} height={4} fill={ISO.wall[1]} opacity={0.5} />)}
      <rect x={530} y={640} width={200} height={600} rx={6} fill={COFFEE} />
      <rect x={546} y={656} width={168} height={584} rx={4} fill={COFFEE_LIGHT} />
      {[690, 900].map((yy) => <rect key={yy} x={566} y={yy} width={128} height={170} rx={6} fill={COFFEE} opacity={0.35} />)}
      <circle cx={694} cy={960} r={9} fill={G1} />
      <line x1={760} y1={500} x2={1080} y2={470} stroke={G2} strokeWidth={5} />
      <Lap x={850} y={490} amb={amb} w={120} tone={ISO.water} ph={0} />
      <Lap x={990} y={478} amb={amb} w={90} tone={ISO.brass} ph={1.6} />
      <Keran x={90} y={1060} amb={amb} dropTo={1270} />
      {/* the floor: cement tiles */}
      <rect x={0} y={1300} width={1080} height={1400} fill={ISO.floor[0]} />
      {[1340, 1400, 1480, 1580, 1700].map((yy) => <rect key={yy} x={0} y={yy} width={1080} height={4} fill={ISO.floor[1]} />)}
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 135} y1={1300} x2={(i - 4) * 175 + 540} y2={1920} stroke={ISO.floor[1]} strokeWidth={4} />)}
      <Ember x={150} y={1300} amb={amb} n={4} />
      <g transform="translate(1036 1300) rotate(-12)">{Array.from({ length: 9 }, (_, i) => <line key={i} x1={0} y1={0} x2={-30 + i * 8} y2={-420} stroke={ISO.brass[1]} strokeWidth={4} />)}<rect x={-16} y={-300} width={32} height={40} rx={6} fill={ISO.brass[2]} /></g>
      <Tong x={TERAS.bin} y={FLOOR_Y} open={binOpen} />
      {/* Bu Tini on her stool, the potato and the knife in her hands, the ribbon falling into the basin */}
      <Dingklik x={TERAS.tini - 6} y={1310} h={SEAT_H} />
      <Duduk o={TINI} x={TERAS.tini} seatY={1310} floorY={FLOOR_Y} d={1} f={tiniFace} a={tiniK.knifeHand} b={tiniK.potHand} amb={amb} seed={2} lean={12} nod={tiniNod} />
      {tiniK.node}
      {/* Monday: Dodi on his own stool, facing her */}
      {senin && <Dingklik x={TERAS.dodiSit + 6} y={1310} h={SEAT_H} />}
      {senin && <Duduk o={DODI} x={TERAS.dodiSit} seatY={1310} floorY={FLOOR_Y} d={-1} f={{ mulut: now > W.tebal2 ? "lebar" : "senyum", lirik: 1 }} a={dodiK.knifeHand} b={dodiK.potHand} amb={amb} seed={7} lean={12} />}
      {senin && dodiK.node}
      {/* the basin of peel between her feet (Dodi takes it at "pagi") */}
      {!carrying && now < 13.3 && <Baskom x={TERAS.basin + 60} y={FLOOR_Y + 24} w={210}><Tumpukan w={210} n={pile} y0={-60} /></Baskom>}
      {senin && <Baskom x={515} y={FLOOR_Y + 24} w={210}><Tumpukan w={210} n={pile + Math.floor(dp * 4)} y0={-60} /></Baskom>}
      {/* Dodi: walks in, protests face to face, crouches for the basin, carries it to the bin, tips it, then thinks of money */}
      {now > W.dodi - 0.1 && now < S.coba + 0.5 && (
        <Jalan o={DODI} x={dx} y={FLOOR_Y + 30} d={dodiD} walk={dx} moving={walking} crouch={crouch} f={dodiFace} a={dodiHands.a} b={dodiHands.b} amb={amb} seed={5}
          hold={carrying ? <Baskom x={0} y={0} w={190} tilt={dodiD * 55 * tip}><Tumpukan w={190} n={Math.round(9 * (1 - ramp(now, W.masuk, 0.5)))} y0={-56} /></Baskom> : undefined}
          holdAt={carrying ? { x: basinHeld.x, y: basinHeld.y + 40 } : undefined} lean={6 * tip} />
      )}
      <KulitTerbang now={now} from={{ x: basinHeld.x + 60, y: basinHeld.y - 40 }} to={{ x: TERAS.bin, y: FLOOR_Y - 300 }} />
      <Thought x={640} y={720} w={330} h={220} tx={dx - 20} ty={930} a={W.dodi2} out={15.9} now={now}>
        {now < W.buang ? [0, 1, 2].map((i) => <Pita key={i} x={-110 + i * 70} y={-50} len={90} thick green={1} w={30} />)
          : [0, 1, 2].map((i) => <Uang key={i} x={-80 + i * 80} y={-10 - 40 * pop(now, W.uang + i * 0.08) * (i % 2 ? 1 : 0.6)} rot={-16 + i * 16} s={0.8} />)}
      </Thought>
    </g>
  );
};

/* ---------- 2. the prep room ---------- */
/** Dust drifting in the sunbeam (on the loop clock). */
const Debu: React.FC<{ amb: number; o: number }> = ({ amb, o }) => (
  <g opacity={o}>
    {Array.from({ length: 22 }, (_, i) => {
      const u = (amb * (6 + (i % 4)) + hash(i + 3)) % 1;
      return <circle key={i} cx={620 + hash(i + 9) * 260 - u * 80} cy={900 + u * 500} r={3 + (i % 3) * 2} fill={WHITE} opacity={0.7 * Math.sin(u * Math.PI)} />;
    })}
  </g>
);

export const RacikPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const sun = sunAt(now), senin = now > S.senin;
  const morningPh = MORNINGS.map((m) => (now - m + 0.2) / 0.84).find((u) => u > -0.5 && u < 0.5);
  const sweep = morningPh === undefined ? 0 : morningPh * 180;
  const green = senin ? 1 : Math.min(1, 0.35 + 0.65 * greenAt(now));
  const sprout = senin ? 1 : now < W.tunasnya ? 0 : Math.min(1, 0.5 * ramp(now, W.tunasnya, 0.3) + 0.5 * ramp(now, W.mencuat, 0.5));
  // Monday: Dodi crouches by the sack, lifts it, carries it into the cupboard and shuts the door at "gelap"
  const sx = at([[59.45, 880], [60.35, 400]], now);
  const sMoving = win(now, 59.45, 60.35, 0.12);
  const sCrouch = senin ? 1 - smooth((now - W.dodi4) / 0.3) : 0;
  const lifted = senin && now > W.dodi4 && now < 60.75;
  const intoU = smooth((now - 60.45) / 0.3);
  const sackAt: Hand = { x: lerp(sx - 120, RACIK.lemari0 + 150, intoU), y: lerp(1240, 1380, intoU) };
  const doorOpen = win(now, 60.2, W.gelap, 0.22);
  // Saturday: Bu Tini says goodbye and leaves through the doorway with her bag
  const tx = at([[17.6, 690], [18.95, 1200]], now);
  const tMoving = win(now, 17.6, 18.9, 0.12), tD: 1 | -1 = now < 17.55 ? -1 : 1;
  // Dodi at the work top (Saturday to the end of the mornings): waves, fries, peels thin, grins at his own idea
  const thin = now > W.kulitnya - 0.2 && now < W.katanya;
  const loopP = (amb * 40) % 1;
  const kp = thin ? Math.min(1, (now - W.dikupas + 0.2) / 0.75) : now > S.jendela ? loopP : 0.05;
  const dk = kupas(430, 1068, 1.1, kp, false, 1, 0.3, true);
  const wave = win(now, 17.55, 18.6, 0.15);
  const idea = win(now, W.katanya, 25.8, 0.25);
  const handA: Hand = now < W.dodi3 ? { x: 330, y: 1112 } : dk.potHand;
  const handB: Hand = wave > 0 ? { x: 560, y: 900 + 30 * Math.sin(now * 14) } : idea > 0.5 ? { x: 560, y: 1000 } : now < W.dodi3 ? { x: 520, y: 1112 } : dk.knifeHand;
  const dodiFace: Wajah = now < 18.7 ? { mulut: "senyum", lirik: 1 } : idea > 0.3 ? { mulut: now < 25.0 ? "bicara" : "lebar", buka: talk(now, W.hijaunya, 25.0), mata: "senang" } : { mulut: "datar", lirik: -0.3 };
  const fried = now < W.perkedel ? 0 : Math.min(4, 1 + Math.floor((now - W.perkedel) / 0.35));
  return (
    <g>
      {/* the room: plaster up high, white tiles behind the work top, the doorway to the warung, the floor */}
      <rect x={0} y={-700} width={1080} height={2000} fill={ISO.wall[0]} />
      <rect x={0} y={900} width={1080} height={400} fill={WHITE} />
      {Array.from({ length: 5 }, (_, i) => <rect key={`r${i}`} x={0} y={900 + i * 80} width={1080} height={3} fill={G4} />)}
      {Array.from({ length: 14 }, (_, i) => <rect key={`c${i}`} x={i * 80} y={900} width={3} height={400} fill={G4} />)}
      <rect x={960} y={560} width={140} height={860} fill={G2} />
      <rect x={950} y={548} width={14} height={872} fill={COFFEE} />
      <rect x={0} y={1300} width={1080} height={1400} fill={ISO.floor[1]} />
      {[1350, 1430, 1540, 1680].map((yy) => <rect key={yy} x={0} y={yy} width={1080} height={4} fill={ISO.floor[2]} opacity={0.6} />)}
      <Nako x={RACIK.nako0} y={500} w={RACIK.nako1 - RACIK.nako0} h={380} sun={sun} />
      <Bawang x={590} y={330} amb={amb} />
      {/* the wooden cupboard; on Monday the sack goes into its dark belly */}
      <Lemari x={RACIK.lemari0} y={640} w={RACIK.lemari1 - RACIK.lemari0} h={780} open={doorOpen}
        inside={senin && now > 60.75 ? <Karung x={150} y={760} green={1} sprout={1} s={0.42} /> : undefined} />
      {/* Dodi behind the work top, then the top and what stands on it */}
      {!senin && <Depan o={DODI} x={RACIK.dodi} y={935} s={0.9} f={dodiFace} a={handA} b={handB} amb={amb} seed={3} turn={now < 18.7 ? 10 : 0} />}
      <MejaKayu x0={RACIK.meja0} x1={RACIK.meja1} y={1130} floorY={FLOOR_Y}>
        <rect x={300} y={1112} width={140} height={20} rx={6} fill={ISO.brass[1]} />
        <ellipse cx={506} cy={1124} rx={56} ry={12} fill={G4} />
        {Array.from({ length: fried }, (_, i) => <Perkedel key={i} x={482 + (i % 2) * 44} y={1112 - Math.floor(i / 2) * 18} r={26} />)}
      </MejaKayu>
      {!senin && dk.node}
      {thin && <Pita x={540} y={1128} len={60 * ramp(now, W.tipis, 0.5)} thick={false} w={12} />}
      <Tag x={180} y={1196} text="masih hijau" tx={448} ty={1066} a={W.tipis} out={22.9} now={now} />
      <Thought x={560} y={600} w={340} h={220} tx={470} ty={780} a={W.hijaunya} out={25.9} now={now}>
        <g>
          <Perkedel x={-80} y={0} r={50} pale />
          <ellipse cx={-80} cy={0} rx={50} ry={25} fill={ISO.leaf[1]} opacity={1 - ramp(now, W.hilang, 0.5)} />
          <path d="M -12 0 L 22 0 M 12 -12 L 24 0 L 12 12" fill="none" stroke={G1} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <Perkedel x={86} y={0} r={50} />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(${86 + (i - 1) * 40} ${-50 - (i % 2) * 14}) scale(${pop(now, W.digoreng + i * 0.1)})`} d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill={YELLOW} />)}
        </g>
      </Thought>
      {/* the sack on the floor in the sunbeam (until Dodi lifts it on Monday) */}
      {!(senin && now > W.dodi4) && <Karung x={RACIK.karung} y={FLOOR_Y} green={green} sprout={sprout} />}
      <path d={`M ${RACIK.nako0 + 10} 880 L ${RACIK.nako1 - 10} 880 L ${830 + sweep} ${FLOOR_Y + 10} L ${560 + sweep} ${FLOOR_Y + 10} Z`} fill={ISO.sun[0]} opacity={0.3 * sun} />
      <Debu amb={amb} o={sun} />
      {/* Saturday: Bu Tini, her market bag, leaving */}
      {now > S.coba - 0.4 && now < 19.2 && (
        <Jalan o={TINI} x={tx} y={1460} d={tD} walk={tx} moving={tMoving} f={{ mulut: talk(now, 16.5, 17.4) > 0 ? "bicara" : "senyum", buka: talk(now, 16.5, 17.4) }} amb={amb} seed={8}
          a={{ x: tx + tD * 40, y: 1250 }} hold={<TasAnyaman s={0.9} />} holdAt={{ x: tx + tD * 40, y: 1250 }} />
      )}
      {/* Monday: Dodi and the sack */}
      {senin && now < 61.4 && (
        <Jalan o={DODI} x={sx} y={1450} d={-1} walk={sx} moving={sMoving} crouch={sCrouch} amb={amb} seed={6}
          f={{ mulut: now > W.gelap ? "senyum" : "datar", mata: now > W.gelap ? "senang" : "buka" }}
          a={lifted ? { x: sackAt.x + 50, y: sackAt.y - 90 } : now < W.dodi4 ? { x: RACIK.karung + 90, y: 1250 } : undefined}
          b={lifted ? { x: sackAt.x - 40, y: sackAt.y - 110 } : now < W.dodi4 ? { x: RACIK.karung + 50, y: 1220 } : undefined}
          hold={lifted && intoU < 1 ? <Karung x={0} y={0} green={1} sprout={1} s={0.5} /> : undefined} holdAt={sackAt} />
      )}
      {/* night between the mornings: the room goes dark, the window too */}
      <rect x={0} y={-700} width={1080} height={2800} fill={G1} opacity={(1 - sun) * 0.55} />
    </g>
  );
};

/* ---------- 3. the front table ---------- */
/** A gecko crossing the wall slowly (on the loop clock). */
const Cicak: React.FC<{ amb: number }> = ({ amb }) => {
  const u = (amb * 3) % 1, x = 80 + u * 360, y = 600 + 40 * Math.sin(u * TAU);
  const leg = Math.sin(amb * TAU * 90) * 8;
  return (
    <g transform={`translate(${x} ${y}) rotate(8)`}>
      <path d="M -60 0 Q -90 6 -110 -4" fill="none" stroke={G3} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={-20} cy={0} rx={42} ry={11} fill={G3} />
      <ellipse cx={26} cy={-2} rx={16} ry={10} fill={G3} />
      {[[-40, 1], [0, -1]].map(([lx, s], i) => <g key={i}><line x1={lx} y1={0} x2={lx + 10 + leg * s} y2={-18} stroke={G3} strokeWidth={6} strokeLinecap="round" /><line x1={lx} y1={0} x2={lx + 10 - leg * s} y2={18} stroke={G3} strokeWidth={6} strokeLinecap="round" /></g>)}
    </g>
  );
};
/** The "burning" tongue: wavy heat lines in the heat colours round Pak Harun's mouth (hyperbole), on the loop clock. */
const Panas: React.FC<{ x: number; y: number; o: number; amb: number }> = ({ x, y, o, amb }) => (
  <g opacity={o}>
    {[-1, 1].map((s) => [0, 1, 2].map((i) => {
      const q = (amb * 70 + i / 3) % 1;
      return <path key={`${s}${i}`} d={`M ${x + s * (60 + q * 70)} ${y + 20 - i * 26} q ${s * 10} -14 0 -28 q ${-s * 10} -14 0 -28`} fill="none" stroke={i % 2 ? HOT1 : HOT2} strokeWidth={8} strokeLinecap="round" opacity={1 - q} />;
    }))}
    {[0, 1, 2].map((i) => { const q = (amb * 80 + i / 3) % 1; return <path key={`f${i}`} transform={`translate(${x - 20 + i * 20} ${y + 40 - q * 60}) scale(${1 - q})`} d="M 0 -22 Q 12 -6 6 6 Q 0 14 -6 6 Q -12 -6 0 -22 Z" fill={i % 2 ? HOT2 : HOT1} />; })}
  </g>
);

export const WarungPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  // Dodi serves the plate, steps back and watches; the plate comes back pushed toward him
  const dx = at([[33.0, 1200], [34.6, 720], [35.5, 720], [36.2, WARUNG.dodi]], now);
  const dMoving = win(now, 33.0, 34.55, 0.12) + win(now, 35.5, 36.15, 0.12);
  const serving = now < 35.3;
  const plateX = now < 35.3 ? null : at([[42.1, WARUNG.piring1], [42.9, WARUNG.piring2]], now);
  const picked = now > 36.1 && now < 41.9;
  const bite = now > W.menggigit + 0.25 ? 1 : 0;
  const mouth = { x: WARUNG.harun, y: WARUNG.neckY - 58 };
  const hand: Hand = !picked ? { x: WARUNG.harun - 70, y: WARUNG.mejaY - 20 } : now < W.menggigit ? { x: lerp(WARUNG.piring1, mouth.x - 30, smooth((now - 36.1) / 0.5)), y: lerp(WARUNG.mejaY - 30, mouth.y + 30, smooth((now - 36.1) / 0.5)) }
    : now < W.kok ? { x: mouth.x - 34, y: mouth.y + 34 } : { x: mouth.x - 120, y: WARUNG.mejaY - 80 };
  const push = win(now, 42.0, 43.2, 0.15);
  const handB: Hand = push > 0 ? { x: (plateX ?? WARUNG.piring1) - 60, y: WARUNG.mejaY - 30 } : { x: WARUNG.harun + 140, y: WARUNG.mejaY - 16 };
  const burn = win(now, W.lidahku, 42.0, 0.2);
  const f: Wajah = now < 36.1 ? { mulut: "senyum", lirik: now < 35.6 ? 1 : 0.5 } : now < W.menggigit ? { mulut: "o", buka: 0.7 } : now < W.kok ? { mulut: "kunyah", mata: "senang" }
    : now < W.lidahku ? { mulut: "masam", alis: -0.7 } : now < 42.0 ? { mulut: "lidah", buka: 0.5 + 0.5 * Math.abs(Math.sin(now * 9)), mata: now > W.kebakar ? "pejam" : "kaget", alis: 0.8 } : { mulut: "datar", alis: -0.4, lirik: 1 };
  const dodiF: Wajah = now < W.kok ? { mulut: "senyum" } : now < 42.0 ? { mulut: "o", buka: 0.5, mata: "kaget", alis: 0.8 } : { mulut: "datar", alis: 0.6, mata: "kaget" };
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2000} fill={ISO.wall[1]} />
      <rect x={0} y={1040} width={1080} height={420} fill={G4} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 96} y={1040} width={4} height={420} fill={G3} opacity={0.6} />)}
      <rect x={0} y={1440} width={1080} height={1300} fill={ISO.floor[0]} />
      <KerupukGantung x0={60} x1={520} y={360} amb={amb} />
      {/* a rack of jars on the right wall */}
      <rect x={620} y={690} width={360} height={18} rx={4} fill={COFFEE} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${680 + i * 120} 690)`}>
          <rect x={-42} y={-140} width={84} height={140} rx={16} fill={ISO.water[0]} opacity={0.5} />
          <rect x={-36} y={-100} width={72} height={96} rx={12} fill={i === 1 ? ISO.brass[0] : G4} />
          <rect x={-46} y={-156} width={92} height={22} rx={6} fill={i === 1 ? G2 : COFFEE_LIGHT} />
        </g>
      ))}
      <Cicak amb={amb} />
      {/* Pak Harun sits behind the table (its top hides his lap), the tea, the plate, Dodi beside the table */}
      <Depan o={HARUN} x={WARUNG.harun} y={WARUNG.neckY} f={f} a={hand} b={handB} amb={amb} seed={4} turn={now < 35.6 ? 12 : 0} lean={-3 * win(now, W.kok, 42, 0.2)} />
      {picked && <Perkedel x={hand.x + 30} y={hand.y - 20} r={34} bite={bite} />}
      <MejaKayu x0={80} x1={760} y={WARUNG.mejaY} floorY={1460}>
        <GelasTeh x={230} y={WARUNG.mejaY + 4} amb={amb} />
        {plateX !== null && <Piring x={plateX} y={WARUNG.mejaY - 6} w={210} n={picked ? 2 : 3} bite={now > 41.9 ? 1 : 0} />}
      </MejaKayu>
      <Panas x={mouth.x} y={mouth.y + 50} o={burn} amb={amb} />
      {now > 32.8 && (
        <Jalan o={DODI} x={dx} y={1470} d={-1} walk={dx} moving={dMoving} f={dodiF} amb={amb} seed={9}
          a={serving ? { x: dx - 110, y: 1170 - 40 * ramp(now, 34.8, 0.4) } : undefined} b={serving ? { x: dx - 70, y: 1180 } : undefined}
          hold={serving ? <Piring x={0} y={0} w={190} n={3} /> : undefined} holdAt={{ x: dx - 120, y: 1150 - 20 * ramp(now, 34.8, 0.4) }} lean={serving ? 8 * ramp(now, 34.8, 0.4) : 0} />
      )}
    </g>
  );
};

/* ---------- 4. the lens into the potato skin ---------- */
const top = (x: number) => 860 + 60 * ((x - 540) / 430) ** 2;            // the skin's outer edge, a gentle dome
const EYE = { x: 800, y: top(800) + 8 };
const HITS = [290, 440, 590, 720];
const SKIN = 34, HIJAU = 72;
const band = (off: number, wd: number) => {
  const xs = Array.from({ length: 23 }, (_, i) => 110 + i * 40);
  return `M ${xs.map((x) => `${x} ${top(x) + off}`).join(" L ")} L ${xs.slice().reverse().map((x) => `${x} ${top(x) + off + wd}`).join(" L ")} Z`;
};
/** Where a solanine dot sits: most in the skin, many round the eye, some in the green layer, few in the flesh. */
const DOT = Array.from({ length: 70 }, (_, i) => {
  const r = hash(i + 200), x = 130 + hash(i + 300) * 820;
  const near = i < 16, y = near ? EYE.y + 10 + hash(i + 400) * 50 : r < 0.55 ? top(x) + 6 + hash(i + 500) * (SKIN - 10) : r < 0.85 ? top(x) + SKIN + hash(i + 600) * HIJAU : top(x) + SKIN + HIJAU + 20 + hash(i + 700) * 380;
  return { x: near ? EYE.x - 40 + hash(i + 800) * 80 : x, y, t: hash(i + 900) * 1.2, r: 7 + hash(i + 1000) * 4 };
});

export const LensaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const g = ramp(now, W.hijaunya2, 0.5);
  const rays = ramp(now, W.cahaya - 0.1, 0.5);
  const pulseG = win(now, W.membuatnya, 50.2, 0.2), pulseR = win(now, W.memicu, 51.9, 0.2);
  const tick = pop(now, W.beracun);
  const heat = smooth((now - W.digoreng2) / 0.9);
  const sol = 1 - 0.06 * smooth((now - W.tidak2) / 0.4);
  const sproutSway = 4 * Math.sin(amb * TAU * 10);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={4600} fill={LAB.slate} />
      {Array.from({ length: 36 }, (_, i) => <rect key={`h${i}`} x={0} y={-680 + i * 120} width={1080} height={3} fill={LAB.grid} />)}
      {Array.from({ length: 10 }, (_, i) => <rect key={`v${i}`} x={i * 120} y={-700} width={3} height={4600} fill={LAB.grid} />)}
      {/* the slice: skin, the green layer (chlorophyll, from "hijaunya"), the flesh, an eye with its sprout */}
      <path d={`${band(0, 700)}`} fill={PLASTER} />
      <path d={band(SKIN + HIJAU, 680)} fill={ISO.sand[0]} opacity={0.5} />
      <path d={band(SKIN, HIJAU)} fill={ISO.leaf[1]} opacity={g} />
      {Array.from({ length: 16 }, (_, i) => { const x = 140 + i * 52; return <ellipse key={i} cx={x} cy={top(x) + SKIN + 26 + (i % 2) * 20} rx={13} ry={7} fill={ISO.leaf[2]} opacity={g} />; })}
      <path d={band(SKIN, HIJAU)} fill={ISO.leaf[0]} opacity={0.6 * pulseG * (0.5 + 0.5 * Math.sin(now * 12))} />
      <path d={band(0, SKIN)} fill={ISO.sand[2]} />
      <ellipse cx={EYE.x} cy={EYE.y} rx={46} ry={22} fill={ISO.sand[2]} />
      <ellipse cx={EYE.x} cy={EYE.y + 4} rx={30} ry={12} fill={G1} opacity={0.5} />
      <g transform={`translate(${EYE.x} ${EYE.y}) rotate(${sproutSway})`}>
        <path d="M 0 0 Q -14 -60 18 -130" fill="none" stroke={ISO.brain[0]} strokeWidth={16} strokeLinecap="round" />
        <circle cx={18} cy={-134} r={14} fill={WHITE} />
      </g>
      {/* the light: a sun and four rays to the skin; each hit makes green below and solanine in the skin (the signature: one ray, two colours) */}
      <g opacity={rays}>
        <circle cx={150} cy={560} r={70} fill={ISO.sun[1]} />
        <circle cx={150} cy={560} r={48} fill={ISO.sun[0]} />
        {HITS.map((hx, i) => {
          const hy = top(hx), len = smooth((now - W.cahaya - i * 0.08) / 0.4);
          const ex = lerp(150, hx, len), ey = lerp(560, hy, len);
          const q = (amb * 70 + i / 4) % 1;
          return (
            <g key={i}>
              <line x1={150} y1={560} x2={ex} y2={ey} stroke={ISO.sun[0]} strokeWidth={16} strokeLinecap="round" opacity={0.75} />
              {len >= 1 && <circle cx={lerp(150, hx, q)} cy={lerp(560, hy, q)} r={9} fill={YELLOW} />}
              {pulseG > 0 && <circle cx={hx} cy={hy + SKIN + 30} r={20 + 30 * ((now * 1.6 + i / 4) % 1)} fill="none" stroke={ISO.leaf[0]} strokeWidth={6} opacity={pulseG * (1 - ((now * 1.6 + i / 4) % 1))} />}
              {pulseR > 0 && <circle cx={hx} cy={hy + 14} r={14 + 26 * ((now * 1.6 + i / 4) % 1)} fill="none" stroke={RED} strokeWidth={6} opacity={pulseR * (1 - ((now * 1.6 + i / 4) % 1))} />}
            </g>
          );
        })}
      </g>
      {DOT.map((d, i) => { const s = pop(now, W.memicu + d.t * 0.9); return s > 0 ? <circle key={i} cx={d.x} cy={d.y} r={d.r * s} fill={RED} /> : null; })}
      {/* one label at a time, then the rings on the skin and on the eye */}
      <Tag x={560} y={top(560) + 210} text="klorofil" tx={480} ty={top(480) + SKIN + 40} a={W.klorofil} out={47.75} now={now} light />
      {tick > 0 && now < 47.8 && <g transform={`translate(860 ${top(560) + 245}) scale(${tick})`}><circle r={40} fill={WHITE} /><path d="M -18 0 L -4 14 L 20 -14" fill="none" stroke={BLACK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>}
      <Tag x={240} y={1260} text="solanin" tx={330} ty={top(330) + 16} a={W.solanin} out={52.7} now={now} light />
      {now > W.kulit2 - 0.05 && now < 54.4 && <path d={band(-10, SKIN + 20)} fill="none" stroke={YELLOW} strokeWidth={8} opacity={win(now, W.kulit2, W.mata, 0.15)} />}
      {now > W.mata - 0.05 && now < 54.6 && <circle cx={EYE.x} cy={EYE.y + 10} r={80 * pop(now, W.mata)} fill="none" stroke={YELLOW} strokeWidth={9} />}
      {/* fried anyway: the heat bar climbs, the solanine bar hardly moves */}
      <Perkedel x={540} y={2140} r={150} />
      {DOT.slice(0, 14).map((d, i) => <circle key={`p${i}`} cx={430 + hash(i + 40) * 220} cy={2120 + hash(i + 60) * 50} r={9} fill={RED} />)}
      {[0, 1, 2].map((i) => { const q = (amb * 60 + i / 3) % 1; return <path key={i} d={`M ${480 + i * 60} ${2040 - q * 120} q 14 -18 0 -36 q -14 -18 0 -36`} fill="none" stroke={HOT1} strokeWidth={9} strokeLinecap="round" opacity={heat * (1 - q)} />; })}
      {[{ x: 330, fill: HOT2, v: heat, ic: HOT1 }, { x: 750, fill: RED, v: sol, ic: RED }].map((b, i) => (
        <g key={i}>
          <rect x={b.x - 60} y={2380} width={120} height={560} rx={60} fill={G1} />
          <rect x={b.x - 44} y={2396 + 528 * (1 - b.v)} width={88} height={528 * b.v} rx={44} fill={b.fill} />
          {i === 0 ? <path transform={`translate(${b.x} 2330)`} d="M 0 -40 Q 26 -10 14 14 Q 0 28 -14 14 Q -26 -10 0 -40 Z" fill={b.ic} /> : [-18, 0, 18].map((o) => <circle key={o} cx={b.x + o} cy={2330 - Math.abs(o) * 0.6} r={12} fill={RED} />)}
        </g>
      ))}
      <Tag x={500} y={2975} text="kadar solanin" tx={750} ty={2480} a={W.kadarnya} out={57.8} now={now} light />
    </g>
  );
};
