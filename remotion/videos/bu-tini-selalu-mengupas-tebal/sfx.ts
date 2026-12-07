/* The sound of "Bu Tini mengupas tebal" (64.56 s), written by hand against the scenes (B13): the knife catching the skin on each hook stroke, the steps, the
   basin and the bin lid, the thought clouds, the patties landing, the three mornings counted on the log drums with crickets at night, the sprouts, the bite and
   the chewing, the bitter croak, the burning tongue, the plate pushed back, the labels and the rings in the lens, the burlap wipe, the cupboard door.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60); no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the lens opens at 43.8 s), then the strongest sound of the video (ding-long, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W } from "./plan.ts";

export const music = { track: "bed-curious", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number, why: string) => add(t, "sweep-pop", 0.38, why);
  const top = (t: number, why: string) => add(t, "plip-mid", 0.24, why);
  const step = (ts: number[], why: string) => ts.forEach((t) => add(t, "tiny-step", 0.26, why));

  // hook: the potato peeled thick, the knife already cutting on frame 0
  add(0.03, "brick-click", 0.45, "the knife bites into the skin as the claim lands on frame 0");
  add(0.56, "brick-click", 0.3, "the next stroke catches the skin");
  add(W.tebal, "log-drum-lo", 0.4, "tebal: the thick ribbon curls off");
  add(1.8, "brick-click", 0.3, "another stroke");
  add(W.kehijauan, "plip-hi", 0.35, "kehijauan: the green layer shows in the ribbon");
  add(3.0, "fabric-flap", 0.25, "the skin texture opens onto the porch");
  add(3.04, "brick-click", 0.25, "Bu Tini's own stroke on the porch");
  // tantang: Dodi walks in and protests face to face
  top(S.tantang + 0.05, "top text: PEGAWAI BARU");
  step([3.9, 4.3, 4.7], "Dodi walks in from the right");
  add(W.protes, "log-drum-mid", 0.35, "protes: he stops in front of her");
  add(W.sayang, "stick-creak", 0.3, "Sayang: he points at the basin of peel");
  add(W.dimakan, "log-drum-hi", 0.3, "dimakan: his palms up");
  // buang: the basin into the bin, the peel turns into money in his head
  top(S.buang + 0.05, "top text: TIAP PAGI");
  add(W.pagi, "brick-tumble", 0.3, "he lifts the basin of peel");
  step([10.6, 11.1], "he carries it to the bin");
  add(11.65, "usb-plug", 0.3, "the bin lid flips open");
  add(W.masuk, "brick-tumble", 0.4, "masuk: the peel pours into the bin");
  add(12.8, "usb-plug", 0.25, "the lid shuts");
  add(W.dodi2, "plip-hi", 0.3, "the thought cloud pops up");
  add(W.uang, "log-drum-hi", 0.4, "uang: the peel turns into banknotes");
  whip(16.03, "whip to the prep room");
  // coba: Saturday, Bu Tini leaves, Dodi fries and peels thin
  top(S.coba + 0.05, "top text: SABTU");
  add(17.0, "fabric-flap", 0.2, "her market bag swings");
  step([17.8, 18.2, 18.6], "Bu Tini walks out");
  add(W.perkedel, "brick-clack", 0.25, "a perkedel lands on the tray");
  add(19.97, "brick-clack", 0.22, "another");
  add(20.32, "brick-clack", 0.22, "and another");
  add(20.95, "stick-creak", 0.3, "the insert on his knife");
  add(W.tipis, "plip-lo", 0.3, "tipis: a thin strip comes off, the green stays");
  add(W.tipis + 0.06, "log-drum-mid", 0.3, "label: masih hijau");
  add(W.hijaunya, "plip-hi", 0.3, "his thought cloud");
  add(W.digoreng, "log-drum-hi", 0.3, "digoreng: the patty turns golden in his head");
  // jendela: three mornings of sun on the sack, the sprouts
  top(S.jendela + 0.05, "top text: PADAHAL");
  add(27.95, "log-drum-lo", 0.35, "the first morning: the beam on the sack");
  add(28.2, "cricket", 0.22, "night");
  add(28.71, "log-drum-mid", 0.35, "the second morning");
  add(28.98, "cricket", 0.22, "night again");
  add(29.47, "log-drum-hi", 0.35, "the third morning: the top potatoes are green");
  add(W.tunasnya, "plip-hi", 0.3, "tunasnya: the sprouts pop out");
  add(30.75, "plip-mid", 0.26, "more sprouts");
  add(W.mencuat, "stick-creak", 0.3, "mencuat: they push out long");
  whip(32.57, "whip to the front table");
  // pahit: the bite, the bitter burn, the plate pushed back
  top(S.pahit + 0.05, "top text: SIANGNYA");
  step([33.3, 33.8, 34.3], "Dodi brings the plate");
  add(35.25, "brick-clack", 0.3, "the plate set down on the table");
  add(W.menggigit, "crunch", 0.6, "menggigit: the bite");
  add(37.1, "crunch", 0.35, "he chews");
  add(W.pahit, "frog-croak", 0.3, "pahit?: his face sours");
  add(W.lidahku, "brake-squeal", 0.35, "lidahku: the tongue comes out");
  add(W.kebakar, "deep-rumble", 0.45, "kebakar: the jolt and the heat lines");
  add(W.didorong, "stick-creak", 0.35, "didorong: the plate slides across the table to Dodi");
  // fakta: the lens (B71 a: silence from 43.3 s, then the strongest sound)
  add(S.fakta, "ding-long", 0.9, "the lens opens on the bitten perkedel");
  add(W.hijaunya2, "plip-lo", 0.3, "hijaunya: the green layer fills in");
  add(W.klorofil, "log-drum-mid", 0.3, "label: klorofil");
  add(W.beracun, "log-drum-hi", 0.3, "tidak beracun: the tick");
  top(W.tapi, "top text: TERNYATA");
  add(W.cahaya, "purr-hum", 0.3, "cahaya: the rays reach the skin");
  add(W.membuatnya, "plip-hi", 0.3, "green rings where the rays hit");
  add(W.memicu, "deep-rumble", 0.4, "memicu: the same hits ring red");
  add(50.45, "brick-click", 0.25, "solanine dots pop in the skin");
  add(50.75, "brick-click", 0.25, "more dots");
  add(W.solanin, "log-drum-lo", 0.35, "label: solanin");
  add(51.05, "brick-click", 0.22, "dots round the eye");
  add(W.kulit2, "stick-creak", 0.28, "kulit: the ring on the skin");
  add(W.mata, "log-drum-mid", 0.3, "mata tunas: the ring on the eye");
  add(54.4, "sweep-pop", 0.25, "the camera drops to the fried patty");
  add(W.digoreng2, "purr-hum", 0.3, "digoreng: the heat bar climbs");
  add(W.kadarnya, "log-drum-hi", 0.3, "label: kadar solanin");
  add(W.tidak2, "plip-lo", 0.28, "the solanine bar barely dips");
  // senin: the burlap wipe, the sack into the dark cupboard, Dodi peels thick
  add(S.senin, "fabric-flap", 0.45, "the burlap wipe back to the prep room");
  top(S.senin + 0.4, "top text: SENIN PAGI");
  add(W.dodi4, "brick-tumble", 0.35, "he lifts the sack");
  step([59.6, 59.95, 60.3], "he carries it to the cupboard");
  add(60.3, "stick-creak", 0.3, "the cupboard door creaks open");
  add(W.gelap, "brick-clack", 0.4, "gelap: the door shuts on the sack");
  whip(61.19, "whip back to the porch");
  add(W.mengupas2, "brick-click", 0.3, "Dodi's first stroke");
  add(W.tebal2, "log-drum-lo", 0.35, "tebal: his ribbon is thick");
  add(W.sekali, "plip-hi", 0.3, "Bu Tini nods");
  // outro: back to the hook (the loop)
  add(63.9, "fabric-flap", 0.25, "the skin texture comes back");
  add(64.3, "brick-click", 0.35, "the knife bites again");
  return ev;
}
