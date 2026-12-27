import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { glow } from "../../src/blocky/outdoor.tsx";
import type { V } from "./cast.ts";
export const tau = Math.PI * 2,
  steel = (color: string, roughness = 0.49, metalness = 0.16) => new T.MeshStandardMaterial({ color, roughness, metalness });
export const light = (color: string, k = 2) =>
  new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k), fog: false });
export const vec = (p: V) => new T.Vector3(...p);
export const rand = (i: number) => {
  const s = Math.sin(i * 348.237 + 1.337) * 39123.5;
  return s - Math.floor(s);
};
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function mesh<G extends T.BufferGeometry, M extends T.Material>(p: T.Object3D, geo: G, m: M, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, m);
  p.add(o);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = m instanceof T.MeshStandardMaterial;
  return o;
}
type P = T.Object3D;
type M = T.Material;
export const box = (p: P, m: M, x: number, y: number, z: number, w: number, h: number, d: number, r = 0.08) =>
  mesh(p, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.46, h * 0.46, d * 0.46)), m, x, y, z);
export const ball = (p: P, m: M, x: number, y: number, z: number, r: number) =>
  mesh(p, new T.SphereGeometry(r, 20, 14), m, x, y, z);
export const disc = (p: P, m: M, x: number, y: number, z: number, r: number, h: number, b = r) =>
  mesh(p, new T.CylinderGeometry(r, b, h, 48), m, x, y, z);
export const ring = (p: P, m: M, x: number, y: number, z: number, r: number, w: number) =>
  mesh(p, new T.TorusGeometry(r, w, 9, 80), m, x, y, z);
export function wire(p: P, m: M, points: V[], r: number) {
  return mesh(p, new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)), Math.max(10, points.length * 3), r, 8, false), m);
}
export function halo(p: P, color: string, r: number, x = 0, y = 0, z = 0, power = 0.5) {
  const o = glow(color, power);
  p.add(o);
  o.position.set(x, y, z);
  o.scale.setScalar(r);
  return o;
}
export function gem(p: P, m: M, x: number, y: number, z: number, r: number) {
  const g = mesh(p, new T.OctahedronGeometry(r), m, x, y, z);
  g.scale.set(0.72, 1.38, 0.65);
  return g;
}
export function mark(root: P, m: M, r: number) {
  const p = group(root);
  p.scale.setScalar(r);
  wire(
    p,
    m,
    [
      [-0.9, 0.45, 0],
      [-0.64, -0.41, 0],
      [0, -0.45, 0],
      [0.64, -0.41, 0],
      [0.9, 0.45, 0],
    ],
    0.104,
  );
  wire(
    p,
    m,
    [
      [-0.88, 0.45, 0],
      [-0.42, 0.12, 0],
      [0, 0.75, 0],
      [0.42, 0.12, 0],
      [0.88, 0.45, 0],
    ],
    0.105,
  );
  return p;
}
export function flecks(p: P, m: M, n: number, shape: T.BufferGeometry = new RoundedBoxGeometry(1, 1, 1, 1, 0.18)) {
  const im = new T.InstancedMesh(shape, m, n),
    o = new T.Object3D();
  im.frustumCulled = false;
  p.add(im);
  return (fn: (i: number, o: T.Object3D) => void) => {
    for (let i = 0; i < n; i++) {
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(1);
      fn(i, o);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
  };
}
