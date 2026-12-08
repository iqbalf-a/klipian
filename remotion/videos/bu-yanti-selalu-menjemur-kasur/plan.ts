/* Bu Yanti selalu menjemur kasur tiap Minggu: the timing and the camera of this video (pure: no React). Look 2d (B28), built to the voice (B88): every time
   below is a word time of words.json (the wav trimmed of its "Intip yuk", B132). Three places side by side in one world (B75), each 1080 px wide: Raka's
   bedroom with the wooden dipan, the window and the wall calendar (kamar), the yard with the bamboo jemuran (halaman), and a lens into the kapok of the
   mattress (lensa). The camera pushes inside a place, whips to the neighbouring one (0.35 s), looks up at the sky while the month of rain rolls in, opens
   the lens on the new sheet, and whips out of the lens into the sunny yard for the payoff.
   The hook is the striped mattress hanging over the pole, Bu Yanti's rattan beater already swinging on frame 0, on a pale texture of the ticking (B95); it
   fades into the bedroom and comes back for the loop (B41).
   // signature-moment: fakta | the sun beam stops the eggs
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

/** Beat starts in seconds (the voice: the first word of each beat). No sting beat (B132: the message has no sting="intip yuk"). */
export const S = { hook: 0, tantang: 4.16, ritual: 9.88, lupa: 15.02, bersin: 21.7, fakta: 29.14, minggu: 44.3, outro: 48.72, end: 49.42 };
/** The left edge of each place in the world. */
export const PLACE = { kamar: 0, halaman: 1080, lensa: 2160 };

/** The voice, word by word (seconds): what a drawing waits for. "Kasur" of the ritual starts at 10.64 (the silence before it ends there). */
export const W = {
  // hook
  menjemur: 1.32, kasur0: 1.72, minggu0: 2.58, pagi: 2.84,
  // tantang (the voice opens with a sigh, "Hah,")
  hah: 4.16, raka: 4.68, smp: 6.06, menggerutu: 6.78, kasurnya: 7.54, kotor: 8.52, bu: 9.22, quoteEnd: 9.57,
  // ritual
  kasur: 10.64, digotong: 11.2, halaman: 11.68, ditepuk: 12.54, tepuk2: 12.8, lalu: 13.44, dibalik: 13.62, siang: 14.14,
  // lupa
  lalu2: 15.02, sebulan: 15.62, hujan: 16.44, empat: 17.72, minggu1: 18.06, kasur1: 18.42, tidak: 18.82, dijemur: 19.02, baunya: 19.88, apak: 20.7,
  // bersin
  tiap: 21.7, bangun: 22.38, raka2: 23.28, bersin: 23.48, bersin2: 23.72, bu2: 24.44, kasurnya2: 24.88, kenapa: 25.3, quoteEnd2: 26.04, padahal: 26.32,
  seprei: 26.88, diganti: 27.42,
  // fakta
  ternyata: 29.14, kasur3: 30.4, tinggal: 30.88, tungau: 31.4, kecil: 32.8, dilihat: 33.3, mereka: 34.08, makan: 34.74, serpihan: 35.08, kulit: 35.44,
  hidupnya: 36.4, lembap: 37.62, dalam: 38.38, penelitian: 39.02, telur: 39.98, kena: 40.72, matahari: 40.88, tiga: 41.56, jam: 41.8, tidak2: 42.1,
  menetas: 42.46,
  // minggu
  minggu2: 44.3, cerah: 45.76, raka3: 46.54, menggotong: 47.26, kasur4: 47.64, halaman2: 48.02, duluan: 48.32,
};

/** Where things stand (local px of each place). The floor of the bedroom and the ground of the yard are at 1420, above the caption band. */
export const FLOOR_Y = 1420;
/** The bedroom: the dipan's frame top, the mattress on it, the pillow end; Raka at the window, Bu Yanti at the foot of the bed. */
export const KAMAR = { bedL: 300, bedR: 860, frameTop: 1300, mattTop: 1256, raka: 190, yanti: 945, rakaHip: 560, calX: 660, calY: 835 };
/** The yard: where people come in from the side of the house (the left edge), the jemuran's two posts and its pole (low enough for a hand to reach, B127). */
export const HAL = { enter: 40, postL: 560, postR: 1010, pole: 1130, yantiBeat: 470 };
/** The hung mattress: its front panel under the pole. */
export const HUNG = { x0: 585, x1: 985, top: 1118, bottom: 1300 };

/** The camera: (x, y) is the world point at the centre of the frame, z the zoom. A whip is a key pair 0.35 s apart. */
const c = (p: number, dx = 540) => p + dx;
const K = PLACE.kamar, H = PLACE.halaman, L = PLACE.lensa;
export const WHIPS = [10.29, 17.37, 43.95];
/** The breath before the turn (B71 b): the picture holds still from the end of "diganti" to the lens. */
export const BREATH = [28.64, S.fakta] as const;
/** The point of the new sheet the lens opens on, and the shot it opens from. */
export const SHEET_PT = { x: 700, y: 1272 };
export const TWO_SHOT = { z: 1.8, x: 690, y: 1220 };
export const LENS = { at: S.fakta, dur: 0.6, x: 540 + (SHEET_PT.x - TWO_SHOT.x) * TWO_SHOT.z, y: 960 + (SHEET_PT.y - TWO_SHOT.y) * TWO_SHOT.z };
// [t, zoom, centre x, centre y]
const CAM: [number, number, number, number][] = [
  [0, 1, c(K), 960], [4.16, 1, c(K), 960], [5.2, 1.45, c(K, 260), 1130], [6.9, 1.45, c(K, 260), 1130], [7.6, 1.05, c(K, 600), 1060], [10.29, 1.05, c(K, 600), 1060],
  [10.64, 1, c(H), 960], [11.3, 1, c(H), 960], [12.2, 1.35, c(H, 640), 1110], [13.4, 1.35, c(H, 640), 1110], [14.1, 1.1, c(H, 600), 960], [15.02, 1.1, c(H, 600), 960],
  [15.35, 1.2, c(H, 600), 380], [15.75, 1.2, c(H, 600), 380], [16.4, 1.05, c(H, 600), 980], [17.37, 1.05, c(H, 600), 980],
  [17.72, 2.3, c(K, KAMAR.calX), KAMAR.calY + 20], [19.4, 2.3, c(K, KAMAR.calX), KAMAR.calY + 20], [20.1, 1.35, c(K, 640), 1120], [21.7, 1.35, c(K, 640), 1120],
  [22.3, 1.7, c(K, 520), 1170], [24.2, 1.7, c(K, 520), 1170], [24.9, 1.3, c(K, 720), 1120], [26.5, 1.3, c(K, 720), 1120],
  [27.3, TWO_SHOT.z, c(K, TWO_SHOT.x), TWO_SHOT.y], [S.fakta, TWO_SHOT.z, c(K, TWO_SHOT.x), TWO_SHOT.y],
  [S.fakta + 0.001, 1, c(L), 960], [31.0, 1, c(L), 960], [31.6, 1.5, c(L, 640), 1050], [33.9, 1.5, c(L, 640), 1050], [34.5, 1.25, c(L, 540), 860],
  [37.3, 1.25, c(L, 540), 860], [37.9, 1.3, c(L, 600), 1080], [39.6, 1.3, c(L, 600), 1080], [40.2, 1.6, c(L, 360), 1230], [40.7, 1.6, c(L, 360), 1230],
  [41.3, 1.15, c(L, 450), 1020], [43.95, 1.15, c(L, 450), 1020],
  [44.3, 1, c(H), 960], [46.2, 1, c(H), 960], [47.0, 1.3, c(H, 380), 1150], [47.8, 1.3, c(H, 380), 1150], [48.72, 1.25, c(H, 470), 1120], [S.end, 1.25, c(H, 470), 1120],
];
export const ZOOM: Key[] = CAM.map(([t, z]) => ({ t, v: z }));
export const CX: Key[] = CAM.map(([t, , x]) => ({ t, v: x }));
export const CY: Key[] = CAM.map(([t, , , y]) => ({ t, v: y }));
/** The beats of the rattan beater on the hung mattress, and Raka's two sneezes: a small jolt on each (decays in 0.35 s), in world px. */
export const HITS = [W.ditepuk, W.tepuk2, 13.06];
export const SNEEZES = [W.bersin, W.bersin2];
export const joltAt = (t: number) => {
  const s = [...HITS, ...SNEEZES].find((x) => t >= x && t < x + 0.35);
  return s === undefined ? 0 : 3 * Math.sin((t - s) * 60) * (1 - (t - s) / 0.35);
};
export const camAt = (t: number) => ({ z: through(ZOOM, t), x: through(CX, t) + joltAt(t), y: through(CY, t) });

/** 1 = the hook frame (the hung mattress and the beater on the ticking texture), 0 = the world. It comes back for the loop. */
export const HOOK_KEYS: Key[] = k([0, 1], [3.25, 1], [3.9, 0], [S.outro, 0], [49.12, 1], [S.end, 1]);
export const hookAt = (t: number) => through(HOOK_KEYS, t);
/** The hook's own clock: the video time in the hook, and a run-up to 0 in the outro, so the last frame is frame 0 (B41). */
export const hookClock = (t: number) => (t < 20 ? t : t - S.end);
/** The hook's beater hits (hook clock), on "menjemur" and "Minggu". */
export const HOOK_HITS = [W.menjemur, W.minggu0];
export const HERO = { x: 540, y: 1150, w: 820 };                        // the hung mattress: 820 px of 1080 (76 % of the width)

/** The yard's sun: 0 morning (low, left) to 1 noon (high, centre) over the ritual. The rain: from "sebulan" to the end of the lupa beat (the yard only). */
export const sunAt = (t: number) => Math.min(1, Math.max(0, (t - 10.6) / 3.5));
export const rainAt = (t: number) => (t < S.lupa || t > S.fakta ? 0 : Math.min(1, (t - 15.1) / 0.6));
/** The Sundays crossed off the calendar, one per word of "Empat Minggu kasur tidak". */
export const CROSSES = [W.empat, W.minggu1, W.kasur1, W.tidak];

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

/** The hero's box at time t, in the 1080 px frame: the hung mattress, big at the hook, then it fades with the ticking texture. */
export const HERO_BOX_AT = (t: number) => {
  const h = hookAt(t);
  return { x: HERO.x, y: HERO.y, w: HERO.w * (0.3 + 0.7 * h), h: 700 * (0.3 + 0.7 * h) };
};
