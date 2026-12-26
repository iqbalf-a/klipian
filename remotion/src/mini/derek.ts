/* The building site of look mini: the site's materials, a pole between two points, and the small tower crane at the back. `fine` draws the crane in full (always, in a video). */
import * as T from "three";
import { materialMaps } from "../ricks3/proctex.ts";
import { TAU, V, std, tube, type studio } from "./alat.ts";

export function site(s: ReturnType<typeof studio>, fine = true) {
  const group = (p: T.Object3D = s.root) => { const g = new T.Group(); p.add(g); return g; };
  const steel = std("#f2b51c", 0.4, { metalness: 0.2 }), pipe = std("#9aa4ab", 0.35, { metalness: 0.8 }), dark = std("#2a221d", 0.7), plank = new T.MeshStandardMaterial({ map: materialMaps("planks").map, color: "#c79a62" }), strip = std("#f4f7f8", 0.3), brass = std("#c4811c", 0.42, { metalness: 0.7, envMapIntensity: 0.6 });
  const bar = (a: T.Vector3, b: T.Vector3, r: number, m: T.Material, p: T.Object3D = s.root) => s.mesh(tube([a, b], r, false, 8), m, [0, 0, 0], p);
  // the crane at the back
  const tower = group(); tower.position.set(1.85, 0, -2.2); for (const x of [-1, 1]) for (const z of [-1, 1]) bar(V(x * 0.09, 0.1, z * 0.09), V(x * 0.09, 2.3, z * 0.09), 0.014, steel, tower); for (let i = 0; i < 12; i++) { const y = 0.1 + i * 0.18, k = i % 2 ? 1 : -1; bar(V(k * 0.09, y, 0.09), V(-k * 0.09, y + 0.18, 0.09), 0.009, steel, tower); } s.mesh(new T.BoxGeometry(0.62, 0.14, 0.62), steel, [0, 0.07, 0], tower);
  const jib = group(tower); jib.position.y = 2.3; bar(V(-1.3, 0, 0), V(0.55, 0, 0), 0.014, steel, jib); bar(V(-1.2, 0.14, 0), V(0.5, 0.14, 0), 0.014, steel, jib); for (let i = 0; i < 11; i++) bar(V(-1.25 + i * 0.16, i % 2 ? 0 : 0.14, 0), V(-1.09 + i * 0.16, i % 2 ? 0.14 : 0, 0), 0.008, steel, jib); s.mesh(new T.BoxGeometry(0.3, 0.24, 0.26), std("#5b636a", 0.6), [0.5, -0.1, 0], jib); s.mesh(new T.BoxGeometry(0.24, 0.26, 0.24), std("#bfe2f2", 0.1, { clearcoat: 1 }), [0, -0.14, 0.12], jib); const hook = group(jib); hook.position.x = -1.1; bar(V(0, 0, 0), V(0, -0.8, 0), 0.006, dark, hook); s.mesh(new T.CylinderGeometry(0.05, 0.05, 0.1, 6), brass, [0, -0.85, 0], hook);
  if (fine) {
    const glass = std("#8fd0ea", 0.08, { clearcoat: 1 }), grey = std("#5b636a", 0.6);
    for (let i = 0; i < 12; i++) { const y = 0.1 + i * 0.18, k = i % 2 ? 1 : -1; bar(V(0.09, y, k * 0.09), V(0.09, y + 0.18, -k * 0.09), 0.009, steel, tower); bar(V(-0.09, y, -k * 0.09), V(-0.09, y + 0.18, k * 0.09), 0.009, steel, tower); }
    s.mesh(new T.BoxGeometry(0.2, 0.13, 0.01), glass, [0, -0.1, 0.243], jib); for (const x of [-0.1, 0, 0.1]) s.mesh(new T.BoxGeometry(0.012, 0.15, 0.014), steel, [x, -0.1, 0.245], jib); s.mesh(new T.BoxGeometry(0.27, 0.025, 0.27), steel, [0, 0.0, 0.12], jib); for (const x of [0.4, 0.5, 0.6]) s.mesh(new T.BoxGeometry(0.02, 0.25, 0.27), grey, [x, -0.1, 0], jib);
    bar(V(0, 0.14, 0), V(0, 0.5, 0), 0.014, steel, jib); bar(V(0, 0.5, 0), V(-1.05, 0.14, 0), 0.006, dark, jib); bar(V(0, 0.5, 0), V(0.48, 0.14, 0), 0.006, dark, jib); s.mesh(new T.BoxGeometry(0.16, 0.07, 0.12), grey, [-1.1, 0.02, 0], jib); s.mesh(new T.SphereGeometry(0.02, 12, 8), std("#ff3b2a", 0.3, { emissive: "#ff2a1a", emissiveIntensity: 0.8 }), [0, 0.53, 0], jib);
    const claw = s.mesh(new T.TorusGeometry(0.055, 0.014, 10, 24, Math.PI * 1.45), dark, [0, -0.96, 0], hook); claw.rotation.z = -2.6; for (const x of [-0.24, 0.24]) for (const z of [-0.24, 0.24]) s.mesh(new T.CylinderGeometry(0.028, 0.028, 0.04, 6), pipe, [x, 0.155, z], tower);
  }
  return { group, steel, pipe, dark, plank, strip, brass, bar,
    /** `swing`: extra swing of the hook, 0 to 1 (a gust) */
    crane(t: number, swing = 0) { jib.rotation.y = 0.35 * Math.sin((TAU * t) / 10) + 0.2; hook.rotation.z = 0.25 * Math.sin((TAU * t) / 2.5) * (1 + swing); } };
}
