import * as T from "three";
import {
  group,
  pi,
  sin,
  cos,
  cream,
  gold,
  steel,
  blue,
  red,
  ink,
  ease,
  type Kit,
} from "./art.ts";
import { cap } from "./props.ts";
export function district(g: T.Group, k: Kit) {
  const { box, tube, ring, city, bake, sign, egg } = k;
  const ground = group(g),
    lines = group(ground),
    road = city.solid("concrete", "#696773"),
    walk = city.solid("concrete", "#c5b8aa");
  box(ground, road, 0, -0.135, 0, 76, 0.23, 200, 0, 6);
  for (let i = -16; i <= 16; i++)
    box(lines, cream, 7, 0, i * 5, 0.138, 0.012, 2.6);
  for (let s of [-1, 1]) {
    box(lines, walk, 14 * s, 0.018, 0, 4, 0.18, 185, 0, 4);
    for (let i = -26; i <= 26; i++)
      box(
        lines,
        i % 2 ? ink : cream,
        11.89 * s,
        0.072,
        i * 3,
        0.32,
        0.29,
        2.95,
      );
    for (let i = -5; i <= 5; i++) {
      if (i !== 0)
        ground.add(
          city.building(
            [s * 20, 0.11, i * 10],
            (-s * pi) / 2,
            144 + i + 10 * s,
            { w: 9.7, d: 8, floors: 2 + ((i + 5) % 3), shop: true },
          ),
        );
      if (i % 2 === 0)
        ground.add(city.tree([14.5 * s, 0.11, i * 10 + 4], 0.79, i + 19));
    }
  }
  bake(lines);
  const station = group(ground),
    brick = city.solid("brick", "#d28467");
  box(station, brick, 0, 3.6, -14, 26, 7.4, 5, 0, 4);
  box(station, blue, 0, 7.35, -14, 27, 0.52, 6.5, 0.13);
  for (let i = -3; i <= 3; i++) {
    box(station, cream, i * 3.6, 2.45, -11.39, 3.16, 4.9, 0.39);
    box(station, ink, i * 3.6, 2.25, -11.12, 2.9, 4.53, 0.11);
    for (let s of [-1, 1])
      box(
        station,
        "#528796",
        i * 3.6 + s * 0.71,
        2.31,
        -11.03,
        1.27,
        3.69,
        0.08,
      );
  }
  box(station, red, 0, 5.03, -10.39, 26, 0.24, 3.65);
  sign(station, "STASIUN", 0, 6.24, -11.36, 9, 1.5, blue, cream);
  for (let i = -5; i <= 5; i++)
    box(station, i % 2 ? cream : gold, i * 2.34, 4.77, -8.67, 2.34, 0.41, 0.24);
  bake(station);
  const shop = group(g),
    tyre = group(shop);
  box(
    tyre,
    city.solid("plaster", "#ffcb61"),
    1.89,
    3.4,
    -6.22,
    11,
    6.8,
    4,
    0.08,
    4,
  );
  box(tyre, blue, 1.89, 2.3, -4, 9.84, 4.62, 0.44);
  for (let i = 0; i < 21; i++)
    box(tyre, "#296880", 1.89, 0.25 + i * 0.21, -3.71, 9.74, 0.074, 0.17);
  box(tyre, ink, 1.89, 5.69, -4.01, 10.9, 1.69, 0.62, 0.12);
  sign(tyre, "BAN ROJAK", 1.89, 5.69, -3.66, 6.9, 1.45, ink, gold);
  for (let i = 0; i < 5; i++) {
    let x = 4.54 + (i % 2) * 1.54;
    ring(
      tyre,
      "#222431",
      x,
      0.78 + 1.45 * Math.floor(i / 2),
      -3.15,
      0.53,
      0.218,
    );
    ring(tyre, steel, x, 0.78 + 1.45 * Math.floor(i / 2), -3.15, 0.317, 0.039);
  }
  for (let j = 0; j < 4; j++)
    tube(tyre, ink, -2.14, 0.244 + j * 0.47, -2, 0.822, 0.452);
  box(tyre, red, 1.9, 4.69, -3.21, 11, 0.24, 2.38);
  bake(tyre);
  const food = group(g),
    awning = group(food);
  box(awning, city.solid("wood", "#b97941"), 0, 1.3, -3, 5.73, 2.6, 0.28, 0, 2);
  for (let i = -6; i <= 6; i++)
    box(
      awning,
      i % 2 ? red : cream,
      i * 0.5,
      4.61,
      -0.35,
      0.5,
      0.18,
      5.8,
    ).rotation.x = 0.11;
  for (let s of [-1, 1])
    box(awning, blue, 2.78 * s, 2.24, -2.53, 0.19, 4.55, 0.2);
  sign(awning, "AYAM GEPREK", 0, 3.83, -2.4, 5.36, 0.89, red, cream);
  for (let i = -2; i <= 2; i++)
    sign(
      awning,
      i % 2 ? "PEDAS" : "NASI",
      i,
      2.17,
      -2.8,
      0.91,
      0.36,
      blue,
      cream,
    );
  bake(awning);
  const signal = group(g, -2, 0, -4);
  tube(signal, ink, 0, 3, 0, 0.125, 6.55);
  for (let i = -1; i <= 1; i++) {
    tube(signal, cream, i * 0.95, 6, 0, 0.212, 0.97, "z", 0.53);
    tube(signal, steel, i * 0.95, 6, 0.5, 0.42, 0.05, "z");
    tube(signal, ink, i * 0.95, 6, 0.55, 0.18, 0.17, "z");
  }
  sign(signal, "PERON 7", 0, 4.7, 0.19, 2.8, 0.78, blue);
  const beacon = tube(signal, k.lamp(red), 0, 6.98, 0, 0.29, 0.52);
  const tunnel = group(g, 0, 0, 15);
  for (let i = 0; i <= 18; i++) {
    let angle = ((i - 9) * pi) / 21;
    box(
      tunnel,
      brick,
      7.3 * sin(angle),
      1.48 + 7.3 * cos(angle),
      0,
      1.16,
      2.11,
      7,
      0,
      3,
    ).rotation.z = -angle;
  }
  for (let s of [-1, 1]) box(tunnel, brick, 12.38 * s, 3, 0, 11.7, 8, 7, 0, 3);
  tube(tunnel, "#0e0e21", 0, 1.14, 1.75, 7.18, 1, "z");
  ring(tunnel, k.lamp("#50e5ff", 1.2), 0, 1.64, -3.59, 6.48, 0.112);
  sign(tunnel, "SATURNUS", 0, 8, -3.63, 6.55, 1.39, ink, gold, pi);
  bake(tunnel);
  const warehouse = group(g, 1, 0, 0);
  box(warehouse, brick, 0, 2.69, 0, 9, 5.35, 7, 0, 3);
  box(warehouse, steel, 0, 2.35, 3.54, 6.72, 4.55, 0.19);
  sign(warehouse, "GUDANG", 0, 4.8, 3.69, 5.1, 0.86, blue);
  for (let i = 0; i < 8; i++)
    box(warehouse, ink, i * 1.21 - 4.2, 5.45, 0, 0.18, 0.17, 7.44);
  const roof = Array.from({ length: 32 }, () => {
    let p = group(warehouse);
    box(p, "#86a5ad", 0, 0, 0, 0.339, 0.116, 7.72);
    box(p, "#506070", 0, 0.08, 0, 0.08, 0.12, 7.72);
    return p;
  });
  function curl(t: number) {
    let x = 4.83,
      y = 5.63;
    roof.forEach((p, j) => {
      let a = Math.min(12.68, Math.max(0, (j - 30 + t * 33) * 0.49));
      p.position.set(x, y + ease((t - 0.59) / 0.67) * 4.21, 0);
      p.rotation.z = -a;
      x -= 0.31 * cos(a);
      y += 0.31 * sin(a);
    });
  }
  const inset = group(g),
    plate = group(inset),
    board = group(inset);
  box(plate, blue, 0, 2, -0.71, 8, 8, 1);
  box(plate, steel, 0, 1.63, -0.1, 2.8, 2.46, 0.16, 0.16);
  ring(plate, ink, 0, 2.06, 0, 0.43, 0.112);
  tube(plate, "#18212c", 0, 2.06, 0.02, 0.365, 0.06, "z");
  for (let x of [-1.17, 1.17])
    for (let y of [0.6, 2.64]) tube(plate, cream, x, y, 0.04, 0.062, 0.06, "z");
  sign(plate, "REM HIASAN", 0, 1, 0.04, 1.47, 0.36, red);
  bake(plate);
  box(board, blue, 0, 2.1, -0.57, 8, 11, 0.67);
  box(board, gold, 0, 2, -0.154, 2.75, 4.41, 0.26, 0.14);
  [
    ["JADWAL", 3.69],
    ["ALUN-ALUN", 2.98],
    ["SATURNUS", 2.27],
    ["KEMBALI", 1.55],
    ["30 TAHUN", 0.82],
  ].forEach(([s, y], i) =>
    sign(
      board,
      String(s),
      0,
      +y,
      0,
      2.58,
      0.68,
      i == 2 ? red : ink,
      i == 2 ? cream : gold,
    ),
  );
  bake(board);
  const book = group(g);
  box(book, "#673829", 0, 2.33, -0.54, 8, 10, 0.32);
  box(book, "#984726", 0, 2.37, -0.33, 2.95, 4.16, 0.2, 0.09);
  box(book, cream, 0, 2.38, -0.18, 2.68, 3.89, 0.18, 0.038);
  for (let j = 0; j < 9; j++)
    ring(book, gold, -1.33, 0.77 + j * 0.396, 0, 0.129, 0.029);
  const pages = [
    "MASINIS",
    "07   •   DULU",
    "06   •   SAWAH",
    "05   •   KARET",
  ].map((s, i) => {
    const p = group(book);
    box(p, i ? "#8cb7c1" : red, 0, 2.44, 0, 2.32, 3.34, 0.128, 0.05);
    sign(p, s, 0, 1.03, 0.13, 2.18, 0.48, ink, gold);
    if (i === 0) {
      ring(p, gold, 0, 2.59, 0.1, 0.8, 0.079);
      sign(p, "ALBUM", 0, 2.6, 0.19, 1.81, 0.53, red, cream);
    }
    if (i === 2) {
      box(p, "#906c3c", 0, 2, 0.21, 0.14, 1.55, 0.13);
      box(p, red, 0, 2.02, 0.28, 0.75, 0.82, 0.38, 0.07);
      box(p, gold, 0, 2.28, 0.27, 1.86, 0.16, 0.13);
      box(p, "#dea965", 0, 2.93, 0.31, 0.97, 0.96, 0.58, 0.146);
      for (let s of [-1, 1]) {
        egg(p, ink, s * 0.202, 2.96, 0.62, 0.066);
        for (let i = 0; i < 5; i++)
          box(
            p,
            gold,
            s * 0.505,
            2.76 + i * 0.112,
            0.26,
            0.44,
            0.059,
            0.06,
          ).rotation.z = i * 0.12;
      }
      box(p, ink, 0, 2.68, 0.62, 0.374, 0.031, 0.011);
      const c = cap(p, k);
      c.scale.setScalar(0.573);
      c.position.set(0, 3.29, 0.32);
    }
    if (i === 3) {
      box(p, "#744022", -0.19, 1.99, 0.16, 0.13, 1.74, 0.13).rotation.z = -0.67;
      box(p, "#744022", -0.56, 2.06, 0.15, 0.127, 0.91, 0.12).rotation.z = 0.24;
      const glove = group(p, 0.09, 2.52, 0.37);
      box(glove, gold, 0, 0, 0, 0.88, 0.92, 0.36, 0.153);
      for (let j = 0; j < 4; j++)
        box(
          glove,
          gold,
          -0.32 + 0.212 * j,
          0.61,
          0,
          0.201,
          0.79 - 0.08 * Math.abs(1 - j),
          0.274,
          0.091,
        ).rotation.z = (1 - j) * 0.073;
      box(glove, gold, -0.54, 0.03, 0, 0.24, 0.74, 0.26, 0.11).rotation.z =
        0.58;
      box(glove, "#ed8310", 0, -0.49, 0, 0.89, 0.21, 0.45, 0.05);
    }
    return p;
  });
  return {
    ground,
    station,
    shop,
    food,
    signal,
    beacon,
    tunnel,
    warehouse,
    curl,
    inset,
    plate,
    board,
    book,
    pages,
  };
}
