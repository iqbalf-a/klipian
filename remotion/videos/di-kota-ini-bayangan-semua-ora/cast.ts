/* Di kota ini, bayangan semua orang bisa ngomong: the moments, the blocking, the shadows and the shot list, all pure (no React, no three.js), in world
   studs (a person 3.4 tall, DESIGN.md section 14, B137, B169). The world-rule story (profiles/blok-town.md rule 16): every shadow in town talks and does
   its owner's work (Pak Harjo's shouts the bread, Bang Ucok's parks the bikes, Pak RT's sits in the meeting); the hero's is the only shy one, hiding
   behind his heels. The limit: a shadow must never come off its feet, or it forgets the way home, so the lamp mast on the alun-alun is never switched
   off. On New Year's night Bang Ucok's shadow wins the shouting contest so well the giant bulb cracks and bursts: in the dark every shadow comes off.
   The way out was planted in the hook and in Bapak's line ("yang pemalu jago di gelap"): the shy one, still safe in his shoe, comes out, sees in the
   dark and whispers every shadow home. Next morning the whole town's shadows hide in their shoes, and only his shouts "Roti anget!".
   Blocking from above (x to the right of the opening shot, z toward its camera):
      the alun-alun: a grass field x -18..18, z -13..13, the lamp mast at its centre, the contest stage south of it (z 4.5..8.5), two banyans north;
      the ring road round it (6 wide) and its sidewalks; south: Pak Harjo's bakery and cart (x -14), Bang Ucok's parking row (x 3..13), the ojek base on
      the south-east corner; east: Pak RT's house behind a yard (its window at x 34), the electricity poles and the goat on the east sidewalk;
      north: the school with its steps (x 12) and the hero's house with its porch (x -13); west: the market hall (front at x -27).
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
  bayangan0: wn("bayangan", 1.16), bisa0: wn("bisa", 2.34), dan0: wn("Dan", 3.38), pemalu0: wn("pemalu", 5.72), kerjanya: wn("kerjanya", 6.62), ngumpet0: wn("ngumpet", 7.3), hookEnd: wnb("kakiku", 8.3),
  // the town's shadows at work
  harjo0: wn("Bayangan", 9.52), teriak0: wn("teriak", 11.68), sebelum: wn("sebelum", 12.5), bangun: wn("bangun", 13.14), ucok0: wn("Bayangan", 14.1), ngatur: wn("ngatur", 15.14),
  bangUcok: wn("Bang", 16.22), tidur: wn("tidur", 17.06), rapatRT: wn("Rapat", 18.24), bayangannya: wn("Bayangannya", 19.78), orangnya: wn("orangnya", 21.28), ngangguk: wn("ngangguk", 21.86),
  // the limit
  aturan: wn("Aturannya", 23.78), bayanganL: wn("bayangan", 25.16), lepas0: wn("lepas", 26.22), lepas1: wn("Lepas", 27.56), lupa: wn("lupa", 28.9), makanya: wn("Makanya", 30.17),
  menara0: wn("menara", 30.78), nggak2: wn("nggak", 32.1),
  // the shy one
  bayanganku0: wn("Bayanganku", 34.88), disapa: wn("Disapa", 35.66), masuk: wn("masuk", 37.06), waktu: wn("Waktu", 38.22), cuma1: wn("cuma", 39.7), melayang: wn("melayang", 40.46),
  bang2: wn("Bang", 41.98), ketawa: wn("ketawa", 42.84), bayKok: wn("Bayangan", 43.6), tapi: wn("Tapi", 45.22), bapak0: wn("Bapak", 45.66), yang1: wn("Yang", 46.9), jago0: wn("jago", 48.0),
  // the contest
  tiap: wn("Tiap", 49.96), lomba: wn("lomba", 52.18), bayUcok: wn("Bayangan", 54.24), maju: wn("maju", 55.2), tarik: wn("tarik", 55.98), dan2: wn("dan", 57.2), teriak2: wn("teriak", 57.52),
  // the dark
  bohlam: wn("Bohlam", 59.59), retak: wn("retak", 60.62), satu1: wn("Satu", 61.48), dua: wn("dua", 62.28), prang: wn("Prang", 63.24), gelap0: wn("Gelap", 64.42), dan3: wn("Dan", 65.62),
  lepas2: wn("lepas", 66.98),
  ribuan: wn("Ribuan", 68.76), nabrak: wn("nabrak", 71.0), manggil: wn("manggil-manggil", 72.2), bayHarjo: wn("Bayangan", 74.0), kambing: wn("kambing", 75.68), bayRT: wn("Bayangan", 76.46),
  tiang: wn("tiang", 78.0),
  // the shy one comes out
  terus: wn("Terus", 79.48), geli: wn("geli", 80.96), bayanganku2: wn("Bayanganku", 81.72), aman: wn("aman", 83.46), keluar: wn("keluar", 85.98), gelap2: wn("gelap", 87.82), semuanya: wn("semuanya", 89.64),
  diaNggak: wn("Dia", 90.64), bisik: wn("bisik", 92.46), sini0: wn("Sini", 93.99), satu2: wn("Satu", 96.38), tuntun: wn("tuntun", 98.32), pasar: wn("pasar", 99.62), pangkalan: wn("pangkalan", 100.42),
  // the light comes back
  begitu: wn("Begitu", 101.78), nyambung: wn("nyambung", 102.86), satuKota: wn("satu", 103.84), petromaks: wn("petromaks", 104.74), alun: wn("alun-alun", 106.34), terang: wn("terang", 106.78),
  // the end
  bapak1: wn("Bapak", 108.58), nepuk: wn("nepuk", 109.16), kan: wn("Kan", 110.28), besok: wn("Besok", 113.1), ngumpet2: wn("ngumpet", 115.92), cuma2: wn("Cuma", 117.45), roti: wn("Roti", 118.82),
};
export const LOOP_AT = wnb("anget", 119.18) + 0.3;   // the voice ends here; from here the picture is the first moment again (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;               // the outro beat (story.json) is 0.7 s

// ---------- the town map ----------
export const PL = 0.05, SW = 0.2;                           // the field's grass, the sidewalks
export const FIELD = { x: 18, z: 13 }, ROAD = 6, WALK = 1.8;  // the field's half sizes, the ring road's width, the sidewalks' width
export const MAST = { top: 27, bulbY: 30.2, bulbR: 2.3 };   // the lamp mast at the field's centre and its giant bulb
export const BULB: V3 = [0, MAST.bulbY, 0];
export const STAGE = { z0: 4.4, z1: 8.4, w: 10, h: 1.1 };   // the contest stage south of the mast, its front at z 8.4
export const CART: V3 = [-16.4, SW, 20.6];                  // Pak Harjo's bread cart on the south sidewalk, facing the field (-z)
export const STOOL: V3 = [-13.2, SW, 20.9];
export const BIKES = [3.2, 5.4, 7.6, 9.8, 12.0];             // the parking row's slots (x) on the south road's edge, z PARK_Z
export const PARK_Z = 18.4;
export const OJEK: V3 = [22.6, SW, 23.6];                    // the ojek base's shelter on the south-east corner
export const RT_WIN: V3 = [34, 2.6, -3];                    // Pak RT's window in his house's front (x 34, facing -x)
export const YARD_C: V3 = [29.2, SW, -3];                   // the meeting on his yard
export const POLES = [-15, -4, 9].map((z) => [25.0, SW, z] as V3);   // the electricity poles on the east sidewalk
export const GOAT: V3 = [26.4, SW, 10.9];                   // the goat tied to the third pole
export const SCHOOL = { x: 12, front: -24.5, steps: [-21.5, -22.5, -23.5], rise: 0.4 };
export const PORCH: V3 = [-13, SW + 0.3, -22.9];            // the bench on the hero's porch
export const MARKET_X = -27;                                // the market hall's open front
const cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
export const lerp = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
export const face = (from: V3, to: V3) => rotTo(to[0] - from[0], to[2] - from[2]);
const path = (pts: V3[], u: number): V3 => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2], p[1] - pts[i][1])), tot = L.reduce((a, b) => a + b, 0);
  let d = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return lerp(pts[i], pts[i + 1], L[i] ? Math.min(1, d / L[i]) : 1); d -= L[i]; }
  return pts[pts.length - 1];
};

// ---------- the light ----------
export type Phase = "day" | "lit" | "dark" | "lamps";
export const phase = (t: number): Phase => (t < T.tiap || t >= T.besok ? "day" : t < T.prang ? "lit" : t < T.begitu + 1.2 ? "dark" : "lamps");
export const bulbOn = (t: number) => t < T.prang || t >= T.besok;         // never switched off; a new one is up by morning (B154: the ending restores)
export const crack = (t: number) => cl((t - T.retak) / (T.prang - T.retak));
export const lanternOn = (i: number, t: number) => t >= T.satuKota + i * 0.09 && t < T.besok;   // the petromaks, lit one after another
export const glow = (t: number) => ez((t - T.satuKota) / (T.petromaks + 1 - T.satuKota)) * (t < T.besok ? 1 : 0);
/** which way a shadow lies from the feet (x, z): away from the sun by day, away from the mast at night */
export const SUN_DIR: [number, number] = [0.963, 0.27];   // the sun low in the west-north-west (index.tsx puts the light at [-55, 60, -15]): day shadows lie to the right of the opening shot
export const shadowDir = (p: V3, t: number): [number, number] => { if (phase(t) === "day") return SUN_DIR; const l = Math.hypot(p[0], p[2]) || 1; return [p[0] / l, p[2] / l]; };

// ---------- the people ----------
export type Who = "hero" | "bapak" | "harjo" | "ucok" | "rt" | "n1" | "n2" | "n3" | "n4" | "k1" | "k2" | "k3" | "k4" | "m1" | "m2" | "o1" | "o2" | "r1";
export const PEOPLE: Who[] = ["bapak", "harjo", "ucok", "rt", "n1", "n2", "n3", "n4", "k1", "k2", "k3", "k4", "m1", "m2", "o1", "o2", "r1"];
export type Pose = "stand" | "walk" | "sit" | "sleep" | "lie" | "nod" | "phone" | "talk" | "point" | "laugh" | "cheer" | "lookup" | "lookdown" | "ears" | "around" | "hold" | "sell" | "pat" | "ride" | "photo";
export type Place = { p: V3; ry: number; visible: boolean; pose: Pose; face: string; walk?: number; hover?: number };
const HIDE: Place = { p: [0, -50, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (p: V3, ry: number, pose: Pose = "stand", fc = "smile"): Place => ({ p, ry, visible: true, pose, face: fc });
const walker = (a: V3, b: V3, t: number, t0: number, t1: number, fc = "smile"): Place => ({ p: lerp(a, b, cl((t - t0) / (t1 - t0))), ry: face(a, b), visible: true, pose: t < t1 ? "walk" : "stand", face: fc, walk: t * 7 });
const NORTH = Math.PI;                                       // facing -z (toward the stage, the school)

/** the night crowd on the field, south of the stage, facing it */
export const CROWD: Partial<Record<Who, V3>> = {
  ucok: [0.8, PL, 10.0], k1: [-2.4, PL, 10.2], k2: [3.6, PL, 10.1], n3: [-5.2, PL, 10.4],
  hero: [6.4, PL, 10.4], bapak: [5.0, PL, 10.8], k3: [-3.6, PL, 11.8], k4: [3.4, PL, 11.9], n4: [-6.2, PL, 11.9], r1: [1.8, PL, 11.6],
  harjo: [-1.8, PL, 12.8], rt: [2.9, PL, 12.9], n1: [-4.6, PL, 12.9], n2: [4.6, PL, 13.0],
};
const PAT: V3 = [5.2, PL, 11.0];                                   // where Bapak turns to pat his shoulder
const CROWD_ORDER: Who[] = ["ucok", "k1", "k2", "n3", "hero", "bapak", "k3", "k4", "n4", "r1", "harjo", "rt", "n1", "n2"];
export const lanternIdx = (w: Who) => CROWD_ORDER.indexOf(w);
const MARKET_POS: Partial<Record<Who, V3>> = { m1: [-25.6, SW, -3.6], m2: [-25.6, SW, 4.2] };
const OJEK_POS: Partial<Record<Who, V3>> = { o1: [21.4, SW, 24.0], o2: [23.8, SW, 24.0] };   // on the base's bench
const PHOTO: Partial<Record<Who, V3>> = {                        // the class photo on the school steps: two in front, three on the second step, the teacher aside
  k1: [10.3, SW, -20.6], k2: [13.7, SW, -20.6], k3: [10.5, SW + 0.8, -22.6], hero: [12.0, SW + 0.8, -22.6], k4: [13.5, SW + 0.8, -22.6], n3: [16.4, SW, -21.0],
};
const HERO_HOOK0: V3 = [-3.4, PL, 10.4], HERO_HOOK1: V3 = [2.4, PL, 10.4];
const BAKERY_WALK0: V3 = [-6.5, SW, 20.8], BAKERY_WALK1: V3 = [-11.2, SW, 20.8];

export const placeOf = (w: Who, t: number): Place => {
  if (t >= LOOP_AT) return placeOf(w, t - LOOP_AT);           // the outro: the first moment again
  const night = t >= T.tiap && t < T.besok;
  // the hook: the hero walks the field's south edge, two neighbours on their phones while their shadows chat, two more stroll past
  if (t < T.harjo0) {
    if (w === "hero") return t < T.pemalu0 ? walker(HERO_HOOK0, HERO_HOOK1, t, 0, T.pemalu0) : at(HERO_HOOK1, rotTo(0.4, 1), "lookdown", t >= T.kerjanya ? "sad" : "smile");
    if (w === "n3") return at([-11.6, PL, 4.4], rotTo(-1, 0.4), "phone", "smile");
    if (w === "n4") return at([-9.4, PL, 3.6], rotTo(1, 0.5), "phone", "smile");
    if (w === "n1") return walker([10, PL, 4.6], [1.2, PL, 4.4], t, 0, 9);
    if (w === "n2") return walker([11.6, PL, 5.4], [2.8, PL, 5.2], t, 0, 9);
    if (w === "k1") return walker([12, PL, -4], [6, PL, -10], t, 0, 9);
    if (w === "harjo") return at(STOOL, NORTH, "sleep", "sleepy");
    if (w === "ucok") return at([BIKES[3], 0.04, PARK_Z], Math.PI, "lie", "sleepy");
    return HIDE;
  }
  // Pak Harjo asleep on his stool while his shadow shouts the bread; two early buyers
  if (t < T.ucok0) {
    if (w === "harjo") return at(STOOL, NORTH, "sleep", "sleepy");
    if (w === "n1") return at([-15.2, SW, 17.6], rotTo(-0.3, 1), "stand", t >= T.sebelum ? "laugh" : "happy");
    if (w === "k1") return at([-17.8, SW, 17.9], rotTo(0.3, 1), "point", "happy");
    return HIDE;
  }
  // Bang Ucok asleep on a bike while his shadow waves a rider into the row
  if (t < T.rapatRT) {
    if (w === "ucok") return at([BIKES[3], 0.04, PARK_Z], Math.PI, "lie", "sleepy");
    if (w === "r1") { const u = ez((t - T.ucok0) / 2.2); return { ...at(path([[24, 0.02, 15.4], [BIKES[4] + 1.2, 0.02, 15.4], [BIKES[4], 0.02, PARK_Z]], u), u < 0.75 ? rotTo(-1, 0) : 0, "ride", "happy") }; }
    if (w === "harjo") return at(STOOL, NORTH, "sleep", "sleepy");
    return HIDE;
  }
  // the meeting on Pak RT's yard: three neighbours dozing on stools facing out, their shadows (and his, from the window) in the middle
  if (t < T.aturan) {
    if (w === "rt") return at([RT_WIN[0] + 0.9, SW, RT_WIN[2]], rotTo(-1, 0), t >= T.ngangguk ? "nod" : "stand", t >= T.orangnya ? "sleepy" : "smile");
    const ring: Partial<Record<Who, number>> = { n1: 0.4, n2: 2.5, n3: 4.4 };
    if (w in ring) { const a = ring[w]!, p: V3 = [YARD_C[0] + Math.cos(a) * 2.3, SW, YARD_C[2] + Math.sin(a) * 2.3]; return at(p, face(YARD_C, p), w === "n2" && t >= T.ngangguk ? "nod" : "sit", "sleepy"); }
    return HIDE;
  }
  // the limit: two kids on the field, their shadows stitched to their heels; one slips a little and gets lost
  if (t < T.bayanganku0) {
    if (w === "k1") return at([-2.6, PL, 9.0], rotTo(0.2, 1), "stand", "smile");
    if (w === "k2") return at([1.4, PL, 9.4], rotTo(-0.2, 1), t >= T.lepas1 && t < T.makanya ? "lookdown" : "stand", t >= T.lepas1 && t < T.makanya ? "shock" : "smile");
    if (w === "n1") return walker([-12, PL, 4], [12, PL, 3], t, T.aturan, T.bayanganku0);
    if (w === "n4") return at([-8, PL, -4], rotTo(0.5, 1), "phone");
    return HIDE;
  }
  // the shy one: a neighbour greets him, his shadow dives into his shoe
  if (t < T.waktu) {
    if (w === "hero") return at([3.0, PL, 9.6], rotTo(-0.2, 1), t >= T.masuk ? "stand" : "lookdown", t >= T.masuk ? "sad" : "smile");
    if (w === "n2") return walker([9.5, PL, 8.2], [5.2, PL, 8.6], t, T.bayanganku0, T.disapa + 0.6, "happy");
    return HIDE;
  }
  // the class photo; Bang Ucok laughs beside the photographer
  if (t < T.tapi) {
    if (w in PHOTO) return { ...at(PHOTO[w]!, 0, w === "hero" ? "stand" : "cheer", w === "hero" ? (t >= T.bang2 ? "sad" : "smile") : "laugh"), hover: w === "hero" && t >= T.cuma1 ? 0.35 : 0 };
    if (w === "n1") return at([9.0, SW, -15.4], face([9.0, 0, -15.4], [12, 0, -21.6]), "photo", "smile");
    if (w === "ucok") return at([15.4, SW, -15.6], face([15.4, 0, -15.6], [12, 0, -22.6]), t >= T.bang2 ? "laugh" : "stand", t >= T.bang2 ? "laugh" : "smile");
    return HIDE;
  }
  // Bapak on the porch: "yang pemalu itu jago di gelap"
  if (t < T.tiap) {
    if (w === "bapak") return at(PORCH, 0, "sit", t >= T.yang1 ? "happy" : "smile");
    if (w === "hero") return at([PORCH[0] - 1.6, PORCH[1], PORCH[2]], 0, "sit", t >= T.yang1 ? "confused" : "sad");
    return HIDE;
  }
  // the night: the market sellers and the ojek drivers stay at their posts, everyone else watches the contest
  if (night) {
    if (w in MARKET_POS) return at(MARKET_POS[w]!, rotTo(1, 0), t >= T.pasar + 0.4 ? "cheer" : t >= T.prang ? "around" : "stand", t >= T.pasar + 0.4 ? "laugh" : t >= T.prang ? "confused" : "smile");
    if (w in OJEK_POS) return at(OJEK_POS[w]!, rotTo(-0.2, -1), t >= T.pangkalan + 0.5 ? "cheer" : t >= T.prang ? "around" : "sit", t >= T.pangkalan + 0.5 ? "laugh" : t >= T.prang ? "confused" : "smile");
    const p = CROWD[w]; if (!p) return HIDE;
    let pose: Pose = "lookup", fc = "happy";
    if (t < T.bayUcok) { pose = w === "ucok" ? "stand" : "cheer"; fc = "laugh"; }
    else if (t < T.dan2) { pose = w === "ucok" ? "point" : "lookup"; fc = w === "ucok" ? "smile" : "happy"; }
    else if (t < T.bohlam) { pose = w === "ucok" ? "talk" : "ears"; fc = w === "ucok" ? "laugh" : "grimace"; }
    else if (t < T.prang) { pose = "lookup"; fc = "shock"; }
    else if (t < T.terus) { pose = "around"; fc = t < T.ribuan ? "shock" : "confused"; }
    else if (t < T.begitu) { pose = w === "hero" ? (t < T.keluar ? "lookdown" : "stand") : "around"; fc = w === "hero" ? (t >= T.aman ? "smile" : "confused") : "confused"; }
    else if (t < T.bapak1) { pose = t >= T.satuKota ? "hold" : "cheer"; fc = "laugh"; }
    else { pose = w === "bapak" && t >= T.nepuk && t < T.besok ? "pat" : "hold"; fc = w === "hero" || w === "bapak" ? "happy" : "laugh"; }
    if (w === "bapak" && t >= T.bapak1) return at(PAT, face(PAT, CROWD.hero!), pose, t >= T.kan ? "laugh" : "happy");
    if (w === "hero" && t >= T.bapak1) return at(CROWD.hero!, face(CROWD.hero!, PAT), "hold", "happy");
    return at(p, NORTH + ((p[0] * 7) % 3) * 0.05, pose, fc);
  }
  // the next morning at the bakery: every shadow hides in its shoe but his
  if (w === "harjo") return at([CART[0] + 1.6, SW, CART[2] - 1.4], rotTo(-0.3, -1), "sell", t >= T.roti ? "shock" : "smile");
  if (w === "n1") return at([-15.6, SW, 17.6], rotTo(-0.2, 1), "stand", t >= T.roti ? "laugh" : "smile");
  if (w === "k1") return at([-17.9, SW, 17.8], rotTo(0.3, 1), "stand", t >= T.roti ? "laugh" : "smile");
  if (w === "n2") return at([-19.4, SW, 18.8], rotTo(0.8, 0.6), "stand", "smile");
  if (w === "hero") return t < T.cuma2 - 0.4 ? walker(BAKERY_WALK0, BAKERY_WALK1, t, T.besok, T.cuma2 - 0.4, "smile") : at(BAKERY_WALK1, rotTo(-0.4, 1), "lookdown", t >= T.roti ? "laugh" : "happy");
  return HIDE;
};
export const heroAt = (t: number) => placeOf("hero", t);

// ---------- the shadows ----------
/** a shadow: lying from the feet ("on"), standing loose ("free") or hidden in the shoe; lift 0 lies flat, 1.35 stands; talk opens the mouth */
export type Shadow = { mode: "on" | "free" | "off"; p: V3; dir: [number, number]; lift: number; talk: number; scale: number; wave?: number; walk?: number; tether?: V3; glow?: number };
const OFF: Shadow = { mode: "off", p: [0, 0, 0], dir: [0, 1], lift: 0, talk: 0, scale: 1 };
const dirTo = (a: V3, b: V3): [number, number] => { const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; };
const talkOn = (t: number, rate = 9, k = 1) => k * (0.5 + 0.5 * Math.sin(t * rate)) ** 2;
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) / 997;
/** where a lost shadow wanders in the dark, round the crowd */
export const wander = (seed: number, t: number): V3 => {
  const a = seed * 6.28 + t * (0.25 + 0.15 * ((seed * 7) % 1)), r = 7 + 6 * ((seed * 13) % 1);
  const p: V3 = [Math.cos(a) * r * 1.3, PL, 8 + Math.sin(a * 1.3) * r * 0.55];
  // the lenses on the hero's shoe stand east of him: lost shadows keep 4.5 studs off that spot, or one walks into the lens (B173 4)
  const dx = p[0] - LENS_ZONE[0], dz = p[2] - LENS_ZONE[2], l = Math.hypot(dx, dz);
  return l < 4.5 ? [LENS_ZONE[0] + (dx / (l || 1)) * 4.5, PL, LENS_ZONE[2] + (dz / (l || 1)) * 4.5] : p;
};
const LENS_ZONE: V3 = [9.0, 0, 12.6];
/** when each lost shadow is led home (the hero's shadow walks ahead of it): who, start of the walk */
export const RETURNS: [Who, number][] = [
  ["n2", T.sini0 - 0.2], ["k1", T.satu2], ["k2", T.satu2 + 0.6], ["bapak", T.tuntun - 0.4], ["n3", T.tuntun], ["k3", T.tuntun + 0.4], ["k4", T.tuntun + 0.7], ["n4", T.tuntun + 1.0],
  ["n1", T.tuntun + 1.3], ["r1", T.tuntun + 1.6], ["m1", T.pasar - 0.6], ["m2", T.pasar - 0.3], ["harjo", T.pasar + 0.4], ["rt", T.pasar + 0.9], ["o1", T.pangkalan - 0.6], ["o2", T.pangkalan - 0.3],
  ["ucok", T.begitu + 0.2],
];
const RET_DUR = 1.3;
const lostAt = (w: Who, t: number): V3 => {
  if (w === "harjo" && t >= T.bayHarjo - 1.5) return lerp(wander(hash(w), T.bayHarjo - 1.5), [GOAT[0] - 0.4, 0.04, GOAT[2] + 0.3], ez((t - (T.bayHarjo - 1.5)) / 1.4));
  if (w === "rt" && t >= T.bayRT - 1.5) return lerp(wander(hash(w), T.bayRT - 1.5), [POLES[1][0] - 1.3, 0.04, POLES[1][2] + 0.3], ez((t - (T.bayRT - 1.5)) / 1.4));
  return wander(hash(w), t);
};
export const homeOf = (w: Who, t: number): V3 => { const p = placeOf(w, t).p; return [p[0], 0.04, p[2]]; };

export const shadowOf = (w: Who, t: number): Shadow => {
  if (t >= LOOP_AT) return shadowOf(w, t - LOOP_AT);
  const pl = placeOf(w, t); if (!pl.visible && !(t >= T.prang && t < T.begitu + 1.2)) return OFF;
  const feet: V3 = [pl.p[0], 0.04 + Math.max(0, pl.p[1] - 0.06) * (pl.pose === "lie" ? 0 : 1), pl.p[2]], d = shadowDir(pl.p, t);
  const base: Shadow = { mode: "on", p: feet, dir: d, lift: 0, talk: 0, scale: phase(t) === "day" ? 1.15 : 0.95 };
  // the hero's: shy, a stub behind his heels; gone into the shoe on "masuk"; in the class photo none at all; out in the dark; proud at the end
  if (w === "hero") {
    const back: [number, number] = [-Math.sin(pl.ry), -Math.cos(pl.ry)];
    const shy: Shadow = { ...base, p: [feet[0] + back[0] * 0.35, feet[1], feet[2] + back[1] * 0.35], dir: back, scale: 0.3, lift: 0.25 + 0.1 * Math.sin(t * 2) };
    if (t < T.disapa + 0.4) return shy;
    if (t < T.tiap) return t < T.masuk + 0.4 ? { ...shy, scale: 0.3 * (1 - ez((t - T.masuk) / 0.4)) } : OFF;
    if (t < T.terus) return OFF;
    if (t < T.keluar) return { ...shy, scale: 0.12 + 0.18 * ez((t - T.bayanganku2) / 1.2), lift: 0.5, glow: 1 };   // the eyes peeking from the shoe
    if (t < T.begitu + 1.2) {                                                                                 // out: small, standing, leading
      const out = ez((t - T.keluar) / 1.4), lead = leaderAt(t);
      const p = t < T.diaNggak ? lerp([feet[0] + 0.6, 0.04, feet[2] + 0.4], [feet[0] + 1.2, 0.04, feet[2] + 0.9], out) : lead;
      return { mode: "free", p, dir: dirTo(p, homeOf("n2", t)), lift: 1.35 * out, talk: t >= T.diaNggak && t < T.begitu ? talkOn(t, 5, 0.5) : 0, scale: 0.3 + 0.35 * out, glow: 1, walk: t * 6 };
    }
    if (t < T.besok) return { ...base, scale: 0.75, lift: 0.35, glow: 0 };
    return t >= T.cuma2 ? { ...base, dir: [0.94, -0.33], scale: 1.15, lift: 1.35 * ez((t - T.cuma2) / 0.4), talk: t >= T.roti ? talkOn(t, 12, 1) : 0.15, wave: 1 } : { ...base, scale: 1.0 };
  }
  // the morning: every other shadow hides in its shoe, only the eyes peeking
  if (t >= T.besok) { const back: [number, number] = [-Math.sin(pl.ry), -Math.cos(pl.ry)]; return { ...base, p: [feet[0] + back[0] * 0.35, feet[1], feet[2] + back[1] * 0.35], dir: back, scale: 0.28, lift: 0.3 }; }
  // the dark: off the feet from "lepas" until led home
  if (t >= T.dan3 && t < T.begitu + 2) {
    const ret = RETURNS.find((r) => r[0] === w), r0 = ret ? ret[1] : 1e9;
    if (t >= r0 + RET_DUR) return { ...base, glow: 0.6 };
    const peel = ez((t - T.dan3) / 1.6), lost = lostAt(w, t);
    if (t >= r0) { const u = ez((t - r0) / RET_DUR); return { mode: "free", p: lerp(lostAt(w, r0), homeOf(w, t), u), dir: dirTo(lostAt(w, r0), homeOf(w, t)), lift: 1.35 * (1 - u), talk: 0, scale: 0.95, glow: 1, walk: t * 6 }; }
    if (w === "harjo" && t >= T.bayHarjo - 0.1) return { mode: "on", p: [GOAT[0] - 0.4, 0.04, GOAT[2] + 0.3], dir: [-0.6, 0.8], lift: 0.15, talk: 0, scale: 0.8, glow: 1 };
    if (w === "rt" && t >= T.bayRT - 0.1) return { mode: "free", p: lost, dir: [1, -0.25], lift: 1.25, talk: talkOn(t, 7, 0.8), scale: 0.95, glow: 1, wave: 1 };
    return { mode: "free", p: lerp(feet, lost, peel), dir: dirTo(feet, lost), lift: 1.3 * peel, talk: t >= T.manggil && t < T.bayHarjo ? talkOn(t + hash(w) * 3, 8, 0.8) : 0, scale: 0.95, glow: 1, walk: t * 5 + hash(w) * 9 };
  }
  // the hook: n3's and n4's shadows chat to each other; n1's and n2's while they stroll
  if (t < T.harjo0) {
    if (w === "n3" || w === "n4") { const o = placeOf(w === "n3" ? "n4" : "n3", t).p; return { ...base, dir: dirTo(pl.p, o), scale: 0.62, lift: 0.75, talk: talkOn(t + (w === "n3" ? 0 : 1.7), 7, 1), wave: w === "n4" && t >= T.bisa0 ? 1 : 0 }; }
    if (w === "n1" || w === "n2") return { ...base, lift: 0.45, talk: talkOn(t + (w === "n1" ? 0.8 : 2.1), 6, 0.8) };
    return base;
  }
  if (t < T.ucok0 && w === "harjo") return { ...base, dir: [-0.6, -0.8], lift: 1.3, talk: talkOn(t, 11, 1), scale: 1.05, wave: 1 };
  if (t < T.rapatRT && w === "ucok") return { mode: "free", p: [BIKES[4] + 2.4, 0.03, PARK_Z - 2.6], dir: dirTo([BIKES[4] + 2.4, 0, PARK_Z - 2.6], [24, 0, 15.4]), lift: 1.3, talk: talkOn(t, 10, 0.7), scale: 1.0, wave: 1, tether: [BIKES[3], 0.04, PARK_Z] };
  if (t < T.aturan && t >= T.rapatRT) {
    if (w === "rt") return { mode: "on", p: [RT_WIN[0] - 0.1, 0.04, RT_WIN[2]], dir: dirTo(RT_WIN, YARD_C), lift: 0.35, talk: t >= T.bayangannya && t < T.orangnya ? talkOn(t, 6, 1) : 0, scale: 0.9 };
    return { ...base, dir: dirTo(pl.p, YARD_C), lift: 0.45, talk: talkOn(t + hash(w) * 4, 6, 0.8), scale: 0.62 };
  }
  if (t >= T.aturan && t < T.bayanganku0 && w === "k2" && t >= T.lepas1 && t < T.makanya + 0.6) {  // slips a little, looks round, lost
    const u = ez((t - T.lepas1) / 0.8), back = ez((t - T.makanya) / 0.5), p: V3 = [feet[0] - 2.2 * u * (1 - back), 0.04, feet[2] + 1.8 * u * (1 - back)];
    return { mode: "free", p, dir: [Math.sin(t * 2.4), Math.cos(t * 2.4)], lift: 1.1 * u * (1 - back), talk: 0, scale: 0.75, glow: 0 };
  }
  if (t >= T.bayanganku0 && t < T.waktu && w === "n2") return { ...base, dir: dirTo(pl.p, placeOf("hero", t).p), lift: 0.9, talk: t >= T.disapa && t < T.masuk ? talkOn(t, 8, 1) : 0, wave: 1, scale: 0.8 };
  if (t >= T.waktu && t < T.tapi && w === "ucok" && t >= T.bang2) return { ...base, lift: 0.9, talk: talkOn(t, 11, 1) };
  if (t >= T.tapi && t < T.tiap && w === "bapak") return { ...base, lift: 0.3, talk: t >= T.yang1 ? talkOn(t, 6, 0.6) : 0 };
  // the contest: Bang Ucok's shadow climbs the stage (stretched, still tied to his feet), swells, shouts
  if (w === "ucok" && t >= T.bayUcok && t < T.dan3) {
    const up = ez((t - T.bayUcok) / 1.2), stand: V3 = [0.4, STAGE.h + 0.05, (STAGE.z0 + STAGE.z1) / 2 + 0.4];
    const swell = 1 + 0.6 * ez((t - T.tarik) / 1.0) - 0.25 * ez((t - T.bohlam) / 0.8);
    return { mode: "free", p: lerp(feet, stand, up), dir: [0, 1], lift: 1.35 * up, talk: t >= T.dan2 && t < T.bohlam + 0.3 ? 1 : t >= T.tarik ? 0 : talkOn(t, 5, 0.3), scale: 1.1 * swell, tether: feet };
  }
  return base;
};
/** the hero's shadow, leading: from the crowd to each shadow it brings home, the market, the ojek base, back to the crowd */
const leaderAt = (t: number): V3 => {
  const r = [...RETURNS].reverse().find((x) => t >= x[1] - 0.8);
  if (!r) return lerp([CROWD.hero![0] + 1.2, 0.04, CROWD.hero![2] + 0.9], lostAt("n2", T.sini0 - 0.2), ez((t - T.diaNggak) / (T.sini0 - 0.2 - T.diaNggak)));
  const u = ez((t - (r[1] - 0.8)) / (0.8 + RET_DUR)), from = lostAt(r[0], r[1]), to = homeOf(r[0], t);
  return lerp(from, [to[0] + 0.9, 0.04, to[2] + 0.9], u);
};
/** the stray shadows nobody in the shot owns ("ribuan bayangan"): only in the dark */
export const STRAYS = Array.from({ length: 14 }, (_, i) => i);
export const strayAt = (i: number, t: number): Shadow => {
  if (t < T.dan3 + 0.3 || t >= T.begitu + 1.2) return OFF;
  const home = ez((t - (T.tuntun + 0.15 * i)) / 1.6), p = wander(0.07 * i + 0.031, t + i), go: V3 = [p[0] * (1 + 2 * home), PL, p[2] + 30 * home];
  return { mode: "free", p: go, dir: [Math.sin(t * 0.7 + i), Math.cos(t * 0.7 + i)], lift: 1.3 * ez((t - T.dan3) / 1.2), talk: t >= T.manggil && t < T.bayHarjo ? talkOn(t + i, 8, 0.7) : 0, scale: 0.75 + 0.2 * ((i * 7) % 3) / 2, glow: 1, walk: t * 5 + i };
};

/** the goat by the third pole: looks at its new shadow on "kambing" */
export const goatLook = (t: number) => (t >= T.kambing - 0.3 && t < T.terus ? 1 : 0);

// ---------- the shots: a camera at time t, cut hard on its word, about every 2 s (profiles/blok-town.md rule 11) ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const drift = (a: V3, b: V3, t: number, t0: number, d = 2) => lerp(a, b, ez((t - t0) / d));
const hp = (t: number) => placeOf("hero", t).p;
const WIDE_A: Cam = { pos: [12, 8.6, 18.2], look: [-1, 3.4, 2] }, WIDE_B: Cam = { pos: [11.3, 8.4, 17.6], look: [-1, 3.4, 2] };   // over the south road, in the open
/** a camera on a subject: from S toward (dx, dz) at d studs, the lens at height y, looking at S's height ly (B169: a whole person d ~6.5, waist-up ~4) */
const orb = (S: V3, dir: [number, number], d: number, y: number, ly: number, fov = 46): Cam => { const l = Math.hypot(dir[0], dir[1]); return { pos: [S[0] + (dir[0] / l) * d, y, S[2] + (dir[1] / l) * d], look: [S[0], ly, S[2]], fov }; };
const push = (t: number, t0: number, k = 0.6) => k * ez((t - t0) / 2.2);   // a slow push-in over a shot
export const wide = (t: number): Cam => ({ pos: lerp(WIDE_A.pos, WIDE_B.pos, ez(t / 1.2)), look: lerp(WIDE_A.look, WIDE_B.look, ez(t / 1.2)), fov: 52 });
const C = CROWD;
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  // the hook
  { from: 0, what: "wide: the alun-alun by day, the mast, people and their shadows (the scale, B137 b)", cam: (t) => wide(t) },
  { from: T.bayangan0, what: "two neighbours on their phones, their shadows chatting between them", cam: (t) => orb([-10.5, 0, 4.0], [0.1, 1], 8.4 - push(t, T.bayangan0), 5.4, 1.0) },
  { from: T.bisa0, what: "close: the two shadows lift their heads and talk, one waves", cam: () => orb([-10.5, 0, 4.0], [-0.5, 1], 6.2, 4.2, 0.8, 44) },
  { from: T.dan0, what: "the hero walks the field's edge, two strollers' shadows chat behind him", cam: (t) => ({ pos: add(hp(t), [2.4, 3.2, 6.4]), look: add(hp(t), [0, 1.4, 0]), fov: 48 }) },
  { from: T.pemalu0, what: "low from the side: his heels and the shy shadow's eyes peeking behind them", cam: () => orb(HERO_HOOK1, [1, -0.15], 5.0, 1.8, 1.1, 44) },
  { from: T.kerjanya, what: "he looks down at it; it ducks behind his feet", cam: () => orb(HERO_HOOK1, [0.35, 1], 5.6, 4.2, 1.3) },
  // the town's shadows at work
  { from: T.harjo0, what: "the bakery at dawn: Pak Harjo asleep on his stool, his shadow up by the cart", cam: (t) => orb([-14.6, 0, 20.4], [0.25, -1], 8.6 - push(t, T.harjo0), 4.2, 1.8, 50) },
  { from: T.teriak0, what: "close: the shadow shouts the bread, its mouth wide", cam: () => orb([-13.7, 0, 20.2], [0.3, -1], 5.6, 3.0, 2.2, 44) },
  { from: T.sebelum, what: "close: Pak Harjo asleep, head down, a buyer laughing", cam: () => orb(STOOL, [0.2, -1], 5.6, 2.6, 1.5, 44) },
  { from: T.ucok0, what: "the parking row: Bang Ucok's shadow waves a rider in", cam: (t) => orb([12.6, 0, 16.4], [0.3, -1], 8.2 - push(t, T.ucok0), 4.6, 1.4, 50) },
  { from: T.ngatur, what: "close: the shadow waving, the rider turning into the slot", cam: () => orb([14.4, 0, 15.0], [-0.2, -1], 5.6, 3.0, 2.0) },
  { from: T.bangUcok, what: "Bang Ucok asleep stretched on a bike", cam: () => orb([BIKES[3], 0, PARK_Z], [0.3, -1], 5.4, 3.2, 1.7) },
  { from: T.rapatRT, what: "Pak RT's yard: a ring of dozing neighbours, their shadows meeting in the middle", cam: (t) => orb(YARD_C, [-1, 0.7], 9.6 - push(t, T.rapatRT), 6.4, 0.8, 50) },
  { from: T.bayangannya, what: "close: the shadows' heads together, talking", cam: () => orb(YARD_C, [-1, 0.6], 6.2, 6.8, 0.4) },
  { from: T.orangnya, what: "Pak RT nods from his window", cam: () => orb([RT_WIN[0] + 0.9, 0, RT_WIN[2]], [-1, 1.1], 4.8, 3.0, 2.6, 44) },
  // the limit
  { from: T.aturan, what: "two kids on the field, their shadows tied to their heels", cam: (t) => orb([-0.6, 0, 9.2], [0.2, 1], 7.4 - push(t, T.aturan), 4.6, 1.3, 48) },
  { from: T.bayanganL, what: "a kid and its shadow joined at the heel", cam: () => orb([-2.6, 0, 9.0], [0.6, 1], 5.2, 2.8, 1.5, 44) },
  { from: T.lepas1, what: "one shadow slips off a little, stands and looks round", cam: () => orb([0.3, 0, 10.2], [0.7, 1], 6.4, 3.4, 1.4) },
  { from: T.lupa, what: "close: the lost shadow turning, the kid aghast", cam: () => orb([0.2, 0, 10.6], [-0.6, 1], 5.0, 2.8, 1.6, 44) },
  { from: T.makanya, what: "the lamp mast from below, up to its giant bulb", cam: (t) => { const u = ez((t - T.makanya) / (T.menara0 - T.makanya)); return { pos: [5.6, 1.6, 9.2], look: [0, 6 + u * 22, 0], fov: 60 }; } },
  { from: T.menara0, what: "close: the giant bulb glowing in its cage, by day", cam: (t) => ({ pos: drift([6.8, 29.6, 7.2], [6.4, 29.8, 6.8], t, T.menara0), look: BULB, fov: 44 }) },
  { from: T.nggak2, what: "wide: the mast over the alun-alun, the town round it", cam: (t) => ({ pos: drift([-24, 18, 30], [-23, 18.4, 29], t, T.nggak2, 2.2), look: [0, 9, 0], fov: 54 }) },
  // the shy one
  { from: T.bayanganku0, what: "the hero looks down at his feet", cam: () => orb([3.0, 0, 9.6], [-0.15, 1], 6.0, 3.4, 1.6) },
  { from: T.disapa, what: "a neighbour's shadow waves at his; his ducks", cam: () => orb([4.1, 0, 9.1], [0.3, 1], 6.8, 3.4, 1.3, 48) },
  { from: T.masuk, what: "low: his shoe, the shadow slides in, gone", cam: () => orb([3.0, 0, 9.6], [-0.5, 1], 5.0, 2.4, 1.4, 44) },
  { from: T.waktu, what: "the class photo on the school steps, every kid with a shadow", cam: (t) => orb([12, 0, -21.4], [0, 1], 9.0 - push(t, T.waktu), 3.0, 1.9, 50) },
  { from: T.cuma1, what: "close: the hero in the photo with no shadow: he seems to float", cam: () => orb([12, 0, -22.6], [0.05, 1], 6.4, 3.0, 2.4, 40) },
  { from: T.bang2, what: "Bang Ucok laughs beside the photographer", cam: () => orb([15.4, 0, -15.6], [0.71, -0.71], 6.0, 3.2, 1.9) },
  { from: T.bayKok, what: "close: Bang Ucok and his shadow laughing", cam: () => orb([15.4, 0, -15.6], [0.71, -0.71], 4.0, 2.9, 2.2, 44) },
  { from: T.tapi, what: "the porch: Bapak and the hero on the bench", cam: (t) => ({ pos: drift([-13.8, 3.2, -16.6], [-13.8, 3.2, -17.2], t, T.tapi), look: [-13.8, 1.8, -22.9], fov: 48 }) },
  { from: T.yang1, what: "close: Bapak: yang pemalu itu jago di gelap", cam: () => orb(PORCH, [0.3, 1], 4.0, 2.3, 1.9, 42) },
  // the contest
  { from: T.tiap, what: "night: the alun-alun lit by the bulb, the crowd before the stage", cam: (t) => orb([0, 0, 6], [0.8, 1], 15.4 - push(t, T.tiap, 1.2), 9.2, 3, 52) },
  { from: T.lomba, what: "the stage and its banner: LOMBA TERIAK BAYANGAN", cam: () => ({ pos: [-3.2, 5.2, 16.6], look: [0, 3.6, 5.0], fov: 46 }) },
  { from: T.bayUcok, what: "Bang Ucok's shadow climbs onto the stage, stretched from his feet", cam: (t) => ({ pos: drift([-8.4, 5.2, 15.6], [-8.0, 5.2, 15.0], t, T.bayUcok), look: [0.4, 1.8, 7.6], fov: 50 }) },
  { from: T.tarik, what: "close over the crowd's heads: the shadow takes a deep breath and swells", cam: () => ({ pos: [1.4, 6.0, 13.6], look: [0.4, 3.6, 6.8], fov: 46 }) },
  { from: T.dan2, what: "it shouts: rings of sound race up the mast, the crowd covers its ears", cam: (t) => ({ pos: drift([7.6, 2.6, 15.6], [7.2, 3.0, 15.0], t, T.dan2), look: [0.4, 6.0, 4.0], fov: 60 }) },
  // the dark
  { from: T.bohlam, what: "close: the giant bulb, rings hitting it", cam: (t) => ({ pos: drift([6.2, 28.6, 6.8], [5.8, 28.8, 6.4], t, T.bohlam), look: BULB, fov: 44 }) },
  { from: T.retak, what: "close: a crack runs across the glass", cam: () => ({ pos: [3.4, 30.8, 4.8], look: BULB, fov: 40 }) },
  { from: T.satu1, what: "the crowd looking up, lit from above, shocked", cam: () => ({ pos: [3.6, 2.2, 5.0], look: [3.0, 3.0, 11.5], fov: 52 }) },
  { from: T.dua, what: "close: the cracks spread, the light flickers", cam: () => ({ pos: [-3.6, 29.6, 5.0], look: BULB, fov: 42 }) },
  { from: T.prang, what: "PRANG: the bulb bursts into glass", cam: () => ({ pos: [6, 26, 10], look: [0, MAST.bulbY - 0.5, 0], fov: 56 }) },
  { from: T.gelap0, what: "dark: only the crowd's faces and the eyes of their shadows", cam: () => ({ pos: [3.4, 6.2, 22.0], look: [0.6, 1.2, 10.8], fov: 50 }) },
  { from: T.dan3, what: "close: the shadows peel off every pair of feet", cam: (t) => ({ pos: drift([-2.6, 4.6, 18.4], [-2.4, 4.8, 17.8], t, T.dan3), look: [-1.2, 0.4, 12.0], fov: 50 }) },
  { from: T.lepas2, what: "the shadows stand up loose and drift away", cam: () => ({ pos: [6.4, 3.8, 20.4], look: [1.0, 1.4, 11.4], fov: 54 }) },
  { from: T.ribuan, what: "wide: shadows wandering the dark alun-alun, eyes everywhere", cam: (t) => ({ pos: drift([-14, 12, 26], [-13, 12.4, 25], t, T.ribuan, 2.4), look: [0, 1, 6], fov: 56 }) },
  { from: T.nabrak, what: "close: two shadows bump into each other", cam: () => ({ pos: [-10.6, 3.2, 17.6], look: [-8.0, 1.4, 11.0], fov: 50 }) },
  { from: T.manggil, what: "shadows calling for their owners, mouths open", cam: () => ({ pos: [9.6, 3.4, 19.6], look: [5.0, 1.6, 11.0], fov: 52 }) },
  { from: T.bayHarjo, what: "Pak Harjo's shadow stuck to the goat's legs", cam: () => ({ pos: [21.6, 2.8, 15.6], look: [GOAT[0] - 0.2, 0.8, GOAT[2]], fov: 46 }) },
  { from: T.kambing, what: "close: the goat looks at its new shadow", cam: () => ({ pos: [23.2, 1.6, 13.6], look: [GOAT[0] - 0.4, 0.6, GOAT[2] + 0.2], fov: 42 }) },
  { from: T.bayRT, what: "Pak RT's shadow holds a meeting with an electricity pole", cam: () => ({ pos: [20.8, 3.0, -0.4], look: [POLES[1][0] - 0.8, 1.6, POLES[1][2]], fov: 46 }) },
  // the shy one comes out
  { from: T.terus, what: "in the dark, from the front: his shoe twitches", cam: () => orb(C.hero!, [0.3, -1], 5.0, 2.8, 1.3, 44) },
  { from: T.bayanganku2, what: "two little eyes peeking from the shoe, the hero to the waist", cam: () => orb(add(C.hero!, [0, 0, 0.35]), [0.7, 1], 5.4, 4.6, 1.0, 46) },
  { from: T.aman, what: "from the stage's side: the hero looks down and smiles", cam: () => ({ pos: add(C.hero!, [1.4, 3.0, -3.6]), look: add(C.hero!, [0, 1.7, 0]), fov: 44 }) },
  { from: T.keluar, what: "the little shadow slides out and stands up", cam: () => orb(add(C.hero!, [0.9, 0, 0.6]), [0.9, 0.6], 5.2, 2.4, 1.2, 44) },
  { from: T.gelap2, what: "close: its eyes glow: it sees in the dark", cam: () => orb(add(C.hero!, [1.2, 0, 0.9]), [0.8, 0.6], 3.4, 2.0, 1.6, 40) },
  { from: T.semuanya, what: "over its head: the lost shadows all over the field", cam: () => ({ pos: [9.6, 2.6, 13.4], look: [-2, 1.0, 1], fov: 56 }) },
  { from: T.diaNggak, what: "it goes to a lost shadow and whispers", cam: (t) => ({ pos: drift([10.4, 3.0, 20.0], [9.8, 3.0, 19.4], t, T.diaNggak), look: [4.0, 0.8, 12.0], fov: 50 }) },
  { from: T.sini0, what: "close: 'sini, kakimu di sini': the lost shadow follows it home", cam: () => ({ pos: [8.6, 2.4, 17.8], look: [5.6, 0.6, 13.0], fov: 46 }) },
  { from: T.satu2, what: "one by one: a line of shadows behind the little one, back to their feet", cam: (t) => ({ pos: drift([-4, 7.4, 22], [-3.4, 7.6, 21.2], t, T.satu2, 2.2), look: [0, 0.8, 11], fov: 54 }) },
  { from: T.pasar, what: "the market: two sellers get their shadows back", cam: () => ({ pos: [-19.4, 3.6, 2.4], look: [-25.4, 1.4, 0.4], fov: 54 }) },
  { from: T.pangkalan, what: "the ojek base: the drivers get theirs", cam: () => ({ pos: [19.0, 3.2, 16.4], look: [22.6, 1.4, 22.2], fov: 50 }) },
  // the light comes back
  { from: T.begitu, what: "from the stage: the last one, Bang Ucok's shadow clicks back to his feet", cam: () => ({ pos: [3.4, 2.6, 5.2], look: [0.8, 1.2, 10.0], fov: 50 }) },
  { from: T.satuKota, what: "the petromaks lit one after another round the crowd", cam: (t) => ({ pos: drift([-8.4, 4.0, 19.2], [-7.8, 4.2, 18.4], t, T.satuKota), look: [0, 2.0, 11.4], fov: 54 }) },
  { from: T.alun, what: "wide: the alun-alun bright as day, everyone cheering", cam: (t) => ({ pos: drift([14.5, 11.5, 27], [13.8, 11.8, 26.2], t, T.alun, 2), look: [0, 2, 9], fov: 54 }) },
  // the end
  { from: T.bapak1, what: "from the stage: Bapak pats the hero's shoulder", cam: () => ({ pos: [8.6, 3.0, 4.8], look: [5.7, 2.0, 10.6], fov: 46 }) },
  { from: T.kan, what: "close: Bapak: kan, yang pemalu jago di gelap", cam: () => ({ pos: [4.4, 2.9, 6.4], look: [5.1, 2.4, 10.9], fov: 42 }) },
  { from: T.besok, what: "morning at the bakery: every shadow hides in its shoe", cam: (t) => ({ pos: drift([-9.6, 3.8, 12.4], [-10.0, 3.8, 13.0], t, T.besok), look: [-15.2, 0.8, 18.6], fov: 52 }) },
  { from: T.ngumpet2, what: "close: shoes with eyes peeking behind the heels", cam: () => orb([-16.6, 0, 17.8], [-1, -0.3], 5.4, 2.2, 0.8, 44) },
  { from: T.cuma2, what: "only his stands up tall", cam: () => ({ pos: [-6.0, 3.8, 12.4], look: [-11.0, 2.4, 19.8], fov: 52 }) },
  { from: T.roti, what: "close: his shadow shouts 'roti anget!', Pak Harjo jumps", cam: () => ({ pos: [-6.2, 3.4, 15.0], look: [-11.0, 2.8, 20.6], fov: 50 }) },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
