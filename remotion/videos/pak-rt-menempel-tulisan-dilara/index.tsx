/* Pak RT Sarmin melarang warga bawa HP ke WC masjid: look iso, a dongeng (klipian intip profile), built to the voice (B88), 68 s. The story is made up; the fact is a
   real survey (PLOS One, September 2025, Beth Israel Deaconess Medical Center: 125 adults; phone users on the toilet sat more than five minutes far more often, and
   their hemorrhoid risk was 46 % higher after adjustment; a cross-sectional link, not a proven cause).
   B106: three places on one strip, the camera whips between them: the prayer hall with its mihrab niche and the prayer-time board, the WC corridor (two PVC doors,
   the sign, the clock, the phone rack, the wudhu trough), and the stall cut open (the kloset, the bucket and dipper, the tap, the vent). The people are flat cards
   standing in the 3D set, sorted with the furniture by isoOrder (B106 g). The hook is the door of WC 1 with its sign on a texture of ribbed PVC (B95); as the camera
   pulls back the corridor comes in; for the loop (B41) the corridor fades out again onto the same door, the claim fading back in over the last 0.5 s. Objects have no
   faces (B44). Ambient motion runs on the loop clock (B29). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_BOLD, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, ISO, IsoBlock, IsoCavity, IsoTurned, Pill, Polys, RED, STEAM, TopText, WHITE, YELLOW,
  cylinder, isoOrder, layerTransform, loopClock, planeXZ, planeYZ, ptsAttr, toScreen, useFonts, type P2, type P3, type StoryT, type Tones,
} from "../../src/design/index.ts";
import { DOOR, KLOSET, O, P, PERSON_M, PLACE, SIGN, SPAN, U, makePlan, ramp, win } from "./plan.ts";
import { FIKRI, FOLD_A, FOLD_B, HIP_B, JAMAAH_A, JAMAAH_B, JAMAAH_C, KNEE_A, KNEE_B, NOTE_A, OFFER_B, PEN_B, PHONE_A, PHONE_B, Person, Phone, REST_A, REST_B, SARMIN, Stand, mix, type Face, type Outfit, type Pose } from "./cast.tsx";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height, TAU = Math.PI * 2, C30 = Math.cos(Math.PI / 6);
const HP = PERSON_M * U;                                       // a person's card height in world px
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
type Plan = ReturnType<typeof makePlan>;
type Ctx = { t: number; tt: number; amb: number; Pl: Plan; sw: number };

const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <g opacity={op}><IsoBlock a={a} b={b} u={U} o={O} tones={tones} /></g>;
const Can: React.FC<{ x: number; y: number; z0: number; z1: number; r: number; tones: Tones; r1?: number }> = ({ x, y, z0, z1, r, tones, r1 }) => (
  <Polys polys={cylinder([x, y, z0], [x, y, z1], r, r1 ?? r, [1, 0, 0], [0, 1, 0], U, O)} tones={tones} />
);
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode };
const Ordered: React.FC<{ things: Thing[] }> = ({ things }) => <>{isoOrder(things, { allowOverlap: true }).map((x) => <React.Fragment key={x.id}>{x.node}</React.Fragment>)}</>;
/** a person card as a thing of the set: the box it stands in (feet at x, y) */
const who = (id: string, x: number, y: number, node: React.ReactNode, seat = false): Thing => ({ id, a: [x - 0.25, y - 0.1, 0], b: [x + 0.25, y + 0.1, seat ? 1.1 : 1.7], node: <Stand at={P(x, y, 0)}>{node}</Stand> });
/** text drawn on a wall plane, in metres (the plane flips z up, so the text flips back) */
const WallText: React.FC<{ x: number; z: number; size: number; fill: string; children: string; mono?: boolean; anchor?: "middle" | "start" }> = ({ x, z, size, fill, children, mono, anchor = "middle" }) => (
  <g transform={`translate(${x} ${z}) scale(1 -1)`}><text x={0} y={0} fontSize={size} textAnchor={anchor} fill={fill} style={{ fontFamily: `"${mono ? FONT_MONO : FONT_BOLD}", sans-serif`, fontWeight: 700 }}>{children}</text></g>
);
/** tile joints on a wall plane (in the plane's own x, z) */
const Joints: React.FC<{ x0: number; x1: number; z0: number; z1: number; step: number; color: string }> = ({ x0, x1, z0, z1, step, color }) => {
  const out: React.ReactNode[] = [];
  for (let x = x0 + step; x < x1 - 1e-6; x += step) out.push(<line key={`x${x}`} x1={x} y1={z0} x2={x} y2={z1} stroke={color} strokeWidth={0.008} />);
  for (let z = z0 + step; z < z1 - 1e-6; z += step) out.push(<line key={`z${z}`} x1={x0} y1={z} x2={x1} y2={z} stroke={color} strokeWidth={0.008} />);
  return <g>{out}</g>;
};
/** floor joints on z = 0 */
const FloorJoints: React.FC<{ x0: number; x1: number; y0: number; y1: number; step: number; color: string; op?: number }> = ({ x0, x1, y0, y1, step, color, op = 0.5 }) => {
  const out: React.ReactNode[] = [];
  for (let v = x0; v <= x1 + 1e-6; v += step) { const a = P(v, y0, 0), b = P(v, y1, 0); out.push(<line key={`a${v}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={3} opacity={op} />); }
  for (let v = y0; v <= y1 + 1e-6; v += step) { const a = P(x0, v, 0), b = P(x1, v, 0); out.push(<line key={`b${v}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={3} opacity={op} />); }
  return <g>{out}</g>;
};
/** the 2D transform of the front face of a door turned by `th` about the vertical edge at (x, 0): content in (s along the door, z) */
const doorFace = (x: number, th: number) => `matrix(${(Math.cos(th) - Math.sin(th)) * C30 * U} ${(Math.cos(th) + Math.sin(th)) * 0.5 * U} 0 ${-U} ${x * C30 * U + O[0]} ${x * 0.5 * U + O[1]})`;

// ------------------------------------------------------------------------------------------------------------------------------------------- the hero: WC 1's door
/** The sign Pak Sarmin taped on: an A4 sheet, a phone in a red ring with a bar, two words (drawn on the door's face, in metres). */
const Sign: React.FC<{ s: number; z: number }> = ({ s, z }) => {
  const { w, h } = SIGN, cx = s + w / 2;
  return (
    <g>
      <rect x={s + 0.006} y={z - 0.006} width={w} height={h} fill={BLACK} opacity={0.12} />
      <rect x={s} y={z} width={w} height={h} fill={WHITE} />
      <rect x={cx - 0.035} y={z + h - 0.012} width={0.07} height={0.024} fill={ISO.sand[0]} opacity={0.85} />
      <g transform={`translate(${cx} ${z + 0.19})`}>
        <rect x={-0.022} y={-0.04} width={0.044} height={0.08} rx={0.008} fill={G1} />
        <rect x={-0.016} y={-0.03} width={0.032} height={0.058} rx={0.004} fill={ISO.water[0]} />
        <circle r={0.058} fill="none" stroke={RED} strokeWidth={0.012} />
        <line x1={-0.041} y1={0.041} x2={0.041} y2={-0.041} stroke={RED} strokeWidth={0.012} />
      </g>
      <WallText x={cx} z={z + 0.085} size={0.03} fill={G1}>DILARANG</WallText>
      <WallText x={cx} z={z + 0.045} size={0.03} fill={RED}>BAWA HP</WallText>
    </g>
  );
};
/** A PVC WC door: a ribbed slab DOOR.t thick turned about its hinge (B106 c, i), the lever, the occupied slot, the vent louvres, and the sign on WC 1. */
const Door: React.FC<{ x: number; deg: number; sign?: boolean; busy?: number; label: string }> = ({ x, deg, sign, busy = 0, label }) => {
  const th = (deg * Math.PI) / 180, { w, h, t } = DOOR;
  const hole = [P(x, 0, 0), P(x + w, 0, 0), P(x + w, 0, h), P(x, 0, h)];
  return (
    <g>
      <g transform={planeXZ(0, U, O)}>
        <rect x={x - 0.06} y={0} width={w + 0.12} height={h + 0.06} fill={ISO.plastic[1]} />
        <rect x={x} y={0} width={w} height={h} fill={G1} />
        <rect x={x + w / 2 - 0.12} y={h + 0.14} width={0.24} height={0.1} rx={0.02} fill={WHITE} />
        <WallText x={x + w / 2} z={h + 0.165} size={0.06} fill={G2} mono>{label}</WallText>
      </g>
      <clipPath id={`lubang-${label}`}><polygon points={ptsAttr(hole)} /></clipPath>
      <g clipPath={`url(#lubang-${label})`}>
        <IsoTurned c={[x, 0, 0]} th={th} a={[0, -t, 0]} b={[w, 0, h]} u={U} o={O} tones={ISO.water} />
        <g transform={doorFace(x, th)}>
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={0.05 + i * 0.07} y={0.04} width={0.035} height={h - 0.08} fill={ISO.water[1]} opacity={0.45} />)}
          {[0.08, 0.13, 0.18, 0.23].map((z) => <rect key={z} x={0.12} y={z} width={w - 0.24} height={0.025} rx={0.01} fill={ISO.water[2]} />)}
          <rect x={w - 0.13} y={0.98} width={0.1} height={0.035} rx={0.015} fill={ISO.metal[1]} />
          <circle cx={w - 0.09} cy={0.995} r={0.025} fill={ISO.metal[2]} />
          <rect x={w - 0.12} y={1.1} width={0.07} height={0.035} rx={0.012} fill={busy > 0.5 ? RED : ISO.leaf[1]} />
          {sign && <Sign s={SIGN.x - x} z={SIGN.z} />}
        </g>
      </g>
    </g>
  );
};

// the hook backdrop (B95): ribbed PVC, the door's own material, in its blue, with a few drops of bathroom damp; low contrast so the white sign and the black text
// boxes read at 200 px
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const DROPS = Array.from({ length: 46 }, (_, i) => ({ x: hash(i) * W, y: hash(i + 300) * H, r: 5 + hash(i + 600) * 10 }));
const PvcBackdrop: React.FC<{ tt: number }> = ({ tt }) => (
  <g>
    <rect width={W} height={H} fill={ISO.water[0]} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 80} y={0} width={44} height={H} fill={WHITE} opacity={0.3} />)}
    {Array.from({ length: 14 }, (_, i) => <rect key={`s${i}`} x={i * 80 + 44} y={0} width={6} height={H} fill={ISO.water[2]} opacity={0.4} />)}
    {DROPS.map((d, i) => <g key={i} transform={`translate(${d.x} ${(d.y + (i % 4 === 0 ? ((tt * 30 + i * 13) % 1) * 0 : 0)) % H})`}><ellipse rx={d.r * 0.8} ry={d.r} fill={WHITE} opacity={0.35} /><circle cx={-d.r * 0.25} cy={-d.r * 0.35} r={d.r * 0.25} fill={WHITE} opacity={0.6} /></g>)}
  </g>
);

/** the hook claim at frame 0 (B41, B44): two lines of big type in black boxes, the key word yellow, in the top third */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  const lines: [string, string][] = [["HP ", "dilarang"], ["masuk WC", ""]];
  return (
    <g opacity={op}>
      {lines.map(([a, b], i) => {
        const fs = 132, wpx = (a.length + b.length) * fs * 0.52 + 60, y = 250 + i * 176;
        return (
          <g key={i}>
            <rect x={540 - wpx / 2} y={y - fs * 0.88} width={wpx} height={fs * 1.18} rx={22} fill={BLACK} opacity={0.92} />
            <text x={540} y={y} fontSize={fs} textAnchor="middle" style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 700 }}>
              <tspan fill={WHITE}>{a}</tspan><tspan fill={YELLOW}>{b}</tspan>
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------------- place 1: the corridor
/** Where each person of the corridor stands at time t, and how. */
const walkTo = (t: number, a: number, b: number, from: [number, number], to: [number, number]) => { const k = clamp01((t - a) / (b - a)); return { x: lerp(from[0], to[0], k), y: lerp(from[1], to[1], k), step: k > 0 && k < 1 ? (t - a) * 1.7 : 0 }; };
const Serambi: React.FC<Ctx> = ({ t, tt, amb, Pl, sw }) => {
  const { m } = Pl, deg = Pl.door(t);
  const busy = t > m.masuk && t < m.keluar + 0.3 ? 1 : 0;
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  // the clock: twenty past seven; the minute hand sweeps a quarter turn (fifteen minutes) from "masuk" to "menit"
  const minute = 20 + 15 * ramp(t, m.masuk2, m.menit + 0.3) + (t < m.masuk2 ? (t - m.catat) * 0.05 : 0);
  const things: Thing[] = [];
  // the phone rack (B106 h: open cubbies: the floor, the back, what stands in it, the sides, a low lip): sandals below, phones above in the last beat
  const rx0 = 2.35, rx1 = 3.05, ry0 = 0.02, ry1 = 0.38;
  const phones = Math.round(clamp01((t - m.rakW + 0.3) / 2.6) * 4);
  things.push({ id: "rak", a: [rx0, ry0, 0], b: [rx1, ry1, 1.02], node: room(<>
    <Box a={[rx0, ry0, 0]} b={[rx1, 0.05, 1.0]} tones={ISO.soil} />
    {[0, 0.34, 0.66].map((z) => <Box key={z} a={[rx0, ry0, z]} b={[rx1, ry1, z + 0.025]} tones={ISO.soil} />)}
    {[0, 1, 2].map((i) => <Box key={`s${i}`} a={[rx0 + 0.04 + i * 0.22, 0.12, 0.025]} b={[rx0 + 0.2 + i * 0.22, 0.32, 0.06]} tones={i === 1 ? ISO.dark : ISO.water} />)}
    {Array.from({ length: phones }, (_, i) => <Box key={`p${i}`} a={[rx0 + 0.06 + i * 0.16, 0.14, 0.685]} b={[rx0 + 0.14 + i * 0.16, 0.18, 0.86]} tones={ISO.dark} />)}
    {[0.36, 0.69].map((z) => <Box key={`d${z}`} a={[rx0 + 0.33, ry0, z]} b={[rx0 + 0.36, ry1, z + 0.3]} tones={ISO.soil} />)}
    <Box a={[rx0, ry0, 0]} b={[rx0 + 0.03, ry1, 1.02]} tones={ISO.soil} />
    <Box a={[rx1 - 0.03, ry0, 0]} b={[rx1, ry1, 1.02]} tones={ISO.soil} />
    <Box a={[rx0, ry0, 0.995]} b={[rx1, ry1, 1.02]} tones={ISO.soil} />
  </>) });
  // the wudhu trough with three taps; one drips on the loop clock
  things.push({ id: "wudhu", a: [3.3, 0, 0], b: [4.6, 0.42, 0.72], node: room(<>
    <IsoCavity id="bak-wudhu" a={[3.35, 0.04, 0.5]} b={[4.55, 0.38, 0.72]} u={U} o={O} tones={ISO.water} />
    <Box a={[3.3, 0.38, 0]} b={[4.6, 0.42, 0.72]} tones={ISO.water} />
  </>) });
  [3.6, 3.95, 4.3].forEach((x, i) => things.push({ id: `keran${i}`, a: [x - 0.03, 0, 0.86], b: [x + 0.03, 0.12, 0.92], node: room(<>
    <Box a={[x - 0.03, 0, 0.86]} b={[x + 0.03, 0.12, 0.92]} tones={ISO.metal} />
    {i === 1 && [0, 1].map((j) => { const ph = (((tt * 3 + j / 2) % 1) + 1) % 1, p = P(x, 0.1, 0.85 - ph * 0.3); return <ellipse key={j} cx={p[0]} cy={p[1]} rx={5} ry={8} fill={ISO.water[0]} opacity={1 - ph} />; })}
  </>) }));
  // the people
  const H0 = HP;
  // Fikri: walks in on his name, protests at the door, goes in with the phone; comes out on "keluar"; guards the rack at the end
  if (t >= m.fikriIn - 0.2 && t < m.masuk + 0.5) {
    const w1 = walkTo(t, m.fikriIn - 0.2, m.protesW + 0.4, [3.9, 1.8], [0.95, 0.8]), w2 = walkTo(t, m.hpnya + 0.2, m.masuk + 0.2, [0.95, 0.8], [0.65, 0.12]);
    const inn = t > m.hpnya + 0.2, pos = inn ? w2 : w1, op = 1 - ramp(t, m.masuk - 0.05, m.masuk + 0.45);
    const talk = t > m.cuma && t < m.pak + 0.55 ? t - m.cuma : 0, up = ramp(t, m.hpnya - 0.2, m.hpnya + 0.2) * (1 - ramp(t, m.masuk - 0.2, m.masuk + 0.2));
    things.push(who("fikri", pos.x, pos.y, <g opacity={op}><Person o={FIKRI} H={H0} amb={amb} seed={3} f={{ talk, mouth: talk ? "smile" : "grin", look: t > m.cuma - 0.4 && !inn ? -1 : 0, brow: talk ? -0.3 : 0 }}
      p={{ step: pos.step, turn: t > m.cuma - 0.4 && !inn ? -1 : 0, a: REST_A, b: mix(mix(REST_B, PHONE_B, 0.5), { x: 1.1, y: -6.6 }, up) }}
      held={<Phone x={lerp(lerp(1.25, 0.3, 0.5), 1.1, up)} y={lerp(lerp(-3.05, -4.45, 0.5), -6.6, up) - 0.4} u={H0 / 7.4} k={0.6 + 0.4 * up} />} /></g>));
  }
  if (t >= m.keluar - 0.1 && t < m.meringis + 0.5) {
    const pos = walkTo(t, m.keluar, m.keluar + 1.3, [0.65, 0.1], [0.85, 0.85]), op = ramp(t, m.keluar - 0.1, m.keluar + 0.35);
    const stretch = win(t, m.keluar + 1.3, m.meringis - 0.5, 0.4);
    things.push(who("fikri", pos.x, pos.y, <g opacity={op}><Person o={FIKRI} H={H0} amb={amb} seed={3} f={{ mouth: "grin", eye: 1 - 0.6 * stretch }}
      p={{ step: pos.step, a: mix(REST_A, { x: -0.9, y: -7.6 }, stretch), b: mix(REST_B, { x: 0.9, y: -7.6 }, stretch) }} held={<Phone x={0.9 * stretch + 1.25 * (1 - stretch)} y={-3.4 - 4.2 * stretch} u={H0 / 7.4} k={0.4} />} /></g>));
  }
  if (t >= m.rak - 0.5) {
    things.push(who("fikri", 3.35, 0.8, <Person o={FIKRI} H={H0} amb={amb} seed={3} f={{ mouth: "smile", brow: 0.3 }} p={{ a: FOLD_A, b: FOLD_B, nod: Math.sin(tt * TAU * 2) * 0.2 }} />));
  }
  // Pak Sarmin: points at the sign, smiles at the guesses, writes the time in his book, tapes the second sign above the rack
  {
    const late = t >= m.rak - 0.5;
    const x = late ? 2.05 : 0.05, y = late ? 0.5 : 0.75;
    const point = win(t, m.protes + 0.6, m.cuma + 0.2, 0.35), note = win(t, m.catat + 0.4, m.meringis, 0.3), tape = win(t, m.tempel - 0.35, m.tulisan + 0.6, 0.25);
    const pen = note > 0.5 ? Math.sin(tt * TAU * 9) * 0.06 * (t > m.tulis && t < m.tulis + 2.2 ? 1 : 0.2) : 0;
    const f: Face = { mouth: t > m.senyum - 0.1 && t < m.antre ? "grin" : note > 0.5 ? "flat" : "smile", look: point > 0.5 ? 1 : 0, brow: t > m.keluar && t < m.meringis ? 0.6 : 0 };
    const pose: Pose = { a: late ? REST_A : mix(REST_A, NOTE_A, note), b: late ? mix(REST_B, { x: 2.0, y: -8.1 }, tape) : mix(mix(REST_B, { x: -2.3, y: -6.0 }, point), { x: PEN_B.x + pen, y: PEN_B.y + pen }, note), turn: point > 0.5 ? 1 : 0 };
    const book = note > 0.05 ? <g opacity={note}><rect x={-0.95 * H0 / 7.4} y={-5.1 * H0 / 7.4} width={0.75 * H0 / 7.4} height={0.95 * H0 / 7.4} rx={6} fill={ISO.sun[1]} /><rect x={-0.88 * H0 / 7.4} y={-5.0 * H0 / 7.4} width={0.6 * H0 / 7.4} height={0.75 * H0 / 7.4} fill={WHITE} />
      {[0, 1, 2].map((i) => <rect key={i} x={-0.84 * H0 / 7.4} y={(-4.9 + i * 0.2) * H0 / 7.4} width={0.5 * H0 / 7.4 * clamp01((t - m.tulis - i * 0.6) / 0.6)} height={4} fill={G2} />)}</g> : null;
    things.push(who("sarmin", x, y, <Person o={SARMIN} H={H0 * 1.02} amb={amb} seed={1} f={f} p={pose} held={book} />));
  }
  // the jamaah: two come in to wonder, then the queue of three forms on "antrean"; one puts a phone in the rack at the end
  const qIn = (i: number) => walkTo(t, m.antrean - 0.2 + i * 0.35, m.antrean + 1.4 + i * 0.35, [3.6 + i * 0.4, 2.4 + i * 0.3], [1.55 + i * 0.5, 0.95 + i * 0.4]);
  const people: [Outfit, number][] = [[JAMAAH_A, 0], [JAMAAH_B, 1], [JAMAAH_C, 2]];
  if (t >= m.kira - 0.3 && t < m.meringis + 0.3) {
    people.forEach(([o, i]) => {
      const early = t < m.antre, show = early ? i < 2 : true;
      if (!show) return;
      const pos = early ? walkTo(t, m.kira - 0.3 + i * 0.3, m.kira + 1.2 + i * 0.3, [3.9 + i * 0.4, 2.3], [1.75 + i * 0.7, 0.95 + i * 0.4]) : t < m.antrean - 0.2 && i < 2 ? { x: 1.75 + i * 0.7, y: 0.95 + i * 0.4, step: 0 } : qIn(i);
      const sag = ramp(t, m.lima, m.menit + 0.4) * (t < m.keluar + 1.4 ? 1 : 0);
      const tap = t > m.antrean + 2 && t < m.keluar ? Math.max(0, Math.sin(tt * TAU * (5 + i))) * 0.12 : 0;
      things.push(who(`j${i}`, pos.x, pos.y, <Person o={o} H={HP * (0.97 + i * 0.03)} amb={amb} seed={5 + i} f={{ mouth: sag > 0.5 ? "worry" : early ? "flat" : "smile", look: -1, brow: sag * 0.8 }}
        p={{ step: pos.step, bob: tap - sag * 0.15, nod: sag, a: early && i === 0 ? { x: -0.6, y: -5.9 } : REST_A, b: REST_B }} />));
    });
  }
  if (t >= m.rak - 0.5) {
    const give = win(t, m.rakW - 0.4, m.rakW + 1.4, 0.4);
    things.push(who("j0", 2.75, 1.05, <Person o={JAMAAH_A} H={HP * 0.97} amb={amb} seed={5} f={{ mouth: "smile", look: -1 }} p={{ a: mix(REST_A, { x: -1.3, y: -4.6 }, give), b: REST_B }}
      held={give > 0.05 ? <Phone x={-1.3 * give - 1.25 * (1 - give)} y={-4.9 * give - 3.4 * (1 - give)} u={HP * 0.97 / 7.4} k={0.3} /> : null} />));
  }
  const tape = ramp(t, m.tempel, m.tempel + 0.25);
  return (
    <g>
      {room(<>
        <Box a={[-1.3, -0.2, -0.2]} b={[4.7, 4.4, 0]} tones={ISO.plastic} />
        <FloorJoints x0={-1.0} x1={4.6} y0={0} y1={4.4} step={0.4} color={ISO.plastic[2]} />
        <Box a={[-1.3, -0.25, 0]} b={[4.7, 0, 3.0]} tones={ISO.wall} />
        <Box a={[-1.3, -0.25, 0]} b={[-1.0, 4.4, 3.0]} tones={ISO.wall} />
        <g transform={planeXZ(0, U, O)}>
          <rect x={-1.0} y={0} width={5.7} height={1.3} fill={ISO.water[0]} />
          <Joints x0={-1.0} x1={4.7} z0={0} z1={1.3} step={0.25} color={ISO.water[1]} />
          <rect x={-1.0} y={1.3} width={5.7} height={0.04} fill={ISO.water[2]} />
          {/* the clock between the doors */}
          <g transform={`translate(1.175 2.38)`}>
            <circle r={0.16} fill={G2} /><circle r={0.14} fill={WHITE} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-0.005} y={0.11} width={0.01} height={0.025} fill={G2} transform={`rotate(${i * 30})`} />)}
            <line x1={0} y1={0} x2={0.07 * Math.sin(((7 + minute / 60) / 12) * TAU)} y2={0.07 * Math.cos(((7 + minute / 60) / 12) * TAU)} stroke={G1} strokeWidth={0.016} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0.11 * Math.sin((minute / 60) * TAU)} y2={0.11 * Math.cos((minute / 60) * TAU)} stroke={G1} strokeWidth={0.01} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0.115 * Math.sin(tt * TAU * 60)} y2={0.115 * Math.cos(tt * TAU * 60)} stroke={RED} strokeWidth={0.005} />
            {t > m.masuk2 - 0.1 && t < m.meringis && <path d={`M 0 0 L 0 0.125 A 0.125 0.125 0 0 1 ${0.125 * Math.sin(((minute - 20) / 60) * TAU + (20 / 60) * TAU)} ${0.125 * Math.cos(((minute - 20) / 60) * TAU + (20 / 60) * TAU)} Z`} fill={YELLOW} opacity={0.35} transform={`rotate(${-(20 / 60) * 360 + 0})`} />}
          </g>
          {/* the second sign, taped above the rack on "menempel" */}
          {tape > 0 && <g transform={`translate(2.38 1.38) scale(${0.6 + 0.4 * tape}) translate(-2.38 -1.38)`} opacity={tape}>
            <rect x={2.15} y={1.22} width={0.46} height={0.32} fill={WHITE} />
            <rect x={2.34} y={1.52} width={0.08} height={0.03} fill={ISO.sand[0]} />
            <WallText x={2.38} z={1.41} size={0.06} fill={G1}>TITIP HP</WallText>
            <WallText x={2.38} z={1.3} size={0.06} fill={RED}>DI SINI</WallText>
          </g>}
        </g>
        <Door x={DOOR.x2} deg={0} label="WC 2" busy={1} />
      </>)}
      <Door x={DOOR.x1} deg={deg} sign label="WC 1" busy={busy} />
      <Ordered things={things} />
      {room(<>
        {/* thought bubbles: "soal adab?" and the phone falling into a kloset */}
        <Thought at={P(1.75, 0.95, 2.05)} k={win(t, m.adab - 0.1, m.antre - 0.3)} tt={tt}><text x={0} y={18} fontSize={50} textAnchor="middle" fill={G1} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 700 }}>adab?</text></Thought>
        <Thought at={P(2.45, 1.35, 2.1)} k={win(t, m.cemplung - 0.1, m.antre - 0.3)} tt={tt}>
          <ellipse cx={0} cy={36} rx={62} ry={18} fill={WHITE} stroke={G3} strokeWidth={5} /><ellipse cx={0} cy={36} rx={44} ry={11} fill={ISO.water[0]} />
          <g transform={`translate(0 ${-30 + 50 * ((tt * 6) % 1)}) rotate(${30 * ((tt * 6) % 1)})`}><rect x={-14} y={-24} width={28} height={48} rx={6} fill={G1} /><rect x={-10} y={-19} width={20} height={36} rx={3} fill={ISO.water[0]} /></g>
        </Thought>
      </>)}
    </g>
  );
};

/** a round thought bubble on a point, with two little puffs under it (k: 0..1) */
const Thought: React.FC<{ at: P2; k: number; tt: number; children: React.ReactNode }> = ({ at, k, tt, children }) => k <= 0.01 ? null : (
  <g transform={`translate(${at[0]} ${at[1] - 140 + 6 * Math.sin(tt * TAU * 3)}) scale(${(0.6 + 0.4 * k) * 1.55})`} opacity={k}>
    <circle cx={-40} cy={120} r={12} fill={WHITE} /><circle cx={-20} cy={95} r={18} fill={WHITE} />
    <ellipse cx={0} cy={0} rx={130} ry={88} fill={WHITE} />
    {children}
  </g>
);

// ------------------------------------------------------------------------------------------------------------------------------------------- place 2: the stall
const Bilik: React.FC<Ctx & { show: boolean }> = ({ t, tt, amb, Pl, show }) => {
  const { m } = Pl;
  const kx = KLOSET.x, ky = KLOSET.y;
  const vid = t > m.video - 0.3 && t < m.sunyi ? 1 : 0;
  const press = ramp(t, m.tekan - 0.2, m.tekan + 0.6) * (t < m.rak ? 1 : 0);
  const things: Thing[] = [
    // the kloset: the cistern on the wall, the pedestal, the bowl and the seat (B106 b: the seat at 0.42 m), the lid up against the cistern
    { id: "kloset", a: [kx - 0.25, 0.02, 0], b: [kx + 0.25, ky + 0.22, 0.86], node: <>
      <Box a={[kx - 0.23, 0.02, 0.42]} b={[kx + 0.23, 0.22, 0.8]} tones={ISO.plastic} />
      <Can x={kx} y={0.12} z0={0.8} z1={0.81} r={0.04} tones={ISO.metal} />
      <Box a={[kx - 0.19, 0.2, 0.44]} b={[kx + 0.19, 0.25, 0.86]} tones={ISO.plastic} />
      {/* the bowl and the seat are drawn on Fikri's card while he sits on them (seen from the front); here only when the stall is empty */}
      {!show && <><Can x={kx} y={ky} z0={0} z1={0.34} r={0.13} r1={0.18} tones={ISO.plastic} /><Can x={kx} y={ky} z0={0.34} z1={KLOSET.seat} r={0.21} tones={ISO.plastic} /></>}
    </> },
    // the bucket and its dipper, under the tap on the left wall
    { id: "ember", a: [0.1, 0.85, 0], b: [0.42, 1.17, 0.36], node: <>
      <Can x={0.26} y={1.01} z0={0} z1={0.3} r={0.13} r1={0.16} tones={ISO.leaf} />
      <ellipse cx={P(0.26, 1.01, 0.28)[0]} cy={P(0.26, 1.01, 0.28)[1]} rx={0.135 * U * 1.2} ry={0.135 * U * 0.6} fill={ISO.water[1]} />
      <g transform={`translate(${P(0.3, 0.98, 0.29)[0]} ${P(0.3, 0.98, 0.29)[1] + 3 * Math.sin(tt * TAU * 4)})`}><ellipse rx={30} ry={15} fill={ISO.brass[1]} /><rect x={10} y={-6} width={60} height={12} rx={6} fill={ISO.brass[2]} /></g>
    </> },
  ];
  let sitter: React.ReactNode = null;
  if (show) {
    const scroll = Math.sin(tt * TAU * 12) * 0.08;
    const laugh = vid ? Math.max(0, Math.sin(tt * TAU * 18)) : 0;
    const f: Face = press > 0.2 ? { squeeze: 0.8, strain: press * 0.8, mouth: "wince", glow: 1 } : { mouth: vid ? (laugh > 0.5 ? "grin" : "open") : "flat", look: 0, glow: 1, eye: 0.85 };
    sitter = (<Stand at={P(kx + 0.15, ky + 0.15, 0)}><Person o={FIKRI} H={HP} amb={amb} seed={3} f={f} p={{ seat: "chair", bowl: press > 0.1 ? ISO.organ[1] : ISO.water[0], bob: 0.02 * laugh, a: { x: PHONE_A.x, y: PHONE_A.y + 0.45 + scroll }, b: { x: PHONE_B.x, y: PHONE_B.y + 0.5 } }}
      held={<Phone x={0} y={-3.95 + scroll} u={HP / 7.4} k={1} />} /></Stand>);
  }
  const drip = (((tt * 2.5) % 1) + 1) % 1, dp = P(0.1, 1.0, 0.62 - drip * 0.34);
  return (
    <g>
      <Box a={[-0.25, -0.2, -0.2]} b={[2.1, 2.4, 0]} tones={ISO.plastic} />
      <FloorJoints x0={0} x1={2.1} y0={0} y1={2.4} step={0.3} color={ISO.plastic[2]} />
      <Box a={[-0.25, -0.25, 0]} b={[2.1, 0, 2.4]} tones={ISO.sand} />
      <Box a={[-0.25, -0.25, 0]} b={[0, 2.4, 2.4]} tones={ISO.sand} />
      <g transform={planeXZ(0, U, O)}><Joints x0={0} x1={2.1} z0={0} z1={2.4} step={0.3} color={ISO.sand[1]} />
        {/* the vent high on the back wall: louvres and the light through them */}
        <rect x={1.3} y={1.85} width={0.45} height={0.3} fill={G4} />{[0, 1, 2, 3].map((i) => <rect key={i} x={1.32} y={1.88 + i * 0.07} width={0.41} height={0.03} fill={G3} />)}
        <rect x={0.2} y={1.55} width={0.06} height={0.04} fill={ISO.metal[2]} /><path d="M 0.23 1.55 q 0 -0.12 0.06 -0.12" stroke={ISO.metal[2]} strokeWidth={0.02} fill="none" />
      </g>
      <g transform={planeYZ(0, U, O)}><Joints x0={0} x1={2.4} z0={0} z1={2.4} step={0.3} color={ISO.sand[1]} /></g>
      <polygon points={ptsAttr([P(1.3, 0, 2.15), P(1.75, 0, 2.15), P(1.95, 1.2, 0), P(1.15, 1.2, 0)])} fill={WHITE} opacity={0.08 + 0.03 * Math.sin(tt * TAU * 2)} />
      <Box a={[0, 0.95, 0.62]} b={[0.12, 1.05, 0.68]} tones={ISO.metal} />
      <ellipse cx={dp[0]} cy={dp[1]} rx={5} ry={8} fill={ISO.water[0]} opacity={1 - drip} />
      <rect x={P(1.4, 1.6, 0)[0] - 30} y={P(1.4, 1.6, 0)[1] - 10} width={60} height={20} rx={4} fill={G3} />
      <Ordered things={things} />
      {sitter}
      {/* the sounds of the video on his phone: notes and play marks rising, until "sunyi" */}
      {vid > 0 && [0, 1, 2, 3].map((i) => { const ph = (((tt * 4 + i / 4) % 1) + 1) % 1, p = P(kx + 0.15, ky + 0.3, 1.35 + ph * 0.6); return (
        <g key={i} transform={`translate(${p[0] + (i % 2 ? 60 : -60) * ph} ${p[1]}) scale(${0.8 + 0.4 * ph})`} opacity={Math.sin(Math.PI * ph)}>
          {i % 2 ? <path d="M -14 -18 L 18 0 L -14 18 Z" fill={WHITE} /> : <g><circle cx={-8} cy={14} r={10} fill={WHITE} /><rect x={0} y={-22} width={5} height={36} fill={WHITE} /><path d="M 0 -22 q 16 4 18 18" stroke={WHITE} strokeWidth={5} fill="none" /></g>}
        </g>); })}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------------- place 3: the prayer hall
const Ruang: React.FC<Ctx> = ({ t, tt, amb, Pl }) => {
  const { m } = Pl;
  const ringis = win(t, m.ringis - 0.1, m.ringis + 1.6, 0.2), talk = t > m.nggak && t < m.nggak + 1.2 ? t - m.nggak : 0;
  const offer = ramp(t, m.sodor, m.sodor + 0.6), shock = ramp(t, m.lebih, m.lebih + 0.3);
  const fx = 1.6, fy = 1.25, sx = 2.6, sy = 1.55;
  const things: Thing[] = [
    { id: "bantal", a: [fx - 0.35, fy - 0.2, 0], b: [fx + 0.35, fy + 0.2, 0.1], node: <Box a={[fx - 0.35, fy - 0.2, 0]} b={[fx + 0.35, fy + 0.2, 0.1]} tones={ISO.sand} /> },
    { id: "tiang", a: [3.95, 0.35, 0], b: [4.25, 0.65, 3.2], node: <Box a={[3.95, 0.35, 0]} b={[4.25, 0.65, 3.2]} tones={ISO.brass} /> },
    { id: "kotak-amal", a: [-0.65, 0.15, 0], b: [-0.2, 0.5, 0.55], node: <><Box a={[-0.65, 0.15, 0]} b={[-0.2, 0.5, 0.55]} tones={ISO.soil} /><Box a={[-0.5, 0.3, 0.55]} b={[-0.35, 0.34, 0.556]} tones={ISO.dark} /></> },
    who("fikri-lantai", fx, fy, <Person o={FIKRI} H={HP} amb={amb} seed={3} f={{ squeeze: ringis > 0.5 ? 1 : 0, mouth: ringis > 0.3 ? "wince" : talk ? "smile" : shock > 0.5 ? "open" : "worry", talk, strain: ringis * 0.6, eye: 1 + 0.25 * shock, brow: -0.6 * ringis + 0.5 * shock }}
      p={{ seat: "floor", lean: -0.9 + 0.5 * shock, a: KNEE_A, b: mix(KNEE_B, HIP_B, Math.max(ringis, ramp(t, m.miring, m.miring + 0.5) * 0.6)) }} />, true),
    who("sarmin-lantai", sx, sy, <Person o={SARMIN} H={HP * 1.02} amb={amb} seed={1} f={{ mouth: offer > 0.5 ? "smile" : "worry", look: -1, brow: 0.5 }} p={{ seat: "floor", turn: -0.6, a: KNEE_A, b: mix(KNEE_B, OFFER_B, offer) }}
      held={offer > 0.05 ? <Phone x={lerp(1.1, OFFER_B.x, offer)} y={lerp(-1.2, OFFER_B.y, offer) - 0.45} u={HP * 1.02 / 7.4} k={offer} /> : null} />, true),
    who("jamaah-baca", 3.1, 0.75, <Person o={JAMAAH_C} H={HP * 0.95} amb={amb} seed={7} f={{ mouth: "flat", eye: 0.4, look: 0 }} p={{ seat: "floor", nod: 0.3 + 0.15 * Math.sin(tt * TAU * 2), a: { x: -0.3, y: -3.6 }, b: { x: 0.3, y: -3.6 } }}
      held={<g><rect x={-0.55 * HP * 0.95 / 7.4} y={-4.15 * HP * 0.95 / 7.4} width={1.1 * HP * 0.95 / 7.4} height={0.7 * HP * 0.95 / 7.4} rx={4} fill={ISO.leaf[2]} /><rect x={-0.03 * HP * 0.95 / 7.4} y={-4.15 * HP * 0.95 / 7.4} width={0.06 * HP * 0.95 / 7.4} height={0.7 * HP * 0.95 / 7.4} fill={WHITE} /></g>} />, true),
  ];
  const lit = Math.floor(tt * 60) % 2 === 0;
  return (
    <g>
      <Box a={[-1.3, -0.2, -0.2]} b={[4.7, 4.4, 0]} tones={ISO.leaf} />
      {/* the saf lines of the carpet */}
      {[0.9, 2.1, 3.3].map((y) => <polygon key={y} points={ptsAttr([P(-1.0, y, 0), P(4.7, y, 0), P(4.7, y + 0.07, 0), P(-1.0, y + 0.07, 0)])} fill={WHITE} opacity={0.3} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${P(-0.6 + i * 0.75, 0.9, 0)[0]} ${P(-0.6 + i * 0.75, 0.9, 0)[1]} Q ${P(-0.25 + i * 0.75, 0.3, 0)[0]} ${P(-0.25 + i * 0.75, 0.3, 0)[1]} ${P(0.1 + i * 0.75, 0.9, 0)[0]} ${P(0.1 + i * 0.75, 0.9, 0)[1]}`} fill="none" stroke={ISO.leaf[2]} strokeWidth={5} opacity={0.6} />)}
      <Box a={[-1.3, -0.25, 0]} b={[4.7, 0, 3.2]} tones={ISO.wall} />
      <Box a={[-1.3, -0.25, 0]} b={[-1.0, 4.4, 3.2]} tones={ISO.wall} />
      {/* the mihrab: a real niche in the wall (B106 d), an arch over it and an eight-point star */}
      <IsoCavity id="mihrab" a={[1.45, -0.7, 0]} b={[2.55, 0, 2.3]} u={U} o={O} tones={ISO.cloudWhite}>
        <Box a={[1.6, -0.6, 0]} b={[2.4, -0.1, 0.02]} tones={ISO.brass} />
      </IsoCavity>
      <g transform={planeXZ(0, U, O)}>
        <path d="M 1.35 2.3 L 1.35 2.45 Q 2.0 3.05 2.65 2.45 L 2.65 2.3 L 2.55 2.3 L 2.55 2.42 Q 2.0 2.92 1.45 2.42 L 1.45 2.3 Z" fill={ISO.brass[1]} />
        <rect x={1.35} y={0} width={0.1} height={2.3} fill={ISO.brass[1]} /><rect x={2.55} y={0} width={0.1} height={2.3} fill={ISO.brass[2]} />
        {[0, 45].map((r) => <rect key={r} x={-0.12} y={-0.12} width={0.24} height={0.24} fill={ISO.brass[0]} transform={`translate(0.3 2.4) rotate(${r})`} opacity={0.9} />)}
        {/* the prayer-time board: a dark panel, the time in LED digits, the colon blinking on the loop clock */}
        <rect x={2.95} y={1.65} width={1.35} height={0.8} rx={0.03} fill={G1} />
        <WallText x={3.62} z={2.08} size={0.26} fill={YELLOW} mono>{lit ? "19:42" : "19 42"}</WallText>
        {["SBH", "DZH", "ASR", "MGB", "ISY"].map((s, i) => <g key={s}><rect x={3.0 + i * 0.255} y={1.7} width={0.23} height={0.22} rx={0.02} fill={i === 4 ? ISO.leaf[1] : G2} /><WallText x={3.115 + i * 0.255} z={1.78} size={0.07} fill={WHITE} mono>{s}</WallText></g>)}
      </g>
      <Ordered things={things} />
      {ringis > 0.05 && (() => { const p = P(fx, fy, 0); return <g transform={`translate(${p[0] + 120} ${p[1] - 70})`} opacity={ringis}>{[0, 1, 2, 3, 4].map((i) => { const a = -0.6 + i * 0.45; return <line key={i} x1={Math.cos(a) * 60} y1={Math.sin(a) * 60} x2={Math.cos(a) * (95 + 10 * Math.sin(tt * TAU * 8))} y2={Math.sin(a) * (95 + 10 * Math.sin(tt * TAU * 8))} stroke={RED} strokeWidth={9} strokeLinecap="round" />; })}</g>; })()}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------------- screen overlays
/** the study card Pak Sarmin shows (fakta): the source, then the two bars of "more than five minutes" on "lebih" */
const StudyCard: React.FC<{ t: number; a: number; bars: number; out: number }> = ({ t, a, bars, out }) => {
  const k = ramp(t, a, a + 0.4) * (1 - ramp(t, out - 0.3, out));
  if (k <= 0.01) return null;
  const row = (label: string, pct: number, y: number, tone: string) => (
    <g transform={`translate(0 ${y})`}>
      <text x={60} y={0} fontSize={36} fill={G1} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>{label}</text>
      <rect x={60} y={16} width={560} height={40} rx={20} fill={G4} />
      <rect x={60} y={16} width={560 * (pct / 40) * bars} height={40} rx={20} fill={tone} />
      <text x={70 + 560 * (pct / 40) * bars + 16} y={48} fontSize={38} fill={G1} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 700 }} opacity={bars}>{`${pct} %`}</text>
    </g>
  );
  return (
    <g transform={`translate(${140} ${470 - 40 * (1 - k)})`} opacity={k}>
      <rect x={0} y={0} width={800} height={bars > 0.01 ? 430 : 200} rx={34} fill={WHITE} />
      <rect x={0} y={0} width={800} height={92} rx={34} fill={ISO.water[1]} /><rect x={0} y={58} width={800} height={34} fill={ISO.water[1]} />
      <text x={40} y={62} fontSize={40} fill={WHITE} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 700 }}>PLOS One · 2025</text>
      <text x={40} y={150} fontSize={34} fill={G2} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>125 orang dewasa</text>
      {bars > 0.01 && <g opacity={bars}>
        <text x={40} y={222} fontSize={34} fill={G2} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>duduk lebih dari 5 menit:</text>
        {row("main HP", 37, 268, RED)}{row("tanpa HP", 7, 348, G3)}
      </g>}
    </g>
  );
};
/** the stopwatch over the stall: the minutes run fast; past five minutes it turns red (wasir) */
const Stopwatch: React.FC<{ secs: number; k: number }> = ({ secs, k }) => {
  if (k <= 0.01) return null;
  const mm = Math.floor(secs / 60), ss = Math.floor(secs % 60), red = secs >= 300;
  return (
    <g transform={`translate(862 520) scale(${0.7 + 0.3 * k})`} opacity={k}>
      <rect x={-22} y={-150} width={44} height={36} rx={8} fill={G2} />
      <circle r={118} fill={red ? RED : G1} /><circle r={96} fill={WHITE} />
      <line x1={0} y1={0} x2={78 * Math.sin((secs / 60) * TAU)} y2={-78 * Math.cos((secs / 60) * TAU)} stroke={red ? RED : G1} strokeWidth={8} strokeLinecap="round" />
      <text x={0} y={60} fontSize={40} textAnchor="middle" fill={G1} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>{`${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`}</text>
    </g>
  );
};
/** the lens (B2, B27.6: the narration goes "di bawah sana"): a dark lab circle grows from the seat; soft vessels swell red under the pressing seat */
const Lens: React.FC<{ from: P2; k: number; press: number; tt: number }> = ({ from, k, press, tt }) => {
  if (k <= 0.01) return null;
  const cx = 540, cy = 860, r = 300 * k, x = lerp(from[0], cx, k), y = lerp(from[1], cy, k);
  const swell = press * (0.85 + 0.15 * Math.sin(tt * TAU * 6));
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={WHITE} strokeWidth={6} opacity={0.6 * k} />
      <clipPath id="lensa-pembuluh"><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r + 10} fill={WHITE} />
      <g clipPath="url(#lensa-pembuluh)">
        <rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill={G1} />
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={x - r + i * 50} y1={y - r} x2={x - r + i * 50} y2={y + r} stroke={G2} strokeWidth={2} />)}
        {Array.from({ length: 13 }, (_, i) => <line key={`h${i}`} x1={x - r} y1={y - r + i * 50} x2={x + r} y2={y - r + i * 50} stroke={G2} strokeWidth={2} />)}
        <g transform={`translate(${x} ${y}) scale(${k})`}>
          {/* the seat edge pressing down from above */}
          <rect x={-260} y={-250 + 50 * press} width={520} height={70} rx={35} fill={WHITE} />
          {[-150, 0, 150].map((dx) => <path key={dx} d={`M ${dx} ${-150 + 40 * press} l 0 ${60} m -22 -22 l 22 22 l 22 -22`} stroke={YELLOW} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={press} />)}
          {/* three soft vessels: they swell and darken as the pressure stays */}
          {[-1, 0, 1].map((i) => <path key={i} d={`M -230 ${40 + i * 70} C -120 ${40 + i * 70 - 30 * swell} 120 ${40 + i * 70 + 30 * swell} 230 ${40 + i * 70}`} stroke={ISO.organ[i === 0 ? 1 : 0]} strokeWidth={30 + 26 * swell} fill="none" strokeLinecap="round" />)}
          {[-1, 0, 1].map((i) => <path key={`c${i}`} d={`M -230 ${40 + i * 70} C -120 ${40 + i * 70 - 30 * swell} 120 ${40 + i * 70 + 30 * swell} 230 ${40 + i * 70}`} stroke={RED} strokeWidth={8 + 10 * swell} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * press} />)}
        </g>
      </g>
      <g opacity={k}><rect x={x - 170} y={y + r - 70} width={340} height={56} rx={28} fill={BLACK} /><text x={x} y={y + r - 31} fontSize={34} textAnchor="middle" fill={WHITE} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>pembuluh darah</text></g>
    </g>
  );
};
/** the panel wipe that hides the cut from the hall to the stall (the corridor lies between them on the strip) */
const Wipe: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = (t - (at - 0.4)) / 0.6;
  if (k <= 0 || k >= 1) return null;
  const x = W * 1.1 - k * W * 2.3;
  return <g><rect x={x} y={0} width={W * 1.15} height={H} fill={ISO.water[1]} /><rect x={x - 26} y={0} width={26} height={H} fill={YELLOW} /><rect x={x + W * 1.15} y={0} width={26} height={H} fill={YELLOW} /></g>;
};

const KICKER: Record<string, string> = { protes: "REMAJA MASJID", kira: "KATA JAMAAH", antre: "HABIS ISYA", catat: "PAK RT MENCATAT", meringis: "BELAKANGAN", fakta: "PENELITIAN DOKTER", wasir: "DUDUK KELAMAAN", rak: "SEKARANG" };

/** One place of the strip, clipped to its own span so its walls never spill into the next place. */
const Place: React.FC<{ at: number; id: string; children: React.ReactNode }> = ({ at, id, children }) => (
  <g transform={`translate(${at} 0)`}>
    <defs><clipPath id={`tempat-${id}`}><rect x={540 - SPAN / 2} y={-4000} width={SPAN} height={10000} /></clipPath></defs>
    <g clipPath={`url(#tempat-${id})`}>{children}</g>
  </g>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ story: s }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const Pl = React.useMemo(() => makePlan(s), [s]);
  const { m } = Pl, cam = Pl.cam(t), sw = Pl.setW(t);
  const tt = loopClock(t, Pl.total, 60), amb = tt / 60;
  const beat = s.beats.find((b) => t >= Pl.beat(b.id).a && t < Pl.beat(b.id).b) ?? s.beats[s.beats.length - 1];
  const bt = t - Pl.beat(beat.id).a;
  const near = (x: number) => Math.abs(cam.x - (x + 540)) < SPAN * 1.1 / Math.min(1, cam.zoom);
  const speed = Math.abs(Pl.cam(t + 1 / FPS).x - cam.x) * cam.zoom;
  const ctx: Ctx = { t, tt, amb, Pl, sw };
  const showFikri = (t >= m.dari - 0.6 && t < m.catat + 0.5) || (t >= m.wasir - 0.6 && t < m.rak + 0.5);
  const seat = toScreen(cam, [PLACE.bilik + P(KLOSET.x, KLOSET.y, KLOSET.seat)[0], P(KLOSET.x, KLOSET.y, KLOSET.seat)[1]]);
  const lensK = win(t, m.tekan - 0.35, m.rak - 0.1, 0.45);
  const press = ramp(t, m.tekan, m.pembuluh + 0.8);
  const watchSecs = t < m.catat ? 140 + (t - m.dari) * 95 : 270 + Math.max(0, t - m.duduk) * 14;
  const watchK = win(t, m.dari + 0.5, m.catat, 0.3) + win(t, m.duduk - 0.2, m.rak, 0.3);
  const pills: { text: string; x: number; y: number; from: number; to: number }[] = [
    { text: "15 menit", x: 540, y: 1380, from: m.lima - 0.05, to: m.meringis - 0.2 },
    { text: "> 5 menit", x: 540, y: 1380, from: m.lima5 - 0.05, to: m.wasir - 0.3 },
    { text: "Risiko wasir +46 %", x: 540, y: 1380, from: m.empat - 0.05, to: m.rak - 0.2 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect width={W} height={H} fill={STEAM} />
        {sw < 1 && <g opacity={1 - sw}><PvcBackdrop tt={tt} /></g>}
        <g transform={layerTransform(cam, 1)}>
          {near(PLACE.ruang) && <Place at={PLACE.ruang} id="ruang"><Ruang {...ctx} /></Place>}
          {near(PLACE.serambi) && <Place at={PLACE.serambi} id="serambi"><Serambi {...ctx} /></Place>}
          {near(PLACE.bilik) && <Place at={PLACE.bilik} id="bilik"><Bilik {...ctx} show={showFikri} /></Place>}
        </g>
        {speed > 30 && <g opacity={clamp01((speed - 30) / 60) * 0.6}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={200 + i * 190 + (i % 3) * 40} width={W} height={6 + (i % 2) * 6} fill={WHITE} />)}</g>}
        <Stopwatch secs={watchSecs} k={clamp01(watchK)} />
        <Lens from={seat} k={lensK} press={press} tt={tt} />
        <StudyCard t={t} a={m.riset - 0.05} bars={ramp(t, m.lebih - 0.05, m.lebih + 0.6)} out={m.wasir - 0.2} />
        {pills.filter((p) => t >= p.from && t < p.to).map((p) => <Pill key={p.text} text={p.text} x={p.x} y={p.y} fs={62} t={t} start={p.from} />)}
        <Wipe t={t} at={m.wasir - 0.07} />
        {beat.kind !== "hook" && beat.kind !== "sting" && beat.kind !== "outro" && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={bt} />}
        <HookText op={t < m.revealEnd ? 1 - ramp(t, m.reveal, m.reveal + 0.6) : Pl.loopWeight(t) > 0 ? ramp(t, Pl.total - 0.5, Pl.total) : 0} />
        {beat.kind !== "hook" && beat.kind !== "outro" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
