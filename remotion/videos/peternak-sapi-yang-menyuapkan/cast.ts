/* Peternak sapi yang menyuapkan magnet ke sapinya: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: two cattle sheds side by side in a village, a feeding lane between them. Mas Ilham pushes a cow magnet into the mouth
   of his best bull; next door Pak Bowo laughs ("Magnet? Sapimu mau jadi kompas, Ham?"). The prize: the kurban committee buys only the healthiest cattle.
   Both feed grass cut from the lot of a pulled-down house, nails and wire lying in it. In the second week Bowo's bull stands with its back arched and leaves
   its grass, Ilham's still chews. A week before kurban the committee comes with the animal health officer; Bowo's bull groans each time it is made to walk:
   "Kayaknya ada besi di perutnya." The reason: cattle do not sort their feed and swallow it barely chewed, nails and wire fall into the reticulum and
   pierce its wall; the magnet stays there for life and holds the iron. The committee takes three of Ilham's cattle; Ilham hands Bowo a magnet.
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120).
   B134: a village at work: the committee's tent with a grandfather and two helpers, a man cutting grass in the lot, kids in the yard, motorbikes loaded with
   grass and a pickup carrying a bull on the road behind.
   Blocking from above (x to the screen right, z to the camera):
      the feeding lane x -0.65 .. 0.65 runs from the yard (z 1.3 .. 4.6) back to the road (z -8.6 .. -6.8); Ilham's shed x -4.6 .. -0.65 and Bowo's
      0.65 .. 4.6, z -4.4 .. 1.2, their cattle in stalls facing the lane over a concrete trough; in the yard each man's best bull, tied at a post, faces the
      middle: Ilham's at (-2.0, 2.3) facing +x, Bowo's at (2.0, 2.3) facing -x, a feed tub under each head; Ilham stands at (-0.72, 2.95), Bowo at (0.75, 2.95);
      the committee's tent at the front left (x -6.6 .. -4.2); the lot of the pulled-down house at the right (x 5.2 .. 10.6, z -4.4 .. 1.2); elephant grass
      all round, young paddies in front, houses behind the road.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 61.82, LOOP_AT = 61.16;   // the last word ends at 61.12 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Mas Ilham, the cattle farmer who feeds the magnet: a sandy caping, a green work shirt, messy hair, a pointed chin, big eyes, a rag on the shoulder */
export const ILHAM: Person = { role: "petani", skin: "#ffffff", hair: "acak", hairColor: "#1a120c", hat: "caping", hatColor: "#c8a45a", shirt: "#5aa05a", shirt2: "#3e7e44", garment: "buttons", pants: "#5a4636", shoe: "#3a2c20", build: "slim", rag: "#e8d8b0", head: "lancip", headAspect: 0.9, eyeSize: 0.92, eyeGap: 0.92, eyeHigh: 0.2, lids: 0.3, mouthW: 1.04, mark: "tahi", brow: "tebal", face: "ricks" };
/** Pak Bowo, the neighbour who laughs (the one moustache, B82): a black peci, a brown vest over a cream shirt, round build, full cheeks, a wide mouth */
export const BOWO: Person = { role: "warga", skin: "#ffffff", hair: "belah", hairColor: "#1c1612", hat: "peci", hatColor: "#16141a", shirt: "#d8d0c0", shirt2: "#7a5a3a", garment: "vest", pants: "#2f3a4a", shoe: "#2a2420", build: "round", mustache: true, head: "lebar", headAspect: 1.02, eyeSize: 0.84, eyeGap: 1.1, eyeHigh: 0.5, lids: 0.3, mouthW: 1.3, brow: "garis", face: "ricks" };
/** the committee man: a white koko, a black peci, swept hair, a round jaw, a straight brow */
export const PANITIA: Person = { role: "warga", skin: "#ffffff", hair: "sapuan", hairColor: "#18120e", hat: "peci", hatColor: "#1a1a1e", shirt: "#f4f4ee", shirt2: "#c8c8bc", garment: "koko", pants: "#3a3436", shoe: "#2b2520", build: "normal", head: "bulat", headAspect: 0.98, eyeSize: 1.0, eyeGap: 1.0, eyeHigh: -0.3, lids: 0.2, mouthW: 0.92, brow: "lurus", face: "ricks" };
/** the animal health officer: a blue vest over a white shirt, a blue cap, an ID card, a long chin, high eyes */
export const MANTRI: Person = { role: "petugas", skin: "#ffffff", hair: "cepak", hairColor: "#1a1410", hat: "cap", hatColor: "#2a5aa8", shirt: "#2f6fb0", shirt2: "#f2f2ee", garment: "vest", pants: "#3b3d44", shoe: "#1e1a18", build: "slim", idcard: "#e8453c", head: "lonjong", headAspect: 1.05, eyeSize: 1.1, eyeGap: 0.88, eyeHigh: 0.6, lids: 0.0, mouthW: 0.86, brow: "lengkung", face: "ricks" };
/** a helper at the tent: a sky-blue tee, an orange cap, spiky hair, freckles */
export const WARGA1: Person = { role: "warga", skin: "#ffffff", hair: "jabrik", hairColor: "#20140c", hat: "cap", hatColor: "#e8862a", shirt: "#3aa0d8", shirt2: "#2a7ab0", garment: "tee", pants: "#2f2f38", shoe: "#f0e8d6", build: "slim", head: "kotak", headAspect: 0.9, eyeSize: 1.0, eyeGap: 1.04, eyeHigh: -0.1, lids: 0.1, mouthW: 0.84, brow: "pendek", face: "ricks" };
/** the man cutting grass in the lot: a rust work shirt, a dark caping, stubble, a square jaw */
export const WARGA2: Person = { role: "petani", skin: "#ffffff", hair: "short", hairColor: "#22160e", hat: "caping", hatColor: "#a8884a", shirt: "#c86a3a", shirt2: "#a8522a", garment: "buttons", pants: "#3a3f52", shoe: "#2a2622", build: "normal", rag: "#f0e8d0", head: "kotak", headAspect: 0.88, eyeSize: 0.95, eyeGap: 1.2, eyeHigh: 0.1, lids: 0.25, mouthW: 0.98, stubble: true, brow: "lengkung", face: "ricks" };
/** a second helper at the tent: a mustard jacket, a purple beanie, curly hair, a slit brow */
export const WARGA3: Person = { role: "warga", skin: "#ffffff", hair: "keriting", hairColor: "#1e140c", hat: "beanie", hatColor: "#5a3a8a", shirt: "#d8a33a", shirt2: "#b8862a", garment: "jacket", pants: "#2f3a2c", shoe: "#ece4d2", build: "normal", head: "lonjong", headAspect: 0.94, eyeSize: 0.9, eyeGap: 0.96, eyeHigh: -0.5, lids: 0.15, mouthW: 1.2, mark: "codet", brow: "tebal", face: "ricks" };
/** a boy in the yard: a red tee, a quiff */
export const ANAK: Person = { role: "anak", skin: "#ffffff", hair: "jambul", hairColor: "#2e1c10", shirt: "#e8453c", shirt2: "#c0302a", garment: "tee", pants: "#2a4a7a", shoe: "#f0e8d6", build: "slim", head: "lebar", headAspect: 0.86, eyeSize: 0.9, eyeGap: 1.0, eyeHigh: 0.4, lids: 0.3, mouthW: 0.8, mark: "lesung", brow: "kacang", face: "ricks" };
/** a second boy: a yellow buttoned shirt, a green cap, an undercut, freckles */
export const ANAK2: Person = { role: "anak", skin: "#ffffff", hair: "undercut", hairColor: "#24180f", hat: "cap", hatColor: "#2fa05a", shirt: "#f2d23a", shirt2: "#d8b020", garment: "buttons", pants: "#5a4a3a", shoe: "#f0e8d6", build: "slim", head: "lancip", headAspect: 0.9, eyeSize: 1.1, eyeGap: 1.12, eyeHigh: -0.2, lids: 0.05, mouthW: 0.9, mark: "bintik", brow: "garis", face: "ricks" };
/** a grandfather at the committee's tent (the one older person, B82): bald, a pale blue shirt */
export const KAKEK: Person = { role: "kakek", skin: "#ffffff", hair: "bald", hairColor: "#d0ccc4", shirt: "#b8d0e8", shirt2: "#98b0c8", garment: "buttons", pants: "#4a4038", shoe: "#2b241e", build: "slim", head: "bulat", headAspect: 1.04, eyeSize: 1.1, eyeGap: 0.94, eyeHigh: -0.5, lids: 0.1, mouthW: 1.2, mark: "lesung", brow: "tebal", face: "ricks" };

/** a farmhand walking up and down the feeding lane: a mint work shirt, cropped hair, a wide face */
export const WARGA4: Person = { role: "warga", skin: "#ffffff", hair: "cepak", hairColor: "#1e1610", shirt: "#7ac8b0", shirt2: "#58a890", garment: "buttons", pants: "#4a3a2a", shoe: "#2a2622", build: "round", head: "lebar", headAspect: 0.96, eyeSize: 1.2, eyeGap: 0.86, eyeHigh: 0.3, lids: 0.35, mouthW: 1.0, brow: "kacang", face: "ricks" };
/** a scrap collector in the lot: an olive jacket, a cream cap, messy hair, stubble */
export const WARGA5: Person = { role: "warga", skin: "#ffffff", hair: "acak", hairColor: "#22180e", hat: "cap", hatColor: "#d8d0c0", shirt: "#6a7a3a", shirt2: "#4e5c2a", garment: "jacket", pants: "#3a3436", shoe: "#2a2420", build: "slim", head: "lonjong", headAspect: 0.98, eyeSize: 0.86, eyeGap: 1.16, eyeHigh: -0.1, lids: 0.05, mouthW: 1.26, stubble: true, brow: "pendek", face: "ricks" };
/** a passer-by on the road verge: a teal tee, a quiff, a mole */
export const WARGA6: Person = { role: "warga", skin: "#ffffff", hair: "jambul", hairColor: "#1a120c", shirt: "#2fb0a0", shirt2: "#20908a", garment: "tee", pants: "#5a5a62", shoe: "#e8e0d0", build: "normal", head: "bulat", headAspect: 0.92, eyeSize: 1.02, eyeGap: 1.2, eyeHigh: 0.55, lids: 0.2, mouthW: 0.96, mark: "tahi", brow: "lengkung", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
/** the feeding lane between the two sheds, the sheds, the yard in front, the road behind */
export const LANE_X = 0.65, SHED: { x: [number, number]; z: [number, number] } = { x: [0.65, 4.6], z: [-4.4, 1.2] };
export const YARD_Z: [number, number] = [1.3, 4.6], ROAD: [number, number] = [-8.6, -6.8], ROAD_A = -8.15, ROAD_B = -7.25;
/** the concrete troughs along the lane (x from..to on Ilham's side; Bowo's mirrored), their top */
export const TROUGH_X: [number, number] = [-1.05, -0.65], TROUGH_Z: [number, number] = [-4.2, 1.0], TROUGH_H = 0.55;
/** the two best bulls in the yard: centre, heading (0 = facing +x) */
export const BULL_I = { x: -2.0, z: 2.3, yaw: 0 }, BULL_B = { x: 2.0, z: 2.3, yaw: Math.PI };
/** their feed tubs (under the heads) and tie posts */
export const TUB_I: Pt = [-1.2, 0, 2.3], TUB_B: Pt = [1.2, 0, 2.3], POST_I: Pt = [-1.2, 0, 1.68], POST_B: Pt = [1.2, 0, 1.68];
/** the committee's tent at the front left: its middle, the crate with the cash box, its banner */
export const TENT: Pt = [-5.4, 0, 3.0], CRATE: Pt = [-5.4, 0, 2.75];
/** the lot of the pulled-down house at the right: its box, the patch of nails and wire the insert shows, the man cutting grass */
export const LOT: { x: [number, number]; z: [number, number] } = { x: [5.2, 10.6], z: [-4.4, 1.2] };
export const NAILS: Pt = [6.4, 0, 0.35];
/** B140 b: the filled ground (things stand there) */
export const PADDIES: { x: [number, number]; z: [number, number] }[] = [{ x: [-26, 26], z: [5.4, 22] }];
export const GRASS_PLOTS: { x: [number, number]; z: [number, number] }[] = [{ x: [-24, -7.2], z: [-6.2, 1.0] }, { x: [11.2, 24], z: [-6.2, 1.2] }];
export const FILLED: { x: [number, number]; z: [number, number] }[] = [{ x: [-4.6, 4.6], z: SHED.z }, LOT, ...GRASS_PLOTS, ...PADDIES, { x: [-6.6, -4.2], z: [2.0, 4.0] }];
const wrap = (v: number) => ((v % 48) + 48) % 48;
/** B140 c: the movers on the road behind: motorbikes loaded with grass and pickups carrying a bull for kurban (1.7 m/s to +x on the far lane, 2.4 m/s to -x) */
export const MOVERS: { id: string; kind: "motor" | "pikap"; at: (t: number) => [number, number] }[] = [
  { id: "motor1", kind: "motor", at: (t) => [-24 + wrap(1.7 * t + 6), ROAD_A] },
  { id: "pikap1", kind: "pikap", at: (t) => [-24 + wrap(1.7 * t + 22), ROAD_A] },
  { id: "motor2", kind: "motor", at: (t) => [-24 + wrap(1.7 * t + 38), ROAD_A] },
  { id: "pikap2", kind: "pikap", at: (t) => [24 - wrap(2.4 * t + 14), ROAD_B] },
  { id: "motor3", kind: "motor", at: (t) => [24 - wrap(2.4 * t + 30), ROAD_B] },
  { id: "motor4", kind: "motor", at: (t) => [24 - wrap(2.4 * t + 46), ROAD_B] },
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice (B167: a repeated word by its count) */
export const T = {
  ilham0: wa("Ilham"), menyuapkan: wa("menyuapkan"), magnet0: wa("magnet"), sapinya0: wb("sapinya."),
  kandang: wa("Kandang"), pak0: wa("Pak"), bowo0: wa("Bowo."), panitia0: wa("Panitia"), kurban0: wa("kurban"), beli: wa("beli"), sapi0: wa("sapi"), sehat: wb("sehat."),
  pak1: wa("Pak", 1), ngakak: wa("ngakak."), q1: wa("Magnet?"), q1e: wb("Ham?"), ilham1: wa("Ilham", 1), diam: wa("diam,"), mengusap: wa("mengusap"), leher: wa("leher"), sapinya1: wb("sapinya.", 1),
  dua: wa("Dua"), makan: wa("makan"), rumput: wa("rumput"), lahan: wa("lahan"), bongkaran: wa("bongkaran"), paku0: wa("Paku"), kawat0: wa("kawat"), rumputnya: wb("rumputnya."),
  minggu: wa("Minggu"), sapiB: wa("sapi", 1), punggung: wa("punggung"), melengkung: wa("melengkung."), melengkungE: wb("melengkung."), disentuh0: wa("Rumputnya"), sapiI: wa("Sapi"), mengunyah: wa("mengunyah"), lahap: wb("lahap."),
  seminggu: wa("Seminggu"), kurban1: wa("kurban,"), panitia1: wa("panitia"), datang: wa("datang"), mantri: wa("mantri"), sapiB2: wa("Sapi", 1), melenguh: wa("melenguh"), disuruh: wa("disuruh"), jalan: wa("jalan."),
  q2: wa("Kayaknya"), q2e: wb("perutnya."),
  rahasia: wa("Rahasianya:"), milih: wa("milih-milih,"), ditelan: wa("ditelan"), paku1: wa("Paku", 1), jatuh: wa("jatuh"), sarang: wa("sarang"), menusuk0: wa("menusuk"),
  magnet1: wa("Magnet"), di2: wa("di", 2), seumur: wa("seumur"), menarik: wa("menarik"), besi1: wa("besi,"), menusukE: wa("menusuk."),
  panitia2: wa("Panitia", 1), membawa: wa("membawa"), tiga: wa("tiga"), ilhamE: wa("Ilham."), ilham4: wa("Ilham", 4), menyodorkan: wa("menyodorkan"), sebatang: wa("sebatang"), bowoE: wa("Bowo.", 1),
  q3: wa("Biar"), q3e: wb("Wo."),
};

// ---------- moving things, shared with world.tsx ---------------------------------------------------------------------------------------------------------
const clamp01 = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp01(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the two cut-aways (the nail into the reticulum; then the magnet holding the iron) with Ilham's bull between them */
export const CUT1: [number, number] = [T.rahasia - 0.1, T.magnet1 - 0.1];
export const CUT2: [number, number] = [T.di2 - 0.1, T.panitia2 - 0.1];
export const inCut = (t: number) => (t >= CUT1[0] && t < CUT1[1]) || (t >= CUT2[0] && t < CUT2[1]);

// ---- the bulls' heads: the neck turns at the shoulder (local x 0.78, y 1.2): yaw toward the camera side (+z), pitch down to the tub, a chewing jaw ---------
export type Head = { yaw: number; pitch: number; jaw: number };
export type Body = { x: number; z: number; yaw: number };
export const NECK: Pt = [0.78, 1.12, 0], MOUTH: [number, number] = [0.6, -0.18];   // the neck turn point on the body; the mouth on the head
/** the mouth (the muzzle's tip) of a cow in the world: its body (centre, heading) and its head */
export const mouthOf = (b: Body, h: Head): Pt => {
  const xp = MOUTH[0] * Math.cos(h.pitch) + MOUTH[1] * Math.sin(h.pitch), yp = -MOUTH[0] * Math.sin(h.pitch) + MOUTH[1] * Math.cos(h.pitch);
  const lx = NECK[0] + xp * Math.cos(h.yaw), lz = -xp * Math.sin(h.yaw);
  return [b.x + lx * Math.cos(b.yaw) + lz * Math.sin(b.yaw), NECK[1] + yp, b.z - lx * Math.sin(b.yaw) + lz * Math.cos(b.yaw)];
};
const EAT = 1.25;
/** Ilham's bull: its head up for the magnet (the hook and the end, the loop), otherwise eating from its tub (up a little while stroked) */
const FEED_TO = T.sapinya0 + 0.4, END_UP = T.menyodorkan - 0.6, STROKE0 = T.mengusap - 0.2, STROKE1 = T.sapinya1 + 0.15;
export const headI = (t: number): Head => {
  const up = t < FEED_TO ? 1 : t >= END_UP ? sm((t - END_UP) / 0.8) : t >= STROKE0 - 0.3 && t < STROKE1 + 0.3 ? 0.5 : 0;
  const eat = 1 - up, chew = 0.5 + 0.5 * Math.sin(t * 7.5);
  return { yaw: -0.12 * up, pitch: EAT * eat + 0.06 * eat * chew - 0.05 * up, jaw: t < FEED_TO ? sm((t - 0.3) / 0.4) * (1 - sm((t - 2.0) / 0.3)) : 0.25 * chew * (eat > 0.5 ? 1 : 0) };
};
/** Bowo's bull: eating like the other until the second week, then the back arches, the head hangs low and still over the full tub (the signature) */
export const ARCH0 = T.punggung - 0.2;
export const arch = (t: number) => sm((t - ARCH0) / (T.melengkungE - ARCH0 + 0.1));
/** "melenguh tiap disuruh jalan": Bowo pulls the halter twice, the bull takes one stiff step toward him each time and groans */
export const PULLS = [T.melenguh - 0.25, T.disuruh - 0.2];
export const groan = (t: number) => PULLS.reduce((m, p) => Math.max(m, t >= p + 0.35 && t < p + 1.2 ? Math.sin(Math.PI * (t - p - 0.35) / 0.85) : 0), 0);
export const stepB = (t: number) => PULLS.reduce((s, p) => s + 0.12 * sm((t - p - 0.1) / 0.6), 0);
export const headB = (t: number): Head => {
  const a = arch(t), chew = 0.5 + 0.5 * Math.sin(t * 7.1 + 1.3), g = groan(t);
  return { yaw: 0, pitch: EAT * (1 - a) + 0.06 * (1 - a) * chew + 0.5 * a - 0.4 * g, jaw: 0.25 * chew * (1 - a) + 0.9 * g };
};
/** where Bowo's bull stands (it steps toward the lane when pulled) */
export const bullB = (t: number): Body => ({ ...BULL_B, x: BULL_B.x - stepB(t) });
/** a leg's swing (radians) while a cow steps: 0 when standing */
export const stepSwing = (t: number, leg: number) => PULLS.reduce((s, p) => { const u = (t - p - 0.1) / 0.6; return s + (u > 0 && u < 1 ? 0.3 * Math.sin(Math.PI * u) * (leg % 2 ? -1 : 1) : 0); }, 0);

/** the cattle in the stalls (they face the lane, heads over the trough), each eating at its own pace; Ilham's three leave with the committee */
export type Cow = Body & { coat: "bali" | "po" | "simental"; ph: number };
export const STALL_I: Cow[] = ([[0.25, "simental"], [-1.45, "bali"], [-3.15, "simental"]] as [number, Cow["coat"]][]).map(([z, coat], i) => ({ x: -2.15, z, yaw: 0, coat, ph: i * 0.9 }));
export const STALL_B: Cow[] = ([[0.25, "bali"], [-1.45, "po"], [-3.15, "bali"]] as [number, Cow["coat"]][]).map(([z, coat], i) => ({ x: 2.15, z, yaw: Math.PI, coat, ph: 0.4 + i * 0.7 }));
/** Ilham's three in the lane with their leaders, from the second cut-away on, then led out toward the road at 0.8 m/s */
export const LEAVE_SET = CUT2[0] + 0.2, LEAVE = T.panitia2 + 0.15, COW_V = 0.8;
export const LEADER_Z = [-5.0, -2.6, -0.2];
export const LANE_COWS = (t: number): (Cow & { walk: number })[] => t < LEAVE_SET ? [] : STALL_I.map((c, i) => {
  const d = Math.max(0, t - LEAVE) * COW_V;
  return { ...c, x: 0, z: LEADER_Z[i] + 1.62 - d, yaw: Math.PI / 2, walk: t > LEAVE ? (t - LEAVE) * 1.6 + i : -1 };
});
/** the halter of a lane cow (the leader's hand behind him) */
const halter = (i: number) => (t: number): Pt => { const c = LANE_COWS(Math.max(t, LEAVE_SET))[i]; return [c.x + 0.12, 1.02, c.z - 1.28]; };

// ---- the hands. Ilham: the LEFT hand pushes a magnet into his bull's mouth (the hook; the mouth is at his left) and strokes its neck; the RIGHT holds a
// second magnet out to Bowo at the end. Bowo: the RIGHT brushes his bull's flank (at his right), the LEFT pulls the halter (at his left) and takes the magnet.
export const ILHAM_AT: [number, number] = [-0.2, 2.75], BOWO_AT: [number, number] = [0.95, 2.95], STROKE_AT: [number, number] = [-0.7, 2.85];
/** Ilham's x: he steps to his bull's neck to stroke it and back (the walks in his track); his hands rest at his own hips wherever he stands */
const W0 = T.diam - 0.3, W1 = T.sapinya1 + 0.5;
const ilhamX = (t: number) => ILHAM_AT[0] + (STROKE_AT[0] - ILHAM_AT[0]) * (sm((t - W0) / 0.6) - sm((t - W1) / 0.6));
const L_HIP_I: Pt = [ILHAM_AT[0] - 0.23, 0.95, 2.8], R_HIP_I: Pt = [ILHAM_AT[0] + 0.25, 0.95, 2.8];
const lHipI = (t: number): Pt => [ilhamX(t) - 0.23, 0.95, 2.8];
const NECK_I = (t: number): Pt => [BULL_I.x + 1.0 + 0.07 * Math.sin(t * 3.4), 1.16 + 0.03 * Math.cos(t * 3.4), BULL_I.z + 0.23];
/** his left hand: at the mouth with the magnet (pushes it in, comes away), then on the hip; on the bull's neck while he strokes it */
export const ILHAM_L = (t: number): Pt => {
  if (t >= W0 && t < W1 + 0.6) return t < STROKE0 - 0.4 ? lHipI(t) : t < STROKE0 ? mix(lHipI(t), NECK_I(STROKE0), sm((t - STROKE0 + 0.4) / 0.4)) : t < STROKE1 ? NECK_I(t) : t < STROKE1 + 0.4 ? mix(NECK_I(STROKE1), lHipI(t), sm((t - STROKE1) / 0.4)) : lHipI(t);
  const m = mouthOf(BULL_I, headI(t));
  if (t < FEED_TO - 0.2) { const push = sm(t / 1.2) * (1 - sm((t - 1.6) / 0.4)); return [m[0] + 0.07 - 0.05 * push, m[1] + 0.02, m[2] + 0.1 - 0.06 * push]; }
  if (t < FEED_TO + 0.4) return mix([m[0] + 0.07, m[1] + 0.02, m[2] + 0.1], L_HIP_I, sm((t - FEED_TO + 0.2) / 0.6));
  return L_HIP_I;
};
/** the first magnet: in his left hand at the lips until it slides in (gone by the swallow) */
export const MAGNET_IN = T.sapinya0 - 0.15;
const GIVE0 = T.menyodorkan - 0.15, GIVE: Pt = [0.32, 1.1, 2.9], TAKE = T.sebatang + 0.3;
/** his right hand: on the hip, then out to Bowo with the second magnet */
export const ILHAM_R = (t: number): Pt => t < GIVE0 ? R_HIP_I : t < TAKE + 0.2 ? mix(R_HIP_I, GIVE, sm((t - GIVE0) / 0.55)) : mix(GIVE, R_HIP_I, sm((t - TAKE - 0.2) / 0.6));
const L_HIP_B: Pt = [BOWO_AT[0] - 0.23, 0.95, 3.0], R_HIP_B: Pt = [BOWO_AT[0] + 0.24, 0.95, 3.0];
/** the halter of Bowo's bull (its muzzle) */
export const HALTER_B = (t: number): Pt => { const m = mouthOf(bullB(t), headB(t)); return [m[0] + 0.06, m[1] + 0.06, m[2] + 0.08]; };
/** Bowo's left hand: on the hip, on the halter for the pulls, then out to take the magnet and keep it */
export const BOWO_L = (t: number): Pt => {
  const p0 = PULLS[0] - 0.4, p1 = PULLS[1] + 1.0, meet: Pt = [GIVE[0] + 0.07, GIVE[1], GIVE[2]], keep: Pt = [BOWO_AT[0] - 0.24, 1.05, 3.1];
  if (t >= p0 && t < p1) return t < p0 + 0.35 ? mix(L_HIP_B, HALTER_B(t), sm((t - p0) / 0.35)) : HALTER_B(t);
  if (t >= p1 && t < p1 + 0.4) return mix(HALTER_B(p1), L_HIP_B, sm((t - p1) / 0.4));
  return t < TAKE - 0.5 ? L_HIP_B : t < TAKE ? mix(L_HIP_B, meet, sm((t - TAKE + 0.5) / 0.5)) : mix(meet, keep, sm((t - TAKE) / 0.6));
};
/** the second magnet: in Ilham's right hand, then in Bowo's left */
export const MAGNET2 = (t: number): Pt | null => t < GIVE0 ? null : t < TAKE ? ILHAM_R(t) : BOWO_L(t);
/** Bowo's right hand: brushing his bull's flank (the start), then on the hip */
const BRUSH_TO = T.pak1 - 0.3;
export const BOWO_R = (t: number): Pt => { const flank: Pt = [1.3, 1.05, 2.6]; return t < BRUSH_TO ? [flank[0] + 0.13 * Math.sin(t * 4.2), flank[1] + 0.05 * Math.cos(t * 4.2), flank[2]] : t < BRUSH_TO + 0.4 ? mix(flank, R_HIP_B, sm((t - BRUSH_TO) / 0.4)) : R_HIP_B; };
/** the brush in his right hand at the start */
export const BRUSHING = (t: number) => t < BRUSH_TO + 0.4;
/** the grass-cutter's sickle hand in the lot: a sweep at knee height every 1.3 s */
export const ARIT = (t: number): Pt => { const u = ((t % 1.3) + 1.3) % 1.3 / 1.3, s = u < 0.35 ? -1 + 2 * sm(u / 0.35) : 1 - 2 * sm((u - 0.35) / 0.65); return [7.45 + 0.22 * s, 0.42, -0.25 + 0.08 * Math.cos(Math.PI * s)]; };
/** where the mantri's fingers press: the bull's belly behind the front legs, on the camera side */
export const BELLY = (t: number): Pt => { const b = bullB(t); return [b.x - 0.25, 0.86, b.z + 0.27]; };

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number, t?: [number, number]): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd], t });
export const SOLIDS: Solid[] = [
  box("Ilham's trough", (TROUGH_X[0] + TROUGH_X[1]) / 2, (TROUGH_Z[0] + TROUGH_Z[1]) / 2, 0.2, (TROUGH_Z[1] - TROUGH_Z[0]) / 2),
  box("Bowo's trough", -(TROUGH_X[0] + TROUGH_X[1]) / 2, (TROUGH_Z[0] + TROUGH_Z[1]) / 2, 0.2, (TROUGH_Z[1] - TROUGH_Z[0]) / 2),
  box("Ilham's bull", BULL_I.x, BULL_I.z, 0.95, 0.27), box("Bowo's bull", BULL_B.x - 0.12, BULL_B.z, 1.07, 0.27),
  box("Ilham's tub", TUB_I[0], TUB_I[2], 0.24, 0.24), box("Bowo's tub", TUB_B[0], TUB_B[2], 0.24, 0.24),
  box("Ilham's post", POST_I[0], POST_I[2], 0.06, 0.06), box("Bowo's post", POST_B[0], POST_B[2], 0.06, 0.06),
  box("the committee's crate", CRATE[0], CRATE[2], 0.3, 0.22),
  box("the rubble", 8.9, -2.6, 1.1, 0.9),
];

const members: Member[] = [
  { name: "ilham", person: ILHAM, at: ILHAM_AT, W: 0.5, seed: 43, tempo: 0.95 },
  { name: "bowo", person: BOWO, at: BOWO_AT, W: 0.52, seed: 61 },
  { name: "panitia", person: PANITIA, at: [-4.6, 3.55], W: 0.5, seed: 73, tempo: 0.9 },
  { name: "mantri", person: MANTRI, at: [-10.5, 4.3], W: 0.48, seed: 89 },
  { name: "warga1", person: WARGA1, at: [-5.95, 3.65], W: 0.48, seed: 101 },
  { name: "warga2", person: WARGA2, at: [7.45, 0.25], W: 0.48, seed: 109, tempo: 0.9 },
  { name: "warga3", person: WARGA3, at: [-6.35, 3.05], W: 0.48, seed: 127 },
  { name: "anak", person: ANAK, at: [2.6, 4.75], W: 0.38, seed: 139, tempo: 0.9 },
  { name: "anak2", person: ANAK2, at: [4.6, 2.1], W: 0.36, seed: 151 },
  { name: "warga4", person: WARGA4, at: [0, 0.9], W: 0.48, seed: 173, tempo: 0.95 },
  { name: "warga5", person: WARGA5, at: [7.0, 1.15], W: 0.48, seed: 181 },
  { name: "warga6", person: WARGA6, at: [1.0, -6.1], W: 0.48, seed: 191 },
  { name: "kakek", person: KAKEK, at: [CRATE[0], CRATE[2] - 0.55], W: 0.48, seed: 163, tempo: 0.8 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 3, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a walker pacing a strip: from its start to `b` and back, again and again, at `v` m/s with a short stop at each end */
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8): Beat[] => {
  const out: Beat[] = [], d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }, { t, attend: null }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
/** the same pacing, also telling where and when it ends (to walk on from there) */
const paceTo = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8) => {
  const beats = pace(a, b, v, t0, until, stop), last = beats.filter((x) => "walk" in x).at(-1) as { t: number; walk: [number, number]; dur: number };
  return { beats, end: last.walk, at: last.t + last.dur + 0.05 };
};
/** a walk along a list of points at `v` m/s from `t0` (each leg its own beat) */
const route = (from: [number, number], pts: [number, number][], v: number, t0: number): Beat[] => {
  const out: Beat[] = [{ t: t0, attend: null }]; let t = t0, p = from;
  for (const q of pts) { const dur = Math.hypot(q[0] - p[0], q[1] - p[1]) / v; out.push({ t, walk: q, dur }); t += dur + 0.05; p = q; }
  return out;
};
const BULL_I_P: Pt = [BULL_I.x + 0.3, 1.0, BULL_I.z], BULL_B_P = (t: number): Pt => [bullB(t).x - 0.3, 1.0, BULL_B.z], TUB_I_P: Pt = [TUB_I[0], 0.4, TUB_I[2]];
const Q1A = T.q1 - 0.2, Q1B = T.q1e + 0.3;
// the lane walkers keep x 0.2 between Ilham and Bowo (B107), then the middle of the lane
const LANE_IN: [number, number][] = [[0.2, 1.9], [0, 1.3]];

const LANE_WALK = paceTo([0, 0.9], [0, -5.8], 0.9, 0.3, 27);

const tracks: Record<string, Beat[]> = {
  ilham: [
    op(ILHAM_R, 0, TOTAL + 1, 2, 1.0, ILHAM_L),
    { t: 0, attend: [BULL_I.x + 1.5, 1.0, BULL_I.z], amt: 0.7 }, { t: 0, face: "focus", dur: 2.2 },
    { t: T.pak0, glance: "bowo", dur: 0.9 }, { t: T.panitia0, glance: "panitia", dur: 1.2 }, { t: T.sehat - 0.2, attend: BULL_I_P, amt: 0.5 },
    { t: T.ngakak + 0.1, attend: "bowo", amt: 0.5 }, { t: T.q1e + 0.05, face: "neutral", dur: 1.0 },
    { t: T.diam - 0.3, walk: STROKE_AT, dur: 0.6 }, { t: T.diam - 0.3, attend: BULL_I_P, amt: 0.6 }, { t: T.mengusap, face: "focus", dur: 1.6 },
    { t: T.sapinya1 + 0.5, walk: ILHAM_AT, dur: 0.6 }, { t: T.dua, attend: TUB_I_P, amt: 0.5 },
    { t: T.punggung, glance: BULL_B_P, dur: 1.4 }, { t: T.melengkung, face: "surprise", dur: 1.0 }, { t: T.mengunyah, attend: BULL_I_P, amt: 0.6 }, { t: T.lahap - 0.4, face: "laugh", dur: 1.2 },
    { t: T.datang, glance: "mantri", dur: 1.2 }, { t: T.melenguh, attend: BULL_B_P, amt: 0.6 }, { t: T.q2 + 0.4, face: "surprise", dur: 1.4 },
    { t: T.panitia2, attend: [0, 1.0, -1.0], amt: 0.5 }, { t: T.ilhamE - 0.3, hop: 1, dur: 0.55, laugh: true },
    { t: T.menyodorkan - 0.3, attend: "bowo", amt: 0.7 }, ...say(T.q3, T.q3e, 19), { t: T.q3e + 0.05, face: "laugh", dur: 0.7 },
  ],
  bowo: [
    op(BOWO_R, 0, Q1A, 2, 1.0, BOWO_L), op(BOWO_R, Q1B, TOTAL + 1 - Q1B, 2, 1.0, BOWO_L), { t: 0, attend: BULL_B_P, amt: 0.6 },
    { t: T.pak0 + 0.2, glance: "ilham", dur: 0.9 }, { t: T.panitia0 + 0.1, glance: "panitia", dur: 1.0 },
    { t: T.pak1, attend: "ilham", amt: 0.6 }, { t: T.ngakak - 0.1, hop: 2, dur: 1.0, laugh: true }, { t: T.ngakak, face: "laugh", dur: 0.6 },
    { t: Q1A + 0.05, point: [BULL_I.x + 1.2, 1.0, BULL_I.z], dur: Q1B - Q1A - 0.1, hand: "l", lean: 3, dip: 0.02 }, ...say(T.q1, T.q1e, 7), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.diam + 0.4, attend: BULL_B_P, amt: 0.5 },
    { t: T.punggung - 0.1, attend: BULL_B_P, amt: 0.8 }, { t: T.melengkung, face: "surprise", dur: 1.6 }, { t: T.disentuh0, face: "focus", dur: 1.8 }, { t: T.sapiI + 0.3, glance: "ilham", dur: 1.0 },
    { t: T.datang + 0.4, glance: "panitia", dur: 1.0 }, { t: PULLS[0] - 0.3, attend: BULL_B_P, amt: 0.8 }, { t: T.melenguh + 0.3, face: "surprise", dur: 0.9 }, { t: T.disuruh + 0.3, face: "surprise", dur: 0.9 },
    { t: T.q2, attend: "mantri", amt: 0.6 }, { t: T.q2e, face: "neutral", dur: 1.2 },
    { t: T.panitia2 + 0.2, attend: [0, 1.0, -1.0], amt: 0.4 }, { t: T.tiga, face: "surprise", dur: 1.2 }, { t: T.menyodorkan - 0.2, attend: "ilham", amt: 0.6 }, { t: T.sebatang, face: "surprise", dur: 1.4 }, { t: T.q3 + 0.4, face: "surprise", dur: 1.4 },
  ],
  panitia: [
    { t: 0, attend: [CRATE[0], 0.8, CRATE[2]], amt: 0.4 }, { t: T.panitia0 - 0.1, attend: null }, { t: T.panitia0 + 0.1, point: [BULL_I.x, 1.0, BULL_I.z], dur: 1.6, hand: "r", lean: 2, dip: 0.02 }, { t: T.sehat - 0.2, face: "laugh", dur: 0.9 },
    { t: T.ngakak + 0.2, glance: "bowo", dur: 1.0 }, { t: 20.0, attend: "warga1", amt: 0.5 },
    ...route([-4.6, 3.55], [[0.25, 3.95]], 1.05, 29.6), { t: 35.2, attend: BULL_B_P, amt: 0.6 }, { t: T.q2 + 0.4, glance: "mantri", dur: 1.4 },
    ...route([0.25, 3.95], [[0.2, 3.9], ...LANE_IN, [0, LEADER_Z[0]]], 1.05, T.q2e + 0.25), { t: 50.0, attend: [0, 1.0, -6.0], amt: 0.5 },
    op(halter(0), LEAVE_SET, TOTAL - LEAVE_SET + 1, 2, 1.0), { t: LEAVE, walk: [0, LEADER_Z[0] - COW_V * (TOTAL - LEAVE)], dur: TOTAL - LEAVE },
  ],
  mantri: [
    ...route([-10.5, 4.3], [[-4.0, 4.3]], 1.05, 22.8), { t: 29.0, attend: "panitia", amt: 0.5 },
    ...route([-4.0, 4.3], [[1.9, 4.1], [1.9, 3.08]], 1.05, 29.45), { t: 35.4, attend: BULL_B_P, amt: 0.6 },
    { t: T.q2 - 0.55, point: (t: number) => BELLY(t), dur: T.q2e - T.q2 + 0.75, hand: "l", lean: 0, dip: 0 }, { t: T.q2 - 0.4, face: "focus", dur: 0.4 }, ...say(T.q2, T.q2e, 23),
    { t: T.q2e + 0.3, attend: "bowo", amt: 0.5 },
  ],
  warga1: [
    { t: 0, attend: "kakek", amt: 0.5 }, { t: T.ngakak + 0.3, face: "laugh", dur: 1.0 }, { t: 29.6, glance: "mantri", dur: 1.0 },
    ...route([-5.95, 3.65], [[-4.6, 4.2], [0.2, 4.2], ...LANE_IN, [0, LEADER_Z[1]]], 1.08, T.q2 - 0.2), { t: 50.8, attend: [0, 1.0, -6.0], amt: 0.5 },
    op(halter(1), LEAVE_SET, TOTAL - LEAVE_SET + 1, 2, 1.0), { t: LEAVE, walk: [0, LEADER_Z[1] - COW_V * (TOTAL - LEAVE)], dur: TOTAL - LEAVE },
  ],
  warga2: [{ t: 0, body: "stoop", dur: TOTAL + 1, lean: 8 }, op(ARIT, 0, TOTAL + 1, 6, 0.8), { t: 0, attend: [7.45, 0.3, -0.25], amt: 0.6 }],
  warga3: [
    { t: 0, attend: "panitia", amt: 0.4 }, { t: T.ngakak + 0.2, glance: "bowo", dur: 1.0 },
    ...route([-6.35, 3.05], [[-6.35, 4.4], [0.2, 4.4], ...LANE_IN.slice(0, 1), [0.05, LEADER_Z[2]]], 1.08, T.q2e + 0.6), { t: 50.6, attend: [0, 1.0, -6.0], amt: 0.5 },
    op(halter(2), LEAVE_SET, TOTAL - LEAVE_SET + 1, 2, 1.0), { t: LEAVE, walk: [0.05, LEADER_Z[2] - COW_V * (TOTAL - LEAVE)], dur: TOTAL - LEAVE },
  ],
  anak: [...pace([2.6, 4.75], [4.9, 4.75], 0.6, 0.4, TOTAL, 1.4), { t: T.ngakak + 0.1, face: "laugh", dur: 1.0 }],
  anak2: [...pace([4.6, 2.1], [7.8, 2.1], 0.5, 0.9, TOTAL, 1.8)],
  warga4: [...LANE_WALK.beats, ...route(LANE_WALK.end, [[0, -6.0], [-5.6, -6.0]], 0.9, LANE_WALK.at), { t: LANE_WALK.at + 12, attend: [0, 1.0, -2.0], amt: 0.4 }],
  warga5: [...pace([7.0, 1.15], [8.8, 1.15], 0.5, 0.2, TOTAL, 1.0)],
  warga6: [...pace([1.0, -6.1], [9.0, -6.1], 0.8, 0.2, TOTAL, 1.0)],
  kakek: [{ t: 0, body: "sit", dur: TOTAL + 1, seat: 0.44 }, { t: 0, attend: [CRATE[0], 0.8, CRATE[2]], amt: 0.5 }, { t: T.ngakak + 0.2, glance: "bowo", dur: 1.0 }, { t: T.ngakak + 0.3, face: "laugh", dur: 1.0 }, { t: 29.4, glance: "mantri", dur: 1.2 }],
};
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Mas Ilham menyuapkan (medium: the magnet at the bull's mouth)   1.56 magnet (insert: fingers, the rod, the muzzle)   3.12 kandang sebelah (aerial)
// 3.96 punya Pak Bowo (medium, low: brushing his bull)   5.34 panitia kurban (medium: the man at the tent)   6.76 beli sapi yang paling sehat (wide, high: the bulls)
// 9.00 Pak Bowo ngakak (close)   10.56 "Magnet? Sapimu mau jadi kompas, Ham?" (medium: a pan from Bowo to Ilham's bull)   13.54 Ilham diam (close)
// 15.14 mengusap leher sapinya (insert)   16.90 dua kandang (wide, high)   17.74 makan rumput (top-down insert: the grass in the trough)
// 18.92 lahan bekas bongkaran rumah (wide: the lot, the man cutting)   20.60 paku dan kawat (top-down insert: nails and wire in the grass)
// 23.38 minggu kedua (aerial)   24.62 sapi Bowo .. punggung melengkung (insert: the bull in profile, the back arches)   27.00 rumputnya nggak disentuh (insert, high)
// 28.18 sapi Ilham masih mengunyah (medium, low)   31.12 seminggu sebelum kurban (wide)   32.62 panitia datang bareng mantri hewan (wide, tracked)
// 34.60 sapi Bowo melenguh tiap disuruh jalan (medium)   37.18 "Kayaknya ada besi di perutnya." (close)   40.28 .. 49.34 cut-away (the nail)
// 49.44 Magnet Ilham (insert, low: the bull chewing calmly)   50.66 .. 54.86 cut-away (the magnet holds the iron)   54.96 panitia membawa tiga sapi Ilham (wide)
// 56.68 Ilham menyodorkan sebatang magnet ke Bowo (medium)   59.80 "Biar jadi kompas, Wo." (the hook framing: the loop)
export const HOOK_CAM = frame({ pos: V(-1.05, 0, 2.7), h: 1.5 }, "medium", "threeq", { side: -24 });

const C2 = frame({ pos: V(-0.6, 0.82, 2.38), h: 0.36 }, "insert", "threeq", { w: 0.6, side: 18 });                     // magnet (at the mouth)
const C3 = lens(frame({ pos: V(1.4, 0, -0.8), h: 1.8 }, "aerial", "high", { side: 12 }), 60);                            // kandang sebelah (aerial)
const C4 = frame({ pos: V(1.0, 0, 2.85), h: 1.45 }, "medium", "low", { side: 22 });                                      // punya Pak Bowo (low)
const C5 = frame({ pos: V(-5.2, 0, 3.0), h: 1.6 }, "wide", "threeq", { side: 10 });                                     // panitia kurban (the whole tent)
const C6 = frame({ pos: V(0, 0, 2.4), h: 1.6 }, "wide", "high", { side: 0 });                                            // sapi yang paling sehat (the two bulls)
const C7 = frame({ pos: V(0.75, 0, 2.95), h: 1.45 }, "close", "eye", { side: 18 });                                      // Pak Bowo ngakak
const C8 = frame({ pos: V(0.2, 0, 2.9), h: 1.45 }, "medium", "threeq", { side: 30 });                                    // "Magnet? ..." (a pan to Ilham's bull)
const C9 = frame({ pos: V(-1.12, 0, 2.95), h: 1.45 }, "close", "eye", { side: -16 });                                    // Ilham diam
const C10 = frame({ pos: V(-1.05, 0.95, 2.5), h: 0.5 }, "insert", "threeq", { w: 0.8, side: -10 });                     // mengusap leher sapinya
const C11 = frame({ pos: V(0, 0, 0.4), h: 2.2 }, "wide", "high", { side: -8 });                                          // dua kandang
const C12 = frame({ pos: V(-1.2, 0.3, 2.3), h: 0.3 }, "insert", "top", { w: 1.2 });                                    // makan rumput (top-down: the tub under the open sky)
const C13 = lens(frame({ pos: V(7.6, 0, -1.4), h: 1.8 }, "wide", "high", { side: -18 }), 52);                            // lahan bekas bongkaran rumah
const C14 = frame({ pos: V(6.4, 0.05, 0.35), h: 0.3 }, "insert", "top", { w: 0.75 });                            // paku dan kawat (top-down)
const C15 = lens(frame({ pos: V(3.6, 0, 0.2), h: 2.0 }, "aerial", "high", { side: -14 }), 58);                          // minggu kedua (aerial)
const C16 = frame({ pos: V(2.0, 0.3, 2.3), h: 1.5 }, "insert", "eye", { w: 2.7, side: 6 });                                 // punggung melengkung (the bull in profile)
const C17 = frame({ pos: V(0.95, 0.2, 2.3), h: 0.5 }, "insert", "high", { w: 1.0, side: 20 });                  // rumputnya nggak disentuh
const C18 = frame({ pos: V(-1.3, 0, 2.5), h: 1.4 }, "medium", "low", { side: -34 });                                    // sapi Ilham masih mengunyah
const C19 = frame({ pos: V(-1.6, 0, 3.2), h: 1.8 }, "wide", "threeq", { side: -14 });                                    // seminggu sebelum kurban
const C20a = frame({ pos: V(-1.1, 0, 4.0), h: 1.8 }, "wide", "threeq", { side: 6 });                                       // panitia datang (from)
const C20b = frame({ pos: V(0.0, 0, 3.9), h: 1.8 }, "wide", "threeq", { side: 6 });                                       // panitia datang bareng mantri
const C21 = frame({ pos: V(1.3, 0, 2.8), h: 1.5 }, "medium", "threeq", { side: 16 });                                    // sapi Bowo melenguh tiap disuruh jalan
const C22 = frame({ pos: V(1.9, 0, 3.08), h: 1.45 }, "close", "eye", { side: 22 });                                      // "Kayaknya ada besi di perutnya."
const C23 = frame({ pos: V(0, 0, 3.0), h: 1.6 }, "medium", "threeq", { side: 4 });                                       // (under the cut-away)
const C24 = frame({ pos: V(-1.0, 0.2, 2.3), h: 0.9 }, "insert", "low", { w: 1.3, side: 24 });                           // Magnet Ilham (the bull chewing)
const C25 = frame({ pos: V(0, 0, 2.6), h: 1.6 }, "medium", "threeq", { side: -6 });                                      // (under the second cut-away)
const C26 = frame({ pos: V(0, 0, -4.0), h: 2.0 }, "wide", "high", { side: 0 });   // the lane past the two men (they stay under the frame)                                          // panitia membawa tiga sapi Ilham
const C27 = frame({ pos: V(0, 0, 2.95), h: 1.45 }, "medium", "threeq", { side: 14 });                                    // Ilham menyodorkan sebatang magnet

export const shots: Shot[] = [
  // PUSH-IN: Ilham pushes the magnet into his bull's mouth
  { from: 0, target: "Mas Ilham menyuapkan magnet", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // PUSH-IN: the rod at the bull's lips
  { from: T.magnet0 - 0.1, target: "magnet (insert)", a: C2, b: dolly(C2, 0.08), ease: "out" },
  // CRANE: over the two sheds, the yard, the lot, the road (wide lens, B117 a)
  { from: T.kandang - 0.1, target: "kandang sebelah (aerial)", a: C3, b: dolly(C3, 0.035), ease: "lin" },
  // ORBIT: low round Bowo brushing his bull
  { from: T.pak0 - 0.1, target: "punya Pak Bowo (low)", a: C4, b: orbit(C4, -8), ease: "io" },
  // PUSH-IN: the committee's tent, its banner whole (B153)
  { from: T.panitia0 - 0.1, target: "panitia kurban", a: C5, b: dolly(C5, 0.05), ease: "out" },
  // ORBIT: high over the two bulls
  { from: T.beli - 0.1, target: "beli sapi yang paling sehat (wide, high)", a: C6, b: orbit(C6, 8), ease: "io" },
  // PUSH-IN: Bowo laughs
  { from: T.pak1 - 0.1, target: "Pak Bowo ngakak", a: C7, b: dolly(C7, 0.05), ease: "out" },
  // PAN: from Bowo to Ilham's bull
  { from: T.q1 - 0.15, target: "Magnet? Sapimu mau jadi kompas, Ham? (Bowo points)", a: C8, b: tiltTo(C8, V(-1.1, 0.9, 2.4)), ease: "io" },
  // PUSH-IN: the silent man
  { from: T.ilham1 - 0.1, target: "Ilham diam (close)", a: C9, b: dolly(C9, 0.06), ease: "out" },
  // PUSH-IN: his hand on the bull's neck
  { from: T.mengusap - 0.1, target: "mengusap leher sapinya (insert)", a: C10, b: dolly(C10, 0.1), ease: "in" },
  // ORBIT: high over the two sheds
  { from: T.dua - 0.1, target: "dua kandang (wide, high)", a: C11, b: orbit(C11, -3), ease: "lin" },
  // CRANE: top-down onto the grass in the tub, the bull's muzzle in it
  { from: T.makan - 0.1, target: "makan rumput (top-down)", a: C12, b: dolly(C12, 0.08), ease: "out" },
  // PUSH-IN: the lot of the pulled-down house
  { from: T.lahan - 0.1, target: "lahan bekas bongkaran rumah (wide)", a: C13, b: dolly(C13, 0.05), ease: "io" },
  // CRANE: top-down onto the nails and wire in the grass
  { from: T.paku0 - 0.1, target: "paku dan kawat berserakan (top-down)", a: C14, b: dolly(C14, 0.1), ease: "out" },
  // PULL-OUT: the second week from above
  { from: T.minggu - 0.1, target: "minggu kedua (aerial)", a: C15, b: dolly(C15, -0.03), ease: "lin" },
  // PUSH-IN: Bowo's bull in profile, its back arching (the signature)
  { from: T.sapiB - 0.1, target: "sapi Bowo berdiri dengan punggung melengkung (insert)", a: C16, b: dolly(C16, 0.06), ease: "out" },
  // ORBIT: the full tub nobody eats from
  { from: T.disentuh0 - 0.1, target: "rumputnya nggak disentuh (insert, high)", a: C17, b: orbit(C17, -9), ease: "io" },
  // ORBIT: low on Ilham's bull chewing
  { from: T.sapiI - 0.1, target: "sapi Ilham masih mengunyah (low)", a: C18, b: orbit(C18, 8), ease: "io" },
  // PUSH-IN: a week before kurban, the yard
  { from: T.seminggu - 0.1, target: "seminggu sebelum kurban (wide)", a: C19, b: dolly(C19, 0.05), ease: "out" },
  // TRUCK: along the yard with the committee man and the officer
  { from: T.panitia1 - 0.1, target: "panitia datang bareng mantri hewan (wide, tracked)", a: C20a, b: C20b, ease: "lin" },
  // PUSH-IN: Bowo pulls, the bull groans
  { from: T.sapiB2 - 0.1, target: "sapi Bowo melenguh tiap disuruh jalan", a: C21, b: dolly(C21, 0.06), ease: "io" },
  // PUSH-IN: the officer's verdict
  { from: T.q2 - 0.15, target: "Kayaknya ada besi di perutnya. (close)", a: C22, b: dolly(C22, 0.05), ease: "io" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the nail into the reticulum)", a: C23, b: C23, ease: "io" },
  // PUSH-IN: low on Ilham's bull chewing calmly
  { from: T.magnet1 - 0.1, target: "Magnet Ilham (insert, low)", a: C24, b: dolly(C24, 0.1), ease: "io" },
  // HOLD: under the second cut-away
  { from: T.di2 - 0.1, target: "(cut-away: the magnet holds the iron)", a: C25, b: C25, ease: "io" },
  // PULL-OUT: the three led down the lane
  { from: T.panitia2 - 0.1, target: "panitia membawa tiga sapi Ilham (wide)", a: C26, b: dolly(C26, -0.04), ease: "out" },
  // ORBIT: the magnet held out to Bowo
  { from: T.ilham4 - 0.1, target: "Ilham menyodorkan sebatang magnet ke Bowo", a: C27, b: orbit(C27, -8), ease: "io" },
  // ARC: swinging round onto the hook framing as Ilham says the line: the loop
  { from: T.q3 - 0.15, target: "Biar jadi kompas, Wo. (the hook framing)", a: frame({ pos: V(-1.05, 0, 2.7), h: 1.5 }, "medium", "threeq", { side: -36 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Mas Ilham menyuapkan magnet", a: HOOK_CAM }];

/** B153: the signs with words on them, as their four world corners (world.tsx draws them there): each is whole in the frame or out of it */
const board = (id: string, x: number, y: number, z: number, w: number, h: number) => ({ id, corners: [[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z]] as [number, number, number][] });
export const SIGN_TENT = { p: [TENT[0], 1.8, TENT[2] + 1.05] as Pt, w: 1.6, h: 0.36 };   // under the valance (2.04 .. 2.2), not behind it
export const SIGNS = [board("PANITIA KURBAN", SIGN_TENT.p[0], SIGN_TENT.p[1], SIGN_TENT.p[2], SIGN_TENT.w, SIGN_TENT.h)];
