/* Kenapa bau tanah setelah hujan terasa segar — the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time below is a word time of
   words.json. Six places side by side in one world (B75): the dry ground cross-section with its bacteria, the porous surface under one drop (a bubble, a burst, a mist), a garden bed
   under light and heavy rain, a head in profile that sniffs, the inside of that head, and a three-step chain. The camera pushes inside a place and whips between places (B68).
   The hook is a plain yellow frame with one soil clod; it fades into the ground and comes back for the loop (B41).
   // signature-moment: pecah | the bubble bursts into mist
   // motion-exception: a whip between two places runs 0.35 s over 1080 px (B68, B75 a) */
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
export const S = { hook: 0, kering: 3.8, tetes: 11.56, pecah: 20.12, ringan: 28.08, hidung: 36.16, otak: 44.34, tutup: 51.4, outro: 56.26, end: 57 };
/** The left edge of each place in the world (each place is a 1080 px wide room; the rooms touch, so a whip is a pan through the next room). */
export const PLACE = { ground: 1080, micro: 2160, yard: 3240, head: 4320, brain: 5400, chain: 6480 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  kemarau: 4.44, bakteri: 5.32, strepto: 6.52, membuat: 7.58, geosmin: 8.4, menumpuk: 9.46, pori: 10.18, kering: 10.98,
  satu: 12.22, tetes: 13.1, jatuh: 13.74, berpori: 15.12, menjebak: 16.6, gelembung: 17.12, kecil: 18.7,
  pecah: 20.74, butiran: 22.04, udara: 22.94, mit: 24.62, begitulah: 25.62, hidungmu: 27.7,
  ringan: 30.24, harum: 30.9, deras: 31.96, cepat: 34.1, membentuk: 34.68, gelembung2: 35.08,
  hidung: 36.16, peka: 37.52, tercium: 39.0, seratus: 40.12, triliun: 41.3, satu2: 42.22, miliar: 43.2,
  bau: 44.34, jalur: 45.38, otak: 46.3, emosi: 46.9, ingatan: 47.48, jadi: 48.3, wangi: 49.26, kenangan: 50.4,
  bakteri2: 53.44, tetes2: 55.04, hidung2: 55.9,
};

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. */
export const ZOOM: Key[] = [
  { t: 0, v: 1 }, { t: 3.8, v: 1 }, { t: 7.0, v: 1.1 }, { t: 11.2, v: 1.12 }, { t: 11.56, v: 1 },
  { t: 13.6, v: 1.1 }, { t: 15.0, v: 1.1 }, { t: 16.4, v: 1.28 }, { t: 19.6, v: 1.3 }, { t: 21.4, v: 1.05 }, { t: 23.2, v: 1 }, { t: 27.7, v: 1 }, { t: 28.08, v: 1 },
  { t: 31.0, v: 1.04 }, { t: 33.0, v: 1.06 }, { t: 35.8, v: 1.08 }, { t: 36.16, v: 1 },
  { t: 37.4, v: 1.05 }, { t: 38.6, v: 1.3 }, { t: 41.6, v: 1.3 }, { t: 42.1, v: 1.05 }, { t: 44.0, v: 1.05 }, { t: 44.34, v: 1 },
  { t: 47.0, v: 1.12 }, { t: 51.0, v: 1.12 }, { t: 51.4, v: 1 }, { t: 57, v: 1 },
];
const cx = (p: number) => p + 540;
export const CX: Key[] = [
  { t: 0, v: cx(PLACE.ground) }, { t: 11.2, v: cx(PLACE.ground) }, { t: 11.56, v: cx(PLACE.micro) },
  { t: 27.7, v: cx(PLACE.micro) }, { t: 28.08, v: cx(PLACE.yard) },
  { t: 35.8, v: cx(PLACE.yard) }, { t: 36.16, v: cx(PLACE.head) },
  { t: 38.4, v: cx(PLACE.head) }, { t: 38.9, v: cx(PLACE.head) - 110 }, { t: 41.8, v: cx(PLACE.head) - 110 }, { t: 42.4, v: cx(PLACE.head) }, { t: 44.0, v: cx(PLACE.head) }, { t: 44.34, v: cx(PLACE.brain) },
  { t: 51.0, v: cx(PLACE.brain) }, { t: 51.4, v: cx(PLACE.chain) }, { t: 57, v: cx(PLACE.chain) },
];
export const CY: Key[] = [
  { t: 0, v: 960 }, { t: 3.8, v: 960 }, { t: 8.4, v: 1040 }, { t: 11.2, v: 1040 }, { t: 11.56, v: 960 },
  { t: 14.0, v: 1010 }, { t: 17.0, v: 1080 }, { t: 19.8, v: 1080 }, { t: 22.6, v: 900 }, { t: 27.7, v: 900 }, { t: 28.08, v: 960 },
  { t: 35.8, v: 960 }, { t: 36.16, v: 960 },
  { t: 38.6, v: 880 }, { t: 41.6, v: 880 }, { t: 42.2, v: 960 }, { t: 44.0, v: 960 }, { t: 44.34, v: 960 },
  { t: 47.0, v: 940 }, { t: 51.0, v: 940 }, { t: 51.4, v: 960 }, { t: 57, v: 960 },
];
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the plain yellow hook frame with the clod, 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = [{ t: 0, v: 1 }, { t: 3.1, v: 1 }, { t: 3.9, v: 0 }, { t: 55.7, v: 0 }, { t: 56.4, v: 1 }, { t: 57, v: 1 }];
export const hookAt = (t: number) => through(HOOK_KEYS, t);
export const HERO = { x: 540, y: 1000, s: 2.7 };                    // the clod is about 300 units wide: 2.7 -> 810 px (75 % of the width)

/** B71 b: the one breath. The ambient time stands still while the head stays quiet after "super peka" (the voice leaves a beat), then catches up. */
export const HOLD = { a: 37.6, b: 38.45 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

/** Things on the screen (seconds). */
export const CARDS = {
  strepto: { a: 6.5, out: 11.4 }, geo: { a: 8.38, out: 11.4 }, pori: { a: 14.9, out: 16.4 }, mit: { a: 23.6, out: 27.4 },
  ringan: { a: 30.2, out: 36.0 }, deras: { a: 31.9, out: 36.0 }, cepat: { a: 34.1, out: 35.9 },
  seratus: { a: 40.0, out: 42.2 }, satu: { a: 42.2, out: 44.2 }, emosi: { a: 46.5, out: 51.2 }, ingat: { a: 47.3, out: 51.2 }, kenang: { a: 48.3, out: 51.2 },
};

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const outro = starts.at(-1) ?? total;                           // must 2: the loop-back outro is the last beat
  const m = { sting: starts[1] ?? 0, stingEnd: starts[1] ?? 0, react: NaN, outro, end: total };   // no sting beat (nointip, B91): a zero-length window where the hook ends
  return {
    m, total, starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame: the clod, big at the hook, then it leaves the frame with the yellow. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: 300 * HERO.s * (0.3 + 0.7 * h), h: 220 * HERO.s * (0.3 + 0.7 * h) };
};
