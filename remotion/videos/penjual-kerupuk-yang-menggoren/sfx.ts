/* The sounds, each on the frame of its picture (times from cast.ts). No name of the last ten videos; the hiss of the oil and the whisper of the sand are made here (`own`). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { rnd } from "../../src/ricks3/core.ts";
import { BACK, BUS, CUT_END, IRIS, LOOP_IN, PREP, SIEVE, T, TOTAL, bottle, inSieve, pailAt, puffAt, shots, stirring } from "./cast.ts";

export const music = { track: "bed-island", level: 0.8, loop: true } as const;
/** the silence before the turn: nothing sounds from here until the first cracker swells */
const QUIET: [number, number] = [T.satu - 0.52, T.satu - 0.01];
export function sfx(_story: StoryT): SfxEvent[] {
  const out: SfxEvent[] = [], add = (t: number, name: SfxEvent["name"], vol: number, why: string) => { if (t < QUIET[0] || t >= QUIET[1]) out.push({ t: Math.round(Math.max(0, t) * 30) / 30, name, vol, why }); };
  add(T.kerupuk, "coin-8bit", 0.12, "the crackers fall on the sand"); add(T.pasir0, "angklung-shake", 0.22, "in sand!"); add(T.dua, "claves", 0.26, "two sellers"); add(T.kios, "cowbell", 0.2, "one shop"); add(T.area - 0.3, "scooter-pass", 0.14, "the rest area lives"); add(T.minyak, "bubble-rise", 0.22, "the oil"); add(T.laku, "cash-register", 0.24, "who sells most"); add(T.menang, "bell-soft", 0.22, "wins");
  add(T.menang + 1.35, "hiccup", 0.14, "he sees the sand"); add(T.itu, "duck-quack", 0.14, "he mocks"); add(T.adukan, "bonk", 0.22, "cement?"); add(T.diam, "gulp", 0.16, "Wahyu says nothing");
  add(PREP, "swish-down", 0.18, "back to the morning"); add(T.cuci - 0.3, "water-drip-echo", 0.26, "the sand is washed"); add(T.jemur, "cicada-buzz", 0.14, "it dries in the sun"); add(SIEVE + 0.08, "broom-sweep", 0.24, "the sieve"); add(T.butir, "eraser-rub", 0.2, "only the coarse grains stay"); add(T.kasar, "magnifier-ping", 0.2, "coarse");
  add(BACK + 0.12, "slurp", 0.1, "the crackers slide into the oil"); add(T.mekar1, "bubble-pop", 0.26, "they swell"); add(T.mekar1 + 0.3, "bubble-pop", 0.22, "and more"); add(T.langsung + 0.4, "pickup-8bit", 0.14, "all of them"); add(T.masih, "stool-scrape", 0.1, "the sand cracker is still thin"); add(T.keras, "wood-crack", 0.22, "hard as wood"); add(T.mentah, "rubber-squeak", 0.16, "he waves his cracker"); add(T.kangE, "frog-croak", 0.12, "he grins");
  add(T.puluh, "alarm-ring", 0.1, "twenty seconds"); add(T.pinggir + 0.1, "spine-ripple", 0.18, "the edges bend"); add(T.lengkung, "marker-squeak", 0.14, "up and up");
  add(T.satu + 0.02, "balloon-pop", 0.7, "after the silence: the first one swells"); Array.from({ length: 8 }, (_, k) => k * 2 + 1).forEach((i, k) => add(puffAt(i), k % 2 ? "pop-soft" : "sweep-pop", 0.28, `cracker ${i} rises`)); add(T.sembul + 0.25, "glockenspiel", 0.26, "they stand on the sand"); add(T.pasir2E, "glass-clink", 0.16, "Reno stops laughing");
  add(T.reno3 + 0.2, "paper-crumple", 0.3, "he wraps in a hurry"); add(T.bungkus, "page-flip", 0.2, "paper"); add(T.kertas + 0.2, "sniff", 0.12, "a spot"); add(T.tembus, "paper-tear", 0.2, "it soaks through"); add(T.basah, "water-drip-echo", 0.2, "grease"); add(T.basahE, "cat-hiss", 0.1, "the buyer frowns");
  add(BUS, "tin-roll", 0.18, "engines"); add(T.tiga, "bedug-boom", 0.34, "three buses"); add(T.masuk, "doorbell", 0.14, "they roll in"); add(T.samaan + 0.15, "puff", 0.3, "the air brakes"); add(T.botol, "bottle-roll", 0.2, "the last bottle"); add(T.akhir + 0.05, "metal-ting-hi", 0.14, "the last drop"); add(T.kosong, "glass-break", 0.12, "half empty"); add(T.kosongE, "sigh", 0.2, "Reno");
  add(T.wahyu2, "clap-hands", 0.2, "his hands are empty"); add(T.apa, "tick-soft", 0.2, "nothing added"); add(T.pasirS, "note-flick", 0.18, "the same sand"); [T.lagi1, T.lagi2, T.lagi3].forEach((s, i) => { add(s, i === 2 ? "brick-tumble" : "pop-soft", 0.3 + 0.06 * i, `again ${i + 1}`); add(s + 0.14, "bubble-pop", 0.24, "they fly"); }); add(T.lagi3 + 0.35, "chime", 0.24, "a hill of crackers");
  add(IRIS[0], "zoom-whoosh", 0.2, "into the explanation"); add(T.alir, "swoop", 0.18, "the sand flows"); add(T.peluk, "purr-hum", 0.2, "it holds the cracker"); add(T.air, "water-drip-echo", 0.22, "water inside"); add(T.uap, "kettle-whistle", 0.14, "steam"); add(T.dorong, "snare-hit", 0.2, "it pushes"); add(T.mekarC, "balloon-pop", 0.24, "it swells"); add(T.lima, "jingle-sting", 0.22, "more than five times");
  add(T.rontok - 0.3, "broom-sweep", 0.3, "the grains fall"); add(T.diayak, "pencil-tap", 0.2, "clean crackers"); add(T.kiosnya - 0.05, "zip", 0.26, "the shutter rolls up"); add(T.wahyuW - 0.2, "camera-shutter", 0.2, "the board has new words"); add(T.wahyuW, "jingle-outro", 0.24, "Wahyu wins the shop");
  add(T.besok, "rooster-crow", 0.18, "the next day"); add(T.panggul, "can-tap", 0.16, "a heavy sack"); add(T.kang, "stapler", 0.12, "he asks"); add(T.bisaE, "gecko-chirp", 0.22, "well?"); add(T.geleng, "switch", 0.22, "a shake of the head"); add(TOTAL - 0.4, "swish-down", 0.14, "the sand runs again");
  const busy = (t: number) => out.some((e) => Math.abs(e.t - t) < 0.22);
  shots.slice(1).forEach((s) => { if (!s.target?.startsWith("(") && !busy(s.from) && (s.from < QUIET[0] || s.from > QUIET[1])) out.push({ t: Math.round(s.from * 30) / 30, name: "swoop", vol: s.glide ? 0.06 : 0.09, why: `${s.glide ? "glide" : "cut"}: ${s.target}` }); });
  return out.sort((a, b) => a.t - b.t);
}
/** the hiss of the oil, the whisper of the sand, as rings of 3 s counted back from the end so the last sample runs into the first */
export function own(_story: StoryT, seconds: number): [Float32Array, Float32Array] {
  const SR = 48000, LEN = 3 * SR, TAU = 2 * Math.PI, N = Math.round(seconds * SR), out = new Float32Array(N), oil = new Float32Array(LEN), sand = new Float32Array(LEN);
  const k = (hz: number) => 1 - Math.exp((-TAU * hz) / SR), a = k(7000), b = k(2600), c = k(3600), d = k(900); let p = 0, q = 0, x = 0, y = 0;
  for (let i = 0; i < 2 * LEN; i++) { const j = i % LEN, n = rnd(j * 1.37 + 11) * 2 - 1, m = rnd(j * 1.91 + 47) * 2 - 1, w = (TAU * j) / LEN; p += a * (n - p); q += b * (p - q); oil[j] = (p - q) * (0.8 + 0.2 * Math.sin(w * 7) * Math.sin(w * 11 + 1)); x += c * (m - x); y += d * (x - y); sand[j] = (x - y) * (0.55 + 0.45 * Math.sin(w * 6) ** 2); }   // the second pass closes the ring
  for (let i = 0; i < 120; i++) { const at = Math.floor(rnd(i + 5) * LEN), amp = 0.08 + 0.3 * rnd(i + 300) ** 3, f = 1400 + 3000 * rnd(i + 70); for (let j = 0; j < SR * 0.012; j++) oil[(at + j) % LEN] += amp * Math.sin((TAU * f * j) / SR) * Math.exp((-j / SR) * 420); }
  const gain = (r: Float32Array, db: number) => 10 ** (db / 20) / Math.sqrt(r.reduce((s, v) => s + v * v, 0) / LEN), go = gain(oil, -38), gs = gain(sand, -36);
  let lo = 0, ls = 0;
  for (let i = 0; i < N; i++) {
    if (i % 480 === 0) { const s = i / SR, u = s > LOOP_IN ? s - seconds : s, card = s > IRIS[0] && s < CUT_END; lo = card || (s > PREP && s < BACK) || s > CUT_END ? 0 : s > BACK && s < T.dipasir ? 1.5 : s > BUS ? 0.35 : 0.55; if (bottle(s)) lo += 0.3; ls = card ? (s < T.air ? 0.8 : 0.2) : Math.max(1.5 * pailAt(u).flow * (u < 2 ? 1 : 0), stirring(s) && !(s > PREP && s < BACK) ? 0.55 : 0, s > SIEVE && s < BACK ? 1.2 * inSieve(s) : 0, s > CUT_END && s < T.diayak + 0.5 ? 1.2 * inSieve(s) : 0); if (s > QUIET[0] - 0.1 && s < QUIET[1]) { lo *= 0.1; ls *= 0.1; } }
    const j = (((i - N) % LEN) + LEN) % LEN; out[i] = go * oil[j] * lo + gs * sand[j] * ls;
  }
  for (let i = 1; i < N; i++) out[i] = out[i - 1] + 0.6 * (out[i] - out[i - 1]);   // the level steps every 10 ms, smoothed
  return [out, out];
}
