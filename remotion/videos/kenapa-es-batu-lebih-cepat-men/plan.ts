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

// signature-moment: jawab | heat reverses direction
export const S={hook:0,bantah:3.56,taruhan:8.16,uji:13.41,yakin:18.7,balik:23.55,jawab:27.18,akhir:35.33,outro:38.53,end:39.23};
export const WHIPS=[13.06,19.96,23.2,26.83,34.98];
export const BREATH=[26.25,26.83];
export const PLACE={veranda:0,race:1080,heat:-1080};
const CAM:[number,number,number,number][]=[
 [0,1,540,960],[4.91,1,540,960],[6.83,1.12,565,1016],[8.16,1,540,960],
 [9.6,1,540,960],[11.88,1.13,522,1010],[13.06,1,540,960],
 [13.41,1,1620,960],[14.9,1,1620,960],[17.44,1.05,1620,975],[19.96,1,1620,960],
 [20.31,1,540,960],[21.02,1,540,960],[22.69,1.15,540,1025],[23.2,1.15,540,1025],
 [23.55,1,1620,960],[24.67,1,1620,960],[26.25,1.17,1653,1050],[26.83,1.17,1653,1050],
 [27.18,1,-540,960],[28.46,1,-540,960],[30.85,1.19,-591,1030],[32.54,1.16,-602,1010],
 [34.45,1.21,-488,1040],[34.98,1.21,-488,1040],[35.33,1,540,960],[36.26,1.12,540,990],[38.5,1,540,960],[39.23,1,540,960]
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });
export const HOOK_KEYS: Key[] = k([0, 1], [3.04, 1], [3.56, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1150, w: 824 };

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

/** The hero's box at time t, in the 1080 px frame: the ice and tray. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 560 * (0.3 + 0.7 * h) };
};
export const melt=(t:number,metal:boolean)=>at(metal?[[18.94,0],[20,.06],[23.55,.22],[24.34,.45],[25.54,1]]:[[18.94,0],[23.55,.06],[25.54,.14],[38.53,.35]],t);
