/* Nek Romlah selalu menepuk tangan cucunya: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time
   below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: the dusty field where Bima flies his kite (lapangan),
   the veranda of Nek Romlah's house with her rattan rocking chair (teras), the side yard with the clay hand-washing jar (padasan), and a lens into the lining
   of Bima's eyelid (mata). The camera pushes inside a place, whips to the neighbouring place (0.35 s), opens the lens on Bima's eye, wipes out of the lens
   with a wet cloth and whips home for the payoff.
   The hook is Bima's face close up, his hand already rising to his eye on frame 0 and Nek Romlah's hand tapping it away, on a texture of her batik kain
   (B95); it fades into the veranda and comes back for the loop (B41).
   // signature-moment: fakta | the rub bursts the cells
   // motion-exception: a whip between two places runs 0.35 s over about 1080 px; the cloth wipe covers the jump from the lens to the side yard (B68, B75 a) */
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

/** Beat starts in seconds (the voice: the first word of each beat). The voice has no "Intip yuk!", so there is no sting beat (B91). */
export const S = { hook: 0, tantang: 3.9, aturan: 10.24, coba: 15.82, kucek: 23.02, merah: 32.5, fakta: 41.74, besok: 55.04, outro: 65.66, end: 66.36 };
/** The left edge of each place in the world. */
export const PLACE = { lapangan: 0, teras: 1080, padasan: 2160, mata: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  menepuk: 0.82, tangan: 1.2, mengucek: 2.4, mata: 2.8,
  // tantang
  bima: 3.9, cemberut: 5.8, cuma: 6.86, gatal: 7.06, nek: 8.1, quoteEnd: 8.32,
  // aturan
  tiap: 10.24, naik: 10.92, plak: 12.06, tangan2: 13.16, cepat: 14.12,
  // coba
  minggu: 15.82, main: 16.86, layangan: 17.08, seharian: 17.42, lapangan: 18.0, berdebu: 18.3, pulangnya: 19.58, tidur: 20.92, siang: 21.16,
  // kucek
  matanya: 23.02, gatal2: 23.3, ia: 24.44, kucek: 24.62, kuat: 24.96, makin: 26.7, dikucek: 27.38, makin2: 28.32, gatal3: 28.54, jadi: 29.7, kucek2: 30.4,
  // merah
  nek2: 32.5, bangun: 32.88, mataBima: 34.68, merah: 35.26, bengkak: 36.12, berair: 36.8, lho: 38.54, kamu: 39.22, nangis: 39.66, quoteEnd2: 40.14,
  // fakta
  ternyata: 41.74, mengucek2: 42.82, sel: 43.64, selaput: 44.0, melepas: 44.6, histamin: 44.92, zat: 45.9, gatal4: 46.58, merah2: 47.1, makin3: 48.24,
  dikucek2: 48.46, banyak: 49.44, histaminnya: 49.68, tangan3: 51.2, kotor: 51.56, membawa: 52.56, kuman: 52.9, mata2: 53.28,
  // besok
  nenek: 55.04, menyuruh: 55.3, cuci: 55.78, lalu: 56.84, menempelkan: 57.08, kain: 57.6, basah: 57.8, dingin: 58.36, matanya2: 58.74, besoknya: 60.08,
  adiknya: 61.02, mengucek3: 61.34, plak2: 62.6, kali: 63.66, tangan4: 64.58, cepat2: 65.36,
};

/** Where things stand (local px of each place). The floor of the veranda is at 1420, so feet stay above the caption band. */
export const FLOOR_Y = 1420;
export const TERAS = { kursi: 300, bima: 520, bimaFront: 660, adik: 600, bimaBesok: 840, kucing: 860 };
export const LAP = { bima: 360, ground: 1300 };
export const PAD = { jar: 820, bima: 560, nenek: 370 };
/** The rocking chair's seat height over the floor (px): about 0.4 m at 350 px a metre. */
export const SEAT_H = 140;

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart; the wipe jumps under its panel. */
const c = (p: number, dx = 540) => p + dx;
const L = PLACE.lapangan, T = PLACE.teras, P = PLACE.padasan, M = PLACE.mata;
export const WHIPS = [15.47, 19.23, 59.73];
export const WIPES = [S.besok];
/** The breath before the turn (B71 b): the picture holds still from the end of "nangis?" to the lens. */
export const BREATH = [40.2, S.fakta] as const;
/** Bima's right eye (the viewer's left) as the camera sees it in the merah two-shot: the lens opens there. */
export const EYE_LOCAL = { x: 623, y: 1071 };                 // Depan at bimaFront, head turned 10 px to Nek Romlah
export const TWO_SHOT = { z: 1.6, x: 520, y: 1070 };
export const LENS = { at: S.fakta, dur: 0.6, x: 540 + (EYE_LOCAL.x - TWO_SHOT.x) * TWO_SHOT.z, y: 960 + (EYE_LOCAL.y - TWO_SHOT.y) * TWO_SHOT.z };
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(T), 960], [3.9, 1, c(T), 960], [5.3, 1.3, c(T, 600), 1040], [6.6, 1.3, c(T, 600), 1040], [7.4, 1.5, c(T, 470), 1030], [10.0, 1.5, c(T, 470), 1030],
  [10.9, 1.7, c(T, 440), 1010], [12.9, 1.7, c(T, 440), 1010], [13.6, 1.55, c(T, 430), 1010], [15.47, 1.55, c(T, 430), 1010],
  [15.82, 1, c(L), 960], [16.6, 1, c(L), 960], [17.5, 1.05, c(L, 600), 720], [18.1, 1.05, c(L, 600), 720], [18.7, 1.3, c(L, 420), 1130], [19.23, 1.3, c(L, 420), 1130],
  [19.58, 1, c(T), 960], [20.9, 1, c(T), 960], [21.9, 1.35, c(T, 420), 1010], [23.0, 1.35, c(T, 420), 1010],
  [23.02, 1.75, c(T, 560), 1010], [26.4, 1.75, c(T, 560), 1010], [27.6, 2.3, c(T, 660), 1065], [29.5, 2.3, c(T, 660), 1065], [30.5, 1.4, c(T, 500), 1000],
  [33.6, 1.4, c(T, 500), 1000], [34.68, 2.9, c(T, 650), 1075], [37.9, 2.9, c(T, 650), 1075], [38.54, TWO_SHOT.z, c(T, TWO_SHOT.x), TWO_SHOT.y],
  [S.fakta, TWO_SHOT.z, c(T, TWO_SHOT.x), TWO_SHOT.y],
  [S.fakta + 0.001, 1, c(M), 960], [43.9, 1, c(M), 960], [44.8, 1.3, c(M, 520), 1080], [50.6, 1.3, c(M, 520), 1080], [51.6, 1, c(M), 930], [S.besok, 1, c(M), 930],
  [S.besok + 0.001, 1, c(P), 960], [56.6, 1, c(P), 960], [57.4, 1.5, c(P, 480), 1000], [59.73, 1.5, c(P, 480), 1000],
  [60.08, 1, c(T), 960], [60.9, 1, c(T), 960], [61.6, 1.6, c(T, 680), 1080], [63.3, 1.6, c(T, 680), 1080], [64.2, 1.25, c(T, 560), 1010], [S.end, 1.25, c(T, 560), 1010],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
/** The slaps: "plak!", the two quicker ones of "selalu lebih cepat", and Bima's "Plak!" the next day. A small jolt on each (decays in 0.4 s), in world px. */
export const SLAPS = [W.plak, 13.5, 14.2, W.plak2];
export const joltAt = (t: number) => {
  const s = SLAPS.find((x) => t >= x && t < x + 0.4);
  return s === undefined ? 0 : 4 * Math.sin((t - s) * 60) * (1 - (t - s) / 0.4);
};
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t) + joltAt(t), y: through(CY, t) });

/** 1 = the hook frame (Bima's face close up on the batik texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [2.95, 1], [3.6, 0], [S.outro, 0], [66.06, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own clock: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < S.coba ? t : t - S.end);
export const HERO = { x: 540, y: 1080, w: 820 };                        // Bima's face and the two hands: 820 px of 1080 (76 % of the width)

/** The sun over the field: 0 morning (left, low) to 1 late afternoon (right, low), crossing on "seharian". */
export const sunAt = (t: number) => Math.min(1, Math.max(0, (t - 16.6) / 2.4));
/** The rubs of the kucek beat (the fists turn on the eyes); each one reddens the eyes a sixth more. */
export const RUBS = [W.kucek, 25.3, W.dikucek, 28.6, W.kucek2, 30.9];
/** How red, swollen and wet Bima's eyes are: 0 clear, 1 at the worst; the cold cloth brings them back from "dingin" on. */
export const redAt = (t: number) => {
  if (t >= W.dingin) return Math.max(0, 1 - (t - W.dingin) / 1.5);
  if (t >= S.merah) return 1;
  return RUBS.filter((r) => t > r + 0.2).length / RUBS.length;
};

export function makePlan(story: StoryT) {
  const r6 = (x: number) => Math.round(x * 1e6) / 1e6;           // the voice-timed durations add up with float noise
  const starts = story.beats.map((_, i) => r6(story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0)));
  const total = r6(story.beats.reduce((a, b) => a + b.dur, 0));
  const sting = starts[1] ?? 0;                                   // no sting beat (the voice has none, B91): the slot right after the hook
  const outro = starts.at(-1) ?? total;                           // must 2: the loop-back outro is the last beat
  const m = { sting, stingEnd: sting, react: NaN, outro, end: total };
  return {
    m, total, starts,
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)),
    tops: [] as { b: number; headline?: string }[],
    labels: [] as { to: number; text: string }[],
  };
}

/** The hero's box at time t, in the 1080 px frame: the hook face and hands, big at the hook, then it fades with the batik texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 900 * (0.3 + 0.7 * h) };
};
