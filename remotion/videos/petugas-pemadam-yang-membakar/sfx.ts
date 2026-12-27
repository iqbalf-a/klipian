/* The sounds, each on the frame of its picture (times from cast.ts). No name of the last ten videos; the crackle of the two fires is made here (`own`). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { rnd } from "../../src/ricks3/core.ts";
import { DRIPS, IRIS, T, TOTAL, bigH, jet, shots, smallH, worldT } from "./cast.ts";

export const music = { track: "bed-funk", level: 0.8, loop: true } as const;
/** the silence before the turn: nothing sounds from here until the small fire tears loose */
const QUIET: [number, number] = [T.kecil - 0.55, T.kecil - 0.01];
export function sfx(_story: StoryT): SfxEvent[] {
  const out: SfxEvent[] = [], add = (t: number, name: SfxEvent["name"], vol: number, why: string) => { if (t < QUIET[0] || t >= QUIET[1]) out.push({ t: Math.round(Math.max(0, t) * 30) / 30, name, vol, why }); };
  add(T.hutan - 0.2, "sizzle", 0.3, "the grass catches"); add(T.jaga, "kentongan-knock", 0.24, "the board: guard the forest"); add(T.besar, "riser-swell", 0.22, "the big fire comes up the slope"); add(T.pak, "engine-rev", 0.24, "the tank truck"); add(T.pak + 0.9, "car-horn", 0.12, "it announces itself"); add(T.tangkiE + 0.05, "brake-squeal", 0.16, "it stops"); add(T.komandan, "power-up", 0.18, "the megaphone");
  add(T.melotot, "castanets", 0.24, "he stares"); add(T.kurang, "clay-pot-tap", 0.22, "he points at the little fire"); add(T.bangE, "boing", 0.18, "he roars with laughter");
  DRIPS.slice(1, 4).forEach((d, i) => add(d.t, i % 2 ? "bamboo-clack" : "rimshot", 0.22, `burning drop ${i + 1}`)); add(T.nyala, "sizzle", 0.24, "the grass burns in a row"); add(T.deret, "steel-drum", 0.16, "flame after flame");
  add(T.semprot - 0.15, "rain-patter", 0.32, "the water shoots out"); add(T.airnya, "wave-wash", 0.26, "a strong jet"); add(T.terus, "suspense-sting", 0.2, "the fire comes on"); add(T.maju, "heartbeat", 0.24, "nearer");
  add(T.rayap, "hi-hat", 0.22, "the small fire creeps"); add(T.pita, "velcro-rip", 0.16, "a black ribbon"); add(T.lebar - 0.3, "tape-rip", 0.18, "wider and wider");
  for (let i = 0; i < 4; i++) add(T.guncang + 0.05 + i * 0.22, "coin-jar-shake", 0.16, "he shakes the hose"); add(T.keluar, "huh", 0.16, "he looks into it"); add(T.tetes, "triangle-ding", 0.26, "one drop"); add(T.hematE, "sad-trombone", 0.16, "empty");
  add(T.amuk, "thunder-rumble", 0.42, "the fire stands up over the pines"); add(T.tinggi, "crowd-gasp", 0.2, "everybody steps back"); add(T.lompat, "jump-8bit", 0.2, "he jumps"); add(T.balik + 0.22, "sack-thud", 0.28, "he lands behind the truck");
  add(T.kecil + 0.02, "dramatic-boom", 0.75, "after the silence: the small fire breaks away"); add(T.malah, "level-up", 0.14, "Rangga stays cool"); add(T.lari - 0.05, "slowmo-whomp", 0.24, "the small fire tears loose"); add(T.tabrak, "cymbal-crash", 0.45, "the two fires hit each other"); add(T.tabrak + 0.12, "thunder-rumble", 0.3, "the echo"); add(T.padam, "power-down", 0.2, "both go out");
  add(T.tamrin5, "door-creak", 0.14, "he looks round the truck"); add(T.jalan + 0.1, "bird-chirp", 0.3, "the green side"); add(T.hijau, "saron-hit", 0.24, "still green"); add(T.hijau + 0.55, "bird-chirp", 0.2, "and alive");
  add(IRIS[0], "teleport", 0.14, "into the explanation"); add(T.sedot, "kettle-boil", 0.26, "the big fire draws the air"); add(T.udara, "leaf-rustle", 0.2, "along the ground"); add(T.tarik, "slide-whistle-down", 0.14, "the small fire is pulled along"); add(T.habis, "knife-chop", 0.2, "the grass is gone"); add(T.tanpa, "door-slam", 0.18, "nothing left to eat"); add(T.stop, "powerdown-8bit", 0.16, "out");
  add(T.jadiK, "applause-small", 0.3, "the commander"); add(T.jadiK + 0.1, "rec-beep", 0.14, "the megaphone clicks on"); add(T.lagi, "gate-squeak", 0.1, "another fire"); add(T.datang, "paper-slap", 0.2, "he comes on foot"); add(T.tanpaM, "low-battery", 0.14, "no truck"); add(T.minta, "door-knock", 0.18, "he asks"); add(T.obor, "tock", 0.26, "the torch is lit"); add(TOTAL - 0.45, "sizzle", 0.16, "the first drop falls again");
  const busy = (t: number) => out.some((e) => Math.abs(e.t - t) < 0.22);
  shots.slice(1).forEach((s) => { if (!s.target?.startsWith("(") && !busy(s.from) && (s.from < QUIET[0] || s.from > QUIET[1])) out.push({ t: Math.round(s.from * 30) / 30, name: "whoosh-soft", vol: s.glide ? 0.08 : 0.12, why: `${s.glide ? "glide" : "cut"}: ${s.target}` }); });
  return out.sort((a, b) => a.t - b.t);
}
/** the crackle and the breath of the fires, and the hiss of the water, as rings of 3 s counted back from the end so the last sample runs into the first */
export function own(_story: StoryT, seconds: number): [Float32Array, Float32Array] {
  const SR = 48000, LEN = 3 * SR, TAU = 2 * Math.PI, N = Math.round(seconds * SR), out = new Float32Array(N), crack = new Float32Array(LEN), air = new Float32Array(LEN), wet = new Float32Array(LEN);
  for (let i = 0; i < 74; i++) { const at = Math.floor(rnd(i + 5) * LEN), amp = 0.25 + rnd(i + 300) ** 3, f = 900 + 2600 * rnd(i + 70); for (let j = 0; j < SR * 0.03; j++) { const s = j / SR; crack[(at + j) % LEN] += amp * (Math.sin(TAU * f * s) + (rnd(j + i * 91) * 2 - 1)) * Math.exp(-s * (190 + 200 * rnd(i))); } }
  const lp = (hz: number) => 1 - Math.exp((-TAU * hz) / SR), a = lp(420), b = lp(90), c = lp(6500), d = lp(1700); let x = 0, y = 0, p = 0, q = 0;
  for (let i = 0; i < 2 * LEN; i++) { const k = i % LEN, n = rnd(k * 1.37 + 11) * 2 - 1; x += a * (n - x); y += b * (x - y); air[k] = (x - y) * (0.75 + 0.25 * Math.sin((TAU * k / LEN) * 5) * Math.sin((TAU * k / LEN) * 8 + 1)); p += c * (n - p); q += d * (p - q); wet[k] = p - q; }   // the second pass closes the ring
  const gain = (r: Float32Array, db: number) => 10 ** (db / 20) / Math.sqrt(r.reduce((s, v) => s + v * v, 0) / LEN), gc = gain(crack, -37), ga = gain(air, -38), gw = gain(wet, -39);
  let lev = 0, near = 0, w = 0;
  for (let i = 0; i < N; i++) {
    if (i % 480 === 0) { const s = i / SR, u = s > T.rangga7 ? s - seconds : worldT(s), card = s > IRIS[0] && s < T.rangga6; lev = card ? 0.12 : Math.min(1.9, bigH(u) / 4.5); near = card ? 0.15 : Math.min(1.3, smallH(-2.4, u) + 0.6 * smallH(-5, u)); w = jet(s); if (s > QUIET[0] - 0.15 && s < QUIET[1]) { lev *= 0.12; near *= 0.12; } }
    const k = (((i - N) % LEN) + LEN) % LEN; out[i] = gc * crack[k] * (0.35 * lev + near) + ga * air[k] * lev + gw * wet[k] * w;
  }
  for (let i = 1; i < N; i++) out[i] = out[i - 1] + 0.6 * (out[i] - out[i - 1]);   // the level steps every 10 ms, smoothed
  return [out, out];
}
