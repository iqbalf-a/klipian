/* The clock of "jembatan" (TREATMENT.md): every hit lies on a word of the voice (words.json). Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

export const TOTAL = 101, PLANK = 7.2, SNAP = 8.47, HITS = 10.7, POLE = 12.8, GONE = 14.9, CHALK = 17.2, THROW = 21.3, KITE = 24.1, LANDED = 25.9, ROPE = 26, CABLE = 27.3, NIAGARA = [28.68, 33.5],
  SAG = 34.7, SPLASH = 36 + 28 / 30, TOWER = 39.9, FLOOR = 0.24, LIFTED = 42.5, LEAN = 45.25, BACK = 48.86, BLOCK = 51.36, ROAD = 53.6, HEAVY = 55.65, DRUM = 58.3, SPIN = 61.9, WIRES = [67.6, 69.3],
  WIND = 72.5, TWIST = 74.0, TACOMA = [75.6, 79.75], BREAK = 78.34, OFF = 81.0, TRUSS = 82.0, CALM = 83.25, RUN = 86.4, PULL = 89.4, NAME = 93.6, EMPTY = 95.4, AGAIN = 97.65;
export const TAGS: Tag[] = [[0, "CUMA MAU BAKSO"], [PLANK, "+ PAPAN", true], [SNAP, "PATAH!"], [13.8, "KEDALEMAN!"], [18.6, "+ KABEL", true], [21.5, "NGGAK SAMPAI!"], [24.6, "+ LAYANGAN", true], [35.16, "MELOROT!"], [40.25, "+ DUA MENARA", true], [LEAN + 0.1, "MENARANYA MIRING!"], [BLOCK, "+ BALOK BETON", true], [HEAVY, "KEBERATAN!"], [62.62, "+ DIRAJUT", true], [TWIST, "MELIUK!"], [TRUSS, "+ RANGKA SEGITIGA", true], [NAME, "JADI JEMBATAN GANTUNG", true], [95.75, "TAPI..."], [99.7, "CUMA MAU BAKSO"]];
/** the strength of the wind, 0 to 1, and of the twist in the road */
export const windAt = (t: number) => Math.min(1, Math.max(0, (t - WIND) * 2)) * (t > 86.1 ? 0 : 1);

// Hands release only after the last knot has arrived. The extra views use gaps in the narration.
export const PULL_TIME = 0.7, RELEASE = CABLE + PULL_TIME + 0.1, SHOCK = 97;
export const QUEUE = [[43, 44.2], [84.8, 86.1]];
export function cartState(t: number) {
  const served = t >= AGAIN ? 0 : [PLANK, NIAGARA[1], ROAD, WIND, CALM].filter(at => t >= at).length;
  return { customers: 2 + served, bowls: 6 - served };
}

// Five, six and four planted steps. Cut along the road on "akhirnya" and "nyampe".
export const runs: [from: number, to: number, startX: number, steps: number][] = [[RUN, 87.2, -9.5, 5], [87.2, 88.2, -0.95, 6], [88.2, 88.9, 7.84, 4]];
// Ease over one step at takeoff and at the stop. Intermediate cuts keep their pace.
const stepsAt = (u: number, a: number, n: number) => {
  const d = n * Math.min(1, Math.max(0, u));
  if (a === RUN && d < 1) return d * d * (2 - d);
  if (a === runs[2][0] && n - d < 1) return n - (n - d) ** 2 * (2 - (n - d));
  return d;
};
export const runAt = (t: number) => {
  const [a, b, start, n] = runs[t < runs[1][0] ? 0 : t < runs[2][0] ? 1 : 2];
  const step = stepsAt((t - a) / (b - a), a, n);
  return { x: start + step * .24, step, segment: a, running: t >= RUN && t < runs[2][1] };
};

// Sound starts on the first sampled frame in stance, including the eased steps.
export const footfalls = runs.flatMap(([a, b, , n]) => Array.from({ length: n }, (_, i) => {
  for (let f = Math.round(a * 30); f < Math.round(b * 30); f++) {
    if (runAt(f / 30).step >= i + .16) return f / 30;
  }
  throw new Error("Run too short for the scheduled footsteps");
}));
