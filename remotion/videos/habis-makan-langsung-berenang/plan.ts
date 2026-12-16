/* Habis makan langsung berenang?: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time
   below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: a review room with a journal and a balance
   (arsip), the boy drawn as a body map with the blood running (tubuh), the end of an indoor lane where a tired swimmer has a cramp (lintasan), and an
   outdoor family pool with the old warning sign (kolam). The camera pushes inside a place and whips to the next one (0.35 s). The hook is the boy at
   the water's surface eating a drumstick, on a texture of deep pool water (B95); it fades into the review room and comes back for the loop (B41).
   // signature-moment: hasil | the warning sign topples into the pool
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
export const S = { hook: 0, kajian: 5.84, darah: 13.8, kram: 20.06, hasil: 25.38, santai: 28.48, outro: 33.02, end: 33.74 };                // the outro is 0.72 s (0.7 s gave the beats a float sum off by 1e-15, must 2)
/** The left edge of each place in the world. */
export const PLACE = { arsip: 0, tubuh: 1080, lintasan: 2160, kolam: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  makan0: 0.94, langsung: 1.32, berenang0: 1.64, nanti: 2.4, kram0: 2.74, tenggelam0: 3.22, benar: 4.2, begitu: 4.84,
  // kajian
  palang: 5.84, mengkaji: 6.64, larangan0: 7.3, tahun: 7.78, sebelas: 8.42, hasilnya: 9.16, makan: 10.0, berenang: 10.56, tidak: 10.94, terbukti: 11.24, menambah: 11.76, risiko: 12.12, tenggelam: 12.42,
  // darah
  memang: 13.8, sebagian: 14.58, darah: 14.86, mencerna: 15.64, makanan: 15.98, tapi: 16.9, darah2: 17.08, cukup: 17.46, perut: 18.02, otot: 18.38, sekaligus: 18.62,
  // kram
  kram: 20.06, datang: 20.62, otot2: 21.2, kelelahan: 21.48, tubuh: 22.12, kurang: 22.4, cairan: 22.6, bukan: 23.36, perut2: 23.82, kenyang: 24.0,
  // hasil
  jadi: 25.38, larangan: 26.08, cuma: 26.74, mitos: 27.16,
  // santai
  kalau: 28.48, begah: 29.02, berenang2: 29.38, santai: 29.94, mual: 30.86, tidak2: 31.5, perlu: 32.06, menunggu: 32.2, setengah: 32.5, jam: 32.82,
};

/** The review room: the desk's top, the journal (left) and the balance (right). */
export const ARSIP = { meja: 1250, jurnal: { x: 330, w: 330, h: 420 }, timbangan: { x: 770, tiang: 860, lengan: 190 } };
/** The body map: the boy standing, his head centre, heart, stomach, arm and thigh muscles (world, in his place). */
export const TUBUH = { kaki: 1560, H: 380, jantung: { x: 585, y: 1140 }, lambung: { x: 525, y: 1250 }, otot: [{ x: 342, y: 1091 }, { x: 738, y: 1091 }, { x: 478, y: 1440 }, { x: 602, y: 1440 }] };
/** The lane end: the deck edge, the tired swimmer sitting on it, his bottle, the lap board, the boy in his ring. */
export const LINTASAN = { tepi: 1160, pria: 400, botol: 640, papan: { x: 860, y: 700 }, anak: { x: 800, y: 1300 } };
/** The family pool: the deck edge, the warning sign (its post's foot), the hourglass on the deck. */
export const KOLAM = { tepi: 1120, papan: { x: 300, kaki: 1100 }, pasir: { x: 880, y: 1050 } };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. B152 b: the centre stays
 *  within 540 / z of the place's own edges, so the next place never shows. */
const c = (p: number, dx = 540) => p + dx;
const A = PLACE.arsip, T = PLACE.tubuh, L = PLACE.lintasan, K = PLACE.kolam;
export const WHIPS = [13.45, 19.7, 24.6];
/** The breath before the turn (B71 b): the pool holds still from the whip's landing until "Jadi". */
export const BREATH = [24.95, S.hasil] as const;
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(A), 960], [7.4, 1, c(A), 960], [7.9, 1.35, c(A, 420), 1060], [9.1, 1.35, c(A, 420), 1060], [9.6, 1.35, c(A, 660), 1020], [13.45, 1.35, c(A, 660), 1020],
  [13.8, 1, c(T), 960], [15.2, 1, c(T), 960], [15.7, 1.5, c(T), 1200], [16.8, 1.5, c(T), 1200], [17.3, 1.05, c(T), 1000], [19.7, 1.05, c(T), 1000],
  [20.05, 1, c(L), 960], [21.4, 1, c(L), 960], [21.9, 1.4, c(L, 430), 1040], [23.1, 1.4, c(L, 430), 1040], [23.6, 1.4, c(L, 680), 1120], [24.6, 1.4, c(L, 680), 1120],
  [24.95, 1, c(K), 960], [S.hasil, 1, c(K), 960], [26.0, 1.6, c(K, 420), 960], [28.2, 1.6, c(K, 420), 960], [28.9, 1, c(K), 960], [S.end, 1, c(K), 960],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the hook frame (the boy in deep water), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [5.15, 1], [5.75, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1000, w: 800 };                        // the boy's head, hand and drumstick: 800 px of 1080 (74 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the boy's head with his raised hand, big at the hook, then it fades with the water. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * 0.9 * (0.3 + 0.7 * h) };
};
