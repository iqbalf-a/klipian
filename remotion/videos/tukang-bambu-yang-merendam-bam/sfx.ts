/* The sound of "Tukang bambu yang merendam bambunya", written by hand against the shots (B13): a sound on every cut (claves and a high woodblock in turn),
   the pole into the water, Ipul's laugh and taunts, the stone, the sour bubbles, the beetles chewing, the pills, the lift, the chair snapping under the owner
   (the strongest sound), the cut-away's tags and the payback. Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60).
   B71 a: no event in the 0.5 s before the signature beat "patah" (the third month) and none in the 0.5 s before the chair gives way. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { T, cutawayAt, shots } from "./cast.ts";

export const music = { track: "bed-groove", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the chair and the cut-away's entry, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.bulan3, T.patah, cutawayAt[0]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["claves", "woodblock-hi"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.22));
  // ---- the hook and the setup: the pole goes in, Ipul stacks, the order ----
  add(T.bambunya0 + 0.02, "water-drip-echo", "the pole meets the water", 0.4);
  add(T.menumpuk + 0.6, "can-tap", "Ipul's pole knocks onto the stack", 0.3);
  add(T.dua - 0.08, "xylophone-c", "pill: 23 kursi", 0.3);
  // ---- Ipul laughs, the stone ----
  add(T.haha, "rubber-band-twang", "Haha (Ipul hops)", 0.32);
  add(T.q1 + 0.5, "kalimba-a", "direndam?", 0.22);
  add(T.q1e - 0.3, "kalimba-e", "mau busuk?", 0.22);
  add(T.batu - 0.05, "marimba-low", "the stone lands on the pole", 0.34);
  add(T.batuE + 0.1, "water-drip-echo", "pole and stone sink", 0.26);
  // ---- a month: the sour pond, the nose ----
  add(T.sebulan - 0.08, "xylophone-c", "pill: 1 bulan", 0.3);
  add(T.keruh + 0.05, "steam-hiss", "the pond bubbles and sours", 0.26);
  add(T.tutup + 0.1, "snore", "Ipul pinches his nose", 0.26);
  add(T.q2 + 0.5, "kalimba-a", "kolam apa got?", 0.22);
  // ---- the shed: powder and holes ----
  add(T.serbuk + 0.05, "shaker-tick", "the powder trickles down", 0.28);
  add(T.bolong - 0.05, "typing", "the beetles chew their holes", 0.26);
  // ---- the third month: the lift, the chair ----
  add(T.bulan3 + 0.02, "xylophone-c", "pill: bulan ke-3 (first sound after the silence)", 0.32);
  add(T.mengangkat + 0.1, "zip", "the pole comes out of the water", 0.3);
  add(T.mengangkat + 0.4, "water-drip-echo", "it drips back into the pond", 0.24);
  add(T.hari + 0.95, "cowbell", "the owner sits down, pleased", 0.2);
  add(T.patah, "stomp", "patah: the chair gives way (the strongest sound)", 0.9);
  add(T.patah + 0.03, "velcro-rip", "the leg splits", 0.5);
  add(T.patah + 0.12, "tambourine", "the powder puffs out", 0.32);
  add(T.kakinya + 0.05, "shaker-tick", "powder pours from the leg", 0.3);
  // ---- the cut-away: inside the bamboo ----
  add(cutawayAt[0] + 0.02, "vibraphone", "into the bamboo (the cut-away)", 0.3);
  add(T.makanan + 0.05, "typing", "the beetle eats its way in", 0.26);
  add(T.duaC + 0.02, "water-drip-echo", "the pond water comes in", 0.3);
  add(T.patinya + 0.05, "kalimba-e", "the starch washes out", 0.26);
  add(T.kumbangnya + 0.05, "marimba-low", "the beetle finds nothing", 0.3);
  // ---- the payback ----
  add(T.jatuh + 0.02, "jingle-sting", "the order goes to Narto", 0.32);
  add(T.jatuh + 0.1, "rubber-band-twang", "Narto hops", 0.24);
  add(T.kolamE - 0.1, "water-drip-echo", "Ipul's pole goes into the pond", 0.34);
  return ev.sort((a, b) => a.t - b.t);
}
