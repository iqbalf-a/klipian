/* The clock of "jembatan" (TREATMENT.md): every hit lies on a word of the voice (words.json). Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

export const TOTAL = 101, PLANK = 7.2, SNAP = 8.47, HITS = 10.7, POLE = 12.8, GONE = 14.9, CHALK = 17.2, THROW = 21.3, KITE = 24.1, LANDED = 26.5, ROPE = 26.9, CABLE = 27.7, NIAGARA = [28.68, 33.5],
  SAG = 34.7, SPLASH = 36.95, TOWER = 39.9, FLOOR = 0.24, LIFTED = 42.5, LEAN = 45.25, BACK = 48.86, BLOCK = 51.36, ROAD = 53.6, HEAVY = 55.65, DRUM = 58.3, SPIN = 61.9, WIRES = [67.6, 69.3],
  WIND = 72.5, TWIST = 74.0, TACOMA = [75.6, 79.75], BREAK = 78.34, OFF = 81.0, TRUSS = 82.0, CALM = 83.25, RUN = 86.7, PULL = 89.4, NAME = 93.6, EMPTY = 95.4, AGAIN = 97.65;
export const TAGS: Tag[] = [[0, "CUMA MAU BAKSO"], [PLANK, "+ PAPAN", true], [SNAP, "PATAH!"], [13.8, "KEDALEMAN!"], [18.6, "+ KABEL", true], [21.5, "NGGAK SAMPAI!"], [24.6, "+ LAYANGAN", true], [35.16, "MELOROT!"], [40.25, "+ DUA MENARA", true], [LEAN + 0.1, "MENARANYA MIRING!"], [BLOCK, "+ BALOK BETON", true], [HEAVY, "KEBERATAN!"], [62.62, "+ DIRAJUT", true], [TWIST, "MELIUK!"], [TRUSS, "+ RANGKA SEGITIGA", true], [NAME, "JADI JEMBATAN GANTUNG", true], [95.75, "TAPI..."], [99.7, "CUMA MAU BAKSO"]];
/** the strength of the wind, 0 to 1, and of the twist in the road */
export const windAt = (t: number) => Math.min(1, Math.max(0, (t - WIND) * 2)) * (t > 86.1 ? 0 : 1);
