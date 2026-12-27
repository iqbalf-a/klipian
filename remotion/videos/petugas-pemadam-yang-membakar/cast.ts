/* Petugas Pemadam yang Membakar Hutan yang Dijaganya: the cast, the blocking, the two fires and the shot list (pure, no React), on the ricks3 kit.
   A made-up story with one true fact: a backfire. Bang Rangga lights the grass from the road with a drip torch; Pak Tamrin fights the big fire with a tank truck.
   From above (x to the right, z to the camera): the dirt road runs along x, z -0.7 .. 2.9. Before it (z > 2.9) the green pine forest, behind it (z < -0.7) dry grass,
   pines on the slope and the big fire that comes from z -19 to -7.2. Rangga works at x -1.5 .. -6.3, Tamrin at x 2.1 before his truck (x 3.0 .. 9.0).
   Scenes on one clock: the fire (0), Tamrin behind the truck (ke balik), the megaphone (Rangga jadi), the next fire (Di kebakaran). All times come from the voice (words.json) by word. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

const X = WORDS as { w: string; a: number; b: number }[];
/** the index / the start / the end of the n-th time the voice says a word (words.json) */
const ix = (w: string, n = 0) => { const hit = X.map((x, i) => (x.w === w ? i : -1)).filter((i) => i >= 0)[n]; if (hit === undefined) throw new Error(`the voice does not say ${w} (${n})`); return hit; };
export const wa = (w: string, n = 0) => X[ix(w, n)].a, wb = (w: string, n = 0) => X[ix(w, n)].b;
export const LOOP_AT = X[X.length - 1].b, TOTAL = LOOP_AT + 0.7;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const sm = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
export const span = (t: number, a: number, b: number) => c01((t - a) / (b - a));
/** a line through [time, value] knots, smooth between them */
const knots = (l: [number, number][]) => (t: number) => { if (t <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (t < l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * sm(span(t, l[i - 1][0], l[i][0])); return l[l.length - 1][1]; };

/** the story's moments (words of words.json) */
export const T = {
  hutan: wa("hutan"), jaga: wa("jaga."), jagaE: wb("jaga."), besar: wa("Kebakaran"), pak: wa("Pak"), mobil: wa("mobil"), tangkiE: wb("tangki,"), yang: wa("yang", 1), jadi: wa("jadi"), komandan: wa("komandan."),
  tamrin1: wa("Tamrin", 1), melotot: wa("melotot."), kurang: wa('"Apinya'), bang: wa('Bang?"'), bangE: wb('Bang?"'), rangga2: wa("Rangga", 1), netes: wa("meneteskan"), tiap: wa("tiap"), tiga: wa("tiga"), langkahE: wb("langkah."), rumput: wa("Rumput"), nyala: wa("menyala"), deret: wa("berderet."),
  tamrin2: wa("Tamrin", 2), semprot: wa("menyemprot"), airnya: wa("Airnya"), tapi: wa("tapi"), terus: wa("terus"), maju: wa("maju."), sisi: wa("Di"), rayap: wa("merayap"), belakang: wa("Di", 1), pita: wa("pita"), hitam: wa("hitam,"), makin: wa("makin"), lebar: wa("lebar."),
  tamrin3: wa("Tamrin", 3), guncang: wa("mengguncang"), selangE: wb("selangnya."), keluar: wa("Yang"), tetes: wa("setetes."), hemat: wa('"Hemat'), hematE: wb('Pak!"'), lalu: wa("Lalu"), amuk: wa("mengamuk,"), tinggi: wa("tinggi"), pohon: wa("pohon."), tamrin4: wa("Tamrin", 4), lompat: wa("melompat"), balik: wa("ke"), balikE: wb("mobilnya."),
  kecil: wa("Api"), malah: wa("malah", 1), lari: wa("berlari"), sambut: wa("menyambutnya."), dua: wa("Dua"), tabrak: wa("bertabrakan,"), padam: wa("padam."), tamrin5: wa("Tamrin", 5), intip: wa("mengintip."), jalan: wa("Di", 2), hijau: wa("hijau."),
  rahasia: wa("Rahasianya,"), sedot: wa("menyedot"), udara: wa("udara"), jadiC: wa("jadi", 1), tarik: wa("tertarik"), rumputC: wa("Rumput", 1), habis: wa("habis"), tanpa: wa("Tanpa"), bakar: wa("bakar,"), stop: wa("berhenti."),
  rangga6: wa("Rangga", 3), jadiK: wa("komandan.", 1), lagi: wa("Di", 3), tamrin6: wa("Tamrin", 6), datang: wa("datang"), tanpaM: wa("tanpa"), minta: wa('"Bang,'), mintaE: wb('dong!"'), rangga7: wa("Rangga", 4), obor: wa("menyalakan"), oborE: wb("obornya."),
};
/** the loop: from here to the end the picture is the hook's own place in the seconds BEFORE frame 0 (time runs up to 0) */
export const LOOP_IN = T.rangga7 - 0.1;
/** the scenes: Tamrin has jumped behind the truck; the megaphone; the next fire */
export const HIDE = T.balik - 0.1, NEXT = T.lagi - 0.1;
/** the card covers the frame between these times; it opens out of the black field */
export const IRIS = [T.rahasia - 0.42, T.rahasia + 0.05] as const, CUT_END = T.rangga6 - 0.1;
export const inCut = (t: number) => t >= IRIS[0] && t < CUT_END;
/** the world's own time: the next fire is the hook's place some seconds earlier, so it runs into the loop */
export const worldT = (t: number) => t >= NEXT ? t - TOTAL : t;

// ---------- the people (new for this video) ----------
const base = { skin: "#ffffff", face: "ricks", detail: true } as const;
export const RANGGA: Person = { ...base, face: "ricks", role: "tukang", head: "lancip", headAspect: 0.94, eyeSize: 1.12, eyeGap: 1.06, eyeHigh: 0.12, lids: 0.3, mouthW: 1.12, mark: "lesung", brow: "garis", hair: "jabrik", hairColor: "#1c1210", hat: "hardhat", hatColor: "#12a7a0", shirt: "#fff0c9", shirt2: "#12a7a0", garment: "vest", pants: "#3b2f63", shoe: "#d97a2b", build: "slim", rag: "#ff5fa2" };
export const TAMRIN: Person = { ...base, face: "ricks", role: "tukang", head: "lebar", headAspect: 0.9, eyeSize: 1.24, eyeGap: 0.92, eyeHigh: 0.5, lids: 0.04, mouthW: 1.24, stubble: true, brow: "tebal", hair: "cepak", hairColor: "#2d2320", hat: "hardhat", hatColor: "#e8372c", shirt: "#dfe9f5", shirt2: "#e8372c", garment: "vest", pants: "#1f3a6e", shoe: "#15151a", build: "round" };
export const KEPALA: Person = { ...base, face: "ricks", role: "petugas", head: "lonjong", headAspect: 0.9, eyeSize: 0.88, eyeGap: 0.96, eyeHigh: 0.9, lids: 0.24, mouthW: 0.94, mark: "tahi", brow: "lengkung", hair: "belah", hairColor: "#33241c", hat: "cap", hatColor: "#3e5a34", shirt: "#d9c08a", shirt2: "#3e5a34", garment: "service", pants: "#5a4630", shoe: "#23201c", build: "normal", patch: "HUTAN" };
const P = (o: Omit<Person, "skin" | "face">): Person => ({ ...base, ...o }), kru = (o: Partial<Person> & Pick<Person, "head" | "hair" | "hairColor" | "hatColor" | "shirt" | "shirt2" | "pants" | "shoe" | "build">): Person => P({ role: "tukang", garment: "vest", hat: "hardhat", ...o });
type Spot = [number, number];
export const TM: Spot = [2.1, 0.2];
const R0: Spot = [-1.5, 0.15], R1: Spot = [-6.3, 0.15], R2: Spot = [-5.0, 0.15], TM0: Spot = [4.9, 0.2], KP: Spot = [0.45, -0.05];
const CREW: [string, Spot, number, Person][] = [
  ["selang", [3.05, -0.42], 0.47, kru({ head: "bulat", eyeSize: 1.3, eyeGap: 1.14, eyeHigh: -0.3, lids: 0, mouthW: 0.86, mark: "bintik", brow: "pendek", hair: "fringe", hairColor: "#54301c", hatColor: "#f7c52c", shirt: "#f4f0e6", shirt2: "#f7862a", pants: "#4c4f5c", shoe: "#7a4b2c", build: "slim" })],
  ["garu", [-7.0, 1.1], 0.48, kru({ head: "kotak", eyeSize: 0.8, eyeGap: 1.1, eyeHigh: 0.2, lids: 0.3, mouthW: 1.16, brow: "lurus", hair: "short", hairColor: "#16110f", hatColor: "#f7c52c", shirt: "#c9e3b0", shirt2: "#f7862a", pants: "#2f4a44", shoe: "#2a2620", build: "normal" })],
  ["cangkul", [-8.4, 2.3], 0.49, kru({ head: "lonjong", eyeSize: 0.96, eyeGap: 0.84, eyeHigh: 0.66, lids: 0.12, mouthW: 1.02, stubble: true, brow: "kacang", hair: "keriting", hairColor: "#1d1512", hatColor: "#f28c28", shirt: "#f2b8c6", shirt2: "#f7862a", pants: "#3a3150", shoe: "#8c6a48", build: "slim" })],
  ["ember", [-8.3, 0.25], 0.46, kru({ head: "lancip", eyeSize: 1.16, eyeGap: 1.24, eyeHigh: -0.55, lids: 0.18, mouthW: 0.92, brow: "garis", hair: "acak", hairColor: "#3a2015", hatColor: "#ffffff", shirt: "#a8c8f0", shirt2: "#f7862a", pants: "#594432", shoe: "#1b1b20", build: "normal" })],
  ["sekop", [8.4, -0.4], 0.48, kru({ head: "lebar", eyeSize: 1.04, eyeGap: 0.9, eyeHigh: 0.4, lids: 0.34, mouthW: 1.3, mark: "codet", brow: "tebal", hair: "undercut", hairColor: "#241813", hatColor: "#f7c52c", shirt: "#e8d9ff", shirt2: "#f7862a", pants: "#5b2f36", shoe: "#cbbfa6", build: "round" })],
  ["menara", [-7.1, 3.35], 0.46, P({ role: "petugas", garment: "service", head: "kotak", headAspect: 0.86, eyeSize: 1.2, eyeGap: 1.0, eyeHigh: -0.1, lids: 0.08, mouthW: 1.06, brow: "lurus", hair: "sapuan", hairColor: "#120e0c", shirt: "#8fb98a", shirt2: "#2f5a3a", pants: "#36402c", shoe: "#4c3422", build: "slim", badge: true })],
];

// ---------- the two fires, shared with world.tsx ----------
const wob = (t: number, k: number) => Math.sin(t * k);
const fbm = (x: number) => 0.55 * Math.sin(x * 1.3 + 0.7) + 0.3 * Math.sin(x * 2.9 + 2) + 0.15 * Math.sin(x * 6.1 + 4);
export const EDGE = -0.95, MEET = -7.2;
/** where the torch drips: one at the hook, then one every three steps */
export const DRIPS: { x: number; t: number }[] = [{ x: -2.22, t: -0.45 }, ...[-3.4, -4.6, -5.8, -7.0].map((x) => ({ x, t: T.rangga2 - 0.05 + (-2.22 - x) / 1.05 }))];
/** when the grass beside the road catches at x: near a drip at once; before Tamrin only when the crew closes the line */
export const catchAt = (x: number) => {
  const near = Math.min(...DRIPS.map((d) => d.t + 0.15 + Math.abs(x - d.x) / (d.t < 0 ? 0.55 : 0.75)));
  return x > 0 ? T.hemat + 0.5 + x / 2.6 : x < -7.4 ? Math.max(near, T.tamrin2 + (-7.4 - x) / 1.1) : x > -1.2 ? Math.max(near, T.rumput + (x + 1.2) / 1.2) : near;
};
const deep = knots([[-0.4, 0], [3, 0.12], [T.rumput, 0.3], [T.sisi, 0.7], [T.belakang, 1.15], [T.makin, 1.7], [T.lebar + 0.6, 2.8], [T.lalu, 3.2], [T.kecil + 0.4, 3.6], [T.lari - 0.1, 4.2], [T.tabrak, -MEET + EDGE]]);
/** the small fire's line at x: it starts at the road and eats away from it; behind it only black */
export const smallZ = (x: number, t: number) => { const k = sm(span(t, catchAt(x), catchAt(x) + 3)); return EDGE - deep(t) * k - 0.22 * fbm(x) * Math.min(1, deep(t)) * k * (1 - 0.7 * sm(span(t, T.lari, T.tabrak))); };
const front = knots([[0, -19], [T.pak, -17.6], [T.tamrin2, -15.4], [T.maju + 0.6, -12.4], [T.lalu, -11.8], [T.pohon, -10.4], [T.lari, -9.6], [T.tabrak, MEET]]);
export const bigZ = (x: number, t: number) => front(t) + 0.7 * fbm(x * 0.6 + 9) * (1 - 0.8 * sm(span(t, T.lari, T.tabrak)));
const out = (t: number) => 1 - sm(span(t, T.tabrak + 0.55, T.padam + 0.45));
const bigK = knots([[0, 3.2], [T.besar + 1, 4.2], [T.tamrin2, 3], [T.tapi, 3.2], [T.maju + 0.4, 4.6], [T.lalu, 4.2], [T.tinggi + 0.2, 9.5], [T.tamrin4, 8.4], [T.lari, 6.2], [T.tabrak - 0.1, 5.6], [T.tabrak + 0.25, 8.6]]);
export const bigH = (t: number) => bigK(t) * out(t);
const smallK = knots([[-0.45, 0.05], [0.15, 0.4], [T.hutan, 1.2], [T.besar, 0.85], [T.tiap, 0.6], [T.nyala, 1.15], [T.sisi, 0.6], [T.kecil, 0.65], [T.lari, 1.5], [T.tabrak - 0.1, 2.6]]);
export const smallH = (x: number, t: number) => smallK(t) * sm(span(t, catchAt(x), catchAt(x) + 0.7)) * out(t);

// ---------- the things in hands and the truck ----------
/** the drip torch hangs in Rangga's hand on the screen's left; its spout points down to the grass behind him */
export const torchAt = (t: number): Pt => { const [x, , z] = [cast.place("rangga", t)[0], 0, cast.place("rangga", t)[1]], lift = t >= LOOP_IN || t < 0 ? sm(span(t < 0 ? t : t - TOTAL, -2.2, -1.5)) * (1 - sm(span(t < 0 ? t : t - TOTAL, -1.0, -0.55))) : 0; return [x - 0.4, 0.74 + 0.02 * wob(t, 3) + 0.12 * lift, z - 0.02]; };
/** the wick burns */
export const lit = (t: number) => { const u = worldT(t); return u > T.obor - TOTAL + 0.12 && !(t >= CUT_END && t < NEXT); };
/** the truck's middle: it rolls in behind Tamrin and stops */
export const truckX = (t: number) => t >= NEXT || t < 0 ? 40 : 6.0 + 5.4 * (1 - sm(span(t, T.besar - 0.4, T.tangkiE + 0.1)));
/** the nozzle beside Tamrin's chest and the way it points */
export const nozzleAt = (t: number): Pt => { const s = t > T.guncang - 0.1 && t < T.selangE + 0.15 ? 1 : 0, peer = sm(span(t, T.keluar - 0.1, T.keluar + 0.35)); return [TM[0] - 0.42 + 0.05 * s * wob(t, 31), 0.98 + 0.09 * s * wob(t, 24) + 0.08 * peer, TM[1] + 0.05 + 0.12 * peer]; };
export const holding = (t: number) => t > T.tamrin2 - 0.7 && t < T.lompat - 0.05;
/** the water: 1 full, 0 none */
export const jet = (t: number) => sm(span(t, T.semprot - 0.25, T.semprot + 0.15)) * (1 - sm(span(t, T.sisi - 0.3, T.sisi + 0.6)));
/** the megaphone of the commander: in the head's hand, and at last in Rangga's */
export const TOA = (t: number): Pt | null => { if (t >= NEXT || t < T.yang - 0.8) return null; if (t >= CUT_END) { const u = sm(span(t, T.jadiK - 0.45, T.jadiK)); return [0.2 - 0.3 * u, 0.82 + 0.04 * u, 0.86]; } const up = sm(span(t, T.jadi - 0.1, T.komandan)) * (1 - sm(span(t, T.tamrin1 + 0.4, T.tamrin1 + 1))); return [KP[0] + 0.4 + 0.08 * up, 0.72 + 0.34 * up, KP[1] + 0.12]; };

/** deer that run for the green side: two in each aerial and in the look back at the forest */
const RUNS: [number, number, number, number][] = [[T.besar - 0.1, T.pak - 0.1, 1.2, 3.9], [T.makin - 0.1, T.tamrin3 - 0.1, -1.5, 3.6], [T.dua - 0.1, T.tamrin5 - 0.1, 0.6, 3.4], [T.jalan - 0.1, T.rahasia + 0.06, -0.4, 6.2]];   // from, to, x, z at the start
const deer = (dx: number, dz: number) => (t: number): [number, number] => { const r = RUNS.find(([a, b]) => t >= a && t < b); return r ? [r[2] + dx - 1.5 * (t - r[0]), r[3] + dz + 0.25 * (t - r[0])] : [-60, 40]; };
export const MOVERS = [{ id: "rusa besar", at: deer(0, 0) }, { id: "rusa kecil", at: deer(1.6, 0.6) }];
/** B140 b: ground covered by the story's own things: the tall grass and the fire behind the road, the pines before it */
export const FILLED = [{ x: [-90, 90] as Spot, z: [-120, -0.7] as Spot }, { x: [-90, 90] as Spot, z: [3.1, 90] as Spot }, { x: [-90, -14] as Spot, z: [-0.7, 3.1] as Spot }];

// ---------- the acting ----------
const say = (i: number, j: number, seed: number): Beat[] => [{ t: X[i].a - 0.05, talk: X.slice(i, j + 1).map((w) => [w.a, Math.max(w.b, w.a + 0.16), w.w.replace(/["?!.,]/g, "")] as [number, number, string]), accents: X.slice(i, j + 1).filter((_, k) => k % 2 === 1).map((w) => w.a), seed }];
const op = (t: number, until: number, grip: (t: number) => Pt, gripL?: (t: number) => Pt, lean = 3): Beat => ({ t, dur: until - t, operate: { grip, gripL, lean: () => lean, height: () => 1.04, stance: 0.3 } });
const pace = (a: Spot, b: Spot, v: number, t0: number, until: number, stop = 1): Beat[] => { const o: Beat[] = [], dur = Math.hypot(b[0] - a[0], b[1] - a[1]) / v; let t = t0, to = b; while (t < until) { o.push({ t, walk: to, dur }); t += dur + stop; to = to === b ? a : b; } return o; };
const route = (from: Spot, pts: Spot[], v: number, t0: number): Beat[] => { let t = t0, p = from; return pts.map((q) => { const dur = Math.hypot(q[0] - p[0], q[1] - p[1]) / v, b: Beat = { t, walk: q, dur }; t += dur; p = q; return b; }); };
const box = (id: string, x0: number, x1: number, z0: number, z1: number, t?: [number, number]): Solid => ({ id, x: [x0, x1], z: [z0, z1], t });
export const SOLIDS: Solid[] = [box("the tank truck", 3.0, 8.95, 0.75, 2.6, [T.tangkiE + 0.1, NEXT]), box("the board", -0.68, -0.52, -0.62, -0.46), box("the tower", -10.2, -7.8, 3.9, 6.2)];
const beside = (who: string, dx: number, y: number, dz = 0) => (t: number): Pt => { const [x, z] = cast.place(who, t); return [x + dx, y, z + dz]; };
const R_FREE = beside("rangga", 0.27, 0.62, 0.02), TORCH = (t: number): Pt => { const [x, y, z] = torchAt(t); return [x, y + 0.06, z]; };
const HOSE = (t: number): Pt => { const [, y, z] = nozzleAt(t); return [TM[0] + 0.2, y - 0.16, z + 0.12]; };
const crew: Record<string, Beat[]> = {
  selang: [{ t: -5, attend: "tamrin", amt: 0.7 }, { t: T.pak, face: "proud", dur: 1.6 }, { t: T.bang, face: "laugh", dur: 1.5 }, { t: T.terus, face: "worried", dur: 1.4 }, { t: T.tamrin3, face: "doubt", dur: 1.6 }, { t: T.hemat, face: "laugh", dur: 1.8 }, { t: T.amuk, face: "panic", dur: 3.5 }, { t: T.tabrak, face: "surprise", dur: 1.6 }, { t: T.padam + 0.3, face: "laugh", dur: 1.6 }],
  garu: [...route([-7.0, 1.1], [[-3.6, 1.1]], 0.9, 0.9), ...route([-3.6, 1.1], [[-10.6, 1.1]], 1.05, T.pak + 0.3), ...route([-10.6, 1.1], [[-7.4, 1.1]], 1.0, T.tapi), ...route([-7.4, 1.1], [[-5.0, 1.1], [-7.2, 1.1]], 0.85, T.makin - 0.2), { t: T.lalu, face: "panic", dur: 3 }, ...route([-7.2, 1.1], [[-6.15, 0.75]], 1.0, T.pohon), { t: T.kecil, attend: [-4, 1, -6], amt: 0.8 }, { t: T.malah, face: "surprise", dur: 2 }, ...route([-6.15, 0.75], [[-3.9, 1.25]], 0.8, T.dua - 0.2), { t: T.padam, face: "laugh", dur: 1.8 }],
  cangkul: [...route([-8.4, 2.3], [[-4.6, 2.3]], 0.95, 0.7), ...route([-4.6, 2.3], [[-11.2, 2.3]], 1.05, T.pak + 0.5), ...route([-11.2, 2.3], [[-7.6, 2.3]], 1.0, T.tapi), ...route([-7.6, 2.3], [[-5.0, 2.3], [-7.4, 2.3]], 0.9, T.makin - 0.3), ...route([-7.4, 2.3], [[-1.8, 2.3]], 0.95, T.dua - 1.9), { t: T.jalan + 0.2, face: "laugh", dur: 2 }], sekop: pace([8.4, -0.4], [4.2, -0.4], 0.95, 0.4, TOTAL, 0.4),
  ember: [{ t: -5, attend: "rangga", amt: 0.7 }, { t: T.rumput, face: "surprise", dur: 1.6 }, { t: T.sisi, face: "doubt", dur: 2 }, { t: T.hemat, face: "laugh", dur: 1.6 }, { t: T.amuk, face: "panic", dur: 2 }, ...route([-8.3, 0.25], [[-7.0, 0.25]], 0.7, T.makin - 0.2), ...route([-7.0, 0.25], [[-6.2, 1.55], [-4.2, 1.55], [-3.15, 0.3]], 1.05, T.lalu + 0.2), { t: T.kecil, attend: [-4, 1, -6], amt: 0.8 }, { t: T.lari, face: "surprise", dur: 1.4 }, ...route([-3.15, 0.3], [[-1.0, 0.7]], 0.9, T.dua - 0.2), { t: T.jalan + 0.3, face: "laugh", dur: 2 }],
  menara: [{ t: -5, attend: [0, 2, -14], amt: 0.7 }, { t: T.amuk, face: "panic", dur: 2 }, { t: T.padam, face: "laugh", dur: 2 }],
  kepala: [{ t: -5, attend: [0, 1, -12], amt: 0.6 }, { t: T.pak, attend: "tamrin", amt: 0.7 }, op(T.yang - 0.8, T.tamrin1 + 1.2, (t) => TOA(t) ?? [KP[0] + 0.4, 0.72, 0.1], beside("kepala", -0.27, 0.62), -3), { t: T.yang, face: "proud", dur: 2 }, { t: T.kurang, attend: "tamrin", amt: 0.7 }, { t: T.bang, face: "doubt", dur: 1.6 }, { t: T.rumput, face: "surprise", dur: 1.6 }, { t: T.airnya, face: "smug", dur: 1.2 }, { t: T.terus - 0.1, face: "worried", dur: 1.6 }, { t: T.hemat, face: "doubt", dur: 1.6 }, { t: T.amuk - 0.1, face: "panic", dur: 3.2 }, { t: T.lari, face: "surprise", dur: 1.6 }, { t: T.tabrak, face: "panic", dur: 1.4 }, { t: T.padam + 0.2, face: "laugh", dur: 1.6 }, { t: T.jalan, face: "proud", dur: 2.4 }],
};
const rangga: Beat[] = [
  { t: -5, attend: [-2.3, 0.5, -1], amt: 0.9 }, op(-5, T.hemat - 0.5, R_FREE, TORCH, -4), { t: -2.7, face: "smug", dur: 1.1 }, { t: -1.5, face: "focus", dur: 1.4 }, { t: 0.15, face: "smug", dur: 1.4 }, { t: 1.7, face: "proud", dur: 1.6 },
  { t: T.pak, attend: "tamrin", amt: 0.8 }, { t: T.pak + 0.4, face: "doubt", dur: 1.6 }, { t: T.yang, face: "smug", dur: 1.8 }, { t: T.kurang + 0.3, face: "doubt", dur: 1.0 }, { t: T.bang + 0.1, face: "smug", dur: 1.2 },
  { t: T.rangga2 - 0.1, walk: R1, dur: 4.6 }, { t: T.rangga2 - 0.05, attend: [-6, 0.3, -1], amt: 0.7 }, { t: T.rangga2 + 0.1, face: "focus", dur: 2.6 }, { t: T.rumput + 0.5, face: "proud", dur: 2 }, { t: T.tamrin2 + 0.6, walk: R2, dur: 1.3 }, { t: T.sisi - 0.5, attend: [-4.2, 0.3, -2], amt: 0.9 }, { t: T.sisi + 0.1, face: "smug", dur: 1.6 }, { t: T.rayap + 0.2, face: "proud", dur: 1.6 },
  { t: T.keluar - 0.2, attend: "tamrin", amt: 0.8 }, { t: T.tetes + 0.1, face: "laugh", dur: 0.8 }, ...say(ix('"Hemat'), ix('Pak!"'), 13), { t: T.hemat - 0.02, face: "smug", dur: 1.5 }, { t: T.hemat - 0.1, point: [1.7, 1.1, 0.4], dur: 1.6, hand: "r", lean: 8, dip: 0.02 }, { t: T.hematE + 0.05, face: "laugh", dur: 1.0 },
  { t: T.lalu + 0.3, attend: [-3, 3, -11], amt: 0.8 }, { t: T.amuk, face: "surprise", dur: 1.4 }, { t: T.pohon, face: "worried", dur: 1.4 }, { t: T.kecil - 0.4, stance: "hip" }, { t: T.kecil - 0.1, face: "focus", dur: 1.0 }, { t: T.malah - 0.1, face: "smug", dur: 1.4 }, { t: T.malah, point: [-3.2, 0.9, -6], dur: 1.5, hand: "r", lean: 9 }, { t: T.dua, face: "worried", dur: 0.6 }, { t: T.tabrak, face: "surprise", dur: 1.2 }, { t: T.padam, face: "laugh", dur: 1.4 }, { t: T.padam + 0.1, hop: 0.16, dur: 0.8, laugh: true },
  ...route(R2, [[-3.1, 0.4]], 1.05, T.padam + 1.2), { t: T.jalan, face: "proud", dur: 3 },
];
const tamrin: Beat[] = [
  { t: -5, attend: [0, 1, -8], amt: 0.5 }, { t: T.besar - 0.1, walk: TM, dur: 2.72 }, { t: T.besar, face: "proud", dur: 2.6 }, { t: T.tangkiE - 0.1, attend: "rangga", amt: 0.8 }, { t: T.tangkiE, stance: "hip" }, { t: T.yang - 0.2, face: "smug", dur: 1.5 }, { t: T.komandan - 0.3, face: "proud", dur: 1.1 },
  { t: T.tamrin1, attend: [-2, 0.6, -0.6], amt: 0.9 }, { t: T.tamrin1 + 0.05, face: "doubt", dur: 0.6 }, { t: T.melotot - 0.15, face: "surprise", dur: 0.75 }, ...say(ix('"Apinya'), ix('Bang?"'), 7), { t: T.kurang - 0.05, face: "smug", dur: 1.6 }, { t: T.kurang, point: [-2.0, 0.7, -0.8], dur: 1.8, hand: "l", lean: 10, dip: 0.02 }, { t: T.bangE - 0.05, face: "laugh", dur: 1.6 }, { t: T.bangE, hop: 0.13, dur: 0.8, laugh: true },
  { t: T.rumput, face: "doubt", dur: 1.6 }, op(T.tamrin2 - 0.7, T.lompat - 0.05, HOSE, nozzleAt, 5), { t: T.tamrin2 - 0.6, attend: [0.6, 2.5, -10], amt: 0.8 }, { t: T.tamrin2, face: "focus", dur: 1.4 }, { t: T.airnya, face: "proud", dur: 0.95 }, { t: T.tapi, face: "doubt", dur: 0.6 }, { t: T.terus - 0.05, face: "panic", dur: 1.6 },
  { t: T.tamrin3 - 0.4, attend: [1.7, 1.0, 0.4], amt: 0.9 }, { t: T.tamrin3 - 0.1, face: "worried", dur: 0.85 }, { t: T.guncang - 0.05, face: "angry", dur: 1.0 }, { t: T.keluar - 0.05, face: "doubt", dur: 1.2 }, { t: T.tetes, face: "regret", dur: 0.9 }, { t: T.hemat, attend: "rangga", amt: 0.8 }, { t: T.hemat, face: "sheepish", dur: 2.1 },
  { t: T.lalu + 0.2, attend: [0.8, 5, -10], amt: 0.9 }, { t: T.amuk - 0.1, face: "surprise", dur: 1.5 }, { t: T.pohon - 0.2, face: "panic", dur: 2.4 }, { t: T.lompat, hop: 0.45, dur: 0.75, laugh: false },
];
/** behind the truck: he lands, ducks, and later looks round its nose */
const TB: Spot = [4.6, 3.25], TP: Spot = [3.12, 3.15];
const hiding: Beat[] = [{ t: HIDE - 0.5, attend: [4, 3, -8], amt: 0.7 }, { t: HIDE - 0.42, hop: 0.55, dur: 0.72, laugh: false }, { t: HIDE - 0.2, face: "panic", dur: 1.4 }, { t: T.balik + 0.32, body: "crouch", dur: T.padam + 0.4 - T.balik - 0.32 }, { t: T.kecil, face: "worried", dur: 3 }, { t: T.padam + 0.42, walk: TP, dur: 1.4 }, { t: T.tamrin5 - 0.5, attend: [0.5, 1, -7], amt: 0.9 }, { t: T.tamrin5 - 0.1, face: "worried", dur: 0.65 }, { t: T.intip, face: "surprise", dur: 1.6 }];
/** the megaphone changes hands before the black field */
const won: Record<string, Beat[]> = {
  rangga: [{ t: 0, attend: "kepala", amt: 0.8 }, op(CUT_END - 1, NEXT + 0.5, (t) => { const p = TOA(t) ?? [0.2, 1, 0.86]; return [Math.min(p[0], 0.02), p[1] - 0.02, p[2]]; }, beside("rangga", -0.27, 0.62)), { t: CUT_END - 0.1, face: "surprise", dur: 0.95 }, { t: T.jadiK - 0.05, face: "proud", dur: 1.6 }],
  kepala: [{ t: 0, attend: "rangga", amt: 0.8 }, op(CUT_END - 1, T.jadiK + 0.1, beside("kepala", 0.27, 0.62), (t) => { const p = TOA(t) ?? [0.2, 1, 0.86]; return [Math.max(p[0], 0.2), p[1] - 0.04, p[2]]; }, -4), { t: CUT_END, face: "proud", dur: 1.2 }, { t: T.jadiK + 0.15, stance: "hip" }, { t: T.jadiK + 0.1, face: "laugh", dur: 1.2 }],
  tamrin: [{ t: 0, attend: "rangga", amt: 0.8 }, { t: CUT_END - 0.2, face: "regret", dur: 1.4 }, { t: T.jadiK, face: "sheepish", dur: 1.6 }],
  selang: [{ t: 0, attend: "rangga", amt: 0.7 }, { t: T.jadiK - 0.2, face: "laugh", dur: 1.6 }, { t: T.jadiK - 0.2, hop: 0.16, dur: 0.8, laugh: true }], ember: [{ t: 0, attend: "rangga", amt: 0.7 }, { t: T.jadiK - 0.05, face: "laugh", dur: 1.6 }, { t: T.jadiK, hop: 0.18, dur: 0.85, laugh: true }], garu: pace([-8, 1.0], [-5, 1.0], 0.9, CUT_END - 1, NEXT), cangkul: pace([-9, 2.4], [-6, 2.4], 0.9, CUT_END - 1, NEXT),
};
/** the next fire: Tamrin comes on foot, his hands empty */
const TN0: Spot = [4.0, 0.3], TN: Spot = [0.75, 0.3];
const next: Record<string, Beat[]> = {
  rangga: [{ t: 0, attend: [-3, 2, -14], amt: 0.6 }, op(NEXT - 1, TOTAL + 1, R_FREE, TORCH, -4), { t: NEXT, face: "focus", dur: 1.3 }, { t: T.tamrin6, attend: "tamrin", amt: 0.8 }, { t: T.datang, face: "doubt", dur: 1.5 }, { t: T.minta + 0.3, face: "smug", dur: 2 }],
  tamrin: [{ t: NEXT - 0.4, walk: TN, dur: 3.5 }, { t: 0, attend: "rangga", amt: 0.8 }, { t: T.tamrin6 - 0.3, face: "sheepish", dur: 1.7 }, ...say(ix('"Bang,'), ix('dong!"'), 17), { t: T.minta - 0.1, face: "worried", dur: 1.2 }, { t: T.minta + 1.1, face: "sheepish", dur: 1.2 }, { t: T.minta + 0.05, point: [-1.9, 0.75, 0.1], dur: 1.4, hand: "l", lean: 9 }],
  kepala: [{ t: 0, attend: [-3, 2, -14], amt: 0.6 }, { t: 0, stance: "hip" }, { t: T.tamrin6, attend: "tamrin", amt: 0.7 }, { t: T.tanpaM, face: "doubt", dur: 1.8 }], selang: [{ t: 0, attend: [-3, 2, -14], amt: 0.6 }, { t: NEXT, face: "worried", dur: 1.6 }], garu: pace([-6.6, 1.2], [-3.6, 1.2], 0.9, NEXT - 1.5, TOTAL, 6), cangkul: pace([-9, 2.4], [-7, 2.4], 0.9, NEXT - 1, TOTAL), menara: crew.menara,
};
const SEEDS: Record<string, number> = { rangga: 37, tamrin: 71, kepala: 58, selang: 24, garu: 93, cangkul: 112, ember: 129, sekop: 146, menara: 163 };
const WHO: Record<string, Omit<Member, "at" | "name">> = { rangga: { person: RANGGA, W: 0.49, tempo: 0.98 }, tamrin: { person: TAMRIN, W: 0.53, tempo: 0.88 }, kepala: { person: KEPALA, W: 0.49, tempo: 1.08 }, ...Object.fromEntries(CREW.map(([n, , W, person]) => [n, { person, W }])) };
const play = (tracks: Record<string, Beat[]>, places: Record<string, Spot>) => { const members: Member[] = Object.entries(places).map(([name, at]) => ({ name, at, ...WHO[name], seed: SEEDS[name], lively: true, loose: true })); return makeCast(members, tracks, SOLIDS); };
const POSTS = Object.fromEntries(CREW.map(([n, p]) => [n, p]));
const SCENES: [number, ReturnType<typeof makeCast>][] = [
  [-Infinity, play({ ...crew, rangga, tamrin }, { rangga: R0, tamrin: TM0, kepala: KP, ...POSTS })], [HIDE, play({ ...crew, rangga, tamrin: hiding }, { rangga: R0, tamrin: TB, kepala: KP, ...POSTS })],
  [CUT_END, play(won, { rangga: [-0.44, 0.8], kepala: [0.56, 0.8], tamrin: [1.72, 0.25], selang: [2.5, -0.3], ember: [-1.75, 0.2], garu: [-8, 1.0], cangkul: [-9, 2.4] })],
  [NEXT, play(next, { rangga: R0, tamrin: TN0, kepala: [-3.1, 0.0], selang: [-3.9, 0.35], garu: [-6.6, 1.2], cangkul: [-9, 2.4], menara: [-7.1, 3.35] })],
];
const now = (t: number) => SCENES.filter(([a]) => t >= a).pop()![1];
/** one cast for the whole clock: each scene has its own people and places */
export const cast: ReturnType<typeof makeCast> = { members: SCENES[0][1].members, place: (n, t) => now(t).place(n, t), actors: (t, c) => now(t).actors(t, c) };

/** the board he works beside (B153: whole in the frame or out of it) */
export const BOARD = { at: [-0.6, 1.42, -0.5] as Pt, w: 0.62, h: 0.4 };
export const SIGNS = [{ id: "JAGA HUTAN", corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [BOARD.at[0] + (a * BOARD.w) / 2, BOARD.at[1] + (b * BOARD.h) / 2, BOARD.at[2]]) as [number, number, number][] }];

// ---------- the camera (one stop per thing the voice names) ----------
const cam = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov = 40): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz), fov });
export const HOOK_CAM = cam(-1.1, 1.5, 6.1, -1.38, 1.05, 0.1);
/** B189, B204: in one place the camera glides to the next thing named and stays at least 0.8 s; it cuts to the aerials, the steep inserts, the other man and the other side of the road */
export const shots: Shot[] = [
  { from: 0, target: "Bang Rangga membakar", size: "medium", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.03), ease: "in" },
  { from: T.hutan - 0.08, glide: 0.65, target: "hutan yang harus ia jaga (the board, the flames, his proud face)", size: "close", a: cam(-0.85, 1.35, 5.15, -1.12, 1.12, 0.0), b: cam(-0.87, 1.34, 5.02, -1.12, 1.12, 0.0), ease: "lin" },
  { from: T.besar - 0.1, target: "Kebakaran besar sedang naik (aerial along the road)", size: "aerial", a: cam(7.4, 11.0, 12.6, -1.6, 0.3, -2.6, 60), b: cam(7.0, 10.6, 12.0, -1.6, 0.3, -2.6, 60), ease: "lin" },
  { from: T.pak - 0.1, target: "Pak Tamrin membawa mobil tangki (low, the truck behind him)", size: "medium", a: cam(0.2, 0.45, 5.6, 3.5, 1.35, 0.8, 46), b: cam(-0.5, 0.48, 5.6, 2.75, 1.3, 0.8, 46), ease: "io" },
  { from: T.yang - 0.1, target: "yang menang (both rivals and the head of the post)", size: "wide", a: cam(0.35, 1.7, 9.4, 0.35, 0.95, 0.1, 44), b: cam(0.35, 1.68, 9.3, 0.35, 0.95, 0.1, 44), ease: "lin" },
  { from: T.komandan - 0.4, glide: 0.4, target: "komandan (the megaphone)", size: "medium", a: cam(1.1, 1.4, 5.3, 0.98, 1.15, 0.0), b: cam(1.08, 1.4, 5.15, 0.98, 1.15, 0.0), ease: "lin" },
  { from: T.tamrin1, glide: 0.4, target: "Tamrin melotot", size: "close", a: cam(1.75, 1.25, 4.3, 2.02, 1.12, 0.2), b: cam(1.78, 1.24, 4.2, 2.02, 1.12, 0.2), ease: "lin" },
  { from: T.kurang - 0.12, glide: 0.55, target: "Apinya kurang banyak, Bang? (he points across at the little fire)", size: "medium", a: cam(0.9, 1.4, 6.6, 1.55, 1.0, 0.1), b: cam(0.75, 1.4, 6.5, 1.5, 1.0, 0.1), ease: "io" },
  { from: T.rangga2 - 0.08, glide: 0.75, target: "Rangga menyusuri jalan tanah (the camera goes along)", size: "medium", a: cam(-1.7, 0.8, 6.0, -2.4, 0.95, 0.0), b: cam(-3.6, 0.8, 6.0, -4.25, 0.95, 0.0), ease: "lin" },
  { from: T.tiap - 0.1, target: "tiap tiga langkah (steep insert: the burning drops)", size: "insert", a: cam(-5.2, 2.2, 0.05, -5.2, 0, -1.6), b: cam(-5.6, 2.2, 0.05, -5.6, 0, -1.6), ease: "lin" },
  { from: T.rumput - 0.1, target: "Rumput kering menyala berderet (low, along the line of fires)", size: "wide", a: cam(-5.6, 0.8, 1.7, -0.6, 0.85, -0.5, 48), b: cam(-5.1, 0.8, 1.6, -0.4, 0.85, -0.45, 48), ease: "io" },
  { from: T.tamrin2 - 0.1, target: "Tamrin menyemprot api besar dari depan", size: "medium", a: cam(0.2, 1.0, 5.9, 1.78, 1.25, -0.2), b: cam(0.35, 1.0, 5.75, 1.78, 1.3, -0.2), ease: "lin" },
  { from: T.airnya - 0.1, glide: 0.7, target: "Airnya deras, tapi apinya terus maju", size: "wide", a: cam(1.4, 2.0, 9.6, 2.45, 1.75, -3.0, 48), b: cam(1.4, 1.95, 9.1, 2.45, 1.8, -3.0, 48), ease: "io" },
  { from: T.sisi - 0.1, target: "Di sisi Rangga, api kecil merayap", size: "medium", a: cam(-3.9, 1.7, 6.2, -4.5, 0.8, -0.8), b: cam(-4.1, 1.75, 5.8, -4.5, 0.75, -1.0), ease: "io" },
  { from: T.belakang - 0.1, target: "Di belakangnya tinggal pita hitam (steep insert)", size: "insert", a: cam(-3.4, 4.6, 1.2, -3.4, 0, -1.5), b: cam(-3.4, 5.0, 1.0, -3.4, 0, -1.8), ease: "lin" },
  { from: T.makin - 0.1, target: "makin lama makin lebar (aerial, the strip along the road)", size: "aerial", a: cam(4.6, 11.2, 11.0, -2.8, 0.2, -1.6, 60), b: cam(3.9, 11.0, 10.5, -3.0, 0.2, -1.8, 60), ease: "io" },
  { from: T.tamrin3 - 0.1, target: "Tamrin mengguncang selangnya", size: "medium", a: cam(1.3, 1.3, 5.6, 1.98, 1.05, 0.2), b: cam(1.4, 1.3, 5.45, 1.98, 1.05, 0.2), ease: "lin" },
  { from: T.keluar - 0.1, glide: 0.6, target: "cuma setetes (insert, the nozzle)", size: "insert", a: cam(1.28, 1.3, 2.75, 1.68, 0.93, 0.4), b: cam(1.3, 1.28, 2.62, 1.68, 0.92, 0.4), ease: "lin" },
  { from: T.hemat - 0.1, target: "Hemat air, Pak! (Rangga calls across)", size: "medium", a: cam(-5.5, 1.35, 5.8, -4.78, 1.02, 0.1), b: cam(-5.4, 1.35, 5.65, -4.78, 1.02, 0.1), ease: "lin" },
  { from: T.lalu - 0.1, target: "api besar mengamuk, lebih tinggi dari pohon (low)", size: "wide", a: cam(0.5, 0.42, 9.4, 1.0, 3.6, -4.0, 52), b: cam(0.55, 0.42, 7.6, 1.0, 4.0, -4.0, 52), ease: "io" },
  { from: T.tamrin4 - 0.1, target: "Tamrin melompat", size: "medium", a: cam(1.7, 1.25, 5.9, 2.05, 1.1, 0.2), b: cam(1.72, 1.25, 5.75, 2.05, 1.12, 0.2), ease: "lin" },
  { from: T.balik - 0.1, target: "ke balik mobilnya (the truck between him and the fire)", size: "medium", a: cam(3.7, 1.7, 9.4, 4.7, 1.3, 2.8), b: cam(3.75, 1.65, 9.2, 4.7, 1.25, 2.8), ease: "lin" },
  { from: T.kecil - 0.1, target: "Api kecil Rangga malah berlari menyambutnya", size: "wide", a: cam(-5.0, 2.8, 8.2, -4.5, 0.9, -3.0, 46), b: cam(-4.7, 3.3, 7.0, -4.3, 0.7, -4.4, 46), ease: "in" },
  { from: T.dua - 0.1, target: "Dua api bertabrakan (aerial, along the seam)", size: "aerial", a: cam(4.8, 11.2, 11.8, -2.2, 0.8, -3.0, 60), b: cam(4.2, 10.6, 11.0, -2.2, 0.8, -3.2, 60), ease: "io" },
  { from: T.tamrin5 - 0.1, target: "Tamrin mengintip (round the truck's nose)", size: "close", a: cam(2.6, 1.35, 7.4, 3.0, 1.12, 3.1), b: cam(2.62, 1.34, 7.3, 3.0, 1.12, 3.1), ease: "lin" },
  { from: T.jalan - 0.1, target: "Di balik jalan tanah, hutannya masih hijau (from the black field)", size: "wide", a: cam(-1.0, 1.9, -9.9, -1.6, 1.9, 3.0, 46), b: cam(-1.15, 2.05, -8.0, -1.6, 2.0, 3.0, 46), ease: "io" },
  { from: T.rahasia + 0.06, target: "(under the card)", size: "wide", a: cam(-1.15, 2.05, -8.0, -1.6, 2.0, 3.0, 46) },
  { from: T.rangga6 - 0.1, target: "Rangga jadi komandan (the megaphone changes hands)", size: "medium", a: cam(0.5, 1.35, 6.9, 0.05, 1.05, 0.7), b: cam(0.4, 1.35, 6.7, 0.05, 1.05, 0.7), ease: "lin" },
  { from: T.lagi - 0.1, target: "Di kebakaran berikutnya", size: "wide", a: cam(0.6, 2.3, 10.6, -1.7, 1.1, -1.0, 46), b: cam(0.4, 2.2, 10.0, -1.7, 1.1, -1.0, 46), ease: "io" },
  { from: T.tamrin6 - 0.1, target: "Tamrin datang tanpa mobilnya (low, the empty road behind him)", size: "medium", a: cam(0.1, 0.5, 6.4, 1.75, 1.0, 0.3), b: cam(-0.4, 0.5, 6.4, 1.05, 1.0, 0.3), ease: "lin" },
  { from: T.minta - 0.1, glide: 0.6, target: "Bang, minta apinya, dong!", size: "close", a: cam(0.95, 1.25, 4.45, 0.8, 1.1, 0.3), b: cam(0.95, 1.25, 4.35, 0.8, 1.1, 0.3), ease: "lin" },
  { from: T.rangga7 - 0.1, target: "Rangga menyalakan obornya (the first picture again)", size: "medium", a: HOOK_CAM },
];
