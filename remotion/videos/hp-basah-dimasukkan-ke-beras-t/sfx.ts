/* The sound of "HP basah dimasukkan ke beras" (36.14 s), written by hand against the scenes (B13): the phone landing in the rice, the drips, the screen
   dying, the shop door and its phones, the bulb, the bowls and sponges, the clock racing through 24 hours, the gauges, the lens, the pulls that hit the
   shell, the rust, the support sheet and the no-sign, the phone pulled out, the grains in the port, the plug, the taps on the palm, the breeze, the timer.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60); no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the lens opens at 18.0 s), then the strongest sound of the video (bedug-boom, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, TAPS, W } from "./plan.ts";

export const music = { track: "bed-circuit", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number, why: string) => add(t, "swish-down", 0.38, why);
  const top = (t: number, why: string) => add(t, "blip-alert", 0.2, why);
  const drip = (t: number, why: string) => add(t, "bath-bubbles", 0.26, why);
  const pill = (t: number, why: string) => add(t, "xylophone-g", 0.4, why);

  // hook: the grains still hopping on frame 0, the phone sinks on "dikubur", the screen dies on "gagal"
  add(0, "cloth-rustle", 0.4, "frame 0: the rice shifts as the phone sinks");
  drip(W.kecebur, "kecebur: water runs off the phone");
  add(W.dikubur, "gulp", 0.45, "dikubur: the phone sinks into the rice");
  add(W.beras0, "cloth-rustle", 0.28, "beras: the grains settle round it");
  drip(3.0, "a drip off the phone");
  add(W.gagal, "powerdown-8bit", 0.5, "gagal: the screen flickers and dies");
  whip(4.53, "whip to the used-phone shop");
  // uji: the shop, its phones, the bulb, seven bowls, the sponges, 24 hours on the clock
  add(S.uji, "doorbell", 0.32, "the shop's door bell");
  top(S.uji + 0.07, "top text: DIUJI");
  add(W.hp, "phone-buzz", 0.3, "HP bekas: the hung phones light up in a wave");
  add(W.menguji, "fan-switch", 0.35, "menguji: the bulb over the bench clicks on");
  pill(W.tujuh, "pill: 7 bahan");
  add(W.tujuh + 0.1, "shelf-wobble", 0.3, "the seven bowls pop onto the bench");
  add(W.tujuh + 0.4, "castanets", 0.26, "the last bowls clack down");
  add(W.spons, "balloon-squeak", 0.35, "spons: the wet sponges drop in");
  drip(W.basah, "basah: they drip");
  pill(W.dua, "pill: 24 jam");
  add(W.dua + 0.05, "modem-chirp", 0.3, "the clock races through 24 hours");
  add(10.75, "rec-beep", 0.28, "the day is over");
  // hasil: the gauges drain, rice keeps the most, the open air dries most
  top(S.hasil + 0.05, "top text: HASILNYA");
  add(11.12, "plunger-pop", 0.3, "the gauges pop up over the bowls");
  add(11.3, "bottle-roll", 0.25, "the water levels fall");
  add(W.beras + 0.05, "marker-squeak", 0.3, "tag: beras");
  add(W.sedikit, "huh", 0.3, "sedikit: the rice gauge has hardly moved");
  drip(W.menyerap, "menyerap: still full of water");
  whip(14.4, "the camera slides to the open-air rack");
  add(W.udara + 0.05, "marker-squeak", 0.28, "tag: udara terbuka");
  add(16.1, "leaf-rustle", 0.25, "the open air round the rack");
  add(W.kering, "sparkle", 0.45, "paling kering: the sponge dries, it sparkles");
  whip(17.3, "whip back to the buried phone");
  // dalam: silence 17.5 to 18.0, then the lens opens with the loudest sound
  add(S.dalam, "bedug-boom", 0.9, "the lens opens into the phone (the turn)");
  top(18.65, "top text: DI DALAM HP");
  add(W.menarik, "slide-whistle-up", 0.3, "menarik: the rice pulls toward the water");
  add(19.6, "slap-hit", 0.35, "the pulls stop dead at the shell");
  add(W.rapat, "photo-flash", 0.3, "rapat: the seal glows");
  add(W.air2, "soda-fizz", 0.3, "air tersisa: the drops pulse");
  add(W.logam, "pan-sizzle", 0.4, "logam berkarat: rust spreads");
  add(W.berkarat + 0.02, "marker-squeak", 0.28, "tag: karat");
  whip(23.27, "whip out of the lens to the kitchen");
  // apple: the support sheet, the no-sign, the phone pulled out, the grains in the port
  top(S.apple + 0.08, "top text: KATA APPLE");
  add(S.apple + 0.2, "drawer-slide", 0.34, "the support sheet slides in");
  add(W.jangan, "stamp", 0.55, "jangan: the red no-sign over the bowl");
  add(25.45, "drawer-slide", 0.22, "the sheet slides away");
  add(W.iphone, "cork-pop", 0.4, "iPhone: the phone is pulled out of the rice");
  add(26.0, "cloth-rustle", 0.3, "grains fall off it");
  add(W.butiran - 0.1, "plunger-pop", 0.28, "the inset opens on the port");
  add(W.butiran + 0.05, "castanets", 0.3, "butiran: grains wedge into the port");
  add(W.merusak, "lighter-flick", 0.4, "merusak: the pins spark");
  add(W.merusak + 0.1, "wood-crack", 0.32, "a grain cracks in the port");
  whip(28.65, "whip to the room by the window");
  // tips: unplug, tap with the port down, stand it on the sill in the breeze, the timer for 30 minutes
  add(W.cabut, "plunger-pop", 0.4, "cabut: the plug comes out");
  top(S.tips + 0.05, "top text: YANG BENAR");
  add(29.95, "tin-roll", 0.25, "the plug drops and rolls on the floor");
  TAPS.forEach((t, i) => add(t, "paw-pat", 0.36, `ketuk pelan: tap ${i + 1} on the palm`));
  drip(30.3, "water knocked out of the port");
  drip(30.95, "more water out");
  add(W.taruh + 0.4, "shelf-wobble", 0.24, "taruh: the phone stands on the sill");
  add(W.berangin, "leaf-rustle", 0.35, "berangin: the breeze, the curtain and the branch");
  add(33.45, "bird-chirp", 0.2, "outside the window");
  add(W.tiga - 0.05, "zipper-pull", 0.3, "the timer is twisted to 30");
  pill(W.tiga, "pill: 30 menit");
  add(34.7, "castanets", 0.18, "the timer ticks");
  add(W.dicas, "microwave-ding", 0.38, "dicas: the timer rings");
  // outro: the hook frame comes back, the phone drops into the rice again (it lands at 35.69 s)
  add(35.6, "slide-whistle-up", 0.22, "the rice texture comes back");
  add(35.69, "gulp", 0.35, "the phone lands in the rice (the loop)");
  return ev.sort((a, b) => a.t - b.t);
}
