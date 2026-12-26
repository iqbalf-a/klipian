/* The clock of "es batu" (TREATMENT.md): every hit lies on a word of the voice (words.json). Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

export const TOTAL = 74, DROP = 0.4, SUN = 6.52, ROOF = 9.9, WIND = 11.16, WALLS = [14.22, 14.65, 15.16], HOT = 16.96, FOAM = 19.74, MACRO = [21.2, 25.2], COLD = 27.68, DOOR = 30.9, DRIP = 36.5, PIPE = 44.0, BOIL = 46.4, EMPTY = 51.2, PUMP = 53.8, PRESS = 54.9, LIQUID = 59.3, STOP = 61.1, PAINT = [63.2, 67.0], KULKAS = 67.78, CREAK = 69.0, WOI = 70.58, FALL = 72.15;
export const TAGS: Tag[] = [[0, "JAGA ES INI"], [SUN, "KEPANASAN!"], [ROOF - 0.14, "+ ATAP", true], [WIND, "ANGIN PANAS!"], [WALLS[0], "+ DINDING SENG", true], [HOT - 0.1, "SENGNYA PANAS!"], [FOAM, "+ BUSA", true], [COLD, "DINGINNYA KABUR!"], [DOOR - 0.4, "+ PINTU", true], [34.36, "MASIH NETES!"], [PIPE, "+ PIPA", true], [EMPTY - 0.4, "CAIRANNYA HABIS!"], [PUMP - 0.28, "+ POMPA", true], [STOP, "BERHENTI NETES", true], [KULKAS - 0.1, "JADI KULKAS", true], [68.94, "TAPI..."], [WOI, "PINTUNYA!"], [73.2, "JAGA ES INI"]];
/** how fast it drips, drops a second */
export const drips = (t: number) => (t < SUN ? 0 : t < DOOR ? 3 : t < STOP ? 1.2 : t < CREAK + 0.4 || t > 72 ? 0 : 6);
