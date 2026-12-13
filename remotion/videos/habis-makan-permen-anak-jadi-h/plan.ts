/* Habis makan permen anak jadi hiperaktif?: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every
   time below is a word time of words.json. Three places side by side in one world (B75), each 1080 px wide: a birthday party in a living room (pesta),
   the test room with the cups, the pitchers, the tally board and the two wildness meters (uji), and the playroom of the mothers' experiment (main).
   The camera pushes inside a place and whips to the next one (0.35 s). The hook is a giant swirled lollipop on a texture of sugar crystals and candy
   stripes (B95); it fades into the party and comes back for the loop (B41).
   // signature-moment: hasil | shuffled cups stop, both meters settle level
   // motion-exception: a whip between two places runs 0.35 s over about 1080 px, the last one over 2160 px (B68, B75 a) */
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
export const S = { hook: 0, uji: 5.26, hasil: 12.5, ibu: 16.38, nilai: 23.76, pesta: 28.48, outro: 33.26, end: 33.96 };
/** The left edge of each place in the world. */
export const PLACE = { pesta: 0, uji: 1080, main: 2160 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  permen: 0.5, anak: 1.26, lari: 1.68, benar: 2.94, gara: 3.58, gula0: 3.92,
  // uji
  peneliti: 5.26, menguji: 5.92, puluhan: 6.4, kali: 6.92, anak2: 7.86, minum: 8.18, gula: 8.46, pemanis: 9.2, tanpa: 9.98, tahu: 10.6, mana: 11.52,
  // hasil
  hasilnya: 12.5, sama: 13.08, saja: 13.54, gula2: 14.32, tidak: 14.58, liar: 15.4,
  // ibu
  satu: 16.72, percobaan: 16.88, ibu: 17.78, diberi: 18.18, gula3: 19.48, padahal: 20.42, semuanya: 20.92, pemanis2: 22.12,
  // nilai
  tapi: 23.76, menilai: 24.94, hiperaktif: 25.86, terus: 26.76, mengawasi: 27.24,
  // pesta
  pesta: 28.88, senang: 29.52, jadi: 30.38, heboh: 31.28, pestanya: 31.7, bukan: 32.58, gulanya: 32.82,
};

/** The party: the floor line, the party table with the cake and the candy bowl, the loop the children run round. */
export const PESTA = { floor: 1450, meja: { x: 560, y: 1230, w: 420 }, run: { x: 470, y: 1600, rx: 300, ry: 70 }, H: 230 };
/** The test room: the tally board, the two meters, the counter, the pitchers, the cups (x of the four places), the seated children. */
export const UJI = {
  floor: 1520, board: { x: 70, y: 470, w: 400, h: 330 }, meters: [{ x: 600, y: 700 }, { x: 910, y: 700 }], counter: { x: 270, y: 1260, w: 760 },
  kendi: [{ x: 340, y: 1260 }, { x: 960, y: 1260 }], cups: [490, 580, 680, 770], kids: [{ x: 510, y: 1260 }, { x: 790, y: 1260 }], H: 200,
  peneliti: { x: 130, y: 1520 },
};
/** The playroom: the play mat, the boy on it with his blocks, the cup beside him, the mother on her chair. */
export const MAIN = { floor: 1450, boy: { x: 330, y: 1600 }, cup: { x: 535, y: 1610 }, ibu: { x: 790, y: 1560 }, ibuDekat: 750, H: 270 };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. */
const c = (p: number, dx = 540) => p + dx;
const Pe = PLACE.pesta, U = PLACE.uji, M = PLACE.main;
export const WHIPS = [4.91, 16.03, 28.13];
/** The breath before the turn (B71 b): the shuffled cups stop and the picture holds until "Hasilnya". */
export const BREATH = [11.95, S.hasil] as const;
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(Pe), 960], [3.6, 1, c(Pe), 960], [4.91, 1.1, c(Pe, 520), 1010],
  [5.26, 1, c(U), 960], [7.6, 1, c(U), 960], [8.3, 1.22, c(U, 620), 1080], [11.95, 1.22, c(U, 620), 1080],
  [12.9, 1.15, c(U, 605), 880], [16.03, 1.15, c(U, 605), 880],
  [16.38, 1, c(M), 960], [17.6, 1, c(M), 960], [18.4, 1.25, c(M, 680), 1060], [20.2, 1.25, c(M, 680), 1060], [20.8, 1.4, c(M, 450), 1260], [23.4, 1.4, c(M, 450), 1260],
  [24.2, 1.25, c(M, 690), 1080], [26.6, 1.25, c(M, 690), 1080], [27.3, 1.04, c(M), 1000], [28.13, 1.04, c(M), 1000],
  [S.pesta, 1, c(Pe), 960], [S.outro, 1.12, c(Pe, 560), 1000], [S.end, 1.12, c(Pe, 560), 1000],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** The shuffle of the four cups ("tanpa ada yang tahu mana yang mana"): three swaps; returns each cup's slot (fractional while moving) and its lift. */
const SWAPS: [number, number, number][] = [[W.tanpa, 0, 3], [W.tanpa + 0.55, 1, 2], [W.tanpa + 1.1, 0, 1]];
export function cupSlots(t: number): { slot: number; lift: number }[] {
  const pos = [0, 1, 2, 3].map((i) => ({ slot: i, lift: 0 }));
  for (const [a0, i, j] of SWAPS) {
    const u = Math.min(1, Math.max(0, (t - a0) / 0.5)), e = ease(u);
    const ci = pos.findIndex((p) => Math.round(p.slot) === i), cj = pos.findIndex((p) => Math.round(p.slot) === j);
    if (u <= 0) continue;
    pos[ci] = { slot: i + (j - i) * e, lift: Math.sin(u * Math.PI) };
    pos[cj] = { slot: j + (i - j) * e, lift: -Math.sin(u * Math.PI) * 0.4 };
    if (u >= 1) { pos[ci] = { slot: j, lift: 0 }; pos[cj] = { slot: i, lift: 0 }; }
  }
  return pos;
}
/** The two wildness meters: at rest before the turn, both swing up on "Hasilnya" and settle on the same low mark. */
export const meterAt = (t: number, i: number) => {
  if (t < S.hasil) return 0.04;
  const u = t - S.hasil - i * 0.08;
  return Math.max(0.04, 0.3 + 0.4 * Math.exp(-u * 2.2) * Math.cos(u * 9) * (u > 0 ? 1 : 0));
};

/** 1 = the hook frame (the giant lollipop on the sugar texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.55, 1], [4.15, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1150, w: 800 };                         // the lollipop's disc: 800 px of 1080 (74 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the lollipop disc, big at the hook, then it fades with the sugar texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * (0.3 + 0.7 * h) };
};
