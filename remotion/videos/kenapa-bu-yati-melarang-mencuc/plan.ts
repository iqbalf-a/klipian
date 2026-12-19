import type { StoryT } from "../../src/schema.ts";

type Key = { t: number; v: number };
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));
export function through(keys: Key[], t: number): number {
  if (t <= keys[0].t) return keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].t) {
      const a = keys[i - 1], b = keys[i], u = b.t === a.t ? 1 : ease((t - a.t) / (b.t - a.t));
      return a.v + (b.v - a.v) * u;
    }
  }
  return keys[keys.length - 1].v;
}
const k = (...p: [number, number][]): Key[] => p.map(([t, v]) => ({ t, v }));
/** A value through [t, v] pairs with the same easing. */
export const at = (p: [number, number][], t: number) => through(k(...p), t);

// signature-moment: jawab | splash under magnification
export const S={hook:0,bantah:3.56,warung:8.44,titik:15.2,tahan:21.92,jawab:30.42,besok:36.15,outro:40.85,end:41.56};
export const WHIPS=[10.56,30.07,35.8];
export const BREATH=[29.53,30.07];
export const PLACE={stall:0,basin:1080,leaf:2160};
// t, zoom, world centre x, world centre y. B68 crossing time is 0.35 s.
const CAM:[number,number,number,number][]=[
 [0,1,540,960],[3.56,1,540,960],[7.08,1.16,597,1020],[8.44,1,540,960],
 [10.56,1,540,960],[10.91,1,1620,960],[14.9,1.16,1564,987],
 [17.22,1.25,1550,900],[18.9,1.29,1732,1080],[20.7,1.29,1732,1080],
 [21.92,1,1620,960],[24.51,1.1,1590,990],[26.35,1.18,1690,1020],
 [29.5,1.27,1727,1005],[30.07,1.27,1727,1005],
 [30.42,1,2700,960],[32.32,1,2700,960],[35.8,1.21,2700,1035],[36.15,1,540,960],[40.85,1.16,602,1025],[41.56,1.16,602,1025]
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });
export const HOOK_KEYS: Key[] = k([0, 1], [3.04, 1], [3.56, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1150, w: 800 };                         // the prohibition sign's disc: 800 px of 1080 (74 % of the width)

export function makePlan(story: StoryT) {
  const r6 = (x: number) => Math.round(x * 1e6) / 1e6;
  const starts = story.beats.map((_, i) => r6(story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0)));
  const total = r6(story.beats.reduce((a, b) => a + b.dur, 0));
  const sting = starts[1] ?? 0;                                   // no sting beat (B132): the slot right after the hook
  const outro = starts.at(-1) ?? total;                           // must 2: the loop-back outro is the last beat
  const m = { sting, stingEnd: sting, react: NaN, outro, end: total };
  return {
    m, total, starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame: the prohibition sign disc, big at the hook, then it fades with the water texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * (0.3 + 0.7 * h) };
};

// Angles in drawing coordinates. One hand closes the tap, the other stays
// clear of the falling stream. Dito echoes his mother's gesture tomorrow.
export const protest=(t:number)=>at([[3.56,107],[4.6,113],[5.03,173],[5.4,156],[5.91,178],[6.7,142],[7.6,108]],t);
export const closeTap=(t:number)=>at([[11,105],[12,140],[22.9,136],[23.8,194],[24.36,172],[25,108]],t);
export const speech=(t:number,start:number,end:number)=> t>=start && t<end && Math.sin((t-start)*21)>-.32;
export const plateLift=(t:number)=>at([[26.56,0],[27.43,1]],t);
