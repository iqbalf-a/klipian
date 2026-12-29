import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { studUv, glow } from "../../src/blocky/outdoor.tsx";
import { canvasTex } from "../../src/blocky/lowpoly.ts";
type Color = string | T.Material;
export const ink = "#172338",
  gold = "#ffb527",
  mint = "#18b6b7",
  ivory = "#fff2d1",
  cherry = "#dc2645",
  tau = 2 * Math.PI;
export const mat = (color: string, metalness = 0.1, roughness = 0.57) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
export const neon = (c: string, power = 2) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(power) });
export function add<M extends T.Object3D>(p: T.Object3D, o: M, x = 0, y = 0, z = 0) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
export const group = (p: T.Object3D, x = 0, y = 0, z = 0) => add(p, new T.Group(), x, y, z);
export function mesh(p: T.Object3D, c: Color, g: T.BufferGeometry, x: number, y: number, z: number) {
  const o = add(p, new T.Mesh(g, typeof c === "string" ? mat(c) : c), x, y, z);
  o.castShadow = o.receiveShadow = true;
  return o;
}
export const box = (p: T.Object3D, c: Color, x: number, y: number, z: number, w: number, h: number, d: number, r = 0) =>
  mesh(p, c, r ? new RoundedBoxGeometry(w, h, d, 2, r) : studUv(new T.BoxGeometry(w, h, d), 4), x, y, z);
export const drum = (p: T.Object3D, c: Color, x: number, y: number, z: number, r: number, h: number, top = r) =>
  mesh(p, c, new T.CylinderGeometry(top, r, h, 36), x, y, z);
export const orb = (p: T.Object3D, c: Color, x: number, y: number, z: number, r: number) =>
  mesh(p, c, new T.SphereGeometry(r, 24, 16), x, y, z);
export const ring = (p: T.Object3D, c: Color, x: number, y: number, z: number, r: number, t: number) =>
  mesh(p, c, new T.TorusGeometry(r, t, 10, 44), x, y, z);
export function plate(
  p: T.Object3D,
  str: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  bg = ink,
  fg = ivory,
) {
  const map = canvasTex(768, 192, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 768, 192);
    g.fillStyle = fg;
    g.font = "900 135px Arial";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(str, 384, 102, 720);
  });
  const o = mesh(p, new T.MeshBasicMaterial({ map }), new T.PlaneGeometry(w, h), x, y, z);
  o.castShadow = false;
  return o;
}
export function beam(o: T.Object3D, a: T.Vector3, b: T.Vector3) {
  o.position.lerpVectors(a, b, 0.5);
  o.scale.y = a.distanceTo(b);
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize());
}
export function cameraRig(p: T.Group) {
  const g = group(p),
    black = mat("#142233", 0.46, 0.28),
    steel = mat("#95a0a7", 0.7, 0.22);
  box(g, black, 0, 0, 0, 1.34, 0.81, 0.69, 0.1);
  box(g, "#344860", 0, 0.04, 0.28, 1.36, 0.56, 0.16, 0.05);
  for (const s of [-1, 1]) {
    box(g, black, s * 0.69, -0.06, 0.01, 0.19, 0.72, 0.6, 0.07);
    box(g, steel, s * 0.68, 0.09, 0.07, 0.21, 0.09, 0.58);
    for (let i = 0; i < 4; i++) box(g, ink, s * (0.41 + i * 0.052), 0.04, 0.38, 0.024, 0.23, 0.04);
    box(g, steel, s * 0.29, 0.48, 0, 0.064, 0.24, 0.12);
  }
  box(g, black, 0, 0.6, 0, 0.75, 0.12, 0.19, 0.06);
  for (let k = 0; k < 11; k++)
    drum(
      g,
      k === 8 ? cherry : k % 2 ? black : steel,
      0,
      0,
      0.36 + k * 0.042,
      0.315 + 0.028 * Math.cos(k * 2),
      0.046,
    ).rotation.x = Math.PI / 2;
  drum(g, "#071531", 0, 0, 0.827, 0.264, 0.05).rotation.x = Math.PI / 2;
  ring(g, mint, 0, 0, 0.86, 0.159, 0.012);
  orb(g, neon("#38dfff"), -0.075, 0.089, 0.873, 0.048);
  orb(g, neon("#ff1d37", 5), 0.52, 0.29, 0.4, 0.053);
  plate(g, "REC", -0.48, 0.27, 0.399, 0.28, 0.108);
  return g;
}
export function rocket(p: T.Group, soft: T.Object3D[]) {
  const g = group(p),
    steel = mat("#a6b7c5", 0.6, 0.32),
    fire = group(g, 0, 0.13, 0);
  drum(g, steel, 0, 0.5, 0, 0.91, 0.91, 0.63);
  drum(g, ivory, 0, 3, 0, 1.21, 4.24);
  drum(g, cherry, 0, 6, 0, 1.23, 1.93, 0.1);
  orb(g, gold, 0, 6.95, 0, 0.115);
  for (const h of [1, 1.2, 2, 4.89, 5.12]) drum(g, h === 2 ? mint : cherry, 0, h, 0, 1.226, 0.112);
  for (let j = 0; j < 4; j++) {
    const f = group(g);
    f.rotation.y = ((j + 0.5) * tau) / 4;
    box(f, cherry, 1.31, 1.12, 0, 0.74, 2, 0.2, 0.1).rotation.z = 0.34;
    drum(f, steel, 1.65, 0.21, 0, 0.29, 0.41, 0.18);
  }
  drum(g, ink, 0, 3.46, 1.14, 0.96, 0.28).rotation.x = Math.PI / 2;
  ring(g, steel, 0, 3.46, 1.33, 0.89, 0.112);
  ring(g, neon("#8df7ff"), 0, 3.46, 1.35, 0.78, 0.026);
  for (let j = 0; j < 14; j++)
    orb(g, ink, 0.9 * Math.sin((j * tau) / 14), 3.46 + 0.9 * Math.cos((j * tau) / 14), 1.437, 0.039);
  plate(g, "KILAT", 0, 1.58, 1.23, 1.27, 0.44);
  for (let j = 0; j < 3; j++)
    drum(
      fire,
      neon(["#ff5310", "#ffa82b", "#fff9c2"][j], 2.6),
      0,
      -2 + j * 0.33,
      j * 0.17,
      0.03,
      4 - j * 0.66,
      0.78 - j * 0.14,
    );
  const blaze = add(fire, glow("#ff742b", 0.9), 0, -1, 1);
  blaze.scale.set(6, 9, 1);
  soft.push(blaze);
  return { g, fire };
}
export function duck(p: T.Group, x: number, z: number, k: number) {
  const d = group(p, x, 0, z),
    feather = k % 3 ? "#fff4cc" : "#ffcc55";
  for (const s of [-1, 1]) {
    box(d, "#fc8421", s * 0.18, 0.085, 0.07, 0.22, 0.13, 0.41, 0.05);
    box(d, feather, 0.34 * s, 0.43, -0.1, 0.19, 0.34, 0.6, 0.08);
  }
  box(d, feather, 0, 0.42, 0, 0.72, 0.57, 0.98, 0.18);
  box(d, feather, 0, 0.85, 0.24, 0.6, 0.58, 0.58, 0.14);
  box(d, "#ff8222", 0, 0.77, 0.62, 0.47, 0.14, 0.32, 0.065);
  for (const s of [-1, 1]) orb(d, ink, s * 0.16, 0.93, 0.509, 0.05);
  return d;
}
