/* Bang Ucok tukang gorengan mengganti minyaknya tiap tiga kali goreng: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88):
   every time below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: Ucok's cart (Jefri's small across the road), Jefri's
   cart (Ucok's small across the road), a side cut of Jefri's wajan on its stove, and a lens into the hot oil. The camera pushes inside a place, whips to the
   neighbouring place (0.35 s), opens the lens from Jefri's smoking wajan, and wipes back to Ucok's cart for the Monday payoff (three rooms).
   The hook is Ucok's wajan of clear oil on a texture of oil (B95); it fades into Ucok's cart and comes back for the loop (B41).
   // signature-moment: fakta | water and air snip oil
   // motion-exception: a whip between two places runs 0.35 s over 1080 px; the wipe covers a jump of three rooms (B68, B75 a) */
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

/** Beat starts in seconds (the voice: the first word of each beat). */
export const S = { hook: 0, sting: 3.38, tantang: 4.86, hemat: 10.16, ramai: 14.96, tanda: 21.08, asap: 28.38, fakta: 37.44, senin: 49.2, outro: 58.58, end: 59.28 };
/** The left edge of each place in the world. */
export const PLACE = { ucok: 0, jefri: 1080, wajan: 2160, lensa: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook and sting
  tiga: 2.32, intip: 3.38,
  // tantang
  jefri: 4.86, seberang: 6.66, tertawa: 7.12, masih: 7.76, bening: 8.32, dibuang: 8.88, cok: 9.46, quoteEnd: 9.54,
  // hemat
  minyak: 10.16, wajanJ: 10.82, tidak: 11.46, diganti: 11.88, cuma: 12.62, ditambah: 12.82, sedikit: 13.56, pagi: 14.06,
  // ramai
  tahu: 14.96, pisang: 15.98, bakwan: 16.82, ratusan: 17.74, masuk: 18.5, sama: 19.4, hari: 19.82,
  // tanda
  ketiga: 21.4, minyaknya: 22.1, menggelap: 22.56, kelima: 23.62, mengental: 24.3, tahu2: 25.78, busa: 26.5, naik: 26.78, bibir: 27.68,
  // asap
  sabtu: 28.38, sore: 29.32, antrean: 29.9, panjang: 30.72, wajan3: 32.1, tiba: 32.84, berasap: 33.22, tebal: 33.54, pembeli: 34.12, batuk: 34.64, lalu: 35.52, pindah: 36.0,
  // fakta
  ternyata: 37.44, air: 38.34, adonan: 39.12, udara: 39.82, memecah: 40.32, panas: 41.2, menggoreng: 42.08, pecahan: 42.9, menumpuk: 43.44,
  kental: 44.6, berbusa: 45.48, gelap: 46.56, berasap2: 47.38, suhu: 48.06, rendah: 48.52,
  // senin
  senin: 49.2, pagi2: 49.7, jefri2: 50.18, datang: 50.72, jeriken: 51.42, baru: 52.0, ucok: 53.3, senyum: 54.02, hitung: 55.04, satu: 55.48, dua: 56.78, tiga2: 57.92,
};

/** Where things stand in each street place (local px). The cart is drawn in its own px (wajan at x 640) and moved `dx` to the left, so the wajan and the seller's
 *  head stand at the middle of the frame and the right side keeps room for the queue and the far cart. The seller is a bust at `sellerS` (his head the size of
 *  the people drawn side-on), the base of his neck at `neckY`. */
export const CART = { dx: -100, dxJ: -130, wajanX: 540, wajanY: 1062, headY: 905, neckY: 980, sellerS: 0.72 };   // dxJ: Jefri's cart sits further left, room for a queue of three

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart; the wipe jumps under its panel. */
const c = (p: number, dx = 540) => p + dx;
const U = PLACE.ucok, J = PLACE.jefri, Wj = PLACE.wajan, L = PLACE.lensa;
export const WHIPS = [4.62, 20.85, 28.1];
export const WIPES = [S.senin];
export const LENS = { at: S.fakta, dur: 0.6, x: 640 + CART.dxJ, y: CART.wajanY };     // the lens opens on Jefri's wajan as the camera sees it (z 1, centred on his place)
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(U), 960], [3.1, 1, c(U), 960], [4.55, 1.18, c(U), 1000], [4.62, 1.18, c(U), 1000],
  [4.97, 1, c(J), 960], [7.0, 1, c(J), 960], [7.7, 1.35, c(J), 880], [9.9, 1.35, c(J), 880], [10.6, 1.4, c(J), 890], [17.4, 1.4, c(J), 890],
  [18.6, 1.15, c(J, 560), 1000], [20.85, 1.15, c(J, 560), 1000],
  [21.2, 1, c(Wj), 960], [25.2, 1.12, c(Wj), 960], [26.5, 1.12, c(Wj), 960], [27.7, 1.24, c(Wj, 700), 900], [28.1, 1.24, c(Wj, 700), 900],
  [28.45, 1, c(J), 960], [32.0, 1, c(J), 960], [32.6, 1.08, c(J, 600), 1000], [34.0, 1.08, c(J, 600), 1000], [34.8, 1, c(J), 960], [37.44, 1, c(J), 960],
  [37.441, 1, c(L), 860], [40.0, 1, c(L), 860], [40.6, 1.15, c(L), 820], [42.6, 1.15, c(L), 820], [43.3, 1, c(L), 860], [43.9, 1, c(L), 860], [44.5, 1, c(L), 2030], [49.2, 1, c(L), 2030],
  [49.201, 1, c(U), 960], [54.6, 1, c(U), 960], [55.4, 1.15, c(U, 640), 1000], [59.28, 1.15, c(U, 640), 1000],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
/** A small shake as the smoke bursts out (decays in 0.6 s), in world px. */
export const kickAt = (t: number) => { const d = t - W.tiba; return d < 0 || d > 0.6 ? 0 : 7 * Math.sin(d * 60) * (1 - d / 0.6); };
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t) + kickAt(t), y: through(CY, t) });

/** 1 = the hook frame (Ucok's wajan on the oil texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.1, 1], [3.9, 0], [S.outro, 0], [59.0, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
export const HERO = { x: 540, y: 1120, w: 820 };                        // the hook wajan: 820 px of 1080 (76 % of the width)

/** The light of the day: 0 = noon, 1 = Saturday dusk (sore), -1 = Monday morning. */
export const dayAt = (t: number) => at([[0, 0], [28.2, 0], [28.6, 1], [38.1, 1], [38.15, 0], [49.2, 0], [49.21, -1], [58.58, -1], [59.0, 0]], t);

export function makePlan(story: StoryT) {
  const r6 = (x: number) => Math.round(x * 1e6) / 1e6;           // the voice-timed durations add up with float noise (59.28000000000001)
  const starts = story.beats.map((_, i) => r6(story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0)));
  const total = r6(story.beats.reduce((a, b) => a + b.dur, 0));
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

/** The hero's box at time t, in the 1080 px frame: the hook wajan, big at the hook, then it fades with the oil texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 420 * (0.3 + 0.7 * h) };
};
