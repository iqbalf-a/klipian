import type { StoryT } from "../../src/schema.ts";
// signature-moment: lewat | rowing with soup spoon
export function makePlan(story: StoryT) {
  const total = story.duration,
    outro = total - story.beats.at(-1)!.dur,
    sting = story.beats[0].dur;
  return {
    m: { sting, stingEnd: sting, react: NaN, outro, end: total },
    total,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
