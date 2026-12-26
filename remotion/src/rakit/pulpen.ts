/* Sample P, the small world with a second thing: the same builders make a click pen on a sheet of paper, on the beats of clock20.ts. From the spring on, the front
   of the pen stands open like a museum cut, so the spring and the button are seen at work. */
import * as T from "three";
import { canvasTex, hash } from "../blocky/lowpoly.ts";
import { materialMaps } from "../ricks3/proctex.ts";
import { TAU, Tube, clamp, land, mix, ring, seg, smooth } from "./cloth.ts";
import { CATCH, COAT, DONE, DROP, FOLD, GUST, HANDLE, LAUNCH, LOCK, POLE, RIBS, SHUT, SLIP, TOTAL, ribAt } from "./clock20.ts";
import { V, std, studio, type P3 } from "./gaya.ts";
import { crew, lerp3, type Key } from "./tukang.ts";
import type { World } from "./Film.tsx";

const SHOTS: [number, number, P3, P3, P3, P3, number][] = [
  [0, COAT, [1.9, 2.5, 6.4], [1.5, 2.3, 6.0], [0, 0.75, 0], [0, 0.75, 0], 39],
  [COAT, DROP, [1.9, 1.7, 9.8], [1.7, 1.6, 9.5], [0, 2.1, 0], [0, 2.1, 0], 39],
  [DROP, POLE, [1.4, 1.0, 5.6], [1.2, 0.95, 5.3], [0, 1.2, 0], [0, 1.15, 0], 39],
  [POLE, FOLD, [0.9, 1.3, 5.0], [0.6, 1.4, 5.0], [0.05, 1.05, 0], [0.05, 1.05, 0], 39],
  [FOLD, RIBS, [1.8, 1.5, 9.6], [1.6, 1.5, 9.4], [-0.05, 2.15, 0], [-0.05, 2.15, 0], 39],
  [RIBS, SHUT, [-1.2, 1.6, 9.5], [1.2, 1.6, 9.5], [-0.05, 2.15, 0], [-0.05, 2.15, 0], 39],
  [SHUT, LOCK, [1.6, 2.4, 7.0], [1.3, 2.3, 6.8], [0, 1.2, 0], [0, 1.2, 0], 39],
  [LOCK, SLIP, [0.9, 1.5, 4.7], [0.5, 1.4, 4.3], [0, 1.45, 0], [0, 1.4, 0], 40],
  [SLIP, HANDLE, [1.4, 3.9, 7.4], [1.1, 3.8, 7.2], [0, 3.35, 0], [0, 3.35, 0], 39],
  [HANDLE, DONE, [0.9, 4.2, 5.2], [0.5, 4.1, 4.9], [0, 4.0, 0], [0, 4.0, 0], 39],
  [DONE, GUST, [2.1, 2.4, 11.4], [-1.3, 2.4, 11.4], [0.1, 2.65, 0], [0.1, 2.65, 0], 39],
  [GUST, 17.4, [1.4, 1.2, 10.4], [1.5, 1.2, 10.9], [0, 2.85, 0], [0, 3.0, 0], 41],
];
function shotP(t: number) {
  if (t >= 17.4 && t < CATCH) { const u = smooth(seg(t, 17.4, CATCH)); return { eye: lerp3([1.8, 2.6, 9.8], [2.1, 2.6, 6.6], u), at: lerp3([0, 2.7, 0], [0, 0.75, 0], u), fov: 39 }; }
  const w = t >= CATCH ? t - TOTAL : t, s = SHOTS.find((x) => w >= x[0] && w < x[1]) ?? SHOTS[0], u = (w - s[0]) / (s[1] - s[0]), eye = lerp3(s[2], s[3], u); eye[1] += [COAT, RIBS, LOCK, HANDLE, DONE].reduce((a, h) => a + (t < h ? 0 : Math.exp(-7 * (t - h)) * Math.sin(38 * (t - h))), 0) * 0.03;
  return { eye, at: lerp3(s[4], s[5], u), fov: s[6] };
}
// the pen's own motion
/** where the tip is on the paper while it writes; every stroke starts and ends in the middle */
const STROKES: { a: number; b: number; at: (u: number) => [number, number] }[] = [
  { a: 4.3, b: FOLD, at: (u) => [0.5 * Math.sin(TAU * u), 0.24 * (1 - Math.cos(TAU * u))] },
  { a: SHUT, b: LOCK, at: (u) => [0.36 * (1 - Math.cos(TAU * 2 * u)), 0.5 * Math.sin(TAU * 3 * u) ** 2 + 0.1 * Math.sin(TAU * 5 * u)] },
  { a: DONE + 0.25, b: GUST - 0.25, at: (u) => [0.8 * Math.sin(Math.PI * u), 0.34 * (1 - Math.cos(TAU * u)) - 0.17 * Math.sin(TAU * 7 * u)] },
];
const penAt = (t: number): [number, number] => { const s = STROKES.find((x) => t >= x.a && t <= x.b); return s ? s.at((t - s.a) / (s.b - s.a)) : [0, 0]; };
/** 0: the tip is out, 1: it hides in the nose */
const hide = (t: number) => {
  if (t < LOCK) return 0;
  if (t < SLIP) return clamp(land(t, LOCK, 0.05)) + ring(t, LOCK, 0.12);
  if (t < HANDLE) { const k = t < 11.1 ? SLIP : 11.1, a = t - k; return a < 0.12 ? 1 - a / 0.12 : a < 0.3 ? 0 : 1 + ring(t, k + 0.34, 0.15) - (1 - seg(a, 0.3, 0.36)); }
  if (t < GUST) return ring(t, HANDLE, -0.1) + (1 - seg(t, HANDLE - 0.01, HANDLE + 0.06));
  const c = (t - GUST) / 0.25, k = Math.floor(c), f = smooth((c - k) * 3); return k % 2 ? 1 - f : f;
};
const inkLevel = (t: number) => (t < COAT + 0.1 ? 0 : t < DROP ? smooth(seg(t, COAT + 0.1, COAT + 0.8)) : 1 - 0.3 * seg(t, DROP + 0.25, POLE));
const spill = (t: number) => (t < COAT ? 1 : t < 10 ? 1 - smooth(seg(t, COAT + 0.05, COAT + 0.75)) + 0.3 * smooth(seg(t, DROP + 0.35, POLE)) * (1 - seg(t, POLE + 0.1, POLE + 0.5)) : t < CATCH ? smooth(seg(t, 17.7, 18.9)) : 1);

export function createP(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#e9b48a", low: "#f8ead8", key: 2.7, keyAt: [-6, 9, 6], fill: 0.8, env: 0.55, view: { eye: [2, 2, 10], at: [0, 2.3, 0], fov: 39 } }), c = crew(s), { group, brass } = c, mesh = s.mesh;
  // the desk: wood, a sheet of lined paper, a mug, books and an eraser as tall as a house
  const wood = materialMaps("wood"), desk = mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ map: wood.map, normalMap: wood.normalMap, color: "#b9794a", roughness: 0.6 }), [0, -0.03, 0]); desk.rotation.x = -Math.PI / 2;
  const sheet = mesh(new T.PlaneGeometry(9, 8), new T.MeshStandardMaterial({ color: "#fdfaf0", roughness: 0.95, map: canvasTex(1024, 1024, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#a9c6e6"; for (let y = 60; y < 1024; y += 74) g.fillRect(0, y, 1024, 4); g.fillStyle = "#ee8d8d"; g.fillRect(150, 0, 5, 1024); }) }), [0, 0, 0.6]); sheet.rotation.x = -Math.PI / 2;
  const mug = group(); mug.position.set(-2.3, 0, -5.6); mesh(new T.LatheGeometry([[0, 0.05], [1.0, 0], [1.12, 0.1], [1.15, 3.1], [1.1, 3.17], [1.03, 3.1], [1.0, 0.3], [0, 0.25]].map(([x, y]) => new T.Vector2(x, y)), 64), std("#dccbb0", 0.3, { clearcoat: 1 }), [0, 0, 0], mug); const ear = mesh(new T.TorusGeometry(0.72, 0.17, 20, 48, Math.PI), std("#dccbb0", 0.3, { clearcoat: 1 }), [1.08, 1.6, 0.2], mug); ear.rotation.z = -Math.PI / 2;
  const books = group(); books.position.set(1.9, 0, -5.4); [["#2d6a8f", 3.4, 0.5, 0.05], ["#e7a92f", 3.0, 0.42, -0.12], ["#5b8f4e", 3.2, 0.55, 0.1]].reduce((y, [col, w, h, r]) => { const g = group(books); g.position.y = y; g.rotation.y = r as number; mesh(new T.BoxGeometry(w as number, h as number, 2.2), std(col as string, 0.6), [0, (h as number) / 2, 0], g); mesh(new T.BoxGeometry((w as number) - 0.1, (h as number) - 0.12, 0.04), std("#fff6e2", 0.95), [0.02, (h as number) / 2, 1.11], g); mesh(new T.BoxGeometry(w as number, 0.05, 0.14), std(col as string, 0.6), [0, (h as number) - 0.025, 1.12], g); mesh(new T.BoxGeometry(w as number, 0.05, 0.14), std(col as string, 0.6), [0, 0.025, 1.12], g); return y + (h as number); }, 0);

  // ink on the paper: one puddle with a living edge and small ones round it
  const ink = std("#1636c9", 0.06, { clearcoat: 1, envMapIntensity: 1.5 }), blob = (r: number, seed: number) => { const g = new T.SphereGeometry(1, 72, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = r * (1 + 0.13 * Math.sin(3 * a + seed) + 0.09 * Math.sin(5 * a + seed * 2.3) + 0.04 * Math.sin(9 * a + seed)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * 0.05, p.getZ(i) * k * 0.86); } g.computeVertexNormals(); return mesh(g, ink); };
  const pool = blob(1.45, 1.7), spots = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * TAU + 0.3, r = 1.75 + 0.35 * hash(i, 1, 3), m = blob(0.09 + 0.13 * hash(i, 2, 3), i); m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r * 0.85); return m; });
  const drops = Array.from({ length: 16 }, () => mesh(new T.SphereGeometry(0.075, 20, 16), ink));
  // strokes of the pen
  const lineMat = std("#1636c9", 0.4, { transparent: true }), lines = STROKES.map((k) => { const n = 240, g = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => { const [x, z] = k.at(i / n); return V(x, 0.008, z); })), n, 0.028, 8), m = mesh(g, lineMat); m.castShadow = false; m.scale.y = 0.15; m.position.y = 0.004; return { m, k, n }; });

  // the pen; its foot is the origin
  const pen = group(), refill = group(pen), shell = new Tube(std("#eaf6ff", 0.08, { transparent: true, opacity: 0.15, clearcoat: 1, depthWrite: false }), 0.15), core = new Tube(ink, 0.115); shell.mesh.castShadow = false; refill.add(core.mesh, shell.mesh);
  const cone = mesh(new T.LatheGeometry([[0.1, 0.13], [0.12, 0.16], [0.165, 0.52], [0.18, 0.54], [0.18, 0.68], [0.15, 0.7], [0, 0.7]].map(([x, y]) => new T.Vector2(x, y)), 40), brass, [0, 0, 0], refill), collar = mesh(new T.CylinderGeometry(0.235, 0.235, 0.07, 40), brass, [0, 2.0, 0], refill), cap = mesh(new T.CylinderGeometry(0.165, 0.165, 0.09, 32), std("#1636c9", 0.4), [0, 3.62, 0], refill), ball = mesh(new T.SphereGeometry(0.15, 36, 28), std("#dfe5ea", 0.12, { metalness: 0.95, envMapIntensity: 1.8 }));
  const teal = std("#12a594", 0.28, { clearcoat: 1, side: T.DoubleSide }), rubber = std("#1f2b33", 0.7), red = new T.MeshStandardMaterial({ color: "#d3202b", roughness: 0.6, side: T.DoubleSide });
  const OUT: [number, number][] = [[0.19, 0.33], [0.23, 0.4], [0.38, 1.15], [0.4, 1.3], [0.4, 3.75], [0.36, 3.86], [0.22, 3.88]], INN: [number, number][] = [[0.22, 3.8], [0.32, 3.76], [0.33, 1.3], [0.31, 1.15], [0.26, 0.86], [0.185, 0.8], [0.17, 0.34]], wall = [...OUT, ...INN];
  const half = (front: boolean) => { const g = group(pen); mesh(new T.LatheGeometry([...wall, wall[0]].map(([x, y]) => new T.Vector2(x, y)), 40, front ? -Math.PI / 2 : Math.PI / 2, Math.PI), teal, [0, 0, 0], g); for (const k of [-1, 1]) { const f = mesh(new T.ShapeGeometry(new T.Shape(wall.map(([x, y]) => new T.Vector2(k * x, y)))), red, [0, 0, front ? -0.002 : 0.002], g); f.castShadow = false; }
    const rings = Array.from({ length: 8 }, (_, i) => { const m = mesh(new T.TorusGeometry(0.41, 0.045, 12, 40, Math.PI), rubber, [0, 1.38 + i * 0.105, 0], g); m.rotation.x = front ? Math.PI / 2 : -Math.PI / 2; if (!front) for (const k of [-1, 1]) mesh(new T.SphereGeometry(0.045, 16, 12), rubber, [k * 0.41, 0, 0], m); return m; }); return { g, rings }; };
  const back = half(false), front = half(true), clip = group(front.g); mesh(new T.CapsuleGeometry(0.05, 1.25, 8, 16), std("#cfd6dc", 0.2, { metalness: 0.9 }), [0, 2.95, 0.5], clip); mesh(new T.BoxGeometry(0.1, 0.12, 0.2), std("#cfd6dc", 0.2, { metalness: 0.9 }), [0, 3.6, 0.44], clip);
  const coil = new T.CatmullRomCurve3(Array.from({ length: 200 }, (_, i) => V(Math.cos((i / 22) * TAU) * 0.225, i / 199, Math.sin((i / 22) * TAU) * 0.225))), spring = mesh(new T.TubeGeometry(coil, 700, 0.022, 8), std("#f0b429", 0.25, { metalness: 0.7 }), [0, 0, 0], pen);
  // the button: a stem with a crown of teeth that turns one tooth with every click
  const button = group(pen), pink = std("#f2542d", 0.3, { clearcoat: 1 }); mesh(new T.CylinderGeometry(0.17, 0.17, 0.72, 36), pink, [0, 0.46, 0], button); mesh(new T.SphereGeometry(0.17, 32, 16, 0, TAU, 0, Math.PI / 2), pink, [0, 0.82, 0], button).scale.y = 0.5; const crown = group(button); mesh(new T.CylinderGeometry(0.2, 0.2, 0.08, 36), brass, [0, 0.06, 0], crown); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, m = mesh(new T.ConeGeometry(0.055, 0.14, 4), brass, [Math.cos(a) * 0.23, 0.13, Math.sin(a) * 0.23], crown); m.rotation.y = -a; }

  // the men
  const men = Array.from({ length: 10 }, (_, i) => c.person(i)), at = (k: number, r: number): [P3, number] => { const a = ((k + 0.5) / 8) * TAU, x = Math.cos(a) * r, z = Math.sin(a) * r * 0.86; return [[x, 0.03, z], Math.atan2(-x, -z)]; };
  const TOPY = 3.55, JOB: Record<number, Key[]> = {
    2: [[5.05, [-0.92, 0.87, 0.18], 1.3, "push", 0.3], [LOCK, [-0.92, 0.87, 0.18], 1.0, "cheer"], [16.7, [-1.6, 0, 1.0], 0.4, "fly", 0.6]], 3: [[5.15, [-1.35, 0.87, 0.18], 0.9, "push", 0.3], [16.8, [-2.0, 0, 0.6], 0.5, "fly", 0.6]],
    4: [[5.6, [-0.92, 1.72, 0.12], 1.3, "push", 0.5], [10.4, [-0.29, TOPY, 0.1], 0.3, "up", 1.0], [10.62, [-0.29, TOPY, 0.1], 0.3, "duck", 0.12], [11.2, [-0.29, TOPY, 0.1], 0.3, "duck", 0.12], [HANDLE, [-0.29, TOPY, 0.1], 0.3, "cheer"], [LAUNCH + 0.55, [-1.5, 0, 1.3], 0.4, "fly", 3.2]],
    5: [[5.75, [-1.35, 1.72, 0.12], 1.0, "push", 0.5], [LOCK, [-1.2, 1.72, 0.12], 0.8, "cheer"], [16.7, [-2.0, 0, 1.2], 0.4, "fly", 0.4]],
    0: [[4.6, [1.35, 0, 0.75], -0.9, "cheer"], [FOLD, [1.35, 0, 0.75], -0.9, "duck"], [RIBS, [1.35, 0, 0.75], -0.9, "cheer"], [SHUT + 0.35, [1.75, 0, 0.9], -0.9, "duck"], [LOCK, [1.75, 0, 0.9], -0.7, "cheer"]],
    1: [[4.5, [-0.95, 0, 0.95], 0.8, "cheer"], [FOLD, [-0.95, 0, 0.95], 0.8, "duck"], [RIBS, [-0.95, 0, 0.95], 0.8, "cheer"], [SHUT + 0.3, [-1.25, 0, 1.35], 0.8, "duck"], [LOCK, [-1.25, 0, 1.35], 0.5, "cheer"], [16.9, [-0.8, 0, 1.7], 0.3, "duck"]],
    6: [[4.7, [0.9, 0, -0.6], -2.2, "cheer"], [9.3, [0.72, 0, 0.32], -1.3, "cheer"], [SLIP - 0.05, [1.0, 0, 0.3], -1.2, "duck"], [DONE - 0.1, [1.6, 0, 0.2], -0.9, "cheer"]],
    7: [[4.8, [1.7, 0, -0.3], -1.2, "cheer"], [10.4, [0.29, TOPY, 0.1], -0.3, "up", 1.3], [10.62, [0.29, TOPY, 0.1], -0.3, "duck", 0.12], [11.2, [0.29, TOPY, 0.1], -0.3, "duck", 0.12], [HANDLE, [0.29, TOPY, 0.1], -0.3, "cheer"], [LAUNCH + 0.62, [1.6, 0, 0.9], -0.2, "fly", 3.5]],
  };
  const tracks: Key[][] = Array.from({ length: 8 }, (_, k) => { const [a, r] = at(k, k % 2 ? 1.05 : 1.3), [b0] = at(k, 1.8), b: P3 = k === 1 || k === 2 ? [b0[0] * 1.6, b0[1], b0[2] * 0.75] : b0, act = k % 3 === 0 ? "push" : k % 3 === 1 ? "fly" : "duck"; return [[0, a, r, act], [COAT + 0.05, b, r, "duck", 0.35], [COAT + 0.7, b, r, "cheer"], [DROP + 0.4, b, r, "duck"], ...JOB[k], [CATCH - 0.3, a, r, act], [TOTAL, a, r, act]]; });
  tracks.push([[0, [2.25, 0, 0.6], -1.57, "push"], [DROP + 0.35, [1.95, 0, 0.32], -1.57, "push"], [POLE - 0.2, [0.62, 0, 0.32], -1.57, "push"], [POLE + 0.3, [1.5, 0, 1.1], -0.6, "cheer"], [SHUT + 0.4, [1.95, 0, 1.4], -0.6, "duck"], [LOCK, [1.7, 0, 1.4], -0.6, "cheer"], [18.2, [2.25, 0, 0.6], -1.57, "push"], [TOTAL, [2.25, 0, 0.6], -1.57, "push"]]);
  tracks.push([[0, [0.35, 0, 2.05], Math.PI, "cheer"], [4.2, [-1.5, 0, 1.55], 2.6, "hold"], [DONE, [-1.55, 0, 1.7], 0.2, "cheer"], [16.9, [-1.6, 0, 2.0], 0.2, "duck"], [18.6, [0.35, 0, 2.05], Math.PI, "cheer"], [TOTAL, [0.35, 0, 2.05], Math.PI, "cheer"]]);

  const w = s.world(); w.focus = (t, cam) => cam.position.distanceTo(V(0, t > SLIP && t < DONE ? 3.6 : 1.2, 0.4));
  w.update = (t, cam) => {
    const v = shotP(t); cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const h = hide(t), [px, pz] = penAt(t), writes = STROKES.some((k) => t > k.a && t < k.b), go = Math.max(0, t - LAUNCH), shake = 0.015 * Math.sin(t * 50) * seg(t, GUST, GUST + 0.6) * (go ? 0 : 1);
    const lift = t < COAT ? 7 * seg(COAT - t, 0, 0.45) ** 0.8 : t < DROP ? ring(t, COAT, 0.12) ** 2 : t < POLE + 0.3 ? 0.62 * smooth(seg(t, DROP, DROP + 0.25)) * (1 - seg(t, POLE + 0.14, POLE + 0.28) ** 2) : 0;
    pen.visible = t > COAT - 0.45 && go < 1.2; pen.position.set(px + shake, lift - 0.33 * h, pz); pen.rotation.set(0, 0, writes ? -0.1 * Math.sin(((t * 2) % 1) * TAU) * 0.5 - px * 0.05 : 0);
    // the refill bends until it has a body
    const bow = t >= FOLD && t < RIBS ? 0.42 * smooth(seg(t, FOLD, FOLD + 0.2)) * (0.85 + 0.15 * Math.cos(TAU * 3 * (t - FOLD))) * (1 - seg(t, RIBS - 0.12, RIBS)) * (1 + 0.5 * Math.sin(TAU * 1.5 * (t - FOLD))) : 0, path = (a: number, b: number) => Array.from({ length: 14 }, (_, i) => { const y = mix(a, b, i / 13), u = clamp((y - 0.6) / 3); return V(bow * Math.sin(Math.PI * u), y - 0.25 * bow * u, 0); }), lv = inkLevel(t);
    shell.set(path(0.66, 3.6)); core.mesh.visible = lv > 0.02; if (lv > 0.02) core.set(path(0.66, 0.68 + 2.85 * lv)); cap.position.y = 3.62 - 0.25 * bow; collar.visible = t >= LOCK - 0.3;
    refill.position.set(0.5 * go, 0.5 * h + 11 * go - 3 * go * go, 0); refill.rotation.z = -2.5 * go; cone.visible = true;
    // the ball is rolled in and jumps into the tip
    { const roll = seg(t, DROP + 0.35, POLE - 0.2), hop = seg(t, POLE - 0.2, POLE); if (t < POLE) { const x = mix(1.72, 0.36, smooth(roll)); ball.position.set(mix(x, 0, hop), mix(0.15, 0.62 + 0.13, hop) + 0.5 * hop * (1 - hop), mix(0.32, 0, hop)); ball.rotation.z = x / 0.15 * -1; } else ball.position.set(px + shake + 3 * go, pen.position.y + 0.13 + 0.5 * h + 6 * go - 5 * go * go, pz + go * 2); ball.visible = go < 1 && t > COAT; }
    // the body: two halves clap shut, the front opens for the spring and the button
    const bIn = clamp(seg(t, RIBS - 0.22, RIBS) ** 2), open = smooth(seg(t, LOCK - 0.28, LOCK - 0.05)) * (1 - seg(t, DONE - 0.16, DONE) ** 2); back.g.visible = front.g.visible = t > RIBS - 0.22; back.g.position.set(-5 * go, 5 * go - 5 * go * go, -3 * (1 - bIn)); back.g.rotation.z = 4 * go; front.g.position.set(5 * go + 3.4 * open, 6 * go - 5 * go * go + 0.5 * Math.sin(Math.PI * open), 3 * (1 - bIn) + 0.7 * Math.sin(Math.PI * open)); front.g.rotation.set(0, 0.9 * open, -4 * go); if (open > 0.98) front.g.visible = false;
    [back, front].forEach((b) => b.rings.forEach((r, i) => { const a = land(t, ribAt(i)); r.visible = t > ribAt(i) - 0.13; r.scale.setScalar(mix(1.7, 1, clamp(a)) + (a > 1 ? (a - 1) * 0.5 : 0)); }));
    // spring between the nose and the collar
    const low = 0.86, top = 1.96 + 0.5 * h, sIn = clamp(seg(t, LOCK - 0.25, LOCK)); spring.visible = t > LOCK - 0.25; spring.position.set(0.8 * Math.sin(5 * go) + (1 - sIn) * 1.6, low + (1 - sIn) * 0.8 + 9 * go - 6 * go * go, (1 - sIn) * 1.4); spring.scale.y = go ? 1.5 + 0.5 * Math.sin(30 * go) : top - low; spring.rotation.z = 5 * go + (1 - sIn) * 1.2;
    const bt = seg(t, HANDLE - 0.35, HANDLE); button.visible = t > HANDLE - 0.35; button.position.set(-0.8 * go, 3.68 + 0.5 * h + 2.2 * (1 - bt) ** 2 + 13 * go - 3 * go * go, 0); crown.rotation.y = (TAU / 8) * (t < GUST ? clamp(seg(t, HANDLE, HANDLE + 0.12)) : 1 + Math.floor((t - GUST) / 0.25)) + (1 - bt) * 5;
    lines.forEach(({ m, k, n }) => { const u = seg(t, k.a, k.b); m.visible = u > 0 && t < 18.6; m.geometry.setDrawRange(0, Math.floor(n * u) * 48); }); lineMat.opacity = 1 - seg(t, 18, 18.6);
    const sp = spill(t), wob = 1 + 0.025 * Math.sin(TAU * t); pool.visible = sp > 0.01; pool.scale.set(sp * wob, 0.4 + 0.6 * sp, sp / wob); spots.forEach((m, i) => { const k = t < 10 ? 1 - smooth(seg(t, COAT + 0.1 + 0.03 * i, COAT + 0.4 + 0.03 * i)) : land(t, 17.9 + 0.1 * i); m.visible = k > 0.01 && (t < 10 || t > 17.7); m.scale.setScalar(Math.max(0.01, k)); });
    // drops: from the open tip, then the rain of ink after the burst
    drops.forEach((m, i) => { const drip = t < 10, at0 = drip ? DROP + 0.22 + i * 0.13 : 17.55 + i * 0.075, a = t - at0, y0 = drip ? 0.75 : 5.5 + hash(i, 1, 8), y = y0 - 4.9 * a * a, x = drip ? 0 : (hash(i, 2, 8) - 0.5) * 3, z = drip ? 0 : (hash(i, 3, 8) - 0.4) * 2.2; m.visible = a > 0 && y > 0 && (!drip || at0 < POLE - 0.25); m.position.set(x, y, z); m.scale.set(1, 1.35, 1).multiplyScalar(drip ? 1 : 1.5); });
    men.forEach((p, i) => p(t, tracks[i])); if (t > HANDLE && t < LAUNCH + 0.1) for (const i of [4, 7]) { const g = c.figures[i]; g.position.x += px + shake - 3.9 * Math.sin(pen.rotation.z); g.position.z += pz; }
    c.scaffold(t); c.crane(t, seg(t, 16, 16.5) - seg(t, 18, 19.5));
  };
  return w;
}
