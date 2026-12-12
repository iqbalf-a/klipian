/* The sound of "Baca di tempat gelap bikin mata minus?" (31.64 s), written by hand against the scenes (B13): the night outside the tent, the flashlight
   flickering, the squint and the raised brow, the letters wobbling, the lens opening, the focusing muscle cranking tight and pulsing, the letter
   snapping sharp, the sigh and the dizzy stars, the book slamming, the snore, the bright eyes and the stamp, the chart blurring, the eyeball
   stretching, the light landing short of the retina, the kick and the goalkeeper, the chip.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60), and none of the stock UI sounds; no name on
   more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the slam at 15.78 s), then the strongest sound of the video (stomp, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { LENS, S, SLAM, W, WHIPS } from "./plan.ts";

export const music = { track: "bed-dream", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "woodblock-hi", 0.2, why);
  const tag = (t: number, why: string) => add(t, "kalimba-e", 0.3, why);
  const push = (t: number, why: string) => add(t, "marimba-low", 0.18, why);

  // hook: the boy reads in the dark; the squint on "minus"; the book comes down on "Kata siapa?"
  add(0, "owl-hoot", 0.18, "frame 0: night outside, he reads over his book");
  add(W.gelap, "shaker-tick", 0.22, "gelap: the flashlight glow flickers on his face");
  add(W.minus0, "rubber-band-twang", 0.3, "minus: he squints at the page");
  add(W.kata, "velcro-rip", 0.25, "Kata siapa: the book comes down");
  add(W.siapa, "kalimba-a", 0.3, "siapa: one brow goes up");
  // otot: the hook fades into the tent, the push to the page, the letters wobble, the lens opens on his eye, the muscle, the sharp letter
  add(3.6, "wind-gust", 0.25, "the hook fades into the blanket tent");
  top(S.otot + 0.05, "top text: DI DALAM MATA");
  push(4.6, "the camera pushes to the book");
  add(W.redup, "shaker-tick", 0.2, "redup: the beam flickers, the print blurs");
  add(W.susah, "tambourine", 0.18, "susah dibaca: the letters wobble");
  add(LENS.at, "water-drip-echo", 0.45, "the lens opens into his eye");
  add(W.menegang, "ratchet", 0.35, "menegang: the focusing muscle cranks tight");
  tag(W.menegang + 0.08, "tag: otot mata");
  add(W.terus, "heartbeat", 0.3, "terus: the muscle keeps pulsing");
  add(W.hurufnya, "vibraphone", 0.2, "the light runs through the lens");
  add(W.tajam, "camera-shutter", 0.35, "tajam: the letter on the retina snaps sharp");
  WHIPS.forEach((t) => add(t, "wind-gust", 0.32, "whip to the next place"));
  // lelah: his face up close, the sigh, the red rims, the dizzy stars
  top(S.lelah + 0.1, "top text: LAMA-LAMA");
  add(W.capek, "sigh", 0.35, "capek: heavy lids");
  add(W.merah, "steam-hiss", 0.2, "merah: the rims go red");
  add(W.pusing, "music-box", 0.25, "pusing: the dizzy stars circle his head");
  // hasil: silence 15.28 to 15.78, then the slam with the loudest sound; the stars burst; eyes shut; the snore; the muscle lets go; bright eyes; the stamp
  add(SLAM + 0.02, "stomp", 0.9, "the turn: the book slams shut");
  add(SLAM + 0.17, "balloon-pop", 0.3, "the dizzy stars burst");
  top(16.35, "top text: MITOS");
  add(W.dipejamkan, "gong-soft", 0.22, "dipejamkan: he leans back, eyes shut");
  add(W.istirahat, "snore", 0.3, "istirahat: the Zs float up");
  tag(W.ototnya, "tag: otot kendur");
  add(W.matanya2, "xylophone-c", 0.3, "Matanya: the eyes open bright");
  add(W.tidak - 0.03, "bonk", 0.5, "tidak rusak: the MITOS stamp lands");
  // minus: the eye-test room, the chart blurs, the eyeball grows long, the light falls short of the retina
  top(S.minus + 0.05, "top text: MATA MINUS");
  add(W.minus, "eraser-rub", 0.25, "minus: the far rows of the chart blur");
  tag(W.bola, "tag: bola mata");
  add(W.tumbuh, "rubber-band-twang", 0.3, "tumbuh terlalu panjang: the eyeball stretches");
  push(25.2, "the camera pushes to the stretched eyeball");
  add(W.cahaya, "vibraphone", 0.22, "cahaya: the light runs from the chart");
  add(W.jatuh, "can-tap", 0.35, "jatuh: the light meets in front of the retina");
  tag(W.retina, "tag: retina");
  // luar: the field, the kick, the goalkeeper jumps, the chip; the hook comes back for the loop
  top(S.luar + 0.05, "top text: YANG MEMBANTU");
  add(28.7, "dog-bark", 0.12, "the field: a dog far off");
  add(W.main, "claves", 0.4, "main: the boy kicks the ball");
  add(W.luar + 0.2, "tiny-step", 0.3, "the goalkeeper jumps");
  add(W.jarang - 0.05, "cowbell", 0.38, "chip: jarang minus");
  add(S.outro + 0.05, "kalimba-a", 0.22, "the hook frame comes back for the loop");
  return ev.sort((a, b) => a.t - b.t);
}
