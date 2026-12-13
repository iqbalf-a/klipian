/* Tukang batu yang membakar batu bata berhari-hari tanpa henti: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: in a village two brick yards lie side by side; Pak Mardi fires his raw bricks in a clamp (a stepped heap of bricks with
   fire mouths at its foot) for three days, pushing in wood without stop; next door Bang Somad only sun-dries his and laughs. The prize: eight thousand bricks for
   the mosque's front wall. On the third day Somad's dry stack stands as high as the fence; his fingers come away brown, Mardi's bricks come out red and ring.
   A night of heavy rain: in the morning Somad's stack has slumped into brown mud, Mardi's red stack stands. The reason: above about 550 degrees the water bound
   in the clay's crystals is driven out, at about 800 the grains fuse at their surfaces (sintering), and the clay is stone; Kolam Segaran's mortarless brick
   walls from Majapahit still stand.
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120);
   B134: a village at work round the yards: the mosque builder on its wall, the takmir, a boy on the lane, a walker on the road verge, a pickup of firewood and
   a motorbike on the road behind the mosque; visitors on the rim of Kolam Segaran.
   Blocking from above (x to the screen right, z to the camera):
      Mardi's yard at -x: the clamp (-2.7, -1.6), 2.6 x 2.2 m and 1.9 m high, its two fire mouths in its front face (z -0.5) at x -3.3 and -2.1; Mardi crouches
      at (-1.55, -0.2), right of the right mouth, the short logs beside him; the big wood pile at the left (-4.9, -0.9); his red stack rises at (-0.95, -1.25);
      Somad's yard at +x: the raw bricks in rows on the ground (x 2.0 .. 4.8, z -1.0 .. 0.6), Somad crouched at their left end (1.55, -0.35); his stack rises
      against the bamboo fence (2.5, -2.0), the fence along z -2.55; the lane behind (z -3.7); the mosque (0, -7.6), its front wall unbuilt (it rises red at
      the end); the road behind it (z -12.6 .. -10.8), houses across it. Kolam Segaran is drawn far behind the cameras at z 100 (its own place; the village is a faint skyline from there).
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 75.4, LOOP_AT = 74.76;   // the last word ends at 74.70 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Pak Mardi, the brick maker who fires: a red bandana, a slate tee, a towel over the shoulder, a long chin, a mole */
export const MARDI: Person = { role: "tukang", skin: "#ffffff", hair: "cepak", hairColor: "#1a1512", hat: "bandana", hatColor: "#d8342a", shirt: "#5b6b7a", shirt2: "#3e4b57", garment: "tee", pants: "#6b4a2e", shoe: "#3a2a1c", build: "slim", rag: "#f2f0e8", head: "lonjong", headAspect: 1.0, eyeSize: 0.95, eyeGap: 1.0, eyeHigh: 0.3, lids: 0.22, mouthW: 0.9, mark: "tahi", brow: "lurus", face: "ricks" };
/** Bang Somad, the rival who only sun-dries: a blue bandana, a white tee under a green vest, round build, a square jaw, big close-set eyes, a wide mouth, dimples */
export const SOMAD: Person = { role: "tukang", skin: "#ffffff", hair: "jabrik", hairColor: "#24180f", hat: "bandana", hatColor: "#2f6fd8", shirt: "#f4f2ea", shirt2: "#2f9b4a", garment: "vest", pants: "#3b3f4c", shoe: "#5b3a22", build: "round", head: "kotak", headAspect: 0.92, eyeSize: 1.18, eyeGap: 0.88, eyeHigh: -0.3, lids: 0.05, mouthW: 1.22, mark: "lesung", brow: "tebal", face: "ricks" };
/** the takmir of the mosque who orders the bricks (the one older person, B82): a teal koko, a black peci, grey parted hair, glasses */
export const TAKMIR: Person = { role: "kakek", skin: "#ffffff", hair: "belah", hairColor: "#cfcac2", hat: "peci", hatColor: "#18161c", shirt: "#5aa0a0", shirt2: "#3f7a7a", garment: "koko", pants: "#3b3530", shoe: "#2b241e", build: "normal", head: "lebar", headAspect: 0.9, eyeSize: 0.8, eyeGap: 1.1, eyeHigh: 0.2, lids: 0.35, mouthW: 0.9, glasses: true, brow: "lengkung", face: "ricks" };
/** the builder on the mosque wall: a white hard hat, a purple tee, messy hair, a round head, small low eyes, heavy lids, stubble */
export const TUKANG3: Person = { role: "tukang", skin: "#ffffff", hair: "acak", hairColor: "#2a1a12", hat: "hardhat", hatColor: "#f4f4f0", shirt: "#7a4ab8", shirt2: "#5a3490", garment: "tee", pants: "#3b4256", shoe: "#2b2724", build: "normal", rag: "#f6b820", head: "bulat", headAspect: 0.86, eyeSize: 0.84, eyeGap: 0.9, eyeHigh: -0.5, lids: 0.4, mouthW: 1.15, stubble: true, brow: "garis", face: "ricks" };
/** a boy on the lane behind the yards: an orange tee, curly hair, no cap */
export const ANAK: Person = { role: "anak", skin: "#ffffff", hair: "keriting", hairColor: "#20140c", shirt: "#ff7a3d", shirt2: "#d85a22", garment: "tee", pants: "#2f6b4a", shoe: "#f0e8d6", build: "slim", head: "bulat", headAspect: 0.82, eyeSize: 1.0, eyeGap: 0.9, eyeHigh: 0.4, lids: 0.15, mouthW: 1.05, brow: "lengkung", face: "ricks" };
/** a walker on the road verge: a navy jacket, a red cap, swept hair */
export const WARGA1: Person = { role: "warga", skin: "#ffffff", hair: "sapuan", hairColor: "#141216", hat: "cap", hatColor: "#e8453c", shirt: "#33437a", shirt2: "#232f5a", garment: "jacket", pants: "#5b5248", shoe: "#ece4d2", build: "normal", head: "bulat", headAspect: 0.98, eyeSize: 1.0, eyeGap: 0.94, eyeHigh: 0.55, lids: 0.3, mouthW: 1.1, brow: "kacang", face: "ricks" };
/** a pupil on a school trip at Kolam Segaran: a white school shirt, a blue backpack, a neat cut */
export const PELAJAR: Person = { role: "pelajar", skin: "#ffffff", hair: "belah", hairColor: "#1c1410", shirt: "#f7f7f2", shirt2: "#d9d9d0", garment: "school", pants: "#3a4f7a", shoe: "#1e1a18", build: "slim", backpack: "#2f6fd8", head: "lancip", headAspect: 0.9, eyeSize: 1.14, eyeGap: 0.98, eyeHigh: 0.1, lids: 0.1, mouthW: 0.92, brow: "lengkung", face: "ricks" };
/** a visitor at Kolam Segaran: a brick-red buttoned shirt, no hat, an undercut, a slit brow */
export const PENGUNJUNG: Person = { role: "warga", skin: "#ffffff", hair: "undercut", hairColor: "#18120e", shirt: "#b8452f", shirt2: "#8a3020", garment: "buttons", pants: "#2b2d3c", shoe: "#3a2e24", build: "normal", head: "kotak", headAspect: 1.04, eyeSize: 0.9, eyeGap: 1.12, eyeHigh: -0.05, lids: 0.4, mouthW: 0.86, mark: "codet", brow: "tebal", face: "ricks" };

/** a man on his way to the mosque along the lane: a cream koko, a black peci */
export const WARGA2: Person = { role: "warga", skin: "#ffffff", hair: "short", hairColor: "#1a1410", hat: "peci", hatColor: "#18161c", shirt: "#efe3c4", shirt2: "#cbbd98", garment: "koko", pants: "#2f3a4a", shoe: "#3a2a1c", build: "slim", head: "lonjong", headAspect: 0.94, eyeSize: 1.1, eyeGap: 1.15, eyeHigh: -0.2, lids: 0.25, mouthW: 0.8, brow: "kacang", face: "ricks" };
/** a walker on the far verge of the road: a yellow tee, a green cap */
export const WARGA3: Person = { role: "warga", skin: "#ffffff", hair: "acak", hairColor: "#22160e", hat: "cap", hatColor: "#2f9b4a", shirt: "#f6c63a", shirt2: "#d8a420", garment: "tee", pants: "#4a3a2c", shoe: "#ece4d2", build: "normal", head: "lancip", headAspect: 0.96, eyeSize: 0.88, eyeGap: 0.85, eyeHigh: 0.6, lids: 0.05, mouthW: 1.18, mark: "bintik", brow: "tebal", face: "ricks" };
/** a student visiting Kolam Segaran: a teal tee, a grey beanie, a red backpack, an ID card */
export const MAHASISWA: Person = { role: "mahasiswa", skin: "#ffffff", hair: "sapuan", hairColor: "#1c1612", hat: "beanie", hatColor: "#6d737c", shirt: "#2f9b9b", shirt2: "#227a7a", garment: "tee", pants: "#3a3d4c", shoe: "#f0e8d6", build: "slim", backpack: "#d8342a", idcard: "#2f6fd8", head: "lebar", headAspect: 0.96, eyeSize: 1.22, eyeGap: 1.0, eyeHigh: -0.7, lids: 0.2, mouthW: 0.95, brow: "pendek", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const CLAMP: Pt = [-2.7, 0, -1.6];
/** the clamp's tiers: half widths (x, z), bottom and top heights */
export const TIERS: [number, number, number, number][] = [[1.3, 1.1, 0, 0.5], [1.15, 0.95, 0.5, 0.98], [0.95, 0.76, 0.98, 1.42], [0.7, 0.52, 1.42, 1.8]];
export const MOUTH_Z = CLAMP[2] + TIERS[0][1];   // the clamp's front face
export const MOUTHS: Pt[] = [[-3.3, 0.18, MOUTH_Z], [-2.1, 0.18, MOUTH_Z]];
export const M_SPOT: [number, number] = [-1.55, -0.2];
export const FEED_PILE: Pt = [-1.15, 0, 0.3], WOOD: Pt = [-4.9, 0, -0.9];
export const RED: Pt = [-0.95, 0, -1.25], RED_HW = 0.42, RED_HD = 0.3, RED_LAYERS = 11;
export const LAYER_H = 0.1;
/** Somad's raw bricks in rows, his stack against the fence, the fence */
export const ROWS = { x: [2.0, 4.8] as [number, number], z: [-1.0, 0.6] as [number, number], nx: 9, nz: 5 };
export const S_SPOT: [number, number] = [1.55, -0.35];
export const STACK: Pt = [2.5, 0, -2.0], STACK_HW = 0.55, STACK_HD = 0.32, STACK_LAYERS = 13;
export const FENCE_Z = -2.55, FENCE_X: [number, number] = [0.9, 5.6], FENCE_H = 1.35;
/** Somad's own little clamp at the end, where the rows were */
export const MINI: Pt = [3.4, 0, -0.3], MINI_LAYERS = 8;
/** the mosque: its body, its front face (the wall that rises red at the end) */
export const MASJID: Pt = [0, 0, -7.6], MAS_HW = 2.6, MAS_HD = 2.0, MAS_H = 2.8;
export const MAS_FRONT = MASJID[2] + MAS_HD;
/** the road behind the mosque, its lanes */
export const ROAD: [number, number] = [-12.6, -10.8], LANE_A = -12.15, LANE_B = -11.25;
const wrap = (v: number) => ((v % 48) + 48) % 48;
/** B140 c: the movers, three a lane 16 m apart so two always pass in an aerial: pickups loaded with firewood and motorbikes (2.0 m/s to +x on the far lane,
    3.0 m/s to -x on the near one) */
export const MOVERS: { id: string; kind: "pickup" | "motor"; at: (t: number) => [number, number] }[] = [
  { id: "pickup1", kind: "pickup", at: (t) => [-24 + wrap(2.0 * t + 14), LANE_A] },
  { id: "motor1", kind: "motor", at: (t) => [-24 + wrap(2.0 * t + 30), LANE_A] },
  { id: "pickup2", kind: "pickup", at: (t) => [-24 + wrap(2.0 * t + 46), LANE_A] },
  { id: "motor2", kind: "motor", at: (t) => [24 - wrap(3.0 * t + 22), LANE_B] },
  { id: "motor3", kind: "motor", at: (t) => [24 - wrap(3.0 * t + 38), LANE_B] },
  { id: "pickup3", kind: "pickup", at: (t) => [24 - wrap(3.0 * t + 6), LANE_B] },
];
/** Kolam Segaran, far away: the pool's inner box, its floor and its water */
export const SEG: Pt = [0, 0, 100], POOL_HW = 6.5, POOL_HD = 3.6, POOL_Z = -6.0;
/** B140 b: the filled ground (things stand there) */
export const PADDIES: { x: [number, number]; z: [number, number] }[] = [{ x: [-24, 24], z: [2.6, 22] }, { x: [-26, -8.6], z: [-10.2, 2.4] }, { x: [8.6, 26], z: [-10.2, 2.4] }];
/** the raw bricks waiting in Mardi's yard (two small stacks), the clay heap, his wheelbarrow */
export const RAWS: Pt[] = [[-4.0, 0, 0.95], [-5.0, 0, 0.95]], CLAY: Pt = [-6.6, 0, -0.4], BARROW: Pt = [-6.4, 0, 1.2];
export const FILLED: { x: [number, number]; z: [number, number] }[] = [
  { x: [-4.1, -1.3], z: [-2.8, -0.4] }, { x: [-5.8, -4.0], z: [-1.5, -0.3] }, { x: [-5.5, -3.5], z: [0.6, 1.3] }, { x: [-7.4, -5.8], z: [-1.1, 1.6] },
  { x: [1.9, 4.9], z: [-1.1, 0.7] }, { x: [-2.8, 2.8], z: [-9.0, -5.5] }, ...PADDIES,
  { x: [-6.5, 6.5], z: [90.4, 97.6] }, { x: [-20, 20], z: [60, 90.0] }, { x: [-12, -6.8], z: [90, 104] }, { x: [6.8, 12], z: [90, 104] }, { x: [-8, 8], z: [98.9, 108] },
];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  box("the clamp", CLAMP[0], CLAMP[2], TIERS[0][0], TIERS[0][1]),
  box("the wood pile", WOOD[0], WOOD[2], 0.8, 0.5), box("the short logs", FEED_PILE[0], FEED_PILE[2], 0.22, 0.16),
  box("Mardi's red stack", RED[0], RED[2], RED_HW, RED_HD),
  box("Somad's stack", STACK[0], STACK[2], STACK_HW, STACK_HD),
  box("the fence", (FENCE_X[0] + FENCE_X[1]) / 2, FENCE_Z, (FENCE_X[1] - FENCE_X[0]) / 2, 0.06),
  box("the mosque", MASJID[0], MASJID[2] - 0.2, MAS_HW, MAS_HD - 0.2),
  box("Somad's little clamp", MINI[0], MINI[2], 0.5, 0.42),
  ...RAWS.map((r, i) => box(`a waiting stack of raw bricks ${i + 1}`, r[0], r[2], 0.4, 0.25)), box("the clay heap", CLAY[0], CLAY[2], 0.7, 0.55), box("the wheelbarrow", BARROW[0], BARROW[2], 0.6, 0.35),
  box("the pool of Kolam Segaran", SEG[0], SEG[2] + POOL_Z, POOL_HW + 0.3, POOL_HD + 0.3),
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  membakar: wa("membakar"), batanya: wa("batanya"), tiga: wa("tiga"), henti: wb("henti."),
  tetangga: wa("Tetangganya,"), bang0: wa("Bang"), cuma0: wa("cuma"), menjemur: wa("menjemur."), rebutan: wa("Rebutannya,"), delapan: wa("delapan"), tembok0: wa("tembok"), masjid0: wb("masjid."),
  bang1: wa("Bang", 1), ngakak: wa("ngakak,"), q1: wa("kayu"), satu: wa("satu"), q1e: wb("bata."), pak1: wa("Pak", 1), diem: wa("diem,"), terus: wa("terus"), menyorong: wa("menyorong"), tungku: wb("tungku."),
  hari: wa("Hari"), bata2: wa("bata", 1), keras: wb("keras,"), ditumpuk: wa("ditumpuk"), pagar: wb("pagar."), q2: wa("Punyaku"), q2e: wb("kirim."), gunungan: wa("Gunungan"), berasap: wb("berasap."),
  tapi: wa("Tapi,"), mengangkat: wa("mengangkat"), jarinya: wa("jarinya"), debu: wa("debu"), bata3: wa("Bata"), keluar: wa("keluar"), merah0: wa("merah"), berdenting: wa("berdenting."),
  malam: wa("Malamnya"), hujan: wa("hujan"), deras: wa("deras"), hah: wa("Hah?"), pagi: wa("Pagi"), tumpukan: wa("tumpukan"), meleleh: wa("meleleh"), lumpur: wa("lumpur"), bataM: wa("Bata", 1), utuh: wa("Utuh,"), basah: wb("basah."),
  rahasia: wa("Rahasianya,"), n550: wa("550"), air: wa("air"), terusir: wa("terusir"), n800: wa("800"), butiran: wa("butirannya"), menyatu: wa("menyatu,"), dilas: wa("dilas."), tanah2: wa("Tanah"), batu: wb("batu."),
  dinding: wa("Dinding"), majapahit: wa("Majapahit"), bataS: wa("bata", 2), semen: wa("semen"), berdiri: wa("berdiri"),
  tembok1: wa("Tembok"), jatuh: wa("jatuh"), mardiE: wb("Mardi."), besoknya: wa("Besoknya,"), menyusun: wa("menyusun"), menyalakan: wa("menyalakan"), apiE: wb("api.", 1),
};

// ---------- moving things, shared with world.tsx ---------------------------------------------------------------------------------------------------------
const clamp01 = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp01(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the night of rain (B126: its own SceneDef with time "night"), the cut-away (the clay in the fire), Kolam Segaran (far away) */
export const NIGHT: [number, number] = [T.malam - 0.1, T.pagi - 0.1];
export const cutawayAt: [number, number] = [T.rahasia - 0.1, T.dinding - 0.08];
export const SEGARAN: [number, number] = [T.dinding - 0.08, T.tembok1 - 0.08];
export const afterRain = (t: number) => t >= NIGHT[1];

// Mardi feeds the fire: each cycle he takes a short log from the pile at his side (right hand), swings it to the mouth and pushes it in (2.4 s)
const FEED_REST: Pt = [-1.72, 0.42, -0.32], FEED_TAKE: Pt = [-1.25, 0.2, 0.25], FEED_IN: Pt = [-2.02, 0.24, MOUTH_Z + 0.05];
const CYCLE = 2.4;
/** the feeding windows: the hook and the setup, "terus menyorong kayu ke tungku", and again at the end for the loop */
const FEED_END1 = T.bata3 - 0.65, BACK_M = T.besoknya + 0.9;
const feeding = (t: number) => (t >= 0 && t < FEED_END1) || t >= BACK_M;
const feedPhase = (t: number) => (((t - (t >= BACK_M ? BACK_M - 1.6 : 0)) % CYCLE) + CYCLE) % CYCLE / CYCLE;
/** Mardi's right hand while he feeds; the log is in it from the take to the push */
export const M_FEED = (t: number): Pt => {
  const u = feedPhase(t);
  if (u < 0.22) return mix(FEED_REST, FEED_TAKE, sm(u / 0.22));
  if (u < 0.5) return mix(FEED_TAKE, [-1.8, 0.4, -0.3], sm((u - 0.22) / 0.28));
  if (u < 0.72) return mix([-1.8, 0.4, -0.3], FEED_IN, sm((u - 0.5) / 0.22));
  return mix(FEED_IN, FEED_REST, sm((u - 0.72) / 0.28));
};
/** the log he feeds: in his hand from the take to the mouth, then gone into the fire */
export const LOG = (t: number): { p: Pt; yaw: number } | null => {
  if (!feeding(t)) return null;
  const u = feedPhase(t);
  if (u < 0.22 || u >= 0.78) return null;
  const h = M_FEED(t), into = u > 0.72 ? (u - 0.72) / 0.06 : 0;
  return { p: [h[0] - 0.12 - 0.25 * into, h[1] - 0.02, h[2] - 0.02], yaw: 0.25 };
};
export const pushedIn = (t: number) => feeding(t) && Math.abs(feedPhase(t) - 0.74) < 0.06;
/** the first push of every cycle (for the sounds), up to `until` */
export const pushes = (from: number, until: number) => { const out: number[] = []; for (let t = from; t < until; t += CYCLE) out.push(t + 0.74 * CYCLE); return out.filter((t) => t < until); };
export { CYCLE, FEED_END1, BACK_M };

// "keluar dari api": he reaches into the right mouth for a red brick (his LEFT hand: the clamp is on his left), stands, steps to his stack, takes a second from its top
// (his RIGHT hand: the stack is on his right) and knocks the two together. B160: a hand's grip stays on its own side of the body (the card draws the right arm on
// its +x side): with the hands swapped the arms crossed under his chin while the bricks stayed apart at his sides.
const PULL = T.bata3 - 0.6, STAND = T.keluar + 0.35, SECOND = T.merah0 - 0.45;
export const KNOCKS = [T.berdenting - 0.05, T.berdenting + 0.42];
// at the knock the two upright bricks (0.09 m across, each 2 cm outside its hand) touch: the hands 5 cm apart
const KNOCK_A: Pt = [-1.125, 1.02, -0.48], KNOCK_B: Pt = [-1.075, 1.02, -0.48];
/** his left hand: the brick out of the fire, then the knock */
export const M_FIRE_HAND = (t: number): Pt => {
  if (t < PULL + 0.4) return mix([-1.85, 0.42, -0.3], [-2.0, 0.24, MOUTH_Z + 0.04], sm((t - PULL) / 0.4));   // from his left side, not the feeding hand's rest
  if (t < STAND) return mix([-2.0, 0.24, MOUTH_Z + 0.04], [-1.7, 0.6, -0.3], sm((t - PULL - 0.4) / (STAND - PULL - 0.4)));
  if (t < SECOND) return mix([-1.7, 0.6, -0.3], [-1.28, 0.95, -0.52], sm((t - STAND) / (SECOND - STAND)));
  const k = KNOCKS.reduce((s, a) => s + Math.max(0, 1 - Math.abs(t - a) / 0.16), 0);
  return mix([-1.26, 1.0, -0.5], KNOCK_A, Math.min(1, k));
};
/** his right hand: the second brick off the stack top, then the knock */
export const M_STACK_HAND = (t: number): Pt => {
  if (t < SECOND) return [-0.92, 0.75, -0.55];
  if (t < SECOND + 0.35) return mix([-0.92, 0.75, -0.55], [-0.95, 1.18, -1.05], sm((t - SECOND) / 0.35));
  if (t < SECOND + 0.75) return mix([-0.95, 1.18, -1.05], [-0.94, 1.0, -0.5], sm((t - SECOND - 0.35) / 0.4));
  const k = KNOCKS.reduce((s, a) => s + Math.max(0, 1 - Math.abs(t - a) / 0.16), 0);
  return mix([-0.94, 1.0, -0.5], KNOCK_B, Math.min(1, k));
};
/** the two red bricks in his hands (from the pull until he sets them on the stack at the night) */
export const RED_BRICKS = (t: number): Pt[] => {
  if (t < PULL + 0.4 || t >= NIGHT[0]) return [];
  const r = M_FIRE_HAND(t), out: Pt[] = [[r[0] - 0.02, r[1] - 0.03, r[2] + 0.02]];
  if (t >= SECOND + 0.35) { const l = M_STACK_HAND(t); out.push([l[0] + 0.02, l[1] - 0.03, l[2] + 0.02]); }
  return out;
};
/** the red stack rises as the fired bricks come out of the clamp, course by course */
export const RED_UP: [number, number] = [T.keluar - 0.2, T.merah0 - 0.6];
export const redLayers = (t: number) => (t < RED_UP[0] ? 0 : Math.min(RED_LAYERS, Math.ceil(RED_LAYERS * clamp01((t - RED_UP[0]) / (RED_UP[1] - RED_UP[0])))));

// Somad lays his raw bricks in rows (the hook and the setup): his hand from the pile at his knee to the next place in the row
const S_REST: Pt = [1.75, 0.35, -0.3], S_PUT: Pt = [2.05, 0.08, -0.15];
const S_CYCLE = 1.9;
export const S_LAY = (t: number): Pt => {
  const u = (((t % S_CYCLE) + S_CYCLE) % S_CYCLE) / S_CYCLE;
  return u < 0.45 ? mix(S_REST, S_PUT, sm(u / 0.45)) : mix(S_PUT, S_REST, sm((u - 0.45) / 0.55));
};
/** the rows: all there until "ditumpuk", then they go into the stack */
export const STACK_UP: [number, number] = [T.bata2 + 0.4, T.pagar + 0.3];
export const stackLayers = (t: number) => (t < STACK_UP[0] ? 0 : Math.min(STACK_LAYERS, Math.ceil(STACK_LAYERS * clamp01((t - STACK_UP[0]) / (STACK_UP[1] - STACK_UP[0])))));
export const rowsLeft = (t: number) => Math.round(ROWS.nx * ROWS.nz * (1 - stackLayers(t) / STACK_LAYERS));
/** Somad's hand on the stack top while it rises, a brick in it on the way up */
export const S_STACKING = (t: number): Pt => {
  const top = 0.08 + LAYER_H * stackLayers(t), u = (((t - STACK_UP[0]) % 0.9) + 0.9) % 0.9 / 0.9;
  return u < 0.5 ? mix([1.9, 0.7, -1.62], [2.15, top + 0.05, -1.85], sm(u / 0.5)) : mix([2.15, top + 0.05, -1.85], [1.9, 0.7, -1.62], sm((u - 0.5) / 0.5));
};
/** "tiap Somad mengangkat bata": he lifts one off the top to his chest, the dust shows on "jarinya cokelat kena debu tanah" */
export const LIFT: [number, number] = [T.mengangkat - 0.25, T.mengangkat + 0.45];
export const S_LIFT = (t: number): Pt => {
  const top: Pt = [2.12, 0.08 + LAYER_H * STACK_LAYERS + 0.04, -1.86], chest: Pt = [1.95, 1.0, -1.5];
  if (t < LIFT[0] + 0.4) return mix([1.9, 0.75, -1.6], top, sm((t - LIFT[0]) / 0.4));
  if (t < LIFT[1] + 0.3) return mix(top, chest, sm((t - LIFT[0] - 0.4) / (LIFT[1] - LIFT[0] - 0.1)));
  return chest;
};
export const DUST_AT = [T.jarinya, T.debu + 0.05];
export const RAW_IN_HAND = (t: number): Pt | null => (t >= LIFT[0] + 0.4 && t < T.malam - 0.3 ? (() => { const h = S_LIFT(t); return [h[0] + 0.02, h[1] - 0.03, h[2] + 0.02] as Pt; })() : null);

/** the melt: Somad's stack slumps into mud on "meleleh" (the signature), the mud spreads */
export const SLUMP = T.meleleh - 0.02;
export const slump = (t: number) => (t < SLUMP ? 0 : sm((t - SLUMP) / 1.4));
/** Somad's little clamp at the end, course by course on "menyusun gunungan bata", its fire on "menyalakan api" */
export const MINI_UP: [number, number] = [T.besoknya + 0.4, T.menyalakan - 0.35];
export const miniLayers = (t: number) => (t < MINI_UP[0] ? 0 : Math.min(MINI_LAYERS, Math.ceil(MINI_LAYERS * clamp01((t - MINI_UP[0]) / (MINI_UP[1] - MINI_UP[0])))));
export const LIGHT_AT = T.menyalakan + 0.25;
const S_MINI_HAND = (t: number): Pt => {
  if (t >= T.menyalakan - 0.3) return mix([2.95, 0.5, -0.05], [2.98, 0.2, 0.1], sm((t - T.menyalakan + 0.3) / 0.5));
  const top = 0.08 + LAYER_H * miniLayers(t), u = (((t - MINI_UP[0]) % 0.8) + 0.8) % 0.8 / 0.8;
  return u < 0.5 ? mix([2.7, 0.45, -0.1], [3.0, top + 0.04, -0.25], sm(u / 0.5)) : mix([3.0, top + 0.04, -0.25], [2.7, 0.45, -0.1], sm((u - 0.5) / 0.5));
};
export { S_MINI_HAND };

/** the mosque's front wall rises red on "Tembok masjid jatuh ke Pak Mardi" (from its low first course), the builder lays the bricks along it */
export const WALL_UP: [number, number] = [T.tembok1 + 0.1, T.besoknya - 0.2];
export const wallH = (t: number) => (t < WALL_UP[0] ? 0.3 : 0.3 + (MAS_H - 0.3) * sm((t - WALL_UP[0]) / (WALL_UP[1] - WALL_UP[0])));
const B_HAND = (t: number): Pt => {
  const top = Math.min(wallH(t) + 0.05, 1.5), u = ((t % 1.6) + 1.6) % 1.6 / 1.6;
  return u < 0.5 ? mix([0.95, 0.75, MAS_FRONT + 0.35], [0.7, top, MAS_FRONT + 0.05], sm(u / 0.5)) : mix([0.7, top, MAS_FRONT + 0.05], [0.95, 0.75, MAS_FRONT + 0.35], sm((u - 0.5) / 0.5));
};

const members: Member[] = [
  { name: "mardi", person: MARDI, at: [-1.55, -0.2], W: 0.5, seed: 37, tempo: 0.95 },
  { name: "somad", person: SOMAD, at: [1.55, -0.35], W: 0.5, seed: 53 },
  { name: "takmir", person: TAKMIR, at: [-1.3, -5.0], W: 0.48, seed: 67, tempo: 0.8 },
  { name: "tukang3", person: TUKANG3, at: [1.25, -5.15], W: 0.48, seed: 79 },
  { name: "anak", person: ANAK, at: [0.6, -3.75], W: 0.38, seed: 89, tempo: 0.9 },
  { name: "warga1", person: WARGA1, at: [-7.0, -10.45], W: 0.48, seed: 101, tempo: 1.0 },
  { name: "warga2", person: WARGA2, at: [-7.5, -3.75], W: 0.48, seed: 103, tempo: 0.9 },
  { name: "warga3", person: WARGA3, at: [6.0, -13.05], W: 0.48, seed: 109 },
  { name: "mahasiswa", person: MAHASISWA, at: [-1.0, 98.2], W: 0.47, seed: 127 },
  { name: "pelajar", person: PELAJAR, at: [-1.9, 98.25], W: 0.44, seed: 107 },
  { name: "pengunjung", person: PENGUNJUNG, at: [1.2, 98.2], W: 0.48, seed: 113, tempo: 0.9 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 3, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a walker pacing a lane: from its start to `b` and back, again and again, at `v` m/s with a short stop at each end */
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8): Beat[] => {
  const out: Beat[] = [], d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }, { t, attend: null }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const MOUTH_P: Pt = [MOUTHS[1][0], 0.3, MOUTH_Z], RED_TOP: Pt = [RED[0], 1.1, RED[2]], STACK_TOP: Pt = [STACK[0], 1.2, STACK[2]], WOOD_P: Pt = [WOOD[0], 0.6, WOOD[2]];
const WALL_P: Pt = [0, 1.2, MAS_FRONT], MINI_P: Pt = [MINI[0], 0.4, MINI[2]], MUD_P: Pt = [STACK[0], 0.2, STACK[2]];

const tracks: Record<string, Beat[]> = {
  mardi: [
    { t: 0, body: "crouch", dur: STAND, lean: 4 }, op(M_FEED, 0, FEED_END1, 3, 0.6), { t: 0, attend: MOUTH_P, amt: 0.6 }, { t: T.membakar, face: "focus", dur: 1.6 },
    { t: T.ngakak + 0.1, glance: "somad", dur: 1.0 }, { t: T.q1e + 0.1, face: "neutral", dur: 1.4 }, { t: T.diem + 0.1, attend: MOUTH_P, amt: 0.7 }, { t: T.menyorong, face: "focus", dur: 1.6 },
    { t: T.q2e, glance: "somad", dur: 0.9 },
    // the red brick out of the mouth, up, the step to his stack, the second brick, the knock
    op(M_STACK_HAND, PULL, NIGHT[0] - PULL, 2, 1.0, M_FIRE_HAND), { t: T.keluar, face: "focus", dur: 1.2 },
    { t: T.keluar + 0.45, walk: [-1.1, -0.2], dur: 0.45 }, { t: T.keluar + 0.95, walk: [-1.1, -0.55], dur: 0.35 }, { t: T.keluar + 0.45, attend: RED_TOP, amt: 0.5 }, { t: T.berdenting - 0.1, face: "laugh", dur: 1.4 },
    // the night, the morning: he sees the mud, then shows his own stack
    { t: NIGHT[0] + 0.2, attend: RED_TOP, amt: 0.5 }, { t: SLUMP + 0.1, glance: "somad", dur: 1.4 }, { t: SLUMP + 0.1, face: "surprise", dur: 1.0 },
    { t: T.bataM - 0.1, point: RED_TOP, dur: 1.6, hand: "l", lean: 4, dip: 0.02 }, { t: T.utuh, face: "laugh", dur: 1.4 },
    // the takmir comes to him during the cut-away; the handshake on "jatuh ke Pak Mardi"
    { t: T.rahasia - 0.1 + 8.0, attend: "takmir", amt: 0.5 }, { t: T.jatuh, face: "laugh", dur: 1.6 }, { t: T.jatuh + 0.05, hop: 1, dur: 0.6, laugh: true },
    { t: T.besoknya + 0.05, walk: [-1.1, -0.2], dur: 0.35 }, { t: T.besoknya + 0.45, walk: [-1.55, -0.2], dur: 0.42 }, { t: T.besoknya + 0.05, attend: null },
    { t: BACK_M - 0.1, body: "crouch", dur: TOTAL - BACK_M + 0.3, lean: 4 }, op(M_FEED, BACK_M, TOTAL - BACK_M + 0.3, 3, 0.6), { t: BACK_M, attend: MOUTH_P, amt: 0.6 },
    { t: T.menyalakan, glance: "somad", dur: 0.6 },
  ],
  somad: [
    { t: 0, body: "crouch", dur: T.bang1 - 0.3, lean: 4 }, op(S_LAY, 0, T.bang1 - 0.35, 3, 0.6), { t: 0, attend: [2.3, 0.1, -0.2], amt: 0.5 }, { t: T.bang0, face: "focus", dur: 1.2 },
    { t: T.batanya, glance: "mardi", dur: 0.9 },
    { t: T.bang1 - 0.05, hop: 2, dur: 1.1, laugh: true }, { t: T.bang1, face: "laugh", dur: 1.8 }, { t: T.bang1, attend: "mardi", amt: 0.6 },
    { t: T.q1 - 0.15, point: WOOD_P, dur: T.q1e - T.q1 + 0.4, hand: "r", lean: -8, dip: 0.04 }, ...say(T.q1, T.q1e, 7), { t: T.q1e + 0.1, face: "laugh", dur: 1.2 },
    { t: T.pak1 + 0.4, attend: [3.0, 0.1, -0.2], amt: 0.4 },
    // the third day: to the fence, the stack rises
    { t: T.hari + 0.05, walk: [1.68, -1.6], dur: 1.4 }, { t: T.hari + 0.05, attend: null }, { t: T.hari + 1.5, attend: STACK_TOP, amt: 0.4 },
    op(S_STACKING, STACK_UP[0], STACK_UP[1] - STACK_UP[0], 2, 1.0), { t: T.ditumpuk, face: "focus", dur: 1.0 },
    { t: T.q2 - 0.15, point: STACK_TOP, dur: T.q2e - T.q2 + 0.4, hand: "l", lean: 4, dip: 0.03 }, ...say(T.q2, T.q2e, 13), { t: T.q2e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.gunungan, glance: "mardi", dur: 1.2 },
    // the lift and the brown fingers
    op(S_LIFT, LIFT[0], T.malam - 0.3 - LIFT[0], 2, 1.0), { t: T.jarinya, face: "neutral", dur: 1.4 }, { t: T.bata3 + 0.2, glance: "mardi", dur: 1.0 }, { t: T.berdenting, face: "surprise", dur: 0.8 },
    // the morning: the slump
    { t: NIGHT[1] + 0.2, attend: MUD_P, amt: 0.6 }, { t: SLUMP + 0.02, face: "surprise", dur: 2.6 }, { t: SLUMP + 0.02, lean: -14 }, { t: SLUMP + 0.6, lean: 0 }, { t: SLUMP + 0.04, hop: 1, dur: 0.5 },
    { t: T.bataM, glance: "mardi", dur: 1.4 }, { t: T.utuh + 0.2, face: "neutral", dur: 1.6 },
    // the cut-away: back to his yard, crouched where the rows were
    { t: T.rahasia - 0.1 + 1.0, walk: [1.5, -0.9], dur: 1.0 }, { t: T.rahasia - 0.1 + 2.1, walk: [2.55, -0.05], dur: 1.6 }, { t: T.rahasia - 0.1 + 1.0, attend: null }, { t: T.rahasia - 0.1 + 4.0, attend: MINI_P, amt: 0.5 },
    { t: T.jatuh, glance: "mardi", dur: 1.0 },
    { t: T.besoknya - 0.2, body: "crouch", dur: TOTAL - T.besoknya + 0.4, lean: 4 }, op(S_MINI_HAND, MINI_UP[0], TOTAL - MINI_UP[0] + 0.3, 3, 0.6), { t: T.menyusun, face: "focus", dur: 1.6 },
    { t: LIGHT_AT, face: "laugh", dur: 1.0 },
  ],
  takmir: [
    { t: 0, attend: WALL_P, amt: 0.4 }, { t: T.tembok0 - 0.1, point: WALL_P, dur: 1.4, hand: "l", lean: 4, dip: 0.02 }, { t: T.rebutan, face: "focus", dur: 1.2 },
    { t: T.ngakak, glance: "somad", dur: 1.0 }, { t: T.berdenting, glance: "mardi", dur: 1.0 },
    { t: SLUMP + 0.1, face: "surprise", dur: 1.6 }, { t: SLUMP + 0.1, attend: MUD_P, amt: 0.4 },
    // the cut-away: down the lane to Mardi
    { t: T.rahasia - 0.1 + 1.0, walk: [-0.35, -4.4], dur: 1.6 }, { t: T.rahasia - 0.1 + 2.7, walk: [-0.1, -1.9], dur: 3.4 }, { t: T.rahasia - 0.1 + 6.2, walk: [-0.1, -0.75], dur: 1.2 }, { t: T.rahasia - 0.1 + 7.5, walk: [-0.45, -0.5], dur: 0.6 }, { t: T.rahasia - 0.1 + 1.0, attend: null },
    { t: T.rahasia - 0.1 + 8.2, attend: "mardi", amt: 0.6 },
    { t: T.tembok1 - 0.05, point: WALL_P, dur: 1.2, hand: "l", lean: 2, dip: 0.02 }, { t: T.jatuh - 0.05, point: "mardi", dur: 1.4, hand: "r", lean: -6, dip: 0.02 }, { t: T.jatuh, face: "laugh", dur: 1.6 },
    { t: T.besoknya + 0.3, attend: MINI_P, amt: 0.5 },
  ],
  tukang3: [
    { t: 0, attend: WALL_P, amt: 0.5 }, op(B_HAND, 0, TOTAL + 1, 2, 1.0), { t: SLUMP + 0.1, face: "surprise", dur: 1.4 }, { t: T.jatuh + 0.2, face: "laugh", dur: 1.4 },
  ],
  anak: [...pace([0.6, -3.75], [3.9, -3.75], 0.6, 0.4, TOTAL, 1.4), { t: SLUMP + 0.06, face: "surprise", dur: 1.2 }],
  warga1: pace([-7.0, -10.45], [7.0, -10.45], 0.9, 0.0, TOTAL, 1.2),
  warga2: pace([-7.5, -3.75], [-3.0, -3.75], 0.8, 0.2, TOTAL, 1.2),
  warga3: pace([6.0, -13.05], [-6.0, -13.05], 0.9, 0.5, TOTAL, 1.0),
  mahasiswa: [...pace([-1.0, 98.2], [0.2, 98.2], 0.4, 0.8, TOTAL, 2.0), { t: T.semen, face: "laugh", dur: 1.2 }],
  pelajar: [...pace([-1.9, 98.25], [-1.45, 98.25], 0.3, 0.3, TOTAL, 1.6)],
  pengunjung: [{ t: 0, attend: [1.0, -0.6, 97.6], amt: 0.6 }, { t: T.majapahit - 0.1, point: [1.6, -0.6, 97.6], dur: 1.8, hand: "l", lean: 4, dip: 0.03 }, { t: T.berdiri, face: "laugh", dur: 1.4 }],
};
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Pak Mardi membakar (medium: crouched at the mouth, a log in)   1.36 batanya tiga hari tanpa henti (low: the clamp smoking)   3.34 tetangganya (aerial: both yards)
// 4.24 Bang Somad cuma menjemur (medium: crouched at his rows)   6.16 rebutannya: delapan ribu bata (wide high: the mosque, the takmir)   8.72 tembok masjid (insert low: the unbuilt wall)
// 10.20 Bang Somad ngakak (close)   12.06 "kayu satu truk habis cuma buat bata" (medium, he points at the wood pile; a pan)   15.02 Pak Mardi diem (close)
// 16.72 terus menyorong kayu ke tungku (insert: the mouth, the fire)   18.70 hari ketiga (aerial: the smoke over the yards)   19.96 bata jemuran Somad sudah keras (top-down insert: the rows)
// 21.74 ditumpuk setinggi pagar (medium: the stack by the fence)   23.32 "Punyaku sudah siap kirim" (close)   25.44 gunungan Pak Mardi masih berasap (wide low: the clamp)
// 26.96 tiap Somad mengangkat bata (medium)   30.28 jarinya cokelat kena debu tanah (insert: the hand, the dust)   32.60 bata Pak Mardi keluar dari api (medium)
// 35.18 merah dan berdenting (insert: the two bricks knock)   36.82 malamnya hujan deras (wide: the yards in the rain at night)   39.98 pagi harinya, tumpukan Somad meleleh (wide: the slump)
// 43.76 bata merah Pak Mardi? utuh (medium, an orbit round the red stack)   48.04 .. 62.96 cut-away (the clay in the fire)   62.96 dinding Kolam Segaran (wide high, the visitors)
// 65.30 bata tanpa semen (insert: the wall)   66.20 masih berdiri sampai sekarang (low: the visitor points)   68.82 tembok masjid jatuh ke Pak Mardi (medium: the handshake, the wall rising)
// 70.96 besoknya Bang Somad ikut menyusun gunungan bata (medium)   73.94 menyalakan api (the hook framing: Mardi at his fire, Somad's flame behind: the loop)
const MARDI_P = { pos: V(-1.55, 0, -0.2), h: 1.15 };
export const HOOK_CAM = frame(MARDI_P, "medium", "threeq", { side: -20 });

const C1 = frame({ pos: V(-2.7, 0, -1.4), h: 1.5 }, "medium", "low", { side: 16 });                                           // batanya tiga hari tanpa henti (low)
const C2 = lens(frame({ pos: V(0, 0, -1.6), h: 1.8 }, "aerial", "high", { side: -8 }), 60);                                   // tetangganya (aerial)
const C3 = frame({ pos: V(1.8, 0, -0.35), h: 1.15 }, "medium", "threeq", { side: 22 });                                        // Bang Somad cuma menjemur
const C4 = frame({ pos: V(0, 0, -5.6), h: 2.8 }, "wide", "high", { side: 12 });                                               // rebutannya: delapan ribu bata, the mosque
const C5 = frame({ pos: V(0.75, 0.2, -5.6), h: 1.0 }, "insert", "low", { w: 1.7, side: -10 });                             // tembok masjid (the unbuilt wall)
const C6 = frame({ pos: V(1.55, 0, -0.35), h: 1.6 }, "close", "eye", { side: 14 });                                           // Bang Somad ngakak
const C7 = frame({ pos: V(1.2, 0, -0.35), h: 1.6 }, "medium", "threeq", { side: 40 });                                        // "kayu satu truk habis..." (a pan to the wood pile)
const C8 = frame({ pos: V(-1.55, 0, -0.2), h: 1.15 }, "close", "eye", { side: -26 });                                        // Pak Mardi diem
const C9 = frame({ pos: V(-2.05, 0.25, -0.5), h: 0.5 }, "insert", "threeq", { w: 1.2, side: -24 });                          // terus menyorong kayu ke tungku
const C10 = lens(frame({ pos: V(0, 0, -2.4), h: 2.0 }, "aerial", "high", { side: 14 }), 58);                                  // hari ketiga (aerial)
const C11 = frame({ pos: V(3.4, 0.05, -0.2), h: 0.3 }, "insert", "top", { w: 2.4 });                                           // bata jemuran Somad sudah keras (top-down)
const C12 = frame({ pos: V(2.1, 0, -1.8), h: 1.6 }, "medium", "threeq", { side: 26 });                                        // ditumpuk setinggi pagar
const C13 = frame({ pos: V(1.68, 0, -1.6), h: 1.6 }, "close", "eye", { side: 18 });                                           // "Punyaku sudah siap kirim"
const C14 = frame({ pos: V(-2.7, 0, -1.6), h: 2.4 }, "wide", "low", { side: -14 });                                           // gunungan Pak Mardi masih berasap
const C15 = frame({ pos: V(1.8, 0, -1.6), h: 1.6 }, "medium", "threeq", { side: 30 });                                        // tiap Somad mengangkat bata
const C16 = frame({ pos: V(1.95, 1.0, -1.5), h: 0.35 }, "insert", "eye", { w: 0.7, side: -28 });                                // jarinya cokelat kena debu tanah
const C17 = frame({ pos: V(-1.6, 0, -0.35), h: 1.4 }, "medium", "threeq", { side: -24 });                                      // bata Pak Mardi keluar dari api
const C18 = frame({ pos: V(-1.1, 1.0, -0.5), h: 0.3 }, "insert", "eye", { w: 0.75, side: -12 });                              // merah dan berdenting
const C19 = frame({ pos: V(0.4, 0, -1.4), h: 2.0 }, "wide", "high", { side: 6 });                                             // malamnya hujan deras turun
const C20 = frame({ pos: V(2.2, 0, -1.8), h: 1.7 }, "wide", "threeq", { side: 18 });                                          // pagi harinya, tumpukan Somad meleleh
const C21 = frame({ pos: V(-1.0, 0, -1.0), h: 1.6 }, "medium", "threeq", { side: -22 });                                      // bata merah Pak Mardi? utuh
const C22 = frame({ pos: V(0.6, 0, -1.4), h: 1.7 }, "wide", "threeq", { side: 10 });                                        // (under the cut-away)
const C23 = lens(frame({ pos: V(0, 0, 95.4), h: 3.2 }, "wide", "high", { side: 10 }), 58);                               // dinding Kolam Segaran (wide high)
const C24 = frame({ pos: V(-1, -0.8, 90.4), h: 0.8 }, "insert", "threeq", { w: 2.0, side: 18 });          // bata tanpa semen
const C25 = frame({ pos: V(1.2, 0, 98.2), h: 1.6 }, "medium", "low", { side: -16 });                                  // masih berdiri sampai sekarang
const C26 = frame({ pos: V(-0.9, 0, -0.6), h: 1.9 }, "wide", "threeq", { side: 8 });                                        // tembok masjid jatuh ke Pak Mardi
const C27 = frame({ pos: V(2.8, 0, -0.1), h: 1.15 }, "medium", "threeq", { side: -26 });                                        // besoknya Bang Somad ikut menyusun gunungan bata

export const shots: Shot[] = [
  // PUSH-IN: a slow push onto Mardi crouched at the mouth, a log going in
  { from: 0, target: "Pak Mardi membakar batanya", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // TILT: up the smoking clamp from its foot
  { from: T.tiga - 0.1, target: "tiga hari tanpa henti (low: the clamp)", a: C1, b: tiltTo(C1, V(-2.7, 2.4, -1.6)), ease: "out" },
  // CRANE: forward over the two yards, the mosque and the road (wide lens, B117 a)
  { from: T.tetangga - 0.1, target: "tetangganya (aerial)", a: C2, b: dolly(C2, 0.035), ease: "lin" },
  // ORBIT: round Somad crouched at his rows
  { from: T.bang0 - 0.1, target: "Bang Somad cuma menjemur", a: C3, b: orbit(C3, -9), ease: "io" },
  // ORBIT: high over the mosque and its unbuilt front, the prize
  { from: T.rebutan - 0.1, target: "rebutannya: delapan ribu bata (wide, high)", a: C4, b: orbit(C4, -7), ease: "lin" },
  // PUSH-IN: low along the unbuilt wall
  { from: T.tembok0 - 0.1, target: "tembok masjid (insert, low)", a: C5, b: dolly(C5, 0.03), ease: "in" },
  // PUSH-IN: close on the laugh
  { from: T.bang1 - 0.1, target: "Bang Somad ngakak", a: C6, b: dolly(C6, 0.05), ease: "out" },
  // PAN: from Somad to the wood pile he points at
  { from: T.q1 - 0.15, target: "kayu satu truk habis cuma buat bata (Somad points)", a: C7, b: tiltTo(C7, V(-0.8, 0.8, -0.8)), ease: "io" },
  // PUSH-IN: a slow push on the silent man
  { from: T.pak1 - 0.1, target: "Pak Mardi diem (close)", a: C8, b: dolly(C8, 0.06), ease: "out" },
  // PUSH-IN: into the mouth, the log and the fire
  { from: T.terus - 0.12, target: "terus menyorong kayu ke tungku (insert)", a: C9, b: dolly(C9, 0.07), ease: "in" },
  // PULL-OUT: the third day from above, the smoke over the yards
  { from: T.hari - 0.1, target: "hari ketiga (aerial)", a: C10, b: dolly(C10, -0.03), ease: "lin" },
  // CRANE: top-down, a slow descent on the dry rows
  { from: T.bata2 - 0.12, target: "bata jemuran Somad sudah keras (top-down)", a: C11, b: dolly(C11, 0.08), ease: "out" },
  // ORBIT: the stack rising against the fence
  { from: T.ditumpuk - 0.1, target: "ditumpuk setinggi pagar", a: C12, b: orbit(C12, -8), ease: "io" },
  // HOLD: close on the boast
  { from: T.q2 - 0.15, target: "Punyaku sudah siap kirim.", a: C13, b: C13, ease: "io" },
  // TILT: up the clamp with its smoke
  { from: T.gunungan - 0.1, target: "gunungan Pak Mardi masih berasap (wide, low)", a: C14, b: tiltTo(C14, V(-2.7, 2.2, -1.6)), ease: "out" },
  // ORBIT: Somad lifts a brick off his stack
  { from: T.tapi - 0.1, target: "tiap Somad mengangkat bata", a: C15, b: orbit(C15, 5), ease: "io" },
  // PUSH-IN: his hand, the brown dust
  { from: T.jarinya - 0.12, target: "jarinya cokelat kena debu tanah (insert)", a: C16, b: dolly(C16, 0.07), ease: "out" },
  // ORBIT: Mardi pulls a red brick out of the fire
  { from: T.bata3 - 0.1, target: "bata Pak Mardi keluar dari api", a: C17, b: orbit(C17, 8), ease: "io" },
  // PUSH-IN: the two red bricks knock and ring
  { from: T.merah0 - 0.12, target: "merah dan berdenting (insert)", a: C18, b: dolly(C18, 0.05), ease: "out" },
  // PULL-OUT: the yards at night in the heavy rain
  { from: T.malam - 0.1, target: "malamnya hujan deras turun (wide, night)", a: C19, b: dolly(C19, -0.04), ease: "lin" },
  // PUSH-IN: the morning, the stack slumps into mud (the hit-stop and the impact frame carry it)
  { from: T.pagi - 0.1, target: "pagi harinya, tumpukan Somad meleleh (wide)", a: C20, b: dolly(C20, 0.05), ease: "out" },
  // ORBIT: round the red stack that stands
  { from: T.bataM - 0.1, target: "bata merah Pak Mardi? utuh", a: C21, b: orbit(C21, -9), ease: "io" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the clay in the fire)", a: C22, b: C22, ease: "io" },
  // CRANE: over Kolam Segaran, the visitors on its rim
  { from: T.dinding - 0.08, target: "dinding Kolam Segaran peninggalan Majapahit (wide, high)", a: C23, b: dolly(C23, 0.04), ease: "lin" },
  // TRUCK: along the mortarless brick wall
  { from: T.bataS - 0.1, target: "dari bata tanpa semen (insert)", a: C24, b: orbit(C24, 10), ease: "io" },
  // PUSH-IN: low on the visitor pointing at the wall that still stands
  { from: T.berdiri - 0.12, target: "masih berdiri sampai sekarang (low)", a: C25, b: dolly(C25, 0.05), ease: "out" },
  // ORBIT: the takmir and Mardi at the red stack, the mosque wall rising red behind them
  { from: T.tembok1 - 0.08, target: "tembok masjid jatuh ke Pak Mardi", a: C26, b: orbit(C26, -8), ease: "io" },
  // ORBIT: Somad crouched at his own little clamp
  { from: T.besoknya - 0.1, target: "besoknya Bang Somad ikut menyusun gunungan bata", a: C27, b: orbit(C27, 8), ease: "io" },
  // ARC: swinging round onto the hook framing as Somad lights his fire: the loop
  { from: T.menyalakan - 0.15, target: "menyalakan api (the hook framing)", a: frame(MARDI_P, "medium", "threeq", { side: -28 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Pak Mardi membakar batanya", a: HOOK_CAM }];

/** B153: the signs with words on them, as their four world corners (world.tsx draws them there): each is whole in the frame or out of it */
const board = (id: string, x: number, y: number, z: number, w: number, h: number) => ({ id, corners: [[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z]] as [number, number, number][] });
export const SIGNS = [board("PEMBANGUNAN MASJID", 0.4, 2.25 - 0.3, MAS_FRONT + 0.33, 1.0, 0.46), board("KOLAM SEGARAN", SEG[0] - 3.0, 1.4, SEG[2] - 1.9 + 0.02, 1.6, 0.5)];
