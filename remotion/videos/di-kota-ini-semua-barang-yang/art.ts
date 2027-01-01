import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex } from "../../src/blocky/lowpoly.ts";
import { studUv } from "../../src/blocky/outdoor.tsx";
export type V = [number, number, number];
export type Mat = string | T.Material;
export const pi = Math.PI,
  tau = 2 * pi,
  { sin, cos } = Math;
export const ink = "#14223c",
  paper = "#fff2d9",
  blue = "#105cd4",
  sun = "#ffae16",
  mint = "#28cfa9",
  red = "#f63225",
  silver = "#c4e5f3";
export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
export function studio() {
  const paints = new Map<string, T.Material>(),
    geos = new Map<string, T.BufferGeometry>();
  function geo(id: string, fn: () => T.BufferGeometry) {
    if (!geos.has(id)) geos.set(id, fn());
    return geos.get(id)!;
  }
  function paint(c: Mat, metal = 0, e = 0) {
    if (typeof c !== "string") return c;
    const key = c + ":" + metal + ":" + e;
    if (!paints.has(key))
      paints.set(
        key,
        new T.MeshStandardMaterial({
          color: c,
          roughness: metal ? 0.24 : 0.55,
          metalness: metal,
          emissive: c,
          emissiveIntensity: e,
        }),
      );
    return paints.get(key)!;
  }
  const glow = (c: string, intensity = 2.3) => paint(c, 0, intensity);
  function mesh(
    p: T.Object3D,
    c: Mat,
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
  ) {
    const m = new T.Mesh(g, paint(c));
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    p.add(m);
    return m;
  }
  function box(
    p: T.Object3D,
    c: Mat,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    const g = geo(["box", w, h, d, r, typeof c].join("/"), () => {
      const b = r
        ? new RoundedBoxGeometry(w, h, d, 2, r)
        : new T.BoxGeometry(w, h, d);
      if (!r && typeof c !== "string") studUv(b, 3);
      return b;
    });
    return mesh(p, c, g, x, y, z);
  }
  function cyl(
    p: T.Object3D,
    c: Mat,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    axis = "y",
    rt = r,
  ) {
    const m = mesh(
      p,
      c,
      geo("C" + [r, h, rt], () => new T.CylinderGeometry(rt, r, h, 32)),
      x,
      y,
      z,
    );
    if (axis === "x") m.rotation.z = -pi / 2;
    if (axis === "z") m.rotation.x = pi / 2;
    return m;
  }
  function line(p: T.Object3D, c: Mat, a: V, b: V, r: number) {
    const start = new T.Vector3(...a),
      dir = new T.Vector3(...b).sub(start),
      middle = start.addScaledVector(dir, 0.5);
    const m = cyl(p, c, middle.x, middle.y, middle.z, r, dir.length());
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    return m;
  }
  function oval(
    p: T.Object3D,
    c: Mat,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
  ) {
    const m = mesh(
      p,
      c,
      geo("oval", () => new T.SphereGeometry(1, 24, 16)),
      x,
      y,
      z,
    );
    m.scale.set(w, h, d);
    return m;
  }
  function ring(
    p: T.Object3D,
    c: Mat,
    x: number,
    y: number,
    z: number,
    r: number,
    d: number,
    axis = "z",
  ) {
    const m = mesh(
      p,
      c,
      geo("ring" + [r, d], () => new T.TorusGeometry(r, d, 10, 48)),
      x,
      y,
      z,
    );
    if (axis === "x") m.rotation.y = pi / 2;
    if (axis === "y") m.rotation.x = pi / 2;
    return m;
  }
  function panel(
    p: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    draw: (ctx: CanvasRenderingContext2D, W: number, H: number) => void,
    lit = false,
  ) {
    const W = 1024,
      H = Math.max(64, Math.round((1024 * h) / w));
    const map = canvasTex(W, H, (g) => draw(g, W, H));
    map.anisotropy = 8;
    const c = lit
      ? new T.MeshBasicMaterial({ map, transparent: true, side: T.DoubleSide })
      : new T.MeshStandardMaterial({
          map,
          transparent: true,
          roughness: 0.6,
          side: T.DoubleSide,
          emissiveMap: map,
          emissive: 0x454545,
        });
    const m = mesh(
      p,
      c,
      geo("board" + [w, h], () => new T.PlaneGeometry(w, h)),
      x,
      y,
      z,
    );
    m.castShadow = false;
    return m;
  }
  function label(
    p: T.Object3D,
    t: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    bg = ink,
    fg = paper,
    lit = false,
  ) {
    return panel(
      p,
      x,
      y,
      z,
      w,
      h,
      (g, W, H) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);
        g.fillStyle = fg;
        g.font = "1000 " + H * 0.78 + "px Arial";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(t, W * 0.5, H * 0.555, W * 0.93);
      },
      lit,
    );
  }
  return {
    box,
    cyl,
    ring,
    line,
    label,
    glow,
    oval,
    paint,
    panel,
    mesh,
    chrome: paint(silver, 0.64),
    brass: paint("#ffb039", 0.53),
    dispose() {
      geos.forEach((x) => x.dispose());
      paints.forEach((x) => x.dispose());
    },
  };
}
export type Kit = ReturnType<typeof studio>;
