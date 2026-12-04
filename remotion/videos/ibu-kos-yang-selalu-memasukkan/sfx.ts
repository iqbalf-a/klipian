/* The sound of "Juragan kos dan sendok logam", written by hand against the shots (B13): a sound on every cut (thread-pull, bamboo-clack, note-flick, wood-tap-hi, balloon-rub,
   paper-slap in turn: B60 b, no whoosh), the spoons, the bowls, the salt, the kettle, the pills, the laughs, the cut-away. Names only from the locked set (src/catalog.ts)
   and none of the 10 recent videos' (B60); the stock UI sounds are not used. B71 a: no event in the 0.5 s before the turn (the beat "balik" starts at 40.74 s),
   then the strongest sound of the video (reveal-chord, 0.85) lands 0.02 s after it. Every name and its order were chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-funk", level: 0.8 } as const;

const CUTS = [3.64, 5.18, 6.53, 8.85, 10.03, 10.88, 12.79, 15.22, 17.15, 18.64, 20.1, 21.71, 22.74, 23.96, 27.06, 28.72, 29.86, 31.52, 33.46, 35.34, 37.93, 39.57, 42.37, 43.2, 46.05, 55.8, 56.73, 58.02, 58.84, 59.89];
const CUT_NAMES: SfxName[] = ["thread-pull", "bamboo-clack", "note-flick", "wood-tap-hi", "balloon-rub", "paper-slap"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.26));
  // ---- the hook: the landlord, the spoon ----
  add(0.4, "cicada-buzz", "the afternoon outside the kitchen window", 0.16);
  add(2.0, "scooter-pass", "a scooter in the lane outside", 0.16);
  add(4.2, "metal-ting-hi", "the spoon lands in the pot", 0.45);
  add(6.0, "saron-hit", "supnya beres", 0.32);
  // ---- the six tenants and the free soup ----
  add(7.76, "angklung-shake", "pill: 6 anak kos", 0.32);
  add(8.9, "glass-tap", "a spoon on a bowl", 0.24);
  add(9.5, "clay-pot-tap", "the pot lid knocks", 0.26);
  add(10.2, "ladle-tap", "the bowls are full", 0.3);
  add(10.6, "stool-scrape", "a tenant pulls a stool", 0.22);
  add(11.7, "rubber-squeak", "nobody protests", 0.22);
  // ---- Arya laughs; the quote; the smile; three minutes ----
  add(12.9, "boing-small", "Arya hops with a laugh", 0.3);
  add(15.6, "knuckle-knock", "Arya points at the pot", 0.28);
  add(18.0, "wind-chime", "Bang Haikal just smiles", 0.24);
  add(19.18, "slowmo-tick", "pill: 3 menit", 0.3);
  add(19.4, "ladle-tap", "he stirs", 0.24);
  add(19.9, "sandal-flap", "Arya walks to the hob", 0.22);
  add(20.5, "sandal-flap", "Arya walks to the hob", 0.2);
  // ---- the hidden spoon, the next day, the taste, the empty kettle ----
  add(20.9, "tiptoe-plucks", "Arya sneaks the spoon out", 0.3);
  add(21.3, "zip-up", "into his jacket", 0.3);
  add(21.8, "rooster-crow", "besoknya: morning", 0.26);
  add(23.05, "metal-ting-hi", "a new spoon stands in the pot", 0.36);
  add(24.4, "glass-tap", "Ozan tastes", 0.22);
  add(24.85, "double-beat", "enak lagi!", 0.3);
  add(27.3, "suspense-sting", "cuma satu yang aneh", 0.3);
  add(28.9, "magnifier-ping", "the kettle on the hob", 0.28);
  add(29.7, "clay-pot-tap", "the lid lifts", 0.26);
  add(30.6, "note-run-down", "selalu kosong", 0.3);
  // ---- Arya cooks: salt, five spoons, still salty ----
  add(31.7, "gecko-chirp", "a gecko on the wall, another Sunday", 0.2);
  add(33.0, "scooter-pass", "the lane", 0.14);
  add(33.9, "coin-jar-shake", "the salt jar shakes", 0.32);
  add(34.3, "focus-beep", "pill: 2 sendok garam", 0.28);
  add(34.6, "coin-jar-shake", "another shake", 0.28);
  add(35.9, "screen-tap", "pill: 5 sendok", 0.28);
  add(36.1, "metal-ting-hi", "the spoons drop in", 0.36);
  add(36.35, "glass-tap", "spoon two and three", 0.3);
  add(36.6, "ladle-tap", "spoon four and five", 0.3);
  add(39.65, "crowd-ooh", "the table winces: still salty", 0.3);
  // ---- the turn (B71 a: silence from 40.24 s), the spoon held up, the kettle ----
  add(40.76, "reveal-chord", "the turn: the spoon was only a decoy", 0.85);
  add(41.4, "riser-swell", "the spoon held up high", 0.26);
  add(42.5, "wood-tap-lo", "everyone looks at the spoon", 0.24);
  add(43.7, "kentongan-knock", "the spoon plunked in", 0.3);
  add(44.5, "tiptoe-plucks", "the kettle pours, quietly", 0.3);
  // ---- the cut-away ----
  add(46.1, "xray-scan", "the pot cut open", 0.3);
  add(47.1, "scan-sweep", "the salt spreads evenly", 0.26);
  add(48.7, "glass-tap", "a spoon dips in", 0.24);
  add(49.3, "sack-thud", "a potato drops in", 0.28);
  add(49.95, "slowmo-whomp", "TIDAK", 0.34);
  add(52.3, "riser-swell", "plain water pours in", 0.24);
  add(54.1, "saron-hit", "two spoonfuls: before and after", 0.3);
  // ---- the next week, the loop ----
  add(55.9, "rooster-crow", "minggu depannya", 0.22);
  add(57.4, "screen-tap", "pill: 1 sendok", 0.26);
  add(58.15, "dramatic-boom", "the spoon slammed in, keras-keras", 0.36);
  add(59.2, "tiptoe-plucks", "diam-diam: the kettle again", 0.28);
  add(61.2, "boing-small", "the wink", 0.26);
  return ev.sort((a, b) => a.t - b.t);
}
