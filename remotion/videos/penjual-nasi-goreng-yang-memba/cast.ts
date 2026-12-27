/* Penjual Nasi Goreng yang Membakar Wajan Barunya: the cast, the blocking and the shot list (pure, no React), on the ricks3 kit.
   A made-up story with one true fact. Two fried-rice sellers side by side in the night market before a city station want one place: the stall at the station's door.
   Cak Imron (left) burns his new wok black with thin oil; Bang Dedi (right) keeps his shining. The egg sticks to the shining one, and it rusts overnight.
   From above (x to the right, z to the camera): two tents, x -3.3 .. -0.7 and 0.7 .. 3.3, z -1.9 .. 0.35; each stove stands before its tent at x -1.5 / 1.5, z 0.95, its
   cook on the outer side, buyers on the inner side. Between the tents one sees the empty prize stall (z -6.6), the street (z -11), the station and the railway on its arches (z -15).
   Four scenes on one clock: the evening (0), the late night (Malamnya), the morning (Paginya), the next evening (Besoknya). All times come from the voice (words.json) by word. */
import * as THREE from "three";
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

const X = WORDS as { w: string; a: number; b: number }[];
/** the index / the start / the end of the n-th time the voice says a word (words.json) */
const ix = (w: string, n = 0) => { const hit = X.map((x, i) => (x.w === w ? i : -1)).filter((i) => i >= 0)[n]; if (hit === undefined) throw new Error(`the voice does not say ${w} (${n})`); return hit; };
export const wa = (w: string, n = 0) => X[ix(w, n)].a, wb = (w: string, n = 0) => X[ix(w, n)].b;
export const LOOP_AT = X[X.length - 1].b, TOTAL = LOOP_AT + 0.7;
/** the loop: from here to the end the picture is the hook's own place in the seconds BEFORE frame 0 (time runs up to 0) */
export const LOOP_IN = wa("Imron", 2) - 0.1;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const sm = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
export const span = (t: number, a: number, b: number) => c01((t - a) / (b - a));

/** the story's moments (words of words.json); tawa1 and tawa2 are the two laughs of the voice */
export const T = {
  bakar: wa("membakar"), wajan: wa("wajan"), gosong: wa("gosong."), gosongE: wb("gosong."), di: wa("Di"), dedi: wa("Bang"), jual: wa("jual"), yang: wa("Yang"), lapak: wa("lapak"), stasiun: wa("stasiun."), stasiunE: wb("stasiun."),
  tawa1: 8.94, belum: wa('"Belum'), kok: wa("kok"), cakE: wb('Cak?"'), imron2: wa("Imron", 1), besar: wa("membesarkan"), api: wa("api."), wajannya: wa("Wajannya"), cokelat: wa("mencokelat,"), biru: wa("membiru,"), hitam: wa("menghitam."), hitamE: wb("menghitam."), oles: wa("oles"), minyak: wa("minyak"), lagi: wa("dibakar"), tiga: wa("Tiga"), kaliE: wb("kali!"),
  wajanD: wa("Wajan"), kinclong: wa("kinclong."), pembeli: wa("Pembeli"), cermin: wa("bercermin"), situE: wb("situ."), telur: wa("Telur"), masuk: wa("masuk."), lengket: wa("Lengket!"), kerok: wa("mengeroknya,"), hancur: wa("hancur."), hancurE: wb("hancur."), nasi: wa("Nasinya"), nempel: wa("menempel"), gumpalE: wb("segumpal."),
  tawa2: 36.72, sodor: wa("menyodorkan"), abstrak: wa('"Telur'), menu: wa("Menu"), baruE: wb('baru!"'), diHitam: wa("Di", 1), telurnya: wa("telurnya", 1), luncur: wa("meluncur"), piring: wa("piring."), piringE: wb("piring."),
  malam: wa("Malamnya,"), gosok: wa("menggosok"), kilap: wa("mengilap,"), tinggal: wa("lalu", 1), basah: wa("basah."), pagi: wa("Paginya,"), wajanP: wa("wajan", 2), oranye: wa("oranye."),
  kelola: wa("Pengelola"), usap: wa("mengusap"), dariD: wa("Dari"), jari: wa("jarinya"), oranye2: wa("oranye.", 1), dariI: wa("Dari", 1), bersih: wa("bersih."), bersihE: wb("bersih."),
  rahasia: wa("Rahasianya,"), baja: wa("baja"), lengket2: wa("lengket", 0), karat: wa("berkarat."), minyak2: wa("Minyak"), panas: wa("dipanaskan"), keras: wa("mengeras"), tempel: wa("menempel", 1), lapisan: wa("Lapisan"), tahan: wa("menahan"), telurC: wa("telur"), lepas: wa("lepas."), lepasE: wb("lepas."),
  jatuh: wa("Lapak"), keImron: wa("jatuh"), besok: wa("Besoknya,"), datang: wa("datang"), peluk: wa("memeluk"), tolong: wa('"Cak,'), gosongkan: wa("gosongkan"), punyaE: wb('punyaku!"'), nyala: wa("menyalakan"),
};
/** the scenes, each its own set state on the one clock */
export const LATE = T.malam - 0.1, DAWN = T.pagi - 0.1, NEXT = T.besok - 0.1;
export type Phase = "ramai" | "sepi" | "pagi";
export const phaseAt = (t: number): Phase => t >= LATE && t < DAWN ? "sepi" : t >= DAWN && t < NEXT ? "pagi" : "ramai";
/** the card covers the frame between these times; it opens out of Imron's black wok */
export const IRIS = [T.rahasia - 0.42, T.rahasia + 0.05] as const, CUT_END = T.jatuh - 0.1;
export const inCut = (t: number) => t >= IRIS[0] && t < CUT_END;

// ---------- the people (new for this video) ----------
const base = { skin: "#ffffff", face: "ricks", detail: true } as const;
export const IMRON: Person = { ...base, face: "ricks", role: "penjual", head: "lonjong", headAspect: 0.92, eyeSize: 1.06, eyeGap: 0.9, eyeHigh: 0.3, lids: 0.36, mouthW: 0.92, mark: "codet", brow: "tebal", hair: "cepak", hairColor: "#1a1512", hat: "peci", hatColor: "#17151d", shirt: "#ffc93a", shirt2: "#1f7f78", garment: "apron", pants: "#4a2f5c", shoe: "#6b3a22", build: "slim", rag: "#f4efe4" };
export const DEDI: Person = { ...base, face: "ricks", role: "juru_masak", head: "lebar", headAspect: 0.88, eyeSize: 1.2, eyeGap: 1.16, eyeHigh: -0.35, lids: 0, mouthW: 1.3, brow: "lengkung", hair: "sapuan", hairColor: "#5a2f1a", hat: "chef", hatColor: "#ffffff", shirt: "#eaf3ff", shirt2: "#e2324a", garment: "apron", pants: "#23345c", shoe: "#1c1c22", build: "round" };
export const PENGELOLA: Person = { ...base, face: "ricks", role: "petugas", head: "kotak", headAspect: 0.98, eyeSize: 0.82, eyeGap: 1.02, eyeHigh: 0.85, lids: 0.18, mouthW: 1.08, mark: "tahi", brow: "lurus", hair: "belah", hairColor: "#2a1d18", shirt: "#6fbf6a", shirt2: "#e9f4d8", garment: "service", pants: "#3a3d2c", shoe: "#2a201a", build: "normal", idcard: "#ff9f1e" };
const P = (o: Omit<Person, "skin" | "face">): Person => ({ ...base, ...o });
const IBU = P({ role: "warga", lashes: true, head: "bulat", eyeSize: 0.96, eyeGap: 1.1, eyeHigh: 0.1, lids: 0.28, mouthW: 0.84, brow: "lengkung", hijab: "#ff8a5c", hair: "bald", hairColor: "#222", shirt: "#6a4fc0", shirt2: "#ffe3a8", garment: "gamis", pants: "#33303c", shoe: "#c9a24e", build: "normal" });
export const ANAK_MUDA = P({ role: "mahasiswa", head: "lancip", headAspect: 0.96, eyeSize: 1.28, eyeGap: 1.0, eyeHigh: 0.55, lids: 0.1, mouthW: 0.98, mark: "bintik", brow: "pendek", hair: "jambul", hairColor: "#20160f", shirt: "#ff5f8a", shirt2: "#ffd8e2", garment: "jacket", pants: "#38507a", shoe: "#f2efe6", build: "slim" });
const EXTRAS: [string, [number, number], number, Person][] = [
  ["pegawai", [-5.6, -2.7], 0.48, P({ role: "pegawai", head: "lonjong", eyeSize: 0.8, eyeGap: 0.86, eyeHigh: -0.8, lids: 0.12, mouthW: 1.2, brow: "garis", hair: "short", hairColor: "#141116", shirt: "#bfe3f7", shirt2: "#7fb4d4", garment: "buttons", pants: "#2c3347", shoe: "#17161b", build: "normal", tie: "#c2263f" })],
  ["kurir", [5.4, -3.4], 0.47, P({ role: "kurir", head: "bulat", eyeSize: 1.12, eyeGap: 1.22, eyeHigh: 0.75, lids: 0.3, mouthW: 0.82, brow: "kacang", hair: "acak", hairColor: "#33211a", hat: "cap", hatColor: "#2f6fe0", shirt: "#2f6fe0", shirt2: "#dfe9ff", garment: "jacket", pants: "#22242c", shoe: "#e9e4d6", build: "slim", backpack: "#ff7a2e" })],
  ["satpam", [-2.9, -8.5], 0.49, P({ role: "satpam", head: "kotak", eyeSize: 0.9, eyeGap: 1.2, eyeHigh: 0.2, lids: 0.4, mouthW: 1.24, stubble: true, brow: "tebal", hair: "cepak", hairColor: "#18130f", hat: "police", hatColor: "#23262f", shirt: "#f3f1ea", shirt2: "#23262f", garment: "service", pants: "#23262f", shoe: "#101014", build: "round", badge: true })],
  ["pelajar", [3.6, -5.15], 0.42, P({ role: "pelajar", head: "lancip", headAspect: 0.84, eyeSize: 1.3, eyeGap: 0.88, eyeHigh: -0.5, lids: 0, mouthW: 0.9, mark: "lesung", brow: "pendek", hair: "fringe", hairColor: "#1c130e", shirt: "#fdfcf6", shirt2: "#d9dfe8", garment: "school", pants: "#7a3140", shoe: "#1a1a1f", build: "slim", backpack: "#34b7a0" })],
  ["bapak", [5.8, -4.6], 0.5, P({ role: "warga", head: "lebar", headAspect: 1.04, eyeSize: 0.76, eyeGap: 0.98, eyeHigh: 0.4, lids: 0.22, mouthW: 1.0, brow: "lurus", mustache: true, hair: "belah", hairColor: "#2b211c", shirt: "#c44fd0", shirt2: "#f3c8f7", garment: "buttons", pants: "#5a5040", shoe: "#30241c", build: "round" })],
  ["sopir", [-4.75, -1.35], 0.48, P({ role: "sopir", head: "kotak", headAspect: 0.86, eyeSize: 1.0, eyeGap: 0.82, eyeHigh: -0.2, lids: 0.34, mouthW: 1.32, mark: "tahi", brow: "garis", hair: "undercut", hairColor: "#251a12", hat: "cap", hatColor: "#e2483a", shirt: "#8fd46a", shirt2: "#3f7f2c", garment: "tee", pants: "#3b3f55", shoe: "#8a5c36", build: "normal" })],
  ["warga", [4.75, -1.35], 0.47, P({ role: "warga", head: "lonjong", headAspect: 1.02, eyeSize: 1.22, eyeGap: 1.12, eyeHigh: 0.95, lids: 0.05, mouthW: 1.16, brow: "kacang", hair: "jabrik", hairColor: "#17110f", shirt: "#ff8f2a", shirt2: "#7a2f10", garment: "tee", pants: "#2f4f4a", shoe: "#ded6c4", build: "slim" })],
  ["remaja", [-4.9, -4.4], 0.45, P({ role: "mahasiswa", head: "bulat", headAspect: 0.9, eyeSize: 0.86, eyeGap: 1.24, eyeHigh: -0.65, lids: 0.16, mouthW: 1.1, stubble: true, brow: "lengkung", hair: "keriting", hairColor: "#6b3f22", hat: "beanie", hatColor: "#2fb39a", shirt: "#f2e2b8", shirt2: "#b98a3a", garment: "tee", pants: "#51306a", shoe: "#26262e", build: "slim" })],
];

// ---------- places ----------
export const STOVE = { i: [-1.5, 0.95] as [number, number], d: [1.5, 0.95] as [number, number] }, TOP = 0.66;
export const TENTS: { x: [number, number]; z: [number, number] }[] = [{ x: [-3.3, -0.7], z: [-1.9, 0.35] }, { x: [0.7, 3.3], z: [-1.9, 0.35] }];
export const PRIZE = { x: [-1.35, 1.35] as [number, number], z: [-7.6, -5.7] as [number, number] };
const wrap = (v: number, n = 44) => ((v % n) + n) % n;
/** the traffic on the street between the market and the station */
export const MOVERS: { id: string; kind: "angkot" | "motor"; look: number; at: (t: number) => [number, number] }[] = [
  { id: "motor1", kind: "motor", look: 0, at: (t) => [-22 + wrap(1.9 * t + 24), -10.2] }, { id: "angkot1", kind: "angkot", look: 0, at: (t) => [-22 + wrap(1.9 * t + 17), -10.3] }, { id: "motor2", kind: "motor", look: 1, at: (t) => [-22 + wrap(1.9 * t + 38), -10.2] }, { id: "motor5", kind: "motor", look: 2, at: (t) => [-22 + wrap(1.9 * t + 4), -10.2] },
  { id: "motor3", kind: "motor", look: 2, at: (t) => [22 - wrap(2.1 * t + 20), -11.9] }, { id: "angkot2", kind: "angkot", look: 1, at: (t) => [22 - wrap(2.1 * t + 32), -11.9] }, { id: "motor4", kind: "motor", look: 0, at: (t) => [22 - wrap(2.1 * t + 8), -11.9] },
];
/** the train on the arches: the front's x; one passes left to right every 22 s, in the hook too */
export const trainAt = (t: number) => -34 + 5.2 * wrap(t + 9.5, 22);
/** B140 b: ground covered by the story's own things */
/** the inlaid rose of the square, the low tables before it */
export const ROSE = { at: [0, 3.0] as [number, number], r: 1.75 }, LOW: [number, number][] = [[-3.0, 3.3], [3.05, 3.5]];
export const FILLED = [...TENTS, { x: [-1.75, 1.75] as [number, number], z: [1.4, 4.7] as [number, number] }, ...LOW.map(([x, z]) => ({ x: [x - 0.75, x + 0.75] as [number, number], z: [z - 0.7, z + 0.7] as [number, number] })), { x: PRIZE.x, z: PRIZE.z }, { x: [-90, 90] as [number, number], z: [-120, -9] as [number, number] }, { x: [-90, -5.4] as [number, number], z: [-120, 8] as [number, number] }, { x: [5.4, 90] as [number, number], z: [-120, 8] as [number, number] }, { x: [-5.4, -2.4] as [number, number], z: [-7.4, -5.2] as [number, number] }, { x: [2.4, 5.4] as [number, number], z: [-7.4, -5.2] as [number, number] }, { x: [-5.4, -3.4] as [number, number], z: [-2.4, 2.6] as [number, number] }, { x: [3.4, 5.4] as [number, number], z: [-2.4, 2.6] as [number, number] }];

// ---------- the two woks, shared with world.tsx ----------
export const RIM = 0.34, DEEP = 0.13, LONG = 0.24;
export type Wok = { p: Pt; rx: number; rz: number; side: 1 | -1 };
/** a point of the wok (its own x, height, z) in the world */
export const inWok = (w: Wok, q: Pt): Pt => { const v = new THREE.Vector3(...q).applyEuler(new THREE.Euler(w.rx, 0, w.rz)); return [w.p[0] + v.x, w.p[1] + v.y, w.p[2] + v.z]; };
export const bowl = (r: number) => DEEP * (r / RIM) ** 2;
const handle = (w: Wok) => inWok(w, [w.side * (RIM + LONG - 0.05), DEEP + 0.07, 0]);
const wob = (t: number, k: number) => Math.sin(t * k);
/** how high Imron's fire stands: 0 off, 1 a working flame, 2.6 as tall as a man */
const PUFF = [T.lagi + 0.05, T.lagi + 0.72, T.tiga + 0.05], bumpAt = (t: number, c: number, up: number, down: number) => t < c - up ? 0 : t < c ? sm((t - c + up) / up) : 1 - sm((t - c) / down);
export const fireI = (t: number) => {
  if (t < 0) return 0.95 * sm(span(t, T.nyala - TOTAL + 0.2, T.nyala - TOTAL + 0.95));
  if (t < T.besar) return 0.95;
  if (t < T.oles - 0.2) return 1.05 + 1.75 * bumpAt(t, T.api + 0.12, 0.22, 0.95);
  if (t < T.wajanD) return 0.35 + 1.75 * Math.max(...PUFF.map((p) => bumpAt(t, p, 0.14, 0.5)));
  return t >= DAWN && t < NEXT ? 0 : t >= LATE && t < DAWN ? 0 : 0.42;
};
export const fireD = (t: number) => phaseAt(t) !== "ramai" || t >= NEXT ? 0 : t > T.telur - 0.2 && t < T.nasi ? 0.6 : 0.3;
/** Imron's wok: how far its steel has turned, 0 silver, 1 brown, 2 blue, 3 black; `soot` = the scorched spot over the flame */
export const burnI = (t: number) => t < T.wajannya ? 0 : t < T.biru - 0.25 ? 1.05 * sm(span(t, T.cokelat - 0.35, T.cokelat + 0.55)) : t < T.hitam - 0.25 ? 1.05 + 0.95 * sm(span(t, T.biru - 0.25, T.biru + 0.45)) : 2 + sm(span(t, T.hitam - 0.25, T.hitamE));
export const sootI = (t: number) => 0.12 + 0.88 * sm(span(t, 0.1, T.gosong + 0.15));
/** the thin oil: wet 0..1 */
export const oilI = (t: number) => t < T.oles || t > T.wajanD ? 0 : sm(span(t, T.oles + 0.2, T.oles + 1.1)) * (1 - 0.8 * sm(span(t, T.lagi, T.tiga + 0.6)));
export const wokI = (t: number): Wok => {
  const toss = bumpAt(t, T.api + 0.1, 0.25, 0.5), tip = sm(span(t, T.telurnya - 0.1, T.luncur + 0.25)) * (1 - sm(span(t, T.piringE, T.piringE + 0.4)));
  return { p: [STOVE.i[0], TOP + 0.03 + 0.05 * toss + 0.1 * tip, STOVE.i[1]], rx: 0.46 - 0.12 * tip + 0.02 * wob(t, 2.3), rz: -0.5 * tip, side: -1 };
};
/** Dedi's yank: the wok comes off the stove with the spatula, hangs there shaking, and drops */
export const DROP = T.lengket + 1.18;
const yank = (t: number) => sm(span(t, T.lengket + 0.05, T.lengket + 0.28)) * (t < DROP - 0.1 ? 1 : 1 - span(t, DROP - 0.1, DROP) ** 2);
/** he turns the wok over: the rice stays in it */
const over = (t: number) => sm(span(t, T.nasi + 0.35, T.nempel + 0.15)) * (1 - sm(span(t, T.gumpalE + 0.5, T.gumpalE + 0.9)));
const show = (t: number) => t < T.wajanD - 0.4 || t > T.telur ? 0 : sm(span(t, T.wajanD - 0.4, T.wajanD + 0.35)) * (1 - sm(span(t, T.situE + 0.15, T.telur - 0.02)));
export const wokD = (t: number): Wok => {
  if (t >= NEXT) { const [x, z] = cast.place("dedi", t); return { p: [x, 0.64 + 0.01 * wob(t, 9), z + 0.2], rx: 1.35, rz: 0.08 * wob(t, 3), side: 1 }; }
  const s = show(t), y = yank(t), o = over(t), k = y > 0.6 ? 0.05 * wob(t, 43) : 0;
  return { p: [STOVE.d[0] + 0.02 * s + k, TOP + 0.03 + 0.42 * s + 0.3 * y + 0.34 * o, STOVE.d[1] + 0.16 * s + 0.06 * o], rx: 0.46 + 0.86 * s - 0.2 * y + 1.62 * o, rz: 0.5 * k + 0.18 * y, side: 1 };
};
/** Dedi's wok: rust 0..1, wet 0..1 */
export const rustD = (t: number) => t < DAWN ? 0 : t < NEXT ? 0.12 + 0.88 * sm(span(t, T.wajanP - 0.05, T.oranye + 0.1)) : 0.85, wetD = (t: number) => t < T.gosok || t >= DAWN + 0.9 ? 0 : t >= DAWN ? 0.5 : sm(span(t, T.kilap, T.tinggal + 0.2));
/** the spatula in Dedi's right hand (its blade's place in the wok), while it is stuck and while he scrapes */
export const scrape = (t: number): Pt => t < T.kerok - 0.1 ? [0.02, 0.03, 0.02] : [0.02 + 0.13 * wob(t, 15), 0.035, 0.03 + 0.05 * wob(t, 7.5)];
export const spatOn = (t: number) => t > T.masuk + 0.12 && t < T.nasi - 0.1;
export const spatEnd = (t: number): Pt => { const [x, , z] = inWok(wokD(t), scrape(t)), y = inWok(wokD(t), scrape(t))[1]; return [x + 0.23, y + 0.37, z + 0.1]; };
/** the egg over Dedi's wok: the hand that cracks it, and the drop */
export const CRACK = T.masuk - 0.42;
export const HAND_EGG: Pt = [1.62, 1.12, 1.02];
/** the cloth on Imron's tongs, going round in the wok */
export const wipeAt = (t: number): Pt => { const a = (t - T.oles) * 6.2; return inWok(wokI(t), [0.17 * Math.cos(a), 0.06, 0.17 * Math.sin(a)]); }, wiping = (t: number) => t > T.oles - 0.35 && t < T.lagi - 0.05;
/** Imron's egg: it skates round the black wok by itself, over the rim and into the plate the young man holds */
export const PLATE: Pt = [-0.93, 0.58, 1.06];
const GO = T.luncur + 0.12, LIP = T.luncur + 0.66, LANDS = T.piring + 0.02;
export const eggI = (t: number): { p: Pt; lie: number } | null => {
  if (t < T.diHitam - 0.1 || t >= LATE) return null;
  if (t >= LANDS) return { p: [PLATE[0], PLATE[1] + 0.03 + 0.02 * Math.abs(wob(t - LANDS, 14)) * Math.exp(-6 * (t - LANDS)), PLATE[2]], lie: 0 };
  const w = wokI(t), a = 2.4 - 5.6 * (t - T.diHitam) * (0.35 + 0.65 * sm(span(t, T.diHitam, T.telurnya))), r = 0.13;
  const ring: Pt = [r * Math.cos(a), bowl(r) + 0.012, r * Math.sin(a)], k = sm(span(t, GO, LIP)), lip: Pt = [RIM * 0.96, DEEP + 0.012, 0.04];
  if (t < LIP) return { p: inWok(w, [ring[0] + (lip[0] - ring[0]) * k, bowl(Math.hypot(ring[0] + (lip[0] - ring[0]) * k, ring[2] * (1 - k))) + 0.014, ring[2] + (lip[2] - ring[2]) * k]), lie: 1 };
  const u = span(t, LIP, LANDS), a0 = inWok(w, lip); return { p: [a0[0] + (PLATE[0] - a0[0]) * u, a0[1] + (PLATE[1] + 0.03 - a0[1]) * u + 0.42 * 4 * u * (1 - u) * 0.5, a0[2] + (PLATE[2] - a0[2]) * u], lie: 1 - u };
};
/** the plate with Dedi's egg: from his hands to the ibu */
export const plateD = (t: number): Pt | null => t < T.tawa2 - 0.1 || t >= LATE ? null : [1.96 - 0.7 * sm(span(t, T.sodor - 0.1, T.sodor + 0.6)), 0.8, 1.3];
/** the hand that wipes: the manager's finger, on Dedi's wok with his right hand, on Imron's with the left */
export const fingerAt = (t: number): { p: Pt; rust: number; side: 1 | -1 } | null => {
  if (t < T.usap - 0.3 || t > T.rahasia + 0.1) return null;
  if (t < T.jari + 1.2) { const go = t > T.jari + 0.6 ? cast.place("pengelola", t)[0] - MD[0] : 0, up = sm(span(t, T.dariD + 0.1, T.jari - 0.25)), w = inWok(wokD(t), [-0.2 + 0.1 * wob(t, 6), 0.075, 0.06 + 0.05 * wob(t, 3)]); return { p: [w[0] + (1.12 - w[0]) * up + go, w[1] + (1.14 - w[1]) * up, w[2] + (1.32 - w[2]) * up], rust: sm(span(t, T.usap, T.usap + 0.7)), side: 1 }; }
  if (t < T.dariI + 0.3) return null;
  const up = sm(span(t, T.bersih - 0.35, T.bersih + 0.05)), w = inWok(wokI(t), [0.2 + 0.07 * wob(t, 8), 0.075, 0.06]); return { p: [w[0] + (-1.12 - w[0]) * up, w[1] + (1.14 - w[1]) * up, w[2] + (1.32 - w[2]) * up], rust: 0, side: -1 };
};
/** the big key of the stall before the station: from the manager to Imron */
const HAND = T.keImron + 0.15;
export const KEY = (t: number): Pt | null => t < CUT_END - 0.1 || t >= NEXT ? null : [0.16 - 0.28 * sm(span(t, HAND, HAND + 0.4)), 0.9 + 0.12 * sm(span(t, HAND + 0.3, HAND + 0.7)), -4.32];

// ---------- the acting ----------
const say = (i: number, j: number, seed: number): Beat[] => [{ t: X[i].a - 0.05, talk: X.slice(i, j + 1).map((w) => [w.a, Math.max(w.b, w.a + 0.16), w.w.replace(/["?!.,]/g, "")] as [number, number, string]), accents: X.slice(i, j + 1).filter((_, k) => k % 2 === 1).map((w) => w.a), seed }];
const op = (t: number, until: number, grip: (t: number) => Pt, gripL?: (t: number) => Pt, lean = 3): Beat => ({ t, dur: until - t, operate: { grip, gripL, lean: () => lean, height: () => 1.04, stance: 0.3 } });
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 1): Beat[] => {
  const out: Beat[] = [], dur = Math.hypot(b[0] - a[0], b[1] - a[1]) / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const route = (from: [number, number], pts: [number, number][], v: number, t0: number): Beat[] => { let t = t0, p = from; return pts.map((q) => { const dur = Math.hypot(q[0] - p[0], q[1] - p[1]) / v, b: Beat = { t, walk: q, dur }; t += dur; p = q; return b; }); };
type Spot = [number, number];
const I0: Spot = [-2.2, 0.78], D0: Spot = [2.2, 0.78], M0: Spot = [0.15, -4.7], BUYER: Spot = [0.72, 1.08], EATER: Spot = [-0.62, 1.0], WAIT: Spot = [0.05, -0.75];
const box = (id: string, x0: number, x1: number, z0: number, z1: number, t?: [number, number]): Solid => ({ id, x: [x0, x1], z: [z0, z1], t });
export const SOLIDS: Solid[] = [
  box("Imron's stove", -1.78, -1.22, 0.69, 1.21), box("Dedi's stove", 1.22, 1.78, 0.69, 1.21), box("Imron's shelf", -3.05, -0.95, -1.5, -0.9), box("Dedi's shelf", 0.95, 3.05, -1.5, -0.9), box("the stall before the station", PRIZE.x[0], PRIZE.x[1], PRIZE.z[0], PRIZE.z[1]),
  ...[-3.3, -0.7, 0.7, 3.3].map((x, i) => box(`post ${i}`, x - 0.04, x + 0.04, 0.31, 0.39)), box("the left table", -5.15, -4.35, -0.95, -0.35), box("the right table", 4.35, 5.15, -0.95, -0.35),
];
/** a fixed place beside a person (a hand with nothing to hold) */
const at = (x: number, y: number, z: number) => () => [x, y, z] as Pt;
const D_LADLE = (t: number): Pt => [2.48, 0.98 + 0.05 * wob(t, 5), 1.0];
const HI = (t: number): Pt => handle(wokI(t)), HD = (t: number): Pt => handle(wokD(t)), I_FREE = at(-2.46, 0.64, 0.9), D_FREE = at(2.46, 0.64, 0.9);
/** everybody else goes on through all four scenes */
const walkers: Record<string, Beat[]> = {
  pegawai: pace([-5.6, -2.7], [5.2, -2.7], 0.95, 0, TOTAL, 0.5), kurir: pace([5.4, -3.4], [-5.2, -3.4], 1.0, 0, TOTAL, 0.7), satpam: pace([-2.9, -8.5], [2.2, -8.5], 0.8, 0.4, TOTAL, 1.2), pelajar: pace([3.6, -5.15], [0.95, -5.15], 0.85, 4.6, TOTAL, 0.6), bapak: pace([5.8, -4.6], [2.4, -4.6], 0.85, 0.3, TOTAL, 1), remaja: pace([-4.9, -4.4], [-0.8, -4.4], 0.9, 2.4, TOTAL, 0.8),
  sopir: [{ t: -5, body: "sit", dur: TOTAL + 10, seat: 0.4 }, { t: 0, attend: "imron", amt: 0.7 }, { t: T.tawa1 + 0.4, face: "laugh", dur: 1.1 }, { t: T.api + 0.2, face: "surprise", dur: 1.4 }],
  warga: [{ t: -5, body: "sit", dur: TOTAL + 10, seat: 0.4 }, { t: 0, attend: "dedi", amt: 0.7 }, { t: T.tawa1 + 0.3, face: "laugh", dur: 1.2 }, { t: T.lengket + 0.3, face: "surprise", dur: 1.4 }, { t: T.tawa2, face: "laugh", dur: 1.4 }],
};
/** the evening */
const evening: Record<string, Beat[]> = {
  ...walkers,
  imron: [
    { t: -5, attend: [-1.5, 0.7, 0.95], amt: 0.9 }, op(-5, T.belum, HI, I_FREE), { t: -2.4, face: "smug", dur: 1.2 }, { t: -0.9, face: "proud", dur: 1.2 }, { t: 0.3, face: "focus", dur: 1.3 }, { t: 1.7, face: "smug", dur: 1.6 }, { t: T.tawa1 + 0.3, attend: "dedi", amt: 0.8 }, { t: T.belum, stance: "hip", hand: "l" }, { t: T.belum + 0.1, face: "doubt", dur: 1.6 }, { t: T.cakE + 0.25, face: "smug", dur: 1.5 },
    { t: T.imron2 + 0.7, attend: [-1.5, 0.7, 0.95], amt: 0.9 }, op(T.belum + 0.05, T.oles - 0.1, HI, I_FREE), { t: T.api - 0.05, face: "surprise", dur: 0.55 }, { t: T.api + 0.5, face: "laugh", dur: 0.7 }, { t: T.wajannya + 0.3, face: "focus", dur: 2.4 }, { t: T.hitam, face: "proud", dur: 1.0 },
    op(T.oles - 0.35, T.lagi + 0.15, wipeAt, I_FREE), { t: T.oles, face: "focus", dur: 1.4 }, op(T.lagi - 0.2, T.kaliE + 0.2, HI, I_FREE), { t: T.lagi, face: "angry", dur: 0.6 }, { t: T.lagi + 0.75, face: "smug", dur: 0.6 }, { t: T.tiga, face: "proud", dur: 1.5 }, { t: T.kaliE + 0.3, stance: "chest" },
    { t: T.wajanD, attend: "dedi", amt: 0.7 }, { t: T.lengket + 0.3, face: "surprise", dur: 1.2 }, { t: T.tawa2, face: "doubt", dur: 1.6 }, { t: T.diHitam - 0.5, attend: [-1.4, 0.7, 0.95], amt: 0.9 }, op(T.diHitam - 0.6, LATE + 0.5, HI, I_FREE), { t: T.diHitam, face: "smug", dur: 1.8 }, { t: T.luncur + 0.1, face: "proud", dur: 2 },
  ],
  dedi: [
    { t: -5, attend: [1.5, 0.7, 0.95], amt: 0.7 }, op(-5, T.tawa1 - 0.3, D_LADLE, HD), { t: T.dedi - 0.1, face: "proud", dur: 1.5 }, { t: T.yang, face: "smug", dur: 1.6 }, { t: T.lapak, attend: [0, 1, -6], amt: 0.8 },
    { t: T.tawa1 - 0.15, attend: "imron", amt: 0.8 }, { t: T.tawa1 - 0.05, face: "laugh", dur: 2.1 }, { t: T.tawa1 + 0.1, hop: 0.14, dur: 0.85, laugh: true }, ...say(ix('"Belum'), ix('Cak?"'), 7), { t: T.belum + 0.05, point: [-1.5, 0.8, 0.95], dur: 1.6, hand: "l", lean: 9, dip: 0.02 }, { t: T.cakE + 0.02, face: "laugh", dur: 1.4 },
    { t: T.api, face: "panic", dur: 1.1 }, { t: T.api + 0.05, stance: "chest" }, { t: T.wajannya + 0.4, face: "doubt", dur: 2 }, { t: T.oles, face: "smug", dur: 2 },
    op(T.wajanD - 0.75, T.telur + 0.15, D_FREE, HD, 2), { t: T.wajanD - 0.6, attend: "muda", amt: 0.7 }, { t: T.wajanD, face: "proud", dur: 1.8 }, { t: T.pembeli + 0.3, face: "smug", dur: 1.5 },
    { t: T.telur - 0.1, attend: [1.5, 0.7, 0.95], amt: 0.9 }, op(T.telur - 0.1, T.masuk + 0.35, D_FREE, () => HAND_EGG, -4), { t: T.telur, face: "smug", dur: 1.2 }, op(T.masuk + 0.05, T.nasi - 0.05, D_FREE, spatEnd, -3), { t: T.lengket + 0.02, face: "panic", dur: 1.15 }, { t: DROP + 0.05, face: "worried", dur: 0.6 }, { t: T.kerok, face: "focus", dur: 0.9 }, { t: T.hancur, face: "panic", dur: 0.9 },
    op(T.nasi - 0.2, T.gumpalE + 0.9, D_FREE, HD, 2), { t: T.nasi, face: "doubt", dur: 1.0 }, { t: T.nempel, face: "regret", dur: 1.4 },
    { t: T.tawa2 - 0.1, attend: "ibu", amt: 0.8 }, op(T.tawa2 - 0.45, T.baruE + 0.7, () => [2.34, 0.8, 1.16], (t) => { const p = plateD(t) ?? [1.96, 0.8, 1.3]; return [p[0] + 0.12, p[1] - 0.02, p[2]]; }, -4), { t: T.tawa2, face: "sheepish", dur: 1.8 }, ...say(ix('"Telur'), ix('baru!"'), 11), { t: T.abstrak - 0.02, face: "proud", dur: 1.7 }, { t: T.baruE + 0.1, face: "sheepish", dur: 2 }, { t: T.telurnya, attend: "imron", amt: 0.8 }, { t: T.luncur + 0.3, face: "surprise", dur: 1.4 },
  ],
  pengelola: [{ t: 0, attend: "imron", amt: 0.6 }, { t: 0, stance: "hip" }, { t: T.yang + 0.6, stance: "chest" }, { t: T.lapak - 0.2, attend: null }, { t: T.lapak - 0.2, face: "proud", dur: 2 }, { t: T.lapak - 0.1, point: [0.3, 1.5, -6], dur: 1.7, hand: "r", lean: 4 }, { t: T.api, attend: "imron", amt: 0.8 }, { t: T.api + 0.1, face: "surprise", dur: 1.4 }],
  muda: [
    { t: -5, attend: "dedi", amt: 0.7 }, { t: T.tawa1 + 0.25, attend: "imron", amt: 0.8 }, { t: T.tawa1 + 0.2, face: "laugh", dur: 1.4 }, { t: T.api, face: "panic", dur: 1.2 }, { t: T.wajanD - 0.2, attend: [1.5, 1.1, 1.1], amt: 0.9 }, { t: T.wajanD + 0.3, face: "surprise", dur: 1.6 }, op(T.pembeli - 0.35, T.situE + 0.3, () => [0.98, 0.98, 1.34], (t) => [0.56 + 0.05 * wob(t, 8), 1.4, 1.2], 6), { t: T.pembeli + 0.1, face: "smug", dur: 1.7 },
    ...route([0.72, 1.42], [[0.5, 1.75], [-0.35, 1.75], EATER], 0.95, T.telur + 0.6), { t: T.lengket + 0.2, face: "surprise", dur: 1.2 }, { t: T.nasi, attend: "dedi", amt: 0.8 }, { t: T.nasi + 0.4, face: "laugh", dur: 1.2 }, { t: T.diHitam - 0.4, attend: [-1.4, 0.7, 0.95], amt: 0.9 }, op(T.diHitam - 0.7, LATE + 1, () => [-0.4, 0.66, 1.2], () => [PLATE[0] + 0.1, PLATE[1] - 0.02, PLATE[2] + 0.05], -5), { t: T.diHitam, face: "surprise", dur: 1.4 }, { t: T.luncur + 0.3, face: "surprise", dur: 0.95 }, { t: T.piring + 0.05, face: "laugh", dur: 1.4 },
  ],
  ibu: [{ t: 0, attend: "dedi", amt: 0.6 }, { t: 0, stance: "chest" }, { t: T.api + 0.1, face: "surprise", dur: 1.4 }, ...route(WAIT, [[0.12, 0.7], BUYER], 0.95, T.nasi + 0.1), { t: T.tawa2, attend: [1.4, 0.8, 1.2], amt: 0.9 }, { t: T.tawa2 + 0.2, face: "doubt", dur: 2.1 }, { t: T.abstrak + 0.5, face: "worried", dur: 0.9 }, { t: T.menu, face: "doubt", dur: 1.6 }, { t: T.sodor, stance: "listen" }],
};
/** the late night: Dedi alone with his wok, the guard on his round */
const scrubD = (t: number): Pt => inWok(wokD(t), [0.12 * Math.cos(t * 13), 0.09, 0.03 + 0.12 * Math.sin(t * 13)]);
const late: Record<string, Beat[]> = {
  satpam: pace([-2.9, -8.5], [2.2, -8.5], 0.8, LATE - 3, DAWN, 1), warga: walkers.warga, bapak: pace([5.8, -4.6], [2.4, -4.6], 0.85, LATE - 1, DAWN, 1),
  dedi: [{ t: 0, attend: [1.5, 0.7, 0.95], amt: 0.9 }, op(LATE - 1, T.tinggal + 0.1, D_FREE, scrubD, -5), { t: LATE - 0.5, face: "focus", dur: 1.6 }, { t: T.kilap - 0.25, face: "proud", dur: 1.4 }, ...route(D0, [[2.75, 1.0], [4.9, 1.1]], 1.0, T.tinggal - 0.05)],
};
/** the morning */
const MD: Spot = [0.78, 1.04], MI: Spot = [-0.78, 1.04], KEY_I: Spot = [-0.42, -4.6], KEY_M: Spot = [0.48, -4.6];
const morning: Record<string, Beat[]> = {
  ...walkers, pegawai: pace([-5.6, -2.7], [-1.2, -2.7], 0.95, 0, TOTAL, 0.5), kurir: pace([5.4, -3.4], [1.5, -3.4], 1.0, 0, TOTAL, 0.7), pelajar: pace([3.6, -5.15], [2.3, -5.15], 0.85, 0.2, TOTAL, 0.6), remaja: pace([-4.9, -4.4], [-1.9, -4.4], 0.9, 0.2, TOTAL, 0.8),
  ibu: [{ t: 0, attend: "pengelola", amt: 0.7 }, { t: 0, stance: "chest" }, { t: T.keImron, face: "laugh", dur: 1.6 }], muda: [{ t: 0, attend: "imron", amt: 0.7 }, { t: T.keImron, face: "laugh", dur: 1.8 }, { t: T.keImron + 0.1, hop: 0.16, dur: 0.9, laugh: true }],   // the way between the tents stays free
  imron: [{ t: 0, attend: "dedi", amt: 0.6 }, { t: DAWN, stance: "hip" }, { t: T.oranye - 0.2, face: "doubt", dur: 1.4 }, { t: T.kelola, attend: "pengelola", amt: 0.8 }, { t: T.dariD, face: "neutral", dur: 1 }, { t: T.dariI - 0.2, attend: [-1.4, 0.8, 1], amt: 0.9 }, { t: T.dariI, face: "worried", dur: 1.1 }, { t: T.bersih, face: "proud", dur: 1.4 },
    ...route(I0, [[-2.2, 1.7], [-0.15, 1.7], [-0.05, -2.0], KEY_I], 1.05, T.rahasia + 0.2), { t: CUT_END - 0.4, attend: "pengelola", amt: 0.7 }, { t: CUT_END - 0.2, face: "surprise", dur: 1.3 }, op(HAND - 0.35, NEXT + 0.6, (t) => KEY(t) ?? [-0.12, 1, -4.32], at(-0.68, 0.62, -4.45)), { t: HAND + 0.1, face: "laugh", dur: 1.8 }],
  dedi: [...route([4.2, 1.2], [[2.75, 1.1], D0], 1.05, DAWN - 0.95), { t: DAWN, attend: [1.5, 0.7, 0.95], amt: 0.9 }, { t: DAWN, face: "smug", dur: T.wajanP + 0.3 - DAWN }, { t: T.wajanP + 0.35, face: "panic", dur: 1.9 }, { t: T.wajanP + 0.4, stance: "chest" }, { t: T.kelola - 0.1, attend: "pengelola", amt: 0.8 }, { t: T.kelola + 0.05, face: "sheepish", dur: 1.6 }, { t: T.dariD - 0.2, face: "worried", dur: 1.5 }, { t: T.oranye2 - 0.05, face: "regret", dur: 1.7 }, { t: T.dariI + 0.5, attend: "imron", amt: 0.8 }, { t: CUT_END - 0.3, attend: "pengelola", amt: 0.6 }, { t: CUT_END, face: "regret", dur: 3 }],
  pengelola: [...route([0.12, -1.9], [[0.12, 0.5], MD], 1.05, DAWN - 0.1), { t: T.kelola - 0.3, attend: [1.4, 0.7, 1], amt: 0.9 }, { t: T.kelola - 0.1, face: "doubt", dur: 1.2 }, op(T.usap - 0.45, T.jari + 1.2, (t) => fingerAt(t)?.p ?? [1.2, 0.8, 1.1], at(0.52, 0.64, 1.16), 4), { t: T.usap, face: "focus", dur: 1.4 }, { t: T.jari - 0.1, face: "surprise", dur: 0.95 },
    { t: T.jari + 0.6, walk: MI, dur: 1.45 }, op(T.dariI + 0.2, T.rahasia + 0.5, at(-0.52, 0.64, 1.16), (t) => fingerAt(t)?.p ?? [-1.2, 0.8, 1.1], -4), { t: T.dariI + 0.3, attend: [-1.4, 0.7, 1], amt: 0.9 }, { t: T.dariI + 0.4, face: "doubt", dur: 0.9 }, { t: T.bersih, face: "proud", dur: 1.4 },
    ...route(MI, [[-0.1, 0.55], [0.12, -2.0], KEY_M], 1.0, T.rahasia + 0.7), { t: CUT_END - 0.4, attend: "imron", amt: 0.7 }, op(CUT_END - 0.6, HAND + 0.5, at(0.74, 0.62, -4.45), (t) => KEY(t) ?? [0.16, 0.9, -4.32]), { t: CUT_END, face: "proud", dur: 2.4 }],
};
/** the next evening: Dedi comes across the front with his wok in his arms */
const D9: Spot = [-0.72, 1.12], hug = (d: number) => (t: number): Pt => { const [x, y, z] = wokD(t).p; return [x + d, y - 0.13, z]; };   // the two hands on the rim
const next: Record<string, Beat[]> = {
  ...walkers,
  imron: [{ t: 0, attend: "dedi", amt: 0.8 }, op(NEXT - 1, T.peluk, HI, I_FREE), { t: NEXT, face: "proud", dur: 0.9 }, { t: T.datang, face: "doubt", dur: 1.4 }, { t: T.peluk, stance: "hip" }, { t: T.tolong + 0.6, face: "smug", dur: 2 }],
  dedi: [{ t: NEXT - 0.85, walk: [0.55, 1.75], dur: 0.9 }, { t: NEXT + 0.05, walk: D9, dur: 1.4 }, { t: NEXT - 1, dur: TOTAL + 2 - NEXT, operate: { grip: hug(0.35), gripL: hug(-0.29), lean: () => 2, height: () => 1.04, stance: 0.3, carry: true } }, { t: NEXT, face: "regret", dur: 1.4 }, { t: T.datang + 0.2, attend: "imron", amt: 0.8 }, { t: T.peluk, face: "sheepish", dur: 1.1 }, ...say(ix('"Cak,'), ix('punyaku!"'), 17), { t: T.tolong - 0.1, face: "worried", dur: 2.4 }],
  pengelola: [{ t: 0, attend: "imron", amt: 0.6 }, { t: 0, stance: "chest" }],
};
const SEEDS: Record<string, number> = { imron: 41, dedi: 68, pengelola: 87, muda: 23, ibu: 55 };
const WHO: Omit<Member, "at">[] = [{ name: "imron", person: IMRON, W: 0.5, tempo: 1.08 }, { name: "dedi", person: DEDI, W: 0.53, tempo: 0.86 }, { name: "pengelola", person: PENGELOLA, W: 0.49, tempo: 1 }, { name: "muda", person: ANAK_MUDA, W: 0.46, tempo: 0.92 }, { name: "ibu", person: IBU, W: 0.48, tempo: 1.05 }];
const play = (tracks: Record<string, Beat[]>, places: Record<string, Spot>, extras: string[]) => { const members: Member[] = [
  ...WHO.filter((m) => places[m.name]).map((m) => ({ ...m, at: places[m.name] })), ...EXTRAS.filter(([n]) => extras.includes(n)).map(([name, p, W, person]) => ({ name, at: p, W, person })),
].map((m, i) => ({ ...m, seed: SEEDS[m.name] ?? 90 + 17 * i, lively: true, loose: true })); return makeCast(members, tracks, SOLIDS); };
const ALL = EXTRAS.map(([n]) => n);
const SCENES: [number, ReturnType<typeof makeCast>][] = [
  [-Infinity, play(evening, { imron: I0, dedi: D0, pengelola: M0, muda: [0.72, 1.42], ibu: WAIT }, ALL)], [LATE, play(late, { dedi: D0 }, ["satpam", "warga", "bapak"])],
  [DAWN, play(morning, { imron: I0, dedi: [4.2, 1.2], pengelola: [0.12, -1.9], ibu: [-1.15, -5.1], muda: [1.35, -5.0] }, ALL)], [NEXT, play(next, { imron: I0, dedi: [1.45, 1.75], pengelola: [0.9, -4.7] }, ALL)],
];
const now = (t: number) => SCENES.filter(([a]) => t >= a).pop()![1];
/** one cast for the whole clock: each scene has its own people and places */
export const cast: ReturnType<typeof makeCast> = { members: SCENES[0][1].members, place: (n, t) => now(t).place(n, t), actors: (t, c) => now(t).actors(t, c) };

/** the station's name over its door (B153: whole in the frame or out of it) */
export const NAME = { at: [0, 10.3, -13.05] as Pt, w: 4.1, h: 0.9 };
export const SIGNS = [{ id: "STASIUN", corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [NAME.at[0] + (a * NAME.w) / 2, NAME.at[1] + (b * NAME.h) / 2, NAME.at[2]]) as [number, number, number][] }];

// ---------- the camera (one stop per thing the voice names) ----------
const cam = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov = 40): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz), fov });
export const HOOK_CAM = cam(-1.3, 1.62, 6.0, -1.8, 1.02, 0.9);
/** B189, B204: in one place the camera glides to the next thing named and stays at least 0.8 s; it cuts to the aerials, the stall at the station, and between the scenes */
export const shots: Shot[] = [
  { from: 0, target: "Cak Imron membakar", size: "medium", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.03), ease: "in" },
  { from: T.wajan - 0.08, glide: 0.7, target: "wajan barunya sampai gosong (insert: the scorched spot grows)", size: "insert", a: cam(-1.2, 1.72, 2.75, -1.48, 0.76, 1.0), b: cam(-1.24, 1.66, 2.6, -1.48, 0.76, 1.0), ease: "lin" },
  { from: T.di - 0.1, target: "di sebelahnya (aerial, the two stalls)", size: "aerial", a: cam(0.7, 7.3, 9.6, 0.1, 0.5, -2.6, 56), b: cam(0.4, 6.9, 9.2, 0.1, 0.5, -2.6, 56), ease: "lin" },
  { from: T.dedi - 0.1, target: "Bang Dedi juga jual nasi goreng (low)", size: "medium", a: cam(1.0, 0.45, 5.9, 1.85, 1.0, 0.9), b: cam(1.15, 0.47, 5.75, 1.87, 1.0, 0.9), ease: "io" },
  { from: T.yang - 0.1, glide: 0.54, target: "yang terbaik (both rivals)", size: "wide", a: cam(0.25, 1.75, 9.2, 0, 0.48, 0.7, 56), b: cam(0.15, 1.73, 9.05, 0, 0.48, 0.7, 56), ease: "lin" },
  { from: T.lapak - 0.04, target: "lapak depan stasiun (low, the empty stall at the station's door)", size: "wide", a: cam(0.12, 0.6, -1.15, 0.03, 1.95, -6.4, 58), b: cam(0.04, 0.62, -1.75, 0.03, 2.0, -6.4, 58), ease: "lin" },
  { from: T.tawa1 - 0.08, target: "Dedi terbahak", size: "close", a: cam(1.55, 1.2, 4.55, 2.14, 1.06, 0.8), b: cam(1.62, 1.18, 4.45, 2.14, 1.06, 0.8), ease: "lin" },
  { from: T.belum - 0.1, glide: 0.6, target: "Belum jualan kok sudah gosong, Cak? (he points at the neighbour's wok)", size: "medium", a: cam(0.95, 1.35, 6.7, 1.5, 1.0, 0.95), b: cam(0.9, 1.35, 6.55, 1.45, 1.0, 0.95), ease: "io" },
  { from: T.imron2 - 0.08, glide: 0.6, target: "Imron malah membesarkan api (low, the flame climbs over his head)", size: "medium", a: cam(-0.9, 0.62, 6.0, -1.7, 1.12, 0.9), b: cam(-0.95, 0.62, 5.85, -1.7, 1.15, 0.9), ease: "lin" },
  { from: T.wajannya - 0.08, glide: 0.6, target: "wajannya mencokelat, membiru (insert, from above)", size: "insert", a: cam(-1.4, 2.35, 1.95, -1.5, 0.74, 0.98), b: cam(-1.44, 2.25, 1.9, -1.5, 0.74, 0.98), ease: "lin" },
  { from: T.hitam - 0.35, glide: 0.5, target: "lalu menghitam (Imron proud over the black steel)", size: "medium", a: cam(-1.05, 1.5, 5.8, -1.8, 0.98, 0.9), b: cam(-1.1, 1.48, 5.7, -1.8, 0.98, 0.9), ease: "lin" },
  { from: T.oles - 0.2, glide: 0.5, target: "ia oles minyak tipis (insert: the shine follows the cloth)", size: "insert", a: cam(-1.2, 1.65, 2.55, -1.5, 0.78, 1.0), b: cam(-1.25, 1.6, 2.5, -1.5, 0.78, 1.0), ease: "lin" },
  { from: T.lagi - 0.08, glide: 0.5, target: "dibakar lagi, tiga kali (low, puff after puff)", size: "medium", a: cam(-1.5, 0.66, 6.0, -1.75, 1.0, 0.9), b: cam(-1.55, 0.66, 5.85, -1.75, 1.0, 0.9), ease: "lin" },
  { from: T.wajanD - 0.1, glide: 0.8, target: "wajan Dedi masih kinclong", size: "medium", a: cam(1.3, 1.36, 6.3, 1.5, 1.02, 1.0), b: cam(1.35, 1.35, 6.15, 1.5, 1.02, 1.0), ease: "lin" },
  { from: T.cermin - 0.05, glide: 0.4, target: "bercermin di situ (insert: his face in the steel)", size: "insert", a: cam(1.42, 1.32, 2.7, 1.53, 1.13, 1.12), b: cam(1.43, 1.31, 2.62, 1.53, 1.13, 1.12), ease: "lin" },
  { from: T.telur - 0.08, glide: 0.5, target: "telur pertama masuk (insert)", size: "insert", a: cam(1.3, 1.68, 2.6, 1.5, 0.84, 1.0), b: cam(1.34, 1.62, 2.55, 1.5, 0.82, 1.0), ease: "lin" },
  { from: T.lengket - 0.05, glide: 0.5, target: "Lengket! (the wok comes up with the egg)", size: "medium", a: cam(1.2, 1.25, 6.0, 1.75, 1.06, 0.95), b: cam(1.25, 1.24, 5.9, 1.75, 1.06, 0.95), ease: "lin" },
  { from: T.kerok - 0.15, glide: 0.5, target: "mengeroknya, telurnya hancur (insert)", size: "insert", a: cam(1.72, 1.66, 2.5, 1.5, 0.74, 1.0), b: cam(1.68, 1.6, 2.4, 1.5, 0.74, 1.0), ease: "lin" },
  { from: T.nasi - 0.1, glide: 0.5, target: "nasinya ikut menempel segumpal (the wok turned over, the rice stays)", size: "medium", a: cam(1.0, 1.4, 6.1, 1.65, 0.98, 1.0), b: cam(1.05, 1.38, 6.0, 1.65, 0.98, 1.0), ease: "lin" },
  { from: T.tawa2 - 0.15, glide: 0.5, target: "Dedi laughs it off", size: "close", a: cam(1.75, 1.22, 4.5, 2.16, 1.06, 0.8), b: cam(1.78, 1.2, 4.4, 2.16, 1.06, 0.8), ease: "lin" },
  { from: T.sodor - 0.1, glide: 0.5, target: "menyodorkan piringnya", size: "medium", a: cam(1.3, 1.3, 6.3, 1.42, 1.0, 1.0), b: cam(1.32, 1.3, 6.2, 1.42, 1.0, 1.0), ease: "lin" },
  { from: T.abstrak + 0.3, glide: 0.4, target: "telur abstrak (insert: the plate)", size: "insert", a: cam(1.1, 1.52, 2.75, 1.26, 0.8, 1.3), b: cam(1.12, 1.47, 2.7, 1.26, 0.8, 1.3), ease: "lin" },
  { from: T.diHitam - 0.1, target: "di wajan hitam Imron", size: "medium", a: cam(-0.85, 1.4, 6.0, -1.5, 0.98, 1.0), b: cam(-0.9, 1.38, 5.9, -1.5, 0.98, 1.0), ease: "lin" },
  { from: T.telurnya - 0.35, glide: 0.45, target: "telurnya meluncur sendiri ke piring (insert)", size: "insert", a: cam(-0.85, 1.55, 3.6, -1.12, 0.76, 1.02), b: cam(-0.82, 1.48, 3.5, -1.08, 0.74, 1.02), ease: "io" },
  { from: T.malam - 0.1, target: "malamnya Dedi menggosok", size: "medium", a: cam(1.05, 1.3, 6.4, 1.85, 1.0, 0.9), b: cam(1.15, 1.28, 6.2, 1.85, 1.0, 0.9), ease: "lin" },
  { from: T.gosok + 0.28, glide: 0.45, target: "wajannya sampai mengilap (insert)", size: "insert", a: cam(1.24, 1.66, 2.65, 1.5, 0.76, 1.0), b: cam(1.28, 1.6, 2.55, 1.5, 0.76, 1.0), ease: "lin" },
  { from: T.tinggal - 0.08, glide: 0.5, target: "lalu meninggalkannya basah (the drops in the wok, Dedi going home)", size: "medium", a: cam(1.25, 1.5, 3.7, 1.75, 0.88, 0.95), b: cam(1.32, 1.47, 3.6, 1.8, 0.88, 0.95), ease: "io" },
  { from: T.pagi - 0.1, target: "paginya (aerial, the morning market)", size: "aerial", a: cam(-0.8, 7.0, 9.6, 0.0, 0.5, -2.6, 56), b: cam(-0.5, 6.6, 9.2, 0.0, 0.5, -2.6, 56), ease: "lin" },
  { from: T.wajanP - 0.08, target: "wajan itu penuh bintik oranye (insert, the spots open)", size: "insert", a: cam(1.4, 1.78, 2.35, 1.5, 0.76, 1.0), b: cam(1.44, 1.68, 2.2, 1.5, 0.76, 1.0), ease: "lin" },
  { from: T.oranye - 0.1, glide: 0.5, target: "oranye, pengelola pasar", size: "medium", a: cam(1.5, 1.35, 6.2, 1.55, 1.02, 1.0), b: cam(1.5, 1.34, 6.05, 1.5, 1.02, 1.0), ease: "lin" },
  { from: T.usap - 0.08, glide: 0.45, target: "mengusap wajan (insert: a finger in the rust)", size: "insert", a: cam(1.25, 1.62, 2.7, 1.38, 0.78, 1.02), b: cam(1.28, 1.58, 2.62, 1.38, 0.78, 1.02), ease: "lin" },
  { from: T.dariD - 0.08, glide: 0.45, target: "dari wajan Dedi (Dedi holds his breath)", size: "close", a: cam(1.72, 1.24, 4.5, 2.14, 1.06, 0.8), b: cam(1.74, 1.22, 4.45, 2.14, 1.06, 0.8), ease: "lin" },
  { from: T.jari - 0.24, glide: 0.45, target: "jarinya oranye (insert)", size: "insert", a: cam(1.3, 1.3, 2.85, 1.12, 1.16, 1.32), b: cam(1.28, 1.29, 2.72, 1.12, 1.16, 1.32), ease: "lin" },
  { from: T.dariI - 0.1, glide: 0.8, target: "dari wajan Imron, bersih (the clean finger, both faces)", size: "medium", a: cam(-1.3, 1.32, 5.75, -1.5, 1.02, 1.0), b: cam(-1.34, 1.31, 5.6, -1.5, 1.02, 1.0), ease: "lin" },
  { from: T.rahasia + 0.06, target: "(the card)", size: "insert", a: cam(0, 1.4, 7, 0, 1, 0.5) },
  { from: T.jatuh - 0.1, target: "lapak depan stasiun (low, by day)", size: "wide", a: cam(-0.6, 0.55, 0.6, 0.0, 2.3, -6.4, 58), b: cam(-0.4, 0.57, -0.1, 0.0, 2.35, -6.4, 58), ease: "lin" },
  { from: T.keImron - 0.1, glide: 0.6, target: "jatuh ke Imron (the key)", size: "medium", a: cam(0.35, 1.25, 0.65, 0.02, 1.08, -4.6), b: cam(0.3, 1.24, 0.55, 0.02, 1.08, -4.6), ease: "lin" },
  { from: T.besok - 0.1, target: "besoknya Dedi datang", size: "wide", a: cam(0.75, 1.6, 7.8, 0.35, 1.05, 0.9, 46), b: cam(0.2, 1.55, 7.5, -0.35, 1.05, 0.9, 46), ease: "lin" },
  { from: T.peluk - 0.2, glide: 0.5, target: "memeluk wajannya", size: "medium", a: cam(-0.25, 1.28, 6.2, -0.8, 1.02, 1.1), b: cam(-0.3, 1.27, 6.1, -0.82, 1.02, 1.1), ease: "lin" },
  { from: T.tolong - 0.1, glide: 0.5, target: "Cak, tolong gosongkan punyaku!", size: "close", a: cam(-0.95, 1.22, 5.2, -0.78, 0.98, 1.12), b: cam(-0.96, 1.2, 5.08, -0.78, 0.98, 1.12), ease: "lin" },
  { from: wa("Imron", 2) - 0.1, target: "Imron langsung menyalakan api (the hook framing, held to the loop)", size: "medium", a: HOOK_CAM },
];
