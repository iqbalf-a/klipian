/* The sounds, each on the frame of its picture (times from cast.ts). The hoe in the soil, the breath through the bamboo, the smoulder of the pot and the far crowd are made here (`own`). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { rnd } from "../../src/ricks3/core.ts";
import { BLOW, BLOWS, COUNT, DAY4, DROP, FIN, IRIS, LEAF0, LOOP_IN, NEXT, OPEN, PREP, RACE, SEEP, T, TOTAL, UNDIG, shots } from "./cast.ts";

export const music = { track: "bed-sunny", level: 0.8, loop: true } as const;
/** the silence before the turn: nothing sounds from the last blow until the leaves show the yellow */
const QUIET: [number, number] = [T.kuning2 - 0.56, T.kuning2 - 0.04];
export function sfx(_story: StoryT): SfxEvent[] {
  const out: SfxEvent[] = [], add = (t: number, name: SfxEvent["name"], vol: number, why: string) => { if (t < QUIET[0] || t >= QUIET[1]) out.push({ t: Math.round(Math.max(0, t) * 30) / 30, name, vol, why }); };
  add(T.dalam0, "box-thump", 0.2, "in the ground!"); add(T.lima, "chime-bright", 0.16, "five days"); add(T.panitia, "scribble-pen", 0.2, "his list"); add(T.seribu, "typing", 0.16, "a thousand"); add(T.saing + 0.1, "woodblock-hi", 0.2, "the rival"); add(T.gantung, "stick-creak", 0.22, "the bunch swings on the beam"); add(T.gantungE, "wood-tap-lo", 0.18, "it hangs");
  add(T.hendra2 + 0.1, "rattle", 0.12, "he laughs"); add(T.meninggal, "woodblock-lo", 0.24, "dead?"); add(T.bayu1, "cricket", 0.16, "Bayu says nothing");
  Array.from({ length: 5 }, (_, i) => add(LEAF0 + i * 0.11, i % 2 ? "swish-soft" : "thread-pull", 0.2, `leaf ${i + 1}`)); [0, 0.16, 0.32].forEach((d, i) => add(DROP[0] + 0.12 + d, i % 2 ? "wood-tap-hi" : "wood-tap-lo", 0.2, "bananas go in")); add(T.tutup, "box-thump", 0.18, "soil on the leaves"); add(T.lalu, "static-burst", 0.07, "the embers wake"); add(T.lewat, "hum", 0.12, "through the bamboo");
  add(T.rembes, "swish-soft", 0.22, "smoke creeps out"); add(T.satpam, "dog-bark", 0.12, "somebody is alarmed"); add(T.lari, "ratchet", 0.12, "he runs"); add(T.ember, "glass-tap", 0.14, "the pail"); add(T.q2, "phone-buzz", 0.08, "alarm"); add(T.q2E, "drawer-slide", 0.12, "he stops");
  add(DAY4 + 0.1, "key-blip", 0.2, "day four"); add(T.hijau, "click-crack", 0.2, "still green"); add(T.jemur - 0.1, "wood-tap-lo", 0.26, "on the tray"); [0, 0.33, 0.66].forEach((d) => add(T.kipasi + d, "swipe", 0.14, "the fan")); add(T.tetap, "woodblock-lo", 0.2, "nothing"); add(T.celah, "bone-crack", 0.1, "the crack"); add(T.mulai, "sparkle", 0.22, "the tip turns yellow");
  add(RACE + 0.1, "bee-buzz", 0.08, "the crowd hums"); add(T.kumpulE - 0.4, "chime-bright", 0.14, "the start is near"); add(T.panik, "kitten-mew", 0.12, "panic"); [0, 0.37, 0.74, 1.11].forEach((d, i) => add(T.cat + d, i % 2 ? "swipe" : "swish-soft", 0.2, "the brush")); add(T.kuningE > 0 ? T.baru - 0.35 : 0, "glass-ting", 0.16, "yellow"); add(T.pegang + 0.1, "screen-tap", 0.2, "he holds it"); add(T.tempel, "click-soft", 0.26, "it sticks");
  add(UNDIG[2] + 0.05, "box-thump", 0.2, "the last soil"); add(OPEN[0] + 0.05, "thread-pull", 0.24, "the leaves"); add(T.buka, "swish-soft", 0.24, "they open"); add(T.kuning2, "anvil-ting", 0.26, "after the silence: yellow"); add(T.kuning2 + 0.12, "sparkle", 0.34, "the whole pit"); add(T.semuaE - 0.2, "chime-bright", 0.24, "all of it");
  add(IRIS[0], "swipe", 0.24, "into the ground"); add(T.asap2, "swish-soft", 0.24, "smoke"); add(T.panas, "static-burst", 0.08, "heat"); add(T.etilen, "robot-chirp", 0.12, "the gas"); add(T.pemicu, "microwave-ding", 0.16, "ripening starts"); add(T.luar, "swipe", 0.22, "outside"); add(T.buyar, "swish-soft", 0.26, "gone"); add(T.dalam, "swipe", 0.22, "back inside"); add(T.kurung, "lock-click", 0.32, "shut in"); add(T.keluar, "quindar-tone", 0.1, "their own gas"); add(T.sendiriE - 0.4, "sparkle", 0.18, "ripe");
  add(COUNT + 0.1, "key-blip", 0.2, "five days"); Array.from({ length: 8 }, (_, i) => add(T.kalau + 0.15 + ((T.dua + 0.1 - T.kalau) * i) / 8, i % 2 ? "mouse-click" : "click-soft", 0.2, "a page")); add(T.dua, "focus-beep", 0.14, "more than twelve"); add(FIN + 0.1, "bee-buzz", 0.08, "the finish"); add(T.habis, "drawer-slide", 0.22, "the crates empty"); add(T.finisE - 0.1, "glass-ting", 0.2, "one peel left");
  add(NEXT + 0.1, "cricket", 0.12, "the next day"); add(T.cangkul2, "anvil-ting", 0.1, "a hoe of his own"); add(T.pisang5, "click-soft", 0.24, "paint drips"); add(T.q3E, "woodblock-hi", 0.2, "well?"); add(T.tawa, "rattle", 0.12, "Bayu laughs");
  const busy = (t: number) => out.some((e) => Math.abs(e.t - t) < 0.22);
  shots.slice(1).forEach((s) => { if (!s.target?.startsWith("(") && !busy(s.from) && (s.from < QUIET[0] || s.from > QUIET[1])) out.push({ t: Math.round(s.from * 30) / 30, name: "swish-soft", vol: s.glide ? 0.08 : 0.12, why: `${s.glide ? "glide" : "cut"}: ${s.target}` }); });
  return out.sort((a, b) => a.t - b.t);
}
/** the hoe (a low thud and loose soil) on every blow, the breath and the smoulder, the far crowd; the bed is a ring of 3 s counted back from the end, so the last sample runs into the first */
export function own(_story: StoryT, seconds: number): [Float32Array, Float32Array] {
  const SR = 48000, LEN = 3 * SR, TAU = 2 * Math.PI, N = Math.round(seconds * SR), out = new Float32Array(N), air = new Float32Array(LEN), mob = new Float32Array(LEN);
  const k = (hz: number) => 1 - Math.exp((-TAU * hz) / SR), a = k(1900), b = k(420), c = k(950), d = k(260); let p = 0, q = 0, x = 0, y = 0;
  for (let i = 0; i < 2 * LEN; i++) { const j = i % LEN, w = (TAU * j) / LEN, n = rnd(j * 1.37 + 11) * 2 - 1, m = rnd(j * 1.91 + 47) * 2 - 1; p += a * (n - p); q += b * (p - q); air[j] = (p - q) * Math.sin(w * 1.5) ** 2; x += c * (m - x); y += d * (x - y); mob[j] = (x - y) * (0.75 + 0.25 * Math.sin(w * 2) * Math.sin(w * 5 + 1)); }   // the second pass closes the ring
  const gain = (r: Float32Array, db: number) => 10 ** (db / 20) / Math.sqrt(r.reduce((s, v) => s + v * v, 0) / LEN), ga = gain(air, -32), gm = gain(mob, -44); let la = 0, lm = 0;
  for (let i = 0; i < N; i++) {
    if (i % 480 === 0) { const s = i / SR, card = s > IRIS[0] && s < COUNT, hush = s > QUIET[0] - 0.1 && s < QUIET[1] ? 0.1 : 1; la = (s > BLOW && s < SEEP ? 1 : s > SEEP && s < DAY4 ? 0.25 : card && s < T.luar ? 0.5 : 0) * hush; lm = (card ? 0.15 : (s > RACE && s < T.hendra4) || (s > FIN && s < NEXT) ? 2.6 : s > RACE && s < COUNT ? 1.3 : 0.8) * hush; }
    const j = (((i - N) % LEN) + LEN) % LEN; out[i] = ga * air[j] * la + gm * mob[j] * lm;
  }
  let prev = out[0]; for (let i = 1; i < N; i++) { prev += 0.5 * (out[i] - prev); out[i] = prev; }
  const heard = (s: number) => (s >= 0 && s < PREP - 0.3) || (s > T.tutup - 0.2 && s < BLOW) || (s > T.bayu3 - 0.3 && s < QUIET[0]) || s > LOOP_IN;
  for (const s0 of BLOWS) { const s = s0 < 0 ? s0 + TOTAL : s0; if (!heard(s)) continue; const at = Math.round(s * SR), soft = s0 > 3 && s0 < PREP ? 0.4 : 1; let l = 0; for (let i = 0; i < SR * 0.4 && at + i < N; i++) { const u = i / SR; l += 0.16 * (rnd(i * 1.7 + s0 * 99) * 2 - 1 - l); out[at + i] += soft * (0.13 * Math.sin(TAU * (62 * u + 1.6 * (1 - Math.exp(-u * 30)))) * Math.exp(-u * 17) + 0.12 * l * Math.exp(-u * 13) * (1 - Math.exp(-u * 900))); } }
  return [out, out];
}
