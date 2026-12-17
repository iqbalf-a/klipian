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
  root.add(new T.HemisphereLight(TONE.hemiSky, "#ffdfc9", 1.85));
  put(root, new T.DirectionalLight("#fff3da", 2.05), 6, 10, 5);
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
  box(bed, wood, 0, 0.38, 0, 3.6, 0.76, 3);
  box(bed, white, 0, 0.85, 0, 3.56, 0.28, 3);
  box(bed, pink, 0, 1.23, 1, 3.65, 0.64, 1.25);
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
    { hair: { style: "cepak", color: "#512414" }, outfit: clothes(yellow) },
    {
      hair: { style: "cepak", color: "#512414" },
      outfit: {
        ...clothes(blue),
        torso: { kind: "stripes", color: blue, color2: white, bands: 5 },
      },
    },
    { outfit: clothes(red), hair: { style: "cepak", color: navy } },
    {
      accessories: [{ kind: "peci", color: navy }],
      outfit: {
        ...clothes(navy),
        torso: { kind: "coat", color: navy, trim: yellow },
      },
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
  const sets = [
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
      w = sin(t * 4),
      p = (a: number, b: number) => cl((t - a) / (b - a));
    for (const obj of [...sets, ...hearts, ...candy]) obj.visible = false;
    for (const { a, shadow, nums } of cast) {
      a.root.visible = shadow.visible = false;
      nums.forEach((q) => (q.visible = false));
    }
    bag.visible = t >= 60;
    bag.rotation.x = t >= 124.88 ? 1.86 : 1.55;
    machine.position.x = 0;
    function cam(
      x: number,
      y: number,
      d: number,
      side = 0.34 * sin(t * 1.7),
      high = 0.34,
      z = 0,
    ) {
      camera.position.set(x + side, y + high, z + d + 0.13 * sin(t * 3));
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
    ) {
      const { a, shadow, nums, parts } = cast[n],
        rock = num === 0,
        b = rock ? 0 : w;
      a.root.visible = shadow.visible = true;
      shadow.position.set(x, 0.04, z);
      a.root.position.set(x, y, z);
      a.root.scale.setScalar(PS * size);
      a.root.rotation.y = yaw;
      a.setPose({
        ...walk(t * 14, run),
        "L.shoulderPitch": l + b * 6 + run * 40 * sin(t * 14),
        "R.shoulderPitch": r - b * 5 - run * 40 * sin(t * 14),
        "L.shoulderRoll": 10,
        "R.shoulderRoll": 10,
        "L.elbow": l > 40 ? 18 : 7,
        "R.elbow": r > 40 ? 18 : 7,
        headYaw: rock ? 0 : 7 * sin(t * 3 + n),
        headRoll: 5 * b,
        headPitch: rock ? 0 : 4 * sin(t * 6),
        rootY: run ? 0.22 * Math.abs(sin(t * 14)) : 0.04 * (1 + b),
      });
      face(a, f);
      for (const [mesh, m] of parts) mesh.material = rock ? mat(stone) : m;
      if (num >= 0) {
        const tag = nums[num];
        tag.visible = true;
        tag.position.set(x, y + size * 3.82 + 0.06 * b, z + 0.55);
        tag.quaternion.copy(camera.quaternion);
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
    cam(0, 2.2, 9);
    if (t < 3.36) {
      cam(0, 2.45, 10 - 1.8 * p(0, 1.6), 1.2 - 2 * p(0, 3));
      act(1, 0, 0.45, "laugh", 3, 82, 96, 0, 0, 0.12 * Math.abs(w), 0.91);
      for (const j of [-1, 1])
        act(j === 1 ? 4 : 3, 1.59 * j, -0.92, "happy", 3, 42, 36, -0.22 * j);
      for (let i = 0; i < 3; i++)
        heart(
          i,
          (i - 1) * 0.66,
          2.1 + 0.13 * sin(i + t * 6),
          1.54,
          0.52 * p(1.68 + i * 0.34, 1.96 + i * 0.34),
        );
    } else if (t < 18.32) {
      clinic.visible = true;
      const dad = t >= 14.24,
        close = t < 7.66 || (t >= 10.48 && !dad);
      cam(
        dad ? 0.88 : close ? 0 : 0.48,
        dad ? 2.33 : 2.25,
        dad ? 8.7 - 0.9 * p(15, 17) : close ? 6.3 - 1.55 * p(5.5, 6.3) : 8.8,
      );
      act(
        0,
        0,
        0.46,
        t < 5.92 ? "confused" : "shock",
        t > 5.86 ? 4 : -1,
        35,
        45,
        0,
        0,
        0,
        0.78,
      );
      if (t >= 7.66)
        act(
          dad ? 3 : 2,
          1.47,
          -0.4,
          dad ? (t > 16.2 ? "laugh" : "confused") : "shock",
          -1,
          24,
          86,
          -0.59,
        );
      if (t >= 8.38 && t < 13.34) {
        tissue.visible = true;
        tissue.position.set(0.1 + 0.55 * sin(t * 11), 2.84 + 0.11 * w, 1.25);
        tissue.rotation.z = w * 0.3;
      }
    } else if (t < 30) {
      const home = (t >= 20.1 && t < 22.02) || (t >= 23.84 && t < 25.66);
      bed.visible = home;
      stall.visible = !home;
      const hit = t >= 22.02 && t < 23.84;
      cam(0, hit ? 2.85 : 2.34, home ? 8 : hit ? 9.4 : t > 27.66 ? 5.8 : 8.6);
      act(
        t >= 23.84 ? 5 : 4,
        0,
        0,
        hit ? "shock" : home ? "confused" : t >= 27.66 ? "angry" : "smile",
        t < 19.08 ? 3 : t < 23.48 ? 2 : 1,
        t >= 27.66 ? 83 : 14,
        home ? 112 : 30,
        0,
        t >= 25.66 && t < 26.72 ? 1 : 0,
        home ? 1 + Math.abs(w) * 0.23 : 0,
      );
      if (hit) {
        fruit.visible = true;
        fruit.position.set(0, 6.34 - 2.71 * p(22.63, 23.36) ** 2, 0.45);
        fruit.rotation.z = t * 5;
      }
      if (t < 20.1) heart(0, 0, 2.06 + 3 * p(19, 20), 1, 0.58);
    } else if (t < 40.5 || (t >= 77.88 && t < 80.74)) {
      barber.visible = true;
      const disaster = t > 70,
        solo = t < 37.28,
        zero = (t >= 31.22 && t < 33.94) || t >= 79.88;
      cam(
        solo ? 0 : disaster ? -1 + 1.92 * p(78.8, 79.8) : 0,
        2.65,
        solo ? 6.88 : disaster ? 6.7 : 8.65,
      );
      const x = solo ? 0 : 0.96;
      act(5, x, 0, zero ? "shock" : "confused", zero ? 0 : 1);
      if (t >= 37.28) {
        helmet.visible = true;
        helmet.position.set(x, 3.33 + 2 * (1 - p(37.28, 37.85)), 0);
      }
      if (!solo) {
        act(6, -1.11, -0.39, "shock", t >= 78.5 ? 0 : -1, 92, 22, 0.58);
        scissors.visible = true;
        scissors.position.set(0.1, 3.23, 0.85);
        scissors.rotation.z = -1.2;
        blades.forEach(
          (g, i) =>
            (g.rotation.z =
              (i ? 1 : -1) * (0.31 + (t >= 78.5 ? 0 : 0.22 * sin(t * 21)))),
        );
      }
    } else if (
      t < 63.68 ||
      (t >= 95.3 && t < 110.1) ||
      (t >= 112.58 && t < 115.3)
    ) {
      const end = t > 95,
        training = t >= 49.3 && !end,
        kid = t >= 60.08 && !end;
      machine.visible = true;
      gate.visible = end;
      bank.visible = !end;
      modes.forEach((s, i) => (s.visible = i === (end ? 2 : training ? 1 : 0)));
      door.position.y = 3.9 * (1 - p(97.1, 98.74));
      alarm.material = mat(sin(t * 16) > 0 ? red : yellow);
      const running = end && t < 100.58,
        press = end
          ? p(103.3, 104.3)
          : training
            ? p(49.94, 50.96) * (1 - p(51.66, 52.36))
            : p(44.18, 45.18);
      if (running) {
        const u = p(95.3, 97.6);
        cam(-1, 2.43, t < 97.1 ? 8.8 : 7.6, t < 97.1 ? 2.1 : -1);
        act(0, -1, 2.57 - 3 * u, "shock", 4, 20, 20, pi, u < 1 ? 1.3 : 0);
      } else {
        cam(
          t < 44.18
            ? 0
            : kid
              ? -0.92
              : t >= 106.62
                ? 1.34
                : t >= 100.58 && t < 103.3
                  ? 1.27
                  : t >= 51.66 && t < 54.12
                    ? -1
                    : 0.22,
          t < 44.18
            ? 2.92
            : kid
              ? 1.73
              : t >= 106.62
                ? 3.88
                : t >= 46.94 && t < 49.3
                  ? 3.64
                  : 2.55,
          t < 44.18
            ? 12 - 2 * p(40.5, 44)
            : kid
              ? 6.3
              : t >= 106.62
                ? 5.48
                : t >= 51.66 && t < 54.12
                  ? 6.2
                  : t >= 100.58 && t < 103.3
                    ? 5.6
                    : 8.8,
        );
        act(
          kid ? 1 : training || end ? 0 : 3,
          -1.19 + 0.93 * press,
          kid ? 0.7 : 0,
          kid ? "laugh" : training && t > 51.66 ? "shock" : "smile",
          kid ? -1 : training || end ? 4 : t < 46.5 ? 3 : 2,
          kid ? 80 : 25,
          kid ? 70 : 18,
          press * 1.37,
          0,
          kid ? 0.17 * Math.abs(w) : 0,
        );
      }
      machine.rotation.z = t >= 106.62 && t < 109.46 ? 0.044 * sin(t * 38) : 0;
      if (training) {
        for (let i = 0; i < 24; i++) {
          const u = p(51.66 + i * 0.028, 52.45 + i * 0.028);
          if (t < 53.22 + i * 0.028 || t > 58 + i * 0.044)
            sweet(
              i,
              1.4 + 0.48 * sin(i * 3.4) - u * (t > 58 ? 0 : 2.62),
              3.32 +
                i * 0.08 -
                (t > 58 ? 0 : u * (1.17 + i * 0.054)) +
                0.75 * sin(u * pi),
              0.25 + (t > 58 ? 0 : u * 1.05),
            );
        }
      } else if (t < 112.58) {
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
      } else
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
      lever.rotation.z = 0.92 + 0.09 * w;
      cam(
        t > 69.88 && t < 74.02 ? 0 : 0.22 * sin(t),
        t > 69.88 && t < 74.02 ? 1.83 : 2.81,
        t > 69.88 && t < 74.02 ? 7.92 : 9.5 + 2 * p(74, 77),
      );
      act(7, 0, 0, t < 70 ? "laugh" : "shock", -1, 120, t < 69 ? 52 : 88);
      for (let i = 0; i < 56 && t >= 74.02; i++) {
        const v = ((t - 74.02) * 0.77 + i / 56) % 1;
        heart(
          i,
          4 * sin(i * 5) * (1 - v) + 1.5 * v,
          v * 6,
          0.8 + 2 * sin(i * 81),
          0.51 - 0.22 * v,
        );
      }
    } else if (t < 95.3) {
      bank.visible = true;
      if (t < 84.92) {
        cam(0.25, 1.82, 6.12 - 1.34 * p(82.86, 84));
        act(1, 0, 0, "shock", t >= 83.44 ? 0 : 1, 80, 13);
      } else if (t < 90.44) {
        cam(0, 2.88, t < 88.74 ? 5.71 : 8);
        act(
          0,
          0,
          0,
          t < 88.74 ? "confused" : "laugh",
          t >= 86.26 && t < 88.74 ? 5 : 4,
          76,
          116,
          0,
          0,
          t > 88.74 ? 0.47 * Math.abs(w) : 0,
        );
      } else {
        gate.visible = true;
        door.position.y = 2.4;
        alarm.material = mat(sin(t * 17) > 0 ? yellow : red);
        cam(-1, 3.76, 6.7 + 3 * p(91.8, 94.3));
        for (let i = 0; i < 12; i++)
          heart(i, -1 + 1.76 * sin(i), ((i / 12 + t * 0.68) % 1) * 3.2, 0);
      }
    } else if (t < 112.58) {
      pipe.visible = true;
      cam(1 - 2 * p(110.1, 112.58), 2.06, 7.5);
      for (let i = 0; i < 12; i++)
        heart(i, 6 - 12 * ((i / 12 + t * 0.61) % 1), 1.8, 1.44, 0.61);
    } else if (t < 121.16) {
      bank.visible = true;
      const u = p(115.3, 119.4);
      cam(0, 7.4 - 5 * u, 12 - 3 * u, 2 * sin(t), -1);
      for (const j of [-1, 1])
        act(j > 0 ? 1 : 6, j, 0, "happy", t < 119.88 ? 0 : 3, 82, 82);
      for (let i = 0; i < 56; i++) {
        const v = (i / 56 + t * 0.42) % 1;
        heart(
          i,
          4.66 * sin(71 * i) * (1 - u) + (i % 2 ? 1 : -1) * u,
          11 - v * 9.3,
          -3 + 4 * sin(i),
          0.26 + 0.42 * v,
        );
      }
    } else {
      const hug = p(123.24, 123.91) * (1 - p(124.88, 125.6)),
        solo = t >= 124.88 && t < 131.42,
        dad = t >= 137.4;
      cam(
        solo ? 1.12 : 0,
        solo ? 1.71 : 2.05,
        solo ? 6.85 - 0.55 * p(127.78, 129) : 8.75 - 1.1 * hug,
        solo ? 0.18 : 0.53 * w,
        solo ? 1.42 : 0.43,
      );
      act(
        1,
        0.88 - 0.36 * hug,
        0.34,
        t < 121.96 ? "shock" : t < 127.78 ? "happy" : "angry",
        t < 121.96 ? 0 : -1,
        76 + 14 * w,
        25 + 63 * hug,
        -0.82 * hug,
        0,
        t >= 127.78 ? 0.1 * Math.abs(w) : 0,
      );
      if (!solo)
        act(
          0,
          -1 + 0.52 * hug,
          0,
          t < 126 ? "happy" : "grimace",
          4,
          45 + 44 * hug,
          23 + 65 * hug,
          0.95 * hug,
        );
      if (dad) act(3, 0, -1.74, "laugh", -1, 123, 114);
      if (t >= 131.42 && t < 137.4)
        for (let i = 0; i < 10; i++) {
          const v = (i / 10 + t * 0.55) % 1;
          sweet(i, -0.65 + 2 * v, 1.74 + 1.2 * sin(pi * v), 1.49);
        }
    }
  }
  return { root, update };
}
