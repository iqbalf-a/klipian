// The timing of the video, read from the story's word times. Pure: no React here.
import type { StoryT } from "../../src/schema.ts";
// signature-moment: grafit | pencil core opens into sliding sheets

export const startsOf = (s: StoryT) => s.beats.map((_, i) => +s.beats.slice(0, i).reduce((a, b) => a + b.dur, 0).toFixed(3));

/** Seconds of the n-th word of a beat (n = -1: the end of its last word). */
export function timesOf(s: StoryT) {
  const starts = startsOf(s), at = (id: string, n = 0) => {
    const i = s.beats.findIndex((b) => b.id === id), w = s.beats[i].words ?? [];
    return +(starts[i] + (n < 0 ? w.at(-1)?.b ?? 0 : w[n]?.a ?? 0)).toFixed(2);
  };
  return {
    macet: at("hook", 1), gosok: at("hook", 3), pensil: at("hook", 5),
    duga: at("duga"), gigi: at("duga", 2), rusak: at("duga", 3), padahal: at("duga", 4), rapi: at("duga", 6), semua: at("duga", 7),
    uji: at("uji"), masih: at("uji", 1), seret1: at("uji", 2), usap: at("uji", 3), gosok2: at("uji", 4), eh: at("uji", 6), luncur: at("uji", 7), lagi: at("uji", 8),
    tanya: at("tanya"), ganti: at("tanya", 3), kok: at("tanya", 4),
    kepala: at("kepala"), lihat: at("kepala", 1), kep: at("kepala", 2), dalam: at("kepala", 4), jalur: at("kepala", 7), huruf: at("kepala", 8), y: at("kepala", 9), rapat: at("kepala", 11), gigi2: at("kepala", 12),
    seret: at("seret"), tarik: at("seret", 1), logam: at("seret", 2), gesek: at("seret", 3), logam2: at("seret", 4), kena: at("seret", 5), karat: at("seret", 6), kotor: at("seret", 8), jalan: at("seret", 9), makin: at("seret", 10), seret2: at("seret", 11), seretEnd: at("seret", -1),
    nah: at("grafit"), isi: at("grafit", 1), pensil2: at("grafit", 2), kandung: at("grafit", 4), grafit: at("grafit", 5), lapis: at("grafit", 6), tipis: at("grafit", 7), gampang: at("grafit", 8), geser: at("grafit", 9), lain: at("grafit", 12),
    licin: at("licin"), digosok: at("licin", 1), graf: at("licin", 2), tempel: at("licin", 3), digigi: at("licin", 5), jadi: at("licin", 7), pelumas: at("licin", 8), kering: at("licin", 9),
    cocok: at("logam"), buat: at("logam", 2), gigi3: at("logam", 4), logam3: at("logam", 5), awas: at("logam", 6), kain: at("logam", 7), terang: at("logam", 8), noda: at("logam", 10),
    jepit: at("jepit"), kain2: at("jepit", 2), jepit2: at("jepit", 3), lepas: at("jepit", 4), kain3: at("jepit", 6),
    outro: starts.at(-1)!, end: s.duration,
  };
}
export type Times = ReturnType<typeof timesOf>;

export function ease(t: number, a: number, b: number) { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); }
export const lin = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));

/** The top text windows: shown only while the band above y 360 is calm (B170, B179 a). */
export const topsOf = (T: Times) => [
  { beat: "duga", a: T.gigi, b: T.padahal, dark: true },
  { beat: "uji", a: T.eh, b: T.tanya - .1, dark: true },
  { beat: "tanya", a: T.tanya + .3, b: T.kok, dark: true },
  { beat: "kepala", a: T.jalur - .2, b: T.seret, dark: true },
  { beat: "seret", a: T.logam + .3, b: T.nah, dark: true },
  { beat: "grafit", a: T.lapis + .1, b: T.licin, dark: true },
  { beat: "licin", a: T.graf + .3, b: T.cocok, dark: true },
  { beat: "logam", a: T.cocok + .3, b: T.awas, dark: true },
  { beat: "jepit", a: T.jepit + .3, b: T.lepas + .2, dark: true },
];

export function makePlan(story: StoryT) {
  const starts = startsOf(story), T = timesOf(story), total = story.duration, outro = story.duration - story.beats.at(-1)!.dur;
  return {
    starts, total, T, m: { sting: starts[1], stingEnd: starts[1], react: NaN, outro, end: total },
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / .5)),
    tops: [] as { b: number; headline?: string }[], labels: [] as { to: number; text: string }[],
  };
}
export const HERO_BOX_AT = (t: number) => ({ x: 540, y: 1010, w: t < 2.9 ? 800 : 700, h: 900 });
