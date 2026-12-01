/* The sound of "Telur baru dibeli", written by hand against the shots (B13): a sound on every cut (tail-flick, zipper-pull, balloon-squeak, slap-hit, key-jingle, swish-down in turn, B60 b),
   the cracking shells, the pills, the stamps on the grade chips, the plunge, the steam, the cut-aways, the notepad. Names only from the locked set (src/catalog.ts)
   and none of the 10 recent videos' (B60); the stock UI sounds are not used. B71 a: silence in the 0.5 s before the turn (the eggs drop into the boiling water, the beat "kunci" starts at 69.70 s),
   then the strongest sound of the video (xylophone-g, 0.85) lands 0.02 s after it. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-wonder", level: 0.8 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  // ---- the cuts, one each (the cut at 69.65 is left out: B71 a silence before the turn) ----
  add(1.48, "tail-flick", "cut: the two trays from above", 0.3);
  add(3.6, "zipper-pull", "cut: the peeling hands", 0.3);
  add(5.16, "balloon-squeak", "cut: the cook is annoyed", 0.28);
  add(9.5, "slap-hit", "cut: the torn egg from above", 0.28);
  add(12.43, "key-jingle", "cut: low close-up, eggs for a garnish", 0.26);
  add(15.02, "swish-down", "cut: the colleague", 0.3);
  add(18.68, "tail-flick", "cut: the chalk board", 0.3);
  add(20.37, "zipper-pull", "cut: she decides to test it", 0.3);
  add(22.37, "balloon-squeak", "cut: the cut-away egg", 0.28);
  add(34.02, "slap-hit", "cut: the fresh carton", 0.28);
  add(35.34, "key-jingle", "cut: the month-old carton", 0.26);
  add(37.33, "swish-down", "cut: the whole counter", 0.3);
  add(39.6, "tail-flick", "cut: the cold pot", 0.3);
  add(41.0, "zipper-pull", "cut: peeling one by one", 0.3);
  add(43.59, "balloon-squeak", "cut: the pile of torn eggs", 0.28);
  add(46.2, "slap-hit", "cut: her reaction", 0.28);
  add(47.5, "key-jingle", "cut: the colleague smirks", 0.26);
  add(49.21, "swish-down", "cut: she frowns", 0.3);
  add(52.12, "tail-flick", "cut: she mutters", 0.3);
  add(55.0, "zipper-pull", "cut: the chalk board again", 0.3);
  add(58.42, "balloon-squeak", "cut: aerial over the five stations", 0.3);
  add(62.02, "slap-hit", "cut: the counter from straight above", 0.28);
  add(64.24, "key-jingle", "cut: the cold pot", 0.26);
  add(65.7, "swish-down", "cut: the boiling pot", 0.3);
  add(66.6, "tail-flick", "cut: the steamer", 0.3);
  add(67.58, "zipper-pull", "cut: the pressure cooker", 0.3);
  add(68.26, "balloon-squeak", "cut: the oven", 0.28);
  add(70.72, "slap-hit", "cut: the pot, eggs going in", 0.3);
  add(72.66, "key-jingle", "cut: the steamer", 0.26);
  add(73.72, "swish-down", "cut: the result tray from above", 0.3);
  add(76.18, "tail-flick", "cut: a smooth egg close", 0.3);
  add(77.71, "zipper-pull", "cut: the cut-away strips", 0.3);
  add(86.55, "balloon-squeak", "cut: the grade board", 0.28);
  add(89.59, "slap-hit", "cut: she writes", 0.28);
  add(91.2, "key-jingle", "cut: the pull-out, the loop", 0.24);
  // ---- the hook and the setup ----
  add(0.4, "bird-chirp", "the kitchen window: a bird", 0.22);
  add(2.5, "wood-crack", "a shell cracks under her thumb", 0.3);
  add(4.1, "wood-crack", "another shell", 0.3);
  add(6.46, "rimshot", "kesal", 0.28);
  add(9.8, "bone-crack", "the white tears", 0.3);
  add(11.3, "wood-crack", "pits in the white", 0.26);
  add(13.7, "xylophone-g", "a garnish must be smooth", 0.3);
  // ---- the saying and the theory ----
  add(16.8, "plunger-pop", "the colleague says the saying", 0.3);
  add(19.2, "rimshot", "benar atau dongeng?", 0.26);
  add(24.72, "laser-zap", "CO2 label", 0.36);
  add(26.6, "bird-chirp", "time passes", 0.2);
  add(27.5, "balloon-squeak", "the gas leaves through the shell", 0.3);
  add(29.26, "xylophone-g", "BASA", 0.3);
  add(30.2, "plunger-pop", "the proteins appear", 0.3);
  add(31.0, "wood-crack", "the proteins link up", 0.28);
  add(32.6, "slap-hit", "the cross on the membrane", 0.3);
  // ---- the test ----
  add(34.12, "laser-zap", "pill 18 SEGAR", 0.3);
  add(35.44, "laser-zap", "pill 18 SEBULAN", 0.3);
  [37.9, 38.5, 39.1].forEach((t) => add(t, "tail-flick", "her steps along the counter", 0.14));
  add(40.2, "plunger-pop", "eggs go into the cold water", 0.3);
  add(42.9, "bone-crack", "peeling, the white tears", 0.3);
  add(44.2, "wood-crack", "another torn egg", 0.28);
  add(45.2, "slap-hit", "a pile of torn eggs", 0.28);
  add(46.55, "crow-caw", "mustahil", 0.3);
  add(48.6, "rimshot", "the saying seems right", 0.26);
  add(50.6, "cat-hiss", "she frowns", 0.2);
  add(54.0, "xylophone-g", "the old egg is stubborn too", 0.3);
  add(56.98, "stamp", "the strike through the saying", 0.4);
  // ---- five ways ----
  add(59.8, "plunger-pop", "ganti arah", 0.28);
  add(62.12, "laser-zap", "pill 5 CARA", 0.3);
  add(63.5, "laser-zap", "pill 10 TELUR", 0.3);
  add(64.34, "stamp", "sign DINGIN", 0.34);
  add(66.0, "stamp", "sign MENDIDIH", 0.34);
  add(66.8, "stamp", "sign KUKUS", 0.34);
  add(67.78, "stamp", "sign PRESTO", 0.34);
  add(68.66, "stamp", "sign OVEN", 0.34);
  // ---- B71 a: silence from 69.2 to 69.7, then the turn ----
  add(69.72, "xylophone-g", "THE TURN: dua cara menang, the strongest sound", 0.85);
  add(70.3, "stamp", "grade chip A", 0.4);
  add(70.5, "stamp", "grade chip A", 0.4);
  add(71.82, "plunger-pop", "the eggs plunge into the boiling water", 0.5);
  add(72.4, "cat-hiss", "the water hisses", 0.3);
  add(72.9, "train-whistle", "the steam", 0.22);
  add(73.82, "laser-zap", "pill 9 DARI 10", 0.3);
  [74.1, 74.45, 74.8, 75.15, 75.5].forEach((t) => add(t, "wood-crack", "a smooth shell lifts off", 0.18));
  add(76.5, "xylophone-g", "licin", 0.3);
  // ---- the cause ----
  add(78.66, "cat-hiss", "sudden heat", 0.3);
  add(79.6, "bone-crack", "the outer white hardens", 0.3);
  add(81.5, "balloon-squeak", "a gap opens", 0.3);
  add(83.76, "yawn", "slow heat", 0.22);
  add(86.0, "slap-hit", "the proteins stick", 0.3);
  // ---- the verdict and the loop ----
  add(87.3, "stamp", "grade chip C: cold start", 0.4);
  add(88.2, "stamp", "grade chip C: oven", 0.4);
  add(88.9, "laser-zap", "pill NILAI C", 0.3);
  [89.9, 90.35, 90.8].forEach((t) => add(t, "wood-crack", "the pencil on the notepad", 0.16));
  add(91.9, "plunger-pop", "the next eggs", 0.26);
  add(92.5, "bird-chirp", "the loop", 0.18);
  return ev;
}
