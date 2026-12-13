/* Di kota ini, angka di atas kepala nunjukin seberapa jujur kamu: the moments, the blocking, the number tags and the shot list, all pure (no React, no
   three.js), in world studs (a person 3.4 tall, DESIGN.md section 14, B137). The story follows the world-rule shape (profiles/blok-town.md rule 16): a number
   over each head says how honest you are; the hero's spins. The limit: nobody may touch a number, or the whole town gets swapped. The hero is the odd one:
   the bank guard cannot decide, his number spins faster when he runs (the planted loophole), and Kakek says "yang penting yang di dalam". The crisis grows
   from the rule: Mas Joni (99) announces from the kelurahan steps that spinning numbers leave town on the five o'clock angkot; the clock says four. He runs
   round the square, his number becomes a rotor, he flies; the wind blows every number off every head and they land on the wrong ones (Tigor 100, Darto 3, a
   goat 99 and becomes the RT treasurer, Joni the scoreboard's 0); the clock loses its numerals, so there is no five o'clock and the angkot never leaves; the
   rotor dies and he falls in front of the kelurahan; now everyone has to talk first; Kakek pats his head; Joni begs for a spin; his number spins again.
   Blocking from above (x to the right of the opening shot, z toward its camera):
      the town square (alun-alun) |x|,|z| < 22 with the clock tower at its centre; a ring road 22..30 round it, sidewalks 30..33, buildings beyond:
      the bank north (its door at z -34), the kelurahan office west (its front at x -35, steps at x -34..-32), the hero's house east (Kakek on its porch),
      the football field south (its scoreboard at z 36); Pak Darto's vegetable stall and the sandal stall on the square's south edge; the RT post on its west
      edge; the "no touching" sign on the square's north-west path.
   Every time comes from the voice (words.json) through `T` (B111): `wn(word, about)` takes the spoken word nearest that second. */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[];
const near = (tok: string, about: number) => { const m = X.filter((w) => w.w === tok); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a;
const wnb = (tok: string, about: number) => near(tok, about).b;

/** the moments of the story, read from the voice */
export const T = {
  // hook
  angka0: wn("angka", 1), jujur: wn("jujur", 3), punya: wn("punyaku", 5), nggak: wn("nggak", 7), hookEnd: wnb("berhenti.", 8),
  // the town
  pak: wn("Pak", 10), seratus: wn("seratus,", 12), dagangannya: wn("dagangannya", 13), bang: wn("Bang", 15), tiga: wn("tiga,", 16), baru: wn("baru", 17), tutup: wn("tutup", 18.5), dompet: wn("dompet.", 19),
  satpam: wn("Satpam", 20), bukain: wn("bukain", 21), angka1: wn("angka", 21.5), sembilan: wn("sembilan", 22),
  // the limit: no touching, or the town gets swapped
  cuma: wn("Cuma", 23.4), disentuh: wn("angka", 25.2), kata: wn("Kata", 26.8), satuKota0: wn("satu", 29.6), ketuker: wn("ketuker", 31), larEnd: wnb("semua.", 31.5),
  // the bank: the guard cannot decide
  kalau: wn("Kalau", 33.7), pak1: wn("Pak", 34.6), masuk: wn("Masuk...", 36.6), jangan: wn("jangan...", 37.5), masuk2: wn("masuk!", 38.4),
  // late for school: running spins it faster (the loophole, planted)
  tiap: wn("Tiap", 40.2), angkakuS: wn("angkaku", 42.2), rambut: wn("rambutku", 43.6),
  // Kakek
  kakek: wn("Kakek", 46.3), angkaK: wn("Angka", 47.9), yang0: wn("Yang", 50.5), dalam0: wn("dalam.", 51.7),
  // Joni's announcement
  terus: wn("Terus", 52.7), naik: wn("naik", 56), sorak: 57.96, mulai0: wn("Mulai", 58.9), diangkut: wn("diangkut", 61.3), satuKota: wn("Satu", 64.1), jam4: wn("Jam", 65.9), empat: wn("empat.", 67.4),
  // the run round the square
  akuMau: wn("Aku", 68.6), lari0: wn("Jadi", 70.1), ngelilingin: wn("ngelilingin", 73), makin: wn("Makin", 74.5), angkaku: wn("angkaku", 75.9), wuung: wn("Wuung...", 77.7), wuung2: wn("wuung...", 78.2),
  sampai: wn("sampai", 78.7), napak: wn("napak", 79.9), angkaku2: wn("Angkaku", 81.4), baling: wn("baling-baling!", 82.1),
  // the flight, the numbers blow off
  aku: wn("Aku", 83.4), anginnya: wn("Anginnya", 85.6), semua: wn("Semua", 86.9), copot: wn("copot,", 88.3), beterbangan: wn("beterbangan", 88.8),
  // the numbers land on the wrong heads
  bang1: wn("Bang", 91), kejatuhan: wn("kejatuhan", 91.9), pintu: wn("pintu", 93.2), terbuka: wn("kebuka", 94.1),
  pak2: wn("Pak", 95.2), kejatuhan1: wn("kejatuhan", 95.7), pembelinya: wn("pembelinya", 96.9), kabur: wn("kabur", 97.4),
  // the goat, Joni's 0
  angka3: wn("Angka", 99.1), mendarat: wn("mendarat", 100.7), kambing: wn("kambing.", 101.6), sekarang: wn("Sekarang", 103), bendahara: wn("bendahara", 104), mas2: wn("Mas", 105.2),
  kejatuhan2: wn("Kejatuhan", 106), nol: wn("nol", 106.9), papan: wn("papan", 107.3),
  // no five o'clock
  jam: wn("Jam", 108.9), kehilangan: wn("kehilangan", 109.8), nggakAda: wn("Nggak", 112.1), angkotnya: wn("Angkotnya", 113.5),
  // the fall
  lalu: wn("Lalu", 115.6), baling2: wn("baling-balingku", 116.2), pelan: wn("pelan-pelan", 117), mati: wn("berhenti...", 117.6), dan: wn("dan", 118.3), aku3: wn("aku", 118.7), jatuh: wn("jatuh.", 119), bruk: wn("BRUKKK!", 120.1),
  tepat: wn("Tepat", 121.3), kantor: wn("kantor", 122),
  // now
  satu: wn("Satu", 123.1), sekarang1: wn("Sekarang", 125.1), semua1: wn("semua", 128.4), kakek2: wn("Kakek", 130.2), nepuk: wn("nepuk", 130.6), kan: wn("Kan,", 131.6),
  mas3: wn("Mas", 135), lari1: wn("lari", 135.7), tolong: wn("Tolong,", 136.9), dan1: wn("Dan", 138.6), mulai: wn("Mulai", 139.8), muter1: wn("muter", 140.4),
};
export const LOOP_AT = wnb("lagi.", 140.6);       // the voice ends here; from here the picture is the first moment again (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;             // the outro beat (story.json) is 0.7 s
export const HOLDS = [{ t: T.bruk, dur: 0.15 }];   // hit-stop on the landing: the picture freezes, the voice runs on
export const held = (t: number) => { for (const h of HOLDS) if (t >= h.t && t < h.t + h.dur) return h.t; return t; };

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const PL = 0.06, SW = 0.2;                         // the square's paving, the sidewalks
export const HERO: V3 = [5, PL, 6];                        // where the hero stands on the square at the start
export const DOOR = { x: 0, z: -34, w: 1.6 };              // the bank's sliding door: two panels, each w wide, on the bank's front face
export const AT_DOOR: V3 = [0.4, SW, -31.6];               // the hero in front of it
export const STALL: V3 = [8, 0, 17];                       // Pak Darto's vegetable stall (its counter), facing the square (-z)
export const SANDAL: V3 = [15.5, 0, 17];                   // the sandal stall beside it
export const BOARD: V3 = [-6, 0, 36];                      // the football scoreboard across the south road, facing the square
export const CLOCK = { h: 15.5, top: 22 };                 // the clock tower at the centre: its faces at h
export const POS_RT: V3 = [-17, 0, -12];                   // the RT post (a small gazebo with a table) on the square's west edge
export const HOUSE: V3 = [36.5, 0, 10];                    // the front of the hero's house, east, facing the square (-x)
export const LAND: V3 = [-28.5, 0.02, 0];                  // where he falls: the road in front of the kelurahan office
export const GOAT: V3 = [-12, PL, -8];
export const STOP: V3 = [10, 0.02, -26];                   // the angkot stop on the north road
export const SIGN: V3 = [9.5, PL, 1.4];                    // the "DILARANG SENTUH ANGKA" board on the square, near the hero, facing +z
export const STEPS = { x0: -35, x1: -32, top: 0.9 };       // the kelurahan's three steps in front of its door (x -35 the door, -32 the bottom step), z -2..2
export const PORCH: V3 = [34.2, SW, 12.8];                 // Kakek on the hero's porch, east
export const KAKEK_BENCH: V3 = [-6, PL, 15.4];             // Kakek on the square's south bench while he warns the kids

const cl = (u: number) => Math.min(1, Math.max(0, u));
const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
const bez = (a: V3, b: V3, c: V3, u: number): V3 => [0, 1, 2].map((k) => (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * b[k] + u * u * c[k]) as V3;
const lerp = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
const face = (from: V3, to: V3) => rotTo(to[0] - from[0], to[2] - from[2]);

// ---------- the hero: on the square, at the bank, late for school, at Kakek's porch, at the back of the crowd, the run round the square, the flight, the fall ----------
const RUN0 = T.ngelilingin + 0.5;                          // he turns the north-west corner onto the north road here
export const runX = (t: number) => { const d = Math.max(0, t - RUN0); return -26 + 4.5 * d + 0.35 * d * d; };
const LIFT: V3 = [runX(T.napak), 0.02, -24.6];
const UP: V3 = [runX(T.napak) + 4, 5, -24.6];
const ORBIT = { r: 7, y: 27, from: T.aku + 1.9, w: 0.55 };
const orbitAt = (t: number): V3 => { const a = Math.PI / 2 + ORBIT.w * (t - ORBIT.from); return [ORBIT.r * Math.cos(a), ORBIT.y + 0.4 * Math.sin(t * 2.3), ORBIT.r * Math.sin(a)]; };
const OVER: V3 = [LAND[0], ORBIT.y, LAND[2]];
const SCHOOL: [V3, V3, V3] = [[27.5, 0.02, -18], [27.5, 0.02, 8.6], [32.6, SW, 11.2]];   // late for school: down the east road to his house
const BACK: V3 = [-21.4, 0.02, 4.2];                      // at the back of the crowd
export const heroAt = (t: number): { p: V3; ry: number; state: "stand" | "walk" | "door" | "run" | "lift" | "fly" | "hang" | "fall" | "lie" | "porch" } => {
  if (t < T.kalau) return { p: HERO, ry: rotTo(-0.5, 1), state: "stand" };
  if (t < T.pak1) { const u = cl((t - T.kalau) / (T.pak1 - 0.1 - T.kalau)); return { p: lerp([1, SW, -25.5], AT_DOOR, u), ry: Math.PI, state: u < 1 ? "walk" : "door" }; }
  if (t < T.tiap) {
    const step = t >= T.masuk + 0.15 && t < T.jangan + 0.1 ? 0.7 : t >= T.masuk2 + 0.1 && t < T.masuk2 + 0.6 ? 0.7 : 0;   // he steps in when it opens, back when it shuts
    return { p: [AT_DOOR[0], SW, AT_DOOR[2] - step], ry: Math.PI, state: "door" };
  }
  if (t < T.kakek - 0.4) { const u = cl((t - T.tiap) / (T.kakek - 1.2 - T.tiap)); return u < 1 ? { p: lerp(SCHOOL[0], SCHOOL[1], ez(u * 0.15 + u * 0.85)), ry: 0, state: "run" } : { p: SCHOOL[1], ry: 0, state: "run" }; }
  if (t < T.terus) { const u = cl((t - (T.kakek - 0.4)) / 0.6); return { p: lerp(SCHOOL[1], SCHOOL[2], u), ry: face(SCHOOL[2], PORCH), state: u < 1 ? "walk" : "porch" }; }
  if (t < T.lari0) return { p: BACK, ry: t >= T.akuMau ? rotTo(0.15, 1) : rotTo(-1, 0), state: "stand" };
  if (t < RUN0) { const u = cl((t - T.lari0) / (RUN0 - T.lari0)); const c: V3 = [-26, 0.02, -24.6]; return { p: bez(BACK, [-26, 0.02, 4.2], c, u), ry: u < 0.5 ? Math.PI : rotTo(0.6, -1), state: "run" }; }
  if (t < T.napak) return { p: [runX(t), 0.02, -24.6], ry: rotTo(1, 0), state: "run" };
  if (t < T.aku) { const u = ez((t - T.napak) / (T.baling + 0.3 - T.napak)); return { p: lerp(LIFT, UP, u), ry: rotTo(1, 0), state: "lift" }; }
  if (t < ORBIT.from) { const u = ez((t - T.aku) / (ORBIT.from - T.aku)); return { p: bez(UP, [44, 34, -18], orbitAt(ORBIT.from), u), ry: rotTo(-1, 0.6), state: "fly" }; }
  if (t < T.lalu) { const p = orbitAt(t), a = Math.PI / 2 + ORBIT.w * (t - ORBIT.from); return { p, ry: rotTo(-Math.sin(a), Math.cos(a)), state: "fly" }; }
  if (t < T.mati) { const u = ez((t - T.lalu) / (T.mati - 0.4 - T.lalu)); return { p: lerp(orbitAt(T.lalu), OVER, u), ry: rotTo(-1, 0), state: "fly" }; }
  if (t < T.aku3) return { p: [OVER[0], OVER[1] + 0.15 * Math.sin(t * 9), OVER[2]], ry: rotTo(1, 0.3), state: "hang" };
  if (t < T.bruk) { const u = cl((t - T.aku3) / (T.bruk - T.aku3)); return { p: [OVER[0], OVER[1] * (1 - u * u) + LAND[1] * u * u, OVER[2]], ry: rotTo(1, 0.3), state: "fall" }; }
  return { p: LAND, ry: rotTo(1, 0), state: "lie" };
};
/** his hair stands up on "rambutku sampai berdiri" (0 to 1) */
export const hairUp = (t: number) => (t < T.rambut ? 0 : t < T.kakek - 0.6 ? ez((t - T.rambut) / 0.25) : 1 - ez((t - T.kakek + 0.6) / 0.4));
/** every number trembles on "satu kota bakal ketuker semua" (what would happen) */
export const tremble = (t: number) => (t >= T.satuKota0 && t < T.larEnd + 0.4 ? 1 : 0);

/** the hero's number sign: its turn (radians) and how flat it lies (0 upright, 1 a rotor), from the spin rate over time (integrated at 120 Hz) */
const rate = (t: number) => {
  if (t >= T.tiap && t < T.kakek) return 4 + 22 * ez((t - T.tiap) / 1.2) * (1 - ez((t - T.kakek + 0.8) / 0.8));   // late for school: running spins it faster
  if (t < T.makin) return 4;
  if (t < T.wuung) return 4 + 26 * ez((t - T.makin) / (T.wuung - T.makin));
  if (t < T.pelan) return 30 + 45 * ez((t - T.wuung) / 1.2);
  if (t < T.mati) return 75 * (1 - ez((t - T.pelan) / (T.mati - T.pelan)));
  if (t < T.mulai) return 0;
  return 4 * ez((t - T.mulai) / 0.6);
};
const SPIN = (() => { const n = Math.ceil(TOTAL * 120) + 2, a = new Float64Array(n); for (let i = 1; i < n; i++) a[i] = a[i - 1] + rate(i / 120) / 120; return a; })();
export const spinAngle = (t: number) => SPIN[Math.max(0, Math.min(SPIN.length - 1, Math.round(t * 120)))];
export const spinRate = rate;
export const rotorFlat = (t: number) => (t < T.wuung ? 0 : t < T.mati + 0.3 ? ez((t - T.wuung) / 0.4) : 1 - ez((t - T.mati - 0.3) / 0.3));
export const rotorOn = (t: number) => t >= T.wuung && t < T.mati;
/** the number the spinning sign shows: a new one every 0.12 s while it turns; "?" when it has stopped */
export const heroNumber = (t: number) => (t >= T.mati + 0.2 && t < T.mulai ? "?" : String(((Math.floor(t / 0.12) * 37) % 99) + 1));

// ---------- the townsfolk: where each stands, scene by scene ----------
export type Who = "darto" | "tigor" | "engkos" | "joni" | "kakek" | "c1" | "c2" | "c3" | "w1" | "w2" | "b1" | "b2" | "goat";
export const PEOPLE: Exclude<Who, "goat">[] = ["darto", "tigor", "engkos", "joni", "kakek", "c1", "c2", "c3", "w1", "w2", "b1", "b2"];
const LOOKUP: Record<Who, V3> = {                          // from the run to the fall: everyone is back at their place and looks up
  darto: [8, PL, 18.8], tigor: [3, SW, -30.2], engkos: [2.8, SW, -32.4], joni: [-8.5, SW, -30.6], kakek: [34.6, SW, 12.4], c1: [5.0, PL, 15.0], c2: [3.6, PL, 13.6], c3: [2.2, PL, 12.2],
  w1: [-6, PL, 4], w2: [-3.4, PL, 1.6], b1: [0, SW, -36], b2: [5, PL, -7], goat: GOAT,
};
export const KAKEK_A: V3 = [1.6, PL, 8.8];                 // Kakek beside the hero on the square (the hook to the limit)
/** the crowd in front of the kelurahan steps for Joni's announcement, facing the steps */
const HEAR: Partial<Record<Who, V3>> = { darto: [-27.2, 0.02, -3.6], tigor: [-26.4, 0.02, 2.4], engkos: [-25.0, 0.02, -1.0], kakek: [-24.2, 0.02, 4.6], c1: [-24.6, 0.02, -5.2],
  c2: [-23.4, 0.02, -2.6], c3: [-27.8, 0.02, 0.6], w1: [-23.2, 0.02, 1.4], w2: [-25.6, 0.02, 5.6], b2: [-28.4, 0.02, 4.0] };
export const JONI_UP: [V3, V3, V3] = [[-21.4, 0.02, -9], [STEPS.x1 + 0.4, SW, 0.3], [STEPS.x0 + 1.2, SW + STEPS.top, 0.3]];   // Joni walks up, climbs the steps, stands at the top
/** the crowd round him at the end, from the square's side, facing him */
const CROWD: Partial<Record<Who, [number, number]>> = { darto: [-60, 7], c1: [-38, 8.4], tigor: [-15, 7.6], engkos: [5, 8.6], w1: [24, 7.4], w2: [45, 8.2], c2: [64, 7], c3: [-75, 9.4], b2: [80, 9], goat: [33, 5.6], kakek: [-100, 7.4] };
const crowdAt = (w: Who): V3 => { const [deg, r] = CROWD[w] ?? [0, 8], a = (deg * Math.PI) / 180; return [LAND[0] + r * Math.cos(a), 0.02, LAND[2] + r * Math.sin(a)]; };
export const JONI_RUN: [V3, V3] = [[-14, PL, 7], [LAND[0] + 3.2, 0.02, LAND[2] + 1.3]];
export const KAKEK_PAT: V3 = [LAND[0] + 0.6, 0.02, LAND[2] - 1.6];   // beside the hero (on the far side from the end shots' cameras), his hand on his head
export const SIT = T.satu + 0.6;                           // the hero sits up after the fall

export type Place = { p: V3; ry: number; visible: boolean; walk?: number };   // walk: the stride phase when walking
export const placeOf = (w: Who, t: number): Place => {
  if (t >= T.satu) {                                       // the end: around him in front of the kelurahan
    if (w === "b1") return { p: [0, SW, -36], ry: 0, visible: false };
    if (w === "joni") {
      if (t < T.lari1) return { p: JONI_RUN[0], ry: face(JONI_RUN[0], LAND), visible: true };
      const u = cl((t - T.lari1) / (T.tolong - 0.15 - T.lari1));
      return { p: lerp(JONI_RUN[0], JONI_RUN[1], u), ry: face(JONI_RUN[0], LAND), visible: true, walk: u < 1 ? t * 9 : undefined };
    }
    if (w === "kakek" && t >= T.kakek2 - 0.9) { const a = crowdAt("kakek"), u = cl((t - T.kakek2 + 0.9) / 0.9); return { p: lerp(a, KAKEK_PAT, u), ry: face(a, KAKEK_PAT), visible: true, walk: u < 1 ? t * 8 : undefined }; }
    const p = crowdAt(w), talk = t >= T.sekarang1 + 0.3;
    const partner: Partial<Record<Who, Who>> = { darto: "c1", c1: "darto", tigor: "engkos", engkos: "tigor", w1: "w2", w2: "w1", c2: "b2", b2: "c2", c3: "darto", goat: "w1" };
    return { p, ry: talk && partner[w] ? face(p, crowdAt(partner[w]!)) : face(p, LAND), visible: true };
  }
  if (t >= T.makin) {                                      // the run, the flight, the swaps
    if (w === "tigor" && t >= T.terbuka) { const u = cl((t - T.terbuka) / 0.8); return { p: lerp(LOOKUP.tigor, [0, SW, -35.5], u), ry: Math.PI, visible: u < 1, walk: t * 8 }; }
    if (w === "b1") return { p: LOOKUP.b1, ry: 0, visible: false };
    if (["c1", "c2", "c3"].includes(w) && t >= T.kabur) {
      const k = Number(w[1]) - 1, d = t - T.kabur, p0 = LOOKUP[w];
      return { p: [p0[0] + (k - 1) * 3.2 * d, PL, p0[2] - 7 * d], ry: rotTo((k - 1) * 0.4, -1), visible: d < 3.5, walk: d * 14 };
    }
    if (w === "goat" && t >= T.sekarang) return { p: [POS_RT[0], PL, POS_RT[2] - 1.3], ry: 0, visible: true };
    return { p: LOOKUP[w], ry: w === "darto" ? Math.PI : w === "engkos" ? rotTo(-1, 0.2) : w === "joni" ? rotTo(0.5, 1) : w === "tigor" ? rotTo(-0.4, 1) : w === "kakek" ? rotTo(-1, 0) : rotTo(0.3, -0.4), visible: true };
  }
  if (t >= T.terus) {                                      // Joni's announcement at the kelurahan steps
    if (w === "joni") {
      if (t < T.naik) { const u = cl((t - T.terus - 0.6) / (T.naik - T.terus - 0.6)); return { p: lerp(JONI_UP[0], JONI_UP[1], u), ry: face(JONI_UP[0], JONI_UP[1]), visible: true, walk: u > 0 && u < 1 ? t * 8 : undefined }; }
      const u = cl((t - T.naik) / 1.1); if (u < 1) return { p: lerp(JONI_UP[1], JONI_UP[2], u), ry: rotTo(-1, 0), visible: true, walk: t * 8 };
      return { p: JONI_UP[2], ry: rotTo(1, 0), visible: true };
    }
    if (w === "b1") return { p: LOOKUP.b1, ry: 0, visible: false };
    if (w === "goat") return { p: GOAT, ry: rotTo(0.4, 1), visible: true };
    const p = HEAR[w]!, back: V3 = [-21.4, 0.02, 4.2];
    return { p, ry: t >= T.satuKota + 0.15 && t < T.akuMau + 1 ? face(p, back) : face(p, [-33, 0, 0]), visible: true };
  }
  // the town before the announcement
  switch (w) {
    case "darto": return { p: LOOKUP.darto, ry: Math.PI, visible: true };
    case "kakek": return t < T.tiap ? { p: KAKEK_A, ry: face(KAKEK_A, HERO), visible: true } : { p: LOOKUP.kakek, ry: rotTo(-1, -0.4), visible: true };
    case "c1": case "c2": case "c3": return { p: LOOKUP[w], ry: rotTo(0.7, 1), visible: true };
    case "tigor": return { p: [-4, PL, 9.4], ry: Math.PI, visible: true };
    case "w1": case "w2": {
      const p0: V3 = w === "w1" ? [-5.6, PL, 6.6] : [-2.5, PL, 6.8];
      if (t < T.dompet + 0.1) return { p: p0, ry: face(p0, [-4, PL, 9.4]), visible: true };
      const d = Math.min(t - T.dompet - 0.1, 2.2), dir = w === "w1" ? -1 : 1;
      return { p: [p0[0] + dir * 1.9 * d, PL, p0[2] - 1.1 * d], ry: rotTo(dir, -0.6), visible: true, walk: d < 2.2 ? d * 8 : undefined };
    }
    case "engkos": return { p: LOOKUP.engkos, ry: rotTo(-1, 0.2), visible: true };
    case "joni": return { p: LOOKUP.joni, ry: rotTo(1, 0.15), visible: true };
    case "b1": {                                           // 95: walks up to the door, it opens for him, he goes in
      const a: V3 = [-4, SW, -28], b: V3 = [0, SW, -32.2], c: V3 = [0, SW, -36];
      if (t < T.satpam) return { p: a, ry: face(a, b), visible: true };
      if (t < T.bukain) { const u = cl((t - T.satpam) / (T.bukain - T.satpam)); return { p: lerp(a, b, u), ry: face(a, b), visible: true, walk: t * 8 }; }
      const u = cl((t - T.bukain - 0.25) / 0.7); return { p: lerp(b, c, u), ry: Math.PI, visible: u < 1, walk: t * 8 };
    }
    case "b2": {                                           // 40: walks up too, the door stays shut, he bumps into it and sits down; later he rubs his nose
      const a: V3 = [8.5, SW, -30.6], b: V3 = [0.5, SW, -33.0];
      if (t < T.angka1) return { p: a, ry: face(a, b), visible: true };
      if (t < BUMP_AT) { const u = cl((t - T.angka1) / (BUMP_AT - T.angka1)); return { p: lerp(a, b, u), ry: face(a, b), visible: true, walk: t * 8 }; }
      const u = ez((t - BUMP_AT) / 0.3); return { p: lerp(b, [4.4, SW, -30.0], u), ry: face(a, b), visible: true };
    }
    case "goat": return { p: GOAT, ry: rotTo(0.4, 1), visible: true };
  }
};
export const BUMP_AT = wn("puluh.", 22.4) + 0.05;

/** the bank's door: how far open (0 shut, 1 open), from who it lets in */
export const doorOpen = (t: number) => {
  const win = (a: number, b: number) => (t < a || t > b + 0.3 ? 0 : t < a + 0.3 ? ez((t - a) / 0.3) : t < b ? 1 : 1 - ez((t - b) / 0.3));
  return Math.max(win(T.bukain, T.bukain + 0.9), win(T.masuk, T.jangan - 0.05), win(T.masuk2, T.masuk2 + 0.35), win(T.terbuka - 0.15, T.terbuka + 1.1) * 1.3);
};
export const BONK_AT = T.masuk2 + 0.65;                   // the door shuts on his nose

// ---------- the number tags: who wears which number, and the ones that fly ----------
export const START: Partial<Record<Who, string>> = { darto: "100", tigor: "3", engkos: "92", joni: "99", kakek: "88", c1: "87", c2: "64", c3: "95", w1: "70", w2: "81", b1: "95", b2: "40" };
const SETTLE = T.copot + 2.0;                              // the numbers nobody names land at the end of "beterbangan kayak daun kering"
/** the swaps: each number blows off its owner on "copot" and lands on its new owner at `land` (Tigor gets 100 on "kejatuhan", Darto 3 on the second,
    the goat Joni's 99 on "kambing"); the scoreboard's 0 flies to Joni on "nol" */
export const FLIGHTS: { n: string; from: Who | "board"; to: Who; pop: number; land: number }[] = [
  { n: "100", from: "darto", to: "tigor", pop: T.copot, land: T.kejatuhan + 0.2 },
  { n: "3", from: "tigor", to: "darto", pop: T.copot + 0.05, land: T.kejatuhan1 + 0.2 },
  { n: "99", from: "joni", to: "goat", pop: T.copot + 0.1, land: T.kambing },
  { n: "92", from: "engkos", to: "kakek", pop: T.copot + 0.15, land: SETTLE + 0.2 },
  { n: "87", from: "c1", to: "engkos", pop: T.copot + 0.2, land: SETTLE },
  { n: "64", from: "c2", to: "c1", pop: T.copot + 0.25, land: SETTLE + 0.35 },
  { n: "95", from: "c3", to: "b2", pop: T.copot + 0.3, land: SETTLE + 0.5 },
  { n: "70", from: "w1", to: "c3", pop: T.copot + 0.35, land: SETTLE + 0.65 },
  { n: "81", from: "w2", to: "w1", pop: T.copot + 0.4, land: SETTLE + 0.8 },
  { n: "40", from: "b2", to: "c2", pop: T.copot + 0.45, land: SETTLE + 0.95 },
  { n: "88", from: "kakek", to: "w2", pop: T.copot + 0.5, land: SETTLE + 1.05 },
  { n: "0", from: "board", to: "joni", pop: T.kejatuhan2 + 0.45, land: T.nol },
];
export const TAG_Y = 4.4;                                  // a tag floats this high over the feet (the goat's lower)
export const headOf = (w: Who | "board", t: number): V3 => {
  if (w === "board") return [BOARD[0] - 2.4, 5.9, BOARD[2] - 0.5];   // the away side's 0
  const p = placeOf(w, t).p; return [p[0], p[1] + (w === "goat" ? 3.0 : TAG_Y), p[2]];
};
/** the number on a person's head at t (null: none) */
export const tagOf = (w: Who, t: number): string | null => {
  for (const f of FLIGHTS) if (f.to === w && t >= f.land) return f.n;
  const lost = FLIGHTS.find((f) => f.from === w);
  if (lost && t >= lost.pop) return null;
  return START[w] ?? null;
};
/** a flying number: up off the head, round the town in the wind (tumbling like a leaf), then down onto its new owner */
export const flightAt = (k: number, t: number): { p: V3; spin: V3 } | null => {
  const f = FLIGHTS[k]; if (t < f.pop || t >= f.land) return null;
  const a = headOf(f.from, f.pop), b = headOf(f.to, f.land), s = t - f.pop;
  if (f.from === "board") { const u = cl(s / (f.land - f.pop)); return { p: bez(a, [(a[0] + b[0]) / 2, 22, (a[2] + b[2]) / 2], b, u), spin: [s * 9, s * 6, 0] }; }
  const ang = 0.9 * s + k * 0.63, r = 9 + (k % 4) * 3, swirl: V3 = [r * Math.cos(ang), 13 + (k % 3) * 3 + 1.5 * Math.sin(s * 2 + k), r * Math.sin(ang)];
  const rise = ez(s / 1.2), down = ez((t - (f.land - 0.9)) / 0.9);
  const air = lerp(a, swirl, rise);
  return { p: lerp(air, b, down), spin: [s * (2 + (k % 3)), s * (3 + (k % 2)), s * 1.3] };
};

/** the clock's 12 numerals fly off its face on "kehilangan", one after another */
export const clockNumeral = (k: number, t: number): { p: V3; spin: number } => {
  const a = (k / 12) * Math.PI * 2, home: V3 = [Math.sin(a) * 1.55, CLOCK.h + Math.cos(a) * 1.55, 2.12];
  const s = t - (T.kehilangan + k * 0.04); if (s < 0) return { p: home, spin: 0 };
  return { p: [home[0] + Math.sin(a) * 6 * s + 4 * s, home[1] + 5 * s - 2 * s * s, home[2] + 7 * s], spin: s * 8 };
};
/** the clock's hands (radians, clockwise from 12): four o'clock sharp; once its numerals are gone they spin, there is no five o'clock any more */
export const clockHands = (t: number) => { const s = Math.max(0, t - T.kehilangan - 0.6), k = ez(s / 1.2); return { hour: (Math.PI * 2) / 3 + k * s * 2.2, minute: k * s * 9 }; };
/** the angkot waits at the halte for five o'clock, all story long; it never leaves */
export const BUS: V3 = [STOP[0], 0.02, -28.6];

// ---------- the shots: a camera at time t, cut hard on its word, about every 2 s (profiles/blok-town.md rule 11); close shots frame what the voice names ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const out = (u: number) => 1 - (1 - cl(u)) ** 3;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const WIDE_A: Cam = { pos: [10, 6.2, 16], look: [2, 4.4, -2] }, WIDE_B: Cam = { pos: [9.4, 5.8, 15], look: [2, 4.4, -2] };
const wide = (t: number): Cam => ({ pos: lerp(WIDE_A.pos, WIDE_B.pos, ez(t / 1.3)), look: lerp(WIDE_A.look, WIDE_B.look, ez(t / 1.3)), fov: 50 });
const drift = (a: V3, b: V3, t: number, t0: number, d = 2) => lerp(a, b, ez((t - t0) / d));
const DARTO_HEAD = add(LOOKUP.darto, [0, 3, 0]);
const hp = (t: number) => heroAt(t).p;
const KAKEK_HEAD = add(LOOKUP.kakek, [0, 3.3, 0]);
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  // the hook
  { from: 0, what: "wide: the town square, a number floating over every head, the clock tower (the scale, B137 b)", cam: (t) => wide(t) },
  { from: T.angka0, what: "close on heads in the queue: their numbers float over them", cam: (t) => ({ pos: drift([10.4, 4.4, 9.4], [10.8, 4.5, 9.0], t, T.angka0), look: [4.6, 3.8, 14.4], fov: 46 }) },
  { from: T.jujur, what: "Darto's 100 shines", cam: () => ({ pos: [9.4, 4.4, 13.4], look: [8, 3.6, 18.8], fov: 40 }) },
  { from: T.punya, what: "crash zoom on the hero: his number spins", cam: (t) => { const u = out((t - T.punya) / 0.22); return { pos: lerp([10, 8, 22], [3.6, 3.8, 12.4], u), look: lerp([5, 3, 6], [5, 3.6, 6], u), fov: 44 }; } },
  { from: T.nggak, what: "close on the spinning sign over his head", cam: (t) => ({ pos: drift([3.0, 4.2, 10.8], [3.3, 4.3, 10.4], t, T.nggak), look: [5, 4.4, 6], fov: 40 }) },
  // the town
  { from: T.pak, what: "Pak Darto at his vegetable stall, 100 over his head, a queue", cam: (t) => ({ pos: drift([12.6, 3.6, 9.4], [12.2, 3.7, 9.0], t, T.pak), look: [7.6, 3.2, 17], fov: 54 }) },
  { from: T.dagangannya, what: "over the queue: he hands over the vegetables, money changes hands", cam: () => ({ pos: [9.6, 6.0, 22.4], look: [5, 2.6, 14.5], fov: 54 }) },
  { from: T.bang, what: "Bang Tigor, his 3 over his head, two people in front of him", cam: (t) => ({ pos: drift([-4, 3.6, 2.0], [-4, 3.7, 2.6], t, T.bang), look: [-4, 3.2, 9.4], fov: 44 }) },
  { from: T.baru, what: "side-on: he opens his mouth, they shut their wallets and walk off", cam: () => ({ pos: [4.4, 3.0, 8.0], look: [-4, 2.4, 8.0], fov: 48 }) },
  { from: T.satpam, what: "the bank: the guard at the sliding door", cam: (t) => ({ pos: drift([6, 5.5, -20], [5.6, 5.4, -20.8], t, T.satpam), look: [1, 2.6, -33], fov: 50 }) },
  { from: T.bukain, what: "the door opens for the 95", cam: () => ({ pos: [-3.6, 3.0, -25.4], look: [0, 2.6, -33], fov: 48 }) },
  { from: T.angka1, what: "the 40 walks up, the door stays shut, he bumps into it", cam: () => ({ pos: [5.5, 3.0, -26.0], look: [0.5, 2.2, -33], fov: 50 }) },
  // the limit: nobody touches a number
  { from: T.cuma, what: "the board on the square: DILARANG MENYENTUH ANGKA", cam: (t) => ({ pos: drift(add(SIGN, [1.4, 2.4, 8.8]), add(SIGN, [1.2, 2.5, 8.3]), t, T.cuma), look: add(SIGN, [0, 2.3, 0]), fov: 46 }) },
  { from: T.disentuh, what: "in front: the hero reaches up to his spinning number", cam: () => ({ pos: [3.9, 3.4, 11.4], look: [5, 4.2, 6], fov: 46 }) },
  { from: T.kata, what: "over the hero's shoulder: Kakek wags his finger", cam: (t) => ({ pos: drift([3.4, 3.8, 3.4], [3.2, 3.8, 3.7], t, T.kata), look: add(KAKEK_A, [0, 3.0, 0]), fov: 44 }) },
  { from: T.satuKota0, what: "high wide: every number in the square quivers", cam: (t) => ({ pos: drift([-12, 9, 12], [-11.4, 9.4, 12.4], t, T.satuKota0, 2.4), look: [4, 2.5, 9], fov: 56 }) },
  { from: T.ketuker, what: "close: the queue's numbers quiver on their heads", cam: () => ({ pos: [10.4, 4.4, 9.4], look: [4.6, 4.2, 14.4], fov: 44 }) },
  // the bank: the guard cannot decide
  { from: T.kalau, what: "the hero walks up to the bank door, his number spinning", cam: (t) => ({ pos: drift([-5.6, 3.8, -27.0], [-5.6, 3.9, -27.6], t, T.kalau), look: [0.6, 3.2, -29.4], fov: 54 }) },
  { from: T.pak1, what: "close: Pak Engkos stares at the spinning number, confused", cam: () => ({ pos: [-0.6, 3.6, -28.2], look: [2.4, 3.6, -32.4], fov: 40 }) },
  { from: T.masuk, what: "side-on: the door opens, shuts, opens", cam: () => ({ pos: [-4.5, 3.4, -26.0], look: [1.0, 2.4, -33.4], fov: 46 }) },
  { from: T.masuk2, what: "side-on at the door: it shuts on his nose", cam: () => ({ pos: [-4.6, 3.4, -32.0], look: [0.4, 3.0, -32.4], fov: 44 }) },
  // late for school
  { from: T.tiap, what: "the east road: he runs late for school, toward the camera", cam: (t) => { const p = hp(t); return { pos: [p[0] + 2, 3.2, p[2] + 6.5], look: [p[0], 2.8, p[2]], fov: 50 }; } },
  { from: T.angkakuS, what: "close tracking on the sign: it spins faster", cam: (t) => { const p = hp(t); return { pos: [p[0] + 2.6, 5, p[2] + 4.4], look: [p[0], 4.6, p[2]], fov: 44 }; } },
  { from: T.rambut, what: "close front: his hair stands up", cam: (t) => { const p = hp(t); return { pos: [p[0] + 1, 3.8, p[2] + 6], look: [p[0], 3.6, p[2]], fov: 44 }; } },
  { from: T.kakek, what: "the porch: Kakek laughs, the hero arrives out of breath", cam: () => ({ pos: [28.4, 4, 16.4], look: [33.6, 2.8, 11.8], fov: 50 }) },
  { from: T.angkaK, what: "close: Kakek talks", cam: (t) => ({ pos: drift([30.0, 3.6, 15.4], [30.3, 3.6, 15.1], t, T.angkaK), look: KAKEK_HEAD, fov: 46 }) },
  { from: T.yang0, what: "two-shot: Kakek points at the hero's chest", cam: () => ({ pos: [33.0, 3.2, 6.8], look: [33.4, 2.6, 11.6], fov: 50 }) },
  // Joni's announcement
  { from: T.terus, what: "Mas Joni, 99, walks to the kelurahan office", cam: (t) => { const p = placeOf("joni", t).p; return { pos: [p[0] + 5, 3.6, p[2] + 6], look: [p[0] - 1, 3.0, p[2]], fov: 50 }; } },
  { from: T.naik, what: "low: he climbs the kelurahan steps, the crowd below", cam: () => ({ pos: [-27, 2.0, 11], look: [-33.5, 2.6, 0.3], fov: 54 }) },
  { from: T.mulai0, what: "close low: Joni shouts, his arm up, the notice board beside him", cam: (t) => ({ pos: drift([-30.0, 2.4, 5.0], [-30.3, 2.5, 4.8], t, T.mulai0), look: [-33.8, 3.6, 0.9], fov: 50 }) },
  { from: T.diangkut, what: "the angkot at the halte, JAM 5 on its sign", cam: () => ({ pos: [16.4, 4.2, -22.4], look: [BUS[0] + 1.5, 2.6, BUS[2]], fov: 50 }) },
  { from: T.satuKota, what: "over the hero's shoulder: the whole crowd turns to look at him", cam: () => ({ pos: [-17.6, 3.8, 6.4], look: [-25.5, 2.6, 0], fov: 50 }) },
  { from: T.jam4, what: "the clock tower: four o'clock", cam: (t) => ({ pos: drift([1.4, 13.6, 9.4], [1.2, 13.8, 8.8], t, T.jam4), look: [0, CLOCK.h, 2], fov: 40 }) },
  // the run round the square
  { from: T.akuMau, what: "close: the hero at the back of the crowd, sad", cam: () => ({ pos: [-20.6, 3.4, 9.8], look: [-21.4, 3.2, 4.2], fov: 42 }) },
  { from: T.lari0, what: "he turns and runs off past the crowd", cam: (t) => ({ pos: [-21, 2.6, -13.5], look: add(hp(t), [0, 2, 0]), fov: 56 }) },
  { from: T.ngelilingin, what: "aerial: he runs round the square", cam: (t) => ({ pos: drift([16, 34, 24], [15, 34.6, 22.6], t, T.ngelilingin), look: [-2, 0, -8], fov: 56 }) },
  { from: T.makin, what: "tracking beside him: running, the number spins faster", cam: (t) => { const x = runX(t); return { pos: [x - 1, 3.4, -18.4], look: [x + 1.4, 3.2, -24.6], fov: 50 }; } },
  { from: T.angkaku, what: "close tracking on the sign: a blur", cam: (t) => { const x = runX(t); return { pos: [x + 3.4, 4.4, -20.6], look: [x, 4.0, -24.6], fov: 44 }; } },
  { from: T.wuung, what: "wide tracking: the sign tips flat into a rotor, dust round his feet", cam: (t) => { const x = runX(t); return { pos: [x - 5, 2.8, -20.8], look: [x + 1, 3.2, -24.6], fov: 54 }; } },
  { from: T.sampai, what: "low at his feet: they leave the road", cam: (t) => { const x = runX(Math.min(t, T.napak)); return { pos: [x + 3, 0.6, -22.8], look: [x + 0.6, 1.6, -24.6], fov: 54 }; } },
  { from: T.angkaku2, what: "low angle: he rises under the spinning rotor", cam: () => ({ pos: [UP[0] - 2, 0.8, -18], look: [UP[0], 6.4, -24.6], fov: 56 }) },
  // the flight
  { from: T.aku, what: "aerial: he flies over the town square and the clock tower", cam: (t) => ({ pos: drift([26, 30, 30], [24, 31, 28], t, T.aku, 2.4), look: hp(t), fov: 50 }) },
  { from: T.anginnya, what: "the square in the wind: the trees bend, the bunting flaps, people hold on", cam: (t) => ({ pos: drift([-14, 6, 14], [-13.4, 6.2, 13.4], t, T.anginnya), look: [2, 7, -4], fov: 56 }) },
  { from: T.semua, what: "close: Darto's 100 pops off his head", cam: () => ({ pos: [7.0, 4.4, 14.2], look: [8, 4.6, 18.8], fov: 46 }) },
  { from: T.beterbangan, what: "looking up from the square: numbers tumble in the sky like leaves", cam: (t) => ({ pos: drift([6, 3, 14], [6.4, 3, 13.6], t, T.beterbangan), look: [0, 13, 0], fov: 62 }) },
  // the numbers land on the wrong heads
  { from: T.bang1, what: "close at the bank: 100 lands on Tigor's head", cam: () => ({ pos: [6.2, 4.6, -25.6], look: [3, 4.4, -30.2], fov: 42 }) },
  { from: T.pintu, what: "the bank door opens wide for Tigor, the guard bows", cam: () => ({ pos: [6.8, 3.6, -24.4], look: [1.4, 3.0, -32.6], fov: 50 }) },
  { from: T.pak2, what: "Darto at his stall: 3 lands on his head", cam: () => ({ pos: [6.2, 4.4, 13.2], look: add(DARTO_HEAD, [0, 0.7, 0]), fov: 46 }) },
  { from: T.pembelinya, what: "over the stall: the customers run off across the square", cam: () => ({ pos: [10.5, 8.0, 25.0], look: [6.6, 1.6, 9], fov: 58 }) },
  { from: T.angka3, what: "tracking down with Joni's 99 as it falls", cam: (t) => { const p = flightAt(2, t)?.p ?? headOf("goat", T.kambing); return { pos: [p[0] + 4, p[1] + 1, p[2] + 6], look: p, fov: 46 }; } },
  { from: T.mendarat, what: "the goat by its tree: 99 lands on its head", cam: () => ({ pos: [-14.5, 3.0, -3.4], look: [-12, 2.4, -8], fov: 48 }) },
  { from: T.sekarang, what: "the RT post: the goat behind the cash box, BENDAHARA RT", cam: (t) => ({ pos: drift([-14.2, 3.0, -5.8], [-14.5, 3.0, -6.3], t, T.sekarang), look: [POS_RT[0], 2.2, POS_RT[2] - 1], fov: 46 }) },
  { from: T.mas2, what: "Joni by the bank, no number, looking up", cam: () => ({ pos: [-6.2, 2.6, -26.8], look: [-8.5, 4, -30.6], fov: 44 }) },
  { from: T.kejatuhan2, what: "the football scoreboard: its 0 flies off", cam: () => ({ pos: [-4, 5, 24], look: [BOARD[0], 6, BOARD[2]], fov: 48 }) },
  { from: T.nol, what: "close: the 0 lands on Joni's head, he is shocked", cam: () => ({ pos: [-6.0, 4.2, -26.8], look: [-8.5, 4.2, -30.6], fov: 40 }) },
  // no five o'clock
  { from: T.jam, what: "the clock tower: its numerals fly off the face", cam: (t) => ({ pos: drift([2, 13, 12], [2.4, 13.2, 11.4], t, T.jam), look: [0, CLOCK.h, 0], fov: 44 }) },
  { from: T.nggakAda, what: "close on the blank face: the hands spin round and round", cam: () => ({ pos: [0.6, CLOCK.h + 0.2, 8.4], look: [0, CLOCK.h, 2], fov: 40 }) },
  { from: T.angkotnya, what: "the angkot still at the halte, JAM 5, going nowhere", cam: (t) => ({ pos: drift([17.0, 3.2, -21.0], [16.6, 3.3, -21.4], t, T.angkotnya), look: [BUS[0], 2.4, BUS[2]], fov: 46 }) },
  // the fall (the signature moment)
  { from: T.lalu, what: "the hero over the kelurahan office, the rotor slowing", cam: (t) => ({ pos: drift([-14, 24, 12], [-14.6, 24.4, 11.4], t, T.lalu), look: hp(t), fov: 46 }) },
  { from: T.pelan, what: "close on the rotor: slower, slower, stops; the cartoon hang", cam: (t) => { const p = hp(t); return { pos: add(p, [3.4, 6.0, 5.4]), look: add(p, [0, 3.4, 0]), fov: 50 }; } },
  { from: T.dan, what: "looking down past him: the long way down to the road", cam: () => ({ pos: [OVER[0] + 1.6, OVER[1] + 8, OVER[2] + 2], look: [LAND[0], 0, LAND[2]], fov: 60 }) },
  { from: T.bruk, what: "low at the kelurahan: BRUKKK, the dust, the shockwave", cam: (t) => ({ pos: drift([-14, 2.2, 7], [-14.4, 2.4, 7.4], t, T.bruk), look: [LAND[0], 2, LAND[2]], fov: 56 }) },
  { from: T.tepat, what: "wide: he lies in a dent right in front of KANTOR KELURAHAN", cam: (t) => ({ pos: drift([-12, 7, 10], [-12.5, 7.2, 10.5], t, T.tepat), look: [-36, 4, 0], fov: 52 }) },
  // now
  { from: T.satu, what: "high: the whole town round him, staring", cam: (t) => ({ pos: drift([-14, 15, 14], [-14.5, 15.5, 14.5], t, T.satu), look: [LAND[0] + 2, 0, LAND[2]], fov: 52 }) },
  { from: T.sekarang1, what: "the crowd turns to each other, the numbers all wrong", cam: (t) => ({ pos: drift([-16, 6.4, 16], [-16.4, 6.6, 15.4], t, T.sekarang1), look: [-24, 2.6, 0], fov: 54 }) },
  { from: T.semua1, what: "two by two they talk: Darto and his customer", cam: () => ({ pos: [-17.6, 3.8, -1.0], look: [-23.6, 3.0, -5.8], fov: 48 }) },
  { from: T.kakek2, what: "Kakek walks up and pats the hero's head", cam: () => ({ pos: [LAND[0] + 2.8, 3.2, LAND[2] + 4.6], look: [LAND[0] + 0.3, 2.2, LAND[2] - 0.6], fov: 46 }) },
  { from: T.kan, what: "close: Kakek smiles down at him", cam: () => ({ pos: [LAND[0] + 1.8, 3.6, LAND[2] + 3.4], look: add(KAKEK_PAT, [0, 3.2, 0]), fov: 42 }) },
  { from: T.mas3, what: "Joni runs to the front, a 0 over his head", cam: (t) => ({ pos: drift([-18.5, 6.5, 10], [-18.9, 6.6, 9.6], t, T.mas3), look: add(placeOf("joni", t).p, [0, 2, 0]), fov: 54 }) },
  { from: T.tolong, what: "close: Joni on his knees, begging", cam: () => ({ pos: [LAND[0] - 2.0, 3.0, LAND[2] + 3.6], look: [JONI_RUN[1][0], 2.0, JONI_RUN[1][2]], fov: 46 }) },
  { from: T.dan1, what: "close: the hero sitting up, his number starts to spin again", cam: () => ({ pos: [LAND[0] + 3.4, 3.0, LAND[2] + 3.6], look: [LAND[0], 2.8, LAND[2]], fov: 42 }) },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
