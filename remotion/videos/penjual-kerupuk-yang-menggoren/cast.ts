/* Penjual Kerupuk yang Menggoreng Kerupuknya pakai Pasir: the cast, the blocking, the two woks and the shot list (pure, no React), on the ricks3 kit.
   A made-up story with one true fact: crackers puff in hot sand. Kang Wahyu fries in sand, Bang Reno in oil; the empty shop between them is the prize.
   From above (x to the right, z to the camera): the two woks stand at x -1.1 and 1.1, z 0.1, each man behind his wok (z -0.5); the shops have their fronts at z -3.6 (the prize at x -1.6 .. 1.6,
   two more to its left), the bus park lies at x 2.4 .. 13, z < -6.5, the toll bridge crosses at z -38; a flower bed in front (z 2.6 .. 6.5). Wahyu washes his sand at x -6.4.
   Scenes on one clock: the contest (0), washing (Pasirnya), sieving (lalu ayak), the contest again (Wajan), the buses (Lalu tiga), the sieve (Butirannya), the shop (Kiosnya), the next day (Besoknya).
   All times come from the voice (words.json) by word. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, rnd, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

const X = WORDS as { w: string; a: number; b: number }[];
/** the index / the start / the end of the n-th time the voice says a word (words.json) */
const ix = (w: string, n = 0) => { const hit = X.map((x, i) => (x.w === w ? i : -1)).filter((i) => i >= 0)[n]; if (hit === undefined) throw new Error(`the voice does not say ${w} (${n})`); return hit; };
export const wa = (w: string, n = 0) => X[ix(w, n)].a, wb = (w: string, n = 0) => X[ix(w, n)].b;
export const TOTAL = X[X.length - 1].b + 0.7;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const sm = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
export const span = (t: number, a: number, b: number) => c01((t - a) / (b - a));
/** a line through [time, value] knots, smooth between them */
const knots = (l: [number, number][]) => (t: number) => { if (t <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (t < l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * sm(span(t, l[i - 1][0], l[i][0])); return l[l.length - 1][1]; };

/** the story's moments (words of words.json) */
export const T = {
  goreng: wa("menggoreng"), kerupuk: wa("kerupuknya"), pasir0: wa("pasir."), pasir0E: wb("pasir."), dua: wa("Dua"), kios: wa("satu"), area: wa("area."), bang: wa("Bang"), minyak: wa("minyak,"), laku: wa("yang"), menang: wa("menang."),
  reno1: wa("Reno", 1), ngakak: wa("ngakak."), itu: wa('"Itu'), adukan: wa("adukan"), semenE: wb('semen?"'), diam: wa("Wahyu", 1), cuci0: wa("Pasirnya"), cuci: wa("cuci,"), jemur: wa("jemur,"), ayak: wa("lalu"), butir: wa("tinggal"), kasar: wa("kasar."),
  wajan: wa("Wajan"), mekar1: wa("kerupuknya", 1), langsung: wa("langsung"), mekar1E: wb("mekar."), dipasir: wa("Di"), masih: wa("masih"), keras: wa("keras."), mentah: wa('"Masih'), kangE: wb('Kang!"'),
  lewat: wa("Lewat"), puluh: wa("dua"), detikE: wb("detik,"), pinggir: wa("pinggirnya"), lengkung: wa("melengkung."), lalu1: wa("Lalu"), satu: wa("satu", 1), gembung: wa("menggembung,"), sembul: wa("menyembul"), pasir2E: wb("pasir.", 1),
  reno3: wa("Reno", 3), bungkus: wa("membungkus"), kertas: wa("Kertasnya"), tembus: wa("tembus,"), basah: wa("basah"), basahE: wb("minyak."), lalu2: wa("Lalu", 1), tiga: wa("tiga"), masuk: wa("masuk"), samaan: wa("bersamaan."),
  reno4: wa("Reno", 4), botol: wa("botol"), akhir: wa("terakhirnya,"), tapi: wa("tapi"), kosong: wa("kosong."), kosongE: wb("kosong."), wahyu2: wa("Wahyu", 2), apa: wa("apa-apa."), pasirS: wa("Pasir"), lagi1: wa("lagi,"), lagi2: wa("lagi,", 1), lagi3: wa("lagi."), lagiE: wb("lagi."),
  rahasia: wa("Rahasianya,"), alir: wa("mengalir"), peluk: wa("memeluk"), sisiE: wb("sisi."), air: wa("Air"), uap: wa("uap,"), dorong: wa("mendorong"), lunak: wa("melunak."), mekarC: wa("Mekarnya"), lima: wa("lima"), lipatE: wb("lipat."),
  butiran: wa("Butirannya"), rontok: wa("rontok"), diayak: wa("diayak."), kiosnya: wa("Kiosnya"), wahyuW: wa("Wahyu."), besok: wa("Besoknya"), reno5: wa("Reno", 5), panggul: wa("memanggul"), kang: wa('"Kang,'), bangun: wa("bangunan,"), bisaE: wb('bisa?"'),
  wahyu3: wa("Wahyu", 3), geleng: wa("menggeleng,"), tuang: wa("menuang", 1), wajanE: wb("wajan."),
};
/** the loop: from here to the end the picture is the hook's own place in the seconds BEFORE frame 0 (time runs up to 0) */
export const LOOP_IN = T.wahyu3 - 0.1;
/** the scenes: washing, sieving, the contest again, the buses, the sieve with crackers, the shop, the next day */
export const PREP = T.cuci0 - 0.1, SIEVE = T.ayak + 0.12, BACK = T.wajan - 0.1, BUS = T.lalu2 - 0.1, WON = T.kiosnya - 0.1, NEXT = T.besok - 0.1;
/** the card covers the frame between these times; it opens out of the wok */
export const IRIS = [T.rahasia - 0.42, T.rahasia + 0.05] as const, CUT_END = T.butiran - 0.1;
export const inCut = (t: number) => t >= IRIS[0] && t < CUT_END;
/** the world's own time: the next day is the hook's place some seconds earlier, so it runs into the loop */
export const worldT = (t: number) => t >= NEXT ? t - TOTAL : t;

// ---------- the people (new for this video) ----------
const base = { skin: "#ffffff", face: "ricks", detail: true } as const;
export const WAHYU: Person = { ...base, face: "ricks", role: "penjual", head: "bulat", headAspect: 0.86, eyeSize: 1.02, eyeGap: 1.18, eyeHigh: -0.42, lids: 0.16, mouthW: 0.84, mark: "bintik", brow: "tebal", hair: "acak", hairColor: "#20130f", shirt: "#ff7a2f", shirt2: "#1d4f63", garment: "apron", pants: "#4b3a63", shoe: "#c9a26a", build: "slim", rag: "#ffe14d" };
export const RENO: Person = { ...base, face: "ricks", role: "penjual", head: "kotak", headAspect: 1.0, eyeSize: 0.84, eyeGap: 0.86, eyeHigh: 0.3, lids: 0.36, mouthW: 1.32, mark: "codet", brow: "lengkung", hair: "jambul", hairColor: "#3b1d10", shirt: "#fff3b8", shirt2: "#c2185b", garment: "vest", pants: "#23405c", shoe: "#f2f2f2", build: "round", rag: "#5fd6c4" };
export const KELOLA: Person = { ...base, face: "ricks", role: "petugas", head: "lonjong", headAspect: 0.92, eyeSize: 1.22, eyeGap: 1.02, eyeHigh: 0.78, lids: 0.02, mouthW: 1.02, stubble: true, brow: "lurus", hair: "sapuan", hairColor: "#17110f", shirt: "#7ed0c0", shirt2: "#0f5c63", garment: "service", pants: "#2b2f3d", shoe: "#1a1716", build: "normal", idcard: "#ff5a4a" };
const orang = (o: Omit<Person, "skin" | "face" | "role"> & { role?: string }): Person => ({ ...base, role: "warga", ...o });
type Spot = [number, number];
export const WX = -1.1, RX = 1.1, WZ = 0.1, PZ = -0.5;
const W0: Spot = [WX, PZ], R0: Spot = [RX, PZ], K0: Spot = [0, -2.5];
/** the others: [where they stand first, head width, who] */
const CROWD: Record<string, [Spot, number, Person]> = {
  pembeli: [[2.22, 0.1], 0.47, orang({ head: "lancip", eyeSize: 1.28, eyeGap: 1.2, eyeHigh: 0.5, lids: 0.0, mouthW: 0.96, brow: "pendek", hair: "belah", hairColor: "#2a1a12", shirt: "#b7e36a", shirt2: "#2f6b3a", garment: "buttons", pants: "#7a4a3a", shoe: "#26262b", build: "slim" })],
  ransel: [[-6.8, -2.35], 0.47, orang({ role: "mahasiswa", head: "lebar", eyeSize: 0.9, eyeGap: 1.1, eyeHigh: -0.8, lids: 0.3, mouthW: 1.18, mark: "tahi", brow: "garis", hair: "keriting", hairColor: "#1b100c", shirt: "#ff9fc0", shirt2: "#7b2f8f", garment: "tee", pants: "#3f5f8f", shoe: "#ffd447", build: "normal", backpack: "#ffb52e" } as Omit<Person, "skin" | "face" | "role">)],
  jaket: [[6.2, -2.3], 0.49, orang({ head: "bulat", headAspect: 1.02, eyeSize: 1.18, eyeGap: 0.9, eyeHigh: 0.05, lids: 0.22, mouthW: 1.3, brow: "kacang", hair: "undercut", hairColor: "#332017", shirt: "#4a7fe0", shirt2: "#f0f4ff", garment: "jacket", pants: "#5a5348", shoe: "#8f3b2c", build: "round" })],
  parkir: [[5.0, -4.6], 0.48, orang({ role: "tukang_parkir", head: "kotak", headAspect: 0.86, eyeSize: 1.08, eyeGap: 1.24, eyeHigh: 0.62, lids: 0.18, mouthW: 0.88, mark: "lesung", brow: "tebal", hair: "cepak", hairColor: "#141010", hat: "cap", hatColor: "#ffd12e", shirt: "#ffffff", shirt2: "#ff6a1f", garment: "vest", pants: "#38424f", shoe: "#20201f", build: "slim" })],
  topi: [[-2.75, -1.5], 0.46, orang({ head: "lonjong", headAspect: 1.06, eyeSize: 0.78, eyeGap: 0.98, eyeHigh: -0.2, lids: 0.08, mouthW: 1.1, brow: "lengkung", hair: "short", hairColor: "#2b1d18", hat: "beanie", hatColor: "#38b6a0", shirt: "#e8dcff", shirt2: "#6a4fc0", garment: "tee", pants: "#6b3b2c", shoe: "#e9e2d2", build: "normal" })],
  sopir: [[10.9, -5.7], 0.49, orang({ role: "sopir", head: "lebar", headAspect: 0.94, eyeSize: 1.0, eyeGap: 0.82, eyeHigh: 0.9, lids: 0.38, mouthW: 0.98, stubble: true, brow: "lurus", hair: "belah", hairColor: "#3a2a20", shirt: "#c9e9ff", shirt2: "#1f4f8a", garment: "buttons", pants: "#22242e", shoe: "#3a241a", build: "round" })],
  batik: [[8.0, -5.9], 0.48, orang({ head: "bulat", headAspect: 0.84, eyeSize: 0.88, eyeGap: 1.12, eyeHigh: 0.95, lids: 0.12, mouthW: 1.24, mark: "tahi", brow: "pendek", hair: "sapuan", hairColor: "#4a2c1a", shirt: "#ffb03a", shirt2: "#8a2f1c", garment: "koko", pants: "#2e2a28", shoe: "#7a5a3a", build: "normal" })],
};

// ---------- the two woks, shared with world.tsx ----------
/** both woks: rim radius, depth, the height of the rim, the tilt to the camera */
export const RIM = 0.42, DEEP = 0.17, RIMY = 0.7, TILT = 0.17;
export const bowl = (r: number) => DEEP * (r / RIM) ** 2;
/** a point of a wok's own frame (its foot at y 0, the rim at DEEP) in the world */
export const inWok = (cx: number, [x, y, z]: Pt): Pt => { const c = Math.cos(TILT), s = Math.sin(TILT), h = y - DEEP; return [cx + x, RIMY + h * c - z * s, WZ + h * s + z * c]; };
/** the sand's height in the wok, 0 empty .. 1 full; it comes out of the pail in the seconds round frame 0 */
export const sandL = (t: number) => t < 2 ? sm(span(t, -2.05, 1.0)) : 1;
/** the pail before his chest (tilted to the wok), and its sand */
export const PAIL = { on: (t: number) => t > -2.95 && t < T.kerupuk - 0.05 };
const pailUp = (t: number) => sm(span(t, -2.95, -2.35)), pailTilt = (t: number) => sm(span(t, -2.45, -1.85)) * (1 - sm(span(t, 0.85, 1.2)));
export const pailAt = (t: number) => ({ p: [WX, 0.62 + 0.33 * pailUp(t) + 0.012 * Math.sin(t * 5), -0.2] as Pt, rx: 1.95 * pailTilt(t) - 0.1, flow: sm(span(t, -2.12, -1.95)) * (1 - sm(span(t, 0.75, 1.0))) });
/** the wooden paddle: its tip draws rings in the sand; it stands still in the sand when his hands are free */
const FREE: [number, number][] = [[-9, T.kerupuk + 0.5], [PREP, BACK - 0.6], [T.satu - 0.1, T.reno3], [T.wahyu2 - 0.3, T.pasirS - 0.2], [IRIS[0], NEXT - 0.5]];
export const stirring = (t: number) => t >= T.kerupuk + 0.5 && !FREE.some(([a, b]) => t >= a && t < b);
export const paddleOn = (t: number) => t >= T.kerupuk + 0.35 && !(t >= PREP && t < BACK - 0.6) && !(t >= CUT_END && t < WON);
const turn = (t: number) => t * 2.5;
export const paddle = (t: number): { tip: Pt; top: Pt } => {
  if (t > T.masih - 0.35 && t < T.keras + 0.75) { const u = sm(span(t, T.masih - 0.35, T.masih + 0.1)) * (1 - sm(span(t, T.keras + 0.4, T.keras + 0.75))), k = t > T.keras - 0.05 && t < T.keras + 0.4 ? 0.03 * Math.abs(Math.sin((t - T.keras) * 15)) : 0; return { tip: inWok(WX, [0.02, DEEP - 0.02 + 0.15 * u - k, 0.05]), top: [WX + 0.3, 1.02 + 0.03 * u, -0.16] }; }
  const a = stirring(t) ? turn(t) : 2.2, tip = inWok(WX, [0.2 * Math.cos(a), DEEP - 0.045, 0.02 + 0.15 * Math.sin(a)]); return { tip, top: [WX + 0.26 + 0.05 * Math.cos(a), 1.04 + 0.02 * Math.sin(a), -0.17 + 0.03 * Math.sin(a)] };
};
/** the crackers in the sand: where each lies, and what it does at t: curl (the edge bends), puff (it swells), up (how far it has risen), out (0 in the wok .. 1 in the basket) */
export const N_SAND = 17;
export const SPOT = Array.from({ length: N_SAND }, (_, i): Spot => { const a = i * 2.4 + 0.4, r = 0.3 * Math.sqrt((i + 0.4) / N_SAND); return [r * Math.cos(a), r * Math.sin(a) + 0.01]; });
/** the order in which they swell: the ones in front first, so the low camera sees it */
const TURN = SPOT.map((_, i) => i).sort((a, b) => SPOT[b][1] - SPOT[a][1] + 0.25 * (rnd(a + 7) - rnd(b + 7))).reduce<number[]>((o, i, k) => { o[i] = k; return o; }, []);
export const puffAt = (i: number) => T.satu + TURN[i] * 0.125;
const ROUNDS: [number, number, number][] = [[45, T.lagi1 - 0.02, T.lagi2 - 0.12], [T.lagi2 - 0.1, T.lagi2 + 0.02, T.lagi3 - 0.14], [T.lagi3 - 0.12, T.lagi3, T.lagi3 + 0.62], [T.lagi3 + 0.64, T.lagi3 + 0.8, 60]];   // flat from, swells at, flies out at
export type Chip = { curl: number; puff: number; up: number; out: number; drop: number };
export const chipAt = (i: number, t: number): Chip | null => {
  if (t < T.kerupuk - 0.02 || t >= LOOP_IN) return null;
  if (t < 37) { const p = puffAt(i), k = span(t, p, p + 0.42), puff = k <= 0 ? 0 : Math.min(1.12, 1.25 * sm(k)) - 0.25 * sm(span(t, p + 0.3, p + 0.55)) * (k > 0.7 ? 1 : 0); return { curl: sm(span(t, T.pinggir + 0.25 * rnd(i), T.lengkung + 0.5 + 0.3 * rnd(i + 3))), puff: Math.min(1.1, puff), up: sm(k), out: 0, drop: 1 - span(t, T.kerupuk - 0.02 + 0.045 * i, T.kerupuk + 0.2 + 0.045 * i) }; }
  const r = ROUNDS.filter(([a]) => t >= a).pop(); if (!r || t > IRIS[1]) return t >= NEXT ? { curl: 0.5, puff: 0, up: 0, out: 0, drop: 0 } : null;
  const d = 0.012 * TURN[i], k = sm(span(t, r[1] + d, r[1] + d + 0.2)); return { curl: 0.35 + 0.65 * k, puff: k, up: k, out: span(t, r[2] + d * 0.8, r[2] + d * 0.8 + 0.55), drop: 0 };
};
/** the basket of finished crackers beside Wahyu and how many lie in it; at the last "lagi" it is a hill higher than he is */
export const BASKET: Pt = [WX - 0.98, 0.44, 0.02];
export const pileN = (t: number) => t < T.reno3 || t >= NEXT ? 0 : t < BUS ? 26 : t < T.lagi1 ? 40 : Math.round(40 + 250 * sm(span(t, T.lagi1 + 0.4, T.lagi3 + 1.2)));
/** the oil: its level 0 .. 1, how hard it boils */
export const oilL = knots([[0, 0.45], [T.bang + 0.35, 0.45], [T.minyak + 0.6, 1], [T.mekar1, 1], [T.reno3, 0.72], [BUS, 0.24], [T.botol, 0.2], [T.akhir + 0.5, 0.42], [T.kosongE, 0.36], [IRIS[0], 0.14]]);
export const N_OIL = 13;
export const OILSPOT = Array.from({ length: N_OIL }, (_, i): Spot => { const a = i * 2.4 + 1.1, r = 0.29 * Math.sqrt((i + 0.5) / N_OIL); return [r * Math.cos(a), r * Math.sin(a)]; });
export const oilChip = (i: number, t: number): { puff: number; drop: number } | null => {
  if (t >= T.wajan + 0.15 && t < T.bungkus) return { puff: 1.05 * sm(span(t, T.mekar1 - 0.05 + 0.07 * i, T.mekar1 + 0.35 + 0.07 * i)), drop: 1 - span(t, T.wajan + 0.15 + 0.03 * i, T.wajan + 0.42 + 0.03 * i) };
  if (t >= BUS && t < IRIS[1] && i < 5) return { puff: 0.35, drop: 0 }; return null;
};
/** the bottle in Reno's right hand: he pours at the start and once more, the last drop, when the buses are there */
const POURS: [number, number][] = [[T.bang - 0.1, T.laku + 0.2], [T.reno4 - 0.15, T.tapi + 0.5]];
export const bottle = (t: number) => { const r = POURS.find(([a, b]) => t >= a && t < b); if (!r) return null; const k = sm(span(t, r[0] + 0.15, r[0] + 0.55)) * (1 - sm(span(t, r[1] - 0.35, r[1]))), last = r[0] > 20; return { p: [RX + 0.3, 1.0 + 0.1 * k + (last && t > T.akhir ? 0.025 * Math.sin(t * 30) : 0), -0.08] as Pt, rz: 2.25 * k, flow: k > 0.8 ? (last ? 1 - sm(span(t, T.akhir - 0.1, T.akhir + 0.35)) : 1) : 0, left: last ? 0.5 * (1 - span(t, T.reno4 + 0.4, T.akhir)) : 0.9 - 0.3 * span(t, r[0] + 0.5, r[1]) }; };
/** the skimmer in Reno's hand over his oil, the big cracker he shows off, the paper he wraps in */
export const skim = (t: number): { tip: Pt; top: Pt } | null => t > T.wajan - 0.6 && t < T.dipasir - 0.1 ? { tip: inWok(RX, [0.1 * Math.cos(t * 3), DEEP + 0.02, 0.1 * Math.sin(t * 3)]), top: [RX + 0.3, 1.02 + 0.015 * Math.sin(t * 6), -0.14] } : null;
export const showOff = (t: number): Pt | null => t > T.mentah - 0.6 && t < T.lewat - 0.1 ? [RX - 0.42, 1.04 + 0.05 * Math.sin((t - T.mentah) * 9) * (t < T.kangE ? 1 : 0.2), 0.02] : null;
export const paper = (t: number): Pt | null => t > T.reno3 - 0.5 && t < BUS ? [RX, 0.88 + 0.012 * Math.sin(t * 4), -0.18] : null;
export const stain = (t: number) => 0.9 * sm(span(t, T.kertas - 0.5, T.tembus + 0.3)) + 0.1 * sm(span(t, T.basah, T.basahE));
/** the tub where the sand is washed; the sieve: with sand (the morning), with crackers (Butirannya) */
export const TUB: Pt = [-6.4, 0.62, 0.06], MAT: Spot = [-8.2, 0.7];
export const swirl = (t: number): Spot => [0.06 * Math.cos(t * 7), 0.05 * Math.sin(t * 7)];
export const sieve = (t: number): Pt | null => t >= SIEVE && t < BACK ? [-5.0 + 0.05 * Math.sin(t * 24) * (1 - 0.75 * sm(span(t, T.butir, T.butir + 0.3))), 0.94, 0.04] : t >= CUT_END && t < WON ? [WX + 0.05 * Math.sin(t * 24) * sm(span(t, T.rontok - 0.75, T.rontok - 0.4)), 0.9, 0.04] : null;
/** how much sand still sits in the sieve */
export const inSieve = (t: number) => t < BACK ? 1 - 0.8 * sm(span(t, SIEVE - 0.2, T.butir + 0.1)) : 1 - sm(span(t, T.rontok - 0.3, T.diayak + 0.3));
/** the sack on Reno's shoulder: it rides with him */
export const sackAt = (t: number): Pt | null => { if (t < NEXT || t >= LOOP_IN) return null; const [x, z] = cast.place("reno", t); return [x + 0.27, 1.13 + 0.02 * Math.sin(t * 8) * (1 - span(t, T.kang - 0.3, T.kang)), z + 0.02]; };
/** the prize: its shutter goes up, its sign gets the winner's words */
export const shutter = (t: number) => t >= WON && t < NEXT ? sm(span(t, WON + 0.05, T.wahyuW)) : 0;
export const signText = (t: number) => t >= T.wahyuW - 0.25 && t < LOOP_IN ? "KERUPUK PASIR" : "KIOS KOSONG";

// ---------- what drives ----------
export const BUS_X = [3.7, 6.6, 9.5], BUS_L = 8.6;
/** the nose of bus i: the three come from under the bridge side by side and stop */
export const busNose = (i: number, t: number) => { const u = worldT(t); if (u < BUS - 1.2 || t >= WON) return -70; const k = span(t, BUS - 1.1 + 0.12 * i, T.samaan + 0.1 + 0.14 * i); return -34 + (27 - 0.35 * i) * (1 - (1 - k) ** 1.9); };
/** cars on the way behind the bus park, the lorries on the bridge */
const lane = (z: number, v: number, L: number, off: number) => (t: number): Spot => [((((worldT(t) * v + off) % L) + L) % L) - L / 2, z];
/** the cars keep out of the way while the buses cross their lanes */
const road = (z: number, v: number, off: number) => { const l = lane(z, v, 42, off); return (t: number): Spot => t >= BUS - 0.02 && t < T.reno4 - 0.1 ? [-70, z] : l(t); };
export const CARS = [{ id: "mobil merah", at: road(-19.5, 4.2, 16.5), color: "#d8402f" }, { id: "mobil putih", at: road(-22.5, -4.8, 21), color: "#f1ede2" }, { id: "mobil biru", at: road(-19.5, 4.2, 34), color: "#2f74c0" }, { id: "mobil hijau", at: road(-22.5, -4.8, 3), color: "#2f9a78" }];
export const TRUCKS = [0, 1, 2, 3].map((i) => ({ at: lane(i % 2 ? -36.8 : -39.4, i % 2 ? 7 : -8.5, 90, 22.5 * i), color: ["#e2622f", "#2a7fb0", "#e8b62f", "#5a9a4a"][i] }));
export const MOVERS = [...CARS, ...BUS_X.map((x, i) => ({ id: `bus ${i + 1}`, at: (t: number): Spot => [x, busNose(i, t) - 2.6] }))];
/** B140 b: ground covered by the story's own things: the flower bed, the shops and their garden, the painted bays with their islands */
export const FILLED = [{ x: [-14, 14] as Spot, z: [2.5, 8] as Spot }, { x: [-40, 1.8] as Spot, z: [-40, -3.4] as Spot }, { x: [1.8, 40] as Spot, z: [-90, -16.5] as Spot }, { x: [11.4, 40] as Spot, z: [-16.5, 8] as Spot }, { x: [-40, -9.2] as Spot, z: [-3.4, 8] as Spot }];

// ---------- the acting ----------
const say = (i: number, j: number, seed: number): Beat[] => [{ t: X[i].a - 0.05, talk: X.slice(i, j + 1).map((w) => [w.a, Math.max(w.b, w.a + 0.16), w.w.replace(/["?!.,]/g, "")] as [number, number, string]), accents: X.slice(i, j + 1).filter((_, k) => k % 2 === 1).map((w) => w.a), seed }];
const op = (t: number, until: number, grip: (t: number) => Pt, gripL?: (t: number) => Pt, lean = 4, carry?: true): Beat => ({ t, dur: until - t, operate: { grip, gripL, lean: () => lean, height: () => 1.04, stance: 0.3, carry } });
const pace = (a: Spot, b: Spot, v: number, t0: number, until: number, stop = 1): Beat[] => { const o: Beat[] = [], dur = Math.hypot(b[0] - a[0], b[1] - a[1]) / v; let t = t0, to = b; while (t < until) { o.push({ t, walk: to, dur }); t += dur + stop; to = to === b ? a : b; } return o; };
const route = (from: Spot, pts: Spot[], v: number, t0: number): Beat[] => { let t = t0, p = from; return pts.map((q) => { const dur = Math.hypot(q[0] - p[0], q[1] - p[1]) / v, b: Beat = { t, walk: q, dur }; t += dur; p = q; return b; }); };
const box = (id: string, x0: number, x1: number, z0: number, z1: number, t?: [number, number]): Solid => ({ id, x: [x0, x1], z: [z0, z1], t });
export const TABLES: Spot[] = [[4.4, 0.95], [8.9, 0.5], [10.6, -1.6], [-9.6, 1.4]], PLANTERS: Spot[] = [[2.75, -7.2], [2.75, -10.4], [2.75, -13.4], [11.3, -4.2], [3.9, -2.95], [9.4, -2.95]];
export const SOLIDS: Solid[] = [box("Wahyu's wok", WX - 0.45, WX + 0.45, -0.26, 0.55), box("Reno's wok", RX - 0.45, RX + 0.45, -0.26, 0.55, [-9, NEXT]), box("the basket", BASKET[0] - 0.36, BASKET[0] + 0.36, BASKET[2] - 0.34, BASKET[2] + 0.36), box("the prize shop", -1.7, 1.7, -6.4, -3.5), box("the drinks shop", -5.2, -2.2, -6.4, -3.5), box("the snack shop", -8.7, -5.7, -6.4, -3.5), ...TABLES.map(([x, z], i) => box(`table ${i + 1}`, x - 0.75, x + 0.75, z - 0.55, z + 0.55)), ...PLANTERS.map(([x, z], i) => box(`planter ${i + 1}`, x - 0.6, x + 0.6, z - 0.28, z + 0.28)), box("the tub", -6.85, -5.95, -0.24, 0.5),
  ...BUS_X.map((x, i) => box(`bus ${i + 1}`, x - 1.2, x + 1.2, -16, -7 - 0.35 * i, [T.samaan + 0.4, NEXT]))];
const beside = (who: string, dx: number, y: number, dz = 0) => (t: number): Pt => { const [x, z] = cast.place(who, t); return [x + dx, y, z + dz]; };
const P_R = (t: number): Pt => paddle(t).top, P_L = (): Pt => [WX - 0.36, 0.74, -0.2];
const PAIL_G = (s: 1 | -1) => (t: number): Pt => { const { p } = pailAt(t); return [p[0] + s * 0.2, p[1] - 0.02, p[2] + 0.02]; };
const SIEVE_G = (s: 1 | -1) => (t: number): Pt => { const p = sieve(t) ?? [WX, 1, 0]; return [p[0] + s * 0.3, p[1], p[2] - 0.05]; };
const PAPER_G = (s: 1 | -1) => (t: number): Pt => { const p = paper(t) ?? [RX, 1, -0.18]; return [p[0] + s * 0.19, p[1] - 0.05, p[2]]; };
const BOTTLE_G = (t: number): Pt => bottle(t)?.p ?? [RX + 0.3, 1, -0.08], SKIM_G = (t: number): Pt => skim(t)?.top ?? [RX + 0.3, 1.02, -0.14], SHOW_G = (t: number): Pt => showOff(t) ?? [RX - 0.42, 1, 0.02];
const R_SIDE = beside("reno", -0.27, 0.62, 0.04), R_SIDER = beside("reno", 0.27, 0.62, 0.04);

/** people in front of the shops, all day long */
const strolling = { ransel: pace([-6.8, -2.35], [-2.0, -2.35], 0.95, -4, BUS, 0.6), jaket: pace([6.2, -2.3], [2.2, -1.7], 0.9, -3.4, BUS, 0.8), parkir: pace([5.0, -4.6], [9.4, -4.9], 1.0, -5, BUS, 0.5), batik: pace([8.0, -5.9], [3.0, -5.6], 0.95, -4.2, BUS, 0.7) };
const main: Record<string, Beat[]> = {
  ...strolling,
  wahyu: [
    { t: -5, attend: [WX, 0.7, 0.3], amt: 0.8 }, ...[0, 1, 2, 3, 4].map((k): Beat => ({ t: T.geleng - 0.12 - TOTAL + k * 0.2, glance: [WX + (k % 2 ? 1.6 : -1.6), 1.1, 0.9], dur: 0.2 })), { t: -5, face: "doubt", dur: 2.75 }, { t: -2.2, face: "focus", dur: 1.6 }, { t: -0.55, face: "proud", dur: 1.75 }, op(-2.75, T.kerupuk + 0.05, PAIL_G(1), PAIL_G(-1), 6, true),
    op(T.kerupuk + 0.45, PREP + 1, P_R, P_L, 5), { t: T.kerupuk + 0.2, face: "focus", dur: 1.9 }, { t: T.dua, face: "proud", dur: 1.8 }, { t: T.bang, attend: "reno", amt: 0.8 }, { t: T.bang + 0.3, face: "doubt", dur: 1.6 }, { t: T.laku + 0.2, attend: "kelola", amt: 0.8 }, { t: T.laku + 0.3, face: "focus", dur: 1.6 }, { t: T.reno1 - 0.8, attend: "reno", amt: 0.8 }, { t: T.reno1 - 0.6, face: "doubt", dur: 1.9 }, { t: T.itu + 0.4, face: "worried", dur: 1.6 },
    { t: T.semenE + 0.3, attend: [WX - 0.1, 0.7, 0.6], amt: 0.7 }, { t: T.semenE + 0.25, face: "smug", dur: 1.8 },
  ],
  reno: [
    { t: -5, attend: [RX, 0.7, 0.3], amt: 0.7 }, { t: 0.3, attend: "wahyu", amt: 0.7 }, { t: 0.5, face: "doubt", dur: 2 }, { t: T.dua, face: "proud", dur: 2.3 }, op(T.bang - 0.25, T.laku + 0.15, BOTTLE_G, R_SIDE, -3), { t: T.bang - 0.1, attend: [RX, 0.8, 0.4], amt: 0.7 }, { t: T.bang, face: "smug", dur: 1.6 },
    { t: T.laku, attend: "kelola", amt: 0.6 }, { t: T.laku + 0.15, face: "proud", dur: 1.7 }, { t: T.menang + 0.5, attend: "wahyu", amt: 0.9 }, { t: T.menang + 0.75, face: "doubt", dur: 0.6 }, { t: 10.1, face: "laugh", dur: 2.0 }, { t: 10.15, hop: 0.12, dur: 0.95, laugh: true }, { t: T.ngakak - 0.1, hop: 0.1, dur: 0.7, laugh: true },
    ...say(ix('"Itu'), ix('semen?"'), 7), { t: T.itu - 0.05, face: "smug", dur: 1.75 }, { t: T.itu, point: [WX + 0.25, 0.75, 0.15], dur: 1.7, hand: "l", lean: 11, dip: 0.02 }, { t: T.semenE + 0.02, face: "laugh", dur: 1.5 },
  ],
  kelola: [{ t: -5, attend: "wahyu", amt: 0.6 }, { t: -1.6, face: "doubt", dur: 4.0 }, { t: T.kios, face: "proud", dur: 1.6 }, { t: T.laku - 0.2, point: [0.1, 2.4, -3.4], dur: 1.6, hand: "r", lean: 7 }, { t: T.laku - 0.1, face: "proud", dur: 2.0 }, { t: T.reno1 - 1, attend: "reno", amt: 0.7 }, { t: T.reno1, face: "laugh", dur: 1.4 }, { t: T.itu + 0.4, attend: "wahyu", amt: 0.8 }, { t: T.itu + 0.5, face: "doubt", dur: 1.6 }],
  pembeli: [{ t: -5, attend: "reno", amt: 0.7 }, { t: T.bang, face: "proud", dur: 1.6 }, { t: 10.2, face: "laugh", dur: 2 }, { t: T.itu, attend: "wahyu", amt: 0.7 }, { t: T.itu + 0.1, face: "laugh", dur: 1.6 }], topi: [{ t: -5, attend: "wahyu", amt: 0.8 }, { t: 0.2, face: "surprise", dur: 1.6 }, { t: T.itu + 0.3, face: "doubt", dur: 2 }],
};
/** the morning at the tap */
const WASH: Spot = [-6.4, -0.5], AYAK: Spot = [-5.0, -0.5];
const TUB_G = (s: 1 | -1) => (t: number): Pt => { const [a, b] = swirl(t); return [TUB[0] + a + s * 0.24, TUB[1] + 0.1, TUB[2] + b - 0.08]; };
const wash: Record<string, Beat[]> = { wahyu: [{ t: 0, attend: [-6.4, 0.6, 0.4], amt: 0.7 }, op(PREP - 1, SIEVE + 1, TUB_G(1), TUB_G(-1), 9), { t: PREP - 0.2, face: "focus", dur: 1.2 }, { t: T.cuci - 0.2, face: "proud", dur: 2 }], topi: pace([-9.6, -1.6], [-7.6, -1.6], 0.9, PREP - 1, BACK) };
const sift: Record<string, Beat[]> = { wahyu: [{ t: 0, attend: [-5.0, 0.8, 0.5], amt: 0.7 }, op(SIEVE - 1, BACK + 1, SIEVE_G(1), SIEVE_G(-1), 5), { t: SIEVE - 0.1, face: "focus", dur: 3 }], topi: pace([-9.6, -1.6], [-7.6, -1.6], 0.9, PREP - 1, BACK) };
const heat: Record<string, Beat[]> = {
  ransel: pace([-6.8, -2.35], [-2.0, -2.35], 0.95, BACK - 3, BUS, 0.6), jaket: pace([6.2, -2.3], [2.2, -1.7], 0.9, BACK - 2, BUS, 0.8), parkir: pace([5.0, -4.6], [9.4, -4.9], 1.0, BACK - 3, BUS, 0.5), batik: pace([8.0, -5.9], [3.0, -5.6], 0.95, BACK - 2, BUS, 0.7),
  wahyu: [
    { t: 0, attend: "reno", amt: 0.7 }, op(BACK - 1, T.satu - 0.1, P_R, P_L, 5), { t: BACK, face: "worried", dur: 2.6 }, { t: T.dipasir - 0.3, attend: [WX, 0.7, 0.4], amt: 0.8 }, { t: T.dipasir - 0.2, face: "focus", dur: 1.4 }, { t: T.masih - 0.3, face: "doubt", dur: 2.0 }, { t: T.mentah + 0.6, face: "worried", dur: 1.3 }, { t: T.lewat - 0.1, face: "focus", dur: 1.5 }, { t: T.pinggir, face: "doubt", dur: 1.4 },
    { t: T.satu - 0.05, walk: [WX - 0.05, -1.1], dur: 0.65 }, { t: T.pasir2E, walk: W0, dur: 0.7 }, { t: T.satu + 0.1, face: "surprise", dur: 1.3 }, { t: T.sembul - 0.1, face: "laugh", dur: 1.7 }, op(T.reno3 - 0.1, BUS + 1, P_R, P_L, 5), { t: T.reno3 + 0.5, face: "proud", dur: 2.5 },
  ],
  reno: [
    { t: 0, attend: [RX, 0.7, 0.3], amt: 0.7 }, op(BACK - 1, T.dipasir - 0.15, SKIM_G, R_SIDE, 4), { t: BACK, face: "focus", dur: 1.4 }, { t: T.mekar1 + 0.1, face: "proud", dur: 2.0 }, op(T.mentah - 0.45, T.lewat - 0.2, R_SIDER, SHOW_G, -4), { t: T.mentah - 0.6, attend: "wahyu", amt: 0.9 }, { t: T.mentah - 0.4, face: "smug", dur: 1.75 }, ...say(ix('"Masih'), ix('Kang!"'), 17), { t: T.kangE, face: "laugh", dur: 1.2 },
    { t: T.pinggir, face: "smug", dur: 1.6 }, { t: T.satu + 0.3, face: "doubt", dur: 0.9 }, { t: T.sembul - 0.35, face: "surprise", dur: 0.85 }, { t: T.pasir2E, face: "panic", dur: 1.0 }, op(T.reno3 - 0.3, BUS + 0.5, PAPER_G(1), PAPER_G(-1), 3, true), { t: T.reno3 + 0.1, attend: "pembeli", amt: 0.8 }, { t: T.reno3 + 0.05, face: "worried", dur: 1.6 }, { t: T.kertas, face: "smug", dur: 1.1 }, { t: T.tembus + 0.1, face: "sheepish", dur: 2.4 },
  ],
  kelola: [{ t: 0, attend: "reno", amt: 0.7 }, { t: T.langsung, face: "proud", dur: 1.6 }, { t: T.dipasir, attend: "wahyu", amt: 0.8 }, { t: T.masih, face: "doubt", dur: 2.4 }, { t: T.satu + 0.4, face: "surprise", dur: 2.2 }, { t: T.kertas, attend: "reno", amt: 0.7 }, { t: T.tembus, face: "doubt", dur: 2.2 }],
  pembeli: [{ t: 0, attend: "reno", amt: 0.7 }, { t: T.langsung, face: "laugh", dur: 1.5 }, { t: T.mentah, attend: "wahyu", amt: 0.7 }, { t: T.mentah + 0.2, face: "laugh", dur: 1.4 }, { t: T.satu + 0.2, face: "surprise", dur: 1.8 }, { t: T.reno3 - 0.2, attend: "reno", amt: 0.8 }, { t: T.reno3 + 0.1, face: "proud", dur: 1.6 }, { t: T.tembus - 0.2, face: "doubt", dur: 0.9 }, { t: T.basah - 0.15, face: "surprise", dur: 0.9 }, { t: T.basah + 0.75, face: "angry", dur: 1.4 }],
  topi: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: T.masih, face: "doubt", dur: 1.6 }, { t: T.satu + 0.2, face: "surprise", dur: 1.4 }, { t: T.sembul, hop: 0.15, dur: 0.9, laugh: true }],
};
/** the buses: everybody walks to the sand; Reno has one customer and one bottle left */
const QUEUE = T.reno4 - 0.1, join = (x: number, q: Spot): Beat[] => route([x, -1.55], [[q[0], -1.55], q], 1.08, QUEUE - 0.1);
const crowdQ: Record<string, Spot> = { sopir: [-3.4, 0.05], batik: [-2.75, 0.25], jaket: [-3.45, -0.75], ransel: [-4.1, -0.4] }, NEAR: Spot = [-2.0, -0.95];
const busy: Record<string, Beat[]> = {
  parkir: [{ t: BUS - 1, attend: [6.6, 1, -14], amt: 0.8 }, { t: BUS, point: [6.6, 1.2, -12], dur: 1.6, hand: "r", lean: 6 }, { t: BUS + 0.1, face: "surprise", dur: 1.6 }, ...pace([2.6, -4.9], [6.4, -5.1], 1.0, T.masuk - 0.4, IRIS[1])],
  sopir: pace([8.6, -5.2], [4.4, -5.4], 1.0, BUS - 1, QUEUE), batik: pace([2.6, -3.95], [7.4, -3.95], 1.0, BUS - 1, QUEUE), jaket: pace([7.6, -2.3], [4.4, -1.9], 0.95, BUS - 1, QUEUE),
  ransel: [...route([-6.8, -2.35], [crowdQ.ransel], 0.95, BUS + 0.6), { t: T.lagi1, face: "surprise", dur: 1.2 }, { t: T.lagi3, hop: 0.16, dur: 1.4, laugh: true }],
  topi: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: T.tiga, attend: [6.6, 1, -10], amt: 0.7 }, { t: T.tiga + 0.1, face: "surprise", dur: 1.6 }, { t: T.pasirS, attend: "wahyu", amt: 0.8 }, { t: T.lagi1 + 0.1, face: "surprise", dur: 1.2 }, { t: T.lagi3 - 0.2, hop: 0.2, dur: 1.4, laugh: true }],
  pembeli: [{ t: 0, attend: "reno", amt: 0.8 }, { t: T.reno4, face: "doubt", dur: 1.6 }, { t: T.kosong - 0.2, face: "angry", dur: 2 }], kelola: [{ t: 0, attend: [6.6, 1, -10], amt: 0.7 }, { t: T.tiga, face: "surprise", dur: 1.8 }, { t: T.reno4, attend: "reno", amt: 0.8 }, { t: T.tapi, face: "doubt", dur: 1.8 }, { t: T.wahyu2, attend: "wahyu", amt: 0.8 }, { t: T.lagi1, face: "surprise", dur: 1.6 }, { t: T.lagi3, face: "laugh", dur: 2 }],
  wahyu: [{ t: 0, attend: [6.6, 1, -10], amt: 0.7 }, op(BUS - 1, T.wahyu2 - 0.3, P_R, P_L, 5), { t: T.tiga, face: "surprise", dur: 1.6 }, { t: T.reno4, attend: [WX, 0.7, 0.4], amt: 0.7 }, { t: T.reno4, face: "focus", dur: 3 }, { t: T.wahyu2 - 0.1, attend: "reno", amt: 0.5 }, { t: T.wahyu2 - 0.1, face: "smug", dur: 0.9 }, { t: T.wahyu2 + 0.8, face: "proud", dur: 1.2 }, op(T.pasirS - 0.15, IRIS[1] + 1, P_R, P_L, 5), { t: T.pasirS, face: "focus", dur: 1.4 }, { t: T.lagi1, face: "laugh", dur: 4 }],
  reno: [{ t: 0, attend: [6.6, 1, -10], amt: 0.8 }, { t: BUS, face: "surprise", dur: 1.5 }, { t: T.masuk - 0.2, face: "panic", dur: 1.3 }, op(T.reno4 - 0.3, T.tapi + 0.45, BOTTLE_G, R_SIDE, -3), { t: T.reno4 - 0.3, attend: [RX, 0.7, 0.4], amt: 0.8 }, { t: T.reno4 - 0.1, face: "worried", dur: 1.0 }, { t: T.akhir, face: "panic", dur: 1.2 }, { t: T.kosong - 0.15, face: "regret", dur: 1.6 }, { t: T.lagi1, attend: "wahyu", amt: 0.8 }, { t: T.lagi1, face: "surprise", dur: 2 }],
};
/** the passengers walk past Reno to the sand */
const queue: Record<string, Beat[]> = { ...busy, sopir: [...join(1.9, crowdQ.sopir), { t: T.pasirS, face: "laugh", dur: 5 }], batik: [...join(2.9, crowdQ.batik), { t: T.lagi1, face: "laugh", dur: 5 }], jaket: [...join(4.6, crowdQ.jaket), { t: T.lagi2 + 0.4, face: "surprise", dur: 2 }] };
/** the sieve before the counter */
const shake: Record<string, Beat[]> = {
  wahyu: [{ t: 0, attend: [WX, 0.9, 0.5], amt: 0.7 }, op(CUT_END - 1, WON + 1, SIEVE_G(1), SIEVE_G(-1), 4), { t: CUT_END - 0.1, face: "focus", dur: 0.9 }, { t: T.rontok - 0.4, face: "proud", dur: 2.4 }], reno: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: CUT_END, face: "regret", dur: 3.2 }],
  topi: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: T.rontok - 0.2, face: "surprise", dur: 1.6 }], ransel: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: T.butiran, face: "laugh", dur: 3 }], sopir: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: T.rontok, face: "laugh", dur: 2 }], parkir: pace([2.6, -4.9], [6.4, -5.1], 1.0, CUT_END - 2, WON),
};
/** the shop opens */
const WN: Spot = [-0.55, -2.35], KN: Spot = [0.62, -2.5], RN: Spot = [1.5, -1.7];
const won: Record<string, Beat[]> = {
  wahyu: [{ t: 0, attend: [0, 2.6, -3.5], amt: 0.7 }, { t: WON - 0.2, face: "surprise", dur: 1.1 }, { t: T.wahyuW - 0.2, face: "laugh", dur: 1.6 }, { t: T.wahyuW - 0.15, hop: 0.2, dur: 1.0, laugh: true }], kelola: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: WON - 0.1, point: [0, 2.0, -3.4], dur: 1.3, hand: "l", lean: 7 }, { t: WON - 0.1, face: "proud", dur: 2 }], reno: [{ t: 0, attend: [0, 2.6, -3.5], amt: 0.8 }, { t: WON - 0.2, face: "regret", dur: 1.2 }, { t: T.wahyuW - 0.1, face: "sheepish", dur: 1.4 }],
  topi: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: T.wahyuW - 0.1, hop: 0.2, dur: 1.1, laugh: true }], ransel: [{ t: 0, attend: "wahyu", amt: 0.8 }, { t: WON, face: "laugh", dur: 2 }], jaket: pace([5.6, -2.2], [2.9, -2.1], 0.95, WON - 1, NEXT), batik: pace([-6.4, -2.6], [-3.0, -2.6], 0.95, WON - 2, NEXT),
};
/** the next day: Reno comes across the paving with a sack */
const RA: Spot = [3.6, -0.15], RB: Spot = [0.02, -0.25];
const next: Record<string, Beat[]> = {
  wahyu: [{ t: 0, attend: [WX, 0.7, 0.4], amt: 0.7 }, op(NEXT - 1, T.kang - 0.1, P_R, P_L, 5), { t: NEXT, face: "focus", dur: 1.2 }, { t: T.reno5, attend: "reno", amt: 0.9 }, { t: T.reno5 + 0.1, face: "surprise", dur: 1.4 }, { t: T.panggul + 0.9, face: "doubt", dur: 3 }, { t: T.kang + 0.1, stance: "chest" }],
  reno: [{ t: NEXT - 0.7, walk: RB, dur: 3.4 }, { t: 0, attend: "wahyu", amt: 0.8 }, op(NEXT - 2, TOTAL + 1, (t) => { const p = sackAt(t) ?? [1, 1.1, 0]; return [p[0] + 0.05, p[1] + 0.08, p[2] + 0.12]; }, R_SIDE, -5), { t: NEXT - 0.2, face: "worried", dur: 1.9 }, { t: T.panggul + 0.35, face: "sheepish", dur: 1.5 }, ...say(ix('"Kang,'), ix('bisa?"'), 23), { t: T.kang + 0.15, face: "worried", dur: 1.1 }, { t: T.bangun, face: "sheepish", dur: 1.6 }],
  kelola: [{ t: 0, attend: "reno", amt: 0.7 }, { t: NEXT, face: "doubt", dur: 3 }], topi: [{ t: 0, attend: "reno", amt: 0.7 }, { t: T.reno5, face: "surprise", dur: 2 }], jaket: pace([6.2, -2.3], [2.2, -1.9], 0.9, NEXT - 2, TOTAL), parkir: pace([5.0, -4.6], [9.4, -4.9], 1.0, NEXT - 3, TOTAL), ransel: pace([-6.8, -2.35], [-2.0, -2.35], 0.95, NEXT - 2, TOTAL),
};
const SEEDS: Record<string, number> = { wahyu: 41, reno: 77, kelola: 63, pembeli: 28, ransel: 95, jaket: 116, parkir: 133, topi: 149, sopir: 171, batik: 188 };
const WHO: Record<string, Omit<Member, "at" | "name">> = { wahyu: { person: WAHYU, W: 0.49, tempo: 1.0 }, reno: { person: RENO, W: 0.52, tempo: 0.88 }, kelola: { person: KELOLA, W: 0.48, tempo: 1.1 }, ...Object.fromEntries(Object.entries(CROWD).map(([n, [, W, person]]) => [n, { person, W }])) };
const play = (tracks: Record<string, Beat[]>, places: Record<string, Spot>) => { const members: Member[] = Object.entries(places).map(([name, at]) => ({ name, at, ...WHO[name], seed: SEEDS[name], lively: true, loose: true })); return makeCast(members, tracks, SOLIDS); };
const HOME = { ransel: CROWD.ransel[0], jaket: CROWD.jaket[0], parkir: CROWD.parkir[0], batik: CROWD.batik[0], pembeli: CROWD.pembeli[0], topi: CROWD.topi[0] };
const SCENES: [number, ReturnType<typeof makeCast>][] = [
  [-Infinity, play(main, { wahyu: W0, reno: R0, kelola: K0, ...HOME })],
  [PREP, play(wash, { wahyu: WASH, topi: [-9.6, -1.6] })], [SIEVE, play(sift, { wahyu: AYAK, topi: [-9.6, -1.6] })],
  [BACK, play(heat, { wahyu: W0, reno: R0, kelola: K0, ...HOME })],
  [BUS, play(busy, { wahyu: W0, reno: R0, kelola: K0, pembeli: HOME.pembeli, topi: HOME.topi, ransel: HOME.ransel, parkir: [2.6, -4.9], sopir: [8.6, -5.2], batik: [2.6, -3.95], jaket: [7.6, -2.3] })],
  [QUEUE, play({ ...queue, ransel: [...route([-5.4, -1.2], [crowdQ.ransel], 0.9, QUEUE), ...busy.ransel.slice(1)] }, { wahyu: W0, reno: R0, kelola: K0, pembeli: HOME.pembeli, topi: NEAR, ransel: [-5.4, -1.2], parkir: [2.6, -4.9], sopir: [1.9, -1.55], batik: [2.9, -1.55], jaket: [4.6, -1.55] })],
  [CUT_END, play(shake, { wahyu: W0, reno: R0, topi: NEAR, ransel: crowdQ.ransel, sopir: crowdQ.sopir, parkir: [2.6, -4.9] })],
  [WON, play(won, { wahyu: WN, kelola: KN, reno: RN, topi: [-1.5, -1.75], ransel: [-2.4, -2.3], jaket: [5.6, -2.2], batik: [-6.4, -2.6] })],
  [NEXT, play(next, { wahyu: W0, reno: RA, kelola: [1.5, -2.8], topi: HOME.topi, jaket: HOME.jaket, parkir: HOME.parkir, ransel: HOME.ransel })],
];
const now = (t: number) => SCENES.filter(([a]) => t >= a).pop()![1];
/** one cast for the whole clock: each scene has its own people and places */
export const cast: ReturnType<typeof makeCast> = { members: SCENES[0][1].members, place: (n, t) => { const c = now(t); return (c.members.some((m) => m.name === n) ? c : (SCENES.find(([a, k]) => a > t && k.members.some((m) => m.name === n)) ?? SCENES[0])[1]).place(n, t); }, actors: (t, c) => now(t).actors(t, c) };

/** the board on the prize's roof (B153: whole in the frame or out of it) */
export const BOARD = { at: [0, 4.78, -3.72] as Pt, w: 2.3, h: 0.62 };
export const SIGNS = [{ id: "KIOS KOSONG", corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [BOARD.at[0] + (a * BOARD.w) / 2, BOARD.at[1] + (b * BOARD.h) / 2, BOARD.at[2]]) as [number, number, number][] }];

// ---------- the camera (one stop per thing the voice names) ----------
const cam = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov = 40): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz), fov });
export const HOOK_CAM = cam(-0.75, 1.75, 4.5, -1.1, 0.96, -0.15);
/** B189, B204: in one place the camera glides to the next thing named and stays at least 0.8 s; it cuts to the aerials, the steep inserts and the other places */
export const shots: Shot[] = [
  { from: 0, target: "Kang Wahyu menggoreng (the sand runs out of the pail)", size: "medium", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.025), ease: "in" },
  { from: T.kerupuk - 0.1, target: "kerupuknya pakai pasir (steep insert: the flat crackers fall on the sand)", size: "insert", a: cam(-1.0, 2.05, 1.35, -1.1, 0.68, 0.12), b: cam(-1.03, 1.98, 1.25, -1.1, 0.68, 0.12), ease: "lin" },
  { from: T.dua - 0.1, target: "Dua penjual berebut (both woks, the prize between them)", size: "wide", a: cam(0.0, 1.75, 10.2, 0.0, 1.45, -0.4, 44), b: cam(0.0, 1.75, 9.9, 0.0, 1.45, -0.4, 44), ease: "lin" },
  { from: T.kios - 0.1, target: "satu kios rest area (aerial: the shops, the bus park, the toll bridge)", size: "aerial", a: cam(-2.8, 8.9, 11.9, 1.0, 0.8, -5.0, 60), b: cam(-2.5, 8.5, 11.3, 1.0, 0.8, -5.0, 60), ease: "lin" },
  { from: T.bang - 0.1, target: "Bang Reno memakai minyak (low, the oil glitters)", size: "medium", a: cam(0.75, 0.75, 4.75, 1.12, 1.02, -0.2), b: cam(0.8, 0.78, 4.6, 1.12, 1.02, -0.2), ease: "lin" },
  { from: T.laku - 0.12, target: "yang paling laku menang (the keeper points at the shop)", size: "wide", a: cam(0.0, 1.5, 7.3, 0.0, 1.95, -2.6, 46), b: cam(0.0, 1.5, 7.0, 0.0, 2.0, -2.6, 46), ease: "io" },
  { from: T.menang + 1.35, target: "Reno ngakak (he sees the sand and roars)", size: "close", a: cam(0.8, 1.3, 3.75, 1.1, 1.05, -0.4), b: cam(0.82, 1.3, 3.65, 1.1, 1.05, -0.4), ease: "lin" },
  { from: T.itu - 0.12, glide: 0.6, target: "Itu kerupuk apa adukan semen? (he points across at the sand)", size: "medium", a: cam(0.1, 1.6, 6.9, 0.05, 0.6, -0.3, 44), b: cam(0.08, 1.6, 6.75, 0.03, 0.6, -0.3, 44), ease: "lin" },
  { from: T.diam - 0.1, glide: 0.6, target: "Wahyu diam saja", size: "close", a: cam(-0.75, 1.35, 3.6, -1.08, 1.06, -0.4), b: cam(-0.77, 1.35, 3.5, -1.08, 1.06, -0.4), ease: "lin" },
  { from: T.cuci0 - 0.1, target: "Pasirnya sudah ia cuci (the morning, at the tap)", size: "medium", a: cam(-6.0, 1.7, 4.55, -6.35, 0.92, -0.1), b: cam(-6.05, 1.68, 4.4, -6.35, 0.92, -0.1), ease: "lin" },
  { from: T.jemur - 0.12, target: "jemur (steep insert: the sand on its mat in the sun)", size: "insert", a: cam(-8.0, 2.9, 2.1, -8.2, 0, 0.7), b: cam(-8.2, 2.9, 2.1, -8.35, 0, 0.7), ease: "lin" },
  { from: T.ayak + 0.12, target: "lalu ayak", size: "medium", a: cam(-4.7, 1.2, 4.5, -5.0, 0.92, -0.1), b: cam(-4.72, 1.2, 4.4, -5.0, 0.92, -0.1), ease: "lin" },
  { from: T.butir - 0.1, glide: 0.5, target: "tinggal butiran kasar (insert: the coarse grains in the sieve)", size: "insert", a: cam(-4.85, 1.62, 0.92, -5.0, 0.93, 0.05), b: cam(-4.87, 1.58, 0.86, -5.0, 0.93, 0.05), ease: "lin" },
  { from: T.wajan - 0.1, target: "Wajan Reno mendesis", size: "medium", a: cam(1.4, 1.75, 4.6, 1.1, 0.96, -0.15), b: cam(1.38, 1.75, 4.45, 1.1, 0.96, -0.15), ease: "lin" },
  { from: T.mekar1 - 0.12, glide: 0.5, target: "kerupuknya langsung mekar (insert: the oil)", size: "insert", a: cam(1.3, 1.65, 1.55, 1.1, 0.7, 0.1), b: cam(1.28, 1.62, 1.45, 1.1, 0.7, 0.1), ease: "lin" },
  { from: T.dipasir - 0.1, target: "Di pasir Wahyu kerupuknya masih tipis dan keras (insert: one flat cracker on the paddle)", size: "insert", a: cam(-1.4, 1.5, 1.8, -1.1, 0.75, 0.1), b: cam(-1.3, 1.36, 1.5, -1.08, 0.78, 0.1), ease: "io" },
  { from: T.mentah - 0.12, target: "Masih mentah, Kang! (he waves his swollen cracker)", size: "close", a: cam(0.6, 1.3, 3.75, 0.92, 1.05, -0.4), b: cam(0.62, 1.3, 3.65, 0.92, 1.05, -0.4), ease: "lin" },
  { from: T.lewat - 0.1, glide: 0.5, target: "Lewat dua puluh detik (Wahyu waits)", size: "medium", a: cam(-0.8, 1.6, 4.6, -1.1, 0.95, -0.2), b: cam(-0.82, 1.58, 4.4, -1.1, 0.95, -0.2), ease: "lin" },
  { from: T.pinggir - 0.12, glide: 0.6, target: "pinggirnya mulai melengkung (insert: the edges bend up)", size: "insert", a: cam(-1.0, 1.34, 1.15, -1.1, 0.7, 0.16), b: cam(-1.02, 1.28, 1.05, -1.1, 0.7, 0.16), ease: "lin" },
  { from: T.satu - 0.12, target: "satu per satu menggembung, menyembul dari pasir (from the wok's rim)", size: "insert", a: cam(-1.34, 1.06, 1.8, -1.1, 0.85, 0.08), b: cam(-1.0, 1.06, 1.7, -1.1, 0.87, 0.08), ease: "lin" },
  { from: T.pasir2E - 0.02, target: "(Reno sees it)", size: "close", a: cam(0.8, 1.3, 3.75, 1.1, 1.05, -0.4), b: cam(0.82, 1.3, 3.68, 1.1, 1.05, -0.4), ease: "lin" },
  { from: T.reno3 - 0.08, glide: 0.55, target: "Reno cepat-cepat membungkus dagangannya", size: "medium", a: cam(1.75, 1.5, 5.0, 1.55, 0.98, -0.2, 42), b: cam(1.72, 1.5, 4.85, 1.52, 0.98, -0.2, 42), ease: "lin" },
  { from: T.kertas - 0.1, glide: 0.6, target: "Kertasnya makin lama makin tembus (insert: the paper)", size: "insert", a: cam(1.16, 1.5, 1.0, 1.1, 0.9, -0.18), b: cam(1.14, 1.47, 0.92, 1.1, 0.9, -0.18), ease: "lin" },
  { from: T.basah - 0.12, glide: 0.6, target: "basah oleh minyak (the buyer's face)", size: "medium", a: cam(1.95, 1.35, 4.95, 1.72, 1.0, -0.1), b: cam(1.93, 1.35, 4.8, 1.72, 1.0, -0.1), ease: "lin" },
  { from: T.lalu2 - 0.1, target: "Lalu tiga bus wisata (low: three noses come side by side)", size: "wide", a: cam(5.7, 0.45, 3.6, 6.5, 2.7, -9.0, 60), b: cam(6.0, 0.45, 3.2, 6.5, 2.7, -9.0, 60), ease: "lin" },
  { from: T.masuk - 0.1, target: "masuk bersamaan (aerial: the bus park fills)", size: "aerial", a: cam(-1.8, 9.4, 11.0, 2.6, 0.5, -5.2, 60), b: cam(-1.4, 9.0, 10.4, 2.6, 0.5, -5.2, 60), ease: "lin" },
  { from: T.reno4 - 0.1, target: "Reno menuang botol minyak terakhirnya", size: "medium", a: cam(0.8, 1.1, 4.75, 1.14, 0.98, -0.2), b: cam(0.83, 1.1, 4.6, 1.14, 0.98, -0.2), ease: "lin" },
  { from: T.tapi - 0.1, glide: 0.5, target: "wajannya tetap setengah kosong (insert: the low oil)", size: "insert", a: cam(1.0, 1.95, 1.35, 1.1, 0.66, 0.1), b: cam(1.02, 1.88, 1.25, 1.1, 0.66, 0.1), ease: "lin" },
  { from: T.kosongE - 0.3, target: "(Reno's face over the empty wok)", size: "close", a: cam(1.4, 1.3, 3.75, 1.1, 1.05, -0.4), b: cam(1.38, 1.3, 3.68, 1.1, 1.05, -0.4), ease: "lin" },
  { from: T.wahyu2 - 0.1, glide: 0.65, target: "Wahyu tidak menambah apa-apa (his hands are empty)", size: "medium", a: cam(-1.1, 1.4, 4.9, -1.25, 1.0, -0.4), b: cam(-1.12, 1.4, 4.75, -1.25, 1.0, -0.4), ease: "lin" },
  { from: T.pasirS - 0.1, target: "Pasir yang sama menggoreng (steep insert)", size: "insert", a: cam(-1.0, 2.05, 1.35, -1.1, 0.68, 0.12), b: cam(-1.03, 1.95, 1.22, -1.1, 0.68, 0.12), ease: "lin" },
  { from: T.lagi2 - 0.14, target: "lagi, lagi, dan lagi (the crackers fly into a hill, the queue laughs)", size: "wide", a: cam(-1.3, 1.25, 9.2, -1.4, 1.4, -0.2, 44), b: cam(-1.32, 1.2, 8.95, -1.42, 1.45, -0.2, 44), ease: "lin" },
  { from: T.rahasia + 0.06, target: "(under the card)", size: "wide", a: cam(-1.32, 1.2, 8.95, -1.42, 1.45, -0.2, 44) },
  { from: T.butiran - 0.1, target: "Butirannya kasar (the sieve before his chest)", size: "medium", a: cam(-0.8, 1.35, 4.6, -1.1, 0.95, -0.2), b: cam(-0.82, 1.35, 4.5, -1.1, 0.95, -0.2), ease: "lin" },
  { from: T.rontok - 0.32, glide: 0.5, target: "rontok begitu diayak (insert from below: the sand falls, the crackers stay)", size: "insert", a: cam(-0.95, 0.82, 1.85, -1.1, 0.96, 0.02), b: cam(-0.97, 0.84, 1.75, -1.1, 0.96, 0.02), ease: "lin" },
  { from: T.kiosnya - 0.1, target: "Kiosnya jatuh ke Wahyu (the shutter goes up, the board has new words)", size: "wide", a: cam(0.1, 1.5, 6.2, 0.0, 2.2, -3.2, 46), b: cam(0.1, 1.5, 5.7, 0.0, 2.3, -3.2, 46), ease: "io" },
  { from: T.besok - 0.1, target: "Besoknya Reno datang memanggul sekarung pasir (low, along with him)", size: "medium", a: cam(2.3, 0.8, 5.1, 2.6, 0.85, -0.2), b: cam(0.75, 0.85, 5.1, 0.65, 0.88, -0.2), ease: "lin" },
  { from: T.kang - 0.1, glide: 0.5, target: "Kang, ini pasir bangunan, bisa? (the sack beside his hopeful face)", size: "close", a: cam(0.1, 1.35, 4.2, 0.0, 1.04, -0.2), b: cam(0.12, 1.33, 3.9, 0.05, 1.05, -0.2), ease: "io" },
  { from: T.wahyu3 - 0.1, target: "Wahyu menggeleng, lalu menuang pasirnya sendiri (the first picture again)", size: "medium", a: HOOK_CAM },
];
