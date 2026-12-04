/* Alasan ilmiah di balik larangan membuka payung di dalam rumah: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up everyday story carried by one true fact (B47): three young men, Rafi (a student in a yellow rain jacket, the umbrella), Farel (a neighbour in a purple bandana, the pamali) and Rizal
   (a sporty doubter in a blue cycling helmet and white sneakers). Every head is white (B46 i). Nobody is a woman or a girl (ian 2026-12-02). Their names are invented; the explanation is not (B47).
   Blocking, from the camera (x to the screen right, z to the camera): the living room runs x -3.6 .. 2.3 (tiles), the porch x 2.3 .. 6 (under an eave to x 3.8, then rain), the back wall is at z -1.9.
      sink counter x -3.3 .. -1.9 (back wall)    Farel x 0.5     lamp x 0.95, hangs from y 3.3    Rafi x 1.4 (the umbrella over him, its grip at x 1.62)    puddles under the rim at (0.92,0.57) (1.37,1.06) (1.9,1.0)
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member } from "../../src/ricks3/act.ts";
import { V, dolly, frame, orbit, tiltTo, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 60.48, LOOP_AT = 59.78;   // the voice ends at 59.78 s; from there the picture is the first moment again (the loop)

export const RAFI: Person = { skin: "#ffffff", hair: "short", hairColor: "#1d2a3a", shirt: "#ffcf33", shirt2: "#d99c00", garment: "jacket", pants: "#2f6b57", shoe: "#d9362a", build: "normal", backpack: "#3b4cc0", headAspect: 0.88, face: "ricks" };
export const FAREL: Person = { skin: "#ffffff", hair: "bald", hairColor: "#6b3f1d", hat: "bandana", hatColor: "#7a4ec2", shirt: "#f4efe6", shirt2: "#c9c0ae", garment: "vest", pants: "#c0562a", shoe: "#3a3a4c", build: "slim", headAspect: 0.86, face: "ricks" };
export const RIZAL: Person = { skin: "#ffffff", hair: "fringe", hairColor: "#25253a", hat: "helmet", hatColor: "#2f7fd8", shirt: "#2fa86b", shirt2: "#1f7a4d", garment: "buttons", pants: "#3b3f55", shoe: "#f4efe2", build: "round", headAspect: 0.9, face: "ricks" };

export const ROOM = { x0: -3.6, x1: 2.3, wallZ: -1.9, porchX: 2.3, eaveX: 3.8 };
export const LAMP = { x: 0.95, z: 0.2, pivotY: 3.3, shadeY: 1.75 };
export const PUD: [number, number][] = [[0.92, 0.57], [1.37, 1.06], [1.9, 1.0]];
export const SINK = { x: -2.6, z: -1.2 };

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  rafi0: wa("Rafi"), membuka: wa("membuka"), payung1: wa("payung"), enam: wa("enam"), jari: wa("jari"), di1: wa("di"), tamu: wa("tamu,"), farel1: wa("Farel"), langsung: wa("langsung"), memekik: wa("memekik."),
  farel2: wa("Farel", 1), bilang: wa("bilang,"), pamali: wa("Pamali!"), rumah: wa("Rumah"), sial1: wa("sial!"), sial1e: wb("sial!"), taruh: wa("Taruhannya"), cuci1: wa("cuci"), piring1: wa("piring"), seminggu1: wa("seminggu."),
  rafi2: wa("Rafi", 1), melawan: wa("melawan"), rizal1: wa("Rizal,"), yakin: wa("yakin"), takhayul: wa("tahayul."), rafi3: wa("Rafi", 2), tidak: wa("tidak"), menjelaskan: wa("menjelaskan"),
  rizal2: wa("Rizal"), terbahak: wa("terbahak,"), q1: wa("payung", 1), q1e: wb("buktinya?"), mana: wa("Mana"), farel3: wa("Farel", 2), menutup: wa("menutup"), mata: wb("mata."),
  rafi4: wa("Rafi", 3), tetap: wa("tetap"), terbuka: wa("terbuka"), lebar: wa("lebar"),
  ujung: wa("Ujung"), jari2: wa("jari", 1), menyenggol: wa("menyenggol"), lampu1: wa("lampu"), gantung: wa("gantung,"), berayun: wa("berayun."),
  air: wa("Air"), hujan: wa("hujan"), menetes: wa("menetes"), keramik: wa("keramik,"), membentuk: wa("membentuk"), tiga: wa("tiga"), genangan1: wa("genangan"), kecil: wa("kecil."),
  rizal3: wa("Rizal", 1), masih: wa("masih"), tertawa: wa("tertawa."),
  lalu: wa("Lalu"), rizal4: wa("Rizal", 2), berlari: wa("berlari"), masuk: wa("masuk"), teras1: wa("teras,"), menginjak: wa("menginjak"), genangan2: wa("genangan", 1), terpleset: wa("terpleset"), duduk: wa("duduk"), lantai1: wa("lantai."),
  bukan: wa("Bukan"), kutukan: wa("kutukan,"), payung3: wa("payung", 3), lama: wa("lama"), berangka: wa("berangka"), logam: wa("logam"), berpegas: wa("berpegas."),
  dibuka: wa("Dibuka"), sempit: wa("sempit,"), bisa2: wa("bisa", 1), memukul: wa("memukul"), orang: wa("orang"), memecahkan: wa("memecahkan"), barang: wa("barang."),
  konon: wa("Konon"), pamali2: wa("Pamalini"), lahir: wa("lahir."), dan: wa("Dan"), air2: wa("air"), menetesnya: wa("menetesnya"), bikin2: wa("bikin", 1), lantai2: wa("lantai"), licin: wa("licin."),
  rizal5: wa("Rizal", 3), mencuci: wa("mencuci"), piring2: wa("piring", 1), seminggu2: wa("seminggu.", 1), rafi5: wa("Rafi", 4), membuka2: wa("membuka", 1), payungnya: wa("payungnya"), lagi: wa("lagi."), kali: wa("Kali"), teras2: wa("teras."),
};

// ---------- the umbrella: a pure function of the time, used by the hands (below) and by the world ----------------------------------------------------------------
const sm = (u: number) => { const k = Math.min(1, Math.max(0, u)); return k * k * (3 - 2 * k); };
const T_CLOSE = 54.9, T_OPEN2 = 57.8, T_WALK2 = 56.9;
/** how open the umbrella is: nearly open at frame 0 (it springs fully open in the first 0.5 s), shut at 54.9 s, open again on the porch at 57.8 s */
export const umbOpen = (t: number) => t < T_CLOSE ? 0.82 + 0.18 * sm(t / 0.5) : t < T_OPEN2 ? 1 - sm((t - T_CLOSE) / 0.7) : sm((t - T_OPEN2) / 0.7);
/** the bump of the rib tips against the lamp (26.1 to 27.6 s): the umbrella is raised and swung 0.13 m to the left, then falls back */
const bump = (t: number) => sm((t - 25.9) / 0.7) - sm((t - 27.2) / 0.5);
/** the grip of the umbrella (where the two hands are, and where the shaft passes) */
export const UMB = (t: number): [number, number, number] => {
  const [x, z] = cast.place("rafi", t), u = umbOpen(t), b = bump(t);
  return [x + 0.22 - 0.13 * b, 0.95 + 0.17 * u + 0.14 * b, z + 0.18];
};
const PLATES = (t: number): [number, number, number] => [SINK.x + 0.1 * Math.sin(t * 5.2), 0.97 + 0.03 * Math.sin(t * 3.7 + 1), SINK.z - 0.3];

const members: Member[] = [
  { name: "rafi", person: RAFI, at: [1.4, 0.2], W: 0.5, seed: 5 },
  { name: "farel", person: FAREL, at: [0.5, 0.1], W: 0.5, seed: 2 },
  { name: "rizal", person: RIZAL, at: [3.1, 0.35], W: 0.54, seed: 7 },
];

const FLOOR_BEHIND = (t: number): [number, number, number] => [2.08, 0.14 + 0.01 * Math.sin(t * 3), 0.92];
const tracks: Record<string, Beat[]> = {
  rafi: [
    { t: -2, dur: T_WALK2 + 2, operate: { grip: UMB, lean: () => 0, height: () => 1.14, stance: 0.3 } },
    { t: T.rizal2 - 0.2, attend: "rizal", amt: 0.4 }, { t: T.farel3 - 0.1, attend: "farel", amt: 0.4 }, { t: T.ujung - 0.3, glance: [LAMP.x, LAMP.shadeY, LAMP.z], dur: 1.8 },
    { t: T.lantai1 + 0.1, face: "laugh", dur: 1.1 }, { t: T.konon, attend: "farel", amt: 0.35 },
    { t: T.mencuci - 0.3, attend: "rizal", amt: 0.5 },
  ],
  farel: [
    { t: 0, attend: "rafi", amt: 0.6 }, { t: 0, stance: "chest", hand: "l" }, { t: 0, stance: "chest", hand: "r" },
    { t: T.farel1 - 0.1, face: "surprise", dur: 1.9 }, { t: T.langsung - 0.1, hop: 1, dur: 0.7, laugh: false },
    { t: T.bilang - 0.2, face: "talk", dur: 2.2 }, { t: T.bilang - 0.1, talk: win(T.pamali, T.sial1e + 0.05), accents: accents(T.pamali, T.sial1e), beats: [T.pamali + 0.3, T.rumah + 0.2], seed: 4 },
    { t: T.pamali - 0.1, point: [1.62, 1.9, 0.38], dur: 1.6, hand: "r", lean: 10, dip: 0.04 },
    { t: T.rizal1 - 0.4, glance: "rizal", dur: 1.6 }, { t: T.tidak, face: "focus", dur: 1.6 },
    { t: T.farel3 - 0.1, point: [0.5, 1.55, 0.1], dur: 1.9, hand: "r", lean: -4, dip: 0.02 }, { t: T.farel3, face: "focus", dur: 1.9 },
    { t: T.menyenggol - 0.1, attend: [LAMP.x, LAMP.shadeY, LAMP.z], amt: 0.5 }, { t: T.menyenggol, face: "surprise", dur: 1.8 }, { t: T.berayun - 0.2, stance: "listen", hand: "l" },
    { t: T.membentuk, attend: [PUD[1][0], 0, PUD[1][1]], amt: 0.4 }, { t: T.rizal3 + 0.2, attend: "rafi", amt: 0.5 },
    { t: T.terpleset - 0.3, face: "surprise", dur: 1.4 }, { t: T.terpleset - 0.2, hop: 1, dur: 0.6, laugh: false },
    { t: T.lantai1 + 0.5, face: "laugh", dur: 1.1 }, { t: T.lantai1 + 0.5, hop: 2, dur: 1.2, laugh: true },
    { t: T.konon - 0.2, attend: [PUD[1][0], 0, PUD[1][1]], amt: 0.45 }, { t: T.lagi - 1.4, attend: [SINK.x, 1, SINK.z], amt: 0.5 },
    { t: T.seminggu2 - 0.4, face: "laugh", dur: 2.2 }, { t: T.kali + 0.2, hop: 2, dur: 1.2, laugh: true },
  ],
  rizal: [
    { t: 0, attend: "rafi", amt: 0.4 }, { t: 0, stance: "hip", hand: "l" }, { t: 0, stance: "chest", hand: "r" },
    { t: T.rafi2 + 0.4, face: "focus", dur: 1.2 }, { t: T.yakin - 0.2, face: "laugh", dur: 1.0 },
    { t: T.rizal2 + 0.1, face: "laugh", dur: 1.0 }, { t: T.terbahak - 0.2, hop: 1, dur: 0.6, laugh: true },
    { t: T.q1 - 0.15, face: "talk", dur: 2.9 }, { t: T.q1 - 0.1, talk: win(T.q1, T.q1e + 0.05), accents: accents(T.q1, T.q1e), beats: [T.q1 + 0.6, T.mana], seed: 9 },
    { t: T.mana - 0.1, point: [1.62, 1.8, 0.38], dur: 1.3, hand: "r", lean: 12, dip: 0.04 },
    { t: T.farel3 + 0.2, face: "laugh", dur: 1.5 },
    { t: T.rizal3 - 0.1, face: "laugh", dur: 1.4 }, { t: T.masih, hop: 2, dur: 1.4, laugh: true },
    { t: T.masuk + 0.1, walk: [1.9, 1.0], dur: 1.5 },
    { t: T.terpleset - 0.5, face: "surprise", dur: 2.0 }, { t: T.terpleset - 0.5, hop: 1, dur: 0.5, laugh: false },
    { t: T.terpleset - 0.2, dur: 2.5, operate: { grip: FLOOR_BEHIND, lean: () => 26, height: () => 0.62, stance: 0.5 } },
    { t: T.lantai1 + 0.9, face: "neutral", dur: 1.0 },
    { t: T.konon + 0.1, walk: [SINK.x, SINK.z], dur: 4.7 },
    { t: T.mencuci - 0.9, dur: 6.4, operate: { grip: PLATES, lean: () => 22, height: (t) => 1.03 + 0.05 * Math.sin(t * 5), bob: (t) => 0.5 + 0.5 * Math.sin(t * 5.2), stance: 0.34 } },
    { t: T.mencuci - 0.1, face: "focus", dur: 3 },
  ],
};
tracks.rafi.push({ t: T_WALK2, walk: [2.35, 0.3], dur: 1.3 });   // to the threshold: the closing frame is the hook frame
export const cast = makeCast(members, tracks);

// ---------- the shot list: written from the target list of the voice (B86): one shot per thing the voice names, the size by what it is -------------------------------------------
const cam = (x: number, y: number, z: number, lx = x, ly = 1.0, lz = 0.3): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const RAFI_AT = { pos: V(1.4, 0, 0.2), h: 1.7 }, FAREL_AT = { pos: V(0.5, 0, 0.1), h: 1.7 }, RIZAL_AT = { pos: V(3.1, 0, 0.35), h: 1.7 }, RIZAL_SLIP = { pos: V(1.9, 0, 1.0), h: 1.7 }, SINK_AT = { pos: V(-2.6, 0, -1.2), h: 1.7 };
const CANOPY = { pos: V(1.62, 1.55, 0.38), h: 0.6 }, LAMP_AT = { pos: V(0.95, 1.75, 0.2), h: 0.6 }, RIM = { pos: V(0.95, 1.5, 0.5), h: 0.5 }, FLOOR_P = { pos: V(1.4, 0, 0.8), h: 0.05 };
const PLATE_STACK = { pos: V(-2.6, 0.9, -1.5), h: 0.45 }, ROOM_AT = { pos: V(0.4, 0, 0.3), h: 1.2 }, PUD3 = { pos: V(1.9, 0, 1.0), h: 0.3 };
export const HOOK_CAM = cam(1.4, 1.35, 6.2, 1.4, 1.15, 0.2);

const C0b = cam(1.4, 1.33, 5.9, 1.4, 1.15, 0.2);
const C1 = frame(CANOPY, "insert", "low", { w: 1.6 });
const C2 = frame(ROOM_AT, "aerial", "high", { side: -8 });
const C3 = frame(FAREL_AT, "close", "eye", { side: 10 });
const C4 = frame(FAREL_AT, "medium", "eye", { side: -12 });
const C5 = frame(PLATE_STACK, "insert", "high", { w: 1.2 });
const C6 = frame(ROOM_AT, "wide", "threeq", { side: -14 });
const C7 = frame(RIZAL_AT, "medium", "eye", { side: -10 });
const C8 = frame(RAFI_AT, "close", "eye", { side: 8 });
const C9 = frame(RIZAL_AT, "medium", "low", { side: 12 });
const C10 = frame(RIZAL_AT, "close", "eye", { side: -8 });
const C11 = frame(CANOPY, "insert", "eye", { w: 1.7 });
const C12 = frame(FAREL_AT, "close", "eye", { side: 6 });
const C13 = frame(RAFI_AT, "medium", "eye", { side: -10 });
const C14 = frame(RIM, "insert", "eye", { w: 1.0 });
const C15 = frame(LAMP_AT, "medium", "low", { side: 8 });
const C16 = frame(RIM, "insert", "high", { w: 1.0, side: 14 });
const C17 = frame(FLOOR_P, "insert", "top", { w: 2.6 });
const C18 = frame(RIZAL_AT, "medium", "eye", { side: 10 });
const C19 = cam(3.5, 1.15, 5.4, 3.1, 1.0, 0.6);
const C19b = cam(2.5, 1.15, 5.4, 2.0, 1.0, 0.9);
const C20 = frame(PUD3, "insert", "low", { w: 0.9 });
const C21 = frame(RIZAL_SLIP, "medium", "threeq", { side: -6 });
const C22 = frame(ROOM_AT, "wide", "eye", { side: 0 });
const C23a = frame(RIZAL_SLIP, "close", "eye", { side: 10 });
const C23b = frame(PUD3, "insert", "high", { w: 1.2 });
const C24 = frame(ROOM_AT, "aerial", "high", { side: 10 });
const C25 = frame(FLOOR_P, "insert", "top", { w: 2.2, side: 12 });
const C26 = frame(PUD3, "insert", "low", { w: 1.0, side: -14 });
const C27 = frame(SINK_AT, "medium", "eye", { side: 14 });
const C28 = frame(PLATE_STACK, "insert", "high", { w: 1.0, side: -12 });
const C29 = cam(1.0, 1.25, 5.6, 1.3, 1.05, 0.3);

export const shots: Shot[] = [
  { from: 0, target: "Rafi opens the umbrella, Farel beside him", a: HOOK_CAM, b: C0b, ease: "io" },                                           // the hook, locked to the loop framing at its start
  { from: T.enam - 0.3, target: "enam belas jari-jari (from below)", a: C1, b: dolly(C1, 0.08), ease: "io" },
  { from: T.di1, target: "ruang tamu (the whole room, aerial)", a: C2, b: orbit(C2, 3), ease: "io" },
  { from: T.farel1 - 0.1, target: "Farel memekik", a: C3, b: dolly(C3, 0.08), ease: "out" },
  { from: T.farel2, target: "Farel bilang: pamali", a: C4, b: dolly(C4, 0.07), ease: "io" },
  { from: T.taruh - 0.05, target: "taruhan: piring (sink from above)", a: C5, b: dolly(C5, 0.08), ease: "io" },
  { from: T.rafi2 - 0.05, target: "Rafi melawan Rizal (two sides)", a: C6, b: dolly(C6, 0.06), ease: "lin" },
  { from: T.yakin - 0.1, target: "Rizal yakin cuma takhayul", a: C7, b: dolly(C7, 0.07), ease: "io" },
  { from: T.rafi3 - 0.05, target: "Rafi tidak menjelaskan", a: C8, b: dolly(C8, 0.08), ease: "out" },
  { from: T.rizal2 - 0.05, target: "Rizal terbahak", a: C9, b: dolly(C9, 0.06), ease: "io" },
  { from: T.q1 - 0.15, target: "payung doang bisa bikin sial?", a: C10, b: dolly(C10, 0.08), ease: "io" },
  { from: T.mana - 0.1, target: "mana buktinya: the umbrella", a: C11, b: dolly(C11, 0.07), ease: "out" },
  { from: T.farel3 - 0.05, target: "Farel menutup mata", a: C12, b: dolly(C12, 0.08), ease: "io" },
  { from: T.rafi4 - 0.05, target: "Rafi memegang payung terbuka", a: C13, b: tiltTo(C13, V(1.62, 1.55, 0.38)), ease: "io" },
  { from: T.ujung - 0.1, target: "ujung jari-jari (the rim tips)", a: C14, b: dolly(C14, 0.06), ease: "io" },
  { from: T.lampu1 - 0.15, target: "lampu gantung (low)", a: C15, b: dolly(C15, 0.06), ease: "io" },
  { from: T.air - 0.1, target: "air hujan menetes (rim drips)", a: C16, b: dolly(C16, 0.08), ease: "io" },
  { from: T.keramik - 0.1, target: "keramik: tiga genangan (top)", a: C17, b: dolly(C17, 0.06), ease: "lin" },
  { from: T.rizal3 - 0.1, target: "Rizal masih tertawa", a: C18, b: dolly(C18, 0.07), ease: "io" },
  { from: T.lalu - 0.1, target: "Rizal berlari masuk (track)", a: C19, b: C19b, ease: "lin" },
  { from: T.menginjak - 0.15, target: "menginjak genangan (low)", a: C20, b: dolly(C20, 0.07), ease: "io" },
  { from: T.terpleset - 0.15, target: "terpeleset duduk di lantai", a: C21, b: dolly(C21, 0.05), ease: "io" },
  { from: T.bukan - 0.05, target: "(cut-away: rangka logam berpegas) Rizal on the floor", a: C23a, b: dolly(C23a, 0.05), ease: "io" },
  { from: T.dibuka - 0.05, target: "(cut-away: ruang sempit) the puddle", a: C23b, b: dolly(C23b, 0.05), ease: "io" },
  { from: T.konon - 0.05, target: "pamali lahir (room, aerial)", a: C24, b: orbit(C24, -8), ease: "io" },
  { from: T.dan - 0.1, target: "air menetesnya (puddles, top)", a: C25, b: dolly(C25, 0.06), ease: "io" },
  { from: T.lantai2 - 0.25, target: "lantai licin (low)", a: C26, b: dolly(C26, 0.07), ease: "io" },
  { from: T.rizal5 - 0.05, target: "Rizal mencuci piring", a: C27, b: dolly(C27, 0.06), ease: "io" },
  { from: T.piring2, target: "piring seminggu (stack, high)", a: C28, b: dolly(C28, 0.07), ease: "io" },
  { from: T.rafi5 - 0.1, target: "Rafi membuka payung lagi (pull-out onto the hook framing)", a: C29, b: HOOK_CAM, ease: "io" },                  // the loop
];
export const outroShots: Shot[] = [{ from: 0, target: "Rafi opens the umbrella", a: HOOK_CAM }];
export const cutawayAt = [[T.bukan - 0.05, T.dibuka - 0.05], [T.dibuka - 0.05, T.konon - 0.05]] as const;   // the cut-aways cover the 3D picture
export { C22 };
