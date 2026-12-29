/* "Es teh" (TREATMENT.md): the small builders and something big. "Kamu" only wants to sell iced tea beside a quiet road; every fix brings the next problem, until something everybody knows stands there.
   Built to the voice: jam.ts. The place is kota.ts, the built things mal.ts, the crowd ramai.ts, the old photo harrods.ts. Everything below is a pure function of the time. */
import * as T from "three";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { TAU, V, clamp, key, land, mix, ring, seg, smooth, std, studio, type P3, type World } from "../../src/mini/alat.ts";
import { builder, lerp3, type Act, type Key } from "../../src/mini/tukang.ts";
import { bake, bola, cat, kawanan } from "./bahan.ts";
import { AT as LONDON, createHarrods } from "./harrods.ts";
import { ADEM, ANGKAT, BESAR, BOLAK, BOLONG, DORONG, GALI, HABIS, HANTAM, HARRODS, IKUT, JALAN, KACA, KERAS, LANTAI, LAPAK, LUAR, MAL, MASALAH, MASUK, MIRING, NUMPUK, OVEN, PEGANG, PENUH, PIPA, TANCAP, TIUP, TOTAL, angkat, gelap, gelas, jalan, miring } from "./jam.ts";
import { LANTAI_B, X, ZB, ZF, createKota } from "./kota.ts";
import { FH, LZ, SLOT, TB, TG, VX, VZ, createBarang } from "./mal.ts";
import { S, createRamai, type Orang } from "./ramai.ts";

const MEN = 6, KIND = "BALOK MAINAN", MEJA: P3 = [-6.4, 0.008, 1.32];         // the table beside the road
// ---- cameras: from, eye a > b, look-at a > b, lens angle, half the width the sun's shadow covers, is the ground cut open
type Shot = [number, P3, P3, P3, P3, number, number, boolean?];
const HOOK: [P3, P3] = [[-5.78, 0.68, 3.1], [-6.4, 0.3, 1.25]], SHOTS: Shot[] = [
  [0, HOOK[0], [-5.84, 0.66, 3.0], HOOK[1], HOOK[1], 41, 5],
  [2.0, [-4.6, 0.8, 1.85], [-4.2, 0.95, 1.85], [-12, -0.35, 1.25], [-12, -0.35, 1.2], 50, 9],
  [4.0, [2.0, 0.78, 0.55], [2.9, 1.1, 1.5], [-0.3, 0.36, -1.7], [0.45, 0.36, -1.65], 50, 6],
  [8.08, [2.75, 1.0, 0.05], [2.6, 0.92, -0.1], [1.4, 0.03, -1.55], [1.36, 0.03, -1.55], 44, 4],
  [10.6, [-2.5, 0.62, -0.65], [-2.42, 0.56, -0.75], [-1.2, 0.27, -1.72], [-1.25, 0.27, -1.74], 50, 5],
  [13.42, [-5.9, 2.2, 3.5], [-5.6, 2.0, 3.2], [-0.95, 0.4, -1.65], [-0.85, 0.4, -1.65], 55, 9],
  [16.14, [1.6, 0.9, 0.55], [-1.05, 0.85, 0.3], [0.9, 0.17, -1.45], [-1.5, 0.2, -1.6], 46, 5],
  [19.02, [2.6, 5.6, 8.6], [2.2, 5.2, 8.0], [0, 0.1, -0.6], [0, 0.1, -0.6], 52, 9],
  [22.0, [4.4, 2.0, 8.4], [4.0, 2.3, 9.2], [0, 1.1, -0.7], [0, 1.8, -0.7], 50, 9],
  [25.5, [1.6, 1.5, 13.4], [1.2, 1.2, 12.8], [0, 0.35, 0.9], [0, 0.2, 0.9], 50, 9, true],
  [28.2, [-3.0, 1.1, 10.4], [-2.4, -0.9, 9.4], [-0.5, 0.15, 0.9], [-0.3, -1.7, 0.9], 50, 8, true],
  [32.62, [-4.9, 2.7, 5.0], [-4.6, 2.6, 4.6], [-0.9, 1.75, -1.0], [-0.8, 1.75, -1.0], 48, 7],
  [34.55, [-1.75, 0.55, 2.55], [-1.85, 0.52, 2.35], [-2.5, 0.42, 0.4], [-2.5, 0.42, 0.4], 44, 5],
  [36.04, [-1.35, 0.72, 2.9], [-1.1, 0.95, 3.2], [-2.3, 0.48, 0.4], [-2.2, 0.62, 0.4], 46, 5],
  [HARRODS[0], [LONDON[0] - 0.2, LONDON[1] + 0.95, 3.2], [LONDON[0] + 0.9, LONDON[1] + 1.2, 2.85], [LONDON[0] - 0.05, LONDON[1] + 0.5, 0.1], [LONDON[0] + 1.02, LONDON[1] + 0.86, 0.1], 34, 4],
  [HARRODS[1], [-4.7, 2.4, 6.0], [-4.4, 2.3, 5.6], [-1.5, 1.35, -0.4], [-1.4, 1.35, -0.4], 48, 6],
  [45.3, [0.25, 0.6, 2.7], [0.02, 0.42, 0.75], [-0.1, 0.36, -1.2], [-0.25, 0.3, -1.5], 50, 5],
  [47.54, [0.5, 1.9, 7.4], [0.4, 2.0, 7.0], [0, 1.6, -0.4], [0, 1.6, -0.4], 48, 6],
  [49.32, [2.9, 5.3, 6.2], [2.5, 5.0, 5.6], [0, 3.1, 0], [0, 3.15, 0], 48, 5],
  [51.2, [0.35, 0.72, 2.7], [0.25, 0.66, 2.35], [-0.2, 0.38, -0.5], [-0.2, 0.38, -0.5], 48, 5],
  [53.42, [4.6, 3.5, 8.2], [3.8, 3.3, 7.6], [0.2, 2.05, 0.3], [0.5, 2.05, 0.3], 50, 7],
  [55.88, [2.7, 4.15, 4.3], [2.55, 4.05, 3.9], [2.32, 3.45, 0.3], [2.32, 3.45, 0.3], 40, 4],
  [57.32, [0.25, 0.66, 2.4], [0.4, 0.82, 2.8], [-0.2, 0.38, -0.5], [-0.2, 0.42, -0.5], 48, 5],
  [59.18, [-3.2, 1.35, 6.2], [-2.8, 1.2, 5.5], [0.0, 0.85, 0.2], [0.0, 0.75, 0.2], 50, 7],
  [61.3, [-1.45, 0.95, 5.3], [-1.3, 0.9, 5.05], [0.0, 0.3, 2.3], [0.0, 0.3, 2.3], 48, 5],
  [62.88, [1.6, 0.6, 11.8], [1.2, 0.2, 10.8], [0.2, -0.05, 0.9], [0.2, -0.25, 0.9], 50, 8, true],
  [66.14, [-1.0, -0.3, 11.6], [-0.8, -0.9, 10.6], [0, -0.5, 0.9], [0, -1.1, 0.9], 50, 8, true],
  [69.42, [1.6, 1.0, 13.6], [1.3, 0.9, 13.0], [0, 0.4, 0.9], [0, 0.4, 0.9], 50, 9, true],
  [71.88, [-2.6, -0.6, 10.0], [-2.2, -1.6, 9.2], [-0.4, -1.4, 0.9], [-0.3, -2.0, 0.9], 50, 8, true],
  [74.0, [1.75, -0.6, 3.1], [1.6, -0.66, 2.8], [1.22, -1.08, 0.8], [1.22, -1.1, 0.8], 46, 4, true],
  [76.28, [1.5, 0.6, 13.2], [1.3, 0.4, 12.6], [0, 0.0, 0.9], [0, 0.0, 0.9], 50, 9, true],
  [78.3, [0.6, 1.5, 5.8], [0.4, 1.25, 4.5], [0, 1.05, -0.3], [0, 0.8, -0.3], 48, 6],
  [80.42, [-1.85, 0.72, 0.12], [-1.8, 0.68, 0.0], [-1.6, 0.42, -1.7], [-1.6, 0.42, -1.7], 47, 4],
  [83.06, [-2.6, 1.3, 7.4], [4.6, 3.3, 13.2], [-0.8, 1.3, 0], [0.1, 2.35, 0], 50, 10],
  [MASALAH, [-2.75, 0.72, 4.0], [-2.75, 0.68, 3.75], [-2.4, 0.44, 1.7], [-2.4, 0.44, 1.7], 42, 4],
  [PENUH, [-1.9, 0.52, -0.1], [-1.86, 0.5, -0.18], [-1.58, 0.3, -1.7], [-1.58, 0.3, -1.7], 50, 4],
  [LUAR, [-5.6, 0.74, 3.35], HOOK[0], HOOK[1], HOOK[1], 41, 5],
];
function shotAt(t: number) {
  let i = SHOTS.length - 1; while (t < SHOTS[i][0]) i--; const s = SHOTS[i], u = clamp((t - s[0]) / ((SHOTS[i + 1]?.[0] ?? TOTAL) - s[0])), reveal = s[0] === 83.06, e = i === SHOTS.length - 1 || s[0] === 16.14 ? smooth(u) : reveal ? smooth(seg(t, 83.06, MAL)) : u;
  const eye = lerp3(s[1], s[2], e), at = lerp3(s[3], s[4], e);
  for (const [h, a] of [...LAPAK.map((h) => [h, 0.012]), ...BESAR.map((h) => [h, 0.05]), ...LANTAI.map((h) => [h, 0.06]), ...HANTAM.map((h) => [h, 0.035]), ...BOLONG.map((h) => [h, 0.04]), [KACA, 0.03], [NUMPUK, 0.025], [PEGANG, 0.03], [MAL, 0.05]] as [number, number][]) if (h >= s[0]) eye[1] += ring(t, h, a);
  return { i, from: s[0], eye, at, fov: s[5], r: s[6], cut: !!s[7] };
}

// ---- the crew: who stands where after each cut. [man, x, z, act, looks at x, looks at z, y?]; the rest is out of the picture. 0 is the foreman, "kamu"
type Put = [number, number, number, Act, number, number, number?]; type Go = [number, ...Put, number?];
// he stands ON the table, between the glasses and the jar
const BOS_MEJA: Put = [0, -6.275, 1.39, "idle", -6.1, 4, 0.207], BOS_LAPAK = (a: Act, lx = -1.4, lz = 2): Put => [0, SLOT[0] + 0.125, LZ + 0.07, a, lx, lz, 0.203], BOS_DEPAN = (a: Act): Put => BOS_LAPAK(a, -1.9, 2);
const GO: [number, Put[], Go[]?][] = [
  [0, [BOS_MEJA], [[1.3, 0, -6.275, 1.39, "hold", -6.1, 4, 0.207]]],
  [2.0, [BOS_MEJA], [[3.24, 0, -6.275, 1.39, "duck", -9, 3, 0.207]]],
  [4.0, [BOS_LAPAK("hold", 3, -1), [1, 0.35, -0.85, "cheer", 0.4, -3], [2, 0.6, -0.95, "up", 0.6, -3]], [[7.3, ...BOS_LAPAK("cheer", 3, -1)]]],
  [8.08, [BOS_LAPAK("cheer", 3, -1)], [[9.2, ...BOS_LAPAK("idle", 3, -1)]]],
  [10.6, [BOS_LAPAK("hold", 3, -1.2)], [[12.26, ...BOS_LAPAK("duck", 3, -1.2)]]],
  [13.42, [BOS_LAPAK("up"), [1, -1.95, -0.35, "up", -2.8, -1.4], [2, 1.95, -0.35, "up", 2.8, -1.4]], [[BESAR[0], 1, -1.8, -0.2, "duck", -2.8, -1.4], [BESAR[1], 2, 1.8, -0.2, "duck", 2.8, -1.4], [BESAR[1] + 0.3, 1, -1.8, -0.2, "cheer", 0, 5], [BESAR[1] + 0.35, 2, 1.8, -0.2, "cheer", 0, 5]]],
  [16.14, [BOS_LAPAK("cheer")], [[18.0, ...BOS_LAPAK("duck")]]],
  [19.02, [BOS_LAPAK("idle"), [1, -4.1, 0.4, "idle", 0, 0], [2, 4.2, 0.3, "idle", 0, 0]], [[HABIS, ...BOS_LAPAK("duck")], [HABIS + 0.1, 1, -4.1, 0.4, "duck", 0, 0], [HABIS + 0.15, 2, 4.2, 0.3, "duck", 0, 0]]],
  [22.0, [[0, 3.9, 1.3, "hold", 0, 0], [1, -4.2, 0.6, "up", 0, 0], [2, 4.4, 0.2, "up", 0, 0], [3, 3.2, 1.4, "up", 0, 0]], [[LANTAI[2] + 0.2, 0, 3.9, 1.3, "cheer", 4, 9], [LANTAI[2] + 0.3, 3, 3.2, 1.4, "cheer", 0, 0], [LANTAI[2] + 0.35, 2, 4.4, 0.2, "cheer", 0, 0]]],
  [25.5, [[0, 3.95, 0.45, "idle", -2, 2], [1, -4.05, 0.4, "idle", 0, 1], [2, 4.35, 0.1, "idle", 0, 1], [3, 2.2, 0.45, "idle", 0, 5, 3 * FH]], [[MIRING - 0.3, 1, -4.35, 0.4, "duck", 0, 1], [MIRING, 0, 3.95, 0.45, "duck", -2, 2], [MIRING + 0.1, 2, 4.35, 0.1, "duck", 0, 1], [MIRING, 3, 1.6, 0.45, "fly", 0, 5, 3 * FH]]],
  [28.2, [[0, 3.95, 0.45, "hold", -2, 2], [1, -4.05, 0.4, "push", 0, 1], [2, 4.35, 0.1, "up", 0, 1], [3, 1.6, 0.45, "duck", 0, 5, 3 * FH]], [[KERAS + 0.35, 1, -4.05, 0.4, "cheer", 0, 3], [KERAS + 0.4, 3, 1.6, 0.45, "cheer", 0, 5, 3 * FH]]],
  [32.62, [], []],
  [34.55, [[0, -2.05, 1.0, "idle", -3, 0.5]], [[35.1, 0, -2.05, 1.0, "duck", -3, 0.6]]],
  [36.04, [[0, -1.95, 1.05, "hold", -3, 0.6], [1, -2.62, 0.86, "push", -2.62, 0], [2, -2.4, 0.86, "up", -2.4, 0]], [[JALAN, 0, -1.95, 1.05, "cheer", -2.2, 5], [JALAN + 0.2, 2, -2.4, 0.86, "cheer", -2, 5]]],
  [HARRODS[0], []],
  [HARRODS[1], [BOS_DEPAN("up"), [2, 1.3, 0.5, "cheer", -2, 1, FH]]],
  [45.3, [[0, -0.15, -0.55, "hold", 0, 5]], [[46.6, 0, -0.15, -0.55, "duck", 0, 5]]],
  [47.54, [[0, -1.45, 0.3, "hold", 0, 0], [1, -1.4, -0.2, "push", 0, -0.2, 2 * FH], [2, 1.4, 0.2, "push", 0, 0, 2 * FH], [3, 1.45, -0.2, "push", 0, 0, FH]], [[BOLONG[0], 1, -1.5, -0.2, "duck", 0, -0.2, 2 * FH], [BOLONG[0], 2, 1.5, 0.2, "duck", 0, 0, 2 * FH], [BOLONG[1], 3, 1.5, -0.2, "duck", 0, 0, FH], [BOLONG[2], 0, -1.55, 0.3, "duck", 0, 0], [BOLONG[2] + 0.3, 0, -1.55, 0.3, "cheer", 0, 3], [BOLONG[2] + 0.35, 2, 1.5, 0.2, "cheer", 0, 3, 2 * FH]]],
  [49.32, [[0, 1.75, 0.45, "up", 0, 0, 3 * FH], [1, -1.6, 0.4, "up", 0, 0, 3 * FH], [2, 1.7, -0.7, "up", 0, 0, 3 * FH], [3, -1.6, -0.6, "up", 0, 0, 3 * FH]], [[KACA + 0.2, 0, 1.75, 0.45, "cheer", 1, 5, 3 * FH], [KACA + 0.3, 1, -1.6, 0.4, "cheer", 0, 5, 3 * FH]]],
  [51.2, [[0, -0.2, 0.95, "idle", 0.3, 5]], [[OVEN, 0, -0.2, 0.95, "duck", 0.3, 5]]],
  [53.42, [[0, 1.55, 0.6, "hold", 0, 5, 3 * FH], [1, -1.5, 0.6, "push", -2.4, 0.2, 3 * FH], [2, 2.6, 0.55, "push", 3.3, 0.8, 2 * FH], [3, -2.0, 0.6, "up", -3.3, 0.8, 2 * FH]]],
  [55.88, [[0, 2.5, 0.4, "idle", 2.4, 5, 3 * FH + 0.575], [1, 1.78, 0.42, "up", 2.2, 3, 3 * FH + 0.575]], [[TIUP + 0.3, 0, 2.5, 0.4, "cheer", 2.5, 5, 3 * FH + 0.575]]],
  [57.32, [[0, -0.2, 0.95, "idle", 0.3, 5]], [[ADEM, 0, -0.2, 0.95, "cheer", 0.3, 5]]],
  [59.18, [[0, -1.2, 1.15, "hold", -3, 6], [1, 2.4, 1.2, "push", 0, 1]]],
  [61.3, [[0, -0.72, 3.25, "idle", 0.1, 2.4], [1, -0.95, 3.2, "idle", 0.1, 2.4]], [[NUMPUK + 0.05, 0, -0.8, 3.36, "duck", 0, 2.4], [NUMPUK + 0.1, 1, -1.04, 3.3, "duck", 0, 2.4]]],
  [62.88, [[0, 3.95, 0.45, "hold", -2, 2], [1, -4.05, 0.4, "push", 0, 1], [2, -4.4, 0.0, "push", 0, 1]], [[64.6, 0, 3.95, 0.45, "cheer", -2, 5], [64.7, 1, -4.05, 0.4, "cheer", 0, 4]]],
  [66.14, [[0, 3.95, 0.45, "cheer", -2, 5], [1, -2.9, 0.4, "idle", 0, 5, LANTAI_B], [2, 1.0, 0.35, "idle", 0, 5, LANTAI_B]], [[66.74, 0, 3.95, 0.45, "idle", 0, 3], [DORONG, 0, 3.95, 0.45, "duck", -2, 2], [DORONG + 0.1, 1, -2.9, 0.4, "duck", 0, 5, LANTAI_B], [DORONG + 0.15, 2, 1.0, 0.35, "duck", 0, 5, LANTAI_B]]],
  [69.42, [[0, 3.95, 0.45, "duck", -2, 2], [1, -2.9, 0.4, "duck", 0, 5, LANTAI_B], [2, 1.0, 0.35, "fly", 0, 5, LANTAI_B], [3, 2.2, 0.45, "fly", 0, 5, 3 * FH]]],
  [71.88, [[0, 3.95, 0.45, "hold", -2, 2], [1, -2.9, 0.4, "push", -2.4, 0.9, LANTAI_B], [2, 0.42, 0.45, "push", 0, 0.6, LANTAI_B], [3, 1.7, 0.45, "push", 1.24, 0.6, LANTAI_B]]],
  [74.0, [[0, 0.8, 0.84, "hold", 1.3, 1.6, LANTAI_B], [2, 1.62, 0.55, "up", 1.24, 0.85, LANTAI_B], [3, 1.46, 0.8, "push", 1.24, 0.85, LANTAI_B], [1, 1.02, 0.8, "push", 1.24, 0.85, LANTAI_B]], [[PEGANG + 0.15, 0, 0.8, 0.84, "cheer", 1.4, 5, LANTAI_B], [PEGANG + 0.2, 2, 1.62, 0.55, "cheer", 1.4, 5, LANTAI_B]]],
  [76.28, [[0, 3.95, 0.45, "cheer", 0, 5], [1, -2.9, 0.4, "cheer", 0, 5, LANTAI_B], [2, 0.42, 0.45, "cheer", 0, 5, LANTAI_B], [3, 1.7, 0.45, "cheer", 0, 5, LANTAI_B]]],
  [78.3, [BOS_DEPAN("cheer"), [1, 1.6, 0.5, "cheer", 0, 5, 3 * FH], [2, -1.6, 0.5, "cheer", 0, 5, 3 * FH]]],
  [80.42, [BOS_DEPAN("hold")], [[82.1, ...BOS_DEPAN("idle")]]],
  [83.06, [[0, -0.5, 1.3, "hold", -1, 6], [1, -1.6, 0.45, "up", 0, 6, 3 * FH], [2, 1.7, 0.45, "up", 0, 6, 3 * FH], [3, 0.35, 1.35, "idle", 1, 6]], [[MAL + 0.12, 0, -0.5, 1.3, "cheer", 1.5, 6], [MAL + 0.2, 1, -1.6, 0.45, "cheer", 0, 6, 3 * FH], [MAL + 0.25, 2, 1.7, 0.45, "cheer", 0, 6, 3 * FH], [MAL + 0.3, 3, 0.35, 1.35, "cheer", 1, 6]]],
  [MASALAH, [[0, -2.74, 1.86, "idle", -2.75, 5], [1, -1.7, 1.8, "push", -2.2, 1.78]], [[86.0, 0, -2.74, 1.86, "duck", -2.75, 5]]],
  [PENUH, [[0, -1.7, -1.3, "idle", -1.55, -2]], [[87.5, 0, -1.7, -1.3, "duck", -1.8, 1]]],
  [LUAR, [BOS_MEJA], [[90.2, ...BOS_MEJA]]],
];

export function createEs(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#2a86dc", low: "#cfeaff", key: 3.2, keyColor: "#ffe6bd", keyAt: [-5, 9, 6], fill: 0.72, env: 0.34, view: { eye: [2, 2, 10], at: [0, 2, 0], fov: 39 } }), sun = s.root.children[0] as T.DirectionalLight, hemi = s.root.children[2] as T.HemisphereLight, sky = s.root.children[3] as T.Mesh, root = s.root; sky.scale.setScalar(1.7);
  const K = createKota(root), B = createBarang(root), H = createHarrods(root), luar = createRamai(root), dalam = createRamai(B.gedung); for (const q of [B.teh, ...B.teman, B.ganti, ...B.besar.map((b) => b.g)]) B.gedung.add(q);

  // dust, steam and moving air
  const lunak = canvasTex(128, 128, (g) => { const d = g.createRadialGradient(64, 64, 4, 64, 64, 62); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }), debu = Array.from({ length: 36 }, () => { const q = new T.Sprite(new T.SpriteMaterial({ map: lunak, color: "#ead7b4", transparent: true, depthWrite: false })); root.add(q); return q; });
  const anginM = new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.72, depthWrite: false }), angin = kawanan(new T.SphereGeometry(1, 10, 8), anginM, 60, B.gedung, false), sinar = new T.Mesh(new T.CylinderGeometry(1, 0.9, 1, 4, 1, true), new T.MeshBasicMaterial({ color: "#fff0b8", transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })); sinar.rotation.y = Math.PI / 4; const sinarG = new T.Group(); sinarG.add(sinar); B.gedung.add(sinarG);
  const keringat = kawanan(bake([bola(0.014, [0, 0, 0], "#bfeaff", [0.7, 1.2, 0.7], 8)]), cat(0.1), 90, B.gedung, false);
  // the ties are drilled through the floor: nothing of them shows above it
  const potongT = new T.Plane(V(0, -1, 0), LANTAI_B + 0.12); B.ikat.forEach((g) => g.traverse((o) => { const m = o as T.Mesh; if (m.isMesh) { m.material = cat(0.6, { clippingPlanes: [potongT] }); m.userData.noLine = true; } }));

  // the men
  const figs = Array.from({ length: MEN }, () => { const g = new T.Group(); root.add(g); return g; }), play = figs.map((g, i) => builder(KIND, i === 0 ? 4 : i === 4 ? 10 : i, g)), tracks: Key[][] = figs.map(() => []), away: P3 = [0, -60, 0];
  GO.forEach(([c, puts, moves], n) => { const to = (p: Put): [P3, number, Act] => [[p[1] / S, (p[6] ?? 0) / S, p[2] / S], Math.atan2(p[4] - p[1], p[5] - p[2]), p[3]]; figs.forEach((_, m) => { const tr = tracks[m], last = tr[tr.length - 1]; if (n) tr.push([c - 0.001, ...(last.slice(1, 4) as [P3, number, Act])]); const p = puts.find((q) => q[0] === m); tr.push(p ? [c, ...to(p)] : [c, away, 0, "idle"]); moves?.filter((q) => q[1] === m).forEach((q) => tr.push([q[0], ...to(q.slice(1) as unknown as Put), q[8]])); }); }); tracks.forEach((tr) => tr.push([TOTAL, ...(tr[tr.length - 1].slice(1, 4) as [P3, number, Act])]));
  figs.forEach((g) => g.traverse((o) => (o.userData.noLine = true)));

  // ---- the crowd. Places inside the building are drawn once: never on a column, the stairs, the hole or another person
  const tempat: P3[][] = [0, 1, 2].map((k) => { const out: P3[] = []; for (let i = 0; i < 7000 && out.length < 84; i++) { const x = mix(-3.15, 3.15, hash(i, k, 101)), z = mix(-1.2, 0.68, hash(i, k, 102)); if ((k ? Math.abs(x) < VX + 0.1 && z > -VZ - 0.09 : z > 0.05 && Math.abs(x) < 0.35) || (z > 0.28 && x > TG.x0 - 0.1 && x < TG.x1 + 0.16)) continue; if (!k && x < -1.0 && x > -2.1 && z < -0.9) continue; if (!k && z > 0 && x > 1.3) continue; if ([-3.36, -VX - 0.14, VX + 0.14, 3.36].some((a) => [-1.05, 0.78].some((b) => Math.hypot(x - a, z - b) < 0.16))) continue; if (out.some((p) => Math.hypot(p[0] - x, p[2] - z) < 0.135)) continue; out.push([x, FH * k, z]); } return out; });
  const warna = (i: number) => (i * 7 + Math.floor(i / 10) * 3) % 20, act = (i: number, t: number, a: Orang["do"], b: Orang["do"] = a): Orang["do"] => (hash(i, 1, 111) < 0.5 ? a : b);
  const jalanK = (i: number, a: P3, b: P3, t0: number, v: number, t: number, after: Orang["do"], face?: number): Orang => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), d = Math.min(L, Math.max(0, (t - t0) * v)), arah = Math.atan2(b[0] - a[0], b[2] - a[2]), u = d / L; return { p: lerp3(a, b, u), turn: d >= L ? face ?? arah : arah, do: d >= L ? after : d > 0 ? d : "idle", c: warna(i) }; };
  const bolak = (i: number, z: number, lim: number, v: number, t: number, y = 0): Orang => { const T0 = 4 * lim, d = v * t + hash(i, 4, 112) * T0, m = d % T0, kanan = m < 2 * lim; return { p: [kanan ? -lim + m : 3 * lim - m, y, z], turn: kanan ? Math.PI / 2 : -Math.PI / 2, do: d, c: warna(i) }; };
  const penjual = (t: number, a: Orang["do"] = "idle"): Orang[] => SLOT.slice(1).flatMap((x, i): Orang[] => (t > LAPAK[i] + 0.12 ? [{ p: [x + 0.053, 0.2, LZ + 0.02], turn: 0, do: a, c: 3 + i * 5 }] : [])), atas = (a: Orang["do"]): Orang[] => [1, 2].flatMap((k) => [-2.75, -1.84, -0.92, 0, 0.92, 1.84, 2.75].map((x, i): Orang => ({ p: [x + 0.053, FH * k + 0.2, ZB + 0.58], turn: 0, do: a, c: (i * 3 + k * 4) % 20 })));
  const pengisi = (n: number, t: number, a: Orang["do"], b: Orang["do"], ks = [0, 1, 2]): Orang[] => ks.flatMap((k) => tempat[k].slice(0, Math.round(n * 3.2)).map(([x, y, z], i): Orang => ({ p: [x, y, z], turn: hash(i, k, 113) * 1.6 - 0.8 + (z > 0 ? 0 : hash(i, k, 114) > 0.5 ? Math.PI : 0), do: act(i + k * 9, t, a, b), c: warna(i + k * 11) })));
  const naik = (t: number, k: number): Orang[] => Array.from({ length: 30 }, (_, i) => { const u = (((Math.floor(i / 2) + 0.5) / 15) * B.RUN + jalan(t)) % B.RUN; return { p: [TG.x0 + u, FH * k + B.tinggi(u), TG.z + (i % 2 ? 0.08 : -0.08)], turn: Math.PI / 2, do: i % 5 === 1 ? "cheer" : i % 3 === 1 ? "hold" : "idle", c: warna(i + k * 5 + 40) } as Orang; }).filter((_, i) => hash(i, k, 118) < 0.62);
  const depanLapak = Array.from({ length: 84 }, (_, i): P3 => { const b = Math.floor(i / 14), r = 0.32 + 0.115 * b + 0.03 * (hash(i, 1, 119) - 0.5), a = 0.12 + ((i % 14) / 13) * 2.75 + 0.07 * (b % 2); return [1.5 + r * 1.15 * Math.cos(a), 0, LZ + 0.05 + r * 1.05 * Math.sin(a)]; }).filter((p, i, l) => p[2] > LZ + 0.19 && l.slice(0, i).every((q) => Math.hypot(p[0] - q[0], p[2] - q[2]) > 0.1));
  const kerumun = (t: number): { l: Orang[]; d: Orang[] } => {
    const ke = (p: P3) => Math.atan2(1.5 - p[0], LZ - p[2]);
    if (t < 4 || (t >= HARRODS[0] && t < HARRODS[1]) || t >= LUAR) return { l: [], d: [] };
    if (t < 8.08) return { l: depanLapak.map((p, i) => jalanK(i, [p[0] + 2.9, 0, p[2] + 0.9 + 0.5 * hash(i, 2, 115)], p, 5.7 + 0.012 * i, 1.9, t, act(i, t, "cheer", "hold"), ke(p))), d: penjual(t, t > 7.3 ? "cheer" : "hold") };
    if (t < 13.42) return { l: depanLapak.map((p, i) => ({ p, turn: ke(p), do: act(i, t, "idle", i % 3 ? "hold" : "cheer"), c: warna(i) })), d: penjual(t, "idle") };
    if (t < 16.14) return { l: depanLapak.slice(0, 40).map((p, i) => (t < BESAR[0] ? { p, turn: ke(p), do: "idle", c: warna(i) } : jalanK(i, p, [(i % 2 ? 1 : -1) * (2.0 + 0.8 * hash(i, 3, 116)), 0, -0.85 + 0.1 * (i % 9)], BESAR[0] + 0.25 + 0.015 * i, 1.6, t, "cheer", (i % 2 ? 1 : -1) * 2.5))), d: penjual(t) };
    if (t < 19.02) return { l: Array.from({ length: 64 }, (_, i) => bolak(i, -1.36 + 0.075 * (i % 8), 2.6, 0.5 + 0.04 * (i % 4), t)), d: penjual(t, t > 18 ? "duck" : "hold") };
    if (t < 22) return { l: B.extra.flatMap((g, i): Orang[] => (t > IKUT + 0.085 * i ? [{ p: [g.position.x + 0.053, 0.2, g.position.z + 0.02], turn: 0, do: "cheer", c: warna(i + 3) }] : [])), d: penjual(t) };
    if (t < 25.5) return { l: Array.from({ length: 26 }, (_, i) => ({ p: [-3.4 + i * 0.25, 0, 1.1 + 0.16 * (i % 3)], turn: Math.PI + 0.25 * (i % 3 - 1), do: t > LANTAI[2] ? "cheer" : "idle", c: warna(i + 9) })), d: t > LANTAI[2] ? [...penjual(t), ...atas("cheer")] : penjual(t) };
    if (t < 32.62) { const a: Orang["do"] = t > EMPUK_T && t < KERAS ? "duck" : "cheer", geser = 1.5 * miring(t); return { l: [0, 1, 2, 3, 4, 5].map((i) => ({ p: [-4.5 - 0.17 * i, 0, 0.55 - 0.2 * (i % 2)], turn: 1.2, do: a, c: warna(i + 2) })), d: [...penjual(t, a), ...atas(a), ...tempat[0].slice(0, 44).map(([x, y, z], i): Orang => ({ p: [Math.max(-3.3, x - geser), y, z], turn: 0.4, do: a, c: warna(i) }))] }; }
    if (t < 45.3) { const jam = t >= JALAN, kaki = Array.from({ length: 18 }, (_, i): P3 => [-3.02 - 0.12 * Math.floor(i / 4) + 0.03 * hash(i, 1, 120), 0, 0.36 + 0.115 * (i % 4) + 0.03 * hash(i, 2, 120)]).filter((p) => p[0] > -3.42 && Math.hypot(p[0] + 3.36, p[2] - 0.78) > 0.14); return { l: [], d: [...penjual(t), ...atas(t > HARRODS[1] ? "cheer" : "idle"), ...tempat[0].slice(0, 46).map(([x, y, z], i): Orang => ({ p: [x, y, z], turn: 2 * hash(i, 1, 117), do: "idle", c: warna(i + 12) })).filter((o) => kaki.every((q) => Math.hypot(q[0] - o.p[0], q[2] - o.p[2]) > 0.13)), ...kaki.slice(jam ? 3 : 0).map((p, i): Orang => ({ p, turn: Math.atan2(-1.6 - p[0], 0.55 - p[2]), do: jam ? "cheer" : t > 35 && i % 2 ? "duck" : "idle", c: warna(i + 5) })), ...(jam ? naik(t, 0) : []), ...(t > HARRODS[1] ? [...naik(t, 1), ...pengisi(9, t, "idle", "cheer", [1, 2])] : [])] }; }
    if (t < 49.32) return { l: [], d: [...penjual(t), ...atas("idle"), ...naik(t, 0), ...naik(t, 1), ...pengisi(10, t, "idle", "hold").filter((o) => Math.abs(o.p[0]) > 1.25), ...(t < 47.5 ? ([[0.3, 0, -0.75], [-0.5, 0, -0.85], [0.5, 0, -0.5], [0.1, 0, -1.0], [-0.62, 0, -0.45], [0.75, 0, -0.9], [-0.2, 0, -1.1]] as P3[]).map((p, i): Orang => ({ p, turn: 0.5 - i * 0.4, do: "duck", c: warna(i + 21) })) : [])] };
    if (t < 59.18) { const adem = t > 57.3, a: Orang["do"] = t < OVEN ? "idle" : adem ? (t > ADEM ? "cheer" : "idle") : "duck"; return { l: [], d: [...penjual(t, a), ...atas(a), ...naik(t, 0), ...naik(t, 1), ...pengisi(26, t, a, adem ? "hold" : a, [0]), ...pengisi(13, t, a, adem ? "hold" : a, [1, 2])] }; }
    if (t < 62.88) return { l: t < 61.3 ? Array.from({ length: 70 }, (_, i) => jalanK(i, [-5.0 + 0.15 * i - 0.08 * (i % 3), 0, 1.1 + 0.12 * (i % 5)], [(i % 15) * 0.17 - 1.2, 0, 0.2 + 0.008 * i], MASUK - 1.4 + 0.02 * i, 0.9, t, "cheer")).filter((o) => o.p[2] > 0.5) : Array.from({ length: 20 }, (_, i) => ({ p: [-1.6 + 0.2 * i, 0, 1.14 + 0.13 * (i % 3)], turn: 0.2 - 0.03 * i, do: t > NUMPUK ? "duck" : "idle", c: warna(i + 4) })), d: [...penjual(t, "hold"), ...atas("cheer"), ...naik(t, 0), ...naik(t, 1), ...pengisi(15, t, "idle", "cheer")] };
    const takut = t > DORONG && t < PEGANG + 0.2, a: Orang["do"] = takut ? "duck" : "cheer", pol = t >= 78.3 ? 26 : 13; return { l: t >= 83.06 && t < PENUH ? Array.from({ length: 44 }, (_, i) => bolak(i, 1.04 + 0.08 * (i % 7), 5.5, 0.42 + 0.04 * (i % 5), t)).filter((o) => (t < MASALAH || Math.abs(o.p[0] + 2.3) > 0.75)) : [], d: [...penjual(t, takut ? "duck" : "hold"), ...(t >= PENUH ? [{ p: [SLOT[0] + 0.053, 0.2, LZ + 0.02] as P3, turn: 0, do: "cheer" as const, c: 14 }] : []), ...atas(a), ...naik(t, 0), ...naik(t, 1), ...pengisi(pol, t, a, takut ? "duck" : "idle")] };
  };

  B.extra.forEach((g, i) => g.position.set(-3 + (i % 7), 0, [0.62, -0.08, -0.8][Math.floor(i / 7)]));
  // where the motorbikes are: a heap on the road, then rows under the ground
  const tumpuk = Array.from({ length: 30 }, (_, i) => { const l = i < 15 ? 0 : i < 24 ? 1 : 2, n = [15, 9, 6][l], k = i - [0, 15, 24][l], x = l ? (k % 3 - 1) * 0.62 + 0.3 : -1.5 + (k % 5) * 0.82 + 0.1 * Math.floor(k / 5), z = l ? 2.15 + Math.floor(k / 3) * (l === 1 ? 0.34 : 0.4) : 1.98 + Math.floor(k / 5) * 0.46; void n; return { p: [x, -0.02 + l * 0.3, z] as P3, r: (l ? [0.5 * (hash(i, 1, 121) - 0.5), 1.2 * (hash(i, 2, 121) - 0.5), (hash(i, 3, 121) - 0.5) * 0.9] : [0, 0.5 * (hash(i, 2, 121) - 0.5) + (k % 2 ? Math.PI : 0), 0]) as P3, at: NUMPUK - 0.36 + (l === 0 ? -0.3 : 0.012 * k + 0.16 * (l - 1)) }; });
  const bawah = Array.from({ length: 18 }, (_, i) => ({ p: [-3.05 + (i % 9) * 0.5, LANTAI_B, i < 9 ? 0.45 : -0.75] as P3, i })).filter(({ p }) => !(p[2] > 0 && Math.abs(p[0] + 2.9) < 0.2));

  root.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && (m.geometry.type === "TubeGeometry" || m.geometry.type === "TorusGeometry")) m.userData.noLine = true; });
  const hide: T.Object3D[] = [...debu, ...K.soft, angin.m, sinar, keringat.m], w = s.world(hide), Q = new T.Quaternion(), Z1 = V(0, 0, 1), P = V(0, 0, 0); w.fog = new T.FogExp2("#a9d2f5", 0.012); w.focus = (t, cam) => { const v = shotAt(t); return cam.position.distanceTo(V(...v.at)); };
  w.update = (t, cam) => {
    const v = shotAt(t), cut = v.cut, foto = t >= HARRODS[0] && t < HARRODS[1], built = t > LANTAI[0] - 0.4 && t < LUAR, D = gelap(t);
    cam.far = 240; cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const f = v.at; sun.target.position.set(f[0], f[1], f[2]); sun.position.set(f[0] - 14, f[1] + 26, f[2] + 19); sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -v.r, right: v.r, top: v.r, bottom: -v.r, near: 1, far: 75 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = 0.012 + 0.002 * v.r;
    sun.intensity = 3.2 * (1 - 0.93 * D); hemi.intensity = 0.72 * (1 - 0.72 * D); let top: T.Object3D = root; while (top.parent) top = top.parent; if ((top as T.Scene).isScene) (top as T.Scene).environmentIntensity = 0.34 * (1 - 0.75 * D);
    K.update(t); H.update(t); K.depan.visible = !cut && !foto; K.belah.visible = cut; K.kabel.visible = t < 4; B.gedung.visible = !foto; K.lahan.visible = t < LANTAI[0] || t >= LUAR;

    // ---- the ground: blocks that are dug out, water that rises
    K.blok.forEach((q, i) => { const at = GALI + 0.05 * (i % 7) + 0.3 * Math.floor(i / 7), u = t - at, home = q.userData.home as T.Vector3; q.visible = cut && (u < 0 || u < 1.4) && t < 66.1; const out = smooth(seg(u, 0, 0.34)), fall = Math.max(0, u - 0.26); q.position.set(home.x, home.y - 9 * fall * fall, home.z + 0.62 * out); q.rotation.x = 0.9 * fall; });
    { const naikA = smooth(seg(t, 67.0, ANGKAT)), y = mix(-3.4, LANTAI_B - 0.02, naikA); K.air.visible = cut && t > 66.14; K.air.position.y = y - 4; const n = t > DORONG - 0.1 && t < PEGANG + 0.5 && cut ? 14 : 0, k = seg(t, DORONG - 0.1, DORONG + 0.3) * (1 - seg(t, PEGANG, PEGANG + 0.5)); K.panah.set(Array.from({ length: n }, (_, i) => { const u = (t * 0.75 + hash(i, 1, 131)) % 1; return { p: [-3.0 + (i % 7), mix(-2.7, LANTAI_B - 0.3, u), ZF + 0.05], s: k * 1.15 * Math.sin(Math.PI * u) ** 0.5 + 0.0001 }; })); }

    // ---- the building
    const L = miring(t), A = angkat(t), G = B.gedung; G.rotation.z = L + A.roll; G.position.set(X - X * Math.cos(L), -X * Math.sin(L) + A.y, 0); G.updateMatrixWorld();
    B.tingkat.forEach((g, k) => { const at = LANTAI[k]; g.visible = t > at - 0.34 && t < LUAR; g.position.y = 7 * (1 - clamp(land(t, at, 0.34))) + ring(t, at, 0.03); });
    B.lampu.forEach((q) => (q.visible = t < 45.3 || t > BOLONG[2]));
    B.besar.forEach(({ g, top: papan }, i) => { const at = BESAR[i]; g.visible = t > at - 0.34 && t < LUAR; g.position.y = 6 * (1 - clamp(land(t, at, 0.34))); papan.visible = t < LANTAI[0] - 0.06; });
    B.teman.forEach((g, i) => { const at = LAPAK[i]; g.visible = t > at - 0.26 && t < LUAR; g.position.y = 2.6 * (1 - clamp(land(t, at, 0.26))) + ring(t, at, 0.03); });
    B.extra.forEach((g, i) => { const at = IKUT + 0.085 * i, u = smooth(seg(t, 22.02, 22.4)); g.visible = t > at - 0.2 && t < 22.38; g.position.y = 2.4 * (1 - clamp(land(t, at, 0.2))) + 5 * u * u; });
    // the middle: tiles that break out, then the roof of glass
    { const list: { p: P3; r?: P3 }[] = [], n = B.NT; if (built) for (let k = 0; k < 3; k++) { const at = BOLONG[2 - k], y0 = FH * (k + 1), dy = 7 * (1 - clamp(land(t, LANTAI[k], 0.34))); if (t < LANTAI[k] - 0.34) continue; for (let i = 0; i < n * n; i++) { const x = -VX + ((i % n) + 0.5) * ((2 * VX) / n), z = -VZ + (Math.floor(i / n) + 0.5) * ((2 * VZ) / n), u = t - at - 0.05 * Math.hypot(x, z); if (u < 0) { list.push({ p: [x, y0 + dy, z] }); continue; } const h = (j: number) => hash(i, j, 140 + k) - 0.5, y = y0 - 5.2 * u * u - 0.2 * u, lantai = 0.08; if (u > 1.15) continue; list.push({ p: [x + 0.9 * h(1) * u, Math.max(lantai, y), z + 0.7 * h(2) * u], r: [7 * h(3) * Math.min(u, 0.75), 3 * h(4) * u, 7 * h(5) * Math.min(u, 0.75)] }); } } B.tile.set(list); }
    const bolong = t > BOLONG[2] && t < LUAR; B.pagar.forEach((g, k) => { const u = clamp(land(t, 49.32 + 0.02 * k, 0.1)); g.visible = t >= 49.3 && t < LUAR; void u; });
    B.atap.visible = t > KACA - 0.4 && t < LUAR; B.atap.position.y = 5 * (1 - clamp(land(t, KACA, 0.4))); sinarG.visible = bolong && t < 53.42; sinarG.position.set(0, 1.55, 0); sinarG.scale.set(1.35, 3.2, 1.1); (sinar.material as T.MeshBasicMaterial).opacity = 0.09 * seg(t, BOLONG[2], BOLONG[2] + 0.4) + (t > OVEN ? 0.05 : 0);
    // stairs, cold pipes
    B.tangga.forEach((q, k) => { q.g.visible = t > LANTAI[k] - 0.34 && t < LUAR; q.g.position.y = FH * k + 7 * (1 - clamp(land(t, LANTAI[k], 0.34))); q.set(jalan(t), t >= 36.98); });
    { const on = t > PIPA - 0.4 && t < LUAR; B.pendingin.visible = B.kotakAngin.visible = on; B.pendingin.position.y = 3 * FH + 4 * (1 - clamp(land(t, PIPA - 0.12, 0.28))); B.kotakAngin.position.y = 3 * FH + 4 * (1 - clamp(land(t, PIPA, 0.28))); B.pipes.forEach((p, i) => p.grow(on ? smooth(seg(t, PIPA + [0, 0.75, 0.75, 0.9, 0.9, 1.05, 1.05, 0.35, 0.35][i], PIPA + [0, 0.75, 0.75, 0.9, 0.9, 1.05, 1.05, 0.35, 0.35][i] + 0.6)) : 0)); B.alir.offset.x = -t * 0.9; B.baling.rotation.x = t < TIUP ? 0 : 26 * Math.max(0, t - TIUP - 0.12) + 2 * smooth(seg(t, TIUP, TIUP + 0.2)); }
    // air you can see: hot in front of the coil, cold behind it; heat that climbs; cold that falls into the building
    { const list: { p: P3; s: P3; c: string }[] = [], blow = seg(t, TIUP, TIUP + 0.25); if (t >= 55.88 && t < 57.32) for (let i = 0; i < 34; i++) { const u = (t * 1.15 + hash(i, 1, 151)) % 1, x = 2.2 + mix(-1.05, 1.15, u), lewat = x > 2.33; list.push({ p: [x, 3 * FH + 0.12 + 0.36 * hash(i, 2, 151) + (lewat ? -0.05 : 0.02 * Math.sin(u * 20 + i)), 0.35 + 0.16 + 0.12 * hash(i, 3, 151)], s: [0.075 * blow + 0.0001, 0.007, 0.007], c: lewat ? "#6fd4ff" : "#ff9a4a" }); }
      else if (t >= OVEN && t < 53.42) for (let i = 0; i < 26; i++) { const u = (t * 0.55 + hash(i, 1, 152)) % 1, x = mix(-1.0, 1.0, hash(i, 2, 152)); list.push({ p: [x + 0.05 * Math.sin(u * 14 + i), 0.55 + 1.7 * u, mix(-0.8, 0.8, hash(i, 3, 152))], s: [0.008, 0.075 * Math.sin(Math.PI * u) + 0.0001, 0.008], c: "#ff8a3a" }); }
      else if (t >= 57.32 && t < 59.18) for (let i = 0; i < 44; i++) { const u = (t * 0.5 + hash(i, 1, 153)) % 1, x = mix(-1.3, 1.3, hash(i, 2, 153)); list.push({ p: [x + 0.12 * Math.sin(u * 7 + i), 1.95 - 1.6 * u, mix(-0.9, 0.85, hash(i, 3, 153))], s: [0.012, 0.07 * Math.sin(Math.PI * u) + 0.0001, 0.012], c: i % 3 ? "#8fe0ff" : "#ffffff" }); } angin.set(list); }
    keringat.set(t >= OVEN && t < 53.42 ? tempat[0].slice(0, 42).flatMap(([x, y, z], i) => [0, 1].map((k) => { const u = (t * 1.3 + hash(i, k, 154)) % 1; return { p: [x + (k ? 0.04 : -0.04) * (1 + u), y + 0.2 + 0.06 * u - 0.15 * u * u, z + 0.03] as P3, s: 0.55 - 0.2 * u }; })) : []);

    // ---- under the ground
    const dig = t >= GALI + 0.3 && t < LUAR; B.parkir.visible = B.lantaiB.visible = t >= GALI && t < LUAR; B.tutup.visible = t > LANTAI[0] && t < GALI; if (B.lantaiB.visible) B.lengkung(A.bulge);
    { let k = 0; while (k < HANTAM.length && t >= HANTAM[k]) k++; const step = 1.95 / HANTAM.length, turun = k === HANTAM.length ? 1.95 : k * step, hit = k ? land(t, HANTAM[k - 1], 0.001) : 0, next = HANTAM[k] ?? 99, muncul = clamp(land(t, 28.75, 0.35)); void hit; const y = 1.95 - turun; B.pancang.forEach((g, i) => { g.visible = cut && t > 28.4; g.position.y = dig ? LANTAI_B - 0.12 : y + 5 * (1 - muncul); g.scale.y = dig ? (B.PL + LANTAI_B - 0.12) / B.PL : 1; const p = B.palu[i], last = k ? HANTAM[k - 1] : 28.75, u = clamp((t - last) / Math.max(0.1, next - last)), up = next < 99 ? 0.75 * 4 * u * (1 - u) * (u < 0.5 ? 1 : 1) : 3.4 * smooth(seg(t, KERAS + 0.15, KERAS + 0.8)); p.visible = cut && t > 28.4 && t < 32.62; p.position.y = y + 5 * (1 - muncul) + up; }); }
    B.ikat.forEach((g, i) => { const u = seg(t, 72.3 + 0.18 * i, TANCAP[i] + 0.12); g.visible = cut && u > 0; potongT.constant = LANTAI_B + 0.03 + A.y + A.bulge * 0.5; g.position.y = LANTAI_B + 3.1 * (1 - u); g.rotation.y = 14 * (1 - u); }); B.mur.forEach((g, i) => { const u = clamp(land(t, 74.7 + 0.12 * i, 0.2)); g.visible = t > 74.5 && t < LUAR; g.position.y = LANTAI_B + A.y + 0.6 * (1 - u) + A.bulge * (1 - (B.ikat[i].position.x / X) ** 2); g.rotation.y = -9 * seg(t, 75.2, PEGANG + 0.25); });
    { const list: { p: P3; r?: P3; s?: number }[] = []; if (t >= 61.3 && t < 62.88) for (const m of tumpuk) { const u = clamp(land(t, m.at, 0.2)); if (t > m.at - 0.2) list.push({ p: [m.p[0], m.p[1] + 2.2 * (1 - u), m.p[2]], r: m.r, s: 1.2 }); }
      if (dig) for (const { p, i } of bawah) { const at = 64.55 + 0.05 * i, u = smooth(seg(t, at, at + 0.55)); if (u > 0) { P.set(mix(X + 0.5, p[0], u), p[1] + A.y + A.bulge * (1 - (p[0] / X) ** 2), p[2]); list.push({ p: [P.x, P.y + P.x * Math.sin(A.roll), P.z], r: [0, u < 1 ? Math.PI : -Math.PI / 2 + 0.12 * (hash(i, 1, 122) - 0.5), A.roll], s: 1.15 }); } } B.motor(list); }
    B.tanda.visible = t > MAL - 0.34 && t < LUAR; B.tanda.position.y = 3 * FH + 0.86 + 5 * (1 - clamp(land(t, MAL, 0.34)));

    // ---- the tea: beside the road, in the row, back beside the road
    const diJalan = t < 4 || t >= LUAR, bawa = t >= MASALAH && t < PENUH; B.teh.visible = !(t >= PENUH && t < LUAR) && !foto; B.teh.position.set(...(diJalan ? MEJA : bawa ? ([-2.2, 0.008, 1.78] as P3) : ([SLOT[0], 0.004, LZ] as P3))); B.teh.rotation.y = 0; B.setGelas(gelas(t), t > OVEN && t < 53.42 ? 1 : 0); B.ganti.visible = t >= PENUH && t < LUAR;
    { const u = t < 4 ? seg(t, 1.9, 4.05) : 0, x = mix(-13, -6.2, u); K.kresek.visible = t >= 2.0 && t < 4; K.kresek.position.set(x, 0.1 + 0.16 * Math.abs(Math.sin(u * 9)), 2.7 + 0.25 * Math.sin(u * 5)); K.kresek.rotation.set(u * 8, u * 5, -u * 11); }

    // ---- everybody
    figs.forEach((g, m) => { play[m](t, tracks[m]); g.position.multiplyScalar(S); g.scale.setScalar(S); g.visible = g.position.y > -20 && !foto; if (!g.visible) return; const p = g.position; if (built && Math.abs(p.x) < X && p.z < ZF) { if (p.y < 0) p.y += A.bulge * (1 - (p.x / X) ** 2); p.applyMatrix4(G.matrix); Q.setFromAxisAngle(Z1, G.rotation.z); g.quaternion.premultiply(Q); } });

    // nobody of the crowd stands where one of the crew stands
    const c = kerumun(t), jauh = (o: Orang) => tracks.every((tr) => { const p = tr.filter((q) => q[0] <= t).at(-1)![1]; return Math.abs(p[1] * S - o.p[1]) > 0.15 || Math.hypot(p[0] * S - o.p[0], p[2] * S - o.p[2]) > 0.15; }) && (v.r > 5 || Math.hypot(o.p[0] - v.eye[0], o.p[1] + 0.12 - v.eye[1], o.p[2] - v.eye[2]) > (t > 80 && t < 83.06 ? 1.62 : t < 13.42 ? 1.2 : 0.85)); luar.set(c.l.filter(jauh)); dalam.set(c.d.filter(jauh));

    // dust at every landing
    const hits: [number, P3, number][] = [...LAPAK.map((h, i): [number, P3, number] => [h, [SLOT[i + 1], 0.03, LZ + 0.15], 0.45]), ...BESAR.map((h, i): [number, P3, number] => [h, [i ? 2.83 : -2.83, 0.05, -1.0], 0.95]), ...LANTAI.map((h, i): [number, P3, number] => [h, [0, FH * i + 0.05, 0.9], 2.6]), ...HANTAM.map((h): [number, P3, number] => [h, [0, 0.05, 1.05], 2.8]), ...BOLONG.map((h, i): [number, P3, number] => [h + 0.2, [0, FH * (2 - i) + 0.1, 0.2], 1.0]), [NUMPUK, [0.2, 0.05, 2.6], 1.4], [PEGANG, [0.4, LANTAI_B + 0.05, 0.7], 1.2]], h = hits.filter(([a]) => t >= a && t < a + 0.9 && a >= v.from - 0.01).pop();
    debu.forEach((q, i) => { q.visible = !!h; if (!h) return; const u = (t - h[0]) / 0.9, a = i * 2.4; q.position.set(h[1][0] + Math.cos(a) * h[2] * (0.45 + 0.75 * u), h[1][1] + 0.05 + 0.35 * u * hash(i, 1, 146) * Math.min(1, h[2]), h[1][2] + Math.sin(a) * Math.min(0.9, h[2] * 0.5) * (0.5 + 0.8 * u)); q.scale.setScalar((0.16 + 0.36 * u) * Math.min(1.5, 0.5 + h[2] * 0.5)); q.material.opacity = 0.5 * (1 - u) ** 1.4; });
  };
  return w;
}
const EMPUK_T = 26.6; void BOLAK; void TB; void key; void TAU; void std;
