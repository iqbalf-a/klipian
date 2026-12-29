import * as T from "three";
import type { createCity } from "../../src/blocky/city.ts";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import {
  group,
  box,
  drum,
  orb,
  add,
  neon,
  plate,
  ring,
  mat,
  ink,
  gold,
  mint,
  ivory,
  cherry,
  tau,
  duck,
  mesh,
} from "./props.ts";
import { W, stage } from "./shots.ts";
export function sets(root: T.Group, town: T.Group, city: ReturnType<typeof createCity>) {
  const pavement = city.solid("concrete", "#cdc1a9"),
    dark = city.solid("concrete", "#484756"),
    timber = city.solid("planks", "#a87348"),
    wall = city.solid("brick", "#a45641"),
    steel = mat("#869cb1", 0.6, 0.25),
    light = neon("#ffc64b", 3);
  box(town, dark, 0, -0.39, 0, 580, 0.38, 580);
  box(town, pavement, 0, -0.142, 0, 50, 0.24, 26);
  for (const s of [-1, 1]) {
    for (let i = -12; i <= 12; i++) box(town, i % 2 ? pavement : ink, 2 * i, -0.105, 12.87 * s, 1.99, 0.23, 0.26);
    for (let i = 0; i < 9; i++) box(town, ivory, 12 * s, -0.168, s * (14 + i * 1.62), 3.67, 0.02, 0.7);
    for (let i = 0; i < 4; i++) town.add(city.tree([s * 23, 0, i * 5 - 5], 0.87, 12 + i));
    for (let i = 0; i < 2; i++)
      town.add(
        city.building([s * (9.8 + 9.7 * i), 0, -9.33], 0, 20 + i + s * 3, { w: 9.55, d: 7.22, floors: i + 2, shop: true }),
      );
    for (let i = 0; i < 5; i++) {
      const x = s * (5.2 + i * 3.8);
      drum(town, ink, x, 0.48, 11.7, 0.13, 1);
      drum(town, gold, x, 0.83, 11.7, 0.14, 0.125);
    }
  }
  const board = group(town, 0, 0, -9),
    monitor = group(board, 0, 6.6, 0);
  box(board, wall, 0, 5, 0, 8.75, 10, 3.8);
  box(board, ink, 0, 10.21, 0.35, 9.33, 0.38, 4.5, 0.1);
  for (const s of [-1, 1]) {
    box(board, mint, s * 4.34, 5, 1.95, 0.4, 10, 0.4);
    box(board, steel, s * 3.8, 1.97, 2, 1, 4, 0.25);
    for (let i = 0; i < 6; i++) box(board, ink, s * 3.8, 1 + i * 0.41, 2.18, 0.93, 0.22, 0.12);
    for (let j = 0; j < 3; j++) {
      drum(board, steel, s * 3, 10.45 + j * 0.36, 0, 0.045, 0.39);
      ring(board, light, s * 3, 11.67, 0, 0.3 + j * 0.19, 0.029);
    }
  }
  box(monitor, ink, 0, 0, 2, 8.5, 5.6, 0.76, 0.28);
  box(monitor, steel, 0, 0, 2.39, 8.05, 5.05, 0.07, 0.1);
  const screen = mesh(monitor, new T.MeshBasicMaterial({ color: "#081b36" }), new T.PlaneGeometry(7.75, 4.8), 0, 0, 2.49);
  plate(monitor, "PETAK UMPET", 0, 2.83, 2.54, 5.8, 0.77, "#133449", "#ffe454");
  const standby = plate(monitor, "SIAGA", 0, 0, 2.515, 3.65, 1.07, "#164962", "#77ffec");
  const numbers = ["18.00", "19.00", "18.10", "SISA  1", "ULANG", "LANGSUNG", "SISA  0"].map((str) =>
    plate(monitor, str, 0, -3.17, 2.52, 6.1, 1.07, "#172236", "#65fbea"),
  );
  for (let i = 0; i < 17; i++) orb(board, light, i * 0.47 - 3.76, 9.98, 2.3, 0.08);
  const barber = group(town, -12, 0, -4.93);
  box(barber, ink, 0, 4.56, 0, 7.8, 1.38, 0.55, 0.1);
  plate(barber, "CUKUR YOS", 0, 4.56, 0.31, 7, 1.1, "#17394d");
  for (let k = 0; k < 13; k++)
    drum(barber, [ivory, cherry, ivory, "#2874cc"][k % 4], 2.81, 1.24 + 0.174 * k, 0.52, 0.27, 0.18);
  for (const h of [1.1, 3.5]) orb(barber, steel, 2.81, h, 0.52, 0.33);
  const mirror = group(town);
  box(mirror, gold, 0, 2, 0, 2.92, 3.84, 0.21, 0.1);
  box(mirror, ink, 0, 2, 0.11, 2.7, 3.65, 0.04);
  const glass = new Reflector(new T.PlaneGeometry(2.54, 3.47), {
    color: 0xccedff,
    textureWidth: 512,
    textureHeight: 768,
    clipBias: 0.001,
  });
  add(mirror, glass, 0, 2, 0.16);
  for (const s of [-1, 1]) {
    box(mirror, ink, 1.18 * s, 0.23, 0, 0.14, 0.16, 1.45);
    for (const z of [-0.52, 0.52]) drum(mirror, ink, 1.18 * s, 0.135, z, 0.135, 0.17).rotation.z = Math.PI / 2;
  }
  for (const side of [-1, 1]) {
    box(mirror, steel, -1.58, 1.62, 0.72 * side, 0.28, 0.21, 0.12, 0.05);
    drum(mirror, ink, -1.74, 1.65, 0.72 * side, 0.075, 0.82);
  }
  const market = group(town, 14, 0, -2.65);
  for (let j = 0; j < 17; j++) {
    box(market, timber, j * 0.52 - 4.16, 0.55, 0, 0.46, 1.12, 0.16, 0.06);
    box(market, j % 2 ? ivory : "#009985", j * 0.53 - 4.24, 4.1, -0.4, 0.535, 0.22, 3.3, 0.05).rotation.x = 0.17;
  }
  for (const s of [-1, 1]) drum(market, timber, s * 4, 2, 0, 0.12, 4);
  plate(market, "PASAR BEBEK", 0, 3.58, 0.38, 5.6, 0.84, "#af3b28");
  const ducks = Array.from({ length: 13 }, (_, i) =>
    duck(town, 14 + ((i % 7) - 3) * 1.12 + (i < 7 ? 0 : 0.55), i < 7 ? 1.71 : -0.81, i),
  );
  const pond = group(town, 15.9, 0, 3);
  drum(pond, pavement, 0, 0.33, 0, 3.07, 0.66);
  drum(pond, mat("#19797f", 0.2, 0.18), 0, 0.68, 0, 2.87, 0.04);
  ring(pond, timber, 0, 0.73, 0, 2.99, 0.14).rotation.x = 1.57;
  const fish = Array.from({ length: 7 }, (_, i) => {
    const pivot = group(pond),
      f = group(pivot, 0.68 + i * 0.28, 0.7, 0);
    orb(f, "#27414c", 0, 0, 0, 0.18).scale.set(1, 0.75, 2.55);
    for (let s of [-1, 1]) {
      orb(f, ivory, s * 0.103, 0.08, 0.23, 0.044);
      box(f, ink, s * 0.15, 0, 0.4, 0.018, 0.025, 0.47).rotation.y = s * 0.64;
    }
    return pivot;
  });
  const room = group(root),
    dig = group(root),
    lava = group(root),
    space = group(root);
  const lamps: T.PointLight[] = [];
  for (const g of [room, dig]) {
    box(g, timber, 0, -0.15, 2, 18, 0.3, 28);
    box(g, wall, 0, 3, -3.3, 18, 8, 0.3);
    for (const s of [-1, 1]) box(g, wall, s * 7.2, 3, 3, 0.3, 8, 22);
    for (let i = 0; i < 5; i++) {
      const z = -2.6 + i * 3.6;
      box(g, timber, 0, 5.35, z, 14.2, 0.31, 0.4);
      for (const s of [-1, 1]) box(g, timber, 6.74 * s, 2.6, z, 0.36, 5.4, 0.43);
      box(g, light, 0, 5.16, z, 2.3, 0.1, 0.23, 0.04);
    }
    box(g, dark, 0, 5.76, 4, 16, 0.35, 22);
    lamps.push(add(g, new T.PointLight("#ffcb85", 39, 12), 0, 4.7, 1));
  }
  const couch = group(room, 1, 0, 0),
    leather = city.solid("fabric", "#18727c");
  box(couch, leather, 0, 0.46, 0, 4.84, 0.65, 2.18, 0.18);
  box(couch, leather, 0, 1.3, -0.84, 4.8, 1.95, 0.54, 0.2);
  for (let i = -1; i <= 1; i++) {
    box(couch, "#38a9a1", 1.32 * i, 0.8, 0.15, 1.31, 0.29, 1.71, 0.13);
    box(couch, "#299693", 1.32 * i, 1.53, -0.49, 1.31, 1.31, 0.35, 0.18);
  }
  for (const s of [-1, 1]) box(couch, leather, s * 2.19, 0.91, 0, 0.5, 1.18, 2.19, 0.2);
  box(room, ivory, 4.85, 1.89, -0.76, 2.03, 3.77, 1.93, 0.17);
  for (let k = 0; k < 2; k++) {
    box(room, "#d95548", 4.85, 1.18 + k * 1.86, 0.23, 1.97, k ? 1.3 : 2.29, 0.17, 0.08).position.y = k ? 3.06 : 1.18;
    box(room, steel, 4.16, 1.86 + k * 0.94, 0.39, 0.14, 0.62, 0.18, 0.055);
  }
  const game = group(room, -4.4, 0, -1.2);
  box(game, "#56349b", 0, 2, 0, 2.37, 4, 1.6, 0.12);
  box(game, ink, 0, 2.6, 0.79, 2.16, 1.89, 0.3, 0.12);
  plate(game, "KOIN", 0, 3.69, 0.85, 1.93, 0.5, "#cb3163");
  box(game, mint, 0, 1.62, 1, 2.51, 0.26, 1, 0.1);
  drum(game, steel, -0.64, 1.94, 1.18, 0.056, 0.42);
  orb(game, cherry, -0.64, 2.18, 1.18, 0.15);
  for (let i = 0; i < 3; i++) drum(game, gold, 0.18 + 0.29 * i, 1.79, 1.23, 0.105, 0.09);
  for (let k = 0; k < 18; k++)
    box(
      game,
      k % 2 ? light : neon("#56efff"),
      ((k % 6) - 2.5) * 0.285,
      2.72 + Math.floor(k / 6) * 0.245,
      0.97,
      0.22,
      0.15,
      0.07,
    );
  const puck = orb(game, light, 0, 2.3, 1, 0.105);
  const soil = Array.from({ length: 31 }, (_, i) =>
    mesh(
      dig,
      timber,
      new T.DodecahedronGeometry(0.19 + (i % 4) * 0.09),
      2.4 * Math.sin(i * 9),
      0.14,
      -1.6 + Math.cos(i * 7),
    ),
  );
  for (let i = 0; i < 5; i++) box(dig, steel, 0, 1.65 + i * 0.71, -3.06, 2.83, 0.1, 0.32);
  const rocks = city.solid("concrete", "#472c3b");
  drum(lava, neon("#ff4915", 1.14), 0, -0.48, 0, 18, 0.35);
  drum(lava, rocks, 0, -0.31, 0, 3.32, 0.61, 2.75);
  for (let i = 0; i < 63; i++) {
    const a = (i * tau) / 63;
    mesh(lava, rocks, new T.DodecahedronGeometry(2 + (i % 4)), Math.sin(a) * 14, i % 5, Math.cos(a) * 14);
    ring(lava, neon("#ff9b2b", 1.36), 0, -0.26, 0, 3 + i * 0.154, 0.02).rotation.x = 1.57;
  }
  add(lava, new T.PointLight("#ff5d18", 57, 16), -2, 1, 3);
  const ash = Array.from({ length: 75 }, (_, i) =>
    mesh(
      lava,
      light,
      new T.TetrahedronGeometry(0.04 + 0.08 * (i % 4)),
      Math.sin(i * 17) * (4 + (i % 8)),
      0,
      Math.cos(i * 17) * (4 + (i % 8)),
    ),
  );
  const planet = group(space, -5, 4, -20);
  orb(planet, "#187ac2", 0, 0, 0, 8);
  for (let k = 0; k < 44; k++) {
    const a = k * 2.4,
      b = Math.acos(1 - (2 * (k + 0.5)) / 44);
    mesh(
      planet,
      k % 3 ? "#5fc092" : ivory,
      new T.IcosahedronGeometry(1 + (k % 3) * 0.53),
      6.8 * Math.sin(a) * Math.sin(b),
      6.8 * Math.cos(b),
      6.8 * Math.cos(a) * Math.sin(b),
    );
  }
  const moon = group(space);
  orb(moon, city.solid("concrete", "#d9d3ca"), 0, -18, 0, 18);
  for (let i = 0; i < 39; i++) {
    let r = 2 + i * 0.29,
      a = i * 27;
    ring(
      moon,
      pavement,
      r * Math.sin(a),
      Math.sqrt(324 - r * r) - 18,
      r * Math.cos(a),
      0.38 + (i % 5) * 0.14,
      0.14,
    ).lookAt(0, -18, 0);
  }
  const stars = [];
  for (let i = 1; i < 2400; i++) {
    let a = i * 2.4;
    stars.push(54 * Math.sin(a), 32 * Math.sin(i * 71), 54 * Math.cos(a));
  }
  space.add(
    new T.Points(
      new T.BufferGeometry().setAttribute("position", new T.Float32BufferAttribute(stars, 3)),
      new T.PointsMaterial({ color: 0xffeeee, size: 0.11 }),
    ),
  );
  return {
    screen,
    standby,
    glass,
    mirror,
    dispose: () => glass.dispose(),
    update(t: number, K: ReturnType<typeof stage>) {
      const { mode, at, e } = K;
      room.visible = K.room;
      dig.visible = mode === "dig";
      lava.visible = mode === "lava";
      space.visible = mode === "orbit";
      moon.visible = at(173, 176);
      planet.rotation.y = t * 0.12;
      market.visible = mode !== "pond";
      pond.visible = mode === "pond";
      numbers.forEach(
        (q, j) =>
          (q.visible =
            j ===
            (t < W[41]
              ? 0
              : t < W[52]
                ? 1
                : t < W[119]
                  ? 0
                  : t < W[123]
                    ? 2
                    : t < W[176]
                      ? 3
                      : t < W[203]
                        ? 4
                        : t < W[321]
                          ? 5
                          : 6)),
      );
      mirror.visible = mode === "barber" || at(263, 272);
      mirror.position.set(mode === "barber" ? -14 : -4.5 + 3.3 * e(265, 268), 0, mode === "barber" ? -3.66 : 1.12);
      mirror.rotation.y = mode === "barber" ? 0.24 : -0.08;
      ducks.forEach((d, j) => {
        d.visible = mode !== "pond";
        d.rotation.y = 0.6 * Math.sin(j + t * 2);
        d.position.y = 0.1 * Math.max(0, Math.sin(j + t * 5));
      });
      fish.forEach((q, j) => (q.rotation.y = t * (1.2 - 0.1 * j) + j * 7));
      puck.position.x = 0.82 * Math.sin(t * 5);
      puck.position.y = 2.29 + 0.22 * Math.cos(t * 8);
      ash.forEach((m, j) => (m.position.y = (t * (2 + (j % 4)) + j * 11) % 13));
      soil.forEach((m, j) => (m.position.y = 0.14 + Math.abs(Math.sin(t * 4 + j)) * (j % 5 ? 0.12 : 1.1)));
    },
  };
}
