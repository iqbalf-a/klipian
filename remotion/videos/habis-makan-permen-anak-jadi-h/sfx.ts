/* The sound of "Habis makan permen anak jadi hiperaktif?" (33.96 s), written by hand against the scenes (B13): the lollipop's wrapper, its hops and
   its sparkle, the party, the tally and the pitchers, the stickers and the shuffled cups, the meters swinging and settling level, the sip, the stamp,
   the card with the sugar cube, the peeled sticker, the blocks, the tick and the chair, the party horn and the popper.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60), and none of the stock UI sounds; no name on
   more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the meters at 12.5 s), then the strongest sound of the video (dramatic-boom, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W, WHIPS } from "./plan.ts";

export const music = { track: "bed-bounce", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.ceil(Math.max(0, t) * FPS - 1e-6) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "note-flick", 0.2, why);
  const tag = (t: number, why: string) => add(t, "marimba", 0.3, why);
  const chip = (t: number, why: string) => add(t, "saron-hit", 0.38, why);

  // hook: the lollipop turns, hops on "lari-larian", stops on "Benar", sparkles on "gara-gara gula?"
  add(0, "bag-rustle", 0.25, "frame 0: the lollipop in its crinkly wrapper");
  add(W.anak, "tiptoe-plucks", 0.28, "anak: the hand holds it up");
  add(W.lari, "maracas", 0.3, "lari-larian: the lollipop hops");
  add(W.benar, "tape-stop", 0.3, "Benar: it stops and tilts");
  add(W.gara, "wind-chime", 0.25, "gara-gara gula: sugar sparkles pop round it");
  add(3.6, "zip-up", 0.25, "the hook fades into the party");
  add(4.2, "applause-small", 0.15, "the party: the boys run, the balloons sway");
  WHIPS.forEach((t) => add(t, "cloth-snap", 0.32, "whip to the next place"));
  // uji: the test room, the tally, the chip, the boys, the pitchers, the stickers, the shuffle
  top(S.uji + 0.05, "top text: DIUJI");
  add(W.menguji + 0.05, "click-crack", 0.25, "the researcher ticks his clipboard");
  add(6.1, "bamboo-clack", 0.18, "the tally marks run on the board");
  chip(W.puluhan - 0.03, "chip: 23 percobaan");
  add(7.0, "bamboo-clack", 0.18, "the tally reaches 23");
  add(W.anak2, "stool-scrape", 0.22, "anak-anak: the boys at the counter");
  add(W.gula + 0.2, "water-pour", 0.35, "gula: the pink pitcher pours");
  tag(W.gula, "tag: gula");
  add(W.pemanis + 0.2, "water-pour", 0.35, "pemanis: the blue pitcher pours");
  tag(W.pemanis, "tag: pemanis");
  add(W.tanpa - 0.15, "plop", 0.25, "tanpa: the ? stickers land on the cups");
  [0, 0.55, 1.1].forEach((d) => add(W.tanpa + d, "clay-pot-tap", 0.28, "the cups swap places"));
  // hasil: silence 12.0 to 12.5, then the loudest sound as the meters swing; they settle level; the sip; the stamp
  add(S.hasil, "dramatic-boom", 0.9, "the turn: both wildness meters swing up");
  add(S.hasil + 0.3, "rattle", 0.28, "the needles wobble");
  top(S.hasil + 0.08, "top text: MITOS");
  add(W.saja, "bell-soft", 0.35, "sama saja: the equal sign pops between the meters");
  add(14.0, "slurp", 0.3, "the boys sip their cups");
  add(W.tidak - 0.03, "gong-wobble", 0.5, "tidak: the MITOS stamp lands");
  // ibu: the playroom, the age tag, the card with the sugar cube, her surprise, the peeled sticker, the blocks
  top(S.ibu + 0.05, "top text: PERCOBAAN IBU");
  tag(W.percobaan, "tag: usia 5-7 tahun");
  add(W.diberi - 0.25, "bag-rustle", 0.22, "the researcher's hand slides in a card");
  add(W.gula3, "bubble-rise", 0.3, "gula: her eyes go wide");
  add(19.0, "knuckle-knock", 0.25, "the boy puts a block on his stack");
  add(W.padahal, "thread-pull", 0.3, "Padahal: the cup's sticker peels off");
  tag(W.pemanis2 - 0.05, "tag: cuma pemanis");
  // nilai: her narrowed eyes, the tick, the chair moved closer, her look at the calm boy
  top(S.nilai + 0.05, "top text: HASILNYA");
  add(W.menilai, "suspense-sting", 0.22, "menilai: her eyes narrow");
  add(25.0, "knuckle-knock", 0.25, "the boy calmly adds a block");
  add(W.hiperaktif, "click-crack", 0.3, "hiperaktif: she ticks the box");
  tag(W.hiperaktif + 0.05, "tag: hiperaktif");
  add(W.terus, "stool-scrape", 0.3, "terus: she moves her chair closer");
  add(W.mengawasi, "xray-scan", 0.18, "her look runs to the boy");
  add(27.6, "knuckle-knock", 0.22, "another block, still calm");
  // pesta: the party again, the horn, the popper, the chip; the hook comes back for the loop
  top(S.pesta + 0.05, "top text: YANG SEBENARNYA");
  add(28.9, "applause-small", 0.18, "pesta: the boys run and laugh");
  add(W.senang, "squeak", 0.3, "senang: the party horn unrolls");
  add(W.heboh, "squeak", 0.3, "heboh: the party horn again");
  add(W.pestanya - 0.05, "cymbal-crash", 0.38, "pestanya: the popper bursts");
  chip(W.pestanya + 0.03, "chip: pesta, bukan gula");
  add(S.outro + 0.05, "bag-rustle", 0.2, "the lollipop comes back for the loop");
  return ev.sort((a, b) => a.t - b.t);
}
