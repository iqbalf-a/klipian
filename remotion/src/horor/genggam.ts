/* 9 s test: in the dark passage a cold hand takes your left hand. The pale fingers close until they touch (solved once against your own fingers), so the grip is a real contact.
   Everything is a pure function of time. */
import * as T from "three";
import { cap, U, type Sdf } from "../ricks3/sdf.ts";
import { material, openHand, rigHand } from "./lorong.ts";
import { tinted, type createDapur } from "./ibu.ts";
import { follow, noise, ss } from "./gerak.ts";
import { you } from "./ibuGerak.ts";

export const LAMA = 9, SENTUH = 3.0;
export const SAID_GENGGAM = [{ at: 0, until: 1.35, say: "Bu? Mati lampu, ya?" }, { at: 1.6, until: 2.75, say: "Iya. Ibu cari lilin." }, { at: 3.75, until: 5.0, say: "Ih, kaget. Kirain apa." }, { at: 5.9, until: 7.2, say: "Tangan Ibu dingin banget." }];
type P3 = [number, number, number];
const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z), LONG = 1.22, STROKE = 0.5, UP = V(0, 1, 0);

/** doors: how deep in the passage (z) each dark bedroom on the left is; alone: without Ibu and her candle */
export function createGenggam(set: ReturnType<typeof createDapur>, doors = [-0.8], alone = true) {
  if (alone) { set.ibu.visible = false; set.candle.visible = false; set.light.intensity = set.soft.intensity = 0; }
  const mine = openHand(0.95).tips, raw = openHand(0.6, LONG, 0.92), flip = (p: P3): P3 => [-p[0], p[1], p[2]], h = { skin: ((x, y, z) => raw.skin(-x, y, z) + 0.011 * ss(z, 0.02, 0.12) - 0.006 * Math.exp(-(((z - 0.24) / 0.08) ** 2)) + 0.006 * ss(z, 0.35, 0.5) + 0.0011 * Math.sin(x * 260 + 9 * z) * ss(z, 0, 0.06) * (1 - ss(z, 0.16, 0.3))) as Sdf, hot: raw.hot.map(flip), tips: raw.tips.map((f) => ({ ...f, pts: f.pts.map((p) => V(-p.x, p.y, p.z)), yaw: -f.yaw })) }, it = new T.Group(), inner = new T.Group(); it.add(inner); set.left.add(it);
  it.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, -1), V(0, -1, 0), V(-1, 0, 0))).premultiply(new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -0.28)); // palm up under yours, its fingers to your thumb side
  const skin = material("bodycam", { color: "#ffffff", skin: true, dead: true, rough: 0.2 }) as T.MeshPhysicalMaterial; skin.clearcoat = 0.4; skin.clearcoatRoughness = 0.18; skin.sheen = 1; skin.sheenRoughness = 0.5; skin.sheenColor.set("#dfe8dc"); skin.onBeforeCompile = (x) => { x.fragmentShader = x.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight *= smoothstep(0.0, 0.3, vColor.g);\n#include <opaque_fragment>"); }; // the arm goes out towards the dark
  const pale = new T.Color("#b9c0b2"), joint = new T.Color("#6d5a62"), m = new T.Mesh(tinted(h.skin, [[-0.13, -0.16, -0.24], [0.09, 0.05, 0.98]], 250, (x, y, z, c) => { let d = 9; for (const q of h.hot) d = Math.min(d, Math.hypot(x - q[0], y - q[1], z - q[2])); c.copy(pale).lerp(joint, 0.55 * Math.exp(-((d / 0.011) ** 2)) + 0.12 * Math.max(0, Math.sin(x * 150 + z * 55) * Math.sin(z * 80))).multiplyScalar(1 - T.MathUtils.smoothstep(z, 0.12, 0.52)); }), skin); inner.add(m);
  const rig = rigHand(m, h.tips), claw = material("bodycam", { color: "#37302e", rough: 0.25 });
  for (const [k, f] of h.tips.entries()) { const th = k === 4, p = f.pts[3], u = V(0, Math.cos(f.pitch), -Math.sin(f.pitch)).applyAxisAngle(UP, -f.yaw), n = new T.Mesh(new T.SphereGeometry(1, 24, 18), claw); n.position.copy(p).addScaledVector(u, th ? 0.0078 : 0.0054); n.scale.set(th ? 0.0072 : 0.0055, 0.0021, th ? 0.0105 : 0.0092); n.rotation.set(-f.pitch, -f.yaw, 0, "YXZ"); inner.add(n); rig.hang(k, n); }
  const back = new T.PointLight("#e9efdc", 0.34, 1.4, 1.6); back.position.set(-0.1, 0.02, -0.72); set.arms.add(back); // the torch light that the wall sends back
  // a bedroom without light on the left: the arm comes out of it, so nobody has to be seen behind it
  const post = material("bodycam", { color: "#5a3a24", rough: 0.5 }); for (const DEPTH of doors) { const room = new T.Mesh(new T.PlaneGeometry(0.86, 2.1), new T.MeshBasicMaterial({ color: "#000000", fog: false })); room.rotation.y = Math.PI / 2; room.position.set(-0.935, 1.05, DEPTH); set.root.add(room);
  for (const [sz, y, z] of [[[0.12, 2.1, 0.07], 1.05, DEPTH - 0.44], [[0.12, 2.1, 0.07], 1.05, DEPTH + 0.44], [[0.12, 0.07, 0.95], 2.1, DEPTH]] as [P3, number, number][]) { const b = new T.Mesh(new T.BoxGeometry(...sz), post); b.position.set(-0.95, y, z); b.castShadow = b.receiveShadow = true; set.root.add(b); } }
  const near = new T.PointLight("#dfe8dc", 0.05, 0.6, 1.6); near.position.set(-0.3, -0.06, -0.36); set.arms.add(near); // the side of the cold thumb that faces you
  // your own hand while it is held: fingers together, a little bent
  const close = (k: number) => { for (let f = 0; f < 4; f++) { const j = set.palm.joints[f]; set.palm.bend(f, 0, 0.2 * k); j[0].quaternion.premultiply(new T.Quaternion().setFromAxisAngle(UP, 0.82 * k * mine[f].yaw)); set.palm.bend(f, 1, 0.22 * k); set.palm.bend(f, 2, 0.15 * k); } set.palm.bend(4, 0, -0.1 * k); set.palm.bend(4, 1, 0.12 * k); };
  const inYours = (o: T.Object3D, v = V(0, 0, 0)) => set.left.worldToLocal(o.localToWorld(v)), end = (tips: typeof mine, js: T.Bone[][], f: number, k: number) => (k < 2 ? inYours(js[f][k + 1]) : inYours(js[f][2], tips[f].pts[3].clone().sub(tips[f].pts[2])));
  set.root.updateMatrixWorld(true); close(1); set.root.updateMatrixWorld(true);
  const yours: Sdf = U(...mine.slice(0, 4).flatMap((x, f) => { const base = x.pts[0], own = [0, 1, 2].map((k) => cap(inYours(set.palm.joints[f][k]).toArray() as P3, end(mine, set.palm.joints, f, k).toArray() as P3, 0.0093 - 0.0011 * k, 0.0087 - 0.0011 * k)); return [cap([base.x * 0.55, 0, -0.008], base.toArray() as P3, 0.0135, 0.0112), ...own]; }));
  const gap = (f: number, from: number) => { let d = 9; for (let k = from; k < 3; k++) { const a = inYours(rig.joints[f][k]), b = end(h.tips, rig.joints, f, k), r = (f === 4 ? 0.0118 : 0.0089) - 0.0011 * k; for (let i = k === from && k ? 3 : 0; i <= 6; i++) { const q = a.clone().lerp(b, i / 6); d = Math.min(d, yours(q.x, q.y, q.z) - r); } } return d; };
  // the palm comes up until it touches, then every finger joint closes until it touches
  const mid = V(-0.1, -0.09, -0.113); const palmGap = () => { let d = 9; for (let i = 0; i <= 8; i++) for (const w of [-0.028, 0, 0.028]) { const q = set.left.worldToLocal(inner.localToWorld(V(w, -0.005, -0.03 - 0.008 * i))); d = Math.min(d, yours(q.x, q.y, q.z) - 0.0128); } return d; };
  it.position.copy(mid); for (; mid.y < 0; ) { it.updateMatrixWorld(true); if (palmGap() < -0.0012) break; mid.y += 0.001; it.position.copy(mid); }
  const shut = [0, 1, 2, 3].map((f) => { const a = [0, 0.5, 0.35]; a.forEach((x, k) => rig.bend(f, k, x)); for (let k = 0; k < 3; k++) for (; a[k] < 1.5; a[k] += 0.02) { rig.bend(f, k, a[k] + 0.02); it.updateMatrixWorld(true); if (gap(f, k) < -0.0014) { rig.bend(f, k, a[k]); break; } } return a; });
  // its thumb goes up round your little finger and lies across
  const th = h.tips[4], rest = [0, 1, 2].map((k) => th.pts[k + 1].clone().sub(th.pts[k]).normalize()), toInner = new T.Matrix4(); it.updateMatrixWorld(true); toInner.copy(inner.matrixWorld).invert().multiply(set.left.matrixWorld); const dirs = (ds: P3[]) => ds.map((d) => V(...d).transformDirection(toInner)), open = dirs([[-0.25, 1, -0.1], [0.1, 1, -0.15], [0.35, 0.8, -0.1]]), deep = dirs([[0.6, 0.8, -0.1], [1, -0.3, -0.15], [0.9, -0.9, -0.1]]), quat = (us: number[]) => { const all = us.map((u, k) => new T.Quaternion().setFromUnitVectors(rest[k], open[k].clone().lerp(deep[k], u).normalize())); return all.map((q, k) => (k ? all[k - 1].clone().invert().multiply(q) : q.clone())); };
  const pose = (us: number[], rub: number) => { quat(us).forEach((q, k) => rig.joints[4][k].quaternion.copy(q)); rig.joints[4][0].quaternion.premultiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0).transformDirection(toInner), STROKE * rub)); };
  // solved again at each place of the stroke, so the thumb stays on the skin while it moves
  const lay = (rub: number) => { const o = [0, 0, 0]; for (let k = 0; k < 3; k++) for (; o[k] < 1; o[k] += 0.02) { pose(o.map((u, i) => (i === k ? u + 0.02 : i > k ? o[k] : u)), rub); it.updateMatrixWorld(true); if (gap(4, k) < -0.0014) break; } return o; };
  const table = Array.from({ length: 9 }, (_, i) => lay(i / 4 - 1)), over = table[4], at = (rub: number) => { const x = T.MathUtils.clamp((rub + 1) * 4, 0, 8), i = Math.min(7, Math.floor(x)); return table[i].map((u, k) => u + (table[i + 1][k] - u) * (x - i)); };
  const rubbed = Array.from({ length: 17 }, (_, i) => { const u = i / 8 - 1; pose(at(u), u); it.updateMatrixWorld(true); return gap(4, 0); });
  const touch = [0, 1, 2, 3].map((f) => { shut[f].forEach((a, k) => rig.bend(f, k, a)); it.updateMatrixWorld(true); return gap(f, 0); }); pose(over, 0); it.updateMatrixWorld(true); touch.push(gap(4, 0));
  /** near: 0 away in the dark .. 1 at your hand; grip 0 open .. 1 touching (a little more = tighter); rub -1..1 the thumb strokes */
  const hold = (near: number, grip: number, rub: number, t: number) => { it.visible = near > 0; const far = 1 - near; it.position.set(mid.x - 0.42 * far, mid.y - 0.07 * far - 0.02 * Math.sin(Math.PI * near), mid.z + 0.1 * far); shut.forEach((a, f) => a.forEach((x, k) => rig.bend(f, k, x * T.MathUtils.clamp(grip * 1.25 - 0.07 * (3 - f), 0, Math.max(1, grip)) + 0.012 * noise(t * 0.8, f * 3 + k)))); pose(at(rub).map((u) => u * Math.min(1, grip)), rub); };
  return { hold, close, it, touch, rubbed, shut, over, mid };
}

const GAZE = follow(0.78, [0.02, -0.4], [[0.6, 6, -0.06, -0.33], [1.65, 7, -0.2, -0.28], [2.6, 5, -0.05, -0.36], [3.16, 13, 0.42, -0.68], [4.75, 6, 0.1, -0.42], [5.55, 5, 0.4, -0.7], [7.75, 8, 0.46, -0.74]]), TURN = follow(0.95, [0, 0], [[3.25, 6, 0.12, 0], [4.9, 4, 0.04, 0], [5.7, 4, 0.12, 0]]);
// what your held hand does, added to the hanging arm: x, y, z
const PULL = follow(0.75, [0, 0, 0], [[SENTUH, 10, -0.045, -0.01, 0.01], [3.18, 14, 0.05, 0.035, 0.05], [3.6, 6, 0, 0.005, 0], [5.5, 4, 0.05, 0.06, 0.06], [7.4, 7, 0.115, 0.08, 0.11], [7.75, 13, 0.015, 0.045, 0.03]]);
const walk = (t: number) => 2.1 - 0.76 * (t < 2.9 ? t : t < 3.2 ? 2.9 + 0.15 * (1 - (1 - (t - 2.9) / 0.3) ** 2) : 3.05);
export function driveGenggam(s: ReturnType<typeof createDapur>, g: ReturnType<typeof createGenggam>, cam: T.PerspectiveCamera, t: number) {
  const [yaw, pitch] = GAZE(t), grip = ss(t, SENTUH - 0.06, SENTUH + 0.26), fear = 0.3 + 0.35 * ss(t, 3, 3.2) - 0.2 * ss(t, 4, 5) + 0.7 * ss(t, 7.6, 7.9);
  you(s, cam, t, { z: walk(t), pace: 1 - ss(t, 2.85, 3.15), yaw, pitch, turn: TURN(t)[0], fear, start: Math.exp(-(((t - 3.22) / 0.1) ** 2)) + 0.6 * Math.exp(-(((t - 7.85) / 0.1) ** 2)), back: 0.05 * ss(t, 3.14, 3.4) });
  const p = PULL(t); s.left.position.x += p[0]; s.left.position.y += p[1]; s.left.position.z += p[2]; s.left.rotation.z += 0.12 * grip; s.left.rotation.x -= 0.1 * grip;
  g.close(grip); for (let f = 0; f < 5; f++) if (grip < 0.02) for (let k = 0; k < 3; k++) s.palm.bend(f, k, 0.05 * noise(t * 1.2, f + 20));
  g.hold(ss(t, 2.55, SENTUH), grip + 0.03 * ss(t, 7.7, 7.95), -ss(t, 5.7, 6.05) + 2 * ss(t, 6.1, 6.85) - ss(t, 7.0, 7.4), t); const w = s.elbows(); return { w, touch: g.touch };
}
