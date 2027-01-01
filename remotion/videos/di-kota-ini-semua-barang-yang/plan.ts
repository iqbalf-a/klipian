import type { StoryT } from "../../src/schema.ts";
// signature-moment: hujan | two meteor currents cross
export function makePlan(story: StoryT) {
  const total = story.duration,
    hook = story.beats[0].dur,
    outro = total - story.beats.at(-1)!.dur;
  return {
    total,
    m: { sting: hook, stingEnd: hook, outro, end: total, react: NaN },
    tops: [] as { b: number; headline: string }[],
    labels: [] as { to: number; text: string }[],
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
  };
}
export const HERO_BOX_AT = () => ({ x: 540, y: 960, w: 798, h: 1160 });
