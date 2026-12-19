// signature-moment: jawab | droplet becomes microscope
export const panCut = 2.03;
export const lensStart = 0.48;

import type {StoryT} from "../../src/schema.ts";
export function makePlan(story: StoryT) {
  let total = 0;
  const starts = story.beats.map(beat => {
    const start = total;
    total = Math.round((total + beat.dur) * 100) / 100;
    return start;
  });
  const outro = starts.at(-1) ?? total;
  return {
    starts, total, m: {outro, end:total},
    tops: story.beats.slice(1,-1).map((beat,i)=>({headline:beat.headline,b:starts[i+2]})),
    loopWeight: (time:number) => {
      const u=Math.min(1,Math.max(0,(time-outro)/.49));
      return u*u*(3-2*u);
    }
  };
}
