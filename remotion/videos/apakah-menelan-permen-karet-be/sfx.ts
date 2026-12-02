/* The sound of "Apakah menelan permen karet menempel di perut tujuh tahun?" (48 s), written by hand against the scenes: a sound on the frame of every headline, whip, card, acid drop,
   squeeze, bubble, bar and the stamp. Names only from the locked catalog (src/catalog.ts). B60: names that none of the 10 most recent videos uses, no name on more than a quarter of the
   events, the channel jingles are the only fixed names. B71 a: no event in the 0.5 s before the turn (the bar of 7 years starts at 37.12, the stamp at 40.02) and the first sound after
   the silence is the strongest of the video. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { CARDS, S, W, makePlan } from "./plan.ts";

export const music = { track: "bed-sparkle", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, extra: Partial<SfxEvent> = {}) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol: 1, why, ...extra });

  // hook: the claim lands on frame 0, the wad wobbles
  add(0.05, "typing", "the claim lands on frame 0", { vol: 0.5 });
  add(0.9, "stick-creak", "the huge wad stretches", { vol: 0.4 });
  add(1.7, "plip-hi", "a pop of the gum", { vol: 0.45 });
  add(m.sting, "jingle-sting", "Intip yuk!", { vol: 0.7 });
  add(2.6, "sweep-pop", "the yellow frame opens onto the stomach", { vol: 0.6 });
  // karet: acid does not hurt the wad
  add(S.karet + 0.05, "typing", "headline of karet", { vol: 0.4 });
  add(CARDS.kar.a, "ding-long", "the card: gum base", { vol: 0.35 });
  add(W.asam, "plip-mid", "the first acid drop", { vol: 0.5 });
  add(6.9, "plip-lo", "a drop slides off", { vol: 0.45 });
  add(7.8, "plip-hi", "a drop slides off", { vol: 0.45 });
  // lambung: it leaves within hours
  add(S.lambung + 0.05, "typing", "headline of lambung", { vol: 0.4 });
  add(9.0, "log-drum-mid", "the stomach walls squeeze", { vol: 0.5 });
  add(10.4, "fabric-flap", "the camera pushes toward the exit", { vol: 0.6 });
  add(11.3, "log-drum-lo", "the walls squeeze again", { vol: 0.5 });
  add(12.6, "crunch", "the food shifts toward the exit", { vol: 0.4 });
  add(CARDS.jam.a, "tiny-step", "the hours card", { vol: 0.5 });
  add(14.2, "brick-tumble", "the wad rolls into the ring", { vol: 0.4 });
  // nempel: sticks to the shoe, not to the gut
  add(S.nempel + 0.05, "typing", "headline of nempel", { vol: 0.4 });
  add(15.5, "stick-creak", "the wad stretches on the sole", { vol: 0.5 });
  add(16.4, "brick-click", "the shoe lifts, the strings pull", { vol: 0.4 });
  add(CARDS.tempel.a, "ding-long", "the card: sticks strongly", { vol: 0.35 });
  add(17.6, "sweep-pop", "the camera whips to the gut wall", { vol: 0.55 });
  add(18.9, "plip-mid", "the wad rolls along the wall", { vol: 0.4 });
  add(WT_TIDAK, "brick-clack", "a cross: it does not stick", { vol: 0.5 });
  add(20.4, "plip-lo", "the wad rolls on", { vol: 0.4 });
  // usus: the muscle wave
  add(S.usus + 0.05, "typing", "headline of usus", { vol: 0.4 });
  add(W.meremas, "log-drum-lo", "the first squeeze", { vol: 0.65 });
  add(23.4, "deep-rumble", "the wave rolls", { vol: 0.5 });
  add(24.2, "log-drum-mid", "the next squeeze", { vol: 0.5 });
  add(25.0, "tiny-step", "the food bits move on", { vol: 0.4 });
  add(26.0, "log-drum-hi", "a squeeze", { vol: 0.5 });
  // dokter: nothing found
  add(S.dokter + 0.05, "typing", "headline of dokter", { vol: 0.4 });
  add(28.6, "fabric-flap", "the doctor turns to the screen", { vol: 0.5 });
  add(W.ketemu, "ding-long", "the label: no gum", { vol: 0.4 });
  add(31.0, "cricket", "the hush before the turn", { vol: 0.35 });
  // hasil: the silence before the turn is 32.5 to 33.0, the whip is the strongest sound
  add(S.hasil + 0.03, "sweep-pop", "the whip to the end of the tube", { vol: 1.0 });
  add(S.hasil + 0.5, "typing", "headline of hasil", { vol: 0.4 });
  add(W.empat, "ding-long", "the 40 hours card", { vol: 0.35 });
  add(35.0, "log-drum-mid", "the last squeeze", { vol: 0.5 });
  add(36.6, "brick-tumble", "the wad leaves the tube", { vol: 0.5 });
  add(W.tujuh, "stick-creak", "the 7 years bar starts to grow", { vol: 0.45 });
  add(38.0, "purr-hum", "the bar keeps growing", { vol: 0.4 });
  add(39.2, "deep-rumble", "the bar runs out of frame", { vol: 0.5 });
  add(W.mitos, "brick-clack", "the MITOS stamp lands", { vol: 0.9 });
  // tips: every day piles up
  add(41.0, "fabric-flap", "the camera whips back to the tube", { vol: 0.6 });
  add(S.tips + 0.2, "typing", "headline of tips", { vol: 0.4 });
  for (const [i, a] of [42.54, 43.04, 43.54, 44.04, 44.54].entries()) add(a, i % 2 ? "plip-lo" : "plip-mid", "a wad piles up", { vol: 0.45 });
  add(W.menyumbat, "brick-click", "the warning ring", { vol: 0.5 });
  add(46.4, "brick-tumble", "the claim comes back", { vol: 0.4 });
  add(m.outro, "jingle-outro", "the loop", { vol: 0.6 });
  return ev;
}
const WT_TIDAK = W.tidak;
