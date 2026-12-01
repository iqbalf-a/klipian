/* Masuk ruangan lupa tujuan: salahkan pintunya? — the timing and the camera of this video (pure: no React). Look 2d (B28), 60 s (B74: the voice decides the real length).
   The story: Mbak Wulan wants the scissors, walks five steps through a doorway into the kitchen and her errand is gone. A lab test (Notre Dame, 2011) shows people who pass a door forget more than people
   who walk the same distance in one room; the explanation is an event boundary: the door closes one memory scene and opens another. A 2021 replication did not find the effect.
   Places (B75): the house (x 0, the doorway at x 1080), the test lab (PLACE.lab) and the inside of the head (PLACE.head); the camera whips between them at 10.6 s, 26.6 s and 42.4 s.
   The hook is a plain soft orange frame with the doorway at 70+ % of the width; the doorway shrinks into the wall of the house as the camera comes out (B44) and grows back for the loop (B41).
   Every number here is read by index.tsx and sfx.ts so the picture and the sound agree.
   // signature-moment: jawab | the old frame goes grey */
import type { StoryT } from "../../src/schema.ts";

type Key = { t: number; v: number };

export const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));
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
export const DOOR_X = 1080;
export const U = 84;                                   // the height unit of the people (a person is about 3.9 u tall)
/** B75: three places side by side in one world. */
export const PLACE = { lab: 3000, head: 6000 };

/** Mbak Wulan's x: she waits in the living room, walks five steps through the doorway, stands blank in the kitchen, walks back to try the trick. */
export const WULAN_X: Key[] = [
  { t: 0, v: 760 }, { t: 6.4, v: 760 }, { t: 10.0, v: 1400 }, { t: 45.6, v: 1400 }, { t: 48.6, v: 800 }, { t: 52.6, v: 800 }, { t: 55.6, v: 1020 }, { t: 100, v: 1020 },
];
/** True while she is walking (the legs swing). */
export const walking = (t: number) => (t > 6.4 && t < 10.0) || (t > 45.6 && t < 48.6) || (t > 52.6 && t < 55.6);

/** The camera: the hook looks at the doorway; the house follows the walk; the lab and the head are far to the right. */
export const ZOOM: Key[] = [{ t: 0, v: 1 }, { t: 2.4, v: 1 }, { t: 4.4, v: 1.35 }, { t: 10.0, v: 1.35 }, { t: 10.6, v: 1 }, { t: 42.4, v: 1 }, { t: 43.4, v: 1.3 }, { t: 56.6, v: 1.3 }, { t: 58.6, v: 1 }, { t: 60, v: 1 }];
export const CX: Key[] = [{ t: 0, v: 1080 }, { t: 2.4, v: 1080 }, { t: 4.4, v: 900 }, { t: 6.4, v: 900 }, { t: 10.0, v: 1250 }, { t: 10.6, v: PLACE.lab + 540 }, { t: 26.6, v: PLACE.lab + 540 }, { t: 27.6, v: PLACE.head + 540 }, { t: 42.4, v: PLACE.head + 540 }, { t: 43.4, v: 1300 }, { t: 45.6, v: 1300 }, { t: 48.6, v: 960 }, { t: 55.6, v: 1040 }, { t: 56.6, v: 1040 }, { t: 58.6, v: 1080 }, { t: 60, v: 1080 }];
export const CY: Key[] = [{ t: 0, v: 1130 }, { t: 2.4, v: 1130 }, { t: 4.4, v: 1300 }, { t: 10.0, v: 1300 }, { t: 10.6, v: 960 }, { t: 42.4, v: 960 }, { t: 43.4, v: 1300 }, { t: 56.6, v: 1300 }, { t: 58.6, v: 1130 }, { t: 60, v: 1130 }];
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the plain hook frame (the doorway is big), 0 = the house. It comes back for the loop. */
export const HOOK_KEYS: Key[] = [{ t: 0, v: 1 }, { t: 2.4, v: 1 }, { t: 4.2, v: 0 }, { t: 56.6, v: 0 }, { t: 58.6, v: 1 }, { t: 60, v: 1 }];
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The doorway: big in the hook (a local frame 100 wide x 140 high), then the one in the wall of the house. */
export const HERO = { x: 1080, y: 1130, s: 7.6 };           // 760 px wide = 70 % of the width
export const SLOT = { x: DOOR_X, y: FY - 224, s: 3.2 };     // 320 x 448 px, standing on the floor
export const heroPose = (h: number) => {
  const k = ease(1 - h), p = (a: number, b: number) => a + (b - a) * k;
  return { x: p(HERO.x, SLOT.x), y: p(HERO.y, SLOT.y), s: p(HERO.s, SLOT.s) };
};

/** B71 b: the one breath. The ambient time stands still from HOLD.a to HOLD.b (the beat before the turn), then catches up at double speed, so the loop still closes. */
export const HOLD = { a: 33.4, b: 34.9 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

/** Things that come and go on the screen (seconds of the video). */
export const BUBBLE = { scissors: { a: 4.8, b: 9.9 }, question: { a: 9.9, b: 11.0 }, gunting: { a: 50.6, b: 53.4 } };
export const CARDS = {
  langkah: { a: 7.2, out: 10.4 }, nd: { a: 11.9, out: 17.0 }, sama: { a: 20.4, out: 23.8 }, bayang: { a: 24.6, out: 27.0 },
  adegan: { a: 28.6, out: 35.0 }, efek: { a: 37.4, out: 42.8 }, studi: { a: 43.8, out: 49.5 }, ucap: { a: 50.8, out: 53.6 }, catat: { a: 53.8, out: 56.0 },
};
/** The lab (local times): the volunteers walk the same distance; the question marks pop; the verdict marks follow. */
export const LAB = { walkA: 12.6, walkB: 16.2, q: 16.9, tickA: 17.8, crossB: 18.8, ruler: 20.6, glowDoor: 22.0, imagine: 23.8, imaginedX: 25.4 };
/** The head: the strip slides one frame at `slide`; frame A goes grey at `grey`; the scissors stay lit; the name pops at `name`. */
export const HEAD = { open: 28.2, door: 30.0, slide: 31.0, grey: 32.0, q: 32.6, glow: 35.4, arrow: 36.4, name: 38.0, pill: 39.4 };
export const ARM = { drawer: 54.6 };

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

/** The hero's box at time t, in the 1080 px frame: the doorway (its own size, where the camera sees it). */
export const HERO_BOX_AT = (t: number) => {
  const p = heroPose(hookAt(t)), c = camAt(t);
  return { x: 540 + (p.x - c.x) * c.z, y: 960 + (p.y - c.y) * c.z, w: 100 * p.s * c.z, h: 140 * p.s * c.z };
};
