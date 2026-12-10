/* Penjual bakso yang mencampur es batu ke daging gilingnya: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: outside a factory gate two bakso sellers stand side by side; Bang Udin throws a handful of ice into his meat grinder at every
   turn, Mas Teguh grinds his meat without ice and laughs. The prize is the factory canteen, three hundred bowls a day. Teguh's grinder runs long, his batter
   gets warm and oily; Udin's stays cold and sticky. On the day the factory's judge drops each bakso from one metre: Udin's bounces, Teguh's cracks and leaks
   oil. The reason: grinding heats the meat; ice keeps the batter cold, so the meat's salt-soluble protein comes out and binds the water and the fat (the chewy
   bakso); too warm, the emulsion breaks (MJFAS 2023, buffalo meatballs; NDSU extension: keep the meat as cold as possible while grinding).
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120);
   B134: a busy street outside the factory, extras walking behind the carts and children and buyers in front.
   Blocking from above (x to the screen right, z to the camera):
      Udin's cart: x -2.95 .. -1.45, z -0.3 .. 0.3 (on its top from the left: the soup drum, the ice box, the grinder); Udin behind it at (-1.85, -0.7);
      Teguh's cart: x 1.45 .. 2.95 (the soup drum, the meat tray, the grinder); Teguh behind it at (1.85, -0.7);
      the drop test in front between them: the plate on a small folding meja (-0.6, 2.0), the board (0.3, 2.0), the metre pole (0.75, 2.0); the judge beside them at (-0.1, 1.85);
      the factory fence at z -3.2 with its gate at x 0 (the judge comes out of it), the bowls of the canteen on a meja by the gate (5.2, -2.85);
      the walkers' lanes behind the carts (z -1.5 .. -2.6), the buyers in front of each cart, a boy and the chickens at the left, parked motorbikes in front.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 68.7, LOOP_AT = 68.06;   // the last word ends at 68.0 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Bang Udin, the seller who adds ice: a navy bandana, a white apron over a teal tee, a long face, low wide-set eyes, a dimple */
export const UDIN: Person = { role: "penjual", skin: "#ffffff", hair: "cepak", hairColor: "#1f1a1c", hat: "bandana", hatColor: "#24406e", shirt: "#2bb3a3", shirt2: "#1d7f74", garment: "apron", pants: "#33384a", shoe: "#5a4636", build: "slim", rag: "#ffffff", head: "lonjong", headAspect: 0.88, eyeSize: 0.92, eyeGap: 1.18, eyeHigh: -0.6, lids: 0.18, mouthW: 1.05, mark: "lesung", brow: "lurus", face: "ricks" };
/** Mas Teguh, the rival: a red cap, a mustard vest, round build, a wide jaw, big close-set eyes, a very wide mouth, stubble */
export const TEGUH: Person = { role: "penjual", skin: "#ffffff", hair: "jabrik", hairColor: "#2a1a12", hat: "cap", hatColor: "#d8342a", shirt: "#f2f0e6", shirt2: "#d9a21f", garment: "vest", pants: "#4a3a2c", shoe: "#2b2724", build: "round", rag: "#e8453c", head: "lebar", headAspect: 1.04, eyeSize: 1.22, eyeGap: 0.84, eyeHigh: 0.5, lids: 0, mouthW: 1.3, stubble: true, brow: "tebal", face: "ricks" };
/** the factory's judge: an office shirt with a tie and an ID card, neat parted hair, a square jaw, small eyes under heavy lids */
export const JURI: Person = { role: "pegawai", skin: "#ffffff", hair: "belah", hairColor: "#18161c", shirt: "#dfe9f7", shirt2: "#8aa6cf", garment: "buttons", tie: "#c23b3b", idcard: "#2f6fd8", pants: "#2a2d3a", shoe: "#1e1a18", build: "normal", head: "kotak", headAspect: 0.92, eyeSize: 0.8, eyeGap: 1.0, eyeHigh: 0.2, lids: 0.38, mouthW: 0.86, brow: "garis", face: "ricks" };
/** a buyer at Udin's cart: a green beanie, an orange jacket, a pointed chin, freckles */
export const PEMBELI1: Person = { role: "warga", skin: "#ffffff", hair: "acak", hairColor: "#3a2416", hat: "beanie", hatColor: "#3f9a4a", shirt: "#f08a2c", shirt2: "#c4621a", garment: "jacket", pants: "#2f4f7a", shoe: "#ece4d2", build: "normal", head: "lancip", headAspect: 0.86, eyeSize: 1.1, eyeGap: 0.95, eyeHigh: -0.2, lids: 0.08, mouthW: 0.92, mark: "bintik", brow: "pendek", face: "ricks" };
/** a buyer at Teguh's cart: a black peci, a striped-look purple koko, a round face, a mole */
export const PEMBELI2: Person = { role: "warga", skin: "#ffffff", hair: "sapuan", hairColor: "#141216", hat: "peci", hatColor: "#141216", shirt: "#7b5cc8", shirt2: "#5a3fa0", garment: "koko", pants: "#3a3a3a", shoe: "#5b3a22", build: "round", head: "bulat", headAspect: 0.98, eyeSize: 1.0, eyeGap: 1.12, eyeHigh: 0.85, lids: 0.25, mouthW: 1.18, mark: "tahi", brow: "kacang", face: "ricks" };
/** a delivery courier walking past: a yellow helmet-less cap, a green jacket, a backpack */
export const KURIR: Person = { role: "kurir", skin: "#ffffff", hair: "undercut", hairColor: "#22180f", hat: "cap", hatColor: "#2f9b4a", shirt: "#3fae5a", shirt2: "#26803c", garment: "jacket", backpack: "#2f9b4a", pants: "#2b2d3c", shoe: "#f2f0e8", build: "slim", head: "lonjong", headAspect: 1.06, eyeSize: 0.86, eyeGap: 0.86, eyeHigh: 0.1, lids: 0.3, mouthW: 1.24, mark: "codet", brow: "lengkung", face: "ricks" };
/** a school boy walking home: a white school shirt, a blue backpack */
export const PELAJAR: Person = { role: "pelajar", skin: "#ffffff", hair: "fringe", hairColor: "#1b1410", shirt: "#fbfbf6", shirt2: "#c9cfd8", garment: "school", backpack: "#2f6fd8", pants: "#5d6b80", shoe: "#1b1b1f", build: "slim", head: "bulat", headAspect: 0.84, eyeSize: 1.28, eyeGap: 1.2, eyeHigh: -0.9, lids: 0, mouthW: 0.82, brow: "pendek", face: "ricks" };
/** an old man walking slowly to the mosque (the one older person, B82): a black peci, a cream koko, glasses, a white moustache */
export const KAKEK: Person = { role: "kakek", skin: "#ffffff", hair: "belah", hairColor: "#d9d6d0", hat: "peci", hatColor: "#1c1a20", shirt: "#efe6cf", shirt2: "#c7b48a", garment: "koko", pants: "#6b5a44", shoe: "#3a2e24", build: "slim", head: "kotak", headAspect: 0.9, eyeSize: 0.9, eyeGap: 0.9, eyeHigh: 0.6, lids: 0.32, mouthW: 1.0, mustache: true, glasses: true, brow: "tebal", face: "ricks" };
/** a boy chasing the chickens: a sky-blue tee, an orange cap */
export const ANAK: Person = { role: "anak", skin: "#ffffff", hair: "keriting", hairColor: "#2b1b14", hat: "cap", hatColor: "#ff8a1f", shirt: "#6cc4f0", shirt2: "#3a96c8", garment: "tee", pants: "#c23b3b", shoe: "#f0e8d6", build: "slim", head: "lebar", headAspect: 0.82, eyeSize: 1.2, eyeGap: 1.05, eyeHigh: 0.3, mouthW: 0.95, mark: "lesung", brow: "lengkung", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const CART_TOP = 0.95;
export const U_CART: Pt = [-2.2, 0, 0], T_CART: Pt = [2.2, 0, 0];
export const U_GRIND: Pt = [-2.25, CART_TOP, 0.02], T_GRIND: Pt = [2.25, CART_TOP, 0.02];
export const U_ICEBOX: Pt = [-1.72, CART_TOP, 0.0], T_TRAY: Pt = [1.72, CART_TOP, 0.0];
export const U_DRUM: Pt = [-2.72, CART_TOP, 0.0], T_DRUM: Pt = [2.72, CART_TOP, 0.0];
export const U_BASIN: Pt = [-2.25, CART_TOP, 0.24], T_BASIN: Pt = [2.25, CART_TOP, 0.24];
export const GRIND_S = 0.7;   // the grinder is drawn at 70 %, so its hopper stays under the sellers' chins
export const HOPPER_Y = CART_TOP + 0.44 * GRIND_S;   // the hopper's mouth over the cart top
export const MEJA: Pt = [-0.6, 0, 2.0], BOARD: Pt = [0.3, 0, 2.0], POLE: Pt = [0.75, 0, 2.0], MEJA_TOP = 0.72;
export const BOWLS: Pt = [5.2, 0, -2.85];
export const FENCE_Z = -3.2;
export const BIKES: [number, number, number][] = [[-2.4, 8.0, 0.15], [3.3, 8.0, -0.2], [4.5, 8.05, 0.1], [-9.6, 8.0, 0.2], [-10.8, 8.05, -0.1], [11.4, 8.0, 0.15], [12.6, 8.05, -0.2]];   // x, z, yaw: parked at the far kerb
/** an angkot waiting for passengers at the far kerb (ngetem), plastic crates of drinks in the warung row's gap */
export const PARKED: [number, number][] = [[-6.2, 8.0], [8.3, 8.0]], KRAT: [number, number][] = [[-2.9, 9.3], [-1.9, 9.35], [4.3, 9.3]];
/** B140: the road (z 2.4 .. 7.6) carries traffic both ways; the far pavement (z 8.8 .. 12.8) has a row of warung tents with a gap at x -3.5 .. 5 (the cameras of the wide shots stand there) */
export const ROAD: [number, number] = [2.4, 8.8], LANE_T = 4.6, LANE_A = 6.4, WARUNG_X = [-12, -9, -6, 7.5, 10.5, 13.5], WARUNG_Z = 9.8;
const wrap = (v: number) => ((v % 44) + 44) % 44;
/** B140 c: the movers, 3 m/s (an angkot to +x, the factory's box truck to -x), both in the middle of the frame in the two aerials */
export const MOVERS: { id: string; at: (t: number) => [number, number] }[] = [
  { id: "angkot", at: (t) => [-22 + wrap(3 * t + 10.9), LANE_A] },
  { id: "truk", at: (t) => [22 - wrap(3 * t + 11.9), LANE_T] },
];
/** B140 b: the warung tents are the far pavement's filled ground */
export const FILLED: { x: [number, number]; z: [number, number] }[] = [{ x: [-13.4, -4.6], z: [8.9, 10.7] }, { x: [6.1, 14.9], z: [8.9, 10.7] }];
export const U_AT: [number, number] = [-1.85, -0.7], T_AT: [number, number] = [1.85, -0.7];
export const U_TEST: [number, number] = [-1.15, 1.7], T_TEST: [number, number] = [1.3, 1.75], J_AT: [number, number] = [0.0, -2.9], J_TEST: [number, number] = [-0.1, 1.85], J_BACK: [number, number] = [-0.25, 1.3];   // B144: beside the board, so the ball he holds out is at his side, not in front of his face
export const T_ASK: [number, number] = [-0.85, -0.66];
/** the corners round the carts' inner ends (nobody walks through a cart, B107) */
export const U_SIDE: [number, number] = [-1.05, -0.75], T_SIDE: [number, number] = [1.05, -0.75];
export const P1_AT: [number, number] = [-3.35, 0.85], P2_AT: [number, number] = [3.4, 0.9], P1_W: [number, number] = [-1.8, 2.6], P2_W: [number, number] = [1.95, 2.6];
export const A_AT: [number, number] = [-5.4, 1.7];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  box("Udin's gerobak", U_CART[0], U_CART[2], 0.75, 0.3), box("Teguh's gerobak", T_CART[0], T_CART[2], 0.75, 0.3),
  box("the folding meja", MEJA[0], MEJA[2], 0.25, 0.2), box("the metre pole", POLE[0], POLE[2], 0.06, 0.06), box("the canteen meja", BOWLS[0], BOWLS[2], 0.4, 0.3),
  ...BIKES.map(([x, z], i) => box(`motorbike ${i + 1}`, x, z, 0.85, 0.3)), ...PARKED.map(([x, z], i) => box(`parked angkot ${i + 1}`, x, z, 1.9, 0.8)), ...KRAT.map(([x, z], i) => box(`crates ${i + 1}`, x, z, 0.3, 0.22)),
  { id: "the factory fence (left)", x: [-12, -0.9], z: [FENCE_Z - 0.15, FENCE_Z + 0.15] }, { id: "the factory fence (right)", x: [0.9, 12], z: [FENCE_Z - 0.15, FENCE_Z + 0.15] },
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  mencampur: wa("mencampur"), es0: wa("es"), bakso0: wb("bakso."),
  gerobak: wa("Gerobak"), teguh0: wa("Mas"), dagingnya: wa("dagingnya"), digiling: wa("digiling"), tanpa: wa("tanpa"), es1e: wb("es."),
  taruhan: wa("Taruhannya"), kantin0: wa("kantin"), tiga: wa("tiga"), sehari: wb("sehari."),
  mas1: wa("Mas", 1), ngakak: wa("ngakak."), q1: wa("Daging"), q1e: wb("Bang?"),
  bang1: wa("Bang", 1), diem: wa("diem,"), segenggam: wa("segenggam"), putaran: wa("putaran"), gilinganE: wb("gilingan."),
  mesin: wa("Mesin"), menderu: wa("menderu"), lama: wb("lama."), adonannya: wa("Adonannya"), hangat: wa("hangat,"), berminyak: wa("berminyak."),
  q2: wa("Baksomu"), q2e: wb("kulkas!"), adonan: wa("Adonan"), dingin0: wa("dingin"), lengket: wb("lengket."),
  hari: wa("Hari"), juri: wa("juri"), datang: wb("datang."), ujiannya: wa("Ujiannya"), kejam: wb("kejam."),
  tiap: wa("Tiap"), dijatuhkan: wa("dijatuhkan"), satu: wa("satu"), meter: wb("meter."),
  baksoU: wa("Bakso"), memantul: wa("memantul."), baksoT: wa("Bakso", 1), teguhQ: wa("Teguh?"), retak: wa("Retak."), berminyak2: wa("Berminyak."),
  rahasia: wa("Rahasianya"), mesin2: wa("Mesin", 1), panas: wa("panas."), es2: wa("Es"), jadi: wa("Jadi"), protein: wa("protein"), mengikat: wa("mengikat"), air: wa("air", 1),
  lemak: wa("lemak."), itu: wa("Itu"), kenyal: wa("kenyalnya."), kepanasan: wa("Kepanasan,"), ikatannya: wa("ikatannya"), pecah: wb("pecah."),
  kantin2: wa("Kantin"), jatuh: wa("jatuh"), udinE: wb("Udin."), besok: wa("Besok"), ember: wa("ember"), q3: wa("Bang,"), q3e: wb("sekantong."),
};

// ---------- moving points (hands and the props in them), shared with world.tsx ------------------------------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the cut-away hides the street from "Rahasianya" to "Kantin" */
export const cutawayAt: [number, number] = [T.rahasia - 0.1, T.kantin2 - 0.08];

// Udin feeds ice: the right hand picks a handful from the ice box and throws it into the hopper (a 1.0 s cycle)
const ICE_PICK: Pt = [U_ICEBOX[0] + 0.02, CART_TOP + 0.22, U_ICEBOX[2] + 0.02], ICE_DROP: Pt = [U_GRIND[0] - 0.02, HOPPER_Y + 0.12, U_GRIND[2] + 0.02];
const BACK_AT = T.besok + 0.4;   // Udin back at his cart the next morning
export const POURING: [number, number][] = [[0, T.gerobak + 2.0], [T.segenggam - 0.3, T.mesin + 0.2], [BACK_AT + 1.6, TOTAL + 1]];
export const pouring = (t: number) => POURING.some(([a, b]) => t >= a && t < b);
export const iceCyc = (t: number) => 0.5 - 0.5 * Math.cos((t * 2 * Math.PI) / 1.0);   // 0 at the box, 1 over the hopper
export const ICE_HAND = (t: number): Pt => (pouring(t) ? mix(ICE_PICK, ICE_DROP, iceCyc(t)) : ICE_PICK);
/** B141: a carried thing rides the hand only on the way there (the first half of a cycle), drops in, and the hand goes back empty */
export const carrying = (t: number, cyc: number) => ((t % cyc) + cyc) % cyc < cyc / 2;
// Udin tests his batter: a pinch pulled up from the basin (sticky)
export const PINCH = (t: number): Pt => { const u = 0.5 - 0.5 * Math.cos(((t - T.adonan) * 2 * Math.PI) / 1.3); return [U_BASIN[0], CART_TOP + 0.12 + 0.2 * u, U_BASIN[2]]; };
export const pinching = (t: number) => t >= T.adonan && t < T.lengket + 0.4;

// Teguh feeds warm meat: both hands push chunks from the tray into his hopper (a 1.2 s cycle)
const MEAT_PICK: Pt = [T_TRAY[0] - 0.02, CART_TOP + 0.12, T_TRAY[2] + 0.02], MEAT_DROP: Pt = [T_GRIND[0] + 0.02, HOPPER_Y + 0.03, T_GRIND[2] + 0.02];
export const FEEDING: [number, number][] = [[0, T.mas1 - 0.1], [T.mesin - 0.3, T.q2 - 0.3]];
export const feeding = (t: number) => FEEDING.some(([a, b]) => t >= a && t < b);
export const MEAT_HAND = (t: number): Pt => (feeding(t) ? mix(MEAT_PICK, MEAT_DROP, 0.5 - 0.5 * Math.cos((t * 2 * Math.PI) / 1.2)) : MEAT_PICK);
/** Teguh's grinder shakes while it roars ("menderu lama") and runs hot */
export const roar = (t: number) => (t >= T.mesin && t < T.q2 ? 1 : 0);
/** Teguh's batter heats up and gets oily from "makin hangat"; Udin's stays cold */
export const warm = (t: number) => sm((t - T.hangat + 0.3) / 1.6);

// ---------- the drop test ------------------------------------------------------------------------------------------------------------------------------------
const PLATE: Pt = [MEJA[0], MEJA_TOP + 0.05, MEJA[2]];
export const BALL_R = 0.05;
const HOLD: Pt = [BOARD[0], 1.0 + BALL_R + 0.03, BOARD[2]];   // the ball's centre at the metre mark
const FALL = Math.sqrt((2 * (HOLD[1] - 0.03 - BALL_R)) / 9.8);
const PICK_U = T.tiap - 0.05, RELEASE_U = T.memantul - 0.04 - FALL;
export const BOUNCE = RELEASE_U + FALL;   // Udin's bakso hits the board (the signature: the hit-stop and the punch)
const PICK_T = T.baksoT + 0.15, RELEASE_T = T.retak - 0.02 - FALL;
export const CRACK = RELEASE_T + FALL;
const restY = 0.03 + BALL_R;
/** a ball dropped at `rel` from HOLD: falls, then bounces (restitution e) while rolling to +x; `e = 0` sticks */
const dropped = (t: number, rel: number, e: number, roll: number): Pt => {
  let u = t - rel, v = 9.8 * FALL, y0 = restY, x = HOLD[0];
  if (u < FALL) return [HOLD[0], HOLD[1] - 4.9 * u * u, HOLD[2]];
  u -= FALL; v *= e; let xs = 0;
  for (let k = 0; k < 6 && v > 0.3; k++) { const fl = (2 * v) / 9.8; if (u < fl) return [x + roll * (xs + u), y0 + v * u - 4.9 * u * u, HOLD[2]]; u -= fl; xs += fl; v *= e; }
  return [x + roll * Math.min(xs + u, xs + 0.6), y0, HOLD[2]];
};
export const BALL_U = (t: number): Pt => (t < PICK_U ? [PLATE[0] - 0.05, PLATE[1] + BALL_R, PLATE[2]] : t < PICK_U + 0.7 ? mix([PLATE[0] - 0.05, PLATE[1] + BALL_R, PLATE[2]], HOLD, sm((t - PICK_U) / 0.7)) : t < RELEASE_U ? HOLD : dropped(t, RELEASE_U, 0.72, 0.12));
export const BALL_T = (t: number): Pt => (t < PICK_T ? [PLATE[0] + 0.07, PLATE[1] + BALL_R, PLATE[2]] : t < PICK_T + 0.6 ? mix([PLATE[0] + 0.07, PLATE[1] + BALL_R, PLATE[2]], HOLD, sm((t - PICK_T) / 0.6)) : t < RELEASE_T ? HOLD : dropped(t, RELEASE_T, 0, 0));
export const testShown = (t: number) => t >= T.hari && t < cutawayAt[0];
/** the judge's right hand: on the ball he is lifting or holding (one ball at a time) */
const JHAND = (ball: (t: number) => Pt, rel: number) => (t: number): Pt => { const b = ball(Math.min(t, rel)); return [b[0] - 0.02, b[1] + BALL_R + 0.02, b[2]]; };

// ---------- the next morning: Teguh's empty bucket ---------------------------------------------------------------------------------------------------------
let place: (name: string, t: number) => [number, number] = () => [0, 0];
export const bucketShown = (t: number) => t >= cutawayAt[1];
export const BUCKET = (t: number): Pt => { const [x, z] = place("teguh", t); return [x - 0.22, 0.42, z + 0.14]; };
const BUCKET_GRIP = (t: number): Pt => { const b = BUCKET(t); return [b[0], b[1] + 0.3, b[2]]; };

const members: Member[] = [
  { name: "udin", person: UDIN, at: [-1.85, -0.7], W: 0.5, seed: 29 },
  { name: "teguh", person: TEGUH, at: [1.85, -0.7], W: 0.5, seed: 41, tempo: 0.95 },
  { name: "juri", person: JURI, at: [0.0, -2.9], W: 0.5, seed: 57, tempo: 1.05 },
  { name: "pembeli1", person: PEMBELI1, at: [-3.35, 0.85], W: 0.48, seed: 63 },
  { name: "pembeli2", person: PEMBELI2, at: [3.4, 0.9], W: 0.49, seed: 67, tempo: 0.9 },
  { name: "kurir", person: KURIR, at: [-7.5, -1.85], W: 0.49, seed: 73, tempo: 1.1 },
  { name: "pelajar", person: PELAJAR, at: [4.2, -2.3], W: 0.44, seed: 79, tempo: 1.05 },
  { name: "kakek", person: KAKEK, at: [4.4, -1.45], W: 0.47, seed: 83, tempo: 0.8 },
  { name: "anak", person: ANAK, at: [-5.4, 1.7], W: 0.38, seed: 89, tempo: 0.85 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 8, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a walker pacing a lane: from its start to `b` and back, again and again, at `v` m/s with a short stop at each end */
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8): Beat[] => {
  const out: Beat[] = [], d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }, { t, attend: null }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const U_HOP: Pt = [U_GRIND[0], HOPPER_Y, U_GRIND[2]], T_HOP: Pt = [T_GRIND[0], HOPPER_Y, T_GRIND[2]], BOARD_P: Pt = [BOARD[0], 0.1, BOARD[2]];

const tracks: Record<string, Beat[]> = {
  udin: [
    ...POURING.slice(0, 2).map(([a, b]) => op(ICE_HAND, a, b - a, 10, 1.0)), { t: 0, attend: U_HOP, amt: 0.55 },
    { t: POURING[0][1], stance: "chest" }, { t: POURING[1][0], stance: "rest" }, { t: POURING[1][1], stance: "chest" }, { t: T.adonan - 0.2, stance: "rest" }, { t: T.mencampur, face: "focus", dur: 1.4 },
    { t: T.ngakak + 0.1, glance: "teguh", dur: 0.9 }, { t: T.q1e + 0.1, face: "neutral", dur: 1.4 }, { t: T.diem, attend: U_HOP, amt: 0.6 }, { t: T.segenggam, face: "focus", dur: 1.6 },
    { t: T.q2e + 0.1, glance: "teguh", dur: 0.9 },
    op(PINCH, T.adonan - 0.2, T.lengket - T.adonan + 0.6, 14, 0.95), { t: T.adonan, face: "focus", dur: 1.2 }, { t: T.lengket - 0.2, face: "laugh", dur: 0.9 },
    { t: T.hari + 0.3, walk: U_SIDE, dur: 1.0 }, { t: T.hari + 1.4, walk: U_TEST, dur: 2.5 }, { t: T.hari + 0.3, attend: null }, { t: T.hari + 4.0, attend: BOARD_P, amt: 0.5 },
    { t: BOUNCE + 0.05, hop: 1, dur: 0.6, laugh: true }, { t: BOUNCE + 0.05, face: "laugh", dur: 1.4 },
    { t: T.teguhQ, glance: "teguh", dur: 1.0 },
    { t: T.jatuh - 0.05, hop: 2, dur: 1.1, laugh: true }, { t: T.jatuh - 0.05, face: "laugh", dur: 1.4 }, { t: T.jatuh + 0.1, attend: "juri", amt: 0.5 },
    { t: T.jatuh + 1.2, walk: U_SIDE, dur: 2.3 }, { t: T.jatuh + 3.6, walk: U_AT, dur: 1.0 }, { t: T.jatuh + 1.2, attend: null }, { t: BACK_AT, attend: U_HOP, amt: 0.55 },
    op(ICE_HAND, BACK_AT + 1.4, TOTAL - BACK_AT, 10, 1.0),
    { t: T.q3 + 0.1, glance: "teguh", dur: 1.2 }, { t: T.q3e - 0.3, face: "laugh", dur: 1.0 },
  ],
  teguh: [
    op(MEAT_HAND, 0, T.mas1 - 0.1, 12, 1.0), { t: 0, attend: T_HOP, amt: 0.5 }, { t: T.teguh0 - 0.1, glance: "udin", dur: 1.0 }, { t: T.digiling, face: "focus", dur: 1.2 },
    { t: T.mas1 - 0.05, hop: 2, dur: 1.1, laugh: true }, { t: T.mas1, face: "laugh", dur: 1.7 }, { t: T.mas1, attend: "udin", amt: 0.6 },
    { t: T.q1 - 0.15, point: U_HOP, dur: T.q1e - T.q1 + 0.4, hand: "r", lean: -8, dip: 0.04 }, ...say(T.q1, T.q1e, 5), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    op(MEAT_HAND, T.mesin - 0.3, T.q2 - T.mesin, 12, 1.0), { t: T.mesin, attend: T_HOP, amt: 0.6 }, { t: T.menderu, face: "focus", dur: 1.4 },
    { t: T.q2 - 0.15, point: "udin", dur: T.q2e - T.q2 + 0.4, hand: "r", lean: -8, dip: 0.04 }, ...say(T.q2, T.q2e, 11), { t: T.q2e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.hari + 0.5, walk: T_SIDE, dur: 1.0 }, { t: T.hari + 1.6, walk: T_TEST, dur: 2.5 }, { t: T.hari + 0.5, attend: null }, { t: T.hari + 4.2, attend: BOARD_P, amt: 0.5 },
    { t: BOUNCE + 0.05, face: "surprise", dur: 1.2 },
    { t: T.teguhQ - 0.1, face: "focus", dur: 0.7 }, { t: CRACK + 0.02, face: "surprise", dur: 1.6 }, { t: CRACK + 0.02, lean: -12 }, { t: CRACK + 0.6, lean: 0 },
    { t: cutawayAt[0] + 0.6, walk: T_SIDE, dur: 2.6 }, { t: cutawayAt[0] + 3.3, walk: T_AT, dur: 1.0 }, { t: cutawayAt[0] + 0.6, attend: null },
    { t: T.jatuh, glance: "udin", dur: 1.2 }, { t: T.jatuh + 0.1, face: "neutral", dur: 1.4 },
    { t: T.besok - 0.4, walk: T_SIDE, dur: 1.0 }, { t: T.besok + 0.65, walk: T_ASK, dur: 2.5 }, { t: T.besok - 0.4, attend: null }, op(BUCKET_GRIP, T.besok - 0.2, TOTAL - T.besok + 0.3, 4, 0.6),
    { t: T.besok + 3.3, attend: "udin", amt: 0.6 }, ...say(T.q3, T.q3e, 17), { t: T.q3 - 0.1, stance: "chest", hand: "l" },
  ],
  juri: [
    { t: 0, attend: [0, 1, -6], amt: 0.2 },
    { t: T.hari - 0.05, walk: J_TEST, dur: 4.35 }, { t: T.hari - 0.05, attend: null }, { t: T.ujiannya - 0.1, attend: BOARD_P, amt: 0.4 }, { t: T.ujiannya, face: "focus", dur: 1.4 },
    { t: PICK_U - 0.2, point: JHAND(BALL_U, RELEASE_U), dur: RELEASE_U - PICK_U + 0.4, hand: "l", lean: 0, dip: 0 },
    { t: PICK_T - 0.3, point: JHAND(BALL_T, RELEASE_T), dur: RELEASE_T - PICK_T + 0.4, hand: "l", lean: 0, dip: 0 }, { t: RELEASE_T + 0.25, walk: J_BACK, dur: 0.8 }, { t: T.dijatuhkan, face: "focus", dur: 1.2 },
    { t: BOUNCE + 0.05, face: "surprise", dur: 1.0 }, { t: CRACK + 0.05, face: "surprise", dur: 1.2 }, { t: T.berminyak2, lean: 8 }, { t: T.berminyak2 + 0.8, lean: 0 },
    { t: T.kantin2 - 0.05, point: "udin", dur: 1.5, hand: "r", lean: -8, dip: 0.04 }, { t: T.kantin2, face: "laugh", dur: 1.4 }, { t: T.kantin2, attend: "udin", amt: 0.6 },
    { t: T.besok + 0.5, attend: "teguh", amt: 0.5 }, { t: T.q3 + 0.4, face: "laugh", dur: 1.0 },
  ],
  pembeli1: [
    { t: 0, attend: U_HOP, amt: 0.4 }, { t: T.ngakak + 0.2, glance: "teguh", dur: 1.0 }, { t: T.q1e, face: "laugh", dur: 0.8 },
    { t: T.hari + 1.2, walk: P1_W, dur: 2.4 }, { t: T.hari + 1.2, attend: null }, { t: T.hari + 3.8, attend: BOARD_P, amt: 0.5 },
    { t: BOUNCE + 0.08, hop: 1, dur: 0.6 }, { t: BOUNCE + 0.08, face: "surprise", dur: 1.0 }, { t: CRACK + 0.1, face: "laugh", dur: 1.2 },
    { t: cutawayAt[0] + 0.8, walk: P1_AT, dur: 2.4 }, { t: cutawayAt[0] + 0.8, attend: null }, { t: cutawayAt[0] + 3.4, attend: U_HOP, amt: 0.4 },
    { t: T.q3 + 0.3, glance: "teguh", dur: 1.2 },
  ],
  pembeli2: [
    { t: 0, attend: T_HOP, amt: 0.4 }, { t: T.mas1 + 0.2, face: "laugh", dur: 0.9 }, { t: T.hangat, glance: T_HOP, dur: 1.2 }, { t: T.berminyak, face: "neutral", dur: 1.2 },
    { t: T.hari + 1.0, walk: P2_W, dur: 2.4 }, { t: T.hari + 1.0, attend: null }, { t: T.hari + 3.6, attend: BOARD_P, amt: 0.5 },
    { t: BOUNCE + 0.08, face: "surprise", dur: 1.2 }, { t: CRACK + 0.1, lean: -10 }, { t: CRACK + 0.6, lean: 0 },
    { t: cutawayAt[0] + 1.0, walk: P2_AT, dur: 2.4 }, { t: cutawayAt[0] + 1.0, attend: null },
  ],
  kurir: pace([-7.5, -1.85], [4.2, -1.85], 1.0, 0.2, TOTAL),
  pelajar: pace([4.2, -2.3], [-7.5, -2.3], 0.95, 0.0, TOTAL, 1.2),
  kakek: pace([4.4, -1.45], [-6.0, -1.45], 0.6, 0.5, TOTAL, 1.5),
  anak: [
    ...pace(A_AT, [-3.9, 1.9], 0.9, 0.3, T.hari + 1.0, 0.6),
    { t: T.hari + 1.2, walk: [-2.4, 3.15], dur: 3.5 }, { t: T.hari + 4.8, walk: [-0.7, 3.1], dur: 2.0 }, { t: T.hari + 6.8, attend: BOARD_P, amt: 0.5 },
    { t: BOUNCE + 0.06, hop: 2, dur: 1.0, laugh: true }, { t: CRACK + 0.1, face: "surprise", dur: 1.0 },
    { t: T.rahasia + 0.4, walk: [-2.4, 3.15], dur: 2.0 }, { t: T.rahasia + 2.5, walk: [-5.4, 1.7], dur: 3.6 }, { t: cutawayAt[0] + 0.5, attend: null },
    ...pace(A_AT, [-3.9, 1.9], 0.9, cutawayAt[0] + 6.0, TOTAL, 0.6),
  ],
};
export const cast = makeCast(members, tracks, SOLIDS);
place = cast.place;

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Bang Udin mencampur (medium)   1.44 es batu ke daging bakso (insert: the ice into the hopper)   3.18 gerobak sebelah (aerial: the street, the two carts)
// 4.46 Mas Teguh (medium)   5.90 digiling tanpa es (insert: the warm meat into his grinder)   8.06 taruhannya: kantin pabrik (wide high: the gate, the carts)
// 10.02 tiga ratus mangkok sehari (top-down insert: the bowls)   12.14 Mas Teguh ngakak (close)   13.96 "Daging kok dikasih es, Bang?" (medium, he points; a pan)
// 16.16 Bang Udin diem (close, low)   18.32 segenggam es tiap putaran gilingan (insert high: the hopper)   20.86 mesin Mas Teguh menderu lama (medium)
// 23.72 adonannya makin hangat, makin berminyak (insert high: his basin)   27.06 "Baksomu nanti rasa air kulkas!" (close)   29.20 adonan Bang Udin tetap dingin dan lengket (insert)
// 32.46 hari penentuan (aerial: the crowd gathers)   34.00 juri pabrik datang (low, the judge walks in)   35.18 ujiannya kejam (close)
// 36.92 tiap bakso dijatuhkan dari satu meter (insert: the ball at the metre mark, a tilt down the pole)   40.22 bakso Bang Udin memantul (wide: the bounce)
// 42.24 bakso Mas Teguh? (medium: Teguh)   43.82 retak, berminyak (insert high: the cracked ball)   46.24 .. 58.92 cut-away (the batter)
// 59.00 kantin pabrik jatuh ke Bang Udin (medium, the judge points; a pan)   62.58 besok paginya, Mas Teguh datang bawa ember kosong (wide, track)   65.86 "Bang, esnya bagi sekantong." (the hook framing)
const UDIN_P = { pos: V(-1.85, 0, -0.7), h: 1.6 };
export const HOOK_CAM = frame(UDIN_P, "medium", "threeq", { side: 22 });

const C1 = frame({ pos: V(-2.25, 0.95, 0.02), h: 0.5 }, "insert", "high", { w: 0.9, side: 18 });                // es batu ke daging bakso
const C2 = lens(frame({ pos: V(0, 0, 0.2), h: 1.6 }, "aerial", "high", { side: 8 }), 60);                                          // gerobak sebelah (aerial)
const C3 = frame({ pos: V(1.85, 0, -0.7), h: 1.6 }, "medium", "threeq", { side: -26 });                                       // Mas Teguh
const C4 = frame({ pos: V(2.25, 0.95, 0.02), h: 0.5 }, "insert", "high", { w: 0.9, side: -24 });   // from above, so the hand at the hopper is seen below his face, not across it (B141)                    // digiling tanpa es
const C5 = frame({ pos: V(0, 0, -1.2), h: 2.4 }, "wide", "high", { side: 14 });                                                    // taruhannya: kantin pabrik
const C6 = frame({ pos: V(5.2, 0.75, -2.85), h: 0.2 }, "insert", "top", { w: 1.0 });                                        // tiga ratus mangkok sehari (top-down)
const C7 = frame({ pos: V(1.85, 0, -0.7), h: 1.6 }, "close", "eye", { side: -12 });                                           // Mas Teguh ngakak
const C8 = frame({ pos: V(1.65, 0, -0.7), h: 1.6 }, "medium", "threeq", { side: -34 });                                 // "Daging kok dikasih es, Bang?" (a pan to Udin's hopper)
const C9 = frame(UDIN_P, "close", "eye", { side: 34 });                                                                             // Bang Udin diem
const C10 = frame({ pos: V(-2.4, 0.95, 0.02), h: 0.5 }, "insert", "high", { w: 1.0, side: -14 });            // segenggam es tiap putaran gilingan
const C11 = frame({ pos: V(2.0, 0, -0.5), h: 1.6 }, "wide", "high", { side: 10 });   // B141: from above, the feeding hand stays under his face (B86: a medium may not be this steep)                                        // mesin Mas Teguh menderu lama
const C12 = frame({ pos: V(2.25, 0.95, 0.24), h: 0.25 }, "insert", "high", { w: 0.6, side: -10 });                  // adonannya makin hangat, makin berminyak
const C13 = frame({ pos: V(1.85, 0, -0.7), h: 1.6 }, "close", "eye", { side: 14 });                                           // "Baksomu nanti rasa air kulkas!"
const C14 = frame({ pos: V(-2.25, 0.95, 0.24), h: 0.3 }, "insert", "threeq", { w: 0.6, side: 20 });                 // adonan Bang Udin tetap dingin dan lengket
const C15 = lens(frame({ pos: V(0, 0, 1.0), h: 1.7 }, "aerial", "high", { side: -10 }), 58);                                      // hari penentuan (aerial)
const C16 = frame({ pos: V(0, 0, -0.4), h: 1.7 }, "medium", "low", { side: 10 });                                                   // juri pabrik datang (low, a track)
const C16B = frame({ pos: V(0.05, 0, 0.4), h: 1.7 }, "medium", "low", { side: 10 });
const C17 = frame({ pos: V(-0.1, 0, 1.85), h: 1.65 }, "close", "eye", { side: -16 });                                     // ujiannya kejam
const C18 = frame({ pos: V(0.3, 0, 2.0), h: 1.1 }, "insert", "eye", { w: 1.3, side: 22 });   // the judge, the ball and the pole together                            // tiap bakso dijatuhkan dari satu meter (a tilt down)
const C19 = frame({ pos: V(0.2, 0, 1.9), h: 1.6 }, "wide", "high", { side: 4 });                                                     // bakso Bang Udin memantul (the bounce)
const C20 = frame({ pos: V(1.3, 0, 1.75), h: 1.6 }, "medium", "threeq", { side: -30 });                                  // bakso Mas Teguh?
const C21 = frame({ pos: V(0.3, 0.03, 2.0), h: 0.2 }, "insert", "high", { w: 0.8, side: -12 });   // the judge has stepped back, out of it                           // retak, berminyak
const C22 = frame({ pos: V(0, 0, 0.6), h: 2.0 }, "wide", "high", { side: -20 });                                                    // (under the cut-away)
const C23 = lens(dolly(frame({ pos: V(-0.1, 0, 1.85), h: 1.65 }, "medium", "threeq", { side: 26 }), 0.74), 70);   // B142: near and wide, so the camera stays at the kerb, 0.5 m clear of the truck's lane                                  // kantin pabrik jatuh ke Bang Udin (a pan)
const C24 = frame({ pos: V(1.0, 0, -0.2), h: 2.1 }, "wide", "high", { side: 12 });                                                   // besok paginya, Mas Teguh datang bawa ember kosong (a track)
const C24B = frame({ pos: V(-0.2, 0, 0.1), h: 2.1 }, "wide", "high", { side: 12 });

export const shots: Shot[] = [
  // PUSH-IN: a slow push onto Udin throwing ice into his grinder
  { from: 0, target: "Bang Udin mencampur es batu", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.04), ease: "io" },
  // PUSH-IN: down onto the ice falling into the hopper
  { from: T.es0 - 0.08, target: "es batu ke daging bakso (insert)", a: C1, b: dolly(C1, 0.07), ease: "out" },
  // CRANE: the aerial over the street and the two carts (wide lens, B117 a)
  { from: T.gerobak - 0.1, target: "gerobak sebelah (aerial)", a: C2, b: dolly(C2, 0.035), ease: "lin" },
  // ORBIT: round Teguh at his cart
  { from: T.teguh0 - 0.1, target: "Mas Teguh", a: C3, b: orbit(C3, 9), ease: "io" },
  // PUSH-IN: the warm meat pushed into his grinder
  { from: T.digiling - 0.1, target: "digiling tanpa es (insert)", a: C4, b: dolly(C4, 0.06), ease: "out" },
  // ORBIT: high over the gate and the carts, the prize
  { from: T.taruhan - 0.1, target: "taruhannya: kantin pabrik (wide, high)", a: C5, b: orbit(C5, -7), ease: "lin" },
  // CRANE: top-down, a slow descent on the stacks of bowls
  { from: T.tiga - 0.12, target: "tiga ratus mangkok sehari (top-down)", a: C6, b: dolly(C6, 0.08), ease: "in" },
  // PUSH-IN: close on the laugh
  { from: T.mas1 - 0.1, target: "Mas Teguh ngakak", a: C7, b: dolly(C7, 0.05), ease: "out" },
  // PAN: from Teguh to the hopper he points at
  { from: T.q1 - 0.15, target: "Daging kok dikasih es, Bang? (Teguh points)", a: C8, b: tiltTo(C8, V(-0.2, 1.1, -0.3)), ease: "io" },
  // PUSH-IN: a slow push on the silent man
  { from: T.bang1 - 0.1, target: "Bang Udin diem (close)", a: C9, b: dolly(C9, 0.06), ease: "out" },
  // TILT: down with the handful of ice into the hopper
  { from: T.segenggam - 0.1, target: "segenggam es tiap putaran gilingan (insert)", a: C10, b: tiltTo(C10, V(-2.25, 1.2, 0.02)), ease: "in" },
  // ORBIT: Teguh at his roaring grinder
  { from: T.mesin - 0.1, target: "mesin Mas Teguh menderu lama", a: C11, b: orbit(C11, -8), ease: "io" },
  // PUSH-IN: the warm, oily batter
  { from: T.adonannya - 0.1, target: "adonannya makin hangat, makin berminyak (insert)", a: C12, b: dolly(C12, 0.07), ease: "out" },
  // HOLD: close on the jab
  { from: T.q2 - 0.15, target: "Baksomu nanti rasa air kulkas!", a: C13, b: C13, ease: "io" },
  // PUSH-IN: Udin's cold sticky batter
  { from: T.adonan - 0.1, target: "adonan Bang Udin tetap dingin dan lengket (insert)", a: C14, b: dolly(C14, 0.06), ease: "io" },
  // PULL-OUT: the day of the test from above, the crowd gathering
  { from: T.hari - 0.1, target: "hari penentuan (aerial)", a: C15, b: dolly(C15, -0.03), ease: "lin" },
  // TRUCK: low on the judge walking out of the gate
  { from: T.juri - 0.1, target: "juri pabrik datang (low, track)", a: C16, b: C16B, ease: "lin" },
  // PUSH-IN: close on the judge
  { from: T.ujiannya - 0.1, target: "ujiannya kejam", a: C17, b: dolly(C17, 0.05), ease: "out" },
  // TILT: down the metre pole to the board
  { from: T.tiap - 0.1, target: "tiap bakso dijatuhkan dari satu meter (insert)", a: C18, b: tiltTo(C18, V(0.55, 0.55, 2.0)), ease: "io" },
  // PULL-OUT: wide on the bounce (the hit-stop and the impact frame carry it)
  { from: T.baksoU - 0.1, target: "bakso Bang Udin memantul (wide)", a: C19, b: dolly(C19, -0.05), ease: "out" },
  // ORBIT: Teguh waits for his
  { from: T.baksoT - 0.1, target: "bakso Mas Teguh?", a: C20, b: orbit(C20, 7), ease: "io" },
  // CRANE: down onto the cracked, oily ball
  { from: T.retak - 0.12, target: "retak, berminyak (insert)", a: C21, b: dolly(C21, 0.07), ease: "in" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the batter)", a: C22, b: C22, ease: "io" },
  // PAN: from the judge to Udin as he points
  { from: T.kantin2 - 0.08, target: "kantin pabrik jatuh ke Bang Udin", a: C23, b: tiltTo(C23, V(-1.15, 1.0, 1.7)), ease: "io" },
  // TRUCK: along with Teguh walking to Udin's cart with his empty bucket
  { from: T.besok - 0.1, target: "besok paginya, Mas Teguh datang bawa ember kosong (track)", a: C24, b: C24B, ease: "io" },
  // ARC: swinging round onto the hook framing as Teguh asks for ice: the loop
  { from: T.q3 - 0.15, target: "Bang, esnya bagi sekantong (the hook framing)", a: frame(UDIN_P, "medium", "threeq", { side: 34 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Bang Udin mencampur es batu", a: HOOK_CAM }];
