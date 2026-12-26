/* One still each for looks D, E, F and I of the style list, and the studio and the rain that G and H share: the same moment as samples A, B and C at 9 s, "JADI PAYUNG", an open umbrella in the rain. */
import * as T from "three";
import { canvasTex, hash } from "../blocky/lowpoly.ts";
import { createOutdoor } from "../blocky/outdoor.tsx";
import { createCity } from "../blocky/city.ts";
import { materialMaps } from "../ricks3/proctex.ts";
import { N, TAU, TOP, clothAt, clothPoint, mix, type Cloth } from "./cloth.ts";
import { createUmbrella } from "./umbrella.ts";
import { COAT, LAUNCH, over } from "./clock20.ts";
import { V, aim, std, studio, tube, type P3, type View, type World } from "../mini/alat.ts";

export { V, std, studio, tube, type P3 };
export const AT = 9, OPENED: Cloth = { ...clothAt(AT), cx: 0 };
export const onCloth = (r: number, th: number) => clothPoint(OPENED, r, th, AT, V(0, 0, 0));

const FRONT: View = { eye: [0.35, 1.55, 10.5], at: [0.05, 2.35, 0], fov: 37 };
/** rain that never falls through the open cloth */
const rainAt = (n: number, seed: number, w = 7, d = 6) => Array.from({ length: n }, (_, i) => V((hash(i, 1, seed) - 0.5) * w, hash(i, 2, seed) * 7.4 - 0.4, (hash(i, 3, seed) - 0.6) * d)).filter((p) => { const r = Math.hypot(p.x, p.z) / 1.95; return r > 1 || p.y > onCloth(Math.min(1, r), Math.atan2(p.z, p.x)).y + 0.15; });

/* D. X-ray: every surface glows at its edges and lets the next one through; what does the work burns orange; a hand of bones holds it */
export function createD(gl: T.WebGLRenderer) {
  const s = studio(gl, { top: "#010409", low: "#04182b", key: 0, fill: 0, env: 0, view: { eye: [1.3, 1.45, 9.7], at: [0.12, 2.2, 0], fov: 37 } });
  const ray = (color: string, rim: number, base: number, pow = 2) => new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(color) }, k: { value: new T.Vector3(rim, base, pow) } },
    vertexShader: "varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; gl_Position=projectionMatrix*p; }", fragmentShader: "varying vec3 n,v; uniform vec3 c,k; void main(){ float f=1.-abs(dot(normalize(n),normalize(v))); gl_FragColor=vec4(c*(k.x*pow(clamp(f,0.,1.),k.z)+k.y),1.); }" });
  const u = createUmbrella({ cloth: ["#111111", "#222222"], hem: "#333333", metal: "#444444", rib: "#555555", grip: "#666666", cut: true }, 0); u.update(AT, OPENED, [-0.25, 0.98]); s.root.add(u.group);
  const cloth = ray("#0f62b4", 0.16, 0.014, 2.4), steel = ray("#2f8fd0", 0.2, 0.012, 2), rib = ray("#7fc8ec", 0.24, 0.07, 1.4), hot = ray("#ff6a08", 1.1, 0.5, 1), wood = ray("#2a7cc4", 0.4, 0.03, 2), hem = ray("#5fb4e6", 0.22, 0.16, 1);
  u.group.traverse((x) => { if (!(x instanceof T.Mesh)) return; const h = "#" + ((x.material as T.MeshStandardMaterial).color?.getHexString() ?? ""), basic = x.material instanceof T.MeshBasicMaterial; if (basic || h === "#d3202b") { x.visible = false; return; } x.material = h === "#f0b429" ? hot : h === "#555555" ? rib : h === "#333333" ? hem : h === "#666666" ? wood : ["#111111", "#222222", "#dff3ff"].includes(h) ? cloth : steel; });
  const bone = ray("#cfeaf8", 0.42, 0.13, 1.4), skin = ray("#1c66a8", 0.16, 0.008, 2.6), limb = (a: T.Vector3, b: T.Vector3, r: number) => { const d = b.clone().sub(a), l = d.length(), g = new T.LatheGeometry(Array.from({ length: 25 }, (_, i) => { const y = i / 24, e = Math.min(y, 1 - y); return new T.Vector2(e === 0 ? 0 : r * (0.62 + 0.75 * Math.exp(-((e - 0.08) ** 2) / 0.006)), (y - 0.5) * l * 0.94); }), 16), m = s.mesh(g, bone); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
  const wrist = V(0.98, 1.36, 0.12), around = (a: number, y: number, r = 0.25) => V(Math.cos(a) * r, y, Math.sin(a) * r);
  for (let i = 0; i < 4; i++) { const y = 1.9 - i * 0.155, k = V(0.46, y + 0.02, 0.24), len = [0.95, 1, 0.95, 0.8][i]; limb(V(0.84, 1.62 - i * 0.09, 0.16), k, 0.034); const A = [0.75, 1.85 * len, 2.75 * len, 3.5 * len]; let p = k; for (let j = 1; j < 4; j++) { const q = around(A[j], y - 0.02 * j, 0.25); limb(p, q, 0.034 - j * 0.004); p = q; } }
  limb(V(0.86, 1.5, 0), V(0.52, 1.78, -0.16), 0.036); limb(V(0.52, 1.78, -0.16), V(0.22, 2.0, -0.2), 0.032); limb(V(0.22, 2.0, -0.2), V(-0.04, 2.08, -0.18), 0.026);
  for (let i = 0; i < 8; i++) s.mesh(new T.SphereGeometry(0.052, 14, 10), bone, [wrist.x - 0.06 + 0.1 * (i % 2), wrist.y - 0.08 + 0.085 * Math.floor(i / 2), 0.1 + 0.03 * (i % 3)]);
  limb(V(1.07, 1.28, 0.16), V(2.55, -0.35, 0.3), 0.075); limb(V(1.0, 1.18, 0.02), V(2.35, -0.6, 0.05), 0.058);
  s.mesh(tube([V(3.1, -0.95, 0.2), V(2.1, 0.1, 0.15), V(1.15, 1.18, 0.1), V(0.8, 1.55, 0.1), V(0.45, 1.68, 0.05), V(0.1, 1.68, 0)], 0.3, false, 24), skin);
  const drop = ray("#3f9be0", 0.4, 0.05, 1.6), cap = new T.CapsuleGeometry(0.022, 0.22, 4, 10); for (const p of rainAt(110, 3)) s.mesh(cap, drop, [p.x, p.y, p.z]);
  return s.world();
}

/* E. Pop-up book: flat card, sharp folds, white cut edges, one light that throws the layers' shadows */
export function createE(gl: T.WebGLRenderer) {
  const s = studio(gl, { top: "#d9a878", low: "#a9734a", key: 3.1, keyAt: [-5.5, 8.5, 6.5], fill: 0.75, env: 0.3, view: { eye: [1.5, 6.9, 14.2], at: [0.02, 1.75, 0], fov: 33 } });
  const grain = canvasTex(512, 512, (g) => { g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { g.strokeStyle = `rgba(${i % 2 ? 255 : 0},${i % 2 ? 255 : 0},${i % 2 ? 255 : 0},.12)`; const x = hash(i, 1, 1) * 512, y = hash(i, 2, 1) * 512, a = hash(i, 3, 1) * 6.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke(); } }, [2, 2]);
  const card = (c: string, more = {}) => std(c, 0.95, { bumpMap: grain, bumpScale: 1.2, side: T.DoubleSide, ...more }), edge = card("#fff8ea"), wood = materialMaps("wood");
  const table = s.mesh(new T.PlaneGeometry(40, 40), new T.MeshStandardMaterial({ map: wood.map, normalMap: wood.normalMap, color: "#c98d5e", roughness: 0.7 }), [0, -0.42, 0]); table.rotation.x = -Math.PI / 2;
  // the open book: a stack of leaves on each side of the fold
  s.mesh(new T.BoxGeometry(5.6, 0.1, 6.9), card("#a33227"), [0, -0.37, 0.2]);
  for (const z of [-1, 1]) for (let i = 0; i < 6; i++) { const pts = Array.from({ length: 12 }, (_, k) => new T.Vector2((k / 11) * (3.2 - i * 0.015), -0.3 + i * 0.045 + 0.13 * Math.sin(Math.min(1, k / 5) * Math.PI) * (0.4 + i * 0.1))), sh = new T.Shape([...pts, ...pts.slice().reverse().map((p) => new T.Vector2(p.x, p.y - 0.03))]); const m = s.mesh(new T.ExtrudeGeometry(sh, { depth: 5.2, bevelEnabled: false }), i === 5 ? [card("#9fcf8a"), edge] : edge, [-2.6, 0, 0.2]); m.rotation.y = z > 0 ? -Math.PI / 2 : Math.PI / 2; m.position.x = z > 0 ? 2.6 : -2.6; if (i === 5) m.material = card("#a9d391"); }
  const cut = (pts: [number, number][] | T.Shape, c: string, at: P3, d = 0.035) => s.mesh(new T.ExtrudeGeometry(pts instanceof T.Shape ? pts : new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y))), { depth: d, bevelEnabled: false, curveSegments: 24 }), [card(c), edge], at);
  const hill = (w: number, h: number, bumps: number, seed: number) => { const p: [number, number][] = [[-w, 0]]; for (let i = 0; i <= 40; i++) p.push([-w + (i / 40) * 2 * w, h * (0.7 + 0.3 * Math.sin((i / 40) * bumps * 3.14 + seed))]); p.push([w, 0]); return p; };
  cut(hill(2.75, 1.9, 2, 0.6), "#5d9fb0", [0, 0, -2.6]); cut(hill(2.7, 1.15, 3, 2), "#4f8f6b", [0, 0, -1.9]); cut(hill(2.6, 0.55, 5, 1), "#79b25f", [0, 0, -1.2]);
  for (const [x, y, z, k] of [[-1.75, 4.75, -2.4, 1], [1.85, 5.15, -2.2, 1.15], [0.35, 5.75, -2.9, 1.3]]) { const sh = new T.Shape(); sh.moveTo(-0.75 * k, 0); sh.absarc(-0.5 * k, 0.08 * k, 0.28 * k, Math.PI, 0.4 * Math.PI, true); sh.absarc(0, 0.25 * k, 0.42 * k, 0.85 * Math.PI, 0.15 * Math.PI, true); sh.absarc(0.55 * k, 0.1 * k, 0.3 * k, 0.6 * Math.PI, 0, true); sh.lineTo(0.85 * k, 0); cut(sh, "#e8eef2", [x, y, z]); s.mesh(new T.CylinderGeometry(0.008, 0.008, 9), edge, [x, y + 4.6, z]).castShadow = false; }
  for (const x of [-2.1, 2.15]) { cut([[-0.09, 0], [-0.07, 1.0], [0.07, 1.0], [0.09, 0]], "#9a6a44", [x, 0, -0.9]); const c = new T.Shape(); c.absarc(0, 0, 0.62, 0, TAU, false); cut(c, "#3f8a55", [x, 1.45, -0.86]); cut(c, "#57a566", [x + 0.12, 1.25, -0.72]).scale.setScalar(0.72); }
  // canopy: every panel is two flat facets with a crease, the way a paper umbrella folds
  const pos = (r: number, k: number) => { const p = onCloth(r, (k / N) * TAU); return V(p.x * 1.02, p.y - 0.15, p.z * 1.02); };
  for (let k = 0; k < N; k++) { const col = k % 2 ? "#fff3dc" : "#dd3b2e", R = [0.03, 0.55, 1], pts: number[] = []; for (let i = 0; i < 2; i++) { const a = pos(R[i], k), b = pos(R[i], k + 1), c = pos(R[i + 1], k), d = pos(R[i + 1], k + 1); for (const q of [a, c, b, b, c, d]) pts.push(q.x, q.y, q.z); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pts, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(pts.flatMap((_, i) => (i % 3 === 2 ? [] : [pts[i] * 0.4])), 2)); g.computeVertexNormals(); s.mesh(g, card(col, { flatShading: true }));
    for (const [a, b] of [[pos(0.03, k), pos(0.55, k)], [pos(0.55, k), pos(1, k)], [pos(0.55, k), pos(0.55, k + 1)], [pos(1, k), pos(1, k + 1)]]) s.mesh(tube([a, b], 0.012, false, 5), edge).castShadow = false; }
  const strut = (a: T.Vector3, b: T.Vector3, w: number) => { const d = b.clone().sub(a), m = s.mesh(new T.BoxGeometry(w, d.length(), 0.025), edge); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; for (let k = 0; k < N; k++) strut(V(0, 3.0, 0), pos(0.55, k).add(V(0, -0.05, 0)), 0.09);
  const pole = s.mesh(new T.CylinderGeometry(0.11, 0.11, 3.5, 4), card("#f2c14b", { flatShading: true }), [0, 2.5, 0]); pole.rotation.y = 0.5; s.mesh(new T.ConeGeometry(0.12, 0.4, 4), card("#f2c14b", { flatShading: true }), [0, 4.35, 0]);
  const J = new T.Shape(); J.moveTo(-0.13, 1.0); J.lineTo(-0.13, 0.5); J.absarc(0.27, 0.5, 0.4, Math.PI, 0, false); J.lineTo(0.42, 0.5); J.absarc(0.27, 0.5, 0.15, 0, Math.PI, true); J.lineTo(0.13, 1.0); cut(J, "#2f6fb0", [0, 0, 0.02], 0.09);
  for (const x of [-0.6, 0.6]) strut(V(x * 1.5, 0.0, -0.1), V(0, 1.15, 0), 0.16);
  const dr = new T.Shape(); dr.moveTo(0, 0.2); dr.quadraticCurveTo(0.12, 0, 0, -0.08); dr.quadraticCurveTo(-0.12, 0, 0, 0.2);
  for (const p of rainAt(46, 8, 5.4, 4.2).filter((q) => q.y > 0.9)) { const m = cut(dr, hash(p.x, 1, 1) > 0.5 ? "#4aa3d8" : "#8ccbe8", [p.x, p.y, p.z], 0.02); m.rotation.y = (hash(p.x, 2, 1) - 0.5) * 1.2; m.scale.setScalar(1.25); const th = s.mesh(new T.CylinderGeometry(0.004, 0.004, 8), edge, [p.x, p.y + 4.2, p.z]); th.castShadow = false; }
  return s.world();
}

/* F. Clay: thick, lumpy, fingerprints in every surface; a frog waits underneath */
export function createF(gl: T.WebGLRenderer) {
  const s = studio(gl, { top: "#2d8f98", low: "#7fc9bd", key: 2.7, keyAt: [-6, 8, 7.5], fill: 0.75, env: 0.32, view: { eye: [0.4, 2.3, 10], at: [0.02, 2.3, 0], fov: 37 } });
  const prints = canvasTex(1024, 1024, (g) => { g.fillStyle = "#808080"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 46; i++) { const x = hash(i, 1, 4) * 1024, y = hash(i, 2, 4) * 1024, a = hash(i, 3, 4) * 6.3; for (let r = 4; r < 62; r += 6.5) { g.strokeStyle = `rgba(${r % 13 < 6.5 ? 40 : 210},${r % 13 < 6.5 ? 40 : 210},${r % 13 < 6.5 ? 40 : 210},${0.5 - r / 140})`; g.lineWidth = 2.6; g.beginPath(); g.ellipse(x, y, r, r * 1.35, a, 0, 6.3); g.stroke(); } } for (let i = 0; i < 260; i++) { const x = hash(i, 5, 4) * 1024, y = hash(i, 6, 4) * 1024; g.fillStyle = `rgba(${i % 2 ? 20 : 235},${i % 2 ? 20 : 235},${i % 2 ? 20 : 235},.14)`; g.beginPath(); g.ellipse(x, y, 8 + 34 * hash(i, 7, 4), 5 + 12 * hash(i, 8, 4), hash(i, 9, 4) * 6, 0, 6.3); g.fill(); } });
  const clay = (c: string) => std(c, 0.5, { bumpMap: prints, bumpScale: 2.6, clearcoat: 0.18, clearcoatRoughness: 0.55, sheen: 0.35, sheenColor: new T.Color(c), side: T.DoubleSide }), C = { red: clay("#d8412f"), cream: clay("#f6e3bd"), yellow: clay("#efb12d"), green: clay("#5fae3f"), lime: clay("#a7d257"), blue: clay("#2f7fc6"), sky: clay("#5fb4e6"), white: clay("#f7f1e4"), black: clay("#25211f"), pink: clay("#ec7f86"), grass: clay("#4c9a4a"), dark: clay("#8c2a20") };
  const lump = (g: T.BufferGeometry, a = 0.035, f = 3) => { const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = a * (Math.sin(x * f * 1.7 + y * f + 1) * Math.sin(z * f * 1.3 - y * f * 0.8 + 2) + 0.5 * Math.sin(x * f * 3.1 + z * f * 2.7)); p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d); } g.computeVertexNormals(); return g; };
  const ball = (m: T.Material, at: P3, sc: P3, p: T.Object3D = s.root) => { const x = s.mesh(lump(new T.SphereGeometry(1, 48, 32), 0.03, 2.4 + (at[0] % 1)), m, at, p); x.scale.set(...sc); return x; };
  for (let k = 0; k < N; k++) { const g = new T.PlaneGeometry(1, 1, 18, 26), p = g.attributes.position; let i = 0; for (let y = 0; y <= 26; y++) for (let x = 0; x <= 18; x++) { const r = 0.02 + (y / 26) * 0.97, a = x / 18, v = onCloth(r, ((k + a) / N) * TAU), puff = 0.17 * Math.sin(Math.PI * a) ** 0.6 * Math.sin(Math.PI * Math.min(1, 0.12 + r * 0.8)), q = V(v.x, (v.y - 2.4) * 0.9, v.z).normalize(); p.setXYZ(i++, v.x + q.x * puff, v.y + q.y * puff, v.z + q.z * puff); } g.computeVertexNormals(); s.mesh(lump(g, 0.022, 4), k % 2 ? C.cream : C.red); }
  for (let k = 0; k < N; k++) { const a = onCloth(1, (k / N) * TAU); ball(C.yellow, [a.x, a.y, a.z], [0.12, 0.12, 0.12]); s.mesh(lump(tube(Array.from({ length: 9 }, (_, j) => onCloth(1, ((k + j / 8) / N) * TAU)), 0.065), 0.015, 7), C.dark); }
  ball(C.yellow, [0, TOP + 0.14, 0], [0.19, 0.24, 0.19]);
  s.mesh(lump(tube([V(0, 4.3, 0), V(0.03, 3.4, 0), V(-0.03, 2.4, 0), V(0.02, 1.5, 0), V(0, 1.0, 0)], 0.105, false, 18), 0.018, 5), C.white); s.mesh(lump(tube([V(0, 1.45, 0), V(0, 0.95, 0), V(0.04, 0.6, 0), V(0.24, 0.42, 0), V(0.47, 0.5, 0), V(0.55, 0.74, 0)], 0.15, false, 20), 0.02, 5), C.blue); ball(C.blue, [0.55, 0.77, 0], [0.16, 0.14, 0.16]);
  ball(C.grass, [0, -1.05, -0.4], [3.7, 1.15, 2.8]); const pud = ball(C.sky, [1.35, 0.02, 0.85], [0.75, 0.06, 0.4]); pud.rotation.x = 0.16; const pr = s.mesh(lump(new T.TorusGeometry(0.34, 0.035, 12, 40), 0.01, 8), C.white, [1.35, 0.1, 0.87]); pr.rotation.x = Math.PI / 2 + 0.16; pr.scale.y = 0.55;
  for (let i = 0; i < 26; i++) { const x = (hash(i, 1, 6) - 0.5) * 4.6, z = 0.9 + hash(i, 2, 6) * 0.9; if (Math.abs(x - 1.35) < 0.85) continue; for (const d of [-0.05, 0, 0.05]) ball(C.lime, [x + d, 0.08 - z * 0.06, z], [0.028, 0.15 + 0.05 * hash(i, 3, 6), 0.028]).rotation.z = -d * 6; }
  // the frog
  const f = new T.Group(); s.root.add(f); f.position.set(-0.72, 0.12, 0.55); f.rotation.y = 0.22; f.scale.setScalar(1.12); ball(C.green, [0, 0.42, 0], [0.42, 0.44, 0.36], f); ball(C.lime, [0, 0.38, 0.13], [0.3, 0.34, 0.27], f); ball(C.green, [0, 1.0, 0.04], [0.5, 0.35, 0.4], f);
  for (const x of [-1, 1]) { ball(C.green, [x * 0.27, 1.3, 0.12], [0.17, 0.18, 0.17], f); ball(C.white, [x * 0.27, 1.33, 0.2], [0.13, 0.135, 0.12], f); ball(C.black, [x * 0.25, 1.36, 0.3], [0.058, 0.075, 0.04], f); ball(C.white, [x * 0.25 + 0.02, 1.39, 0.335], [0.018, 0.02, 0.014], f); ball(C.pink, [x * 0.34, 0.94, 0.33], [0.075, 0.05, 0.04], f); ball(C.green, [x * 0.36, 0.2, 0.12], [0.2, 0.22, 0.28], f); ball(C.lime, [x * 0.36, 0.03, 0.36], [0.2, 0.07, 0.17], f); }
  f.add(new T.Mesh(tube([V(-0.24, 0.98, 0.41), V(-0.1, 0.88, 0.455), V(0.08, 0.87, 0.455), V(0.24, 0.98, 0.41)], 0.02), C.black)); f.add(new T.Mesh(tube([V(-0.36, 0.62, 0.1), V(-0.52, 0.45, 0.2), V(-0.42, 0.3, 0.32)], 0.075, false, 16), C.green)); f.add(new T.Mesh(tube([V(0.36, 0.62, 0.12), V(0.52, 0.78, 0.0), V(0.62, 0.95, -0.28)], 0.075, false, 16), C.green));
  for (const [x, y, k] of [[-1.75, 5.35, 1], [1.8, 5.55, 1.05]]) for (const [dx, dy, r] of [[-0.55, 0, 0.36], [0, 0.16, 0.5], [0.5, 0, 0.38], [0.05, -0.1, 0.42]]) ball(C.white, [x + dx * k, y + dy * k, -1.6], [r * k * 1.15, r * k, r * 0.7]);
  const dg = lump(new T.LatheGeometry([[0, -0.13], [0.07, -0.11], [0.1, -0.03], [0.07, 0.07], [0.025, 0.17], [0, 0.22]].map(([x, y]) => new T.Vector2(x, y)), 24), 0.01, 12); for (const p of rainAt(60, 5, 5.6, 4).filter((q) => q.y > 0.35)) s.mesh(dg, C.sky, [p.x, p.y, p.z]).rotation.z = (hash(p.x, 4, 1) - 0.5) * 0.4;
  return s.world();
}

/** drops that land on the cloth and jump off it; before the wax, and after the wind took it, they go straight through */
export function rainOver(mesh: T.InstancedMesh, o: { w: number; d: number; high: number; size: [number, number]; seed: number; bounce: number; color?: T.Color[] }) {
  const M = new T.Matrix4(), Q = new T.Quaternion(), n = mesh.count, h = (i: number, k: number) => hash(i, k, o.seed); mesh.frustumCulled = false; mesh.castShadow = true; o.color?.length && Array.from({ length: n }, (_, i) => mesh.setColorAt(i, o.color![i % o.color!.length]));
  return { mesh, update(t: number, c: Cloth, dy: number) {
    const leak = t < COAT + 0.3 || t >= LAUNCH;
    for (let i = 0; i < n; i++) {
      const u = (t + h(i, 1)) % 1, y = o.high * (1 - u), x = (h(i, 2) - 0.5) * o.w, z = (h(i, 3) - 0.6) * o.d, top = over(c, x, z, t) + dy, a = (top - y) / o.high, s = mix(o.size[0], o.size[1], h(i, 4));
      let p = V(x, y, z), k = s;
      if (top > -50 && y < top) { if (leak) k = s * 0.65; else { const T0 = 2.2 * Math.sqrt(o.bounce / 5), r = Math.hypot(x, z) || 1; k = a < T0 ? s * (1 - 0.6 * (a / T0)) : 0; p = V(x + (x / r) * a * 1.6, top + s + 4 * o.bounce * (a / T0) * (1 - a / T0), z + (z / r) * a * 1.6); } }
      mesh.setMatrixAt(i, M.compose(p, Q, V(k, k * (y < top && !leak ? 1 : 1.25), k)));
    }
    mesh.instanceMatrix.needsUpdate = true; } };
}

/* I. Living blueprint: the finished half of the frame. The drawn half is laid over it in 2D with the same camera, so the lines meet the real thing */
export const VIEW_I: View = FRONT;
export function createI(gl: T.WebGLRenderer): World {
  const root = new T.Group(), out = createOutdoor(gl, [0, 2, 0]), soil = out.surface("grass", "#7d9150"); root.add(out.rig, out.grass([-5, 6, -9, 5.5], 0, 95), out.grass([-14, 16, -24, -9], 0, 16)); const ground = new T.Mesh(new T.CircleGeometry(62, 64), soil); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; root.add(ground);
  for (const [x, z, r, h, c] of [[-20, -44, 22, 7, "#6f8a4c"], [16, -48, 26, 9, "#64804a"]] as [number, number, number, number, string][]) { const m = new T.Mesh(new T.SphereGeometry(r, 48, 24), new T.MeshStandardMaterial({ color: c, roughness: 0.95 })); m.position.set(x, (-r * h) / 40, z); m.scale.y = h / r; root.add(m); }
  const city = createCity(); for (const [x, z, k] of [[3.6, -8, 1], [7.5, -15, 2], [2.4, -21, 3]]) { const tr = city.tree([x, 0, z], 1.1, k) as unknown; if (tr instanceof T.Object3D) root.add(tr); }
  const u = createUmbrella({ cloth: ["#f3ae17", "#ee8a1a"], hem: "#a94c0c", metal: "#d8dde2", rib: "#aab4bc", grip: "#b9733c", weave: 7 }, 0); u.update(AT, OPENED, [-0.25, 0.98]); root.add(u.group);
  const w = new T.MeshPhysicalMaterial({ color: "#5f87a3", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.4 }), g = new T.CapsuleGeometry(0.014, 0.17, 4, 8); for (const p of rainAt(220, 9, 8, 8)) { const m = new T.Mesh(g, w); m.position.copy(p); root.add(m); }
  return { root, hide: [], env: out.env, envPower: 0.8, fog: new T.FogExp2(out.haze, 0.0055), focus: (_, c) => c.position.distanceTo(V(0, 2.4, 0.6)), update: (t, c) => { aim(c, VIEW_I); out.update(c, t); } };
}
