import assert from "node:assert/strict";
import * as T from "three";
import { person } from "../src/blocky/kit.ts";
import { createSoft3D } from "../src/blocky/soft3d.ts";

const ctx = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: { createElement: () => ({ getContext: () => ctx }) },
});
const original = person(2, "smile");
const actor = person(2, "smile");
const look = createSoft3D();
function materials(root: T.Object3D) {
  const list: T.Material[] = [];
  root.traverse((o) => {
    if (o instanceof T.Mesh) list.push(...[o.material].flat());
  });
  return list;
}
const before = materials(actor.root);
const ink = before.filter((m) => m.side === T.BackSide);
assert.ok(ink.length > 0);
look.actor(actor);
const after = materials(actor.root);
assert.deepEqual(
  after.filter((m) => m.side === T.BackSide),
  ink,
);
assert.ok(!after.some((m) => m instanceof T.MeshToonMaterial));
assert.ok(
  materials(original.root).some((m) => m instanceof T.MeshToonMaterial),
);
const face = after.find(
  (m) => m instanceof T.MeshStandardMaterial && m.map,
) as T.MeshStandardMaterial;
assert.equal(face.roughness, 0.59);
const map = face.map;
actor.setExpression("shock");
look.update(new T.PerspectiveCamera());
assert.notEqual(face.map, map);
assert.deepEqual(
  look.rig.children
    .filter((l) => l instanceof T.Light)
    .map((l) => (l as T.Light).intensity),
  [1.83, 2.85, 1.68, 1.16],
);
assert.equal(look.paint("#ff7733").side, T.FrontSide);
look.dispose();
materials(actor.root).forEach((m, i) => assert.equal(m, before[i]));
