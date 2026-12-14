/* Bayi digundul biar rambutnya tebal?: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every
   time below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: one hair seen huge on the skin (helai),
   the skin cut open with its roots (kulit), the lab where five men shave one leg (lab), and the living room of a father with his baby (rumah).
   The camera pushes inside a place and whips to the next one (0.35 s). The hook is a baby's bald head being clipped, on a texture of baby skin and
   falling fine hairs (B95); it fades into the giant hair and comes back for the loop (B41).
   // signature-moment: hasil | shaved shin regrows level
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
export const S = { hook: 0, kasar: 4.28, akar: 9.94, uji: 16.0, hasil: 23.26, bawaan: 26.4, outro: 31.26, end: 31.96 };
/** The left edge of each place in the world. */
export const PLACE = { helai: 0, kulit: 1080, lab: 2160, rumah: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  digundul: 0.34, rambutnya: 1.2, tumbuh0: 1.54, tebal0: 1.74, benar: 2.5, begitu: 2.76,
  // kasar
  memang: 4.28, rambut: 4.84, baru: 5.12, terasa: 5.6, kasar: 5.94, ujung: 6.78, aslinya: 7.04, runcing: 7.36, tapi: 7.94, dicukur: 8.06, tumpul: 8.58,
  // akar
  padahal: 9.94, tumbuh: 10.98, akarnya: 11.32, bawah: 12.0, kulit: 12.22, pisau: 12.98, cukur: 13.18, tidak: 13.44, menyentuh: 13.82, sekali: 14.78,
  // uji
  peneliti: 16.0, menyuruh: 16.56, lima: 16.92, pria: 17.2, mencukur: 17.52, satu: 17.94, kakinya: 18.24, tiap: 18.6, minggu: 18.86,
  lebar: 19.72, kasar2: 20.42, cepat: 21.22, tumbuhnya: 21.5, tetap: 21.9, sama: 22.4,
  // hasil
  jadi: 23.26, mencukur2: 23.46, tidak2: 23.94, bikin: 24.24, rambut2: 24.52, tebal2: 24.92,
  // bawaan
  tebal3: 26.4, tipisnya: 26.62, kecil: 27.32, bawaan: 27.9, orang: 28.6, tuanya: 28.76, gundul: 29.14, tidak3: 30.1, hasilnya: 30.64, sama2: 31.06,
};

/** The giant hair: the skin's surface line, the long hair with its sharp tip, the row of short blunt stubbles, the finger that feels them. */
export const HELAI = { skin: 1300, long: { x: 330, tip: 560, w: 46 }, stub: [560, 690, 820, 950], stubH: 70, cut: 1250 };
/** The skin cut open: the surface, the bottom of the outer layer, the fat below, the four roots (x) with their bulbs (y), the hair top. */
export const KULIT = { surface: 760, epi: 850, fat: 1420, roots: [210, 430, 650, 870], bulb: 1250, top: 620 };
/** The lab: the floor, the bench seat, the five men (x of each, the one in the middle the signature's), the comparison cards. */
export const LAB = { floor: 1330, seat: 1200, men: [100, 275, 450, 625, 800], H: 140, peneliti: 965, cards: [75, 395, 715], cardY: 330, cardW: 290, cardH: 240, kalender: { x: 830, y: 620, w: 200, h: 220 } };
/** The living room: the floor, the sofa, the father (seat point), the baby on his lap, the two photos on the wall. */
export const RUMAH = { floor: 1420, seat: 1300, ayah: 400, bayi: 650, H: 260, Hb: 170, foto: [{ x: 560, y: 560 }, { x: 760, y: 560 }] };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. B152 b: the centre stays
 *  within 540 / z of the place's own edges, so the next place never shows. */
const c = (p: number, dx = 540) => p + dx;
const H = PLACE.helai, K = PLACE.kulit, L = PLACE.lab, R = PLACE.rumah;
export const WHIPS = [9.59, 15.65, 26.05];
/** The breath before the turn (B71 b): the cards and the men hold still from the end of "sama." until "Jadi". */
export const BREATH = [22.7, S.hasil] as const;
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(H), 960], [4.6, 1, c(H), 960], [5.5, 1.3, c(H, 655), 1120], [6.5, 1.3, c(H, 655), 1120],
  [7.1, 1.3, c(H, 430), 720], [7.75, 1.3, c(H, 430), 760], [8.5, 1.45, c(H, 420), 1150], [9.59, 1.45, c(H, 420), 1150],
  [9.94, 1, c(K), 960], [10.9, 1, c(K), 960], [11.7, 1.25, c(K, 440), 1150], [12.7, 1.25, c(K, 440), 1150],
  [13.2, 1, c(K), 920], [14.3, 1, c(K), 920], [15.0, 1.1, c(K), 1000], [15.65, 1.1, c(K), 1000],
  [16.0, 1, c(L), 960], [19.3, 1, c(L), 960], [19.8, 1.1, c(L), 860], [22.7, 1.1, c(L), 860],
  [S.hasil, 1.1, c(L), 860], [23.9, 2.0, c(L, 450), 1250], [26.05, 2.0, c(L, 450), 1250],
  [26.4, 1, c(R), 960], [27.2, 1, c(R), 960], [27.9, 1.2, c(R, 470), 1100], [28.9, 1.2, c(R, 470), 1100], [29.5, 1.04, c(R, 560), 940], [S.end, 1.04, c(R, 560), 940],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** The hairs on the shaved shin (0 = just shaved, 1 = as long as the other shin's): shaved on "mencukur" and each "minggu", then regrown in the
 *  signature beat to exactly the unshaved shin's length (bare from the shave through the comparison). */
export const tumbuhAt = (t: number) => {
  if (t < W.mencukur + 0.3) return 1;
  if (t < 19.3) return 0;
  if (t < 23.95) return 0;                                         // bare until the camera has landed on his shins
  return Math.min(1, (t - 23.95) / 0.9);
};

/** 1 = the hook frame (the baby's head on the skin texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.55, 1], [4.15, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1180, w: 800 };                         // the baby's head: 800 px of 1080 (74 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the baby's head, big at the hook, then it fades with the skin texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * (0.3 + 0.7 * h) };
};
