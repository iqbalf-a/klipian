import type { StoryT } from "../../src/schema.ts";
import { pictureOf } from "../../src/timeline.ts";
// signature-moment: rapat | celah menutup, serat putus
// MOVE: flat on the mat, over its edge onto the board, in through the tips, back out to the bite (the same scissors turned through three sides)

export const ease = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/** quick at the start, soft at the end: a thing that is let go or snaps */
export const snap = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return 1 - (1 - u) ** 3; };
export const pulse = (t: number, a: number, b: number, c: number, d: number) => ease(t, a, b) * (1 - ease(t, c, d));
/** a value that eases from key to key: [time, value] */
export function keys(t: number, k: readonly (readonly [number, number])[]) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * ease(t, k[i - 1][0], k[i][0]);
  return k[k.length - 1][1];
}
export type Cam = { x: number; y: number; z: number };
export const camAt = (t: number, k: readonly (readonly [number, number, number, number])[]): Cam => ({
  x: keys(t, k.map((v) => [v[0], v[1]] as const)), y: keys(t, k.map((v) => [v[0], v[2]] as const)), z: keys(t, k.map((v) => [v[0], v[3]] as const)) });
export const camTr = (c: Cam) => `translate(540 960) scale(${c.z}) translate(${-c.x} ${-c.y})`;

/** The flat scissors on the mat: where the pivot sits and their size. */
export const FLAT = { x: 492, y: 1090, s: 0.74, paper: -310 } as const;
/** the hero's box in the frame (B44): the scissors from tip to ring */
export const HERO_BOX_AT = (_t: number) => ({ x: 528, y: 1090, w: 855, h: 420 });

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => Math.round(story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0) * 30) / 30);
  const { fps, durationInFrames } = pictureOf(story);
  const total = durationInFrames / fps, last = (durationInFrames - 1) / fps, outro = starts[starts.length - 1];
  const index = new Map(story.beats.map((b, i) => [b.id, i]));
  /** the video time at which word n of a beat starts (a) or ends (b): every move and every sound hangs on these */
  const at = (id: string, n: number, side: "a" | "b" = "a") => { const i = index.get(id) ?? 0, w = story.beats[i].words?.[n]; return +(starts[i] + (w ? w[side] : (n / 8) * story.beats[i].dur)).toFixed(3); };
  const T = {
    malah: at("hook", 4), kejepit: at("hook", 5),
    kira: at("duga", 1), tumpulKah: at("duga", 3), eits: at("duga", 4), jangan: at("duga", 5), diasah: at("duga", 6),
    coba: at("uji", 0), tanganKanan: at("uji", 3), jempol: at("uji", 5), dorong: at("uji", 6), jari: at("uji", 9), tarik: at("uji", 11), tuh: at("uji", 14), potong: at("uji", 15),
    padahal: at("tanya", 0), diasahTadi: at("tanya", 4), kok: at("tanya", 5),
    lihat: at("celah", 0), depan: at("celah", 4), antara: at("celah", 6), celah: at("celah", 10), kertas: at("celah", 11), nekuk: at("celah", 12), nyelip: at("celah", 14),
    gunting: at("geser", 0), memotong: at("geser", 2), bergeser: at("geser", 8), sentuh: at("geser", 10), sentuhEnd: at("geser", 10, "b"),
    waktu: at("rapat", 0), dorong2: at("rapat", 2), tarik2: at("rapat", 5), kedua: at("rapat", 6), menekan: at("rapat", 11), hilang: at("rapat", 12), hilang2: at("rapat", 13), kertas2: at("rapat", 14), putus: at("rapat", 16), putusEnd: at("rapat", 16, "b"),
    kiri: at("kiri", 0), arah: at("kiri", 3), kebalik: at("kiri", 5), bilah: at("kiri", 6), renggang: at("kiri", 9), makanya: at("kiri", 10), bandel: at("kiri", 14), kidal: at("kiri", 17), kidalEnd: at("kiri", 17, "b"),
    mau: at("baut", 0), ditekan: at("baut", 3), kencang: at("baut", 4), baut: at("baut", 5), sedikit: at("baut", 7), lalu: at("baut", 8), cobaLagi: at("baut", 10), janganSampai: at("baut", 11), seret: at("baut", 13),
    sudah: at("tumpul", 0), masih: at("tumpul", 3), kejepit2: at("tumpul", 4), nah: at("tumpul", 5), baru: at("tumpul", 7), tumpul: at("tumpul", 8), akhir: at("tumpul", 8, "b"),
  };
  /** the opening's own clock: the last frames run as negative time into frame 0, so the loop has no seam */
  const hookClock = (t: number) => (t > total / 2 ? Math.min(0, t - last) : t);
  return { starts, total, last, outro, T, hookClock, m: { sting: starts[1], stingEnd: starts[1], react: NaN, outro, end: total },
    loopWeight: (t: number) => Math.min(1, Math.max(0, (t - outro) / 0.5)), tops: [] as { b: number; headline?: string }[], labels: [] as { to: number; text: string }[] };
}
export type Plan = ReturnType<typeof makePlan>;

/** How far the flat scissors are open (degrees per half), how badly the sheet is folded, how far it is cut, how far the lower piece has gone. */
export function flatState(p: Plan, t: number) {
  const { T } = p, h = p.hookClock(t);
  if (t < p.starts[1] || t > p.outro - 0.5) return {
    open: keys(h, [[-0.72, 17], [-0.3, 15.5], [0, 11.5], [0.44, 6], [0.6, 6.6], [0.98, 13], [1.16, 13], [T.kejepit + 0.06, 5.3], [T.kejepit + 0.24, 6.1], [T.kejepit + 0.42, 4.9], [2.66, 5.6]]),
    jam: keys(h, [[-0.3, 0], [0, 0.16], [0.44, 0.66], [0.6, 0.58], [0.98, 0.3], [1.16, 0.3], [T.kejepit + 0.08, 1], [2.66, 0.96]]), cut: 0, drop: 0, grip: 0 };
  if (t < T.potong + 0.02) return {
    open: keys(t, [[p.starts[1], 5.6], [T.kira + 0.1, 11.5], [T.eits, 11.5], [T.jangan, 12.5], [T.tanganKanan, 12.5], [T.jempol - 0.1, 9], [T.tuh - 0.3, 8.6], [T.potong, 10.5]]),
    jam: keys(t, [[p.starts[1], 0.96], [T.kira + 0.1, 0.35], [T.jangan, 0.35], [T.coba, 0.18], [T.jempol - 0.1, 0.34], [T.tuh - 0.3, 0.3], [T.tuh, 0]]), cut: 0, drop: 0, grip: ease(t, T.coba - 0.3, T.tanganKanan) };
  if (t < p.starts[4] + 1) return {
    open: keys(t, [[T.potong + 0.02, 10.5], [T.potong + 0.24, 0.4], [T.potong + 0.6, 0.4], [T.padahal + 0.5, 11], [T.kok, 11], [T.kok + 0.5, 12.5]]),
    jam: 0, cut: ease(t, T.potong + 0.04, T.potong + 0.22), drop: snap(t, T.potong + 0.16, T.potong + 0.75), grip: 1 - ease(t, T.padahal - 0.1, T.padahal + 0.55) };
  // the second try, after the screw
  return {
    open: keys(t, [[T.lalu - 0.4, 12], [T.cobaLagi - 0.06, 12], [T.cobaLagi + 0.16, 0.4], [T.cobaLagi + 0.42, 0.4], [T.janganSampai + 0.2, 13], [T.seret - 0.06, 3], [T.seret + 0.4, 12]]),
    jam: 0, cut: ease(t, T.cobaLagi - 0.02, T.cobaLagi + 0.15), drop: snap(t, T.cobaLagi + 0.1, T.cobaLagi + 0.7), grip: 0 };
}

/** The scissors on edge: how far the thumb half and the finger half are pushed, how loose the screw is, how far it has been turned. */
export function edgeState(p: Plan, t: number) {
  const { T } = p;
  if (t < T.padahal) return { thumb: ease(t, T.dorong, T.dorong + 0.34), grip: ease(t, T.tarik - 0.12, T.tarik + 0.26), loose: 1, side: 1 as const, hand: 1, turn: 0 };
  if (t < p.starts[7]) return { thumb: ease(t, T.dorong2 + 0.02, T.dorong2 + 0.36), grip: ease(t, T.tarik2 + 0.04, T.tarik2 + 0.4), loose: 1, side: 1 as const, hand: 1, turn: 0 };
  if (t < p.starts[8] - 0.5) { const k = ease(t, T.kebalik - 0.06, T.kebalik + 0.34) * 0.45 + ease(t, T.bilah + 0.22, T.renggang + 0.1) * 0.55; return { thumb: -k, grip: -k, loose: 1, side: -1 as const, hand: ease(t, p.starts[7] - 0.05, T.arah - 0.3), turn: 0 }; }
  const turn = 150 * (ease(t, T.kencang + 0.05, T.kencang + 0.5) + ease(t, T.baut + 0.02, T.baut + 0.42) + ease(t, T.sedikit - 0.12, T.sedikit + 0.36));
  return { thumb: 0, grip: 0, loose: 1 - turn / 450, side: 1 as const, hand: 0, turn };
}
/** The section at the tips. */
export function frontState(p: Plan, t: number) {
  const { T } = p;
  if (t < p.starts[6]) return { gap: 96, split: 0, dull: 0, lean: 0, sheet: ease(t, T.kertas - 0.12, T.kertas + 0.36),
    over: keys(t, [[T.lihat - 0.2, -170], [T.depan - 0.1, -58], [T.kertas - 0.15, -58], [T.kertas + 0.3, -24], [T.nekuk + 0.04, -20], [T.nekuk + 0.6, 52], [T.nyelip, 60], [T.nyelip + 0.42, 176], [T.nyelip + 1.1, 186]]) };
  if (t < p.starts[8]) return { gap: 96 * (1 - ease(t, T.hilang + 0.1, T.hilang2 + 0.3)), lean: ease(t, T.hilang + 0.1, T.hilang2 + 0.3), dull: 0, sheet: 1, split: snap(t, T.putus + 0.02, T.putus + 0.5),
    over: keys(t, [[T.hilang - 0.3, -16], [T.hilang2 + 0.3, -12], [T.kertas2 + 0.3, -10], [T.putus - 0.04, 10], [T.putus + 0.2, 112], [T.putusEnd + 0.5, 122]]) };
  return { gap: 0, lean: 1, dull: 62, split: 0, sheet: 1, over: keys(t, [[T.sudah - 0.3, -40], [T.sudah + 0.3, 4], [T.masih, 10], [T.kejepit2 + 0.25, 66], [T.nah, 58], [T.nah + 0.3, 62]]) };
}
