/* The sound of "Peternak ayam yang memberi ayamnya makan kerikil", written by hand against the shots (B13): a sound on every cut (a cloth snap and a bamboo
   clack in turn), the gravel rattling into the trough on every fling, the hens pecking, the rooster of the morning, the pills, Darmo's laugh and his jabs,
   the corn, the gobbling, the tenth day's swelling crops (the strongest sound), the idle cicadas over the untouched trough, the footsteps of the boss and
   the officer, the crop felt, the cut-away's scan, grinding and jam, the free hens, the money of the sale, the crates, the sack and Darmo's sad horn.
   Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60). B71 a: no event in the 0.5 s before the signature beat
   "tembolok" (the tenth day) and none in the 0.5 s before the crops swell. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { CUT1, CUT2, SALE, T, releases, shots } from "./cast.ts";

export const music = { track: "bed-picnic", level: 0.8 } as const;

/** the swell starts here (cast.ts swell()): the strongest sound */
const SWELL = T.tembolok0 + 0.15;
// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the swell and the cut-aways' entries, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.hari10, SWELL, CUT1[0], CUT1[1], CUT2[0], CUT2[1]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o + 0.05 || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["cloth-snap", "bamboo-clack"];
const QUIET = (t: number) => t > T.hari10 - 0.55 && t < T.hari10;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => { if (!QUIET(t)) ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why }); };
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.2));
  // ---- the hook: the morning, the gravel into the trough on every fling, the hens ----
  add(T.rohim0, "rooster-crow", "the morning in the village", 0.16);
  releases().forEach((t) => add(t, "maracas", "the gravel rattles into the trough", 0.3));
  add(T.tempat + 0.1, "tiptoe-plucks", "the hens peck at the trough", 0.24);
  // ---- the setup: the boss's grill ----
  add(T.juragan0 + 0.05, "sizzle", "the sate on the grill", 0.22);
  // ---- Darmo laughs ----
  add(T.ngakak + 0.05, "angklung-shake", "Darmo ngakak (he hops)", 0.28);
  add(T.q1e + 0.08, "kentongan-knock", "the jab lands", 0.24);
  add(T.diam + 0.05, "wind-chime", "Rohim says nothing", 0.16);
  // ---- the corn, the gobbling, the boast ----
  add(T.dua - 0.08, "note-flick", "pill: 2 kandang", 0.3);
  add(T.jagung0 + 0.05, "bag-rustle", "whole shelled corn", 0.24);
  add(T.ayamD + 0.1, "tiptoe-plucks", "Darmo's hens gobble", 0.28);
  add(T.lahap - 0.1, "knuckle-knock", "paling lahap", 0.22);
  add(T.q2e + 0.08, "saron-hit", "the boast lands", 0.22);
  // ---- the tenth day: the crops swell (B71 a: silence before) ----
  add(T.hari10 + 0.02, "note-flick", "pill: hari ke-10", 0.28);
  add(SWELL, "balloon-rub", "menggembung: the crops swell (the strongest sound)", 0.7);
  add(SWELL + 0.5, "gong-wobble", "keras", 0.36);
  add(T.jagungnya + 0.1, "cicada-buzz", "the untouched corn", 0.18);
  add(T.mematuki, "tiptoe-plucks", "Rohim's hens still peck", 0.24);
  // ---- the fifteenth day: the boss and the officer ----
  add(T.hari15 - 0.08, "note-flick", "pill: hari ke-15", 0.28);
  add(T.datang, "sandal-flap", "footsteps on the lane", 0.22);
  add(T.datang + 0.55, "sandal-flap", "footsteps on the lane", 0.2);
  add(T.meraba + 0.05, "squeak", "the crop felt", 0.24);
  add(T.q3e + 0.05, "suspense-sting", "nggak turun-turun", 0.26);
  // ---- the cut-away ----
  add(CUT1[0] + 0.02, "xray-scan", "into the hen (the cut-away)", 0.26);
  add(T.gigi, "click-crack", "no teeth", 0.24);
  add(T.jagung2 + 0.1, "bubble-rise", "the corn goes down", 0.22);
  add(T.berotot, "spine-ripple", "the gizzard squeezes", 0.24);
  add(T.kerikil1 + 0.05, "brick-click-lo", "the grit grinds", 0.26);
  add(T.giginya, "brick-clack-hi", "kerikil sebagai giginya", 0.26);
  add(CUT1[1] + 0.05, "rooster-crow", "the free hens on the lane", 0.18);
  add(T.mungut, "coin-jar-shake", "picking up gravel", 0.16);
  add(CUT2[0] + 0.02, "xray-scan", "the penned hen", 0.22);
  add(T.tanpa, "error-buzz", "tanpa kerikil", 0.22);
  add(T.macet, "power-down", "macet", 0.3);
  // ---- the sale, the sack ----
  add(SALE + 0.15, "box-thump", "the crates on the lane", 0.24);
  add(T.lima - 0.08, "note-flick", "pill: 50 ayam", 0.3);
  add(T.lima + 0.4, "level-up", "fifty hens sold", 0.24);
  add(T.rohimE, "applause-small", "Rohim hops", 0.2);
  add(T.sekarung, "sack-thud", "the sack lifted over the fence", 0.28);
  add(T.q4e - 0.1, "sad-trombone", "Biar renyah, Mo.", 0.2);
  return ev.sort((a, b) => a.t - b.t);
}
