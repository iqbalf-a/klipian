/* The sound of "Bu Rina melarang anak-anaknya menahan bersin" (143 s), written by hand against the scenes (B13): a sound on every whip and wipe, every pill and tag, the note
   slapped on the kulkas, the magnets, the panels, the sneezes, the pressure, the ringing ears, the flag rope, the dust, the pletak, the bell, the phone, the lens, the monitor,
   the seven days and the stamp. Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60); the stock UI sounds are not used.
   B71 a: nothing in the 0.5 s before the turn (the beat "tahan" starts at 82.22 s), then the strongest sound of the video (bedug-boom, 0.9) lands on it; the pletak gets its
   own silence too (the breath, 87.9 to 89.0 s, B71 b). Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W } from "./plan.ts";

export const music = { track: "bed-march", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number) => add(t, "cloth-snap", 0.35, "a whip to the next place");
  const pill = (t: number, why: string) => add(t, "bubble-pop", 0.4, why);
  const tag = (t: number, why: string) => add(t, "blip-alert", 0.3, why);

  // hook: Yoga holds a sneeze in, his ears ring
  add(0.03, "box-thump", 0.55, "the claim lands on frame 0");
  add(0.6, "bubble-rise", 0.35, "the pressure swells in his cheeks");
  add(1.5, "bell-soft", 0.2, "his ears ring");
  add(2.6, "bubble-rise", 0.3, "the pressure swells again");
  add(3.2, "slide-whistle-up", 0.25, "the shirt opens onto the kitchen door");
  // sting and kulkas: the door, the rule, the jadwal piket, the elbow
  add(4.1, "kettle-boil", 0.18, "the rice cooker steams in the kitchen");
  add(W.rumah, "bubble-pop", 0.25, "the photo magnet wiggles");
  add(W.gang, "car-horn", 0.12, "a motorbike in the gang outside");
  add(W.gang + 0.2, "bubble-pop", 0.25, "the magnets wiggle");
  add(W.ditempel, "paw-pat", 0.6, "the note is slapped on the kulkas door");
  add(W.ditempel + 0.15, "cloth-rustle", 0.3, "the note's paper settles");
  add(W.jadwal, "blip-alert", 0.3, "the jadwal piket lights up");
  add(W.mau, "metal-clang", 0.14, "the hanging ladle knocks the rail");
  add(W.tutup, "cloth-snap", 0.3, "Bu Rina lifts her elbow");
  add(W.siku, "box-thump", 0.4, "hatchi, into the elbow");
  // yoga
  whip(15.0);
  add(S.yoga + 0.2, "cloth-rustle", 0.25, "Yoga walks in");
  add(S.yoga + 0.75, "cloth-rustle", 0.22, "Yoga walks in");
  pill(W.kelas11, "pill: Kelas 11");
  add(W.kuno, "cloth-snap", 0.3, "Yoga waves the rule away");
  add(W.kuno + 0.4, "shelf-wobble", 0.22, "Bu Rina crosses her arms");
  add(W.bu, "paw-pat", 0.3, "Yoga points at the note");
  pill(W.mitos, "bubble: Mitos!");
  add(W.bangga, "bubble-rise", 0.3, "he puffs his chest");
  add(W.tanpa, "paw-pat", 0.3, "he pinches his nose");
  add(W.suara - 0.1, "bubble-pop", 0.35, "hmpf: the silent sneeze");
  add(W.suara + 0.1, "level-up", 0.3, "sparkles: he is proud");
  // diam: the comic strip
  whip(25.63);
  add(W.kelas - 0.08, "cloth-snap", 0.35, "panel: di kelas");
  add(W.masjid - 0.08, "cloth-snap", 0.35, "panel: di masjid");
  add(W.gebetan - 0.08, "cloth-snap", 0.35, "panel: depan gebetan");
  add(W.gebetan + 0.6, "bubble-rise", 0.22, "the hearts float up");
  add(W.sama, "metal-clang", 0.14, "the lamp chain sways in the mosque");
  add(W.hidung, "paw-pat", 0.4, "three pinches at once");
  add(W.mulut, "bubble-rise", 0.35, "the cheeks puff");
  add(W.ditelan, "water-pour", 0.25, "glek: the sneeze is swallowed");
  add(W.teman, "applause-small", 0.4, "the friends are amazed");
  add(W.kagum + 0.3, "bubble-pop", 0.25, "stars over the friends");
  // tanda: the head close up
  whip(38.02);
  add(S.tanda + 0.3, "bubble-rise", 0.3, "the pressure in his head");
  add(W.aneh, "blip-alert", 0.3, "a question mark");
  add(W.aneh + 0.3, "fan-switch", 0.25, "the pressure dial switches on");
  add(W.telinga, "bell-soft", 0.45, "his ears ring");
  tag(W.telinga + 0.1, "tag: nging");
  add(W.telinga + 1.0, "bell-soft", 0.3, "the ringing again");
  add(W.mata, "water-pour", 0.25, "his eyes water");
  tag(W.berair, "tag: berair");
  add(W.leher, "spine-ripple", 0.35, "the window into his neck opens");
  pill(W.ditekan, "pill: ditekan dari dalam");
  add(W.dalam, "shelf-wobble", 0.3, "the dial's needle shakes in the red");
  add(W.dalam + 0.9, "bubble-rise", 0.25, "the pressure eases");
  // tantang: the wipe back to the kitchen, Bu Rina shaking her head, the challenge
  add(S.tantang - 0.25, "tape-stop", 0.35, "the wipe");
  add(W.geleng, "shelf-wobble", 0.35, "Bu Rina shakes her head");
  add(W.rinaBilang + 0.1, "paw-pat", 0.25, "she raises a finger");
  add(W.keluar, "cloth-snap", 0.3, "her hand sweeps out: keluar");
  add(W.menantang, "engine-rev", 0.35, "Yoga revs up the challenge");
  pill(W.seminggu, "pill: Seminggu = 7 hari");
  add(W.semua + 0.1, "paw-pat", 0.3, "he pinches again");
  add(W.semua + 0.4, "bubble-rise", 0.25, "his cheeks puff");
  // tasya
  add(W.gawat, "kitten-mew", 0.3, "the cat wakes up");
  add(W.gawat + 0.4, "cloth-rustle", 0.22, "Tasya walks in");
  add(W.tasya - 0.3, "cloth-rustle", 0.22, "Tasya walks in");
  pill(W.kelas5, "pill: Kelas 5");
  add(W.cubit2, "paw-pat", 0.35, "Tasya pinches her nose");
  add(W.cubit2 + 0.4, "bubble-rise", 0.25, "her cheeks puff");
  add(67.2, "cloth-snap", 0.22, "Yoga gives a thumbs up");
  add(W.aku, "bubble-pop", 0.3, "Tasya hops: aku juga");
  add(W.khawatir, "sad-trombone", 0.3, "Bu Rina is worried");
  // upacara: the field, the flag, the dust, the headmaster
  whip(71.7);
  add(S.upacara + 0.3, "metal-clang", 0.2, "the flag rope knocks the pole");
  add(W.upacara, "metal-clang", 0.25, "the flag goes up");
  add(W.upacara + 0.8, "metal-clang", 0.2, "the flag goes up");
  add(W.debu, "broom-sweep", 0.4, "a gust of dust");
  add(W.debu + 1.4, "broom-sweep", 0.25, "the dust sweeps on");
  add(W.gatal, "cloth-rustle", 0.3, "Yoga's nose twitches");
  tag(W.gatal + 0.05, "tag: gatal");
  add(W.kepsek, "rec-beep", 0.25, "the headmaster's microphone");
  add(W.pidato, "rec-beep", 0.2, "he starts his speech");
  // silence 81.72 to 82.22 (B71 a), then the turn: the camera punches in on Yoga
  add(S.tahan, "bedug-boom", 0.9, "the camera punches in on Yoga: the turn");
  add(W.cubit3, "paw-pat", 0.4, "he pinches his nose");
  add(W.katup, "bubble-rise", 0.35, "his mouth shuts, cheeks puff");
  add(W.tahan, "bubble-rise", 0.4, "he holds it with all his strength");
  add(W.sekuat, "shelf-wobble", 0.3, "he shakes with the strain");
  add(W.sekuat + 0.7, "bubble-rise", 0.3, "the pressure climbs");
  // the breath: nothing from 87.9 to 90.2 but the voice
  add(W.pletak, "click-crack", 0.8, "PLETAK in his neck");
  add(W.pletak + 0.02, "photo-flash", 0.5, "the x-ray flash");
  add(W.pletak + 0.3, "spine-ripple", 0.35, "the crack echoes");
  add(W.lehernya, "cloth-rustle", 0.3, "he grabs his neck");
  add(W.serak, "duck-quack", 0.2, "his voice comes out hoarse");
  pill(W.istirahat, "pill: sampai jam istirahat");
  add(W.istirahat + 0.1, "bell-soft", 0.4, "the recess bell rings");
  // hp: the UKS
  whip(95.02);
  add(S.hp + 0.4, "cloth-rustle", 0.2, "the cloth screen sways");
  add(W.mencari, "lighter-flick", 0.3, "the phone screen lights up");
  add(W.hp, "paw-pat", 0.25, "he types");
  add(W.hp + 0.4, "paw-pat", 0.22, "he types");
  add(W.hp + 0.8, "paw-pat", 0.22, "he types");
  add(W.ternyata, "blip-alert", 0.3, "the results come in");
  add(W.dokter, "bubble-pop", 0.3, "the first result is marked");
  tag(W.mencatat, "tag: kasus nyata");
  pill(W.parah - 0.5, "pill: jauh lebih parah");
  add(W.parah, "box-thump", 0.35, "Yoga's shock");
  // fakta: the lens
  whip(104.5);
  add(S.fakta + 0.05, "slide-whistle-up", 0.3, "the lens opens");
  pill(W.umur, "pill: Pria, 34 tahun");
  add(W.menahan, "bubble-rise", 0.35, "the air rushes up the throat");
  add(W.cubitPria, "paw-pat", 0.4, "the fingers pinch the nose");
  add(W.tutupMulut, "box-thump", 0.3, "the lips shut");
  add(W.tutupMulut + 0.5, "bubble-rise", 0.35, "the air piles up at the back of the throat");
  add(W.bagian, "bubble-rise", 0.3, "the pressure climbs");
  tag(W.tenggorokan, "tag: belakang tenggorokan");
  add(W.robek, "bag-rustle", 0.6, "the back of the throat tears");
  pill(W.robek + 0.03, "pill: robek");
  add(W.menelan, "water-pour", 0.3, "a swallow goes down");
  tag(W.sakit - 0.4, "tag: sakit saat menelan");
  add(W.sakit, "shelf-wobble", 0.25, "the pain zigzags");
  add(W.suaraPria, "tape-stop", 0.4, "his voice winds down");
  // rawat: the hospital room
  whip(117.25);
  for (let i = 0; i < 11; i++) add(S.rawat + 0.3 + i * 0.95, "rec-beep", 0.12, "the heart monitor");
  pill(W.tujuh, "pill: 7 hari");
  for (let i = 0; i < 7; i++) add(W.tujuh + 0.05 + i * 0.12, "paw-pat", 0.18, `day ${i + 1} ticks off`);
  add(W.selang - 0.25, "water-pour", 0.25, "the feeding tube fills");
  tag(W.selang, "tag: selang makan");
  add(W.dokternya, "cloth-snap", 0.3, "the doctors' note comes in");
  add(W.berbahaya, "box-thump", 0.6, "BERBAHAYA stamped");
  pill(W.jarang, "pill: jarang");
  pill(W.nyata, "pill: tapi nyata");
  // siku: the wipe to the field, the dust, the elbow, the sneeze; home, Tasya, the smile
  add(S.siku - 0.25, "tape-stop", 0.35, "the wipe");
  add(S.siku + 0.4, "metal-clang", 0.18, "the flag rope");
  add(W.debu2, "broom-sweep", 0.4, "a gust of dust again");
  add(W.datang, "broom-sweep", 0.25, "the dust sweeps on");
  add(W.menunduk, "cloth-rustle", 0.3, "Yoga ducks his head");
  add(W.sikunya - 0.3, "cloth-snap", 0.35, "his elbow comes up");
  add(W.bersin3, "box-thump", 0.6, "HATCHI into the elbow");
  add(W.keras, "box-thump", 0.7, "HATCHI, loud");
  add(W.keras + 0.4, "applause-small", 0.35, "the friends nod, a thumbs up");
  whip(137.1);
  add(W.tasya2, "cloth-snap", 0.3, "Tasya lifts her elbow");
  add(W.bersin4, "box-thump", 0.45, "hatchi, into her elbow");
  add(W.senyum, "level-up", 0.35, "Bu Rina smiles at the door");
  add(W.kulkas2, "bubble-pop", 0.4, "the tick stamp on the note");
  add(S.outro + 0.1, "slide-whistle-up", 0.25, "the shirt and the bust come back (the loop)");
  return ev.sort((a, b) => a.t - b.t);
}
