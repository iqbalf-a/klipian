// Offline sound pass for the Blok Town integration study. No episode assets.
import { mkdirSync } from "node:fs";
import { writeWav } from "./wav.mjs";
import {
  journey,
  frames,
  crossing,
  pause,
  exit,
} from "../src/blocky/journey.ts";
import { release, caught, offer } from "../src/blocky/marketContact.ts";
const rate = 48000;
const pcm = new Float32Array((frames * rate) / 30);
let seed = 73;
function note(frame, hz, end, seconds, volume, noise = 0) {
  let angle = 0,
    wind = 0;
  const start = Math.round((frame * rate) / 30);
  for (let i = 0; i < seconds * rate && i + start < pcm.length; i++) {
    const u = i / (seconds * rate);
    angle += (2 * Math.PI * (hz + (end - hz) * u)) / rate;
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    wind = 0.76 * wind + 0.24 * (seed / 2147483648 - 1);
    const envelope = Math.min(1, i / 130) * (1 - u) ** 2;
    pcm[start + i] +=
      volume *
      envelope *
      ((1 - noise) * (Math.sin(angle) + 0.2 * Math.sin(2 * angle)) +
        noise * wind * 2);
  }
}
// Short wooden hinge squeaks, then descending pulses under the warning.
for (const f of [11, 34, 49, 65]) note(f, 760, 240, 0.29, 0.13, 0.27);
for (const f of [15, 33, 51, 80]) note(f, 175, 70, 0.38, 0.21, 0.12);
// The fruit drops, lands softly and rings twice when returned.
note(pause + release, 960, 310, 0.41, 0.16, 0.28);
note(pause + caught, 315, 95, 0.22, 0.44, 0.21);
note(pause + caught + 4, 659, 651, 0.4, 0.13);
note(pause + offer, 784, 784, 0.38, 0.21);
note(pause + offer + 4, 1175, 1175, 0.51, 0.13);
// Place taps by distance, with a different surface across the bridge.
let last = -1;
for (let f = 0; f < frames; f++) {
  const a = journey(f, "match");
  const step = Math.floor(f < exit ? (a.kidX + 3.0654) / 0.56 : a.travel / 1.3);
  if (step > last && step > 0 && (f < 281 || f >= exit)) {
    note(f, a.onBridge ? 310 : 145, 70, 0.12, 0.19, 0.52);
    if (a.onBridge) note(f, 440, 405, 0.12, 0.095);
  }
  last = step;
}
note(305, 220, 760, 0.43, 0.13, 0.65);
note(323, 156, 44, 0.36, 0.49, 0.28);
note(crossing, 120, 370, 1.3, 0.13, 0.98);
for (const [i, hz] of [392, 494, 587, 784].entries())
  note(415 + i * 5, hz, hz, 0.55, 0.15);
const mix = pcm.map(
  (v, i) => 1.55 * Math.tanh(v) * Math.min(1, (pcm.length - 1 - i) / 2400),
);
mkdirSync("out/journey", { recursive: true });
writeWav("out/journey/sound.wav", [mix], rate);
