/* "Es batu" (TREATMENT.md): the thumb-sized builders keep one ice cube from melting. Every fix brings the next problem, until a fridge stands on the terrace. Built to the voice: jam.ts. */
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { dialMap, dots, foamMaps, gear, iceBlock, leafGeo, leafMat, lump, plaster, plate as printed, zincMap } from "../../src/mini/rinci.ts";
import { BOIL, COLD, CREAK, DOOR, DROP, EMPTY, FALL, FOAM, HOT, KULKAS, LIQUID, MACRO, PAINT, PIPE, PRESS, PUMP, ROOF, STOP, SUN, TOTAL, WALLS, WIND, WOI, impacts, iceHeight, pumpStroke } from "./jam.ts";
import { clamp, key, land, mix, ring, seg, smooth, std, studio, TAU, tube, V, type P3, type World } from "../../src/mini/alat.ts";
import { builder, lerp3, seatDrop, type Act, type Key } from "../../src/mini/tukang.ts";
import { site } from "../../src/mini/derek.ts";

const W = 2.5, H = 3.5, D = 1.9, G = 0.06, PAL = 0.26, M: P3 = [40, 30, 0];      // the box, the tray, the top of the pallet, where the inside of the foam is built
type Shot = [number, P3, P3, P3, P3, number];
const m = (x: number, y: number, z: number): P3 => [M[0] + x, M[1] + y, M[2] + z];
const SHOTS: Shot[] = [
  [0, [1.6, 1.3, 6.8], [1.2, 1.15, 6.2], [0, 1.25, 0], [0, 1.15, 0], 39],
  [3.3, [1.9, 0.75, 4.2], [1.6, 0.7, 3.8], [0.3, 0.75, 0.3], [0.35, 0.7, 0.3], 39],
  [SUN - 0.05, [-1.8, 3.4, 6.4], [-1.4, 3.0, 6.0], [0, 0.8, 0], [0, 0.85, 0], 39],
  [9.2, [2.4, 1.6, 10.2], [2.1, 1.6, 9.8], [0, 2.3, 0], [0, 2.2, 0], 39],
  [11.0, [-1.4, 1.3, 8.4], [-1.0, 1.3, 8.0], [0, 1.6, 0], [0, 1.6, 0], 39],
  [13.8, [2.8, 2.4, 10.4], [2.3, 2.3, 10], [0, 2.1, 0], [0, 2.1, 0], 39],
  [16.4, [-3.3, 1.2, 5.6], [-3.0, 1.1, 5.2], [-1.35, 0.95, 0.2], [-1.35, 0.9, 0.2], 39],
  [19.2, [0.9, 1.9, 9.6], [0.6, 1.9, 9.0], [0, 2.05, 0], [0, 2.05, 0], 39],
  [MACRO[0], m(-0.3, 0, 6.2), m(0.15, 0, 5.7), m(-0.05, 0, 0), m(0.05, 0, 0), 39],
  [MACRO[1], [1.5, 1.2, 7.2], [1.2, 0.95, 6.3], [0, 1.25, 0.3], [0, 1.0, 0.5], 39],
  [30.0, [2.4, 2.2, 10.2], [1.9, 2.1, 9.8], [0.15, 2.1, 0], [0.1, 2.1, 0], 39],
  [33.05, [0.9, 1.0, 7.6], [0.6, 1.0, 7.2], [0, 1.4, 0.9], [0, 1.4, 0.9], 39],
  [35.4, [0.65, 1.32, 4.6], [0.46, 1.12, 4.16], [-0.05, 0.75, 0.1], [-0.05, 0.7, 0.1], 39],
  [40.4, [-1.7, 2.0, 9.0], [-1.3, 1.9, 8.6], [0, 1.95, 0], [0, 1.95, 0], 39],
  [43.8, [0.6, 2.0, 8.6], [0.4, 2.0, 8.0], [0, 1.7, -0.3], [0, 1.75, -0.4], 39],
  [BOIL, [0.5, 2.7, 3.4], [-0.3, 2.65, 3.0], [0, 2.6, -0.7], [0, 2.55, -0.7], 41],
  [49.5, [-0.7, 2.0, 8.4], [-0.4, 2.0, 7.9], [0, 1.7, -0.4], [0, 1.7, -0.4], 39],
  [53.2, [3.6, 1.6, 6.0], [3.3, 1.4, 5.4], [1.5, 1.05, 0], [1.55, 0.95, 0], 39],
  [56.4, [0.5, 2.4, -9.6], [-1.0, 2.1, -8.8], [0, 1.95, -0.9], [0, 1.95, -0.9], 39],
  [60.3, [0.7, 1.22, 4.5], [0.45, 1.12, 4.2], [-0.05, 0.75, 0.1], [-0.05, 0.75, 0.1], 39],
  [62.6, [0.9, 2.0, 9.4], [2.3, 2.3, 11.8], [0, 2.1, 0], [0, 2.4, 0], 39],
  [68.85, [2.4, 1.9, 11.6], [0.7, 1.7, 8.8], [0.1, 2.2, 0], [0, 1.7, 0], 39],
];
function shotAt(t: number) {
  const bump = [DROP, ROOF, ...WALLS, DOOR, 73.0].reduce((a, h) => a + ring(t, h, 0.03), 0);
  if (t >= FALL) { const u = smooth(seg(t, FALL, TOTAL)), a = SHOTS[SHOTS.length - 1], b = SHOTS[0]; return { eye: lerp3(a[2], b[1], u).map((x, i) => x + (i === 1 ? bump : 0)) as P3, at: lerp3(a[4], b[3], u), fov: 39 }; }
  let i = SHOTS.length - 1; while (t < SHOTS[i][0]) i--; const s = SHOTS[i], u = (t - s[0]) / ((SHOTS[i + 1]?.[0] ?? FALL) - s[0]), eye = lerp3(s[1], s[2], u); eye[1] += bump;
  return { eye, at: lerp3(s[3], s[4], u), fov: s[5] };
}
/** side of the ice cube */
const side = (t: number) => (t > FALL + 0.4 ? 1.4 : key(t, [[0, 1.4], [SUN, 1.4], [10, 1.28], [13, 1.17], [18, 1.08], [25, 1.0], [34, 0.93], [44, 0.84], [53, 0.72], [STOP, 0.64], [CREAK + 0.6, 0.64], [71.7, 0.03]]));
/** a polyline with round corners */
const bend = (ps: P3[], r = 0.13) => { const o: T.Vector3[] = []; ps.forEach((p, i) => { const b = V(...p); if (!i || i === ps.length - 1) { o.push(b); return; } const a = V(...ps[i - 1]), c = V(...ps[i + 1]), k = Math.min(r, a.distanceTo(b) / 2.05, c.distanceTo(b) / 2.05), p0 = b.clone().add(a.sub(b).setLength(k)), p2 = b.clone().add(c.sub(b).setLength(k)); for (let j = 0; j <= 4; j++) { const u = j / 4; o.push(p0.clone().multiplyScalar((1 - u) ** 2).addScaledVector(b, 2 * u * (1 - u)).addScaledVector(p2, u * u)); } }); return new T.CatmullRomCurve3(o, false, "centripetal"); };

/** `kind`: which builders (src/mini/tukang.ts), or none for a set without people (src/rakit/opsi.ts). ian chose the toy-brick men, 2026-12-26 */
export function createEs(gl: T.WebGLRenderer, kind: string | null = "BALOK MAINAN"): World {
  const s = studio(gl, { top: "#8fd0ea", low: "#fdf0d2", key: 3, keyColor: "#ffe9c4", keyAt: [-5, 9, 6], fill: 0.67, env: 0.41, view: { eye: [2, 2, 10], at: [0, 2, 0], fov: 39 } }), c = site(s), figures: T.Group[] = [], { group, brass, dark, plank, steel } = c, mesh = s.mesh, sun = s.root.children[0] as T.DirectionalLight;
  const rbox = (w: number, h: number, d: number, r: number, mat: T.Material, at: P3, p?: T.Object3D) => mesh(new RoundedBoxGeometry(w, h, d, 5, r), mat, at, p), soft = (color: string, o = 1) => new T.SpriteMaterial({ color, opacity: o, transparent: true, depthWrite: false, map: canvasTex(128, 128, (g) => { const d = g.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(0.45, "rgba(255,255,255,.45)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }) });
  // the terrace: warm tiles, a two-tone wall with a shutter, sandals, a watering can and plants, all giant
  (s.root.children[2] as T.HemisphereLight).color.set("#c8e3ff");
  const grout = mesh(new T.PlaneGeometry(60, 60), std("#936449", .92), [0, -.035, 0]);
  grout.rotation.x = -Math.PI / 2;
  const clay = ["#bb7350", "#b96648", "#c67753", "#bb6b49"].map(color =>
    std("#ffffff", .84, plaster(color, [1, 1])));
  const tile = new RoundedBoxGeometry(2.47, .08, 2.47, 2, .036);
  for (let row = -4; row <= 5; row++) for (let col = -6; col <= 6; col++) {
    const slab = mesh(tile, clay[Math.floor(hash(col, row, 7) * 4)], [col * 2.5 + .3, -.04, row * 2.5 - .4]);
    slab.userData.noLine = true;
  }
  mesh(new T.BoxGeometry(60, 5, 0.4), std("#ffffff", 0.75, plaster("#476d68", [9, 1])), [0, 2.5, -9.4]); mesh(new T.BoxGeometry(60, 0.9, 0.16), std("#7d4a34", 0.6), [0, 0.45, -9.16]); for (let i = -9; i < 10; i++) mesh(new T.BoxGeometry(0.05, 0.92, 0.18), std("#d8c6a8", 0.9), [i * 1.7, 0.45, -9.15]); mesh(new T.BoxGeometry(60, 0.08, 0.22), std("#5f3626", 0.6), [0, 0.93, -9.16]); mesh(new T.BoxGeometry(60, 0.22, 0.5), std("#f4e6c6", 0.8), [0, 5.05, -9.4]); mesh(new T.BoxGeometry(60, 14, 0.4), std("#ffffff", 0.9, plaster("#d5ba93", [9, 2])), [0, 12, -9.45]);
  const shutter = group(); shutter.position.set(-3.1, 8.4, -9.2); mesh(new T.BoxGeometry(4.4, 5.4, 0.2), std("#7b4a2a", 0.7), [0, 0, 0], shutter); for (const x of [-1.05, 1.05]) for (let i = 0; i < 11; i++) mesh(new T.BoxGeometry(1.8, 0.34, 0.1), std("#855439", 0.7), [x, -2.2 + i * 0.44, 0.15], shutter).rotation.x = -0.5;
  for (const x of [-2.1, -0.09, 0.09, 2.1]) mesh(new T.BoxGeometry(0.2, 5.2, 0.24), std("#8f5631", 0.65), [x, 0, 0.14], shutter); for (const y of [-2.55, 0.05, 2.6]) mesh(new T.BoxGeometry(4.3, 0.22, 0.25), std("#8f5631", 0.65), [0, y, 0.145], shutter); mesh(new T.BoxGeometry(5.0, 0.26, 0.7), std("#e9dcc0", 0.8), [0, -2.9, 0.3], shutter); for (const x of [-2.12, 2.12]) for (const y of [-1.8, 1.8]) mesh(new T.CylinderGeometry(0.07, 0.07, 0.5, 14), dark, [x, y, 0.3], shutter); mesh(new T.TorusGeometry(0.15, 0.035, 10, 24), brass, [0.1, -0.35, 0.32], shutter);
  const leafM = leafMat(), leafG = leafGeo(), soil = std("#4a2f20", 1), plant = (x: number, z: number, k: number, pot: string) => { const g = group(); g.position.set(x, 0, z); g.scale.setScalar(k); mesh(new T.LatheGeometry([[0, 0], [0.7, 0], [0.95, 1.3], [1.08, 1.32], [1.08, 1.55], [0.92, 1.55], [0.88, 1.4], [0, 1.4]].map(([a, b]) => new T.Vector2(a, b)), 40), std(pot, 0.55), [0, 0, 0], g); mesh(new T.CylinderGeometry(0.88, 0.88, 0.05, 40), soil, [0, 1.42, 0], g); for (let i = 0; i < 16; i++) mesh(new T.IcosahedronGeometry(0.05 + 0.04 * hash(i, 1, 21), 1), i % 3 ? soil : std("#b9a78f", 0.9), [0.7 * Math.cos(i * 2.4) * Math.sqrt(hash(i, 2, 21)), 1.46, 0.7 * Math.sin(i * 2.4) * Math.sqrt(hash(i, 2, 21))], g); for (const y of [0.35, 0.95]) { const q = mesh(new T.TorusGeometry(0.71 + y * 0.19, 0.035, 10, 48), std(pot, 0.55), [0, y, 0], g); q.rotation.x = Math.PI / 2; } mesh(new T.CylinderGeometry(1.02, 0.85, 0.12, 40), std(pot, 0.55), [0, 0.06, 0], g); return Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, l = group(g); l.position.y = 1.4; l.rotation.set(0, a, 0); const q = mesh(leafG, leafM, [0, 0.05, 0.12 + 0.08 * (i % 3)], l); q.scale.setScalar(0.85 + 0.09 * (i % 4)); q.rotation.x = 0.02 + 0.1 * (i % 5); mesh(new T.CylinderGeometry(0.03, 0.045, 0.22, 10), std("#6fae52", 0.6), [0, 0.03, 0.1 + 0.08 * (i % 3)], l); return q; }); };
  const leaves = [...plant(-3.6, -5.6, 1.25, "#f2efe6"), ...plant(4.6, 6.6, 1.1, "#3a6ea8"), ...plant(-4.4, 5.8, 0.9, "#e2b33c")];
  for (const [x, z, r] of [[3.3, -5.4, -0.25], [5.0, -5.0, -0.1]]) { const g = group(); g.position.set(x, 0, z); g.rotation.y = r; const sole = (y: number, h: number, q: string) => { const b = mesh(new T.CapsuleGeometry(0.75, 2.2, 10, 30), std(q, 0.75), [0, y, 0], g); b.rotation.x = Math.PI / 2; b.scale.z = h; }; sole(0.14, 0.2, "#1f63b0"); sole(0.3, 0.12, "#f6f4ec"); for (const k of [-1, 1]) mesh(tube([V(0, 0.34, 1.05), V(k * 0.35, 0.72, 0.6), V(k * 0.7, 0.36, -0.35)], 0.09, false, 12), std("#1f63b0", 0.6), [0, 0, 0], g); mesh(new T.CylinderGeometry(0.13, 0.15, 0.09, 24), std("#1f63b0", 0.6), [0, 0.38, 1.05], g); for (let i = 0; i < 9; i++) mesh(new T.BoxGeometry(1.32, 0.04, 0.05), std("#174b88", 0.8), [0, 0.13, -1.2 + i * 0.3], g); const pip: P3[] = []; for (let a = -5; a < 6; a++) for (let b = -13; b < 14; b++) { const X = a * 0.115 + (b % 2 ? 0.055 : 0), Z = b * 0.12; if ((X / 0.64) ** 2 + (Math.max(0, Math.abs(Z) - 1.0) / 0.64) ** 2 < 1) pip.push([X, 0.418, Z]); } dots(new T.SphereGeometry(0.022, 8, 6), std("#dfe6ea", 0.7), pip, g); }
  const can = group(); { const skin = std("#b7823e", 0.67, { clearcoat: .12 }), rimM = std("#926234", 0.35); can.position.set(1.7, 0, -6.6); can.rotation.y = -0.35; mesh(new T.LatheGeometry([[0, 0], [1.0, 0], [1.05, 0.08], [0.95, 1.9], [0.85, 2.1], [0.6, 2.15], [0.55, 2.05], [0.8, 1.95], [0.9, 0.2], [0, 0.15]].map(([x, y]) => new T.Vector2(x, y)), 48), skin, [0, 0, 0], can); for (const y of [0.3, 1.6]) { const q = mesh(new T.TorusGeometry(1.03 - y * 0.055, 0.04, 10, 48), rimM, [0, y, 0], can); q.rotation.x = Math.PI / 2; } mesh(tube([V(0.95, 0.5, 0), V(1.5, 1.0, 0), V(2.0, 2.0, 0), V(2.25, 2.3, 0)], 0.13, false, 16), skin, [0, 0, 0], can); const rose = mesh(new T.CylinderGeometry(0.36, 0.14, 0.32, 28), rimM, [2.36, 2.42, 0], can); rose.rotation.z = -0.85; mesh(tube([V(-0.9, 0.7, 0), V(-1.6, 1.1, 0), V(-1.45, 2.2, 0), V(-0.5, 2.75, 0), V(0.4, 2.2, 0)], 0.09, false, 14), rimM, [0, 0, 0], can); }
  const kit = gear(mesh, group, "#25b299"); [[2.95, 1.5], [-3.0, 1.75]].forEach(([x, z]) => kit.cone().position.set(x, 0, z)); kit.box.position.set(-2.95, 0, 0.75); kit.box.rotation.y = 0.5; kit.drum.position.set(3.05, 0, -0.1); kit.drum.rotation.y = -0.5; kit.tins.position.set(2.75, 0, 0.75);

  // the enamel tray, the pallet and the ice
  mesh(new T.LatheGeometry([[0, 0.005], [2.15, 0.005], [2.45, 0.2], [2.52, 0.2], [2.5, 0.23], [2.42, 0.24], [2.12, G], [0, G]].map(([x, y]) => new T.Vector2(x, y)), 96), std("#fbfaf4", 0.22, { clearcoat: 1 })); const rim = mesh(new T.TorusGeometry(2.47, 0.04, 12, 96), std("#1b4fa0", 0.25, { clearcoat: 1 }), [0, 0.22, 0]); rim.rotation.x = Math.PI / 2; const line = mesh(new T.RingGeometry(1.98, 2.03, 96), std("#1b4fa0", 0.3), [0, G + 0.003, 0]); line.rotation.x = -Math.PI / 2; for (let i = 0; i < 11; i++) { const a = i * 2.1, r = i % 3 ? 2.47 : 2.3, q = mesh(new T.CircleGeometry(0.012 + 0.016 * hash(i, 1, 31), 9), std("#3a2f2b", 0.9), [r * Math.cos(a), i % 3 ? 0.262 : 0.145, r * Math.sin(a)]); q.rotation.x = -Math.PI / 2; q.scale.x = 1.6; }
  for (const x of [-0.62, 0, 0.62]) mesh(new T.BoxGeometry(0.12, 0.12, 1.5), plank, [x, G + 0.06, 0]); for (let i = 0; i < 6; i++) mesh(lump(1.6 + 0.06 * (hash(i, 1, 32) - 0.5), 0.06, 0.2, 0.012, 0.0025, 14, 12), plank, [0.03 * (hash(i, 2, 32) - 0.5), PAL - 0.03, -0.65 + i * 0.26]).rotation.y = 0.02 * (hash(i, 3, 32) - 0.5); dots(new T.CylinderGeometry(0.014, 0.014, 0.006, 10), c.pipe, [-0.62, 0, 0.62].flatMap((x) => Array.from({ length: 12 }, (_, i): P3 => [x + (i % 2 ? 0.025 : -0.025), PAL + 0.002, -0.7 + Math.floor(i / 2) * 0.26 + (i % 2 ? 0.1 : 0)])), s.root); for (const x of [-0.62, 0, 0.62]) for (const z of [-0.6, 0, 0.6]) mesh(new T.BoxGeometry(0.16, 0.1, 0.18), plank, [x, G + 0.05, z]);
  const ice = group(), iceMat = std("#129de5", 0.11, { transparent: true, depthWrite: false, opacity: 0.68, emissive: "#1f7fd0", emissiveIntensity: 0.12, clearcoat: 1, envMapIntensity: .92 }); iceBlock(ice, iceMat); const chips = Array.from({ length: 12 }, (_, i) => mesh(new T.IcosahedronGeometry(0.035 + 0.04 * hash(i, 1, 33), 0), iceMat, [0, 0, 0]));
  const water = std("#17a5df", 0.08, { transparent: true, opacity: 0.8, clearcoat: 1, envMapIntensity: .8 }), pool = mesh((() => { const g = new T.SphereGeometry(1, 72, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1.25 * (1 + 0.1 * Math.sin(3 * a + 1) + 0.07 * Math.sin(5 * a)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * 0.03, p.getZ(i) * k * 0.86); } g.computeVertexNormals(); return g; })(), water, [0, G, 0.12]); pool.castShadow = false;
  const drops = Array.from({ length: 6 }, () => mesh(new T.SphereGeometry(0.045, 16, 12), water)), shade = new T.Mesh(new T.CircleGeometry(1, 48), new T.MeshBasicMaterial({ color: "#3a2a20", transparent: true, opacity: 0.35, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.y = PAL + 0.006; s.root.add(shade);

  const ripple = new T.MeshBasicMaterial({color: "#cef9ff", transparent: true, opacity: .88, depthWrite: false});
  const rings = drops.map(() => {
    const q = mesh(new T.TorusGeometry(1, .065, 6, 36), ripple.clone());
    q.rotation.x = Math.PI / 2;
    q.castShadow = false;
    return q;
  });
  // the box: posts, roof, three sheets of zinc, foam, pipes, pump, the painted shell and the door. It falls over as one thing
  const boxG = group(), box = group(boxG); boxG.position.set(W / 2, G, 0); box.position.x = -W / 2;
  const rust = zincMap(), zinc = std("#c3ccd1", 0.34, { map: rust, metalness: 0.7, side: T.DoubleSide, emissive: "#ff3a0c", emissiveIntensity: 0 }), sheet = (w: number, h: number) => { const g = new T.PlaneGeometry(w, h, Math.round(w * 40), 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.035 * Math.sin(p.getX(i) * TAU * 5)); g.translate(0, h / 2, 0); g.computeVertexNormals(); return g; };
  const washer = new T.CylinderGeometry(0.022, 0.024, 0.01, 14), screw = new T.CylinderGeometry(0.013, 0.013, 0.02, 6), rubberM = std("#30363a", 0.8);
  const posts = [-1, 1].flatMap((x) => [-1, 1].map((z) => mesh(new T.CylinderGeometry(0.05, 0.05, H, 14), plank, [x * (W / 2 - 0.06), H / 2, z * (D / 2 - 0.06)], box)));
  const roof = group(box), top = mesh(sheet(W + 0.1, D + 0.1), std("#d9503a", 0.4, { metalness: 0.3, side: T.DoubleSide }), [0, 0.06, (D + 0.1) / 2], roof); top.rotation.x = -Math.PI / 2; { const xs = Array.from({ length: 13 }, (_, i) => -1.2 + i * 0.2 + 0.05).filter((q) => Math.abs(q) < 1.25); for (const y of [0.18, 1.0, 1.82]) { dots(washer, rubberM, xs.map((q): P3 => [q, y, 0.042]), top, [Math.PI / 2, 0, 0]); dots(screw, c.pipe, xs.map((q): P3 => [q, y, 0.054]), top, [Math.PI / 2, 0, 0]); } } for (let i = 0; i < 5; i++) mesh(new T.BoxGeometry(0.06, 0.06, D), plank, [-1.0 + i * 0.5, 0.0, 0], roof); for (const z of [-1, 1]) mesh(new T.BoxGeometry(W, 0.08, 0.08), plank, [0, -0.02, z * (D / 2 - 0.06)], roof); const ropes = [-1, 1].map((x) => c.bar(V(x * 0.9, 0.05, 0), V(x * 0.15, 6, 0), 0.012, dark, roof));
  const walls = [[-W / 2, 0, -Math.PI / 2, D], [0, -D / 2, Math.PI, W], [W / 2, 0, Math.PI / 2, D]].map(([x, z, r, w]) => { const a = group(box), h = group(a); a.position.set(x, 0, z); a.rotation.y = r; mesh(sheet(w, H - 0.02), zinc, [0, 0, 0], h); const n = Math.round(w * 5), xs = Array.from({ length: n }, (_, i) => -((n - 1) / 2) * 0.2 + i * 0.2 + (n % 2 ? 0.05 : -0.05)).filter((q) => Math.abs(q) < w / 2 - 0.04); for (const y of [0.42, 1.72, 3.05]) { mesh(new T.BoxGeometry(w - 0.06, 0.09, 0.045), plank, [0, y, -0.06], h); dots(washer, rubberM, xs.map((q): P3 => [q, y, 0.04]), h, [Math.PI / 2, 0, 0]); dots(screw, c.pipe, xs.map((q): P3 => [q, y, 0.052]), h, [Math.PI / 2, 0, 0]); } return h; });
  const foamMat = std("#dfa237", 0.95, { bumpScale: 4, ...foamMaps() }), foamG = (w: number, h: number, d: number) => lump(w, h, d, 0.05, 0.007, 7, 26), TH = 0.2;
  const foam: [T.Mesh, (k: number) => void][] = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([x, z]) => { if (x) { const q = mesh(foamG(TH, H - 0.12, D - 0.1), foamMat, [0, H / 2, 0.02], box); return [q, (k) => { q.scale.x = k; q.position.x = x * (W / 2 - 0.05 - (TH * k) / 2); }]; } if (z < 0) { const q = mesh(foamG(W - 0.14, H - 0.12, TH), foamMat, [0, H / 2, 0], box); return [q, (k) => { q.scale.z = k; q.position.z = -D / 2 + 0.05 + (TH * k) / 2; }]; } const q = mesh(foamG(W - 0.14, TH, D - 0.1), foamMat, [0, 0, 0.02], box); return [q, (k) => { q.scale.y = k; q.position.y = H - 0.04 - (TH * k) / 2; }]; });
  const lamp = new T.PointLight("#fff3d6", 0, 6, 1.6); lamp.position.set(0, H - 0.7, 0.75); box.add(lamp); const bulb = group(box); bulb.position.set(0, H - 0.24, 0.35); mesh(new T.CylinderGeometry(0.06, 0.07, 0.09, 20), rubberM, [0, -0.02, 0], bulb); mesh(new T.CylinderGeometry(0.04, 0.04, 0.05, 16), brass, [0, -0.085, 0], bulb); mesh(new T.SphereGeometry(0.075, 24, 18), std("#fff6da", 0.2, { emissive: "#ffe6a3", emissiveIntensity: 1.2 }), [0, -0.17, 0], bulb).castShadow = false; for (let i = 0; i < 4; i++) { const q = mesh(new T.TorusGeometry(0.1, 0.006, 6, 24, Math.PI), c.pipe, [0, -0.13, 0], bulb); q.rotation.set(0, (i * Math.PI) / 4, Math.PI); }

  // the pipe: round the back wall inside, to the pump at the side, round the back outside, through a thin coil and in again
  const zi = -D / 2 + 0.36, zo = -D / 2 - 0.2, inside: P3[] = [[0.9, 3.0, zi]]; for (let i = 0; i < 6; i++) { const y = 3.0 - i * 0.24, a = i % 2 ? 1 : -1; inside.push([a * 0.78, y, zi]); if (i < 5) inside.push([a * 0.78, y - 0.24, zi]); } inside[0] = [0.82, 3.0, zi];
  const evap = bend(inside), toPump = bend([inside[inside.length - 1], [0.98, 1.8, zi], [W / 2 + 0.35, 1.8, zi], [W / 2 + 0.35, 0.75, zi], [W / 2 + 0.35, 0.75, -0.1]]), outs: P3[] = [[W / 2 + 0.35, 0.5, -0.2], [W / 2 + 0.35, 0.5, zo]]; for (let i = 0; i < 7; i++) { const y = 0.5 + i * 0.36, a = i % 2 ? 1 : -1; outs.push([-a * 0.9, y, zo], [-a * 0.9, y + 0.36, zo]); } outs.push([0.9, 3.27, zo]);
  const cond = bend(outs), thinP = Array.from({ length: 60 }, (_, i) => V(1.02 + 0.09 * Math.cos((i / 59) * TAU * 5), 3.25 - 0.25 * (i / 59), zo + 0.03 + 0.09 * Math.sin((i / 59) * TAU * 5))), thin = new T.CatmullRomCurve3([...thinP, V(0.95, 3.0, zi - 0.2), V(...inside[0])]);
  const glass = std("#52b9e1", 0.05, { transparent: true, opacity: 0.26, envMapIntensity: 0.6, depthWrite: false }), black = std("#2b3136", 0.35, { metalness: 0.5, emissive: "#ff2a00", emissiveIntensity: 0 }), copper = std("#d9793f", 0.3, { metalness: 0.7 }), pipeOf = (cv: T.Curve<T.Vector3>, n: number, r: number, mat: T.Material) => { const g = new T.TubeGeometry(cv, n, r, 12), q = mesh(g, mat, [0, 0, 0], box); return (u: number) => { q.visible = u > 0; g.setDrawRange(0, Math.floor(n * clamp(u)) * 72); }; };
  const grow0 = new T.Group(), grow = [pipeOf(evap, 400, 0.075, glass), pipeOf(toPump, 120, 0.06, copper), pipeOf(cond, 500, 0.055, black), pipeOf(thin, 300, 0.018, copper)];
  const clipM = std("#8d969c", 0.3, { metalness: 0.85 }), clips = group(box), backBits = group(box); for (let i = 0; i < 6; i++) for (const x of [-0.45, 0.45]) { const y = 3.0 - i * 0.24, q = mesh(new T.TorusGeometry(0.085, 0.012, 8, 18, Math.PI), clipM, [x, y, zi], clips); q.rotation.y = Math.PI / 2; q.rotation.z = Math.PI / 2 - Math.PI / 2; mesh(new T.BoxGeometry(0.03, 0.22, 0.012), clipM, [x, y, zi - 0.06], clips); } dots(new T.CylinderGeometry(0.009, 0.009, 2.45, 6), std("#3b4247", 0.4, { metalness: 0.6 }), Array.from({ length: 23 }, (_, i): P3 => [-0.88 + i * 0.08, 1.9, zo - 0.06]), backBits); for (const x of [-0.98, 0.98]) for (const y of [0.9, 2.8]) { mesh(new T.BoxGeometry(0.07, 0.16, 0.2), clipM, [x, y, zo + 0.08], backBits); mesh(new T.CylinderGeometry(0.018, 0.018, 0.02, 6), rubberM, [x, y, zo - 0.03], backBits).rotation.x = Math.PI / 2; } for (const [x, y, z] of [[W / 2 + 0.35, 1.45, zi], [W / 2 + 0.35, 1.05, zi]] as P3[]) mesh(new T.CylinderGeometry(0.078, 0.078, 0.07, 6), brass, [x, y, z], backBits);
  const NB = 150, bead = new T.InstancedMesh(new T.SphereGeometry(0.052, 14, 10), std("#ffffff", 0.2, { envMapIntensity: 0.4 }), NB), pts = evap.getSpacedPoints(600), mat4 = new T.Matrix4(), col = new T.Color(), blue = new T.Color("#0024b0"), white = new T.Color("#eefaff"); bead.frustumCulled = false; box.add(bead);
  const frost = Array.from({ length: 90 }, (_, i) => { const p = pts[Math.floor(hash(i, 1, 9) * 600)], a = hash(i, 2, 9) * TAU, q = mesh(new T.IcosahedronGeometry(0.03 + 0.035 * hash(i, 3, 9), 0), std("#ffffff", 0.6), [p.x, p.y + 0.075 * Math.sin(a), p.z + 0.075 * Math.cos(a)], box); q.castShadow = false; return q; });
  // the pump: a red drum with a T-bar two men throw themselves on
  const pump = group(box); pump.position.set(W / 2 + 0.35, 0, 0.1); const redM = std("#d92f2a", 0.3, { clearcoat: 1 }); mesh(new T.CylinderGeometry(0.27, 0.27, 0.62, 40), redM, [0, 0.42, 0], pump); mesh(new T.SphereGeometry(0.27, 40, 16, 0, TAU, 0, Math.PI / 2), redM, [0, 0.73, 0], pump).scale.y = 0.6; for (const y of [0.18, 0.66]) mesh(new T.TorusGeometry(0.275, 0.025, 10, 40), brass, [0, y, 0], pump).rotation.x = Math.PI / 2; for (const x of [-1, 1]) mesh(new T.BoxGeometry(0.1, 0.12, 0.5), dark, [x * 0.2, 0.06, 0], pump);
  const bar = group(pump); mesh(new T.CylinderGeometry(0.03, 0.03, 0.55, 14), steel, [0, 0, 0], bar);
  c.bar(V(0, .28, 0), V(.18, .28, .36), .027, steel, bar);
  const grip = mesh(new T.CapsuleGeometry(.019, .8, 6, 14), dark, [.18, .28, .36], bar);
  grip.rotation.z = Math.PI / 2;
  for (const x of [-.21, .57]) mesh(new T.SphereGeometry(.036, 14, 10), brass, [x,.28,.36], bar);
  const dial = mesh(new T.CylinderGeometry(0.125, 0.125, 0.06, 32), brass, [0, 0.42, 0.28], pump); dial.rotation.x = Math.PI / 2; mesh(new T.CircleGeometry(0.108, 36), std("#ffffff", 0.35, { map: dialMap() }), [0, 0.42, 0.3112], pump); mesh(new T.SphereGeometry(0.014, 12, 8), dark, [0, 0.42, 0.315], pump); for (const y of [0.18, 0.66]) dots(new T.SphereGeometry(0.014, 10, 8), brass, Array.from({ length: 18 }, (_, i): P3 => [0.302 * Math.cos((i / 18) * TAU), y, 0.302 * Math.sin((i / 18) * TAU)]), pump); mesh(new T.CylinderGeometry(0.075, 0.1, 0.08, 24), brass, [0, 0.9, 0], pump); mesh(new T.CylinderGeometry(0.05, 0.05, 0.05, 6), clipM, [0, 0.955, 0], pump); { mesh(new T.CylinderGeometry(0.2725, 0.2725, 0.1, 24, 1, true, Math.PI / 4 - 0.4, 0.8), printed(["POMPA"], "#f7c727", "#1d1b18", 0.218, 0.1), [0, 0.52, 0], pump); const wheel = mesh(new T.TorusGeometry(0.075, 0.014, 10, 26), rubberM, [0.36, 0.42, 0.02], pump); wheel.rotation.y = Math.PI / 2; for (const r of [0, Math.PI / 2]) { const sp = mesh(new T.CylinderGeometry(0.008, 0.008, 0.15, 8), rubberM, [0.36, 0.42, 0.02], pump); sp.rotation.x = r; } const st = mesh(new T.CylinderGeometry(0.025, 0.025, 0.14, 12), brass, [0.3, 0.42, 0.02], pump); st.rotation.z = Math.PI / 2; } for (const x of [-1, 1]) mesh(new T.BoxGeometry(0.14, 0.03, 0.56), rubberM, [x * 0.2, 0.012, 0], pump); const hand = mesh(new T.BoxGeometry(0.016, 0.09, 0.012), dark, [0, 0.42, 0.318], pump); hand.geometry.translate(0, 0.035, 0);
  const socks = [-0.55, -0.2, 0.35, 0.68].map((x, i) => { const g = group(box); g.position.set(x, 2.55, zo - 0.08); const q = std(["#f6c61f", "#f6c61f", "#e2558f", "#e2558f"][i], 0.9); mesh(new T.CapsuleGeometry(0.06, 0.18, 6, 14), q, [0, -0.13, 0], g); const f = mesh(new T.CapsuleGeometry(0.055, 0.1, 6, 14), q, [0.06, -0.25, 0], g); f.rotation.z = 1.35; mesh(new T.CylinderGeometry(0.066, 0.066, 0.06, 18), std("#ffffff", 0.9), [0, 0, 0], g); for (const y of [-0.09, -0.14]) mesh(new T.CylinderGeometry(0.0625, 0.0625, 0.022, 18), std("#ffffff", 0.9), [0, y, 0], g); mesh(new T.SphereGeometry(0.057, 14, 10), std("#ffffff", 0.9), [0.115, -0.262, 0], g); mesh(new T.BoxGeometry(0.022, 0.12, 0.05), plank, [0, 0.05, 0], g); return g; });

  // the shell gets its paint from the top down; the door hangs on the right
  const wipe = new T.Plane(V(0, 1, 0), 0), cutP = new T.Plane(V(1, 0, 0), 100), mint = std("#25b299", 0.38, { clearcoat: .29, clippingPlanes: [wipe], clipShadows: true }), chrome = std("#e8edf0", 0.12, { metalness: 0.95, envMapIntensity: 1.6, clippingPlanes: [wipe] }), E = 0.1;
  const shell = group(box); rbox(E, H + 0.2, D + 0.2, 0.05, mint, [-W / 2 - 0.09, H / 2 + 0.06, 0], shell); rbox(E, H + 0.2, D + 0.2, 0.05, mint, [W / 2 + 0.09, H / 2 + 0.06, 0], shell); rbox(W + 0.28, 0.16, D + 0.2, 0.07, mint, [0, H + 0.13, 0], shell); rbox(W + 0.2, 0.12, D + 0.2, 0.05, mint, [0, 0.0, 0], shell);
  const sill = rbox(W, 0.28, 0.2, 0.04, std("#aeb7bc", 0.35, { metalness: 0.75 }), [0, 0.13, D / 2 + 0.06], box); rbox(W + 0.26, 0.3, 0.16, 0.05, mint, [0, 0.09, D / 2 + 0.24], shell); const door = group(box); door.scale.y = 0.93; door.position.set(W / 2, 0, D / 2 + 0.04); const doorZ = zinc.clone(), doorF = foamMat.clone(), rub = std("#5a6268", 0.7); for (const q of [doorZ, doorF, rub]) q.clippingPlanes = [cutP]; const plate = mesh(sheet(W, H - 0.02), doorZ, [-W / 2, 0, 0.2], door); { const at = (y: number, z: number) => Array.from({ length: Math.round(W * 5) - 1 }, (_, i): P3 => [-W + 0.15 + i * 0.2, y, z]).filter((q) => q[0] < -0.08), cut = { clippingPlanes: [cutP] }; for (const y of [0.42, 1.72, 3.05]) { dots(washer, std("#30363a", 0.8, cut), at(y, 0.24), door, [Math.PI / 2, 0, 0]); dots(screw, std("#aeb6bb", 0.3, { metalness: 0.8, ...cut }), at(y, 0.252), door, [Math.PI / 2, 0, 0]); } } void plate; rbox(W - 0.12, H - 0.14, 0.15, 0.04, doorF, [-W / 2, H / 2, 0.09], door);
  const seal = [[-W / 2, 0.12, W - 0.2, 0.09], [-W / 2, H - 0.12, W - 0.2, 0.09], [-0.12, H / 2, 0.09, H - 0.2], [-W + 0.12, H / 2, 0.09, H - 0.2]].map(([x, y, w, h]) => rbox(w, h, 0.07, 0.03, rub, [x, y, 0], door)); const face = mesh(new T.PlaneGeometry(0.2, H - 0.14), std("#e8493f", 0.7, { side: T.DoubleSide }), [0.62, H / 2, D / 2 + 0.13], box); face.rotation.y = -Math.PI / 2;
  const front = rbox(W + 0.26, H + 0.24, 0.16, 0.08, mint, [-W / 2, H / 2 + 0.07, 0.3], door); void front; const grab = mesh(new T.CapsuleGeometry(0.045, 0.75, 8, 18), chrome, [-W + 0.22, 2.0, 0.48], door); void grab; for (const y of [1.66, 2.34]) mesh(new T.BoxGeometry(0.06, 0.06, 0.14), chrome, [-W + 0.22, y, 0.42], door); rbox(0.86, 0.26, 0.04, 0.02, chrome, [-W / 2, H - 0.42, 0.4], door); { const wiped = { clippingPlanes: [wipe] }, name = mesh(new T.PlaneGeometry(0.78, 0.19), printed(["SALJU"], "#1f6f64", "#f4fbf8", 0.78, 0.19, wiped), [-W / 2, H - 0.42, 0.4225], door); name.castShadow = false; mesh(new T.BoxGeometry(W + 0.2, 0.045, 0.03), chrome, [-W / 2, 0.32, 0.385], door);
    for (const y of [0.55, 2.35, 3.2]) { mesh(new T.CylinderGeometry(0.045, 0.045, 0.24, 18), chrome, [0.09, y, 0.36], door); mesh(new T.CylinderGeometry(0.03, 0.03, 0.2, 14), std("#6d757b", 0.4, { metalness: 0.8, clippingPlanes: [cutP] }), [0.03, y, 0.2], door); }
    const note = mesh(new T.PlaneGeometry(0.62, 0.72), printed(["TUTUP", "PINTU", "YA!"], "#fff9de", "#c8322b", 0.62, 0.72, { ...wiped, side: T.DoubleSide }, true), [-1.05, 1.75, 0.392], door); note.rotation.z = -0.07; const mag = (x: number, y: number, q: string, r = 0.06) => { const e = mesh(new T.SphereGeometry(r, 20, 14), std(q, 0.25, { clearcoat: 1, ...wiped }), [x, y, 0.395], door); e.scale.z = 0.45; return e; }; mag(-1.03, 2.05, "#e33b35"); mag(-1.62, 1.95, "#f39a1f", 0.085); mesh(new T.CapsuleGeometry(0.008, 0.03, 4, 8), std("#4c8b3a", 0.6, wiped), [-1.61, 2.045, 0.4], door); mag(-0.52, 1.5, "#f5d227", 0.05); mag(-0.44, 1.53, "#f5d227", 0.05); mag(-0.48, 1.46, "#f5d227", 0.05);
    for (const y of [1.66, 2.34]) mesh(new T.SphereGeometry(0.05, 18, 12), chrome, [-W + 0.22, y, 0.48], door); }
  // A recessed pull and a louvred toe grille share the enamel reveal.
  const trim = std("#104c4c", .45, { clippingPlanes: [wipe], clipShadows: true });
  rbox(.15, .92, .035, .017, trim, [-W + .22, 2, .383], door);
  for (const y of [1.66, 2.34]) rbox(.135, .085, .08, .02, chrome, [-W + .22, y, .425], door);
  for (let i = -7; i <= 7; i++) rbox(.092, .053, .027, .013, trim, [i * .145, .105, D/2 + .314], shell);
  const rack = group(box); for (let i = 0; i < 15; i++) c.bar(V(-0.94 + i * 0.134, 1.5, -0.55), V(-0.94 + i * 0.134, 1.5, 0.62), 0.009, clipM, rack); for (const z of [-0.55, 0.03, 0.62]) c.bar(V(-1.0, 1.488, z), V(1.0, 1.488, z), 0.014, clipM, rack); const knob = mesh(new T.CylinderGeometry(0.1, 0.11, 0.06, 28), rubberM, [0.93, 2.55, 0.55], rack); knob.rotation.z = Math.PI / 2; for (const x of [-1, 1]) for (const z of [-0.7, 0.75]) mesh(new T.CylinderGeometry(0.09, 0.11, 0.07, 20), rubberM, [x * 1.15, 0.0, z], shell); const seam = mesh(new T.BoxGeometry(W + 0.27, 0.025, 0.165), std("#11514b", 0.6, { clippingPlanes: [wipe] }), [-W / 2, 2.62, 0.301], door); void seam;
  { const tape = std("#dfe5e8", 0.25, { metalness: 0.8, clippingPlanes: [cutP] }); for (const y of [0.9, 2.2]) mesh(new T.BoxGeometry(W - 0.2, 0.07, 0.004), tape, [-W / 2, y, 0.011], door); const latch = group(door), lm = std("#6d757b", 0.35, { metalness: 0.8, clippingPlanes: [cutP] }); latch.position.set(-W + 0.18, 1.7, 0.25); mesh(new T.BoxGeometry(0.16, 0.24, 0.03), lm, [0, 0, 0], latch); mesh(new T.CapsuleGeometry(0.025, 0.18, 6, 12), lm, [0.03, 0, 0.06], latch); }
  const lift = group(); rbox(1.7, 0.07, 0.4, 0.02, plank, [0, 0, 0], lift); for (const x of [-0.8, 0.8]) c.bar(V(x, 0, 0), V(x, 9, 0), 0.011, dark, lift); const rolls = [-0.45, 0.45].map((x) => { const g = group(lift); g.position.set(x, .42, -.25); const q = mesh(new T.CylinderGeometry(0.05, 0.05, 0.3, 18), std("#25b299", 0.9), [0, 0, 0], g); q.rotation.z = Math.PI / 2; for (const x of [-0.155, 0.155]) { const e = mesh(new T.CylinderGeometry(0.035, 0.035, 0.012, 14), c.pipe, [x, 0, 0], g); e.rotation.z = Math.PI / 2; } mesh(tube([V(0.165, 0, 0), V(0.2, 0, 0.05), V(0.2, -0.06, 0.08), V(0, -.07, .09)], .008), c.pipe, [0, 0, 0], g);
    c.bar(V(-.12,-.07,.09), V(.12,-.07,.09), .013, dark, g);
    return g; });

  // heat, wind, cold air
  const hotM = std("#ff3b12", 0.4, { emissive: "#ff2a00", emissiveIntensity: 1.1 }), heat = Array.from({ length: 26 }, () => { const q = mesh(new T.SphereGeometry(0.05, 14, 10), hotM); q.castShadow = false; return q; });
  const windM = new T.MeshBasicMaterial({ color: "#ff9a4a", transparent: true, opacity: 0.6 }), wind = Array.from({ length: 12 }, (_, i) => { const y = 0.5 + 2.6 * hash(i, 1, 4), q = new T.Mesh(tube([0, 1, 2, 3, 4, 5].map((k) => V(k * 0.42, 0.13 * Math.sin(k * 1.5 + i), 0)), 0.022, false, 8), windM); q.position.set(0, y, 1.6 * (hash(i, 2, 4) - 0.4)); s.root.add(q); return q; }), helmet = group(); mesh(new T.SphereGeometry(0.09, 22, 12, 0, TAU, 0, Math.PI / 2), std("#ffd21f", 0.3), [0, 0, 0], helmet); mesh(new T.CylinderGeometry(0.108, 0.11, 0.012, 24), std("#ffd21f", 0.3), [0, 0, 0.014], helmet);
  const fogM = Array.from({ length: 30 }, () => soft("#e9f8ff", 0)), fogs = fogM.map((q) => { const p = new T.Sprite(q); s.root.add(p); return p; });

  // inside the foam: hot zinc on the left, cold on the right, bubbles of gas between them, and heat that gets lost
  const lab = group(); lab.position.set(...M); mesh(new T.PlaneGeometry(9, 9), std("#d99b2b", 0.9), [0, 0, -1.3], lab); const cell = std("#ffcd64", 0.2, { transparent: true, opacity: 0.42, clearcoat: 1, depthWrite: false, envMapIntensity: .5 }), cells = Array.from({ length: 96 }, (_, i) => { const l = i % 2, row = Math.floor(i / 2) % 8, cl = Math.floor(i / 16), r = 0.27 + 0.09 * hash(i, 1, 6), q = mesh(new T.SphereGeometry(r, 28, 20), cell, [-1.25 + cl * 0.52 + (row % 2) * 0.26 + l * 0.12, -2.1 + row * 0.58 + l * 0.2, -0.75 + l * 0.6], lab); q.castShadow = false; return q; });
  const hotWall = mesh(sheet(3, 8), std("#ff6a3a", 0.4, { metalness: 0.3, emissive: "#ff2a00", emissiveIntensity: 0.9, side: T.DoubleSide }), [-1.28, -4, 0], lab); hotWall.rotation.y = Math.PI / 2; const cold = mesh(new T.BoxGeometry(0.5, 8, 3), std("#a9e2ff", 0.1, { clearcoat: 1, emissive: "#3aa0e0", emissiveIntensity: 0.25 }), [1.5, 0, 0], lab); void cold;
  const lost = Array.from({ length: 16 }, () => { const q = mesh(new T.SphereGeometry(0.085, 18, 14), hotM, [0, 0, 0], lab); q.castShadow = false; return q; });

  // the men: 4 is the foreman in the white helmet, "kamu"
  const look = (x: number, z: number, to: [number, number]) => Math.atan2(to[0] - x, to[1] - z), k = (t: number, x: number, z: number, act: Act, to: [number, number] = [0, 0], y = G, hop?: number): Key => [t, [x, y, z], look(x, z, to), act, hop], ids = [4, 0, 1, 2, 3, 5, 6, 7, 8], men = ids.map((i) => { const g = figures[i] = group(); return kind ? builder(kind, i, g) : () => {}; }), CAM: [number, number] = [1, 9];
  const home: [number, number][] = [[1.0, 1.35], [-1.25, 1.05], [-1.55, 0.1], [1.6, 0.35], [-0.55, 1.6], [1.35, -0.75], [-1.2, -0.95], [0.2, 1.85], [1.85, 1.0]];
  const own: Key[][] = [
    [k(2.3, 1.0, 1.35, "hold", CAM), k(4.1, 1.0, 1.35, "push"), k(SUN + 0.2, 1.05, 1.4, "duck"), k(8.6, 1.2, 1.7, "hold", [0, 0]), k(ROOF, 1.2, 1.7, "cheer"), k(WIND + 0.1, 1.35, 1.6, "duck"), k(13.4, 1.1, 1.9, "hold"), k(WALLS[2], 1.1, 1.9, "cheer"), k(17.3, -1.95, 1.25, "duck", [-1.3, 0.3]), k(18.6, -1.2, 1.7, "hold"), k(20.5, 0.9, 1.75, "cheer"), k(26.6, 0.85, 1.25, "push"), k(COLD, 1.0, 1.7, "duck"), k(29.4, 1.2, 2.1, "hold"), k(DOOR, 1.0, 1.95, "cheer"), k(33.2, 0.7, 1.95, "cheer", CAM), k(34.36, 0.7, 1.95, "idle"), k(35.4, -.36, 1.12, "idle"), k(36.6, -.36, 1.12, "duck"), k(41, -0.75, 1.75, "hold", CAM), k(42.4, -0.75, 1.75, "push"), k(PIPE, -0.8, 1.5, "hold"), k(BOIL, -0.8, 1.5, "cheer"), k(EMPTY, -0.8, 1.5, "duck"), k(53, 2.3, 1.1, "hold", [1.6, 0]), k(56.3, -1.2, -2.0, "cheer", [0, -1]), k(60.2, -.36, 1.12, "idle"), k(STOP, -.36, 1.12, "cheer"), k(63, 1.5, 2.1, "hold"), k(KULKAS, 1.5, 2.1, "cheer", CAM), k(CREAK + 0.2, 1.5, 2.1, "idle"), k(WOI, 1.2, 2.2, "duck"), k(73.2, 1.0, 1.35, "duck")],
    [k(9.0, -1.45, 1.05, "up"), k(ROOF + 0.4, -1.5, 1.2, "cheer"), k(WIND + 0.25, -1.0, 1.4, "fly"), k(12.2, -0.4, 1.75, "duck", [-3, 1.5], G, 0.4), k(13.9, -1.62, 0.5, "push", [0, 0.5]), k(HOT, -1.62, 0.5, "push", [0, 0.5]), k(HOT + 0.45, -2.05, 0.75, "fly", [-0.5, 0.7], G, 0.5), k(18, -2.05, 0.75, "hold", [-3, 5]), k(19.6, -0.95, 1.35, "push", [-1.2, 0]), k(20.6, -0.95, 1.5, "cheer"), k(COLD + 0.1, -0.9, 1.5, "duck"), k(30.2, -1.0, 1.7, "push", [0, 1]), k(DOOR + 0.2, -1.1, 1.9, "cheer"), k(34.36, -1.1, 1.9, "idle"), k(42.9, -0.2, 0.05, "up", [-0.2, -2], 1.1, 0.8), k(BOIL, -0.2, 0.05, "cheer", [-0.2, -2], 1.1), k(EMPTY, -0.2, 0.05, "duck", [-0.2, -2], 1.1), k(PUMP + 0.3, 1.6, 0.6, "up", [1.6, 0], G, 0.7), k(60.2, 1.6, 0.6, "up", [1.6, 0]), k(62.9, -0.45, 1.95, "push", [-0.45, 0]), k(67.5, -1.45, 1.56, "cheer", CAM), k(69.4, -0.7, 0.55, "sit", CAM), k(73.4, -1.25, 1.05, "duck")],
    [k(9.0, -1.5, -0.95, "up"), k(ROOF + 0.4, -1.7, -0.6, "cheer"), k(WIND + 0.2, -1.5, 0.4, "duck"), k(13.9, -1.62, -0.25, "push", [0, -0.25]), k(HOT + 0.2, -2.1, -0.2, "duck", [0, 0], G, 0.3), k(19, -1.8, 1.0, "cheer"), k(30.2, -1.75, 1.5, "cheer"), k(34.36, -1.75, 1.5, "idle"), k(56.2, -0.5, -1.95, "cheer", [0, -1]), k(60.3, -1.8, 0.9, "cheer"), k(69.3, -0.8, 0.2, "sit", CAM), k(73.4, -1.55, 0.1, "duck")],
    [k(9.0, 1.5, 1.05, "up"), k(ROOF + 0.4, 1.75, 0.8, "cheer"), k(WIND + 0.25, 1.6, 0.9, "duck"), k(14.7, 1.62, 0.45, "push", [0, 0.45]), k(16, 1.9, 0.6, "cheer"), k(19.6, 0.95, 1.35, "push", [1.2, 0]), k(20.6, 1.4, 1.6, "cheer"), k(COLD + 0.1, 1.6, 1.6, "duck"), k(30.2, 1.75, 1.9, "push", [0, 1.2]), k(DOOR + 0.2, 1.75, 1.8, "cheer"), k(34.36, 1.75, 1.8, "idle"), k(42.9, 0.22, 0.05, "up", [0.22, -2], 1.1, 0.8), k(BOIL, 0.22, 0.05, "cheer", [0.22, -2], 1.1), k(EMPTY, 0.22, 0.05, "duck", [0.22, -2], 1.1), k(PUMP + 0.45, 2.1, 0.1, "up", [1.6, 0.1], G, 0.7), k(60.2, 2.1, 0.1, "up", [1.6, 0]), k(62.9, 0.45, 1.95, "push", [0.45, 0]), k(67.5, 1.55, 1.56, "cheer", CAM), k(69.4, 0.6, 0.6, "sit", CAM), k(73.4, 1.6, 0.35, "duck")],
    [k(SUN + 0.4, -0.55, 1.7, "duck"), k(ROOF, -0.55, 1.8, "cheer"), k(WIND + 0.3, -0.3, 1.8, "fly"), k(12.4, 0.5, 1.9, "duck", [-3, 1.5], G, 0.5), k(19, -0.3, 2.0, "cheer"), k(26.4, -0.6, 1.2, "idle"), k(COLD, -0.75, 1.7, "duck"), k(DOOR, -0.4, 2.0, "cheer"), k(34.36, -0.3, 2.0, "idle"), k(35.3, 0.35, 1.35, "idle"), k(37, 0.35, 1.35, "duck"), k(41.5, 0.3, 1.8, "idle"), k(56.2, 0.15, -2.05, "cheer", [0, -1]), k(60.2, 0.4, 1.35, "idle"), k(STOP + 0.1, 0.4, 1.35, "cheer"), k(63, -1.0, 2.15, "cheer"), k(69.4, -0.25, 0.7, "sit", CAM), k(73.4, -0.55, 1.6, "duck")],
    [k(9.0, 1.5, -0.95, "up"), k(WIND + 0.2, 1.6, -0.6, "duck"), k(14.7, 1.62, -0.35, "push", [0, -0.35]), k(16, 1.95, -0.3, "cheer"), k(34.36, 1.95, 0.4, "idle"), k(53, 2.15, -0.7, "cheer", [1.6, 0]), k(56.2, 0.85, -1.9, "duck", [0, -1]), k(60.3, 2.1, 0.6, "cheer"), k(69.4, 0.85, 0.15, "sit", CAM), k(73.4, 1.35, -0.75, "duck")],
    [k(WALLS[1] - 0.4, -0.5, -1.3, "push", [-0.5, 0]), k(17, -1.9, -0.9, "cheer"), k(56.2, -1.75, -1.6, "duck", [0, -1]), k(63, -1.95, 1.2, "cheer"), k(73.4, -1.2, -0.95, "duck")],
    [k(SUN + 0.3, 0.2, 1.9, "duck"), k(ROOF, 0.2, 2.0, "cheer"), k(WIND + 0.2, 0.3, 2.0, "duck"), k(WALLS[2], 0.2, 2.1, "cheer"), k(COLD, 0.25, 1.9, "duck"), k(DOOR, 0.25, 2.1, "cheer"), k(34.36, 0.25, 2.1, "idle"), k(35.35, 1.25, 1.9, "idle"), k(43, 1.25, 1.9, "cheer"), k(EMPTY, 1.25, 1.9, "duck"), k(63, 0.9, 2.2, "cheer"), k(69.4, 0.2, 0.75, "sit", CAM), k(73.4, 0.2, 1.85, "duck")],
    [k(ROOF, 1.95, 1.2, "cheer"), k(WIND + 0.2, 2.0, 1.1, "duck"), k(WALLS[2], 2.0, 1.2, "cheer"), k(34.36, 2.05, 1.2, "idle"), k(53.6, 2.3, -0.3, "cheer", [1.6, 0]), k(63, 2.1, 1.3, "cheer"), k(73.4, 1.85, 1.0, "duck")],
  ];
  const tracks = own.map((o, i) => { const [x, z] = home[i], y0 = G; return [k(0, x, z, "duck", [0, 0], y0), k(DROP + i * .014, x, z, "cheer", [0, 0], y0), ...o, k(TOTAL, x, z, "duck", [0, 0], y0)]; });
  for (const tr of tracks) { const j = tr.findIndex((q) => q[0] > 62.6); tr.splice(j, 0, [62.6, ...(tr[j - 1].slice(1, 4) as [P3, number, Act])]); }   // nobody walks through the relief before the cut
  const LOUNGE = [1, 2, 4, 5, 7];

  // A second hull would survive the cut or draw ahead of the paint.
  for (const g of [...figures, ice, lab, rack, ...heat, ...frost, ...rolls]) g.traverse(q => q.userData.noLine = true);
  s.root.traverse(q => {
    if (!(q instanceof T.Mesh)) return;
    const mat = q.material;
    q.geometry.computeBoundingSphere();
    if (mat.clippingPlanes?.length || q.geometry.boundingSphere.radius < .155 ||
        q.geometry.type === "TubeGeometry" || q.geometry.type === "RingGeometry") q.userData.noLine = true;
  });
  const w = s.world([ice, pool, shade, bead, grow0, ...fogs, ...wind, ...chips, lab]); w.fog = new T.FogExp2("#ffe9ce", .021); w.focus = (t, cam) => { const a = shotAt(t); return t > MACRO[0] && t < MACRO[1] ? cam.position.distanceTo(V(...m(0, 0, -0.2))) : cam.position.distanceTo(V(...a.at)) - (t >= 62.6 && t < WOI ? 1.28 : t >= PIPE && t < 53.2 ? .05 : .45); };
  w.update = (t, cam) => {
    const v = shotAt(t); can.visible = v.eye[2] > 0 && (t < SUN - .05 || t >= 9.2); cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920); cam.updateProjectionMatrix();   // the picture sits above the caption cam.updateMatrixWorld();
    const lab0 = t >= MACRO[0] && t < MACRO[1], back = t >= 56.4 && t < 60.3, cut = t >= 35.4 && t < 62.6; lab.visible = lab0; sun.position.set(back ? -5 : -5, 9, back ? -7 : 6); sun.target.position.set(0, 1.5, 0); if (lab0) { sun.position.set(M[0] - 3, M[1] + 4, 8); sun.target.position.set(...M); } sun.target.updateMatrixWorld(); sun.intensity = 3 + 1.6 * seg(t, SUN, SUN + 0.5) * (1 - seg(t, ROOF - 0.2, ROOF));
    // ice, water
    const a = side(t), h = iceHeight(t), q = t < 2 ? ring(t, DROP, 0.085) : 0; ice.visible = a > 0.05; ice.position.set(0, PAL + h, 0); ice.scale.set(a * (1 + q), a * (1 - q), a * (1 + q)); ice.rotation.y = 0.5 * Math.min(1, h * 0.3) + 0.12; shade.visible = h > 0; shade.scale.setScalar(0.35 + 0.5 / (1 + h)); (shade.material as T.MeshBasicMaterial).opacity = 0.4 / (1 + 0.4 * h);
    iceMat.opacity = t > FALL ? 0.82 : mix(0.82, 0.94, seg(t, FOAM, FOAM + 1));                                            // yellow behind it would turn it grey
    pool.scale.setScalar(Math.max(0.01, key(t, [[SUN, 0], [ROOF, 0.45], [HOT, 0.72], [DOOR, 0.92], [STOP, 1.05], [CREAK + 0.6, 1.05], [71.8, 1.6], [72.6, 1.6], [73.5, 0]]))); pool.visible = t > SUN && t < 73.5;
    drops.forEach((d, i) => {
      const wave = rings[i];
      d.visible = wave.visible = false;
      for (let j = i; j < impacts.length; j += drops.length) {
        const hit = impacts[j], age = t - hit, slow = hit > DOOR && hit < STOP;
        const life = slow ? .76 : hit > STOP ? .39 : .53;
        if (age < -life || age >= .24) continue;
        const u = smooth(seg(age, -life, -.17)), fall = seg(age, -.17, 0);
        const size = side(hit - .17), offset = [-.23, .25, -.05, .34, -.31, .13][j % 6];
        const x = size * offset, z = mix(size * (.51 - .12 * offset) + .025, .83, u);
        const y = G + Math.max(.008, .03 * pool.scale.x);
        const radius = (slow ? .056 : .041) * smooth(seg(age, -life, -.19));
        d.visible = age < 0;
        d.position.set(x, mix(mix(PAL + size * .49, PAL + radius, u), y + radius, fall ** 2), z);
        d.scale.set(radius / .045, radius / .045 * (1 + .36 * Math.sin(Math.PI * fall)), radius / .045);
        wave.visible = age >= 0;
        wave.position.set(x, y + .002, .83);
        wave.scale.setScalar(.045 + .19 * (age / .24));
        (wave.material as T.MeshBasicMaterial).opacity = .96 * (1 - smooth(age / .24));
        break;
      }
    });
    // the box
    const tip = seg(t, FALL, FALL + 0.75) ** 2; boxG.visible = t > 9 && t < FALL + 1.15; boxG.rotation.z = -1.65 * tip + 0.03 * Math.sin(t * 40) * seg(t, 71.6, FALL) * (1 - tip); boxG.position.x = W / 2 + 7 * seg(t, FALL + 0.45, FALL + 1.15) ** 2;
    posts.forEach((p, i) => { const g = land(t, 9.2 + i * 0.08); p.visible = t > 9.1; p.scale.y = Math.max(0.01, g); p.position.y = (H / 2) * g; });
    { const u = seg(t, 9.25, ROOF); roof.visible = t > 9.2; roof.position.y = H + 4.2 * (1 - u) ** 2 * (u < 1 ? 1 : 0) + ring(t, ROOF, 0.05); roof.rotation.z = 0.1 * Math.sin(5 * t) * (1 - u); ropes.forEach((r) => (r.visible = t < ROOF + 0.35)); const blow = seg(t, WIND, WIND + 0.4) * (1 - seg(t, 13.2, 13.8)); roof.rotation.z += 0.02 * Math.sin(t * 26) * blow; }
    walls.forEach((g, i) => { const l = land(t, WALLS[[0, 1, 2][i]], 0.45); g.visible = t > WALLS[i] - 0.45; g.rotation.x = (1 - l) * 1.45; });
    zinc.color.set("#c3ccd1").lerp(col.set("#e8602c"), 0.75 * seg(t, HOT - 0.7, HOT) * (1 - 0.8 * seg(t, FOAM, FOAM + 1.4)) * (t < 62 ? 1 : 0)); zinc.emissiveIntensity = 0.4 * seg(t, HOT - 0.7, HOT) * (0.85 + 0.15 * Math.sin(t * 7)) * (1 - 0.75 * seg(t, FOAM, FOAM + 1.4)) * (t < 62 ? 1 : 0.3); const gf = clamp(land(t, FOAM + 0.7, 0.7)) + ring(t, FOAM + 0.7, 0.12); foam.forEach(([f, set]) => { f.visible = t > FOAM; set(Math.max(0.02, gf)); });
    bulb.visible = t > FOAM + 0.7; clips.visible = t > PIPE - 0.05 && t < FALL + 2; clips.scale.setScalar(1); backBits.visible = t > PUMP; rack.visible = t > 62.6; chips.forEach((q, i) => { const u = seg(t, DROP, DROP + 0.45), an = i * 2.4 + 0.4, r = 0.75 + (0.55 + 0.5 * hash(i, 2, 33)) * u, z = clamp(1 - seg(t, SUN, 12 + 4 * hash(i, 3, 33))); q.visible = t > DROP && z > 0.02; q.position.set(r * Math.cos(an), G + 0.02 + 1.6 * u * (1 - u) * (0.4 + hash(i, 4, 33)), r * Math.sin(an)); q.rotation.set(5 * u + i, 3 * u, i); q.scale.setScalar(Math.max(0.01, z)); });
    lamp.intensity = 3.25 * seg(t, ROOF, 15.5);
    // pipes and what runs in them
    grow[0](seg(t, PIPE - 0.1, PIPE + 1)); grow[1](seg(t, PUMP - 0.35, PUMP)); grow[2](seg(t, PUMP, PUMP + 0.8)); grow[3](seg(t, PUMP + 0.6, PUMP + 1)); const hotPipe = seg(t, PRESS, 56.4); black.emissiveIntensity = 0.8 * hotPipe * (0.8 + 0.2 * Math.sin(t * 6)) * (t > 62 ? 0 : 1);
    const run = t >= PUMP + 0.9 ? 1 : 0; for (let i = 0; i < NB; i++) { const u0 = (i + 0.5) / NB, flow = run ? (u0 + (t - PUMP) * 0.16) % 1 : u0, boil = run ? smooth((flow - 0.12) / 0.6) : smooth(seg(t, BOIL + 0.2 + 2.6 * u0, BOIL + 1.4 + 2.6 * u0)), left = run ? 1 : t < PIPE + 1 ? seg(t, PIPE + 0.2 + 0.7 * u0, PIPE + 0.35 + 0.7 * u0) : 1 - smooth(seg(t, 49.8 + 1.1 * u0, 50.4 + 1.1 * u0)); const p = pts[Math.min(599, Math.floor(clamp(flow + (run ? 0 : boil * 0.02 * Math.sin(t * 9 + i))) * 600))], j = boil * 0.022; mat4.makeScale(1, 1, 1).multiplyScalar(left * (1 - 0.45 * boil * (0.5 + 0.5 * Math.sin(t * 13 + i * 2.1)) - (run && boil > 0.5 ? 0.35 : 0))); mat4.elements[15] = 1; mat4.setPosition(p.x + j * Math.sin(t * 17 + i), p.y + j * Math.sin(t * 21 + i * 1.7), p.z); bead.setMatrixAt(i, mat4); bead.setColorAt(i, col.copy(blue).lerp(white, boil)); } bead.instanceMatrix.needsUpdate = true; if (bead.instanceColor) bead.instanceColor.needsUpdate = true; bead.visible = t > PIPE;
    const cool = Math.max(0.35 * seg(t, 47.2, 49.5), seg(t, 58, 61)); frost.forEach((f, i) => { const g = clamp(cool * 1.6 - hash(i, 4, 9) * 0.6); f.visible = g > 0.02; f.scale.setScalar(Math.max(0.01, g)); });
    { const on = land(t, PUMP, 0.3), y = pumpStroke(t); pump.visible = t > PUMP - 0.3; pump.position.y = 3 * (1 - clamp(on)) ;  bar.position.y = 1.0 + 0.16 * y; hand.rotation.z = 1.9 - 3.6 * smooth(seg(t, PRESS, 56.2)) + 0.12 * Math.sin(t * 20); }
    socks.forEach((g, i) => { g.visible = t > 56 && t < 62.6; g.rotation.x = 0.12 * Math.sin(TAU * 0.8 * t + i); });
    // paint, door
    const wy = mix(H + .6, -.4, seg(t, PAINT[0], PAINT[1]));
    wipe.constant = t >= PAINT[1] ? 50 : -(wy + G);
    lift.visible = t >= 62.6 && t < 67.78;
    lift.position.set(0, Math.max(.10, wy + G - .445) + 8 * seg(t, 67.1, 67.78) ** 2, D/2 + .72);
    rolls.forEach(r => r.visible = t < 66.84);
    cutP.constant = cut ? -0.62 : 100; face.visible = cut; const come = seg(t, 30.0, 30.45); door.visible = t > 30.0; sill.visible = t > 30.4 && !cut; door.position.y = 0.25 + 5 * (1 - come) ** 2; door.rotation.y = t < 60 ? 1.9 * (1 - seg(t, 30.45, DOOR) ** 2) + Math.abs(ring(t, DOOR, 0.05)) : 0.25 * smooth(seg(t, CREAK, CREAK + 0.7)) + 1.85 * smooth(seg(t, WOI - 0.55, WOI)); const sl = land(t, 32.28); seal.forEach((x) => { x.visible = t > 31.9 || t < 0; x.scale.z = Math.max(0.05, sl); });
    // heat: sun and wind bring it, walls let a little in, the pipe takes it, the back gives it off
    heat.forEach((d, i) => { const r1 = hash(i, 1, 7), r2 = hash(i, 2, 7), r3 = hash(i, 3, 7); let on = false, x = 0, y = 0, z = 0, sc = 1; const loop = (rate: number) => (t * rate + r1) % 1;
      if (t > 37.6 && t < BOIL + 0.4 && i < 14) { const u = loop(0.28), sd = i % 2 ? 1 : -1; on = t > 37.6 + r1 * 1.4; x = sd * mix(1.75, 0.45, u); y = mix(0.7 + 2.0 * r2, 0.75, u); z = mix(0.9 * (r3 - 0.5), 0.45, u); sc = Math.sin(Math.PI * u); }
      else if (t > 47.4 && t < 49.9) { const u = loop(0.8), p = pts[Math.floor(r2 * 599)]; on = true; x = mix(1.6 * (r3 - 0.5), p.x, u); y = mix(1.7, p.y, u); z = mix(1.0, p.z, u * u); sc = (1 - u) ** 0.4 * Math.min(1, u * 6); }
      else if (back) { const u = loop(0.45); on = t > 56.6; x = 1.8 * (r2 - 0.5) + 0.12 * Math.sin(t * 3 + i); y = 0.8 + 2.3 * r3 + 0.9 * u; z = -D / 2 - 0.25 - 1.3 * u; sc = Math.sin(Math.PI * u) * 1.1; }
      d.visible = on && sc > 0.03; d.position.set(x, y + (back ? 0 : 0.1), z); d.scale.setScalar(Math.max(0.01, sc)); });
    { const on = seg(t, WIND - 0.1, WIND + 0.2) * (1 - seg(t, 15.0, 15.4)); windM.opacity = 0.6 * on; wind.forEach((q, i) => { q.visible = on > 0; q.position.x = -6 + ((t * 5 + hash(i, 3, 4) * 10) % 10); }); const u = seg(t, 11.5, 13.2); helmet.visible = u > 0 && u < 1; helmet.position.set(-1 + 6 * u, 0.6 + 3.2 * u - 1.6 * u * u, 1.4 + u); helmet.rotation.set(9 * u, 4 * u, 7 * u); }
    { const c1 = seg(t, 26.6, COLD) * (1 - seg(t, DOOR - 0.2, DOOR + 0.2)), c2 = seg(t, CREAK + 0.2, WOI) * (1 - seg(t, FALL - 0.2, FALL + 0.4)), on = Math.max(c1, 0.45 * c2); fogs.forEach((p, i) => { const u = (t * 0.42 + hash(i, 1, 8)) % 1; p.visible = on > 0.01; fogM[i].opacity = 0.34 * on * Math.sin(Math.PI * u); p.position.set((hash(i, 2, 8) - 0.5) * 1.9 * (1 + u), 0.34 + 0.5 * (1 - u) ** 2 * hash(i, 3, 8), mix(0.5, 3.0, u)); p.scale.set(1.25 + 0.8 * u, 0.62, 1); }); }
    if (lab0) { cells.forEach((q, i) => q.scale.setScalar(1 + 0.03 * Math.sin(TAU * 0.6 * t + i))); lost.forEach((d, i) => { const u = ((t - MACRO[0]) * 0.22 + hash(i, 1, 3)) % 1, x = -1.1 + 1.25 * (1 - Math.exp(-3 * u)); d.position.set(x + 0.09 * Math.sin(t * 3.1 + i * 2), -1.9 + 3.8 * hash(i, 2, 3) + 0.28 * Math.sin(t * 2.3 + i * 1.3), 0.12 + 0.15 * Math.sin(t * 1.7 + i)); d.scale.setScalar(Math.max(0.01, Math.min(1, u * 8) * (1 - u) ** 0.8)); }); }
    leaves.forEach((l, i) => { l.rotation.z = 0.05 * Math.sin((TAU * t * 2) / 7.4 + i); });
    box.updateWorldMatrix(true, false);
    men.forEach((p, i) => {
      const g = figures[ids[i]], pair = i === 1 || i === 3, right = i === 3;
      const onBar = pair && t >= 53.2 && t < 60.3;
      const painting = pair && t >= 62.6 && t < 66.84;
      const rest = LOUNGE.includes(i) && t >= 68.85 && t <= FALL;
      const alarm = WOI + .035 * LOUNGE.indexOf(i);
      const seated = rest ? smooth(seg(t, 69.14, 69.47)) * (1 - smooth(seg(t, alarm, alarm + .25))) : undefined;
      const shock = rest ? smooth(seg(t, alarm, alarm + .13)) : undefined;
      const initial = t >= 73.4 ? 0 : t < 1.05 ? smooth(seg(t, DROP + i * .014, DROP + .13 + i * .014)) : undefined;
      const cross = i === 0 && t >= 15.95 && t < 17.3;
      const run = smooth(seg(t, 15.95, 17.3));
      const hands = p(t, tracks[i], {
        step: cross ? .5 + 13 * run : undefined, seat: seated, surprise: shock ?? initial,
        lowerArms: onBar ? 0 : painting ? .94 : undefined,
      });
      g.visible = true;
      if (cross) {
        const pos = lerp3([1.1, G, 1.9], [-1.95, G, 1.25], run);
        g.position.x = pos[0]; g.position.z = pos[2];
        g.rotation.y = mix(-1.78, look(-1.95,1.25,[-1.3,.3]) - TAU, smooth(seg(run,.86,1)));
      }
      if (t < 1.05) {
        const jump = seg(t, DROP + .04 + i * .014, DROP + .44 + i * .014);
        g.position.y = G + .64 * jump * (1 - jump);
      }
      if (pair && t >= 40.4 && t < 53.2) {
        const jump = seg(t, 42.32 + (right ? .1 : 0), 42.98 + (right ? .1 : 0));
        g.position.set((right ? 1 : -1) * mix(.77, .19, jump),
          mix(G, PAL + a, jump) + 1.75 * jump * (1 - jump), mix(.88, .05, jump));
        g.rotation.y = Math.PI;
      }
      if (onBar && hands) {
        // Place the claws on the transverse grip, then rotate the whole load about it.
        const jump = seg(t, PUMP + (right ? .17 : .06), PUMP + (right ? .58 : .47));
        g.rotation.set(.11 * Math.sin(TAU * 1.9 * (t - PRESS)) * jump, Math.PI, 0);
        g.position.set(0, 0, 0);
        const mid = hands[0].getWorldPosition(new T.Vector3()).lerp(hands[1].getWorldPosition(new T.Vector3()), .5);
        const target = grip.localToWorld(V(0, right ? -.208 : .208, 0)).sub(mid);
        g.position.set(target.x, mix(G, target.y, jump) + .78 * jump * (1 - jump), target.z);
      }
      if (painting && hands) {
        const roller = rolls[right ? 1 : 0];
        g.rotation.set(0, Math.PI, 0);
        g.position.set(roller.position.x, lift.position.y + .035, lift.position.z + .04);
        const mid = hands[0].getWorldPosition(new T.Vector3()).lerp(hands[1].getWorldPosition(new T.Vector3()), .5);
        g.position.z += lift.position.z + roller.position.z + .09 - mid.z;
        roller.position.y = mid.y - lift.position.y + .07;
        roller.children[0].rotation.x = wy * 20;
      }
      if (pair && t >= 66.84 && t < 67.5) {
        const jump = seg(t, 66.84, 67.43);
        g.position.set(mix(right ? .45 : -.45, right ? 1.55 : -1.45, jump),
          mix(.135, G, jump) + 1.46 * jump * (1 - jump), mix(1.68, 1.56, jump));
        g.rotation.y = Math.PI * (1 - jump);
      }
      if (rest) {
        const shelf = i === 4 || i === 7, seat = tracks[i].find(q => q[3] === "sit")!;
        const height = shelf ? 1.509 : PAL - G;
        g.position.set(i === 5 ? .70 : i === 2 ? -.68 : seat[1][0], height - seatDrop(seated!), shelf ? .5 : seat[1][2]);
        g.rotation.set(0, seat[2], 0);
        g.applyMatrix4(box.matrixWorld);
      }
      if (t > FALL && t < 73.4) {
        const u = seg(t, FALL, 73.1);
        const start = tracks[i].find(q => q[3] === "sit");
        const x = i === 5 ? .70 : i === 2 ? -.68 : start?.[1][0] ?? g.position.x;
        const z = i === 4 || i === 7 ? .5 : start?.[1][2] ?? g.position.z;
        const y = i === 4 || i === 7 ? G + 1.509 : start ? PAL : G;
        g.position.set(mix(x, home[i][0], u) + Math.sign(x)*.8*Math.sin(Math.PI*u),
          mix(y, G, u) + 3.6*u*(1-u), mix(z, home[i][1], u) + .65*Math.sin(Math.PI*u));
        g.rotation.x = 0;
      }
    });
    const u = (t * 20) / TOTAL; c.crane(u, seg(u, 16, 16.5) - seg(u, 18, 19.5)); void KULKAS; void LIQUID;
  };
  return w;
}
