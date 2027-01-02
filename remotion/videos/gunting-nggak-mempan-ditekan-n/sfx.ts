/* Every sound hangs on a word of the voice. Nothing starts in the half second before the turn (`rapat`), then the loudest one lands on it. */
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { type Buf, TAU, kick, lp1, make, noiseOf, norm, place, track } from "../../src/blocky/synth.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-lofi", level: 0.2 } as const;
const LIFT = 1.7;
export function sfx(story: StoryT): SfxEvent[] {
  const { T, starts, outro } = makePlan(story);
  const list: [number, SfxEvent["name"], string, number][] = [
    [0.84, "swish-soft", "the blades open again", 0.3],
    [starts[1], "swipe", "over to the mat", 0.32], [T.tumpulKah - 0.34, "stool-scrape", "the whetstone comes", 0.34], [T.eits, "claves", "stop", 0.34], [T.jangan + 0.14, "wood-tap-lo", "the whetstone is pushed away", 0.45],
    [T.coba - 0.1, "swish-soft", "the hand comes in", 0.34], [T.tanganKanan - 0.04, "click-soft", "thumb and fingers in the rings", 0.45], [T.jempol - 0.24, "shutter-roll", "the scissors roll onto their edge", 0.3],
    [T.dorong + 0.04, "woodblock-lo", "the thumb pushes", 0.5], [T.tarik - 0.06, "woodblock-hi", "the fingers pull", 0.42], [T.tuh - 0.32, "zoom-whoosh", "back to the flat view", 0.5],
    [T.padahal + 0.06, "swish-soft", "the hand leaves", 0.28], [T.diasahTadi, "wood-tap-lo", "the whetstone, unused", 0.34], [T.kok, "kalimba-e", "how come", 0.45], [starts[4] - 0.32, "zoom-whoosh", "in by the tips", 0.3],
    [T.depan, "focus-beep", "the view from the front", 0.24], [T.antara + 0.05, "keyboard-clack", "the two inner faces", 0.28], [T.celah, "magnifier-ping", "the gap", 0.42],
    [T.nekuk + 0.06, "stick-creak", "the sheet bends", 0.36], [T.nyelip + 0.05, "thread-pull", "it slips into the gap", 0.5],
    [starts[5] - 0.12, "swipe", "along to the blades", 0.28], [T.memotong + 0.05, "drawer-slide", "the blades open", 0.46], [T.bergeser - 0.7, "metal-ting-hi", "the edges meet near the screw", 0.3], [T.sentuh, "xylophone-g", "contact runs to the tips", 0.3],
    [starts[6] + 0.03, "slowmo-whomp", "the turn: pushed sideways", 1], [starts[6] + 0.06, "lock-click", "on edge again", 0.6],
    [T.tarik2 + 0.1, "woodblock-hi", "the fingers pull", 0.4], [T.kedua + 0.2, "stick-creak", "the blades lean in", 0.42], [T.menekan + 0.05, "anvil-ting", "steel on steel", 0.22],
    [T.hilang - 0.4, "zoom-whoosh", "in by the tips", 0.28], [T.hilang2 + 0.2, "lock-click", "the gap is closed", 0.55], [T.kertas2 + 0.5, "thread-pull", "fibres stretch", 0.34],
    [starts[7] - 0.14, "swish-soft", "back out", 0.3], [T.arah - 0.3, "wood-tap-hi", "the left hand", 0.3], [T.kebalik, "marimba-low", "the push is reversed", 0.5], [T.renggang - 0.1, "error-buzz", "the gap grows", 0.42],
    [T.makanya - 0.18, "swipe", "two hands side by side", 0.28],
    [starts[8] - 0.18, "swish-soft", "over to the screw", 0.28], [T.ditekan + 0.34, "usb-plug", "the screwdriver seats", 0.42], [T.kencang + 0.06, "ratchet", "a turn", 0.55], [T.baut + 0.04, "ratchet", "a turn", 0.55], [T.sedikit + 0.04, "ratchet", "the last bit", 0.55],
    [T.lalu - 0.18, "shutter-roll", "flat again", 0.26], [T.janganSampai + 0.2, "swish-soft", "opens freely", 0.3], [T.seret + 0.02, "drawer-slide", "closes freely", 0.4],
    [starts[9] - 0.28, "zoom-whoosh", "in by the tips", 0.28], [T.nah + 0.02, "xylophone-c", "that is the answer", 0.32], [T.baru, "magnifier-ping", "the worn edge", 0.3], [outro - 0.26, "swish-soft", "back to the start", 0.32],
  ];
  // the numbers above weigh the sounds against each other; the turn stays the loudest
  return list.map(([t, name, why, vol]) => ({ t: Math.round(t * 30) / 30, name, why, vol: vol === 1 ? 1 : Math.min(0.92, Math.round(vol * LIFT * 100) / 100) }));
}

/* The sounds this video is about, made here: two blades shearing along each other, a sheet that crumples, a sheet that slides, fibres that part. */
const high = (cut: number) => { const low = lp1(cut); return (x: number) => x - low(x); };
const bell = (x: number, a: number, b: number) => Math.exp(-(((x - a) / b) ** 2));
/** d: how long the blades run; bite: how much paper is between them */
function shear(d: number, bite: number, seed: number): Buf {
  const n = noiseOf(seed), m = noiseOf(seed + 1), hp = high(3200), body = lp1(2100), T = d + 0.16;
  return norm(make(T, (t) => {
    const k = Math.min(1, t / d), run = t < d ? Math.sin(Math.PI * Math.min(1, k * 1.05)) ** 0.6 : 0, grain = 0.55 + 0.45 * Math.abs(Math.sin(TAU * (34 + 30 * k) * t)), end = Math.max(0, t - d);
    return hp(n()) * run * (0.34 + 0.3 * k) + body(m()) * run * grain * bite + (t > d ? Math.exp(-end * 95) * (0.8 * hp(n()) + 0.5 * Math.sin(TAU * 2650 * end) + 0.34 * Math.sin(TAU * 4120 * end)) + 0.1 * Math.exp(-end * 26) * Math.sin(TAU * 5230 * end) : 0);
  }), 1);
}
function crumple(d: number, seed: number): Buf {
  const n = noiseOf(seed), r = noiseOf(seed + 7), hp = high(900), lp = lp1(5200), ticks = Array.from({ length: Math.round(d * 64) }, () => [Math.abs(r()) * d * 0.92, 0.25 + Math.abs(r()) * 0.75, 90 + Math.abs(r()) * 260] as const);
  return norm(make(d, (t) => { let e = 0.05 * bell(t, d * 0.35, d * 0.4); for (const [a, v, q] of ticks) if (t >= a && t - a < 0.05) e += v * Math.exp(-(t - a) * q); return lp(hp(n())) * e * Math.min(1, (d - t) / 0.05); }), 1);
}
function glide(d: number, seed: number): Buf { const n = noiseOf(seed), hp = high(1500), lp = lp1(4200); return norm(make(d, (t) => lp(hp(n())) * Math.sin((Math.PI * t) / d) ** 1.4 * (0.8 + 0.2 * Math.sin(TAU * 11 * t))), 1); }
/** the video's own sound: [left, right] at 48 kHz, under the voice like the bed */
export function own(story: StoryT, seconds: number): [Buf, Buf] {
  const { T, starts } = makePlan(story), tr = track(seconds), at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  at(shear(0.3, 0.1, 11), 0.14, 0.13, -0.2); at(crumple(0.34, 12), 0.2, 0.12, -0.2);
  at(crumple(0.5, 13), T.kejepit - 0.05, 0.26, -0.2); at(crumple(0.26, 14), T.kejepit + 0.3, 0.14, -0.2);
  at(shear(0.2, 0.9, 15), T.potong + 0.01, 0.36, -0.15); at(glide(0.4, 16), T.potong + 0.36, 0.11, -0.3);
  at(glide(0.44, 17), T.kertas - 0.1, 0.13); at(crumple(0.5, 18), T.nekuk + 0.08, 0.13); at(glide(0.36, 19), T.nyelip + 0.04, 0.16);
  at(kick(31), starts[6] + 0.03, 0.42);                            // the turn lands
  at(shear(1.9, 0, 20), T.bergeser - 0.86, 0.075);
  at(shear(0.13, 1, 21), T.putus - 0.04, 0.4); at(crumple(0.3, 22), T.putus + 0.12, 0.13);
  at(shear(0.16, 0.8, 23), T.bandel - 0.02, 0.2, -0.5); at(crumple(0.36, 24), T.kidal, 0.17, 0.5);
  at(shear(0.19, 0.9, 25), T.cobaLagi - 0.02, 0.36, -0.15); at(shear(0.34, 0, 26), T.seret - 0.1, 0.11);
  at(crumple(0.42, 27), T.kejepit2 - 0.02, 0.2); at(shear(0.3, 0, 28), seconds - 0.44, 0.08, -0.2);
  return tr as [Buf, Buf];
}
