/* Channel art for Kuli Mini (look mini, DESIGN-mini.md; profiles/kuli-mini.md): profile picture 800x800 and banner 2048x1152, stills for YouTube Studio.
   The men are the look's own (`builder`), unchanged; the foreman in the white helmet is the face. No finished building is shown: that is the surprise of the videos. Everything is drawn in code (B105). */
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { AbsoluteFill } from "remotion";
import { canvasTex, hash } from "./blocky/lowpoly.ts";
import { TAU, V, mix, std, studio, tube, type P3, type World } from "./mini/alat.ts";
import { site } from "./mini/derek.ts";
import { Stage, type Lens } from "./mini/Layar.tsx";
import { dots, gear, leafGeo, leafMat, lump } from "./mini/rinci.ts";
import { builder, type Act } from "./mini/tukang.ts";

type Studio = ReturnType<typeof studio>;
const BOSS = 4, T0 = 0.5;                                                  // the white helmet; a moment at which nobody blinks

/** one man at a place. `arms`: where the left and right arm point, when no act of the look does it (the foreman's signals) */
function man(p: T.Object3D, i: number, at: P3, turn: number, act: Act, arms?: [P3 | null, P3 | null]) {
  const g = new T.Group(); p.add(g); builder("BALOK MAINAN", i, g)(T0, [[0, at, turn, act]]);
  const top = g.children[0]; arms?.forEach((d, j) => d && top.children[top.children.length - 2 + j].quaternion.setFromUnitVectors(V(0, -1, 0), V(...d).normalize()));
  g.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && /Tube|Torus/.test(m.geometry.type)) { m.material = (m.material as T.Material).clone(); (m.material as T.Material).side = T.DoubleSide; } });      // seen from this close, a sleeve and a claw need their inside
  return g;
}
const many = (p: T.Object3D, geo: T.BufferGeometry, mat: T.Material, n: number, put: (o: T.Object3D, i: number) => string | void, shadow = true) => {
  const m = new T.InstancedMesh(geo, mat, n), o = new T.Object3D(), c = new T.Color(); for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); const tint = put(o, i); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (tint) m.setColorAt(i, c.set(tint)); }
  m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; p.add(m); return m;
};
const sunOf = (s: Studio, half: number, at: P3) => { const k = s.root.children[0] as T.DirectionalLight; k.target.position.set(...at); Object.assign(k.shadow.camera, { left: -half, right: half, top: half, bottom: -half }); k.shadow.camera.updateProjectionMatrix(); };

// ---- the name, as letters that are built: cap height 1, foot at 0
const poly = (ps: [number, number][]) => new T.Shape(ps.map(([x, y]) => new T.Vector2(x, y)));
const U = () => { const s = new T.Shape(); s.moveTo(0, 1); s.lineTo(0, 0.34); s.absarc(0.34, 0.34, 0.34, Math.PI, TAU, false); s.lineTo(0.68, 1); s.lineTo(0.44, 1); s.lineTo(0.44, 0.34); s.absarc(0.34, 0.34, 0.1, 0, Math.PI, true); s.lineTo(0.24, 1); s.closePath(); return s; };
const GLYPH: Record<string, { w: number; shape: () => T.Shape; bolts: [number, number][] }> = {
  K: { w: 0.81, shape: () => poly([[0, 0], [0.24, 0], [0.24, 0.27], [0.32, 0.37], [0.52, 0], [0.81, 0], [0.48, 0.56], [0.79, 1], [0.5, 1], [0.24, 0.6], [0.24, 1], [0, 1]]), bolts: [[0.12, 0.1], [0.12, 0.5], [0.12, 0.9], [0.62, 0.1], [0.6, 0.92]] },
  U: { w: 0.68, shape: U, bolts: [[0.12, 0.9], [0.56, 0.9], [0.34, 0.12], [0.12, 0.45], [0.56, 0.45]] },
  L: { w: 0.56, shape: () => poly([[0, 0], [0.56, 0], [0.56, 0.23], [0.24, 0.23], [0.24, 1], [0, 1]]), bolts: [[0.12, 0.12], [0.12, 0.9], [0.46, 0.12], [0.12, 0.5]] },
  I: { w: 0.24, shape: () => poly([[0, 0], [0.24, 0], [0.24, 1], [0, 1]]), bolts: [[0.12, 0.1], [0.12, 0.5], [0.12, 0.9]] },
  M: { w: 0.94, shape: () => poly([[0, 0], [0.24, 0], [0.24, 0.56], [0.41, 0.24], [0.53, 0.24], [0.7, 0.56], [0.7, 0], [0.94, 0], [0.94, 1], [0.7, 1], [0.47, 0.58], [0.24, 1], [0, 1]]), bolts: [[0.12, 0.1], [0.12, 0.88], [0.82, 0.1], [0.82, 0.88], [0.47, 0.4]] },
  N: { w: 0.78, shape: () => poly([[0, 0], [0.24, 0], [0.24, 0.56], [0.54, 0], [0.78, 0], [0.78, 1], [0.54, 1], [0.54, 0.44], [0.24, 1], [0, 1]]), bolts: [[0.12, 0.1], [0.12, 0.88], [0.66, 0.12], [0.66, 0.9]] },
};
/** "KULI MINI" from `x0` to the right, `h` high; gives each letter's group, its middle and its width */
function name(s: Studio, x0: number, h: number, foot: number, face: (i: number) => T.Material, side: T.Material) {
  const bolt = std("#cfd5d9", 0.28, { metalness: 0.9 }), D = 0.2; let x = x0;
  return [..."KULI MINI"].flatMap((c, i) => { if (c === " ") { x += 0.46 * h; return []; } const q = GLYPH[c], g = new T.Group(); g.position.set(x + (q.w * h) / 2, foot, 0); s.root.add(g);
    const inner = new T.Group(); inner.scale.setScalar(h); inner.position.x = (-q.w * h) / 2; g.add(inner);
    s.mesh(new T.ExtrudeGeometry(q.shape(), { depth: D, bevelEnabled: true, bevelSize: 0.014, bevelOffset: -0.014, bevelThickness: 0.018, bevelSegments: 3, curveSegments: 24 }), [face(i), side], [0, 0, -D / 2], inner);
    dots(new T.CylinderGeometry(0.026, 0.026, 0.02, 6), bolt, q.bolts.map(([a, b]): P3 => [a, b, D / 2 + 0.026]), inner, [Math.PI / 2, 0, 0]);
    const at = x + (q.w * h) / 2; x += (q.w + 0.13) * h; return [{ g, x: at, w: q.w * h }]; });
}
/** brush marks and dust on a painted sheet */
const painted = (base: string, seed: number) => canvasTex(512, 512, (g) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.06)" : "rgba(90,60,20,.05)"; g.fillRect(hash(i, 1, seed) * 512, hash(i, 2, seed) * 512, 3 + 6 * hash(i, 3, seed), 60 + 200 * hash(i, 4, seed)); } });
const wood = (base: string, seed: number) => canvasTex(1024, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 1024, 256); for (let i = 0; i < 120; i++) { const y = hash(i, 1, seed) * 256, k = hash(i, 2, seed); g.strokeStyle = k > 0.6 ? `rgba(255,226,170,${0.06 + 0.12 * k})` : `rgba(74,34,8,${0.08 + 0.26 * k})`; g.lineWidth = 1 + 3 * hash(i, 3, seed) ** 2; g.beginPath(); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + 6 * Math.sin(x / 150 + y / 40) + 3 * Math.sin(x / 57 + y)); g.stroke(); } });

// ---- profile picture
/** the foreman alone, close, waving */
function avatar(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#1fa2f2", low: "#0f86dc", key: 2.5, keyColor: "#fff0d6", keyAt: [-4, 7, 7], fill: 0.8, env: 0.45, view: { eye: [0.35, 2.14, 8.2], at: [0.07, 2.03, 0], fov: 10.4 } }); sunOf(s, 2, [0, 1.6, 0]);
  const g = new T.Group(); g.scale.setScalar(5); s.root.add(g); man(g, BOSS, [0, 0, 0], 0.12, "cheer", [[-0.08, -0.2, 0.05], [0.1, 0.2, 0.06]]);
  return s.world();
}
// ---- banner: a building lot beside the rice fields, the letters go up in front of a bamboo scaffold
function banner(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#2f9cea", low: "#bfe4f6", key: 3.1, keyColor: "#ffeccb", keyAt: [-5, 8, 8], fill: 0.9, env: 0.5, view: { eye: [0, 1.35, 10.2], at: [0, 0.5, 0], fov: 25 } }), R = s.root, mesh = s.mesh, group = (p: T.Object3D = R) => { const g = new T.Group(); p.add(g); return g; }; sunOf(s, 6.5, [0, 0.5, 0]);
  const soilMap = canvasTex(1024, 1024, (g) => { g.fillStyle = "#bd7c4a"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 5200; i++) { const k = hash(i, 4, 2); g.fillStyle = i % 3 ? `rgba(120,66,34,${0.08 + 0.16 * k})` : `rgba(246,206,160,${0.1 + 0.2 * k})`; g.beginPath(); g.ellipse(hash(i, 1, 2) * 1024, hash(i, 2, 2) * 1024, 1 + 13 * hash(i, 3, 2) ** 4, 1 + 7 * hash(i, 5, 2) ** 4, i, 0, TAU); g.fill(); } }, [5, 3]);
  mesh(new T.PlaneGeometry(26, 11), std("#ffffff", 0.95, { map: soilMap, bumpMap: soilMap, bumpScale: 3 }), [0, 0, 2.6]).rotation.x = -Math.PI / 2;
  many(R, new T.IcosahedronGeometry(1, 0), new T.MeshStandardMaterial({ roughness: 0.95, flatShading: true }), 420, (o, i) => { const k = 0.008 + 0.045 * hash(i, 3, 5) ** 4; o.position.set(mix(-7, 7, hash(i, 1, 5)), k * 0.3, mix(-1.6, 6, hash(i, 2, 5))); o.scale.set(k * 1.3, k * 0.8, k); o.rotation.set(i, i * 2, i); return ["#b98a63", "#9c7455", "#d6b28c"][i % 3]; });

  // rice fields behind: steps with a mud wall, water that takes the sky, rows of young rice
  const mud = std("#8d6a45", 0.95), water = std("#9fd0e6", 0.08, { clearcoat: 1 }), rice = new T.ConeGeometry(0.02, 0.3, 4).translate(0, 0.15, 0);
  for (let k = 0; k < 7; k++) { const z = -3.6 - k * 2.6, y = 0.02 + k * 0.17; mesh(new T.BoxGeometry(60, 0.34, 2.7), mud, [0, y - 0.17, z - 0.6]); mesh(new T.PlaneGeometry(60, 2.3), water, [0, y + 0.012, z - 0.62]).rotation.x = -Math.PI / 2; mesh(new T.CapsuleGeometry(0.09, 60, 4, 10), std("#6fa63c", 0.95), [0, y + 0.03, z + 0.7]).rotation.z = Math.PI / 2;
    const w = 13 + k * 3.4, n = Math.round(w * 9); many(R, rice, new T.MeshStandardMaterial({ roughness: 0.8 }), n * 7 * 3, (o, i) => { const c = Math.floor(i / 3), row = c % 7, col = Math.floor(c / 7); o.position.set(mix(-w / 2, w / 2, (col + 0.4 * hash(c, 1, k)) / n) + 0.03 * ((i % 3) - 1), y, z - 1.6 + row * 0.31); o.rotation.set(0.3 * (hash(i, 2, k) - 0.5), i, 0.42 * ((i % 3) - 1)); o.scale.set(1, 0.85 + 0.5 * hash(i, 3, k), 1); return ["#7ecb3f", "#93d84c", "#66b534"][(c + k) % 3]; }, k < 3); }
  // two blue mountains, palms, clouds
  const hillM = (c: string) => new T.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true }), peak = (x: number, z: number, r: number, h: number, c: string, seed: number) => { const g = new T.ConeGeometry(r, h, 44, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = 0.5 - p.getY(i) / h, a = Math.atan2(p.getZ(i), p.getX(i)), f = 0.72 + 0.28 * v + 0.05 * Math.sin(a * 9 + seed) * v + 0.03 * Math.sin(a * 23 + seed * 3); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); if (v < 0.06) p.setY(i, h * 0.44); } g.computeVertexNormals(); mesh(g, hillM(c), [x, h / 2 - 1, z]).castShadow = false; };
  peak(-10.5, -46, 15, 12.6, "#4f86b8", 1); peak(9.5, -50, 19, 9.6, "#5e96c6", 2); peak(24, -44, 13, 7, "#5a93b4", 3); peak(-27, -44, 13, 7.4, "#5a93b0", 4);
  const bush = new T.IcosahedronGeometry(1, 1), leafy = new T.MeshStandardMaterial({ roughness: 0.9, flatShading: true }); many(R, bush, leafy, 150, (o, i) => { const k = 0.5 + 0.9 * hash(i, 2, 8); o.position.set(mix(-17, 17, hash(i, 1, 8)), 1.2 + k * 0.4, -21.5 - 3 * hash(i, 3, 8)); o.scale.set(k * 1.2, k, k); o.rotation.y = i; return ["#4d9a3f", "#3b8438", "#67b04a"][i % 3]; });
  const trunk = std("#8c6b4a", 0.9), frond = leafMat(), blade = leafGeo(); const palm = (x: number, z: number, h: number, seed: number) => { const g = group(), b = 0.35 * (hash(seed, 1, 3) - 0.5); g.position.set(x, 0, z); mesh(tube([V(0, 0, 0), V(b, h * 0.5, 0), V(b * 2.6, h, 0)], 0.09), trunk, [0, 0, 0], g); for (let i = 1; i < 16; i++) { const u = i / 16, q = mesh(new T.TorusGeometry(0.088, 0.014, 6, 16), mud, [b * 2.6 * u ** 1.4, h * u, 0], g); q.rotation.x = Math.PI / 2; }
    for (let i = 0; i < 13; i++) { const f = group(g); f.position.set(b * 2.6, h, 0); f.rotation.set(0, i * 2.4, 0); const q = mesh(blade, frond, [0, 0, 0], f); q.rotation.x = 0.25 + 0.6 * hash(i, seed, 2); q.scale.set(0.75, 0.72, 0.72); } for (let i = 0; i < 5; i++) mesh(new T.SphereGeometry(0.09, 14, 10), std("#7a9a3a", 0.5), [b * 2.6 + 0.12 * Math.cos(i * 1.3), h - 0.1, 0.12 * Math.sin(i * 1.3)], g); };
  ([[-5.3, -5, 3.0, 1], [-6.6, -8, 3.9, 2], [-3.9, -10, 3.6, 3], [5.2, -4.6, 2.9, 4], [6.6, -7.4, 3.8, 5], [4.6, -11, 3.7, 6], [-9.6, -12, 4.2, 7], [9.4, -12, 4.0, 8]] as [number, number, number, number][]).forEach((p) => palm(...p));
  const cloud = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: "#dfeefa", emissiveIntensity: 0.5, fog: false }); [[-1.2, 6.6, 0.75], [-19.5, 7.2, 0.7], [18.5, 7.4, 0.75]].forEach(([x, y, k], c) => many(R, new T.IcosahedronGeometry(1, 3), cloud, 8, (o, i) => { const r = k * (1.7 - 0.3 * Math.abs(i - 3.5) + 0.25 * Math.sin(i * 2.6 + c)); o.position.set(x + k * (i - 3.5) * 0.95, y + r * 0.55, -40); o.scale.set(r * 1.1, r * 0.8, r); }, false));

  // the bamboo scaffold with its green net
  const cane = std("#d9b562", 0.5, { clearcoat: 0.3 }), knot = std("#a87f35", 0.6), rope = std("#2c2a28", 0.9), X0 = -2.75, NX = 11, DX = 0.5, Z = [-0.36, -0.86], LV = [0.55, 1.17, 1.98];
  const knots: { p: T.Vector3; d: T.Vector3 }[] = [], pole = (a: T.Vector3, b: T.Vector3, r = 0.024) => { mesh(new T.CylinderGeometry(r * 0.92, r, a.distanceTo(b), 12), cane, [0, 0, 0]).applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b, 0.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()), V(1, 1, 1))); const d = b.clone().sub(a).normalize(), l = a.distanceTo(b); for (let u = 0.14; u < l; u += 0.27) knots.push({ p: a.clone().addScaledVector(d, u), d }); };
  for (let i = 0; i < NX; i++) for (const z of Z) pole(V(X0 + i * DX, 0, z), V(X0 + i * DX + 0.02 * Math.sin(i * 5), 2.2 + 0.16 * hash(i, z * 10, 3), z)); for (const y of LV) for (const z of Z) pole(V(X0 - 0.2, y, z + 0.045), V(X0 + (NX - 1) * DX + 0.22, y + 0.012, z + 0.045)); for (let i = 0; i < NX; i++) for (const y of LV) pole(V(X0 + i * DX + 0.04, y - 0.045, Z[1] - 0.1), V(X0 + i * DX + 0.04, y - 0.045, Z[0] + 0.03), 0.019);
  many(R, new T.TorusGeometry(0.0245, 0.0055, 6, 18), knot, knots.length, (o, i) => { o.position.copy(knots[i].p); o.quaternion.setFromUnitVectors(V(0, 0, 1), knots[i].d); }); many(R, new T.TorusGeometry(0.034, 0.011, 8, 16), rope, NX * LV.length * 2, (o, i) => { const k = Math.floor(i / 2); o.position.set(X0 + Math.floor(k / LV.length) * DX, LV[k % LV.length], Z[0] + 0.022); o.rotation.set(0, i % 2 ? 0.8 : -0.8, i % 2 ? 0.7 : -0.7); });
  const netMap = canvasTex(1024, 256, (g) => { g.fillStyle = "#0b5a45"; g.fillRect(0, 0, 1024, 256); g.strokeStyle = "rgba(60,170,125,.45)"; g.lineWidth = 1.5; for (let i = 0; i < 1024; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); if (i < 256) { g.beginPath(); g.moveTo(0, i); g.lineTo(1024, i); g.stroke(); } } }, [3, 1]), netG = new T.PlaneGeometry((NX - 1) * DX + 0.1, 1.12, 160, 24); { const p = netG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.028 * Math.sin(x * 12.57 + 1.57) + 0.012 * Math.sin(x * 23 + y * 5)); p.setY(i, y + (y > 0.5 ? -0.03 * Math.abs(Math.sin(x * 6.28)) : 0)); } netG.computeVertexNormals(); } mesh(netG, std("#ffffff", 0.85, { map: netMap, side: T.DoubleSide }), [X0 + ((NX - 1) * DX) / 2, 0.6, Z[0] + 0.125]);
  const plankM = std("#ffffff", 0.8, { map: wood("#cf9a5c", 7) }); for (let i = 0; i < 6; i++) for (const z of [0, 1, 2]) mesh(new RoundedBoxGeometry(0.96, 0.028, 0.15, 2, 0.006), plankM, [X0 + 0.42 + i * 0.86, LV[1] + 0.045 + 0.004 * ((i + z) % 2), -0.42 - z * 0.165]).rotation.y = 0.02 * Math.sin(i * 7 + z);

  // the beam the letters stand on, and the letters
  const iron = std("#3d5872", 0.45, { metalness: 0.4 }); mesh(new T.BoxGeometry(4.3, 0.02, 0.24), iron, [-0.31, 0.11, 0]); mesh(new T.BoxGeometry(4.3, 0.02, 0.24), iron, [-0.31, 0.012, 0]); mesh(new T.BoxGeometry(4.3, 0.09, 0.03), iron, [-0.31, 0.06, 0]); for (let i = 0; i < 15; i++) mesh(new T.BoxGeometry(0.02, 0.09, 0.2), iron, [-2.4 + i * 0.3, 0.06, 0]);
  const creamT = painted("#fffaf0", 3), L = name(s, -2.36, 0.69, 0.125, () => std("#ffffff", 0.5, { map: creamT }), std("#f26a1b", 0.45, { clearcoat: 0.3 })), last = L[7];
  // the last letter still hangs on the crane
  last.g.position.set(last.x + 0.02, 0.27, 0.02); last.g.rotation.z = -0.07;
  const lift = group(), c = site({ ...s, root: lift }); c.crane(0); lift.scale.setScalar(1.12); { const hook = V(1.85 - 1.1 * Math.cos(0.2), 1.3, -2.2 + 1.1 * Math.sin(0.2)).multiplyScalar(1.12); lift.position.set(last.x + 0.02 - hook.x, 0.02, -hook.z); const h = V(last.x + 0.02, hook.y + 0.02, 0); for (const k of [-1, 1]) c.bar(h, V(last.x + 0.05 + k * 0.07, 0.955 - k * 0.006, 0.02), 0.007, c.dark, R); }

  // what lies there
  const kit = gear(mesh, group, "#f26a1b"), put = (g: T.Object3D, x: number, z: number, k: number, r: number) => { g.position.set(x, 0, z); g.scale.setScalar(k); g.rotation.y = r; }; put(kit.box, -1.35, 2.5, 0.85, 0.3); put(kit.drum, -3.35, 1.5, 1.1, 0.5); put(kit.tins, 0.1, 2.35, 0.8, 0.4); [[-2.75, 2.3], [2.5, 1.2], [3.1, 2.6], [0.95, 3.0]].forEach(([x, z], i) => put(kit.cone(), x, z, 0.85, i));
  const brick = std("#c8583a", 0.9); many(R, new RoundedBoxGeometry(0.15, 0.05, 0.07, 1, 0.005), brick, 150, (o, i) => { const y = Math.floor(i / 25), k = i % 25; o.position.set(3.3 + (k % 5) * 0.156 + 0.01 * hash(i, 1, 4), 0.027 + y * 0.052, 0.2 + Math.floor(k / 5) * 0.076); o.rotation.y = 0.06 * (hash(i, 2, 4) - 0.5); if (y === 5 && k > 11) o.position.set(3.1 + hash(i, 3, 4), 0.027, 0.75 + 0.5 * hash(i, 4, 4)), (o.rotation.y = i); return ["#ffffff", "#f1d6cc", "#ffe9df"][i % 3]; });
  const heap = (x: number, z: number, r: number, h: number, col: string) => { const g = new T.SphereGeometry(1, 48, 24, 0, TAU, 0, Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), d = p.getZ(i), q = Math.hypot(a, d), n = 0.05 * Math.sin(a * 9 + 1) * Math.sin(d * 8) + 0.025 * (hash(Math.round(a * 90), Math.round(d * 90), 4) - 0.5); p.setXYZ(i, a * r, Math.max(0, h * Math.max(0, 1 - q) ** 0.85 + n * h * (1 - q)), d * r); void b; } g.computeVertexNormals(); mesh(g, std(col, 1), [x, 0, z]); };
  heap(-3.85, 0.1, 0.85, 0.62, "#e6c78f"); heap(-4.7, -0.7, 0.7, 0.5, "#a9a7a2");
  // concrete mixer
  { const g = group(); g.position.set(-3.05, 0, 0.25); g.rotation.y = 0.7; g.scale.setScalar(0.95); const drumM = std("#f08a24", 0.4, { clearcoat: 0.5 }), leg = std("#2f5f8f", 0.45, { metalness: 0.3 }), d = group(g); d.position.set(0, 0.42, 0); d.rotation.z = -0.55; mesh(new T.LatheGeometry([[0, -0.2], [0.12, -0.2], [0.21, -0.07], [0.215, 0.05], [0.12, 0.23], [0.13, 0.25], [0.105, 0.245], [0.19, 0.05], [0.1, -0.17], [0, -0.17]].map(([a, b]) => new T.Vector2(a, b)), 40), drumM, [0, 0, 0], d); for (let i = 0; i < 28; i++) mesh(new T.BoxGeometry(0.02, 0.034, 0.022), c.dark, [0.222 * Math.cos((i / 28) * TAU), -0.02, 0.222 * Math.sin((i / 28) * TAU)], d).rotation.y = -(i / 28) * TAU; for (const z of [-0.26, 0.26]) { c.bar(V(-0.2, 0, z), V(0, 0.44, z), 0.016, leg, g); c.bar(V(0.2, 0, z), V(0, 0.44, z), 0.016, leg, g); } c.bar(V(-0.2, 0.05, -0.26), V(-0.2, 0.05, 0.26), 0.014, leg, g); for (const z of [-0.3, 0.3]) { const w = mesh(new T.TorusGeometry(0.075, 0.026, 12, 28), c.dark, [0.2, 0.1, z], g); void w; mesh(new T.CylinderGeometry(0.05, 0.05, 0.03, 20), c.steel, [0.2, 0.1, z], g).rotation.x = Math.PI / 2; } mesh(new RoundedBoxGeometry(0.16, 0.16, 0.14, 2, 0.02), leg, [-0.24, 0.27, 0], g); }
  // a wheelbarrow of sand, its handles drawn to where his claws are
  { const g = group(); g.position.set(-1.35, 0, 4.45); g.rotation.y = -0.25; const tray = std("#3f8f5a", 0.4, { metalness: 0.2 }), sh = poly([[-0.24, 0.32], [0.24, 0.32], [0.16, 0.13], [-0.1, 0.13]]); mesh(new T.ExtrudeGeometry(sh, { depth: 0.26, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008 }), tray, [0, 0, -0.13], g); const top = mesh(new T.SphereGeometry(1, 28, 12, 0, TAU, 0, Math.PI / 2), std("#e6c78f", 1), [0, 0.32, 0], g); top.scale.set(0.21, 0.08, 0.115); const back: P3 = [0, -0.88, -0.48], pusher = man(g, 11, [-0.53, 0, 0], Math.PI / 2, "push", [back, back]); R.updateMatrixWorld(true);
    for (const arm of pusher.children[0].children.slice(-2)) { const claw = g.worldToLocal(arm.children[2].children[1].getWorldPosition(V(0, 0, 0))), k = Math.sign(claw.z), knee = V(-0.14, 0.145, k * 0.105), d = claw.clone().sub(knee).normalize(); c.bar(V(0.3, 0.09, k * 0.03), knee, 0.012, c.pipe, g); c.bar(knee, claw, 0.012, c.pipe, g); c.bar(claw.clone().addScaledVector(d, -0.05), claw.clone().addScaledVector(d, 0.04), 0.0145, c.dark, g); c.bar(V(-0.12, 0.17, k * 0.11), V(-0.16, 0.0, k * 0.12), 0.012, c.pipe, g); }
    mesh(new T.TorusGeometry(0.066, 0.024, 12, 28), c.dark, [0.32, 0.09, 0], g); mesh(new T.CylinderGeometry(0.045, 0.045, 0.02, 20), c.steel, [0.32, 0.09, 0], g).rotation.x = Math.PI / 2; }
  // sacks of cement on a pallet: the foreman's place
  const FX = 1.27, FZ = 4.2; { const g = group(); g.position.set(FX, 0, FZ); g.rotation.y = -0.16; for (const z of [-0.18, 0, 0.18]) mesh(new T.BoxGeometry(0.74, 0.05, 0.05), plankM, [0, 0.025, z], g); for (let i = 0; i < 5; i++) mesh(new T.BoxGeometry(0.13, 0.02, 0.46), plankM, [-0.3 + i * 0.15, 0.06, 0], g); const bag = lump(0.36, 0.115, 0.23, 0.05, 0.006, 16, 14), paper = std("#ffffff", 0.9, { map: canvasTex(256, 256, (k) => { k.fillStyle = "#d9c7a5"; k.fillRect(0, 0, 256, 256); k.fillStyle = "#2f6f9f"; k.fillRect(0, 100, 256, 56); for (let i = 0; i < 90; i++) { k.fillStyle = `rgba(255,255,255,${0.1 * hash(i, 1, 1)})`; k.fillRect(hash(i, 2, 1) * 256, hash(i, 3, 1) * 256, 40, 3); } }) }); for (let y = 0; y < 4; y++) for (const x of [-1, 1]) for (const z of y < 4 ? [-1, 1] : [0]) { const q = mesh(bag, paper, [x * 0.183, 0.125 + y * 0.108, z * 0.115], g); q.rotation.y = 0.05 * Math.sin(y * 5 + x * 2 + z); q.scale.set(1, 1, 1); } }
  // the track of a truck, and a shovel in a little heap
  { const track = canvasTex(256, 1024, (k) => { k.clearRect(0, 0, 256, 1024); for (const x of [18, 178]) for (let y = 0; y < 1024; y += 26) { k.fillStyle = "rgba(96,52,24,.42)"; k.beginPath(); k.moveTo(x, y); k.lineTo(x + 30, y + 10); k.lineTo(x + 60, y); k.lineTo(x + 60, y + 13); k.lineTo(x + 30, y + 23); k.lineTo(x, y + 13); k.fill(); } }, [1, 3]), q = mesh(new T.PlaneGeometry(0.9, 9), std("#ffffff", 1, { map: track, transparent: true, depthWrite: false }), [-0.35, 0.004, 3.3]); q.rotation.set(-Math.PI / 2, 0, 1.12); q.castShadow = false; }
  heap(2.2, 4.75, 0.42, 0.26, "#a9a7a2"); { const g = group(); g.position.set(2.12, 0.16, 4.8); g.rotation.set(-0.25, 0.3, 0.28); c.bar(V(0, 0.02, 0), V(0, 0.62, 0), 0.016, plankM as T.Material, g); mesh(new T.TorusGeometry(0.045, 0.013, 8, 20), c.dark, [0, 0.66, 0], g); mesh(new RoundedBoxGeometry(0.16, 0.2, 0.014, 2, 0.006), c.pipe, [0, -0.05, 0], g); }
  // bamboo that waits
  for (let i = 0; i < 9; i++) pole(V(1.95 + 0.02 * i, 0.03 + 0.05 * (i % 3), 2.35 + 0.05 * Math.floor(i / 3) + 0.02 * (i % 3)), V(4.4 + 0.05 * (i % 4), 0.03 + 0.05 * (i % 3), 1.75 + 0.05 * Math.floor(i / 3)), 0.026);

  // the men. The foreman gives the signal to the crane
  man(R, BOSS, [FX, 0.53, FZ], -0.28, "hold", [[-0.16, 0.1, 0.05], [0.06, 0.22, 0.03]]);
  man(R, 3, [2.5, 0, 0.12], -0.9, "up"); man(R, 5, [L[3].x, 0.69, -0.02], 0.1, "sit"); man(R, 1, [-2.62, 0, 0.35], 1.25, "push");
  const deck = LV[1] + 0.062; man(R, 6, [-2.0, deck, -0.5], 0.3, "cheer"); man(R, 7, [-0.98, deck, -0.5], 0.9, "push"); man(R, 8, [0.02, deck, -0.5], -0.2, "idle"); man(R, 10, [1.02, deck, -0.45], 0.5, "hold");
  man(R, 2, [0.35, 0, 4.75], 0.25, "cheer"); man(R, 13, [-3.35, 0, 0.72], 0.7, "pull"); man(R, 12, [2.95, 0, 0.75], 0.6, "hold"); man(R, 15, [3.75, 0, 1.35], -0.5, "cheer");
  const w = s.world(); w.fog.color.set("#d6ebf4"); w.fog.density = 0.006; w.focus = () => 9.4; return w;
}

const SHOT: Record<string, { make: (gl: T.WebGLRenderer) => World; lens: Lens }> = {
  avatar: { make: avatar, lens: { blur: 0, maxblur: 0, ao: 0.45, exposure: 1 } },
  banner: { make: banner, lens: { blur: 0.7, maxblur: 0.004, ao: 0.6, exposure: 0.95 } },
};
const Art: React.FC<{ shot: string; w: number; h: number }> = ({ shot, w, h }) => <AbsoluteFill style={{ filter: "saturate(1.22) contrast(1.04)" }}><ThreeCanvas width={w} height={h} shadows camera={{ fov: 30, near: 0.1, far: 160 }} gl={{ antialias: false, preserveDrawingBuffer: true }}><Stage t={T0} {...SHOT[shot]} /></ThreeCanvas></AbsoluteFill>;

export const KuliMiniAvatar: React.FC = () => <Art shot="avatar" w={800} h={800} />;
/** safe area for every screen: 1235 x 338, centred (x 406..1641, y 407..745) */
export const KuliMiniBanner: React.FC = () => <Art shot="banner" w={2048} h={1152} />;
