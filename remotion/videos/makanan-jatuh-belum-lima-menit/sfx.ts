/* The sound of "Makanan jatuh, belum lima menit?" (37.5 s), written by hand against the scenes (B13): the wedge falling and landing wet, the germs
   hopping on, the arm with the tongs and the four drops, the board lighting, the slice landing, the bars, the juice spreading, the big germ and its
   missing legs, the drop that carries it, the boy's slice, the badge, the two deciding things, the crossed stopwatch, the carpet. Names only from the
   locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60), and none of the stock UI sounds; no name on more than a quarter
   of the events (B15).
   B71 a: nothing in the 0.5 s before the turn ("Jadi", 26.86 s), then the strongest sound of the video (pan-clang, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W, WHIPS } from "./plan.ts";

export const music = { track: "bed-funk", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.ceil(Math.max(0, t) * FPS - 1e-6) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "blip-alert", 0.2, why);
  const pill = (t: number, why: string) => add(t, "kalimba-a", 0.3, why);

  // hook: the wedge falls and lands wet, the germs hop on, it rocks
  add(0, "wind-gust", 0.22, "frame 0: the wedge falling");
  add(0.42, "water-splash", 0.35, "jatuh: the wedge lands on the tile");
  add(W.aman, "bee-buzz", 0.22, "aman: the germs hop onto the wedge");
  add(W.benar, "boing", 0.3, "Benar begitu?: the wedge rocks");
  add(4.2, "wave-wash", 0.2, "the hook fades into the test bench");
  WHIPS.forEach((t) => add(t, "wind-gust", 0.28, "whip to the next place"));
  // uji: the bench, the arm, the four drops, the fast run, the board, the 2.560 pill
  top(TOP(S.uji), "top text: DIUJI");
  add(W.peneliti + 0.3, "rec-beep", 0.2, "the red light on the board blinks");
  add(7.0, "ratchet", 0.2, "the arm with the tongs comes down");
  [0, 0.45, 0.9, 1.35].forEach((d, k) => add(W.dijatuhkan + d + 0.2, "bonk", 0.32, `food ${k + 1} lands on its sample`));
  add(W.lantai, "keyboard-clack", 0.2, "the board's cells start lighting");
  [9.6, 10.32, 11.04, 11.76].forEach((t) => add(t, "shaker-tick", 0.18, "the fast run of drops"));
  pill(W.dua - 0.05, "pill: 2.560 kali dijatuhkan");
  // detik: the slice lands, the germs hop in, under a second, the bars
  add(12.8, "tail-flick", 0.2, "the slice tips off and falls");
  add(13.5, "slap-hit", 0.32, "the slice lands flat on the tile");
  add(13.62, "tiny-step", 0.22, "the germs hop up into it");
  pill(W.kurang - 0.05, "pill: < 1 detik");
  add(W.detik, "finger-snap", 0.3, "detik: that fast");
  [0, 0.55, 1.1, 1.65].forEach((d, i) => add(W.makin + d, "marker-squeak", 0.2, `bar ${i + 1} grows`));
  add(W.banyak, "crowd-ooh", 0.25, "banyak: the longest bar");
  // basah: the wet wedge, the swim, the puddle, the big germ, no legs, the drop
  top(S.basah + 0.05, "top text: PALING CEPAT KOTOR");
  add(W.kemasukan, "soda-fizz", 0.25, "the germs swim into the wedge");
  add(W.basah, "rain-patter", 0.25, "basah: the juice spreads");
  add(W.basah + 0.05, "glass-clink", 0.2, "the label basah");
  add(W.kuman3, "balloon-pop", 0.3, "the big germ pops in");
  add(W.tidak, "typing", 0.2, "little legs flicker under it");
  add(W.kaki, "woodblock-hi", 0.3, "kaki: the red cross over the legs and the pill 0 kaki");
  add(24.85, "water-drip-echo", 0.3, "the drop rolls in and swallows it");
  add(25.7, "wave-wash", 0.2, "the drop carries it into the wedge");
  // hasil: 0.5 s of silence (26.36 to 26.86), then the strongest sound on the turn
  add(S.hasil, "pan-clang", 0.9, "Jadi: the boy's slice slips (the turn)");
  add(27.2, "water-splash", 0.3, "the slice lands on the kitchen floor");
  add(27.55, "bee-buzz", 0.25, "the germs board it the instant it lands");
  add(W.mitos - 0.03, "stomp", 0.5, "mitos: the badge lands");
  // lantai: the two deciding things, the crossed stopwatch, the bars, the carpet
  top(S.lantai + 0.05, "top text: YANG SEBENARNYA");
  add(W.basahnya, "vibraphone", 0.25, "the drop icon");
  add(W.jenis, "claves", 0.22, "the tile icon");
  [0, 0.15, 0.3, 0.45].forEach((d, i) => add(W.lantainya + d, "marimba-low", 0.22, `floor bar ${i + 1} grows`));
  add(W.bukan, "purr-hum", 0.2, "the stopwatch shows");
  add(W.lamanya, "cowbell", 0.25, "lamanya: crossed out");
  add(W.karpet, "velcro-rip", 0.3, "karpet: the camera finds the carpet");
  add(35.3, "tambourine", 0.2, "the germs bounce off the carpet");
  add(S.outro, "wave-wash", 0.2, "the hook comes back for the loop");
  return ev.sort((a, b) => a.t - b.t);
}
const TOP = (t: number) => t + 0.05;
