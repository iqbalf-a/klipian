/* Bu Rina melarang anak-anaknya menahan bersin — the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time below is a word
   time of words.json. Seven places side by side in one world (B75): Yoga's head close up, a three-panel comic strip (class, mosque, crush), Bu Rina's kitchen with the
   rule on the kulkas door, the school field at the Monday flag ceremony, the UKS room, a cut-away lens of a man's throat and a hospital bed. The camera pushes inside a
   place, whips to a neighbouring place (B68) and wipes (a dark paper panel sweeps the frame) when it jumps two rooms or more on a story change.
   The hook is Yoga's bust on a texture of his school shirt; it fades into the kitchen door and comes back for the loop (B41, B95).
   // signature-moment: tahan | x-ray flash at the pletak
   // motion-exception: a whip between two places runs 0.35 s over 1080 px; a wipe covers a jump of two or three rooms (B68, B75 a) */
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
/** Short form: [t, v] pairs. */
export const k = (...p: [number, number][]): Key[] => p.map(([t, v]) => ({ t, v }));
export const at = (p: [number, number][], t: number) => through(k(...p), t);

/** Beat starts in seconds (the voice: the first word of each beat). */
export const S = {
  hook: 0, sting: 3.96, kulkas: 5.3, yoga: 15.62, diam: 25.98, tanda: 38.38, tantang: 49.54, tasya: 59.86, upacara: 72.06, tahan: 82.22,
  hp: 95.38, fakta: 104.84, rawat: 117.6, siku: 128.98, outro: 142.52, end: 143.22,
};
/** The left edge of each place in the world (each place is a 1080 px wide room; the rooms touch). */
export const PLACE = { kepala: 1080, panel: 2160, dapur: 3240, lapangan: 4320, uks: 5400, tenggorokan: 6480, rs: 7560 };

/** The voice, word by word (seconds): what a drawing waits for. */
export const W = {
  // kulkas
  rumah: 5.64, gang: 6.86, aturan: 7.58, ditempel: 8.1, pintu: 8.68, kulkas: 8.9, jadwal: 10.08, piket: 10.36, mau: 11.08, bersin1: 11.56, saja: 12.24, tutup: 13.74, siku: 14.18,
  // yoga
  yoga: 15.62, kelas11: 17.32, kuno: 19.08, bilang: 20.3, bu: 21.2, mitos: 22.22, dulu: 22.72, bangga: 24.52, tanpa: 25.14, suara: 25.66,
  // diam
  kelas: 27.26, masjid: 28.28, gebetan: 29.44, sama: 31.0, hidung: 31.9, mulut: 33.06, ditelan: 34.94, teman: 36.3, kagum: 37.12,
  // tanda
  aneh: 40.74, telinga: 41.92, mata: 43.94, berair: 44.3, leher: 45.56, ditekan: 46.68, dalam: 47.44,
  // tantang
  geleng: 50.08, rinaBilang: 51.42, harus: 52.94, keluar: 53.44, menantang: 55.38, seminggu: 56.54, semua: 58.1,
  // tasya
  gawat: 60.54, tasya: 61.56, kelas5: 62.78, cubit2: 64.3, tasyaBilang: 65.94, aku: 68.52, khawatir: 70.6,
  // upacara
  upacara: 73.46, debu: 74.9, gatal: 77.44, kepsek: 79.96, pidato: 81.06, barisan: 81.86,
  // tahan
  cubit3: 83.56, katup: 84.72, tahan: 85.92, sekuat: 86.7, ada: 89.1, pletak: 90.2, lehernya: 91.26, serak: 92.84, istirahat: 93.92,
  // hp
  uks: 96.18, mencari: 97.36, hp: 97.9, ternyata: 98.76, dokter: 99.74, mencatat: 100.46, parah: 103.26,
  // fakta
  pria: 105.6, umur: 105.98, menahan: 107.02, cubitPria: 108.8, tutupMulut: 109.8, bagian: 111.08, tenggorokan: 112.16, robek: 112.66, menelan: 113.98, sakit: 114.76, suaraPria: 115.66, hilang: 116.18,
  // rawat
  dirawat: 117.8, tujuh: 118.24, makan: 119.34, selang: 119.82, dokternya: 121.2, berbahaya: 124.78, jarang: 126.4, nyata: 127.46,
  // siku
  debu2: 130.46, datang: 131.24, yoga2: 132.36, menunduk: 132.64, menutup: 133.76, sikunya: 134.58, bersin3: 135.66, keras: 136.28, rumah2: 137.46, tasya2: 138.5, bersin4: 139.12, senyum: 141.04, kulkas2: 142.12,
};

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart; a wipe jumps under the panel. */
const c = (p: number, dx = 540) => p + dx;
const D = PLACE.dapur, L = PLACE.lapangan;
export const ZOOM: Key[] = k(
  [0, 1.6], [3.9, 1.6], [W.ditempel, 1.9], [W.jadwal - 0.3, 1.9], [W.jadwal + 0.3, 1.75], [W.tutup, 1.75], [15.2, 1], [W.bangga - 0.4, 1], [W.bangga + 0.6, 1.22], [25.62, 1.22], [25.98, 1],
  [W.teman - 0.4, 1], [W.kagum + 0.6, 1.07], [38.0, 1.07], [38.38, 1],
  [W.telinga - 0.3, 1], [W.telinga + 0.3, 1.45], [W.mata - 0.3, 1.45], [W.mata + 0.3, 1.5], [W.leher - 0.3, 1.5], [W.leher + 0.3, 1.45], [W.dalam + 0.4, 1.45], [W.dalam + 1.2, 1.05], [49.54, 1.05],
  [49.541, 1.05], [W.menantang - 0.3, 1.05], [W.menantang + 0.4, 1.2], [W.semua + 0.4, 1.2], [59.3, 1.1], [W.khawatir - 0.4, 1.1], [W.khawatir + 0.3, 1.35], [71.7, 1.35], [72.06, 1],
  [W.gatal - 0.3, 1], [W.gatal + 0.3, 1.5], [W.kepsek - 0.4, 1.5], [W.kepsek + 0.2, 1.3], [81.7, 1.3], [82.22, 2.1],
  [W.pletak - 0.02, 2.2], [W.pletak + 0.12, 2.5], [W.pletak + 0.6, 2.25], [W.serak, 2.0], [95.0, 2.0], [95.38, 1],
  [W.hp - 0.2, 1], [W.hp + 0.3, 1.25], [104.5, 1.25], [104.84, 1],
  [W.robek - 0.3, 1], [W.robek + 0.25, 1.18], [117.2, 1.18], [117.6, 1], [127.0, 1.05], [128.98, 1.05],
  [128.981, 1], [W.yoga2 - 0.3, 1], [W.yoga2 + 0.4, 1.6], [W.keras + 0.4, 1.7], [137.1, 1.7], [137.46, 1.05], [W.senyum - 0.3, 1.05], [W.senyum + 0.5, 1.25], [143.22, 1.25],
);
export const CX: Key[] = k(
  [0, c(D, 250)], [W.jadwal - 0.3, c(D, 250)], [W.jadwal + 0.3, c(D, 300)], [W.tutup, c(D, 300)], [15.2, c(D)], [W.bangga - 0.4, c(D)], [W.bangga + 0.6, c(D, 720)], [25.62, c(D, 720)],
  [25.98, c(PLACE.panel)], [38.02, c(PLACE.panel)], [38.38, c(PLACE.kepala)],
  [W.telinga - 0.3, c(PLACE.kepala)], [W.telinga + 0.3, c(PLACE.kepala, 300)], [W.mata - 0.3, c(PLACE.kepala, 300)], [W.mata + 0.3, c(PLACE.kepala, 470)], [W.leher - 0.3, c(PLACE.kepala, 470)], [W.leher + 0.3, c(PLACE.kepala)], [49.54, c(PLACE.kepala)],
  // the wipe: the camera jumps under the panel at 49.54
  [49.541, c(D, 560)], [W.menantang - 0.3, c(D, 560)], [W.menantang + 0.4, c(D, 640)], [W.semua + 0.4, c(D, 640)], [59.3, c(D, 480)], [W.khawatir - 0.4, c(D, 480)], [W.khawatir + 0.3, c(D, 520)], [71.7, c(D, 520)],
  [72.06, c(L)], [W.gatal - 0.3, c(L)], [W.gatal + 0.3, c(L, 700)], [W.kepsek - 0.4, c(L, 700)], [W.kepsek + 0.2, c(L, 330)], [81.7, c(L, 330)], [82.22, c(L, 700)],
  [95.02, c(L, 700)], [95.38, c(PLACE.uks)], [W.hp - 0.2, c(PLACE.uks)], [W.hp + 0.3, c(PLACE.uks, 600)], [104.5, c(PLACE.uks, 600)],
  [104.84, c(PLACE.tenggorokan)], [117.25, c(PLACE.tenggorokan)], [117.6, c(PLACE.rs)], [128.98, c(PLACE.rs)],
  // the wipe back to the field (three rooms)
  [128.981, c(L)], [W.yoga2 - 0.3, c(L)], [W.yoga2 + 0.4, c(L, 700)], [137.1, c(L, 700)], [137.46, c(D)], [W.senyum - 0.3, c(D)], [W.senyum + 0.5, c(D, 400)], [143.22, c(D, 400)],
);
export const CY: Key[] = k(
  [0, 900], [W.jadwal - 0.3, 900], [W.jadwal + 0.3, 960], [W.tutup, 960], [15.2, 960], [W.bangga - 0.4, 960], [W.bangga + 0.6, 900], [25.62, 900], [25.98, 960],
  [38.38, 960], [W.telinga - 0.3, 960], [W.telinga + 0.3, 900], [W.mata - 0.3, 900], [W.mata + 0.3, 860], [W.leher - 0.3, 860], [W.leher + 0.3, 1120], [W.dalam + 0.4, 1120], [W.dalam + 1.2, 980], [49.54, 980],
  [49.541, 960], [W.menantang - 0.3, 960], [W.menantang + 0.4, 920], [W.semua + 0.4, 920], [59.3, 960], [W.khawatir - 0.4, 960], [W.khawatir + 0.3, 900], [71.7, 900], [72.06, 960],
  [W.gatal - 0.3, 960], [W.gatal + 0.3, 940], [W.kepsek - 0.4, 940], [W.kepsek + 0.2, 900], [81.7, 900], [82.22, 900], [W.pletak - 0.02, 900], [W.pletak + 0.12, 940], [W.lehernya, 960], [95.0, 960],
  [95.38, 960], [W.hp - 0.2, 960], [W.hp + 0.3, 900], [104.5, 900], [104.84, 960], [128.98, 960], [128.981, 960], [W.yoga2 - 0.3, 960], [W.yoga2 + 0.4, 900], [137.1, 900], [137.46, 960],
  [W.senyum - 0.3, 960], [W.senyum + 0.5, 900], [143.22, 900],
);
/** The two wipes: a dark paper panel sweeps across; the camera jumps at its middle. */
export const WIPES = [S.tantang, S.siku];
/** A small kick of the camera at the pletak (decays in 0.5 s), in world px. */
export const kickAt = (t: number) => { const d = t - W.pletak; return d < 0 || d > 0.5 ? 0 : 6 * Math.sin(d * 70) * (1 - d / 0.5); };
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t) + kickAt(t), y: through(CY, t) });

/** 1 = the hook frame (Yoga's bust on the shirt texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.1, 1], [3.9, 0], [142.52, 0], [143.0, 1], [143.22, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
export const HERO = { x: 540, y: 1250, s: 1 };                        // the bust is 800 units wide: 800 px (74 % of the width)

/** B71 b: the one breath. The ambient time stands still in the voice's pause after "sekuat tenaga", before "Ada bunyi pletak", then catches up. */
export const HOLD = { a: 87.9, b: 88.9 };
export const ambTime = (t: number) => (t < HOLD.a ? t : t < HOLD.b ? HOLD.a : t < HOLD.b + (HOLD.b - HOLD.a) ? HOLD.a + 2 * (t - HOLD.b) : t);

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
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

/** The hero's box at time t, in the 1080 px frame: Yoga's bust, big at the hook, then it fades with the shirt texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: 800 * HERO.s * (0.3 + 0.7 * h), h: 900 * HERO.s * (0.3 + 0.7 * h) };
};
