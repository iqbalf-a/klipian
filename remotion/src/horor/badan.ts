/* The body of the one who films, for a place that is lit and needs no torch: the arms and legs of the corridor kit, dressed for the day. 1 unit = 1 m. */
import * as T from "three";
import { EYE_OFF, NECK, createLorong } from "./lorong.ts";

/** sleeve and trousers: this video's own clothes (B70) */
/** The kit's right hand is a fist cast round a torch: without something round in it, it has holes. So the right hand here is a second left arm in a mirror,
    with fingers that bend; the fist stays only for a handle that fills it (`genggam`). */
const kanan = (sleeve: T.Material) => { const s = createLorong("bodycam", "pendek"), cloth = (s.palm.fore.children.find((o) => (o as T.Mesh).isMesh) as T.Mesh).material, m = new T.Group(); m.scale.x = -1; m.add(s.arms); s.elbows(); for (const o of [...s.arms.children]) if (o === s.right || (o !== s.left && o.position.x > 0)) o.visible = false; s.arms.traverse((o) => { const q = o as T.Mesh; if (q.isMesh && q.material === cloth) q.material = sleeve; if ((o as T.Light).isLight) o.visible = false; }); return { cermin: m, arms: s.arms, hand: s.left, palm: s.palm, elbows: s.elbows }; };
export function badan(sleeve: T.Material, trousers: T.Material) {
  const s = createLorong("bodycam", "pendek"), was = new Map(s.root.children.map((o) => [o, o.position.clone()])); s.step(0, 0.3, 5, 0, 0, 0, 5); s.step(1, 0.3, 5, 0, 0, 0, 5);
  const root = new T.Group(); for (const o of [...s.root.children]) if (o === s.arms || !o.position.equals(was.get(o)!)) root.add(o);
  const cloth = (s.palm.fore.children.find((o) => (o as T.Mesh).isMesh) as T.Mesh).material; root.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && m.material === cloth) { let up: T.Object3D | null = m; while (up && up !== s.arms) up = up.parent; m.material = up ? sleeve : trousers; } });
  // the torch goes: its parts lie on the axis of the fist, everything else of the hand is skin, nail or cloth
  const off: T.Object3D[] = []; s.right.traverse((o) => { const g = (o as T.Mesh).geometry; if ((o as T.Light).isLight || (g && /Lathe|Cylinder|Circle/.test(g.type))) off.push(o); }); off.forEach((o) => o.removeFromParent()); root.traverse((o) => { if ((o as T.Light).isLight) o.visible = false; });
  const r = kanan(sleeve); root.add(r.cermin); s.elbows(); const lama = s.arms.children.filter((o) => o === s.right || (o !== s.left && o.position.x > 0));
  const kaki = new T.Group(); root.add(kaki); for (const o of [...root.children]) if (o !== s.arms && o !== r.cermin && o !== kaki) kaki.add(o);
  return { ...s, root, r, kaki, genggam: (on: boolean) => { lama.forEach((o) => { o.visible = on; }); r.cermin.visible = !on; } };
}
export type Badan = ReturnType<typeof badan>;
const UP = new T.Vector3(0, 1, 0), swing = new T.Quaternion();
/** thumb and index close on something thin (paper, cloth, a spoon): the pinch holds the bends, k 0 to 1. */
export const PINCH = { index: 1, thumb: 0.35, swing: 0, /** between the two tips, and the way from thumb to index, in the hand */ at: [0.036, -0.0488, -0.0841], up: [-0.71, 0.67, -0.24] };
export const jepit = (palm: Badan["palm"], k: number, P = PINCH) => { for (const [f, c] of [[0, P.index], [4, P.thumb]]) for (let j = 0; j < 3; j++) { const q = palm.joints[f][j].quaternion.clone(); palm.bend(f, j, (j === 1 ? 1 : 0.7) * c); if (f === 4 && !j) palm.joints[4][0].quaternion.premultiply(swing.setFromAxisAngle(UP, P.swing)); palm.joints[f][j].quaternion.copy(q.slerp(palm.joints[f][j].quaternion, k)); } };
/** x, y, z from the neck, then pitch, yaw, roll */
export type Tangan = [number, number, number, number, number, number];
/** head, trunk and hands at one moment */
export function pose(s: Pick<Badan, "arms" | "left" | "right" | "palm" | "elbows" | "step" | "r" | "genggam" | "kaki">, cam: T.PerspectiveCamera, p: { x?: number; dy?: number; z: number; yaw: number; pitch: number; roll?: number; body: number; left: Tangan; curl: number; right: Tangan; curlR?: number; jepit?: number; /** another grip than paper-thin, for jepit (a cap: see TUTUP in ganti galon) */ cubit?: typeof PINCH; /** thumbs away from the index, 0 to 1: round something big, or a startled hand */ renggang?: number; fist?: boolean }) {
  const neck = new T.Vector3(p.x ?? 0, NECK[1] + (p.dy ?? 0), p.z + NECK[2]); cam.rotation.set(p.pitch, p.yaw, p.roll ?? 0.012, "YXZ"); cam.position.set(...EYE_OFF).applyEuler(cam.rotation).add(neck); cam.updateMatrixWorld();
  s.arms.position.copy(neck); s.arms.rotation.set(0, p.body, 0); for (const [g, h] of [[s.left, p.left], [s.right, p.right]] as [T.Object3D, Tangan][]) { g.position.set(h[0], h[1], h[2]); g.rotation.set(h[3], h[4], h[5], "YXZ"); }
  s.genggam(!!p.fist); const R = p.right; s.r.arms.position.set(-neck.x, neck.y, neck.z); s.r.arms.rotation.set(0, -p.body, 0); s.r.hand.position.set(-R[0], R[1], R[2]); s.r.hand.rotation.set(R[3], -R[4], -R[5], "YXZ"); for (let f = 0; f < 5; f++) { const c = (p.curlR ?? 0.6) * (f === 4 ? 0.45 : 1); s.r.palm.bend(f, 0, 0.7 * c); s.r.palm.bend(f, 1, c); s.r.palm.bend(f, 2, 0.7 * c); } if (p.jepit) jepit(s.r.palm, p.jepit, p.cubit);
  for (let f = 0; f < 5; f++) { const c = p.curl * (f === 4 ? 0.45 : 1); s.palm.bend(f, 0, 0.7 * c); s.palm.bend(f, 1, c); s.palm.bend(f, 2, 0.7 * c); }
  if (p.renggang) for (const h of [s.palm, s.r.palm]) h.joints[4][0].quaternion.premultiply(swing.setFromAxisAngle(UP, -0.6 * p.renggang)); s.arms.updateMatrixWorld(true); const w = s.elbows(), wr = s.r.elbows()[0]; if (!p.fist) w[1] = wr; s.kaki.position.set(0, 0, 0); s.kaki.rotation.y = 0; s.step(0, 0, -0.27, 0, 0, 0, 0); s.step(1, 0, -0.02, 0, 0, 0, 0); s.kaki.position.set(neck.x, 0, neck.z); s.kaki.rotation.y = p.body; return w;
}
