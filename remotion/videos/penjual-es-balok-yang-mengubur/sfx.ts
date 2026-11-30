/* The sound of "Penjual es balok yang mengubur esnya di serbuk gergaji", written by hand against the shots (B13): a sound on every cut (drawer-slide, page-flip, leaf-rustle, wind-gust,
   shutter-roll in turn, B60 b), the scoops, the pills, the laugh, the steps, the fan, the drips, the bucket, the cut-away, the ship, the sawdust at the end. Names only from the locked set
   (src/catalog.ts) and none of the 10 recent videos' (B60); the stock UI sounds are not used. B71 a: silence in the 0.5 s before the turn (the block rises at 31.92 s),
   then the strongest sound of the video (harp-gliss) lands 0.02 s after it. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-sunny", level: 0.8 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.45) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  add(0.45, "maracas", "hook: the first scoop of sawdust lands on the ice", 0.32);
  add(1.75, "maracas", "hook: the second scoop", 0.32);
  add(3.38, "drawer-slide", "cut to the bin", 0.4);
  add(3.9, "castanets", "pill 12 BALOK", 0.4);
  add(5.95, "castanets", "pill 20 CM", 0.4);
  add(7.5, "paper-tear", "cut to Yoga's stall", 0.38);
  add(7.66, "hiccup", "Yoga laughs", 0.42);
  add(8.76, "leaf-rustle", "cut to Yoga's quote", 0.34);
  add(10.8, "snare-hit", "the joke lands: dikira jenazah", 0.3);
  add(11.58, "marker-squeak", "cut to Bagas", 0.3);
  add(13.5, "cork-pop", "lihat saja sore nanti", 0.3);
  add(14.24, "gate-squeak", "cut to Bimo's two-shot", 0.34);
  [14.5, 14.95, 15.4, 15.85].forEach((t) => add(t, "kick-soft", "Bimo's steps", 0.2));
  add(17.4, "gulp", "Bagas: esnya sesak napas?", 0.36);
  add(18.9, "drawer-slide", "cut to Yoga and the fan", 0.4);
  add(20.5, "toaster-pop", "Yoga switches the fan on", 0.4);
  add(21.1, "soda-fizz", "the fan spins up", 0.28);
  add(21.9, "paper-tear", "cut to Yoga's quote", 0.34);
  add(23.5, "soda-fizz", "the fan blows", 0.22);
  add(25.32, "leaf-rustle", "low push on the ice", 0.34);
  add(25.5, "sizzle", "the afternoon sun", 0.2);
  [25.7, 26.2].forEach((t) => add(t, "coin-8bit", "the ice drips", 0.34));
  add(27.5, "doorbell", "a customer arrives: the first sound after the silence of 26.9 to 27.4 (B71 a)", 0.8);
  [26.4, 26.9, 27.9, 28.4, 28.9, 29.4].forEach((t) => add(t, "kick-soft", "the customer's steps", 0.2));
  add(28.9, "microwave-ding", "she asks for a block", 0.3);
  add(28.94, "paper-tear", "cut to the reveal", 0.34);
  add(30.3, "leaf-rustle", "Bagas sweeps the sawdust", 0.3);
  add(30.6, "maracas", "the sawdust slides off", 0.3);
  add(31.94, "gong-wobble", "THE TURN: the block rises, hard and clear", 0.78);
  add(32.9, "soda-fizz", "cold and fresh", 0.38);
  add(35.45, "bath-bubbles", "Yoga sets his bucket down", 0.4);
  add(35.64, "gate-squeak", "cut to Yoga", 0.34);
  add(36.8, "powerdown-8bit", "Yoga deflates", 0.34);
  add(38.4, "cymbal-crash", "Yoga: melongo", 0.25);
  add(39.29, "drawer-slide", "cut to the cut-away", 0.4);
  add(40.78, "bath-bubbles", "the air pockets pop in", 0.4);
  add(42.1, "pan-sizzle", "heat comes down", 0.26);
  add(43.8, "pan-sizzle", "heat slows in the sawdust", 0.28);
  add(45.5, "modem-chirp", "the lens: the heat circles and is stuck", 0.24);
  add(46.8, "soda-fizz", "cut to the sea", 0.38);
  add(47.6, "school-bell", "the ship's bell", 0.3);
  add(48.64, "castanets", "pill 180 TON", 0.4);
  add(50.4, "castanets", "pill 100 TON", 0.4);
  add(51.64, "drawer-slide", "cut to the wide", 0.36);
  [52.0, 52.8, 53.5].forEach((t) => add(t, "maracas", "Yoga shovels sawdust over his ice", 0.3));
  add(53.7, "toaster-pop", "the last block is buried", 0.3);
  add(54.1, "gulp", "the loop", 0.18);
  return ev;
}
