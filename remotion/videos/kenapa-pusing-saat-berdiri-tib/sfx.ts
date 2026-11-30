/* The sound of "Kenapa pusing saat berdiri tiba-tiba?" (100 s), written by hand against the scenes: a sound on the frame of every headline, bubble, count, tag, cape, jump and signal.
   Names only from the locked catalog (src/catalog.ts); B60: every name is one none of the 10 most recent videos uses (plus the two channel jingles); no name on more than a quarter of the events.
   B71 a: no event in the 0.5 s before the turn ("turun" starts at 63.0) and the first sound after it (slide-whistle-up into the pole, volume 1) is the strongest of the video. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { EV, WHIPS, makePlan } from "./plan.ts";

export const music = { track: "bed-campfire", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, S = P.starts, ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.5) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });

  // hook: the claim on frame 0, the chair, the pull back into the shop
  add(0.05, "photo-flash", "the claim lands on frame 0", 0.5);
  add(1.2, "squeak", "the empty chair turns a hair", 0.3);
  add(3.0, "puff", "the camera pulls back into the shop", 0.45);
  add(m.sting, "jingle-sting", "Intip yuk!", 0.7);
  // aturan
  add(S[2] + 0.05, "marimba", "headline of aturan", 0.35);
  add(5.6, "hum", "the clipper buzzes", 0.3);
  add(6.4, "puff", "the camera pushes on the chair", 0.35);
  add(8.0, "broom-sweep", "hair falls", 0.3);
  add(EV.sign, "box-thump", "the rule board swings", 0.4);
  add(EV.awet.a + 0.02, "bubble-pop", "Laras's bubble", 0.5);
  add(12.2, "click-crack", "a snip", 0.35);
  EV.taps.forEach((a, i) => add(a, "bell-soft", `count ${i + 1}`, 0.45 + i * 0.05));
  // ragu
  add(S[3] + 0.05, "marimba", "headline of ragu", 0.35);
  add(17.0, "puff", "the camera pans to Galih", 0.35);
  add(EV.phone, "fan-switch", "his phone lights up", 0.4);
  add(19.6, "click-crack", "a snip", 0.3);
  add(EV.bubbleG.a + 0.02, "bubble-pop", "Galih's bubble", 0.5);
  add(22.4, "hum", "the clipper again", 0.25);
  add(EV.shrug, "huh", "Laras shrugs", 0.4);
  add(EV.bubbleL.a + 0.02, "bubble-pop", "Laras's bubble", 0.45);
  // cukur
  add(S[4] + 0.05, "marimba", "headline of cukur", 0.35);
  add(EV.timer.a + 0.05, "lighter-flick", "the 20-minute ring", 0.45);
  add(29.6, "puff", "the camera pulls to the bench", 0.35);
  add(30.6, "click-crack", "a snip", 0.3);
  add(EV.legs + 0.02, "plop", "the tag: still legs", 0.4);
  add(32.6, "broom-sweep", "hair falls", 0.3);
  add(EV.opaGrin, "cloth-rustle", "Opa lowers his paper", 0.4);
  add(34.8, "puff", "the camera pushes on Opa", 0.3);
  add(36.2, "hum", "the last buzz", 0.25);
  add(37.6, "lighter-flick", "the ring is full", 0.35);
  // puncak
  add(S[5] + 0.05, "marimba", "headline of puncak", 0.35);
  add(EV.cape, "cloth-rustle", "the cape flies off", 0.55);
  add(EV.stand, "squeak", "the chair as he jumps", 0.5);
  add(EV.stand + 0.45, "footstep", "he lands", 0.5);
  add(EV.dark.a, "tape-stop", "the vision goes dark", 0.55);
  add(EV.sparks.a + 0.05, "sparkle", "stars in his eyes", 0.45);
  add(EV.wobble.a, "rattle", "his knees wobble", 0.4);
  add(45.6, "sparkle", "more stars", 0.3);
  add(EV.grab, "metal-clang", "he grabs the mirror counter", 0.4);
  add(EV.heart.a, "box-thump", "his heart thumps", 0.4);
  add(48.3, "box-thump", "his heart thumps", 0.35);
  add(EV.detik.a, "plop", "the tag: a few seconds", 0.4);
  add(50.4, "level-up", "the vision comes back", 0.45);
  // opa
  add(S[6] + 0.05, "marimba", "headline of opa", 0.35);
  add(EV.laugh, "huh", "Opa chuckles", 0.4);
  add(53.0, "puff", "the camera pans to Opa", 0.3);
  add(EV.bubbleO.a + 0.02, "bubble-pop", "Opa's bubble", 0.5);
  add(EV.bengong, "huh", "Galih is puzzled", 0.35);
  add(EV.scissors.a + 0.02, "plop", "the tag: not for the hair", 0.45);
  add(61.6, "bell-soft", "the tag: for the heart", 0.45);
  // turun: the turn (silence 62.5 to 63.0)
  add(S[7] + 0.02, "slide-whistle-up", "the turn: into the barber pole, the strongest sound", 1.0);
  add(WHIPS[0] + 0.05, "water-pour", "the whip into the body", 0.5);
  add(EV.rise.a, "footstep", "he stands up", 0.4);
  add(EV.gravity, "drip", "gravity pulls", 0.45);
  add(EV.liter.a + 0.02, "plop", "the tag: half to one litre", 0.45);
  add(EV.jug.a, "water-pour", "the jug fills", 0.4);
  add(67.6, "drip", "the jug reaches half", 0.35);
  add(EV.jug.b, "drip", "one litre", 0.4);
  add(EV.pool.a, "bubble-rise", "blood pools in the legs", 0.35);
  add(70.2, "drip", "the legs fill", 0.3);
  add(EV.brain.a, "tape-stop", "the brain dims", 0.4);
  add(EV.otak.a + 0.02, "plop", "the tag: less to the brain", 0.4);
  // sensor
  add(WHIPS[1] + 0.05, "broom-sweep", "the whip to the neck and chest", 0.45);
  add(S[8] + 0.6, "marimba", "headline of sensor", 0.3);
  add(EV.sens[0], "blip-alert", "the neck sensor", 0.45);
  add(EV.sens[1], "blip-alert", "the chest sensor", 0.45);
  add(EV.up.a, "lighter-flick", "signals run up", 0.4);
  add(EV.up.b, "bell-soft", "the brain gets it", 0.4);
  add(EV.down.a, "lighter-flick", "the signal runs down", 0.4);
  add(EV.fast, "engine-rev", "the heart speeds up", 0.45);
  add(EV.squeeze, "rattle", "the leg vein tightens", 0.35);
  add(EV.push, "bubble-rise", "blood goes up", 0.4);
  add(EV.wait.a, "fan-switch", "a few seconds", 0.35);
  add(EV.wait.b - 0.1, "level-up", "the bar is full", 0.45);
  // akhir
  add(WHIPS[2] + 0.05, "broom-sweep", "the whip back to the shop", 0.45);
  add(EV.week.a + 0.02, "plop", "the tag: a week later", 0.4);
  add(89.6, "footstep", "Galih and his sister came in", 0.35);
  add(91.6, "cloth-rustle", "the little sister settles", 0.3);
  EV.taps2.forEach((a, i) => add(a, "bell-soft", `count ${i + 1}`, 0.45 + i * 0.05));
  add(EV.stand2 + 0.1, "footstep", "they stand up slowly", 0.35);
  // the loop-back
  add(96.4, "puff", "the camera goes back to the chair", 0.4);
  add(98.0, "squeak", "the empty chair", 0.3);
  add(m.outro + 0.1, "jingle-outro", "loop-back jingle", 0.8);
  return ev;
}
