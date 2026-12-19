import * as T from "three";
import {
  pi,
  sin,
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
  cream,
  sky,
  orange,
  ink,
  sides,
  fleet,
} from "./scenery.ts";
const slate = "#345070",
  glass = "#2680a3",
  tile = "#cf4533",
  peach = "#ffbc76",
  dark = "#216353";
const colors = [blue, orange, red, mint, yellow, pink];
function tree(p: O, x: number, z: number, h: number) {
  const a = group(p, x, 0, z);
  a.scale.setScalar(h);
  box(a, wood, 0, 1.7, 0, 0.46, 3.4, 0.46);
  for (const j of sides) {
    box(a, wood, 0.44 * j, 2.6, 0, 0.24, 1.9, 0.25).rotation.z = -j * 0.6;
    ball(a, leaf, j, 3.56, 0.24, 1.43);
    ball(a, "#6ac532", j * 0.69, 4.32, -0.25, 1.26);
  }
  ball(a, "#a4df3c", -0.17, 5, 0.1, 1.27);
}
function pot(p: O, x: number, y: number, z: number, k: number) {
  const a = group(p, x, y, z);
  a.scale.setScalar(k);
  shape(a, tube, tile, 0, 0.23, 0, 0.32, 0.46, 0.32);
  shape(a, tube, orange, 0, 0.46, 0, 0.36, 0.1, 0.36);
  for (let i = -2; i <= 2; i++)
    box(
      a,
      i % 2 ? lime : leaf,
      i * 0.14,
      0.78 - 0.06 * Math.abs(i),
      (i % 2) * 0.13,
      0.24,
      0.81,
      0.17,
    ).rotation.z = -i * 0.55;
}
function clock(p: O, x: number, y: number, z: number, r: number) {
  const a = group(p, x, y, z);
  a.scale.setScalar(r);
  disc(a, navy, 0, 0, 0, 1, 0.15);
  disc(a, cream, 0, 0, 0.1, 0.9, 0.08);
  for (let i = 0; i < 12; i++) {
    const t = (i * pi) / 6;
    box(
      a,
      wood,
      0.76 * sin(t),
      0.76 * Math.cos(t),
      0.16,
      0.05,
      0.14,
      0.05,
    ).rotation.z = -t;
  }
  box(a, navy, 0.26, 0.15, 0.18, 0.68, 0.09, 0.06).rotation.z = 0.52;
  box(a, navy, -0.15, 0.15, 0.2, 0.54, 0.1, 0.06).rotation.z = -0.8;
  disc(a, red, 0, 0, 0.25, 0.1, 0.06);
}
function shops(p: O) {
  const names = [
    "KOPI",
    "BUKU",
    "SOTO",
    "APOTEK",
    "ROTI",
    "BAKMI",
    "KOPI",
    "LAUNDRI",
    "BUAH",
  ];
  for (let i = 0; i < 9; i++) {
    const x = (i - 4) * 8.2,
      h = [11, 8, 13, 9, 7.8, 11, 8, 12, 8][i],
      a = group(p, x, 0, 0),
      trim = [tile, blue, red, dark, orange, red, wood, blue, leaf][i];
    box(
      a,
      [peach, sky, cream, "#80dfc3", "#ffcf8d", "#ffa08b"][i % 6],
      0,
      h / 2,
      -3,
      8,
      h,
      6,
    );
    for (const j of sides) {
      box(a, white, 3.74 * j, h / 2, 0.06, 0.36, h, 0.36);
      box(a, tile, 0, h + 0.64, -3 + j * 1.72, 8.33, 0.31, 3.88).rotation.x =
        j * 0.4;
    }
    box(a, wood, 0, h, -3, 8.4, 0.37, 7.1);
    box(a, orange, 0, h + 1.35, -3, 8.4, 0.22, 0.31);
    box(a, slate, 0, 1.85, 0.03, 7, 3.7, 0.22);
    for (let j = -2; j <= 2; j++) {
      box(a, j ? glass : navy, j * 1.34, 1.8, 0.16, 1.22, 3.38, 0.14);
      if (j) {
        box(a, sky, j * 1.34, 2.62, 0.24, 1.17, 0.99, 0.06);
        box(a, trim, j * 1.34, 0.45, 0.26, 1.27, 0.81, 0.08);
      }
    }
    box(a, white, 0, 4.4, 0.21, 7.81, 1.39, 0.42);
    sign(a, names[i], 0, 4.4, 0.47, 5.63, 1.16, trim);
    for (let j = -6; j <= 6; j++) {
      const color = j % 2 ? white : trim;
      box(a, color, j * 0.6, 3.61, 0.94, 0.6, 0.17, 1.93).rotation.x = 0.29;
      box(a, color, j * 0.6, 3.18, 1.82, 0.6, 0.41, 0.14);
    }
    for (let y = 6.48; y < h - 0.7; y += 3.1) {
      for (let j = -1; j <= 1; j++) {
        const xx = j * 2.29;
        box(a, white, xx, y, 0.12, 1.89, 2.32, 0.21);
        box(a, glass, xx, y, 0.24, 1.62, 2, 0.1);
        box(a, (i + j) % 3 ? sky : cream, xx, y + 0.37, 0.31, 1.59, 1.08, 0.06);
        box(a, white, xx, y, 0.36, 0.09, 2, 0.12);
        box(a, trim, xx, y - 1.15, 0.32, 2, 0.21, 0.72);
      }
      if (i % 2) {
        box(a, white, 0, y - 1.21, 0.78, 7.52, 0.25, 1.64);
        box(a, slate, 0, y - 0.18, 1.56, 7.5, 0.13, 0.13);
        for (let l = -7; l <= 7; l++)
          box(a, slate, l * 0.52, y - 0.74, 1.56, 0.07, 1.11, 0.07);
        pot(a, 2.78, y - 1.09, 0.84, 1.04);
      }
    }
  }
  // The same clock tower across the avenue, above the kitchen roofs and behind the terraces.
  const tower = group(p, 3, 0, -12);
  box(tower, tile, 0, 9, 0, 5, 18, 5);
  for (const j of sides) box(tower, white, j * 2.3, 9, 2.5, 0.43, 18, 0.3);
  for (const y of [12.4, 13, 18]) box(tower, cream, 0, y, 0, 5.83, 0.41, 5.83);
  clock(tower, 0, 15.46, 2.6, 2.05);
  shape(
    tower,
    new T.ConeGeometry(4.55, 5, 4),
    dark,
    0,
    20.54,
    0,
    1,
    1,
    1,
  ).rotation.y = pi / 4;
  ball(tower, yellow, 0, 23.26, 0, 0.52);
  for (let i = -6; i <= 6; i++) {
    const x = 7 * i,
      h = 13 + (((i + 7) * 17) % 15);
    box(p, i % 2 ? "#92c9e0" : "#b8d5ee", x, h / 2, -21, 6.5, h, 6);
    box(p, slate, x, h, -21, 4, 0.98, 4);
    for (let y = 7; y < h; y += 2) box(p, glass, x, y, -17.91, 5.73, 1, 0.22);
  }
}
function avenue(root: O) {
  const town = group(root),
    fixed = group(town);
  shops(fixed);
  box(fixed, slate, 0, -0.21, 6.4, 82, 0.38, 14);
  box(fixed, "#ced7dd", 0, 0.11, 2, 82, 0.24, 4);
  for (let i = -16; i <= 16; i++) {
    box(fixed, i % 2 ? white : navy, i * 2, 0.16, 4, 2, 0.32, 0.33);
    box(fixed, cream, i * 2, 0.014, 8, 1.08, 0.035, 0.13);
  }
  for (let i = 0; i < 10; i++)
    box(fixed, white, -4, 0.018, 4.6 + i * 0.72, 3.15, 0.04, 0.37);
  for (let i = -3; i <= 3; i++) {
    const x = i * 8.2 + 3.95;
    tree(fixed, x, 2.52, 1.02 + (i % 2) * 0.18);
    if (i % 2) {
      box(fixed, slate, x + 2, 3.58, 3.82, 0.17, 7, 0.17);
      box(fixed, slate, x + 2, 7, 4.9, 0.2, 0.21, 2.4);
      box(fixed, cream, x + 2, 6.94, 5.87, 0.71, 0.22, 1.46);
    }
  }
  batch(fixed);
  const cars = [mint, red, yellow, blue, white, orange].map((c, i) => {
    const a = group(town),
      v = group(a),
      bus = i % 3 === 0,
      w = bus ? 6 : 4.6;
    box(v, c, 0, 1.01, 0, w, 1.17, 2.26);
    box(v, navy, 0, 0.54, 0, w + 0.14, 0.23, 2.29);
    box(v, slate, 0, 2, 0, w - 1.5, 1.1, 2.08);
    box(v, white, 0, 2.62, 0, w - 1.32, 0.22, 2.23);
    for (const j of sides) {
      box(v, sky, (j * (w - 1.5)) / 4, 2, 1.04, (w - 1.85) / 2, 0.84, 0.07);
      box(
        v,
        cream,
        ((i % 2 ? 1 : -1) * w) / 2,
        1.1,
        j * 0.74,
        0.12,
        0.37,
        0.42,
      );
      disc(v, ink, j * (w / 2 - 0.87), 0.54, 1.06, 0.54, 0.37);
      disc(v, white, j * (w / 2 - 0.87), 0.54, 1.28, 0.25, 0.1);
    }
    box(v, cream, 0, 1.41, 1.14, w, 0.16, 0.08);
    batch(v);
    return a;
  });
  const walkers = colors.map((c, i) => {
    const a = group(town);
    box(a, c, 0, 1.17, 0, 0.7, 1, 0.8);
    box(a, peach, 0, 2, 0, 0.8, 0.8, 0.82);
    box(a, ink, -0.06, 2.36, 0, 0.95, 0.29, 0.94);
    const limbs = sides.map((j) => {
      const leg = group(a, 0, 0.84, j * 0.2),
        arm = group(a, 0, 1.57, j * 0.49);
      box(leg, navy, 0, -0.41, 0, 0.35, 0.82, 0.34);
      box(arm, c, 0, -0.35, 0, 0.31, 0.82, 0.31);
      box(arm, peach, 0, -0.8, 0, 0.28, 0.23, 0.3);
      return { leg, arm, j };
    });
    return (t: number) => {
      const speed = 1.32 + i * 0.07;
      a.position.set(((t * speed + i * 7) % 42) - 21, 0.24, 3.1);
      for (const { leg, arm, j } of limbs)
        leg.rotation.z = -(arm.rotation.z = 0.51 * j * sin(t * speed * 4 + i));
    };
  });
  const clouds = [-1, 0, 1].map((i) => {
    const a = group(town);
    for (let j = -2; j <= 2; j++)
      ball(a, white, j * 3, 0, 0, 5 - Math.abs(j)).scale.y =
        1.9 - Math.abs(j) * 0.51;
    a.position.set(0, 24 + i * 6, -28);
    return a;
  });
  return (t: number) => {
    town.position.z = t < 26 ? -17 : t < 52.72 ? -15 : -32;
    clouds.forEach((a, i) => (a.position.x = (i - 1) * 24 + sin(t * 0.09) * 7));
    cars.forEach((a, i) => {
      const j = i % 2 ? 1 : -1;
      a.position.set(
        j * (((t * (i % 2 ? 6 : 8) + 17 * Math.floor(i / 2) + 3) % 51) - 25),
        0,
        i % 2 ? 6 : 10,
      );
    });
    walkers.forEach((move) => move(t));
  };
}
function station(g: T.Group) {
  box(g, "#abb6bf", 0, -0.19, 6, 70, 0.36, 22);
  for (let j = -5; j <= 5; j++) {
    box(g, "#909dae", j * 4, 0, 6, 0.029, 0.02, 22);
    box(g, "#909dae", 0, 0.001, j * 2 + 6, 42, 0.02, 0.03);
  }
  for (const j of sides) {
    tree(g, j * 9, -3, 1.4);
    box(g, white, j * 8, 0.36, -3, 3, 0.72, 2);
    for (let i = -2; i <= 2; i++)
      ball(g, leaf, j * 8 + i * 0.53, 0.9, -2.5, 0.61);
    box(g, white, j * 3, 0.015, 2.6, 4, 0.025, 0.13);
    box(g, yellow, j * 5, 0.015, 0.35, 0.13, 0.025, 4.56);
  }
  box(g, red, 0, 6.46, -3.94, 12, 0.79, 3.6);
  box(g, yellow, 0, 6.12, -3.94, 12.05, 0.12, 3.65);
  box(g, white, 0, 5.94, -3.94, 12, 0.24, 3.6);
  sign(g, "POM BENSIN", 0, 6.52, -2.09, 5.5, 0.83, red);
  for (const j of sides) {
    const x = j * 3.48;
    box(g, slate, x, 0.17, -3.39, 4, 0.34, 2.6);
    box(g, white, x, 3, -4.05, 0.87, 6, 0.78);
    box(g, red, x, 1.11, -3.08, 1.94, 1.74, 1.02);
    box(g, white, x, 2.54, -3.08, 2.07, 1.64, 1.12);
    box(g, red, x, 3.38, -3.08, 2.11, 0.25, 1.19);
    sign(g, j === 1 ? "02" : "01", x, 4.57, -3.58, 1.16, 1, blue);
    sign(g, "10.000", x, 2.76, -2.49, 1.47, 0.49, navy, cream);
    for (let k = -2; k <= 2; k++)
      box(
        g,
        k === 2 ? mint : slate,
        x + k * 0.29,
        2.18,
        -2.47,
        0.19,
        0.19,
        0.12,
      );
    for (const k of sides) {
      shape(g, tube, yellow, x + 1.76 * k, 0.8, -2.37, 0.11, 1.35, 0.11);
      shape(g, tube, ink, x + 1.76 * k, 1.12, -2.37, 0.115, 0.16, 0.115);
    }
    put(
      g,
      new T.Mesh(new T.TorusGeometry(0.34, 0.055, 6, 16), mat(ink)),
      x + 1.19 * j,
      1.56,
      -2.72,
    ).scale.y = 2.85;
    box(g, dark, x + j * 1.09, 2.34, -2.46, 0.22, 0.71, 0.31).rotation.z =
      j * 0.39;
  }
  batch(g);
}
function kitchen(home: T.Group) {
  for (let i = -9; i <= 9; i++) {
    box(
      home,
      i % 2 ? "#ffc888" : "#ffda9e",
      i * 0.96,
      -0.11,
      0,
      0.949,
      0.21,
      27,
    );
    for (let j = -2; j <= 2; j++)
      box(
        home,
        wood,
        i * 0.96,
        -0.003,
        j * 5 + (i % 2) * 2,
        0.95,
        0.008,
        0.023,
      );
  }
  const wall = "#ffd992";
  box(home, wall, 0, 1.5, -3.4, 36, 3, 0.25);
  box(home, wall, 0, 8, -3.4, 36, 4, 0.25);
  box(home, wall, 0, 4.5, -3.4, 4, 3, 0.25);
  for (let i = -11; i <= 11; i++)
    for (let j = 0; j < 2; j++)
      box(home, "#9ce8cf", i * 0.55, 2.42 + j * 0.4, -3.25, 0.53, 0.38, 0.1);
  for (const j of sides) {
    box(home, wall, j * 11.83, 4.5, -3.4, 12.4, 3, 0.25);
    const a = group(home, j * 3.81, 4.5, -3.14);
    for (const k of sides) {
      box(a, white, 1.8 * k, 0, 0, 0.18, 3.19, 0.22);
      box(a, white, 0, k * 1.5, 0, 3.8, 0.17, 0.31);
      box(a, wood, 0, k * 1.61, 0.11, 4.16, 0.15, 0.42);
      for (let l = 0; l < 4; l++)
        box(
          a,
          l % 2 ? red : "#ff7763",
          k * (1.68 - l * 0.12),
          0.27,
          0.27 + (l % 2) * 0.08,
          0.14,
          2.73,
          0.13,
        ).rotation.z = k * l * 0.035;
      box(a, cream, k * 1.59, -0.31, 0.41, 0.51, 0.16, 0.15);
    }
    box(a, white, 0, 0, 0, 0.1, 3, 0.1);
    box(a, white, 0, 0.57, 0, 3.5, 0.1, 0.1);
    pot(home, j * 4.66, 2.25, -2.25, 1.11);
  }
  clock(home, 0, 4.87, -3.01, 0.83);
  box(home, wood, 0, 3.34, -2.94, 3.38, 0.13, 0.7);
  for (let i = -2; i <= 2; i++) {
    shape(
      home,
      tube,
      i % 2 ? cream : white,
      i * 0.57,
      3.62,
      -2.89,
      0.21,
      0.44,
      0.21,
    );
    shape(home, tube, colors[i + 2], i * 0.57, 3.88, -2.89, 0.23, 0.1, 0.23);
  }
  box(home, wood, 0, 1.03, -2.42, 11, 2.06, 1.45);
  box(home, white, 0, 2.14, -2.4, 11.33, 0.2, 1.7);
  for (let i = -3; i <= 3; i++) {
    box(home, "#f79751", i * 1.5, 0.96, -1.64, 1.42, 1.8, 0.16);
    ball(home, yellow, i * 1.5, 1.45, -1.47, 0.11);
  }
  box(home, slate, -3.27, 2.29, -2.26, 1.92, 0.14, 1.17);
  shape(home, tube, red, -3.27, 2.68, -2.28, 0.55, 0.63, 0.55);
  shape(home, tube, white, -3.27, 3.02, -2.28, 0.59, 0.1, 0.59);
  for (const j of sides)
    box(home, navy, -3.27 + j * 0.61, 2.83, -2.28, 0.31, 0.12, 0.14);
  ball(home, ink, -3.27, 3.14, -2.28, 0.14);
  for (let i = 0; i < 4; i++)
    shape(
      home,
      tube,
      i % 2 ? white : blue,
      3.28,
      2.29 + i * 0.077,
      -2.26,
      0.6,
      0.08,
      0.6,
    );
  for (let i = 0; i < 5; i++)
    ball(
      home,
      i % 2 ? orange : red,
      3 + 0.17 * i,
      2.77 + (i % 2) * 0.14,
      -2.21 + (i % 2) * 0.25,
      0.22,
    );
  batch(home);
}
export function district(
  root: T.Group,
  gas: T.Group,
  home: T.Group,
  pitch: T.Group,
) {
  const traffic = avenue(root);
  station(gas);
  kitchen(home);
  const game = stadium(pitch);
  return (t: number) => {
    traffic(t);
    if (t >= 52.72) game(t);
  };
}
// Fans are instanced in two poses, exchanging places in a travelling cheer.
function fan(p: O, k: number, up: boolean) {
  const a = new T.Group(),
    skin = k % 2 ? "#b36a43" : "#ffd29a",
    shirt = [red, cream, blue, white, yellow, mint][k];
  box(a, navy, 0, 0.16, 0, 0.67, 0.32, 0.56);
  box(a, shirt, 0, 0.59, 0, 0.72, 0.72, 0.55);
  box(a, skin, 0, 1.21, 0, 0.62, 0.61, 0.58);
  box(a, k % 3 ? ink : tile, 0, 1.51, 0, 0.71, 0.21, 0.67);
  if (k % 3 === 0) box(a, tile, 0, 1.46, 0.31, 0.73, 0.08, 0.38);
  for (const j of sides) {
    box(a, ink, j * 0.14, 1.24, 0.3, 0.064, 0.096, 0.035);
    box(a, shirt, j * 0.45, up ? 0.99 : 0.63, 0, 0.2, 0.61, 0.24).rotation.z =
      (up ? -1 : 1) * j * 0.38;
    box(a, skin, j * 0.56, up ? 1.39 : 0.39, 0.06, 0.19, 0.29, 0.21);
  }
  if (up) box(a, ink, 0, 1.07, 0.3, 0.16, 0.12, 0.03);
  const crowd = fleet(p, a);
  crowd.mesh.material.color.set("#d4dcec");
  return crowd;
}
function stadium(pitch: T.Group) {
  const deck = group(pitch),
    field = group(pitch),
    court = group(pitch);
  box(field, leaf, 0, -0.21, 3, 100, 0.39, 82);
  for (let i = -9; i <= 9; i++) {
    box(field, i % 2 ? "#55c663" : "#64cf72", i * 4, 0, 7, 4, 0.018, 36);
  }
  for (const j of sides) {
    box(field, white, 7 * j, 0.026, 0, 0.13, 0.02, 10);
    box(field, white, 0, 0.024, j * 5, 14, 0.02, 0.11);
    box(field, white, 17 * j, 0.021, 7, 0.13, 0.02, 34);
    box(field, white, 0, 0.022, 7 + j * 17, 34, 0.02, 0.12);
  }
  put(
    field,
    new T.Mesh(new T.TorusGeometry(4, 0.07, 5, 56), mat(white)),
    0,
    0.04,
    0,
  ).rotation.x = pi / 2;
  box(field, tile, 0, 0.012, -11.3, 60, 0.015, 2.25);
  batch(field);
  // Perimeter concourse behind the vendor.
  box(court, "#dbc39c", 0, -0.15, 0, 65, 0.3, 32);
  for (let i = -10; i <= 10; i++) {
    box(court, "#b8a588", i * 2, 0.002, 0, 0.034, 0.01, 20);
    box(court, "#b8a588", 0, 0.002, i * 2, 41, 0.01, 0.034);
  }
  for (const j of sides) {
    tree(court, j * 6, -6, 1.34);
    box(court, white, j * 6, 0.41, -6, 3, 0.82, 2);
    for (let i = -2; i <= 2; i++)
      ball(court, leaf, j * 6 + i * 0.51, 0.91, -5.53, 0.64);
    box(court, wood, j * 3.6, 0.84, -4.63, 3.7, 0.18, 1);
    box(court, wood, j * 3.6, 1.56, -5.07, 3.7, 0.66, 0.15);
    for (const k of sides)
      box(court, slate, j * 3.6 + k * 1.41, 0.87, -4.91, 0.18, 1.74, 0.41);
  }
  for (let k = -12; k <= 12; k++) {
    box(court, white, k * 1.22, 0.42, -7.8, 1.22, 0.84, 0.8);
    ball(court, k % 3 ? dark : leaf, k * 1.22, 0.94, -7.8, 0.87);
  }
  box(court, slate, 0, 0.01, -9, 59, 0.014, 4.6);
  batch(court);
  const fans = colors.map((_, i) => [
    fan(pitch, i, false),
    fan(pitch, i, true),
  ]);
  const flags: T.Group[] = [];
  for (let row = 0; row < 5; row++) {
    const y = 1.09 + row * 1.01,
      z = -13.5 - row * 1.45;
    box(deck, slate, 0, y - 0.74, z, 60, 1.46, 1.49);
    for (let i = -2; i <= 2; i++) {
      box(deck, white, i * 11.5, y + 0.11, z, 1.36, 0.22, 1.45);
      box(deck, yellow, i * 11.5, y + 0.27, z - 0.35, 1.36, 0.21, 0.71);
      box(
        deck,
        i % 2 ? blue : red,
        i * 11.5 + 5.75,
        y + 0.22,
        z - 0.44,
        10,
        0.44,
        0.43,
      );
    }
  }
  for (let i = -5; i <= 5; i++) {
    const x = i * 5.75;
    box(deck, navy, x, 0.72, -12.32, 5.76, 1.44, 0.46);
    box(deck, cream, x, 1.46, -12.3, 5.75, 0.11, 0.53);
    if (i % 2)
      sign(deck, "BLOK TOWN", x, 0.76, -12.02, 5.57, 1.04, i % 3 ? blue : red);
    else
      for (let k = -4; k <= 4; k++)
        box(
          deck,
          k % 2 ? mint : yellow,
          x + k * 0.56,
          0.71,
          -12.04,
          0.32,
          1.06,
          0.09,
        ).rotation.z = -0.41;
    if (i === -1) continue;
    box(deck, white, x, 6.46, -20, 0.12, 4.1, 0.12);
    const flag = group(pitch, x, 8.43, -20);
    flags.push(flag);
    for (const j of sides)
      box(
        flag,
        j === 1 ? red : white,
        0.93,
        j * 0.29 - 0.58,
        0,
        1.86,
        0.58,
        0.09,
      );
  }
  for (const j of sides) {
    const x = 10.12 * j;
    for (const k of sides)
      box(deck, slate, x + k * 0.55, 7.22, -19, 0.19, 14.44, 0.2);
    for (let r = 0; r < 7; r++)
      box(deck, white, x, r * 1.13 + 5.9, -19, 1.62, 0.11, 0.13).rotation.z =
        r % 2 ? 0.78 : -0.78;
    box(deck, navy, x, 14.54, -19, 4.6, 2.74, 0.35);
    for (let l = -2; l <= 2; l++)
      for (let k = -1; k <= 1; k++)
        box(
          deck,
          cream,
          x + l * 0.86,
          14.54 + k * 0.86,
          -18.74,
          0.74,
          0.74,
          0.18,
        );
    for (let i = 0; i < 4; i++)
      box(deck, white, j * (12 + i * 5.7), 5.6, -20.4, 0.26, 11.2, 0.3);
    box(deck, blue, j * 21, 10, -17, 19, 0.4, 8).rotation.x = 0.22;
    box(deck, white, j * 21, 9.21, -13, 19, 0.58, 0.3);
  }
  box(deck, navy, -4.5, 8.98, -20.4, 6.44, 3.26, 0.42);
  sign(deck, "0   -   0", -4.5, 8.78, -20.12, 4.96, 2.16, navy, yellow);
  for (const j of sides)
    box(
      deck,
      j === 1 ? blue : red,
      -4.5 + j * 2.86,
      8.91,
      -20.14,
      0.36,
      2.78,
      0.12,
    );
  batch(deck);
  return (t: number) => {
    court.visible = t >= 87.56 && t < 108.42;
    field.visible = !court.visible;
    for (const pair of fans) for (const f of pair) f.mesh.count = 0;
    for (let r = 0; r < 5; r++)
      for (let i = -24; i <= 24; i++) {
        if (i % 10 === 0) continue;
        const x = i * 1.15,
          k = (i * 7 + 180 + r * 5 + i * i) % 6;
        const wave = sin(t * (3.7 + k * 0.17) - i * 0.38 + r * 0.61);
        const cheer = wave > (t >= 69 && t < 81 ? 0.01 : 0.62);
        fans[k][Number(cheer)].add(
          x,
          1.13 + r * 1.01 + (cheer ? 0.19 * wave : 0),
          -13.5 - r * 1.45,
          0.93 + 0.04 * (k % 3),
          -0.013 * x,
        );
      }
    flags.forEach((f, i) => {
      f.rotation.y = 0.28 + 0.36 * sin(4 * t - i * 0.51);
      f.rotation.z = 0.077 * sin(t * 5 - i);
    });
  };
}
