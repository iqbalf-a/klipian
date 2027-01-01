/* The people of the tea village: the same toy man as the crew (src/mini/tukang.ts, a civil shirt and hair), baked in sixteen poses, so many of them can work and look up. */
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { std, type P3 } from "../../src/mini/alat.ts";
import { builder, type Act } from "../../src/mini/tukang.ts";

/** one unit is a metre; the kit's man is 0.48 high with his helmet, here 0.34: everything else keeps its real size (16 e2) */
export const S = 0.7;
const WALK = 12, KEY = "#ff00fe", STEP = 0.24 * S;
/** pose: how far he has walked (a number), or what he does */
export type Orang = { p: P3; turn: number; do: number | "idle" | "cheer" | "hold" | "duck"; c: number; q?: T.Quaternion };
export const BAJU = ["#2f7fd0", "#c9456b", "#7a5bc0", "#2f9a78", "#e0902e", "#f1ead9", "#a8543a", "#3fb0c4", "#e8c53a", "#5b6fd6"];
const REST = ["idle", "cheer", "hold", "duck"] as const;

export function createRamai(root: T.Object3D, max = 200) {
  const mat = std("#ffffff", 0.45, { vertexColors: true, clearcoat: 0.3, clearcoatRoughness: 0.35 }), shirt = std("#ffffff", 0.45, { clearcoat: 0.3, clearcoatRoughness: 0.35 }), key = new T.Color(KEY), white = new T.Color("#ffffff");
  const poses = [0, 1].flatMap((i) => { const g = new T.Group(), play = builder("BALOK MAINAN", i, g, KEY); return Array.from({ length: WALK + REST.length }, (_, k) => {
    play(0.6, [[0, [0, 0, 0], 0, k < WALK ? "idle" : (REST[k - WALK] as Act)]], k < WALK ? { step: (k / WALK) * 2 } : {}); g.updateMatrixWorld(true); const body: T.BufferGeometry[] = [], cloth: T.BufferGeometry[] = [];
    g.traverse((o) => { const m = o as T.Mesh; if (!m.isMesh || !m.visible) return; const c = (m.material as T.MeshPhysicalMaterial).color, own = c.equals(key), s = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrixWorld), n = s.attributes.position.count, q = new T.BufferGeometry(); q.setAttribute("position", s.attributes.position); q.setAttribute("normal", s.attributes.normal); if (!own) { const a = new Float32Array(n * 3); for (let j = 0; j < n; j++) a.set([c.r, c.g, c.b], j * 3); q.setAttribute("color", new T.BufferAttribute(a, 3)); } (own ? cloth : body).push(q); });
    return [mergeGeometries(body)!, mergeGeometries(cloth)!].map((geo, part) => { const m = new T.InstancedMesh(geo, part ? shirt : mat, max); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; if (part) m.setColorAt(0, white); root.add(m); return m; }); }); });
  const o = new T.Object3D(), c = new T.Color(), N = WALK + REST.length;
  return { meshes: poses.flat(), set(list: Orang[]) {
    poses.forEach((p) => p.forEach((m) => (m.count = 0)));
    for (const a of list) { const k = typeof a.do === "number" ? Math.floor((((a.do / STEP) % 2) + 2) % 2 / 2 * WALK) : WALK + REST.indexOf(a.do), [m, s] = poses[(a.c % 2) * N + k]; if (m.count >= max) continue; o.position.set(...a.p); o.scale.setScalar(S); if (a.q) o.quaternion.copy(a.q).multiply(o2.setFromAxisAngle(UP, a.turn)); else o.rotation.set(0, a.turn, 0); o.updateMatrix(); m.setMatrixAt(m.count, o.matrix); s.setMatrixAt(s.count, o.matrix); s.setColorAt(s.count, c.set(BAJU[a.c % BAJU.length])); m.count++; s.count++; }
    poses.forEach(([m, s]) => { m.visible = s.visible = m.count > 0; m.instanceMatrix.needsUpdate = s.instanceMatrix.needsUpdate = true; s.instanceColor!.needsUpdate = true; });
  } };
}
const o2 = new T.Quaternion(), UP = new T.Vector3(0, 1, 0);
