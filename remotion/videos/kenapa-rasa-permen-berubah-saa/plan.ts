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

// signature-moment: jawab | aroma rounds palate
export const S={hook:0,bantah:3.4,lomba:7.08,tebak:11.14,ragu:15.81,balik:21.14,jawab:27.24,akhir:33.99,outro:36.22,end:36.92};
export const WHIPS=[10.79,18.22,20.79,26.89,33.07];
export const BREATH=[26.39,26.89];
export const PLACE={stage:0,taste:1080,nose:-1080};
const CAM:[number,number,number,number][]=[
 [0,1,540,960],[4.13,1,540,960],[5.92,1.12,571,1010],[7.08,1,540,960],
 [8.26,1,540,960],[10.79,1.12,544,1030],[11.14,1,1620,960],
 [12.4,1,1620,960],[14.72,1.23,1620,1010],[16.2,1.1,1620,965],[18.22,1.19,1620,956],
 [18.57,1,540,960],[19.55,1.14,510,1000],[20.79,1,540,960],
 [21.14,1,1620,960],[22.6,1.13,1620,978],[24.51,1.26,1620,1010],[26.39,1,1620,960],[26.89,1,1620,960],
 [27.24,1,-540,960],[28.6,1,-540,960],[30.38,1.26,-589,1017],[32.76,1.04,-540,990],[33.07,1.04,-540,990],
 [33.42,1,540,960],[34.5,1,540,960],[36.22,1.14,579,1000],[36.92,1.14,579,1000]
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });
export const HOOK_KEYS: Key[] = k([0, 1], [2.88, 1], [3.4, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1120, w: 810 };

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

/** The hero's box at time t, in the 1080 px frame: the wrapped candy. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 340 * (0.3 + 0.7 * h) };
};
