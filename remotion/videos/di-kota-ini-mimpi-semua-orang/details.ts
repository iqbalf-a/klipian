import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { motorbike } from "../../src/blocky/kit.ts";
import { star } from "./cast.ts";
import {
  type O,
  group,
  box,
  disc,
  rod,
  v,
  ball,
  shape,
  cone,
  tube,
  sides,
  pi,
  sin,
  navy,
  white,
  ink,
  cream,
  yellow,
  orange,
  leaf,
  wood,
  blue,
  mint,
  red,
  sky,
} from "./props.ts";
const plush = new RoundedBoxGeometry(1, 1, 1, 3, 0.21);
export function duck(p: O) {
  const g = group(p);
  shape(g, plush, "#ffde29", 0, 0, 0, 1.74, 1.31, 0.65);
  for (const j of sides) {
    disc(g, ink, j * 0.31, 0.12, 0.34, 0.089, 0.034);
    disc(g, white, j * 0.31 - 0.019, 0.15, 0.365, 0.024, 0.014);
    disc(g, "#ff9095", j * 0.54, -0.05, 0.337, 0.089, 0.019);
    ball(g, yellow, j * 0.84, -0.08, 0.03, 0.17).scale.set(0.19, 0.31, 0.17);
    shape(g, plush, orange, j * 0.41, -0.63, 0, 0.37, 0.26, 0.4);
  }
  shape(g, plush, orange, 0, -0.096, 0.42, 0.57, 0.23, 0.32);
  for (let j = 0; j < 3; j++)
    ball(g, yellow, (j - 1) * 0.124, 0.67, 0.03, 0.11);
  return g;
}
export function sandal(p: O) {
  const g = group(p);
  shape(g, plush, "#057966", 0, 0.12, 0, 1.68, 0.26, 3.25);
  shape(g, plush, "#22de83", 0, 0.24, 0, 1.64, 0.14, 3.21);
  for (const j of sides) {
    rod(g, white, v(j * 0.74, 0.31, 0.02), v(0, 0.79, 1.09), 0.145);
    rod(g, white, v(0, 0.75, 1.09), v(0, 0.29, 1.09), 0.13);
  }
  ball(g, yellow, 0, 0.8, 1.1, 0.143);
  return g;
}
export function bird(p: O) {
  const g = group(p),
    bike = group(g),
    hen = group(g),
    legs = [];
  motorbike(bike, [0, 0, 0], 0, red, 0.76);
  disc(bike, yellow, 0, 1.76, 1.24, 0.25, 0.11);
  ball(hen, white, 0, 0.75, 0, 0.65);
  box(hen, white, 0, 1.43, 0.32, 0.99, 0.86, 0.92);
  box(hen, orange, 0, 1.34, 0.91, 0.48, 0.22, 0.42);
  const helmet = group(hen);
  ball(helmet, blue, 0, 1.85, 0.29, 0.68).scale.y = 0.42;
  box(helmet, navy, 0, 1.76, 0.69, 1.31, 0.1, 0.77);
  for (const j of sides) {
    disc(hen, ink, j * 0.26, 1.55, 0.786, 0.081, 0.04);
    ball(hen, cream, j * 0.51, 0.83, 0.02, 0.29);
    const leg = group(hen, j * 0.24, 0.42, 0);
    legs.push(leg);
    box(leg, orange, 0, -0.23, 0, 0.11, 0.42, 0.11);
    box(leg, orange, 0, -0.38, 0.1, 0.22, 0.11, 0.42);
  }
  for (let i = 0; i < 3; i++) ball(hen, red, 0, 1.9, 0.14 + i * 0.23, 0.16);
  return { g, bike, hen, helmet, legs };
}
export function durian(p: O) {
  const g = group(p);
  ball(g, "#7b9c24", 0, 0, 0, 1.87);
  for (let i = 0; i < 154; i++) {
    const y = 1 - (i + 0.5) / 77,
      a = i * 2.4,
      r = Math.sqrt(1 - y * y),
      d = v(r * sin(a), y, r * Math.cos(a));
    const spike = shape(
      g,
      cone,
      ["#9cbe24", "#e2d933", "#75b329"][i % 3],
      ...d.clone().multiplyScalar(1.89).toArray(),
      0.351,
      0.68,
      0.35,
    );
    spike.quaternion.setFromUnitVectors(v(0, 1, 0), d);
  }
  box(g, wood, 0.09, 2.17, 0, 0.39, 1.19, 0.39).rotation.z = -0.2;
  ball(g, leaf, 0.56, 2.5, 0, 0.33).scale.set(0.69, 0.24, 0.41);
  return g;
}
export function clock(p: O) {
  const g = group(p);
  box(g, "#b72a49", 0, 4.38, 0, 3.54, 8.76, 3.54);
  for (const j of sides) box(g, cream, 1.52 * j, 4.33, 1.8, 0.32, 8.6, 0.25);
  for (const y of [1, 6.2, 9.86]) box(g, white, 0, y, 0, 4.04, 0.29, 4.04);
  box(g, red, 0, 8.1, 0, 3.74, 3.41, 3.75);
  disc(g, navy, 0, 8.09, 1.98, 1.64, 0.23);
  disc(g, cream, 0, 8.09, 2.14, 1.46, 0.14);
  for (let i = 0; i < 12; i++)
    box(
      g,
      navy,
      1.24 * sin((i * pi) / 6),
      8.09 + 1.24 * Math.cos((i * pi) / 6),
      2.24,
      0.099,
      0.22,
      0.04,
    ).rotation.z = (-i * pi) / 6;
  box(g, ink, 0, 8.19, 2.28, 0.121, 1.87, 0.057);
  disc(g, red, 0, 8.09, 2.37, 0.16, 0.11);
  shape(
    g,
    new T.ConeGeometry(1, 1, 4),
    navy,
    0,
    11.54,
    0,
    3.21,
    3.26,
    3.21,
  ).rotation.y = pi / 4;
  star(g, 0, 13.26, 0, 0.66);
  return g;
}
export function cart(p: O) {
  const g = group(p);
  for (const j of sides) {
    disc(g, ink, 0.23, 0.64, j * 0.82, 0.64, 0.17);
    disc(g, cream, 0.23, 0.64, j * 0.82, 0.36, 0.19);
    box(g, wood, -0.51, 1.19, j * 0.58, 4.36, 0.16, 0.15);
  }
  box(g, wood, 0.47, 1.37, 0, 2.78, 0.74, 1.54);
  box(g, orange, 0.47, 1.56, 0, 2.82, 0.096, 1.58);
  box(g, navy, 0.47, 1.75, 0, 2.54, 0.041, 1.31);
  return g;
}
export function gadget(p: O) {
  const g = group(p);
  shape(g, plush, ink, 0, 0, 0, 0.65, 1.06, 0.124);
  box(g, sky, 0, 0, -0.069, 0.53, 0.9, 0.027);
  for (const j of sides)
    disc(g, blue, -0.16, 0.27 + j * 0.11, 0.08, 0.095, 0.052);
  return g;
}
export function brochure(p: O) {
  const g = group(p);
  box(g, cream, 0, 0, 0, 1.62, 1.28, 0.06);
  box(g, sky, 0, 0.06, 0.051, 1.48, 0.96, 0.03);
  box(g, red, 0, -0.1, 0.096, 1.22, 0.32, 0.06);
  box(g, red, 0, 0.16, 0.097, 0.78, 0.28, 0.07);
  for (const j of sides) {
    disc(g, ink, j * 0.41, -0.28, 0.143, 0.149, 0.06);
    box(g, white, j * 0.17, 0.16, 0.146, 0.27, 0.19, 0.041);
  }
  return g;
}
export function durianBasin(p: O) {
  const g = group(p);
  shape(
    g,
    new T.CylinderGeometry(0.73, 0.53, 0.52, 16),
    mint,
    0,
    0,
    0,
    1,
    1,
    1,
  );
  shape(g, tube, navy, 0, 0.267, 0, 0.66, 0.027, 0.66);
  return g;
}
