/* What the men and the things do, on the clock of jam.ts, over the plucked bed; synthesised (src/mini/suara.ts), no catalogue sounds. */
import { place, track, SR, type Buf } from "../../src/blocky/synth.ts";
import { air, bed, boing, click, flap, glide, mixOwn, noise, plop, squeak, steel, thud, tick } from "../../src/mini/suara.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import * as J from "./jam.ts";

export const sfx = (_story: StoryT): SfxEvent[] => [];                     // no catalogue sounds: everything is in own()
const bubble = (k: number) => plop(k), crash = noise(0.9, 900, 0.7, 77, 0.004, 0.8), ding = (f: number) => steel(f, 0.5);
function effects() {
  const out = track(J.TOTAL + 3), put = (b: Buf, t: number, v: number, pan = 0) => t >= 0 && place(out, b, t, v, pan);
  put(glide(1300, 300, 0.7), 73.3, 0.12); put(thud, J.DROP, 1); put(steel(1750, 0.12), J.DROP, 0.35); put(crash, J.DROP, 0.25); for (let i = 0; i < 5; i++) put(tick(1200 + 200 * i), J.DROP + 0.08 + i * 0.07, 0.25, i * 0.3 - 0.6);
  put(noise(2.4, 5200, 5, 12, 0.6, 1.2), J.SUN, 0.16);                                                                    // the heat hums like cicadas
  for (let i = 0; i < 4; i++) put(tick(520), 9.1 + i * 0.08, 0.5, i % 2 ? 0.5 : -0.5); put(squeak, 9.35, 0.12); put(thud, J.ROOF, 0.9); put(steel(420, 0.2), J.ROOF, 0.4);
  put(air(2.9, 300, 1500, 21), J.WIND - 0.3, 0.55); put(boing, 11.5, 0.35); put(glide(500, 1300, 0.8), 11.6, 0.1);
  J.WALLS.forEach((t, i) => { put(flap, t - 0.35, 0.3); put(steel(260 + 60 * i, 0.35), t, 0.6, [-0.5, 0, 0.5][i]); put(thud, t, 0.7); });
  put(noise(0.9, 6500, 1.2, 33, 0.02, 0.8), J.HOT + 0.1, 0.3, -0.4); put(boing, J.HOT + 0.25, 0.4, -0.4);
  put(noise(1.2, 1400, 0.8, 34, 0.5, 0.5), J.FOAM, 0.4); for (let i = 0; i < 12; i++) put(bubble(i % 6), J.FOAM + 0.05 + i * 0.09, 0.2, Math.sin(i * 2) * 0.6);
  for (let i = 0; i < 16; i++) put(bubble((i * 5) % 7), J.MACRO[0] + 0.1 + i * 0.24, 0.13, Math.sin(i * 2.4) * 0.7);
  put(air(2.8, 900, 3200, 40), J.COLD - 0.5, 0.3); put(squeak, J.DOOR - 0.45, 0.18, 0.4); put(thud, J.DOOR, 1); put(click, J.DOOR + 0.02, 0.5); put(plop(0), 32.28, 0.5);
  for (const [i, t] of J.impacts.entries()) {
    if ((t >= J.MACRO[0] && t < J.MACRO[1]) || (t > 43 && t < 60.3) || (t > 30 && t < 35.4)) continue;
    const near = t > 35 && t < J.STOP;
    put(plop(near ? 2 : 3 + i % 3), t, near ? .5 : .16, i % 2 ? .14 : -.14);
    if (near) put(ding(1650), t + .03, .06);
  }
  put(steel(820, 0.12), J.PIPE, 0.4); put(steel(980, 0.1), J.PIPE + 0.18, 0.3); put(squeak, J.PIPE + 0.4, 0.12); for (let i = 0; i < 26; i++) put(bubble(i % 7), J.BOIL + 0.3 + i * 0.125, 0.17, Math.sin(i * 1.7) * 0.6);
  put(air(1.3, 2600, 700, 51), 49.9, 0.3); put(glide(700, 180, 0.6), J.EMPTY, 0.16);
  put(thud, J.PUMP, 1); put(steel(300, 0.2), J.PUMP, 0.5); for (let t = J.PRESS; t < J.STOP - 0.9; t += 1 / 1.9) { const v = t > 56.4 ? 0.2 : 0.42; put(noise(0.24, 750, 1.4, 60, 0.03, 0.15), t, v, 0.4); put(thud, t, v * 0.7, 0.4); }
  put(noise(3.4, 5200, 1.2, 61, 0.6, 1.4), 56.6, 0.12); put(ding(1320), J.STOP, 0.22); put(ding(1980), J.STOP + 0.12, 0.18);
  for (let t = J.PAINT[0]; t < J.PAINT[1]; t += 0.31) put(noise(0.27, 2300, 1, 70, 0.08, 0.14), t, 0.12, Math.sin(t * 5) * 0.5);
  [523, 659, 784, 1047].forEach((f, i) => put(ding(f * 2), J.KULKAS + 0.25 + i * 0.07, 0.17, i * 0.3 - 0.45)); put(thud, J.KULKAS + 0.25, 0.4);
  put(squeak, J.CREAK, 0.22); put(squeak, J.CREAK + 0.4, 0.16); put(flap, J.WOI - 0.4, 0.4); put(thud, J.WOI, 0.7); put(air(1.6, 900, 3000, 41), J.WOI - 0.4, 0.3);
  put(noise(0.6, 420, 3, 80, 0.2, 0.3), 71.75, 0.4); put(crash, J.FALL + 0.68, 0.8, 0.5); put(thud, J.FALL + 0.68, 1, 0.5); for (let i = 0; i < 6; i++) put(steel(500 + 140 * i, 0.06), J.FALL + 0.7 + i * 0.05, 0.25, 0.3 + 0.1 * i);
  return out;
}
/** the video's own sound: [left, right] at 48 kHz */
export const own = (_story: StoryT, seconds: number): [Buf, Buf] => {
  const mix = mixOwn(seconds, effects(), bed(seconds, [36, 33, 29, 31], [33], [[33.9, 35.4], [J.EMPTY - 0.2, J.PUMP], [68.9, J.TOTAL]]));
  // Leave the narration alone. Fade the tails before the final drip.
  for (const channel of mix) {
    const end = Math.round(J.RESULT * SR);
    for (let i = end - .6 * SR; i < Math.min(end, channel.length); i++)
      channel[i] *= Math.max(0, (end - i - .5 * SR) / (.1 * SR));
  }
  return mix;
};
