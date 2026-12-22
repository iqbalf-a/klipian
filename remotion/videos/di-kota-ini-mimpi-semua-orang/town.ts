import * as T from "three";
import { townAround, tree, parasol } from "../../src/blocky/kit.ts";
import {
  type O,
  group,
  shape,
  box,
  ball,
  disc,
  sign,
  batch,
  pi,
  sin,
  navy,
  white,
  cream,
  yellow,
  orange,
  red,
  blue,
  mint,
  wood,
  sky,
  ink,
  sides,
} from "./props.ts";
import { star } from "./cast.ts";
const bright = (color: string) => new T.MeshBasicMaterial({ color });
export function horizon(root: O) {
  const g = group(root);
  const skyGeo = new T.SphereGeometry(108, 32, 48);
  const colors = [];
  for (let i = 0; i < skyGeo.attributes.position.count; i++) {
    const y = skyGeo.attributes.position.getY(i) / 108;
    const col = new T.Color("#ffc985")
      .lerp(new T.Color("#fc8fa2"), T.MathUtils.smoothstep(y, -0.18, 0.03))
      .lerp(new T.Color("#9455ce"), T.MathUtils.smoothstep(y, 0.01, 0.23))
      .lerp(new T.Color("#25185e"), T.MathUtils.smoothstep(y, 0.15, 0.57));
    colors.push(col.r, col.g, col.b);
  }
  skyGeo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  shape(
    g,
    skyGeo,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.BackSide,
      fog: false,
    }),
    0,
    0,
    0,
    1,
    1,
    1,
  );
  const stars = group(g),
    glow = bright("#fff9ca");
  for (let i = 1; i <= 145; i++) {
    const x = sin(i * 131.67) * 62,
      y = 6 + 34 * Math.abs(sin(i * 3.76)),
      z = -48 + sin(i) * 4;
    box(stars, glow, x, y, z, 0.09, i % 7 ? 0.09 : 0.51, 0.09);
    if (i % 7 === 0) box(stars, glow, x, y, z, 0.42, 0.076, 0.07);
  }
  batch(stars);
  for (let i = 0; i < 7; i++)
    for (let j = -2; j < 3; j++)
      ball(
        g,
        i % 2 ? "#ffcbda" : "#ffad9a",
        i * 12 - 36 + j * 1.6,
        11 + sin(i * 21) * 3 + Math.cos(j),
        -31 - i * 0.7,
        2.13,
      );
  return g;
}
export function shop(p: O, x: number, z: number, i: number, angle = 0) {
  const g = group(p, x, 0, z);
  g.rotation.y = angle;
  const c = [mint, "#ea5458", "#3467b3", "#ff9953", "#984dc1", "#18adbf"][
      i % 6
    ],
    h = 5.7 + (i % 3) * 1.51;
  box(g, c, 0, h / 2, 0, 5.94, h, 5);
  for (const y of [h, 0.21]) box(g, cream, 0, y, 0, 6.05, 0.24, 5.24);
  const roof = shape(
    g,
    new T.CylinderGeometry(0.61, 1, 1, 4),
    i % 2 ? navy : "#b5394f",
    0,
    h + 0.59,
    0,
    4.5,
    1.12,
    3.97,
  );
  roof.rotation.y = pi / 4;
  for (let j = -1; j <= 1; j++) {
    box(g, navy, j * 1.78, 1.43, 2.5, 1.64, 2.62, 0.17);
    box(
      g,
      j === 0 ? "#603454" : "#ffae5f",
      j * 1.78,
      1.54,
      2.64,
      1.39,
      2.12,
      0.13,
    );
    box(g, cream, j * 1.78, 2.41, 2.73, 1.3, 0.27, 0.06);
    for (let k = 4.94; k < h - 0.33; k += 1.59) {
      box(g, cream, j * 1.77, k, 2.51, 1.39, 1.37, 0.17);
      box(
        g,
        (i + j) % 2 ? navy : "#ffde79",
        j * 1.77,
        k,
        2.61,
        1.2,
        1.16,
        0.09,
      );
      box(g, cream, j * 1.77, k, 2.69, 0.08, 1.18, 0.04);
    }
  }
  for (let j = -5; j <= 5; j++)
    box(
      g,
      j % 2 ? white : c,
      j * 0.54,
      2.86,
      3.1,
      0.545,
      0.26,
      1.33,
    ).rotation.x = 0.29;
  sign(
    g,
    [
      "SOTO",
      "ROTI",
      "KOPI",
      "TOKO TAS",
      "BUNGA",
      "SATE",
      "KUE",
      "BUAH",
      "PECEL",
    ][i % 9],
    0,
    3.72,
    2.64,
    4.7,
    0.99,
    navy,
    cream,
  );
  return g;
}
export function square(root: O) {
  const town = group(root),
    a = group(town);
  const bg = townAround({
    set: [-19, -19, 19, 18],
    clear: [[-24, 13, 24, 45]],
    margin: 2,
    rise: 0.48,
    reach: 51,
    seed: 191,
    grass: "#367e89",
  });
  town.add(bg.g);
  box(a, "#e8a07a", 0, -0.133, 0, 41, 0.261, 39);
  for (let i = -10; i <= 10; i++) {
    box(a, "#db896d", i * 2, -0.004, 0, 0.034, 0.006, 28);
    box(a, "#db896d", 0, -0.006, i * 2, 28, 0.009, 0.034);
  }
  box(a, "#494069", 0, 0.001, -9, 40, 0.018, 5.1);
  for (let j = -9; j <= 9; j++)
    box(a, cream, j * 2, 0.014, -9, 1.2, 0.01, 0.083);
  for (let j = -3; j <= 3; j++) {
    shop(a, j * 6, -16, j + 3);
    for (const k of sides)
      if (j >= -1 && j < 3 && j !== 0)
        shop(a, 16 * k, j * 6, j + 4 + (k > 0 ? 2 : 0), (-k * pi) / 2);
  }
  for (const j of sides) {
    tree(a, [j * 11.76, 0, -3.29], 1.1, 5);
    tree(a, [j * 12, 0, 9.8], 1.06, 8);
    for (const z of [-4.67, 9]) {
      box(a, navy, 0.5 * j * (z < 0 ? 14 : 23), 2.63, z, 0.14, 5.26, 0.14);
      ball(a, yellow, 0.5 * j * (z < 0 ? 14 : 23), 5.41, z, 0.46);
      box(a, navy, 0.5 * j * (z < 0 ? 14 : 23), 5.89, z, 1.04, 0.16, 1.04);
    }
  }
  for (let j = -12; j <= 12; j++) {
    const x = j * 1.21,
      y = 6.22 + x * x * 0.013;
    box(a, navy, x, y, -11.81, 1.23, 0.066, 0.054).rotation.z = x * 0.026;
    if (j % 2 === 0) {
      ball(a, j % 4 ? yellow : red, x, y - 0.44, -11.81, 0.36);
      box(a, yellow, x, y - 0.98, -11.81, 0.057, 0.38, 0.05);
    }
  }
  batch(a);
  return town;
}
export function market(root: O) {
  const g = group(root);
  for (const k of sides)
    for (const j of [-1, 0, 1]) {
      const x = k * (j === 0 ? 5.95 : 8.76),
        z = j * 4.6;
      const stall = group(g, x, 0, z);
      const m = group(stall);
      m.scale.setScalar(0.65);
      parasol(m, [0, 0, 0], k < 0 ? red : blue, cream);
      box(stall, wood, 0, 0.84, 1, 3.6, 1.68, 1.31);
      sign(
        stall,
        j === 0 && k < 0 ? "BUBUR" : j ? "KUE" : "BUAH",
        0,
        1,
        1.71,
        3.18,
        0.89,
        k < 0 ? red : blue,
      );
      for (let i = -3; i <= 3; i++) {
        if (j === 0 && k < 0) {
          shape(
            stall,
            new T.CylinderGeometry(0.235, 0.13, 0.27, 10),
            white,
            i * 0.46,
            1.8,
            1.03,
            1,
            1,
            1,
          );
          ball(stall, cream, i * 0.46, 1.91, 1.03, 0.2).scale.y = 0.09;
        } else
          for (let r = 0; r < 2; r++)
            ball(
              stall,
              (r + i) % 3 ? orange : mint,
              i * 0.44,
              1.89,
              0.76 + r * 0.45,
              0.23,
            );
      }
    }
  for (const j of sides) {
    box(g, navy, 1.92, 0.024, 2.22, 3.19, 0.052, 2.39);
    box(g, yellow, 1.92 + j * 1.41, 0.064, 2.22, 0.16, 0.05, 2.38);
  }
  batch(g);
  return g;
}
export function van(p: O, c: string) {
  const g = group(p);
  box(g, c, 0, 1.29, 0, 4.26, 1.69, 1.96);
  box(g, navy, 0, 1.96, 0, 4.22, 0.94, 1.99);
  box(g, cream, 0, 2.5, 0, 4.34, 0.16, 2.09);
  for (const k of sides) {
    box(g, sky, k * 2.13, 2, 0, 0.06, 0.68, 1.68);
    for (let i = -1; i <= 1; i++)
      box(g, sky, i * 1.32, 2, k * 1.01, 1.18, 0.66, 0.05);
    for (const j of sides) {
      disc(g, ink, j * 1.41, 0.43, k * 0.96, 0.43, 0.19);
      disc(g, cream, j * 1.41, 0.43, k * 0.96, 0.21, 0.22);
    }
  }
  sign(g, "ANGKOT", 0, 1.14, 1.007, 1.86, 0.52, white, navy);
  return g;
}
export function bedroom(p: O) {
  const a = group(p);
  box(a, "#9a5270", 0, -0.1, 0, 23, 0.2, 19);
  for (let i = -9; i <= 9; i++)
    box(a, "#c47070", i * 1.14, 0, 0, 1.102, 0.012, 15);
  box(a, "#494083", 0, 3.88, -4.26, 28, 8, 0.2);
  box(a, "#7666ad", 0, 0.29, -4, 28, 0.58, 0.21);
  box(a, navy, 3.59, 3.97, -4, 4.97, 4.59, 0.22);
  box(a, "#c45dab", 3.59, 3.97, -3.81, 4.51, 4.14, 0.14);
  for (let j = 0; j < 8; j++)
    box(
      a,
      navy,
      1.75 + j * 0.53,
      2.44,
      -3.65,
      0.5,
      0.92 + 0.69 * sin(j * 2),
      0.09,
    );
  disc(a, cream, 4.82, 4.97, -3.63, 0.55, 0.1);
  for (const j of sides) {
    box(a, "#f86473", 3.59 + j * 2.21, 3.95, -3.52, 0.89, 5, 0.33);
    box(a, yellow, 3.59 + j * 2.21, 3.47, -3.33, 0.98, 0.18, 0.14);
  }
  for (let j = 0; j < 6; j++)
    star(
      a,
      -5.8 + j,
      5.01 + 0.67 * sin(j * 1.28),
      -4,
      0.28,
      j % 2 ? cream : sky,
    );
  box(a, wood, -1.04, 0.6, 0, 3.46, 1.18, 5.32);
  box(a, cream, -1.04, 1.2, 0, 3.39, 0.34, 5.22);
  box(a, sky, -1.04, 1.42, 0.82, 3.41, 0.12, 3.68);
  box(a, navy, -1.04, 1.34, -2.74, 3.52, 2.54, 0.24);
  box(a, white, -1.04, 1.58, -1.71, 2.8, 0.45, 1.42);
  box(a, wood, -4.08, 0.84, -1.8, 2, 1.67, 1.43);
  for (const y of [0.52, 1.17]) {
    box(a, orange, -4.08, y, -1.04, 1.88, 0.55, 0.13);
    ball(a, cream, -4.08, y, -0.93, 0.083);
  }
  shape(
    a,
    new T.CylinderGeometry(0.34, 0.58, 0.66, 10),
    yellow,
    -4.08,
    2.97,
    -1.77,
    1,
    1,
    1,
  );
  box(a, cream, -4.08, 2.21, -1.77, 0.13, 1.19, 0.13);
  batch(a);
  return a;
}
