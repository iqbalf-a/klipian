import { dartoWardrobe } from "./cast.ts";
import * as T from "three";
import { person, face, walk, label, tree, PS } from "../../src/blocky/kit.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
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
  const fill = new T.HemisphereLight(TONE.hemiSky, "#ffdfc9", 1.85);
  root.add(fill);
  const sky = new T.Color(TONE.hemiSky),
    cold = new T.Color("#97bdff"),
    sun = new T.Color("#fff3da"),
    dusk = new T.Color("#a0b1f1"),
    warning = new T.Color("#ff6251");
  const key = put(root, new T.DirectionalLight("#fff3da", 2.05), 6, 10, 5);
  const aqua = "#58eafa",
    stone = "#788293",
    purple = "#7549b5",
    palette = [pink, mint, blue, yellow, purple, red];
  box(town, "#84c8c4", 0, -0.22, 0, 100, 0.4, 60);
  box(town, "#7586a5", 0, -0.11, 0, 100, 0.22, 7);
  for (let i = -8; i <= 8; i++) {
    const x = i * 4,
      h = 6 + 3 * sin(i * 4);
    box(town, palette[(i + 9) % 6], x, h / 2, -11, 3.9, h, 4);
    box(town, white, x, h, -11, 4, 0.25, 4.3);
    for (let y = 1; y < h - 0.7; y += 1.9)
      for (const j of [-1, 1]) {
        box(town, navy, x + j, y, -8.95, 1.46, 1.55, 0.12);
        box(town, aqua, x + j, y, -8.86, 1.27, 1.36, 0.1);
        box(town, white, x + j, y - 0.72, -8.74, 1.53, 0.14, 0.4);
      }
    if (i % 2) tree(town, [x, 0, -5.9], 0.86, i + 10);
    box(town, white, x, 0.012, 2, 2.2, 0.02, 0.13);
    box(town, i % 2 ? red : white, x, 0.15, -3.6, 4, 0.3, 0.36);
    ball(town, white, x * 2, 11 + 2 * sin(i), -20, 1.3).scale.x = 4;
  }
  batch(town);
  const clinic = group(root),
    bed = group(root),
    stall = group(root),
    barber = group(root),
    bank = group(root),
    party = group(root),
    machine = group(root),
    gate = group(root),
    pipe = group(root);
  function shop(p: O, s: string, c: string) {
    box(p, c, 0, 2.8, -3, 10, 5.6, 0.5);
    for (let i = -3; i <= 3; i++) {
      box(p, white, i * 1.4, 2.2, -2.7, 1.34, 3, 0.2);
      box(p, aqua, i * 1.4, 2.2, -2.56, 1.16, 2.77, 0.1);
    }
    sign(p, s, 0, 4.67, -2.4, 5.1, 1.04, navy, yellow);
    for (let i = -6; i <= 6; i++)
      box(p, i % 2 ? c : white, i * 0.8, 5.6, -2, 0.8, 0.3, 1.7).rotation.x =
        0.2;
  }
  shop(clinic, "KLINIK  +", mint);
  shop(barber, "POTONG RAMBUT", blue);
  shop(bank, "BANK NYAWA", red);
  shop(stall, "DURIAN DARTO", wood);
  for (let i = 0; i < 10; i++)
    shape(
      barber,
      tube,
      i % 2 ? red : white,
      1.98,
      0.26 + i * 0.4,
      -1,
      0.24,
      0.4,
      0.24,
    );
  // A cutaway bedroom. The floor and walls belong to this interior alone.
  const room = group(bed);
  for (let i = 0; i < 32; i++)
    box(
      room,
      i % 2 ? "#e9a466" : "#f3b578",
      0,
      -0.11,
      i * 0.57 - 3.2,
      30,
      0.22,
      0.565,
    );
  box(room, "#84c9c5", 0, 6, -3.32, 30, 12, 0.24);
  box(room, "#60abae", -4.92, 6, 5, 0.22, 12, 17);
  box(room, white, 0, 0.18, -3.14, 30, 0.36, 0.14);
  box(room, white, -4.75, 0.18, 5, 0.16, 0.36, 17);
  // Sunny window, crossbars and tied-back curtains above the headboard.
  box(room, wood, 0.08, 4.18, -3.1, 4.38, 3.38, 0.16);
  box(room, "#9ee4ff", 0.08, 4.18, -2.99, 4.12, 3.12, 0.08);
  disc(room, "#ffe788", 1.18, 4.93, -2.91, 0.39, 0.04);
  for (let i = -4; i <= 4; i++)
    ball(
      room,
      i % 2 ? "#31975d" : "#7ac556",
      i * 0.41,
      2.94 + 0.14 * sin(i * 2),
      -2.93,
      0.41,
    );
  box(room, white, 0, 4.18, -2.46, 0.12, 3.26, 0.14);
  box(room, white, 0, 4.18, -2.46, 4.25, 0.12, 0.14);
  box(room, white, 0, 2.59, -2.53, 4.5, 0.16, 0.64);
  box(room, navy, 0, 5.99, -2.54, 5.32, 0.09, 0.12);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++)
      box(
        room,
        j % 2 ? "#ea5c44" : "#ff9260",
        side * (1.76 + 0.21 * j),
        4.22,
        -2.43 + (j % 2) * 0.07,
        0.23,
        3.52,
        0.21,
      );
    box(room, yellow, side * 2.08, 3.68, -2.25, 0.89, 0.22, 0.14);
  }
  box(room, wood, 4.42, 2.3, -3.05, 2.58, 4.6, 0.29);
  box(room, "#e59a54", 4.42, 2.21, -2.86, 2.22, 4.42, 0.14);
  for (const y of [1.11, 3.32])
    box(room, "#bf703c", 4.42, y, -2.77, 1.8, 1.73, 0.06);
  ball(room, yellow, 3.67, 2.21, -2.62, 0.13);
  box(room, navy, 1.2, 0.025, 0.65, 5.82, 0.05, 5.73);
  box(room, "#1e9fb6", 1.2, 0.06, 0.65, 5.64, 0.03, 5.56);
  for (const z of [-1.76, -1.59, 2.89, 3.06])
    box(room, white, 1.2, 0.084, z, 5.64, 0.014, 0.075);
  box(room, wood, 0, 0.47, 0, 2.78, 0.46, 4.62);
  for (const x of [-1.22, 1.22])
    for (const z of [-2.05, 2.05]) box(room, wood, x, 0.21, z, 0.26, 0.4, 0.28);
  box(room, wood, 0, 1.17, -2.24, 2.94, 2.1, 0.21);
  box(room, "#ffb460", 0, 1.58, -2.09, 2.6, 0.86, 0.11);
  box(room, white, 0, 0.85, 0, 2.72, 0.38, 4.34);
  box(room, "#ffddb1", 0, 1.14, -1.44, 1.94, 0.2, 1.13);
  // The blanket folds towards the foot while the legs clear the edge.
  const quilt = group(bed, 0, 1.04, 2.15);
  box(quilt, blue, 0, 0.31, -0.5, 2.77, 0.62, 1);
  box(quilt, aqua, 0, 0.62, -0.91, 2.79, 0.09, 0.2);
  for (let i = 0; i < 4; i++)
    box(quilt, "#48abef", 0, 0.63, -0.1 - i * 0.19, 2.76, 0.04, 0.07);
  box(room, wood, -2.41, 0.67, -1.56, 1.53, 1.34, 1.36);
  for (const y of [0.42, 1]) {
    box(room, "#ed914d", -2.41, y, -0.84, 1.32, 0.48, 0.09);
    ball(room, yellow, -2.41, y, -0.76, 0.08);
  }
  shape(room, tube, navy, -2.68, 1.74, -1.54, 0.062, 0.83, 0.062);
  shape(
    room,
    new T.CylinderGeometry(0.31, 0.56, 0.62, 12),
    yellow,
    -2.68,
    2.27,
    -1.54,
    1,
    1,
    1,
  );
  disc(room, red, -2.06, 1.67, -1.13, 0.33, 0.19);
  disc(room, white, -2.06, 1.67, -1, 0.27, 0.09);
  box(room, navy, -2.06, 1.78, -0.94, 0.035, 0.21, 0.04);
  box(room, navy, -1.98, 1.67, -0.94, 0.17, 0.035, 0.04);
  batch(room);
  box(stall, wood, -1.94, 0.51, 0.15, 1.6, 1, 2);
  const fruit = group(root);
  ball(fruit, "#91b624", 0, 0, 0, 0.55);
  box(fruit, wood, 0, 0.58, 0, 0.1, 0.34, 0.12);
  for (let i = 0; i < 44; i++) {
    const v = new T.Vector3().setFromSphericalCoords(
      0.56,
      Math.acos(1 - (2 * i) / 44),
      i * 2.4,
    );
    const spike = put(
      fruit,
      new T.Mesh(new T.ConeGeometry(0.15, 0.31, 5), mat("#b1cf2e")),
      v.x,
      v.y,
      v.z,
    );
    spike.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
  }
  batch(fruit);
  for (let i = 0; i < 3; i++)
    put(stall, fruit.clone(), -1.9, 1.54 + (i % 2) * 0.6, i * 0.68 - 0.5);
  const lever = group(party, 0, 1.9, 1.1);
  box(party, navy, 0, 1, 1, 2.65, 1.95, 0.44);
  sign(party, "SEDOT SEMUA", -0.69, 1.65, 1.3, 1.36, 0.36, red);
  sign(party, "SATU", 0.86, 1.65, 1.3, 0.93, 0.36, mint);
  disc(party, yellow, 0, 1.9, 1.35, 0.23, 0.24);
  box(lever, white, 0, 0.52, 0.38, 0.14, 1, 0.16);
  ball(lever, red, 0, 1, 0.38, 0.25);
  for (let i = -6; i <= 6; i++) {
    ball(
      party,
      palette[i + 6 < 6 ? i + 6 : i % 6],
      i * 0.76,
      4.1 + Math.abs(i) * 0.2,
      -1.6,
      0.42,
    );
    box(
      party,
      white,
      i * 0.76,
      2.05 + Math.abs(i) * 0.1,
      -1.6,
      0.02,
      4.1 + Math.abs(i) * 0.2,
      0.02,
    );
  }
  sign(party, "HUT KOTA", 0, 4.15, -1, 4, 0.9, purple);
  const glass = new T.MeshPhongMaterial({
    color: aqua,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  box(machine, navy, 1.4, 1.48, 0, 1.6, 2.96, 1.36);
  box(machine, mint, 1.4, 2.68, 0.69, 1.55, 0.37, 0.1);
  shape(machine, tube, glass, 1.4, 4.22, 0, 0.73, 2.5, 0.73);
  for (const y of [3, 5.48])
    shape(machine, tube, yellow, 1.4, y, 0, 0.85, 0.23, 0.85);
  for (const x of [0.7, 2.1])
    box(machine, white, x, 4.23, 0, 0.045, 2.34, 0.09);
  for (const [x, r, c] of [
    [0.57, 0.61, red],
    [0.4, 0.46, aqua],
  ] as const)
    shape(machine, tube, c, x, 2.76, 0, r, 0.27, r).rotation.z = pi / 2;
  const modes = ["SETOR", "LATIHAN", "LOKET MOTOR"].map((s) =>
    sign(machine, s, 1.4, 2.05, 0.75, 1.54, 0.46, blue),
  );
  const door = group(gate);
  box(gate, navy, -1, 2.7, -1.75, 6, 5.4, 0.3);
  for (let i = 0; i < 12; i++)
    box(
      door,
      i % 2 ? stone : "#adbace",
      -1,
      0.2 + i * 0.4,
      -1.53,
      5.5,
      0.4,
      0.2,
    );
  sign(gate, "RUANG MESIN", -1, 5, -1.34, 4.7, 0.72, red);
  const alarm = disc(gate, red, -1, 4.1, -1.25, 0.38, 0.18);
  box(pipe, wood, 0, 1, 0, 30, 4, 0.8);
  box(pipe, stone, 0, 3.24, 0, 30, 0.48, 2.4);
  shape(pipe, tube, glass, 0, 1.8, 1.4, 0.74, 30, 0.74).rotation.z = pi / 2;
  for (let i = -5; i <= 5; i++)
    shape(pipe, tube, navy, i * 3, 1.8, 1.4, 0.83, 0.16, 0.83).rotation.z =
      pi / 2;
  const heartPath = new T.Shape();
  heartPath.moveTo(0, -0.55);
  heartPath.lineTo(-0.53, 0.06);
  heartPath.bezierCurveTo(-0.66, 0.48, -0.23, 0.72, 0, 0.36);
  heartPath.bezierCurveTo(0.23, 0.72, 0.66, 0.48, 0.53, 0.06);
  heartPath.closePath();
  const heartGeo = new T.ExtrudeGeometry(heartPath, {
    depth: 0.18,
    bevelSize: 0.035,
    bevelThickness: 0.035,
    bevelSegments: 1,
    curveSegments: 6,
  });
  const hearts = Array.from({ length: 56 }, () =>
    shape(root, heartGeo, "#ff1239", 0, 0, 0, 1, 1, 1),
  );
  const candy = Array.from({ length: 24 }, (_, i) => {
    const g = group(root);
    ball(g, palette[i % 6], 0, 0, 0, 0.15);
    for (const j of [-1, 1])
      box(g, white, j * 0.17, 0, 0, 0.1, 0.19, 0.11).rotation.z = 0.65;
    return g;
  });
  const clothes = (color: string) => ({
    torso: { kind: "plain" as const, color },
    sleeves: { color },
    legs: { color: navy, shoes: white },
  });
  const { market, pajamas } = dartoWardrobe(yellow, blue, white, navy);
  const customer = 8;
  const defs: Partial<CharacterDef>[] = [
    {
      skin: "#e8b48c",
      hair: { style: "two block", color: "#6b3a1f" },
      outfit: {
        ...clothes("#8f8c88"),
        legs: { color: "#dcdcdc", shoes: navy },
      },
      hoodie: { strings: white },
      pantsStripe: "#3a3a40",
    },
    {
      hair: { style: "gondrong", color: "#582838" },
      outfit: clothes(pink),
      accessories: [{ kind: "topi", color: yellow }],
    },
    {
      outfit: clothes(white),
      accessories: [{ kind: "kacamata", color: blue }],
    },
    { outfit: clothes(mint), accessories: [{ kind: "peci", color: navy }] },
    market,
    pajamas,
    { outfit: clothes(red), hair: { style: "cepak", color: navy } },
    {
      accessories: [{ kind: "peci", color: navy }],
      outfit: {
        ...clothes(navy),
        torso: { kind: "coat", color: navy, trim: yellow },
      },
    },
    // The barber's customer is a different resident, including at the festival.
    {
      skin: "#d9a07a",
      hair: { style: "mangkok", color: "#221823" },
      outfit: clothes(purple),
    },
  ];
  const cast = defs.map((def, i) => {
    const a = person(i + 42, "smile", def);
    root.add(a.root);
    const shadow = shape(root, tube, "#50627d", 0, 0.035, 0, 0.84, 0.01, 0.48);
    const nums = ["0", "1", "2", "3", "−1", "SALDO NGGAK CUKUP"].map((s, k) =>
      sign(
        root,
        s,
        0,
        0,
        0,
        k === 5 ? 2.17 : 0.84,
        0.53,
        k === 4 ? red : k === 0 ? stone : navy,
        k === 5 ? yellow : white,
      ),
    );
    const parts: [T.Mesh, T.Material | T.Material[]][] = [];
    a.root.traverse((o) => {
      if (o instanceof T.Mesh && !o.material.map) parts.push([o, o.material]);
    });
    return { a, shadow, nums, parts };
  });
  const bag = group(cast[1].a.handAnchor("L"), 0, -0.57, 0);
  box(bag, white, 0, -0.3, 0, 1.78, 1.54, 1.18);
  box(bag, navy, 0, 0.48, 0, 1.55, 0.04, 1);
  for (const j of [-1, 1])
    put(
      bag,
      new T.Mesh(new T.TorusGeometry(0.46, 0.08, 6, 15), mat(white)),
      j * 0.44,
      0.55,
      0,
    );
  sign(bag, "?", 0, -0.26, 0.64, 0.72, 0.79, pink);
  const helmet = group(root);
  shape(
    helmet,
    new T.SphereGeometry(1, 24, 12, 0, pi * 2, 0, pi / 2),
    yellow,
    0,
    0,
    0,
    0.83,
    0.76,
    0.84,
  );
  box(helmet, navy, 0, 0, 0.46, 1.7, 0.13, 1);
  const tissue = box(root, white, 0, 0, 0, 0.76, 0.58, 0.12);
  const scissors = group(root);
  const blades = [-1, 1].map((j) => {
    const g = group(scissors);
    box(g, white, 0, 0.18, 0, 0.08, 0.77, 0.08);
    disc(g, red, 0, -0.28, 0, 0.13, 0.1);
    return g;
  });
  const cash = sign(root, "Rp", 0, 0, 0, 0.64, 0.38, mint, navy);
  const confetti = Array.from({ length: 36 }, (_, i) =>
    box(root, palette[i % 6], 0, 0, 0, 0.09, 0.19, 0.035),
  );
  const sets = [
    cash,
    ...confetti,
    clinic,
    bed,
    stall,
    barber,
    bank,
    party,
    machine,
    gate,
    pipe,
    fruit,
    helmet,
    tissue,
    scissors,
  ];
  function update(time: number, camera: T.Camera) {
    const t = time >= 140.68 ? 0 : time,
      p = (a: number, b: number) => cl((t - a) / (b - a));
    for (const obj of [...sets, ...hearts, ...candy]) obj.visible = false;
    for (const { a, shadow, nums } of cast) {
      a.root.visible = shadow.visible = false;
      nums.forEach((q) => (q.visible = false));
    }
    town.visible = true;
    bag.visible = t >= 58.54;
    bag.rotation.x = 1.55;
    machine.rotation.z = 0;
    door.position.y = 0;
    const u = (a: number, b: number) => {
      const k = p(a, b);
      return k * k * (3 - 2 * k);
    };
    // The town loses its warmth with the hearts. The alarm colours the shutter,
    // then the fountain restores daylight as the hearts reach their owners.
    const drained = u(74.02, 77.88) * (1 - u(112.58, 121.16));
    const pulse =
      u(90.44, 91.08) *
      (1 - u(105.54, 106.62)) *
      (0.5 + 0.5 * sin((t - 90.44) * 7));
    fill.color.copy(sky).lerp(cold, drained);
    fill.intensity = 1.85 - 0.46 * drained;
    key.color
      .copy(sun)
      .lerp(dusk, drained)
      .lerp(warning, 0.66 * pulse);
    key.intensity =
      2.05 -
      0.67 * drained +
      0.84 * pulse +
      1.32 * u(112.58, 113.08) * (1 - u(113.08, 115.3));
    const steps = (a: number, b: number, s = 1) => (t >= a && t < b ? s : 0);
    const hand = (i: number, side: "L" | "R") =>
      cast[i].a.handAnchor(side).getWorldPosition(new T.Vector3());
    const jump = (a: number, b: number, h: number) =>
      4 * h * p(a, b) * (1 - p(a, b));
    function follow(
      i: number,
      side: number,
      high: number,
      d: number,
      eye = 2,
      lead = 0,
    ) {
      const pos = cast[i].a.root.position;
      cam(pos.x + lead, eye, d, side, high, pos.z);
    }

    machine.position.x = 0;
    function cam(
      x: number,
      y: number,
      d: number,
      side = 0,
      high = 0.34,
      z = 0,
    ) {
      camera.position.set(x + side, y + high, z + d);
      camera.lookAt(x, y, z);
    }
    function act(
      n: number,
      x: number,
      z: number,
      f: string,
      num = -1,
      l = 10,
      r = 12,
      yaw = 0,
      run = 0,
      y = 0,
      size = n === 1 ? 0.75 : 1,
      gaze = 0,
      tilt = 0,
      bend = 0,
    ) {
      const { a, shadow, nums, parts } = cast[n],
        rock = num === 0,
        b = rock ? 0 : sin(t * 3 + n) * 0.44;
      a.root.visible = shadow.visible = true;
      shadow.position.set(x, 0.04, z);
      a.root.position.set(x, y, z);
      a.root.scale.setScalar(PS * size);
      a.root.rotation.y = yaw;
      // R15 parents both hip joints to the leaning torso. Cancel its pitch
      // at the hips to keep the legs vertical and the soles on the ground.
      const phase = t * (run > 1 ? 12 : 7.5) + n * 1.7;
      const gait = walk(phase, run);
      const lean = rock ? 0 : bend;
      a.setPose({
        ...gait,
        "L.hipPitch": gait["L.hipPitch"] + lean,
        "R.hipPitch": gait["R.hipPitch"] + lean,
        "L.knee": run ? gait["L.knee"] : 0,
        "R.knee": run ? gait["R.knee"] : 0,
        "L.shoulderPitch": l + b * 6 + run * 32 * sin(phase),
        "R.shoulderPitch": r - b * 5 - run * 32 * sin(phase),
        "L.shoulderRoll": 10,
        "R.shoulderRoll": 10,
        "L.elbow": l > 40 ? 18 : 7,
        "R.elbow": r > 40 ? 18 : 7,
        headYaw: rock ? 0 : gaze + 2 * b,
        headRoll: 0,
        torsoPitch: lean,
        headPitch: rock ? 0 : tilt * 0.62 - lean * 0.45,
        rootY: run ? 0.09 * run * Math.abs(sin(phase)) : 0,
      });
      face(a, f);
      for (const [mesh, m] of parts) mesh.material = rock ? mat(stone) : m;
      if (num >= 0) {
        const tag = nums[num];
        tag.visible = true;
        tag.position.set(x, y + size * 3.82 + 0.06 * b, z + 0.55);
      }
    }
    function heart(i: number, x: number, y: number, z: number, r = 0.44) {
      const h = hearts[i];
      h.visible = true;
      h.scale.setScalar(r);
      h.position.set(x, y, z);
      h.rotation.set(0, 0.44 * sin(t * 5 + i), 0.22 * sin(t * 5 + i * 3));
    }
    function sweet(i: number, x: number, y: number, z: number) {
      const h = candy[i];
      h.visible = true;
      h.position.set(x, y, z);
      h.rotation.z = t * 6 + i;
    }
    // A crossing outside the clinic. The family turns as the smaller child catches up.
    if (t < 7.66) {
      clinic.visible = true;
      const k = p(0, 4.2),
        catchup = p(0.85, 5.64),
        turn = u(3.6, 5.1);
      act(
        3,
        -4.4 + 6.2 * k,
        -1.25 + 2.6 * k,
        "happy",
        3,
        22,
        66,
        1.08 - 2.15 * turn,
        steps(0, 4.2, 0.72),
        0,
        1,
        -15,
        14,
      );
      act(
        1,
        -2.25 + 4 * k,
        0.34 + 2.9 * k,
        "laugh",
        3,
        46,
        10,
        1 - 2.56 * turn,
        steps(0, 4.2, 0.85),
        jump(2, 2.63, 0.45),
      );
      act(
        0,
        -6 + 5.35 * catchup,
        -0.26 + 2.34 * catchup,
        t < 5.54 ? "smile" : "confused",
        t >= 5.54 ? 4 : -1,
        22 + 70 * u(5.6, 6.4),
        22 + 62 * u(5.6, 6.4),
        1.16 - 0.7 * u(4.6, 6.2),
        steps(0.85, 5.64, 0.76),
        0,
        0.82,
        16,
        -12,
      );
      act(
        2,
        3.85 - 1.45 * p(0, 3.7),
        -1.45,
        "happy",
        3,
        48,
        19,
        -1.56 + 2.8 * u(3.45, 5.6),
        steps(0, 3.7, 0.65),
      );
      if (t < 3.36) {
        cam(
          -2.58 + 4.12 * k,
          2.43,
          13.6 - 1.6 * k,
          -2.8 + 3 * k,
          3.3 - 3 * k,
          1.12,
        );
        for (let i = 0; i < 3; i++)
          heart(
            i,
            -2.25 + 4 * k + (i - 1) * 0.68,
            2.87 + 0.24 * sin(i + t * 4),
            0.98 + 2.9 * k,
            0.48 * u(0.9 + i * 0.37, 1.18 + i * 0.37),
          );
      } else if (t < 5.54) follow(0, 4.8, 1.62, 9, 2, 0.74);
      else cam(-0.14, 2.18, 9.8, -3 + 2 * u(5.54, 7.66), 0.5, 1.91);
    } else if (t < 18.32) {
      clinic.visible = true;
      const reach = u(7.66, 9),
        wipe = u(8.55, 9.22) * (1 - u(12.35, 13.38)),
        back = u(12.43, 13.87),
        dad = p(11.58, 14.85);
      act(
        0,
        -0.5 - 0.64 * back,
        0.48 + 0.84 * back,
        t < 12.5 ? "confused" : t < 15.46 ? "shock" : t < 16.36 ? "confused" : "grimace",
        4,
        15 + 52 * back * (1 - u(13.88, 14.68)) + 33 * u(15.64, 16.18),
        16 + 44 * u(16.1, 16.68),
        0.98 - 2.14 * u(13.2, 14.64),
        steps(12.43, 13.87, 0.5),
        0,
        0.78,
        0,
        -10 - 4 * u(14.35, 14.8),
        -4 * wipe,
      );
      act(
        2,
        3.5 - 2.25 * reach + 1.44 * back,
        -1.1 + 1.59 * reach,
        t < 11.92 ? "smile" : "shock",
        -1,
        14 + 80 * wipe + 12 * sin(t * 12) * wipe,
        13,
        -1.51,
        steps(7.66, 9) + steps(12.43, 13.87, 0.6),
        0,
        1,
        0,
        14,
        9 * wipe,
      );
      act(
        3,
        -4.6 + 1.54 * dad,
        -1.4 + 2.72 * dad,
        t < 16.36 ? "confused" : "laugh",
        -1,
        16 + 43 * u(14.35, 15.34) * (1 - u(15.55, 16.45)),
        12 + 48 * u(15.76, 16.4) * (1 - u(17.05, 17.87)),
        0.81 + 0.55 * dad,
        steps(11.58, 14.85, 0.61),
        jump(16.36, 17.08, 0.27),
        1,
        -15,
        9 + 5 * jump(14.36, 15.24, 1),
        0,
      );
      if (t < 13.36) {
        tissue.visible = true;
        tissue.position.copy(hand(2, "L"));
        tissue.position.x -= 0.12;
        tissue.rotation.z = sin(t * 12) * 0.34;
      }
      if (t < 9.32) cam(0.52, 2.22, 11, 4 - 3 * reach, 2.62);
      else if (t < 11.56) cam(0.12, 2.27, 8.8, -2.7, 1.3, 0.56);
      else if (t < 14.24) cam(-0.26, 2.3, 11.4, 3, 2.8, 0.76);
      else if (t < 16.1) cam(-2.1, 2.12, 11.25, 0.35, 0.25, 1.2);
      else cam(-1.35, 2.38, 10.7, 3.72, -0.34, 1.36);
    } else if (t < 30) {
      const home = (t >= 20.1 && t < 22.02) || (t >= 23.84 && t < 25.66);
      const drop = t < 20.1 ? 19.08 : 23.36,
        fall = u(drop - 0.6, drop),
        impact = u(drop, drop + 0.4);
      stall.visible = !home;
      bed.visible = home;
      town.visible = !home;
      if (home) {
        const second = t >= 23.84,
          start = second ? 23.84 : 20.1,
          dt = t - start;
        const rise = u(start + 0.21, start + 0.84),
          turn = u(start + 0.83, start + 1.37);
        const bend = u(start + 1.11, start + 1.44),
          stand = second ? u(start + 1.44, start + 1.81) : 0;
        const torso =
          -80 + 80 * rise + 9 * sin(pi * rise) + 12 * sin(pi * stand);
        const who = second ? 5 : 4;
        // Pivot at the hips. Compensate both thighs for the torso rotation
        // so the legs stay on the mattress until the knees reach the edge.
        const x = 0.92 * turn + 0.78 * stand,
          hip = 1.34 + 0.09 * stand - 0.13 * sin(pi * stand);
        act(
          who,
          x,
          0,
          dt < 0.23
            ? "sleepy"
            : dt < 0.78
              ? "shock"
              : second
                ? "angry"
                : "confused",
          second ? 1 : 2,
        );
        const { a, shadow, nums } = cast[who];
        shadow.visible = false;
        a.root.position.y = hip - 2.24 * PS;
        a.root.rotation.y = turn * 1.55;
        const lift = sin(pi * rise),
          reach = 36 * lift + 9 * turn;
        a.setPose({
          torsoPitch: torso,
          headPitch: 11 * lift - 4 * turn,
          headYaw: 22 * sin(turn * pi),
          "L.hipPitch": torso + 90 - 90 * stand,
          "R.hipPitch": torso + 90 - 90 * stand,
          "L.knee": bend * 90 * (1 - stand),
          "R.knee": bend * 90 * (1 - stand),
          "L.shoulderPitch": reach,
          "R.shoulderPitch": reach + 11 * rise,
          "L.elbow": 15 + 19 * lift,
          "R.elbow": 14 + 26 * lift,
          "L.shoulderRoll": 9,
          "R.shoulderRoll": 9,
        });
        quilt.scale.z = 1.68 - 1.24 * u(start + 0.31, start + 0.97);
        quilt.scale.y = 1.32 - 0.59 * u(start + 0.65, start + 1.02);
        const tag = nums[second ? 1 : 2];
        tag.position.set(
          x,
          hip + 1.67 + 1.06 * rise + 0.22 * lift,
          -1.69 * (1 - rise),
        );
        cam(
          0.37 + 0.48 * turn,
          1.69 + 0.39 * rise,
          second ? 9.1 : 8.54,
          second ? 3.9 : 5.35 - 1.32 * rise,
          second ? 4.68 : 6.42 - 2.54 * rise,
        );
      } else {
        const chase = p(25.66, 27.93),
          pay = u(28, 29.33);
        const cust = t < 25.66 ? 1.91 + 0.93 * impact : 1.04 + 2.96 * chase;
        act(
          0,
          cust,
          0.66,
          t < drop ? "happy" : "shock",
          -1,
          48 + 29 * pay,
          22,
          -1.09 + 2.46 * u(23.4, 23.83) - 2.68 * u(27.26, 28.07),
          t < 25.66 ? steps(drop, drop + 0.4) : steps(25.66, 27.93, 0.78),
          jump(drop, drop + 0.48, 0.35),
        );
        if (t < 25.66) {
          act(
            4,
            -0.26 + 0.38 * fall,
            0,
            fall > 0.33 ? "shock" : "smile",
            t < 22 ? 3 : 2,
            76,
            38,
            0.73,
            0,
            -0.85 * impact,
            1,
            14,
            -28 * fall,
            31 * impact,
          );
          fruit.visible = true;
          fruit.position.set(
            0.09 + 0.8 * impact,
            6.2 - 2.47 * fall ** 2 + 0.49 * sin(impact * pi) - 0.47 * impact,
            0.28 + 0.73 * impact,
          );
          fruit.rotation.z = fall * 3 + impact * 4;
          heart(0, 0.2 - 0.8 * impact, 2.43 + 3 * impact, 0.91, 0.59 * impact);
          cam(0.67, 2.82, 12.6 - 1.8 * fall, t < 22 ? -3 : 3.4, 1.08);
        } else {
          act(
            5,
            -0.94 + 2.69 * chase,
            0,
            "angry",
            1,
            22,
            64 + 19 * pay,
            1.22,
            steps(25.66, 27.93, 1.12),
          );
          cash.visible = t > 27.66;
          cash.position.copy(hand(0, "L")).lerp(hand(5, "R"), pay);
          cash.position.z += 0.2;
          if (t < 27.66) follow(5, 3, 1.6, 11, 2, 1.1);
          else cam(2.86, 2.09, 11.9, -3 + 4 * pay, 2.4, 0.7);
        }
      }
    } else if (t < 40.5 || (t >= 77.88 && t < 80.74)) {
      barber.visible = true;
      const disaster = t > 70,
        walkIn = p(33.94, 37.97),
        zero = (t >= 31.22 && t < 33.94) || t >= 79.88;
      const pos = t < 33.94 ? 0.83 : -5.3 + 6.13 * walkIn,
        cut = t >= 37.93;
      act(
        customer,
        pos,
        0.12,
        zero ? "shock" : "confused",
        zero ? 0 : 1,
        24,
        28,
        1.57 - 1.72 * u(37.54, 38.25) - 1.06 * (t < 33.94 ? 1 : 0),
        steps(33.94, 37.97, 0.88),
      );
      const approach = u(30, 32.03),
        snip = t >= 78.5 ? 0 : sin(t * 19);
      act(
        6,
        t < 33.94 ? -3.24 + 2.19 * approach : -1.09,
        -0.19,
        disaster || zero ? "shock" : "happy",
        t >= 78.5 ? 0 : -1,
        zero ? 84 : 18,
        cut ? 115 + snip * 6 : 76,
        1.38,
        steps(30, 32.03, 0.71),
        0,
        1,
        8,
        -11,
        cut ? 13 : 0,
      );
      if (t >= 33.94) {
        helmet.visible = true;
        helmet.position.set(pos, 3.34 + 1.68 * (1 - u(36.62, 37.65)), 0.12);
        if (cut) {
          scissors.visible = true;
          scissors.position.copy(hand(6, "R"));
          scissors.position.y += 0.25;
          scissors.rotation.z = -1.2;
          blades.forEach(
            (g, i) => (g.rotation.z = (i ? 1 : -1) * (0.32 + 0.21 * snip)),
          );
        }
      }
      if (t < 31.92) cam(-0.4, 2.2, 11.8, 3, 1.68);
      else if (t < 33.94) cam(0.16, 2.24, 10.6, -3.2, 2.5);
      else if (t < 38.2) follow(customer, 4.3, 1.6, 10.4, 2.3, 0.47);
      else
        cam(
          disaster ? -0.73 + 1.43 * u(78.5, 79.88) : 0,
          2.6,
          10.48,
          disaster ? -3 : 2.4,
          disaster ? 0.51 : 2.8,
        );
    } else if (
      t < 63.68 ||
      (t >= 95.3 && t < 110.1) ||
      (t >= 112.58 && t < 115.3)
    ) {
      const end = t >= 95.3,
        training = t >= 49.3 && !end;
      machine.visible = true;
      gate.visible = end;
      bank.visible = !end;
      modes.forEach((s, i) => (s.visible = i === (end ? 2 : training ? 1 : 0)));
      door.position.y = 3.9 * (1 - u(97.1, 98.74));
      alarm.material = mat(sin(t * 16) > 0 ? red : yellow);
      if (t < 49.3) {
        // Join the queue, step up to the scanner and turn back to the children.
        const k = p(40.5, 45.18),
          leave = p(47.52, 49.3);
        act(
          3,
          -5.6 + 5.34 * k - 1.7 * leave,
          -0.56 + 0.56 * k + 2.64 * leave,
          "smile",
          t < 46.5 ? 3 : 2,
          38,
          20,
          1.45 - 2.25 * u(47.22, 48),
          steps(40.5, 45.18, 0.74) + steps(47.52, 49.3),
        );
        act(
          0,
          -7 + 4.45 * k,
          -0.68,
          t < 46 ? "smile" : "shock",
          4,
          41,
          20,
          1.29,
          steps(40.5, 45.18, 0.7),
          0,
          1,
          8,
          -8,
        );
        act(
          1,
          -7.88 + 4.8 * k,
          1.23,
          "happy",
          3,
          72,
          16,
          1.38,
          steps(40.5, 45.18, 0.84),
          jump(46.4, 47.16, 0.44),
        );
        if (t < 42.62) follow(3, 3.2, 3.83, 12, 2.53, -0.82);
        else if (t < 44.62) cam(-1.18, 2.9, 14, -3.5, 3.6);
        else if (t < 46.94) cam(-0.44, 2.53, 10.7, -2.4, 0.16);
        else cam(0.5, 3.32, 10.5, 2.1, 2.33);
      } else if (training) {
        const step = p(49.3, 50.96),
          bounce = u(51.66, 52.73),
          reach = u(59.94, 61.7),
          kid = p(53.05, 56.4),
          scoop = u(55.3, 56.48) * (1 - u(57.2, 58.4));
        act(
          0,
          -2.55 + 2.29 * step - 2.46 * bounce + 0.87 * reach,
          -0.68 + 0.68 * step + 0.36 * bounce,
          t < 51.66 ? "happy" : t < 57 ? "shock" : "confused",
          4,
          18 + 97 * bounce - 90 * u(53.4, 54.7) + 51 * reach,
          20 + 96 * bounce - 97 * u(53.4, 54.7),
          1.31 - 0.78 * bounce + 0.47 * u(54.5, 56.5) + 0.15 * reach,
          steps(49.3, 50.96, 0.82) +
            steps(51.66, 52.73, 1.16) +
            steps(59.94, 61.7, 0.45),
          jump(51.66, 52.78, 0.62),
          1,
          0,
          17 * reach,
        );
        act(
          1,
          -3.08 + 3.44 * kid - 0.43 * reach,
          1.23 + 0.46 * kid,
          "laugh",
          -1,
          18 + 57 * reach,
          18 + 29 * kid,
          -0.65 + 1.95 * (1 - kid) - 0.54 * reach,
          steps(53.05, 56.4, 0.87) + steps(59.94, 61.7, 0.46),
          jump(61.7, 62.45, 0.42),
          0.75,
          -12,
          18 * scoop - 19 * reach,
          36 * scoop,
        );
        bag.rotation.x = 1.55 * reach;
        if (t < 51.66) cam(-0.85, 2.53, 11.7, 2.74 - 4.2 * step, 1.45);
        else if (t < 54.12) cam(-0.44 - 1.08 * bounce, 2.58, 11.35, -4, 1.63);
        else if (t < 56.92) follow(1, 3, 3.8, 10, 1.45, -0.47);
        else if (t < 60.08) cam(-0.71, 2.36, 12.8, -2.86, 2.08, 0.83);
        else cam(-0.86, 1.87, 9.7, 2.48 - 3 * reach, 0.81, 1.32);
        for (let i = 0; i < 24; i++) {
          const fire = p(51.66 + i * 0.028, 52.53 + i * 0.028),
            down = p(52.53 + i * 0.028, 53.55 + i * 0.044);
          if (t < 58 + i * 0.042) {
            if (t < 56.4 + i * 0.053)
              sweet(
                i,
                1.4 +
                  0.37 * sin(i * 3.4) -
                  fire * 3.49 +
                  down * (2 + 0.73 * sin(i)),
                3.32 +
                  i * 0.08 -
                  fire * (1.17 + i * 0.054) +
                  0.75 * sin(fire * pi) -
                  down * (2 + i * 0.026) +
                  0.41 * sin(pi * down),
                0.24 + fire * 0.69 + down * (0.62 + 0.48 * sin(4 * i)),
              );
          } else sweet(i, 1.4 + 0.38 * sin(i), 3.32 + i * 0.08, 0.28);
        }
      } else {
        // Clear the petrified crowd, reach the shutter too late, double back to the side window.
        const sprint = p(95.3, 98.31),
          sidestep = p(100.58, 102.04),
          press = u(103.3, 104.75),
          blast = u(112.58, 113.37);
        act(
          0,
          -8.2 + 6.16 * sprint + 0.79 * sidestep + 1 * press - 1.73 * blast,
          3.15 - 3.48 * sprint + 0.33 * sidestep + 0.86 * blast,
          t < 102 ? "shock" : "grimace",
          4,
          21 + 78 * u(97.44, 98.19) - 66 * sidestep + 74 * blast,
          12 + 69 * u(97.44, 98.19) - 64 * sidestep + 79 * blast,
          2.1 + 0.91 * u(97.49, 98.43) - 1.52 * u(99.52, 100.97) - 0.79 * blast,
          steps(95.3, 98.31, 1.38) +
            steps(100.58, 102.04, 0.73) +
            steps(103.3, 104.28, 0.48),
          jump(97.66, 98.54, 0.45) + jump(112.58, 113.54, 0.54),
          1,
          0,
          -19 * blast,
        );
        act(6, -4.7, 0.06, "shock", 0, 95, 30, 1.14);
        act(3, -7.61, 1.1, "shock", 0, 84, 52, 0.43);
        if (t < 97.1) follow(0, -3.46, 3.78, 12.8, 2, 1);
        else if (t < 98.74) cam(-2.17, 2.47, 11.3, -4.42, 3.85);
        else if (t < 100.58) cam(-0.74, 2.16, 11.3, 3.2, 0.38);
        else if (t < 103.3)
          cam(-1.19 + 1.92 * sidestep, 2.24, 10.72, -2.5, 2.76);
        else if (t < 105.54) cam(-0.13, 2.27, 10.22, -2.16, 0.39);
        else if (t < 106.62) cam(-0.29, 2.71, 9.78, 2.45, 3.88);
        else if (t < 110.1)
          cam(
            0.32,
            2.75 + 1.2 * u(106.62, 108.28),
            11,
            -3.15 + 4 * u(106.62, 110.1),
            0.8,
          );
        else cam(0.3, 2.76 + 2.7 * u(112.58, 115.3), 13.6, -4.1, -1.27);
      }
      machine.rotation.z = t >= 106.62 && t < 109.46 ? 0.044 * sin(t * 38) : 0;
      if (!training && t < 112.58) {
        for (let i = 0; i < 6; i++) {
          const v = (i / 6 + t * 0.49 - 2.13 * Math.max(0, t - 109.04)) % 1;
          heart(i, 1.4 + 0.28 * sin(i * 4), 3.24 + v * 2, 0.32, 0.38);
        }
        if (!end && t > 46.04)
          heart(
            6,
            -0.32 + 1.72 * p(46.04, 47.57),
            2.79 + 2 * p(47.57, 48.7),
            0.82,
            0.55,
          );
      } else if (!training)
        for (let i = 0; i < 56; i++) {
          const v = ((t - 112.58) * 0.76 + i / 56) % 1;
          heart(
            i,
            1.4 + sin(i * 43) * v * 4,
            2.64 + v * 5,
            0.88 + sin(i) * v * 2,
            0.24 + 0.33 * v,
          );
        }
    } else if (t < 77.88) {
      party.visible = true;
      const entry = p(63.68, 65.88),
        pull = u(73.42, 74.14),
        panic = u(74.02, 75.44);
      lever.rotation.z = 0.48 + 0.78 * pull;
      act(
        7,
        -3.7 + 3.7 * entry,
        0,
        t < 74.02 ? "laugh" : "shock",
        -1,
        28 + 104 * entry,
        28 + 78 * u(69.88, 71.42) - 25 * pull,
        1.4 * (1 - u(65.02, 66.28)),
        steps(63.68, 65.88, 0.96),
        jump(74.02, 74.84, 0.43),
        1,
        18 * sin(t * 2),
        18 * pull,
        12 * pull,
      );
      const audience = [3, 6, 1, 0, 2, customer];
      for (let i = 0; i < audience.length; i++) {
        const n = audience[i],
          j = i % 2 ? 1 : -1,
          row = Math.floor(i / 2),
          arrive = p(63.68 + 0.24 * row, 67.2 + 0.24 * row),
          freeze =
            t > 75.2 + i * 0.44 &&
            n !== 0 &&
            n !== 1 &&
            n !== 6 &&
            n !== customer;
        const x = j * (2.36 + row * 0.67 + 0.84 * (1 - arrive) + 0.55 * panic),
          z = 1.56 + 1.95 * row + 3.2 * (1 - arrive) + 0.57 * panic;
        act(
          n,
          x,
          z,
          panic ? "shock" : "happy",
          freeze ? 0 : -1,
          28 + 62 * panic,
          38 + 53 * panic,
          -j * (1.78 + 0.26 * row) + j * panic * 0.68,
          steps(63.68 + 0.24 * row, 67.2 + 0.24 * row, 0.74) +
            steps(74.02, 75.17, 0.53),
          jump(74.05, 75.14, 0.49),
        );
        if (t >= 74.02 && n !== 0)
          for (let k = 0; k < 3; k++) {
            const v = p(
              74.02 + i * 0.28 + k * 0.23,
              75.89 + i * 0.27 + k * 0.23,
            );
            heart(
              i * 3 + k,
              x * (1 - v) + 0.5 * sin(i + 6 * v),
              1.94 + v * 6,
              z * (1 - v),
              0.44 * sin(pi * v),
            );
          }
      }
      confetti.forEach((m, i) => {
        m.visible = t < 74.02;
        m.position.set(
          4.24 * sin(17 * i),
          7 - 7 * ((t * 0.3 + i / 36) % 1),
          2 + 2 * sin(i),
        );
        m.rotation.set(i, t * 3, t * 5 + i);
      });
      if (t < 65.64) follow(7, 1.8, 4.8, 14, 2.48, 0.6);
      else if (t < 67.54) cam(0, 2.1, 16.24, 4.8, 6.81, 1.86);
      else if (t < 69.88) cam(0, 2.1, 15, -2.4, 3.68, 1.63);
      else if (t < 71.42) cam(0, 2.45, 13.8, 1.66, 3.6);
      else if (t < 74.02) cam(0, 1.97, 9.4, -0.34 + 0.56 * pull, 0.12);
      else
        cam(0, 2.41 + 2.76 * panic, 16, -5.5 + 8 * panic, 6.3 - 6 * panic, 2.6);
    } else if (t < 95.3) {
      const offer = u(80.74, 82.27),
        rock = t >= 83.44,
        catchUp = p(81.3, 84.11),
        turn = u(88.74, 90.44),
        dash = p(90.84, 95.3);
      bank.visible = t < 90.44;
      act(
        1,
        1.96 - 1.16 * offer,
        0.86,
        "shock",
        rock ? 0 : 1,
        24 + 54 * offer,
        23,
        -1.06,
        steps(80.74, 82.27, 0.58),
      );
      bag.rotation.x = 1.55 * offer;
      act(
        0,
        -4.42 + 3.47 * catchUp - 6.8 * dash,
        0.16 + 0.42 * catchUp + 2 * dash,
        t < 84.92 ? "shock" : t < 88.74 ? "confused" : "angry",
        t >= 86.26 && t < 88.74 ? 5 : 4,
        17 + 65 * catchUp * (1 - turn),
        24 + 56 * u(83.1, 84.7) * (1 - turn),
        0.89 - 2.2 * turn,
        steps(81.3, 84.11, 0.96) + steps(90.84, 95.3, 1.24),
        0,
        1,
        0,
        17 * (1 - turn),
        11 * offer * (1 - turn),
      );
      act(3, -2.84, -1.41, "shock", 0, 116, 44, 0.71);
      act(2, 2.8, -1.35, "shock", 0, 84, 27, -0.76);
      if (t < 83.44)
        heart(
          0,
          0.8 + 1.3 * p(82.02, 83.44),
          1.93 + 4 * p(82.02, 83.44),
          1,
          0.4 * u(82.02, 82.46),
        );
      if (t < 82.86) cam(0.36, 2, 12.84, 3.5, 3.44, 0.7);
      else if (t < 84.92) cam(0.23, 1.71, 9.21, -2.1, 0.4, 1.12);
      else if (t < 86.26) cam(-0.34, 2.05, 11.4, 4.18, 4.39, 0.64);
      else if (t < 88.74) cam(-0.57, 2.82, 9.75, 3, 1.7, 0.69);
      else if (t < 90.44) cam(-0.04, 2.11, 12.36, -2.1, 1.72, 0.64);
      else {
        gate.visible = true;
        door.position.y = 3.9;
        alarm.material = mat(sin(t * 17) > 0 ? yellow : red);
        for (let i = 0; i < 12; i++)
          heart(i, -1 + 1.54 * sin(i), ((i / 12 + t * 0.68) % 1) * 3.6, -1.44);
        if (t < 91.8) cam(-1, 3.76, 10, -3.4, 0.68);
        else follow(0, -4.24, 2.4, 11.5, 2, -0.51);
      }
    } else if (t < 112.58) {
      pipe.visible = true;
      cam(4.3 - 8.6 * p(110.1, 112.58), 2.06, 9.5, 2, 1.3);
      for (let i = 0; i < 22; i++)
        heart(i, 12 - 24 * ((i / 22 + t * 0.42) % 1), 1.8, 1.44, 0.61);
    } else if (t < 121.16) {
      bank.visible = true;
      const descend = u(115.3, 119.4);
      cam(
        0,
        7.4 - 5 * descend,
        16 - 2 * descend,
        4.7 - 8 * descend,
        -1 + 5 * descend,
        1.26,
      );
      const saved = [3, 6, 2, customer, 1];
      saved.forEach((n, i) => {
        const x = [-2.84, 2.91, 2.36, -2.69, 0.8][i],
          z = [-1.41, -1.35, 2.84, 2.84, 0.86][i],
          landing = 118.66 + i * 0.61;
        const wake = t >= landing;
        act(
          n,
          x,
          z,
          wake ? "happy" : "shock",
          wake ? 3 : 0,
          n === 1 ? 78 : 104,
          n === 1 ? 23 : 70,
          x > 0 ? -1.06 : 0.94,
          0,
          jump(landing, landing + 0.72, 0.33),
        );
        for (let k = 0; k < 10; k++) {
          const v = u(landing - 3.6 + k * 0.12, landing + k * 0.04);
          heart(
            i * 10 + k,
            x + (1 - v) * 6.7 * sin(41 * i + k),
            2.13 + (1 - v) * (6 + k * 0.36),
            z + (1 - v) * 4 * sin(k * 3 + i),
            0.54 * (1 - u(landing - 0.24, landing + 0.26)),
          );
        }
      });
    } else {
      // Match the frozen hand, run in, hug, inspect the bag, then walk home together.
      const wake = u(121.16, 122.24),
        run = p(121.16, 123.76),
        hug = u(123.23, 123.87) * (1 - u(124.44, 125.37)),
        check = u(124.88, 126.76) * (1 - u(127.78, 128.64)),
        ask = u(127.78, 129.56);
      const home = p(131.42, 140.68),
        give = u(133.84, 135.36) * (1 - u(136.6, 137.42));
      const x = -5.76 + 5.27 * run - 0.87 * ask + 9.1 * home,
        z = 0.31 + 3.24 * home;
      const kid = 0.8 - 0.32 * hug - 0.72 * ask + 9.1 * home;
      bank.visible = t < 131.42;
      act(
        1,
        kid,
        0.86 + 3.84 * home,
        t < 121.96
          ? "shock"
          : t < 127.78
            ? "happy"
            : give > 0.4
              ? "laugh"
              : "angry",
        t < 121.96 ? 0 : -1,
        78 + 15 * sin(t * 12) * wake * (1 - run) - 28 * check,
        23 + 64 * hug + 55 * ask,
        -1.06 -
          0.56 * hug +
          1.17 * check +
          2.26 * u(130.6, 131.88) -
          0.64 * give,
        steps(127.78, 129.56, 0.52) + steps(131.42, 140.68, 0.87),
        jump(127.78, 128.46, 0.32),
        0.75,
        -26 * home,
        31 * check - 12 * ask,
        16 * check,
      );
      bag.rotation.x = 1.55 + 0.84 * check;
      act(
        0,
        x + 0.25 * hug,
        z,
        t < 126.76 ? "happy" : "grimace",
        4,
        16 + 71 * hug + 63 * give,
        22 + 64 * hug + 47 * ask * (1 - home),
        1.42 - 0.33 * ask - 0.5 * give,
        steps(121.16, 123.76, 1.25) +
          steps(127.78, 129.56, 0.65) +
          steps(131.42, 140.68, 0.77),
        0,
        1,
        0,
        17,
        18 * hug,
      );
      if (t >= 131.42) {
        const dad = p(135.2, 138.82);
        act(
          3,
          9.44 - 3.14 * dad,
          1.36 + dad,
          "laugh",
          -1,
          22 + 89 * dad,
          19 + 56 * dad,
          -1.29 + 2.1 * u(138.22, 140.68),
          steps(135.2, 138.82, 0.71),
        );
        for (let i = 0; i < 10; i++) {
          const v = p(134.41 + 0.16 * i, 135.3 + 0.16 * i);
          if (v > 0 && v < 1) {
            const pt = hand(0, "L").lerp(
              bag.getWorldPosition(new T.Vector3()),
              v,
            );
            sweet(i, pt.x, pt.y + sin(v * pi) * 0.92, pt.z + 0.18);
          }
        }
      }
      if (t < 122.24) cam(0.64, 1.72, 9.75, -3.16, 0.82, 0.91);
      else if (t < 123.66) follow(0, -3.8, 2.48, 11.81, 1.87, 1.07);
      else if (t < 124.88) cam(0.22, 1.86, 9.96, 3.57 - 5 * hug, 1.14, 0.84);
      else if (t < 126.76) cam(0.42, 1.7, 9.8, 3.67, 4.78, 1.12);
      else if (t < 128.34) cam(0.14, 1.94, 10.2, -2.31, 0.64, 0.78);
      else if (t < 131.42) cam(-0.66, 2.14, 11.8, 3.63, -0.29, 0.63);
      else if (t < 134.46) follow(0, 4.5, 2.7, 12.61, 2.22, 1.25);
      else if (t < 137.4) follow(0, -2.84, 3.24, 11.27, 2.05, 1);
      else follow(0, 4.46, 2 + 2.61 * home, 14, 2.44, 0.62);
    }
    for (const c of cast)
      for (const n of c.nums)
        if (n.visible) n.quaternion.copy(camera.quaternion);
  }
  return { root, update };
}
