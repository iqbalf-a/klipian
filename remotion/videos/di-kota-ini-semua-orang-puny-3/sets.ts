import * as T from "three";
import { townAround, tree } from "../../src/blocky/kit.ts";
import {
  type O,
  group,
  disc,
  ball,
  box,
  sign,
  shape,
  tube,
  pi,
  sin,
  v,
  navy,
  red,
  yellow,
  blue,
  mint,
  white,
  pink,
  wood,
  grape,
  cream,
  sky,
  orange,
  ink,
  sides,
  rod,
  batch,
} from "./props.ts";
export function city(root: O) {
  const town = group(root),
    a = group(town);
  town.add(
    townAround({
      set: [-16, -14, 16, 14],
      clear: [[-14, 13, 14, 36]],
      margin: 3,
      reach: 47,
      rise: 0.46,
      seed: 29,
    }).g,
  );
  box(a, "#ffc88d", 0, -0.12, 0, 36, 0.23, 34);
  for (let i = -9; i <= 9; i++)
    for (const s of sides) {
      box(a, "#edaa79", i * 2, -0.004, 0, 0.033, 0.005, 22);
      box(a, "#edaa79", 0, -0.005, s * i * 2, 36, 0.005, 0.032);
    }
  box(a, "#78849b", 0, 0, -7, 36, 0.012, 5);
  for (let i = -8; i <= 8; i++)
    box(a, white, i * 2, 0.01, -7, 1.2, 0.008, 0.08);
  for (let i = -3; i <= 3; i++) {
    const x = i * 5.2,
      h = 6 + Math.cos(i * 5) * 1.6,
      c = [orange, blue, pink, mint, red, grape, yellow][i + 3];
    box(a, cream, x, h / 2, -13, 5.07, h, 5);
    box(a, c, x, h, -13, 5.2, 0.45, 5.4);
    for (let j = -1; j <= 1; j++) {
      box(a, navy, x + j * 1.4, 1.31, -10.46, 1.3, 2.62, 0.18);
      box(a, sky, x + j * 1.4, 1.72, -10.34, 1.1, 1.52, 0.09);
      for (let k = 4.6; k < h - 0.66; k += 1.68) {
        box(a, white, x + j * 1.42, k, -10.4, 1.21, 1.48, 0.23);
        box(a, blue, x + j * 1.42, k, -10.25, 1, 1.27, 0.12);
        box(a, sky, x + j * 1.42, k + 0.25, -10.17, 0.86, 0.56, 0.1);
      }
    }
    for (let k = -4; k <= 4; k++)
      box(
        a,
        k % 2 ? white : c,
        x + k * 0.56,
        2.86,
        -9.88,
        0.56,
        0.25,
        1.46,
      ).rotation.x = 0.22;
    sign(
      a,
      ["APOTEK", "ROTI", "SOTO", "TOKO KUE", "ES BUAH", "KOPI", "MIE"][i + 3],
      x,
      3.53,
      -10.28,
      4.5,
      0.85,
      c,
    );
  }
  for (const x of [-12, -7.6, 8.8, 13])
    tree(a, [x, 0, -4.22], 1.24, Math.abs(Math.round(x)));
  for (const x of [-9, 9]) {
    box(a, navy, x, 3.6, -3, 0.13, 7.2, 0.13);
    for (let k = 0; k < 2; k++)
      box(a, k ? white : red, x + 0.94, 6.83 - 0.55 * k, -3, 1.9, 0.55, 0.09);
  }
  for (let j = -12; j <= 12; j++) {
    const x = j * 0.72,
      y = 5.7 + 0.012 * x * x;
    box(a, j % 2 ? red : white, x, y, -3.2, 0.65, 0.56, 0.06).rotation.z =
      x * 0.024;
  }
  for (let j = 0; j < 14; j++)
    for (let k = -2; k <= 2; k++)
      ball(
        a,
        white,
        26 * sin(j * 1.64) + k * 1.6,
        13 + sin(j * 2.3) * 4 + Math.cos(k),
        -22 - (j % 4) * 6,
        1.9,
      );
  batch(a);
  return town;
}
export function rooms(p: O) {
  const a = group(p);
  box(a, "#212955", 0, 5.2, -5.84, 45, 32, 0.42);
  for (const y of [0, -5.8]) {
    for (const x of sides)
      box(a, "#665584", x * 8.4, y + 2.82, -1.2, 0.2, 5.7, 8.4);
    for (let j = -7; j <= 7; j++)
      box(a, "#844425", 0, y + 0.002, j * 0.59, 16.76, 0.006, 0.018);
    box(a, "#163859", 0, y + 5.66, -5.16, 16.88, 0.36, 0.33);

    box(a, wood, 0, y - 0.105, -2, 17, 0.21, 13);
    for (let j = -6; j <= 6; j++)
      box(a, "#eb955c", j * 1.26, y - 0.034, -2, 1.23, 0.07, 12.99);
    box(a, y ? "#da7986" : "#3775a8", 0, y + 2.84, -5.5, 17, 5.73, 0.25);
    box(a, cream, 0, y + 0.19, -5.3, 17, 0.38, 0.15);
    box(a, navy, -2.41, y + 3.2, -5.31, 4.6, 3.68, 0.12);
    disc(a, cream, -2.8, y + 4.12, -5.17, 0.52, 0.06);
    for (let k = 0; k < 15; k++)
      ball(
        a,
        white,
        -2.4 + 2 * sin(k * 5),
        y + 3.16 + 1.54 * sin(13 * k),
        -5.16,
        0.038,
      );
    for (const x of [-4.6, -2.42, -0.21])
      box(a, white, x, y + 3.2, -5.11, 0.12, 3.55, 0.1);
    for (const j of sides) {
      box(a, grape, -2.42 + j * 2.11, y + 3.18, -4.97, 0.77, 3.85, 0.25);
      box(a, yellow, -2.42 + j * 2.11, y + 2.78, -4.8, 0.8, 0.17, 0.12);
    }
    box(a, wood, 4.84, y + 0.64, -3.56, 3, 1.28, 1.42);
    box(a, cream, 4.84, y + 1.35, -3.56, 3.16, 0.14, 1.46);
    for (let j = 0; j < 5; j++)
      box(
        a,
        [red, mint, grape, yellow, pink][j],
        4 + j * 0.24,
        y + 1.8,
        -3.22,
        0.21,
        0.78,
        0.54,
      );
    box(a, navy, 5.75, y + 1.96, -3.17, 0.15, 1.08, 0.15);
    shape(
      a,
      new T.CylinderGeometry(0.37, 0.68, 0.74, 12),
      yellow,
      5.75,
      y + 2.63,
      -3.17,
      1,
      1,
      1,
    );
    const b = group(a, -4.17, y, -0.74);
    box(b, wood, 0, 0.42, 0, 3.46, 0.84, 5.39);
    box(b, cream, 0, 1, 0, 3.39, 0.33, 5.25);
    box(b, mint, 0, 1.18, 0.64, 3.46, 0.23, 3.98);
    box(b, white, 0, 1.34, -1.94, 2.58, 0.41, 1.03);
    for (let j = 0; j < 5; j++)
      box(b, sky, 0, 1.302, j * 0.61 - 0.42, 3.44, 0.01, 0.23);
    sign(
      a,
      y ? "MIMPI INDAH" : "LOMPAT TALI",
      1.94,
      y + 3.8,
      -5.12,
      3.45,
      0.75,
      y ? grape : red,
    );
    if (!y) sign(a, "17 AGUSTUS", 1.94, 2.95, -5.12, 3.45, 0.95, white, red);
  }
  batch(a);
  return a;
}
export function tower(p: O) {
  const a = group(p);
  for (const j of sides)
    for (const k of sides) {
      box(a, navy, j * 1.45, 4, k * 1.45, 0.23, 8, 0.23);
      for (let y = 0; y <= 4; y += 4)
        rod(
          a,
          blue,
          v(j * 1.45, y, k * 1.45),
          v(-j * 1.45, y + 4, k * 1.45),
          0.12,
        );
    }
  shape(a, tube, orange, 0, 9.45, 0, 2, 3.2, 2);
  for (const y of [8, 10.72, 11.1])
    shape(a, tube, navy, 0, y, 0, 2.12, 0.2, 2.12);
  sign(a, "AIR", 0, 9.43, 2, 2.4, 1.08, white, blue);
  return a;
}
export function cart(p: O, food: string, c: string) {
  const a = group(p);
  box(a, c, 0, 1, 0, 3.12, 1.1, 1.58);
  for (const x of [-1.04, 1.04])
    for (const z of [-0.73, 0.73]) {
      disc(a, ink, x, 0.52, z, 0.52, 0.18);
      disc(a, cream, x, 0.52, z, 0.35, 0.19);
      disc(a, navy, x, 0.52, z, 0.14, 0.21);
    }
  sign(a, food, 0, 1.18, 0.814, 2.85, 0.65, c);
  box(a, white, 0, 1.59, 0, 3.3, 0.1, 1.68);
  for (let j = -3; j <= 3; j++)
    for (let k = -1; k <= 1; k++)
      ball(a, c === red ? yellow : wood, 0.39 * j, 1.78, 0.45 * k, 0.2);
  return a;
}
export function broom(p: O) {
  const a = group(p);
  box(a, wood, 0, 0.66, 0, 0.11, 3.16, 0.11);
  ball(a, yellow, 0, 2.24, 0, 0.105);
  for (let k = -3; k <= 3; k++)
    box(
      a,
      k % 2 ? yellow : orange,
      k * 0.093,
      -1.06,
      0,
      0.1,
      0.65,
      0.2,
    ).rotation.z = k * 0.067;
  box(a, red, 0, -0.77, 0, 0.64, 0.18, 0.22);
  return a;
}
export function shorts(p: O) {
  const a = group(p);
  box(a, red, 0, 0.27, 0, 1.38, 0.62, 0.18);
  box(a, white, 0, 0.59, 0, 1.38, 0.14, 0.19);
  for (const k of sides) {
    box(a, red, 0.36 * k, -0.25, 0, 0.66, 0.62, 0.18);
    for (let j = 0; j < 5; j++)
      disc(
        a,
        white,
        k * (j % 2 ? 0.53 : 0.23),
        -0.4 + j * 0.2,
        0.097,
        0.076,
        0.024,
      );
  }
  return a;
}
export function umbrella(p: O) {
  const a = group(p);
  box(a, navy, 0, 0.69, 0, 0.1, 2.82, 0.1);
  for (let j = 0; j < 12; j++) {
    const ang = (j * pi) / 6;
    const wedge = new T.CylinderGeometry(
      0.08,
      2.14,
      0.92,
      3,
      1,
      true,
      ang,
      pi / 6,
    );
    const m = new T.MeshLambertMaterial({
      color: j % 2 ? cream : red,
      side: T.DoubleSide,
    });
    shape(a, wedge, m, 0, 1.82, 0, 1, 1, 1);
    rod(
      a,
      navy,
      v(0, 2.23, 0),
      v(2.14 * sin(ang), 1.34, 2.14 * Math.cos(ang)),
      0.04,
    );
  }
  ball(a, yellow, 0, 2.34, 0, 0.17);
  return a;
}
