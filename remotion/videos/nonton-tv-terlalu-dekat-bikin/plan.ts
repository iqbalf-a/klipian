/* Nonton TV terlalu dekat?: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time
   below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: a 1960s TV shop where a wooden colour set
   leaks rays and a technician pulls it back and plates it (toko), a clinic waiting room with a flat set, the boy sitting close and the eye
   doctor beside a big model eye (klinik), the boy's living room where he scoots up close to the set under the old warning sign drawn by his
   parents (ruang), and the eye check room with the letter chart and the glass pane to the garden (periksa). The camera pushes inside a place and
   whips to the next one (0.35 s). The hook is the boy's face lit by a set at night (B95: the dark room with the set's light flickering on the
   wall); it fades into the shop and comes back for the loop (B41).
   // signature-moment: hasil | the arrow from the set to the glasses on the warning sign snaps in two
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

/** Beat starts in seconds (the voice: the first word of each beat). No sting (B132). */
export const S = { hook: 0, asal: 4.66, layar: 13.76, anak: 20.8, hasil: 28.9, periksa: 32.52, outro: 36.76, end: 37.46 };
/** The left edge of each place in the world. */
export const PLACE = { toko: 0, klinik: 1080, ruang: 2160, periksa: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  tv0: 0.64, terlalu0: 0.92, dekat0: 1.26, nanti: 1.78, matanya0: 2.1, minus0: 2.46, benar: 3.4, begitu: 3.78,
  // asal
  larangan: 4.66, muncul: 5.28, tahun: 5.68, puluhan: 6.22, ada: 7.12, tv1: 7.8, berwarna: 8.22, bocor: 9.06, radiasi: 9.54, lalu: 10.58, pabriknya: 10.88, menarik: 11.4, memperbaiki: 12.2,
  // layar
  sekarang: 13.94, tidak0: 14.34, kata: 15.42, ahli: 15.66, mata0: 15.9, duduk: 16.72, layar: 17.2, tidak1: 17.46, merusak: 17.76, paling: 18.78, cuma: 19.0, cepat: 19.68, lelah: 19.94,
  // anak
  anak: 20.8, suka: 21.38, duduk2: 21.56, karena: 22.1, matanya: 22.4, kuat: 22.8, melihat: 23.18, dekat2: 23.74, tapi: 24.48, kalau: 24.78, selalu: 25.12, mendekat: 25.6, bisa: 26.36, matanya2: 26.78, minus2: 27.28, duluan: 27.5,
  // hasil
  jadi: 28.9, tv3: 29.58, tidak3: 29.78, bikin: 30.06, minus3: 30.34, itu: 31.1, mitos: 31.36,
  // periksa
  kalau2: 32.52, menempel: 33.14, layar2: 33.6, periksakan: 34.24, matanya3: 34.58, dan: 35.36, istirahatkan: 35.5, mata4: 36.04, sesekali: 36.28,
};

/** The 1960s shop: the floor line, the wooden set (centre x, screen box), the meter on its stand, the technician's spot. */
export const TOKO = { lantai: 1300, tv: { x: 560, atas: 800, bawah: 1180 }, ukur: { x: 905, y: 1000 }, teknisi: 180 };
/** The clinic waiting room: the floor line, the flat set on its low unit, the boy sitting in front, the model eye, the doctor. */
export const KLINIK = { lantai: 1360, tv: { x: 250, y: 880, w: 380, h: 250 }, ukur: { x: 520, y: 1090 }, bocah: { x: 330, y: 1590 }, bola: { x: 670, y: 950 }, dokter: 900 };
/** The living room: the floor line, the set on its unit (right), the long seat (left), the warning sign above the set, the boy's two spots. */
export const RUANG = { lantai: 1320, tv: { x: 830, y: 920, w: 360, h: 240 }, kursi: { x: 250, y: 1270 }, papan: { x: 820, y: 700, w: 400, h: 280 }, dekat: { x: 640, y: 1720 }, jauh: { x: 250, y: 1290 } };
/** The eye check room: the floor line, the letter chart (left), the glass pane (right), the exam chair. */
export const PERIKSA = { lantai: 1380, kartu: { x: 260, y: 640, w: 300, h: 420 }, kaca: { x: 650, y: 640, w: 330, h: 300 }, kursi: { x: 620, y: 1600 } };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. B152 b: the centre stays
 *  within 540 / z of the place's own edges, so the next place never shows. */
const c = (p: number, dx = 540) => p + dx;
const A = PLACE.toko, B = PLACE.klinik, C = PLACE.ruang, D = PLACE.periksa;
export const WHIPS = [13.41, 20.45, 33.9];
/** The breath before the turn (B71 b): the warning sign holds still from the camera's landing until "Jadi". */
export const BREATH = [28.4, S.hasil] as const;
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(A), 960], [6.9, 1, c(A), 960], [7.6, 1.35, c(A, 610), 1020], [10.2, 1.35, c(A, 610), 1020], [10.7, 1.1, c(A, 520), 1000], [13.41, 1.1, c(A, 520), 1000],
  [13.76, 1, c(B), 960], [15.2, 1, c(B), 960], [15.7, 1.3, c(B, 660), 1060], [16.4, 1.3, c(B, 660), 1060], [16.9, 1.3, c(B, 440), 1130], [18.5, 1.3, c(B, 440), 1130], [19.0, 1.6, c(B, 345), 1200], [20.45, 1.6, c(B, 345), 1200],
  [20.8, 1, c(C), 960], [22.0, 1, c(C), 960], [22.5, 1.25, c(C, 520), 1150], [24.1, 1.25, c(C, 520), 1150], [24.6, 1, c(C), 960], [27.9, 1, c(C), 960], [28.4, 1.6, c(C, 740), 690], [S.hasil, 1.6, c(C, 740), 690],
  [32.2, 1.6, c(C, 740), 690], [32.7, 1.3, c(C, 660), 1200], [33.9, 1.3, c(C, 660), 1200],
  [34.25, 1, c(D), 960], [35.2, 1, c(D), 960], [35.7, 1.25, c(D, 620), 1000], [S.outro, 1.25, c(D, 620), 1000], [S.end, 1.25, c(D, 620), 1000],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the hook frame (the boy's lit face at night), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [4.15, 1], [4.7, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 500, y: 1080, w: 820 };                        // the boy's head and the lit edge of the set: 820 px of 1080 (76 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the boy's head and the set's lit edge, big at the hook, then it fades with the night room. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * 0.9 * (0.3 + 0.7 * h) };
};
