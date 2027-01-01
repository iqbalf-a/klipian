import * as T from "three";
import { createCity } from "../../src/blocky/city.ts";
import { createCityLife } from "../../src/blocky/cityLife.ts";
import { studUv, createOutdoor } from "../../src/blocky/outdoor.tsx";
import { batch, hash, pi, v, type Kit, type V } from "./forms.ts";

export function port(
  root: T.Group,
  f: Kit,
  day: ReturnType<typeof createOutdoor>,
) {
  const { group, box, bar, oval, drum, ring, color, board } = f;
  const city = createCity(),
    life = createCityLife(city, {
      area: [-135, 135, -156, -20],
      origin: [0, -36],
      seed: 72,
      people: 34,
    });
  root.add(life.root);
  const set = group(root),
    wood = city.solid("planks", "#ca8850"),
    timber = city.solid("wood", "#7c4930"),
    gold = color("#ffb121", 0.32),
    teal = "#12737c",
    cream = "#ffefd4";
  function floor(p: V, s: V, mat: T.Material, uv = 3) {
    const m = box(set, p, s, mat, 0);
    m.geometry = new T.BoxGeometry(...s);
    m.scale.setScalar(1);
    studUv(m.geometry, uv);
    return m;
  }
  floor([0, -1.23, -100], [440, 2, 169], city.solid("concrete", "#747e87"));
  floor([0, -0.26, -15], [250, 0.5, 10], city.solid("concrete", "#f4d89e"));
  floor([0, -0.18, -22], [250, 0.35, 5], city.solid("concrete", "#42465a"));
  for (let i = -20; i <= 20; i++) {
    box(set, [i * 4, 0.01, -22], [2, 0.025, 0.13], "#fffbd0", 0);
    box(set, [i * 4, 0.055, -10.1], [3.92, 0.16, 0.36], cream);
  }
  for (let i = -4; i <= 4; i++)
    if (i !== 0) {
      root.add(
        city.building([i * 11, 0, -31], 0, 14 + i, {
          w: 10,
          d: 9,
          floors: 2 + (Math.abs(i) % 3),
          shop: true,
        }),
      );
    }
  for (let i = -2; i <= 2; i++) {
    const x = i * 21 + 10;
    for (const k of [-1, 1]) {
      const trunk = group(set, [x + k * 4, 0, -12]);
      bar(trunk, v(), [k * 0.74, 5.7, 0], 0.26, timber);
      for (let j = 0; j < 10; j++) {
        const a = j * 2.4;
        const leaf = group(trunk, [k * 0.74, 5.7, 0]);
        leaf.rotation.y = a;
        oval(
          leaf,
          [1.22, 0, 0],
          [1.58, 0.18, 0.52],
          ["#408d39", "#69b941", "#a3cd42"][j % 3],
        ).rotation.z = j % 2 ? 0.32 : -0.28;
        oval(leaf, [0.42, -0.25, 0], [0.27, 0.36, 0.27], "#936330");
      }
    }
    for (let k = 0; k < 3; k++)
      box(set, [x + 1.45 * k, 0.57, -11.4], [1.3, 1.14, 1.2], timber);
  }
  // The low tackle shop leaves a view of the street between the palms.
  floor([0, 2.24, -17], [8.8, 4.5, 4], city.solid("brick", "#fcba6c"), 2);
  box(set, [0, 2, -14.95], [7.9, 3.5, 0.1], "#164556");
  for (const i of [-1, 1])
    for (let j = 0; j < 5; j++) {
      bar(
        set,
        [i * (1.45 + j * 0.45), 0.32, -14.45],
        [i * (1.78 + j * 0.45), 3.42, -14.45],
        0.055,
        j % 2 ? cream : gold,
      );
      ring(set, [i * (1.55 + j * 0.45), 1.12, -14.35], 0.17, 0.05, "#ee5541");
    }
  for (let j = 0; j < 18; j++)
    box(
      set,
      [j * 0.51 - 4.34, 4, -14.37],
      [0.52, 0.32, 1.66],
      j % 2 ? "#ff5531" : cream,
    ).rotation.x = 0.19;
  box(set, [0, 5.05, -15], [7.3, 1.54, 0.44], teal);
  board(set, [0, 5.05, -14.76], 6.3, 1.38, ["TOKO PANCING"], "#075366");
  for (let i = 0; i < 26; i++) {
    const z = 0.38 - i * 0.43;
    floor([0, -0.13, z], [4.9, 0.26, 0.418], wood, 1.1);
    for (const s of [-1, 1]) {
      drum(set, [2.14 * s, 0.012, z], 0.044, 0.022, "#504245");
      if (i % 6 === 2) {
        drum(set, [2.4 * s, -0.55, z], 0.19, 2.48, timber);
        drum(set, [2.4 * s, 0.69, z], 0.213, 0.09, cream);
        for (let j = 0; j < 4; j++)
          ring(
            set,
            [2.4 * s, 0.29 + j * 0.077, z],
            0.197,
            0.044,
            "#dbac6b",
          ).rotation.x = pi / 2;
      }
    }
  }
  for (let j = 0; j < 28; j++) {
    const q = group(set, [
      (j - 13.5) * 1.45,
      5.2 + Math.pow((j - 14) / 14, 2) * 2,
      -9,
    ]);
    box(q, [0, 0, 0], [1.46, 0.04, 0.04], timber, 0);
    box(
      q,
      [0, -0.39, 0],
      [0.56, 0.75, 0.045],
      ["#ffb600", "#fc4441", "#18a1b2", cream][j % 4],
    ).rotation.z = 0.11;
  }
  // Striped harbour beacon
  const tower = group(set, [15, 0, -12.5]);
  for (let j = 0; j < 6; j++)
    drum(
      tower,
      [0, 1 + j * 2, 0],
      2.18 - j * 0.16,
      2,
      j % 2 ? cream : "#e9402d",
      2.34 - j * 0.16,
    );
  drum(tower, [0, 12, 0], 1.98, 0.4, teal);
  drum(tower, [0, 13.2, 0], 1.12, 2, color("#ffd971", 0.1, 1.2));
  drum(tower, [0, 14.8, 0], 0.08, 1.5, "#ba301e", 1.84);
  for (let j = 0; j < 9; j++)
    bar(
      tower,
      [1.2 * Math.cos(j * 0.698), 12, 1.2 * Math.sin(j * 0.698)],
      [1.2 * Math.cos(j * 0.698), 14.2, 1.2 * Math.sin(j * 0.698)],
      0.08,
      teal,
    );
  batch(set);
  const water = day.water;
  water.color.set("#008eae");
  water.roughness = 0.22;
  water.envMapIntensity = 0.76;
  water.normalMap!.repeat.set(64, 64);
  const sea = box(root, [0, -0.7, 0], [660, 0.55, 660], water, 0);
  sea.castShadow = false;
  const foam = group(root);
  for (let i = 0; i < 520; i++) {
    const s = hash(i) * 0.88 + 0.08;
    box(
      foam,
      [(hash(i + 300) - 0.5) * 110, -0.41, hash(i + 905) * 50 - 9],
      [s, 0.016, 0.055],
      i % 5 ? "#56cede" : "#d1fff8",
      0,
    ).rotation.y = hash(i) * 0.26;
  }
  batch(foam);
  function trawler(i: number) {
    const g = group(root),
      h = group(g),
      hue = ["#e74d24", "#00a3a7", "#2b70cb", "#f4a41c"][i % 4];
    for (const [y, w, d, c] of [
      [0.03, 2.7, 7, "#183552"],
      [0.49, 3.06, 7.6, hue],
      [0.82, 3.23, 7.9, cream],
      [0.96, 3.32, 8, teal],
    ] as const)
      box(h, [0, y, 0], [w, 0.47, d], c, 0.21);
    box(h, [0, 1.47, -0.55], [2.51, 1.1, 3.6], cream);
    box(h, [0, 2.44, -0.62], [2.37, 1.02, 3.48], "#173450", 0.14);
    for (const k of [-1, 1]) {
      for (let j = -1; j <= 1; j++) {
        box(h, [k * 1.2, 2.43, j - 0.62], [0.15, 1, 0.1], cream);
        ring(h, [k * 1.63, 0.83, j * 2.35], 0.4, 0.146, "#182835").rotation.y =
          pi / 2;
      }
      box(h, [k * 0.47, 2.47, 1.125], [0.11, 1, 0.12], cream);
      bar(h, [k * 1.41, 1, 3.1], [k * 1.41, 1.76, 3.1], 0.055, cream);
      bar(h, [k * 1.41, 1.76, 3.1], [k * 1.41, 1.76, 1.46], 0.055, cream);
    }
    box(h, [0, 3, -0.62], [2.86, 0.2, 3.98], hue);
    drum(h, [0, 4.3, -1], 0.08, 2.5, cream);
    box(h, [0.66, 5.21, -1], [1.35, 0.63, 0.06], hue);
    ring(h, [0, 1.58, 1.32], 0.425, 0.121, "#f24c18");
    function hitch(side: number) {
      const fitting = group(g, [0, 1.01, side * 4.12]);
      box(fitting, [0, 0, -side * 0.13], [0.42, 0.32, 0.12], "#304561", 0.05);
      ring(fitting, v(), 0.136, 0.042, cream).rotation.y = pi / 2;
      return fitting;
    }
    const bow = hitch(1), stern = hitch(-1);
    batch(h);
    const wake = group(g);
    for (let j = 0; j < 23; j++)
      for (const k of [-1, 1])
        oval(
          wake,
          [k * (1.35 + j * 0.086), 0.05, -j * 0.31 + 1],
          [0.17 + hash(j) * 0.38, 0.08 + hash(j) * 0.25, 0.53],
          j % 2 ? "#c9ffff" : "#74dedf",
        );
    batch(wake);
    return { g, wake, bow, stern };
  }
  const boats = Array.from({ length: 8 }, (_, i) => trawler(i));
  return {
    life,
    boats,
    foam,
    city,
    dispose() {
      life.dispose();
      city.dispose();
    },
  };
}
