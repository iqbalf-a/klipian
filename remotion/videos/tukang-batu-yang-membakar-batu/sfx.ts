/* The sound of "Tukang batu yang membakar batu bata berhari-hari tanpa henti", written by hand against the shots (B13): a sound on every cut (a flap and a
   wood tap in turn), the fire crackling and the logs pushed in, Somad's bricks clicking into the rows, the pills, the mosque's kentongan, Somad's laugh and his
   jabs, the rooster of the third day, the stack rising course by course, the dust, the red brick out of the fire and the two rings, the rain and the thunder,
   the morning, the slump (the strongest sound), the red stack that stands, the cut-away's heat, steam, fusing and stamp, the water and the old wall of Kolam
   Segaran, the applause for the mosque wall, Somad's lighter and his first fire. Names only from the locked set (src/catalog.ts) and none of the 10 recent
   videos' (B60). B71 a: no event in the 0.5 s before the signature beat "uji" (the night of rain) and none in the 0.5 s before the slump. Chosen new for this
   topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { BACK_M, CYCLE, FEED_END1, KNOCKS, LIGHT_AT, SLUMP, T, cutawayAt, pushes, shots } from "./cast.ts";

export const music = { track: "bed-clockwork", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the slump and the cut-away's entry, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.malam, SLUMP, cutawayAt[0], cutawayAt[1]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o + 0.05 || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["fabric-flap", "woodblock-lo"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.2));
  // ---- the hook: the fire, a log pushed in every cycle while he feeds (only in the hook, the setup and "terus menyorong") ----
  add(T.membakar - 0.4, "crunch", "the clamp's fire", 0.3);
  pushes(0, T.bang1).forEach((t) => add(t, "stick-creak", "a log pushed into the mouth", 0.2));
  pushes(T.terus - 0.4, FEED_END1).filter((t) => t > T.terus).forEach((t) => add(t, "stick-creak", "terus menyorong kayu ke tungku", 0.24));
  add(T.terus + 0.1, "crunch", "the fire takes the log", 0.26);
  // ---- the setup: Somad's rows, the prize ----
  add(T.menjemur - 0.2, "brick-click", "a raw brick set into the row", 0.26);
  add(T.delapan - 0.08, "tick", "pill: 8.000 bata", 0.3);
  add(T.tembok0 + 0.1, "log-drum-mid", "the mosque", 0.26);
  // ---- Somad laughs, Mardi keeps feeding ----
  add(T.bang1 + 0.7, "log-drum-hi", "Somad ngakak (he hops)", 0.28);
  add(T.satu - 0.08, "tick", "pill: 1 truk kayu", 0.3);
  add(T.q1e + 0.1, "log-drum-lo", "the jab lands", 0.24);
  // ---- the third day: the stack ----
  add(T.hari + 0.02, "tick-soft", "the third day", 0.24);
  add(T.hari - 0.02, "tick", "pill: hari ke-3", 0.28);
  [0.25, 0.5, 0.75].forEach((k) => add(T.bata2 + 0.4 + k * (T.pagar - T.bata2), "brick-click", "a course on the stack", 0.24));
  add(T.q2 - 0.1, "brick-clack", "he pats the stack", 0.26);
  add(T.q2e + 0.1, "spring-boing", "the boast lands", 0.22);
  add(T.gunungan + 0.1, "crunch", "the clamp still smoking", 0.26);
  // ---- the clue: the dust, the red brick, the ring ----
  add(T.mengangkat + 0.15, "brick-clack", "a brick lifted off the stack", 0.24);
  add(T.jarinya + 0.02, "paper-crumple", "the dust on his fingers", 0.26);
  add(T.keluar, "crunch", "out of the fire", 0.28);
  KNOCKS.forEach((a, i) => add(a, "anvil-ting", i ? "the second ring" : "the bricks ring", i ? 0.3 : 0.36));
  add(KNOCKS[0] + 0.15, "ding-long", "the ring hangs in the air", 0.2);
  // ---- the night: rain, thunder (first sound after the silence), the gasp ----
  add(T.malam + 0.02, "static-burst", "the rain starts", 0.32);
  add(T.deras + 0.1, "deep-rumble", "deras: the lightning", 0.36);
  add(T.hah - 0.05, "crowd-gasp", "Hah?", 0.24);
  // ---- the morning: the slump, the red stack ----
  add(T.pagi + 0.05, "cricket", "the quiet morning", 0.16);
  add(SLUMP, "brick-tumble", "meleleh: the stack slumps (the strongest sound)", 0.85);
  add(SLUMP + 0.02, "thump", "the weight going down", 0.5);
  add(SLUMP + 0.3, "plip-lo", "mud", 0.3);
  add(SLUMP + 0.55, "plip-mid", "mud", 0.26);
  add(T.utuh + 0.05, "harp-gliss", "utuh", 0.28);
  // ---- the cut-away: the clay in the fire ----
  add(cutawayAt[0] + 0.02, "swoop", "into the clay (the cut-away)", 0.26);
  add(T.n550 + 0.05, "zoom-whoosh", "the heat climbs to 550", 0.22);
  add(T.terusir + 0.05, "plip-hi", "the water driven out", 0.24);
  add(T.n800 + 0.05, "zoom-whoosh", "the heat climbs to 800", 0.22);
  add(T.menyatu + 0.05, "sweep-pop", "the grains fuse", 0.24);
  add(T.dilas + 0.05, "teleport", "seperti dilas (the sparks)", 0.26);
  add(T.batu - 0.25, "brick-clack", "tanah jadi batu", 0.32);
  // ---- Kolam Segaran ----
  add(cutawayAt[1] + 0.05, "frog-croak", "the water of Kolam Segaran", 0.22);
  add(T.semen + 0.05, "brick-click", "the mortarless wall", 0.26);
  add(T.berdiri + 0.1, "swish", "still standing", 0.22);
  // ---- the payback: the mosque wall, Somad's own fire ----
  add(T.jatuh + 0.05, "success-fanfare", "the wall goes to Mardi", 0.26);
  add(T.menyusun + 0.05, "brick-click", "Somad stacks his own clamp", 0.24);
  add(T.menyusun + 0.85, "brick-click", "another course", 0.22);
  add(LIGHT_AT - 0.1, "click-soft", "menyalakan api", 0.28);
  add(LIGHT_AT + 0.1, "crunch", "the first fire", 0.26);
  pushes(BACK_M - 1.6, BACK_M + 2 * CYCLE).filter((t) => t > BACK_M && t < LIGHT_AT - 0.4).forEach((t) => add(t, "stick-creak", "Mardi back at his fire", 0.18));
  return ev.sort((a, b) => a.t - b.t);
}
