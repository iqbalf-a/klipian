import assert from "node:assert/strict";
import * as T from "three";
import { createCity, CITY } from "../src/blocky/city.ts";

const ctx = new Proxy({}, { get: (_, k) => (k === "createImageData" ? (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }) : () => ({ addColorStop() {} })), set: () => true });
Object.defineProperty(globalThis, "document", { configurable: true, value: { createElement: () => ({ getContext: () => ctx }) } });
const kit = createCity();
for (let seed = 1; seed <= 6; seed++) for (const floors of [1, 2, 3, 10]) {
  const g = kit.building([0, 0, 0], 0, seed, { floors });
  g.traverse((o) => { if (o instanceof T.Mesh) assert.ok(!Array.from(o.geometry.attributes.position.array).some(Number.isNaN), `NaN in building ${seed}`); });
  const size = new T.Box3().setFromObject(g), roof = floors * CITY.storey;
  assert.ok(size.min.y > -0.05 && size.max.y > roof + 1 && size.max.y < roof + 4, `building ${seed} with ${floors} floors is ${size.max.y} high`);
  const ray = new T.Raycaster(new T.Vector3(0, 3, 20), new T.Vector3(0, 0, -1));
  assert.ok(ray.intersectObject(g).length > 0, "the front is closed: no view through the building");
}
assert.ok(CITY.door > 3.4 && CITY.storey > CITY.door + 1, "a 3.4-stud person fits the door and the storey");
kit.tree([0, 0, 0]); kit.dispose();
console.log("City: 24 buildings passed");
