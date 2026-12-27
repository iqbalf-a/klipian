/* The giants of this video: five rulers in black spiked armour, 38 studs tall, and the sixth suit that nobody has worn since. One builder, jointed at hips, knees, waist, shoulders,
   elbows and neck; a hand reaches a point of the world with two-bone IK (hammer, building, horn, coin). Drawn in code (B105), no ink: the ink belongs to the people. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clock, giantOf, T, block, type V3 } from "./cast.ts";

const PI = Math.PI, d2r = PI / 180, cl = (u: number) => Math.min(1, Math.max(0, u)), sg = (t: number, a: number, b: number) => { const u = cl((t - a) / (b - a)); return u * u * (3 - 2 * u); }, mix = (a: number, b: number, u: number) => a + (b - a) * u;
type B = [w: number, h: number, d: number, x: number, y: number, z: number, rx?: number, rz?: number, ry?: number];
const bx = (...l: B[]) => l.map(([w, h, d, x, y, z, rx = 0, rz = 0, ry = 0]) => new RoundedBoxGeometry(w, h, d, 2, Math.min(0.32, w / 3, h / 3, d / 3)).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z).toNonIndexed());
/** a four-sided spike: radius, height, foot, tilt */
const sp = (...l: B[]) => l.map(([r, h, , x, y, z, rx = 0, rz = 0, ry = 0]) => new THREE.ConeGeometry(r, h, 4).translate(0, h / 2, 0).rotateY(PI / 4).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z).toNonIndexed());
export const LEG = 8, ARM = 6.2, FORE = 7.4;

const steel = new THREE.MeshStandardMaterial({ color: "#23242c", roughness: 0.34, metalness: 0.72, envMapIntensity: 1.5 }), deep = new THREE.MeshStandardMaterial({ color: "#121217", roughness: 0.62, metalness: 0.4 });
export type Giant = ReturnType<typeof createGiant>;
export function createGiant(v: number, trimC: string, eyeC: string, o: { steel?: string } = {}) {
  const root = new THREE.Group(), lean = new THREE.Group(), head = new THREE.Group(), trim = new THREE.MeshStandardMaterial({ color: trimC, roughness: 0.38, metalness: 0.55, envMapIntensity: 1.2 }), eyeM = new THREE.MeshStandardMaterial({ color: "#160606", emissive: eyeC, emissiveIntensity: 2, roughness: 0.4 });
  const main = o.steel ? steel.clone() : steel; if (o.steel) main.color.set(o.steel);
  const add = (to: THREE.Object3D, m: THREE.Material, g: THREE.BufferGeometry[]) => { const x = new THREE.Mesh(mergeGeometries(g)!, m); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  root.add(lean); lean.position.y = 2 * LEG;
  // the trunk: a narrow waist under a wide chest, ribs of trim, spikes along the back
  add(lean, deep, bx([6.4, 2.6, 4.2, 0, 0.2, 0], [5.2, 4.2, 3.8, 0, 3.4, 0], [3.4, 1.6, 3, 0, 12.4, 0]));
  add(lean, main, [...bx([7.2, 1.7, 4.9, 0, 1.4, 0], [10.6, 5.4, 6, 0, 8.6, 0], [4.7, 4.6, 1.1, -2.45, 8.7, 3.05, -0.1, 0, 0.18], [4.7, 4.6, 1.1, 2.45, 8.7, 3.05, -0.1, 0, -0.18], [6, 1.2, 4.6, 0, 3.4, 0.2], [5.4, 1.2, 4.4, 0, 5.1, 0.2], [2.2, 4.4, 0.8, 0, -1.2, 2.5, 0.08], [2.4, 3.8, 0.8, -3.3, -1.2, 1.4, 0.05, 0.12, -0.7], [2.4, 3.8, 0.8, 3.3, -1.2, 1.4, 0.05, -0.12, 0.7]), ...sp([0.8, 4.4, 0, 0, 10.4, -2.6, -0.9], [0.75, 3.8, 0, 0, 7.8, -2.7, -1.2], [0.7, 3.0, 0, 0, 5.2, -1.8, -1.4])]);
  add(lean, trim, bx([1.1, 5.4, 0.7, 0, 8.6, 3.7, -0.08], [9.2, 0.55, 0.6, 0, 11.1, 2.9], [7.5, 0.5, 5.1, 0, 2.2, 0], [1.3, 0.5, 0.5, -3.1, 7.4, 3.8, 0, 0.5], [1.3, 0.5, 0.5, 3.1, 7.4, 3.8, 0, -0.5]));
  const hip = {} as Record<"L" | "R", THREE.Group>, knee = {} as Record<"L" | "R", THREE.Group>, shoulder = {} as Record<"L" | "R", THREE.Group>, elbow = {} as Record<"L" | "R", THREE.Group>, palm = {} as Record<"L" | "R", THREE.Group>;
  for (const s of ["L", "R"] as const) {
    const k = s === "L" ? 1 : -1, g = () => new THREE.Group();
    hip[s] = g(); hip[s].position.set(k * 2.9, 0, 0); lean.parent!.add(hip[s]); hip[s].position.y = 2 * LEG; knee[s] = g(); knee[s].position.y = -LEG; hip[s].add(knee[s]);
    add(hip[s], deep, bx([2.6, 7.6, 2.8, 0, -3.8, 0])); add(hip[s], main, bx([3.7, 5.6, 3.9, 0, -3.6, 0.1], [2.2, 4.2, 1, 0, -3.4, 1.9])); add(hip[s], trim, bx([3.9, 0.5, 4.1, 0, -6.2, 0.1]));
    add(knee[s], main, [...bx([3.4, 2.6, 3.8, 0, 0, 0.5], [3.8, 4.6, 4, 0, -3.6, 0], [1.5, 4.4, 1.2, 0, -3.4, 2.1], [4.2, 1.7, 6.6, 0, -7.1, 1.1], [3.6, 1.3, 2, 0, -7.2, 4.3, 0.2]), ...sp([0.8, 2.6, 0, 0, 0.2, 2.2, PI / 2 - 0.35], [0.4, 1.6, 0, -1.1, -7.2, 4.8, PI / 2 - 0.1], [0.4, 1.6, 0, 1.1, -7.2, 4.8, PI / 2 - 0.1])]);
    add(knee[s], trim, bx([4, 0.5, 4.2, 0, -1.7, 0], [4.3, 0.45, 6.8, 0, -7.85, 1.1])); add(knee[s], deep, bx([2.6, 7, 2.8, 0, -3.6, 0]));
    shoulder[s] = g(); shoulder[s].position.set(k * 6.7, 10.4, 0); lean.add(shoulder[s]); elbow[s] = g(); elbow[s].position.y = -ARM; shoulder[s].add(elbow[s]); palm[s] = g(); palm[s].position.y = -FORE; elbow[s].add(palm[s]);
    add(shoulder[s], deep, bx([2.2, 6.4, 2.4, 0, -3, 0]));
    add(shoulder[s], main, [...bx([4.6, 2, 5.6, k * 0.5, 1, 0, 0, k * -0.24], [4.2, 1.6, 5, k * 0.9, -0.5, 0, 0, k * -0.24], [2.9, 3.2, 3.1, 0, -3.6, 0]), ...sp([0.95, v === 4 ? 6.2 : 4.4, 0, k * 1.5, 1.4, 0, 0, k * -0.5], [0.7, 3, 0, k * 2.5, 0.6, 1.7, 0.2, k * -0.9], [0.7, 3, 0, k * 2.5, 0.6, -1.7, -0.2, k * -0.9])]);
    add(shoulder[s], trim, bx([4.9, 0.45, 5.9, k * 0.45, 0.1, 0, 0, k * -0.24]));
    add(elbow[s], main, [...bx([3, 4.6, 3.2, 0, -2.6, 0], [3.4, 1, 3.6, 0, -4.9, 0], [2.6, 1.9, 2.6, 0, -6.2, 0], ...[-0.95, -0.32, 0.32, 0.95].map((q): B => [0.6, 1.9, 0.8, q, -7.5, 0.9, -0.5]), [0.7, 1.5, 0.8, k * -1.5, -6.8, 0.8, -0.5]), ...sp([0.6, 2.6, 0, k * 1.4, -1.4, 0, 0, k * -1.2], [0.5, 2.2, 0, k * 1.5, -3.2, 0, 0, k * -1.2], [0.6, 2.4, 0, 0, 0, -1.2, -1.7])]);
    add(elbow[s], trim, bx([3.2, 0.4, 3.4, 0, -0.9, 0]));
  }
  // the helmet: a slit, a jaw of teeth, horns of its own
  head.position.set(0, 13, 0.4); lean.add(head);
  add(head, main, [...bx([4.6, 4.2, 4.8, 0, 2.9, 0], [5, 1, 5.2, 0, 4.4, 0.1, 0.06], [1, 4.6, 5.4, 0, 3.7, 0], [1.4, 2.6, 1, -1.75, 0.9, 2.2, 0, 0, -0.35], [1.4, 2.6, 1, 1.75, 0.9, 2.2, 0, 0, 0.35], [2.6, 1.2, 1, 0, 0.3, 2.3, 0.2]), ...sp([0.35, 1.1, 0, -0.9, 0.8, 2.6, 0.1], [0.35, 1.1, 0, 0, 0.8, 2.75, 0.1], [0.35, 1.1, 0, 0.9, 0.8, 2.6, 0.1])]);
  add(head, trim, [...bx([5.1, 0.5, 5.3, 0, 3.8, 0.1, 0.06]), ...([
    sp([1, 5.4, 0, -2.2, 4, 0, 0, 0.62], [1, 5.4, 0, 2.2, 4, 0, 0, -0.62], [0.7, 3, 0, 0, 5.6, 0.6, 0.2]), sp([1.1, 5.6, 0, -2.4, 3.6, 0, 0.5, 0.95], [1.1, 5.6, 0, 2.4, 3.6, 0, 0.5, -0.95]), sp(...[-1.8, -0.9, 0, 0.9, 1.8].map((q): B => [0.55, 3.4 - Math.abs(q) * 0.7, 0, q, 5, 0.4, 0, -q * 0.22])),
    sp([1, 6.4, 0, -2.2, 4.2, -0.6, -0.35, 0.3], [1, 6.4, 0, 2.2, 4.2, -0.6, -0.35, -0.3]), sp([1, 4.6, 0, 0, 5.2, 0.8, 0.35], [0.8, 4, 0, -2.2, 4, 0, 0, 0.8], [0.8, 4, 0, 2.2, 4, 0, 0, -0.8]), sp([1.1, 6, 0, -2.3, 3.8, 0.2, 0.2, 0.78], [1.1, 6, 0, 2.3, 3.8, 0.2, 0.2, -0.78], [0.9, 4.4, 0, 0, 5.4, 0.8, 0.25])][v] as THREE.BufferGeometry[])]);
  add(head, deep, bx([4, 1.5, 0.5, 0, 2.65, 2.35]));
  const slits = [-1, 1].map((k) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1.35, 0.46, 0.4, 2, 0.12).rotateZ(k * 0.24), eyeM); m.position.set(k * 1.02, 2.72, 2.55); head.add(m); return m; }), rounds = [-1, 1].map((k) => { const q = new THREE.Group(); q.position.set(k * 1.05, 2.72, 2.5); head.add(q); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.3, 24).rotateX(PI / 2), eyeM), b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.34, 16).rotateX(PI / 2), deep); b.position.z = 0.03; q.add(a, b); return q; });
  const A = new THREE.Vector3(), Bv = new THREE.Vector3(), Q = new THREE.Quaternion();
  /** the hand of side s goes to a point of the world */
  const reach = (s: "L" | "R", p: V3) => { lean.updateWorldMatrix(true, false); A.set(...p); lean.worldToLocal(A).sub(shoulder[s].position); const L = Math.min(ARM + FORE - 0.05, Math.max(3, A.length())), c = (ARM * ARM + FORE * FORE - L * L) / (2 * ARM * FORE), bend = PI - Math.acos(Math.min(1, Math.max(-1, c))); Bv.set(0, -ARM - FORE * Math.cos(bend), FORE * Math.sin(bend)).normalize(); shoulder[s].quaternion.copy(Q.setFromUnitVectors(Bv, A.normalize())); elbow[s].rotation.set(-bend, 0, 0); };
  const arm = (s: "L" | "R", pitch: number, roll: number, bend: number) => { shoulder[s].rotation.set(-pitch * d2r, 0, (s === "L" ? 1 : -1) * roll * d2r); elbow[s].rotation.set(-bend * d2r, 0, 0); };
  const leg = (s: "L" | "R", pitch: number, bend: number, out = 3) => { hip[s].rotation.set(-pitch * d2r, 0, (s === "L" ? 1 : -1) * out * d2r); knee[s].rotation.x = bend * d2r; };
  const body = (drop: number, pitch: number, headPitch = 0, headYaw = 0, twist = 0) => { lean.position.y = 2 * LEG - drop; hip.L.position.y = hip.R.position.y = 2 * LEG - drop; lean.rotation.set(pitch * d2r, twist * d2r, 0, "YXZ"); head.rotation.set(headPitch * d2r, headYaw * d2r, 0, "YXZ"); };
  const eyes = (kind: "slit" | "wide" | "shut", k = 1) => { slits.forEach((x) => (x.visible = kind !== "wide")); rounds.forEach((x) => (x.visible = kind === "wide")); eyeM.emissiveIntensity = kind === "shut" ? 0.06 : 2 * k; };
  return { root, lean, head, hip, knee, shoulder, elbow, palm, reach, arm, leg, body, eyes, eyeM };
}

/** the hammer: grip and head in the world, and whether the head is still whole */
const G0: V3 = [0, 0, -26];
export const HIT = T.kena + 0.06;
export const hammer = (t: number): { on: boolean; grip: V3; head: V3; whole: boolean } => {
  const up = sg(t, T.dia, T.palu + 0.1), dn = cl((t - HIT + 0.26) / 0.26) ** 2, on = t > T.dia - 0.13 && t < T.kedua - 0.15, stick = t > T.palunya - 0.1;
  const a: [V3, V3] = [[1, 19, G0[2] + 9], [6, 24, G0[2] + 26 - 8]], b: [V3, V3] = [[0, 37.5, G0[2] + 1], [0.5, 55, G0[2] - 8]], c: [V3, V3] = [[0, 16.5, G0[2] + 9.5], [0, 5.9, -2.3]];
  const L = (p: V3, q: V3, u: number): V3 => [mix(p[0], q[0], u), mix(p[1], q[1], u), mix(p[2], q[2], u)];
  if (stick) { const s = sg(t, T.palunya - 0.1, T.palunya + 0.2), w = 0.4 * Math.sin(t * 9); return { on, grip: [-5.5, mix(18, 24, s), G0[2] + 8.5], head: [-6.5 + w, mix(24, 36, s), G0[2] + 9.5], whole: false }; }
  return { on, grip: L(L(a[0], b[0], up), c[0], dn), head: L(L(a[1], b[1], up), c[1], dn), whole: t < T.yang + 0.1 };
};
/** the war horn of the fourth: held in both hands, raised with k */
export const hornAt = (k: number, g: { p: V3; ry: number }): { p: V3; rx: number } => ({ p: [g.p[0] + 2.8 * Math.sin(g.ry), mix(24, 29.6, k), g.p[2] + 4.4], rx: mix(0.5, -0.32, k) });
export const mouthOf = (i: number, t: number): V3 => { const g = giantOf(i, t); return [g.p[0], 30.4, g.p[2] + 3.6]; };

export function poseGiant(a: Giant, i: number, t0: number) {
  const t = clock(t0), g = giantOf(i, t0), k = g.k, br = Math.sin(t * 1.4 + i * 1.7), sh = Math.sin(t * 47 + i) * 1.1;
  a.root.visible = g.visible; if (!g.visible) return g;
  a.root.position.set(g.p[0], g.p[1] + (g.tilt ? 2.9 * Math.sin(g.tilt) : 0), g.p[2]); a.root.rotation.set(g.tilt, g.ry, 0, "YXZ"); a.root.updateMatrixWorld(true);
  a.leg("L", 0, 0, 5); a.leg("R", 0, 0, 5); a.arm("L", 6, 16 + br, 22); a.arm("R", 6, 16 - br, 22);
  const on = t > T.zirah - 0.1 && t < T.tinggi ? sg(t, T.mata + 0.12 * i, T.mata + 0.12 * i + 0.1) : 1; a.eyes(g.eye, on * (1 + 0.12 * Math.sin(t * 13 + i)));
  switch (g.pose) {
    case "loom": a.body(0, 7 + br, 14, 5 * br); break;
    case "horn": a.body(0, mix(4, -7, k), mix(8, -6, k)); { const h = hornAt(k, g); a.reach("L", [h.p[0] + 1.6, h.p[1] - 0.6, h.p[2] + 4]); a.reach("R", [h.p[0] - 1.6, h.p[1] - 0.6, h.p[2] + 1.4]); } break;
    case "look": a.body(0, 6 + 10 * k, 8 + 24 * k, mix(34, 0, k)); break;
    case "order": { const w = 1 - k; a.body(0, 16 - 18 * w, 26 - 12 * w); a.arm("R", mix(165, 74, k), 14, mix(40, 4, k)); a.arm("L", 14, 34, 64); break; }
    case "flinch": a.body(0, 12 - 26 * k, 20 - 6 * k); a.arm("R", 96 * k, 12, 92 * k + 10); a.arm("L", 30 * k, 40 * k + 14, 40); a.leg("R", -20 * k, 14 * k, 6); break;
    case "hammer": { const h = hammer(t), dn = cl((t - HIT + 0.26) / 0.26); a.body(1.6 * dn, mix(-10, 34, dn), mix(-4, 8, dn)); a.leg("L", 26 * dn, 34 * dn, 7); a.leg("R", -12 * dn, 14 * dn, 7); a.root.updateMatrixWorld(true); a.reach("R", h.grip); const d = [0, 1, 2].map((q) => h.grip[q] + (h.head[q] - h.grip[q]) * 0.2) as V3; a.reach("L", d); break; }
    case "stick": { const h = hammer(t); a.body(0, 3, 2, 8); a.root.updateMatrixWorld(true); a.reach("R", h.grip); a.arm("L", 40, 34, 70); break; }
    case "throw": { const b = block(t0), th = sg(t, T.lempar - 0.12, T.lempar + 0.14); a.body(0, mix(-12, 24, th), mix(-12, 14, th)); a.leg("L", 18 * th, 20 * th, 6); a.root.updateMatrixWorld(true); if (t < T.lempar) { a.reach("L", [b.p[0] + 3.6, b.p[1], b.p[2]]); a.reach("R", [b.p[0] - 3.6, b.p[1], b.p[2]]); } else { a.arm("L", 74, 8, 10); a.arm("R", 74, 8, 10); } break; }
    case "fire": { const f = sg(t, T.api - 0.16, T.api + 0.05); a.body(0, mix(4 - 16 * k, 20, f), mix(-22 * k, 22, f)); a.arm("L", -20, 40, 40); a.arm("R", -20, 40, 40); break; }
    case "kneel": a.body(2 * LEG - LEG * (2 - k) + 0.5 * k, 8 + 46 * k + 0.4 * br, 16 + 16 * k); a.leg("L", 6 * k, 94 * k, 8); a.leg("R", 6 * k, 94 * k, 8); a.root.updateMatrixWorld(true); if (k > 0.6) { a.arm("L", 74, 10, 22); a.arm("R", 74, 10, 22); } break;
    case "shiver": a.body(LEG + 0.5, 34 + sh * 0.7, 10 + sh, sh); a.leg("L", 4, 94, 8); a.leg("R", 4, 94, 8); a.arm("L", 58 + sh * 2, 12, 34); a.arm("R", 58 - sh * 2, 12, 34); break;
    case "lookup": a.body(LEG + 0.5, 26 + sh * 0.3, mix(12, -48, k)); a.leg("L", 4, 94, 8); a.leg("R", 4, 94, 8); a.arm("L", 46, 14, 34); a.arm("R", 46, 14, 34); break;
    case "whisper": a.body(LEG + 0.5, 66 + sh * 0.2, -6 + sh * 0.4, 7); a.leg("L", 4, 94, 10); a.leg("R", 4, 94, 10); a.arm("L", 96, 22, 40); a.arm("R", 118, -4, 100); break;
    case "prone": a.body(0, 0, -8); a.arm("L", 160, 26, 40); a.arm("R", 160, 26, 40); break;
    case "queue": a.body(0, 14 + 1.5 * Math.sin(t * 3 + i), 26, 8 * Math.sin(t * 1.6 + i * 2)); a.arm("R", 52, 4, 74); a.arm("L", 16, 12, 34); break;
  }
  a.root.updateMatrixWorld(true); return g;
}
