import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export type V = [number, number, number];
export const pi = Math.PI,
  v = (x = 0, y = 0, z = 0): V => [x, y, z],
  vec = (p: V) => new T.Vector3(...p);
export const hash = (i: number) => {
  const x = Math.sin(i * 139.37 + 10) * 19489;
  return x - Math.floor(x);
};
export function forms() {
  const materials = new Map<string, T.Material>(),
    geos = new Map<string, T.BufferGeometry>();
  function geo(k: string, make: () => T.BufferGeometry) {
    if (!geos.has(k)) geos.set(k, make());
    return geos.get(k)!;
  }
  function color(c: string, metal = 0, shine = 0) {
    const k = c + ":" + metal + ":" + shine;
    if (!materials.has(k))
      materials.set(
        k,
        new T.MeshStandardMaterial({
          color: c,
          roughness: metal ? 0.31 : 0.57,
          metalness: metal,
          emissive: c,
          emissiveIntensity: shine,
        }),
      );
    return materials.get(k)!;
  }
  const group = (parent: T.Object3D, p: V = v()) => {
    const g = new T.Group();
    g.position.set(...p);
    parent.add(g);
    return g;
  };
  type C = T.Material | string;
  function mesh(g: T.Object3D, shape: T.BufferGeometry, c: C, p: V, sh = true) {
    const obj = new T.Mesh(shape, typeof c === "string" ? color(c) : c);
    obj.position.set(...p);
    obj.castShadow = sh;
    obj.receiveShadow = sh;
    g.add(obj);
    return obj;
  }
  const box = (g: T.Object3D, p: V, s: V, c: C, r = 0.035) => {
    const m = mesh(
      g,
      r
        ? geo(s.join() + ":" + r, () => new RoundedBoxGeometry(...s, 2, r))
        : geo("box", () => new T.BoxGeometry()),
      c,
      p,
    );
    if (!r) m.scale.set(...s);
    return m;
  };
  const oval = (g: T.Object3D, p: V, s: V, c: C) => {
    const m = mesh(
      g,
      geo("egg", () => new T.SphereGeometry(1, 20, 14)),
      c,
      p,
    );
    m.scale.set(...s);
    return m;
  };
  const drum = (g: T.Object3D, p: V, r: number, h: number, c: C, r2 = r) =>
    mesh(
      g,
      geo([r, h, r2].join() + "c", () => new T.CylinderGeometry(r, r2, h, 24)),
      c,
      p,
    );
  const ring = (g: T.Object3D, p: V, r: number, w: number, c: C) =>
    mesh(
      g,
      geo(r + "r" + w, () => new T.TorusGeometry(r, w, 8, 36)),
      c,
      p,
    );
  function bar(g: T.Object3D, a: V, b: V, r: number, c: C) {
    const m = mesh(
      g,
      geo("tube", () => new T.CylinderGeometry(1, 1, 1, 9)),
      c,
      v(),
    );
    span(m, a, b, r);
    return m;
  }
  function art(
    w: number,
    h: number,
    draw: (ctx: CanvasRenderingContext2D) => void,
  ) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    return new T.MeshStandardMaterial({
      map,
      roughness: 0.64,
      side: T.DoubleSide,
    });
  }
  function board(
    g: T.Object3D,
    p: V,
    w: number,
    h: number,
    lines: string[],
    bg: string,
    ink = "#fff9d7",
  ) {
    const m = art(1024, 512, (c) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, 1024, 512);
      c.strokeStyle = ink;
      c.lineWidth = 12;
      c.strokeRect(20, 20, 984, 472);
      c.fillStyle = ink;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "1000 " + Math.floor(355 / lines.length) + "px Arial";
      lines.forEach((x, i) =>
        c.fillText(x, 512, ((i + 0.54) * 480) / lines.length + 16, 902),
      );
    });
    return mesh(g, new T.PlaneGeometry(w, h), m, p, false);
  }
  return { mesh, group, box, bar, oval, color, drum, ring, art, board };
}
export type Kit = ReturnType<typeof forms>;
export function span(m: T.Mesh, a: V, b: V, r: number) {
  const d = vec(b).sub(vec(a));
  m.position.copy(vec(a).lerp(vec(b), 0.5));
  m.scale.set(r, d.length(), r);
  if (d.lengthSq())
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
}
export function batch(g: T.Group) {
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert(),
    by = new Map<string, T.Mesh[]>();
  g.traverse((o) => {
    if (
      o instanceof T.Mesh &&
      !(o instanceof T.InstancedMesh) &&
      !Array.isArray(o.material) &&
      !o.material.transparent
    ) {
      const k = o.geometry.uuid + o.material.uuid;
      if (!by.has(k)) by.set(k, []);
      by.get(k)!.push(o);
    }
  });
  for (const ms of by.values()) {
    if (ms.length < 3) continue;
    const part = new T.InstancedMesh(ms[0].geometry, ms[0].material, ms.length);
    ms.forEach((m, i) => {
      part.setMatrixAt(i, m.matrixWorld.clone().premultiply(inv));
      m.removeFromParent();
    });
    part.castShadow = ms[0].castShadow;
    part.receiveShadow = ms[0].receiveShadow;
    g.add(part);
  }
}
