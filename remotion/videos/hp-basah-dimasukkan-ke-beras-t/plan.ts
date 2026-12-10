/* HP basah dimasukkan ke beras: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time below
   is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: the kitchen table with the bowl of rice (meja), the
   used-phone shop's bench with the seven drying bowls (toko), the lens inside the phone (lensa) and the room by the open window (jendela). The camera
   pushes inside a place and whips to the next one (0.35 s); the lens opens on the buried phone.
   The hook is the phone sinking into a bowl of rice, on a pale texture of rice grains (B95), the grains still bouncing on frame 0; it fades into the
   kitchen and comes back for the loop (B41).
   // signature-moment: dalam | the lens finds water trapped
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
export const S = { hook: 0, uji: 4.88, hasil: 11.0, dalam: 18.0, apple: 23.62, tips: 29.0, outro: 35.44, end: 36.14 };
/** The left edge of each place in the world. */
export const PLACE = { meja: 0, toko: 1080, lensa: 2160, jendela: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  kecebur: 0.74, dikubur: 1.82, beras0: 2.2, gagal: 3.66,
  // uji
  toko: 5.52, hp: 5.72, bekas: 5.88, menguji: 6.64, tujuh: 7.06, bahan: 7.48, spons: 8.34, basah: 8.6, dua: 9.7, jam: 10.34,
  // hasil
  hasilnya: 11.0, beras: 12.02, sedikit: 13.02, menyerap: 13.5, spons2: 14.6, udara: 15.76, terbuka: 15.92, paling: 16.8, kering: 17.02,
  // dalam
  menarik: 18.98, air: 19.3, dalam: 19.72, rapat: 20.34, air2: 21.22, tersisa: 21.46, logam: 22.34, berkarat: 22.58,
  // apple
  apple: 23.62, menulis: 24.3, jangan: 25.0, iphone: 25.76, butiran: 26.9, kecilnya: 27.18, merusak: 27.94,
  // tips
  cabut: 29.0, kabelnya: 29.4, ketuk: 30.14, lubang: 30.74, bawah: 31.56, taruh: 32.38, kering2: 32.94, berangin: 33.14, tunggu: 33.78, tiga: 34.24,
  menit: 34.6, dicas: 35.24,
};

/** Where things stand (local px of each place). Floors and table tops sit above the caption band. */
export const MEJA = { top: 1250, bowl: 540, rim: 1095, bw: 420, jar: 170, glass: 900 };
/** The phone in the kitchen bowl: its centre and width, tilted. */
export const PH = { x: 560, y: 1000, w: 170, rot: -12 };
/** The shop bench: the top, the seven bowls' centres (rice first, at the left), the open-air rack, the clock on the wall. */
export const TOKO = { top: 1180, bowls: [95, 213, 331, 449, 567, 685, 803], rack: 955, clock: { x: 905, y: 540 } };
/** How much water is left in each sponge after 24 hours (0..1): rice keeps the most, the open air the least. */
export const LEFT = [0.86, 0.62, 0.7, 0.55, 0.66, 0.5, 0.6];
export const AIR_LEFT = 0.3;
/** The cut-away phone in the lens, and its charging port at the bottom. */
export const LENSA = { x0: 300, x1: 780, y0: 400, y1: 1370, port: 540 };
/** The room by the window: the floor, the window, the sill, the socket, the man, the timer. */
export const JENDELA = { floor: 1470, winL: 620, winR: 1010, winT: 430, sill: 1200, socket: { x: 120, y: 1170 }, man: 560, rest: { x: 765, y: 1200 }, timer: { x: 945, y: 1200 } };
/** The phone's width in the room (2.05 w tall). */
export const PW = 80;
/** The phone in his hand: held at chest height (viewer's right hand), port down while tapping. */
export const HOLD = { x: 560, y: 1290 };
export const TAPS = [W.ketuk, 30.5, 30.86, 31.22];

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. */
const c = (p: number, dx = 540) => p + dx;
const M = PLACE.meja, T = PLACE.toko, L = PLACE.lensa, J = PLACE.jendela;
export const WHIPS = [4.53, 17.3, 23.27, 28.65];
/** The breath before the turn (B71 b): the picture holds still on the buried phone until the lens opens. */
export const BREATH = [17.65, S.dalam] as const;
export const CLOSE = { z: 1.8, x: PH.x, y: PH.y + 30 };
export const LENS = { at: S.dalam, dur: 0.6, x: 540, y: 930 };
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(M), 960], [3.6, 1, c(M), 960], [4.53, 1.25, c(M, 560), 1060],
  [4.88, 1, c(T), 960], [6.5, 1, c(T), 960], [7.0, 1.05, c(T, 470), 1000], [8.2, 1.05, c(T, 470), 1000], [8.75, 1.7, c(T, 450), 1080],
  [9.45, 1.7, c(T, 450), 1080], [10.0, 1.35, c(T, 680), 820], [10.75, 1.35, c(T, 680), 820],
  [11.3, 1.05, c(T, 520), 1000], [11.9, 1.05, c(T, 520), 1000], [12.5, 1.6, c(T, 340), 1030], [14.3, 1.6, c(T, 340), 1030], [15.2, 1.6, c(T, 740), 1030],
  [17.3, 1.6, c(T, 740), 1030],
  [17.65, CLOSE.z, c(M, CLOSE.x), CLOSE.y], [S.dalam, CLOSE.z, c(M, CLOSE.x), CLOSE.y],
  [S.dalam + 0.001, 1, c(L), 960], [19.2, 1, c(L), 960], [19.9, 1.25, c(L, 540), 930], [20.3, 1.25, c(L, 540), 930], [20.8, 1, c(L), 960],
  [21.9, 1, c(L), 960], [22.5, 1.5, c(L, 540), 1170], [23.27, 1.5, c(L, 540), 1170],
  [23.62, 1, c(M), 960], [25.5, 1, c(M), 960], [26.3, 1.45, c(M, 580), 1020], [28.65, 1.45, c(M, 580), 1020],
  [29.0, 1, c(J), 960], [29.9, 1, c(J), 960], [30.4, 1.55, c(J, HOLD.x - 60), HOLD.y - 20], [31.9, 1.55, c(J, HOLD.x - 60), HOLD.y - 20],
  [32.7, 1.15, c(J, 640), 1040], [33.7, 1.15, c(J, 640), 1040], [34.25, 1.6, c(J, 740), 1080], [S.end, 1.6, c(J, 740), 1080],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
/** A small jolt on each tap of the phone on the palm (decays in 0.3 s), in world px. */
export const joltAt = (t: number) => {
  const s = TAPS.find((x) => t >= x && t < x + 0.3);
  return s === undefined ? 0 : 2.5 * Math.sin((t - s) * 60) * (1 - (t - s) / 0.3);
};
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) + joltAt(t) });

/** 1 = the hook frame (the phone sinking into the rice on the rice texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.25, 1], [3.9, 0], [S.outro, 0], [35.94, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own clock: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1180, w: 820 };                        // the bowl of rice: 820 px of 1080 (76 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the bowl of rice, big at the hook, then it fades with the rice texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 560 * (0.3 + 0.7 * h) };
};
