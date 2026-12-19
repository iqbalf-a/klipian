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
  c: string,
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
// Consolidate each miniature into one vertex-coloured mesh for 128 simultaneous copies.
function fleet(parent: O, model: O) {
  model.updateMatrixWorld(true);
  const pieces: T.BufferGeometry[] = [];
  model.traverse((m) => {
    if (!(m instanceof T.Mesh)) return;
    const geo = (
      m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
    ).applyMatrix4(m.matrixWorld);
    geo.deleteAttribute("uv");
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3)
      m.material.color.toArray(colors, i);
    geo.setAttribute("color", new T.BufferAttribute(colors, 3));
    pieces.push(geo);
  });
  const mesh = new T.InstancedMesh(
    mergeGeometries(pieces)!,
    new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    128,
  );
  mesh.frustumCulled = false;
  parent.add(mesh);
  const anchor = new T.Object3D();
  return {
    mesh,
    add(x: number, y: number, z: number, size: number, yaw = 0, spin = 0) {
      anchor.position.set(x, y, z);
      anchor.rotation.set(0, yaw, spin);
      anchor.scale.setScalar(size);
      anchor.updateMatrix();
      mesh.setMatrixAt(mesh.count++, anchor.matrix);
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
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
  fleet,
};
