/* Bu Tini selalu mengupas tebal kentang yang kehijauan: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88):
   every time below is a word time of words.json. Four places side by side in one world (B75), each 1080 px wide: the warung's back porch (teras), the prep
   room with the louvre window, the sack and the wooden cupboard (racik), the front table where the regulars eat (warung), and a lens into a slice of potato
   skin (lensa). The camera pushes inside a place, whips to the neighbouring place (0.35 s), opens the lens on Pak Harun's plate, wipes back to the prep room
   for Monday (a jump of two rooms) and whips back to the porch for the payoff.
   The hook is a potato being peeled thick, the green under the skin showing in the ribbon, on a texture of potato skin (B95); the knife is already cutting on
   frame 0 (the latest Intip analysis: the hook moves from the first frame); it fades into the porch and comes back for the loop (B41).
   // signature-moment: fakta | one ray, two colours
   // motion-exception: a whip between two places runs 0.35 s over about 1080 px; the wipe covers a jump of two rooms (B68, B75 a) */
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
export const S = { hook: 0, tantang: 3.74, buang: 9.38, coba: 16.38, jendela: 26.18, pahit: 32.92, fakta: 43.8, senin: 58.03, outro: 63.86, end: 64.56 };
/** The left edge of each place in the world. */
export const PLACE = { teras: 0, racik: 1080, warung: 2160, lensa: 3240 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // hook
  mengupas: 1.14, tebal: 1.56, kentang: 1.88, kehijauan: 2.36,
  // tantang
  dodi: 3.74, pegawai: 4.38, protes: 4.98, sayang: 6.16, bu2: 6.98, masih: 7.46, dimakan: 7.86, quoteEnd: 8.32,
  // buang
  tiap: 9.38, pagi: 10.06, sebaskom: 10.84, kulit: 11.34, masuk: 11.88, tong: 12.12, sampah: 12.28, kata: 13.16, dodi2: 13.44, sama: 14.24, buang: 14.7, uang: 14.98,
  // coba
  sabtu: 16.38, bu3: 17.52, pasar: 17.92, dodi3: 18.82, memasak: 19.22, perkedel: 19.62, kulitnya: 20.58, dikupas: 21.1, tipis: 21.46, katanya: 22.4, hijaunya: 23.34,
  hilang: 23.66, digoreng: 24.6,
  // jendela
  padahal: 26.18, karung: 27.28, tiap2: 27.88, pagi2: 28.22, kena: 28.44, matahari: 28.64, jendela: 29.22, tunasnya: 30.5, mencuat: 31.54,
  // pahit
  siangnya: 32.92, pak: 33.92, langganan: 34.9, setia: 35.72, menggigit: 36.66, pertama: 37.38, kok: 38.2, pahit: 38.7, lidahku: 39.94, kebakar: 40.86,
  piringnya: 42.04, didorong: 42.68,
  // fakta
  ternyata: 43.8, hijaunya2: 45.14, klorofil: 45.74, tidak: 46.92, beracun: 47.1, tapi: 47.86, cahaya: 48.38, membuatnya: 48.96, hijau: 49.38, memicu: 50.32,
  racun: 50.7, solanin: 51.0, paling: 51.7, kulit2: 52.84, mata: 53.4, tunas: 53.66, digoreng2: 54.72, kadarnya: 55.88, hampir: 56.2, tidak2: 56.54, turun: 56.72,
  // senin
  senin: 58.03, dodi4: 59.18, memindahkan: 59.38, karung2: 59.86, lemari: 60.46, gelap: 60.82, lalu: 61.54, mengupas2: 62.24, tebal2: 63.1, sekali: 63.62,
};

/** Where things stand (local px of each place). The floor line of the porch and the prep room is at 1420, so feet stay above the caption band. */
export const FLOOR_Y = 1420;
export const TERAS = { tini: 330, dodi: 760, dodiSit: 700, basin: 470, bin: 950 };        // Bu Tini on her low stool faces right, Dodi faces left
export const RACIK = { lemari0: 30, lemari1: 236, meja0: 262, meja1: 560, dodi: 410, nako0: 600, nako1: 880, karung: 742 };
export const WARUNG = { harun: 420, neckY: 960, mejaY: 1180, piring1: 520, piring2: 690, dodi: 850 };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart; the wipe jumps under its panel. */
const c = (p: number, dx = 540) => p + dx;
const T = PLACE.teras, R = PLACE.racik, Wr = PLACE.warung, L = PLACE.lensa;
export const WHIPS = [16.03, 32.57, 61.19];
export const WIPES = [S.senin];
/** The lens opens on Pak Harun's pushed plate as the camera sees it (z 1.1, centred on warung x 560, y 1000). */
export const LENS = { at: S.fakta, dur: 0.6, x: 540 + (WARUNG.piring2 - 560) * 1.1, y: 960 + (WARUNG.mejaY - 16 - 1000) * 1.1 };
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1.3, c(T, 470), 1150], [2.95, 1.3, c(T, 470), 1150], [3.74, 1, c(T), 960], [4.9, 1, c(T), 960], [5.9, 1.2, c(T, 560), 1060], [9.6, 1.2, c(T, 560), 1060],
  [11.0, 1.3, c(T, 700), 1110], [12.9, 1.3, c(T, 700), 1110], [13.6, 1.45, c(T, 690), 1000], [16.03, 1.45, c(T, 690), 1000],
  [16.38, 1, c(R), 960], [18.6, 1, c(R), 960], [19.3, 1.3, c(R, 470), 1000], [20.4, 1.3, c(R, 470), 1000], [20.95, 2.0, c(R, 430), 1090], [22.3, 2.0, c(R, 430), 1090],
  [22.95, 1.3, c(R, 500), 1000], [25.9, 1.3, c(R, 500), 1000], [26.9, 1.25, c(R, 640), 960], [29.9, 1.25, c(R, 640), 960], [30.5, 1.6, c(R, 740), 1150],
  [32.57, 1.6, c(R, 740), 1150],
  [32.92, 1, c(Wr), 960], [33.8, 1, c(Wr), 960], [34.7, 1.2, c(Wr, 560), 1010], [36.1, 1.2, c(Wr, 560), 1010], [36.7, 1.7, c(Wr, 430), 900], [41.6, 1.7, c(Wr, 430), 900],
  [42.3, 1.1, c(Wr, 560), 1000], [43.8, 1.1, c(Wr, 560), 1000],
  [43.801, 1, c(L), 960], [49.9, 1, c(L), 960], [50.6, 1.12, c(L), 1000], [54.3, 1.12, c(L), 1000], [55.0, 1, c(L), 2530], [58.03, 1, c(L), 2530],
  [58.031, 1.15, c(R, 690), 1040], [59.3, 1.15, c(R, 690), 1040], [60.3, 1.15, c(R, 470), 1040], [61.19, 1.15, c(R, 470), 1040],
  [61.54, 1.2, c(T, 545), 1080], [62.2, 1.2, c(T, 545), 1080], [63.0, 1.4, c(T, 620), 1120], [S.end, 1.4, c(T, 620), 1120],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
/** A small jolt when Pak Harun's tongue "burns" (decays in 0.6 s), in world px. */
export const joltAt = (t: number) => { const d = t - W.kebakar; return d < 0 || d > 0.6 ? 0 : 6 * Math.sin(d * 55) * (1 - d / 0.6); };
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t) + joltAt(t), y: through(CY, t) });

/** 1 = the hook frame (the potato peeled thick on the skin texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [2.95, 1], [3.6, 0], [S.outro, 0], [64.36, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
export const HERO = { x: 540, y: 1130, w: 820 };                        // the hook potato and its ribbon: 820 px of 1080 (76 % of the width)

/** The racik room's light: 1 = a sunny morning through the louvres, low = night (the montage of three mornings, 27.6 to 30.2 s). */
export const MORNINGS = [27.88, 28.64, 29.4];
export const sunAt = (t: number) => {
  if (t < 27.5 || t > 30.2) return 1;
  return Math.max(0.15, ...MORNINGS.map((m) => Math.max(0, 1 - Math.abs(t - m - 0.2) / 0.42)));
};
/** How green the sack's top potatoes are: 0 brown, 1 green (each morning adds a third). */
export const greenAt = (t: number) => Math.min(1, MORNINGS.filter((m) => t > m + 0.25).length / 3);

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

/** The hero's box at time t, in the 1080 px frame: the hook potato, big at the hook, then it fades with the skin texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 520 * (0.3 + 0.7 * h) };
};
