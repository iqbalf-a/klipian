/* Baca di tempat gelap bikin mata minus?: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every
   time below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: the tent a boy makes of his blanket to read
   by a flashlight (tenda), the lens into his eye with its focusing muscle (mata), the eye-test room with a letter chart and a cut-open eyeball model
   (periksa) and a sunny football field (lapangan). The camera pushes inside a place and whips to the next one (0.35 s); the lens opens on his eye.
   The hook is the boy's face peeking over a big open book in the dark, on a texture of faint printed letters (B95); it fades into the tent and comes
   back for the loop (B41).
   // signature-moment: hasil | book slams, dizzy stars burst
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
export const S = { hook: 0, otot: 4.22, lelah: 11.08, hasil: 15.78, minus: 23.32, luar: 28.36, outro: 30.94, end: 31.64 };
/** The left edge of each place in the world. */
export const PLACE = { tenda: 0, mata: 1080, periksa: 2160, lapangan: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  baca: 0, gelap: 0.6, minus0: 1.52, kata: 2.56, siapa: 3.18,
  // otot
  redup: 4.84, huruf: 5.54, susah: 5.76, dibaca: 6.02, otot: 6.96, kecil: 7.18, dalam: 7.54, menegang: 8.16, terus: 8.5, hurufnya: 9.24, tajam: 9.92,
  // lelah
  lama: 11.08, capek: 12.32, matanya: 13.24, merah: 13.66, kepala: 14.32, pusing: 14.84,
  // hasil
  tapi: 15.78, cuma: 16.86, lelah: 17.22, begitu: 18.24, dipejamkan: 18.74, istirahat: 19.36, ototnya: 20.1, kendur: 20.48, matanya2: 21.58, tidak: 21.88, rusak: 22.06,
  // minus
  mata3: 23.32, minus: 23.8, bola: 24.54, tumbuh: 25.06, terlalu: 25.44, panjang: 25.74, cahaya: 26.6, jatuh: 26.92, depan: 27.36, retina: 27.56,
  // luar
  anak: 28.36, main: 29.28, luar: 29.54, jarang: 30.46, minus2: 30.72,
};

/** The tent: the boy's floor (he sits cross-legged on the sheet), his head's height in px, the book he holds, the flashlight on the sheet. */
export const TENDA = { floor: 1430, kid: { x: 540, y: 1430 }, H: 420, buku: { x: 540, y: 1251, w: 405 }, senter: { x: 250, y: 1395 } };
/** The eye in the lens (local px of the lens place): the eyeball's centre and radius, the lens, the letter card the light comes from. */
export const MATA = { x: 600, y: 1080, r: 330, lens: { x: 420, y: 1080 }, card: { x: 150, y: 1080 } };
/** The eye-test room: the letter chart on the wall, the cut-open eyeball model on its stand (its front faces the chart). */
export const PERIKSA = { floor: 1500, chart: { x: 70, y: 560, w: 330, h: 640 }, model: { x: 620, y: 1060, r: 200 } };
/** The field: the grass line, the boy's feet, the ball's start, the goal. */
export const LAPANGAN = { grass: 1180, kid: { x: 330, y: 1580 }, bola: { x: 430, y: 1560 }, goal: { x: 800, y: 1440 } };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. */
const c = (p: number, dx = 540) => p + dx;
const T = PLACE.tenda, M = PLACE.mata, P = PLACE.periksa, L = PLACE.lapangan;
export const WHIPS = [10.73, 22.97, 28.01];
/** The breath before the turn (B71 b): the picture holds still on the dizzy boy until the book slams. */
export const BREATH = [15.0, S.hasil] as const;
/** The boy's left eye (viewer's left) in the tent, where the lens opens. */
export const EYE = { x: 460, y: 959 };
/** The lens circle on the screen when it opens (the camera is on his eye then). */
export const LENS = { at: W.otot - 0.02, dur: 0.6, x: 540, y: 960 };
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(T), 960], [S.otot, 1, c(T), 960], [5.2, 2.3, TENDA.buku.x, 1205], [6.05, 2.3, TENDA.buku.x, 1205], [6.9, 2.2, EYE.x, EYE.y], [LENS.at, 2.2, EYE.x, EYE.y],
  [LENS.at + 0.001, 1, c(M), 960], [7.9, 1, c(M), 960], [8.6, 1.18, c(M, 560), 1020], [10.73, 1.18, c(M, 560), 1020],
  [11.08, 1.85, c(T), 920], [14.3, 2.05, c(T), 925], [S.hasil, 2.05, c(T), 925],
  [16.5, 1.25, c(T), 1060], [19.9, 1.25, c(T), 1060], [20.7, 1.75, c(T), 930], [22.97, 1.75, c(T), 930],
  [S.minus, 1, c(P), 960], [24.3, 1, c(P), 960], [25.2, 1.12, c(P, 590), 1020], [28.01, 1.12, c(P, 590), 1020],
  [S.luar, 1, c(L), 960], [S.outro, 1.1, c(L, 560), 990], [S.end, 1.1, c(L, 560), 990],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** How hard the focusing muscle squeezes (0 rest, 1 tight): it tightens on "menegang", keeps pulsing on "terus", lets go on "kendur". */
export const tegangAt = (t: number) => (t < W.menegang ? 0.15 : t < W.ototnya ? Math.min(1, 0.15 + (t - W.menegang) / 0.5) : Math.max(0.1, 1 - (t - W.kendur) / 0.5));
/** How long the model eyeball is (0 round, 1 too long): it grows on "tumbuh terlalu panjang". */
export const panjangAt = (t: number) => at([[W.tumbuh - 0.05, 0], [W.panjang + 0.3, 1]], t);
/** The book slams shut on the turn. */
export const SLAM = S.hasil;

/** 1 = the hook frame (the boy over his book on the letter texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.55, 1], [4.15, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1250, w: 820 };                          // the open book in his hands: 820 px of 1080 (76 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the open book with his face over it, big at the hook, then it fades with the letter texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 900 * (0.3 + 0.7 * h) };
};
