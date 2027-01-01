/* Cuma Mau ke Warung 2: the timing of this video (pure: no React here). The beats come from story.json (retimed to the voice), the hits from jam.ts. No sting (B132), the outro is the loop-back. */
import type { StoryT } from "../../src/schema.ts";

// signature-moment: hasil | round the whole machine in front of the shut shop, every man on his place, the bell rings

export function makePlan(story: StoryT) {
  const total = Math.round(story.beats.reduce((a, b) => a + b.dur, 0) * 100) / 100, outro = total - (story.beats.at(-1)?.dur ?? 0);
  return {
    m: { sting: NaN, stingEnd: NaN, react: NaN, outro, end: total }, total,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame: the world is drawn in 3D, so no declared box. */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
