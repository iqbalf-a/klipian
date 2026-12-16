import * as T from "three";
import {
  person,
  face,
  walk,
  label,
  tree,
  seg,
  PS,
} from "../../src/blocky/kit.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import words from "./words.json";
const pi = Math.PI,
  sin = Math.sin,
  cl = (v: number) => Math.min(1, Math.max(0, v));
const navy = "#17234b",
  red = "#ef3048",
  yellow = "#ffca22",
  blue = "#1371ce",
  mint = "#00cc95",
  white = "#fff9e8",
  pink = "#ff549d",
  wood = "#b75a32";
type O = T.Object3D;
function put<A extends O>(parent: O, m: A, x = 0, y = 0, z = 0) {
  parent.add(m);
  m.position.set(x, y, z);
  return m;
}
const group = (p: O, x = 0, y = 0, z = 0) => put(p, new T.Group(), x, y, z);
const cube = new T.BoxGeometry(),
  sphere = new T.IcosahedronGeometry(1, 1),
  tube = new T.CylinderGeometry(1, 1, 1, 24);
const materials = new Map<string, T.Material>();
function mat(c: string) {
  if (!materials.has(c))
    materials.set(
      c,
      new T.MeshLambertMaterial({ color: c, flatShading: true }),
    );
  return materials.get(c)!;
}
function shape(
  p: O,
  geo: T.BufferGeometry,
  c: string | T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  const m = put(
    p,
    new T.Mesh(geo, typeof c === "string" ? mat(c) : c),
    x,
    y,
    z,
  );
  m.scale.set(w, h, d);
  return m;
}
const box = (
  p: O,
  c: string | T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) => shape(p, cube, c, x, y, z, w, h, d);
const ball = (p: O, c: string, x: number, y: number, z: number, r: number) =>
  shape(p, sphere, c, x, y, z, r, r, r);
function disc(
  p: O,
  c: string,
  x: number,
  y: number,
  z: number,
  r: number,
  d: number,
) {
  const m = shape(p, tube, c, x, y, z, r, d, r);
  m.rotation.x = pi / 2;
  return m;
}
function sign(
  p: O,
  s: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  bg = navy,
  fg = white,
) {
  return box(
    p,
    label(s, bg, fg, 512, Math.round((512 * h) / w)),
    x,
    y,
    z,
    w,
    h,
    0.06,
  );
}
// Batch the fixed scenery by material, leaving the performers and moving props independent.
function batch(g: T.Group) {
  g.updateMatrixWorld(true);
  const map = new Map<T.Material, T.BufferGeometry[]>();
  g.traverse((o) => {
    if (o instanceof T.Mesh) {
      const a = map.get(o.material) || [];
      a.push(o.geometry.clone().applyMatrix4(o.matrixWorld));
      map.set(o.material, a);
    }
  });
  g.clear();
  for (const [m, a] of map) {
    const geo = mergeGeometries(a.map((x) => (x.index ? x.toNonIndexed() : x)));
    if (geo) g.add(new T.Mesh(geo, m));
  }
}
export function world() {
  const root = new T.Group(),
    town = group(root);
  root.add(new T.HemisphereLight(TONE.hemiSky, "#ffdfc9", 1.85));
  put(root, new T.DirectionalLight("#fff3da", 2.05), 6, 10, 5);
  box(town, "#84bdd4", 0, -0.21, 0, 100, 0.4, 65);
  box(town, "#7a86a5", 0, -0.11, 0, 70, 0.22, 9);
  for (let i = -10; i <= 10; i++) {
    const x = i * 4.5,
      h = 5 + ((i * i + 17) % 5),
      c = [mint, "#ff9364", "#ffcc44", "#9975db", "#ff7595"][Math.abs(i) % 5];
    box(town, c, x, h / 2, -12, 4.42, h, 6);
    box(town, white, x, h, -12, 4.6, 0.3, 6.2);
    for (let j = 1; j < h - 1; j += 2)
      for (const u of [-1, 1]) {
        box(town, white, x + u, j + 0.6, -8.95, 1.35, 1.68, 0.2);
        box(town, blue, x + u, j + 0.6, -8.8, 1.12, 1.44, 0.15);
        box(town, "#78dfff", x + u, j + 0.89, -8.7, 0.92, 0.62, 0.08);
      }
    for (let j = 0; j < 8; j++)
      box(
        town,
        j % 2 ? white : red,
        x + (j - 3.5) * 0.56,
        2.4,
        -8.2,
        0.56,
        0.23,
        1.6,
      ).rotation.x = 0.28;
    if (i % 2) tree(town, [x, 0, -6], 0.9, Math.abs(i));
    box(town, white, x, 0.01, 2.5, 2.4, 0.02, 0.13);
    box(town, i % 2 ? white : red, x, 0.14, -4.5, 4.5, 0.28, 0.4);
    ball(town, white, x * 2, 11 + (i % 3), -21, 2).scale.x = 5;
  }
  for (let i = -25; i <= 25; i++) {
    let x = i * 0.85,
      y = 4.7 + 0.009 * x * x;
    shape(
      town,
      new T.ConeGeometry(0.47, 0.8, 3),
      [red, yellow, blue, mint][Math.abs(i) % 4],
      x,
      y,
      -5,
      0.95,
      1,
      0.25,
    ).rotation.z = pi;
    box(town, navy, x, y + 0.39, -5, 0.9, 0.042, 0.05).rotation.z = 0.018 * x;
  }
  batch(town);
  const school = group(root),
    food = group(root),
    field = group(root),
    parade = group(root);
  box(school, "#ffdda1", 0, 3, -2.8, 16, 7, 0.3);
  box(school, wood, 0, 3.4, -2.5, 8, 3.45, 0.2);
  box(school, "#126056", 0, 3.4, -2.35, 7.7, 3.2, 0.15);
  sign(school, "UJIAN MATEMATIKA", 0, 4.38, -2.2, 5, 0.77, "#126056");
  for (const x of [-2.8, 0, 2.8]) {
    box(school, wood, x, 1.24, 1, 2.5, 0.24, 1.3);
    for (const dx of [-1, 1])
      box(school, navy, x + dx, 0.6, 1, 0.12, 1.2, 0.14);
  }
  const paper = group(school, 0.82, 2.12, 1.28);
  box(paper, white, 0, 0, 0, 1.28, 1.53, 0.08);
  const grades = [3, 4].map((n) =>
    sign(paper, String(n), 0, 0.16, 0.06, 0.99, 1, white, red),
  );
  for (let i = 0; i < 3; i++)
    box(paper, navy, 0, -0.39 - 0.1 * i, 0.05, 0.88, 0.03, 0.02);
  box(food, mint, 0, 0.69, 0.9, 6, 1.38, 1.2);
  sign(food, "BAKSO GOFUR", 0, 0.82, 1.54, 3.7, 0.87, red);
  for (let i = -4; i <= 4; i++)
    box(food, i % 2 ? yellow : red, i * 0.75, 4.08, 0, 0.75, 0.22, 3);
  const bowl = group(food, 0, 1.4, 1);
  const shards = Array.from({ length: 8 }, (_, i) => {
    const q = group(bowl);
    q.rotation.y = (i * pi) / 4;
    shape(
      q,
      new T.CylinderGeometry(0.65, 0.35, 0.52, 5, 1, false, 0, pi / 4),
      white,
      0,
      0.26,
      0,
      1,
      1,
      1,
    );
    return q;
  });
  const soup = shape(bowl, tube, "#ec8c27", 0, 0.51, 0, 0.57, 0.04, 0.57);
  const bakso = Array.from({ length: 5 }, () =>
    ball(food, "#b98156", 0, 0, 0, 0.19),
  );
  box(field, "#39b452", 0, 0.015, 0, 25, 0.03, 15);
  for (const x of [-2.5, 2.5]) box(field, white, x, 1.95, -1, 0.19, 3.9, 0.19);
  box(field, white, 0, 3.9, -1, 5.2, 0.19, 0.19);
  for (let i = 0; i <= 12; i++) {
    box(field, white, i * 0.41 - 2.46, 2, -1.3, 0.023, 4, 0.023);
    box(field, white, 0, i * 0.32, -1.3, 5, 0.023, 0.023);
  }
  const football = ball(field, white, 0, 0, 0, 0.4);
  for (let i = 0; i < 6; i++) {
    const a = (i * pi) / 3;
    ball(football, navy, 0.91 * sin(a), 0.91 * Math.cos(a), 0, 0.3);
  }
  ball(football, navy, 0, 0, 0.91, 0.32);
  // The float and the swinging dial share a pivot just over the front axle.
  const float = group(parade, -1.1, 0, -1.9),
    dial = group(float, 0, 3.1, 0);
  box(float, blue, 0, 0.86, 0, 5, 1, 1.8);
  box(float, yellow, 0, 1.34, 0, 5.2, 0.22, 2);
  sign(float, "PAWAI KOTA", 0, 0.9, 0.94, 2.45, 0.6);
  for (const x of [-1.74, 1.74]) {
    disc(float, navy, x, 0.54, 0.96, 0.57, 0.38);
    disc(float, white, x, 0.54, 1.17, 0.29, 0.07);
  }
  box(parade, navy, 0.7, 0.03, -1, 1.3, 0.04, 2.25);
  box(dial, wood, 0, 1.6, 0, 0.52, 3.2, 0.54);
  for (const [r, c, z] of [
    [2.39, navy, 0],
    [2.25, yellow, 0.18],
    [2.07, white, 0.29],
  ] as const)
    disc(dial, c, 0, 3.56, z, r, 0.34);
  for (let i = 0; i < 12; i++) {
    let a = (i * pi) / 6;
    box(
      dial,
      i % 3 ? navy : red,
      1.8 * sin(a),
      3.56 + 1.8 * Math.cos(a),
      0.51,
      0.12,
      0.34,
      0.06,
    ).rotation.z = -a;
  }
  box(dial, navy, -0.44, 3.94, 0.57, 0.19, 1.34, 0.09).rotation.z = 0.86;
  const hand = group(dial, 0, 3.56, 0.68);
  box(hand, red, 0, 1.55, 0, 0.15, 3.2, 0.11);
  disc(dial, yellow, 0, 3.56, 0.76, 0.24, 0.16);
  const claws = [-1, 1].map((side) => {
    const q = group(float, side * 2, 1.3, 0.83);
    box(q, navy, 0, 1, 0, 0.38, 2, 0.32);
    box(q, yellow, 0, 2, 0, 0.55, 1, 0.48);
    box(q, yellow, -side * 0.36, 2.44, 0, 1.16, 0.3, 0.48);
    return q;
  });
  box(float, navy, 0, 2, 0, 0.55, 2.4, 0.5);
  const button = group(parade, 3.6, 2, 1.1);
  box(button, navy, 0, -0.76, 0, 1.55, 2.5, 0.5);
  disc(button, yellow, 0, 0, 0.35, 0.69, 0.3);
  const push = disc(button, red, 0, 0, 0.58, 0.55, 0.3);
  sign(button, "KUNCI", 0, -0.97, 0.3, 1.32, 0.46);
  const drum = group(parade, -0.85, 1, 1.65);
  shape(drum, tube, red, 0, 0, 0, 0.82, 1.22, 0.82);
  for (let i = 0; i < 12; i++)
    box(
      drum,
      yellow,
      0.82 * sin((i * pi) / 6),
      0,
      0.82 * Math.cos((i * pi) / 6),
      0.055,
      1.2,
      0.055,
    ).rotation.z = 0.23 * (i % 2 ? 1 : -1);
  for (const h of [-0.6, 0.6])
    shape(drum, tube, white, 0, h, 0, 0.86, 0.11, 0.86);
  const cym = group(parade, 1.12, 1.87, 1.65);
  shape(cym, tube, yellow, 0, 0, 0, 0.82, 0.085, 0.82);
  ball(cym, yellow, 0, 0.08, 0, 0.2);
  box(cym, navy, 0, -0.98, 0, 0.066, 1.95, 0.066);
  const brass = group(parade, 2.42, 1.28, 1.5);
  shape(
    brass,
    new T.TorusGeometry(0.47, 0.116, 8, 22),
    yellow,
    0,
    0,
    0,
    1,
    1.25,
    1,
  );
  shape(
    brass,
    new T.CylinderGeometry(0.55, 0.13, 0.88, 18),
    yellow,
    0,
    0.91,
    0,
    1,
    1,
    1,
  );
  shape(brass, tube, wood, 0, 1.36, 0, 0.43, 0.04, 0.43);
  const pocket = group(parade, 2.67, 1.54, 0.99);
  box(pocket, blue, 0, 0, 0, 0.96, 0.72, 0.12);
  box(pocket, yellow, 0, 0.32, 0, 1, 0.1, 0.14);
  const shoe = group(parade);
  box(shoe, navy, 0, 0.23, 0, 0.86, 0.43, 1.23);
  box(shoe, white, 0, 0.07, 0, 0.88, 0.14, 1.25);
  box(shoe, red, 0, 0.43, 0, 0.61, 0.045, 0.42);
  const scoop = group(root);
  ball(scoop, pink, 0, 0, 0, 0.34);
  for (let i = 0; i < 9; i++) {
    let a = i * 2.4;
    ball(scoop, "#ff8dac", 0.26 * sin(a), -0.1, 0.26 * Math.cos(a), 0.114);
    box(
      scoop,
      i % 2 ? yellow : white,
      0.28 * sin(a),
      0.175,
      0.28 * Math.cos(a),
      0.085,
      0.05,
      0.045,
    );
  }
  const hat = group(root);
  shape(hat, tube, yellow, 0, 0, 0, 0.59, 0.36, 0.59);
  box(hat, yellow, 0, -0.15, 0.45, 1.02, 0.09, 0.81);
  sign(hat, "★", 0, 0.03, 0.59, 0.35, 0.29, red);
  const styles: Partial<CharacterDef>[] = [
    {
      skin: "#e8b48c",
      hair: { style: "two block", color: "#6b3a1f" },
      outfit: {
        torso: { kind: "plain", color: "#8f8c88" },
        sleeves: { color: "#8f8c88" },
        legs: { color: "#dcdcdc", shoes: navy },
      },
      hoodie: { strings: white },
      pantsStripe: "#3a3a40",
    },
    {
      hair: { style: "gondrong", color: "#44202c" },
      accessories: [{ kind: "kacamata", color: "#9e3269" }],
    },
    { accessories: [{ kind: "peci", color: navy }] },
    { hair: { style: "cepak", color: "#321514" } },
    {
      hair: { style: "gondrong", color: "#30202d" },
      outfit: {
        torso: { kind: "coat", color: "#923dad", trim: yellow },
        sleeves: { color: "#923dad" },
        legs: { color: navy, shoes: white },
      },
    },
    {
      hair: { style: "cepak", color: "#4d2815" },
      outfit: {
        torso: { kind: "stripes", color: blue, color2: white, bands: 4 },
        sleeves: { color: blue },
        legs: { color: navy, shoes: red },
      },
    },
    {
      accessories: [{ kind: "topi", color: red }],
      outfit: {
        torso: { kind: "coat", color: navy, trim: yellow },
        sleeves: { color: red },
        legs: { color: navy, shoes: navy },
      },
    },
  ];
  const actors = Array.from({ length: 12 }, (_, i) => {
    const a = person(i + 42, "smile", styles[i] || {});
    root.add(a.root);
    const shade = shape(root, tube, "#525d79", 0, 0.038, 0, 0.84, 0.009, 0.42);
    const band = group(a.handAnchor("L"), 0, 0.26, 0);
    box(band, navy, 0, 0, 0, 1.05, 0.61, 1.05);
    const lamp = disc(band, mint, 0, -0.33, 0, 0.43, 0.15);
    lamp.rotation.x = 0;
    return { a, shade, lamp };
  });
  const cone = group(actors[0].a.handAnchor("R"), 0, -0.04, 0);
  shape(
    cone,
    new T.ConeGeometry(0.48, 1.22, 9),
    "#ef9927",
    0,
    -0.55,
    0,
    1,
    1,
    1,
  );
  const close = group(root);
  box(close, navy, 0, 0, 0, 2, 1.86, 0.43);
  disc(close, white, 0, 0, 0.24, 0.83, 0.13);
  const led = disc(close, mint, 0, 0, 0.35, 0.74, 0.17);
  const arrow = sign(close, "UNDO", 0, 0, 0.46, 1.14, 0.52, mint, navy);
  // A macro view of the cuff. The thumb travels in the plane of the dial before it presses down.
  const thumb = group(close);
  box(close, "#e8b48c", 0, 0, -0.5, 4.9, 1.43, 0.62);
  box(close, navy, 0, 0, -0.49, 1.84, 1.64, 0.76);
  box(thumb, "#e8b48c", 0, -0.64, 0, 0.65, 1.55, 0.52);
  box(thumb, "#ffceac", 0, -0.19, 0.28, 0.44, 0.4, 0.025);
  thumb.rotation.z = -0.45;
  const iris = group(root);
  for (let i = 0; i < 23; i++) {
    let a = i * 2.4;
    box(
      iris,
      i % 2 ? yellow : pink,
      sin(a),
      Math.cos(a),
      0,
      0.04,
      0.21,
      0.04,
    ).rotation.z = -a;
  }
  const cuts = [
    0, 1.94, 3.04, 5.68, 6.5, 8.46, 9.52, 10.28, 11.54, 12.74, 14.04, 14.74,
    16.14, 17.86, 19.14, 20.1, 21.32, 22.36, 24.76, 25.8, 27.66, 29.04, 31.22,
    32.86, 33.96, 36.04, 37.46, 38.52, 39.48, 40.64, 42.12, 43.7, 45.26, 46.4,
    48, 50.08, 51.42, 52.92, 54.14, 55.1, 57.04, 58.84, 59.8, 61.82, 63.64,
    64.64, 65.82, 67.1, 68.62, 69.84, 71.26, 72.52, 73.7, 75.24, 76.46, 77.84,
    79.6, 81.06, 81.88, 82.6, 83.16, 84.46, 85.4, 86.94, 88.34, 90.06, 90.5,
    91.22, 92.1, 93.5, 95.18, 96.62, 97.82, 98.64, 100.38, 101.56, 103.16,
    104.48, 105.52, 106.26, 107.12, 107.86, 109.5, 110.2, 111.68, 113, 114.98,
    116.22, 117.22, 117.98, 118.53, 118.94, 119.9, 121.42, 122.62, 123.9,
    125.22, 127.16, 128.52, 130.5, 132.56, 134.08, 135.64, 137.06, 138.28,
    139.99, 141.42,
  ];
  const marks = cuts.map(
    (x) =>
      words.reduce((a, b) => (Math.abs(b.a - x) < Math.abs(a.a - x) ? b : a)).a,
  );
  function update(time: number, camera: T.Camera) {
    const t = time >= 141.42 ? 0 : time,
      i = marks.filter((a) => a <= t).length - 1,
      u = cl((t - marks[i]) / (marks[i + 1] - marks[i] || 1)),
      w = sin(t * 5);
    const mode =
      t < 8.46
        ? 0
        : t < 16.14
          ? 1
          : t < 25.8
            ? 2
            : t < 36.04
              ? 3
              : t < 43.7
                ? 4
                : 5;
    school.visible = mode === 1;
    food.visible = mode === 2;
    field.visible = mode === 4;
    parade.visible = mode === 5;
    for (const { a, shade } of actors) a.root.visible = shade.visible = false;
    close.visible =
      hat.visible =
      scoop.visible =
      cone.visible =
      iris.visible =
        false;
    function actor(
      n: number,
      x: number,
      z: number,
      f = "smile",
      l = 12,
      r = 12,
      yaw = 0,
      run = 0,
      hop = 0,
    ) {
      const { a, shade, lamp } = actors[n],
        scale = n === 5 ? 0.43 : PS;
      a.root.visible = shade.visible = true;
      shade.position.set(x, 0.042 + n * 0.0002, z);
      a.root.scale.setScalar(scale);
      a.root.position.set(x, hop, z);
      a.root.rotation.y = yaw;
      a.setPose({
        ...walk(t * 12, run),
        "L.shoulderPitch": l + w * 4,
        "R.shoulderPitch": r - w * 4,
        "L.shoulderRoll": 9 + 4 * w,
        "R.shoulderRoll": 12 - 4 * w,
        "L.elbow": l > 45 ? 22 : 8,
        "R.elbow": r > 45 ? 23 : 10,
        headYaw: sin(t * 3 + n) * 8,
        headRoll: sin(t * 4 + n) * 5,
        headPitch: sin(t * 6) * 4,
        rootY: 0.035 * (1 + w),
      });
      if (
        n === 5 &&
        ((t >= 57.84 && t < 59.8) || (t >= 132.74 && t < 135.55))
      ) {
        const clap = (1 + sin(t * 19)) * 0.5;
        a.setPose({
          "L.shoulderPitch": 75,
          "R.shoulderPitch": 75,
          "L.shoulderRoll": -clap * 31,
          "R.shoulderRoll": -clap * 31,
          headRoll: 8 * w,
        });
        f = sin(t * 23) > 0 ? "laugh" : "happy";
      }
      face(a, f);
      lamp.material = mat(
        (t >= 71.26 && n !== 0) ||
          (n === 0 && t >= 116.5) ||
          (t >= 33.95 && t < 36)
          ? "#586070"
          : mint,
      );
      return a;
    }
    const focus = new T.Vector3();
    let dist = 6,
      side = (i % 2 ? 1 : -1) * (0.12 + 0.13 * u),
      tilt = 0.1;
    function cam(
      x: number,
      y: number,
      z: number,
      d: number,
      az = side,
      elev = 0.11,
    ) {
      focus.set(x, y, z);
      dist = d * (1 - 0.085 * u);
      side = az;
      tilt = elev;
    }
    function wrist(x: number, y: number, z: number, dark = false) {
      close.visible = true;
      arrow.visible = !dark;
      const press =
        t >= 116
          ? 1 - seg(t, 116.28, 116.84)
          : t >= 33 && t < 36
            ? 1 - seg(t, 33.92, 34.32)
            : seg(u, 0.08, 0.65);
      thumb.position.set(
        -1.18 + press * 0.93,
        -1.16 + 0.93 * press,
        0.96 - 0.29 * press,
      );
      led.position.z = 0.35 - 0.07 * press;
      arrow.position.z = 0.46 - 0.07 * press;
      close.position.set(x, y, z);
      close.rotation.z = 0.1 * w;
      led.material = mat(dark ? "#5d6773" : mint);
      close.scale.setScalar(0.82 + 0.09 * w);
      cam(x, y, z, 4.9, 0.25 - 0.4 * u);
    }
    function burst(x: number, y: number, z: number, p: number) {
      iris.visible = true;
      iris.position.set(x, y, z);
      iris.rotation.z = p * 0.6;
      iris.scale.setScalar(0.45 + 1.48 * p);
    }
    function crowd() {
      for (let j = 7; j < 12; j++)
        actor(
          j,
          (j - 9) * 1.72,
          -3.7,
          t > 65 && t < 122 ? "shock" : "happy",
          95 + sin(j + t * 6) * 46,
          48 - w * 32,
          0.1,
          0,
          0.12 * Math.abs(sin(j + t * 4)),
        );
    }
    if (mode === 0 || mode === 3) {
      crowd();
      actor(
        0,
        0,
        0,
        t < 5 ? "smile" : t < 8.46 ? "confused" : t < 33 ? "happy" : "shock",
        78,
        36 + 28 * w,
        0.06,
      );
      actor(1, 2, -0.46, "wink", 95, 49, -0.4);
      actor(2, -2, -0.6, "laugh", 77, 12, 0.3);
      cam(0, 2, 0, t < 1.94 ? 9 - 3 * u : 5.4);
      if ((t >= 1.94 && t < 3.04) || (t >= 27.66 && t < 29.04) || t >= 33.96)
        wrist(0.26, 2, 2, t >= 34.28);
      if (t >= 3.04 && t < 5.68) cam(2, 2.4, -0.3, 5.1);
      if (t >= 6.5 && t < 8.46) cam(0, 2.78, 0, 3.25);
      if (t >= 29.04 && t < 31.22) {
        const p = (t - 29.04) % 1;
        football.visible = true;
        actor(0, 0, 0, "shock", 80, 142, 0, 0, 0.6 * sin(pi * p));
        cam(0, 2, 0, 6);
      }
    } else if (mode === 1) {
      const late = t >= 11.54 && t < 12.74;
      actor(
        1,
        0,
        0,
        late ? "sleepy" : t < 10 ? "sad" : t > 14.74 ? "laugh" : "smile",
        52,
        late ? 79 : 25,
      );
      actor(7, -2.8, 0, "confused");
      actor(9, 2.8, 0, "happy");
      paper.position.y = 2.1 - 1.9 * Number(late);
      paper.rotation.z = 0.09 * w;
      grades[0].visible = t < 14.74;
      grades[1].visible = !grades[0].visible;
      cam(0.25, 2.14, 0, late ? 4.7 : 6.7);
      if ((t >= 9.52 && t < 10.28) || t >= 14.74) cam(0.82, 2.12, 1.28, 3.67);
      if (t >= 10.28 && t < 11.54) wrist(0, 2, 2);
    } else if (mode === 2) {
      actor(2, -1, 0, t < 18 ? "happy" : t < 21 ? "shock" : "wink", 72, 45);
      actor(8, 1.19, 0.03, t > 22 ? "shock" : "laugh", 32, 45, -0.33);
      const p = seg(t, 17.86, 18.4) * (1 - seg(t, 20.1, 20.9)),
        q = seg(t, 21.32, 21.89),
        v = seg(t, 22.36, 23.88);
      shards.forEach((s, j) => {
        s.position.set(
          p * sin((j * pi) / 4) * 1.2,
          p * (0.46 + sin(j)),
          p * Math.cos((j * pi) / 4),
        );
        s.rotation.x = p * j;
      });
      soup.scale.y = 0.04 * (1 - 0.96 * seg(t, 18, 18.42) * (1 - q));
      bakso.forEach((m, j) => {
        const f = j === 0 ? 1 - v : seg(t, 18, 18.46) * (1 - q);
        m.position.set(
          0.28 * sin(j * 1.5) + f * (j ? sin(j) : 1.08),
          1.99 + (j ? f * 0.4 : 0.62 * f + sin(pi * f)),
          1 + 0.3 * Math.cos(j * 1.5) - f * (j ? 0 : 0.77),
        );
      });
      cam(t > 22 ? 0.56 : 0, 2, 1, t < 17.86 ? 7.6 : 5.4);
      if (t >= 19.14 && t < 20.1) wrist(-1, 2, 2);
      if (t >= 24.76) cam(1.19, 2.72, 0, 3.3);
    } else if (mode === 4) {
      const p = t < 39.48 ? ((t - 36.04) % 1.12) / 1.12 : seg(t, 42.12, 42.81);
      actor(
        3,
        0,
        -0.35,
        p > 0.77 ? "happy" : "angry",
        73,
        73,
        0,
        0,
        0.19 * sin(pi * p),
      );
      football.position.set(
        0,
        0.46 + 1.51 * p + 0.7 * sin(pi * p),
        4.8 - 4.2 * p,
      );
      football.rotation.x = 10 * p;
      actor(0, -1.65, 3.2, "confused", 22, 6, 0.3, 1);
      cam(0, 1.83, 1, 10.9, 0.2, 0.23);
      if (t >= 39.48 && t < 42.12) cam(-1.65, 5 / 2, 3.2, 4.4);
      if (t >= 42.12) cam(0, 1.76, 0, 7.5 - 0.92 * u, 0, 0.08);
    } else {
      crowd();
      const crisis = t >= 65.82 && t < 122.62,
        loop = t >= 79.6 && t < 117.22;
      const p = loop ? (t - 79.6) % 1 : 0;
      const tip = loop
        ? t < 83.16
          ? seg(t, 80.4, 81.11) - seg(t, 81.55, 81.98) + seg(t, 82.25, 82.65)
          : p
        : seg(t, 65.82, 77.84) * (1 - seg(t, 78.42, 79.6)) +
          seg(t, 117.22, 121.42) * (1 - seg(t, 125.22, 126.8));
      float.position.x = -1.1 - 4 * (1 - seg(t, 61.82, 64.64));
      float.rotation.z =
        -0.135 * seg(t, 64.64, 65.33) * (1 - seg(t, 125.22, 126.8));
      dial.rotation.z = -0.66 * tip;
      hand.rotation.z = -2.07 - 0.09 * tip + 0.035 * w;
      claws.forEach(
        (a, j) =>
          (a.rotation.z =
            (j ? 1 : -1) * (0.99 - 0.88 * seg(t, 121.42, 122.61))),
      );
      push.position.z = 0.58 - 0.21 * seg(t, 118.94, 119.3);
      push.material = mat(t > 119 ? mint : red);
      if (t >= 57.04 && t < 59.8) drum.visible = false;
      const end = t >= 127.16,
        back = t >= 83.16 && t < 86.94,
        throwing = t > 103.16 && t < 119;
      const hx = end ? -0.06 : -2.98 + (back ? 1.54 * p : 0),
        hz = end ? 3.32 : 1.2;
      const hero = actor(
        0,
        hx,
        hz,
        t >= 135
          ? "sleepy"
          : t > 122
            ? "happy"
            : t > 99
              ? "angry"
              : crisis
                ? t >= 86.94 && t < 92.1 && sin(t * 16) < 0
                  ? "grimace"
                  : "shock"
                : t > 51 && t < 58
                  ? "sad"
                  : "smile",
        t >= 77.84 && t < 116.48 ? 78 : 23,
        throwing ? 105 + sin(t * 7) * 36 : 70,
        0.29,
        back ? 1 : 0,
      );
      const dx = end ? 1.39 : t < 61.82 ? -1.74 : 2.14,
        dz = end ? 3.3 : t < 61.82 ? 1.12 : -0.26;
      actor(
        5,
        dx,
        dz,
        crisis ? "shock" : w > 0 ? "laugh" : "happy",
        86 + 48 * w,
        86 - 48 * w,
        -0.31,
        0,
        crisis ? 0 : Math.abs(0.11 * w),
      );
      pocket.visible = t >= 105.52 && t < 107.12;
      const family = (t >= 63.64 && t < 77.84) || (t >= 121.42 && t < 127.16);
      brass.visible =
        cym.visible =
        drum.visible =
        button.visible =
        shoe.visible =
          !family;
      hat.visible = true;
      hat.position.set(
        dx,
        2.58 + (end ? 0 : 1.42 * seg(t, 125.22, 126.22)),
        dz,
      );
      hat.rotation.z = 0.09 * w;
      actor(
        4,
        end ? -1.45 + 0.41 * seg(t, 127.16, 127.55) : t < 61.82 ? -4.64 : 3.65,
        end ? 2.96 : t < 61.82 ? 0.72 : -1.56,
        crisis
          ? "shock"
          : t >= 48.96 && t < 49.84 && sin(t * 27) > 0
            ? "laugh"
            : "happy",
        end ? 82 : 42,
        end ? 69 : crisis ? 126 : 25,
        end ? 1.2 : 0.29,
      );
      actor(
        6,
        family ? 6 : 2.67,
        0.21,
        t >= 112 && t < 115 ? "shock" : "smile",
        60 + w * 40,
        112 + w * 18,
        -0.26,
      );
      shoe.position.set(end ? 0.35 : 2.68, 0, end ? 3.92 : 2.21);
      drum.rotation.z =
        0.16 +
        0.1 *
          sin(t * 25) *
          Number((t > 53.5 && t < 54) || (t > 117.98 && t < 118.5));
      cym.rotation.z =
        -0.18 +
        0.15 *
          sin(32 * t) *
          Number((t >= 54.22 && t < 55) || (t > 118.53 && t < 119));
      cone.visible = t >= 46.4 && t < 127;
      cone.rotation.x =
        ((throwing ? 105 + sin(t * 7) * 36 : 70) * pi) / 180 + (22 * pi) / 180;
      cone.children[0].rotation.z = pi;
      cone.children[0].position.y = 0.13;
      const start = hero.handAnchor("R").getWorldPosition(new T.Vector3());
      start.y += 0.67;
      scoop.visible =
        (t >= 46.4 && t < 57.04) || (t >= 60.36 && t < 127.16) || t >= 130.5;
      scoop.position.copy(start);
      type Pt = [number, number, number, number];
      function path(points: Pt[]) {
        for (let j = 1; j < points.length; j++) {
          const [a, x, y, z] = points[j - 1],
            [b, X, Y, Z] = points[j];
          if (t < a || t > b) continue;
          const f = cl((t - a) / (b - a));
          scoop.position.set(
            x + (X - x) * f,
            y + (Y - y) * f + 3.3 * f * (1 - f),
            z + (Z - z) * f,
          );
          break;
        }
      }
      const origin = (a: number): Pt => [a, start.x, start.y, start.z];
      path([
        origin(51.42),
        [53.5, -0.85, 1.97, 1.65],
        [54.22, 1.12, 2.23, 1.65],
        [55.84, 2.68, 0.68, 2.21],
        [57, 2.68, 0.68, 2.21],
      ]);
      path([
        origin(103.36),
        [104.58, 2.42, 2.76, 1.5],
        [105.52, 2.42, 2.76, 1.5],
      ]);
      path([
        origin(105.84),
        [106.48, 2.67, 1.88, 0.88],
        [107.12, 2.67, 1.88, 0.88],
      ]);
      if (t >= 107.86 && t < 110.2) {
        const h = ((t - 107.86) * 2.7) % 1;
        scoop.position.set(-3 + 6 * h, 2 + sin(pi * h), 1.8);
      }
      path([
        origin(110.2),
        [111.68, 3.12, 2, 2],
        [113, 2.54, 2.65, 1.1],
        [114.98, 2.54, 2.65, 1.1],
      ]);
      path([
        origin(117.22),
        [117.98, -0.85, 1.97, 1.65],
        [118.53, 1.12, 2.23, 1.65],
        [118.94, 3.6, 2, 2],
        [120.54, 3.6, 2, 2],
        [122, 3.4, 0, 2],
      ]);
      if ((t >= 112.5 && t < 114.98) || (t >= 105.52 && t < 107.12))
        brass.visible = false;
      if (t > 122 && t < 130.5) scoop.visible = false;
      if (t >= 130.5)
        scoop.position.set(
          0.35,
          0.69 + 2.78 * (1 - seg(t, 130.5, 131.35)),
          3.92,
        );
      cam(hx, 2.23, hz, 5.94);
      if (t < 46.4 || (t >= 61.82 && t < 63.64))
        cam(-0.8, 2.35, 0, 15.8, 0.29 - 0.55 * u, 0.28);
      else if (t >= 48 && t < 50.08) cam(-4.64, 2.62, 0.72, 4.18);
      else if (
        (t >= 51.42 && t < 57.04) ||
        (t >= 103.36 && t < 105.52) ||
        (t >= 106.26 && t < 107.12) ||
        (t >= 110.2 && t < 114.98) ||
        (t >= 117.22 && t < 119.9)
      ) {
        const s = scoop.position;
        cam(s.x, s.y, s.z, 4.32, 0.12, 0.18);
        for (const a of [
          53.5, 54.22, 55.84, 104.58, 113, 117.98, 118.53, 118.94,
        ])
          if (t >= a && t < a + 0.36) burst(s.x, s.y, s.z, (t - a) / 0.36);
      } else if (
        (t >= 57.04 && t < 59.8) ||
        (t >= 68.62 && t < 71.26) ||
        (t >= 132.56 && t < 135.64)
      )
        cam(dx, 1.92, dz, 5.7, 0.18);
      else if (t >= 63.64 && t < 65.82)
        cam(float.position.x + 1.74, 0.68, -0.96, 4.59, 0.13, 0.38);
      else if (
        (t >= 65.82 && t < 68.62) ||
        (t >= 79.6 && t < 83.16) ||
        (t >= 121.42 && t < 123.9)
      )
        cam(0.41, 4.24, -1, 13.5, 0.08, 0.08);
      else if (t >= 71.26 && t < 73.7) cam(2.43, 2, 0.25, 7.8, -0.31);
      else if (
        (t >= 73.7 && t < 75.24) ||
        (t >= 77.84 && t < 79.6) ||
        (t >= 116.22 && t < 117.22)
      )
        wrist(hx, 2, 3.1, t >= 116.6);
      else if ((t >= 75.24 && t < 77.84) || (t >= 123.9 && t < 127.16))
        cam(dx, 2.91, -0.26, 6.38, 0.13, 0.03);
      else if (
        (t >= 86.94 && t < 92.1) ||
        (t >= 98.64 && t < 101.56) ||
        t >= 135.64
      )
        cam(hx, 2.74, hz, 3.65, 0.15);
      else if ((t >= 92.1 && t < 95.18) || (t >= 119.9 && t < 121.42))
        cam(3.6, 2, 1.6, 4.5, 0.22);
      else if (t >= 96.62 && t < 98.64) cam(-0.85, 1.45, 1.65, 5.1, 0.19, 0.4);
      else if ((t >= 101.56 && t < 103.16) || (t >= 107.86 && t < 110.2))
        cam(0, 2, 1.45, 15.6, 0.12, 0.32);
      else if (t >= 127.16 && t < 128.52) cam(-0.61, 2.35, 3.38, 6.86);
      else if (t >= 128.52 && t < 132.56)
        cam(0.35, t < 130.5 ? 1.5 : 0.74, 3.92, t < 130.5 ? 6 : 4, 0.31, 0.34);
    }
    if (t >= 106.26 && t < 107.12) cam(2.67, 2.01, 0.88, 5, -0.11);
    camera.position.set(
      focus.x + dist * sin(side),
      focus.y + dist * tilt,
      focus.z + dist * Math.cos(side),
    );
    camera.lookAt(focus);
  }
  return { root, update };
}
