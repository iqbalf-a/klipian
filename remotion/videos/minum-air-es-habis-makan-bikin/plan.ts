/* Minum air es habis makan bikin gemuk? — the timing and the camera of this video (pure: no React). Look 2d (B28), dongeng (B47), 100 s (B74: the voice decides the real length).
   The story: Bu Sumi's warung bans iced tea after a meal; her nephew Dimas bets it is only water; a month of weigh-ins shows the sweet HOT tea drinker gaining and the iced-water
   drinker not; the sugar jar is the cause. Places (B73, B75): three, side by side in one world: the warung (x 0), the tea counter (PLACE.tea) and the inside of the belly (PLACE.belly); the camera whips between them at 54 s, 69 s and 80 s. The hook is a plain yellow frame with a ban ring round a glass; the ring and the glass fly onto the sign
   board of the warung wall as the camera comes out (B44) and fly back for the loop (B41).
   Every number here is read by index.tsx and sfx.ts so the picture and the sound agree.
   // signature-moment: sains | the slash jumps to the sugar jar */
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

/** The world is the 1080 x 1920 frame at zoom 1; the people's feet stand on FY. */
export const FY = 1500;
/** The cast: where each person stands (Dimas walks in from the right) and the height unit u of the people. */
export const CAST = { sumi: { x: 300, u: 108 }, joko: { x: 600, u: 108 }, tari: { x: 1010, u: 104 }, dimas: { x: 830, u: 86 } };
export const DIMAS_X: Key[] = [{ t: 0, v: 1340 }, { t: 17.0, v: 1340 }, { t: 19.8, v: CAST.dimas.x }, { t: 100, v: CAST.dimas.x }];

/** B75: three places side by side in one world. The warung is at x 0; the tea counter and the inside of the belly sit further right and the camera whips (pans) to them and back. */
export const PLACE = { tea: 2600, belly: 5400 };
/** The belly place: the iced water pours at `pour`, three ice cubes fall (`ice`), melt from `melt`, and the snowflake with its slash pops at `snow`. */
export const WATER = { pour: 70.6, ice: [70.9, 71.3, 71.7], melt: 72.6, snow: 76.4 };

/** The camera (a push or a pan inside the warung, per beat; the feet always stay above the caption band). */
export const ZOOM: Key[] = [{ t: 0, v: 1 }, { t: 4.6, v: 1 }, { t: 6.5, v: 1.2 }, { t: 15, v: 1.2 }, { t: 18, v: 1.15 }, { t: 40, v: 1.15 }, { t: 48, v: 1.25 }, { t: 53.6, v: 1.25 }, { t: 54.8, v: 1 }, { t: 70.2, v: 1 }, { t: 79.4, v: 1 }, { t: 80.9, v: 1.2 }, { t: 83, v: 1.2 }, { t: 85, v: 1.1 }, { t: 94, v: 1.1 }, { t: 97, v: 1 }, { t: 100, v: 1 }];
export const CX: Key[] = [{ t: 0, v: 540 }, { t: 4.6, v: 540 }, { t: 6.5, v: 420 }, { t: 15, v: 420 }, { t: 18, v: 700 }, { t: 53.6, v: 700 }, { t: 54.8, v: PLACE.tea + 540 }, { t: 69.0, v: PLACE.tea + 540 }, { t: 70.2, v: PLACE.belly + 540 }, { t: 79.4, v: PLACE.belly + 540 }, { t: 80.9, v: 400 }, { t: 83, v: 400 }, { t: 85, v: 560 }, { t: 94, v: 560 }, { t: 97, v: 540 }, { t: 100, v: 540 }];
export const CY: Key[] = [{ t: 0, v: 960 }, { t: 4.6, v: 960 }, { t: 6.5, v: 1070 }, { t: 15, v: 1070 }, { t: 18, v: 1050 }, { t: 40, v: 1050 }, { t: 48, v: 1085 }, { t: 53.6, v: 1085 }, { t: 54.8, v: 960 }, { t: 79.4, v: 960 }, { t: 80.9, v: 1070 }, { t: 83, v: 1070 }, { t: 85, v: 1020 }, { t: 94, v: 1020 }, { t: 97, v: 960 }, { t: 100, v: 960 }];
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the plain yellow hook frame (the ban ring is big), 0 = the warung. It comes back for the loop. */
export const HOOK_KEYS: Key[] = [{ t: 0, v: 1 }, { t: 2.8, v: 1 }, { t: 4.6, v: 0 }, { t: 96.2, v: 0 }, { t: 98.6, v: 1 }, { t: 100, v: 1 }];
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** Where the ban ring sits: 0 on the glass, 1 on the sugar jar (the turn). */
export const SLASH_KEYS: Key[] = [{ t: 0, v: 0 }, { t: 81.6, v: 0 }, { t: 82.5, v: 1 }, { t: 95.0, v: 1 }, { t: 96.0, v: 0 }, { t: 100, v: 0 }];
export const slashAt = (t: number) => through(SLASH_KEYS, t);
export const HERO = { x: 540, y: 1020, s: 4 };                 // the ring is 100 units across: 800 px at scale 4 (74 % of the width)
export const SLOT = { a: { x: 210, y: 850, s: 0.62 }, b: { x: 380, y: 850, s: 0.62 } };

/** B71 b: the one breath. The ambient time (blink, steam, ice, breath) stands still from HOLD.a to HOLD.b (Bu Sumi stares at the jar before the turn), then catches up at double speed, so the loop still closes. */
export const HOLD = { a: 67.2, b: 68.7 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

/** Things that come and go on the screen (seconds of the video). */
export const BUBBLES = { dimas: { a: 19.0, b: 22.0 }, sumi: { a: 23.0, b: 25.8 } };
export const BOARD = { a: 28.0, awal: 29.0, dots: [31.5, 34.0, 36.5, 39.0], m4: 44.4, plus2: 45.6, zero: 47.0 };
export const CARDS = {
  teh: { a: 12.2, out: 15.6 }, minggu: { a: 31.0, out: 40.4 },
  joko: { a: 45.2, out: 54.0 }, tari: { a: 47.4, out: 54.0 },
  gula: { a: 60.4, out: 70.3 }, nol: { a: 70.4, out: 77.0 }, suhu: { a: 74.6, out: 80.0 }, kalori: { a: 81.0, out: 83.8 },
  akhir: { a: 87.0, out: 94.6 },
};
export const CUBES = [60.9, 61.4, 61.9];
export const MORE_GLASSES = 63.2;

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

/** The hero's box at time t, in the 1080 px frame: the ban ring (its own size, where the camera sees it). */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t), k = ease(1 - h), c = camAt(t);
  const x = HERO.x + (SLOT.a.x - HERO.x) * k, y = HERO.y + (SLOT.a.y - HERO.y) * k, s = HERO.s + (SLOT.a.s - HERO.s) * k;
  return { x: 540 + (x - c.x) * c.z, y: 960 + (y - c.y) * c.z, w: 200 * s * c.z, h: 200 * s * c.z };
};
/** Where the glass and the ban ring are, in the world: both fly from the big hero place to the sign board; the ring later jumps from the glass slot to the jar slot. */
export const heroPose = (h: number, j: number) => {
  const k = ease(1 - h), p = (a: number, b: number) => a + (b - a) * k;
  const base = { x: p(HERO.x, SLOT.a.x), y: p(HERO.y, SLOT.a.y), s: p(HERO.s, SLOT.a.s) };
  const ring = { x: p(HERO.x, SLOT.a.x + (SLOT.b.x - SLOT.a.x) * ease(j)), y: base.y - 60 * Math.sin(Math.PI * Math.min(1, Math.max(0, j))) * k, s: base.s };
  return { glass: base, ring };
};
