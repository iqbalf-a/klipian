/* The 20 s story of samples B, G, H and J: five problems, five parts, one wind, and back to the cloth. Picture and sound (scripts/rakitAudio20.mjs) both read it.
   The parts of umbrella.ts and cloth.ts keep their own 12 s clock (beats.ts); old() maps this clock onto it, at speed 1 around every hit. */
import { clamp, clothAt, clothPoint, key, land, mix, seg, smooth, TAU, type Cloth } from "./cloth.ts";
import * as T3 from "three";

export const FPS = 30, BEAT = 0.5, TOTAL = 20;                       // 120 BPM, 10 bars
export const COAT = 2, DROP = 3, POLE = 4, FOLD = 5, RIBS = 6, OPEN = 7, SHUT = 8, LOCK = 9, SLIP = 10.5, HANDLE = 12, DONE = 13, GUST = 16, LAUNCH = 17, CATCH = 19;
export const ribAt = (k: number) => RIBS + k * 0.125;
export type Word = { a: number; b: number; text: string; part?: boolean };
const story = (l0: [number, string][]): Word[] => [...l0, [TOTAL + 1, ""] as [number, string]].map(([a, text], i, l) => ({ a, b: l[i + 1]?.[0] ?? a, text, part: text[0] === "+" })).slice(0, -1);
export const WORDS = story([[0, "KAIN BOCOR"], [COAT, "+ LILIN"], [DROP, "TAPI JATUH"], [POLE, "+ TONGKAT"], [FOLD, "TAPI KUNCUP"], [RIBS, "+ JARI-JARI"], [SHUT, "NUTUP LAGI"], [LOCK, "+ PENGUNCI"], [SLIP, "TAPI LICIN"], [HANDLE, "+ GAGANG"], [DONE, "JADI PAYUNG"], [GUST, "LALU ANGIN"], [LAUNCH, "TERBANG!"], [CATCH, "KAIN BOCOR"]]);
/** the same beats for a click pen (sample P) */
export const PEN = story([[0, "TINTA TUMPAH"], [COAT, "+ TABUNG"], [DROP, "TAPI NETES"], [POLE, "+ BOLA"], [FOLD, "TAPI LENTUR"], [RIBS, "+ BADAN"], [SHUT, "NYORET TERUS"], [LOCK, "+ PEGAS"], [SLIP, "TAPI NGUMPET"], [HANDLE, "+ TOMBOL"], [DONE, "JADI PULPEN"], [GUST, "KLIK KLIK KLIK"], [LAUNCH, "BUYAR!"], [CATCH, "TINTA TUMPAH"]]);
export const wordAt = (t: number, words = WORDS) => { const w = words.find((x) => t >= x.a && t < x.b)!; return { ...w, age: w.a === 0 || w.a === CATCH ? 9 : t - w.a }; };
/** the tune: [time, bar 0..6]. In sample H a marble strikes that bar at that time. */
export const NOTES: [number, number][] = [[0.5, 2], [1, 4], [1.5, 1], [2.5, 3], [2.75, 4], [4.5, 0], [4.75, 2], [5, 1], [7.5, 5], [7.75, 4], [8.5, 3], [9.5, 4], [9.75, 5], [10, 6], [11.5, 0], [12.5, 2], [12.75, 3], [13, 4], [13.5, 5], [13.75, 4], [14, 3], [14.25, 4], [14.5, 5], [14.75, 6], [15, 5], [15.25, 4], [15.5, 3], [15.75, 1], [19.5, 3]];

const MAP: [number, number][] = [[0, 0], [3, 1], [4, 2], [7.5, 5.5], [11.5, 6.5], [13, 8], [15.5, 9.5], [16.3, 10.3], [17, 10.5], [19, 11.5], [20, 12]];
export const old = (t: number) => { const i = Math.max(1, MAP.findIndex((x) => t <= x[0])), [a, u] = MAP[i - 1], [b, v] = MAP[i]; return u + ((t - a) / (b - a)) * (v - u); };
/** how far the wet pole has slipped: 0 to 1 in two jerks, back at the handle */
export const slip = (t: number) => (t < HANDLE ? 0.45 * smooth(seg(t, SLIP, SLIP + 0.3)) + 0.55 * smooth(seg(t, SLIP + 0.6, SLIP + 1)) : 1 - Math.min(1.12, land(t, HANDLE))) * (t < DONE + 1 ? 1 : 0);
/** `hold`: height of the held cloth, `low`: where it falls to, `high`: where the wind takes it, `droop`: how far its front hangs */
export function cloth20(t: number, o: { hold: number; low: number; high: number; droop?: number; sag?: number }): Cloth {
  const c = clothAt(old(t)), droop = o.droop ?? 0.55, sag = o.sag ?? 0.3, shut = t < SHUT ? 1 : t < LOCK ? 1 - 0.72 * smooth(seg(t, SHUT, SHUT + 0.7)) : mix(0.28, 1, land(t, LOCK));
  if (t < LAUNCH) { const u = seg(t, DROP, DROP + 0.62), f = u * u; return { ...c, cx: 0, lift: 0, held: t < POLE ? 1 - seg(t, POLE - 0.13, POLE) ** 2 : 0, hold: mix(o.hold, o.low, f), sag: mix(sag, 0.04, f), droop: mix(droop, 0.03, f), open: c.open.map((x) => x * shut), flutter: t < POLE ? 0.7 * Math.sin(Math.PI * u) : c.flutter }; }
  const f = seg(t, LAUNCH, CATCH); return { ...c, cx: 0.3 * Math.sin(f * Math.PI), lift: 0, held: smooth(seg(t, LAUNCH, LAUNCH + 0.6)), hold: key(t, [[LAUNCH, o.high], [LAUNCH + 0.9, o.high], [CATCH, o.hold]]), sag: t < CATCH ? mix(0.05, sag, f) : sag, droop, flutter: 1 - smooth(seg(t, CATCH - 0.7, CATCH)) };
}
const tmp = new T3.Vector3();
/** height of the cloth over a point of the floor, or -99 where there is none */
export function over(c: Cloth, x: number, z: number, t: number) {
  const flat = c.held > 0.5, o = clamp(c.open.reduce((a, b) => a + b, 0) / 8), R = mix(c.r0 + c.flare, 1.8, o), r = flat ? Math.hypot((x - c.cx) / 1.42, z / 1.2) : Math.hypot(x - c.cx, z) / R;
  return r > 1 ? -99 : clothPoint(c, r, flat ? Math.atan2(z / 1.2, (x - c.cx) / 1.42) : Math.atan2(z, x - c.cx), t, tmp).y;
}
export { TAU };
