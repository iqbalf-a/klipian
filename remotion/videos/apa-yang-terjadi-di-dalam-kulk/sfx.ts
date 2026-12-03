/* The sound of "Pintu kulkas dibiarkan terbuka? Dapurmu malah makin panas": about one event a second, each on the frame of its picture (plan.ts, the voice's own
   word times). B60: every name is one that none of the 10 most recent videos uses, and the camera moves get free names too (no whoosh or swish).
   B71 a: no event in the 0.5 s before the turn (the beat "belakang"), and the first sound after it is the strongest of the video (the gong). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-clockwork", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.belakang;
  const add = (t: number, name: SfxName, why: string, extra: Partial<SfxEvent> = {}) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    ev.push({ t: tt, name, vol: 1, why, ...extra });
  };
  // the hook: the gasket lets go, the cold spills out, the set comes in
  add(0.3, "velcro-rip", "the door gasket lets go", { vol: 0.7 });
  add(0.15, "woodblock-hi", "the hook headline lands", { vol: 0.7 });
  add(0.9, "steam-hiss", "cold air spills out of the door", { vol: 0.5 });
  add(m.reveal + 0.1, "zip", "the camera pulls back into the kitchen", { vol: 0.7 });
  add(P.wordAt("hook", "dapurmu"), "claves", "dapurmu: the kitchen", { vol: 0.6 });
  // udara: warm air in
  add(m.udara + 0.05, "xylophone-c", "headline: suhu dalam naik turun", { vol: 0.7 });
  add(m.udara + 0.3, "rubber-band-twang", "the camera pushes to the open door", { vol: 0.6 });
  add(P.wordAt("udara", "hangat"), "kalimba-a", "warm air comes in", { vol: 0.8 });
  add(P.wordAt("udara", "masuk"), "kalimba-e", "a second chevron", { vol: 0.7 });
  add(P.wordAt("udara", "naik"), "robot-chirp", "the gauge climbs", { vol: 0.6 });
  add(P.wordAt("udara", "turun"), "water-drip-echo", "and falls again", { vol: 0.6 });
  add(P.wordAt("udara", "menurunkan"), "mug-clink", "the food quality drops", { vol: 0.6 });
  // kompresor
  add(m.kompresor + 0.05, "vibraphone", "headline: kompresor kerja lembur", { vol: 0.7 });
  add(m.kompresor + 0.1, "ratchet", "the camera swings to the machine on the side", { vol: 0.6 });
  add(P.wordAt("kompresor", "termostat"), "tambourine", "the thermostat feels it", { vol: 0.5 });
  add(m.comp, "power-up", "the compressor starts", { vol: 0.9 });
  for (let k = 1; k * 1.6 < m.fast - m.comp; k++) add(m.comp + k * 1.6, k % 2 ? "jump-8bit" : "pickup-8bit", "the compressor switches", { vol: 0.5 });
  for (let k = 0; k < 7; k++) add(m.fast + k * 0.45, k % 2 ? "shaker-tick" : "countdown-beep", "on, off, on, off: it cycles quickly", { vol: k % 2 ? 0.55 : 0.4 });
  add(m.pillCycles, "cowbell", "the pill 2 to 5 times", { vol: 0.7 });
  // listrik
  add(m.listrik + 0.05, "marimba-low", "headline: 7 to 30 % more", { vol: 0.7 });
  add(m.listrik + 0.2, "rubber-band-twang", "the camera slides to the meter", { vol: 0.5 });
  add(P.wordAt("listrik", "listrik"), "can-tap", "the meter starts to spin", { vol: 0.7 });
  add(m.pillWatt, "mug-clink", "the pill 7 to 30 %", { vol: 0.6 });
  add(P.wordAt("listrik", "boros"), "stomp", "boros: the needle hits red", { vol: 0.5 });
  // ac
  add(m.ac + 0.05, "claves", "headline: kulkas jadi AC?", { vol: 0.7 });
  add(m.ac + 0.15, "velcro-rip", "the camera pulls back to the whole kitchen", { vol: 0.5 });
  add(P.wordAt("ac", "ac"), "robot-chirp", "AC?", { vol: 0.6 });
  add(P.wordAt("ac", "jawabannya"), "kalimba-e", "the answer is behind it", { vol: 0.6 });
  // belakang: silence, then the gong
  add(turn + 0.02, "gong-soft", "the turn: pemindah panas", { vol: 1, dur: 1.6 });
  add(turn + 0.3, "xylophone-c", "headline", { vol: 0.8 });
  add(m.pillMyth + 0.25, "tambourine", "the MITOS stamp", { vol: 0.8 });
  add(P.wordAt("belakang", "pemindah"), "vibraphone", "pemindah: a mover", { vol: 0.6 });
  add(m.heatOut, "steam-hiss", "heat is pushed to the back", { vol: 0.6 });
  add(m.heatOut + 0.5, "kalimba-a", "second arrow", { vol: 0.6 });
  add(m.heatAdd, "pan-clang", "the electricity itself heats", { vol: 0.5 });
  add(m.roomWarm, "bee-buzz", "the room gets warmer", { vol: 0.4 });
  add(m.roomWarm + 0.6, "water-drip-echo", "the thermometer climbs", { vol: 0.5 });
  // tutup
  add(m.tutup + 0.05, "cowbell", "headline: tutup pintu rapat", { vol: 0.6 });
  add(m.tutup + 0.3, "rubber-band-twang", "the camera comes back to the door", { vol: 0.5 });
  add(P.wordAt("tutup", "gerah"), "steam-hiss", "gerah", { vol: 0.4 });
  add(P.wordAt("tutup", "boros"), "can-tap", "boros", { vol: 0.4 });
  add(m.closeAt + 0.3, "stomp", "the door shuts", { vol: 0.9 });
  add(m.outro + 0.05, "velcro-rip", "the loop: the door lets go again", { vol: 0.5 });
  return ev;
}
