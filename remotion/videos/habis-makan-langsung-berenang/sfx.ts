/* The sound of "Habis makan langsung berenang?" (33.72 s), written by hand against the scenes (B13): the boy's bite, his chewing and paddling, the
   wince and the sinking bubbles, the bob back up; the journal's year, the two little swimmers on the balance and its settling; the heart and the
   blood, the stomach churning, the muscles; the lap board, the cramp, the sweat, the bottle running dry, the full belly patted; the sign wobbling,
   the tape, the topple and the splash, the boy floating by, the hourglass and its cross. Names only from the locked catalog (src/catalog.ts) and
   none that the 10 most recent videos use (B60); no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn ("Jadi", 25.38 s), then the strongest sound of the video (dramatic-boom, 0.85) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W, WHIPS } from "./plan.ts";

export const music = { track: "bed-island", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.ceil(Math.max(0, t) * FPS - 1e-6) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "note-flick", 0.2, why);
  const tag = (t: number, why: string) => add(t, "wood-tap-hi", 0.28, why);

  // hook: the bite, the paddling, the wince, the sinking, the bob back up
  add(0, "stream-trickle", 0.2, "frame 0: the boy at the surface, the water lapping");
  add(1.05, "slurp", 0.3, "makan: he bites the drumstick");
  add(W.langsung, "water-pour", 0.22, "langsung berenang: he paddles");
  add(W.kram0, "spine-ripple", 0.28, "kram: he winces, red marks at his shoulder");
  add(W.tenggelam0, "bubble-rise", 0.32, "tenggelam: he sinks to his nose, bubbles");
  add(W.benar, "squeak", 0.25, "Benar: he bobs back up");
  add(5.15, "riser-swell", 0.18, "the hook fades into the review room");
  WHIPS.forEach((t) => add(t, "whoosh", 0.28, "a wall of bubbles to the next place"));
  // kajian: the room, the year, the two swimmers, the balance settles, the label
  top(S.kajian + 0.05, "top text: DIKAJI 2011");
  add(6.3, "bag-rustle", 0.15, "a page corner of the journal lifts");
  add(W.tahun, "glass-tap", 0.28, "tahun: 2011 lights up on the cover");
  add(W.hasilnya, "box-thump", 0.25, "Hasilnya: the two little swimmers land on the pans");
  add(W.berenang, "click-crack", 0.2, "the balance swings");
  add(W.tidak, "lock-click", 0.3, "tidak terbukti: the balance settles level");
  tag(W.menambah - 0.05, "label: risikonya sama");
  // darah: the heart, the stomach, the blood to the muscles
  top(S.darah + 0.05, "top text: KATANYA");
  add(14.1, "double-beat", 0.28, "the heart beats");
  add(W.sebagian, "drip", 0.22, "sebagian: more blood to the stomach");
  tag(W.mencerna - 0.05, "label: perut");
  add(16.1, "maracas", 0.2, "the stomach churns the food");
  add(W.tapi, "double-beat", 0.25, "tapi: the blood runs to the muscles too");
  add(W.cukup, "level-up", 0.25, "cukup: the muscles glow and flex");
  tag(W.otot - 0.05, "label: otot");
  // kram: the lane, the lap board, the cramp, the sweat, the bottle, the belly
  top(S.kram + 0.05, "top text: PENYEBAB KRAM");
  add(W.datang, "key-blip", 0.2, "the lap board turns 19");
  add(W.otot2, "key-blip", 0.2, "the lap board turns 20");
  add(W.kelelahan, "sigh", 0.3, "kelelahan: he breathes hard, sweat runs");
  add(21.95, "snare-hit", 0.22, "the camera pushes in on his calf");
  add(W.cairan, "glass-tap", 0.22, "cairan: the bottle runs low");
  tag(W.cairan - 0.05, "label: kurang cairan");
  add(W.bukan, "tiptoe-plucks", 0.22, "bukan: the camera pans to the boy in his ring");
  add(W.perut2, "knuckle-knock", 0.25, "perut: he pats his full belly");
  // hasil: 0.5 s of silence (24.88 to 25.38), then the strongest sound on the turn
  add(S.hasil, "dramatic-boom", 0.85, "Jadi: the old warning sign (the turn)");
  add(W.larangan, "metal-clang", 0.25, "larangan: the sign wobbles");
  add(W.mitos - 0.03, "tape-stop", 0.4, "mitos: the red tape slaps across");
  add(27.5, "slowmo-whomp", 0.3, "the sign topples");
  add(27.95, "cymbal-crash", 0.3, "it splashes into the pool");
  // santai: the boy floats by, the hourglass, its cross, it tips over
  top(S.santai + 0.05, "top text: YANG PERLU");
  add(W.santai, "wind-chime", 0.22, "santai: the boy floats by on his back");
  add(W.mual, "stream-trickle", 0.18, "mual: he closes his eyes, calm");
  add(W.tidak2, "angklung-shake", 0.25, "Tidak: the hourglass pops up");
  tag(W.tidak2, "label: 30 menit");
  add(W.menunggu, "error-buzz", 0.22, "menunggu: the red cross");
  add(W.jam, "sack-thud", 0.25, "jam: the hourglass tips over");
  add(S.outro, "riser-swell", 0.2, "the hook comes back for the loop");
  return ev.sort((a, b) => a.t - b.t);
}
