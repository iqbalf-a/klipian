/* Channel art for Tadi Apa? (the horror look, DESIGN-horor.md section 15): profile picture 800x800, banner 2048x1152 and the video watermark 300x300, stills for YouTube Studio.
   One motif in all three: four pale fingertips round the edge of a door. Only a part of the ghost, no face, no blood (15 k, m). Everything is drawn in code (B105). */
import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as T from "three";
import { AbsoluteFill } from "remotion";
import { box, canvasTex, hash } from "./blocky/lowpoly.ts";
import { SU, cap, path, rbox, sculpt, type Sdf } from "./ricks3/sdf.ts";
import { FONT_BOLD } from "./tokens.ts";
import { useFonts } from "./FunFact.tsx";

type P3 = [number, number, number];
const CREAM = "#e9e4d8", DARK = "#15100c", WOOD = "#8a4a26", PALE = "#c3c8b6";
const std = (o: T.MeshPhysicalMaterialParameters) => new T.MeshPhysicalMaterial({ roughness: 0.7, ...o });
const put = (g: T.Group, geo: T.BufferGeometry, mat: T.Material, at: P3 = [0, 0, 0]) => { const m = new T.Mesh(geo, mat); m.position.set(...at); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
const smudge = (g: CanvasRenderingContext2D, w: number, h: number, seed: number, n: number, rgb: string, a: number) => { for (let i = 0; i < n; i++) { const x = hash(i, 1, seed) * w, y = hash(i, 2, seed) * h, r = w * (0.03 + 0.16 * hash(i, 3, seed)), d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(${rgb},${a * (0.4 + hash(i, 4, seed))})`); d.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); } };

/** wood with upright grain */
const wood = (seed: number) => {
  const map = canvasTex(1024, 1024, (g) => {
    g.fillStyle = WOOD; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 420; i++) { const x = hash(i, 1, seed) * 1024, k = hash(i, 2, seed); g.strokeStyle = k > 0.62 ? `rgba(214,140,84,${0.05 + 0.12 * k})` : `rgba(34,14,4,${0.08 + 0.3 * k})`; g.lineWidth = 1 + 5 * hash(i, 3, seed) ** 3; g.beginPath(); for (let y = 0; y <= 1024; y += 32) g.lineTo(x + 9 * Math.sin(y / 170 + x / 130) + 4 * Math.sin(y / 61 + x / 40), y); g.stroke(); }
    smudge(g, 1024, 1024, seed, 14, "20,8,2", 0.22);
  });
  return std({ map, bumpMap: map, bumpScale: 1.2, roughness: 0.48 });
};

/** a bent tube without the small rings that joined capsules leave: the nearest of 400 points on the curve, found coarse first */
const tube = (pts: P3[], radii: number[]): Sdf => {
  const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), N = 400, P = Array.from({ length: N + 1 }, (_, i) => c.getPoint(i / N)), R = P.map((_, i) => { const u = (i / N) * (radii.length - 1), j = Math.min(radii.length - 2, Math.floor(u)), f = u - j; return radii[j] + (radii[j + 1] - radii[j]) * f * f * (3 - 2 * f); });
  return (x, y, z) => { let best = 9, at = 0; const look = (i: number) => { const q = P[i], d = (x - q.x) ** 2 + (y - q.y) ** 2 + (z - q.z) ** 2; if (d < best) { best = d; at = i; } }; for (let i = 0; i <= N; i += 16) look(i); for (let i = Math.max(0, at - 15), to = Math.min(N, at + 15); i <= to; i++) look(i); return Math.sqrt(best) - R[at]; };
};

/** four fingers that come from behind a door edge at x = 0 and lie on its front (z = 0, towards the camera), pointing to +x; nails towards the camera */
const fingers = (res: number) => {
  const g = new T.Group(), reach = [0.05, 0.061, 0.055, 0.04], tilt = [0.005, 0.0015, -0.002, -0.006], row = (i: number) => (1.5 - i) * 0.0205;
  const bones = reach.map((l, i) => { const y = row(i), e = tilt[i]; return [[-0.0125, y, -0.02], [-0.0138, y, -0.011], [-0.0145, y + e * 0.2, 0.0045], [l * 0.42, y + e * 0.3 + 0.0014, 0.0195], [l, y + e - 0.0012, 0.0066]] as P3[]; });
  const r = 0.0089, each = bones.map((p, i) => { const k = [1, 1.04, 1, 0.88][i] * r; const mid = (a: P3, b: P3, lift: number): P3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.0006, (a[2] + b[2]) / 2 + lift];
    return tube([p[0], p[1], p[2], mid(p[2], p[3], 0.0008), p[3], mid(p[3], p[4], 0.0006), p[4]], [k * 1.05, k * 1.02, k, k * 0.84, k * 0.99, k * 0.79, k * 0.64]); });
  // each finger is measured only near its own row
  const skin: Sdf = (x, y, z) => { let d = 9; for (let i = 0; i < 4; i++) { const far = Math.abs(y - row(i)) - 0.016; d = Math.min(d, far > 0.004 ? far : each[i](x, y, z)); } return d; };
  // creases over the two joints that show
  const crease: Sdf = res < 200 ? skin : (x, y, z) => { let d = 0; bones.forEach((p) => { for (const j of [p[3]]) { const q = Math.hypot(x - j[0], y - j[1], z - j[2]); if (z > j[2] && q < 0.0125) d = Math.max(d, 0.0002 * Math.max(0, Math.cos((x - j[0]) * 2300 + 9 * Math.sin(y * 330))) * Math.max(0, 1 - Math.abs(x - j[0]) / 0.0055)); } }); return skin(x, y, z) + d; };
  const geo = sculpt(crease, [[-0.032, -0.05, -0.05], [0.075, 0.052, 0.034]], res), pos = geo.attributes.position, col = new Float32Array(pos.count * 3), A = new T.Color(PALE), J = new T.Color("#7a5f58"), C = new T.Color();
  for (let i = 0; i < pos.count; i++) { const v = [pos.getX(i), pos.getY(i), pos.getZ(i)]; let k = 0; bones.forEach((p) => { for (const [j, a] of [[p[2], 0.45], [p[3], 0.5], [p[4], 0.6]] as [P3, number][]) k = Math.max(k, a * Math.exp(-((Math.hypot(v[0] - j[0], v[1] - j[1], v[2] - j[2]) / 0.0105) ** 4))); }); C.copy(A).lerp(J, k).multiplyScalar(0.94 + 0.06 * Math.sin(v[0] * 310 + v[1] * 170) * Math.sin(v[1] * 420 - v[0] * 90)); col.set([C.r, C.g, C.b], i * 3); }
  geo.setAttribute("color", new T.BufferAttribute(col, 3)); geo.computeVertexNormals();
  put(g, geo, std({ vertexColors: true, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4 }));
  const nail = std({ color: "#857a6c", roughness: 0.3, clearcoat: 0.5 });
  bones.forEach((p, i) => { const [a, b] = [new T.Vector3(...p[3]), new T.Vector3(...p[4])], d = b.clone().sub(a).normalize(), n = put(g, new T.SphereGeometry(1, 32, 20), nail); n.scale.set(0.0062, 0.0043 - (i === 3 ? 0.0006 : 0), 0.0014); n.rotation.set(0, -Math.atan2(d.z, d.x), Math.atan2(d.y, d.x), "ZYX"); n.position.copy(b).addScaledVector(d, -0.0012).add(new T.Vector3(0.0014, 0, 0.0056 * [1, 1.04, 1, 0.88][i])); });
  return g;
};

/** a door leaf seen from the front: its free edge at x = 0, the leaf to +x, the front at z = 0, the floor at y = 0 */
const leaf = (handleY: number) => {
  const g = new T.Group(), W = 0.82, H = 2.06, D = 0.038, a = wood(4), b = wood(9), S = 0.125, brass = std({ color: "#c9a45a", metalness: 0.85, roughness: 0.3 });
  const slab = (w: number, h: number, x: number, y: number, z: number, d: number, m: T.Material) => { const geo = new T.BoxGeometry(w, h, d), uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + x) * 1.7, (p.getY(i) + y) * 0.9); (m as T.MeshPhysicalMaterial).map!.wrapS = (m as T.MeshPhysicalMaterial).map!.wrapT = T.RepeatWrapping; return put(g, geo, m, [x, y, z]); };
  slab(S, H, S / 2, H / 2, -D / 2, D, a); slab(S, H, W - S / 2, H / 2, -D / 2, D, a);
  for (const [y, h] of [[0.12, 0.24], [0.93, 0.14], [H - 0.07, 0.14]]) slab(W - 2 * S, h, W / 2, y, -D / 2, D, b);
  for (const [lo, hi] of [[0.24, 0.86], [1, H - 0.14]]) { slab(W - 2 * S, hi - lo, W / 2, (lo + hi) / 2, -D / 2 - 0.004, D - 0.02, b); slab(W - 2 * S - 0.12, hi - lo - 0.12, W / 2, (lo + hi) / 2, -D / 2 + 0.003, D - 0.012, a); }
  put(g, new T.CapsuleGeometry(0.019, 0.13, 6, 20), brass, [0.062, handleY - 0.03, 0]).scale.z = 0.35;
  const stem = put(g, new T.CylinderGeometry(0.009, 0.009, 0.045, 20), brass, [0.062, handleY, 0.022]); stem.rotation.x = Math.PI / 2;
  put(g, sculpt(path([[0.062, handleY, 0.044], [0.1, handleY + 0.001, 0.047], [0.165, handleY - 0.006, 0.044]], [0.0095, 0.0085, 0.0075]), [[0.045, handleY - 0.025, 0.028], [0.18, handleY + 0.02, 0.062]], 70), brass).geometry.computeVertexNormals();
  put(g, new T.CylinderGeometry(0.0045, 0.0045, 0.004, 16), std({ color: "#080503" }), [0.062, handleY - 0.062, 0.006]).rotation.x = Math.PI / 2;
  return g;
};

/** Raka's right hand round a phone; the screen looks at him (+z), the lamp on the back shines to -z */
const phoneHand = () => {
  const g = new T.Group(), arm: P3 = [0.075, -0.27, 0.17], black = std({ color: "#17191c", roughness: 0.3 });
  put(g, sculpt(rbox([0, 0, 0], [0.0315, 0.0715, 0.0002], 0.0048), [[-0.045, -0.085, -0.012], [0.045, 0.085, 0.012]], 130), black).geometry.computeVertexNormals();
  const ui = canvasTex(256, 540, (c) => { c.fillStyle = "#101b27"; c.beginPath(); c.roundRect(0, 0, 256, 540, 26); c.fill(); c.fillStyle = "rgba(233,228,216,.92)"; c.beginPath(); c.arc(128, 235, 46, 0, 7); c.fill(); c.fillStyle = "#0c141d"; c.fillRect(112, 206, 32, 14); c.beginPath(); c.moveTo(112, 223); c.lineTo(144, 223); c.lineTo(137, 236); c.lineTo(137, 266); c.lineTo(119, 266); c.lineTo(119, 236); c.fill(); c.fillStyle = "rgba(233,228,216,.35)"; c.fillRect(88, 512, 80, 6); });
  put(g, new T.PlaneGeometry(0.0655, 0.1455), new T.MeshBasicMaterial({ map: ui, transparent: true }), [0, 0, 0.0054]);
  const ys = [0.03, 0.0085, -0.0125, -0.032], fs = ys.map((y, i) => { const k = [0.0088, 0.0091, 0.0087, 0.0077][i], q: P3[] = [[0.018, y - 0.004, -0.024], [-0.038, y, -0.021], [-0.0465, y + 0.001, 0.002], [-0.03 + (i === 3 ? -0.003 : 0), y + 0.002, 0.0125]]; return SU(0.004, cap(q[0], q[1], k * 1.08, k), cap(q[1], q[2], k, k * 0.95), cap(q[2], q[3], k * 0.94, k * 0.8)); });
  const thumb = SU(0.005, cap([0.032, -0.062, -0.014], [0.0485, -0.022, 0.001], 0.0155, 0.0125), cap([0.0485, -0.022, 0.001], [0.041, 0.012, 0.0125], 0.0122, 0.0105), cap([0.041, 0.012, 0.0125], [0.026, 0.033, 0.0138], 0.0104, 0.0084));
  const palm = SU(0.02, rbox([0.002, -0.012, -0.024], [0.026, 0.034, 0.005], 0.009), cap([0.014, -0.05, -0.034], [0.034, -0.112, -0.032], 0.024, 0.0235), cap([0.034, -0.112, -0.032], arm, 0.0235, 0.042));
  const geo = sculpt(SU(0.007, palm, ...fs, thumb), [[-0.062, -0.31, -0.062], [0.12, 0.052, 0.21]], 190), p = geo.attributes.position, col = new Float32Array(p.count * 3), A = new T.Color("#b9805a"), B = new T.Color("#a34f38"), C = new T.Color(), hot: P3[] = [...ys.map((y) => [-0.045, y, 0.004] as P3), ...ys.map((y) => [-0.031, y, 0.013] as P3), [0.041, 0.012, 0.0125], [0.026, 0.033, 0.0138]];
  for (let i = 0; i < p.count; i++) { let d = 9; for (const h of hot) d = Math.min(d, Math.hypot(p.getX(i) - h[0], p.getY(i) - h[1], p.getZ(i) - h[2])); C.copy(A).lerp(B, 0.6 * Math.exp(-((d / 0.011) ** 2))); col.set([C.r, C.g, C.b], i * 3); }
  geo.setAttribute("color", new T.BufferAttribute(col, 3)); geo.computeVertexNormals(); put(g, geo, std({ vertexColors: true, roughness: 0.55 }));
  const nail = std({ color: "#d9a88c", roughness: 0.3 }); ys.forEach((y, i) => { const n = put(g, new T.SphereGeometry(1, 24, 16), nail, [-0.0325 + (i === 3 ? -0.003 : 0), y + 0.002, 0.0195 - (i === 3 ? 0.0008 : 0)]); n.scale.set(0.0062, 0.0049, 0.0017); n.rotation.y = -0.25; });
  const tn = put(g, new T.SphereGeometry(1, 24, 16), nail, [0.0262, 0.0325, 0.0216]); tn.scale.set(0.0062, 0.0082, 0.0017); tn.rotation.z = 0.62;
  const cloth = sculpt((x, y, z) => cap([0.049, -0.168, 0.04], [0.082, -0.3, 0.2], 0.041, 0.056)(x, y, z) + 0.002 * Math.sin(y * 95 + z * 40) * Math.sin(x * 60 + z * 70), [[-0.02, -0.38, 0], [0.16, -0.1, 0.27]], 120); cloth.computeVertexNormals(); put(g, cloth, std({ color: "#33507c", roughness: 0.95 }));
  return g;
};

const spot = (g: T.Group, from: P3, to: P3, power: number, angle: number, soft: number) => { const s = new T.SpotLight("#fff0cf", power, 14, angle, soft, 1.35); s.position.set(...from); s.target.position.set(...to); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.camera.near = 0.05; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.004; s.shadow.radius = 5; g.add(s, s.target); };

const avatarSet = () => {
  const g = new T.Group(), h = 1.28; g.add(leaf(h - 0.142)); const f = fingers(220); f.position.set(0, h, 0); f.scale.setScalar(1.45); g.add(f);
  spot(g, [-0.2, h + 0.3, 0.5], [0.02, h - 0.01, 0], 1.75, 0.5, 0.9); g.add(new T.HemisphereLight("#7088b8", "#3a2a18", 0.45));
  return g;
};

/** the middle of an ordinary house at night: a wall ahead with the light on it, a door open into the room on the right, a doorway with a curtain on the left */
const bannerSet = () => {
  const g = new T.Group(), X = 1.62, Z = -3, H = 2.8, near = 1;
  const wallMap = canvasTex(2048, 1024, (c) => { c.fillStyle = "#cfc4a6"; c.fillRect(0, 0, 2048, 1024); smudge(c, 2048, 1024, 6, 26, "70,54,26", 0.09); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${i % 2 ? "255,255,240" : "40,30,10"},.05)`; c.fillRect(hash(i, 5, 2) * 2048, hash(i, 6, 2) * 1024, 2, 2); } }), wall = std({ map: wallMap, roughness: 0.85 });
  put(g, new T.PlaneGeometry(2 * X, H), wall, [0, H / 2, Z]);
  for (const s of [-1, 1]) put(g, new T.PlaneGeometry(near - Z, H), wall, [s * X, H / 2, (near + Z) / 2]).rotation.y = -s * Math.PI / 2;
  put(g, new T.PlaneGeometry(2 * X, near - Z), std({ color: "#857c69" }), [0, H, (near + Z) / 2]).rotation.x = Math.PI / 2;
  const tile = canvasTex(512, 512, (c) => { c.fillStyle = "#6d675a"; c.fillRect(0, 0, 512, 512); c.fillStyle = "#b9b2a0"; c.fillRect(4, 4, 504, 504); }, [2 * X / 0.4, (near - Z) / 0.4]);
  put(g, new T.PlaneGeometry(2 * X, near - Z), std({ map: tile, roughness: 0.22 }), [0, 0, (near + Z) / 2]).rotation.x = -Math.PI / 2;
  const trim = std({ color: "#5d3218" }); box(g, [2 * X, 0.1, 0.02], [0, 0.05, Z + 0.01], trim);
  // left: a doorway with a curtain
  box(g, [0.05, 2.1, 0.07], [-X, 1.05, -1.55], trim); box(g, [0.05, 2.1, 0.07], [-X, 1.05, -2.45], trim); box(g, [0.05, 0.08, 0.97], [-X, 2.12, -2], trim);
  put(g, new T.PlaneGeometry(0.84, 2.1), new T.MeshBasicMaterial({ color: "#020202" }), [-X + 0.004, 1.05, -2]).rotation.y = Math.PI / 2;
  { const c = new T.PlaneGeometry(0.82, 1.86, 120, 8), p = c.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.028 * Math.sin(p.getX(i) * 62) + 0.012 * Math.sin(p.getX(i) * 23 + p.getY(i))); c.computeVertexNormals(); put(g, c, std({ color: "#3f6f86", roughness: 0.95, side: T.DoubleSide }), [-X + 0.07, 1.14, -2]).rotation.y = Math.PI / 2; put(g, new T.CylinderGeometry(0.011, 0.011, 0.96, 12), std({ color: "#c9a45a", metalness: 0.7, roughness: 0.4 }), [-X + 0.07, 2.075, -2]).rotation.x = Math.PI / 2; }
  // the water dispenser in the corner
  { const d = new T.Group(); d.position.set(-1.2, -0.36, Z + 0.24); g.add(d); const white = std({ color: "#d8d6cc", roughness: 0.4 }); box(d, [0.32, 0.92, 0.32], [0, 0.46, 0], white); box(d, [0.2, 0.2, 0.02], [0, 0.7, 0.16], std({ color: "#2c2e30" })); for (const [x, c] of [[-0.045, "#3a6ea8"], [0.045, "#a83a30"]] as [number, string][]) box(d, [0.03, 0.04, 0.05], [x, 0.76, 0.185], std({ color: c }));
    put(d, new T.LatheGeometry([[0, 0.92], [0.05, 0.92], [0.06, 0.96], [0.132, 1.03], [0.135, 1.14], [0.127, 1.17], [0.135, 1.2], [0.135, 1.33], [0.12, 1.37], [0, 1.375]].map(([x, y]) => new T.Vector2(x, y)), 48), std({ color: "#5a9cc4", roughness: 0.12, clearcoat: 1 })); }
  // a clock above the light
  { const c = put(g, new T.CylinderGeometry(0.15, 0.15, 0.03, 48), std({ color: "#5d3218", roughness: 0.4 }), [0, 2.4, Z + 0.02]); c.rotation.x = Math.PI / 2; const face = canvasTex(256, 256, (k) => { k.fillStyle = "#e6dfcb"; k.fillRect(0, 0, 256, 256); k.translate(128, 128); k.strokeStyle = "#221a12"; k.lineCap = "round"; const hand = (a: number, r: number, w: number, from = 0) => { k.lineWidth = w; k.beginPath(); k.moveTo(Math.sin(a) * from, -Math.cos(a) * from); k.lineTo(Math.sin(a) * r, -Math.cos(a) * r); k.stroke(); }; for (let i = 0; i < 12; i++) hand(i * Math.PI / 6, 112, i % 3 ? 5 : 10, 96); hand((23 + 47 / 60) * Math.PI / 6, 58, 11); hand(47 * Math.PI / 30, 90, 7); }); put(g, new T.CircleGeometry(0.13, 48), std({ map: face }), [0, 2.4, Z + 0.037]); }
  // the open door and what holds it
  const door = new T.Group(); door.position.set(0.74, 0, -1.32); g.add(door); door.add(leaf(1.02)); const f = fingers(130); f.position.y = 1.52; f.scale.setScalar(1.5); door.add(f);
  // his hand hangs from the right shoulder, the phone a little below the eyes
  const hand = phoneHand(); hand.position.set(0.19, 1.37, -0.47); hand.rotation.set(0.08, 0.06, -0.06); g.add(hand);
  spot(g, [0.18, 1.44, -0.5], [0.06, 1.55, Z], 21, 0.72, 0.8);
  const spill = new T.SpotLight("#fff0cf", 1.4, 14, 1.35, 1, 0.9); spill.position.set(0.05, 1.6, -0.1); spill.target.position.set(0, 1.4, Z); g.add(spill, spill.target);
  g.add(new T.HemisphereLight("#7088b8", "#4a3a28", 0.62)); const back = new T.PointLight("#ffd9a0", 0.3, 1.4, 1.6); back.position.set(0.02, 1.62, -0.2); g.add(back);
  return g;
};

const Stage: React.FC<{ make: () => T.Group; eye: P3; look: P3 }> = ({ make, eye, look }) => { const { camera } = useThree(), set = useMemo(make, [make]); camera.position.set(...eye); camera.lookAt(...look); camera.updateProjectionMatrix(); return <><color attach="background" args={["#030405"]} /><primitive object={set} /></>; };
/** dark corners and a little sensor noise, as in the videos */
const Film: React.FC<{ corners: string; noise: number }> = ({ corners, noise }) => <><AbsoluteFill style={{ background: corners }} /><svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: noise, mixBlendMode: "overlay" }}><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves={2} seed={7} /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#grain)" /></svg></>;

export const TadiApaAvatar: React.FC = () => <AbsoluteFill style={{ background: "#030405" }}>
  <ThreeCanvas width={800} height={800} shadows camera={{ fov: 24, near: 0.02, far: 10 }} gl={{ antialias: true, preserveDrawingBuffer: true }}><Stage make={avatarSet} eye={[-0.02, 1.29, 0.66]} look={[0.018, 1.278, 0]} /></ThreeCanvas>
  <Film corners="radial-gradient(circle at 50% 48%, transparent 45%, rgba(0,0,0,.55) 72%)" noise={0.16} />
</AbsoluteFill>;

export const TadiApaBanner: React.FC = () => { useFonts(); return <AbsoluteFill style={{ background: "#030405" }}>
  <ThreeCanvas width={2048} height={1152} shadows camera={{ fov: 62, near: 0.03, far: 20 }} gl={{ antialias: true, preserveDrawingBuffer: true }}><Stage make={bannerSet} eye={[0, 1.55, 0]} look={[0, 1.55, -1]} /></ThreeCanvas>
  {/* safe area for every screen: 1235 x 338, centred (x 406..1641, y 407..745). The words are paint on the wall: multiplied, so the torch lights them */}
  <div style={{ position: "absolute", left: 574, width: 900, top: 446, textAlign: "center", fontFamily: FONT_BOLD, fontWeight: 700, color: "#2a1810", mixBlendMode: "multiply" }}><div style={{ fontSize: 156, lineHeight: 1, letterSpacing: -2 }}>Tadi Apa?</div><div style={{ marginTop: 18, fontSize: 34 }}>cerita pendek dari kejadian biasa di rumah</div></div>
  <Film corners="radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(0,0,0,.5) 100%)" noise={0.14} />
</AbsoluteFill>; };

/** the motif as one flat shape: it stays readable at about 40 px, on light and dark video */
export const TadiApaWatermark: React.FC = () => <svg width={300} height={300}>
  <rect x={78} y={14} width={170} height={272} rx={5} fill={DARK} stroke={CREAM} strokeWidth={12} />
  {[118, 136, 126, 98].map((w, i) => <rect key={i} x={44} y={68 + i * 42} width={w} height={36} rx={18} fill={CREAM} stroke={DARK} strokeWidth={6} />)}
  {[118, 136, 126, 98].map((w, i) => <rect key={i} x={44 + w - 32} y={77 + i * 42} width={24} height={18} rx={9} fill={DARK} />)}
  <circle cx={217} cy={172} r={11} fill={CREAM} />
</svg>;
