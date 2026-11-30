/* Kenapa pusing saat berdiri tiba-tiba? — the timing and the camera of this video (pure: no React). Look 2d (B28), dongeng (B47), 100 s (B74: the voice decides the real length).
   The story: Kak Laras makes every customer count three before standing up; Galih calls it a myth, jumps up after twenty minutes in the chair and his vision goes dark;
   the fact: standing pulls half to one litre of blood into the legs and belly, sensors in the neck and chest make the heart and the veins push it back up, which takes a few seconds.
   Places (B75): three, side by side in one world: the barbershop (x 0), the body's vessel map (PLACE.body) and the neck and chest close-up (PLACE.sens); the camera whips at 63.4, 75.2 and 88.2.
   The hook is a plain blue frame with the empty barber chair at about 75 % of the width; the camera pulls back into the shop (B44) and comes back for the loop (B41).
   // signature-moment: turun | barber pole becomes bloodstream */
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
const k3 = (rows: [number, number, number, number][]) => ({
  z: rows.map(([t, z]) => ({ t, v: z })), x: rows.map(([t, , x]) => ({ t, v: x })), y: rows.map(([t, , , y]) => ({ t, v: y })),
});

/** The world is the 1080 x 1920 frame at zoom 1; feet stand on FY. */
export const FY = 1500;
/** The barber chair (its centre x, the seat top, the footrest). */
export const CHAIR = { x: 540, seat: 1330, foot: 1458, w: 320 };
export const CAST = { laras: { x: 300, u: 116 }, galih: { u: 96 }, opa: { x: 930, u: 92 }, adik: { u: 74 } };
/** B75: three places side by side; the camera whips between them. */
export const PLACE = { body: 2900, sens: 5800 };

/** The camera: [t, zoom, x, y]. The feet always stay above the caption band in the shop.
    // MOVE: hook hold, pull back, push on the chair, pan to Galih, pull to the bench, push on Opa, push on Galih, pan to Opa, push into the pole, whip, slow push down the body, whip, slow push, whip, push back to the chair. */
const CAM = k3([
  [0, 2.4, 540, 1114], [2.8, 2.4, 540, 1114], [4.6, 1, 540, 960],
  [6.2, 1, 540, 960], [9.0, 1.22, 470, 1100], [16, 1.22, 470, 1100],
  [17.4, 1.3, 590, 1080], [28, 1.3, 590, 1080],
  [29.4, 1.05, 640, 1010], [33.2, 1.05, 640, 1010], [34.6, 1.3, 860, 1090], [38.0, 1.3, 860, 1090],
  [39.6, 1.28, 560, 1090], [52, 1.28, 560, 1090],
  [53.0, 1.2, 720, 1080], [62.3, 1.2, 720, 1080], [63.2, 3.2, 125, 800], [63.39, 3.3, 125, 820],
  [63.4, 1, PLACE.body + 540, 960], [74.8, 1.06, PLACE.body + 540, 990], [75.19, 1.07, PLACE.body + 540, 995],
  [75.2, 1, PLACE.sens + 540, 960], [87.8, 1.06, PLACE.sens + 540, 990], [88.19, 1.07, PLACE.sens + 540, 995],
  [88.2, 1.18, 600, 1080], [96, 1.18, 600, 1080],
  [98.6, 2.4, 540, 1114], [100, 2.4, 540, 1114],
]);
/** The whips (B68): the cut sits under the blur peak. */
export const WHIPS = [63.4, 75.2, 88.2];
/** A whip jumps between places on its peak frame (the keys at W - 0.01 and W), so the camera never glides across the empty world between them. */
export const camAt = (t: number) => ({ z: through(CAM.z, t), x: through(CAM.x, t), y: through(CAM.y, t) });
export const whipAt = (t: number) => WHIPS.reduce((m, w) => Math.max(m, 1 - Math.min(1, Math.abs(t - w) / 0.2)), 0);

/** 1 = the plain blue hook frame with the empty chair, 0 = the shop. It comes back for the loop. */
export const HOOK_KEYS: Key[] = [{ t: 0, v: 1 }, { t: 2.8, v: 1 }, { t: 4.4, v: 0 }, { t: 96.2, v: 0 }, { t: 98.6, v: 1 }, { t: 100, v: 1 }];
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hero box (the chair, 320 x 480 world units) at t, in the 1080 px frame. */
export const HERO_BOX_AT = (t: number) => {
  const c = camAt(t);
  return { x: 540 + (CHAIR.x - c.x) * c.z, y: 960 + (1260 - c.y) * c.z, w: CHAIR.w * c.z, h: 480 * c.z };
};

/** B71 b: the one breath ("Galih bengong"): the ambient time stands still, then catches up at double speed. */
export const HOLD = { a: 57.2, b: 58.7 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

/** Story events (seconds of the video), each on its word. */
export const EV = {
  sign: 9.4, awet: { a: 10.4, b: 13.6 }, taps: [14.5, 15.0, 15.5],
  phone: 18.2, bubbleG: { a: 20.6, b: 24.2 }, shrug: 24.8, bubbleL: { a: 26.4, b: 28.4 },
  timer: { a: 28.2, b: 37.6 }, legs: 31.2, opaGrin: 34.0,
  cape: 40.0, stand: 41.0, dark: { a: 42.4, peak: 43.8, b: 50.4 }, sparks: { a: 43.2, b: 48.6 }, wobble: { a: 44.6, b: 47.6 }, grab: 46.4, heart: { a: 47.6, b: 50.6 }, detik: { a: 49.0, b: 51.8 },
  laugh: 52.3, bubbleO: { a: 54.8, b: 57.2 }, bengong: 57.2, scissors: { a: 59.2, b: 62.2 }, heartIcon: { a: 61.6, b: 62.4 },
  rise: { a: 63.6, b: 64.6 }, gravity: 65.0, jug: { a: 66.2, b: 68.6 }, liter: { a: 66.0, b: 74.6 }, pool: { a: 68.4, b: 71.4 }, brain: { a: 71.6, b: 73.4 }, otak: { a: 71.8, b: 74.8 },
  sens: [75.8, 76.6], up: { a: 78.0, b: 79.4 }, down: { a: 79.6, b: 80.2 }, fast: 80.2, squeeze: 82.2, push: 83.8, wait: { a: 85.4, b: 87.8 },
  week: { a: 88.6, b: 91.0 }, taps2: [94.4, 94.9, 95.4], stand2: 95.6,
};

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const sting = starts[1] ?? 0;
  const outro = starts.at(-1) ?? total;
  const m = { sting, stingEnd: sting + (story.beats[1]?.dur ?? 1), react: NaN, outro, end: total };
  return {
    m, total, starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}
