/* Di kota ini semuanya abu-abu: the moments, the blocking, the colour wave and the shot list, all pure (no React, no three.js), in world studs (a person
   3.4 tall, DESIGN.md section 14, B137). The world-rule story (profiles/blok-town.md rule 16): everything in town is grey and nobody knows another colour
   exists; whatever the hero touches turns a strange faint grey (colour, nobody can name it) and the town calls it dirt. The limit: never touch the flower on
   top of the tower. The crisis grows from the rule: Pak Lurah Gito calls the strange grey a disease and the whole town is to be washed at noon (the tower's
   clock counts down, water trucks aim their hoses at the hero's house). The way out was planted in the hook: his hands. He climbs the spiral stair and
   touches the flower: it bursts into colour, and the colour runs down the tower, over the roofs, the market, Mang Karta's bananas and the traffic light,
   until the whole town has colour. Nenek's line comes back; the only grey thing left is his cat, which really is grey.
   Blocking from above (x to the right of the opening shot, z toward its camera):
      the round plaza r < 18 with the tower at its centre; the ring road 18.5..25, its sidewalk to 27; the balai kota north (its stair z -27.5..-33.5);
      the market hall west (x -30..-46, z -16..16) with its yard and Mang Karta's banana cart at its south-east corner; the shop-houses NW and NE;
      the south street z 28..34 with the hero's house (12, 41) and the wedding house (-14, 41) beyond it; the east street z 0 to the avenue x 58..66;
      the traffic light where the south street meets the avenue, the riders coming from the east.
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
  semuanya: wn("semuanya", 1), dan0: wn("dan", 2.8), warna0: wn("warna", 4.1), dan1: wn("Dan", 5.9), tanganku0: wn("tanganku", 6.6), bikin0: wn("bikin", 7.4), kotor0: wn("kotor", 8.1), hookEnd: wnb("kotor", 8.1),
  // the town lives with grey: the traffic light
  lampu0: wn("Lampu", 10.2), tiga0: wn("tiga", 11.9), jadi: wn("Jadi", 12.9), hafal: wn("hafal", 14), lampuAtas: wn("lampu", 14.7), berhenti: wn("berhenti", 15.6),
  lampuBawah: wn("lampu", 16.6), jalan: wn("jalan", 17.3), lampuTengah: wn("lampu", 18.2), tengah: wn("tengah", 18.5), terserah: wn("terserah", 18.9),
  // Mang Karta's bananas
  mang: wn("Mang", 20.4), pisang0: wn("pisang", 21.6), abuTua: wn("abu", 21.9), abuMuda: wn("abu", 22.9), pembeli: wn("pembeli", 23.9), nyium: wn("nyium", 24.4),
  // the wedding invitation
  undangan: wn("Undangan", 26.5), tulisannya: wn("tulisannya", 27.5), dress: wn("dress", 29.2), abuDress: wn("abu", 30),
  // the limit: the flower on the tower
  aturan: wn("Aturannya", 31.2), jangan: wn("jangan", 32.5), sentuh: wn("sentuh", 33.8), puncak0: wn("puncak", 35), katanya: wn("Katanya", 36.3), bunga1: wn("bunga", 37.5),
  dan3: wn("dan", 39), disentuh: wn("disentuh", 40.3), kenapa: wn("kenapa", 40.8),
  // the hero is the odd one: his hands
  masalah: wn("Masalahnya", 42.1), kupegang: wn("kupegang", 43.8), aneh0: wn("aneh", 45.3), bolaku: wn("Bolaku", 46.4), sendalku: wn("sendalku", 47.4), pisang1: wn("pisang", 48.4),
  semua1: wn("Semua", 49.6), kotor1: wn("kotor", 50.7), akuCuci: wn("aku", 51.4), cuci: wn("cuci", 51.9), tapi: wn("Tapi", 53), nenek0: wn("Nenek", 53.4), yang0: wn("Yang", 54.4), kotor2: wn("kotor", 56),
  // Pak Lurah Gito: the whole town is to be washed at noon
  suatu: wn("Suatu", 57), pak0: wn("Pak", 58.2), naik0: wn("naik", 59.4), tangga0: wn("tangga", 59.9), abuAneh: wn("Abu", 60.9), penyakit: wn("penyakit", 62), jam0: wn("Jam", 63),
  siang: wn("siang", 64), satuKota0: wn("satu", 64.5), cuci1: wn("cuci", 65.7), semua2: wn("Semua", 66.9), ngelihatin: wn("ngelihatin", 68.1),
  // the countdown
  truk: wn("Truk", 69.7), jam1: wn("Jam", 72.1), berdentang: wn("berdentang", 72.5), sepuluh: wn("Sepuluh", 73.5), selang0: wn("Selang-selang", 75), rumahku: wn("rumahku", 76.2), lima: wn("Lima", 76.9),
  // the climb
  akuLari: wn("Aku", 78.3), naik1: wn("naik", 79.7), puncak1: wn("puncak", 80.3), bunga2: wn("Bunga", 81.2), abuLayu: wn("abu-abu", 82.8), layu: wn("layu", 83.4),
  tiga1: wn("Tiga", 85.3), dua: wn("dua", 86.7), akuPegang: wn("aku", 87.3), pegang: wn("pegang", 88.2),
  // the colour (the signature moment)
  bunganya: wn("Bunganya", 89.8), meledak: wn("meledak", 90.5), warna1: wn("warna", 91.3), ternyata0: wn("Ternyata", 93.9), tanganku1: wn("tanganku", 94.6), tanganku2: wn("Tanganku", 96.3), bangunin: wn("bangunin", 97),
  // the wave runs over the town
  warnanya: wn("Warnanya", 98.5), menara: wn("menara", 100.2), atap: wn("ke", 100.8), pasar: wn("ke", 101.7), pisang2: wn("ke", 102.6), lampu1: wn("sampai", 103.8),
  satuKota1: wn("Satu", 105.3), dalam: wn("dalam", 106.7), napas: wn("napas", 107.5), selang1: wn("Selang", 108.5), jatuh: wn("jatuh", 109.3), airnya: wn("airnya", 110.3),
  // the end: Nenek's line comes back, the grey cat
  nenek1: wn("Nenek", 112.4), kan: wn("Kan", 113.8), sekarang: wn("Sekarang", 116.7), kucing: wn("kucingku", 119.5), ternyata1: wn("Ternyata", 120), emang: wn("emang", 121.6),
};
export const LOOP_AT = wnb("abu-abu", 122);     // the voice ends here; from here the picture is the first moment again, its colour draining back (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;              // the outro beat (story.json) is 0.7 s

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const PL = 0.06, SW = 0.2;                         // the plaza's paving, the sidewalks
export const PLAZA_R = 18, RING: [number, number] = [18.5, 25], WALK_R = 27;
export const TOWER = { r: 2.2, stairR: 3.3, turns: 2, top: 24, clockY: 9.5 };   // the stair starts on the north side and winds up twice
export const FLOWER: V3 = [0, TOWER.top + 1.5, 0];         // the flower's head in its pot under the little dome
export const WAVE_C: V3 = [0, TOWER.top + 1.6, 0];         // where the colour starts
export const HOME: V3 = [12, SW, 41];                      // the hero's house south of the south street, its front at z 37.5 facing -z
export const PORCH: V3 = [12, SW, 36.4];
export const CHAIR: V3 = [14.8, SW, 36.2];                 // Nenek's chair on the porch
export const TAP: V3 = [9.0, SW, 36.4];                    // the tap and the basin where he washes his hands
export const WED: V3 = [-14, SW, 41];                      // the wedding house
export const CART: V3 = [-38, SW, 21];                     // Mang Karta's banana cart in the market yard, facing the plaza (+x)
export const LIGHT: V3 = [67, SW, 35];                     // the traffic light's pole, on the left kerb of the westbound lane, its lamps facing +x
export const STOPX = 68.5;                                 // the stop line of the westbound lane (z 31..34)
export const STAIR = { z0: -27.5, z1: -33.5, top: 2.4 };   // the balai kota's wide stair (six steps), its landing to z -35
export const LURAH_TOP: V3 = [0, SW + STAIR.top, -34.2];
/** the water trucks on the ring road's south side, along the ring (their tanks' rear ends point at the house: the hoses run back from there) */
export const TRUCKS: { p: V3; ry: number }[] = [-0.62, -0.21, 0.21, 0.62].map((f) => ({ p: [21.75 * Math.sin(f), 0.02, 21.75 * Math.cos(f)] as V3, ry: f + Math.PI / 2 }));
export const CAT0: V3 = [2.6, PL, 7.6];                    // the grey cat on the plaza (the hook and the end)
export const PLAQUE: V3 = [0, 2.2, TOWER.r + 0.06];        // "DILARANG SENTUH BUNGA" on the tower's south face

const cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
const lerp = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
const face = (from: V3, to: V3) => rotTo(to[0] - from[0], to[2] - from[2]);
const path = (pts: V3[], u: number): V3 => {                 // a polyline walked at an even speed, u 0..1
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2], p[1] - pts[i][1])), tot = L.reduce((a, b) => a + b, 0);
  let d = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return lerp(pts[i], pts[i + 1], L[i] ? Math.min(1, d / L[i]) : 1); d -= L[i]; }
  return pts[pts.length - 1];
};

// ---------- the colour: the wave's radius from WAVE_C over time (0 = all grey), on the words that name each place ----------
const WAVE: [number, number][] = [
  [T.meledak - 0.05, 0], [T.meledak + 0.35, 4.6], [T.warnanya, 4.6], [T.menara + 0.25, 26], [T.atap + 0.4, 36], [T.pasar + 0.35, 45], [T.pisang2 + 0.4, 53],
  [T.lampu1 + 0.5, 79], [T.satuKota1 + 0.4, 150], [T.napas, 520],
];
export const waveR = (t: number) => {
  if (t <= WAVE[0][0]) return 0;
  for (let i = 1; i < WAVE.length; i++) if (t < WAVE[i][0]) { const [a, ra] = WAVE[i - 1], [b, rb] = WAVE[i]; return ra + (rb - ra) * ez((t - a) / (b - a)); }
  return WAVE[WAVE.length - 1][1];
};
/** the loop: over the outro the colour drains back to the grey of frame 0 */
export const drain = (t: number) => ez((t - LOOP_AT) / 0.5);
/** the faint "strange grey" a thing gets when the hero touches it (0..1 of its colour) */
export const FAINT = 0.38;
export const touched = { ball: T.bikin0, sandal: T.sendalku, banana: T.pisang1 + 0.2 };
/** the flower: 0 wilted, 1 open (it lifts on "pegang", bursts on "meledak") */
export const bloom = (t: number) => (t < T.pegang ? 0 : t < T.meledak ? 0.25 * ez((t - T.pegang) / 1.2) : 0.25 + 0.75 * ez((t - T.meledak) / 0.35));

// ---------- the hero ----------
const HOOK_AT: V3 = [4.2, PL, 10.4];                      // on the plaza at the start, the ball in his hands, the cat beside him
const PLAZA_LOOK: V3 = [3.0, PL, 8.4];
export const LEAF: V3 = [6.55, 1.15, 8.5];                 // the shrub he touches in the planter (it goes a strange grey)
export const AKU_AT: V3 = [5.6, PL, 9.6];                   // the hero by that planter: his hands on things                     // under the tower with the crowd (the limit), and at the end with Nenek
const AT_CART: V3 = [-35.4, SW, 22.6];
const AT_TAP: V3 = [9.0, SW, 35.4];
const BACK_N: V3 = [1.5, PL, -15.5];                       // at the back of the crowd before the balai kota
const WAIT: V3 = [5.5, PL, 15.2];                          // the countdown: between the trucks and the tower, looking back at his house
const STAIR0: V3 = [0, PL, -TOWER.stairR];                 // the foot of the spiral stair (north side)
export const TOP_AT: V3 = [0, TOWER.top + 0.2, -1.7];      // on the platform, facing the flower (+z)
export const END_AT: V3 = [1.6, PL, 9.6];                  // the end: with Nenek on the plaza
/** the spiral stair: s 0..1 from the foot to the top (theta from +z, clockwise from above: x = r sin, z = r cos) */
export const stairAt = (s: number): V3 => { const th = Math.PI + s * TOWER.turns * 2 * Math.PI, r = TOWER.stairR; return [r * Math.sin(th), PL + s * TOWER.top + 0.15, r * Math.cos(th)]; };
const RUN = { from: T.akuLari, to: T.naik1 };
const CLIMB = { from: T.naik1, to: T.puncak1 + 0.5 };
export type HeroState = "stand" | "walk" | "run" | "climb" | "wash" | "top";
export const heroAt = (t: number): { p: V3; ry: number; state: HeroState } => {
  if (t < T.lampu0) return { p: HOOK_AT, ry: rotTo(0.2, 1), state: "stand" };
  if (t < T.aturan) return { p: HOOK_AT, ry: rotTo(0.2, 1), state: "stand" };                     // off screen while the town is shown
  if (t < T.masalah) return { p: PLAZA_LOOK, ry: face(PLAZA_LOOK, [0, 0, 0]), state: "stand" };
  if (t < T.pisang1 - 0.3) return { p: AKU_AT, ry: t >= T.kupegang && t < T.bolaku ? face(AKU_AT, LEAF) : rotTo(0.25, 1), state: "stand" };   // the leaves, the ball, the sandal
  if (t < T.akuCuci) return { p: AT_CART, ry: face(AT_CART, CART), state: "stand" };
  if (t < T.suatu) return { p: AT_TAP, ry: Math.PI * 0.85, state: t < T.tapi ? "wash" : "stand" };
  if (t < T.truk) return { p: BACK_N, ry: Math.PI, state: "stand" };
  if (t < RUN.from) return { p: WAIT, ry: t < T.selang0 ? face(WAIT, [0, 0, -30]) : face(WAIT, HOME), state: "stand" };
  if (t < RUN.to) { const u = ez((t - RUN.from) / (RUN.to - RUN.from)); const p = path([WAIT, [4.2, PL, 6.0], [4.8, PL, -2.0], STAIR0], u); return { p, ry: u < 0.6 ? rotTo(-0.05, -1) : rotTo(-1, -0.4), state: "run" }; }
  if (t < CLIMB.to) {
    const s = ez((t - CLIMB.from) / (CLIMB.to - CLIMB.from)), th = Math.PI + s * TOWER.turns * 2 * Math.PI;
    if (s < 1) return { p: stairAt(s), ry: th + Math.PI / 2, state: "climb" };
  }
  if (t < T.nenek1) return { p: TOP_AT, ry: 0, state: "top" };
  return { p: END_AT, ry: rotTo(-0.6, 1), state: "stand" };
};

// ---------- the townsfolk: where each stands, scene by scene ----------
export type Who = "nenek" | "lurah" | "karta" | "b1" | "n1" | "n2" | "n3" | "c1" | "c2" | "c3" | "c4" | "r1" | "r2" | "r3" | "w1" | "w2";
export const PEOPLE: Who[] = ["nenek", "lurah", "karta", "b1", "n1", "n2", "n3", "c1", "c2", "c3", "c4", "r1", "r2", "r3", "w1", "w2"];
export const RIDERS: Who[] = ["r1", "r2", "r3"];
export type Place = { p: V3; ry: number; visible: boolean; walk?: number };
const stay = (p: V3, ry: number): Place => ({ p, ry, visible: true });
/** the crowd before the balai kota stair (facing it), and the crowd on the plaza looking up at the tower */
const HEAR: Partial<Record<Who, V3>> = { karta: [-4.5, 0.02, -21.6], b1: [-1.8, 0.02, -22.4], n1: [1.2, 0.02, -21.4], n2: [3.8, 0.02, -22.6], n3: [6.2, 0.02, -21.0],
  c1: [-6.6, 0.02, -19.6], c2: [-3.0, 0.02, -19.0], c3: [3.2, 0.02, -18.8], c4: [-0.4, 0.02, -18.4], w1: [7.4, 0.02, -19.2], w2: [-8.4, 0.02, -21.8], nenek: [4.2, PL, -15.2] };
const LOOKUP: Partial<Record<Who, V3>> = { n1: [6.8, PL, 4.2], c1: [-5.4, PL, 6.2], c2: [-3.2, PL, 9.2], c3: [6.0, PL, 11.6], c4: [-7.2, PL, 1.4], b1: [8.8, PL, -1.6], n2: [-1.4, PL, 11.0] };
/** the end: everyone on the plaza, round the hero and Nenek */
const PARTY: Partial<Record<Who, V3>> = { karta: [-5.4, PL, 10.6], b1: [-10.4, PL, 4.2], n1: [8.4, PL, 4.0], n2: [-3.6, PL, 12.6], n3: [6.4, PL, 12.0], c1: [-9.6, PL, 2.2], c2: [10.0, PL, 3.0],
  c3: [-5.0, PL, 14.6], c4: [9.0, PL, 10.8], lurah: [-1.2, PL, 15.2], w1: [12.2, PL, 6.4], w2: [-11.6, PL, 8.0] };
const WALKERS: Partial<Record<Who, [V3, V3]>> = { c1: [[-14, PL, 2], [2, PL, -12]], c2: [[12, PL, -6], [-6, PL, 14.5]], c3: [[-10, PL, 14], [10, PL, -2]], n2: [[17, PL, 2], [10, PL, -14]] };
export const TRUCK_HOSE: Partial<Record<Who, V3>> = { w1: [9.6, 0.02, 26.6], w2: [-9.6, 0.02, 26.6], lurah: [0.6, 0.02, 26.9] };   // standing behind the trucks, aiming at the house
/** the riders: lane z 31..34 westbound; x along the south street */
const riderX = (w: Who, t: number) => {
  const k = RIDERS.indexOf(w), stopAt = STOPX + 1.2 + k * 3.6;
  if (t < T.lampuBawah + 0.35) return stopAt;                                          // red: they wait
  if (t < T.lampuTengah) return stopAt - 13 * (t - T.lampuBawah - 0.35) ** 1.3;        // green: they go
  if (t < T.tengah) return stopAt;                                                     // (a new red: the same three back at the line)
  const d = t - T.tengah;                                                               // the middle lamp: one goes, one stops dead, one goes and brakes
  if (k === 0) return stopAt - 14 * d ** 1.2;
  if (k === 1) return stopAt;
  return stopAt - Math.min(4.2, 8 * d);
};
export const riderZ = (w: Who) => [32.0, 33.0, 32.6][RIDERS.indexOf(w)];
export const placeOf = (w: Who, t: number): Place => {
  if (w === "r1" || w === "r2" || w === "r3") {
    const on = (t >= T.lampu0 && t < T.mang) || (t >= T.lampu1 - 0.5 && t < T.satuKota1 + 1.2);
    const x = t >= T.lampu1 - 0.5 ? STOPX + 1.2 + RIDERS.indexOf(w) * 3.6 : riderX(w, t);
    return { p: [x, 0.02, riderZ(w)], ry: rotTo(-1, 0), visible: on };
  }
  if (t >= T.nenek1) {                                     // the end
    if (w === "nenek") return stay([0.2, PL, 9.0], rotTo(0.7, 0.4));
    const p = PARTY[w]; return p ? stay(p, face(p, END_AT)) : { p: [0, 0, 0], ry: 0, visible: false };
  }
  if (t >= T.truk) {                                       // the countdown, the climb, the colour
    if (w === "nenek") return stay(t < T.warnanya ? [11.0, SW, 35.2] : [3.4, PL, 13.6], t < T.warnanya ? rotTo(-0.2, -1) : rotTo(-0.2, -1));
    if (w === "karta" || w === "b1") return w === "karta" ? stay([CART[0] - 1.5, SW, CART[2]], rotTo(1, 0)) : stay([CART[0] + 2.4, SW, CART[2] + 1.6], face([CART[0] + 2.4, SW, CART[2] + 1.6], CART));
    const h = TRUCK_HOSE[w];
    if (h) {
      if (w === "lurah" && t >= T.jatuh + 0.5) return stay(h, rotTo(0, -1));          // he turns to look at the tower, the hose on the ground
      return stay(h, rotTo(0, 1));
    }
    const p = LOOKUP[w] ?? HEAR[w]!; return stay(p, face(p, [0, 0, 0]));
  }
  if (t >= T.suatu) {                                      // Pak Lurah on the balai kota stair, the crowd below
    if (w === "lurah") {
      const a: V3 = [-9, 0.02, -22], b: V3 = [0, SW, STAIR.z0 + 0.4];
      if (t < T.naik0) { const u = cl((t - T.pak0 + 0.6) / (T.naik0 - T.pak0 + 0.4)); return { p: lerp(a, b, u), ry: face(a, b), visible: true, walk: u > 0 && u < 1 ? t * 8 : undefined }; }
      const u = cl((t - T.naik0) / (T.abuAneh - 0.3 - T.naik0));
      if (u < 1) return { p: lerp(b, LURAH_TOP, u), ry: Math.PI, visible: true, walk: t * 8 };
      return stay(LURAH_TOP, 0);
    }
    const p = HEAR[w]; if (!p) return { p: [0, 0, 0], ry: 0, visible: false };
    return stay(p, t >= T.semua2 + 0.2 ? face(p, BACK_N) : face(p, [0, 0, -34]));
  }
  // the town before the morning of the announcement
  switch (w) {
    case "nenek": return stay(CHAIR, Math.PI);
    case "lurah": return { p: [0, SW, -36], ry: 0, visible: false };
    case "karta": return stay([CART[0] - 1.5, SW, CART[2]], rotTo(1, 0));
    case "b1": {
      if (t >= T.aturan && t < T.masalah) return stay(LOOKUP.b1!, face(LOOKUP.b1!, [0, 0, 0]));
      const p: V3 = t >= T.pisang1 - 0.3 && t < T.akuCuci ? [CART[0] - 0.5, SW, CART[2] - 3.4] : t >= T.truk ? [CART[0] + 2.6, SW, CART[2] + 3.2] : [CART[0] + 2.4, SW, CART[2] + 1.6]; return stay(p, face(p, CART));   // makes room for the hero at the cart
    }
    case "n1": {
      if (t >= T.aturan && t < T.masalah) return stay(LOOKUP.n1!, face(LOOKUP.n1!, [0, 0, 0]));
      if (t >= T.semua1 && t < T.akuCuci) return stay([-34.0, SW, 25.4], face([-34.0, SW, 25.4], AT_CART));
      if (t >= T.masalah) { const p: V3 = [10.2, PL, 2.6]; return stay(p, face(p, AKU_AT)); }   // off the hero's planter
      const p: V3 = [7.4, PL, 9.0]; return stay(p, face(p, HOOK_AT));
    }
    case "n2": case "n3": {
      if (t >= T.aturan && t < T.masalah) { const p = w === "n2" ? LOOKUP.n2! : [1.0, PL, -9.4] as V3; return stay(p, face(p, [0, 0, 0])); }
      if (t >= T.undangan && t < T.aturan) return w === "n3" ? stay(READER, READER_RY) : stay([WED[0] + 1.3, SW, 35.8], rotTo(-1, -0.3));   // n3 reads the card, n2 gave it
      if (w === "n2" && t < T.lampu0) { const [a, b] = WALKERS.n2!, u = cl(t / 10); return { p: lerp(a, b, u), ry: face(a, b), visible: true, walk: t * 7.5 }; }
      return { p: [0, 0, 0], ry: 0, visible: false };
    }
    case "c1": case "c2": case "c3": case "c4": {
      if (t >= T.aturan && t < T.masalah) return stay(LOOKUP[w]!, face(LOOKUP[w]!, [0, 0, 0]));
      if (t >= T.semua1 && t < T.akuCuci && w !== "c4") { const p: V3 = w === "c1" ? [-33.2, SW, 19.2] : w === "c2" ? [-36.4, SW, 25.8] : [-31.6, SW, 23.6]; return stay(p, face(p, AT_CART)); }
      const wk = WALKERS[w];
      if (wk) { const u = ((t * (0.06 + 0.01 * PEOPLE.indexOf(w)) + PEOPLE.indexOf(w) * 0.27) % 1); return { p: lerp(wk[0], wk[1], u), ry: face(wk[0], wk[1]), visible: true, walk: t * 7.5 }; }
      return stay([-40.6, SW, -4], rotTo(-1, 0));                                       // c4 shops in the market
    }
    case "w1": case "w2": return { p: [0, 0, 0], ry: 0, visible: false };
  }
  return { p: [0, 0, 0], ry: 0, visible: false };
};
/** the cat: on the plaza at the hook and the end, on the porch rail in between */
export const catAt = (t: number): { p: V3; ry: number } => (t < T.lampu0 || t >= T.nenek1 ? { p: CAT0, ry: rotTo(0.33, 1) } : { p: [15.6, SW + 0.02, 37.4], ry: Math.PI });
/** the light: which lamp is lit ("top" red, "mid" yellow, "bot" green) */
export const lampOf = (t: number): "top" | "mid" | "bot" => (t >= T.lampuBawah && t < T.lampuTengah ? "bot" : t >= T.lampuTengah && t < T.mang ? "mid" : "top");
/** the tower's clock: minutes after 11:00 (the countdown); it chimes on "berdentang" */
export const clockMin = (t: number) => (t < T.suatu ? 22 : t < T.jam1 ? 30 + 18 * ez((t - T.suatu) / (T.jam1 - T.suatu)) : t < T.lima ? 50 : t < T.pegang ? 55 + 4 * ez((t - T.lima) / (T.pegang - T.lima)) : 59.5);
/** Pak Lurah's hose: on the ground from "jatuh"; its water from "jatuh" (rainbow by then) */
export const hoseDrop = (t: number) => ez((t - T.jatuh) / 0.35);

// ---------- the shots: a camera at time t, cut hard on its word, about every 2 s (profiles/blok-town.md rule 11) ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const drift = (a: V3, b: V3, t: number, t0: number, d = 2) => lerp(a, b, ez((t - t0) / d));
const out = (u: number) => 1 - (1 - cl(u)) ** 3;
const WIDE_A: Cam = { pos: [9.5, 6.4, 25], look: [1.5, 7.4, 0] }, WIDE_B: Cam = { pos: [8.8, 6.2, 23.8], look: [1.5, 7.4, 0] };
export const wide = (t: number): Cam => ({ pos: lerp(WIDE_A.pos, WIDE_B.pos, ez(t / 1.4)), look: lerp(WIDE_A.look, WIDE_B.look, ez(t / 1.4)), fov: 52 });
const hp = (t: number) => heroAt(t).p;
const FLOWER_LOOK = add(FLOWER, [0, -0.2, 0]);
const CARTV: V3 = [CART[0], 1.6, CART[2]];
/** the wedding invitation: n3 reads it at the wedding house's gate, the card held in front of her chest, facing the street */
const READER: V3 = [WED[0] - 0.2, SW, 35.0], READER_RY = rotTo(0.5, -1);
export const CARD_F: [number, number] = [Math.sin(READER_RY), Math.cos(READER_RY)];
export const CARD_AT: V3 = [READER[0] + CARD_F[0] * 0.75, SW + 2.05, READER[2] + CARD_F[1] * 0.75];
export const CARD_ON = (t: number) => t >= T.undangan && t < T.aturan;
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  // the hook
  { from: 0, what: "wide: the grey plaza, the tower, the hero with his ball, the cat (the scale, B137 b)", cam: (t) => wide(t) },
  { from: T.semuanya, what: "aerial: a whole grey town, roofs to the hills", cam: (t) => ({ pos: drift([34, 40, 58], [31, 41, 54], t, T.semuanya, 2.2), look: [-2, 0, 0], fov: 54 }) },
  { from: T.dan0, what: "the street: grey people walk past grey shops", cam: (t) => ({ pos: drift([-14.5, 3.2, 21], [-14, 3.3, 20.2], t, T.dan0), look: [2, 3, 6], fov: 50 }) },
  { from: T.warna0, what: "close: a grey shrub bed, grey people, grey sky", cam: (t) => ({ pos: drift([12.6, 2.4, 17.6], [12.2, 2.5, 17.0], t, T.warna0), look: [8.5, 1.4, 8.5], fov: 46 }) },
  { from: T.dan1, what: "close: the hero's hands round his ball", cam: () => ({ pos: [6.4, 2.9, 14.0], look: add(HOOK_AT, [0, 2.0, 0.4]), fov: 44 }) },
  { from: T.bikin0, what: "two-shot: the ball turns a strange faint grey, the neighbour frowns", cam: () => ({ pos: [3.4, 2.8, 14.6], look: [5.5, 2.0, 10.9], fov: 46 }) },
  // the traffic light
  { from: T.lampu0, what: "the traffic light: three grey lamps", cam: (t) => ({ pos: drift([59.8, 4.6, 27.6], [60.2, 4.8, 28.0], t, T.lampu0), look: [LIGHT[0], 5.6, LIGHT[2] - 0.4], fov: 42 }) },
  { from: T.jadi, what: "the riders wait at the line", cam: (t) => ({ pos: drift([63.4, 2.6, 26.6], [63.6, 2.7, 27.0], t, T.jadi), look: [72, 1.6, 32.6], fov: 50 }) },
  { from: T.lampuAtas, what: "close: the top lamp lights up: stop", cam: () => ({ pos: [62.2, 6.6, 31.6], look: [LIGHT[0], 6.4, LIGHT[2] - 0.4], fov: 36 }) },
  { from: T.lampuBawah, what: "the bottom lamp: the riders go across", cam: (t) => ({ pos: drift([56.4, 3.4, 23.2], [56.0, 3.5, 23.6], t, T.lampuBawah), look: [64, 1.6, 32.6], fov: 54 }) },
  { from: T.lampuTengah, what: "the middle lamp: one goes, one stops, one brakes", cam: () => ({ pos: [62.0, 3.6, 25.0], look: [70, 1.6, 32.8], fov: 52 }) },
  { from: T.terserah, what: "close: the stopped rider shrugs", cam: () => ({ pos: [68.0, 2.6, 28.4], look: [72.3, 2.2, 33.0], fov: 42 }) },
  // the bananas
  { from: T.mang, what: "Mang Karta at his banana cart in the market yard", cam: (t) => ({ pos: drift([-31.0, 3.6, 17.2], [-31.3, 3.6, 17.8], t, T.mang), look: CARTV, fov: 50 }) },
  { from: T.pisang0, what: "close: two bunches, ABU TUA and ABU MUDA", cam: () => ({ pos: [-34.4, 2.7, 19.6], look: [CART[0] + 0.6, 2.2, CART[2]], fov: 44 }) },
  { from: T.pembeli, what: "the buyer sniffs a banana", cam: () => ({ pos: [-31.4, 3.0, 17.4], look: [CART[0] + 2.4, 2.6, CART[2] + 1.6], fov: 42 }) },
  // the invitation
  { from: T.undangan, what: "a wedding invitation handed over at a gate", cam: (t) => ({ pos: drift([-8.6, 3.0, 30.0], [-8.9, 3.1, 30.5], t, T.undangan), look: [WED[0], 2.2, 35.4], fov: 48 }) },
  { from: T.dress, what: "close: the card: DRESS CODE: ABU", cam: () => ({ pos: add(CARD_AT, [CARD_F[0] * 3.6, 0.6, CARD_F[1] * 3.6]), look: add(CARD_AT, [0, 0.5, 0]), fov: 40 }) },
  // the limit
  { from: T.aturan, what: "the plaque on the tower: DILARANG SENTUH BUNGA", cam: (t) => ({ pos: drift([0.7, 2.5, 9.8], [0.6, 2.5, 9.2], t, T.aturan), look: PLAQUE, fov: 38 }) },
  { from: T.jangan, what: "tilt up the tower to its top", cam: (t) => { const u = ez((t - T.jangan) / (T.katanya - T.jangan)); return { pos: [3, 2.6, 13.5], look: [0, 4 + u * 20.5, 0], fov: 52 }; } },
  { from: T.puncak0, what: "the top of the tower against the grey sky, the town far below", cam: (t) => ({ pos: drift([9, 23, 9], [8.6, 23.4, 8.4], t, T.puncak0), look: [0, 25.6, 0], fov: 46 }) },
  { from: T.katanya, what: "close: the one flower, grey, in its pot under the little dome", cam: (t) => ({ pos: drift([2.4, 26.6, 6.4], [2.1, 26.7, 6.0], t, T.katanya), look: FLOWER_LOOK, fov: 36 }) },
  { from: T.dan3, what: "the crowd on the plaza looks up and shrugs", cam: (t) => ({ pos: drift([1.6, 1.8, 4.4], [1.9, 1.85, 4.8], t, T.dan3), look: [1.5, 2.2, 11], fov: 56 }) },
  // the hero is the odd one
  { from: T.masalah, what: "close: the hero looks at his hands", cam: () => ({ pos: [4.4, 3.1, 13.6], look: add(AKU_AT, [0, 2.4, 0]), fov: 42 }) },
  { from: T.kupegang, what: "he puts his hand on a planter's leaves: they go a strange grey", cam: () => ({ pos: [9.4, 2.9, 10.6], look: [6.1, 1.7, 9.0], fov: 46 }) },
  { from: T.bolaku, what: "close: the ball in his hands, faint colour", cam: () => ({ pos: [6.4, 2.6, 13.0], look: add(AKU_AT, [0, 2.0, 0.4]), fov: 46 }) },
  { from: T.sendalku, what: "close: his sandal in his hand, faint colour", cam: () => ({ pos: [4.6, 2.6, 13.0], look: add(AKU_AT, [0.2, 2.1, 0.4]), fov: 46 }) },
  { from: T.pisang1, what: "at the cart: his finger on a banana, it goes faint", cam: () => ({ pos: [-36.8, 3.2, 18.2], look: [-36.2, 2.0, 22.2], fov: 46 }) },
  { from: T.semua1, what: "the market yard: everyone points at him: kotor!", cam: (t) => ({ pos: drift([-28.4, 4.0, 15.6], [-28.6, 4.1, 15.0], t, T.semua1), look: [-35, 1.8, 23], fov: 54 }) },
  { from: T.akuCuci, what: "the porch: he scrubs his hands at the tap", cam: () => ({ pos: [7.6, 3.0, 30.4], look: [9.4, 1.8, 36.0], fov: 46 }) },
  { from: T.tapi, what: "Nenek in her chair on the porch", cam: (t) => ({ pos: drift([12.4, 2.8, 30.6], [12.7, 2.8, 31.0], t, T.tapi), look: add(CHAIR, [-0.6, 2.2, 0]), fov: 46 }) },
  { from: T.yang0, what: "close: Nenek: yang beda belum tentu kotor", cam: () => ({ pos: [14.4, 2.6, 32.2], look: add(CHAIR, [0, 2.4, 0]), fov: 38 }) },
  // Pak Lurah Gito
  { from: T.suatu, what: "morning: the balai kota over the plaza", cam: (t) => ({ pos: drift([10, 7, -6], [9.4, 7.2, -6.8], t, T.suatu, 2.2), look: [0, 5, -36], fov: 54 }) },
  { from: T.pak0, what: "Pak Lurah Gito walks to the stair", cam: (t) => { const p = placeOf("lurah", t).p; return { pos: [p[0] + 3.5, 3.8, p[2] - 4.5], look: [p[0], 2.4, p[2]], fov: 50 }; } },
  { from: T.naik0, what: "low: he climbs the balai kota stair, the crowd below", cam: () => ({ pos: [9.5, 5.0, -26.0], look: [0, 3.2, -30.5], fov: 50 }) },
  { from: T.abuAneh, what: "close low: he shouts from the top step", cam: (t) => ({ pos: drift([2.4, 2.4, -28.6], [2.6, 2.5, -28.2], t, T.abuAneh), look: add(LURAH_TOP, [0, 2.6, 0]), fov: 44 }) },
  { from: T.jam0, what: "the clock on the tower: eleven thirty", cam: () => ({ pos: [1.6, TOWER.clockY + 0.6, 10.4], look: [0, TOWER.clockY, TOWER.r], fov: 36 }) },
  { from: T.satuKota0, what: "over his shoulder: the crowd below, shocked", cam: () => ({ pos: [1.2, 7.2, -34.8], look: [0, 1.6, -20], fov: 50 }) },
  { from: T.semua2, what: "the crowd turns round to the hero", cam: () => ({ pos: [3.6, 4.8, -27.8], look: [1.5, 2.2, -16], fov: 48 }) },
  { from: T.ngelihatin, what: "close: the hero hides his hands behind his back", cam: () => ({ pos: [1.0, 3.0, -10.4], look: add(BACK_N, [0, 1.6, 0]), fov: 46 }) },
  // the countdown
  { from: T.truk, what: "high: water trucks line up along the plaza", cam: (t) => ({ pos: drift([-24, 14, 34], [-23, 14.4, 33], t, T.truk, 2.4), look: [0, 1, 22], fov: 54 }) },
  { from: T.jam1, what: "the tower's bell swings: dang!", cam: (t) => ({ pos: drift([4.0, 25.0, 7.6], [3.8, 25.2, 7.2], t, T.jam1), look: [0, 27.2, 0], fov: 44 }) },
  { from: T.sepuluh, what: "close: the clock at ten to twelve", cam: () => ({ pos: [1.2, TOWER.clockY + 0.4, 9.6], look: [0, TOWER.clockY, TOWER.r], fov: 34 }) },
  { from: T.selang0, what: "behind the trucks: the hoses aim at his house", cam: (t) => ({ pos: drift([-6, 7.5, 12], [-5.6, 7.6, 12.6], t, T.selang0), look: [10, 2.6, 38], fov: 54 }) },
  { from: T.rumahku, what: "close: the hero sweats, the tower behind him", cam: () => ({ pos: [7.0, 2.9, 19.0], look: add(WAIT, [0, 2.4, 0]), fov: 44 }) },
  { from: T.lima, what: "close: the clock at five to twelve", cam: () => ({ pos: [-1.4, TOWER.clockY + 0.6, 9.0], look: [0, TOWER.clockY, TOWER.r], fov: 32 }) },
  // the climb
  { from: T.akuLari, what: "he runs for the tower", cam: (t) => ({ pos: add(hp(t), [-4.5, 2.8, -3.0]), look: add(hp(t), [0, 2, 0]), fov: 54 }) },
  { from: T.naik1, what: "low, looking up the tower: he spirals up the stair", cam: () => ({ pos: [7.4, 0.8, 7.4], look: [0, 14, 0], fov: 64 }) },
  { from: T.puncak1, what: "the top: he steps onto the platform", cam: (t) => ({ pos: drift([3.4, 27.0, 5.6], [3.1, 27.1, 5.3], t, T.puncak1), look: add(TOP_AT, [0, 2.0, 0]), fov: 46 }) },
  { from: T.bunga2, what: "close: the flower, grey and wilted", cam: (t) => ({ pos: drift([1.6, 26.4, 3.0], [1.4, 26.4, 2.7], t, T.bunga2, 2.5), look: FLOWER_LOOK, fov: 34 }) },
  { from: T.layu, what: "looking down past him: the trucks, the hoses, the tiny house", cam: () => ({ pos: [1.5, 31.5, -9.5], look: [5, 0, 26], fov: 56 }) },
  { from: T.tiga1, what: "over his shoulder: his hand reaches out, slowly", cam: (t) => ({ pos: drift([3.2, 30.0, -5.0], [2.9, 29.8, -4.6], t, T.tiga1, 2.8), look: add(FLOWER, [0, 0.4, -0.4]), fov: 44 }) },
  { from: T.akuPegang, what: "close: his finger touches a petal", cam: () => ({ pos: [1.4, 26.4, 2.4], look: add(FLOWER, [0, 1.2, -0.4]), fov: 40 }) },
  // the colour (the signature moment)
  { from: T.bunganya, what: "the flower opens and bursts into colour", cam: (t) => { const u = out((t - T.bunganya) / 0.3); return { pos: lerp([3.2, 26.6, 4.2], [2.4, 26.4, 3.2], u), look: FLOWER_LOOK, fov: 42 }; } },
  { from: T.warna1, what: "close: a colour nobody has a name for", cam: (t) => ({ pos: drift([1.3, 26.1, 2.2], [1.1, 26.2, 1.9], t, T.warna1), look: FLOWER_LOOK, fov: 44 }) },
  { from: T.ternyata0, what: "the hero in colour, amazed", cam: (t) => ({ pos: drift([2.6, 26.6, 2.6], [2.4, 26.6, 2.3], t, T.ternyata0), look: add(TOP_AT, [0, 2.4, 0]), fov: 42 }) },
  { from: T.tanganku2, what: "close: his own hands, in colour", cam: () => ({ pos: [1.6, 27.0, 1.8], look: add(TOP_AT, [0, 2.0, 0]), fov: 44 }) },
  // the wave runs over the town
  { from: T.warnanya, what: "the colour runs down the tower", cam: (t) => ({ pos: drift([9, 20, 12], [8.6, 18, 11.6], t, T.warnanya, 1.8), look: [0, 14 - 8 * ez((t - T.warnanya) / 1.7), 0], fov: 56 }) },
  { from: T.atap, what: "over the roofs: the colour lands on them", cam: (t) => ({ pos: drift([20, 16, -6], [19.4, 16.2, -6.4], t, T.atap, 1.2), look: [6, 6, -30], fov: 56 }) },
  { from: T.pasar, what: "the market: the colour sweeps in", cam: () => ({ pos: [-22, 4.6, 8], look: [-36, 2.4, -2], fov: 56 }) },
  { from: T.pisang2, what: "Mang Karta's bananas: green and yellow", cam: () => ({ pos: [-33.0, 3.0, 17.0], look: CARTV, fov: 44 }) },
  { from: T.lampu1, what: "the traffic light: red, yellow, green", cam: (t) => ({ pos: drift([60.4, 4.8, 28.6], [60.6, 4.9, 29.0], t, T.lampu1), look: [LIGHT[0], 5.4, LIGHT[2] - 0.4], fov: 46 }) },
  { from: T.satuKota1, what: "aerial: the whole town in colour", cam: (t) => ({ pos: drift([40, 44, 62], [36, 46, 58], t, T.satuKota1, 2.6), look: [0, 0, 0], fov: 54 }) },
  { from: T.dalam, what: "on the plaza: people stare at their own coloured clothes", cam: () => ({ pos: [-2.6, 2.6, 18.6], look: [-4.4, 2.2, 10.6], fov: 50 }) },
  { from: T.selang1, what: "Pak Lurah drops his hose", cam: () => ({ pos: [2.4, 3.0, 31.0], look: [0.6, 1.9, 26.9], fov: 48 }) },
  { from: T.airnya, what: "the water runs out of the hose in colour", cam: (t) => ({ pos: drift([5.0, 1.4, 30.6], [4.6, 1.4, 30.9], t, T.airnya), look: [1.6, 0.6, 28.4], fov: 50 }) },
  // the end
  { from: T.nenek1, what: "Nenek takes his hand on the plaza", cam: () => ({ pos: [3.8, 3.0, 15.6], look: [0.9, 2.0, 9.3], fov: 46 }) },
  { from: T.kan, what: "close: Nenek: kan, yang beda belum tentu kotor", cam: () => ({ pos: [3.4, 3.2, 13.8], look: [0.2, 2.6, 9.0], fov: 42 }) },
  { from: T.sekarang, what: "wide: the plaza and the town in colour, everyone round them", cam: (t) => ({ pos: drift([14, 8, 26], [13.2, 8.2, 25], t, T.sekarang, 2.4), look: [0, 3, 4], fov: 54 }) },
  { from: T.kucing, what: "close: the cat. still grey", cam: (t) => ({ pos: drift([3.6, 0.9, 10.6], [3.5, 0.9, 10.3], t, T.kucing), look: add(CAT0, [0, 0.75, 0.4]), fov: 40 }) },
  { from: T.emang, what: "the hero and Nenek look down at the grey cat", cam: () => ({ pos: [6.6, 3.0, 14.6], look: [2.0, 1.4, 8.4], fov: 50 }) },
  { from: LOOP_AT, what: "the outro: the first shot again, its colour draining (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
