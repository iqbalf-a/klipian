import type { StoryT } from "../../src/schema.ts";

// signature-moment: cek | garis cokelat mengalir dari bekas paku

export function makePlan(story: StoryT) {
  const r3 = (x: number) => Math.round(x * 1000) / 1000;          // float sums of the beats, back to the story's own 3 decimals
  const starts = story.beats.map((_, i) => r3(story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0)));
  const total = r3(story.beats.reduce((a, b) => a + b.dur, 0));
  const hookEnd = starts[1] ?? 0;
  const outro = total - (story.beats.at(-1)?.dur ?? 0);           // the loop-back outro is the last beat
  const m = { sting: hookEnd, stingEnd: hookEnd, react: NaN, outro, end: total };
  return {
    m, total,
    // 0 at the start, 1 in the loop-back: the scene is the first beat's again at the end (the loop)
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
