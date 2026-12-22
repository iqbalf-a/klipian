import * as T from "three";
import { label } from "../../src/blocky/kit.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const pi = Math.PI,
  sin = Math.sin,
  cl = (v: number) => Math.min(1, Math.max(0, v));
const navy = "#17234b",
  red = "#ef3048",
  yellow = "#ffca22",
  blue = "#1371ce",
  mint = "#00cc95",
  white = "#fff9e8",
  pink = "#ff549d",
  wood = "#b75a32";
type O = T.Object3D;
function put<A extends O>(parent: O, m: A, x = 0, y = 0, z = 0) {
  parent.add(m);
  m.position.set(x, y, z);
  return m;
}
const group = (p: O, x = 0, y = 0, z = 0) => put(p, new T.Group(), x, y, z);
const cube = new T.BoxGeometry(),
  sphere = new T.IcosahedronGeometry(1, 1),
  tube = new T.CylinderGeometry(1, 1, 1, 24);
const materials = new Map<string, T.Material>();
function mat(c: string) {
  if (!materials.has(c))
    materials.set(
      c,
      new T.MeshLambertMaterial({ color: c, flatShading: true }),
    );
  return materials.get(c)!;
}
function shape(
  p: O,
  geo: T.BufferGeometry,
  c: string | T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  const m = put(
    p,
    new T.Mesh(geo, typeof c === "string" ? mat(c) : c),
    x,
    y,
    z,
  );
  m.scale.set(w, h, d);
  return m;
}
const box = (
  p: O,
  c: string | T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) => shape(p, cube, c, x, y, z, w, h, d);
const ball = (p: O, c: string, x: number, y: number, z: number, r: number) =>
  shape(p, sphere, c, x, y, z, r, r, r);
function disc(
  p: O,
  c: string | T.Material,
  x: number,
  y: number,
  z: number,
  r: number,
  d: number,
) {
  const m = shape(p, tube, c, x, y, z, r, d, r);
  m.rotation.x = pi / 2;
  return m;
}
function sign(
  p: O,
  s: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  bg = navy,
  fg = white,
) {
  return box(
    p,
    label(s, bg, fg, 512, Math.round((512 * h) / w)),
    x,
    y,
    z,
    w,
    h,
    0.06,
  );
}
// Batch the fixed scenery by material, leaving the performers and moving props independent.
function batch(g: T.Group) {
  g.updateMatrixWorld(true);
  const map = new Map<T.Material, T.BufferGeometry[]>();
  g.traverse((o) => {
    if (o instanceof T.Mesh) {
      const a = map.get(o.material) || [];
      a.push(o.geometry.clone().applyMatrix4(o.matrixWorld));
      map.set(o.material, a);
    }
  });
  g.clear();
  for (const [m, a] of map) {
    const geo = mergeGeometries(a.map((x) => (x.index ? x.toNonIndexed() : x)));
    if (geo) g.add(new T.Mesh(geo, m));
  }
}
const lime = "#84e326",
  leaf = "#219c59",
  grape = "#8443ce",
  plum = "#482078",
  cream = "#fff4a1",
  sky = "#68dcfa",
  orange = "#ff842c",
  ink = "#171127";
const cone = new T.ConeGeometry(1, 1, 9),
  sides = [-1, 1];
export {
  pi,
  sin,
  cl,
  navy,
  red,
  yellow,
  blue,
  mint,
  white,
  pink,
  wood,
  type O,
  put,
  group,
  sphere,
  tube,
  mat,
  shape,
  box,
  ball,
  disc,
  sign,
  batch,
  lime,
  leaf,
  grape,
  plum,
  cream,
  sky,
  orange,
  ink,
  cone,
  sides,
};
export const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export function rod(p: O, c: string, a: T.Vector3, b: T.Vector3, w = 0.09) {
  const m = box(p, c, 0, 0, 0, w, a.distanceTo(b), w);
  m.position.lerpVectors(a, b, 0.5);
  m.quaternion.setFromUnitVectors(v(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
export function pose(
  a: O,
  x: number,
  y: number,
  z: number,
  yaw = 0,
  roll = 0,
  pitch = 0,
  size = 1,
) {
  a.visible = true;
  a.position.set(x, y, z);
  a.rotation.set(pitch, yaw, roll, "YXZ");
  a.scale.setScalar(size);
}
