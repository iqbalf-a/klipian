import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex } from "../../src/blocky/lowpoly.ts";
import { studUv } from "../../src/blocky/outdoor.tsx";
import { createCity } from "../../src/blocky/city.ts";
export type V = [number, number, number];
export type Paint = string | T.Material;
export const pi = Math.PI,
  sin = Math.sin,
  cos = Math.cos,
  sat = (x: number) => Math.min(1, Math.max(0, x)),
  ease = (x: number) => {
    let u = sat(x);
    return u * u * (3 - 2 * u);
  };
export const ink = "#172438",
  blue = "#075476",
  cream = "#fff2ce",
  red = "#dc2430",
  gold = "#ffb728",
  steel = "#8191a2",
  mint = "#68cf29";
export function group(g: T.Object3D, x = 0, y = 0, z = 0, ry = 0) {
  const a = new T.Group();
  g.add(a);
  a.position.set(x, y, z);
  a.rotation.y = ry;
  return a;
}
export function tools() {
  const city = createCity(),
    mats = new Map<string, T.Material>(),
    geos = new Map<string, T.BufferGeometry>();
  function material(c: Paint) {
    if (typeof c !== "string") return c;
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.65 }));
    return mats.get(c)!;
  }
  function lamp(c: string, n = 1) {
    return new T.MeshStandardMaterial({
      color: c,
      emissive: c,
      emissiveIntensity: n,
    });
  }
  function geo(key: string, make: () => T.BufferGeometry) {
    if (!geos.has(key)) geos.set(key, make());
    return geos.get(key)!;
  }
  function mesh(
    g: T.Object3D,
    shape: T.BufferGeometry,
    c: Paint,
    x: number,
    y: number,
    z: number,
  ) {
    const a = new T.Mesh(shape, material(c));
    a.position.set(x, y, z);
    a.castShadow = a.receiveShadow = true;
    g.add(a);
    return a;
  }
  function box(
    g: T.Object3D,
    c: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
    uv = 0,
  ) {
    return mesh(
      g,
      geo([w, h, d, r, uv].join(), () => {
        let b = r
          ? new RoundedBoxGeometry(w, h, d, 2, r)
          : new T.BoxGeometry(w, h, d);
        return uv ? studUv(b, uv) : b;
      }),
      c,
      x,
      y,
      z,
    );
  }
  function tube(
    g: T.Object3D,
    c: Paint,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    axis: "x" | "y" | "z" = "y",
    top = r,
  ) {
    let a = mesh(
      g,
      geo(
        "t" + [r, h, top].join(),
        () => new T.CylinderGeometry(top, r, h, 32),
      ),
      c,
      x,
      y,
      z,
    );
    if (axis === "z") a.rotation.x = pi / 2;
    if (axis === "x") a.rotation.z = pi / 2;
    return a;
  }
  function egg(
    g: T.Object3D,
    c: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
  ) {
    let a = mesh(
      g,
      geo("o", () => new T.SphereGeometry(1, 20, 14)),
      c,
      x,
      y,
      z,
    );
    a.scale.set(w, h, d);
    return a;
  }
  function ring(
    g: T.Object3D,
    c: Paint,
    x: number,
    y: number,
    z: number,
    r: number,
    b: number,
  ) {
    return mesh(
      g,
      geo("r" + [r, b].join(), () => new T.TorusGeometry(r, b, 10, 44)),
      c,
      x,
      y,
      z,
    );
  }
  function art(
    w: number,
    h: number,
    fn: (ctx: CanvasRenderingContext2D) => void,
  ) {
    return new T.MeshBasicMaterial({
      map: canvasTex(w, h, fn),
      toneMapped: false,
    });
  }
  function sign(
    g: T.Object3D,
    s: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    bg = ink,
    fg = cream,
    ry = 0,
  ) {
    let key = s + bg + fg + w + h;
    if (!mats.has(key))
      mats.set(
        key,
        art(1024, 256, (c) => {
          c.fillStyle = bg;
          c.fillRect(0, 0, 1024, 256);
          c.strokeStyle = fg;
          c.lineWidth = 5;
          c.strokeRect(11, 11, 1002, 234);
          c.fillStyle = fg;
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.font = "900 172px Arial";
          c.fillText(s, 512, 135, 950);
        }),
      );
    const a = mesh(
      g,
      geo("p", () => new T.PlaneGeometry()),
      mats.get(key)!,
      x,
      y,
      z,
    );
    a.scale.set(w, h, 1);
    a.rotation.y = ry;
    a.castShadow = false;
    return a;
  }
  // Collapse only rigid scenery. Wheels, clothes and flexible parts keep their pivots.
  function bake(g: T.Group) {
    let sets = new Map<T.Material, T.BufferGeometry[]>();
    g.updateWorldMatrix(true, true);
    let inv = g.matrixWorld.clone().invert();
    g.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      let b = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      b.applyMatrix4(inv.clone().multiply(o.matrixWorld));
      if (!sets.has(o.material)) sets.set(o.material, []);
      sets.get(o.material)!.push(b);
    });
    g.clear();
    sets.forEach((arr, m) => {
      mesh(g, mergeGeometries(arr), m, 0, 0, 0);
      arr.forEach((b) => b.dispose());
    });
  }
  return { box, tube, egg, ring, mesh, material, lamp, art, sign, city, bake };
}
export type Kit = ReturnType<typeof tools>;
