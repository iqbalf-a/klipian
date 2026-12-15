/* Makanan jatuh, belum lima menit?: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time
   below is a word time of words.json. Five places side by side in one world (B75), each 1080 px wide: the Rutgers test bench (lab), a slice of bread
   on a tile seen up close (mikro), a wet watermelon against a dry gummy candy (basah), a home kitchen where a boy drops his watermelon (dapur), and
   four floor samples side by side (lantai). The camera pushes inside a place and whips to the next one (0.35 s). The hook is a big watermelon wedge
   that drops onto a tile on a texture of watermelon flesh (B95); it fades into the lab and comes back for the loop (B41).
   // signature-moment: hasil | germs board the slice the instant it lands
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
export const S = { hook: 0, uji: 4.92, detik: 12.76, basah: 20.3, hasil: 26.86, lantai: 29.82, outro: 36.8, end: 37.5 };
/** The left edge of each place in the world. */
export const PLACE = { lab: 0, mikro: 1080, basah: 2160, dapur: 3240, lantai: 4320 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  jatuh: 0.32, belum: 1.06, lima0: 1.26, menit0: 1.48, katanya: 2.24, aman: 2.66, benar: 3.52, begitu: 3.82,
  // uji
  peneliti: 4.92, rutgers: 5.44, menguji: 5.82, empat: 7.28, makanan: 7.6, dijatuhkan: 7.92, empat2: 8.88, lantai: 9.4, lebih: 10.1, dua: 10.78, ribu: 11.22, kali: 11.52,
  // detik
  hasilnya: 12.76, kuman: 13.58, pindah: 14.0, kurang: 14.76, satu: 15.48, detik: 15.98, makin: 16.82, lama: 17.06, menempel: 17.24, biasanya: 18.0, makin2: 18.64, banyak: 19.08,
  // basah
  semangka: 20.3, kemasukan: 21.54, kuman2: 21.88, basah: 22.54, kuman3: 23.42, tidak: 24.06, kaki: 24.42, mereka: 25.12, ikut: 25.38, terbawa: 25.68, air: 25.98,
  // hasil
  jadi: 26.86, aturan: 27.56, lima: 27.82, menit: 28.04, mitos: 28.48,
  // lantai
  yang: 29.82, menentukan: 30.12, basahnya: 31.16, jenis: 31.98, lantainya: 32.22, bukan: 32.94, lamanya: 33.1, karpet: 34.56, malah: 35.26, sedikit: 35.66, memindahkan: 36.0, kuman4: 36.46,
};

/** The test bench: its top, the four sample plates (x of each), the four foods in the order they are dropped, the counter panel on the wall. */
export const LAB = { top: 1230, plates: [215, 418, 662, 865], plateW: 180, panel: { x: 290, y: 640, w: 500, h: 210 } };
/** Up close: the tile's top, the bread's centre and size, the four bars (contact time) above it. */
export const MIKRO = { tile: 1260, roti: { x: 540, w: 620, h: 150 }, bars: { x: 230, y: 980, w: 620, h: 300 } };
/** The wet and the dry: the tile, the watermelon slice (left), the gummy candy (right), the big germ in the air. */
export const BASAH = { tile: 1300, melon: 330, jeli: 800, kuman: { x: 560, y: 760 } };
/** The kitchen: the floor line, the boy's feet, where the slice lands. */
export const DAPUR = { floor: 1330, anak: 760, jatuh: { x: 470 } };
/** The floor samples: their top, the four columns (x of each centre), the counts (relative, carpet least), the bars' base. */
export const LANTAI = { top: 1180, cols: [150, 400, 650, 900], w: 220, counts: [0.95, 0.95, 0.55, 0.12], base: 1000 };                  // steel and tile alike, wood varies, carpet least (Rutgers)

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. B152 b: the centre stays
 *  within 540 / z of the place's own edges, so the next place never shows. */
const c = (p: number, dx = 540) => p + dx;
const L = PLACE.lab, M = PLACE.mikro, B = PLACE.basah, D = PLACE.dapur, F = PLACE.lantai;
export const WHIPS = [12.41, 19.95, 26.2, 29.47];
/** The breath before the turn (B71 b): the kitchen holds still from the whip's landing until "Jadi". */
export const BREATH = [26.55, S.hasil] as const;
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(L), 960], [6.9, 1, c(L), 960], [7.6, 1.25, c(L), 1080], [9.8, 1.25, c(L), 1080], [10.3, 1.15, c(L), 860], [12.41, 1.15, c(L), 860],
  [12.76, 1, c(M), 960], [13.4, 1.5, c(M), 1180], [16.4, 1.5, c(M), 1180], [16.95, 1, c(M), 1000], [19.95, 1, c(M), 1000],
  [20.3, 1, c(B), 960], [21.0, 1.3, c(B, 430), 1130], [22.9, 1.3, c(B, 430), 1130], [23.5, 1.3, c(B, 560), 820], [25.0, 1.3, c(B, 560), 820], [25.6, 1.15, c(B, 500), 1080], [26.2, 1.15, c(B, 500), 1080],
  [26.55, 1, c(D), 960], [S.hasil, 1, c(D), 960], [27.5, 1.8, c(D, 560), 1180], [29.47, 1.8, c(D, 560), 1180],
  [29.82, 1, c(F), 960], [34.3, 1, c(F), 960], [34.85, 1.35, c(F, 680), 1050], [S.end, 1.35, c(F, 680), 1050],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t), y: through(CY, t) });

/** 1 = the hook frame (the watermelon on its flesh texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [4.2, 1], [4.8, 0], [S.outro, 0], [S.outro + 0.5, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own time: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
export const HERO = { x: 540, y: 1010, w: 800 };                        // the watermelon wedge: 800 px of 1080 (74 % of the width)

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

/** The hero's box at time t, in the 1080 px frame: the wedge, big at the hook, then it fades with the flesh texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: HERO.w * 0.8 * (0.3 + 0.7 * h) };
};
