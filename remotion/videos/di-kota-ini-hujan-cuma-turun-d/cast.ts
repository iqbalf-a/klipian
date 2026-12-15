/* Di kota ini, hujan cuma turun di atas orang yang bohong: the moments, the blocking, the rain clouds and the shot list, all pure (no React, no three.js),
   in world studs (a person 3.4 tall, DESIGN.md section 14, B137, B169). The world-rule story (profiles/blok-town.md rule 16): a lie brings a small rain
   cloud over the liar (the guard who says he is awake, Bang Dodi's "Otw, Bos!" from his bed, Pak Camat the umbrella shop's best customer, the liars who
   walk with a bucket on their heads). The limit: the town fears a dry season, because an honest town dries the reservoir. The hero has never been rained
   on; Kakek's line "hujan yang nggak turun itu nabung" is planted. Ninety dry days; Pak Camat's lie-together on the square gives one drop a head (a lie
   on purpose counts for little). Twelve years of saved rain: the hero climbs the water tower and tells his first lie, a storm only over him fills the
   reservoir. Now every dry season the town stares at him, and his savings are spent: one drop.
   Blocking from above (x to the right of the opening shot, z toward its camera):
      the square (alun-alun) x -16..16, z -10..10, Pak Camat's crate on its west half, the dry-days board at its north-west corner; the promenade z -12..-10;
      the reservoir (waduk) x -14..12, z -36..-12, its floor 3.2 under the square; the water tower on the east bank (14, -24), its ladder on its south face;
      the south road z 10..16 and its row: Kakek's house (x -29), the umbrella shop (x -1), Bang Dodi's rented room (x 18); the east road x 16..22, the
      guard post at the housing estate's lane (z -2..4, going east from x 24) with the potholes; the west road x -22..-16 and the district office (front x -25).
   Every time comes from the voice (words.json) through `T` (B111, B165): `wn(word, about)` takes the spoken word nearest that second. */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[];
const key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const k = key(tok), m = X.filter((w) => key(w.w) === k); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a;
const wnb = (tok: string, about: number) => near(tok, about).b;

/** the moments of the story, read from the voice */
export const T = {
  // hook
  hujan0: wn("hujan", 1.26), orang0: wn("orang", 2.7), dan0: wn("Dan", 3.82), belum0: wn("belum", 6.42), seumur: wn("seumur", 7.5), hookEnd: wnb("hidup", 7.86),
  // the liars of the town
  satpam: wn("Satpam", 9.26), bilang0: wn("bilang", 10.3), posnya: wn("posnya", 11.8), bang0: wn("Bang", 13.46), otw: wn("Otw", 14.48), padahal: wn("padahal", 15.64),
  kamarnya: wn("kamarnya", 17.3), toko: wn("Toko", 19.13), pelanggan: wn("pelanggan", 20.6), orang1: wn("Orang", 22.36), santai: wn("santai", 23.54), orang2: wn("orang", 24.48), ember: wn("ember", 26.02),
  // the limit
  cuma0: wn("Cuma", 27.22), kemarau0: wn("kemarau", 29.52), soalnya: wn("Soalnya", 31.03), jujur1: wn("jujur", 32.78), langit0: wn("langit", 33.86), waduk0: wn("waduk", 35.12), kering1: wn("kering", 35.78),
  // the dry one
  aku1: wn("Aku", 38.32), anak: wn("Anak-anak", 40.22), kerupuk: wn("Kerupuk", 41.44), bang1: wn("Bang", 42.34), hidupmu: wn("Hidupmu", 43.56), tapi0: wn("Tapi", 45.32),
  hujan1: wn("Hujan", 47.28), dia: wn("Dia", 49.76),
  // the dry season
  terus0: wn("Terus", 51.63), panjang: wn("panjang", 53.42), sembilan: wn("Sembilan", 54.44), hari: wn("hari", 55.34), setetes0: wn("setetes", 56.1), waduk1: wn("Waduk", 57.24),
  lele0: wn("lele-lele", 59.38), siripnya: wn("siripnya", 60.7),
  // lying together
  pak1: wn("Pak", 62.02), ayo: wn("Ayo", 64.02), semua: wn("Semua", 65.54), aku4: wn("Aku", 66.74), aku5: wn("Aku", 68.08), bahkan: wn("Bahkan", 69.4), jalan1: wn("jalan", 70.68),
  mulus: wn("mulus", 71.4), tapi1: wn("Tapi", 72.22), gerimis1: wn("gerimis", 74.62), setetes1: wn("setetes", 74.96),
  // the savings
  terus1: wn("Terus", 76.88), kakek1: wn("Kakek", 78.24), dua0: wn("Dua", 79.18), berarti: wn("Berarti", 81.44), tahun2: wn("tahun", 83.36), aku2: wn("Aku", 84.93),
  gemeteran: wn("gemeteran", 86.4), terus2: wn("terus", 87.34), hidupku: wn("hidupku", 89.54), aku3: wn("Aku", 91.26), ketinggian: wn("ketinggian", 92.96),
  // the storm
  langit1: wn("Langit", 95.14), hitam: wn("hitam", 96.76), petir: wn("Petir", 97.5), dua1: wn("Dua", 98.74), sekaligus: wn("sekaligus", 100.36), cuma1: wn("cuma", 101.04),
  tumpah: wn("tumpah", 102.3), waduk2: wn("waduk", 103.58),
  // the end
  waduk3: wn("Waduk", 104.48), lele1: wn("lele", 105.82), satu1: wn("satu", 106.98), joget: wn("joget", 108.4), kakek2: wn("Kakek", 109.45), kan: wn("Kan", 110.7),
  sekarang: wn("Sekarang", 112.82), satu2: wn("satu", 114.28), masalahnya: wn("Masalahnya", 116.86), habis: wn("habis", 118.84),
};
export const LOOP_AT = wnb("habis", 118.84) + 0.3;   // the voice ends here; from here the picture is the first moment again (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;               // the outro beat (story.json) is 0.7 s

// ---------- the town map ----------
export const PL = 0.1, SW = 0.2;                                 // the square's paving, the sidewalks
export const SQ = { x: 16, z: 10 };                              // the square's half sizes
export const WADUK = { x0: -14, x1: 12, z0: -36, z1: -12, floor: -3.2 };
export const TOWER: V3 = [14, PL, -24];                         // the water tower on the east bank
export const TANK = { y0: 16, y1: 20.2, r: 2.8 };               // its tank; the walkway round it at y0
export const LADDER_Z = -20.6;                                   // the ladder on the tower's south face
export const TOP: V3 = [15.1, TANK.y0 + 0.1, -20.9];             // where the hero stands on the walkway
export const BOARD: V3 = [-9, PL, -8.6];                         // the dry-days board, facing the square (+z)
export const CRATE: V3 = [-13, PL, 0];                           // Pak Camat's crate on the square, he faces east
export const CRATE_H = 1.0;
export const POST: V3 = [25.8, SW, 6.6];                         // the guard post's booth, its window to the road (-x)
export const GUARD: V3 = [23.2, SW, 5.0];                        // the guard's chair beside it
export const ROOM = { x0: 14, x1: 22, z0: 19.2, z1: 24.4, h: 4.6 };   // Bang Dodi's rented room, open to the south road
export const BED: V3 = [17, SW, 23.3];
export const SHOP: V3 = [-1, SW, 19.2];                          // the umbrella shop's front
export const YARD: V3 = [-29, SW, 21.6];                         // Kakek's bale-bale in his front yard
export const LANE = { z0: -2, z1: 4 };                           // the housing estate's lane going east from x 24
const cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
export const lerp = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
export const face = (from: V3, to: V3) => rotTo(to[0] - from[0], to[2] - from[2]);

// ---------- the light and the water ----------
export type Phase = "day" | "dry" | "storm";
export const phase = (t: number): Phase => (t >= T.terus0 && t < T.langit1) || (t >= T.sekarang && t < LOOP_AT) ? "dry" : t >= T.langit1 && t < T.lele1 ? "storm" : "day";
/** 0 to 1: how dark the storm makes the sky */
export const stormDark = (t: number) => (t < T.langit1 || t >= T.lele1 ? 0 : t < T.hitam ? ez((t - T.langit1) / (T.hitam - T.langit1)) : t < T.waduk3 ? 1 : 1 - ez((t - T.waduk3) / (T.lele1 - T.waduk3)));
const FULL = -0.35, NORMAL = -1.0, DRY = WADUK.floor;
/** the reservoir's water level (y); below the floor + 0.05 there is no water, only the cracked mud */
export const level = (t: number) => {
  if (t >= LOOP_AT) return NORMAL;
  if (t >= T.sekarang) return -2.5;
  if (t >= T.waduk3) return FULL;
  if (t >= T.dua1) return DRY + (FULL - DRY) * ez((t - T.dua1) / (T.waduk3 + 0.3 - T.dua1));
  if (t >= T.terus0) return DRY - 0.1;
  if (t >= T.aku1) return NORMAL;
  if (t >= T.waduk0) return NORMAL + (DRY - 0.1 - NORMAL) * ez((t - T.waduk0) / (T.kering1 + 0.5 - T.waduk0));
  return NORMAL;
};
/** the number on the dry-days board */
export const boardNum = (t: number) => (t < T.terus0 ? 0 : t < T.sembilan ? 1 : t < T.hari ? Math.round(1 + 89 * ez((t - T.sembilan) / (T.hari - T.sembilan))) : t < T.sekarang ? 90 : 31);
/** the catfish on the mud cool themselves with their fins in the dry; they leap out of the full reservoir at the end */
export const FISH: [number, number, number][] = [[-5.4, -17.2, 0.6], [-3.0, -18.4, 2.4], [-1.2, -16.6, 4.0], [0.8, -18.0, 1.2], [2.6, -16.9, 5.5], [-6.8, -19.2, 3.1], [4.2, -19.4, 0.2]];   // x, z, heading
export const fishAt = (i: number, t: number): { p: V3; ry: number; flap: number; tilt: number; visible: boolean } => {
  const [x, z, h] = FISH[i], lv = level(t);
  if (lv < DRY + 0.05) return { p: [x, DRY + 0.25, z], ry: h, flap: t >= T.lele0 || t < T.lele0 - 3 ? 1 : 0.4, tilt: 0, visible: true };
  if (t >= T.lele1 && t < T.sekarang) { const per = 1.6, ph = ((t - T.lele1) + i * 0.37) % per, u = ph / 0.9; if (u < 1) return { p: [x, lv + 3.2 * u * (1 - u) * 1.6, z + u * 1.4], ry: h, flap: 1, tilt: (u - 0.5) * 2.2, visible: true }; }
  return { p: [x, -9, z], ry: h, flap: 0, tilt: 0, visible: false };
};

// ---------- the people ----------
export type Who = "hero" | "kakek" | "dodi" | "camat" | "satpam" | "seller" | "k1" | "k2" | "n1" | "n2" | "n3" | "n4" | "n5" | "n6" | "n7" | "n8" | "n9";
export const PEOPLE: Who[] = ["kakek", "dodi", "camat", "satpam", "seller", "k1", "k2", "n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9"];
export type Pose = "stand" | "walk" | "stroll" | "sit" | "sleep" | "sitphone" | "phone" | "talk" | "shout" | "point" | "laugh" | "cheer" | "lookup" | "umbrella" | "bucket" | "fanning" | "hold2" | "offer"
  | "climb" | "tremble" | "dance" | "wave" | "shrug" | "nervous";
export type Held = "phone" | "radio" | "kerupuk" | "celengan" | "none";
export type Place = { p: V3; ry: number; visible: boolean; pose: Pose; face: string; walk?: number; umb?: boolean; bucket?: boolean; held?: Held; wet?: boolean; sweat?: boolean };
const HIDE: Place = { p: [0, -50, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (p: V3, ry: number, pose: Pose = "stand", fc = "smile", more: Partial<Place> = {}): Place => ({ p, ry, visible: true, pose, face: fc, ...more });
const walker = (a: V3, b: V3, t: number, t0: number, t1: number, fc = "smile", more: Partial<Place> = {}, pose: Pose = "walk"): Place =>
  ({ p: lerp(a, b, cl((t - t0) / (t1 - t0))), ry: face(a, b), visible: true, pose: t < t1 ? pose : "stand", face: fc, walk: t * (pose === "stroll" ? 5 : 7), ...more });
const SOUTH = 0, NORTH = Math.PI, EAST = Math.PI / 2, WEST = -Math.PI / 2;

/** the square in the hook: the liars under their clouds, two honest strollers, the hero crossing dry */
const HOOK: Partial<Record<Who, Place>> = {
  n1: at([-2.5, PL, 0.5], rotTo(0.4, 1), "umbrella", "wink", { umb: true, held: "phone" }),
  n3: at([8.6, PL, -1.4], rotTo(-0.7, 1), "umbrella", "smile", { umb: true }),
  k1: at([-7.2, PL, -5.0], rotTo(0.6, 1), "point", "laugh"), k2: at([-5.6, PL, -5.8], rotTo(-0.3, 1), "laugh", "laugh"),
};
/** the lie-together on the square: rows facing Pak Camat on his crate (west) */
export const CROWD: Partial<Record<Who, V3>> = {
  n1: [-7.5, PL, -4.0], n2: [-7.5, PL, -1.4], n5: [-7.5, PL, 1.2], n6: [-7.5, PL, 3.8],
  n3: [-5, PL, -5.2], k1: [-5, PL, -2.6], dodi: [-5, PL, 0], n4: [-5, PL, 2.6], k2: [-5, PL, 5.2],
  n7: [-2.5, PL, -3.9], seller: [-2.5, PL, -1.3], satpam: [-2.5, PL, 1.3], hero: [-2.5, PL, 6.6], n8: [-0.1, PL, -2.6], n9: [-0.1, PL, 0.4],
};
/** the order the lie clouds pop over the crowd on "Semua teriak" (each gives one drop) */
export const LIARS: Who[] = ["n2", "k1", "n4", "n7", "dodi", "n5", "n3", "n6", "seller", "n9", "n1", "k2", "n8", "satpam"];   // n5 pops on "Aku ganteng", n1 on "Aku rajin" (both front row, for the close shots)
/** the end: wet on the promenade, dancing, facing the reservoir's camera (north) */
const DANCE: Partial<Record<Who, V3>> = {
  n1: [-8, PL, -8.4], n2: [-5.4, PL, -8.8], dodi: [-2.8, PL, -8.4], k1: [-0.2, PL, -8.9], n5: [2.4, PL, -8.5], n6: [-6.6, PL, -5.8], k2: [-4.0, PL, -6.2],
  n3: [-1.4, PL, -5.8], camat: [1.2, PL, -6.2], n4: [3.8, PL, -5.9], satpam: [-9.2, PL, -6.0], seller: [6.2, PL, -6.0], n7: [-7.8, PL, -3.4], n8: [-2.6, PL, -3.4], n9: [2.6, PL, -3.4],
  hero: [-0.9, PL, -7.4], kakek: [5.6, PL, -8.6],
};
/** the next dry season: the town in rows facing the hero (south) */
const STARE: Partial<Record<Who, V3>> = {
  n1: [-4.8, PL, -0.6], n2: [-2.4, PL, -0.8], dodi: [0, PL, -0.5], k1: [2.4, PL, -0.8], n5: [4.8, PL, -0.6],
  n6: [-6.0, PL, -3.2], k2: [-3.6, PL, -3.3], n3: [-1.2, PL, -3.1], camat: [1.2, PL, -3.0], n4: [3.6, PL, -3.3], satpam: [6.0, PL, -3.2],
  seller: [-4.8, PL, -5.8], n7: [-2.4, PL, -5.8], n8: [0, PL, -5.9], n9: [2.4, PL, -5.8], kakek: [4.8, PL, -5.8],
};
export const STARE_HERO: V3 = [0.2, PL, 6.2];
const HERO_HOOK0: V3 = [2.4, PL, -1.8], HERO_HOOK1: V3 = [4.0, PL, 4.6];   // he walks toward the opening camera
const AKU_HERO: V3 = [1.0, PL, 3.0];

export const placeOf = (w: Who, t: number): Place => {
  if (t >= LOOP_AT) return placeOf(w, t - LOOP_AT);           // the outro: the first moment again
  // the hook: the liars under their clouds, the hero walks across dry
  if (t < T.satpam) {
    if (w === "hero") return t < T.belum0 ? walker(HERO_HOOK0, HERO_HOOK1, t, 0, T.belum0 - 0.4, "smile") : at(HERO_HOOK1, rotTo(0.3, 1), "shrug", "confused");
    if (w === "n2") return walker([6.4, PL, -8.6], [12.2, PL, -6.4], t, 0, T.satpam, "grimace", { bucket: true }, "bucket");
    if (w === "n5") return walker([-10.4, PL, 3.2], [-5.6, PL, 8.4], t, 0, T.satpam, "happy", {}, "stroll");
    if (w === "n6") return walker([-11.6, PL, 4.6], [-6.8, PL, 9.4], t, 0, T.satpam, "smile", {}, "stroll");
    return HOOK[w] ?? HIDE;
  }
  // the guard post: asleep, then on his radio, "I'm not asleep"
  if (t < T.bang0) {
    if (w === "satpam") return at(GUARD, WEST + 0.35, t < T.bilang0 ? "sleep" : "sitphone", t < T.bilang0 ? "sleepy" : t < T.posnya ? "wink" : "shock", { held: t >= T.bilang0 ? "radio" : "none" });
    if (w === "n4") return walker([19.2, 0, -4], [19.2, 0, 12], t, T.satpam, T.bang0 + 1, "smile", {}, "stroll");
    return HIDE;
  }
  // Bang Dodi in bed: "Otw, Bos!"
  if (t < T.toko) {
    if (w === "dodi") return at(BED, NORTH, "sitphone", t < T.otw ? "sleepy" : t < T.kamarnya ? "wink" : "shock", { held: "phone" });
    return HIDE;
  }
  // the umbrella shop: Pak Camat comes out under his cloud with a new umbrella; the seller waves him off
  if (t < T.orang1) {
    if (w === "camat") return t < T.pelanggan + 0.6 ? walker([SHOP[0] - 0.4, SW, SHOP[2] - 0.6], [SHOP[0] - 0.8, SW, 17.0], t, T.toko, T.pelanggan + 0.6, "happy", { umb: true }) : at([SHOP[0] - 0.8, SW, 17.4], rotTo(0.25, -1) + Math.PI, "umbrella", "happy", { umb: true });
    if (w === "seller") return at([SHOP[0] + 1.6, SW, SHOP[2] + 1.0], rotTo(-0.3, -1) + Math.PI, t >= T.pelanggan ? "wave" : "talk", "laugh");
    if (w === "n7") return walker([-12, SW, 17.6], [-6.4, SW, 17.6], t, T.toko, T.orang1, "smile", {}, "stroll");
    return HIDE;
  }
  // the honest stroll, the liar with the bucket on his head
  if (t < T.cuma0) {
    if (w === "n5") return walker([-14, SW, 17.4], [-6, SW, 17.4], t, T.orang1 - 0.4, T.orang2 + 0.4, "happy", {}, "stroll");
    if (w === "n6") return walker([-15.4, SW, 18.2], [-7.4, SW, 18.2], t, T.orang1 - 0.4, T.orang2 + 0.4, "smile", {}, "stroll");
    if (w === "n2") return walker([4, SW, 17.6], [-2.4, SW, 17.6], t, T.orang2 - 0.2, T.cuma0, t >= T.ember ? "grimace" : "sad", { bucket: true }, "bucket");
    return HIDE;
  }
  // the limit: two neighbours in front of the dry-days board (the town's fear); one looking at the clear sky
  if (t < T.aku1) {
    if (w === "n3") return at([-10.4, PL, -5.2], rotTo(0.5, 1), "nervous", "grimace");
    if (w === "n4") return at([-7.6, PL, -5.6], rotTo(-0.4, 1), "nervous", "shock");
    if (w === "n5") return at([3.0, PL, -2.2], rotTo(-0.4, 1), "lookup", t >= T.langit0 ? "shock" : "smile");
    return HIDE;
  }
  // the dry one: "Si Kerupuk"; Bang Dodi with his bucket; Kakek on the bale-bale
  if (t < T.terus0) {
    if (t >= T.tapi0) {
      if (w === "kakek") return at([YARD[0] - 0.8, SW, YARD[2]], NORTH + 0.2, t >= T.dia ? "hold2" : "talk", t >= T.hujan1 ? "happy" : "smile", { held: t >= T.dia ? "celengan" : "none" });
      if (w === "hero") return at([YARD[0] + 0.9, SW, YARD[2]], rotTo(-0.6, -1), "sit", t >= T.dia ? "confused" : "sad");
      return HIDE;
    }
    if (w === "hero") return at(AKU_HERO, rotTo(0.2, 1), t >= T.anak ? "stand" : "shrug", t >= T.anak ? "sad" : "smile");
    if (w === "n3") return at([-1.8, PL, 2.2], rotTo(0.5, 1), "umbrella", "grimace", { umb: true });
    if (w === "k1") return at(t >= T.bang1 ? [6.8, PL, 5.8] : [4.4, PL, 4.6], rotTo(-1, -0.2), t >= T.kerupuk && t < T.bang1 ? "offer" : "laugh", "laugh", { held: "kerupuk" });
    if (w === "k2") return at(t >= T.bang1 ? [7.8, PL, 3.8] : [5.6, PL, 2.8], rotTo(-1, 0.3), "laugh", "laugh");
    if (w === "dodi") return t < T.bang1 + 0.8 ? walker([8.4, PL, -2.2], [3.8, PL, 0.4], t, T.kerupuk - 0.6, T.bang1 + 0.8, "laugh", { bucket: true }, "bucket") : at([3.8, PL, 0.4], face([3.8, 0, 0.4], AKU_HERO) + 0.5, t >= T.hidupmu ? "laugh" : "bucket", "laugh", { bucket: true });
    return HIDE;
  }
  const dry = t < T.pak1;
  // the dry season: the square in the sun, fanning, sweating
  if (dry) {
    const SUNNY: Partial<Record<Who, V3>> = { n1: [-3.6, PL, 0.6], n2: [-1.2, PL, 1.6], n5: [1.4, PL, 0.8], n6: [3.6, PL, 2.0], k1: [-2.4, PL, 3.4], k2: [0.6, PL, 3.8] };
    const p = SUNNY[w]; if (!p) return HIDE;
    return at(p, rotTo(((p[0] * 3) % 1) - 0.2, 1), t >= T.setetes0 && t < T.waduk1 ? "lookup" : "fanning", "grimace", { sweat: true });
  }
  // lying together, the savings: the crowd faces Pak Camat on his crate; from "Berarti" the hero leaves for the tower
  if (t < T.langit1) {
    if (w === "kakek") return t >= T.kakek1 && t < T.dua0 ? at([YARD[0] - 0.8, SW, YARD[2]], NORTH + 0.2, "hold2", "happy", { held: "celengan" }) : HIDE;   // the memory
    if (w === "camat") return at([CRATE[0], PL + CRATE_H, CRATE[2]], EAST, t >= T.ayo && t < T.semua ? "shout" : t >= T.bahkan && t < T.tapi1 ? "talk" : t >= T.tapi1 ? "shrug" : "wave", t >= T.mulus && t < T.tapi1 ? "wink" : t >= T.tapi1 ? "sad" : "laugh");
    if (w === "hero") {
      if (t < T.aku2) return at(CROWD.hero!, t >= T.berarti ? face(CROWD.hero!, TOWER) : WEST, t >= T.berarti ? "lookup" : "stand", t >= T.berarti ? "grimace" : t >= T.dua0 ? "confused" : "sad");
      if (t < T.terus2 + 0.3) { const u = ez((t - T.aku2) / (T.terus2 + 0.3 - T.aku2)), y = PL + u * (TANK.y0 - PL), shake = t >= T.gemeteran ? 0.06 * Math.sin(t * 60) : 0; return at([TOWER[0] + shake, y, LADDER_Z + 0.55], NORTH, "climb", t >= T.gemeteran ? "grimace" : "shock", { sweat: t >= T.gemeteran }); }
      return at(TOP, SOUTH + 0.25, "tremble", t >= T.aku3 ? "grimace" : "shock", { sweat: true });
    }
    const p = CROWD[w]; if (!p) return HIDE;
    const lie = LIARS.indexOf(w), popAt = T.semua + 0.15 + lie * ((T.bahkan - 0.6 - T.semua) / LIARS.length);
    const shouting = t >= popAt - 0.2 && t < popAt + 1.0 && t < T.bahkan;
    if (t >= T.aku2) return at(p, face(p, TOWER), "lookup", t >= T.terus2 ? "shock" : "confused");
    return at(p, WEST + ((p[2] * 0.37) % 0.3), shouting ? "shout" : t >= T.gerimis1 ? "shrug" : t < T.semua ? "cheer" : "stand", shouting ? "laugh" : t >= T.setetes1 ? "sad" : "happy");
  }
  // the storm over the tower only: the crowd on the square looks up, dry
  if (t < T.waduk3) {
    if (w === "hero") return at(TOP, SOUTH + 0.25, t >= T.dua1 ? "cheer" : "lookup", t >= T.dua1 ? "laugh" : "shock", { wet: t >= T.dua1 });
    const p = CROWD[w]; if (!p) return HIDE;
    return at(p, face(p, TOWER), t >= T.cuma1 ? "point" : "lookup", t >= T.dua1 ? "happy" : "shock");
  }
  // the end: the town wet and dancing on the promenade; Kakek with his piggy bank
  if (t < T.sekarang) {
    const p = DANCE[w]; if (!p) return HIDE;
    if (w === "kakek") return at(p, NORTH + 0.3, "hold2", t >= T.kan ? "wink" : "happy", { held: "celengan", wet: true });
    if (w === "hero") return at(p, NORTH - 0.2, "dance", "laugh", { wet: true });
    return at(p, NORTH + ((p[0] * 0.21) % 0.4) - 0.2, t >= T.satu1 ? "dance" : "cheer", "laugh", { wet: true });
  }
  // the next dry season: the town stares at the hero; his savings are spent
  if (w === "hero") return at(STARE_HERO, NORTH, t >= T.masalahnya ? "shrug" : "nervous", t >= T.habis ? "sad" : "grimace", { sweat: true });
  const p = STARE[w]; if (!p) return HIDE;
  return at(p, face(p, STARE_HERO), t >= T.satu2 ? "stand" : "fanning", t >= T.satu2 ? "confused" : "grimace", { sweat: true });
};
export const heroAt = (t: number) => placeOf("hero", t);

// ---------- the rain clouds ----------
/** a cloud: its centre, size, how hard it rains (streaks per square stud; 0 = a single drop), where the rain stops, when it came, how dark it is */
export type Cloud = { id: string; p: V3; r: number; rate: number; floor: number; t0: number; grow: number; dark: number; puddle: boolean };
const over = (w: Who, t: number, rate: number, t0: number, r = 1.1, more: Partial<Cloud> = {}): Cloud | null => {
  const pl = placeOf(w, t); if (!pl.visible || t < t0) return null;
  const head = pl.p[1] + (pl.pose === "sit" || pl.pose === "sitphone" || pl.pose === "sleep" ? 2.6 : 3.5);
  return { id: w, p: [pl.p[0], head + 2.0, pl.p[2]], r, rate, floor: pl.umb ? pl.p[1] + 4.0 : pl.bucket ? pl.p[1] + 4.0 : pl.p[1] + 0.05, t0, grow: ez((t - t0) / 0.35), dark: 0.35, puddle: !pl.umb && !pl.bucket, ...more };
};
/** the clouds over the town's roofs (the limit's wide shot): they vanish one by one while "the town is honest" */
const ROOF_CLOUDS: V3[] = [[-30, 15, -4], [-26, 16, 28], [30, 15, 12], [34, 16, -16], [-36, 17, -26], [24, 16, 30], [-8, 16, 34], [40, 17, 4], [-44, 16, 10], [36, 17, -34]];
export const cloudsAt = (t: number): Cloud[] => {
  if (t >= LOOP_AT) return cloudsAt(t - LOOP_AT);
  const c: (Cloud | null)[] = [];
  if (t < T.satpam) { c.push(over("n1", t, 1.2, -1), over("n3", t, 1.0, -1), over("n2", t, 1.6, -1)); }
  else if (t < T.bang0) c.push(over("satpam", t, 0.5, T.posnya - 0.15, 1.4));
  else if (t < T.toko) { const pl = placeOf("dodi", t); if (t >= T.kamarnya - 0.1) c.push({ id: "room", p: [BED[0], ROOM.h - 0.9, BED[2] - 0.4], r: 1.6, rate: 3.2, floor: SW + 1.1, t0: T.kamarnya - 0.1, grow: ez((t - T.kamarnya + 0.1) / 0.3), dark: 0.5, puddle: false }); void pl; }
  else if (t < T.orang1) c.push(over("camat", t, 1.4, -1, 1.2));
  else if (t < T.cuma0) c.push(over("n2", t, 1.8, -1));
  else if (t < T.aku1) { ROOF_CLOUDS.forEach((p, i) => { const gone = T.soalnya + 0.3 + i * ((T.langit0 - T.soalnya - 0.3) / ROOF_CLOUDS.length); if (t < gone) c.push({ id: `roof${i}`, p, r: 3.2, rate: 0.5, floor: 6, t0: -1, grow: 1 - ez((t - gone + 0.3) / 0.3), dark: 0.3, puddle: false }); }); }
  else if (t < T.terus0) { if (t < T.tapi0) c.push(over("n3", t, 1.2, -1), over("dodi", t, 1.6, -1)); }
  else if (t >= T.semua && t < T.aku2) {
    LIARS.forEach((w, i) => { const t0 = T.semua + 0.15 + i * ((T.bahkan - 0.6 - T.semua) / LIARS.length); if (t >= t0 && t < t0 + 1.6) c.push(over(w, t, 0, t0, 0.55, { grow: Math.min(ez((t - t0) / 0.25), 1 - ez((t - t0 - 1.3) / 0.3)) })); });
    if (t >= T.mulus) c.push(over("camat", t, 0, T.mulus + 0.1, 0.55, { grow: Math.min(ez((t - T.mulus - 0.1) / 0.25), 1 - ez((t - T.mulus - 1.6) / 0.3)) }));
    // "setetes per orang": the whole crowd once more, one drop each at the same time
    if (t >= T.gerimis1 - 0.3) Object.keys(CROWD).filter((w) => w !== "hero").forEach((w) => c.push(over(w as Who, t, 0, T.gerimis1 - 0.3, 0.5, { grow: Math.min(ez((t - T.gerimis1 + 0.3) / 0.25), 1 - ez((t - T.terus1 + 0.1) / 0.3)) })));
  }
  else if (t >= T.langit1 && t < T.sekarang) {
    const g = ez((t - T.langit1) / (T.hitam - T.langit1)), fade = 1 - ez((t - T.waduk3) / (T.joget - T.waduk3));
    c.push({ id: "storm", p: [TOP[0] - 1.6, 31, TOP[2] - 2.6], r: 4 + 6 * g, rate: t >= T.dua1 ? 3.0 : 0, floor: Math.max(level(t), PL), t0: T.dua1, grow: fade, dark: 0.85, puddle: false });
  }
  else if (t >= T.habis - 0.6) c.push(over("hero", t, 0, T.habis - 0.6, 0.5));
  return c.filter((x): x is Cloud => !!x && x.grow > 0.01);
};
/** the drop a single-drop cloud lets go: where it is (falling from the cloud to the head), or null */
export const dropOf = (c: Cloud, t: number): { p: V3; splash: number } | null => {
  if (c.rate > 0) return null;
  const u = (t - c.t0 - 0.3) / 0.4, top = c.p[1] - 0.4, bot = c.p[1] - 2.0 + 0.1;
  if (u < 0) return { p: [c.p[0], top, c.p[2]], splash: 0 };
  if (u < 1) return { p: [c.p[0], top + (bot - top) * u * u, c.p[2]], splash: 0 };
  return u < 2 ? { p: [c.p[0], bot, c.p[2]], splash: u - 1 } : null;
};

// ---------- the shots: a camera at time t, cut hard on its word, about every 2 s (profiles/blok-town.md rule 11) ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const drift = (a: V3, b: V3, t: number, t0: number, d = 2) => lerp(a, b, ez((t - t0) / d));
const hp = (t: number) => placeOf("hero", t).p;
/** a camera on a subject: from S toward (dx, dz) at d studs, the lens at height y, looking at S's height ly (B169: a whole person d ~6.5, waist-up ~4) */
const orb = (S: V3, dir: [number, number], d: number, y: number, ly: number, fov = 46): Cam => { const l = Math.hypot(dir[0], dir[1]); return { pos: [S[0] + (dir[0] / l) * d, y, S[2] + (dir[1] / l) * d], look: [S[0], ly, S[2]], fov }; };
const push = (t: number, t0: number, k = 0.6) => k * ez((t - t0) / 2.2);   // a slow push-in over a shot
const WIDE_A: Cam = { pos: [-4, 15, 21], look: [5, 2.5, -14] }, WIDE_B: Cam = { pos: [-3.4, 14.4, 20], look: [5, 2.5, -14] };   // high over the south row
export const wide = (t: number): Cam => ({ pos: lerp(WIDE_A.pos, WIDE_B.pos, ez(t / 1.2)), look: lerp(WIDE_A.look, WIDE_B.look, ez(t / 1.2)), fov: 54 });
const C = CROWD, D = DANCE;
const N1 = HOOK.n1!.p;
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  // the hook
  { from: 0, what: "wide: the square, the reservoir and the water tower; three liars under their clouds, the hero crossing dry", cam: (t) => wide(t) },
  { from: T.hujan0, what: "a liar on his phone under his own cloud, his umbrella up", cam: (t) => orb(N1, [0.35, 1], 8.0 - push(t, T.hujan0), 3.4, 3.9, 50) },
  { from: T.orang0, what: "a liar walking with a bucket on his head, the rain filling it", cam: (t) => { const p = placeOf("n2", t).p; return { pos: add(p, [3.6, 3.0, 6.6]), look: add(p, [0, 3.4, 0]), fov: 50 }; } },
  { from: T.dan0, what: "the hero walks across in the sun, dry", cam: (t) => ({ pos: add(hp(t), [-2.0, 3.0, 7.0]), look: add(hp(t), [0, 2.0, 0]), fov: 48 }) },
  { from: T.belum0, what: "waist-up: the hero, dry, shrugs at the clear sky", cam: () => orb(HERO_HOOK1, [0.25, 1], 4.0, 2.9, 2.5) },
  { from: T.seumur, what: "close: his dry hair, the sun on his face", cam: () => orb(HERO_HOOK1, [-0.3, 1], 3.8, 3.0, 2.9, 44) },
  // the liars of the town
  { from: T.satpam, what: "the guard post: the guard asleep on his chair by the boom gate", cam: (t) => orb(GUARD, [-1, 0.45], 7.0 - push(t, T.satpam), 3.6, 1.4, 48) },
  { from: T.bilang0, what: "close: the guard on his radio, 'not asleep'", cam: () => orb(GUARD, [-1, 0.2], 4.0, 2.6, 2.0, 46) },
  { from: T.posnya, what: "a drizzle cloud pops over the post and the guard", cam: (t) => orb(GUARD, [-1, -0.3], 7.4 - push(t, T.posnya), 4.4, 2.6, 50) },
  { from: T.bang0, what: "Bang Dodi's rented room, open to the street: him in bed on his phone", cam: (t) => orb(BED, [0.1, -1], 7.6 - push(t, T.bang0), 3.4, 1.8, 50) },
  { from: T.otw, what: "close: 'Otw, Bos!' with a wink", cam: () => orb(BED, [-0.3, -1], 3.8, 2.8, 2.4) },
  { from: T.padahal, what: "the bed, the blanket: still in bed", cam: () => orb(BED, [0.55, -1], 5.4, 3.0, 1.7) },
  { from: T.kamarnya, what: "a cloud under the ceiling pours on the bed", cam: () => orb(BED, [-0.15, -1], 6.4, 2.4, 2.6, 52) },
  { from: T.toko, what: "the umbrella shop: Pak Camat comes out under his cloud", cam: (t) => orb([SHOP[0] - 0.6, 0, 18.4], [-0.2, -1], 9.4 - push(t, T.toko), 3.0, 2.4, 54) },
  { from: T.pelanggan, what: "Pak Camat opens his new umbrella under his own rain, the seller waves", cam: () => orb([SHOP[0] - 0.8, 0, 17.4], [0.35, -1], 5.4, 3.4, 2.8) },
  { from: T.orang1, what: "two honest neighbours stroll in the sun", cam: (t) => { const p = placeOf("n5", t).p; return { pos: add(p, [4.6, 3.2, -7.4]), look: add(p, [0.4, 2.0, 0.4]), fov: 48 }; } },
  { from: T.orang2, what: "a liar walks with a bucket on his head under his cloud", cam: (t) => { const p = placeOf("n2", t).p; return { pos: add(p, [-3.4, 3.4, -6.0]), look: add(p, [0, 2.6, 0]), fov: 48 }; } },
  { from: T.ember - 0.5, what: "close: the bucket overflowing down his face", cam: (t) => { const p = placeOf("n2", t).p; return { pos: add(p, [-1.6, 4.4, -3.4]), look: add(p, [0, 3.4, 0]), fov: 46 }; } },
  // the limit
  { from: T.cuma0, what: "high: the whole town, small clouds raining over its roofs, the reservoir full", cam: (t) => ({ pos: drift([-2, 52, 32], [-2, 51, 30.5], t, T.cuma0, 2.3), look: [0, 0, -10], fov: 60 }) },
  { from: T.kemarau0, what: "the dry-days board at 0; two neighbours look at it, nervous", cam: (t) => orb(BOARD, [0.08, 1], 8.6 - push(t, T.kemarau0), 4.0, 5.0, 48) },
  { from: T.soalnya, what: "high: the roof clouds vanish one by one", cam: (t) => ({ pos: drift([-22, 24, 22], [-21, 23.4, 21], t, T.soalnya, 2.8), look: [4, 6, -12], fov: 58 }) },
  { from: T.jujur1, what: "closer over the roofs: the last cloud thins away", cam: (t) => ({ pos: drift([20, 19, -12], [20.4, 18.6, -12.8], t, T.jujur1), look: [36, 16, -34], fov: 52 }) },
  { from: T.langit0, what: "low: the empty sky over a neighbour looking up", cam: () => ({ pos: [0.6, 1.6, 4.6], look: [4.4, 9, -10], fov: 58 }) },
  { from: T.waduk0, what: "the reservoir from its bank, the water sinking to mud", cam: () => ({ pos: [-4.5, 10, -5.5], look: [0, -3, -24], fov: 58 }) },
  { from: T.kering1 + 0.6, what: "close: the catfish flopping on the cracking mud", cam: () => ({ pos: [-2.4, -1.6, -14.2], look: [-2.0, -2.9, -17.6], fov: 48 }) },
  // the dry one
  { from: T.aku1, what: "the hero dry in the sun beside a neighbour under his rain", cam: (t) => orb([-0.4, 0, 2.6], [0.1, 1], 7.8 - push(t, T.aku1), 3.4, 2.8) },
  { from: T.anak, what: "two kids point and laugh, one holds up a kerupuk", cam: () => ({ pos: [0.2, 3.4, 9.8], look: [5.0, 2.0, 3.6], fov: 46 }) },
  { from: T.kerupuk, what: "the kerupuk held out at the hero, who looks down", cam: () => orb(AKU_HERO, [0.6, 1], 4.4, 3.0, 2.4) },
  { from: T.bang1, what: "Bang Dodi strolls up under his cloud, a bucket on his head", cam: (t) => { const p = placeOf("dodi", t).p; return { pos: add(p, [-3.2, 3.4, 6.0]), look: add(p, [0, 2.6, 0]), fov: 48 }; } },
  { from: T.hidupmu, what: "close: Bang Dodi laughs 'Hidupmu garing banget!', water dripping off his bucket", cam: () => orb([3.8, 0, 0.4], [0.05, 1], 4.6, 2.5, 3.0) },
  { from: T.tapi0, what: "Kakek's front yard: Kakek and the hero on the bale-bale under the mango tree", cam: (t) => orb([YARD[0], 0, YARD[2]], [0, -1], 7.4 - push(t, T.tapi0), 3.4, 1.8, 50) },
  { from: T.hujan1, what: "close: Kakek: 'Hujan yang nggak turun itu nggak hilang'", cam: () => orb([YARD[0] - 0.8, 0, YARD[2]], [0.25, -1], 3.8, 2.6, 2.4) },
  { from: T.dia, what: "Kakek shakes his clay piggy bank, the hero puzzled", cam: () => orb([YARD[0], 0, YARD[2]], [-0.35, -1], 4.8, 2.8, 1.9) },
  // the dry season
  { from: T.terus0, what: "wide: the town in a white-hot sun, the square baking, the reservoir dry", cam: (t) => ({ pos: drift([-14, 12, 12.5], [-13.4, 11.6, 12], t, T.terus0), look: [6, 1, -22], fov: 56 }) },
  { from: T.panjang - 0.3, what: "a neighbour fanning himself, sweating", cam: () => orb([-1.2, 0, 1.6], [0.2, 1], 4.4, 3.0, 2.6) },
  { from: T.sembilan, what: "the dry-days board counting up to 90", cam: () => orb(BOARD, [0, 1], 7.2, 4.4, 4.4, 46) },
  { from: T.setetes0, what: "the square looking up at an empty sky, fanning", cam: (t) => ({ pos: drift([0.4, 2.0, 9.6], [0.2, 2.1, 9.0], t, T.setetes0), look: [0, 3.4, 0], fov: 52 }) },
  { from: T.waduk1, what: "the reservoir's floor: cracked mud", cam: (t) => ({ pos: drift([-2.5, 7.0, -9.4], [-2.5, 6.6, -10.2], t, T.waduk1), look: [-0.4, -3.2, -23], fov: 54 }) },
  { from: T.lele0, what: "close: the catfish waving their fins like paddles", cam: () => ({ pos: [-2.2, -1.4, -13.8], look: [-1.8, -2.9, -17.6], fov: 48 }) },
  { from: T.siripnya, what: "closer: one catfish fanning, sweating", cam: () => ({ pos: [-1.0, -2.0, -14.6], look: [-1.2, -2.9, -16.6], fov: 46 }) },
  // lying together
  { from: T.pak1, what: "Pak Camat on a crate gathers the whole town on the square, rows of faces", cam: (t) => ({ pos: drift([-14.8, 6.4, 8.6], [-14.4, 6.2, 8.0], t, T.pak1, 2.2), look: [-6, 2.0, 0], fov: 52 }) },
  { from: T.ayo, what: "close: Pak Camat shouts 'Ayo, bohong bareng!'", cam: () => orb([CRATE[0], CRATE_H, CRATE[2]], [1, 0.35], 3.4, 4.4, 4.2) },
  { from: T.semua, what: "the crowd shouts, tiny clouds pop over heads", cam: (t) => ({ pos: drift([-12.6, 4.6, 6.4], [-12.2, 4.6, 6.0], t, T.semua), look: [-6, 2.6, 0], fov: 50 }) },
  { from: T.aku4, what: "close: a man shouts 'Aku ganteng!', a cloud pops over him", cam: () => orb(C.n5!, [-1, 0.4], 4.2, 3.0, 2.8) },
  { from: T.aku5, what: "close: a man shouts 'Aku rajin!'", cam: () => orb(C.n1!, [-1, -0.3], 4.0, 3.0, 2.8) },
  { from: T.bahkan, what: "Pak Camat, proud, starts his own lie", cam: () => orb([CRATE[0], CRATE_H, CRATE[2]], [1, -0.15], 3.0, 4.2, 4.1) },
  { from: T.jalan1, what: "insert: the estate's lane, all potholes", cam: () => ({ pos: [25.4, 2.6, 1.2], look: [32, 0.2, 0.8], fov: 50 }) },
  { from: T.mulus, what: "Pak Camat winks; one drop on his head", cam: () => orb([CRATE[0], CRATE_H, CRATE[2]], [1, 0.1], 3.4, 4.4, 4.1) },
  { from: T.tapi1, what: "the crowd, a tiny cloud and a single drop each", cam: (t) => ({ pos: drift([-12.8, 6.2, -7.6], [-12.4, 6.0, -7.0], t, T.tapi1), look: [-6, 2.4, 0.6], fov: 52 }) },
  { from: T.gerimis1, what: "close: one drop lands on a head; he looks up, let down", cam: () => orb(C.n2!, [-1, -0.3], 4.0, 3.2, 3.0) },
  // the savings
  { from: T.terus1, what: "the hero in the crowd, remembering", cam: () => orb(C.hero!, [-1, 0.5], 4.0, 2.9, 2.5) },
  { from: T.kakek1, what: "Kakek with his piggy bank (the memory)", cam: () => orb([YARD[0] - 0.8, 0, YARD[2]], [0.2, -1], 4.0, 2.6, 2.3) },
  { from: T.dua0, what: "close: the hero: twelve years, never a lie", cam: () => orb(C.hero!, [-1, 0.6], 3.6, 2.8, 2.6, 44) },
  { from: T.berarti, what: "the hero turns and looks up toward the water tower", cam: () => orb(C.hero!, [-0.35, 1], 4.2, 2.4, 2.8) },
  { from: T.tahun2 - 0.4, what: "behind him: the water tower over the dry reservoir", cam: () => ({ pos: [-6.6, 2.6, 7.6], look: [14, 16, -24], fov: 56 }) },
  { from: T.aku2, what: "the tower from the square: the hero climbing its ladder", cam: (t) => ({ pos: drift([5.6, 3.2, -6.2], [5.9, 3.6, -6.6], t, T.aku2), look: [14, 9, -21.5], fov: 62 }) },
  { from: T.gemeteran, what: "close: halfway up, shaking, not looking down", cam: (t) => { const p = hp(t); return { pos: [p[0] + 3.2, p[1] + 2.2, p[2] + 0.7], look: [p[0], p[1] + 2.4, p[2]], fov: 48 }; } },
  { from: T.terus2, what: "the top: he steps onto the walkway, legs shaking", cam: () => ({ pos: [20.4, 19.6, -15.2], look: [15.1, 17.6, -20.9], fov: 48 }) },
  { from: T.hidupku, what: "close: a deep breath at the rail", cam: () => orb(TOP, [0.3, 1], 4.6, 18.8, 17.9) },
  { from: T.aku3, what: "waist-up: 'Aku... nggak takut ketinggian.'", cam: () => orb(TOP, [0.1, 1], 3.8, 18.4, 18.0, 46) },
  { from: T.ketinggian, what: "over his shoulder: the long drop to the square", cam: () => ({ pos: [17.6, 22.4, -22.4], look: [5, 0, -2], fov: 52 }) },
  // the storm
  { from: T.langit1, what: "wide from the square: a black cloud gathers over the tower (the signature)", cam: (t) => ({ pos: drift([1.6, 2.4, 6.8], [1.8, 2.8, 6.2], t, T.langit1, 1.8), look: [12, 20, -24], fov: 62 }) },
  { from: T.hitam, what: "close: the hero looks up at it, shocked", cam: () => orb(TOP, [0.35, 1], 4.2, 17.6, 18.8) },
  { from: T.petir, what: "lightning strikes beside the tower", cam: () => ({ pos: [28, 6, 1.4], look: [13, 21, -24], fov: 60 }) },
  { from: T.dua1, what: "twelve years of rain fall at once, only over the tower", cam: (t) => ({ pos: drift([-4, 10, -6], [-3.4, 9.6, -6.6], t, T.dua1), look: [13, 14, -23], fov: 58 }) },
  { from: T.sekaligus, what: "close: the hero drenched, laughing", cam: () => orb(TOP, [0.2, 1], 3.8, 18.8, 18.7) },
  { from: T.cuma1, what: "the dry crowd on the square points at the single column of rain", cam: () => ({ pos: [-8, 3.2, 9.4], look: [10, 10, -22], fov: 58 }) },
  { from: T.tumpah, what: "the water pours off the tower into the reservoir", cam: () => ({ pos: [1.4, 6.2, -10.8], look: [10.6, 8, -24], fov: 56 }) },
  { from: T.waduk2, what: "low over the reservoir: the water rising fast", cam: () => ({ pos: [-8, 1.6, -14.4], look: [9, 3, -24], fov: 56 }) },
  // the end
  { from: T.waduk3, what: "wide: the reservoir full, a rainbow, the sky clearing", cam: (t) => ({ pos: drift([-14, 9.4, 4.4], [-13.4, 9.2, 3.8], t, T.waduk3), look: [4, 4, -30], fov: 56 }) },
  { from: T.lele1, what: "the catfish leap out of the water", cam: () => ({ pos: [-2.6, 1.8, -13.6], look: [-0.6, 0.6, -18.6], fov: 54 }) },
  { from: T.satu1, what: "from over the water: the whole town wet, dancing", cam: (t) => ({ pos: drift([-2, 4.6, -16.6], [-2, 4.4, -15.8], t, T.satu1), look: [-2, 2.0, -5], fov: 52 }) },
  { from: T.joget, what: "two dancers, dripping", cam: () => orb(D.k1!, [-0.3, -1], 5.2, 3.0, 2.2) },
  { from: T.kakek2, what: "Kakek smiles, his piggy bank under his arm", cam: () => orb(D.kakek!, [0.15, -1], 5.6, 3.4, 2.4) },
  { from: T.kan, what: "close: Kakek winks: 'Kan, nabung.'", cam: () => orb(D.kakek!, [0.35, -1], 3.6, 2.9, 2.8, 44) },
  { from: T.sekarang, what: "the next dry season: the square in the white sun again", cam: (t) => ({ pos: drift([9, 7.4, 14.2], [8.4, 7.2, 13.6], t, T.sekarang), look: [0, 2, -2], fov: 54 }) },
  { from: T.satu2, what: "over the hero's shoulder: the whole town in rows staring at him", cam: () => ({ pos: [1.6, 4.0, 10.6], look: [-0.4, 2.2, -2], fov: 52 }) },
  { from: T.satu2 + 1.3, what: "close: the staring faces, sweating", cam: () => ({ pos: [0.6, 3.4, 3.4], look: [-0.6, 2.6, -1.4], fov: 48 }) },
  { from: T.masalahnya, what: "the hero, sweating: his savings are spent", cam: () => orb(STARE_HERO, [0.12, -1], 3.2, 3.2, 2.7) },
  { from: T.habis, what: "close: a tiny cloud, one drop on his head", cam: () => orb(STARE_HERO, [0.2, -1], 3.8, 3.6, 4.0, 50) },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
