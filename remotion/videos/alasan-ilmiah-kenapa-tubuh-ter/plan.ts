/* Bang Tigor bangun, mata terbuka, badan terkunci — the timing and the camera of this video (pure: no React). Look 2d (B28), dongeng (B47), 58.46 s (B74: the voice decides the real length).
   Every time below is a second of the VOICE (words.json): the picture lands on the words (B88). The story: Tigor, who watches a night internet cafe, falls asleep on the bench and wakes with
   open eyes and a locked body; Asep says a ghost and prescribes salt; Asep gets the same thing himself; the science is the brainstem switching the muscles off in REM sleep.
   Places (B75): three, side by side in one world: the warnet (x 0), a close-up of Tigor on the bench (PLACE.close) and the inside of his head (PLACE.head); the camera whips between them
   at 18.4, 27.0, 37.9 and 51.4 s. The hook is a plain yellow frame with a huge padlock; the padlock flies to hover over Tigor, turns into a switch on "saklarnya" (35.7 s), comes back over
   him at 54.4 s and flies up to the hook size for the loop.
   // signature-moment: sains | the padlock turns into a switch */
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

/** The floor line the people's feet stand on, the bench top and the places side by side (B75). */
export const FY = 1430;
export const BENCH_Y = 1290;
export const PLACE = { close: 2600, head: 5400 };
/** The people: where they stand (feet on FY) and the height unit u (a standing person is about 7.4 u). */
export const U = 44;
export const TIGOR = { x: 960, lieX: 960, standX: 960 };
export const ASEP_X: Key[] = [{ t: 0, v: -190 }, { t: 12.2, v: -190 }, { t: 13.9, v: 440 }, { t: 100, v: 440 }];

/** The camera: zoom, centre x, centre y (a push or a pan inside a place, a whip between places). The feet stay above the caption band. */
export const ZOOM: Key[] = [
  { t: 0, v: 1 }, { t: 4.4, v: 1 }, { t: 6.4, v: 1.04 }, { t: 9.0, v: 1.04 }, { t: 10.2, v: 1.38 }, { t: 12.0, v: 1.38 }, { t: 12.9, v: 1.1 }, { t: 18.3, v: 1.1 },
  { t: 19.4, v: 1.0 }, { t: 21.0, v: 1.0 }, { t: 26.6, v: 1.16 }, { t: 27.0, v: 1.16 }, { t: 28.0, v: 1.0 }, { t: 31.0, v: 1.0 }, { t: 32.0, v: 1.3 }, { t: 33.9, v: 1.3 }, { t: 34.6, v: 1.22 }, { t: 37.7, v: 1.22 },
  { t: 38.8, v: 1.0 }, { t: 39.6, v: 1.0 }, { t: 40.6, v: 1.18 }, { t: 41.6, v: 1.18 }, { t: 42.6, v: 1.0 }, { t: 46.2, v: 1.0 }, { t: 47.0, v: 1.2 }, { t: 51.3, v: 1.2 },
  { t: 52.5, v: 1.1 }, { t: 53.9, v: 1.1 }, { t: 54.8, v: 1.34 }, { t: 56.6, v: 1.34 }, { t: 58.2, v: 1.0 }, { t: 100, v: 1.0 },
];
export const CX: Key[] = [
  { t: 0, v: 540 }, { t: 6.4, v: 540 }, { t: 9.0, v: 540 }, { t: 10.2, v: 770 }, { t: 12.0, v: 770 }, { t: 12.9, v: 540 }, { t: 18.3, v: 540 },
  { t: 19.4, v: PLACE.close + 540 }, { t: 27.0, v: PLACE.close + 540 }, { t: 28.0, v: 540 }, { t: 31.0, v: 540 }, { t: 32.0, v: 330 }, { t: 33.9, v: 330 }, { t: 34.6, v: 720 }, { t: 37.7, v: 720 },
  { t: 38.8, v: PLACE.head + 540 }, { t: 39.6, v: PLACE.head + 540 }, { t: 40.6, v: PLACE.head + 470 }, { t: 41.6, v: PLACE.head + 470 }, { t: 42.6, v: PLACE.head + 540 }, { t: 46.2, v: PLACE.head + 540 },
  { t: 47.0, v: PLACE.head + 510 }, { t: 51.3, v: PLACE.head + 510 }, { t: 52.5, v: 330 }, { t: 53.9, v: 330 }, { t: 54.8, v: 770 }, { t: 56.6, v: 770 }, { t: 58.2, v: 540 }, { t: 100, v: 540 },
];
export const CY: Key[] = [
  { t: 0, v: 960 }, { t: 6.4, v: 960 }, { t: 9.0, v: 960 }, { t: 10.2, v: 1120 }, { t: 12.0, v: 1120 }, { t: 12.9, v: 1020 }, { t: 18.3, v: 1020 },
  { t: 19.4, v: 960 }, { t: 27.0, v: 1010 }, { t: 28.0, v: 1010 }, { t: 31.0, v: 1010 }, { t: 32.0, v: 1090 }, { t: 33.9, v: 1090 }, { t: 34.6, v: 1110 }, { t: 37.7, v: 1110 },
  { t: 38.8, v: 960 }, { t: 39.6, v: 960 }, { t: 40.6, v: 800 }, { t: 41.6, v: 800 }, { t: 42.6, v: 1100 }, { t: 46.2, v: 1020 }, { t: 47.0, v: 820 }, { t: 51.3, v: 820 },
  { t: 52.5, v: 1060 }, { t: 53.9, v: 1060 }, { t: 54.8, v: 1150 }, { t: 56.6, v: 1150 }, { t: 58.2, v: 960 }, { t: 100, v: 960 },
];
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the plain yellow hook frame (the padlock is huge), 0 = the warnet. It comes back for the loop (B41). */
export const HOOK_KEYS: Key[] = [{ t: 0, v: 1 }, { t: 3.4, v: 1 }, { t: 5.9, v: 0 }, { t: 57.0, v: 0 }, { t: 58.2, v: 1 }, { t: 100, v: 1 }];
export const hookAt = (t: number) => through(HOOK_KEYS, t);
export const HERO = { x: 540, y: 1000, s: 4 };                    // the padlock is 200 units wide: 800 px at scale 4 (74 % of the width)
export const SLOT_TIGOR = { x: 820, y: 1090, s: 0.62 };           // where it hovers over Tigor
export const SLOT_ASEP = { x: 280, y: 1090, s: 0.5 };             // the second padlock over Asep (giliran)

/** B71 b: the one breath. The ambient time stands still from HOLD.a to HOLD.b (the silence before the science), then catches up at double speed, so the loop still closes. */
export const HOLD = { a: 37.3, b: 38.38 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

/** Things that come and go (seconds of the video), each on the word that names it. */
export const STORY = {
  sleepStart: 7.4, lie: 8.3, lieEnd: 9.4, wake: 10.5, lockPop: 11.0,
  asepIn: 12.2, ghost: 14.8, ghostOut: 18.2, bubbleSalt: 15.66, bubbleSaltOut: 18.5, saltJar: 16.76,
  eyes: 22.04, breath: 23.5, finger: 24.9, fingerLock: 26.3,
  asepLie: 28.2, asepLieEnd: 29.4, jolt: 30.56, melotot: 31.8, kaku: 33.0, lockAsep: 31.3, bubbleSwitch: 34.54, bubbleSwitchOut: 37.6, morph: [35.7, 36.7],
  brainOpen: 39.0, switchOn: 39.9, flow: 42.26, dream: 44.06, dreamOut: 46.3, awake: 46.78, stuck: 49.34,
  stove: 51.58, fish: 53.54, tigorAgain: 54.36, eyesAgain: 57.0,
};
export const PILLS = { mata: 22.04, napas: 23.5, jari: 24.9 };
export const OUT = { pills: 27.0 };

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const sting = starts[1] ?? 0;                                   // no sting in this video (nointip): the field is the second beat's start
  const outro = starts.at(-1) ?? total;                           // must 2: the loop-back outro is the last beat
  const m = { sting, stingEnd: sting, react: NaN, outro, end: total };
  return {
    m, total, starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame: the padlock (200 x 250 units at scale s). */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t), k = ease(1 - h), c = camAt(t);
  const x = HERO.x + (SLOT_TIGOR.x - HERO.x) * k, y = HERO.y + (SLOT_TIGOR.y - HERO.y) * k, s = HERO.s + (SLOT_TIGOR.s - HERO.s) * k;
  return { x: 540 + (x - c.x) * c.z, y: 960 + (y - c.y) * c.z, w: 200 * s * c.z, h: 250 * s * c.z };
};
/** Where the padlock is, in the world: from the big hero place to the slot over Tigor and back (the loop). */
export const heroPose = (h: number) => {
  const k = ease(1 - h), p = (a: number, b: number) => a + (b - a) * k;
  return { x: p(HERO.x, SLOT_TIGOR.x), y: p(HERO.y, SLOT_TIGOR.y), s: p(HERO.s, SLOT_TIGOR.s) };
};
