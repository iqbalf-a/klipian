/* The sound of "Alasan ilmiah di balik larangan membuka payung", written by hand against the shots (B13): a sound on every cut (rotating camera-move names, B60 b), the spring of the umbrella,
   the rim against the lamp, the drops, the pills, the slip, the two cut-aways, the plates. Names only from the locked set (src/catalog.ts). B60: the free pool across the 10 recent videos is
   only meow, frog-croak, snore, dog-bark and one jar sound (the other 279 names are all in some recent video), so the rest are names used by ONE video only, the oldest of the ten
   (kantor-berhantu); no stock UI sound is used. B71 a: silence in the 0.5 s before the turn (the beat "turn" starts at 35.90 s: no event from 35.40 to 35.90, the cut at 35.80 is left out),
   then the strongest sound of the video (drum-roll, 0.8) lands 0.02 s after it and rolls up to the slip. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-breeze", level: 0.8 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.3) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  // ---- the cuts, one each (the cut at 35.80 is left out: B71 a silence before the turn) ----
  const CUTS = ["swipe", "sticker-peel", "tape-rip", "scissors-snip", "teleport", "wheel-squeak", "radar-blip", "lock-click", "shutter-roll", "stapler", "usb-plug"] as const;
  [1.0, 2.4, 3.2, 5.0, 8.15, 10.25, 11.8, 13.75, 16.15, 17.45, 19.4, 20.75, 22.35, 26.0, 27.15, 29.9, 30.8, 33.5, 38.55, 39.65, 42.05, 46.15, 49.65, 51.8, 53.15, 54.55, 55.7, 56.6]
    .forEach((t, i) => add(t, CUTS[i % CUTS.length], "cut", 0.24));
  // ---- the hook and the setup ----
  add(0.1, "spring-boing", "the umbrella springs open", 0.4);
  add(0.3, "wave-wash", "rain outside", 0.18);
  add(1.28, "usb-plug", "pill 16 JARI-JARI", 0.26);
  add(1.95, "lock-click", "the ribs lock open", 0.26);
  add(4.1, "crowd-gasp", "Farel cries out", 0.3);
  add(6.0, "bonk", "Pamali!", 0.28);
  add(7.3, "anvil-ting", "rumah bakal sial", 0.3);
  add(9.15, "cash-register", "pill 7 HARI", 0.28);
  add(9.7, "glass-clink", "the plates, a week of them", 0.26);
  // ---- the doubt ----
  add(12.8, "woodblock-lo", "tahayul", 0.24);
  add(15.3, "sniff", "Rafi explains nothing", 0.2);
  add(16.95, "bongo-hi", "Rizal bursts out laughing", 0.26);
  add(17.15, "bongo-lo", "the laugh goes on", 0.24);
  add(18.8, "power-down", "payung doang bisa bikin sial", 0.24);
  add(19.95, "triangle-ding", "mana buktinya", 0.26);
  add(21.4, "heartbeat", "Farel shuts his eyes", 0.3);
  add(24.5, "harp-gliss", "the umbrella stays wide open", 0.26);
  // ---- the escalation ----
  add(26.95, "glass-clink", "the rim tip meets the lamp", 0.4);
  add(27.45, "chain-rattle", "the lamp cord swings", 0.3);
  add(28.7, "pizzicato", "it sways", 0.26);
  add(30.4, "coin-drop", "the first drop", 0.22);
  add(31.3, "coin-drop", "another drop", 0.2);
  add(31.95, "notify-ding", "pill 3 GENANGAN", 0.3);
  add(32.5, "frog-croak", "the rain keeps on", 0.14);
  add(34.7, "bongo-hi", "Rizal still laughing", 0.2);
  // ---- B71 a: silence from 35.4 to 35.9, then the turn ----
  add(35.92, "drum-roll", "THE TURN: Rizal runs in, the strongest sound, a roll up to the slip", 0.8);
  [37.8, 38.1, 38.4].forEach((t) => add(t, "pencil-tap", "his running steps", 0.14));
  add(38.8, "wave-wash", "he steps into the puddle", 0.3);
  add(39.82, "spring-boing", "his foot slides", 0.5);
  add(40.4, "bonk", "he lands on the floor", 0.7);
  add(41.2, "sigh", "sitting on the floor", 0.24);
  // ---- the reveal: the frame ----
  add(42.8, "low-battery", "not a curse", 0.22);
  add(43.95, "glockenspiel", "an old umbrella", 0.26);
  add(44.95, "anvil-ting", "metal frame", 0.32);
  add(45.2, "spring-boing", "the spring lets go", 0.45);
  // ---- the reveal: the narrow room ----
  add(46.25, "toggle-on", "it opens", 0.3);
  add(46.7, "static-burst", "a narrow room", 0.22);
  add(47.65, "bonk", "it hits the person", 0.5);
  add(48.6, "glass-clink", "the vase cracks", 0.4);
  add(49.8, "music-box", "konon: where the pamali came from", 0.26);
  add(51.2, "toy-piano", "the pamali is born", 0.24);
  add(52.4, "coin-drop", "water drips", 0.22);
  add(53.45, "sticker-peel", "the floor is slippery", 0.26);
  // ---- the button and the loop ----
  add(54.9, "stapler", "the umbrella snaps shut", 0.3);
  add(55.45, "cash-register", "pill 7 HARI", 0.28);
  add(55.4, "glass-clink", "Rizal washes the plates", 0.26);
  add(56.0, "glass-clink", "a plate stack clatters", 0.24);
  add(57.0, "dog-bark", "a dog next door", 0.18);
  add(57.85, "magic-twinkle", "the umbrella opens again, outside", 0.3);
  add(58.6, "frog-croak", "the rain", 0.14);
  add(59.2, "meow", "a cat under the eave", 0.18);
  add(59.6, "wave-wash", "the loop: rain again", 0.2);
  return ev;
}
