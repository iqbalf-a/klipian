/* Sample O: every kind of builder (src/mini/tukang.ts) on the real set of "es batu", 3 s each: walk in, panic, cheer. */
import * as T from "three";
import { createEs } from "../../videos/niatnya-cuma-jaga-es-batu/scene.ts";
import type { World } from "../mini/alat.ts";
import { KINDS, builder, type Key } from "../mini/tukang.ts";

export const EACH = 3, OPSI = KINDS.map((k) => k), TOTAL_O = OPSI.length * EACH;
const G = 0.145, MEN = [{ i: 4, x: 0.0, z: 1.88 }, { i: 0, x: -0.37, z: 1.72 }, { i: 1, x: 0.37, z: 1.7 }];
export function createO(gl: T.WebGLRenderer): World {
  const w = createEs(gl, null), sets = OPSI.map((kind) => { const root = new T.Group(); w.root.add(root); return { root, men: MEN.map(({ i, x, z }) => { const g = new T.Group(); root.add(g); const side = x < 0 ? -1 : 1, keys: Key[] = [[0, [x + side * 0.85, G, z], -side * 1.2, "idle"], [0.4, [x, G, z], x * -0.4, "hold"], [1.1, [x, G, z], x * -0.4, "duck"], [1.8, [x, G, z], x * -0.4, "cheer"], [3.1, [x, G, z], x * -0.4, "cheer"]]; return { move: builder(kind, i, g), keys }; }) }; });
  const update = w.update; w.focus = (_, c) => c.position.distanceTo(new T.Vector3(0, 0.4, 1.8));
  w.update = (t, cam) => {
    const n = Math.min(OPSI.length - 1, Math.floor(t / EACH)), u = t - n * EACH; update(2.5 + u * 0.2, cam);
    cam.clearViewOffset(); cam.fov = 30; cam.position.set(0.32 - 0.12 * u, 0.86, 5.0); cam.lookAt(0, 0.5, 1.7); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    sets.forEach((s, j) => { s.root.visible = j === n; if (j === n) s.men.forEach((m) => m.move(u, m.keys)); });
  };
  return w;
}
