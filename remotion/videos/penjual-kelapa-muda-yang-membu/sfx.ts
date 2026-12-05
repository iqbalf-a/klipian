/* The sound of "Penjual kelapa muda dan karung basah", written by hand against the shots (B13): a sound on every cut (swish-down, leaf-rustle, tail-flick in turn: B60 b,
   no whoosh), the sack, the dipper and its water, the buckets, the tarp, the truck and the builders, the pills, the laughs, the cut-away. Names only from the locked set
   (src/catalog.ts) and none of the 10 recent videos' (B60): the free pool was 25 names, these use 18 of them; the stock UI sounds are not used. B71 a: no event in the
   0.5 s before the turn (the beat "rahasia" starts at 39.74 s), then the strongest sound of the video (stamp, 0.85) lands 0.02 s after it. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-island", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), the cut-away's own entry at 41.64 s left out (it has its own sound)
const CUTS = [1.77, 2.97, 4.02, 4.59, 5.79, 7.88, 9.51, 11.08, 14.09, 15.4, 17.49, 18.69, 19.52, 21.1, 22.56, 26.28, 28.9, 29.78, 33.5, 34.9, 37.04, 52.5, 54.63, 56.26, 57.67, 58.89, 59.91];
const CUT_NAMES: SfxName[] = ["swish-down", "leaf-rustle", "tail-flick"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.26));
  // ---- the hook: the wet sack laid over the coconuts ----
  add(0.3, "bird-chirp", "the street in the morning", 0.18);
  add(2.25, "slap-hit", "the wet sack lands on the heap", 0.4);
  // ---- the two stalls, the tarp, the builders ----
  add(3.5, "crow-caw", "a crow on the palm", 0.14);
  add(4.7, "balloon-squeak", "the plastic tarp creaks", 0.3);
  add(8.5, "pan-sizzle", "haus tiap siang: the heat", 0.2);
  // ---- Tigor laughs; the quote; the dipper ----
  add(9.6, "rimshot", "Bang Tigor ngakak", 0.34);
  add(10.4, "hiccup", "Tigor hops with a laugh", 0.24);
  add(13.6, "rimshot", "masuk angin?", 0.3);
  add(15.95, "soda-fizz", "water splashes on the sack", 0.32);
  add(16.8, "plunger-pop", "the dipper back in the bucket", 0.24);
  // ---- ten o'clock: the sack dries, two buckets empty, Tigor shouts ----
  add(18.0, "xylophone-g", "pill: jam 10", 0.3);
  add(19.0, "pan-sizzle", "the sack dries in the sun", 0.22);
  add(20.45, "soda-fizz", "the second splash", 0.3);
  add(21.2, "xylophone-g", "pill: 2 ember", 0.3);
  add(21.95, "plunger-pop", "an empty bucket", 0.22);
  add(25.6, "rimshot", "airnya lebih mahal dari kelapanya", 0.3);
  // ---- the clue: the cold sack, the hot tarp ----
  add(28.1, "slap-hit", "Gilang pats the sack", 0.28);
  add(28.55, "slap-hit", "and again", 0.24);
  add(29.6, "key-jingle", "tangannya terasa dingin: a cold glint", 0.22);
  add(31.7, "pan-sizzle", "Tigor's coconuts bake under the tarp", 0.26);
  // ---- noon: the truck, twenty builders ----
  add(33.62, "school-bell", "jam dua belas", 0.3);
  add(34.25, "xylophone-g", "pill: jam 12", 0.24);
  add(35.0, "xylophone-g", "pill: 20 tukang", 0.3);
  add(36.1, "wood-crack", "boots on the truck's plank side", 0.3);
  add(36.5, "wood-crack", "the next one jumps down", 0.24);
  add(38.2, "key-jingle", "coins jingle: they all want one", 0.26);
  // ---- the turn (B71 a: silence from 39.24 s), the mist, the cut-away ----
  add(39.76, "stamp", "the turn: rahasianya, penguapan", 0.85);
  add(40.9, "soda-fizz", "the mist rises off the sack", 0.3);
  add(41.66, "zipper-pull", "the coconut cut open", 0.3);
  add(42.6, "balloon-squeak", "the drops turn to vapour", 0.22);
  add(44.6, "pan-sizzle", "the heat leaves the coconut", 0.24);
  add(46.2, "doorbell", "the MIT D-Lab tag", 0.24);
  add(50.4, "bottle-roll", "the thermometer sinks", 0.22);
  add(51.02, "xylophone-g", "pill: 8°C+", 0.34);
  // ---- sold out, the coconut for Tigor, the next morning ----
  add(52.7, "plunger-pop", "a coconut opened for a builder", 0.3);
  add(53.6, "hiccup", "Gilang hops: ludes", 0.22);
  add(54.95, "bottle-roll", "the coconut handed across", 0.24);
  add(55.34, "zipper-pull", "pill: 1 kelapa", 0.24);
  add(57.0, "soda-fizz", "Tigor drinks", 0.24);
  add(57.75, "bird-chirp", "besok paginya", 0.24);
  add(58.4, "crow-caw", "the morning crow", 0.18);
  add(59.5, "balloon-squeak", "the tarp comes off", 0.28);
  add(60.4, "slap-hit", "Tigor's wet sack lands", 0.3);
  return ev.sort((a, b) => a.t - b.t);
}
