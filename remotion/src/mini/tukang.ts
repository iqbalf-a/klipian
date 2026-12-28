/* The men of look mini (DESIGN-mini.md): where a man stands and what he does (`Key`, `poseOf`), and what he is made of (`builder`). "BALOK MAINAN" is the look's man, chosen by ian 2026-12-26 out of twelve kinds. */
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, hash } from "../blocky/lowpoly.ts";
import { TAU, V, mix, seg, smooth, std, tube, type P3 } from "./alat.ts";

export type Act = "up" | "idle" | "cheer" | "push" | "pull" | "hug" | "fly" | "duck" | "hold" | "sit";
export type Key = [number, P3, number, Act, number?];                       // time, place, turn, act from here on, height of the hop that ends here
export const lerp3 = (a: number[], b: number[], u: number) => a.map((x, i) => mix(x, b[i], u)) as P3;

/** where a builder stands at `t` and what the body does: moves `g`, gives back the pose that every kind of figure draws in its own way. `drop`: the moment a load lands on hands that are "up" */
export function poseOf(g: T.Group, i: number, t: number, keys: Key[], drop = NaN) {
  let k = 0; while (k < keys.length - 1 && t >= keys[k + 1][0]) k++;
  const [at, p, turn, act] = keys[k], n = keys[k + 1], dist = n ? Math.hypot(n[1][0] - p[0], n[1][1] - p[1], n[1][2] - p[2]) : 0, dur = n ? Math.min(n[0] - at, n[4] ? 0.55 : Math.max(0.25, dist / 2.6)) : 1, m = n ? seg(t, n[0] - dur, n[0]) : 0, moving = m > 0 && m < 1 && dist > 0.05, w = moving ? Math.sin(TAU * 3 * t + i) : 0, hop = n?.[4] ?? 0;
  const b = Math.sin(TAU * t + i * 1.9), fast = Math.sin(TAU * 7 * t + i * 2), cheer = act === "cheer" && !moving ? 0.1 * Math.abs(Math.sin(TAU * t + (i % 2) * 1.57)) : 0, pos = n ? lerp3(p, n[1], hop ? m : smooth(m)) : p;
  g.position.set(pos[0], pos[1] + 4 * hop * m * (1 - m) + cheer, pos[2]); let da = n ? n[2] - turn : 0; da -= Math.round(da / TAU) * TAU; g.rotation.set(hop > 1.5 && moving ? TAU * m : 0, turn + da * m, 0);
  const crouch = act === "duck" ? 0.07 : act === "up" && t > drop - 0.6 && t < drop + 0.5 ? 0.02 + 0.012 * fast : act === "pull" ? 0.02 + 0.02 * b : 0;
  const A: [P3, P3] = moving && act !== "up" && act !== "fly" ? [[-0.03, -0.12, 0.1 * w], [0.03, -0.12, -0.1 * w]] : ({ up: [[0, 0.21, 0.04], [0, 0.21, 0.04]], idle: [[-0.05, -0.16, 0.02 * b], [0.05, -0.16, 0.02]], cheer: [[-0.07 - 0.03 * b, 0.2, 0], [0.07 + 0.03 * b, 0.2, 0]], push: [[0.02, 0.04 + 0.03 * b, 0.16], [-0.02, 0.02 - 0.03 * b, 0.16]], pull: [[0.03, 0.02, 0.15 - 0.04 * b], [-0.03, 0.05, 0.12 - 0.04 * b]], hug: [[0.055, 0.06, 0.14], [-0.055, 0.0, 0.14]], fly: [[-0.17, 0.06 * fast, 0], [0.17, -0.06 * fast, 0]], duck: [[0.03, 0.14, 0.02], [-0.03, 0.14, 0.02]], hold: [[0.03, 0.18, 0.08], [-0.03, 0.2, 0.08]], sit: [[-0.08 - 0.05 * b, 0.17, 0.05], [0.08 + 0.05 * b, 0.17, 0.05]] } as Record<Act, [P3, P3]>)[act];
  return { act, moving, w, b, fast, crouch, A };
}

type Limb = (a: T.Vector3, b: T.Vector3) => void;
/** Heights count from the hip. Stiff arms and legs hang down from their joint; soft ones are drawn between two points. */
type Rig = { grips?: T.Object3D[]; hip: number; sh: [number, number]; reach?: number; legX?: number; arms?: T.Object3D[]; legs?: T.Object3D[]; softArms?: [Limb, Limb, T.Object3D][]; softLegs?: [Limb, T.Object3D][]; hops?: boolean; still?: boolean; face?: (bad: boolean, blink: boolean, cheer: boolean) => void; extra?: (t: number, w: number) => void };
type Kit = ReturnType<typeof kit>;

const ORANGE = "#ff7a12", LIME = "#cfe62a", SKINS = ["#e3b18a", "#b97a50", "#8a5636"], YELLOW = "#ffd21f";
function kit(g: T.Group, i: number, civil?: string) {
  const top = new T.Group(); g.add(top);
  const add = (geo: T.BufferGeometry, m: T.Material, at: P3 = [0, 0, 0], p: T.Object3D = top) => { const x = new T.Mesh(geo, m); x.position.set(...at); x.castShadow = x.receiveShadow = true; p.add(x); return x; };
  const group = (at: P3 = [0, 0, 0], p: T.Object3D = top) => { const x = new T.Group(); x.position.set(...at); p.add(x); return x; };
  const box = (w: number, h: number, d: number, r: number, m: T.Material, at?: P3, p?: T.Object3D) => add(new RoundedBoxGeometry(w, h, d, 4, r), m, at, p);
  const ball = (r: number, m: T.Material, at?: P3, sc: P3 = [1, 1, 1], p?: T.Object3D) => { const x = add(new T.SphereGeometry(r, 32, 22), m, at, p); x.scale.set(...sc); return x; };
  const cyl = (a: number, b: number, h: number, m: T.Material, at?: P3, p?: T.Object3D, n = 32) => add(new T.CylinderGeometry(a, b, h, n), m, at, p);
  const lathe = (ps: [number, number][], m: T.Material, at?: P3, p?: T.Object3D) => add(new T.LatheGeometry(ps.map(([x, y]) => new T.Vector2(x, y)), 40), m, at, p);
  const ring = (r: number, w: number, m: T.Material, at?: P3, p?: T.Object3D) => { const x = add(new T.TorusGeometry(r, w, 10, 40), m, at, p); x.rotation.x = Math.PI / 2; return x; };
  const limb = (r: number, m: T.Material, bent?: (geo: T.BufferGeometry) => T.BufferGeometry): Limb => { const c = new T.CapsuleGeometry(r, 0.1, 8, 18), x = add(bent ? bent(c) : c, m, [0, 0, 0], g), up = V(0, 1, 0); return (a, b) => { const d = b.clone().sub(a), l = d.length(); x.position.copy(a).lerp(b, 0.5); x.scale.y = (l + 2 * r) / (0.1 + 2 * r); x.quaternion.setFromUnitVectors(up, d.normalize()); }; };
  const boss = i % 5 === 4, vest = civil ?? (i % 2 ? LIME : ORANGE);
  /** the safety helmet, sized to the head */
  const helmet = (r: number, y: number, m = std(boss ? "#ffffff" : YELLOW, 0.3, { clearcoat: 1 }), z = 0, p?: T.Object3D) => { const h = group([0, y, z], p); if (civil) { const hair = std(["#2b1a12", "#5b3a22", "#1c1714"][i % 3], 0.5); add(new T.SphereGeometry(r * 1.02, 36, 18, 0, TAU, 0, Math.PI * 0.5), hair, [0, 0, -r * 0.04], h); add(new T.SphereGeometry(r * 0.98, 30, 14, 0, Math.PI, 0, Math.PI), hair, [0, 0, -r * 0.12], h).rotation.y = Math.PI; return h; } add(new T.SphereGeometry(r, 36, 16, 0, TAU, 0, Math.PI / 2), m, [0, 0, 0], h); add(new T.CylinderGeometry(r * 1.17, r * 1.2, r * 0.13, 40), m, [0, 0, r * 0.05], h); for (const k of [-1, 0, 1]) add(new T.TorusGeometry(r * (1 - Math.abs(k) * 0.08), r * 0.07, 8, 28, Math.PI), m, [k * r * 0.4, 0, 0], h).rotation.y = Math.PI / 2; return h; };
  /** two eyes that blink and a mouth that smiles or gasps */
  const face = (o: { y: number; z: number; dx: number; r: number; my: number; mz: number; mr: number; white?: number; ink?: string; p?: T.Object3D; tall?: number; shine?: boolean; mouth?: boolean }) => {
    const ink = std(o.ink ?? "#1c1714", 0.25, { clearcoat: 1 }), wh = std("#ffffff", 0.2, { clearcoat: 1 }), eyes: T.Group[] = [];
    for (const x of [-1, 1]) { const e = group([x * o.dx, o.y, o.z], o.p); eyes.push(e); if (o.white) ball(o.white, wh, [0, 0, 0], [1, 1, 0.6], e); ball(o.r, ink, [0, 0, o.white ? o.white * 0.45 : 0], [1, o.tall ?? 1.2, 0.5], e); if (o.shine !== false) ball(o.r * 0.32, wh, [o.r * 0.32, o.r * 0.45, (o.white ? o.white * 0.45 : 0) + o.r * 0.42], [1, 1, 0.6], e); }
    if (o.mouth === false) return (bad: boolean, blink: boolean) => { eyes.forEach((e) => e.scale.set(bad ? 1.15 : 1, blink ? 0.12 : bad ? 1.15 : 1, 1)); };
    const smile = add(new T.TorusGeometry(o.mr, o.mr * 0.17, 8, 24, Math.PI), ink, [0, o.my + o.mr * 0.4, o.mz], o.p); smile.rotation.z = Math.PI; const gasp = ball(o.mr * 0.75, std("#6e2620", 0.5), [0, o.my, o.mz - o.mr * 0.15], [0.8, 1.15, 0.45], o.p);
    return (bad: boolean, blink: boolean, cheer: boolean) => { eyes.forEach((e) => e.scale.set(bad ? 1.15 : 1, blink ? 0.12 : bad ? 1.15 : 1, 1)); smile.visible = !bad; gasp.visible = bad; smile.scale.setScalar(cheer ? 1.3 : 1); };
  };
  return { g, top, i, boss, vest, civil, skin: SKINS[i % 3], add, group, box, ball, cyl, lathe, ring, limb, helmet, face };
}
const two = <X,>(f: (x: number) => X) => [-1, 1].map(f);
const dent = (a: number, f: number) => (geo: T.BufferGeometry) => { const p = geo.attributes.position, n = geo.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = a * (Math.sin(x * f + y * f * 0.6 + 1) * Math.sin(z * f * 0.8 - y * f * 0.5 + 2) + 0.5 * Math.sin(y * f * 1.7 + x * f)); p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d); } geo.computeVertexNormals(); return geo; };
const once = <X,>(f: () => X) => { let x: X | undefined; return () => (x ??= f()); };
const relief = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep: [number, number]) => { const t = canvasTex(w, h, draw, rep); t.colorSpace = T.NoColorSpace; return t; };
const thumbs = once(() => relief(512, 512, (g) => { g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512); for (let k = 0; k < 14; k++) { const x = hash(k, 1, 4) * 512, y = hash(k, 2, 4) * 512; for (let r = 5; r < 60; r += 7) { g.strokeStyle = r % 14 < 7 ? "rgba(30,30,30,.45)" : "rgba(225,225,225,.45)"; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, r, r * 1.35, k, 0, TAU); g.stroke(); } } }, [1, 1]));
const stitch = once(() => relief(64, 64, (g) => { g.fillStyle = "#202020"; g.fillRect(0, 0, 64, 64); g.lineCap = "round"; for (const k of [-1, 1]) { g.strokeStyle = "#f0f0f0"; g.lineWidth = 19; g.beginPath(); g.moveTo(32 + k * 21, 8); g.lineTo(32 + k * 7, 54); g.stroke(); g.strokeStyle = "#a0a0a0"; g.lineWidth = 3; for (const q of [-5, 3]) { g.beginPath(); g.moveTo(32 + k * 21 + q, 8); g.lineTo(32 + k * 7 + q, 54); g.stroke(); } } }, [22, 13]));
const grain = once(() => canvasTex(256, 256, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256); for (let k = 0; k < 34; k++) { g.strokeStyle = `rgba(120,66,24,${0.1 + 0.22 * hash(k, 1, 6)})`; g.lineWidth = 1 + 2.5 * hash(k, 2, 6); g.beginPath(); const x = hash(k, 3, 6) * 256; g.moveTo(x, 0); g.bezierCurveTo(x + 14, 80, x - 14, 170, x + 5, 256); g.stroke(); } }, [2, 1]));
const flute = once(() => relief(64, 16, (g) => { const d = g.createLinearGradient(0, 0, 64, 0); d.addColorStop(0, "#555"); d.addColorStop(0.5, "#aaa"); d.addColorStop(1, "#555"); g.fillStyle = d; g.fillRect(0, 0, 64, 16); }, [9, 1]));

const KIND: Record<string, (k: Kit) => Rig> = {
  // a toy-brick man: every part a stiff block that turns in its joint
  "BALOK MAINAN"(k) {
    const pl = (c: string) => std(c, 0.45, { clearcoat: 0.35, clearcoatRoughness: 0.3, specularIntensity: 0.6 }), yellow = pl("#ffcf24"), v = pl(k.vest), navy = pl(k.civil ? ["#2456a6", "#4a4f58", "#6b4a33"][k.i % 3] : "#2456a6"), grey = pl(k.civil ?? "#f4f6f6"), ink = std("#1c1714", 0.4);
    k.box(0.166, 0.036, 0.082, 0.006, navy, [0, 0.0, 0]);
    const legs = two((x) => { const l = k.group([x * 0.0425, 0, 0], k.g); k.box(0.079, 0.135, 0.076, 0.006, navy, [0, -0.082, 0], l); k.box(0.079, 0.03, 0.108, 0.006, navy, [0, -0.15, 0.016], l); const c = k.cyl(0.038, 0.038, 0.079, navy, [0, -0.012, 0], l); c.rotation.z = Math.PI / 2; return l; });
    const sh = new T.Shape(); sh.moveTo(-0.08, 0); sh.lineTo(0.08, 0); sh.lineTo(0.06, 0.148); sh.lineTo(-0.06, 0.148); const body = k.add(new T.ExtrudeGeometry(sh, { depth: 0.066, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 3 }), v, [0, 0.022, -0.033]); void body;
    for (const z of [-1, 1]) { for (const x of [-1, 1]) k.box(0.014, 0.142, 0.002, 0.0008, grey, [x * 0.036, 0.098, z * 0.0386]).rotation.z = x * 0.07; k.box(0.148, 0.015, 0.002, 0.0008, grey, [0, 0.062, z * 0.0386]); } k.box(0.004, 0.142, 0.002, 0.0008, ink, [0, 0.098, 0.0386]); k.box(0.05, 0.024, 0.002, 0.0008, navy, [0.0, 0.0, 0.0425]);
    k.cyl(0.026, 0.026, 0.02, yellow, [0, 0.18, 0]); k.lathe([[0, 0], [0.043, 0], [0.05, 0.008], [0.05, 0.072], [0.043, 0.08], [0, 0.08]], yellow, [0, 0.187, 0]);
    const face = k.face({ y: 0.234, z: 0.0485, dx: 0.019, r: 0.0072, my: 0.208, mz: 0.0485, mr: 0.015 }); for (const x of [-1, 1]) k.box(0.016, 0.004, 0.003, 0.001, ink, [x * 0.02, 0.2505, 0.046]).rotation.set(0, x * 0.4, -x * 0.15);
    k.helmet(0.0585, 0.257);
    const grips: T.Object3D[] = [];
    const arms = two((x) => { const a = k.group([x * 0.077, 0.148, 0]); k.add(tube([V(0, 0.006, 0), V(x * 0.014, -0.035, 0), V(x * 0.016, -0.07, 0.012), V(x * 0.016, -0.1, 0.028)], 0.025, false, 18), v, [0, 0, 0], a); k.ball(0.026, v, [0, 0.006, 0], [1, 1, 1], a); const h = k.group([x * 0.016, -0.106, 0.032], a); h.rotation.x = -0.5; k.cyl(0.0135, 0.0135, 0.03, yellow, [0, 0, 0], h); const c = k.add(new T.TorusGeometry(0.0215, 0.009, 10, 24, Math.PI * 1.5), yellow, [0, -0.032, 0], h); c.rotation.z = -Math.PI / 4; c.scale.z = 1.6; grips.push(c); return a; });
    return { hip: 0.166, legX: 0, sh: [0.077, 0.148], arms, legs, face, grips };
  },
  // a turned wooden peg, painted by hand; it has no legs and hops
  "PASAK KAYU"(k) {
    const wood = std(["#f6d3a2", "#d9a066", "#a9703f"][k.i % 3], 0.55, { map: grain(), clearcoat: 0.3 }), paint = (c: string) => std(c, 0.5, { clearcoat: 0.35, clearcoatRoughness: 0.4 }), v = paint(k.vest), navy = paint("#34557e"), white = paint("#ffffff"), red = std("#e98a78", 0.8);
    k.lathe([[0, 0], [0.085, 0], [0.092, 0.008], [0.093, 0.1], [0, 0.1]], navy); k.lathe([[0.0935, 0.09], [0.094, 0.13], [0.086, 0.2], [0.068, 0.25], [0.042, 0.276], [0, 0.285]], v); for (const [y, r] of [[0.118, 0.0945], [0.172, 0.0905]]) k.ring(r, 0.0065, white, [0, y, 0]).scale.z = 1.5;
    k.ball(0.082, wood, [0, 0.345, 0], [1, 0.97, 1]); const face = k.face({ y: 0.348, z: 0.077, dx: 0.027, r: 0.0095, my: 0.322, mz: 0.0775, mr: 0.013, shine: false }); for (const x of [-1, 1]) k.ball(0.013, red, [x * 0.05, 0.327, 0.0605], [1, 0.8, 0.3]).rotation.y = x * 0.7;
    k.helmet(0.0855, 0.368, paint(k.boss ? "#ffffff" : YELLOW));
    const arms = two((x) => { const a = k.group([x * 0.084, 0.215, 0]); k.ball(0.019, v, [0, 0, 0], [1, 1, 1], a); k.cyl(0.0125, 0.0125, 0.12, wood, [x * 0.006, -0.062, 0], a); k.ball(0.023, wood, [x * 0.006, -0.128, 0], [1, 1, 1], a); return a; });
    return { hip: 0.0, sh: [0.084, 0.215], arms, hops: true, face };
  },
  // plasticine with thumb prints, thick and a little crooked
  "PLASTISIN"(k) {
    const clay = (c: string) => std(c, 0.55, { bumpMap: thumbs(), bumpScale: 2.2, clearcoat: 0.15, clearcoatRoughness: 0.6, sheen: 0.3 }), v = clay(k.vest === LIME ? "#a9cf2f" : "#ef6b1e"), sk = clay(["#f0b48c", "#bd7a4e", "#8d5535"][k.i % 3]), navy = clay("#2f5a94"), white = clay("#fbf5e6"), boot = clay("#5a3a28"), hat = clay(k.boss ? "#fbf7ee" : "#f7c21f"), d = dent(0.0035, 38);
    const lump = (r: number, m: T.Material, at: P3, sc: P3) => { const x = k.add(d(new T.SphereGeometry(r, 44, 30)), m, at); x.scale.set(...sc); return x; };
    lump(0.09, v, [0, 0.09, 0], [1, 1.12, 0.86]); lump(0.086, navy, [0, 0.022, 0], [1.02, 0.62, 0.9]); for (const x of [-1, 1]) k.add(d(tube([V(x * 0.036, 0.035, 0.077), V(x * 0.042, 0.09, 0.084), V(x * 0.036, 0.155, 0.062)], 0.008)), white); k.add(d(tube(Array.from({ length: 16 }, (_, j) => V(0.0915 * Math.cos((j / 16) * TAU), 0.078, 0.079 * Math.sin((j / 16) * TAU))), 0.0085, true)), white);
    lump(0.083, sk, [0, 0.24, 0], [1.05, 1, 0.96]); lump(0.02, sk, [0, 0.232, 0.083], [1.1, 1, 0.9]); for (const x of [-1, 1]) lump(0.02, sk, [x * 0.088, 0.24, 0], [0.7, 1, 0.8]);
    const face = k.face({ y: 0.262, z: 0.069, dx: 0.028, r: 0.011, white: 0.024, my: 0.198, mz: 0.071, mr: 0.018 }); const h = k.group([0, 0.278, -0.004]); h.rotation.z = 0.06; k.add(d(new T.SphereGeometry(0.089, 40, 18, 0, TAU, 0, Math.PI / 2)), hat, [0, 0, 0], h); k.add(d(new T.TorusGeometry(0.091, 0.012, 12, 44)), hat, [0, 0.004, 0.005], h).rotation.x = Math.PI / 2; k.add(d(tube([V(0, 0.0, 0.092), V(0, 0.066, 0.064), V(0, 0.092, 0), V(0, 0.066, -0.064), V(0, 0, -0.092)], 0.01)), hat, [0, 0, 0], h);
    return { hip: 0.125, sh: [0.082, 0.14], legX: 0.045, reach: 1, face, softArms: two(() => [k.limb(0.025, v, d), k.limb(0.022, sk, d), k.add(d(new T.SphereGeometry(0.032, 24, 18)), sk, [0, 0, 0], k.g)]), softLegs: two(() => { const s = k.add(d(new T.SphereGeometry(0.04, 26, 18)), boot, [0, 0, 0], k.g); s.scale.set(0.9, 0.65, 1.35); return [k.limb(0.032, navy, d), s]; }) };
  },
  // a collector's figure: huge glossy head on a tiny body
  "KEPALA BESAR"(k) {
    const vin = (c: string) => std(c, 0.18, { clearcoat: 1, clearcoatRoughness: 0.08 }), sk = vin(["#ffd0ae", "#cf8d62", "#96603c"][k.i % 3]), v = vin(k.vest), navy = vin("#2b4a78"), white = vin("#ffffff"), blush = std("#ff8f86", 0.6, { transparent: true, opacity: 0.55 }), hair = vin("#3a2419");
    k.lathe([[0, -0.01], [0.055, -0.005], [0.064, 0.02], [0.056, 0.07], [0.042, 0.105], [0, 0.112]], v); k.ring(0.0605, 0.006, white, [0, 0.04, 0]); k.lathe([[0, -0.035], [0.056, -0.028], [0.063, 0.0], [0.063, 0.012], [0, 0.012]], navy); for (const x of [-1, 1]) k.add(tube([V(x * 0.028, 0.04, 0.0555), V(x * 0.028, 0.07, 0.05), V(x * 0.024, 0.098, 0.036)], 0.005), white);
    k.ball(0.138, sk, [0, 0.225, 0], [1.04, 0.92, 0.96]); k.ball(0.141, hair, [0, 0.236, -0.012], [1.035, 0.88, 0.94]); const face = k.face({ y: 0.212, z: 0.122, dx: 0.052, r: 0.0205, tall: 1.4, my: 0.168, mz: 0.122, mr: 0.013 }); for (const x of [-1, 1]) { k.ball(0.021, blush, [x * 0.087, 0.176, 0.101], [1, 0.65, 0.3]).rotation.y = x * 0.7; k.ball(0.024, sk, [x * 0.142, 0.215, 0], [0.5, 1, 0.8]); }
    k.helmet(0.1455, 0.268);
    return { hip: 0.088, sh: [0.05, 0.082], legX: 0.032, reach: 0.62, face, softArms: two(() => [k.limb(0.018, v), k.limb(0.017, v), k.ball(0.023, sk, [0, 0, 0], [1, 1, 1], k.g)]), softLegs: two(() => [k.limb(0.025, navy), k.ball(0.032, vin("#4a2f22"), [0, 0, 0], [0.95, 0.72, 1.35], k.g)]) };
  },
  // the painted people of a model railway: true proportions, matt paint
  "ORANG MAKET"(k) {
    const m = (c: string) => std(c, 0.92), sk = m(["#dca57f", "#a86b45", "#7c4c30"][k.i % 3]), v = m(k.vest === LIME ? "#c6da2c" : "#f0701a"), shirt = m(["#4d6f94", "#8b3d34", "#5d6b4a"][k.i % 3]), jeans = m("#34465f"), white = m("#e9ecea"), boot = m("#4a3526"), hair = m("#2a1d16"), belt = m("#3a2a1f");
    k.lathe([[0, -0.012], [0.041, -0.008], [0.047, 0.02], [0.044, 0.05], [0.052, 0.1], [0.055, 0.135], [0.046, 0.158], [0.018, 0.172], [0, 0.174]], v).scale.z = 0.66; k.lathe([[0.0, -0.028], [0.04, -0.022], [0.0465, 0.0], [0.0465, 0.01], [0, 0.01]], jeans).scale.z = 0.72; k.ring(0.0462, 0.0055, belt, [0, 0.014, 0]).scale.y = 0.68; k.ring(0.0475, 0.005, white, [0, 0.062, 0]).scale.y = 0.67;
    for (const x of [-1, 1]) for (const z of [-1, 1]) k.add(tube([V(x * 0.022, 0.022, z * 0.0315), V(x * 0.024, 0.09, z * 0.034), V(x * 0.022, 0.15, z * 0.0275)], 0.0042), white); k.cyl(0.0155, 0.018, 0.03, sk, [0, 0.182, 0]);
    k.ball(0.0325, sk, [0, 0.222, 0], [0.86, 1.16, 0.98]); k.ball(0.0335, hair, [0, 0.228, -0.006], [0.87, 1.0, 0.95]); k.ball(0.0062, sk, [0, 0.217, 0.033], [0.8, 1.4, 1]); for (const x of [-1, 1]) k.ball(0.007, sk, [x * 0.028, 0.22, 0], [0.5, 1.2, 0.8]); const face = k.face({ y: 0.2255, z: 0.0295, dx: 0.0105, r: 0.0032, my: 0.202, mz: 0.0285, mr: 0.0065, shine: false });
    k.helmet(0.036, 0.236, m(k.boss ? "#f4f4ee" : "#f0be22"));
    return { hip: 0.225, sh: [0.056, 0.14], legX: 0.03, reach: 0.78, face, softArms: two(() => [k.limb(0.0165, shirt), k.limb(0.0135, shirt), k.ball(0.0145, sk, [0, 0, 0], [0.8, 1.2, 0.8], k.g)]), softLegs: two(() => [k.limb(0.0215, jeans), k.box(0.03, 0.026, 0.066, 0.011, boot, [0, 0, 0], k.g)]) };
  },
  // one colour of moulded plastic on a stand, seam and all
  "TENTARA PLASTIK"(k) {
    const c = k.boss ? "#e8e4d6" : k.i % 2 ? "#5f8f35" : "#ea6a1b", m = std(c, 0.42, { clearcoat: 0.45, clearcoatRoughness: 0.35, sheen: 0.4, sheenColor: new T.Color(c) });
    const base = k.group([0, 0, 0], k.g); k.cyl(0.115, 0.122, 0.014, m, [0, 0.007, 0], base).scale.z = 0.72; const legs = two((x) => { const l = k.group([0, 0, 0], k.g); k.add(tube([V(x * 0.028, 0.21, 0), V(x * 0.05, 0.12, 0.022 * x), V(x * 0.055, 0.04, 0.012 * x)], 0.026, false, 16), m, [0, 0, 0], l); k.box(0.042, 0.038, 0.082, 0.014, m, [x * 0.056, 0.03, 0.012 * x + 0.014], l); return l; }); void legs;
    k.lathe([[0, -0.03], [0.045, -0.022], [0.052, 0.0], [0.046, 0.04], [0.06, 0.11], [0.05, 0.145], [0.02, 0.16], [0, 0.162]], m).scale.z = 0.72; k.ring(0.05, 0.008, m, [0, 0.022, 0]).scale.y = 0.74; for (const x of [-0.035, 0.034]) k.box(0.026, 0.03, 0.018, 0.005, m, [x, 0.012, 0.034]); for (const x of [-1, 1]) k.add(tube([V(x * 0.024, 0.03, 0.034), V(x * 0.028, 0.1, 0.042), V(x * 0.026, 0.145, 0.028)], 0.0065), m);
    k.cyl(0.018, 0.022, 0.03, m, [0, 0.168, 0]); k.ball(0.042, m, [0, 0.208, 0], [0.9, 1.1, 0.98]); k.ball(0.009, m, [0, 0.202, 0.043], [0.8, 1.3, 1]); k.box(0.052, 0.009, 0.014, 0.004, m, [0, 0.222, 0.036]); k.box(0.024, 0.006, 0.01, 0.003, m, [0, 0.184, 0.038]); for (const x of [-1, 1]) k.ball(0.0062, std("#000000", 0.9, { transparent: true, opacity: 0.35 }), [x * 0.0145, 0.2115, 0.0385], [1, 0.8, 0.4]); k.helmet(0.049, 0.224, m);
    return { hip: 0.205, sh: [0.062, 0.128], still: true, hops: true, softArms: two(() => [k.limb(0.0225, m), k.limb(0.0195, m), k.ball(0.024, m, [0, 0, 0], [0.9, 1.1, 0.9], k.g)]) };
  },
  // a wind-up tin robot, scratched paint, lamp eyes, key in the back
  "ROBOT KALENG"(k) {
    const tin = (c: string) => std(c, 0.34, { metalness: 0.55, clearcoat: 0.8, clearcoatRoughness: 0.25 }), v = tin(k.vest === LIME ? "#a8c41f" : "#f0691a"), steel = std("#bfc8cd", 0.28, { metalness: 0.9 }), dark = std("#2b3034", 0.5, { metalness: 0.4 }), brass = std("#c8922e", 0.35, { metalness: 0.85 }), glow = std("#ffe9a0", 0.2, { emissive: "#ffc436", emissiveIntensity: 1.6 }), red = std("#ff4030", 0.2, { emissive: "#ff2010", emissiveIntensity: 0.9 });
    k.box(0.156, 0.15, 0.106, 0.012, v, [0, 0.085, 0]); k.box(0.1, 0.066, 0.008, 0.003, steel, [0, 0.105, 0.0545]); k.cyl(0.021, 0.021, 0.008, std("#fffbe8", 0.3), [-0.024, 0.106, 0.0595]).rotation.x = Math.PI / 2; const needle = k.box(0.003, 0.017, 0.002, 0.0008, red, [-0.024, 0.11, 0.0648]); for (const [x, y, m] of [[0.016, 0.119, red], [0.036, 0.119, glow], [0.016, 0.096, brass], [0.036, 0.096, brass]] as [number, number, T.Material][]) k.ball(0.0068, m, [x, y, 0.0595]); for (const x of [-1, 1]) for (const y of [0.022, 0.148]) k.ball(0.0055, steel, [x * 0.066, y, 0.0535], [1, 1, 0.6]);
    k.cyl(0.026, 0.026, 0.03, dark, [0, 0.172, 0]); k.box(0.118, 0.094, 0.092, 0.012, steel, [0, 0.232, 0]); for (let j = 0; j < 5; j++) k.box(0.006, 0.018, 0.003, 0.001, dark, [-0.022 + j * 0.011, 0.204, 0.0465]); const eyes = two((x) => { k.cyl(0.0215, 0.0215, 0.012, dark, [x * 0.028, 0.243, 0.0475]).rotation.x = Math.PI / 2; return k.ball(0.0165, glow, [x * 0.028, 0.243, 0.0535], [1, 1, 0.5]); }); for (const x of [-1, 1]) { const e = k.cyl(0.018, 0.021, 0.016, brass, [x * 0.066, 0.235, 0]); e.rotation.z = Math.PI / 2; }
    k.helmet(0.0665, 0.28, std(k.boss ? "#ffffff" : YELLOW, 0.3, { metalness: 0.3, clearcoat: 1 })); const lamp = k.ball(0.0115, red, [0, 0.36, 0]); k.cyl(0.004, 0.004, 0.02, steel, [0, 0.346, 0]);
    const wind = k.group([0, 0.09, -0.062]); k.cyl(0.006, 0.006, 0.04, brass, [0, 0, -0.012], wind).rotation.x = Math.PI / 2; for (const x of [-1, 1]) k.add(new T.TorusGeometry(0.018, 0.0065, 10, 26), brass, [x * 0.021, 0, -0.034], wind);
    const arms = two((x) => { const a = k.group([x * 0.09, 0.132, 0]); k.ball(0.022, steel, [0, 0, 0], [1, 1, 1], a); for (let j = 0; j < 5; j++) { const r = k.add(new T.TorusGeometry(0.0125, 0.0058, 8, 22), j % 2 ? dark : steel, [x * 0.006, -0.026 - j * 0.0105, 0], a); r.rotation.x = Math.PI / 2; } k.box(0.034, 0.046, 0.034, 0.007, v, [x * 0.006, -0.095, 0], a); for (const q of [-1, 1]) k.add(tube([V(x * 0.006 + q * 0.008, -0.116, 0), V(x * 0.006 + q * 0.021, -0.13, 0), V(x * 0.006 + q * 0.009, -0.151, 0)], 0.0055), steel, [0, 0, 0], a); return a; });
    const legs = two((x) => { const l = k.group([x * 0.042, 0, 0], k.g); k.cyl(0.017, 0.017, 0.09, steel, [0, -0.035, 0], l); k.ring(0.0195, 0.005, dark, [0, -0.03, 0], l); k.box(0.066, 0.042, 0.1, 0.011, v, [0, -0.088, 0.012], l); k.box(0.068, 0.012, 0.104, 0.004, dark, [0, -0.107, 0.012], l); return l; });
    return { hip: 0.113, sh: [0.09, 0.132], arms, legs, face: (bad, blink) => { eyes.forEach((e) => e.scale.set(bad ? 1.2 : 1, blink ? 0.12 : bad ? 1.2 : 1, 0.5)); }, extra: (t) => { wind.rotation.z = -TAU * 0.55 * t; needle.rotation.z = 0.7 * Math.sin(t * 9); (lamp.material as T.MeshPhysicalMaterial).emissiveIntensity = 0.7 + 0.9 * Math.max(0, Math.sin(TAU * 1.5 * t)); } };
  },
  // a crocheted doll with button eyes
  "BONEKA RAJUT"(k) {
    const yarn = (c: string) => std(c, 1, { bumpMap: stitch(), bumpScale: 7, sheen: 1, sheenRoughness: 0.6, sheenColor: new T.Color(c).lerp(new T.Color("#ffffff"), 0.4) }), v = yarn(k.vest === LIME ? "#bfd62b" : "#f2752a"), sk = yarn(["#efc09a", "#c08457", "#94603c"][k.i % 3]), navy = yarn("#3c5f91"), white = yarn("#fbf6ea"), hat = yarn(k.boss ? "#fbf8f0" : "#f6c62c"), btn = std("#241c18", 0.25, { clearcoat: 1 }), thread = std("#a3483c", 0.9), blush = std("#f0897c", 1, { transparent: true, opacity: 0.6 });
    k.ball(0.082, v, [0, 0.07, 0], [1, 1.12, 0.9]); k.ball(0.08, navy, [0, 0.018, 0], [1.02, 0.72, 0.94]); k.ring(0.0825, 0.009, white, [0, 0.062, 0]).scale.y = 0.91; for (const x of [-1, 1]) k.add(tube([V(x * 0.034, 0.068, 0.073), V(x * 0.036, 0.11, 0.066), V(x * 0.03, 0.142, 0.044)], 0.0085), white);
    k.ball(0.098, sk, [0, 0.224, 0], [1.05, 0.94, 0.98]); for (const x of [-1, 1]) { k.cyl(0.0165, 0.0165, 0.007, btn, [x * 0.038, 0.226, 0.0905]).rotation.set(Math.PI / 2, 0, -x * 0.35); k.add(new T.TorusGeometry(0.0145, 0.0028, 8, 24), btn, [x * 0.039, 0.226, 0.0945]).rotation.y = x * 0.35; for (const q of [-1, 1]) k.ball(0.0024, white, [x * 0.039 + q * 0.0045, 0.226, 0.0955]); k.ball(0.018, blush, [x * 0.066, 0.2, 0.073], [1, 0.65, 0.35]).rotation.y = x * 0.7; }
    const smile = k.add(tube([V(-0.018, 0.2, 0.0945), V(0, 0.189, 0.0955), V(0.018, 0.2, 0.0945)], 0.0028), thread), gasp = k.add(new T.TorusGeometry(0.009, 0.003, 8, 22), thread, [0, 0.193, 0.0945]);
    const h = k.group([0, 0.258, 0]); k.add(new T.SphereGeometry(0.104, 40, 18, 0, TAU, 0, Math.PI / 2), hat, [0, 0, 0], h).scale.y = 0.86; k.ring(0.105, 0.014, hat, [0, 0.0, 0.004], h); k.ball(0.022, hat, [0, 0.096, 0], [1, 0.9, 1], h);
    return { hip: 0.098, sh: [0.07, 0.112], legX: 0.042, reach: 0.82, face: (bad) => { smile.visible = !bad; gasp.visible = bad; }, softArms: two(() => [k.limb(0.024, v), k.limb(0.023, v), k.ball(0.029, sk, [0, 0, 0], [1, 1, 1], k.g)]), softLegs: two(() => [k.limb(0.03, navy), k.ball(0.037, yarn("#8a5a3c"), [0, 0, 0], [0.95, 0.72, 1.3], k.g)]) };
  },
  // real builders of the small world: ants
  "SEMUT PEKERJA"(k) {
    const sh = (c: string) => std(c, 0.22, { clearcoat: 1, clearcoatRoughness: 0.12 }), body = sh(["#8e2f1c", "#6e2416", "#a5401f"][k.i % 3]), leg = sh("#4a1a10"), v = std(k.vest, 0.7), white = std("#f6f8f8", 0.4);
    k.ball(0.074, body, [0, -0.02, -0.105], [0.94, 0.9, 1.35]).rotation.x = 0.55; for (const [z, r] of [[-0.085, 0.066], [-0.125, 0.0665], [-0.16, 0.054]]) { const q = k.add(new T.TorusGeometry(r, 0.0045, 8, 36), leg, [0, -0.02 - (z + 0.105) * -0.6, z]); q.rotation.x = 0.55; } k.ball(0.022, body, [0, 0.02, -0.03]);
    k.ball(0.052, v, [0, 0.08, 0], [0.96, 1.25, 0.86]); k.ball(0.046, body, [0, 0.026, -0.004], [0.95, 0.8, 0.85]); k.ring(0.05, 0.0055, white, [0, 0.068, 0]).scale.y = 0.88; for (const x of [-1, 1]) k.add(tube([V(x * 0.021, 0.07, 0.0425), V(x * 0.022, 0.1, 0.042), V(x * 0.018, 0.135, 0.021)], 0.0048), white);
    k.ball(0.078, body, [0, 0.21, 0.008], [1.06, 0.94, 0.9]); const face = k.face({ y: 0.218, z: 0.06, dx: 0.036, r: 0.0125, white: 0.029, my: 0.172, mz: 0.068, mr: 0.013, ink: "#160a06" }); for (const x of [-1, 1]) k.add(tube([V(x * 0.03, 0.163, 0.06), V(x * 0.036, 0.15, 0.078), V(x * 0.016, 0.143, 0.09)], 0.006), leg);
    k.helmet(0.0775, 0.24, undefined, 0.002); const feel = two((x) => { const a = k.group([x * 0.034, 0.292, 0.045]); k.add(tube([V(0, 0, 0), V(x * 0.022, 0.05, 0.01), V(x * 0.03, 0.075, 0.035), V(x * 0.036, 0.074, 0.075)], 0.0045), leg, [0, 0, 0], a); k.ball(0.0085, leg, [x * 0.036, 0.074, 0.078], [1, 1, 1], a); return a; });
    const mid = two((x) => { const a = k.group([x * 0.044, 0.05, 0]); k.add(tube([V(0, 0, 0), V(x * 0.05, -0.012, 0.012), V(x * 0.062, -0.058, 0.026)], 0.0085), leg, [0, 0, 0], a); k.ball(0.0125, leg, [x * 0.062, -0.062, 0.027], [1, 1, 1], a); return a; });
    return { hip: 0.18, sh: [0.05, 0.112], legX: 0.036, reach: 1, face, softArms: two(() => [k.limb(0.011, leg), k.limb(0.0095, leg), k.ball(0.0155, leg, [0, 0, 0], [1, 1, 1], k.g)]), softLegs: two(() => [k.limb(0.0135, leg), k.ball(0.022, leg, [0, 0, 0], [0.9, 0.6, 1.5], k.g)]), extra: (t, w) => { feel.forEach((a, j) => (a.rotation.z = 0.12 * Math.sin(t * 7 + j * 2 + k.i))); mid.forEach((a, j) => (a.rotation.x = 0.35 * Math.sin(t * 5 + j * Math.PI + k.i) + 0.3 * w)); } };
  },
  // penguins: who else would look after an ice block
  "PINGUIN PROYEK"(k) {
    const f = (c: string) => std(c, 0.5, { sheen: 0.6, sheenColor: new T.Color("#8fb0d8"), clearcoat: 0.2 }), black = f(["#22304a", "#1b2438", "#2c3a52"][k.i % 3]), white = std("#fbfaf4", 0.6), beak = std("#ff9a1f", 0.4, { clearcoat: 0.6 }), v = std(k.vest, 0.7), strip = std("#f4f7f8", 0.35), blush = std("#ff9d92", 0.8, { transparent: true, opacity: 0.6 });
    k.lathe([[0, 0], [0.075, 0.004], [0.112, 0.045], [0.118, 0.1], [0.1, 0.17], [0.09, 0.22], [0.093, 0.27], [0.083, 0.325], [0.045, 0.362], [0, 0.37]], black); k.ball(0.1, white, [0, 0.105, 0.03], [0.94, 1.0, 0.92]);
    k.lathe([[0.1195, 0.092], [0.1185, 0.115], [0.107, 0.158], [0.096, 0.2], [0.09, 0.208]], v).scale.z = 1.06; k.ring(0.1165, 0.0065, strip, [0, 0.128, 0]).scale.y = 1.08; for (const x of [-1, 1]) { k.ball(0.043, white, [x * 0.032, 0.272, 0.056], [1, 1.12, 0.85]); k.ball(0.014, blush, [x * 0.056, 0.246, 0.081], [1, 0.7, 0.4]).rotation.y = x * 0.6; }
    const face = k.face({ y: 0.283, z: 0.092, dx: 0.032, r: 0.0125, my: 0, mz: 0, mr: 0.01, mouth: false }), up = k.add(new T.ConeGeometry(0.021, 0.055, 24), beak, [0, 0.257, 0.112]), low = k.add(new T.ConeGeometry(0.016, 0.04, 24), beak, [0, 0.247, 0.104]); up.rotation.x = low.rotation.x = Math.PI / 2; up.scale.z = 0.62; low.scale.z = 0.5; k.helmet(0.0925, 0.318);
    const arms = two((x) => { const a = k.group([x * 0.1, 0.196, 0]); k.ball(0.068, black, [x * 0.008, -0.062, 0], [0.26, 1.1, 0.56], a); return a; }), legs = two((x) => { const l = k.group([x * 0.048, 0, 0], k.g); for (const q of [-1, 0, 1]) k.ball(0.016, beak, [q * 0.017, 0.0, 0.055 + (q ? 0 : 0.012)], [0.95, 0.6, 2.1], l).rotation.y = q * 0.35; return l; }); k.ball(0.03, black, [0, 0.03, -0.105], [0.9, 0.5, 1.4]).rotation.x = 0.4;
    return { hip: 0.012, sh: [0.1, 0.196], arms, legs, hops: true, face: (bad, blink, cheer) => { face(bad, blink, cheer); low.rotation.x = Math.PI / 2 + (bad || cheer ? 0.45 : 0); low.position.y = bad || cheer ? 0.24 : 0.249; } };
  },
  // cut from a parcel, face drawn with a marker
  "ORANG KARDUS"(k) {
    const card = (c: string) => std(c, 0.95, { bumpMap: flute(), bumpScale: 0.6 }), a0 = card("#b98548"), edge = std("#8f6231", 1), tape = std("#e8d9a8", 0.3, { transparent: true, opacity: 0.85, clearcoat: 0.8 }), ink = std("#1d1a18", 0.8), paper = std(k.vest, 0.9), white = std("#f7f5ee", 0.9);
    const carton = (w: number, h: number, d: number, at: P3, p?: T.Object3D) => { const g = k.group(at, p); k.box(w, h, d, 0.003, a0, [0, 0, 0], g); for (const y of [-1, 1]) k.box(w + 0.003, 0.005, d + 0.003, 0.001, edge, [0, (y * h) / 2, 0], g); return g; };
    carton(0.142, 0.15, 0.09, [0, 0.085, 0]); for (const z of [-1, 1]) { for (const x of [-1, 1]) k.box(0.036, 0.142, 0.004, 0.001, paper, [x * 0.047, 0.085, z * 0.0465]); for (const x of [-1, 1]) k.box(0.01, 0.142, 0.005, 0.001, white, [x * 0.045, 0.085, z * 0.047]); k.box(0.143, 0.013, 0.005, 0.001, white, [0, 0.055, z * 0.0475]); }
    carton(0.172, 0.14, 0.132, [0, 0.242, 0]).rotation.z = 0.02; k.box(0.03, 0.144, 0.1355, 0.001, tape, [0.058, 0.242, 0]); k.box(0.028, 0.02, 0.002, 0.0008, std("#b03a2e", 0.9), [-0.06, 0.2, 0.0665]); const face = k.face({ y: 0.256, z: 0.067, dx: 0.032, r: 0.0125, tall: 1.3, my: 0.222, mz: 0.0675, mr: 0.018, shine: false }); for (const x of [-1, 1]) k.box(0.022, 0.0045, 0.002, 0.0008, ink, [x * 0.034, 0.282, 0.0665]).rotation.z = -x * 0.2;
    k.helmet(0.088, 0.312, std(k.boss ? "#f7f5ee" : "#f3c21f", 0.85));
    const arms = two((x) => { const a = k.group([x * 0.086, 0.142, 0]); carton(0.034, 0.105, 0.036, [0, -0.05, 0], a); k.box(0.028, 0.034, 0.03, 0.003, edge, [0, -0.115, 0], a); k.cyl(0.009, 0.009, 0.006, std("#c8922e", 0.35, { metalness: 0.85 }), [x * 0.019, 0, 0], a).rotation.z = Math.PI / 2; return a; }), legs = two((x) => { const l = k.group([x * 0.037, 0, 0], k.g); carton(0.052, 0.085, 0.056, [0, -0.04, 0], l); carton(0.056, 0.03, 0.088, [0, -0.093, 0.013], l); return l; });
    return { hip: 0.11, sh: [0.086, 0.142], arms, legs, face };
  },
  // a bolt with nuts for shoes and wire for arms
  "BAUT DAN MUR"(k) {
    const steel = std(["#c3cbd0", "#d0a653", "#b98a6a"][k.i % 3], 0.26, { metalness: 0.92 }), dark = std("#737c82", 0.35, { metalness: 0.9 }), wire = std(k.vest, 0.4, { clearcoat: 0.6 }), hex = (r: number, h: number, m: T.Material, at: P3, p?: T.Object3D) => k.cyl(r, r, h, m, at, p, 6);
    k.cyl(0.046, 0.046, 0.19, steel, [0, 0.075, 0]); for (let j = 0; j < 13; j++) { const q = k.ring(0.0475, 0.0046, steel, [0, -0.012 + j * 0.0135, 0]); q.rotation.y = 0.07; } hex(0.08, 0.044, dark, [0, 0.045, 0]); k.ring(0.049, 0.006, steel, [0, 0.067, 0]); k.lathe([[0.049, 0.09], [0.054, 0.092], [0.054, 0.128], [0.049, 0.13]], wire);
    const head = hex(0.094, 0.098, steel, [0, 0.215, 0]); head.rotation.y = Math.PI / 6; k.lathe([[0, 0], [0.08, 0], [0.074, 0.012], [0, 0.014]], steel, [0, 0.264, 0]); k.cyl(0.075, 0.08, 0.01, steel, [0, 0.163, 0]);
    const face = k.face({ y: 0.23, z: 0.081, dx: 0.028, r: 0.0125, white: 0.027, my: 0.188, mz: 0.082, mr: 0.015 }); k.helmet(0.088, 0.262);
    return { hip: 0.115, sh: [0.05, 0.11], legX: 0.036, reach: 1, face, softArms: two(() => [k.limb(0.0095, wire), k.limb(0.0095, wire), k.ball(0.021, dark, [0, 0, 0], [1, 1, 1], k.g)]), softLegs: two(() => { const s = k.group([0, 0, 0], k.g); hex(0.04, 0.036, dark, [0, 0, 0], s); k.ring(0.022, 0.006, steel, [0, 0.018, 0], s); return [k.limb(0.0115, wire), s]; }) };
  },
};
export const KINDS = Object.keys(KIND);

// Optional controls for the rigid toy. Values come from the shot, never the preceding frame.
export type Motion = { seat?: number; step?: number; surprise?: number; lowerArms?: number };
/** Heel, then toe, stay on the same patch of ground as the rigid foot rolls. */
export function runPose(step: number) {
  const phase = step % 1;
  const d = (seg(phase, .16, .84) - .5) * .24 * .68;
  const edge = d < 0 ? -.038 : .07;
  const angle = Math.atan2(edge, .165) + Math.asin((d - edge) / Math.hypot(.165, edge));
  const height = .165 * Math.cos(angle) + edge * Math.sin(angle);
  const flight = 1 - smooth(Math.min(phase, 1 - phase) / .16);
  const air = .028 * flight;
  return { angle, height: height + air, phase, side: Math.floor(step) % 2 };
}

export function seatDrop(progress: number) {
  const angle = 1.5 * progress;
  // The heel sweeps down first. Once the legs clear the ground the hip pin carries the weight.
  return .166 - Math.max(.05, .165 * Math.cos(angle) + .038 * Math.sin(angle) + .001);
}

/** Animate one figure on its track. A civil shirt selects hair instead of a helmet. */
export function builder(kind: string, i: number, g: T.Group, civil?: string) {
  const k = kit(g, i, civil), r = KIND[kind](k), down = V(0, -1, 0), q = V(0, 0, 0);
  return (t: number, keys: Key[], motion: Motion = {}) => {
    const { act, moving, w, crouch, A } = poseOf(g, i, t, keys), bad = act === "duck" || act === "fly", strain = act === "push" || act === "pull";
    if (r.hops && moving) { g.position.y += 0.05 * Math.abs(w); g.rotation.z = 0.13 * w; }
    const soft = !!r.softLegs, stiffBow = soft ? 0 : crouch * 2.2; k.top.position.set(0, r.hip - (soft ? crouch * 0.7 : 0), 0); k.top.rotation.x = stiffBow + (strain ? 0.14 : act === "sit" && !moving ? -0.12 : 0);
    const st = (x: number) => (moving ? 0.09 * w * x : strain ? 0.06 * x : 0);
    r.legs?.forEach((l, j) => { const x = j ? 1 : -1; l.position.y = r.hip; if (r.hops) { l.position.y = Math.max(0.012, r.hip + (moving ? 0.03 * Math.max(0, w * x) : 0)); return; } l.rotation.x = act === "sit" && !moving ? -1.5 : -Math.atan(st(x) / r.hip); });
    r.softLegs?.forEach(([leg, foot], j) => { const x = j ? 1 : -1, X = r.legX ?? 0.04, y = 0.024 + (moving ? Math.max(0, 0.05 * w * x) : 0), s = st(x) * Math.min(1, r.hip / 0.16); leg(V(x * X * 0.9, k.top.position.y, 0), V(x * X * 1.12, y + 0.012, s)); foot.position.set(x * X * 1.15, y, s + 0.012); });
    r.arms?.forEach((a, j) => { a.quaternion.setFromUnitVectors(down, q.set(...A[j]).normalize()); });
    r.softArms?.forEach(([upper, lower, hand], j) => { const x = j ? 1 : -1, sh = V(x * r.sh[0], r.sh[1], 0).applyEuler(k.top.rotation).add(k.top.position), h = sh.clone().add(q.set(...A[j]).multiplyScalar(r.reach ?? 1)), el = sh.clone().lerp(h, 0.5).add(V(x * 0.03, -0.018, -0.008)); upper(sh, el); lower(el, h); hand.position.copy(h); });
    if (r.grips && r.arms && r.legs) {
      if (motion.seat !== undefined) {
        const angle = -1.5 * motion.seat;
        r.legs.forEach(l => l.rotation.x = angle);
        k.top.rotation.x = mix(.15, -.12, motion.seat);
      }
      if (motion.step !== undefined) {
        const { angle, height, phase, side } = runPose(motion.step);
        const swing = (side ? -1 : 1) * angle;
        r.legs.forEach((leg, j) => {
          leg.rotation.x = j ? -swing : swing;
          // The free leg clears the deck while the rigid hip pivots.
          if (j !== side) leg.position.y += .026 * Math.sin(Math.PI * phase);
        });
        r.arms.forEach((arm, j) => arm.rotation.set((j ? swing : -swing) * 1.38, 0, 0));
        k.top.rotation.x = .17;
        g.position.y += height - r.hip;
      }
      if (motion.lowerArms !== undefined) {
        const pull = motion.lowerArms;
        k.top.rotation.x = pull * (.09 + .19 * Math.sin(t * 12));
        r.legs.forEach(l => l.rotation.x = 0);
        r.arms.forEach(a => a.rotation.set(mix(-2.95, -1.31 + .25 * Math.sin(t * 12), pull), 0, 0));
      }
      if (motion.surprise !== undefined) {
        const u = motion.surprise;
        k.top.rotation.x = -.13 * Math.sin(Math.PI*u) + .12*u;
        r.arms.forEach((arm,j) => arm.rotation.set(-2.78*u, 0, (j?1:-1)*(.22+.16*u)));
      }
    }
    r.face?.(bad, (t * 0.37 + i * 0.29) % 1 < 0.035, act === "cheer"); r.extra?.(t, w);
    return r.grips;
  };
}
