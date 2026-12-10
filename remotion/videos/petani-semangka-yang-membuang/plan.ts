/* Petani Semangka yang Membuang Buah Mudanya — the timing of this video (pure: no React here). The beats come from story.json (retimed to the
   voice); nothing is hard-coded here. Ricks has no sting (B46 l): `m.sting` is only the end of the hook; the outro is the loop-back. */
import type { StoryT } from "../../src/schema.ts";

// signature-moment: uji | Pak Wiryo's giant melon slams onto the scale: the platform bottoms out, the display jumps to six, the hall jumps (a hit-stop, an impact frame, a burst, focus lines)

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const hookEnd = starts[1] ?? 0;
  const outro = starts.at(-1) ?? total;                           // the loop-back outro is the last beat
  const m = { sting: hookEnd, stingEnd: hookEnd, react: NaN, outro, end: total };
  return {
    m, total,
    // 0 at the start, 1 in the loop-back: the scene is the first beat's again at the end (the loop)
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y, w, h): the seller and his gerobak are drawn in 3D, so no declared box. */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: 0, h: 0 });
