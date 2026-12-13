/* The sound of "Satu dari tiga ember air PDAM hilang sebelum sampai ke keranmu": about one event a second, each on the frame of its picture (plan.ts, the
   voice's own word times). B60: every name is one that none of the 10 most recent videos uses. B71 a: no event in the 0.5 s before the turn (the "hilang"
   beat: the main pipe cracks), and the first sound after it is the strongest of the video. B12: nothing in the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-breeze", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.hilang;
  const add = (t: number, name: SfxName, why: string, vol = 0.6) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol, why });
  };
  // the hook: the text lands, the third bucket cracks and drains, the camera pulls back to the yard and the tap
  add(0.1, "snare-hit", "the hook text lands", 0.55);
  add(m.satu, "note-flick", "satu ember: the eye goes to the third bucket", 0.4);
  add(m.hilangH, "drip", "hilang: the crack opens, the first drop", 0.7);
  add(m.hilangH + 0.15, "stream-trickle", "the bucket drains", 0.5);
  add(m.hilangH + 0.6, "wind-chime", "the pull-back to the yard", 0.35);
  add(m.keran, "metal-clang", "keranmu: the tap over the bucket", 0.3);
  // olah: the whip to the plant, the river, the dosers, the flocs, the settling, the sand
  add(m.olah + 0.02, "zip-up", "the whip to the treatment plant", 0.6);
  add(m.sungai, "water-pour", "the river water comes in at the intake", 0.45);
  add(m.keruh, "bubble-rise", "the label: air sungai keruh", 0.5);
  add(m.klor - 0.5, "thread-pull", "the pan to the first basin", 0.4);
  add(m.klor, "plop", "klor: the doser drips", 0.6);
  add(m.klor + 0.6, "drip", "a drop of chlorine", 0.35);
  add(m.bahan - 0.1, "thread-pull", "the pan to the mixing channel", 0.35);
  add(m.bahan, "ladle-tap", "the label: penggumpal", 0.5);
  add(m.gumpal, "bubble-pop", "menggumpal: the specks join", 0.55);
  add(m.gumpal + 0.3, "bubble-pop", "more flocs join", 0.4);
  add(m.endap - 0.3, "tiptoe-plucks", "the pan to the settling basin", 0.4);
  add(m.endap, "note-run-down", "mengendap: the flocs sink", 0.55);
  add(m.kolam, "sack-thud", "the sludge settles on the floor", 0.4);
  add(m.sisanya, "brick-click-lo", "the pan to the sand filter", 0.4);
  add(m.saring, "maracas", "disaring: water through the sand", 0.45);
  // pipa: the reservoir fills, the whip to the street, the pipe, your house, the wide street (the breath before the turn)
  add(m.pipa, "clay-pot-tap", "the pan to the reservoir", 0.4);
  add(m.res, "stream-trickle", "the reservoir fills", 0.45);
  add(m.lalu + 0.02, "zip-up", "the whip to the street", 0.6);
  add(m.pipaW, "kentongan-knock", "the label: pipa di bawah jalan", 0.45);
  add(m.bawah + 0.1, "bamboo-clack", "the pull-out over the road", 0.35);
  add(m.rumahmu, "elevator-ding", "the label: rumahmu", 0.45);
  add(m.perjalanan + 0.1, "tape-stop", "the wide street: everything holds", 0.35);
  add(m.hilangP - 0.1, "suspense-sting", "airnya hilang", 0.5);
  // hilang (the turn): the crack bursts, the spray, the meters, the connections
  add(turn + 0.05, "dramatic-boom", "the main pipe cracks open (the turn, the strongest sound)", 1.0);
  add(turn + 0.3, "water-pour", "the water sprays into the soil", 0.5);
  add(m.bocor, "click-crack", "the label: pipa retak", 0.5);
  add(m.lagi, "squeak", "the pan to the first meter", 0.35);
  add(m.tercatat, "error-buzz", "tidak tercatat", 0.35);
  add(m.meteran, "power-down", "the meter's needle stands still", 0.45);
  add(m.tanpa, "toggle-on", "the label: tanpa meteran", 0.45);
  add(m.liarW - 0.1, "alarm-ring", "the label: sambungan liar", 0.35);
  // angka: the card, the year, the count up, the dashes thin out; the clear water lost, never paid for
  add(m.tahun, "box-thump", "the number card comes in", 0.5);
  add(m.tahun + 0.6, "brick-clack-hi", "2023", 0.45);
  add(m.rata, "coin-jar-shake", "the number counts up", 0.4);
  add(m.persen, "gong-wobble", "33,9 persen: the third bucket empties", 0.55);
  add(m.jernih - 0.5, "wind-chime", "the push back onto the crack", 0.35);
  add(m.jernih, "chime-bright", "the label: air sudah jernih", 0.45);
  add(m.dibayar, "coin-8bit", "the label: tak pernah dibayar", 0.45);
  // tips: up to the pavement, the puddle, the report; the whip home and the push into the buckets
  add(m.tips, "bamboo-clack", "the pan up to the pavement", 0.35);
  add(m.pipaT, "bubble-rise", "the water seeps up", 0.45);
  add(m.bocorT, "plop", "the puddle grows", 0.5);
  add(m.lapor, "screen-tap", "the pill: lapor ke PDAM", 0.55);
  add(m.karena + 0.02, "zip-up", "the whip home to the yard", 0.55);
  add(m.karena + 0.9, "drip", "the push into the three buckets", 0.35);
  return ev.sort((a, b) => a.t - b.t);
}
