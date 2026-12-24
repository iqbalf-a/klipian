import type { StoryT } from "../../src/schema.ts";
// signature-moment: langit | dua telapak menahan jeruk sebesar rumah
export function makePlan(story: StoryT) {
  const total = story.duration,
    outro = total - story.beats.at(-1)!.dur;
  return {
    total,
    m: {
      sting: story.beats[0].dur,
      stingEnd: story.beats[0].dur,
      react: NaN,
      outro,
      end: total,
    },
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
