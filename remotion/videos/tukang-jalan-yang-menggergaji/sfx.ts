/* The sounds, each on the frame of its picture (times from cast.ts). No name of the last ten videos. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { RIFT, ROLL0, ROLL1, T, shots } from "./cast.ts";
import { rnd } from "../../src/ricks3/core.ts";

export const music = { track: "bed-march", level: 0.8, loop: true } as const;
/** the silence before the turn: nothing sounds from here to "Tuh, di dalam" */
const QUIET: [number, number] = [T.tuh - 0.62, T.tuh - 0.06];
export function sfx(_story: StoryT): SfxEvent[] {
  const out: SfxEvent[] = [], add = (t: number, name: SfxEvent["name"], vol: number, why: string) => { if (t < QUIET[0] - 0.3 || t >= QUIET[1]) out.push({ t: Math.round(Math.max(0, t) * 30) / 30, name, vol, why }); };
  add(T.beton - 0.3, "ratchet", 0.16, "close on the teeth"); add(T.baru + 0.35, "scooter-pass", 0.16, "the city behind");
  add(T.seberang, "wind-gust", 0.14, "up over the two lanes"); add(T.kohar1 + 0.3, "sack-thud", 0.22, "the concrete slides off the chute"); add(T.rapi, "eraser-rub", 0.22, "the float smooths"); add(T.rapi + 0.9, "broom-sweep", 0.16, "back again"); add(T.proyek, "knuckle-knock", 0.24, "the project board"); add(T.proyek + 0.95, "stool-scrape", 0.12, "both men look");
  add(T.ngakak, "boing", 0.24, "Kohar hops with laughter"); add(T.q1 + 0.15, "finger-snap", 0.2, "he points at the cut"); add(T.mau, "slide-whistle-down", 0.14, "the second jab");
  add(T.dirga1 + 0.1, "sigh", 0.2, "Dirga says nothing"); add(T.sebelas - 0.45, "engine-rev", 0.24, "the saw again");
  for (let i = 0; i < 10; i++) if (i % 2 === 0) add(T.sebelas + 0.2 + i * 0.165, i % 4 ? "woodblock-hi" : "log-drum-hi", 0.16 + 0.01 * i, "one more line");
  add(T.dalam, "click-crack", 0.24, "the depth of the cut"); add(T.mulus, "glass-clink", 0.14, "the smooth slab"); add(T.warga + 0.55, "camera-shutter", 0.28, "a photo"); add(T.warga + 0.95, "photo-flash", 0.24, "another");
  add(T.dua, "page-flip", 0.24, "two days on"); add(T.garis, "wood-crack", 0.3, "the first line"); add(T.makin + 0.1, "bone-crack", 0.24, "longer"); add(T.makin + 1.35, "gulp", 0.24, "Kohar sees it"); add(T.belok, "knife-chop", 0.16, "a branch"); add(T.belok + 0.45, "crunch", 0.24, "and another");
  add(ROLL0, "bag-rustle", 0.24, "the carpet drops"); add((ROLL0 + ROLL1) / 2, "tiptoe-plucks", 0.2, "it rolls"); add(ROLL1, "stomp", 0.24, "flat"); add(T.q2, "tambourine", 0.18, "festive");
  add(T.singkap, "velcro-rip", 0.26, "the carpet comes up"); add(T.singkap + 0.5, "suspense-sting", 0.22, "the cracks under it"); add(T.toleh + 0.2, "squeak", 0.14, "he turns"); add(T.bersih, "chime-bright", 0.18, "clean");
  add(T.senter, "toggle-on", 0.3, "the torch clicks on"); add(T.senter + 0.6, "hum", 0.14, "the beam slides"); add(T.q3, "tick-soft", 0.12, "he admits it"); add(T.tuh, "reveal-chord", 0.4, "the crack inside the cut"); add(T.tuh + 0.9, "heartbeat", 0.2, "held on it");
  add(RIFT[0], "crunch", 0.26, "the crack splits the picture"); add(RIFT[1] + 0.1, "bubble-rise", 0.2, "the water leaves"); add(T.susut, "rubber-squeak", 0.22, "the block pulls in"); add(T.retak, "wood-crack", 0.32, "it breaks crooked"); add(T.alur, "marker-squeak", 0.2, "the cut goes in"); add(T.lemah, "vibraphone", 0.2, "the weak line"); add(T.situ, "snare-hit", 0.3, "it breaks under the cut"); add(T.lurus, "kalimba-a", 0.18, "straight and hidden");
  add(T.jatuh + 0.3, "paper-slap", 0.22, "the plan roll"); add(T.keDirga + 0.1, "level-up", 0.24, "the job is his"); add(T.keDirga + 0.5, "clap-hands", 0.18, "the street claps"); add(T.kohar3, "sad-trombone", 0.18, "Kohar and his carpet"); add(T.q4, "marimba", 0.16, "the swap"); add(T.dirga3 + 0.2, "switch", 0.22, "the engine's switch"); add(T.nyala, "engine-rev", 0.2, "running again");
  const busy = (t: number) => out.some((e) => Math.abs(e.t - t) < 0.22);
  shots.slice(1).forEach((s, i) => { if (!busy(s.from) && (s.from < T.toleh || s.from > T.tuh)) add(s.from, i % 2 ? "zip-up" : "leaf-rustle", s.glide ? 0.05 : 0.07, `${s.glide ? "glide" : "cut"}: ${s.target}`); });
  return out.sort((a, b) => a.t - b.t);
}
/** The running saw (ian chose it, 2026-12-25): a small petrol engine and the blade in wet concrete, 3 s that wrap round without a seam. It starts on
    "menyalakan", is counted back from the end so it runs on into frame 0, and fades out at Kohar's lane. */
export function own(_story: StoryT, seconds: number): [Float32Array, Float32Array] {
  const SR = 48000, LEN = 3 * SR, TAU = 2 * Math.PI, N = Math.round(seconds * SR), out = new Float32Array(N), engine = new Float32Array(LEN), blade = new Float32Array(LEN);
  for (let i = 0; i < 84; i++) {                          // 28 firings a second, no two alike, each a short knock in the exhaust
    const at = Math.round((i + (rnd(i + 5) - 0.5) * 0.16) / 84 * LEN), amp = 0.75 + 0.5 * rnd(i + 300), f = 88 + 10 * rnd(i + 70);
    for (let j = 0; j < SR * 0.09; j++) {
      const t = j / SR;
      engine[(at + j + LEN) % LEN] += amp * Math.min(1, t / 0.0015) * (Math.sin(TAU * f * t) * Math.exp(-t * 38) + 0.5 * Math.sin(TAU * f * 2.3 * t + 1) * Math.exp(-t * 60) + 0.22 * Math.sin(TAU * f * 5.1 * t) * Math.exp(-t * 110));
    }
  }
  const hi = 1 - Math.exp(-TAU * 3800 / SR), lo = 1 - Math.exp(-TAU * 900 / SR);
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < 2 * LEN; i++) {                     // noise between 900 and 3800 Hz; the second pass closes the ring
    const k = i % LEN;
    x += hi * (rnd(k * 1.37 + 11) * 2 - 1 - x); y += hi * (x - y); z += lo * (y - z);
    blade[k] = (y - z) * (0.8 + 0.2 * Math.sin(TAU * k / LEN * 4) * Math.sin(TAU * k / LEN * 7 + 1));
  }
  const gain = (b: Float32Array, db: number) => 10 ** (db / 20) / Math.sqrt(b.reduce((s, v) => s + v * v, 0) / LEN), ge = gain(engine, -36), gb = gain(blade, -40);
  for (let i = 0; i < N; i++) {
    const at = i / SR, end = at > T.nyala, k = (((end ? i - N : i) % LEN) + LEN) % LEN, on = Math.max(0, Math.min(1, end ? (at - T.nyala) / 0.5 : (T.seberang + 0.2 - at) / 0.8));
    out[i] = on * on * (3 - 2 * on) * (ge * engine[k] + gb * blade[k]);
  }
  return [out, out];
}
