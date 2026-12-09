/* The sound of "Penjual bakso yang mencampur es batu ke daging gilingnya", written by hand against the shots (B13): a sound on every cut (a kick and a snare in
   turn), the ice rattling into the hopper, the grinder humming, the bowls, Teguh's laugh and his lines, the roaring grinder and the oily batter sizzling, the
   cold batter's sticky pull, the street (a scooter, a horn), the judge, the pills, the drop (the bounce is the strongest sound), the crack and the oil, the
   cut-away's steps and the payback. Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60). B71 a: no event in the 0.5 s
   before the signature beat "uji" (the test day) and none in the 0.5 s before the bounce. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { BOUNCE, CRACK, T, cutawayAt, shots } from "./cast.ts";

export const music = { track: "bed-march", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the bounce and the cut-away's entry, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.hari, BOUNCE, cutawayAt[0]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["kick-soft", "snare-hit"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.22));
  // ---- the hook and the setup: the ice, the two grinders, the prize ----
  add(T.es0 + 0.05, "rattle", "the ice rattles into the hopper", 0.3);
  add(T.gerobak + 0.2, "scooter-pass", "the street outside the factory", 0.16);
  add(T.digiling + 0.05, "hum", "Teguh's grinder", 0.2);
  add(T.kantin0 + 0.05, "gate-squeak", "the factory gate", 0.2);
  add(T.tiga - 0.08, "marimba", "pill: 300 mangkok", 0.3);
  add(T.tiga + 0.4, "bell-soft", "the stacks of bowls", 0.2);
  // ---- Teguh laughs, Udin keeps adding ice ----
  add(T.mas1 + 0.15, "maracas", "Teguh ngakak (he hops)", 0.3);
  add(T.q1e + 0.1, "squeak", "the jab lands", 0.2);
  add(T.segenggam + 0.1, "rattle", "a handful of ice each turn", 0.26);
  // ---- Teguh's grinder runs hot, Udin's batter stays cold ----
  add(T.mesin + 0.1, "engine-rev", "Teguh's grinder roars", 0.24);
  add(T.hangat + 0.1, "sizzle", "the batter turns warm and oily", 0.22);
  add(T.q2 + 0.2, "car-horn", "a horn on the street under the jab", 0.14);
  add(T.adonan + 0.3, "cloth-snap", "Udin pulls up a sticky strand", 0.24);
  add(T.dingin0 + 0.1, "click-crack", "tetap dingin", 0.2);
  // ---- the test: the judge, the drop, the bounce, the crack ----
  add(T.hari + 0.02, "gong-wobble", "test day (first sound after the silence)", 0.3);
  add(T.juri + 0.3, "footstep", "the judge walks out of the gate", 0.24);
  add(T.satu - 0.08, "marimba", "pill: 1 meter", 0.3);
  add(BOUNCE, "cymbal-crash", "memantul: Udin's bakso bounces off the board (the strongest sound)", 0.85);
  add(BOUNCE + 0.03, "spine-ripple", "the hit-stop", 0.4);
  add(BOUNCE + 0.25, "coin-8bit", "it bounces again", 0.24);
  add(BOUNCE + 0.45, "applause-small", "the crowd cheers", 0.26);
  add(CRACK, "box-thump", "Teguh's bakso lands flat", 0.4);
  add(CRACK + 0.05, "click-crack", "retak: it cracks", 0.34);
  add(T.berminyak2 + 0.05, "drip", "berminyak: the oil runs out", 0.3);
  add(T.berminyak2 + 0.5, "sad-trombone", "Teguh's face", 0.22);
  // ---- the cut-away: the grinder and the batter ----
  add(cutawayAt[0] + 0.02, "tape-stop", "into the grinder (the cut-away)", 0.26);
  add(T.mesin2 + 0.1, "hum", "the grinder heats up", 0.22);
  add(T.es2 + 0.05, "plop", "the ice drops in", 0.28);
  add(T.protein + 0.05, "bubble-rise", "the protein comes out", 0.24);
  add(T.mengikat + 0.05, "water-pour", "it binds water and fat", 0.22);
  add(T.kenyal - 0.05, "bubble-pop", "the net bounces: kenyal", 0.28);
  add(T.ikatannya + 0.1, "metal-clang", "the bonds snap", 0.26);
  // ---- the payback ----
  add(T.jatuh + 0.02, "jingle-sting", "the canteen goes to Udin", 0.32);
  add(T.jatuh + 0.15, "level-up", "Udin hops", 0.22);
  add(T.ember + 0.05, "bag-rustle", "Teguh's empty bucket", 0.22);
  add(T.q3e - 0.2, "puff", "a last laugh", 0.18);
  return ev.sort((a, b) => a.t - b.t);
}
