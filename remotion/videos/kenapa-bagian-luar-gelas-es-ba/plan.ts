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

// signature-moment: jawab | the wiped glass beads up again
export const S={hook:0,bantah:4.61,sirup:10.11,petunjuk:18.17,uji:23.62,balik:29.6,jawab:35.69,akhir:41.15,outro:45.35,end:46.06};
export const WHIPS=[9.76,23.27,35.34,40.8];
export const BREATH=[31.65,32.25];
export const PLACE={desk:0,paper:1080,dew:-1080};
const CAM:[number,number,number,number][]=[
 [0,1,540,960],[5.6,1,540,960],[7.46,1.12,586,1000],[9.76,1,540,960],
 [10.11,1,1620,960],[12,1,1620,960],[15.33,1.16,1689,1050],[17.5,1,1620,960],
 [19.33,1,1620,960],[22.44,1.47,1450,1000],[23.27,1.47,1450,1000],
 [23.62,1,540,960],[25.6,1,540,960],[27.17,1.18,474,1000],[28.8,1.19,614,1030],
 [30.2,1.21,540,1030],[32.3,1.21,540,1030],[34.65,1.23,563,1060],[35.34,1.23,563,1060],
 [35.69,1,-540,960],[37,1,-540,960],[40.8,1.47,-545,1050],
 [41.15,1,540,960],[42.7,1,540,960],[44.72,1.1,575,1030],[46.06,1,540,960]
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });
export const HOOK_KEYS: Key[] = k([0, 1], [4.09, 1], [4.61, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1640, w: 760 };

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

/** The hero's box at time t, in the 1080 px frame: the glass, big at the hook, then it fades with the table. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * (0.3 + 0.7 * h) };
};
