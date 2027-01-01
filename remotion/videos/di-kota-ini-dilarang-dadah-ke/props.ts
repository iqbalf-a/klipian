import * as T from "three";
import {
  group,
  pi,
  cos,
  sin,
  ink,
  blue,
  cream,
  gold,
  mint,
  red,
  steel,
  ease,
  type Kit,
} from "./art.ts";
import { W } from "./cast.ts";
export const ramp = (t: number, i: number, l = 0.4) => ease((t - W[i]) / l);
export function cap(parent: T.Object3D, k: Kit) {
  const a = group(parent, 0, 1.34, -0.06);
  k.tube(a, ink, 0, 0.16, 0, 0.931, 0.46, "y", 1.026);
  k.tube(a, blue, 0, 0.49, 0, 1.045, 0.22, "y", 0.96);
  k.tube(a, gold, 0, 0.12, 0, 0.999, 0.06);
  k.egg(a, ink, 0, -0.022, 0.74, 0.86, 0.065, 0.61);
  k.tube(a, gold, 0, 0.32, 1, 0.184, 0.09, "z");
  for (let s of [-1, 1])
    k.box(a, gold, s * 0.31, 0.31, 0.964, 0.34, 0.07, 0.08, 0.03).rotation.z =
      0.23 * s;
  k.bake(a);
  return a;
}
export function dancer(g: T.Group, k: Kit) {
  const { tube, box, egg, ring } = k;
  const base = group(g),
    fabric = k.city.solid("fabric", mint);
  const make = (p: T.Group, y: number, r: number, h: number) => {
    const part = group(p, 0, y);
    tube(part, fabric, 0, h / 2, 0, r, h + 0.04);
    ring(part, "#38a63a", 0, 0.09, 0, r, 0.018).rotation.x = pi / 2;
    return part;
  };
  const trunk = [make(base, 0, 0.65, 0.96)];
  for (let i = 1; i < 5; i++) trunk.push(make(trunk[i - 1], 0.93, 0.65, 0.96));
  const head = trunk[4],
    arms: T.Group[][] = [];
  for (let s of [-1, 1]) {
    egg(head, "#fffcef", s * 0.249, 0.514, 0.57, 0.211, 0.246, 0.105);
    egg(head, ink, s * 0.222, 0.494, 0.672, 0.077, 0.13, 0.043);
    const arm = [make(trunk[3], 0.59, 0.216, 0.66)];
    arm[0].position.x = s * 0.53;
    for (let i = 1; i < 4; i++) arm.push(make(arm[i - 1], 0.615, 0.217, 0.65));
    for (let j = -1; j <= 1; j++)
      box(
        arm[3],
        cream,
        j * 0.13,
        0.76,
        0,
        0.092,
        0.36,
        0.085,
        0.032,
      ).rotation.z = -j * 0.27;
    arms.push(arm);
  }
  egg(head, ink, 0, 0.149, 0.65, 0.286, 0.133, 0.05);
  egg(head, "#fd545d", 0, 0.094, 0.687, 0.145, 0.055, 0.022);
  for (let i = -3; i <= 3; i++)
    box(head, gold, 0.157 * i, 1.148, 0, 0.124, 0.54, 0.17, 0.04).rotation.z =
      -0.13 * i;
  function wave(t: number, scale: number, collapse = 0, large = false) {
    base.scale.set(scale, scale * (1 - 0.974 * collapse), scale);
    for (let [i, p] of trunk.entries()) {
      p.rotation.z =
        (0.114 * sin(5 * t - i * 0.84) + 0.061 * cos(t * 3 - i)) *
        (large ? 0.55 : 1);
      p.rotation.x = 0.067 * cos(6 * t - i);
    }
    arms.forEach((a, j) =>
      a.forEach((p, i) => {
        let s = j ? 1 : -1;
        p.rotation.z =
          -s *
          (i === 0
            ? 1.13 + 0.33 * sin(5 * t + s)
            : -0.24 + 0.43 * cos(6 * t - i + s));
      }),
    );
    if (large) {
      let u = ramp(t, 281, 0.38);
      arms[1].forEach(
        (p, i) =>
          (p.rotation.z =
            i === 0 ? -1.18 + u * 0.69 : 0.16 + sin(pi * u) * 0.21),
      );
    }
  }
  return { base, wave };
}
export function blower(g: T.Group, k: Kit) {
  const a = group(g);
  k.tube(a, ink, 0, 0.32, 0, 0.79, 0.64);
  k.tube(a, red, 0, 0.59, 0, 0.84, 0.12);
  k.tube(a, steel, 0, 0.07, 0, 0.85, 0.14);
  for (let i = -5; i <= 5; i++)
    k.box(a, steel, i * 0.082, 0.34, 0.794, 0.033, 0.32, 0.06);
  for (let s of [-1, 1])
    k.box(a, gold, s * 0.66, 0.31, 0.6, 0.24, 0.23, 0.15, 0.03);
  k.bake(a);
  return a;
}
export function vehicle(g: T.Group, k: Kit, truck: boolean) {
  const { tube, box, lamp, bake } = k,
    a = group(g),
    body = group(a),
    tires: T.Group[] = [];
  const paint = truck ? "#e98817" : "#059781";
  box(body, ink, 0, 0.86, 0, 3.2, 0.59, 6.11, 0.14);
  box(
    body,
    paint,
    0,
    1.58,
    truck ? 1.9 : 0,
    3.33,
    1.1,
    truck ? 2.52 : 6.4,
    0.19,
  );
  box(
    body,
    ink,
    0,
    2.33,
    truck ? 1.87 : 0,
    3.08,
    1.49,
    truck ? 2.25 : 3.57,
    0.24,
  );
  box(
    body,
    "#4d8093",
    0,
    2.46,
    truck ? 1.87 : 0,
    3.14,
    1.09,
    truck ? 2.31 : 3.6,
    0.19,
  );
  box(
    body,
    paint,
    0,
    3.01,
    truck ? 1.87 : 0,
    3.3,
    0.29,
    truck ? 2.46 : 3.7,
    0.1,
  );
  if (truck) {
    box(body, "#245479", 0, 2.4, -1.19, 3.42, 2.69, 3.62, 0.12);
    for (let i = -4; i <= 4; i++)
      for (let s of [-1, 1])
        box(body, "#3782a0", s * 1.71, 2.4, -1.19 + i * 0.4, 0.07, 2.55, 0.095);
  }
  for (let s of [-1, 1]) {
    box(body, lamp(cream), s * 1.15, 1.57, 3.18, 0.68, 0.37, 0.13, 0.06);
    for (let z of [1.96, -1.97]) {
      let p = group(a, s * 1.47, 0.702, z);
      tires.push(p);
      tube(p, ink, 0, 0, 0, 0.705, 0.55, "x");
      tube(p, steel, s * 0.29, 0, 0, 0.439, 0.09, "x");
      tube(p, ink, s * 0.34, 0, 0, 0.21, 0.11, "x");
      for (let j = 0; j < 6; j++)
        tube(
          p,
          cream,
          s * 0.35,
          0.29 * sin((j * pi) / 3),
          0.29 * cos((j * pi) / 3),
          0.043,
          0.08,
          "x",
        );
      bake(p);
    }
  }
  box(body, steel, 0, 1.08, 3.17, 3.3, 0.24, 0.3, 0.05);
  for (let j = 0; j < 4; j++)
    box(body, ink, 0, 1.35 + j * 0.16, 3.2, 1.21, 0.08, 0.1);
  bake(body);
  return {
    a,
    drive: (x: number) => tires.forEach((o) => (o.rotation.x = x / 0.704)),
  };
}
export function meal(g: T.Group, k: Kit) {
  const { box, egg, tube, bake, city } = k;
  const table = group(g),
    dish = group(g, 0, 1.34, 1.16);
  box(
    table,
    city.solid("planks", "#bb7742"),
    0,
    1.24,
    1.46,
    4.9,
    0.16,
    1.65,
    0.05,
    2,
  );
  for (let s of [-1, 1]) {
    box(table, blue, s * 2, 0.59, 1.5, 0.17, 1.21, 1.45);
    box(table, red, s * 0.58, 0.44, 0, 0.11, 0.88, 0.68);
  }
  box(table, red, 0, 0.91, 0, 1.43, 0.16, 0.87, 0.06);
  tube(dish, cream, 0, 0, 0, 0.515, 0.095, "y", 0.637);
  tube(dish, "#3f913f", 0, 0.054, 0, 0.54, 0.016);
  egg(dish, cream, -0.21, 0.118, -0.04, 0.255, 0.24, 0.272);
  for (let i = 0; i < 43; i++) {
    let q = i * 2.4,
      r = 0.248 * Math.sqrt(i / 43);
    egg(
      dish,
      i % 3 ? "#d17a1b" : "#f5a92f",
      0.18 + r * cos(q),
      0.17 + 0.048 * sin(i * 9),
      r * sin(q),
      0.109,
      0.094,
      0.121,
    );
  }
  for (let i = 0; i < 25; i++) {
    let r = 0.188 * Math.sqrt(i / 25);
    egg(
      dish,
      i % 4 ? "#cb260e" : red,
      0.155 + cos(i * 4) * r,
      0.294 + 0.019 * cos(i * 2),
      sin(i * 4) * r,
      0.065,
      0.045,
      0.064,
    );
  }
  for (let i = 0; i < 3; i++)
    tube(dish, "#9dd44a", -0.1 + i * 0.15, 0.092, 0.34, 0.117, 0.058);
  for (let i = 0; i < 2; i++) {
    tube(table, i ? red : gold, 1.37 + i * 0.42, 1.73, 1.4, 0.177, 0.79);
    tube(table, ink, 1.37 + i * 0.42, 2.17, 1.4, 0.125, 0.12, "y", 0.03);
  }
  bake(table);
  bake(dish);
  const bug = group(g);
  egg(bug, "#193037", 0, 0, 0, 0.062, 0.061, 0.115);
  egg(bug, ink, 0, 0.018, 0.093, 0.069);
  let wings = [-1, 1].map((s) => {
    egg(bug, red, 0.041 * s, 0.03, 0.143, 0.033, 0.037, 0.027);
    return egg(bug, "#a0efff", s * 0.077, 0.054, -0.03, 0.055, 0.023, 0.115);
  });
  return (t: number) => {
    let u = ramp(t, t < 10 ? 10 : 90, 0.56);
    bug.visible = t < W[98];
    bug.position.set(
      0.155 + (1 - u) * sin(t * 7),
      1.73 + (1 - u) * 0.67,
      1.22 + 0.19 * (1 - u),
    );
    bug.rotation.y = t * 2;
    wings.forEach(
      (p, j) => (p.rotation.z = (j ? 1 : -1) * (0.45 + 0.42 * sin(71 * t))),
    );
  };
}
export function controls(g: T.Group, k: Kit) {
  const { box, tube, sign, ring, bake } = k;
  const body = group(g);
  box(body, blue, 0, 2.21, 1.42, 4.49, 1.29, 1.33, 0.09);
  box(body, ink, 0, 2.9, 1.42, 4.52, 0.19, 1.46, 0.08);
  for (let s of [-1, 1]) {
    let d = group(body, s * 1.65, 3.17, 1.2);
    d.rotation.x = -0.22;
    tube(d, steel, 0, 0, 0, 0.412, 0.22, "z");
    tube(d, cream, 0, 0, 0.13, 0.34, 0.04, "z");
    ring(d, gold, 0, 0, 0.16, 0.349, 0.025);
    for (let j = -3; j < 4; j++)
      box(
        d,
        ink,
        0.255 * sin(j * 0.61),
        0.255 * cos(j * 0.61),
        0.156,
        0.025,
        0.074,
        0.02,
      ).rotation.z = -j * 0.61;
    box(d, red, 0.075, 0.051, 0.17, 0.031, 0.271, 0.021).rotation.z = -0.89;
    for (let i = 0; i < 3; i++)
      tube(
        body,
        [red, gold, mint][i],
        s * (1.16 + 0.36 * i),
        3.04,
        1.85,
        0.115,
        0.157,
      );
    tube(body, steel, s * 0.73, 3.04, 0.95, 0.247, 0.18);
    tube(body, ink, s * 0.73, 3.14, 0.95, 0.17, 0.027);
  }
  sign(body, "REM", -0.73, 2.68, 2.1, 0.81, 0.29, red);
  sign(body, "LAJU", 0.73, 2.68, 2.1, 0.9, 0.29, blue);
  const slide = group(g, 0, 2.51, 2.09);
  box(slide, "#925337", 0, 0, -0.59, 1.94, 0.6, 1.2, 0.06);
  box(slide, gold, 0, 0, 0.05, 0.67, 0.085, 0.15, 0.03);
  box(slide, "#b93b23", 0, 0.32, -0.66, 1.31, 0.16, 0.88, 0.04);
  const tag = sign(slide, "ALBUM", 0, 0.413, -0.66, 1, 0.4, ink, gold);
  tag.rotation.x = -pi / 2;
  bake(body);
  const handles = [-1, 1].map((s) => {
    const p = group(g, s * 0.73, 3.09, 0.95);
    tube(p, steel, 0, 0.29, 0, 0.059, 0.63);
    tube(p, s < 0 ? red : gold, 0, 0.63, 0, 0.124, 0.49, "x");
    return p;
  });
  // The inside pull stands clear of the panel so the palm can wrap it.
  const grip = group(slide);
  for (const x of [-0.27, 0.27])
    tube(grip, gold, x, 0, 0.16, 0.045, 0.24, "z");
  tube(grip, gold, 0, 0, 0.26, 0.065, 0.66, "x");
  return { slide, handles, grip };
}
