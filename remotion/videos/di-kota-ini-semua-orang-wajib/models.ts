import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { label } from "../../src/blocky/kit.ts";
import { W, ease } from "./route.ts";
export const tau = Math.PI * 2;
const cache = new Map<string, T.Material>();
export type Paint = string | T.Material;
export function mat(c: string, metalness = 0, roughness = 0.61, emit = 0) {
  const k = [c, metalness, roughness, emit].join("/");
  if (!cache.has(k))
    cache.set(k, new T.MeshStandardMaterial({ color: c, metalness, roughness, emissive: c, emissiveIntensity: emit }));
  return cache.get(k)!;
}
export const iron = mat("#a6b6cf", 0.46, 0.52),
  rubber = mat("#192039", 0.25),
  copper = mat("#ee8029", 0.51, 0.33),
  candy = mat("#e6273d", 0.34, 0.28),
  jade = mat("#15787b", 0.31),
  yellow = mat("#ffbf28", 0.4, 0.36),
  lit = mat("#52fbff", 0, 0.24, 2.3),
  hot = mat("#ff4923", 0, 0.36, 2.2);
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const o = new T.Group();
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
export function mesh(p: T.Object3D, m: Paint, x: number, y: number, z: number, geo: T.BufferGeometry) {
  const o = new T.Mesh(geo, typeof m === "string" ? mat(m) : m);
  p.add(o);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  return o;
}
export const box = (p: T.Object3D, m: Paint, x: number, y: number, z: number, w: number, h: number, d: number, r = 0.04) =>
  mesh(p, m, x, y, z, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d));
export const cyl = (p: T.Object3D, m: Paint, x: number, y: number, z: number, r: number, h: number, b = r) =>
  mesh(p, m, x, y, z, new T.CylinderGeometry(r, b, h, 32));
export const ball = (p: T.Object3D, m: Paint, x: number, y: number, z: number, r: number) =>
  mesh(p, m, x, y, z, new T.SphereGeometry(r, 18, 12));
export const rim = (p: T.Object3D, m: Paint, x: number, y: number, z: number, r: number, b: number) => {
  const o = mesh(p, m, x, y, z, new T.TorusGeometry(r, b, 9, 44));
  o.rotation.x = Math.PI / 2;
  return o;
};
export function lathe(p: T.Object3D, m: Paint, pts: number[][]) {
  return mesh(
    p,
    m,
    0,
    0,
    0,
    new T.LatheGeometry(
      pts.map(([x, y]) => new T.Vector2(x, y)),
      40,
    ),
  );
}
export function sign(
  p: T.Object3D,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  bg = "#123455",
  fg = "#ffdf64",
) {
  box(p, yellow, x, y, z, w + 0.12, h + 0.12, 0.14, 0.06);
  const a = label(text, bg, fg, 768, Math.round((768 * h) / w));
  return mesh(p, new T.MeshBasicMaterial({ map: a.map }), x, y, z + 0.08, new T.PlaneGeometry(w, h));
}
export function helmet(head: T.Group) {
  const shell = group(head, 0, 1.118, 0);
  lathe(shell, iron, [
    [0, 0.01],
    [0.89, 0.01],
    [0.9, 0.09],
    [0.82, 0.16],
    [0.8, 0.35],
    [0.73, 0.5],
    [0.61, 0.61],
    [0.42, 0.69],
    [0.29, 0.72],
    [0, 0.72],
  ]);
  rim(shell, rubber, 0, 0.018, 0, 0.884, 0.034);
  rim(shell, copper, 0, 0.17, 0, 0.811, 0.035);
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12;
    ball(shell, rubber, 0.807 * Math.sin(a), 0.253, 0.807 * Math.cos(a), 0.045);
  }
  cyl(shell, rubber, 0, 0.72, 0, 0.28, 0.09);
  cyl(shell, iron, 0, 0.8, 0, 0.23, 0.09);
  for (const s of [-1, 1]) {
    box(shell, rubber, s * 0.622, -0.43, 0, 0.064, 0.89, 0.13);
    box(shell, copper, s * 0.68, -0.18, 0, 0.132, 0.24, 0.27);
  }
  return group(shell, 0, 0.844, 0);
}
export function bowl(p: T.Group) {
  const dish = group(p),
    soup = group(dish);
  lathe(dish, "#fff2d2", [
    [0, 0],
    [0.3, 0],
    [0.32, 0.09],
    [0.49, 0.17],
    [0.62, 0.34],
    [0.69, 0.56],
    [0.7, 0.62],
    [0.64, 0.63],
    [0.57, 0.38],
    [0.47, 0.26],
    [0.24, 0.15],
    [0, 0.15],
  ]);
  rim(dish, candy, 0, 0.605, 0, 0.688, 0.03);
  rim(dish, jade, 0, 0.523, 0, 0.657, 0.028);
  for (let i = 0; i < 10; i++) {
    const a = (i * tau) / 10;
    const b = ball(dish, candy, 0.632 * Math.sin(a), 0.367, 0.632 * Math.cos(a), 0.06);
    b.scale.set(0.83, 1.48, 0.83);
  }
  cyl(soup, mat("#c87019", 0, 0.17), 0, 0.506, 0, 0.605, 0.04);
  for (let i = 0; i < 6; i++) ball(soup, "#bb8554", 0.37 * Math.sin(i * 1.2), 0.54, 0.37 * Math.cos(i * 1.2), 0.185);
  for (let i = 0; i < 18; i++)
    box(
      soup,
      i % 3 ? "#5f9928" : "#ffe39d",
      0.45 * Math.sin(i * 2.4),
      0.54,
      0.34 * Math.cos(i),
      0.12,
      0.048,
      0.07,
    ).rotation.y = i;
  const spoon = group(p);
  box(spoon, iron, 0, 0.29, 0, 0.101, 1.16, 0.063);
  ball(spoon, iron, 0, 0.99, 0, 0.171).scale.set(1, 1.52, 0.36);
  return { dish, soup, spoon };
}
export function token(root: T.Group) {
  const coin = group(root);
  cyl(coin, yellow, 0, 0, 0, 0.62, 0.14).rotation.x = 1.571;
  rim(coin, copper, 0, 0, 0.062, 0.51, 0.038).rotation.x = 0;
  for (const n of [-1, 1]) {
    box(coin, copper, 0, 0, n * 0.076, 0.137, 0.64, 0.07);
    box(coin, copper, -0.092, 0.222, n * 0.08, 0.26, 0.128, 0.08).rotation.z = 0.51;
  }
  for (let j = 0; j < 28; j++) {
    const a = (j * tau) / 28;
    box(coin, copper, 0.61 * Math.sin(a), 0.61 * Math.cos(a), 0, 0.032, 0.042, 0.107, 0).rotation.z = -a;
  }
  return coin;
}
// Laminated electromagnet with a hanging pickup shoe and rotary spool.
export function lifter(p: T.Group) {
  const engine = group(p),
    reel = group(engine),
    shoe = group(p);
  const cable = cyl(shoe, rubber, 0, 13, 0, 0.084, 25);
  for (const [m, y, r, h] of [
    [rubber, 0.08, 1.01, 0.16],
    [iron, 0.21, 1.09, 0.18],
    [candy, 0.55, 1.04, 0.57],
    [rubber, 0.89, 1.02, 0.16],
    [iron, 1.09, 0.71, 0.26],
    [yellow, 1.27, 0.43, 0.24],
  ] as const)
    cyl(shoe, m, 0, y, 0, r, h);
  for (let i = 0; i < 6; i++) rim(shoe, copper, 0, 0.94 + i * 0.12, 0, 0.41, 0.064);
  const halo = rim(shoe, lit, 0, 0.233, 0, 1.09, 0.043);
  box(shoe, rubber, 0, 0.69, 1.01, 1.48, 0.97, 0.16, 0.12);
  const digits = Array.from({ length: 11 }, (_, i) => {
    const m = label(String(i).padStart(2, "0"), "#141735", "#66ffff", 256, 168);
    return mesh(shoe, new T.MeshBasicMaterial({ map: m.map }), 0, 0.69, 1.102, new T.PlaneGeometry(1.26, 0.8));
  });
  for (const [m, y, r, h] of [
    [iron, 0, 16, 2],
    [rubber, 1.7, 18, 2],
    [candy, 4.9, 17, 5],
    [iron, 8, 16, 1.6],
    [rubber, 10, 11, 3],
    [yellow, 12, 7, 2],
    [rubber, 54, 1, 84],
  ] as const)
    cyl(engine, m, 0, y, 0, r, h);
  for (let i = 0; i < 9; i++) rim(engine, copper, 0, 3 + i * 0.52, 0, 17, 0.28);
  for (const j of [3, 7, 11, 15, 17]) rim(engine, j % 3 ? lit : rubber, 0, -0.98, 0, j, 0.23);
  for (let j = 0; j < 20; j++) {
    const sector = group(reel);
    sector.rotation.y = (j * tau) / 20;
    box(sector, j % 2 ? candy : yellow, 0, 4.8, 17.3, 2.15, 6.14, 1.22, 0.24);
    box(sector, rubber, 0, 8, 14, 1.76, 1, 7);
    cyl(sector, iron, 0, 8.69, 14, 0.63, 0.61);
    box(sector, lit, 0, 4.6, 17.94, 0.42, 3, 0.12);
  }
  const clouds = Array.from({ length: 20 }, (_, i) => ball(p, "#e1eff7", 0, 0, 0, 4 + (i % 5)));
  return {
    shoe,
    engine,
    update(t: number, x: number, z: number, h: number, on: boolean) {
      const show = t >= W[24] && t < W[33];
      shoe.visible = on;
      engine.visible = show || (on && t >= W[124] && t < W[151]);
      const slide = ease(t, W[27], W[31]);
      engine.position.set(x, show ? 52 - 24 * slide : Math.max(h + 17, 34), z);
      reel.rotation.y = t * 0.72;
      clouds.forEach((c, i) => {
        c.visible = show || (t >= W[196] && t < W[207]);
        c.position.set(
          (i % 2 ? -1 : 1) * (16 + slide * 26 + 7 * Math.sin(i + t * 0.28)),
          36 + 7 * Math.cos(i),
          -17 + 1.07 * i,
        );
        c.scale.x = 1.53;
      });
      shoe.position.set(x, h, z);
      const len = engine.position.y - h - 1;
      cable.position.y = 1 + len / 2;
      cable.scale.y = len / 25;
      const d =
        t < W[124]
          ? 10
          : t < W[151]
            ? Math.max(0, Math.ceil((W[134] - t) * 1.31))
            : t < W[171]
              ? 4
              : t < W[172]
                ? 3
                : t < W[173]
                  ? 2
                  : t < W[179]
                    ? 1
                    : Math.max(0, 10 - Math.floor((10 * Math.max(0, t - W[181])) / (W[207] - W[181])));
      digits.forEach((o, i) => (o.visible = i === d));
      halo.material = (t >= W[139] && t < W[151]) || t >= W[207] ? rubber : lit;
    },
  };
}
