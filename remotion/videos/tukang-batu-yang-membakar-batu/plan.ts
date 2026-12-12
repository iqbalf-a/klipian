/* Tukang Batu yang Membakar Batu Bata Berhari-hari Tanpa Henti — the timing of this video (pure: no React here). The beats come from story.json (retimed to
   the voice); nothing is hard-coded here. Ricks has no sting (B46 l): `m.sting` is only the end of the hook; the outro is the loop-back. */
import type { StoryT } from "../../src/schema.ts";

// signature-moment: uji | Somad's sun-dried stack slumps into brown mud in the morning light: the top courses slide, the stack sags and spreads, a splash of mud (a hit-stop, an impact frame, focus lines), Mardi's red stack stands next to it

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

/** The hero's box at time t, in the 1080 px frame (x, y, w, h): the brick maker and his clamp are drawn in 3D, so no declared box. */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
