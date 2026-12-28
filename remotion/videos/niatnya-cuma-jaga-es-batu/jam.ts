/* The clock of "es batu" (TREATMENT.md): every hit lies on a word of the voice (words.json). Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

export const TOTAL = 74, DROP = 0.4, SUN = 6.52, ROOF = 9.9, WIND = 11.16, WALLS = [14.22, 14.65, 15.16], HOT = 16.96, FOAM = 19.74, MACRO = [21.2, 25.2], COLD = 27.68, DOOR = 30.9, DRIP = 36.5, PIPE = 44.0, BOIL = 46.4, EMPTY = 51.2, PUMP = 53.8, PRESS = 54.9, LIQUID = 59.3, STOP = 61.1, PAINT = [63.2, 67.0], KULKAS = 67.78, CREAK = 69.0, WOI = 70.58, FALL = 72.15;
export const TAGS: Tag[] = [[0, "JAGA ES INI"], [SUN, "KEPANASAN!"], [ROOF - 0.14, "+ ATAP", true], [WIND, "ANGIN PANAS!"], [WALLS[0], "+ DINDING SENG", true], [HOT - 0.1, "SENGNYA PANAS!"], [FOAM, "+ BUSA", true], [COLD, "DINGINNYA KABUR!"], [DOOR - 0.4, "+ PINTU", true], [34.36, "MASIH NETES!"], [PIPE, "+ PIPA", true], [EMPTY - 0.4, "CAIRANNYA HABIS!"], [PUMP - 0.28, "+ POMPA", true], [STOP, "BERHENTI NETES", true], [KULKAS - 0.1, "JADI KULKAS", true], [68.94, "TAPI..."], [WOI, "PINTUNYA!"], [73.2, "JAGA ES INI"]];

// One timeline for the visible bead, contact ring and plop. The last slow drip
// lands as we return to the ice and the next one waits for the door to open.
export const RESULT = 60.76;
const series = (start: number, count: number, gap: number) =>
  Array.from({length: count}, (_, i) => start + i * gap);
export const impacts = [
  ...series(SUN + .56, 57, .42),
  31.6, 32.65, 34, 34.85, 35.65, DRIP, 38.2, 39.9, 41.5,
  ...series(43, 10, 1.74), RESULT + .05,
  ...series(CREAK + .91, 10, .17),
].map(t => Math.round(t * 30) / 30);
export const pumpStroke = (t: number) => {
  const elapsed = Math.max(0, t - PRESS + .5 / 1.9);
  return .5 + .5 * Math.cos(2 * Math.PI * 1.9 * elapsed);
};

export function iceHeight(t: number) {
  const u = t >= FALL ? t - TOTAL : t;
  return u < 0 ? 9 * (DROP ** 2 + u ** 2) : 9 * Math.max(0, DROP ** 2 - u ** 2);
}
