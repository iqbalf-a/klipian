/* The sound of "Semua orang di kota ini punya kekuatan super", placed on the voice's words (B111, through cast.ts): a sound on every cut, the passer-by's fall,
   Darma's flight and landing, the breath of fire and the burner, the gang out of the junction and past the motorbike, the aura's build-up and its collapse,
   the pebble, the trip, the crash (the strongest sound, on "tenaga"), the pills, the tiptoe. Names only from the catalogue (src/catalog.ts, section 14 g) and
   none of the 10 recent videos' (B60). B71 a: nothing in the 0.55 s before the signature beat "Tapi". Beat sync (section 14 d) only on the crash. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { CUTS, LOOP_AT, T } from "./cast.ts";

export const music = { track: "bed-pulse", level: 0.8 } as const;

const OWN = [T.kekuatanku, T.tapi + 0.15, T.tenaga, LOOP_AT];          // cuts with their own sound
const QUIET = (t: number) => t > T.tapi - 0.55 && t < T.tapi;           // B71 a: the silence before the turn
const CUT_NAMES: SfxName[] = ["swish", "whoosh-soft"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => { if (!QUIET(t)) ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why }); };
  CUTS.filter((t) => OWN.every((o) => Math.abs(t - o) > 0.05)).forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.22));
  // ---- the hook: the crash zoom, the point, the passer-by trips ----
  add(T.kekuatanku, "zoom-whoosh", "crash zoom on the hero", 0.35);
  add(T.kekuatanku + 0.1, "click-soft", "he points", 0.3);
  add(T.kesandung, "slide-whistle-down", "the passer-by trips", 0.3);
  add(T.kesandung + 0.33, "bonk", "flat on the sidewalk", 0.45);
  // ---- the town's powers ----
  add(T.terbang, "swoop", "Bang Darma flies overhead", 0.4);
  add(T.pasar + 0.3, "thump", "he lands at the market", 0.35);
  add(T.napas, "whoosh", "Mang Ocid breathes fire", 0.5);
  add(T.napas + 0.15, "pop", "the burner lights", 0.3);
  // ---- Geng Kilat ----
  add(T.lalu, "thump", "dust at the junction", 0.3);
  add(T.geng, "teleport", "the gang bursts out", 0.35);
  add(T.secepat + 0.8, "zoom-whoosh", "past the motorbike", 0.35);
  add(T.motor, "crowd-gasp", "the street gapes", 0.25);
  // ---- the aura and the pebble ----
  add(T.auraku, "drum-roll", "the build-up", 0.35);
  add(T.menyala, "harp-gliss", "the aura to the sky", 0.4);
  add(T.keluar, "power-down", "the aura gives out", 0.4);
  add(T.satu, "tick", "a pebble in his palm", 0.3);
  add(T.kerikil, "tick-soft", "the pebble on the road", 0.35);
  add(T.kerikil + 0.15, "tick-soft", "it bounces", 0.2);
  // ---- the signature beat: the trip, the tumble, the crash ----
  add(T.tapi, "anvil-ting", "the foot finds the pebble (first sound after the silence)", 0.5);
  add(T.tapi + 0.15, "spring-boing", "the three fly", 0.4);
  add(T.dua - 0.08, "key-blip", "pill: 2x cepat", 0.3);
  add(T.tenaga, "thump", "the crash (the strongest sound)", 0.9);
  add(T.tenaga + 0.02, "glass-break", "the road breaks", 0.45);
  add(T.tenaga + 0.3, "crowd-gasp", "the street gasps", 0.3);
  add(T.empat - 0.08, "key-blip", "pill: 4x tenaga", 0.3);
  // ---- now ----
  add(T.hehe, "boing", "he laughs", 0.3);
  for (let s = T.sekarang + 0.2, k = 0; s < LOOP_AT - 0.2; s += 0.6, k++) add(s, k % 2 ? "woodblock-lo" : "tick-soft", "tiptoe", 0.15);
  add(T.pelan, "sniff", "smug", 0.3);
  add(LOOP_AT, "swoop", "back to the first shot (the loop)", 0.3);
  return ev.sort((a, b) => a.t - b.t);
}
