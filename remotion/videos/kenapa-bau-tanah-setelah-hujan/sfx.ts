/* The sound of "Kenapa bau tanah setelah hujan terasa segar" (57 s), written by hand against the scenes: a sound on the frame of every headline, whip, tag, card, drop, bubble, burst,
   mist, sniff and signal. Names only from the locked catalog (src/catalog.ts). B60: only names that none of the 10 most recent videos uses. The free pool is 12 names (chime, chime-bright,
   switch, stream-trickle, slurp, car-horn, wind-gust, error-buzz, balloon-pop, brick-click-lo, brick-clack-hi, quindar-tone), so no name carries more than a quarter of the
   events and the video asks ian to add sounds to the catalog (B60 c). B71 a: no event in the 0.5 s before the turn (the bubbles swell at 20.12) and the first sound after the silence is the
   strongest of the video. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { CARDS, S, W, makePlan } from "./plan.ts";

export const music = { track: "bed-rainy", level: 0.8 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  void makePlan;
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });

  // hook: the claim lands on frame 0, the drop falls on the clod, scent rises
  add(0.05, "switch", 0.5, "the claim lands on frame 0");
  add(0.55, "stream-trickle", 0.35, "the drop falls");
  add(1.55, "brick-click-lo", 0.5, "the drop lands on the clod");
  add(2.1, "wind-gust", 0.25, "the scent rises");
  add(3.1, "quindar-tone", 0.3, "the yellow frame opens onto the ground");
  // kering: the bacteria make geosmin
  add(S.kering + 0.05, "switch", 0.4, "headline of kering");
  add(W.kemarau + 0.1, "brick-clack-hi", 0.4, "the dry ground cracks");
  add(W.bakteri, "quindar-tone", 0.35, "the colonies start to grow");
  add(5.9, "brick-click-lo", 0.4, "a filament reaches out");
  add(CARDS.strepto.a, "switch", 0.4, "tag: Streptomyces");
  add(W.membuat + 0.05, "brick-click-lo", 0.4, "geosmin dots pop out");
  add(CARDS.geo.a, "chime", 0.5, "tag: geosmin");
  add(9.0, "brick-clack-hi", 0.35, "a dot hops");
  add(W.menumpuk, "brick-clack-hi", 0.35, "the dots drift into the pores");
  add(10.5, "brick-click-lo", 0.35, "the dots settle");
  add(11.2, "wind-gust", 0.55, "whip to the drop");
  // tetes: one drop, a pore, a bubble
  add(S.tetes + 0.05, "switch", 0.4, "headline of tetes");
  add(12.75, "stream-trickle", 0.4, "the drop falls");
  add(W.jatuh, "brick-click-lo", 0.6, "the drop lands on the soil");
  add(CARDS.pori.a, "quindar-tone", 0.35, "tag: pori");
  add(15.5, "brick-clack-hi", 0.35, "air in a pore");
  add(W.menjebak, "stream-trickle", 0.35, "bubbles start to form");
  add(W.gelembung, "chime", 0.4, "card: gelembung");
  add(17.9, "brick-click-lo", 0.3, "a bubble swells");
  add(W.kecil, "quindar-tone", 0.3, "a very small bubble");
  add(19.3, "brick-click-lo", 0.25, "the bubbles reach the top");
  // pecah: the turn (silence 19.62 to 20.12)
  add(20.17, "chime-bright", 1.0, "the turn: the bubbles swell");
  add(W.pecah, "balloon-pop", 0.9, "the bubble bursts");
  add(21.2, "chime-bright", 0.45, "the mist sprays");
  add(W.butiran, "chime", 0.4, "fine droplets");
  add(22.9, "wind-gust", 0.3, "the mist rises into the air");
  add(CARDS.mit.a, "switch", 0.4, "card: MIT");
  add(W.mit, "quindar-tone", 0.3, "MIT named");
  add(W.begitulah + 0.05, "brick-clack-hi", 0.35, "the mist drifts on");
  add(27.7 - 0.5, "wind-gust", 0.55, "whip to the garden bed");
  // ringan: light rain makes more
  add(S.ringan + 0.05, "switch", 0.4, "headline of ringan");
  add(30.0, "stream-trickle", 0.4, "light rain");
  add(W.harum, "chime", 0.4, "more scent");
  add(31.6, "stream-trickle", 0.5, "heavy rain");
  add(CARDS.deras.a, "quindar-tone", 0.3, "card: deras");
  add(CARDS.cepat.a, "switch", 0.4, "inset: too fast");
  add(34.75, "error-buzz", 0.3, "no bubble forms");
  add(35.1, "brick-click-lo", 0.3, "the drop splashes flat");
  add(35.8, "wind-gust", 0.55, "whip to the head");
  // hidung: the nose
  add(S.hidung + 0.05, "switch", 0.4, "headline of hidung");
  add(38.45, "slurp", 0.35, "a sniff");
  add(38.7, "quindar-tone", 0.3, "scent flows into the nose");
  add(CARDS.seratus.a, "chime", 0.5, "card: 100 per triliun");
  add(W.triliun, "quindar-tone", 0.3, "per triliun");
  add(CARDS.satu.a, "chime-bright", 0.7, "one dot among ten billion");
  add(43.2, "brick-click-lo", 0.3, "the one dot pulses");
  add(44.0 - 0.3, "wind-gust", 0.55, "whip into the head");
  // otak: the path to emotion and memory
  add(S.otak + 0.05, "switch", 0.4, "headline of otak");
  add(45.4, "brick-clack-hi", 0.3, "signals run along the nerve");
  add(CARDS.emosi.a, "brick-clack-hi", 0.35, "tag: emosi");
  add(CARDS.ingat.a, "quindar-tone", 0.35, "tag: ingatan");
  add(CARDS.kenang.a, "chime", 0.5, "a memory of rain");
  add(49.5, "stream-trickle", 0.3, "rain on the window");
  add(50.6, "brick-click-lo", 0.3, "the memory settles");
  add(51.0 - 0.3, "wind-gust", 0.5, "whip to the chain");
  // tutup: the chain
  add(S.tutup + 0.05, "switch", 0.4, "headline of tutup");
  add(51.75, "brick-clack-hi", 0.4, "bacteria");
  add(54.3, "quindar-tone", 0.35, "the drop carries it");
  add(55.45, "chime", 0.5, "the nose");
  add(56.0, "chime-bright", 0.4, "the loop closes");
  return ev.sort((a, b) => a.t - b.t);
}
