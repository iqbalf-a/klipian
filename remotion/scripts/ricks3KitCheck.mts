// Self-check of the ricks3 kit (node scripts/ricks3KitCheck.mts): walks end where they say, feet do not slide, a too-fast walk throws, captions group in 1-3 words, shots cut.
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import { drawBody, shoeProfile, traceLeg, type Pose } from "../src/ricks3/draw.ts";
import { captionGroups, captionAt } from "../src/ricks3/captionLogic.ts";
import { camAt, cardStretch, dolly, frame, mod, orbit, personView, tiltTo, V } from "../src/ricks3/core.ts";
import { KID } from "../src/ricks3/bengkelScene.ts";
import { ARM, armTo, blendArm, BUILD_BW, FACE, idle, legFront, MOODS } from "../src/ricks3/rig.ts";
import { fbm, kindOf } from "../src/ricks3/proctex.ts";
import { blobGeometry, extrudeGeometry } from "../src/ricks3/shapegeo.ts";
import { bar, block, craft, round } from "../src/ricks3/craftgeo.ts";
const m = { name: "a", person: KID, at: [3, 1] as [number, number] };
const c = makeCast([m], { a: [{ t: 1, walk: [0.5, 1], dur: 3 }] });
assert.deepEqual(c.place("a", 0), [3, 1]); assert.deepEqual(c.place("a", 5).map((v) => +v.toFixed(6)), [0.5, 1]);
const x = (t: number) => c.place("a", t)[0]; assert.ok(x(2) < 3 && x(2) > 0.5 && x(1.5) > x(2.5));   // moves monotonically towards the target
// planted feet: with W = 0.44 the stance foot stays put in the world (root + foot offset constant) during the stance half of every cycle
const w = makeCast([{ name: "k", person: KID, at: [3, 1], W: 0.44 }], { k: [{ t: 0, walk: [0.4, 1], dur: 3 }] });
const foot = (t: number) => { const a = w.actors(t)[0], l = a.pose.leg!, st = l[0][3] >= l[1][3] ? l[0] : l[1]; return { x: a.x + st[2] * 0.44, id: st === l[0] ? 0 : 1 }; };
let worst = 0; for (let t = 0.3; t < 2.7; t += 1 / 30) { const p = foot(t), q = foot(t + 1 / 30); if (p.id === q.id) worst = Math.max(worst, Math.abs(q.x - p.x)); }
assert.ok(worst < 0.012, `a planted foot slides ${worst.toFixed(3)} m in one frame`);
assert.throws(() => makeCast([m], { a: [{ t: 0, walk: [-3, 1], dur: 2 }] }), /B64/);
// B101: a straight thigh and shin with a single, short rounded joint.
{
  for (const side of [-1, 1]) for (const bend of [0, 1]) {
    const path: number[][] = [];
    const record = (...args: number[]) => { path.push(args); };
    const pen = { moveTo: record, lineTo: record, quadraticCurveTo: record };
    traceLeg(pen, 0, 0, side * 30, 40, 0, 80, 100, bend);
    assert.deepEqual(path.map(p => p.length), [2, 2, 4, 2]);
    const [, [tx, ty], [kx, ky, sx, sy]] = path;
    assert.deepEqual([kx, ky], [side * 30, 40]);
    assert.deepEqual(path[3], [0, 80]);
    // Both straight portions cover at least 70% of their segment.
    assert.ok(ty >= 28 && ty < 40 && sy > 40 && sy <= 52);
    assert.ok(Math.abs(tx * 40 - ty * kx) < 1e-6);
    assert.ok(Math.abs(sx * 40 - (80 - sy) * kx) < 1e-6);
    path.length = 0;
    traceLeg(pen, 0, 0, 0, 0, 0, 50, 100, bend);
    assert.deepEqual(path, [[0, 0], [0, 50]]);
  }
}
// B211: a run has flight between alternating contacts. A planted shoe
// stays in world space even during acceleration and the final brake.
{
  const runner = { ...m, W: 0.5, at: [0, 0] as [number, number], lively: true, loose: true };
  // Each arm reads its prop just before drawing the hand. Trace both around the shirt fill.
  const layers = (pose: Pose) => {
    const order: string[] = [];
    const pen = new Proxy({
      set fillStyle(value: unknown) { if (value === KID.shirt) order.push("shirt"); },
      createRadialGradient: () => ({ addColorStop() {} }),
    }, { get: (o, k) => Reflect.get(o, k) ?? (() => {}) }) as unknown as CanvasRenderingContext2D;
    drawBody(pen, 0, 0, 100, KID, {
      ...pose,
      get propL() { order.push("left"); return pose.propL; },
      get prop() { order.push("right"); return pose.prop; },
    }, { x: 0, y: -1 });
    return order;
  };
  for (const [dx, dz] of [[4, 0], [-4, 0], [0, 4], [2.4, 3.2]]) {
    const cast = makeCast([runner], { a: [{ t: 0, run: [dx, dz], dur: 2 }] });
    let flights = 0, airborne = false, prev = [NaN, NaN], last = -1;
    for (let i = 0; i <= 120; i++) {
      const a = cast.actors(i / 60)[0], legs = a.pose.leg!;
      if (dx && i > 0 && i < 120) {
        const order = dx < 0 ? ["right", "shirt", "left"] : ["left", "shirt", "right"];
        assert.deepEqual(layers(a.pose), order, `arm depth at frame ${i}, dx=${dx}`);
        const reverse = { pos: V(a.x, 2, a.z - 5), look: V(a.x, 1, a.z) };
        assert.deepEqual(layers(cast.actors(i / 60, reverse)[0].pose), order.reverse());
      }
      const feet = legs.map(l => a.y + (1.2 - a.drop - l[3]) * a.W);
      if (Math.abs(dx) === 4 && a.y > 0.015) {
        const leftAhead = legs[0][2] - legs[1][2];
        const rightHandAhead = a.pose.rArm[2] + a.pose.lArm[2];
        assert.ok(leftAhead * rightHandAhead > 0, "wrong arm leads during flight");
      }
      assert.ok(feet.every(y => y >= -1e-7), "running foot below ground");
      const flying = feet.every(y => y > 1e-7);
      if (flying && !airborne) flights++;
      airborne = flying;
      const planted = feet.findIndex(y => y < 1e-7);
      if (planted !== -1 && feet[1 - planted] > 1e-7 && planted !== last) {
        assert.equal(planted, (last + 1) % 2);
        last = planted;
      }
      prev = legs.map((l, k) => {
        if (feet[k] > 1e-7) return NaN;
        const x = a.x + l[2] * a.W;
        if (Number.isFinite(prev[k])) assert.ok(Math.abs(x - prev[k]) < 1e-6, "running foot slides");
        return x;
      });
      if (i === 0 || i === 120) assert.ok(feet.every(y => Math.abs(y) < 1e-7));
      if (i > 15 && i < 105) assert.ok(Math.abs(a.pose.footTurn! - dx / 4) < 1e-6);
    }
    assert.equal(flights, 6);
    assert.deepEqual(cast.place("a", 2), [dx, dz]);
  }
  const mixed = makeCast([runner], { a: [
    { t: 0, run: [2.6, 0], dur: 1, prop: { hand: "l", kind: "wrench" } },
    { t: 1, walk: [3.6, 0], dur: 1 },
  ] });
  assert.equal(mixed.actors(0.5)[0].pose.propL, "wrench");
  assert.equal(mixed.actors(1)[0].pose.propL, undefined);
  assert.equal(mixed.actors(1)[0].pose.run, undefined);
  assert.deepEqual(mixed.place("a", 2), [3.6, 0]);
  assert.throws(() => makeCast([runner], { a: [{ t: 0, run: [2.61, 0], dur: 1 }] }), /B64/);
  assert.throws(() => makeCast([runner], { a: [{ t: 0, run: [2, 0], dur: 1 }] },
    [{ id: "post", x: [0.9, 1.1], z: [-0.1, 0.1] }]), /B107/);
}
// B128: the shoes track the ground through a camera orbit. A glance leaves both feet planted.
{
  const person = { ...m, at: [0, 0] as [number, number], lively: true, loose: true };
  const standing = makeCast([person], { a: [{ t: -2, attend: [0, 1, 4] }, { t: 0, glance: [4, 1, 0], dur: 1 }] });
  for (const degrees of [-90, -45, -1, 0, 1, 45, 90]) {
    const r = degrees * Math.PI / 180;
    const cam = { pos: V(5 * Math.sin(r), 1, 5 * Math.cos(r)), look: V(0, 1, 0) };
    const pose = standing.actors(0.6, cam)[0].pose;
    assert.ok(Math.abs(pose.footTurn! + Math.sin(r)) < 1e-6, `foot heading at ${degrees} degrees`);
    assert.deepEqual(pose.leg!.map(l => l[2]), standing.actors(-0.1, cam)[0].pose.leg!.map(l => l[2]));
  }
  const front = shoeProfile(0), quarter = shoeProfile(0.5), side = shoeProfile(1);
  assert.equal(front.toe, 0);
  assert.ok(quarter.toe > 0 && quarter.toe < side.toe && front.depth > quarter.depth && quarter.depth > side.depth);
  assert.equal(shoeProfile(-0.5).toe, -quarter.toe);
  const towards = makeCast([person], { a: [{ t: 0, walk: [0, 2], dur: 2 }] });
  for (let i = 15; i < 105; i++) {
    const pose = towards.actors(i / 60)[0].pose;
    assert.equal(pose.footTurn, 0);
    assert.deepEqual(pose.leg!.map(l => l[2]), [-0.16, 0.16]);
    const [left, right] = pose.leg!;
    if (Math.abs(left[3] - right[3]) > 0.18)
      assert.ok((right[3] - left[3]) * pose.hip! > 0, "weight should move towards the planted foot");
  }
  for (const dir of [-1, 1]) {
    const across = makeCast([person], { a: [{ t: 0, walk: [2 * dir, 0], dur: 2 }] });
    let low = Infinity, high = -Infinity;
    for (let i = 15; i < 105; i++) {
      const pose = across.actors(i / 60)[0].pose;
      assert.equal(pose.footTurn, dir);
      // The renderer mirrors the left arm's shoulder-local x.
      assert.ok(Math.abs(pose.lArm![2] - pose.rArm![2]) < 1e-6);
      const leftStep = pose.leg![0][2] + 0.16;
      if (Math.abs(leftStep) > 0.25)
        assert.ok((pose.rArm![2] - 0.09) * leftStep > 0, "right hand should advance with the left foot");
      low = Math.min(low, pose.lArm![2]); high = Math.max(high, pose.lArm![2]);
    }
    assert.ok(high - low > 0.4);
  }
}
// B107: a walk through a solid or through another person throws; a walk around it does not
const bench = [{ id: "bench", x: [1, 2] as [number, number], z: [0.8, 1.2] as [number, number] }];
assert.throws(() => makeCast([m], { a: [{ t: 0, walk: [0, 1], dur: 3 }] }, bench), /B107: a walks through bench/);
assert.doesNotThrow(() => makeCast([m], { a: [{ t: 0, walk: [3, 2], dur: 1.5 }, { t: 1.5, walk: [0, 2], dur: 3 }] }, bench));
assert.throws(() => makeCast([m, { name: "b", person: KID, at: [1.5, 1] }], { a: [{ t: 0, walk: [0, 1], dur: 3 }] }, []), /B107: a and b overlap/);
assert.doesNotThrow(() => makeCast([m], { a: [{ t: 0, walk: [0, 1], dur: 3 }] }));   // no solids given: a video made before B107, not checked
// B128: a person's turn is their direction on the ground as THIS camera sees it: looking at b is a three-quarter right from the front, a three-quarter left from behind, near front-on from b's side
{ const tc = makeCast([{ name: "a", person: KID, at: [0, 0] }, { name: "b", person: KID, at: [2, 0] }], { a: [{ t: 0, attend: "b" }] }), turn = (pos: ReturnType<typeof V>) => tc.actors(2, { pos, look: V(0, 1, 0) })[0].face.turn!;
  const f = turn(V(0, 1.5, 5)), b = turn(V(0, 1.5, -5)), s = turn(V(5, 1.5, 0.3)); assert.ok(f > 0.4 && b < -0.4 && Math.abs(s) < 0.45, `B128: turn from the front ${f}, behind ${b}, b's side ${s}`);
  const wk = makeCast([{ name: "a", person: KID, at: [0, 0] }], { a: [{ t: 0, walk: [0, -3], dur: 4 }] }), wt = (x: number) => wk.actors(2, { pos: V(x, 1.5, 4), look: V(0, 1, -2) })[0].face.turn!;
  for (let x = -0.4; x <= 0.4; x += 0.1) assert.ok(Math.abs(wt(x) - wt(x + 0.1)) < 0.4, `B128: a walk away flips at camera x ${x.toFixed(1)}: ${wt(x)} -> ${wt(x + 0.1)}`); }
const g = captionGroups([{ w: "Ani", a: 0, b: 0.3 }, { w: "lari", a: 0.3, b: 0.6 }, { w: "ke", a: 0.6, b: 0.8 }, { w: "pasar.", a: 0.8, b: 1.2 }, { w: "Lalu", a: 1.9, b: 2.1 }]);
assert.deepEqual(g.map((x) => x.text), ["Ani", "lari", "ke", "pasar", "Lalu"]); assert.equal(captionAt(g, 0.1), "Ani"); assert.equal(captionAt(g, 0.3), "lari"); assert.equal(captionAt(g, 1.0), "pasar"); assert.equal(captionAt(g, 1.6), "", "a sentence end clears 0.25 s after the word");
const cam = (x: number) => ({ pos: V(x, 1, 5), look: V(x, 1, 0) });
const shots = [{ from: 0, a: cam(0), b: cam(1) }, { from: 2, a: cam(5) }];
assert.equal(camAt(shots, 1.999, 4).pos.x > 0.9, true); assert.equal(camAt(shots, 2, 4).pos.x, 5);   // a cut, no blend
// B189: a glide leaves from the last shot's end, arrives at `a`, then settles to `b`, and never jumps
{ const gl = [{ from: 0, a: cam(0), b: cam(1) }, { from: 2, glide: 0.5, a: cam(4), b: cam(4.2) }], x = (t: number) => camAt(gl, t, 4).pos.x;
  assert.equal(x(2), 1); assert.ok(Math.abs(x(2.5) - 4) < 1e-9); assert.ok(Math.abs(x(4) - 4.2) < 1e-9);
  for (let t = 1.9; t < 3.9; t += 1 / 30) assert.ok(Math.abs(x(t + 1 / 30) - x(t)) < 0.35, `B189: the glide jumps at ${t.toFixed(2)} s`); }
// B86 frame(): a 1.7 m person at "close" has its head (0.5 m) 30-47 % of the frame width, "top" looks 80+ degrees down, "low" looks up, orbit keeps the distance
const dist = (c: { pos: any; look: any }) => c.pos.distanceTo(c.look), pitch = (c: { pos: any; look: any }) => (Math.atan2(c.pos.y - c.look.y, Math.hypot(c.pos.x - c.look.x, c.pos.z - c.look.z)) * 180) / Math.PI;
const hw = (c: { pos: any; look: any }) => 0.5 / (0.409 * dist(c));
const P = { pos: V(0, 0, 0), h: 1.7 }, cl = frame(P, "close", "eye"), md = frame(P, "medium", "eye");
assert.ok(hw(cl) >= 0.30 && hw(cl) <= 0.47, `close head ${hw(cl)}`); assert.ok(hw(md) >= 0.20 && hw(md) <= 0.33, `medium head ${hw(md)}`);
assert.ok(pitch(frame({ pos: V(0, 0.8, 0), h: 0.3 }, "insert", "top")) >= 80); assert.ok(pitch(frame(P, "medium", "low")) < -5);
assert.ok(frame(P, "aerial", "high").pos.y >= 4); assert.ok(1.7 / (0.728 * dist(frame(P, "wide", "eye"))) >= 0.15 && 1.7 / (0.728 * dist(frame(P, "wide", "eye"))) <= 0.35);
assert.ok(Math.abs(dist(orbit(md, 30)) - dist(md)) < 1e-9); assert.ok(dolly(md, 0.5).pos.distanceTo(md.look) < dist(md)); assert.equal(tiltTo(md, V(1, 1, 1)).look.x, 1); assert.ok(frame(P, "medium", "low").pos.y >= 0.12);
// a blended arm keeps its bone lengths (a lerp of the four numbers shrank it mid-move) and the idle people still blink after 19 s (they froze before)
const ra = armTo(0.14, 0.98), rb = armTo(0.66, 0.2, true);
for (let k = 0; k <= 10; k++) { const a = blendArm(ra, rb, k / 10), up = Math.hypot(a[0], a[1]), lo = Math.hypot(a[2] - a[0], a[3] - a[1]); assert.ok(Math.abs(up - ARM[0]) < 1e-6 && Math.abs(lo - ARM[1]) < 1e-6, `bone lengths at ${k / 10}: ${up.toFixed(3)} ${lo.toFixed(3)}`); }
let blinks = 0; for (let f = 40 * 30; f < 60 * 30; f++) if (idle(f / 30, 3).blink) blinks++; assert.ok(blinks >= 8, `idle blinks after 40 s: ${blinks} frames`);
console.log("ricks3 kit check: ok");
// B101: a front leg never bows out: crouched (hips at 0.8 of the leg) or straight, the knee stays within 0.04 W of the hip-foot line
for (const fy of [1.2, 0.95, 0.8]) for (const s of [-1, 1]) { const [kx, , fx] = legFront(s, s * 0.2, fy); assert.ok(Math.abs(kx - (s * 0.16 + fx) / 2) <= 0.04, `bow legs: knee ${kx} at hip height ${fy}`); }
// B102: a hand on a prop lands where the camera sees the prop: a grip anywhere on one camera ray gives the same arm
{ const cam = { pos: V(2, 2, 4), look: V(0, 1, 0) }, l = Math.hypot(2, 4), K: [number, number, number] = [0.2 * 4 / l, 1.0, -0.2 * 2 / l], T: [number, number, number] = [2 + 0.6 * (K[0] - 2), 2 + 0.6 * (K[1] - 2), 4 + 0.6 * (K[2] - 4)];
  const arm = (g: [number, number, number]) => makeCast([{ name: "k", person: KID, at: [0, 0], W: 0.44 }], { k: [{ t: 0, dur: 5, operate: { grip: () => g, lean: () => 0, height: () => 1.03 } }] }).actors(2, cam)[0];
  const a = arm(K), b = arm(T); assert.ok(a.pose.rArm.every((v, i) => Math.abs(v - b.pose.rArm[i]) < 1e-6), `B102: the arm differs along one camera ray`); assert.ok(b.near, "B102: an operating actor reports the prop it holds"); }
// B104: a card seen from above is stretched by 1 / cos of the view angle (not squashed), at most 2; at eye level it is not stretched
{
  const W = 0.5;
  const grip = (s: number) => (t: number): [number, number, number] =>
    [s * 0.15 * Math.cos(t * 0.3), 0.8 + s * 0.15 * Math.sin(t * 0.3), 0.22];
  const cast = makeCast([{ ...m, W, at: [0, 0], lively: true, loose: true }], { a: [
    { t: -1, dur: 9, operate: { grip: grip(1), gripL: grip(-1), height: () => 1, lean: () => 5 } },
  ] });
  let previous: number[] | undefined, height = 1;
  for (let i = 0; i <= 180; i++) {
    const t = i / 60, rad = t * 0.23;
    const cam = { pos: V(0, 1.1 + 5 * Math.sin(rad), 5 * Math.cos(rad)), look: V(0, 0.8, 0) };
    const { pose, drop } = cast.actors(t, cam)[0], view = personView(cam, 0, 0, 0, W, drop);
    assert.ok(view.height <= height && view.height >= 0.78);
    if (i === 0) assert.equal(view.height, 1);
    height = view.height;
    const worldY = (down: number) => W * (-drop + view.stretch * (2.54 - pose.view!.offset - down * pose.view!.height));
    assert.ok(Math.abs(worldY(2.54 - drop)) < 1e-6, "sole left the ground");
    const lean = pose.lean! * Math.PI / 180, elbows: number[] = [];
    for (const s of [-1, 1]) {
      const arm = s < 0 ? pose.lArm : pose.rArm;
      elbows.push(arm[0], arm[1]);
      const u = s * (0.4 * BUILD_BW[KID.build] + arm[2]) * (1 + 0.012 * pose.breath!);
      const v = (arm[3] - 0.71) * (1 + 0.03 * pose.breath!);
      const hx = W * (pose.hip! + u * Math.cos(lean) - v * Math.sin(lean));
      const hy = worldY(1.27 + u * Math.sin(lean) + v * Math.cos(lean));
      const [x, y, z] = grip(s)(t), q = cam.pos.z / (cam.pos.z - z);
      assert.ok(Math.hypot(hx - q * x, hy - (cam.pos.y + q * (y - cam.pos.y))) < 1e-5, "hand left the grip");
    }
    if (previous) assert.ok(elbows.every((v, k) => Math.abs(v - previous![k]) < 0.05), "elbow flipped");
    previous = elbows;
  }
  assert.ok(height < 0.88);
}
{ const at = (y: number, d: number) => cardStretch({ pos: V(d, y, 0), look: V(0, 1, 0) }, 0, 0, 0, 0.5); assert.ok(Math.abs(at(0.75, 3) - 1) < 1e-9); assert.ok(Math.abs(at(3.75, 3) - Math.SQRT2) < 1e-9); assert.equal(at(20, 1), 2); }
// B105: materials are made in code: old ids are aliases, an unknown kind is refused, the noise repeats without a seam
assert.equal(kindOf("kitchen_wood"), "wood"); assert.equal(kindOf("tiles"), "tiles"); assert.throws(() => kindOf("marble_01"), /unknown material/);
for (const v of [0.1, 0.5, 0.9]) assert.ok(Math.abs(fbm(0, v, 4, 6, 3) - fbm(1, v, 4, 6, 3)) < 1e-9 && Math.abs(fbm(v, 0, 4, 6, 3) - fbm(v, 1, 4, 6, 3)) < 1e-9, "B105: a texture seam");
// B105 e: an extruded silhouette keeps its outline and thickness; a blob fills its size, stays lumpy within bounds and is the same every time (seeded)
{ const e = extrudeGeometry([[0, 0], [0.2, 0], [0.2, 0.05], [0, 0.05]], 0.02, 0.003); e.computeBoundingBox(); const b = e.boundingBox!;
  assert.ok(Math.abs(b.max.z - b.min.z - 0.02) < 1e-6 && Math.abs(b.max.z + b.min.z) < 1e-6 && Math.abs(b.max.x - b.min.x - 0.206) < 1e-6, "B105: extrude size");
  const g = blobGeometry([0.1, 0.08, 0.1], 0.2, 3); g.computeBoundingBox(); const s = g.boundingBox!.getSize(new (g.boundingBox!.min.constructor as any)());
  assert.ok(s.x > 0.07 && s.x < 0.13 && s.y > 0.05 && s.y < 0.11, `B105: blob size ${s.x} ${s.y}`);
  assert.deepEqual(Array.from(blobGeometry([1, 1, 1], 0.2, 3).attributes.position.array.slice(0, 30)), Array.from(blobGeometry([1, 1, 1], 0.2, 3).attributes.position.array.slice(0, 30))); }
// the reacting faces: the look and tilt reach the actor, they mirror with the side the person faces, the brows hold in a talk, they ease in and out; the older faces still change in one frame
{ const near = (x: any) => JSON.parse(JSON.stringify(x), (_, v) => (typeof v === "number" ? +v.toFixed(6) : v)), act = (face: any, to: number, extra: any[] = []) => makeCast([{ name: "a", person: KID, at: [0, 0] }], { a: [{ t: 0, attend: [3 * to, 0.62, 2] }, { t: 2, face, dur: 1 }, ...extra] }), f = (c: ReturnType<typeof act>, t: number) => c.actors(t)[0].face;
  for (const n of MOODS) { const m = FACE[n](), c = act(n, 1), plain = f(act("neutral", 1), 2.5), r = f(c, 2.5), l = f(act(n, -1), 2.5);
    assert.ok(Math.abs(r.look.x - plain.look.x - m.look.x) < 1e-9 && Math.abs(r.look.y - plain.look.y - m.look.y) < 1e-9 && Math.abs(r.tilt! - plain.tilt! - (m.tilt ?? 0)) < 1e-9, `${n}: look or tilt lost`);
    assert.deepEqual(near([l.browL, l.browR, l.lidL, l.lidR, l.eyeL]), near([r.browR, r.browL, r.lidR, r.lidL, r.eyeR]), `${n}: not mirrored to the left`);
    const tk = f(act(n, 1, [{ t: 2.2, talk: [[2.3, 2.8, "ban"]] }]), 2.6); assert.deepEqual([tk.browL, tk.browR], [m.browL, m.browR], `${n}: a talk takes its brows`); assert.equal(tk.mouth.shape, "talk");
    for (const e of [2, 3]) for (let t = e - 0.1; t < e + 0.2; t += 1 / 30) { const d = Math.abs(f(c, t + 1 / 30).browR.angle - f(c, t).browR.angle); assert.ok(d <= Math.abs(m.browR.angle) * 0.3 + 1e-6, `${n}: the brow jumps ${d.toFixed(1)} degrees in a frame at ${t.toFixed(2)}`); } }
  const s = act("surprise", 1); assert.equal(f(s, 1.999).browL.angle, 0); assert.equal(f(s, 2).browL.angle, -10); }
// B184: a crafted thing is finite, near its size, the same every time, and two equal pieces come out different
{ const P = { geo: block(0.3, 0.15, 0.2), color: "#a8977a", kind: "stone" as const }, one = (seed: number) => Array.from(craft([P], seed).attributes.position.array), a = one(1); assert.ok(a.length > 300 && a.every(Number.isFinite), "B184: a vertex is not a number");
  assert.deepEqual(a, one(1)); assert.notDeepEqual(a, one(2)); const g = craft([P]); g.computeBoundingBox(); const w = g.boundingBox!.max.x - g.boundingBox!.min.x; assert.ok(w > 0.26 && w < 0.34, `B184: a 0.3 m block is ${w.toFixed(3)} m`);
  assert.ok([...g.attributes.normal.array, ...g.attributes.color.array].every(Number.isFinite), "B184: a normal or colour is not a number"); }
// B187, B188: every kind of piece is finite, a bar runs from a to b, a tower with little wear keeps its size
{ for (const kind of ["stone", "wood", "bark", "metal", "leaf", "clay", "plaster", "paint"] as const) { const g = craft([{ geo: round(0.2, 0.3, 1), color: "#888888", kind }, bar([0, 0, 0], [0, -2, 0], 0.1, "#888888", kind), bar([0, 0, 0], [-1, 0, 0], 0.1, "#888888", kind)]);
    for (const k of ["position", "normal", "color", "aP"]) assert.ok(Array.from(g.attributes[k].array).every(Number.isFinite), `B188: ${kind}: a ${k} is not a number`); }
  const size = (g: ReturnType<typeof craft>) => { g.computeBoundingBox(); const b = g.boundingBox!; return [b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z]; };
  const b = size(craft([bar([1, 0, 2], [1, 3, 5], 0.1, "#888888")])); [0.95, 1.05, 0, 3, 2, 5].forEach((v, i) => assert.ok(Math.abs(b[i] - v) < 0.09, `B188: a bar misses its ends (${b.map((x) => x.toFixed(2))})`));
  const t = size(craft([{ geo: block(8, 30, 8, 0.1), color: "#888888", kind: "paint", wear: 0.02 }])); [-4, 4, -15, 15, -4, 4].forEach((v, i) => assert.ok(Math.abs(t[i] - v) < 0.1, `B188: a tower is dented (${t.map((x) => x.toFixed(2))})`)); }
// B191: time runs through 0: a remainder has no jump there, the camera before 0 is the first shot's start
{ assert.ok(Math.abs(mod(-0.25, 1) - 0.75) < 1e-9 && mod(2.5, 1) === 0.5, "B191: mod");
  const a = { pos: V(0, 1, 5), look: V(0, 1, 0), fov: 30 } as any, shots = [{ from: 0, a, b: dolly(a, 0.1) }, { from: 3, a: orbit(a, 40) }] as any[]; assert.deepEqual(camAt(shots, -2, 5), camAt(shots, 0, 5), "B191: the camera before 0"); }
// B211: a loose person: the lean, the hips and the feet never jump (a face, a face cutting into another, the first step of a walk), the hand stays on its grip, and without `loose` nothing of it is there
{ const faces = [...MOODS, "surprise", "panic", "laugh"] as const, act = (loose: boolean, list: any[]) => makeCast([{ name: "a", person: KID, at: [0, 0], lively: true, loose }], { a: [{ t: 0, attend: [2, 0.62, 2] }, ...list] });
  const calm = (what: string, list: any[]) => { const c = act(true, list); let was = c.actors(1.9)[0].pose; for (let f = 58; f < 130; f++) { const p = c.actors(f / 30)[0].pose; assert.ok([p.lean!, p.hip!, p.follow!, ...p.headAt!, ...p.leg!.flat()].every(Number.isFinite), `B211: ${what}: not a number`);
    assert.ok(Math.abs(p.lean!) <= 26.01 && Math.abs(p.lean! - was.lean!) < 14, `B211: ${what}: the lean goes from ${was.lean!.toFixed(1)} to ${p.lean!.toFixed(1)} at frame ${f}`); assert.ok(Math.abs(p.hip! - was.hip!) < 0.17, `B211: ${what}: the hips jump`); was = p; } };
  for (const n of faces) for (const k of faces) calm(`${n} to ${k}`, [{ t: 2, face: n, dur: 0.4 }, { t: 2.4, face: k, dur: 0.8 }]);
  for (const x of [2, -2]) calm(`a walk to ${x}`, [{ t: 2.5, walk: [x, 0], dur: 2 }]);
  const job = { t: -5, dur: 20, operate: { grip: () => [0.3, 0.7, 0.2], lean: () => 5, height: () => 1 } }, hand = (loose: boolean, t: number) => { const { hip = 0, lean = 0, breath = 0, rArm } = act(loose, [job, { t: 2, face: "laugh", dur: 2 }]).actors(t)[0].pose, r = (lean * Math.PI) / 180, bw = 0.4 * BUILD_BW[KID.build], x = (bw + rArm[2]) * (1 + 0.012 * breath), y = (-0.71 + rArm[3]) * (1 + 0.03 * breath); return [hip + x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
  for (const t of [1, 2.2, 2.6, 3.4]) { const [a, b] = [hand(true, t), hand(true, t + 0.3)]; assert.ok(Math.abs(a[0] - b[0]) < 0.03, `B211: the hand leaves its grip (${a[0].toFixed(2)}, ${b[0].toFixed(2)})`); }
  assert.equal(act(false, []).actors(3)[0].pose.hip, undefined); }
// B185: a lively person acts every face with the arms, mirrored for the other side; nothing is NaN or jumps, also when a face cuts into an unfinished one; without `lively` the arms do not react
{ const faces = [...MOODS, "surprise", "panic", "laugh"] as const, act = (lively: boolean, to: number, list: any[]) => makeCast([{ name: "a", person: KID, at: [0, 0], lively }], { a: [{ t: 0, attend: [3 * to, 0.62, 2] }, ...list] });
  const pose = (c: ReturnType<typeof act>, t: number) => c.actors(t)[0].pose, gap = (p: number[], q: number[], i: number) => Math.hypot(p[i] - q[i], p[i + 1] - q[i + 1]);
  for (const n of faces) { const list = [{ t: 2, face: n, dur: 2 }], p = pose(act(true, 1, list), 3.5), q = pose(act(true, 1, []), 3.5), l = pose(act(true, -1, list), 3.5);
    assert.ok(gap(p.lArm, q.lArm, 2) + gap(p.rArm, q.rArm, 2) > 0.15, `B185: the arms ignore ${n}`); assert.ok(gap(p.lArm, l.rArm, 2) < 0.02 && gap(p.rArm, l.lArm, 2) < 0.02, `B185: ${n} is not mirrored`);
    const o = pose(act(false, 1, list), 3.5); assert.deepEqual(o.lArm, pose(act(false, 1, []), 3.5).lArm); assert.equal(o.drag, undefined); }
  for (const n of faces) for (const k of faces) { const c = act(true, 1, [{ t: 2, face: n, dur: 0.2 }, { t: 2.2, face: k, dur: 0.5 }]); let was = pose(c, 1.9);
    for (let f = 58; f < 105; f++) { const p = pose(c, f / 30); assert.ok([...p.lArm, ...p.rArm, ...p.leg!.flat(), ...p.drag!.flat(), p.lean!].every(Number.isFinite), `B185: ${n} to ${k}: not a number`);
      for (const a of ["lArm", "rArm"] as const) assert.ok(gap(p[a], was[a], 2) < 1, `B185: ${n} to ${k}: a hand jumps ${gap(p[a], was[a], 2).toFixed(2)} W at frame ${f}`); for (const i of [0, 1]) assert.ok(gap(p.leg![i], was.leg![i], 2) < 0.25, `B185: ${n} to ${k}: a foot jumps ${gap(p.leg![i], was.leg![i], 2).toFixed(2)} W`); was = p; } } }
