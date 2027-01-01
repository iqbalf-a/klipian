import type { StoryT } from "../../src/schema.ts";
// signature-moment: raksasa | slipstream puppet salute
export function makePlan(story: StoryT) {
  const total = story.duration,
    outro = total - story.beats.at(-1)!.dur,
    hook = story.beats[0].dur;
  return {
    total,
    m: { sting: hook, stingEnd: hook, outro, end: total, react: NaN },
    tops: [] as { b: number; headline: string }[],
    labels: [] as { to: number; text: string }[],
    loopWeight: (t: number) => Math.max(0, Math.min(1, (t - outro) / 0.5)),
  };
}
export const HERO_BOX_AT = () => ({ x: 540, y: 960, w: 850, h: 1080 });
