/* The sound of "Bu Yanti menjemur kasur" (49.42 s), written by hand against the scenes (B13): the beater on the mattress, the mattress sliding off the bed,
   the steps, the bamboo pole, the noon cicadas, the month of rain, the calendar's crosses, the smell, the sneezes, the lens into the mattress, the
   mites, the flakes, the damp, the eggs, the sun beam, the bright Sunday.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60); no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the lens opens at 29.14 s), then the strongest sound of the video (reveal-chord, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { CROSSES, HITS, S, SNEEZES, W } from "./plan.ts";

export const music = { track: "bed-funk", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number, why: string) => add(t, "scan-sweep", 0.34, why);
  const top = (t: number, why: string) => add(t, "wood-tap-hi", 0.24, why);
  const thud = (t: number, vol: number, why: string) => add(t, "sack-thud", vol, why);
  const tag = (t: number, why: string) => add(t, "magnifier-ping", 0.28, why);

  // hook: the beater already coming back up on frame 0, it lands on "menjemur" and "Minggu"
  add(0.03, "thread-pull", 0.22, "the beater swings back up as the claim lands on frame 0");
  add(0.92, "thread-pull", 0.2, "the beater is raised");
  thud(W.menjemur, 0.7, "menjemur: the beater lands on the mattress");
  add(W.menjemur + 0.03, "paper-slap", 0.3, "the ticking slaps");
  add(2.18, "thread-pull", 0.2, "raised again");
  thud(W.minggu0, 0.7, "Minggu: the second hit, dust flies");
  add(W.minggu0 + 0.03, "paper-slap", 0.3, "the ticking slaps");
  whip(3.3, "the ticking opens onto the bedroom");
  // tantang: Sunday morning, she pulls the mattress off the bed, Raka grumbles and points
  add(S.tantang + 0.05, "rooster-crow", 0.32, "Sunday morning");
  top(S.tantang + 0.1, "top text: ANAKNYA");
  add(4.6, "stool-scrape", 0.3, "the mattress slides off the dipan");
  add(W.menggerutu, "rubber-squeak", 0.3, "menggerutu: Raka shakes his head");
  add(W.kasurnya, "knuckle-knock", 0.3, "Kasurnya: he points at the mattress");
  add(8.6, "stool-scrape", 0.25, "she keeps pulling");
  add(W.bu + 0.05, "boing-small", 0.24, "Bu: she smiles at him");
  whip(10.29, "whip to the yard");
  // ritual: round the house with the folded mattress, over the pole, the beating, the turn at noon
  top(10.7, "top text: TIAP MINGGU PAGI");
  [10.95, 11.25, 11.55, 11.85].forEach((t) => add(t, "sandal-flap", 0.22, "her sandals across the yard"));
  thud(12.05, 0.45, "the mattress drops over the pole");
  add(12.08, "bamboo-clack", 0.32, "the bamboo pole knocks");
  add(12.25, "thread-pull", 0.2, "the beater is raised");
  HITS.forEach((t, i) => thud(t, 0.62, `ditepuk-tepuk: hit ${i + 1}`));
  add(W.dibalik, "bamboo-clack", 0.3, "dibalik: she turns it over the pole");
  add(W.dibalik + 0.2, "thread-pull", 0.2, "the mattress swings over");
  add(W.siang, "cicada-buzz", 0.34, "siang: the noon cicadas, the sun at the top");
  // lupa: the month of rain, the calendar's four Sundays, the smell
  add(S.lupa + 0.05, "dramatic-boom", 0.32, "thunder: the clouds roll in");
  top(S.lupa + 0.05, "top text: LALU");
  add(15.3, "tiptoe-plucks", 0.34, "the rain starts");
  add(W.hujan, "tiptoe-plucks", 0.3, "hujan terus");
  add(16.9, "gecko-chirp", 0.28, "a gecko in the wet afternoon");
  whip(17.37, "whip to the calendar");
  CROSSES.forEach((t, i) => add(t, "note-flick", 0.3, `a Sunday crossed off (${i + 1} of 4)`));
  add(W.minggu1 + 0.04, "focus-beep", 0.28, "pill: 4 Minggu");
  add(W.baunya, "slowmo-whomp", 0.34, "baunya: the smell rises off the mattress");
  add(W.apak, "rubber-squeak", 0.28, "apak: she pinches her nose");
  // bersin: he wakes, sneezes twice, asks; the new sheet
  top(S.bersin + 0.05, "top text: TIAP PAGI");
  add(22.0, "tiptoe-plucks", 0.2, "the rain outside");
  add(W.bangun, "zip-up", 0.3, "bangun: he sits up");
  add(23.1, "rubber-squeak", 0.22, "his nose scrunches");
  add(SNEEZES[0], "double-beat", 0.5, "bersin: the first sneeze");
  add(SNEEZES[1], "balloon-rub", 0.36, "-bersin: the second");
  add(W.kasurnya2, "knuckle-knock", 0.28, "kasurnya: he points at the mattress");
  add(26.1, "boing-small", 0.22, "she frowns");
  tag(W.seprei, "tag: seprei baru");
  add(W.diganti + 0.03, "suspense-sting", 0.3, "diganti: she does not get it");
  // fakta: the lens (the turn), the mites, the flakes, the damp, the eggs, the sun beam
  add(S.fakta + 0.02, "reveal-chord", 0.9, "the lens opens into the mattress: the turn");
  add(S.fakta + 0.1, "xray-scan", 0.34, "inside the kapok");
  tag(W.tungau, "tag: tungau");
  add(31.6, "tiptoe-plucks", 0.3, "the mite's legs");
  add(W.kecil, "slowmo-tick", 0.25, "terlalu kecil");
  add(34.2, "note-run-down", 0.26, "the flakes fall through the weave");
  tag(W.serpihan + 0.05, "tag: serpihan kulit");
  [35.4, 35.8, 36.2].forEach((t) => add(t, "screen-tap", 0.22, "the mite nibbles the flake"));
  add(W.lembap, "glass-tap", 0.3, "lembap: droplets on the fibres");
  tag(W.lembap + 0.05, "tag: lembap");
  add(37.95, "boing-small", 0.28, "two more mites");
  add(W.telur, "clay-pot-tap", 0.28, "telur: the eggs");
  tag(W.telur + 0.05, "tag: telur");
  add(W.matahari, "riser-swell", 0.5, "matahari langsung: the sun beam pours in");
  add(W.tiga, "focus-beep", 0.3, "pill: 3 jam");
  add(W.tiga + 0.08, "slowmo-tick", 0.24, "the sun slides along the arc");
  add(W.tidak2, "note-run-down", 0.34, "tidak menetas: the eggs grey and shrivel");
  top(42.95, "top text: TERNYATA");
  whip(43.95, "whip out of the lens to the sunny yard");
  // minggu: the bright Sunday, Raka carries it out first, Bu Yanti follows
  add(44.4, "wind-chime", 0.3, "a bright morning");
  top(45.62, "top text: MINGGU BERIKUTNYA");
  add(W.cerah, "angklung-shake", 0.3, "cerah: the sun spins out");
  add(46.5, "wood-tap-lo", 0.3, "Raka comes round the house");
  [46.85, 47.2, 47.55, 47.9, 48.25].forEach((t) => add(t, "paper-slap", 0.15, "Raka's bare feet across the yard"));
  [47.85, 48.2, 48.55].forEach((t) => add(t, "sandal-flap", 0.2, "her sandals behind him"));
  add(48.05, "crowd-ooh", 0.28, "she sees him carrying it");
  add(48.35, "saron-hit", 0.3, "duluan: she laughs");
  // outro: back to the hook (the loop)
  whip(48.75, "the ticking comes back");
  add(48.8, "thread-pull", 0.2, "the beater is raised");
  thud(49.17, 0.6, "the beater lands, so the loop meets frame 0 coming back up");
  return ev;
}
