/* Penjual es balok: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   Who is really there (B53): Mas Bagas, a young ice seller in a pasar lane, yellow cap and a teal apron; Bang Yoga, the rival across the lane, bald, round, red vest;
   Dek Bimo, a neighbour's boy in a green shirt and an orange beanie; a young man customer ("pembeli") with curly hair and a purple jacket. Every head is white (ricks, B46 i); nobody is an old man with a moustache (B82).
   Blocking from above (x to the screen right, z to the camera; the lane is z 1.2 to 1.4, the counters stand at z 0.75, the sellers behind them at z 0.05):
        Bagas's sawdust bin x -2.2 .. -0.1 (centre -1.15)     Yoga's table x 0.6 .. 2.1 (centre 1.35)     fan x 2.3
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member } from "../../src/ricks3/act.ts";
import { V, type Shot } from "../../src/ricks3/core.ts";
import { kf1 } from "../../src/ricks3/rig.ts";
import WORDS from "./words.json";

export const TOTAL = 54.62, LOOP_AT = 53.92;   // the voice ends at 53.92 s; from there the picture is the first moment again (the loop)

export const BAGAS: Person = { skin: "#ffffff", hair: "short", hairColor: "#171217", hat: "cap", hatColor: "#f5b82e", shirt: "#3aa7a0", shirt2: "#25807a", garment: "apron", pants: "#5a4a7a", shoe: "#e8e2d0", build: "normal" };
export const YOGA: Person = { skin: "#ffffff", hair: "bald", hairColor: "#2a1c1c", shirt: "#e0392b", shirt2: "#a82a20", garment: "vest", pants: "#3a3f58", shoe: "#2b2d3c", build: "round", headAspect: 1.02 };
export const BIMO: Person = { skin: "#ffffff", hair: "short", hairColor: "#3a2416", hat: "beanie", hatColor: "#f08a2c", shirt: "#4fb36a", shirt2: "#2f8f4c", garment: "buttons", pants: "#3a5fb0", shoe: "#e0392b", build: "slim" };
export const PEMBELI: Person = { skin: "#ffffff", hair: "curly", hairColor: "#2a1c1c", shirt: "#8e5bd6", shirt2: "#6a3fb0", garment: "jacket", pants: "#d8c9a0", shoe: "#fff7e0", build: "normal", scarf: "#f2d24a" };

export const BIN = { x: -1.15, z: 0.75, w: 2.1, d: 0.8, h: 0.62 };       // Bagas's bin of sawdust, 12 blocks under it in 6 x 2
export const TABLE = { x: 1.35, z: 0.75, w: 1.5, d: 0.7, h: 0.86 };       // Yoga's table
export const FAN = { x: 2.3, z: 0.95 };
export const BUCKET = { x: 0.78, z: 1.18 };
export const CELL = (k: number): [number, number] => [BIN.x - BIN.w / 2 + 0.175 + (k % 6) * 0.35, BIN.z - 0.2 + Math.floor(k / 6) * 0.4];   // the centre of cell k (0..11)
export const REVEAL_CELL = 2;                                              // the block that Bagas uncovers
const RC = CELL(REVEAL_CELL);

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
/** the nth word `tok` of the voice (script tokens, punctuation included): its start and its end */
const wa = (tok: string, n = 0) => X.filter((w) => w.w === tok)[n].a, wb = (tok: string, n = 0) => X.filter((w) => w.w === tok)[n].b;
/** the word times (seconds) of a stretch of the voice, as the [a, b] windows a mouth moves in */
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  dunia: wa("Dua"), laugh: wa("Di"), q1: wa('"Es'), q1e: wb('jenazah?"'), ragu: wa("Bagas", 1), q2: wa('"Lihat'), q2e: wb('nanti."'), bimo: wa("Dek"), q3: wa('"Nanti'), q3e: wb('Mas!"'),
  coba: wa("Yoga", 1), fan: wa("Es"), q4: wa('"Es', 1), q4e: wb('karung!"'), siang: wa("Siang"), sore: wa("Sore"), sweep: wa("menyingkap"), muncul: wa("muncul,"), seberang: wa("Di", 1), melongo: wa("Dia"),
  sains: wa("Serbuk"), udara: wa("udara"), berputar: wa("berputar"), kapal: wa("Kapal"), t180: wa("seratus"), t100: wa("seratus", 1), akhir: wa("Sore", 1), mengubur: wa("mengubur", 1),
};

const members: Member[] = [
  { name: "bagas", person: BAGAS, at: [-1.45, 0.05], seed: 3 },
  { name: "yoga", person: YOGA, at: [1.5, 0.05], W: 0.54, seed: 7 },
  { name: "bimo", person: BIMO, at: [-2.9, 1.25], W: 0.44, seed: 11 },
  { name: "pembeli", person: PEMBELI, at: [4.2, 1.35], W: 0.47, seed: 5 },
];

const scoop = (t: number): [number, number, number] => { const u = (t % 1.3) / 1.3, k = kf1([[0, 0], [0.45, 1, "io"], [0.8, 1], [1, 0, "io"]], u); return [BIN.x - 0.7 + 1.3 * k, 0.95 - 0.18 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.45) / 0.35))) + 0.1, BIN.z - 0.15]; };
const sweepRC = (t: number): [number, number, number] => [RC[0] + 0.28 * Math.sin((t - T.sweep) * 5.2), 0.82, RC[1] - 0.05];
const shovelY = (t: number): [number, number, number] => [TABLE.x - 0.5 + 1.0 * Math.abs(Math.sin((t - T.akhir) * 2.2)), 1.0 - 0.1 * Math.sin((t - T.akhir) * 4.4), TABLE.z - 0.1];

const tracks: Record<string, Beat[]> = {
  bagas: [
    { t: -1, dur: 5, operate: { grip: scoop, lean: () => 22, height: (t) => 1.04 + 0.05 * Math.sin(t * 4.8), bob: (t) => 0.5 + 0.5 * Math.sin(t * 4.8), stance: 0.36 } },
    { t: 0, attend: [BIN.x + 0.1, 0.7, BIN.z], amt: 0.4 }, { t: T.dunia + 0.3, attend: "yoga", amt: 0.5 }, { t: T.dunia + 0.6, stance: "hip", hand: "l" }, { t: T.dunia + 0.6, stance: "listen", hand: "r" },
    { t: wa("dua"), point: [BIN.x, 0.8, BIN.z], dur: 1.0, hand: "r", lean: 10, dip: 0.05 },
    { t: T.ragu + 0.04, face: "laugh", dur: 0.9 }, { t: T.q2 - 0.05, face: "talk", dur: 1.5 }, { t: T.q2 - 0.05, talk: win(T.q2, T.q2e + 0.1), accents: accents(T.q2, T.q2e), seed: 4 },
    { t: T.bimo + 0.2, attend: "bimo", amt: 0.7 }, { t: T.q3 + 0.6, face: "surprise", dur: 1.0 },
    { t: T.coba + 0.2, attend: "yoga", amt: 0.5 }, { t: T.q4 + 0.1, face: "focus", dur: 2.6 }, { t: T.sore + 0.2, attend: "pembeli", amt: 0.8 }, { t: T.sore + 0.4, stance: "chest", hand: "r" },
    { t: T.sweep - 0.5, dur: 2.3, operate: { grip: sweepRC, lean: () => 24, height: () => 1.0, stance: 0.34 } }, { t: T.muncul + 0.8, face: "laugh", dur: 1.4 }, { t: T.akhir, face: "laugh", dur: 2.2 },
  ],
  yoga: [
    { t: 0, attend: "bagas", amt: 0.5 }, { t: T.laugh + 0.1, face: "laugh", dur: 1.5 }, { t: T.laugh + 0.1, hop: 2, dur: 1.2, laugh: true },
    { t: T.q1 - 0.2, attend: "bagas", amt: 0.8 }, { t: T.q1 - 0.1, stance: "hip", hand: "l" }, { t: T.q1 - 0.1, talk: win(T.q1, T.q1e + 0.1), accents: accents(T.q1, T.q1e), beats: [T.q1 + 0.8, T.q1 + 1.9], seed: 9 },
    { t: T.ragu + 0.3, face: "laugh", dur: 1.0 },
    { t: T.fan - 0.2, point: [FAN.x, 1.15, FAN.z], dur: 1.3, hand: "r", lean: 14, dip: 0.05 }, { t: T.q4 - 0.3, attend: "bagas", amt: 0.8 }, { t: T.q4 - 0.1, stance: "hip", hand: "l" },
    { t: T.q4 - 0.1, talk: win(T.q4, T.q4e + 0.1), accents: accents(T.q4, T.q4e), beats: [T.q4 + 1.3, T.q4 + 2.5], lift: [T.q4 + 0.7], seed: 12 },
    { t: T.siang + 0.8, face: "surprise", dur: 1.2 }, { t: T.sore + 0.3, attend: "pembeli", amt: 0.4 },
    { t: T.seberang - 0.3, face: "surprise", dur: 3.6 }, { t: T.seberang - 0.3, attend: [BUCKET.x, 0.5, BUCKET.z], amt: 0.8 }, { t: T.seberang - 0.1, stance: "chest", hand: "l" }, { t: T.seberang - 0.1, stance: "chest", hand: "r" },
    { t: T.akhir + 0.3, dur: 2.0, operate: { grip: shovelY, lean: () => 22, height: (t) => 1.04 + 0.05 * Math.sin((t - T.akhir) * 4.4), stance: 0.36 } },
  ],
  bimo: [
    { t: T.bimo + 0.06, walk: [-1.2, 1.25], dur: 1.6 }, { t: T.bimo + 0.06, attend: "bagas", amt: 0.6 },
    { t: T.bimo + 1.8, dur: 3.1, operate: { grip: () => [-1.2, 0.32, 1.3], lean: () => 10, height: () => 0.78, stance: 0.5 } },
    { t: T.bimo + 2.0, face: "talk", dur: 3.0 }, { t: T.q3 - 0.1, talk: win(T.q3, T.q3e + 0.1), accents: accents(T.q3, T.q3e), seed: 6 },
    { t: T.coba - 0.1, stance: "listen", hand: "l" }, { t: T.coba - 0.1, attend: "yoga", amt: 0.6 },
    { t: T.coba + 0.3, walk: [-3.1, 1.3], dur: 1.9 }, { t: T.coba + 2.3, attend: "yoga", amt: 0.5 },
  ],
  pembeli: [
    { t: T.sore - 1.6, walk: [-0.35, 1.35], dur: 4.3 }, { t: T.sore - 1.6, attend: "bagas", amt: 0.6 }, { t: T.sore + 2.8, stance: "chest", hand: "l" }, { t: T.muncul + 0.1, face: "surprise", dur: 1.5 },
  ],
};
export const cast = makeCast(members, tracks);

// ---------- the shot list: every shot moves (ian, 2026-12-01: "kamera aktif, tidak diam di tempat", as RicksClips3000 pushes in on every beat); no roll, nothing above 0.9 m/s;
// gentle (2026-12-01: "gerakan kamera lebih halus"): short travel, smooth-step ease at both ends (io), lin only for the two follows ------------------------------------------------------------------
const cam = (x: number, y: number, z: number, lx = x, ly = 1.0, lz = 0.7) => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
export const HOOK_CAM = cam(0.1, 1.5, 11.4, 0.1, 1.15, 0.8);
export const SHIP = { x0: 62, speed: 0.5 };   // the ship's start x and its speed (m/s); the sea is at x 40 to 100
export const shots: Shot[] = [
  { from: 0, a: HOOK_CAM, b: cam(0.1, 1.48, 10.8, 0.1, 1.15, 0.8), ease: "io" },                                            // slow PUSH-IN: the hook
  { from: T.dunia, a: cam(-1.7, 1.28, 7.2, -1.15, 0.95), b: cam(-0.95, 1.22, 6.6, -1.2, 0.95), ease: "io" },                 // TRUCK+PUSH: twelve blocks under the sawdust
  { from: T.laugh, a: cam(1.2, 1.6, 7.0, 1.4, 1.1), b: cam(1.45, 1.3, 6.6, 1.4, 1.0), ease: "io" },                          // CRANE DOWN: Yoga laughs
  { from: T.q1 - 0.26, a: cam(1.5, 1.25, 5.8, 1.5, 1.1, 0.4), b: cam(1.5, 1.22, 5.2, 1.5, 1.1, 0.4), ease: "io" },          // PUSH-IN: Yoga's quote
  { from: T.ragu, a: cam(-0.9, 1.25, 6.3, -1.3, 1.1, 0.5), b: cam(-1.5, 1.25, 6.1, -1.3, 1.1, 0.5), ease: "io" },           // TRUCK: Bagas smiles
  { from: T.bimo, a: cam(-1.5, 1.0, 6.0, -1.3, 0.9, 0.8), b: cam(-1.4, 0.95, 5.4, -1.2, 0.88, 0.8), ease: "io" },           // LOW PUSH: Bimo crouches
  { from: T.coba, a: cam(1.3, 1.5, 7.2, 1.8, 1.0, 0.8), b: cam(1.9, 1.3, 6.7, 1.8, 1.0, 0.8), ease: "io" },                  // TRUCK+CRANE: Yoga and the fan
  { from: T.q4 - 0.1, a: cam(1.4, 1.2, 6.0, 1.6, 1.1, 0.4), b: cam(1.65, 1.22, 5.4, 1.6, 1.1, 0.4), ease: "io" },           // PUSH: Yoga's quote
  { from: T.siang, a: cam(1.15, 0.6, 4.3, 1.35, 0.85, 0.8), b: cam(1.25, 0.58, 3.8, 1.35, 0.85, 0.8), ease: "io" },          // LOW PUSH: the ice shrinks
  { from: T.sore, a: cam(0.7, 1.2, 7.8, 0.8, 1.05, 0.9), b: cam(-0.1, 1.2, 7.3, -0.2, 1.05, 0.9), ease: "lin" },             // FOLLOW: the customer walks in
  { from: T.sweep - 0.5, a: cam(-0.95, 1.15, 5.6, -1.05, 0.9, 0.7), b: cam(-1.05, 1.0, 5.0, -1.15, 0.85, 0.7), ease: "io" }, // PUSH+CRANE: the reveal
  { from: T.seberang - 0.1, a: cam(1.8, 1.35, 6.2, 1.25, 1.1, 0.6), b: cam(1.1, 1.28, 5.5, 1.3, 1.0, 0.6), ease: "io" },     // TRUCK+PUSH: Yoga's bucket
  { from: T.sains - 0.05, a: cam(0, 1.3, 7, 0, 1) },                                                                         // (hidden under the cut-away, which pushes in by itself)
  { from: T.kapal - 0.04, a: cam(SHIP.x0 - 4.5, 3.4, 15.5, SHIP.x0, 1.7, 0), b: cam(SHIP.x0 - 4.5 + SHIP.speed * 5 - 0.6, 2.9, 15, SHIP.x0 + SHIP.speed * 5, 1.65, 0), ease: "lin" }, // FOLLOW+CRANE: the ship
  { from: T.akhir - 0.04, a: cam(0.1, 1.48, 10.8, 0.1, 1.15, 0.8), b: HOOK_CAM, ease: "io" },                                // slow PULL-OUT onto the hook's framing: the loop
];
export const outroShots: Shot[] = [{ from: 0, a: HOOK_CAM }];
export const cutawayAt = [T.sains - 0.05, T.kapal - 0.04] as const;   // the cut-away covers the 3D picture
export const SHIP_AT = [T.kapal - 0.04, T.akhir - 0.04] as const;
export { RC };
