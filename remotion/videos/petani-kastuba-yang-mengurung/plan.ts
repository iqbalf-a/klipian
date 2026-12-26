/* Petani Kastuba yang Mengurung Bunganya di Tempat Gelap: the timing of this video (pure). The beats come from story.json (timed to the voice); ricks has no sting,
   so `m.sting` is only the end of the hook; the outro is the loop-back. */
import type { StoryT } from "../../src/schema.ts";

// signature-moment: senter | from inside the closed black shed, a torch beam cuts across the plants that were counting the night

export function makePlan(story: StoryT) {
  const r3 = (x: number) => Math.round(x * 1000) / 1000, starts = story.beats.map((_, i) => r3(story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0)));
  const total = r3(story.beats.reduce((a, b) => a + b.dur, 0)), hookEnd = starts[1] ?? 0, outro = total - (story.beats.at(-1)?.dur ?? 0);
  return {
    m: { sting: hookEnd, stingEnd: hookEnd, react: NaN, outro, end: total }, total,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[], labels: [] as { to: number; text: string }[],
  };
}
/** the people and the plants are drawn in 3D, so no declared box */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
