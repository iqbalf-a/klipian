import type { StoryT } from "../../src/schema.ts";
// signature-moment: potret | tuna reverse forced perspective
export function makePlan(story: StoryT) {
  const total = story.duration,
    outro = total - story.beats.at(-1)!.dur,
    sting = story.beats[0].dur;
  return {
    total,
    m: { sting, stingEnd: sting, outro, end: total, react: NaN },
    tops: [] as { b: number; headline: string }[],
    labels: [] as { to: number; text: string }[],
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
  };
}
export const HERO_BOX_AT = () => ({ x: 540, y: 945, w: 790, h: 1180 });
