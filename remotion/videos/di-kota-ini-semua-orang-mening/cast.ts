/* Di kota ini setiap langkah ninggalin jejak kaki yang menyala, warnanya ikut perasaanmu; punyaku bening: the moments, the blocking, the footprints and the
   shot list, all pure (no React, no three.js), in world studs (a person 3.4 tall, DESIGN.md section 14, B137). The story (profiles/blok-town.md rules 10
   and 13): at night every step leaves a glowing print in the colour of the walker's feeling (Jefri in love: pink hearts to Neng Ayu's door; Dadang angry: red,
   smoking, the grass scorched; Pak Kosim the hansip, calm: blue, in a straight line); the hero's prints are clear, so Rendi laughs and the kids playing
   hide-and-seek get lost on his trail. The power goes out, only the prints glow; "Maling!": everyone panics and their prints turn purple, a sea of purple
   hides the thief's. Only the hero leaves nothing: he sneaks up behind the thief, who turns round; for the first time the hero feels something, annoyance,
   and his prints explode in every colour at once, bright as the sun. The thief, dazzled, trips and Kosim catches him; the hero walks home, clear again.
   Blocking from above (x along the lane, z toward the opening camera):
      the kampung lane |z| < 3.5 along x; houses north (fronts at z -7.5) and south (fronts at z 7.5) except the field south of the lane at x 12..40;
      the pos ronda south at x -9; Neng Ayu's house north at x 30; the electricity pole with its transformer at x 6, z -4.8.
   Every time comes from the voice (words.json) through `T` (B111). */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[];
const pick = (tok: string, n: number) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n]; };
const wa = (tok: string, n = 0) => pick(tok, n).a;
const wb = (tok: string, n = 0) => pick(tok, n).b;

/** the moments of the story, read from the voice */
export const T = {
  // hook
  menyala: wa("menyala."), warnanya: wa("Warnanya"), dan0: wa("dan"), bening: wa("bening."), nggak0: wa("Nggak"), hookEnd: wb("bening."),
  // the town's feelings
  bang: wa("Bang"), pink: wa("pink,"), bentuk: wa("bentuk"), lurus: wa("lurus"), neng: wa("Neng"), satu0: wa("satu"), mang: wa("Mang"), merah: wa("merah,"),
  berasap: wa("berasap,"), sampai0: wa("sampai"), gosong: wa("gosong."),
  // the hansip
  pak: wa("Pak"), hansip: wa("hansip"), tenangnya: wa("tenangnya"), jejaknya2: wa("Jejaknya", 2), lurus1: wa("lurus", 1), tiap: wa("Tiap"), ngikutin0: wa("ngikutin"),
  // the teasing
  kalau: wa("Kalau"), nggak1: wa("Nggak", 1), kucing: wa("Kucing"), bang1: wa("Bang", 1), ketawa: wa("ketawa,"), kamu: wa("kamu"), anak: wa("Anak"), petak: wa("petak"),
  dan1: wa("Dan"), nyasar: wb("nyasar."),
  // the power cut
  malam: wa("Malam"), listrik: wa("listrik"), padam: wa("padam."), gelap: wa("Gelap"), lampu: wa("lampu,"), bulan: wa("bulan."), cuma0: wa("Cuma"), terus: wa("Terus"),
  maling: wa("Maling,"),
  // the panic
  semua0: wa("Semua"), takut: wa("Takut"), ribuan: wa("Ribuan"), satuKota: wa("Satu"), sampai1: wa("sampai", 1),
  // the sneak
  cuma1: wa("Cuma", 1), jadi: wa("Jadi"), pelan: wa("pelan"), nyelip: wa("nyelip"), ngikutin1: wa("Ngikutin"), berdiri: wa("berdiri"), belakang: wa("belakang"),
  // the burst
  dia: wa("Dia"), noleh: wa("noleh."), kaget: wa("Kaget."), danPertama: wa("Dan", 1), kesel: wa("Kesel."), jejakku1: wa("jejakku", 2), meledak: wa("meledak."),
  cMerah: wa("Merah,"), cKuning: wa("kuning,"), cHijau: wa("hijau,"), cBiru: wa("biru."), semua1: wa("Semua", 1), terangnya: wa("Terangnya"), satu1: wa("Satu", 1),
  // the end
  malingnya: wa("Malingnya"), silau: wa("silau,"), kesandung: wa("kesandung,"), ketangkep: wa("ketangkep"), bang2: wa("Bang", 2), melongo: wa("melongo."), kamu2: wa("Kamu"),
  aku: wa("Aku"), aku2: wa("Aku", 1), pulang: wb("pulang."), jejakkuEnd: wa("Jejakku"),
};
export const LOOP_AT = wb("lagi.");
export const TOTAL = LOOP_AT + 0.7;
export const HOLDS = [{ t: T.kesandung + 0.25, dur: 0.12 }, { t: T.meledak, dur: 0.1 }];   // hit-stops: the picture freezes, the voice runs on
export const held = (t: number) => { for (const h of HOLDS) if (t >= h.t && t < h.t + h.dur) return h.t; return t; };

// ---------- helpers ----------
export const cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
const lerp = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ---------- the places ----------
export const LANE_Z = 3.5, HOUSE_Z = 7.5;
export const POS = { x: -9, z: 10 };                    // the pos ronda (its bench at z 9)
export const AYU: V3 = [30, 0, -7.5];                   // Neng Ayu's front (door at x 29, window at x 32)
export const POLE: V3 = [6, 0, -4.8];                   // the electricity pole with the transformer
export const LAMPS: V3[] = [[-36, 0, -4.6], [-18, 0, -4.6], [0, 0, -4.6], [18, 0, -4.6], [36, 0, -4.6], [-27, 0, 4.6], [-9, 0, 4.6], [44, 0, 4.6], [24, 0, 7.4]];
export const FIELD = { x0: 12, x1: 40, z0: 8, z1: 30 };
export const THIEF_STOP: V3 = [6, 0, -1];
export const HERO_STOP: V3 = [4.6, 0, -1];

// ---------- the walkers: legs of polylines at a constant speed; between legs a person stands where the last leg ended ----------
export type Who = "hero" | "jefri" | "dadang" | "kosim" | "rendi" | "maling" | "k1" | "k2" | "k3" | "c1" | "c2" | "c3" | "c4" | "cat";
export const PEOPLE: Who[] = ["jefri", "dadang", "kosim", "rendi", "maling", "k1", "k2", "k3", "c1", "c2", "c3", "c4"];
type Leg = { t0: number; t1: number; pts?: [number, number][]; loop?: { c: [number, number]; rx: number; rz: number; w: number; ph: number }; sneak?: boolean; run?: boolean };
const P = (...p: [number, number][]) => p;
/** a ring for the panic: each runner circles their own spot on the lane, fast */
const ring = (t0: number, t1: number, c: [number, number], rx: number, w: number, ph: number): Leg => ({ t0, t1, loop: { c, rx, rz: 2.4, w, ph }, run: true });
const PANIC = T.semua0;
export const CALM = T.meledak;          // the panic runs from "Semua orang panik" until the burst stops everyone
export const LEGS: Record<Who, Leg[]> = {
  hero: [
    { t0: -1, t1: -0.5, pts: P([-16, 0.6], [-15, 0.6]) },
    { t0: T.dan0 - 0.4, t1: T.nggak0 + 1.6, pts: P([-12, 0.6], [-3, 0.6]) },
    { t0: T.kalau - 0.2, t1: T.kucing + 1.6, pts: P([-7, 0.6], [5, 0.6]) },
    { t0: T.malam, t1: T.malam + 0.2, pts: P([-14, 0.4], [-13.8, 0.4]) },
    { t0: T.cuma1 + 2.2, t1: T.belakang + 0.3, pts: P([-14, 0.4], [-9, -1.6], [-3, 1.2], [1, -1.8], [HERO_STOP[0], HERO_STOP[2]]), sneak: true },
    { t0: T.aku2, t1: LOOP_AT + 0.6, pts: P([HERO_STOP[0], HERO_STOP[2]], [3, 0.4], [-8, 0.4]) },
  ],
  jefri: [
    { t0: T.bang - 0.3, t1: T.neng + 0.8, pts: P([6, 2.2], [20, 1.0], [29, -2.6], [29, -6.8]) },
    ring(PANIC + 0.3, CALM, [-20, 0], 6, 1.7, 0.4),
  ],
  dadang: [
    { t0: T.mang - 0.2, t1: T.gosong + 0.6, pts: P([14, 10], [22, 14], [30, 13], [36, 19]), run: true },
    ring(PANIC + 0.1, CALM, [24, 0], 7, -1.5, 1.6),
  ],
  kosim: [
    { t0: T.tiap - 0.1, t1: T.ngikutin0 + 1.4, pts: P([14, 10], [22, 14], [26, 13.8]) },
    { t0: T.sampai1, t1: T.sampai1 + 0.2, pts: P([12, 1.2], [12.2, 1.2]) },
    { t0: T.silau + 0.6, t1: T.ketangkep + 0.3, pts: P([12, 1.2], [8.4, 0.2]), run: true },
  ],
  rendi: [{ t0: T.malam, t1: T.malam + 0.2, pts: P([1.5, 3.2], [1.6, 3.2]) }, ring(PANIC + 0.5, CALM, [16, 0], 5, 1.9, 2.2),
    { t0: T.silau, t1: T.bang2 - 0.2, pts: P([12, 2.6], [1.0, 2.8]) }],
  maling: [
    { t0: T.maling - 0.2, t1: T.semua0 + 0.2, pts: P([-12, -7.2], [-12, -3], [-4, -1.2]), run: true },
    { t0: T.semua0 + 0.2, t1: T.pelan, pts: P([-4, -1.2], [-14, 1.8], [-22, -1.6], [-10, 2.2], [2, -2.0], [THIEF_STOP[0], THIEF_STOP[2]]), run: true },
  ],
  k1: [{ t0: T.anak - 0.2, t1: T.dan1, pts: P([-10, 1.2], [-4, 1.2]), sneak: true }, { t0: T.dan1, t1: T.nyasar + 0.8, pts: P([-4, 1.2], [-6.5, 6.8]), run: true }],
  k2: [{ t0: T.anak - 0.1, t1: T.dan1, pts: P([-11.4, 0.2], [-5.2, 0.2]), sneak: true }, { t0: T.dan1, t1: T.nyasar + 0.6, pts: P([-5.2, 0.2], [-2, -6.6]), run: true }],
  k3: [{ t0: T.anak, t1: T.dan1, pts: P([-12.6, 1.6], [-6.4, 1.8]), sneak: true }, { t0: T.dan1, t1: T.nyasar + 1, pts: P([-6.4, 1.8], [-11, -2.4], [-13, 2.6]), run: true }],
  c1: [{ t0: 0, t1: T.nggak0, pts: P([-30, 1.6], [-14, 1.6]) }, { t0: T.satu0, t1: T.satu0 + 0.2, pts: P([22, -6.6], [22, -6.4]) },
    { t0: T.malam, t1: T.malam + 0.2, pts: P([-6, -2], [-6.2, -2]) }, ring(PANIC, CALM, [-8, 0], 5, -2.1, 0.9)],
  c2: [{ t0: 0, t1: T.nggak0, pts: P([20, -1.6], [4, -1.6]) }, { t0: T.satu0, t1: T.satu0 + 0.2, pts: P([36, -6.6], [36, -6.4]) },
    { t0: T.malam, t1: T.malam + 0.2, pts: P([3, 2.2], [3.2, 2.2]) }, ring(PANIC + 0.2, CALM, [-2, 0], 5, 2.0, 2.8)],
  c3: [{ t0: 0, t1: T.nggak0 + 1, pts: P([-2, -2.6], [12, -2.6]) }, { t0: T.malam, t1: T.malam + 0.2, pts: P([10, -1.6], [10.2, -1.6]) },
    ring(PANIC + 0.4, CALM, [-30, 0], 6, 1.6, 4.0)],
  c4: [{ t0: 0, t1: T.nggak0 + 1, pts: P([40, 1.2], [26, 1.2]) }, { t0: T.malam, t1: T.malam + 0.2, pts: P([-14, 2], [-14.2, 2]) },
    ring(PANIC + 0.6, CALM, [32, 0], 6, -1.8, 5.1)],
  cat: [{ t0: T.kucing - 0.2, t1: T.kucing + 2.2, pts: P([-3, -2.7], [7, -2.7]), run: true }],
};

const polyAt = (pts: [number, number][], u: number): { p: [number, number]; d: [number, number] } => {
  const L: number[] = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const s = cl(u) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++;
  const k = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), a = pts[i - 1], b = pts[i];
  return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], d: [b[0] - a[0], b[1] - a[1]] };
};
const legAt = (g: Leg, t: number) => {
  if (g.loop) { const { c, rx, rz, w, ph } = g.loop, a = w * (t - g.t0) + ph; return { p: [c[0] + rx * Math.cos(a), c[1] + rz * Math.sin(a)] as [number, number], d: [-rx * Math.sin(a) * w, rz * Math.cos(a) * w] as [number, number] }; }
  return polyAt(g.pts!, (t - g.t0) / (g.t1 - g.t0));
};
export type Place = { p: V3; ry: number; moving: boolean; run: boolean; sneak: boolean };
export const placeOf = (w: Who, t: number): Place => {
  const legs = LEGS[w];
  for (const g of legs) if (t >= g.t0 && t < g.t1) { const { p, d } = legAt(g, t); return { p: [p[0], 0, p[1]], ry: rotTo(d[0], d[1]), moving: true, run: !!g.run, sneak: !!g.sneak }; }
  let last = legs[0], before = true;
  for (const g of legs) if (t >= g.t1) { last = g; before = false; }
  const { p, d } = legAt(last, before ? last.t0 : last.t1 - 1e-3);
  return { p: [p[0], 0, p[1]], ry: rotTo(d[0], d[1]), moving: false, run: false, sneak: false };
};

// ---------- the footprints ----------
export type Shape = "sole" | "heart" | "paw" | "kid";
export const COL = { yellow: "#ffd84a", green: "#4dff88", cyan: "#49e6ff", pink: "#ff5fb8", red: "#ff3b2f", blue: "#3b8bff", orange: "#ff9a2e", purple: "#b45cff", lime: "#c8ff3a", clear: "#ffffff" };
export type Print = { x: number; z: number; ry: number; t: number; col: string; shape: Shape; who: Who | "old" | "sea"; s: number };
/** who leaves what: the colour may change with the moment (the panic turns every new print purple) */
const feel: Record<Who, (t: number) => string> = {
  hero: () => COL.clear, jefri: () => COL.pink, dadang: () => COL.red, kosim: () => COL.blue, rendi: () => COL.yellow, maling: () => COL.purple, k1: () => COL.lime, k2: () => COL.lime, k3: () => COL.lime,
  c1: () => COL.yellow, c2: () => COL.green, c3: () => COL.cyan, c4: () => COL.green, cat: () => COL.orange,
};
const scared = (w: Who, t: number) => (w !== "hero" && w !== "cat" && t >= T.takut - 0.2 && t < CALM ? COL.purple : feel[w](t));
const SHAPE: Partial<Record<Who, Shape>> = { jefri: "heart", cat: "paw", k1: "kid", k2: "kid", k3: "kid" };
const rnd = (i: number) => { const h = Math.sin(i * 127.1 + 311.7) * 43758.5453; return h - Math.floor(h); };
const steps = (w: Who, g: Leg, out: Print[], col?: string) => {
  const stride = w === "cat" ? 0.5 : w.startsWith("k") ? 0.6 : g.run ? 1.2 : 0.9, side = w === "cat" ? 0.12 : w.startsWith("k") ? 0.18 : 0.28;
  let last: [number, number] | null = null, n = 0;
  for (let t = col ? g.t0 : Math.max(g.t0, -1); t < g.t1; t += 1 / 60) {
    const { p, d } = legAt(g, t);
    if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < stride) continue;
    last = p; const len = Math.hypot(d[0], d[1]) || 1, nx = d[1] / len, nz = -d[0] / len, sgn = n++ % 2 ? 1 : -1;
    out.push({ x: p[0] + nx * side * sgn, z: p[1] + nz * side * sgn, ry: Math.atan2(d[0], d[1]), t, col: col ?? scared(w, t), shape: SHAPE[w] ?? "sole", who: col ? "old" : w, s: w === "cat" ? 0.45 : w.startsWith("k") ? 0.7 : 1 });
  }
};
export const PRINTS: Print[] = (() => {
  const out: Print[] = [];
  // the trails already there at frame 0: Kosim's straight blue round, and the evening's walkers
  for (let x = -44; x <= -10; x += 0.9) out.push({ x, z: 2.6 + (Math.round((x + 44) / 0.9) % 2 ? 0.28 : -0.28), ry: Math.PI / 2, t: -2, col: COL.blue, shape: "sole", who: "old", s: 1 });
  const old: [string, [number, number][]][] = [[COL.yellow, [[-40, -1.8], [-20, -2.2], [-14, -6.8]]], [COL.green, [[40, 2.0], [16, 1.8], [12, 6.0]]], [COL.cyan, [[-30, 0.4], [-2, -0.6], [10, -6.8]]],
    [COL.yellow, [[44, -2.2], [26, -2.6]]], [COL.orange, [[-24, 3.2], [-23, 6.8]]]];
  for (const [col, pts] of old) steps("c1", { t0: -14, t1: -2, pts }, out, col);
  for (const w of Object.keys(LEGS) as Who[]) for (const g of LEGS[w]) { if (g.t0 < -0.9 && w === "hero") continue; steps(w, g, out); }
  // the sea of purple: thousands of prints pile up on the lane while the voice says so
  for (let i = 0; i < 1100; i++) {
    const x = -34 + 68 * rnd(i), z = -3.3 + 6.6 * rnd(i + 5000);
    out.push({ x, z, ry: rnd(i + 9000) * Math.PI * 2, t: T.ribuan + (T.satuKota + 1.2 - T.ribuan) * rnd(i + 13000), col: COL.purple, shape: "sole", who: "sea", s: 0.9 + 0.3 * rnd(i + 17000) });
  }
  return out;
})();
/** Dadang's burnt grass: a dark patch under each of his red prints on the field */
export const SCORCH = PRINTS.filter((p) => p.who === "dadang" && p.col === COL.red && p.x > FIELD.x0);

// ---------- the light of the night ----------
/** the lamps go out one after another on "padam", the windows with them */
export const lampOn = (i: number, t: number) => t < T.padam + 0.1 + i * 0.07 || t >= T.ketangkep + 0.4 + i * 0.07;   // the power comes back after the catch: the end matches frame 0 (the loop)
export const moonOn = (t: number) => t < T.bulan + 0.2 || t >= T.ketangkep;
/** the burst: 0 before "meledak", 1 on it, the town bright as day until the walk home, then night again */
export const glare = (t: number) => (t < T.meledak ? 0 : t < T.terangnya ? 0.75 : t < T.satu1 + 1 ? 0.75 + 0.25 * ez((t - T.terangnya) / 0.6) : t < T.aku2 ? 1 - 0.55 * ez((t - T.satu1 - 1) / 2) : 0.45 * (1 - ez((t - T.aku2) / 2.2)));
/** the hero's prints: clear (a faint glass shine) until the burst, every colour after it, clear again by "Jejakku bening lagi" */
export const heroShow = (t: number) => (t < T.meledak ? 0 : t < T.jejakkuEnd - 1.2 ? 1 : 1 - ez((t - (T.jejakkuEnd - 1.2)) / 1.4));
/** the colour waves of the burst: a ring per colour word */
export const WAVES: { t: number; col: string }[] = [{ t: T.meledak, col: "#ffffff" }, { t: T.cMerah, col: "#ff3b2f" }, { t: T.cKuning, col: "#ffd84a" }, { t: T.cHijau, col: "#4dff88" }, { t: T.cBiru, col: "#3b8bff" },
  { t: T.semua1, col: "#ff5fb8" }, { t: T.semua1 + 0.25, col: "#b45cff" }];

// ---------- the shots: a camera at time t, cut hard on its word, about every 2 s (profiles/blok-town.md rule 11) ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const drift = (a: V3, b: V3, t: number, t0: number, d = 2.2) => lerp(a, b, ez((t - t0) / d));
const at = (w: Who, t: number, dy = 0): V3 => add(placeOf(w, t).p, [0, dy, 0]);
const WIDE_A: Cam = { pos: [-2, 9.5, 24], look: [-6, 1.5, -2] }, WIDE_B: Cam = { pos: [-3, 9, 22], look: [-6.5, 1.5, -2] };
const wide = (t: number): Cam => ({ pos: lerp(WIDE_A.pos, WIDE_B.pos, ez(t / 4)), look: lerp(WIDE_A.look, WIDE_B.look, ez(t / 4)), fov: 50 });
const follow = (w: Who, off: V3, dy = 2.2, fov = 46) => (t: number): Cam => { const p = at(w, t); return { pos: add(p, off), look: add(p, [0, dy, 0]), fov }; };
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  // hook
  { from: 0, what: "wide: the kampung lane at night, lamps, glowing trails in many colours, walkers leaving more", cam: wide },
  { from: T.menyala, what: "low along the lane: a foot comes down, its print lights up yellow", cam: (t) => ({ pos: drift([-20.5, 0.9, 4.4], [-19.5, 0.9, 4.2], t, T.menyala), look: [-16, 0.3, 1.6], fov: 44 }) },
  { from: T.warnanya, what: "high over the lane: trails of yellow, green, cyan and blue cross", cam: (t) => ({ pos: drift([-6, 16, 10], [-5, 16.5, 9], t, T.warnanya), look: [-6, 0, -0.5], fov: 54 }) },
  { from: T.dan0, what: "the hero walks toward the camera: behind him nothing glows", cam: (t) => { const p = at("hero", t); return { pos: [p[0] + 6, 2.6, 3.4], look: [p[0] - 1, 1.6, 0.6], fov: 46 }; } },
  { from: T.bening, what: "close at his feet: a clear print, only a glass shine", cam: (t) => { const p = at("hero", t); return { pos: [p[0] + 3.4, 2.4, 4.6], look: [p[0] - 0.6, 1.0, 0.6], fov: 46 }; } },
  { from: T.nggak0, what: "the hero looks down at his clear prints and shrugs", cam: () => ({ pos: [1.6, 3.4, 5.2], look: [-3, 2.3, 0.6], fov: 44 }) },
  // the town's feelings
  { from: T.bang, what: "Bang Jefri walks dreamy, hearts float over him", cam: follow("jefri", [4.5, 2.4, 5.5], 2.4, 46) },
  { from: T.pink, what: "close: pink heart-shaped prints light up one by one", cam: (t) => { const p = at("jefri", t); return { pos: [p[0] - 3, 2.2, p[2] + 2.6], look: [p[0] - 1.4, 0.1, p[2] + 0.2], fov: 44 }; } },
  { from: T.lurus, what: "high: the pink trail runs straight to Neng Ayu's door, she is at the window", cam: (t) => ({ pos: drift([16, 13, 12], [17, 13.5, 11], t, T.lurus), look: [24, 0.6, -3], fov: 52 }) },
  { from: T.satu0, what: "the neighbours at their doors look at the pink trail", cam: () => ({ pos: [29, 4.2, 4.6], look: [28.4, 2.4, -6], fov: 58 }) },
  { from: T.mang, what: "Mang Dadang stomps across the field, ranting, an anger mark on his head", cam: follow("dadang", [-5, 3.2, 6], 2.4, 48) },
  { from: T.merah, what: "close: his red prints smoke", cam: (t) => { const p = at("dadang", t); return { pos: [p[0] - 4, 1.8, p[2] - 2], look: [p[0] - 2, 0.3, p[2] - 0.8], fov: 46 }; } },
  { from: T.sampai0, what: "behind him: a scorched line across the grass", cam: () => ({ pos: [10, 6, 6], look: [26, 0, 16], fov: 52 }) },
  // the hansip
  { from: T.pak, what: "Pak Kosim at the pos ronda, sipping coffee", cam: (t) => ({ pos: drift([-5.8, 3.4, 4.6], [-6.2, 3.4, 5.0], t, T.pak), look: [-9, 2.2, 9.4], fov: 46 }) },
  { from: T.hansip, what: "the pos ronda: the kentongan, the bench, his cap", cam: () => ({ pos: [-12.5, 3.0, 4.8], look: [-9, 2.4, 9.6], fov: 50 }) },
  { from: T.tenangnya, what: "close: his calm sleepy face", cam: () => ({ pos: [-8.4, 2.8, 6.8], look: [-9, 2.6, 9.4], fov: 40 }) },
  { from: T.jejaknya2, what: "low: his blue prints, neat, along the lane", cam: (t) => ({ pos: drift([-8, 0.9, 4.4], [-9, 0.9, 4.4], t, T.jejaknya2), look: [-20, 0.1, 2.6], fov: 46 }) },
  { from: T.lurus1, what: "top-down: the blue line straight as a zebra crossing", cam: () => ({ pos: [-26, 14, 2.7], look: [-26, 0, 2.6], fov: 50 }) },
  { from: T.tiap, what: "Kosim on his round follows the red trail over the field", cam: follow("kosim", [-4, 3, 5], 2.2, 50) },
  { from: T.ngikutin0, what: "the red trail leads him to Dadang", cam: () => ({ pos: [18, 4, 18], look: [32, 2, 17], fov: 48 }) },
  // the teasing
  { from: T.kalau, what: "the hero walks the lane: nothing behind him", cam: follow("hero", [3, 2.4, 6], 1.8, 48) },
  { from: T.nggak1, what: "close at his heels: nothing glows", cam: (t) => { const p = at("hero", t); return { pos: [p[0] - 3, 1.0, 1.8], look: [p[0], 0.2, 0.6], fov: 44 }; } },
  { from: T.kucing, what: "a cat trots past, its little paws glow orange", cam: (t) => { const p = at("cat", t); return { pos: [p[0] + 2.6, 1.0, -0.4], look: [p[0], 0.3, -2.7], fov: 44 }; } },
  { from: T.bang1, what: "over the hero's shoulder: Bang Rendi laughs at him", cam: () => ({ pos: [7.6, 3.6, -2.6], look: [1.5, 2.3, 3.2], fov: 44 }) },
  { from: T.kamu, what: "Rendi points at him, laughing", cam: () => ({ pos: [5.4, 3.0, 4.6], look: [1.5, 2.4, 3.2], fov: 46 }) },
  { from: T.anak, what: "three kids bent over, following the hero's invisible trail", cam: (t) => ({ pos: drift([-1.6, 2.6, 5.6], [-1.0, 2.6, 5.2], t, T.anak), look: [-7, 1.2, 1], fov: 50 }) },
  { from: T.petak, what: "close: a kid squints at the ground, nothing there", cam: (t) => { const p = at("k1", t); return { pos: [p[0] + 4, 2.2, p[2] + 3.4], look: [p[0], 0.8, p[2]], fov: 40 }; } },
  { from: T.dan1, what: "high: the kids lost in three directions, question marks", cam: () => ({ pos: [-4, 12, 12], look: [-5, 0.5, 0.5], fov: 56 }) },
  // the power cut
  { from: T.malam, what: "wide: the lane at night, everyone out", cam: (t) => ({ pos: drift([10, 7, 18], [9, 7.2, 17], t, T.malam), look: [0, 1.8, -1], fov: 52 }) },
  { from: T.listrik, what: "the transformer on the pole sparks and bursts", cam: () => ({ pos: [9.5, 5.5, 3.5], look: [6, 7.6, -4.8], fov: 46 }) },
  { from: T.padam, what: "down the lane: the lamps go out one after another", cam: () => ({ pos: [-40, 4.6, 1], look: [10, 3, -1], fov: 48 }) },
  { from: T.gelap, what: "dark: only the trails glow, faces lit from below", cam: () => ({ pos: [0, 3.2, 8.6], look: [0, 2, 0], fov: 52 }) },
  { from: T.lampu, what: "close: a dead street lamp", cam: () => ({ pos: [1.5, 1.8, -0.5], look: [0, 6.4, -3.0], fov: 50 }) },
  { from: T.bulan, what: "the sky: a cloud slides over the moon", cam: () => ({ pos: [0, 4, 6], look: [-20, 40, -90], fov: 40 }) },
  { from: T.cuma0, what: "aerial: the whole kampung dark, only the trails glow", cam: (t) => ({ pos: drift([8, 34, 30], [6, 35, 27], t, T.cuma0, 2.4), look: [0, 0, 2], fov: 52 }) },
  { from: T.terus, what: "someone shouts, pointing down the lane", cam: () => ({ pos: [-9, 3, 1.5], look: [-6.2, 2.4, -2], fov: 46 }) },
  { from: T.maling, what: "the thief runs out of a door with a sack", cam: (t) => { const p = at("maling", t); return { pos: [p[0] + 5, 2.6, 2.8], look: add(p, [0, 1.8, 0]), fov: 50 }; } },
  // the panic
  { from: T.semua0, what: "everyone runs in panic, after-images", cam: (t) => ({ pos: drift([0, 5.5, 13], [0.5, 5.6, 12], t, T.semua0), look: [-4, 1.6, 0], fov: 56 }) },
  { from: T.takut, what: "close: a running foot lands, its print turns purple", cam: (t) => { const p = at("c2", t); return { pos: [p[0] + 4, 1.6, p[2] + 5], look: [p[0], 0.6, p[2]], fov: 44 }; } },
  { from: T.ribuan, what: "low along the lane: purple prints pile up by the thousand", cam: (t) => ({ pos: drift([-34, 1.6, 3], [-32, 1.8, 2.6], t, T.ribuan), look: [0, 0.4, -0.4], fov: 52 }) },
  { from: T.satuKota, what: "aerial: a sea of purple", cam: (t) => ({ pos: drift([0, 30, 22], [0, 32, 19], t, T.satuKota, 2.4), look: [0, 0, 0], fov: 54 }) },
  { from: T.sampai1, what: "Kosim at the edge, his blue lost in purple, scratching his head", cam: () => ({ pos: [15.6, 3.2, 5.2], look: [12, 2.4, 1.2], fov: 46 }) },
  // the sneak
  { from: T.cuma1, what: "the hero calm in the middle of the panic, no glow at his feet", cam: (t) => ({ pos: drift([-10.6, 3, 5.4], [-11, 3, 5.0], t, T.cuma1), look: [-14, 2, 0.4], fov: 46 }) },
  { from: T.jadi, what: "he tiptoes, low", cam: follow("hero", [2.6, 1.6, 4.2], 1.6, 48) },
  { from: T.nyelip, what: "he slips between the runners", cam: (t) => { const p = at("hero", t); return { pos: [p[0] - 3.5, 3.4, p[2] + 6], look: add(p, [1, 1.8, 0]), fov: 52 }; } },
  { from: T.ngikutin1, what: "close: the thief panting, sweat drops, breath puffs", cam: () => ({ pos: [9.4, 3, 1.6], look: [6, 2.7, -1], fov: 42 }) },
  { from: T.berdiri, what: "side-on: the hero stands right behind the thief", cam: () => ({ pos: [5.4, 2.6, 8.4], look: [5.4, 2.2, -1], fov: 44 }) },
  // the burst
  { from: T.dia, what: "close over the hero's shoulder: the thief turns his head slowly", cam: () => ({ pos: [9.4, 3.4, -2.6], look: [5.6, 3.0, -1], fov: 44 }) },
  { from: T.kaget, what: "crash zoom: the thief's shocked face, focus lines", cam: (t) => { const u = 1 - (1 - cl((t - T.kaget) / 0.25)) ** 3; return { pos: lerp([3.4, 3.3, 2.6], [4.6, 3.15, 1.0], u), look: [6, 3.1, -1], fov: 44 }; } },
  { from: T.danPertama, what: "close on the hero's face: something rising", cam: (t) => ({ pos: drift([6.6, 2.9, 1.0], [6.4, 2.9, 0.7], t, T.danPertama), look: [4.6, 2.8, -1], fov: 40 }) },
  { from: T.kesel, what: "low: the hero, the anger mark, a cel aura flaring", cam: () => ({ pos: [8.4, 1.0, 3.6], look: [4.6, 2.6, -1], fov: 50 }) },
  { from: T.jejakku1, what: "at his feet: the clear prints burst into colour", cam: () => ({ pos: [7.2, 2.2, 3.4], look: [3.6, 0.3, -0.4], fov: 52 }) },
  { from: T.cMerah, what: "high: rings of colour sweep the lane, his whole trail lights up", cam: (t) => ({ pos: drift([12, 16, 16], [11, 17, 15], t, T.cMerah, 3), look: [0, 0, -0.5], fov: 54 }) },
  { from: T.semua1, what: "the hero in a rainbow aura, rays of light", cam: () => ({ pos: [9.6, 3.6, 5.6], look: [4.6, 3.0, -1], fov: 50 }) },
  { from: T.terangnya, what: "far down the lane: a sun stands where he is", cam: () => ({ pos: [-34, 6, 6], look: [4.6, 4, -1], fov: 44 }) },
  { from: T.satu1, what: "aerial: the whole kampung bright as day, every trail in colour", cam: (t) => ({ pos: drift([16, 36, 34], [14, 38, 30], t, T.satu1, 2.4), look: [0, 0, 0], fov: 56 }) },
  // the end
  { from: T.malingnya, what: "the thief dazzled, an arm over his eyes", cam: () => ({ pos: [11.4, 3.0, 4.6], look: [7.0, 2.2, -0.8], fov: 44 }) },
  { from: T.kesandung, what: "side-on: he trips and falls flat, dust", cam: () => ({ pos: [7.6, 3.4, -6.6], look: [8.4, 1.0, -0.6], fov: 46 }) },
  { from: T.ketangkep, what: "Kosim grabs him", cam: () => ({ pos: [11.6, 2.8, 4.6], look: [8.2, 1.6, -0.4], fov: 46 }) },
  { from: T.bang2, what: "Rendi stares, jaw dropped, gloom lines", cam: () => ({ pos: [2.6, 3.0, -2.6], look: [1.0, 2.6, 2.8], fov: 42 }) },
  { from: T.kamu2, what: "Rendi asks the hero, both in frame", cam: () => ({ pos: [10.8, 3.6, 8.5], look: [2.8, 2.2, 0.9], fov: 50 }) },
  { from: T.aku, what: "close: the hero turns away without a word", cam: (t) => { const p = at("hero", t); return { pos: [p[0] - 2.6, 3.0, p[2] + 2.6], look: add(p, [0, 2.6, 0]), fov: 42 }; } },
  { from: T.aku2, what: "the hero walks home down the lane, his colours fading", cam: (t) => ({ pos: drift([-14, 3.4, 4.6], [-14.6, 3.4, 4.4], t, T.aku2), look: add(at("hero", t), [0, 1.6, 0]), fov: 46 }) },
  { from: T.jejakkuEnd, what: "close at his feet: the prints clear again", cam: (t) => { const p = at("hero", t); return { pos: [p[0] + 3.2, 1.6, -2.8], look: [p[0] + 1.2, 0.1, 0.2], fov: 44 }; } },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
