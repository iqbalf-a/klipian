/* "Jembatan" (TREATMENT.md): the small builders and something big. "Kamu" only wants bakso from the cart across the gorge; every fix brings the next problem, until a suspension bridge hangs there.
   Built to the voice: jam.ts. The place is alam.ts, the built things rinci.ts. Everything below is a pure function of the time. */
import * as T from "three";
import { hash } from "../../src/blocky/lowpoly.ts";
import { plate } from "../../src/mini/rinci.ts";
import { plankFall } from "./gerak.ts";
import { EDGE, WATER, createAlam } from "./alam.ts";
import { HALF, STOREY, STOREYS, parts } from "./rinci.ts";
import { cartState, runAt, runs, QUEUE, SHOCK, RELEASE, PULL_TIME, AGAIN, BACK, BLOCK, BREAK, CABLE, CALM, CHALK, EMPTY, FLOOR, GONE, HEAVY, HITS, KITE, LANDED, LEAN, LIFTED, NIAGARA, OFF, PLANK, POLE, PULL, ROAD, ROPE, RUN, SAG, SNAP, SPIN, SPLASH, TACOMA, THROW, TOTAL, TOWER, TRUSS, TWIST, WIND, windAt } from "./jam.ts";
import { clamp, key, land, mix, ring, seg, smooth, std, studio, TAU, Tube, V, type P3, type World } from "../../src/mini/alat.ts";
import { builder, seatDrop, lerp3, type Act, type Key } from "../../src/mini/tukang.ts";

const TX = 12.2, CZ = 1.42, AX = 20, N = 23, MEN = 9, KIND = "BALOK MAINAN";      // towers, the two cables, the anchor blocks, the pieces of road
// ---- cameras: from, eye a > b, look-at a > b, lens angle, half the width the sun's shadow covers
type Shot = [number, P3, P3, P3, P3, number, number];
const HOOK: [P3, P3] = [[-20.4, 1.5, 0.62], [0, 0.55, 0.02]], SHOTS: Shot[] = [
  [0, HOOK[0], [-20.1, 1.48, 0.6], HOOK[1], HOOK[1], 24, 14],
  [2.55, [-9.5, 2.2, 2.2], [10.4, 0.95, 1.9], [8, 0.4, 0], [12.9, 0.72, 0.1], 36, 7],
  [6.0, [-18.6, 3.3, 4.4], [-18.0, 3.0, 4.0], [-11.4, -0.5, -0.1], [-10.2, -0.9, -0.1], 54, 10],
  [9.4, [-12.6, 3.0, 1.9], [-12.2, 2.7, 1.7], [-8.4, -4.4, -0.5], [-8.1, -5.0, -0.5], 58, 11],
  [12.4, [-3.4, 0.2, 9.4], [-3.8, -1.2, 9.0], [-9.1, -2.0, 0], [-9.0, -4.1, 0], 58, 10],
  [15.95, [-15.6, 1.5, 1.9], [-15.3, 1.45, 1.8], [-4.5, 1.5, -0.4], [-4.5, 1.8, -0.4], 50, 9],
  [20.25, [-8.0, 1.3, 2.6], [-8.3, 1.2, 2.3], [-11.5, 0.35, 0], [-11.5, 0.35, 0], 38, 6],
  [23.0, [-14.6, 0.8, 2.6], [-14.3, 0.9, 2.5], [-10.2, 1.5, 0], [-8.0, 3.2, 0], 48, 8],
  [25.5, [9.1, 1.3, 4.1], [9.6, 1.1, 3.3], [11.16, 0.68, 0], [11.22, 0.48, 0], 48, 6],
  [NIAGARA[0], [-14.2, 1.45, 5.3], [-13.7, 1.4, 4.8], [-8.6, 1.25, -8], [-8.6, 1.35, -8], 44, 10],
  [NIAGARA[1], [3.2, 2.6, 21], [2.6, 1.0, 20], [0, -2.4, 0], [0, -3.8, 0], 56, 14],
  [36.75, [1.2, -5.7, 4.9], [0.75, -5.92, 4.77], [0, -8.58, 0], [0, -8.58, 0], 44, 6],
  [38.8, [-20.4, 2.3, 7.6], [-19.8, 2.7, 7.4], [-10.6, 3.3, 0], [-10.4, 3.6, 0], 62, 14],
  [44.2, [-8.2, 6.4, 16.0], [-8.6, 6.6, 15.2], [-10.8, 5.6, 0], [-10.8, 5.6, 0], 52, 12],
  [47.1, [-12.6, 5.2, 18.4], [-13.6, 4.8, 17.8], [-13.6, 4.2, 0], [-15.2, 3.9, 0], 52, 13],
  [50.1, [-24.6, 3.0, 6.4], [-24.0, 2.8, 6.0], [-18.7, 2.4, 0], [-18.9, 2.2, 0], 58, 11],
  [53.1, [-6.4, 2.4, 10.6], [-5.2, 1.9, 9.8], [-2.6, 0.9, 0], [-1.6, 0.7, 0], 58, 13],
  [57.6, [-13.0, 1.9, 8.4], [-13.4, 1.75, 7.9], [-15.4, 0.3, 2.6], [-15.4, 0.25, 2.6], 38, 5],
  [61.5, [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], 46, 6],
  [65.1, [-14.75, 0.8, 7.3], [-15.0, 0.68, 6.75], [-15.3, 0.33, 4.2], [-15.33, 0.34, 4.2], 41, 4],
  [70.2, [-6.7, 2.3, 4.2], [-6.8, 2.2, 3.9], [-7.0, 0.5, 0], [-7.0, 0.5, 0], 36, 5],
  [72.35, [-11.4, 2.0, 0.5], [-11.2, 1.9, 0.3], [-3, 0.1, 0], [-3, 0.1, 0], 54, 12],
  [TACOMA[0], [-8.6, 2.4, 11.0], [-7.4, 2.0, 10.2], [-0.8, 0.0, 0], [-0.4, -0.3, 0], 48, 14],
  [TACOMA[1], [-9.4, 0.7, 5.6], [-8.8, 0.3, 5.2], [-5.0, 0.05, 0.9], [-4.6, 0.0, 0.9], 42, 8],
  [83.1, [-8.6, 1.7, 7.4], [-7.8, 1.5, 7.0], [-3.0, 0.4, 0], [-2.6, 0.4, 0], 44, 11],
  [86.1, [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], 44, 8],
  [PULL, [11.5, 2.4, 6.0], [4.0, 6.2, 54], [8.6, 0.8, 0], [0, 1.5, 0], 56, 26],
  [EMPTY, [12.2, 1.1, 3.0], [12.5, 1.0, 2.7], [14.7, 0.45, 0.1], [14.7, 0.45, 0.1], 38, 5],
  [AGAIN, [-21.3, 1.6, 0.66], HOOK[0], HOOK[1], HOOK[1], 24, 14],
];
// ---- the bridge as numbers
const topOf = (t: number) => { if (t < TOWER - 0.2 || t >= AGAIN) return 0.72; let h = 0; for (let i = 0; i < STOREYS; i++) h += STOREY * clamp(land(t, TOWER + i * FLOOR, 0.2)); return Math.max(0.72, h + 0.34 * seg(t, TOWER + 0.8, TOWER + 1)); };
const leanOf = (t: number) => 0.13 * smooth(seg(t, LEAN, 46.5)) * (1 - clamp(land(t, BLOCK + 0.12, 0.14))) + ring(t, 46.4, 0.012) + (t > 46.4 && t < BLOCK ? 0.006 * Math.sin(t * 23) : 0);
/** height of the cable in the middle */
const midOf = (t: number) => key(t, [[SAG, 0.4], [SPLASH, WATER + .785], [40.5, WATER + .785], [LIFTED, 1.1], [LEAN, 1.1], [46.5, 0.35], [BLOCK, 0.35], [BLOCK + 0.25, 1.1], [ROAD, 1.1], [HEAVY - 0.2, 0.95], [HEAVY + 0.15, 0.45], [SPIN, 0.45], [69, 1.1]]) + ring(t, SPLASH, 0.12) + ring(t, HEAVY + 0.15, 0.12) + (t > SPLASH && t < 40.5 ? 0.05 * Math.sin(t * 3.1) : 0);
const thick = (t: number) => key(t, [[SPIN, 0.05], [69, 0.13]]);
const cableY = (t: number, x: number) => { const X = TX - 9 * Math.sin(leanOf(t)), u = Math.min(1, Math.abs(x) / (t < TOWER ? 11.6 : X)); return mix(midOf(t), topOf(t), u * u); };
const force = (t: number) => (t < WIND ? 0 : t < TACOMA[0] ? 0.3 * smooth(seg(t, TWIST - 0.6, TWIST + 0.4)) : t < TACOMA[1] ? 0.34 + 0.3 * seg(t, TACOMA[0], BREAK - 0.3) : 0.22 * (1 - smooth(seg(t, TRUSS + 0.3, CALM + 0.4))));
const twist = (t: number, x: number) => force(t) * Math.sin((Math.PI * x) / 11.5) * Math.sin(TAU * 0.8 * (t - TWIST));
const roadY = (t: number, x: number, z = 0) => { const D = midOf(t) - 1.1; return t < ROAD ? 0.34 + D + 0.004 * x * x * Math.abs(D) : 0.12 + (0.22 + D) * (1 - (x / 11.5) ** 2) + 0.35 * force(t) * Math.sin((TAU * x) / 11.5) * Math.sin(TAU * 0.55 * t) - z * Math.sin(twist(t, x)); };
const lands = (x: number) => ROAD + Math.abs(x) * 0.155;                     // the road grows from the middle to both walls
/** the wheel that carries the wire */
const wheelX = (t: number) => mix(-11.4, 8.5, smooth(seg(t, SPIN - 0.3, 66.2)));

function shotAt(t: number) {
  let i = SHOTS.length - 1; while (t < SHOTS[i][0]) i--; const s = SHOTS[i], u = clamp((t - s[0]) / ((SHOTS[i + 1]?.[0] ?? TOTAL) - s[0])), e = [1, 26].includes(i) ? smooth(i === 26 ? seg(t, 90.6, 93.5) : u) : i === SHOTS.length - 1 ? smooth(u) : u;
  let eye = lerp3(s[1], s[2], e), at = lerp3(s[3], s[4], e);
  if (i === 18) { const x = wheelX(t), y = cableY(t, x); eye = [x - 2.6 + 0.9 * u, y + 0.9, CZ + 4.3 - 0.5 * u]; at = [x - 0.25, y + 0.05, CZ - 0.2]; }
  // Keep the same cart scale while the stack falls and the queue grows.
  const insert = QUEUE.find(([a, b]) => t >= a && t < b);
  if (insert) {
    const u = smooth(seg(t, insert[0] + .15, insert[1] - .27));
    return { i, eye: [13.44 - .56 * u, 1.18 + 1.75 * u, .61 + 2.54 * u] as P3, at: [15.49 - 1.04 * u, .77 - .51 * u, .07 + .01 * u] as P3, fov: 47 + 3 * u, r: 4 };
  }
  if (i === 3) {
    const u = smooth(seg(t, 9.4, HITS));
    at = [-1.4, mix(-4.15, -8.3, u), 0];
    eye = [mix(-11.8, -6.6, u), mix(2.7, -3.6, u), 6.2];
  }
  if (i === 7) {
    const u = smooth(seg(t, KITE, 25.5));
    eye = lerp3(s[1], [1.9, 3.4, 8.8], u);
    at = lerp3([-10.93, .86, 0], [2.9, 3.12, 0], u);
  }
  if (i === 8) {
    const u = smooth(seg(t, 25.5, LANDED + .25));
    at = lerp3([10.48, 1.8, 0], at, smooth(seg(t, 25.5, LANDED)));
    eye[1] += 1.05 * (1 - u);
    eye[2] += 1.35 * (1 - u);
  }
  if (i === 25) {
    const { x, segment } = runAt(t);
    const side = segment === RUN ? .5 : segment === runs[1][0] ? -.75 : .38;
    eye = [x + 2.35, 1.02, side];
    at = [x, .61, .1];
  }
  const bump = [[SPLASH, 36.8, 38.8], [BLOCK, 50, 53], [HEAVY, 53, 57.6], [BREAK, 75.6, 79.75], [60.3, 57.6, 61.5]].reduce((a, [h, p, q]) => a + (t >= p && t < q ? ring(t, h, 0.05) : 0), 0) + (t >= TOWER && t < 41.4 ? [0, 1, 2, 3, 4].reduce((a, k) => a + ring(t, TOWER + k * FLOOR, 0.03), 0) : 0); eye[1] += bump;
  return { i, eye, at, fov: s[5], r: s[6] };
}
const BANK = 11.62, PAVING = .006;
const kiteAt = (t: number): P3 => {
  const keys: [number, P3][] = [
    [23, [-10.95, 1.25, 0]], [KITE, [-10.9, 1.35, 0]], [25.48, [3.2, 4.35, .2]],
    [25.5, [10.6, 2.98, .2]], [LANDED, [BANK + .72, 2 + PAVING, .1]], [27, [12.65, .88, -1.18]],
  ];
  for (let i = 1; i < keys.length; i++) {
    const [a, p] = keys[i - 1], [b, q] = keys[i];
    if (t < b) return lerp3(p, q, smooth(seg(t, a, b)));
  }
  return keys[keys.length - 1][1];
};

// ---- the men: who stands where after each cut. [man, x, z, act, looks at x, looks at z, y?]; the rest is out of the picture. 0 is the foreman, "kamu"
type Put = [number, number, number, Act, number, number, number?]; type Go = [number, ...Put, number?];
const GO: [number, Put[], Go[]?][] = [
  [0, [[0, -11.62, 0, "idle", 0, 0]], [[1.5, 0, -11.62, 0, "hold", 0, 0], [2.4, 0, -11.62, 0, "idle", 0, 0]]],
  [6.0, [[0, -12.0, 1.0, "hold", 0, 0], [1, -14.0, 0.39, "push", 0, 0.39], [2, -14.4, -0.39, "push", 0, -0.39], [3, -15.0, 0.39, "push", 0, 0.39], [4, -15.4, -0.39, "push", 0, -0.39]], [[8.2, 1, -12.5, 0.39, "push", 0, 0.39], [8.2, 2, -12.9, -0.39, "push", 0, -0.39], [8.2, 3, -13.5, 0.39, "push", 0, 0.39], [8.2, 4, -13.9, -0.39, "push", 0, -0.39], [SNAP + 0.3, 1, -12.9, 0.5, "duck", 0, 0.39, 0, 0.35], [SNAP + 0.35, 2, -13.2, -0.5, "duck", 0, -0.39, 0, 0.3], [SNAP + 0.1, 0, -12.0, 1.0, "duck", 0, 0]]],
  [9.4, [[0, -11.5, 0.55, "duck", 0, 0], [1, -11.45, 0.1, "duck", 0, 0], [2, -11.5, -0.4, "duck", 0, 0]], [[HITS + 0.3, 0, -11.5, 0.55, "idle", 0, 0]]],
  [12.4, [[0, -10.6, -0.1, "hold", 0, 0, 0.09], [1, -9.2, 0.36, "hold", -9.2, -1, 0.09], [2, -9.2, -0.36, "hold", -9.2, 1, 0.09], [3, -9.75, 0.22, "hold", 0, 0.2, 0.09], [4, -11.9, 0.7, "cheer", 0, 0]], [[14.2, 1, -9.2, 0.36, "duck", -9.2, -1, 0.09], [14.2, 2, -9.2, -0.36, "duck", -9.2, 1, 0.09], [14.6, 0, -10.2, 0.0, "idle", 0, 0, 0.09], [GONE + 0.1, 3, -9.6, 0.2, "idle", 0, 0, 0.09]]],
  [15.95, [[0, -11.6, 0.15, "idle", 0, 0], [1, -12.1, -0.75, "idle", 0, 0], [2, -11.65, 0.95, "idle", 0, 0]], [[17.0, 0, -11.6, 0.15, "up", 0, 0], [18.4, 0, -11.6, 0.15, "cheer", 0, 0], [18.5, 1, -12.1, -0.75, "cheer", 0, 0], [18.7, 2, -11.65, 0.95, "cheer", 0, 0]]],
  [20.25, [[0, -11.75, 0.62, "hold", 0, 1], [1, -11.4, 0, "idle", 0, 0], [2, -11.9, -0.6, "idle", 0, 0], [3, -12.4, 0.15, "idle", 0, 0]], [[THROW - 0.35, 1, -11.4, 0, "up", 0, 0], [THROW + 0.12, 1, -11.3, 0, "push", 0, 0], [21.9, 1, -11.3, 0, "duck", 0, 0], [21.95, 0, -11.75, 0.62, "duck", 0, 1], [22.0, 2, -11.9, -0.6, "duck", 0, 0]]],
  [23.0, [[0, -11.45, 0, "hold", 0, 0], [1, -11.0, 0, "up", 0, 0], [2, -12.3, -0.6, "cheer", 0, 0], [3, -12.7, 0.7, "cheer", 0, 0]]],
  [25.5, [[1, BANK, .1, "up", 0, .1]], [[LANDED, 1, BANK, .1, "duck", 0, .1], [ROPE, 1, BANK, .1, "pull", 0, .1], [RELEASE + .16, 1, BANK, .1, "cheer", 0, .1]]],
  [NIAGARA[0], []],
  [NIAGARA[1], [[1, -2.6, 0.3, "idle", 0, 5], [2, 0.1, -0.2, "cheer", 0, 5], [3, 2.4, 0.35, "idle", 0, 5]], [[SAG + 0.3, 1, -2.6, 0.3, "duck", 0, 5], [SAG + 0.3, 2, 0.1, -0.2, "duck", 0, 5], [SAG + 0.4, 3, 2.4, 0.35, "duck", 0, 5]]],
  [36.75, [[1, -0.95, 0.35, "duck", 1, 5], [2, 0.1, -0.1, "sit", 1, 5], [3, 1.05, 0.4, "duck", 1, 5]], [[37.9, 1, -0.95, 0.35, "idle", 1, 5], [38.1, 3, 1.05, 0.4, "hold", 1, 5]]],
  [38.8, [[0, -13.2, 3.0, "hold", -12, 0], [1, -2.4, 0.3, "duck", 0, 5], [2, 0.1, -0.1, "sit", 0, 5], [3, 2.4, 0.3, "duck", 0, 5], [4, -13.6, 2.5, "cheer", -12, 0], [5, -13.8, -2.6, "up", -12, 0]], [[LIFTED - 0.4, 0, -13.2, 3.0, "cheer", -12, 0], [LIFTED, 1, -2.4, 0.3, "cheer", 0, 5], [LIFTED, 3, 2.4, 0.3, "cheer", 0, 5]]],
  [44.2, [[0, -14.2, 1.9, "idle", -12, 0], [4, -0.02, 0.55, "idle", 9, 9, 9], [5, 0.02, -0.5, "idle", 9, 9, 9], [1, -4.2, 0.4, "cheer", 0, 5]], [[LEAN, 0, -14.2, 1.9, "duck", -12, 0], [LEAN, 4, -0.02, 0.55, "fly", 9, 9, 9], [LEAN + 0.1, 5, 0.02, -0.5, "duck", 9, 9, 9], [LEAN + 0.3, 1, -4.2, 0.4, "duck", 0, 5]]],
  [47.1, [[0, -14.4, 2.2, "hold", -12, 0], [4, -0.02, 0.55, "push", -20, 0, 9], [5, 0.02, -0.5, "push", -20, 0, 9], [6, -17.9, 1.75, "up", -12, 1.4], [7, -18.1, -1.2, "up", -12, -1.4]], [[49.9, 6, -18.4, 1.75, "pull", -12, 1.4], [49.9, 7, -18.6, -1.2, "pull", -12, -1.4]]],
  [50.1, [[0, -17.0, 2.3, "hold", -20, 0], [6, -17.8, 2.9, "hold", -20, 0], [7, -17.2, -2.6, "duck", -20, 0], [8, -22.3, -2.8, "cheer", -20, 0], [4, 0, 0.55, "duck", -20, 0, 9], [5, 0, -0.5, "duck", -20, 0, 9]], [[BLOCK, 0, -17.0, 2.3, "duck", -20, 0], [BLOCK + 0.35, 6, -17.8, 2.9, "cheer", -20, 0, 0, 0.3], [BLOCK + 0.5, 0, -17.0, 2.3, "cheer", -20, 0], [BLOCK + 0.3, 4, 0, 0.55, "cheer", -20, 0, 9]]],
  [53.1, [[1, -1.6, 0.4, "idle", -4, 9], [2, 1.0, -0.3, "cheer", -4, 9], [3, -3.4, 0.2, "cheer", -4, 9]], [[HEAVY, 1, -1.6, 0.4, "duck", -4, 9], [HEAVY, 2, 1.0, -0.3, "duck", -4, 9], [HEAVY, 3, -3.4, 0.2, "duck", -4, 9]]],
  [57.6, [[0, -13.95, 3.75, "hold", -15.4, 2.6], [1, -16.45, 3.0, "up", -15.4, 2.6], [2, -15.75, 3.72, "up", -15.4, 2.6], [3, -14.9, 3.65, "up", -15.4, 2.6], [4, -16.35, 2.0, "up", -15.4, 2.6], [5, -14.3, 2.35, "up", -15.4, 2.6], [6, -15.2, 1.45, "up", -15.4, 2.6]], [[60.45, 1, -16.75, 3.2, "duck", -15.4, 2.6, 0, 0.25], [60.5, 2, -15.85, 4.0, "sit", -13, 7, 0, 0.25], [60.5, 3, -14.8, 3.95, "duck", -13, 7, 0, 0.2], [60.4, 0, -13.95, 3.75, "duck", -15.4, 2.6]]],
  [61.5, [[1, 0, 0, "cheer", 9, 9, 9], [2, -7.6, 0, "hold", 9, 1, 9], [3, -3.0, 0, "cheer", -9, 5, 9], [5, 1.6, 0, "cheer", -9, 5, 9]]],
  [65.1, [[0, -15.0, 4.36, "idle", -15.0, 9], [2, -15.68, 4.3, "hold", -15.3, 5.5], [3, -15.75, 3.4, "idle", -15.3, 6]], [[66.6, 0, -15.0, 4.36, "hold", -15.5, 5.6], [68.4, 0, -15.0, 4.36, "cheer", -15.0, 9], [68.6, 3, -15.75, 3.4, "cheer", -15.3, 6]]],
  [70.2, [[0, -7.0, 0.15, "idle", -6.8, 9], [2, -7.7, -0.3, "idle", -6.6, 9], [3, -5.9, -0.35, "idle", -6.6, 9]], [[71.6, 0, -7.0, 0.15, "idle", -5.2, 1.2]]],
  [72.35, [[0, -8.3, 0.2, "duck", 0, 0], [1, -7.0, -0.55, "duck", 0, 0], [2, -6.2, 0.5, "duck", 0, 0], [3, -4.4, -0.4, "duck", 0, 0], [4, -2.0, 0.3, "duck", 0, 0]], [[TWIST + 0.2, 1, -6.7, -0.45, "fly", 0, 0, 0, 0.3], [TWIST + 0.4, 2, -6.0, 0.5, "fly", 0, 0, 0, 0.25], [TWIST + 0.5, 0, -8.3, 0.2, "sit", 0, 0]]],
  [TACOMA[0], []],
  [TACOMA[1], [[1, -6.4, 1.42, "push", -6.4, 0, 5], [2, -4.6, 1.42, "push", -4.6, 0, 5], [0, -5.6, 0.45, "duck", -7, 8], [3, -3.4, 0.4, "hold", -7, 8]], [[TRUSS + 0.5, 0, -5.6, 0.45, "cheer", -7, 8], [TRUSS + 0.7, 3, -3.4, 0.4, "cheer", -7, 8]]],
  [83.1, [[0, -4.4, 0.35, "hold", -7, 8], [1, -5.6, 0.1, "idle", -7, 8], [2, -3.2, -0.2, "idle", -7, 8], [3, -1.6, 0.3, "idle", -7, 8], [4, 0.4, 0, "idle", -7, 8]], [[84.6, 0, -4.4, 0.35, "cheer", -7, 8], [84.8, 1, -5.6, 0.1, "cheer", -7, 8], [84.9, 2, -3.2, -0.2, "cheer", -7, 8], [85, 3, -1.6, 0.3, "cheer", -7, 8]]],
  [86.1, [[0, -9.5, 0.1, "cheer", 9, 0.1], ...([[1, -8.2, 0.68], [2, -5.6, -0.68], [3, -3.0, 0.68], [4, -0.4, -0.68], [5, 2.2, 0.68], [6, 4.8, -0.68], [7, 7.2, 0.68]] as [number, number, number][]).map(([m, x, z]): Put => [m, x, z, "cheer", x + 0.8, -z * 2])], [[RUN, 0, -9.5, .1, "idle", 9, .1], [runs[2][1], 0, -9.5, .1, "cheer", 9, .1]]],
  [PULL, [[0, 8.8, 0.1, "cheer", 11, 6], [1, 7.6, 0.5, "cheer", 11, 6], [2, 6.8, -0.3, "cheer", 11, 6], [3, 9.9, -0.4, "cheer", 11, 6], [4, 5.4, 0.4, "cheer", 11, 6], [5, 3.0, 0, "cheer", 11, 6]]],
  [EMPTY, [[0, 13.1, 0.75, "idle", 15, 0]], [[96.3, 0, 14.05, 0.62, "idle", 15, 0.1], [SHOCK, 0, 14.05, 0.62, "duck", 12.5, 3]]],
  [AGAIN, [[0, -11.62, 0, "idle", 0, 0]], [[100.2, 0, -11.62, 0, "idle", 0, 0]]],
];

export function createJb(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#277fd3", low: "#bfe6ff", key: 3.1, keyColor: "#ffe8c2", keyAt: [-5, 9, 6], fill: 0.67, env: 0.32, view: { eye: [2, 2, 10], at: [0, 2, 0], fov: 39 } }), sun = s.root.children[0] as T.DirectionalLight, sky = s.root.children[3] as T.Mesh, mesh = s.mesh, group = (p: T.Object3D = s.root) => { const g = new T.Group(); p.add(g); return g; }; sky.scale.setScalar(1.7);
  const land0 = createAlam(s.root), K = parts(mesh, group), { wood, dark, pale, steel, wire } = K, rodOf = (r: number, m: T.Material, n: number) => { const q = new T.InstancedMesh(new T.CylinderGeometry(r, r, 1, 8), m, n); q.castShadow = true; q.frustumCulled = false; s.root.add(q); return q; };
  const M4 = new T.Matrix4(), O = new T.Object3D(), Y = V(0, 1, 0), ZERO = new T.Matrix4().makeScale(0, 0, 0), a3 = V(0, 0, 0), b3 = V(0, 0, 0), d3 = V(0, 0, 0), stretch = (q: T.InstancedMesh, i: number, on: boolean, k = 1) => { if (!on) { q.setMatrixAt(i, ZERO); return; } d3.copy(b3).sub(a3); const l = d3.length(); O.position.copy(a3).lerp(b3, 0.5); O.scale.set(k, l, k); O.quaternion.setFromUnitVectors(Y, d3.divideScalar(l || 1)); O.updateMatrix(); q.setMatrixAt(i, O.matrix); };
  const cableM = std("#212a3d", .32, { metalness:.52, clearcoat:.22 }), hemp = std("#c9a063", 0.95), thread = std("#ffffff", 0.7, { emissive: "#ffffff", emissiveIntensity: 0.35 }), line = (m: T.Material, r: number) => { const q = new Tube(m, r); q.mesh.userData.noLine = true; s.root.add(q.mesh); return q; };

  // the bridge
  const towers = [-1, 1].map((k) => { const q = K.tower(); q.g.position.set(k * TX, 0, 0); return q; }), anchors = [-1, 1].map((k) => { const q = K.anchor(); q.position.set(k * AX, 0, 0); if (k > 0) q.rotation.y = Math.PI; return q; }), road = K.road(N), cables = [-1, 1].map(() => line(cableM, 0.05)), backs = [0, 1, 2, 3].map(() => line(cableM, 0.05)), hangers = rodOf(0.014, cableM, 2 * 2 * N), bands = rodOf(1, pale, 2 * N);
  const pit = [-1, 1].map((k) => { const q = mesh(new T.PlaneGeometry(3.5, 4.2), std("#7a5434", 1), [k * AX, 0.03, 0]); q.rotation.x = -Math.PI / 2; return q; });
  const boards = new T.InstancedMesh(new T.BoxGeometry(0.25, 0.05, 2.1), wood, 36); boards.castShadow = boards.receiveShadow = true; boards.frustumCulled = false; s.root.add(boards);
  const stakes = [-1, 1].flatMap((k) => [-1, 1].map((z) => { const g = group(); g.position.set(k * 11.6, 0, z * CZ); mesh(new T.CylinderGeometry(0.09, 0.11, 0.9, 14), wood, [0, 0.4, 0], g); for (let i = 0; i < 5; i++) mesh(new T.TorusGeometry(0.105, 0.028, 8, 20), hemp, [0, 0.62 + i * 0.045, 0], g).rotation.x = Math.PI / 2; return g; }));
  // the first tries: a plank that is too long, a pole that is too short, a rope that falls, a drawing in the air
  const PL = 15, plankG = [0, 1].map(() => new T.BoxGeometry(PL / 2, 0.1, 0.52, 30, 1, 3)), rest = plankG.map((g) => Float32Array.from(g.attributes.position.array)), planks = plankG.map((g) => mesh(g, wood)), chips = Array.from({ length: 16 }, () => mesh(new T.BoxGeometry(0.05, 0.03, 0.22), wood));
  const deckG = group(); mesh(new T.BoxGeometry(3.2, 0.08, 1.2), wood, [-10.6, 0.04, 0], deckG); for (let i = 0; i < 7; i++) mesh(new T.BoxGeometry(0.02, 0.085, 1.21), dark, [-12 + i * 0.46, 0.041, 0], deckG); for (const z of [-0.5, 0.5]) { K.rod([-9.3, 0, z], [-11.0, -1.9, z], 0.05, wood, deckG); K.rod([-12.0, -0.02, z], [-9.0, -0.02, z], 0.05, wood, deckG); }
  const pole = group(); { const bamboo = std("#d8b25a", 0.55), ringM = std("#a98434", 0.6); for (let k = 0; k < 3; k++) { mesh(new T.CylinderGeometry(0.075 - 0.008 * k, 0.085 - 0.008 * k, 4.6, 14), bamboo, [0.06 * (k % 2), -9 + k * 3.7, 0.05 * (k % 2)], pole); for (let i = 0; i < 9; i++) mesh(new T.TorusGeometry(0.083 - 0.008 * k, 0.012, 6, 16), ringM, [0.06 * (k % 2), -11 + k * 3.7 + i * 0.5, 0.05 * (k % 2)], pole).rotation.x = Math.PI / 2; if (k) for (let i = 0; i < 6; i++) mesh(new T.TorusGeometry(0.14, 0.022, 6, 18), hemp, [0.03, -11.0 + k * 3.7 - 0.2 + i * 0.05, 0.02], pole).rotation.x = Math.PI / 2; } }
  const chalkM = new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.95, fog: false }), chalkY = (x: number) => 1.9 + 4.2 * (x / 10.5) ** 2, dash: [T.Mesh, number][] = []; { const add = (a: P3, b: P3, n: number, at: number, len: number, r = 0.035) => { for (let i = 0; i < n; i++) { const u = i / n, v = (i + 0.62) / n, q = K.rod(lerp3(a, b, u), lerp3(a, b, v), r, chalkM, s.root); q.castShadow = q.receiveShadow = false; dash.push([q, at + len * u]); } }; for (const z of [-0.8, 0.8]) { for (let i = 0; i < 28; i++) { const x0 = -10.5 + i * 0.75, x1 = x0 + 0.5, q = K.rod([x0, chalkY(x0), z], [x1, chalkY(x1), z], 0.045, chalkM, s.root); q.castShadow = q.receiveShadow = false; dash.push([q, CHALK + 0.045 * i]); } for (let i = -4; i < 5; i++) add([i * 2, chalkY(i * 2), z], [i * 2, 0.35, z], Math.ceil(chalkY(i * 2) * 2.2), CHALK + 0.75 + 0.05 * (i + 4), 0.35, 0.022); add([-9, 0.32, z], [9, 0.32, z], 26, CHALK + 0.2, 0.6); } for (let i = -9; i < 10; i++) add([i, 0.32, -0.8], [i, 0.32, 0.8], 2, CHALK + 0.4 + 0.02 * (i + 9), 0.1, 0.022); }
  const thrown = line(hemp, 0.028), string = line(thread, 0.012), rope = line(hemp, 0.034), first = line(cableM, 0.042), kite = K.kite(), knot = [hemp, steel].map((m) => mesh(new T.TorusKnotGeometry(0.06, 0.022, 40, 8), m));
  // the wire: a wheel, its rope, a footway of slats under the cable, a coil nobody can lift, the cut cable on trestles
  const spin = K.wheel(), tram = line(steel, 0.016), loops = [0, 1].map(() => line(wire, 0.012)), slats = new T.InstancedMesh(new T.BoxGeometry(0.3, 0.025, 0.5), wood, 70), hand = [0, 1].map(() => line(hemp, 0.012)); slats.castShadow = slats.receiveShadow = true; slats.frustumCulled = false; s.root.add(slats);
  const coil = group(); { for (let k = 0; k < 4; k++) for (const r of [0.52, 0.78]) { const q = mesh(new T.TorusGeometry(r, 0.125, 16, 64), cableM, [0, 0.13 + k * 0.235, 0], coil); q.rotation.x = Math.PI / 2; } for (let i = 0; i < 5; i++) { const g = group(coil), a = (i / 5) * TAU + 0.5; g.rotation.y = a; for (const x of [0.36, 0.95]) mesh(new T.BoxGeometry(0.03, 1.0, 0.09), std("#ffc91f", 0.5), [x, 0.48, 0], g); mesh(new T.BoxGeometry(0.62, 0.03, 0.09), std("#ffc91f", 0.5), [0.655, 0.99, 0], g); mesh(new T.BoxGeometry(0.1, 0.07, 0.11), steel, [0.9, 0.99, 0], g); } }
  const bench = group(); bench.position.set(-15.35, 0, 4.2); { const q = K.section(0.13, 1.9); q.position.set(0, 0.45, 0.12); bench.add(q); for (const z of [-0.15, -1.35]) { for (const x of [-1, 1]) { mesh(new T.BoxGeometry(0.05, 0.36, 0.06), wood, [x * 0.13, 0.15, z], bench).rotation.z = x * 0.3; } mesh(new T.BoxGeometry(0.34, 0.05, 0.09), wood, [0, 0.295, z], bench); mesh(new T.BoxGeometry(0.3, 0.03, 0.03), wood, [0, 0.12, z], bench); } const tag = mesh(new T.PlaneGeometry(0.3, 0.13), plate(["1 KABEL"], "#ffc91f", "#1d1b18", 0.3, 0.13), [0, 0.12, 0.0], bench); tag.position.z = -0.1; }

  // wind you can see, a helmet that rolls, splashes, dust
  const windM = new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false }), wind = Array.from({ length: 18 }, () => { const q = new Tube(windM, 0.012); q.mesh.castShadow = false; s.root.add(q.mesh); return q; });
  const hat = group(); { const y = std("#ffd21f", 0.3, { clearcoat: 1 }); mesh(new T.SphereGeometry(0.07, 26, 14, 0, TAU, 0, Math.PI / 2), y, [0, 0, 0], hat); mesh(new T.CylinderGeometry(0.083, 0.085, 0.01, 28), y, [0, 0, 0.004], hat); }
  const drops = Array.from({ length: 46 }, (_, i) => { const q = mesh(new T.SphereGeometry(0.05 + 0.07 * hash(i, 1, 44), 10, 8), std("#c9eef7", 0.08, { clearcoat: 1 })); q.castShadow = false; return q; }), ringM = new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false }), rings = [0, 1, 2].map(() => { const q = new T.Mesh(new T.RingGeometry(.965, 1, 60), ringM); q.rotation.x = -Math.PI / 2; s.root.add(q); return q; }), dust = Array.from({ length: 24 }, () => land0.sprite(0, "#e8d8bd")), hang = [0, 1].map(() => mesh(new T.CylinderGeometry(0.008, 0.008, 1, 6).translate(0, 0.5, 0), hemp)), steam = Array.from({ length: 12 }, () => land0.sprite(0));

  // across the gorge: the cart, who sells and who waits; what is left when it moved
  const cart = K.cart(), SHIRTS = ["#2f7fd0", "#c9456b", "#7a5bc0", "#3b9a6a", "#e08a2e", "#d9d2c0", "#8c4a34"], folk = Array.from({ length: 8 }, (_, i) => { const g = group(); return { g, play: builder(KIND, i % 5 === 4 ? i + 1 : i, g, SHIRTS[i % 7]) }; }); cart.g.scale.setScalar(1.35);
  const gone = group(); gone.position.set(14.9, 0.02, 0); { const mud = std("#6e4a2c", 1); for (const z of [-0.5, 0.5]) { const q = mesh(new T.PlaneGeometry(4.2, 0.06), mud, [1.6, 0.02, z], gone); q.rotation.x = -Math.PI / 2; } const b = cart.bowl([0.1, 0.0, 0.35], gone); b.scale.setScalar(1.35); const st = cart.bowl([-0.25, 0.0, -0.55], gone); st.scale.setScalar(1.35); st.rotation.z = 0.0; mesh(new T.BoxGeometry(0.05, 0.75, 0.05), wood, [0.35, 0.37, -0.35], gone); const sign = mesh(new T.BoxGeometry(0.03, 0.34, 0.86), wood, [0.31, 0.66, -0.35], gone); void sign; const p = mesh(new T.PlaneGeometry(0.82, 0.3), plate(["PINDAH", "KE SEBERANG"], "#fff4d6", "#c8322b", 0.82, 0.3), [0.293, 0.66, -0.35], gone); p.rotation.y = -Math.PI / 2; }
  // Niagara, 1848: a boy, two who watch, his own kite
  const boys = [0, 1, 2].map((i) => { const g = group(), play = builder(KIND, i, g, ["#8a5a34", "#5b6470", "#3f5a48"][i]); return { g, play }; }), kite2 = K.kite(), string2 = line(thread, 0.012), tail = line(thread, 0.008), tail2 = line(thread, 0.008); boys[0].g.scale.setScalar(0.85);

  // the men
  const figs = Array.from({ length: MEN }, () => group()), play = figs.map((g, i) => builder(KIND, i === 0 ? 4 : i === 4 ? 9 + 1 : i, g)), tracks: Key[][] = figs.map(() => []), away: P3 = [0, -60, 0];
  GO.forEach(([c, puts, moves], n) => { const to = (p: Put): [P3, number, Act] => [[p[1], p[6] ?? 0, p[2]], Math.atan2(p[4] - p[1], p[5] - p[2]), p[3]]; figs.forEach((_, m) => { const tr = tracks[m], last = tr[tr.length - 1]; if (n) tr.push([c - 0.001, ...(last.slice(1, 4) as [P3, number, Act])]); const p = puts.find((q) => q[0] === m); tr.push(p ? [c, ...to(p)] : [c, away, 0, "idle"]); moves?.filter((q) => q[1] === m).forEach((q) => tr.push([q[0], ...to(q.slice(1) as unknown as Put), q[8]])); }); }); tracks.forEach((tr) => tr.push([TOTAL, ...(tr[tr.length - 1].slice(1, 4) as [P3, number, Act])]));
  const roll = new T.Quaternion(), Z1 = V(0, 0, 1);
  const grip = new T.Vector3(), otherGrip = new T.Vector3();
  const handle = line(steel, .014);

  // Only structural edges need ink. Preserve the smooth toy faces and hands.
  [...figs, ...folk.map(f=>f.g), ...boys.map(b=>b.g), ...drops, ...steam].forEach(q=>q.traverse(o=>o.userData.noLine=true));
  s.root.traverse(obj=>{
    const mesh=obj as T.Mesh;
    if (!mesh.isMesh) return;
    if (mesh.geometry.type==="TubeGeometry" || mesh.geometry.type==="TorusGeometry" || mesh.geometry.type==="CylinderGeometry" && mesh.geometry instanceof T.CylinderGeometry && mesh.geometry.parameters.radiusTop < .03) mesh.userData.noLine=true;
  });
  const hide = [windM, ringM].length ? [...wind.map((q) => q.mesh), ...rings, ...dust, ...steam, ...dash.map((q) => q[0]), ...land0.soft] : [], w = s.world(hide); w.fog = new T.FogExp2("#91bafa", 0.0085); w.focus = (t, cam) => { const v = shotAt(t); return v.i === 0 || v.i === SHOTS.length - 1 ? mix(9, 24, 0.35) : cam.position.distanceTo(V(...v.at)); };
  w.update = (t, cam) => {
    const v = shotAt(t), i0 = v.i, again = t >= AGAIN, built = t >= TOWER - 0.2 && !again; cam.far = 240; cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); (w.fog as T.FogExp2).density = i0 === 26 ? 0.0058 : 0.014;
    const f = i0 === 0 || i0 === SHOTS.length - 1 ? [-10, 0, 0] : i0 === 26 ? [0, 0, 0] : v.at; sun.target.position.set(f[0], f[1], f[2]); sun.position.set(f[0] - 16, f[1] + 27, f[2] + 17); sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -v.r, right: v.r, top: v.r, bottom: -v.r, near: 1, far: 75 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = 0.012 + 0.002 * v.r;
    land0.update(t, t > PULL && !again ? 1 - 0.8 * seg(t, 90.5, 93.5) : 1);

    // the bridge: towers, cables, road
    const L = leanOf(t), y0 = topOf(t), r = thick(t);
    towers.forEach((q, k) => { q.g.visible = built; q.g.rotation.z = (k ? 1 : -1) * L; q.foot.visible = built; q.floors.forEach((fl, i) => { const at = TOWER + i * FLOOR + k * 0.05, u = clamp(land(t, at, 0.2)); fl.visible = t > at - 0.2; fl.position.y = fl.userData.y + 5 * (1 - u); }); q.cap.visible = t > TOWER + STOREYS * FLOOR - 0.2; q.cap.position.y = STOREY * STOREYS; });
    const on = t >= NIAGARA[1] && !again, X = built ? TX - 9 * Math.sin(L) : 11.6, C = (x: number) => mix(midOf(t), y0, Math.min(1, Math.abs(x) / X) ** 2);
    cables.forEach((q, k) => { q.mesh.visible = on; if (!on) return; q.radius = r; q.set(Array.from({ length: 33 }, (_, i) => { const x = mix(-X, X, i / 32); return V(x, C(x), (k ? 1 : -1) * CZ); })); });
    stakes.forEach((q) => (q.visible = on && t < TOWER + 0.1));
    backs.forEach((q, i) => { const k = i < 2 ? -1 : 1, z = i % 2 ? CZ : -CZ, u = smooth(seg(t, BACK, 50.0)); q.mesh.visible = on && u > 0.02; if (!q.mesh.visible) return; q.radius = r; const slack = t < BLOCK ? 1.3 : 0.12 + ring(t, BLOCK + 0.1, 0.25); q.set(Array.from({ length: 15 }, (_, j) => { const e = (j / 14) * u; return V(k * mix(X, 19.0, e), mix(y0, t < BLOCK - 0.1 ? 0.5 : 1.62, e) - slack * 4 * e * (1 - e) * 0.5, z); })); });
    anchors.forEach((q) => { q.visible = t > 50.6 && !again; q.position.y = 9 * (1 - seg(t, 50.72, BLOCK) ** 2) - 0.12 + ring(t, BLOCK, 0.04); }); pit.forEach((q) => (q.visible = t > 47 && !again));
    for (let i = 0; i < N; i++) { const x = i - (N - 1) / 2, at = lands(x), u = t > at - 0.3 && !again ? clamp(land(t, at, 0.3)) : 0, broke = t > BREAK && t < TACOMA[1] && Math.abs(x) < 3.6 ? Math.max(0, t - BREAK - Math.abs(x + 0.4) * 0.07) : 0; let m: T.Matrix4 | null = null; if (u > 0) { const e = 0.05; O.position.set(x, roadY(t, x) + 2.6 * (1 - u) - 6.5 * broke * broke, 0); O.scale.set(1, 1, 1); O.rotation.set(twist(t, x) + broke * 1.7 * (i % 2 ? 1 : -0.6), 0, Math.atan2(roadY(t, x + e) - roadY(t, x - e), 2 * e) + broke * (x > 0 ? 1.1 : -0.9)); O.updateMatrix(); m = M4.copy(O.matrix); }
      const off = OFF + (x + 11) * 0.045, fall = t < TACOMA[1] ? 0 : Math.max(0, t - off), sideA = m && fall < 1.1 ? (fall > 0 ? new T.Matrix4().makeTranslation(0, -5 * fall * fall, 0).multiply(m) : m) : null, tb = TRUSS - 0.18 + (x + 11) * 0.05, ub = t > tb - 0.16 ? clamp(land(t, tb, 0.16)) : 0, sideB = m && ub > 0 ? m.clone().multiply(new T.Matrix4().makeTranslation(0, -1.6 * (1 - ub), 0)) : null; road.set(i, m, t < TRUSS + 1.5 ? sideA : null, sideB);
      for (let k = 0; k < 2; k++) { const z = k ? 1 : -1, wood0 = on && t < at && Math.abs(x) <= 5 && i % 2 === 1, has = (m && u > 0.9 && Math.abs(x) < 10.6 && broke < 0.05) || wood0; for (const j of [0, 1]) { const xj = x + (j ? 0.25 : -0.25), id = (i * 2 + k) * 2 + j, y = wood0 ? roadY(t, x) : roadY(t, xj, z * HALF); a3.set(wood0 ? x : xj, C(wood0 ? x : xj), z * CZ); b3.set(wood0 ? x : xj, y, z * (HALF + (wood0 ? 0 : 0.05))); stretch(hangers, id, !!has && (!wood0 || j === 0), 1 + (r - 0.05) * 3); } { const dx = 0.08; a3.set(x - dx, C(x - dx), z * CZ); b3.set(x + dx, C(x + dx), z * CZ); stretch(bands, i * 2 + k, !!m && Math.abs(x) < 10.6, r * 1.22); } } }
    road.done(); hangers.instanceMatrix.needsUpdate = bands.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 36; i++) { const x = -5.0 + i * (10 / 35), up = on && t < lands(x) - 0.05; O.position.set(x, roadY(t, x), 0); O.rotation.set(0, 0.02 * (hash(i, 1, 3) - 0.5), Math.atan2(roadY(t, x + 0.1) - roadY(t, x - 0.1), 0.2)); O.scale.setScalar(up ? 1 : 0.0001); O.updateMatrix(); boards.setMatrixAt(i, O.matrix); } boards.instanceMatrix.needsUpdate = true;

    // The broken end straightens during the fall. Rotate about its centre and solve
    // for the lowest corner at contact, then let the wet end float back up.
    const fall = plankFall(t, WATER);
    // tries
    { const push = smooth(seg(t, PLANK - 1.0, 8.25)), tip = mix(-9.2, 3.4, push), vis = t > 5.9 && t < 12.35, droop = 0.0075 + 0.012 * seg(t, 7.4, SNAP), dt = Math.max(0, t - SNAP); planks.forEach((q, h) => { q.visible = vis; if (!vis) return; const p = plankG[h].attributes.position, src = rest[h], c = tip - PL + PL / 4 + (h * PL) / 2, edge = -11.0; for (let i = 0; i < p.count; i++) { const x = src[i * 3] + c, o = Math.max(0, x - edge), jag = dt > 0 && Math.abs(src[i * 3] - (h ? -1 : 1) * PL / 4) < 0.01 ? 0.45 * (hash(Math.round(src[i * 3 + 2] * 50), h, 4) - 0.5) : 0; p.setXYZ(i, src[i * 3] + jag, src[i * 3 + 1] + 0.08 - droop * o * o * (h ? fall.bend : dt > 0 ? Math.exp(-3 * dt) * Math.cos(18 * dt) : 1), src[i * 3 + 2]); } p.needsUpdate = true; plankG[h].computeVertexNormals(); q.position.set(c, 0, 0); q.rotation.set(0, 0, 0); if (h && dt > 0) {
        q.position.set(c + fall.dx, fall.y, fall.drift);
        q.rotation.set(0, .12 * fall.drift, fall.angle);
      } });
      chips.forEach((q, i) => { const u = t - SNAP; q.visible = u > 0 && u < 1.8; q.position.set(tip - PL / 2 + (hash(i, 1, 5) - 0.5) * 2.4 * u, -0.3 + 2.6 * hash(i, 2, 5) * u - 4.9 * u * u * 0.8, (hash(i, 3, 5) - 0.5) * 2 * u); q.rotation.set(9 * u + i, 5 * u, 7 * u); }); }
    deckG.visible = t > 12.35 && t < 15.95; pole.visible = deckG.visible; pole.position.set(-8.92, key(t, [[12.4, 7.2], [POLE, 6.4], [13.6, 2.6], [14.2, 0.2], [GONE, -9.6]]), 0); pole.rotation.z = 0.02 * Math.sin(t * 5);
    dash.forEach(([q, at]) => { q.visible = t > at && t < 20.25; }); chalkM.opacity = 0.95 * (1 - 0.25 * (0.5 + 0.5 * Math.sin(t * 9)) * seg(t, 18.8, 19.2));
    { const u = seg(t, THROW, THROW + 0.75), d = Math.max(0, t - THROW - 0.6); thrown.mesh.visible = t > 20.2 && t < 23; if (thrown.mesh.visible) thrown.set(Array.from({ length: 15 }, (_, i) => { const e = i / 14, far = 3.6 * smooth(u); if (t < THROW) return V(-11.25 + 0.11 * Math.cos(e * 19), 0.52, 0.12 * Math.sin(e * 19)); return V(-11.2 + far * e * (1 - 0.8 * smooth(d * 1.1)), 0.45 + 1.7 * Math.sin(Math.PI * Math.min(1, e * 0.8)) * u * (1 - smooth(d * 1.6)) - 3.4 * e * smooth(d * 1.4), 0.05 * Math.sin(e * 9 + t * 6)); })); }
    { const old = t >= NIAGARA[0] && t < NIAGARA[1], p: P3 = [-9.3 + 0.35 * Math.sin(t * 0.9), 3.1 + 0.22 * Math.sin(t * 1.7), -4.4]; kite2.g.visible = string2.mesh.visible = tail2.mesh.visible = old; if (old) { kite2.g.position.set(...p); kite2.g.scale.setScalar(1.5); kite2.g.rotation.set(-0.25, -0.5, 0.15 * Math.sin(t * 2.3)); const tp = Array.from({ length: 7 }, (_, i) => V(p[0] - 0.12 * i, p[1] - 1.05 - 0.16 * i, p[2] + 0.12 * Math.sin(t * 6 - i))); tail2.set(tp); kite2.bows.forEach((b, i) => b.position.copy(kite2.g.worldToLocal(tp[i].clone()))); string2.set(Array.from({ length: 13 }, (_, i) => { const e = i / 12; return V(mix(-11.75, p[0], e), mix(0.55, p[1], e) - 0.35 * Math.sin(Math.PI * e), mix(0.35, p[2], e)); })); }
      boys.forEach(({ g, play: go }, i) => { g.visible = old; if (old) go(t, [[0, [[-11.85, 0, 0.45], [-12.75, 0, -0.5], [-12.3, 0, 1.35]][i] as P3, [2.65, 2.3, 2.7][i], (["hold", "cheer", "idle"] as Act[])[i]]]); }); }

    // wire
    { const go = t >= 61.5 && t < 65.1, x = wheelX(t), cy = C(x); spin.g.visible = go; spin.g.position.set(x, cy + 0.12, CZ + 0.24); spin.w.rotation.z = -x / 0.32; spin.g.rotation.z = 0.05 * Math.sin(t * 7); tram.mesh.visible = go; if (go) { tram.set(Array.from({ length: 25 }, (_, i) => { const q = mix(-12.2, 12.2, i / 24); return V(q, C(q) + 0.8, CZ + 0.24); })); loops.forEach((q, k) => q.set(Array.from({ length: 17 }, (_, i) => { const e = mix(-12.1, x, i / 16); return V(e, C(e) + (k ? 0.44 : -0.2) + 0.03 * Math.sin(e * 3 + t * 9), CZ + 0.24); }))); } loops.forEach((q) => (q.mesh.visible = go)); slats.visible = go; hand.forEach((q, k) => { q.mesh.visible = go; if (go) q.set(Array.from({ length: 21 }, (_, i) => { const e = mix(-11.8, 11.8, i / 20); return V(e, C(e) - 0.12, CZ + (k ? 0.27 : -0.27)); })); }); if (go) { for (let i = 0; i < 70; i++) { const e = -11.7 + i * 0.339; O.position.set(e, C(e) - 0.5, CZ); O.rotation.set(0, 0, Math.atan2(C(e + 0.1) - C(e - 0.1), 0.2)); O.scale.setScalar(1); O.updateMatrix(); slats.setMatrixAt(i, O.matrix); } slats.instanceMatrix.needsUpdate = true; } }
    { const up = smooth(seg(t, 58.4, 59.8)) * (1 - seg(t, 60.14, 60.3) ** 2); coil.visible = t > 53 && t < 65.1; coil.position.set(-15.4, 0.13 * up + 0.012 * up * Math.sin(t * 40), 2.6); coil.rotation.z = 0.05 * up * Math.sin(t * 11); coil.scale.y = 1 + ring(t, 60.3, -0.06); } bench.visible = t >= 65.1 && t < 70.2;

    // air and water
    { const p = windAt(t) * (t < QUEUE[1][0] ? 1 : 0), dev = 1 - smooth(seg(t, TRUSS, CALM)), old = t >= TACOMA[0] && t < TACOMA[1]; windM.opacity = 0.55 * p * (old ? 0.6 : 1); wind.forEach((q, i) => { q.mesh.visible = p > 0.02 && t < 86.1; if (!q.mesh.visible) return; const x = v.at[0] + (hash(i, 1, 8) - 0.5) * 9, y1 = i % 3 ? -0.65 + 0.7 * hash(i, 2, 8) : 0.3 + 1.6 * hash(i, 2, 8), z0 = -6 + ((t * 5.5 + 13 * hash(i, 3, 8)) % 13), up = i % 2 ? 1 : -1, len = 2.2 + hash(i, 4, 8); q.set(Array.from({ length: 12 }, (_, j) => { const z = z0 - (j / 11) * len; return V(x, y1 + 0.05 * Math.sin(z * 3 + i) + (i % 3 ? dev * up * (0.42 * Math.exp(-(((z + 0.2) / 1.6) ** 2)) + (z > 0.8 ? 0.12 * Math.sin(z * 2.5 + t * 6) * Math.min(1, z - 0.8) : 0)) : 0), z); })); }); }
    { const u = seg(t, 70.75, 72.3), x = -4.9 - 1.1 * u; hat.visible = t > 70.2 && t < 72.35; hat.position.set(x, roadY(t, x) + 0.115, 0.95 - 0.35 * u); hat.rotation.set(1.35, 0, 7 * u * (2 - u)); }
    { const hits: [number, number, number][] = [[HITS, 3.4 - PL / 4 + fall.hitX, 1.6], [GONE - 0.35, -8.92, 0.8], [SPLASH, 0, 1.25]], h = hits.findIndex(([a]) => t >= a && t < a + 1.6); drops.forEach((q, i) => { if (h < 0) { q.visible = false; return; } const [a, x, k] = hits[h], u = t - a, an = i * 2.4, sp = (0.6 + hash(i, 2, 45)) * k; q.visible = u < 1.4; q.scale.setScalar(h === 2 ? .24 : .68); q.position.set(x + (h === 2 ? (hash(i, 5, 45) - .5) * 3.4 : 0) + Math.cos(an) * sp * u, WATER + (h === 2 ? .9 + 1.45 * hash(i, 3, 45) : 2.2 + 3.2 * hash(i, 3, 45)) * Math.sqrt(k) * u - 5.2 * u * u, Math.sin(an) * sp * u + (h === 2 ? 1.06 : 0)); if (q.position.y < WATER) q.visible = false; }); rings.forEach((q, i) => { if (h < 0) { q.visible = false; return; } const u = t - hits[h][0] - i * 0.25; q.visible = u >= 0; q.position.set(hits[h][1], WATER + 0.05, 0); q.scale.setScalar(Math.max(0.01, (h === 2 ? 1.1 : 0.1) + 2.6 * u)); }); ringM.opacity = h < 0 ? 0 : 0.55 * (1 - seg(t, hits[h][0], hits[h][0] + 1.6)); }
    { const hits: [number, P3, number][] = [...Array.from({ length: 3 }, (_, k): [number, P3, number] => [TOWER + k * 0.01, [-TX, 0.2, 0], 1.6]), [BLOCK, [-AX, 0.1, 0], 2.8], [60.3, [-15.4, 0.05, 2.6], 1.3]], h = hits.filter(([a]) => t >= a && t < a + 1.5).pop(); dust.forEach((q, i) => { q.visible = !!h; if (!h) return; const u = (t - h[0]) / 1.5, a = i * 2.4; q.position.set(h[1][0] + Math.cos(a) * h[2] * (0.6 + 0.8 * u), h[1][1] + 0.25 + 0.5 * u * hash(i, 1, 46), h[1][2] + Math.sin(a) * h[2] * (0.6 + 0.8 * u)); q.scale.setScalar((0.5 + 1.1 * u) * h[2] * 0.5); q.material.opacity = 0.5 * (1 - u) ** 1.5; }); }

    // the cart
    const cx = t < 38.8 || again ? 12.9 : 15.6, here = t < EMPTY || again; cart.g.visible = here; cart.g.position.set(cx, PAVING, 0); gone.visible = !here; steam.forEach((q, i) => { const u = ((t / TOTAL) * 60 + i / 12) % 1; q.visible = here; q.position.set(cx + 0.1 + 0.12 * Math.sin(u * 5 + i), 0.95 + 1.0 * u, 0.32 + 0.1 * Math.cos(u * 4 + i)); q.scale.setScalar(0.25 + 0.55 * u); q.material.opacity = 0.55 * Math.sin(Math.PI * u) ** 0.8; });
    const { customers: wait, bowls } = cartState(t);
    cart.stack.forEach((b, i) => b.visible = i < bowls);
    folk.forEach(({ g, play: go }, i) => { g.visible = here && i <= wait; if (!g.visible) return; const p: P3 = i === 0 ? [cx + 0.52, 0, 0.1] : [cx - .55 - (i - 1) * .265, PAVING, .62 + .04 * (i % 2)]; go(t, [[0, p, i === 0 ? -Math.PI / 2 : i === 1 ? 2.3 : Math.PI / 2 + .15 * (i % 3 - 1), i === 0 ? "up" : i % 3 === 2 ? "idle" : "hold"]]); });

    hang.forEach((q, i) => { q.visible = t >= TACOMA[1] && t < 83.1; });
    // the men
    const p1 = kiteAt(t), running = runAt(t);
    figs.forEach((g, m) => {
      const onKite = m === 1 && t >= 23 && t < NIAGARA[0];
      const run = m === 0 && i0 === 25;
      const seat = m === 0 && i0 === 21 ? smooth(seg(t, TWIST + .36, TWIST + .63))
        : m === 2 && (i0 === 11 || i0 === 12) ? smooth(seg(t, SPLASH - .14, SPLASH + .12))
        : m === 2 && i0 === 17 ? smooth(seg(t, 60.4, 60.6)) : undefined;
      const hands = play[m](t, tracks[m], {
        seat,
        step: run && running.running ? running.step : undefined,
        surprise: m === 0 && t >= SHOCK - .1 && t < AGAIN ? smooth(seg(t, SHOCK - .05, SHOCK + .08)) : undefined,
        lowerArms: onKite ? smooth(seg(t, LANDED, ROPE + .13)) * (1 - smooth(seg(t, RELEASE, RELEASE + .16))) : undefined,
      });
      if (run) {
        g.position.x = running.x;
        if (running.running) g.rotation.set(0, Math.PI / 2, 0);
      }
      if (seat !== undefined && i0 === 17) g.position.y -= seatDrop(seat);
      g.visible = g.position.y > -30;
      if (!g.visible) return;
      const px = g.position.x, pz = g.position.z, hop = g.position.y;
      if (hop > 8) { const cap = towers[0].cap; if (t < 61) { roll.setFromAxisAngle(Z1, -L); d3.set(px, STOREY * STOREYS + 0.03, pz).applyQuaternion(roll); g.position.set(-TX + d3.x, d3.y, pz); g.quaternion.premultiply(roll); void cap; } else if (m === 1) { g.position.set(spin.g.position.x, spin.g.position.y + 0.565, CZ + 0.24); } else g.position.set(px, C(px) - 0.485, CZ + pz); return; }      // on the tower, on the wheel, on the footway
      if (hop > 4) { g.position.set(px, roadY(t, px, HALF) - 0.55 + 0.03 * Math.sin(t * 3 + m), 1.42); const q = hang[m - 1]; q.position.set(px + 0.09, g.position.y + 0.3, 1.36); q.scale.y = roadY(t, px, HALF) + 0.36 - q.position.y; return; }                                                   // hanging at the side of the road
      if (onKite && hands) {
        if (t < LANDED) {
          const lift = smooth(seg(t, KITE, KITE + .5));
          g.position.set(...lerp3([-11.3, PAVING, .35], [p1[0] - .72, Math.max(PAVING, p1[1] - 2), p1[2]], lift));
          g.rotation.z = .3 * Math.sin(t * 5) * lift * (1 - smooth(seg(t, LANDED - .25, LANDED)));
        } else {
          g.position.y += PAVING;
          g.rotation.z = -.13 * Math.sin(Math.PI * seg(t, LANDED, ROPE + .1));
        }
        hands[0].getWorldPosition(grip);
        hands[1].getWorldPosition(otherGrip);
        return;
      }
      if (Math.abs(px) < EDGE && t > NIAGARA[1]) {
        // Follow the rigid road segment beneath the hips, including its slope and roll.
        const slab = Math.round(px), tilt = twist(t, slab);
        const slope = Math.atan2(roadY(t, slab + .05) - roadY(t, slab - .05), .1);
        const lift = (t < ROAD ? .025 : .035) + hop - seatDrop(seat ?? 0);
        roll.setFromEuler(O.rotation.set(tilt, 0, slope));
        g.position.set(px - slab, lift, pz).applyQuaternion(roll).add(d3.set(slab, roadY(t, slab), 0));
        g.quaternion.premultiply(roll);
      }
    });

    // One crossbar joins both claws. The thread, rope and cable share its centre.
    const kv = t >= 23 && t < NIAGARA[0];
    kite.g.visible = kv;
    tail.mesh.visible = kv && t < ROPE;
    handle.mesh.visible = kv && t < RELEASE;
    string.mesh.visible = rope.mesh.visible = first.mesh.visible = false;
    knot.forEach(q => q.visible = false);
    if (kv) {
      kite.g.position.set(...p1);
      kite.g.scale.setScalar(1.15);
      const turn = smooth(seg(t, LANDED, LANDED + .55));
      kite.g.rotation.set(-.35, .9 + .15 * Math.sin(t * 3), mix(.22 * Math.sin(t * 4) - .2, 1.2, turn));
      const end = grip.clone().lerp(otherGrip, .5);
      if (handle.mesh.visible) handle.set([grip, end.clone(), otherGrip]);
      if (tail.mesh.visible) {
        const start = kite.g.localToWorld(V(0, -.7, 0));
        const tp = Array.from({ length: 7 }, (_, i) => {
          const p = start.clone().lerp(end, i / 6);
          p.z += .09 * Math.sin(t * 8 - i) * Math.sin(Math.PI * i / 6);
          return p;
        });
        tail.set(tp);
        kite.bows.forEach((b, i) => b.position.copy(kite.g.worldToLocal(tp[i].clone())));
      }
      kite.bows.forEach(b => b.visible = tail.mesh.visible);
      if (t >= RELEASE) {
        const fall = seg(t, RELEASE, RELEASE + .23);
        end.set(BANK - .16, mix(.33, PAVING + .043, fall * fall), .1);
      }
      const sr = smooth(seg(t, ROPE, ROPE + PULL_TIME)), sc = smooth(seg(t, CABLE, CABLE + PULL_TIME));
      const sag = mix(.96, .34, seg(t, LANDED, RELEASE)) * smooth(seg(t, KITE + .38, 25.28));
      const point = (u: number) => V(mix(-11.36, end.x, u), mix(.44, end.y, u) - 4 * sag * u * (1 - u), mix(.05, end.z, u));
      const span = (q: Tube, a: number, b: number) => {
        q.mesh.visible = b - a > .0001;
        if (q.mesh.visible) q.set(Array.from({ length: 25 }, (_, i) => point(mix(a, b, i / 24))));
      };
      span(string, sr, 1); span(rope, sc, sr); span(first, 0, sc);
      knot.forEach((q, i) => {
        const u = i ? sc : sr;
        q.visible = u > 0 && u < 1;
        q.position.copy(point(u)); q.rotation.x = t * 2;
      });
    }
  };
  return w;
}
