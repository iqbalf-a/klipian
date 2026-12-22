import * as T from "three";
import {
  type O,
  group,
  shape,
  box,
  ball,
  disc,
  rod,
  v,
  pi,
  sin,
  cone,
  navy,
  white,
  cream,
  orange,
  red,
  blue,
  mint,
  pink,
  ink,
  sides,
  yellow,
} from "./props.ts";
import { star } from "./cast.ts";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export function screen(p: O, c: string) {
  const g = group(p);
  for (const [d, color, z] of [
    [1, "#4d2078", -0.2],
    [0.96, cream, -0.03],
    [0.918, c, 0.1],
  ] as const) {
    shape(
      g,
      new RoundedBoxGeometry(10 * d, 7 * d, 0.26, 3, 0.12),
      new T.MeshBasicMaterial({ color }),
      0,
      0,
      z,
      1,
      1,
      1,
    );
  }
  for (const k of sides) {
    for (let j = 0; j < 4; j++)
      ball(
        g,
        "#ffd7ee",
        k * (4.51 - j * 0.56),
        -3.16 + 0.13 * sin(j * 4),
        0.54,
        0.72 - j * 0.1,
      );
    star(g, k * 4.54, 3.14, 0.41, 0.48);
  }
  return g;
}
export function floatingViews(p: O) {
  const tiles = [
    screen(p, "#441181"),
    screen(p, "#dc488e"),
    screen(p, "#1875b6"),
  ];
  const night = tiles[0];
  for (let i = -4; i <= 4; i++) {
    const h = 1.11 + 0.45 * sin(i * 7);
    box(night, navy, i * 0.95, -2.54, 0.35, 0.87, h, 0.11);
    for (let j = -1; j <= 1; j++)
      box(night, yellow, i * 0.95 + j * 0.2, -2.47, 0.46, 0.11, 0.24, 0.05);
  }
  for (let j = 0; j < 3; j++)
    star(night, j * 3.55 - 3.55, 2.42 - 0.37 * j, 0.29, 0.23);
  const ice = tiles[1];
  shape(ice, cone, orange, 0, -1, 0.5, 1.31, 3, 1.31).rotation.z = pi;
  for (const k of sides) {
    ball(ice, k === 1 ? white : mint, k * 0.7, 0.69, 0.54, 1.04);
    disc(ice, ink, k * 0.43, 0.86, 1.69, 0.139, 0.04);
  }
  ball(ice, pink, 0, 1.57, 0.5, 1.12);
  ball(ice, red, 0, 2.68, 0.58, 0.34);
  const fish = group(tiles[2]);
  ball(fish, orange, 0.41, 0, 0.8, 1).scale.set(2.7, 1.45, 1);
  shape(fish, cone, yellow, -2.68, 0, 0.7, 1.42, 2.24, 1.18).rotation.z =
    -pi / 2;
  disc(fish, white, 1.63, 0.28, 1.62, 0.49, 0.15);
  disc(fish, ink, 1.72, 0.26, 1.72, 0.27, 0.06);
  return { tiles, fish };
}
export function paw(p: O) {
  const g = group(p);
  shape(
    g,
    new RoundedBoxGeometry(3.65, 1.94, 4.28, 3, 0.65),
    "#472069",
    0,
    1.01,
    0,
    1,
    1,
    1,
  );
  shape(
    g,
    new RoundedBoxGeometry(3.29, 5.6, 3.38, 3, 0.45),
    "#533495",
    0,
    4.08,
    -0.35,
    1,
    1,
    1,
  );
  for (let j = -1; j <= 1; j++) {
    ball(g, "#7b55be", j * 1.09, 0.84, 1.86, 0.77);
    shape(g, cone, cream, j * 1.09, 0.59, 2.47, 0.31, 0.79, 0.35).rotation.x =
      1.78;
  }
  for (let j = 0; j < 16; j++) {
    const a = (j * pi) / 8;
    shape(
      g,
      cone,
      j % 2 ? "#9672e8" : "#7449b6",
      1.58 * sin(a),
      2.32 + 0.13 * sin(j * 8),
      1.79 * Math.cos(a) - 0.22,
      0.52,
      1.77,
      0.51,
    ).rotation.z = pi + 0.28 * sin(a);
  }
  return g;
}
export function concert(p: O) {
  const g = group(p);
  box(g, navy, 0, 0, 0, 18, 0.24, 9);
  box(g, "#3e2062", 0, 3, -3.24, 19, 7, 0.23);
  for (let i = -10; i <= 10; i++) {
    box(
      g,
      i % 2 ? pink : blue,
      i * 0.71,
      1.53,
      -3,
      0.28,
      2.56 + sin(i * 4) * 2.14,
      0.16,
    );
    if (i % 2 === 0) star(g, i * 0.65, 4.56 + 0.54 * sin(i), -2.92, 0.42);
  }
  for (const k of sides) {
    box(g, ink, k * 3, 1.21, -1.2, 1.5, 2.45, 1.44);
    for (let j = 0; j < 2; j++)
      disc(g, "#716299", k * 3, 0.82 + 1.06 * j, -0.44, 0.5, 0.08);
  }
  const mic = group(g);
  rod(mic, navy, v(0, 0, 0), v(0, 0.64, 0), 0.1);
  ball(mic, ink, 0, 0.66, 0, 0.178);
  box(g, navy, 0, 0.1, 1.42, 3.4, 0.23, 0.48);
  return { g, mic };
}
export function roach(p: O) {
  const g = group(p);
  ball(g, "#6c2e20", 0, 0.16, 0, 0.3).scale.set(0.22, 0.15, 0.41);
  for (const j of sides) {
    rod(g, ink, v(j * 0.12, 0.22, 0.31), v(j * 0.32, 0.53, 0.64), 0.028);
    for (let i = -1; i <= 1; i++)
      rod(g, ink, v(0, 0.18, i * 0.21), v(j * 0.39, 0.018, i * 0.21), 0.045);
  }
  return g;
}
