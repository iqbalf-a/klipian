/* Apakah menelan permen karet menempel di perut tujuh tahun? — the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time below is a
   word time of words.json. Six places side by side in one world (B75): the plain yellow hook frame with the wad, the stomach, the shoe against the gut wall, the small intestine,
   the doctor's screen, the end of the tube with the two bars. The camera pushes inside a place and whips between places. The hook is plain yellow with one big wad; it fades into the stomach and comes
   back for the loop (B41).
   // signature-moment: hasil | the 7 years bar overflows */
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

/** Beat starts in seconds (the voice: the first word of each beat). */
export const S = { hook: 0, sting: 2.18, karet: 3.28, lambung: 8.16, nempel: 15.02, usus: 21.32, dokter: 27.32, hasil: 33.0, tips: 41.24, outro: 47.3, end: 48.0 };
/** The x of each place in the world (each place is a 1080 px wide room; the shoe and the gut wall are two rooms side by side). */
export const PLACE = { stomach: 2000, shoe: 4200, wall: 5280, gut: 7400, clinic: 9600, end: 11800 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  karet: 3.28, asam: 6.02, hancur: 7.02, lambung: 8.84, menahan: 9.8, jam: 13.9,
  sepatu: 15.42, kuat: 16.94, dinding: 17.86, tidak: 19.48, sama: 20.1,
  otot: 21.32, meremas: 22.28, mendorong: 22.96, berjalan: 24.48, sisa: 25.5,
  dokter: 27.64, belum: 29.26, ketemu: 30.46, lambungDok: 31.92,
  empat: 33.72, jamHasil: 34.1, tinja: 35.82, tujuh: 37.12, hari: 38.9, mitos: 40.02,
  tiap: 42.54, menumpuk: 44.0, menyumbat: 44.68, kebiasaan: 46.72,
};

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. */
export const ZOOM: Key[] = [
  { t: 0, v: 1 }, { t: 3.28, v: 1 }, { t: 6.4, v: 1.12 }, { t: 8.16, v: 1.12 }, { t: 10.5, v: 1.3 }, { t: 14.4, v: 1.3 }, { t: 15.02, v: 1 },
  { t: 17.0, v: 1.12 }, { t: 17.3, v: 1 }, { t: 20.9, v: 1.15 }, { t: 21.3, v: 1 }, { t: 26.8, v: 1.18 }, { t: 27.3, v: 1 }, { t: 32.4, v: 1.1 }, { t: 32.95, v: 1 },
  { t: 39.6, v: 1 }, { t: 40.2, v: 1.1 }, { t: 41.0, v: 1.1 }, { t: 41.6, v: 1 }, { t: 46.0, v: 1.1 }, { t: 47.3, v: 1 }, { t: 48, v: 1 },
];
export const CX: Key[] = [
  { t: 0, v: PLACE.stomach + 540 }, { t: 8.16, v: PLACE.stomach + 540 }, { t: 12.4, v: PLACE.stomach + 760 }, { t: 14.4, v: PLACE.stomach + 760 }, { t: 14.9, v: PLACE.shoe + 540 },
  { t: 17.2, v: PLACE.shoe + 540 }, { t: 17.9, v: PLACE.wall + 540 }, { t: 20.9, v: PLACE.wall + 540 }, { t: 21.4, v: PLACE.gut + 540 }, { t: 24.5, v: PLACE.gut + 760 }, { t: 27.0, v: PLACE.gut + 760 },
  { t: 27.5, v: PLACE.clinic + 540 }, { t: 32.8, v: PLACE.clinic + 540 }, { t: 33.3, v: PLACE.end + 540 }, { t: 41.0, v: PLACE.end + 540 }, { t: 41.6, v: PLACE.gut + 540 }, { t: 48, v: PLACE.gut + 540 },
];
export const CY: Key[] = [
  { t: 0, v: 960 }, { t: 3.28, v: 960 }, { t: 6.4, v: 1000 }, { t: 8.16, v: 1000 }, { t: 10.5, v: 1180 }, { t: 14.4, v: 1180 }, { t: 15.02, v: 960 }, { t: 48, v: 960 },
];
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the plain yellow hook frame with the big wad, 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = [{ t: 0, v: 1 }, { t: 2.4, v: 1 }, { t: 3.2, v: 0 }, { t: 47.0, v: 0 }, { t: 47.7, v: 1 }, { t: 48, v: 1 }];
export const hookAt = (t: number) => through(HOOK_KEYS, t);
export const HERO = { x: 540, y: 1020, s: 3.4 };                  // the wad is about 240 units wide: 3.4 -> 816 px (76 % of the width)
/** Where the big wad of the hook is: it shrinks toward the stomach pose as the yellow frame fades (and back for the loop). */
export const wadPose = (h: number) => ({ x: 540, y: 860 + (HERO.y - 860) * h, s: HERO.s * (0.34 + 0.66 * h) });

/** B71 b: the one breath. The ambient time stands still while the doctor looks at the empty screen (the voice leaves a beat), then catches up at double speed. */
export const HOLD = { a: 32.2, b: 32.95 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

/** Things on the screen (seconds). */
export const CARDS = {
  kar: { a: 3.6, out: 7.9 }, jam: { a: 13.9, out: 15.0 }, tempel: { a: 16.9, out: 17.9 }, lepas: { a: 19.6, out: 21.0 },
  scope: { a: 29.3, out: 32.9 }, jam40: { a: 33.72, out: 37.0 }, tahun7: { a: 37.12, out: 40.0 }, stamp: { a: 40.02, out: 41.0 },
  tiap: { a: 42.54, out: 47.0 },
};
/** The wad (x in its own place) and the bits of food. */
export const WAD_STOMACH: Key[] = [{ t: 3.0, v: 540 }, { t: 8.16, v: 540 }, { t: 12.2, v: 600 }, { t: 14.2, v: 860 }, { t: 14.9, v: 1000 }];
export const WAD_WALL: Key[] = [{ t: 17.9, v: 140 }, { t: 21.0, v: 960 }];
export const WAD_GUT: Key[] = [{ t: 21.3, v: 120 }, { t: 24.4, v: 520 }, { t: 27.2, v: 900 }];
export const WAD_END: Key[] = [{ t: 33.0, v: 120 }, { t: 35.9, v: 540 }, { t: 36.8, v: 960 }];

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const sting = starts[1] ?? 0;                                   // must 1: the "Intip yuk!" sting is the second beat
  const outro = starts.at(-1) ?? total;                           // must 2: the loop-back outro is the last beat
  const m = { sting, stingEnd: sting + (story.beats[1]?.dur ?? 1), react: NaN, outro, end: total };
  return {
    m, total, starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame: the wad, big at the hook, its own size inside the world. */
export const HERO_BOX_AT = (t: number) => {
  const p = wadPose(hookAt(t));
  return { x: p.x, y: p.y, w: 240 * p.s, h: 170 * p.s };
};
