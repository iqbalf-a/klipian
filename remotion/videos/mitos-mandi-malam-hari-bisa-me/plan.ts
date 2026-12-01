/* Mandi Malam Bikin Paru-Paru Basah? Cek Faktanya — timing, camera, and world places (pure: no React).
   Look 2d (B28), 60 s (B74), sky theme, strip stage.
   Three places side-by-side in one 2D world (B75):
   - bathroom (x 0): night bathroom with Mas Raka and Bude Ani
   - skin cross-section (x 2400): tight outer epidermis barrier repelling water droplets
   - chest cutaway (x 4800): trachea, bronchi, lungs, blood vessels, and germs vs clean air
   // signature-moment: fakta | water bounces, MITOS stamp
   // MOVE: hook hold, pull to bathroom, pan to Bude Ani, wipe to skin cross-section, zoom to chest airways, pan to cold vessels, whip to MITOS verdict, pull to warm shower tips, loop back to hook. */
import type { StoryT } from "../../src/schema.ts";

export type Key = { t: number; v: number };

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));

export function through(keys: Key[], t: number): number {
  if (t <= keys[0].t) return keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].t) {
      const a = keys[i - 1], b = keys[i];
      const u = b.t === a.t ? 1 : ease((t - a.t) / (b.t - a.t));
      return a.v + (b.v - a.v) * u;
    }
  }
  return keys[keys.length - 1].v;
}

export const FY = 1500;
export const PLACE = { bathroom: 0, skin: 2400, chest: 4800 } as const;

export const CAST = {
  raka: { x: 350, u: 102 },
  ani: { x: 740, u: 104 },
} as const;

/** 1 = plain hook frame (huge lung hero), 0 = world set. Fades back to 1 in outro for the loop (B41/B44). */
export const HOOK_KEYS: Key[] = [
  { t: 0, v: 1 }, { t: 2.6, v: 1 }, { t: 4.0, v: 0 },
  { t: 56.2, v: 0 }, { t: 58.2, v: 1 }, { t: 60, v: 1 },
];
export const hookAt = (t: number) => through(HOOK_KEYS, t);

/** Camera keys across the 60 s timeline (no fast jump > 800 px/s without a wipe). */
export const ZOOM: Key[] = [
  { t: 0, v: 1 }, { t: 4.0, v: 1 },
  { t: 5.5, v: 1.08 }, { t: 10.0, v: 1.08 },
  { t: 12.0, v: 1.18 }, { t: 16.5, v: 1.18 },
  { t: 17.2, v: 1 }, { t: 25.0, v: 1.08 },
  { t: 25.6, v: 1 }, { t: 33.0, v: 1.12 },
  { t: 34.5, v: 1.18 }, { t: 40.5, v: 1.18 },
  { t: 41.2, v: 1 }, { t: 49.0, v: 1.06 },
  { t: 49.6, v: 1 }, { t: 56.0, v: 1.05 },
  { t: 58.2, v: 1 }, { t: 60, v: 1 },
];

export const CX: Key[] = [
  { t: 0, v: 540 }, { t: 4.0, v: 540 },
  { t: 6.0, v: 490 }, { t: 10.0, v: 580 },
  { t: 12.0, v: 440 }, { t: 16.5, v: 440 },
  { t: 17.2, v: PLACE.skin + 540 }, { t: 25.0, v: PLACE.skin + 540 },
  { t: 25.6, v: PLACE.chest + 540 }, { t: 33.0, v: PLACE.chest + 540 },
  { t: 34.5, v: PLACE.chest + 580 }, { t: 40.5, v: PLACE.chest + 500 },
  { t: 41.2, v: PLACE.chest + 540 }, { t: 49.0, v: PLACE.chest + 540 },
  { t: 49.6, v: PLACE.bathroom + 540 }, { t: 56.0, v: PLACE.bathroom + 540 },
  { t: 58.2, v: 540 }, { t: 60, v: 540 },
];

export const CY: Key[] = [
  { t: 0, v: 960 }, { t: 4.0, v: 960 },
  { t: 6.0, v: 990 }, { t: 16.5, v: 970 },
  { t: 17.2, v: 960 }, { t: 33.0, v: 960 },
  { t: 34.5, v: 1010 }, { t: 40.5, v: 1010 },
  { t: 41.2, v: 960 }, { t: 56.0, v: 960 },
  { t: 58.2, v: 960 }, { t: 60, v: 960 },
];

export const camAt = (t: number) => ({
  z: through(ZOOM, t),
  x: through(CX, t),
  y: through(CY, t),
});

/** B71 b: one deliberate 1.5 s breath right before the turn (`fakta` at 41 s), then catches up cleanly. */
export const HOLD = { a: 39.5, b: 41.0 };
export const ambTime = (t: number) =>
  t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t;

export const TIMINGS = {
  showerStart: 4.4,
  aniWarn: 7.0,
  mythArrows: 10.6,
  skinDrops: 17.6,
  skinBounceLabel: 19.5,
  airwayFlow: 25.8,
  poreBlocked: 29.5,
  coldVessel: 33.6,
  shiverStart: 36.2,
  verdictStamp: 41.2,
  germsIn: 42.5,
  sourceCard: 44.0,
  warmSteam: 49.6,
  towelTip: 52.5,
} as const;

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const sting = starts[1] ?? 0;                                   // must 1: "Intip yuk!" sting is the second beat
  const outro = starts.at(-1) ?? total;                           // must 2: loop-back outro is the last beat
  const m = { sting, stingEnd: sting + (story.beats[1]?.dur ?? 1), react: NaN, outro, end: total };
  return {
    m,
    total,
    starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** Hero box in 1080 px frame: at t=0 (and t=60) the hook lung hero is ~780 px wide (72 %, inside 70-80 % B44). */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  if (h > 0.5) return { x: 540, y: 1070, w: 780, h: 660 };
  if (t >= 17 && t < 25) return { x: 540, y: 940, w: 720, h: 520 };
  if (t >= 25 && t < 49) return { x: 540, y: 960, w: 700, h: 620 };
  return { x: 540, y: 1020, w: 700, h: 600 };
};
