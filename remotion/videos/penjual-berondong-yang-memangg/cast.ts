/* Penjual berondong dan tabung besi: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: at the edge of a village field after school, Bang Juned turns a locked black iron drum of rice over a clay brazier; Mas Tegar,
   the chip seller next to him, laughs that the rice will burn; ten minutes on, Juned fits the long sack to the drum's mouth, lifts his hammer and knocks the lid
   open: DOR. The water in every grain had become steam at about twelve times the air's pressure; let go at once, it swells every grain into puffed rice.
   Every person was written new for this topic (B89), all male (ian 2026-12-02), all heads white (B46 i), the ricks face (B90).
   Blocking from above (x to the screen right, z to the camera):
      the puffing machine: the brazier at (0, 0), the drum's axis along x at height 0.78 from x -0.45 to 0.45, its lid on the +x end, the crank on the -x end;
      Juned turns the crank from (-0.95, 0.65); the sack catcher (a wire hoop and a long woven sack) lies along +x from x 1.0 to 3.0 at z 0;
      the glass berondong cabinet behind at (-0.3, -1.3); the basin of raw rice at (-1.5, -0.45);
      Tegar's chip stand (stacked chip tins on a plank stand, a bamboo frame with hanging chip packets) at x -3.0 .. -1.8, z -0.75 .. -0.25, Tegar in front of it;
      the three schoolboys come in along the field from x 6 and stand round the machine; the shade tree, the goal and the houses are background.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, orbit, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 46.04, LOOP_AT = 45.34;   // the voice ends at 45.34 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video) --------------------------------------------------------------------------------------
/** Bang Juned, the puffed-rice seller: a working vest over a yellow tee, an orange towel round his neck, side-parted hair, sandals */
export const JUNED: Person = { role: "penjual", skin: "#ffffff", hair: "belah", hairColor: "#2a1e18", shirt: "#ffd23f", shirt2: "#33357a", garment: "vest", pants: "#4f6b3a", shoe: "#e8e0cc", build: "normal", rag: "#ff6b4a", headAspect: 0.87, head: "kotak", eyeSize: 0.85, mouthW: 1.2, stubble: true, brow: "tebal", face: "ricks" };
/** Mas Tegar, the chip seller next to him: a red shirt, a teal rag on the shoulder (a seller, B120), glasses (the one in five), spiky hair, slim */
export const TEGAR: Person = { role: "penjual", skin: "#ffffff", hair: "jabrik", hairColor: "#3a1f12", shirt: "#e8453c", shirt2: "#ffe9c2", garment: "buttons", pants: "#2f3b5a", shoe: "#ffd447", build: "slim", rag: "#3cc4b0", glasses: true, headAspect: 0.84, head: "lancip", eyeGap: 1.15, mark: "tahi", brow: "lengkung", face: "ricks" };
/** three schoolboys on their way home (pelajar, B120): the white-and-red primary school clothes, each with his own neat hair, cap or none, bag and face (B121) */
export const ANAK1: Person = { role: "pelajar", skin: "#ffffff", hair: "short", hairColor: "#1d1a24", hat: "cap", hatColor: "#d6303a", shirt: "#f7f7f2", shirt2: "#d6303a", garment: "school", pants: "#d6303a", shoe: "#2b2d3c", build: "slim", backpack: "#2f7fd8", headAspect: 0.9, eyeSize: 1.25, eyeHigh: -0.8, mark: "bintik", brow: "pendek", face: "ricks" };
export const ANAK2: Person = { role: "pelajar", skin: "#ffffff", hair: "cepak", hairColor: "#5a3418", shirt: "#f7f7f2", shirt2: "#d6303a", garment: "school", pants: "#d6303a", shoe: "#f4efe2", build: "round", backpack: "#ffd447", headAspect: 0.95, head: "lebar", eyeGap: 0.85, lids: 0.2, mouthW: 0.85, brow: "kacang", face: "ricks" };
export const ANAK3: Person = { role: "pelajar", skin: "#ffffff", hair: "fringe", hairColor: "#2a1a12", shirt: "#f7f7f2", shirt2: "#d6303a", garment: "school", pants: "#d6303a", shoe: "#c9302c", build: "normal", backpack: "#8a5cd8", headAspect: 0.88, head: "lonjong", eyeHigh: 0.6, mark: "lesung", brow: "lurus", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const DRUM = { x: 0, y: 0.78, r: 0.2, half: 0.45 };          // the drum's centre, radius and half length along x
export const MOUTH: Pt = [DRUM.half + 0.04, DRUM.y, 0];              // the lid end
export const CRANK_X = -0.66, CRANK_R = 0.16;
export const J_AT: [number, number] = [-0.95, 0.65], J_MOUTH: [number, number] = [0.95, 0.7];
export const T_AT: [number, number] = [-2.4, 0.15], T_NEAR: [number, number] = [-1.3, 1.25];   // in front of Juned, left of him: reached before "Kok nggak dibuka-buka?" (B116 c)
export const HOOP_REST: Pt = [1.05, 0.05, 0];                         // the sack's wire hoop lying on the grass
export const SACK_END: Pt = [3.0, 0.16, 0];                           // the sack's far (open) end
export const CABINET = { x: -0.3, z: -1.3 }, BASIN: Pt = [-1.5, 0, -0.45];
export const STAND = { x: -2.4, z: -0.5 }, HAMMER_REST: Pt = [0.95, 0.03, 0.28];
const K1_AT: [number, number] = [2.4, 1.6], K2_AT: [number, number] = [0.5, 1.75], K3_AT: [number, number] = [2.6, 1.15];
/** the queue at the end, off to the front left of Juned: the boys line up while the cut-away hides the field, Tegar takes the front on "Sekarang" */
export const Q: [number, number][] = [[-1.6, 1.3], [-2.0, 1.8], [-2.4, 2.3], [-2.8, 2.8]];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  { id: "the puffing machine", x: [-0.72, 0.72], z: [-0.35, 0.35] },
  { id: "the sack catcher", x: [0.62, 3.05], z: [-0.3, 0.3] },
  box("the berondong cabinet", CABINET.x, CABINET.z, 0.6, 0.25), box("the basin of rice", BASIN[0], BASIN[2], 0.24, 0.24),
  box("the chip stand", STAND.x, STAND.z, 0.6, 0.25), box("the left bamboo pole", -3.05, -0.85, 0.06, 0.06), box("the right bamboo pole", -1.75, -0.85, 0.06, 0.06),
  box("the shade tree", -5.6, -2.8, 0.45, 0.45),
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  memanggang: wa("memanggang"), tabung: wa("tabung"), besi: wa("besi."),
  tabungnya: wa("Tabungnya"), dikunci: wa("dikunci"), diputar: wa("diputar"), api: wa("api,"), pinggir: wa("pinggir"), lapangan: wa("lapangan,"), pas: wa("pas"), jam: wa("jam"), sekolah: wb("sekolah."),
  mas: wa("Mas"), tegar: wa("Tegar,"), pedagang: wa("pedagang"), keripik: wa("keripik"), ketawa: wa("ketawa."), q1: wa("Beras"), gosong: wa("Gosong"), q1e: wb("nanti!"),
  bang1: wa("Bang", 1), diam: wa("diam"), tabung2: wa("Tabung"), diputar2: wa("diputar,"), sepuluh: wa("sepuluh"), menit: wa("menit"), penuh: wb("penuh."), anak: wa("Anak"), menutup: wa("menutup"), kuping: wb("kuping."),
  mas1: wa("Mas", 1), mendekat: wa("mendekat."), q2: wa("Kok"), q2e: wb("-buka?"), bang2: wa("Bang", 2), memasang: wa("memasang"), karung: wa("karung,"), mengangkat: wa("mengangkat"), palu: wa("palu,"), lalu: wa("lalu..."),
  dor: wa("DOR!"),
  karung2: wa("Karung"), menggembung: wa("menggembung."), dalam: wa("dalam"), air: wa("air"), butir: wa("butir"), uap: wa("uap"), menekan: wa("menekan"), dua: wa("dua"), kali: wa("kali"), udara: wb("udara."),
  begitu: wa("Begitu"), tutup: wa("tutup"), mendadak: wa("mendadak,"), uapnya: wa("uapnya"), mengembang: wa("mengembang"), meledak: wa("meledak"), berondong: wa("berondong."),
  mas2: wa("Mas", 2), terpental: wa("terpental"), kaget: wa("kaget."), sekarang: wa("Sekarang"), antre: wa("antre"), depan: wa("depan,"), nonton: wa("nonton"), juned3: wa("Juned", 2), besi2: wb("besi.", 1),
};

// ---------- moving points (hands and the props in them), shared with world.tsx -----------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the cutaway hides the 3D world from "dalam" to "Mas" (the reset of the drum, the lid and the sack happens there) */
export const cutawayAt: [number, number] = [T.dalam - 0.1, T.mas2 - 0.08];
const LOAD = [T.tabung - 0.1, T.diputar - 0.15] as const;   // the drum stands still with its lid open while the insert shows the rice inside (B116 e)
const STOP = T.q2 - 0.1, RESUME = T.dalam + 2.5, SPIN = 2 * Math.PI * 0.55;   // the crank turns about once in two seconds, stops on Tegar's question, when Juned goes to the sack (he is there before he crouches for the hoop)
/** the drum's turn angle at t (radians) */
const turned = (t: number) => (t < LOAD[0] ? t : t < LOAD[1] ? LOAD[0] : t - (LOAD[1] - LOAD[0]));   // seconds of turning so far
export const drumAngle = (t: number) => (t < STOP ? SPIN * turned(t) : t < RESUME ? SPIN * turned(STOP) : SPIN * turned(STOP) + SPIN * (t - RESUME));
/** Juned's hand on the crank knob */
export const CRANK = (t: number): Pt => { const a = drumAngle(t); return [CRANK_X - 0.04, DRUM.y + CRANK_R * Math.cos(a), CRANK_R * Math.sin(a)]; };
/** the lid: 0 shut, 1 thrown open by the hammer (on "DOR"); shut again inside the cut-away */
export const lidOpen = (t: number) => (t >= LOAD[0] && t < T.dikunci + 0.05 ? 1 - sm((t - (T.dikunci - 0.3)) / 0.35) : t < T.dor ? 0 : t < cutawayAt[0] + 1 ? Math.min(1, (t - T.dor) / 0.08) : 0);
/** the latch bar: 0 up (open), 1 down across the lid (locked), on "dikunci" */
export const latchDown = (t: number) => (t >= LOAD[0] && t < T.dikunci + 0.3 ? sm((t - T.dikunci) / 0.25) : t >= T.dor && t < cutawayAt[0] + 1 ? 0 : 1);
/** the rice in the open mouth (B116 e: the word "beras" is seen) */
export const riceShown = (t: number) => t >= LOAD[0] && t < T.dikunci + 0.1;
/** the sack's hoop: lying on the grass, lifted onto the drum's mouth on "memasang karung", back on the grass inside the cut-away */
export const hoopU = (t: number) => (t >= cutawayAt[0] + 1 ? 0 : sm((t - (T.memasang - 0.1)) / 0.7));
export const HOOP = (t: number): Pt => mix(HOOP_REST, [MOUTH[0] + 0.12, MOUTH[1], 0], hoopU(t));
/** how full the sack is blown: 0 flat, about 3 times fat on the bang, settling to a plump sack of puffed rice; flat again after the cut-away */
export const sackBlow = (t: number) => {
  if (t < T.dor || t >= cutawayAt[0] + 1) return 0;
  const u = t - T.dor; return u < 0.12 ? u / 0.12 * 2.6 : 2.6 - 1.2 * sm((u - 0.12) / 1.4);
};
/** the hammer: lying on the grass, picked up on "mengangkat palu", held high, struck down on "DOR", dropped after */
export const HAMMER_LEN = 0.42;
// B116 a: a hand reaches about 0.5 m from the shoulder (about 0.93 m up for Juned): the raised hammer is held out to his right, beside his head, and the blow ends
// with the grip in front of his chest, the head of the hammer on the lid (hammerHead below gives where the head is)
// B116 b: the hammer is one-handed; the free (left) hand reaches out toward the drum at chest height, so on the flat card no arm crosses his face
const HAMMER_FREE = (_t: number): Pt => [J_MOUTH[0] - 0.33, 0.98, J_MOUTH[1] - 0.12];
const HAMMER_UP: Pt = [J_MOUTH[0] + 0.36, 1.3, J_MOUTH[1] + 0.05], LATCH: Pt = [0.9, 1.02, 0.34];
export const HAMMER = (t: number): Pt => {
  if (t < T.mengangkat - 0.25 || t >= cutawayAt[0] + 1) return HAMMER_REST;
  if (t < T.mengangkat + 0.5) return mix(HAMMER_REST, HAMMER_UP, sm((t - (T.mengangkat - 0.25)) / 0.75));
  if (t < T.dor - 0.14) return [HAMMER_UP[0], HAMMER_UP[1] + 0.05 * sm((t - (T.dor - 0.6)) / 0.4), HAMMER_UP[2]];   // a little wind-up before the blow
  if (t < T.dor) return mix(HAMMER_UP, LATCH, sm((t - (T.dor - 0.14)) / 0.14));
  if (t < T.dor + 0.25) return mix(LATCH, [LATCH[0] + 0.1, LATCH[1] + 0.22, LATCH[2] + 0.1], sm((t - T.dor) / 0.25));   // the rebound
  return mix([LATCH[0] + 0.1, LATCH[1] + 0.22, LATCH[2] + 0.1], [J_MOUTH[0] + 0.2, 0.85, J_MOUTH[1] + 0.05], sm((t - (T.dor + 0.25)) / 0.6));
};
/** the hammer's swing: 0 head forward at rest, up to -1.6 rad raised, +0.3 on the blow */
/** the hammer's turn about the vertical: 0 (head toward -x) while raised, -0.6 rad on the blow so the head reaches the lid behind the grip */
// the pressure gauge's needle, 0 (rest) to 1 (just before DOR), back to 0 as the lid flies: "sepuluh menit penuh" is shown as the needle climbing (B116 e)
export const gaugeNeedle = (t: number) => (t < T.dor ? 0.2 * sm((t - T.diputar) / (T.sepuluh - T.diputar)) + 0.65 * sm((t - T.sepuluh) / 0.9) + 0.15 * sm((t - T.anak) / (T.mengangkat - T.anak)) : Math.max(0, 1 - (t - T.dor) / 0.4));   // most of the climb inside the insert, so the ten minutes pass on screen
export const hammerYaw = (t: number) => (t < T.dor - 0.14 || t >= cutawayAt[0] + 1 ? 0 : t < T.dor ? -0.6 * sm((t - (T.dor - 0.14)) / 0.14) : -0.6 * (1 - sm((t - T.dor - 0.25) / 0.6)));
export const hammerTilt = (t: number) => (t < T.mengangkat - 0.25 || t >= cutawayAt[0] + 1 ? 0 : t < T.dor - 0.14 ? -1.5 * sm((t - (T.mengangkat - 0.25)) / 0.75) : t < T.dor ? -1.5 + 1.9 * sm((t - (T.dor - 0.14)) / 0.14) : 0.4 - 0.4 * sm((t - T.dor) / 0.8));
/** a hand at a person's ear (the boys cover their ears) */
/** B116 b: each hand over its own ear (operate gripL), the head is about 1.0 m up on a boy */
const EAR = (x: number, z: number, s: 1 | -1) => (_t: number): Pt => [x + s * 0.3, 0.98, z + 0.05];

const members: Member[] = [
  { name: "juned", person: JUNED, at: J_AT, W: 0.5, seed: 7 },
  { name: "tegar", person: TEGAR, at: T_AT, W: 0.48, seed: 13, tempo: 0.9 },
  { name: "anak1", person: ANAK1, at: [5.6, 1.9], W: 0.42, seed: 19, tempo: 0.85 },
  { name: "anak2", person: ANAK2, at: [6.3, 2.4], W: 0.43, seed: 31, tempo: 0.88 },
  { name: "anak3", person: ANAK3, at: [6.9, 1.5], W: 0.42, seed: 37, tempo: 0.82 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 10, height = 1.03, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
const ears = (at: [number, number], t0: number): Beat => ({ t: t0, dur: T.dor - t0 + 0.6, operate: { grip: EAR(at[0], at[1], 1), gripL: EAR(at[0], at[1], -1), lean: () => -4, height: () => 1.03, stance: 0.3 } });

const tracks: Record<string, Beat[]> = {
  juned: [
    op(CRANK, 0, STOP), { t: 0, attend: [DRUM.x, DRUM.y, 0], amt: 0.5 }, { t: T.besi + 0.1, face: "focus", dur: 1.2 },
    { t: T.pas + 0.2, glance: [4, 1.2, 1.6], dur: 1.2 }, { t: T.ketawa + 0.2, glance: "tegar", dur: 1.0 },
    { t: T.bang1 - 0.1, face: "neutral", dur: 1.6 }, { t: T.diam, attend: [DRUM.x, DRUM.y, 0], amt: 0.6 }, { t: T.sepuluh, face: "focus", dur: 1.4 },
    { t: T.q2e + 0.05, glance: "tegar", dur: 0.7 },
    { t: STOP, walk: J_MOUTH, dur: 1.8 }, { t: STOP + 0.2, attend: null },
    // B116 a, B118 d: the hoop and the hammer lie on the grass, out of reach standing: he crouches to take each up
    op(HOOP, T.memasang - 0.15, 0.95, 18, 1.0), { t: T.memasang - 0.25, body: "crouch", dur: 0.3 }, { t: T.memasang, face: "focus", dur: 1.0 },
    op(HAMMER, T.mengangkat - 0.3, T.dor - T.mengangkat + 1.3, 6, 1.05, HAMMER_FREE), { t: T.mengangkat - 0.35, body: "crouch", dur: 0.3 }, { t: T.mengangkat, face: "laugh", dur: 0.9 },
    { t: T.dor - 0.05, face: "surprise", dur: 0.6 }, { t: T.dor + 0.7, face: "laugh", dur: 1.2 },
    { t: T.dalam + 1.2, walk: J_AT, dur: 2.2 }, op(CRANK, RESUME, TOTAL - RESUME), { t: RESUME, attend: [DRUM.x, DRUM.y, 0], amt: 0.5 },
    { t: T.terpental + 0.2, glance: "tegar", dur: 1.2 }, { t: T.kaget, face: "laugh", dur: 0.9 },
    { t: T.sekarang + 0.3, glance: [Q[0][0], 1.4, Q[0][1]], dur: 1.4 },
  ],
  tegar: [
    { t: 0, attend: [DRUM.x, DRUM.y, 0], amt: 0.3 }, { t: 0, stance: "hip", hand: "l" },
    { t: T.mas - 0.1, face: "focus", dur: 0.8 }, op((t) => [STAND.x + 0.35 + 0.08 * Math.sin(t * 5), 1.25, STAND.z + 0.3], T.pedagang - 0.1, 1.1, 6, 1.05),
    { t: T.ketawa - 0.1, hop: 1, dur: 0.6, laugh: true }, { t: T.ketawa - 0.05, face: "laugh", dur: 0.6 },
    { t: T.q1 - 0.15, point: [DRUM.x, DRUM.y, 0], dur: T.q1e - T.q1 + 0.4, hand: "r", lean: 10, dip: 0.05 }, ...say(T.q1, T.q1e, 5), { t: T.q1e + 0.15, face: "laugh", dur: 1.0 },
    { t: T.q1e + 0.4, stance: "chest", hand: "r" }, { t: T.anak + 0.3, glance: [1.6, 1.0, 1.3], dur: 1.0 },
    { t: T.mas1 - 0.25, walk: T_NEAR, dur: 1.7 }, { t: T.mendekat, face: "focus", dur: 0.8 },
    { t: T.q2 - 0.15, point: [DRUM.x, DRUM.y, 0], dur: T.q2e - T.q2 + 0.4, hand: "l", lean: 8, dip: 0.04 }, ...say(T.q2, T.q2e, 11),
    { t: T.q2e + 0.3, attend: "juned", amt: 0.5 }, { t: T.mengangkat + 0.2, face: "surprise", dur: 1.0 },
    { t: T.dor, lean: -14 }, { t: T.dor, face: "surprise", dur: 2.0 }, { t: T.dor + 0.6, lean: 0 },
    { t: T.mas2 + 0.1, face: "surprise", dur: 2.0 }, { t: T.terpental, fly: 2.4, dur: 1.1, back: true },
    { t: T.sekarang - 0.1, walk: Q[0], dur: 1.4 }, { t: T.sekarang + 0.9, attend: "juned", amt: 0.6 }, { t: T.antre, face: "laugh", dur: 1.0 }, { t: T.depan, stance: "chest", hand: "l" },
  ],
  anak1: [
    { t: T.pinggir, walk: K1_AT, dur: 4.2 }, { t: T.pinggir + 4.3, attend: [DRUM.x, DRUM.y, 0], amt: 0.5 },
    { t: T.ketawa, glance: "tegar", dur: 1.2 }, ears(K1_AT, T.menutup - 0.1), { t: T.menutup, face: "focus", dur: 1.4 },
    { t: T.dor + 0.05, hop: 1, dur: 0.6 }, { t: T.dor + 0.1, face: "laugh", dur: 1.4 },
    { t: T.terpental + 0.2, glance: "tegar", dur: 1.2 }, { t: T.kaget, face: "laugh", dur: 0.9 },
    { t: T.dalam + 0.6, walk: Q[2], dur: 5.0 }, { t: T.dalam + 5.8, attend: "juned", amt: 0.4 },
  ],
  anak2: [
    { t: T.pinggir - 0.2, walk: K2_AT, dur: 5.6 }, { t: T.pinggir + 5.5, attend: [DRUM.x, DRUM.y, 0], amt: 0.4 },
    ears(K2_AT, T.menutup), { t: T.menutup + 0.1, face: "focus", dur: 1.2 },
    { t: T.dor + 0.08, hop: 1, dur: 0.5 }, { t: T.dor + 0.1, face: "surprise", dur: 1.0 },
    { t: T.terpental + 0.3, face: "laugh", dur: 1.0 },
    { t: T.dalam + 0.3, walk: Q[1], dur: 4.0 }, { t: T.dalam + 4.5, attend: "juned", amt: 0.4 },
  ],
  anak3: [
    { t: T.pinggir + 0.3, walk: K3_AT, dur: 4.3 }, { t: T.pinggir + 4.7, attend: [MOUTH[0], 0.6, 0], amt: 0.4 },
    { t: T.keripik, glance: "tegar", dur: 1.0 }, ears(K3_AT, T.menutup + 0.15), { t: T.menutup + 0.2, face: "focus", dur: 1.0 },
    { t: T.dor + 0.06, hop: 2, dur: 0.8, laugh: true }, { t: T.dor + 0.1, face: "laugh", dur: 1.6 },
    { t: T.terpental + 0.1, glance: "tegar", dur: 1.0 },
    { t: T.dalam + 1.2, walk: Q[3], dur: 6.2 }, { t: T.dalam + 7.6, attend: "juned", amt: 0.4 },
  ],
};
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------
// 0.00 Bang Juned memanggang beras (person, turning the drum)   1.48 tabung besi (object: the drum)   2.88 dikunci rapat (the lid's latch, same insert)
// 3.94 diputar (person cranking)   4.82 di atas api (object: the fire under the drum, top-down)   5.52 pinggir lapangan (place: aerial)
// 6.38 pas jam pulang sekolah (group: the boys coming)   8.18 Mas Tegar (person)   9.52 keripik (object: the chip tins)   10.30 ketawa (reaction, close)
// 12.54 "Gosong nanti!" (Tegar points at the drum)   13.80 Bang Juned diam saja (person, low)   15.72 tabung terus diputar, sepuluh menit (object, high)
// 18.20 anak-anak menutup kuping (group)   19.80 Mas Tegar mendekat (person walking)   21.26 "Kok nggak dibuka-buka?" (close)   22.64 memasang karung (person + sack)
// 24.26 mengangkat palu (person, low)   25.50 DOR (the mouth, the sack, the geyser: wide)   26.32 karung menggembung (object: the sack, high)
// 28.08 .. 38.88 cut-away (the inside of the drum)   38.96 Mas Tegar terpental (consequence: wide, low)   41.12 antre paling depan (group: the queue, high)
// 43.12 nonton Bang Juned memanggang (the hook framing)
const JUNED_AT = { pos: V(-0.95, 0, 0.65), h: 1.7 }, DRUM_AT = { pos: V(0, 0.55, 0), h: 0.5 }, FIRE_AT = { pos: V(0, 0.1, 0), h: 0.55 };
const FIELD_AT = { pos: V(0.6, 0, 0.6), h: 1.7 }, KIDS_AT = { pos: V(1.5, 0, 1.4), h: 1.4 }, TEGAR_AT = { pos: V(-2.4, 0, 0.15), h: 1.7 };
const TINS_AT = { pos: V(-2.4, 0, -0.5), h: 0.95 }, NEAR_AT = { pos: V(-1.3, 0, 1.25), h: 1.7 }, MOUTHJ_AT = { pos: V(0.95, 0, 0.7), h: 1.7 };
const DOR_AT = { pos: V(1.35, 0, 0.3), h: 2.0 }, SACK_AT = { pos: V(1.9, 0, 0), h: 0.7 }, QUEUE_AT = { pos: V(-2.4, 0, 1.9), h: 1.6 };
export const HOOK_CAM = frame({ pos: V(-0.45, 0, 0.35), h: 1.6 }, "medium", "eye", { side: 28 });

const C1 = frame({ pos: V(0.45, 0.62, 0), h: 0.36 }, "insert", "threeq", { w: 0.8, side: 62 });   // beras di tabung besi, dikunci rapat: into the open mouth
const C2 = frame(JUNED_AT, "medium", "threeq", { side: 35 });                // diputar: Juned on the crank
const C3 = frame(FIRE_AT, "insert", "top", { w: 1.0 });                      // di atas api (top-down)
const C4 = frame(FIELD_AT, "aerial", "high", { side: -20 });                 // di pinggir lapangan
const C5 = frame(KIDS_AT, "wide", "eye", { side: 32 });                      // pas jam pulang sekolah: the boys come
const C6 = frame(TEGAR_AT, "medium", "threeq", { side: -25 });               // Mas Tegar
const C7 = frame(TINS_AT, "insert", "eye", { w: 1.4 });                      // pedagang keripik: the tins, frontal and held
const C8 = frame(TEGAR_AT, "close", "eye", { side: -10 });                   // ketawa, "Beras kok dipanggang, Bang?"
const C9 = frame(TEGAR_AT, "medium", "threeq", { side: 40 });                // "Gosong nanti!" pointing at the drum
const C10 = frame(JUNED_AT, "close", "low", { side: 18 });                   // Bang Juned diam saja (low angle)
const C11 = frame(DRUM_AT, "insert", "high", { w: 1.1, side: -25 });         // tabung terus diputar, sepuluh menit
const C11G = frame({ pos: V(-0.567, 0.92, 0.05), h: 0.12 }, "insert", "eye", { w: 0.3, side: -105 });   // sepuluh menit penuh: the gauge needle climbing (B116 e)
const C12 = frame(KIDS_AT, "wide", "threeq", { side: 20 });                  // anak-anak menutup kuping
const C13 = frame({ pos: V(-2.3, 0, 0.3), h: 1.7 }, "medium", "eye", { side: 15 });   // Mas Tegar mendekat: the camera tracks him (B116 d)
const C13B = frame({ pos: V(-1.55, 0, 1.0), h: 1.7 }, "medium", "eye", { side: 15 });
const C14 = frame(NEAR_AT, "close", "eye", { side: -15 });                   // "Kok nggak dibuka-buka?"
const C15 = frame(MOUTHJ_AT, "medium", "threeq", { side: 30 });              // memasang karung
const C16 = frame(MOUTHJ_AT, "medium", "low", { side: 15 });                 // mengangkat palu (low angle)
const C17 = frame(DOR_AT, "wide", "eye", { side: 25 });                      // DOR
const C18 = frame(SACK_AT, "insert", "top", { w: 2.6 });                     // karung menggembung (top-down)
const C20 = frame(NEAR_AT, "wide", "low", { side: 30 });                      // Mas Tegar terpental (low)
const C21 = frame(QUEUE_AT, "wide", "high", { side: 15 });                   // antre paling depan

export const shots: Shot[] = [
  { from: 0, target: "Bang Juned turns the drum of rice over the fire", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // MOVE: a push into the open mouth: the rice inside, the lid swings shut and latches
  { from: T.tabung - 0.1, target: "tabung besi, dikunci rapat (insert)", a: C1, b: dolly(C1, 0.18), ease: "out" },
  // MOVE: slow push on the man at the crank
  { from: T.diputar - 0.1, target: "diputar: Juned on the crank", a: C2, b: dolly(C2, 0.06), ease: "io" },
  // MOVE: top-down, a slow descent onto the coals
  { from: T.api - 0.25, target: "di atas api (top)", a: C3, b: dolly(C3, 0.04), ease: "in" },
  // MOVE: aerial, pushing forward over the field
  { from: T.pinggir - 0.12, target: "pinggir lapangan (aerial)", a: C4, b: dolly(C4, 0.035), ease: "lin" },
  // MOVE: wide as the boys come across the field
  { from: T.pas - 0.1, target: "pas jam pulang sekolah: the boys", a: C5, b: orbit(C5, -3), ease: "lin" },
  // MOVE: push on the rival
  { from: T.mas - 0.1, target: "Mas Tegar", a: C6, b: dolly(C6, 0.06), ease: "io" },
  // MOVE: held frontal insert on the chip tins
  { from: T.pedagang - 0.1, target: "pedagang keripik: the tins", a: C7, b: C7, ease: "io" },
  // MOVE: close push on the laugh
  { from: T.ketawa - 0.15, target: "Tegar ketawa: beras kok dipanggang", a: C8, b: dolly(C8, 0.05), ease: "io" },
  // MOVE: orbit as he points at the drum
  { from: T.gosong - 0.1, target: "Gosong nanti! (Tegar points)", a: C9, b: orbit(C9, -8), ease: "out" },
  // MOVE: low push on the silent man
  { from: T.bang1 - 0.1, target: "Bang Juned diam saja (low)", a: C10, b: dolly(C10, 0.06), ease: "out" },
  // MOVE: high orbit round the turning drum
  { from: T.tabung2 - 0.15, target: "tabung terus diputar, sepuluh menit", a: C11, b: orbit(C11, 10), ease: "io" },
  // MOVE: push on the boys covering their ears
  { from: T.sepuluh - 0.1, target: "sepuluh menit penuh: the gauge needle climbs (insert)", a: C11G, b: dolly(C11G, 0.12), ease: "out" },
  { from: T.anak - 0.1, target: "anak-anak menutup kuping", a: C12, b: dolly(C12, 0.06), ease: "io" },
  // MOVE: a tracking shot: the camera walks with Tegar
  { from: T.mas1 - 0.1, target: "Mas Tegar mendekat", a: C13, b: C13B, ease: "io" },
  // MOVE: held close-up on the question
  { from: T.q2 - 0.2, target: "Kok nggak dibuka-buka?", a: C14, b: dolly(C14, 0.04), ease: "io" },
  // MOVE: push on Juned fitting the sack
  { from: T.bang2 - 0.1, target: "memasang karung", a: C15, b: dolly(C15, 0.06), ease: "io" },
  // MOVE: low push as the hammer goes up
  { from: T.mengangkat - 0.1, target: "mengangkat palu (low)", a: C16, b: dolly(C16, 0.08), ease: "in" },
  // MOVE: the bang, wide, a pull-out that opens on the geyser (the shake and the punch come from SceneDef.shake)
  { from: T.dor - 0.12, target: "DOR: the lid, the sack, the geyser", a: C17, b: dolly(C17, -0.06), ease: "out" },
  // MOVE: top-down insert on the ballooning sack
  { from: T.karung2 - 0.1, target: "karung menggembung (insert)", a: C18, b: dolly(C18, 0.06), ease: "out" },
  { from: T.dalam - 0.1, target: "(cut-away: the inside of the drum)", a: C18, b: C18, ease: "io" },
  // MOVE: low wide as Tegar is thrown up
  { from: T.mas2 - 0.08, target: "Mas Tegar terpental (wide, low)", a: C20, b: dolly(C20, 0.05), ease: "io" },
  // MOVE: high orbit over the queue
  { from: T.sekarang - 0.1, target: "antre paling depan (the queue)", a: C21, b: orbit(C21, -6), ease: "io" },
  // MOVE: a slow pull-out onto the hook framing: the loop
  { from: T.nonton - 0.15, target: "nonton Bang Juned memanggang (the hook framing)", a: dolly(HOOK_CAM, -0.08), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Bang Juned turns the drum of rice over the fire", a: HOOK_CAM }];
