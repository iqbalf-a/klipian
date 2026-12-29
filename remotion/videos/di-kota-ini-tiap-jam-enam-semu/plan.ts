import type { StoryT } from "../../src/schema.ts";
// signature-moment: karpet | unveiling the mirrored plaza
export function makePlan(s: StoryT) {
  const total = s.duration,
    outro = total - s.beats.at(-1)!.dur,
    sting = s.beats[0].dur;
  return {
    total,
    m: { outro, sting, stingEnd: sting, end: total, react: NaN },
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}
export const HERO_BOX_AT = () => ({ x: 540, y: 950, w: 782, h: 1320 });
