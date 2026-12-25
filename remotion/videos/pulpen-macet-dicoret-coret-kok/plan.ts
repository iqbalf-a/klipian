// The timing of the video, read from the story's word times. Pure: no React here.
import type { StoryT } from "../../src/schema.ts";
// signature-moment: gesek | dried crust shatters off the ball

export const startsOf = (s: StoryT) => s.beats.map((_, i) => +s.beats.slice(0, i).reduce((a, b) => a + b.dur, 0).toFixed(3));

/** Seconds of the n-th word of a beat (n = -1: the end of its last word). */
export function timesOf(s: StoryT) {
  const starts = startsOf(s), at = (id: string, n = 0) => {
    const i = s.beats.findIndex((b) => b.id === id), w = s.beats[i].words ?? [];
    return +(starts[i] + (n < 0 ? w.at(-1)?.b ?? 0 : w[n]?.a ?? 0)).toFixed(2);
  };
  return {
    duga: at("duga"), habisDuga: at("duga", 2), padahal: at("duga", 4), setengah: at("duga", 6),
    satu: at("uji", 1), kosong1: at("uji", 2), dua: at("uji", 3), kosong2: at("uji", 5), eh: at("uji", 6), lima: at("uji", 7), keluar: at("uji", 9), uji: at("uji"),
    tanya: at("tanya"), ulang: at("tanya", 5), kok: at("tanya", 6),
    lihat: at("bola"), ujung: at("bola", 2), bola: at("bola", 5), logam: at("bola", 7), putar: at("bola", 11),
    tulis: at("kerja"), roll: at("kerja", 3), gelinding: at("kerja", 5), dalam: at("kerja", 6), bawa: at("kerja", 10), kertas: at("kerja", 12),
    lama: at("kering"), sekitar: at("kering", 4), kering: at("kering", 9), sumbat: at("kering", 11), keluarnya: at("kering", 13),
    gesek: at("gesek"), coret: at("gesek", 3), gesekan: at("gesek", 4), memutar: at("gesek", 6), kerak: at("gesek", 8), lepas: at("gesek", 13), lepasEnd: at("gesek", -1),
    alir: at("alir"), buka: at("alir", 1), belakang: at("alir", 2), mengalir: at("alir", 5),
    bandel: at("kardus"), coba: at("kardus", 2), diKardus: at("kardus", 5), muka: at("kardus", 6), kasar: at("kardus", 8), gampang: at("kardus", 11), putar2: at("kardus", 12),
    habis: at("habis"), isi: at("habis", 2), kosong: at("habis", 4), dicoret: at("habis", 5), sobek: at("habis", 7), percuma: at("habis", 9),
    outro: starts.at(-1)!, end: s.duration,
  };
}
export type Times = ReturnType<typeof timesOf>;

export function ease(t: number, a: number, b: number) { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); }
export const lin = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));

/** The top text windows: shown only while the band above y 360 is plain (B170, B179 a). */
export const topsOf = (T: Times) => [
  { beat: "duga", a: T.habisDuga - .3, b: T.padahal, dark: true },
  { beat: "uji", a: T.lima - .2, b: T.tanya - .1, dark: false },
  { beat: "tanya", a: T.tanya + .15, b: T.kok, dark: true },
  { beat: "bola", a: T.bola + .5, b: T.tulis, dark: true },
  { beat: "kerja", a: T.gelinding - .3, b: T.lama, dark: true },
  { beat: "kering", a: T.sumbat, b: T.gesek, dark: true },
  { beat: "gesek", a: T.lepas, b: T.alir, dark: true },
  { beat: "alir", a: T.alir + .1, b: T.mengalir - .15, dark: true },
  { beat: "kardus", a: T.diKardus - .1, b: T.habis, dark: true },
  { beat: "habis", a: T.habis + .3, b: T.sobek + .8, dark: false },
];

export function makePlan(story: StoryT) {
  const starts = startsOf(story), T = timesOf(story), total = story.duration;
  return {
    starts, total, T, m: { sting: starts[1], stingEnd: starts[1], react: NaN, outro: T.outro, end: total },
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - T.outro) / .5)),
    tops: [] as { b: number; headline?: string }[], labels: [] as { to: number; text: string }[],
  };
}
export const HERO_BOX_AT = (t: number) => ({ x: 540, y: 990, w: t < 3.26 ? 800 : 700, h: 860 });
