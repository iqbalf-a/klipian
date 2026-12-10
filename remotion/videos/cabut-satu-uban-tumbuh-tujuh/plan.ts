/* Cabut satu uban, tumbuh tujuh: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time below
   is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: the bedroom where the man plucks a grey hair with a hand
   mirror (cermin), a cut through the scalp with seven follicles (kulit), the lens inside one follicle's bulb (lensa) and the living-room wall with four
   photos of the same man getting older (foto). The camera pushes inside a place and whips to the next one (0.35 s); the lens opens on the bulb.
   The hook is the man's head, big, a grey hair pulled out by tweezers and seven ghost hairs sprouting round it on "tumbuh tujuh", on a pale texture of
   hair strands (B95); it fades into the bedroom and comes back for the loop (B41).
   // signature-moment: hasil | seven ghost hairs vanish, one white hair regrows
   // motion-exception: a whip between two places runs 0.35 s over about 1080 px (B68, B75 a) */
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

/** Beat starts in seconds (the voice: the first word of each beat). No sting (B132). */
export const S = { hook: 0, folikel: 4.62, pigmen: 11.0, umur: 18.12, hasil: 25.42, tips: 32.56, outro: 41.64, end: 42.34 };
/** The left edge of each place in the world. */
export const PLACE = { cermin: 0, kulit: 1080, lensa: 2160, foto: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  uban: 0.74, tumbuh: 1.36, tujuh: 1.66, itu: 2.52, cuma: 3.2, mitos: 3.46,
  // folikel
  helai: 5.1, satu0: 6.1, folikel: 6.3, kantong: 7.1, kulit: 7.88, satuF: 8.76, satuH: 9.8,
  // pigmen
  dalam: 11.68, sel: 12.88, pigmen: 13.14, begitu: 13.94, berhenti: 14.76, melanin: 15.38, rambutnya: 16.12, putih: 16.78,
  // umur
  umur: 18.8, makin: 19.5, banyak: 19.7, ikut: 20.34, berhenti2: 20.66, pigmen2: 21.38, sebabnya: 22.3, uban2: 22.78, terasa: 23.44, bertambah: 24.24,
  // hasil
  satuH2: 25.96, mengusik: 26.9, sebelahnya: 27.76, yang: 28.9, tumbuh3: 29.54, cuma2: 30.06, satu3: 30.26, tetap: 31.08, putih2: 31.66,
  // tips
  jangan: 33.5, keseringan: 33.86, folikel5: 34.78, dicabut: 35.58, rusak: 36.2, menipis: 37.16, tak: 38.04, lagi2: 38.62,
  cabut2: 39.88, satu4: 40.2, tumbuhnya: 40.86, satu5: 41.18,
};

/** The bedroom: the floor line, the man's feet, his head's height in px, the tweezer's target (the grey hair at his left temple), the hand mirror. */
export const CERMIN = { floor: 1500, man: { x: 540, y: 1600 }, H: 360 };
/** The scalp cut: the skin surface, the bulbs' depth, the seven follicles' openings (x), the tip height of a full hair, the fat layer's top. */
export const KULIT = { surf: 880, bulb: 1290, fat: 1360, tip: 480, xs: [110, 250, 395, 540, 685, 830, 970] };
/** The follicle the story follows (white from the start, plucked in the turn) and the one plucked too often in the tips. */
export const MAIN = 3, SORE = 5;
/** When each follicle stops making pigment (its hair grows white from the root): the main one already has, three more on "ikut berhenti". */
export const WHITE_AT = [Infinity, 20.5, Infinity, -Infinity, Infinity, 21.2, 20.85];
/** The bulb inside the lens (local px of the lens place). */
export const LENSA = { x: 640, y: 1150, rx: 240, ry: 205, shaftW: 150, root: 950 };
/** The living-room wall: the four photos (centre x, centre y, how grey) and the sideboard's top. */
export const FOTO = { top: 1300, photos: [{ x: 175, y: 760, g: 0 }, { x: 415, y: 690, g: 0.18 }, { x: 660, y: 760, g: 0.5 }, { x: 900, y: 690, g: 0.85 }], at: [18.3, 18.65, 19.0, 19.35] };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. */
const c = (p: number, dx = 540) => p + dx;
const C = PLACE.cermin, K = PLACE.kulit, L = PLACE.lensa, F = PLACE.foto;
export const WHIPS = [5.8, 17.77, 20.0, 21.62, 25.95, 32.21, 34.4, 39.0];
/** The breath before the turn (B71 b): the picture holds still on the man at the mirror until the pluck. */
export const BREATH = [24.42, S.hasil] as const;
/** The camera on the follicle bulb when the lens opens, and the lens circle on the screen. */
export const LENS = { at: S.pigmen, dur: 0.6, x: 540, y: 1243 };
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(C), 960], [4.62, 1, c(C), 960], [5.6, 1.55, c(C, 470), 1080], [5.8, 1.55, c(C, 470), 1080],
  [6.15, 1, c(K), 960], [7.6, 1, c(K), 960], [8.5, 1.35, c(K, 540), 1080], [S.pigmen, 1.35, c(K, 540), 1080],
  [S.pigmen + 0.001, 1, c(L), 960], [12.3, 1, c(L), 960], [12.9, 1.25, c(L, 600), 1060], [15.6, 1.25, c(L, 600), 1060], [16.3, 1, c(L), 880],
  [17.77, 1, c(L), 880],
  [18.12, 1, c(F), 900], [18.9, 1, c(F), 900], [19.9, 1.3, c(F, 690), 800], [20.0, 1.3, c(F, 690), 800],
  [20.35, 1, c(K), 960], [21.62, 1, c(K), 960],
  [21.97, 1.45, c(C, 560), 1100], [23.4, 1.65, c(C, 560), 1090], [25.95, 1.65, c(C, 560), 1090],
  [26.3, 1, c(K), 960], [27.0, 1.15, c(K, 540), 1000], [32.21, 1.15, c(K, 540), 1000],
  [32.56, 1.3, c(C, 540), 1170], [34.4, 1.3, c(C, 540), 1170],
  [34.75, 1.3, c(K, 660), 1060], [39.0, 1.3, c(K, 660), 1060],
  [39.35, 1, c(C), 960], [40.6, 1.4, c(C, 520), 1110], [S.end, 1.4, c(C, 520), 1110],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** The plucks in the bedroom (the tweezer yanks the grey hair at the temple) and the three quick plucks of the sore follicle in the scalp cut. */
export const PLUCK_CERMIN = [S.hasil, 40.2];
export const PLUCK_SORE = [34.95, 35.45, 35.95];

/** 1 = the hook frame (the big head on the hair texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.55, 1], [4.15, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own clock: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1000, w: 820 };                          // the man's head with its ears: 820 px of 1080 (76 % of the width)

export function makePlan(story: StoryT) {
  const r6 = (x: number) => Math.round(x * 1e6) / 1e6;           // the voice-timed durations add up with float noise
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

/** The hero's box at time t, in the 1080 px frame: the man's head, big at the hook, then it fades with the hair texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 700 * (0.3 + 0.7 * h) };
};
