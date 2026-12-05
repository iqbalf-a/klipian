/* B114 sounds move the set and B115 the fly beat (src/ricks3/hits.ts, act.ts): `npm test`. The envelope is 0 before a sound, peaks right after it and falls
   back; the camera's whooshes are not heard unless asked for; the ring rocks and settles; a fly beat crouches, rises faster and faster and stays up, a `back`
   flight lands again. */
import assert from "node:assert/strict";
import { CAMERA_SOUNDS, hitEnv, hitRing, type Hit } from "../src/ricks3/hits.ts";
import { makeCast } from "../src/ricks3/act.ts";
import { DRIVER } from "../src/ricks3/bengkelScene.ts";
import { heldTime, shakeCam, twosFrom } from "../src/ricks3/hyperMath.ts";
import { V } from "../src/ricks3/core.ts";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };

const H: Hit[] = [{ t: 1, name: "pan-clang", vol: 0.4 }, { t: 2, name: "whoosh", vol: 0.4 }, { t: 3, name: "thump", vol: 0.85 }];
yes(hitEnv(H, 0.99) === 0, "nothing before the first sound");
yes(hitEnv(H, 1.03) > 0.85 && hitEnv(H, 1.03) <= 1, `a full sound peaks near 1 (${hitEnv(H, 1.03).toFixed(2)})`);
yes(hitEnv(H, 1.6) < 0.2, `and falls back within a few decays (${hitEnv(H, 1.6).toFixed(2)})`);
yes(hitEnv(H, 2.03) <= hitEnv(H, 1.99), "a cut's whoosh is the camera's: not heard (no rise on it)");
yes(CAMERA_SOUNDS.has("swoop") && hitEnv(H, 2.03, { on: ["whoosh"] }) > 0.85, "unless `on` names it");
yes(hitEnv(H, 3.03, { on: ["pan-clang"] }) < 0.01, "`on` hears only the names it lists");
yes(hitEnv(H, 3.03) > 1.3 && hitEnv(H, 3.03) <= 1.5, "the turn's loud sound is the strongest, capped at 1.5");
const ring = [0.1, 0.25, 0.4, 0.55].map((dt) => hitRing(H, 1 + dt));
yes(ring[0] > 0 && ring[2] < 0 && Math.abs(hitRing(H, 1.0)) < 1e-9, `the ring swings both ways (${ring.map((r) => r.toFixed(2)).join(", ")})`);
yes(Math.abs(hitRing(H, 1.9)) < 0.25, "and settles");

// the fly beat: one person shot up at 1 s for 0.8 s, another up and back
const cast = makeCast([{ name: "a", person: DRIVER, at: [0, 0] }, { name: "b", person: DRIVER, at: [2, 0] }], { a: [{ t: 1, fly: 9, dur: 0.8 }], b: [{ t: 1, fly: 2, dur: 1, back: true }] });
const y = (who: number, t: number) => cast.actors(t)[who].y, drop = (who: number, t: number) => cast.actors(t)[who].drop;
yes(y(0, 0.5) === 0 && drop(0, 0.9) > drop(0, 0.5) + 0.05, "a crouch before the launch");
const ys = [1.1, 1.3, 1.5, 1.7].map((t) => y(0, t)), steps = ys.slice(1).map((v, i) => v - ys[i]);
yes(ys.every((v, i) => !i || v > ys[i - 1]) && steps[2] > steps[0], `rising faster and faster (${ys.map((v) => v.toFixed(2)).join(", ")})`);
yes(Math.abs(y(0, 1.8) - 9) < 1e-9 && y(0, 5) === 9, "a one-way flight stays up (gone into the sky)");
yes(Math.abs(y(1, 1.5) - 2) < 1e-9 && y(1, 2.6) === 0, "a back flight peaks halfway and is down again");
yes(drop(1, 2.2) > drop(1, 2.6) + 0.02, "and lands with a squash");
yes(cast.actors(1.4)[0].face.eyeL === "ring", "a surprised face in the air");
// B115 b anime timing and the camera hit
yes(twosFrom(1.3, 1.3) === 1.3 && twosFrom(1.33, 1.3) === 1.3 && Math.abs(twosFrom(1.37, 1.3) - (1.3 + 1 / 15)) < 1e-9, "an effect is drawn on twos from its own start (its first drawing on the hit)");
yes(heldTime(1.35, [{ t: 1.3, dur: 0.13 }]) === 1.3 && heldTime(1.45, [{ t: 1.3, dur: 0.13 }]) === 1.45, "a hit-stop holds the picture, then the clock goes on");
const cam = { pos: V(0, 0.4, 6), look: V(0, 1.2, 0) };
const jab = shakeCam(cam, [{ t: 1, amp: 0, punch: 0.12, dur: 0.5 }], 1.05), d0 = cam.pos.distanceTo(cam.look), d1 = jab.pos.distanceTo(jab.look);
yes(d1 < d0 * 0.9 && shakeCam(cam, [{ t: 1, amp: 0, punch: 0.12, dur: 0.5 }], 1.6) === cam, `a punch jabs in toward the target (${d0.toFixed(2)} -> ${d1.toFixed(2)} m) and lets go`);
yes([1.01, 1.02, 1.03, 1.05, 1.1].every((t) => shakeCam(cam, [{ t: 1, amp: 0.5, dur: 0.5 }], t).pos.y >= 0.15), "a low camera never shakes into the ground");
console.log(`hits: ${n} checks ok`);
