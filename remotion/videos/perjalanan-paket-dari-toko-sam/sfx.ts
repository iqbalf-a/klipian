/* The sound of "Bagian termahal perjalanan paketmu ada di kilometer terakhir": about one event a second, each on the frame of its picture (plan.ts, the
   voice's own word times). B60: every name is one that none of the 10 most recent videos uses (Blok Town's first video included). B71 a: no event in the 0.5 s before the turn (the cost bar
   on "biayanya"), and the first sound after it is the strongest of the video. B12: nothing in the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-study", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.bukti;
  const add = (t: number, name: SfxName, why: string, extra: Partial<SfxEvent> = {}) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol: 1, why, ...extra });
  };
  // the hook: the text lands, the parcel hops, the shop comes in
  add(0.1, "clap-hands", "the hook text lands", { vol: 0.7 });
  add(m.hop, "toy-piano", "paketmu: the parcel hops", { vol: 0.6 });
  add(m.reveal + 0.1, "fan-whirr", "the camera pulls back into the shop", { vol: 0.6 });
  // toko
  add(m.toko + 0.05, "tock", "headline: resi dipindai", { vol: 0.6 });
  add(m.tokoW, "bongo-hi", "toko", { vol: 0.5 });
  for (let k = 0; k < 3; k++) add(m.resi + k * 0.12, "keyboard-clack", "the printer feeds the label", { vol: 0.5 });
  add(m.tempel, "tape-rip", "ditempel: the label goes on", { vol: 0.8 });
  add(m.pindai, "radar-blip", "dipindai: the laser", { vol: 0.7 });
  add(m.status, "swipe", "the status card slides in", { vol: 0.6 });
  add(m.ubah, "notify-ding", "berubah: the status changes", { vol: 0.8 });
  // sortir
  add(m.sortir + 0.05, "wave-wash", "the whip to the sorting floor", { vol: 0.7 });
  add(m.pusat, "wheel-squeak", "the robots roll", { vol: 0.4 });
  add(m.empat, "glass-clink", "the pill: 40 robot", { vol: 0.7 });
  add(m.robot + 0.5, "mouse-click", "robots pass", { vol: 0.4 });
  add(m.ribu, "glass-ting", "3.000 per hour", { vol: 0.6 });
  add(m.ribu + 1.0, "mouse-click", "the camera settles on the robot", { vol: 0.4 });
  add(m.tujuan - 0.3, "sonar-ping", "the robot stops over its chute", { vol: 0.5 });
  add(m.tujuan + 0.05, "pizzicato", "jam: the parcel drops down its chute", { vol: 0.6 });
  // truk
  add(m.truk + 0.05, "swish-soft", "the whip to the road", { vol: 0.7 });
  add(m.trukW, "bongo-lo", "truk: it pulls away", { vol: 0.6 });
  add(m.trukW + 0.8, "chain-rattle", "the load rattles", { vol: 0.3 });
  add(m.banyak, "pop-soft", "the tag: ribuan paket", { vol: 0.6 });
  add(m.ongkos, "pop-soft", "the tag: sewa Rp8 juta", { vol: 0.6 });
  // murah: the truck's row of the price card counts to Rp1.500
  add(m.seribu - 0.3, "swipe", "the price card slides in", { vol: 0.5 });
  for (let k = 0; k < 4; k++) add(m.seribu - 0.2 + k * 0.22, "mouse-click", "the truck's price counts up", { vol: 0.4 });
  add(m.rupiahT + 0.2, "coin", "Rp1.500 per paket", { vol: 0.6 });
  // kurir
  add(m.kurir + 0.05, "shutter-roll", "the whip to the city hub", { vol: 0.7 });
  add(m.kota, "tock", "gudang kotamu", { vol: 0.5 });
  add(m.dibagi, "pop-wood", "dibagi: the parcel goes to pile B", { vol: 0.6 });
  add(m.kurirW, "coin-drop", "kurir: tossed into the crate", { vol: 0.6 });
  add(m.rute, "glockenspiel", "rutenya: the route draws", { vol: 0.6 });
  for (let k = 0; k < 5; k++) add(m.rute + 0.25 * k, "pencil-tap", `stop ${k + 1}`, { vol: 0.4 });
  add(m.lokasi, "sticker-peel", "lokasi: the stops in street order", { vol: 0.5 });
  // akhir: the stops; bukti: the silence, then the bar
  add(m.akhir + 0.05, "swish-soft", "the camera drops to the motorbike", { vol: 0.5 });
  add(m.berhenti, "bike-bell", "berhenti: the first stop", { vol: 0.4 });
  P.drops.forEach((d, k) => add(d.t1, k % 2 ? "bongo-hi" : "bongo-lo", `the parcel lands on doorstep ${k + 1}`, { vol: 0.5 }));
  add(turn + 0.02, "thunder-rumble", "the turn: the cost bar", { vol: 1 });
  for (let k = 0; k < 5; k++) add(m.dua - 0.2 + k * 0.22, "mouse-click", "the courier's price counts up", { vol: 0.45 });
  add(m.rupiahK + 0.2, "cash-register", "Rp2.500 per paket", { vol: 0.8 });
  add(m.kirim + 0.2, "triangle-ding", "beberapa kilometer", { vol: 0.5 });
  // pintu
  add(m.pintu + 0.1, "fan-whirr", "the last stretch", { vol: 0.5 });
  add(P.myDrop.t1, "finger-snap", "jadi: the parcel on the doorstep", { vol: 0.7 });
  add(m.sampai + 0.3, "notify-ding", "paket diterima", { vol: 0.7 });
  add(m.mahal, "magic-twinkle", "mahal: the push into the parcel", { vol: 0.5 });
  return ev;
}
