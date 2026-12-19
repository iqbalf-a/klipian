import * as T from "three";
import {
  person,
  face,
  walk,
  label,
  motorbike,
  PS,
} from "../../src/blocky/kit.ts";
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
const lime = "#84e326",
  leaf = "#219c59",
  grape = "#8443ce",
  plum = "#482078",
  cream = "#fff4a1",
  sky = "#68dcfa",
  orange = "#ff842c",
  ink = "#171127";
const cone = new T.ConeGeometry(1, 1, 9),
  sides = [-1, 1];
function bun(g: O) {
  shape(g, sphere, white, 0, 0, 0, 0.36, 0.29, 0.36);
  for (let j = 0; j < 6; j++)
    ball(
      g,
      "#ffdea4",
      0.09 * sin(j * 1.047),
      0.24,
      0.09 * Math.cos(j * 1.047),
      0.085,
    );
}
function spoon(g: O) {
  box(g, "#91cbe3", 0, 0.24, 0, 0.11, 0.64, 0.08);
  shape(g, sphere, "#beeaff", 0, 0.65, 0, 0.2, 0.26, 0.09);
  for (const j of sides) ball(g, navy, j * 0.075, 0.82, 0.065, 0.039);
}
// One horn and two freckles identify Bontot even in the stands.
function creature(kind: "green" | "ape" | "rhino", simple = false) {
  const g = new T.Group(),
    ape = kind === "ape",
    rhino = kind === "rhino",
    c = ape ? grape : rhino ? red : lime,
    trim = ape ? plum : rhino ? "#b62041" : leaf;
  const body = group(g, 0, 0.22, 0),
    head = group(body, 0, ape ? 1.21 : 0.89, rhino ? 0.43 : 0.04);
  shape(
    body,
    sphere,
    c,
    0,
    0.56,
    0,
    ape ? 1.02 : 0.73,
    0.77,
    rhino ? 1.06 : 0.58,
  );
  shape(body, sphere, ape ? plum : cream, 0, 0.5, 0.28, 0.52, 0.59, 0.34);
  shape(head, sphere, c, 0, 0, 0, 0.82, 0.72, 0.69);
  if (!ape)
    shape(
      head,
      cone,
      cream,
      0,
      rhino ? 0.35 : 0.79,
      rhino ? 0.94 : 0,
      0.19,
      rhino ? 0.95 : 0.49,
      0.19,
    ).rotation.x = rhino ? 0.4 : 0;
  else
    for (const j of sides)
      box(head, grape, j * 0.14, 0.63, 0, 0.23, 0.31, 0.37).rotation.z =
        -j * 0.38;
  if (rhino) shape(head, sphere, "#ff7656", 0, -0.2, 0.68, 0.62, 0.46, 0.58);
  const mouth = disc(head, ink, 0, -0.23, rhino ? 1.23 : 0.693, 0.184, 0.074);
  mouth.scale.x = ape ? 0.37 : 0.21;
  shape(
    head,
    sphere,
    pink,
    0,
    -0.29,
    rhino ? 1.255 : 0.736,
    0.118,
    0.065,
    0.04,
  );
  const limbs = sides.map((j) => {
    const arm = group(body, j * (ape ? 0.91 : 0.59), ape ? 0.85 : 0.55, 0),
      leg = group(g, 0.38 * j, 0.4, 0);
    ball(head, trim, j * 0.76, 0.16, 0, 0.23);
    if (ape) ball(head, plum, j * 0.33, 0.09, 0.41, 0.379);
    if (!simple)
      shape(head, sphere, white, j * 0.296, 0.112, 0.62, 0.186, 0.24, 0.12);
    shape(
      head,
      sphere,
      ink,
      j * 0.294,
      0.102,
      simple ? 0.64 : 0.716,
      0.106,
      0.154,
      0.075,
    );
    if (!simple) ball(head, white, j * 0.283, 0.16, 0.781, 0.04);
    if (ape || rhino)
      box(head, ink, 0.31 * j, 0.3, 0.72, 0.47, 0.117, 0.09).rotation.z =
        j * 0.27;
    if (!rhino)
      shape(
        head,
        cone,
        white,
        j * 0.14,
        -0.17,
        0.762,
        0.056,
        0.152,
        0.057,
      ).rotation.x = pi;
    if (rhino) ball(head, ink, j * 0.22, -0.09, 1.19, 0.077);
    const cheek = ball(head, ape ? grape : pink, j * 0.51, -0.15, 0.55, 0.1);
    const length = ape ? 0.98 : 0.46;
    shape(
      arm,
      sphere,
      c,
      0,
      -length * 0.39,
      0,
      ape ? 0.42 : 0.19,
      length * 0.76,
      ape ? 0.42 : 0.2,
    );
    const paw = ball(arm, trim, 0, -length, 0, ape ? 0.36 : 0.186);
    shape(leg, sphere, trim, 0, -0.19, 0.1, 0.263, 0.262, 0.34);
    return { arm, leg, paw, cheek };
  });
  return { g, body, head, mouth, limbs };
}
// Consolidate each miniature into one vertex-coloured mesh for 128 simultaneous copies.
function fleet(parent: O, model: O) {
  model.updateMatrixWorld(true);
  const pieces: T.BufferGeometry[] = [];
  model.traverse((m) => {
    if (!(m instanceof T.Mesh)) return;
    const geo = (
      m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
    ).applyMatrix4(m.matrixWorld);
    geo.deleteAttribute("uv");
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3)
      m.material.color.toArray(colors, i);
    geo.setAttribute("color", new T.BufferAttribute(colors, 3));
    pieces.push(geo);
  });
  const mesh = new T.InstancedMesh(
    mergeGeometries(pieces)!,
    new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    128,
  );
  mesh.frustumCulled = false;
  parent.add(mesh);
  const anchor = new T.Object3D();
  return {
    mesh,
    add(x: number, y: number, z: number, size: number, yaw = 0, spin = 0) {
      anchor.position.set(x, y, z);
      anchor.rotation.set(0, yaw, spin);
      anchor.scale.setScalar(size);
      anchor.updateMatrix();
      mesh.setMatrixAt(mesh.count++, anchor.matrix);
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
export function world() {
  const root = new T.Group();
  root.add(new T.HemisphereLight(TONE.hemiSky, "#ffe5ca", 1.84));
  put(root, new T.DirectionalLight("#fff5dd", 2.05), 5, 10, 6);
  const gas = group(root),
    home = group(root),
    pitch = group(root);
  const colors = [blue, orange, red, mint, yellow, pink];
  box(gas, "#8094a8", 0, -0.18, 0, 90, 0.36, 70);
  for (let i = -7; i <= 7; i++) {
    const x = i * 4,
      h = 4 + ((i * i) % 6);
    box(gas, colors[i + 7 < 6 ? i + 7 : (i + 7) % 6], x, h / 2, -14, 3.9, h, 5);
    for (let j = 1; j < h; j += 1.82)
      box(gas, sky, x, j, -11.43, 3.4, 1.1, 0.24);
    box(gas, white, x, 0.01, 2.4, 2.4, 0.02, 0.17);
    box(gas, yellow, x, 0.014, -1.28, 3.99, 0.03, 0.11);
  }
  box(gas, red, 0, 6.2, -4, 22, 0.51, 6);
  box(gas, white, 0, 5.78, -4, 22, 0.34, 6);
  sign(gas, "POM BENSIN", 0, 6.12, -0.87, 5.3, 0.96, red);
  for (let i = -2; i <= 2; i++) {
    const x = i * 5;
    box(gas, white, x, 2.85, -4, 1, 5.7, 0.87);
    box(gas, red, x, 1.44, -3.12, 2, 2.88, 1);
    sign(gas, "0" + (i + 3), x, 2.25, -2.55, 1.29, 0.68);
    box(gas, navy, x, 1.16, -2.55, 1.48, 0.7, 0.1);
    put(
      gas,
      new T.Mesh(new T.TorusGeometry(0.51, 0.075, 6, 16), mat(ink)),
      x + 1.12,
      1.24,
      -2.73,
    ).scale.y = 1.56;
  }
  batch(gas);
  // Family kitchen, opening drawer and table set for two.
  box(home, "#ffe2ac", 0, -0.12, 0, 32, 0.24, 30);
  box(home, "#ffc478", 0, 5, -3.4, 36, 10, 0.25);
  for (let i = -9; i <= 9; i++) {
    box(home, i % 2 ? mint : sky, i * 1.12, 1.7, -3.18, 1.1, 3.4, 0.21);
    box(home, wood, i * 1.12, 0.012, 0, 0.025, 0.024, 21);
  }
  for (const j of sides) {
    box(home, white, j * 3.81, 4.38, -3.11, 3.34, 2.84, 0.23);
    box(home, sky, j * 3.81, 4.38, -2.97, 3.07, 2.51, 0.12);
    box(home, white, j * 3.81, 4.38, -2.85, 0.11, 2.54, 0.12);
    box(home, white, j * 3.81, 4.38, -2.85, 3.12, 0.13, 0.12);
  }
  box(home, wood, 0, 1.03, -2.42, 11, 2.06, 1.45);
  box(home, white, 0, 2.14, -2.4, 11.33, 0.2, 1.7);
  for (let i = -3; i <= 3; i++) {
    box(home, "#f79751", i * 1.5, 0.96, -1.64, 1.42, 1.8, 0.16);
    ball(home, yellow, i * 1.5, 1.45, -1.47, 0.11);
  }
  disc(home, white, 0, 4.65, -3.11, 0.83, 0.23);
  box(home, navy, 0, 4.96, -2.96, 0.077, 0.62, 0.1);
  box(home, navy, 0.21, 4.65, -2.96, 0.44, 0.08, 0.1);
  for (let i = 0; i < 3; i++)
    shape(home, tube, colors[i], 2.7 + i * 0.6, 2.59, -2.22, 0.26, 0.7, 0.26);
  batch(home);
  box(pitch, "#52bf61", 0, -0.18, 0, 100, 0.35, 92);
  for (let j = -8; j <= 8; j++) {
    box(pitch, j % 2 ? "#59cb67" : "#64cf76", j * 5, 0, 0, 5, 0.02, 43);
    box(pitch, blue, j * 5, 0.82, -12, 4.99, 1.6, 0.25);
    box(pitch, white, j * 5, 1.65, -12, 5, 0.12, 0.35);
    for (let k = 0; k < 4; k++) {
      const y = 1.75 + k * 0.97,
        z = -13 - k * 1.6;
      box(pitch, "#456498", j * 5, y - 0.67, z, 5, 1.2, 1.6);
      for (let f = 0; f < 5; f++) {
        const x = j * 5 + f - 2;
        box(
          pitch,
          colors[(j + 10 + k + f * 3) % 6],
          x,
          y + 0.34,
          z,
          0.77,
          0.78,
          0.59,
        );
        box(
          pitch,
          f % 2 ? "#ac633c" : "#eeb182",
          x,
          y + 1,
          z,
          0.59,
          0.58,
          0.55,
        );
        box(pitch, ink, x, y + 1.31, z, 0.64, 0.19, 0.6);
      }
    }
    if (j % 3 === 0) {
      box(pitch, white, j * 5, 6, -17, 0.22, 12, 0.22);
      box(pitch, navy, j * 5, 11.68, -17, 4, 2, 0.3);
      for (let f = -2; f <= 2; f++)
        for (const k of sides)
          box(
            pitch,
            cream,
            j * 5 + 0.74 * f,
            11.68 + k * 0.42,
            -16.81,
            0.6,
            0.62,
            0.11,
          );
    }
  }
  for (const j of sides) {
    box(pitch, white, 7 * j, 0.026, 0, 0.13, 0.02, 20);
    box(pitch, white, 0, 0.024, j * 5, 37, 0.02, 0.11);
  }
  put(
    pitch,
    new T.Mesh(new T.TorusGeometry(4, 0.07, 5, 42), mat(white)),
    0,
    0.04,
    0,
  ).rotation.x = pi / 2;
  batch(pitch);
  const drawer = group(root, 0, 1.42, -1.4),
    lunch = group(root, 0, 1.27, 1.23),
    lid = group(lunch, 0, 0.36, -0.4);
  box(drawer, wood, 0, -0.15, 0.7, 1.53, 0.17, 1.52);
  box(drawer, orange, 0, 0, 1.43, 1.57, 0.59, 0.14);
  ball(drawer, yellow, 0, 0, 1.56, 0.128);
  box(lunch, wood, 0, -0.12, 0, 3.6, 0.23, 1.27);
  for (const j of sides) box(lunch, wood, 1.48 * j, -0.69, 0, 0.27, 1.19, 0.91);
  box(lunch, red, 0, 0.18, 0, 1.69, 0.36, 0.92);
  box(lid, yellow, 0, 0, 0.43, 1.76, 0.13, 0.96);
  const bread = sides.map((j) =>
    box(root, orange, j * 0.24, 1.72, 1.25, 1, 1, 1),
  );
  const bikes = sides.map((j) => {
    const o = group(root);
    motorbike(o, [0, 0, 0], pi / 2, j > 0 ? orange : blue, 0.57);
    return o;
  });
  const uniform = (color: string) => ({
    torso: { kind: "plain" as const, color },
    sleeves: { color },
    legs: { color: navy, shoes: white },
  });
  const defs: Partial<CharacterDef>[] = [
    {
      skin: "#e8b48c",
      hair: { style: "two block", color: "#6b3a1f" },
      outfit: {
        ...uniform("#8f8c88"),
        legs: { color: "#dcdcdc", shoes: navy },
      },
      hoodie: { strings: white },
      pantsStripe: "#3a3a40",
    },
    { outfit: uniform(orange), accessories: [{ kind: "kupluk", color: red }] },
    { outfit: uniform(blue), accessories: [{ kind: "kacamata", color: navy }] },
    { outfit: uniform(red), accessories: [{ kind: "topi", color: navy }] },
    { outfit: uniform(mint), accessories: [{ kind: "peci", color: ink }] },
    { outfit: uniform(pink), hair: { style: "gondrong", color: "#4e2b22" } },
    {
      outfit: uniform(grape),
      accessories: [{ kind: "kacamata", color: yellow }],
    },
    { outfit: uniform(yellow), accessories: [{ kind: "topi", color: pink }] },
    { outfit: uniform(white), accessories: [{ kind: "peci", color: blue }] },
    {
      outfit: {
        ...uniform(ink),
        torso: { kind: "stripes", color: ink, color2: white, bands: 4 },
      },
    },
    { outfit: uniform(navy), accessories: [{ kind: "topi", color: blue }] },
    { outfit: uniform(leaf), accessories: [{ kind: "kupluk", color: yellow }] },
  ];
  const cast = defs.map((d, i) => {
    const a = person(i + 50, "smile", d);
    root.add(a.root);
    return a;
  });
  const rh = creature("rhino"),
    bo = creature("green"),
    twin = creature("green"),
    ape = creature("ape"),
    pets = [rh, bo, twin, ape];
  for (const pet of pets) root.add(pet.g);
  const little = creature("green", true),
    big = creature("ape", true);
  little.limbs[0].arm.rotation.x = -1.93;
  big.limbs[1].arm.rotation.x = -2.36;
  const greens = fleet(root, little.g),
    apes = fleet(root, big.g),
    snack = group(root),
    cutlery = group(root);
  bun(snack);
  spoon(cutlery);
  const buns = fleet(root, snack),
    spoons = fleet(root, cutlery),
    fleets = [greens, apes, buns, spoons];
  const banana = group(root);
  for (let i = -2; i < 3; i++)
    ball(banana, yellow, i * 0.19, 0.05 * i * i, 0, 0.156);
  const shade = Array.from({ length: 18 }, () =>
    shape(root, tube, "#54627a", 0, 0.05, 0, 0.79, 0.008, 0.43),
  );
  const extras: O[] = [
    home,
    gas,
    pitch,
    drawer,
    lunch,
    banana,
    snack,
    cutlery,
    ...bikes,
    ...bread,
    ...shade,
  ];
  const goal = group(root),
    desk = group(root),
    cart = group(root),
    rail = group(root);
  for (const j of sides) box(goal, white, j * 3.63, 2.13, 0, 0.23, 4.26, 0.23);
  box(goal, white, 0, 4.26, 0, 7.5, 0.24, 0.26);
  for (let j = -9; j <= 9; j++)
    box(goal, "#ccffff", j * 0.4, 2.08, -0.22, 0.024, 4.18, 0.025);
  for (let j = 0; j < 10; j++)
    box(goal, "#ccffff", 0, j * 0.42, -0.22, 7.2, 0.029, 0.025);
  sign(goal, "FINAL", 0, 4.91, 0, 2.65, 0.82, blue);
  box(desk, navy, 0, 0.82, 0, 3.56, 1.63, 0.96);
  sign(desk, "KOMENTATOR", 0, 1.12, 0.53, 3.14, 0.55, red);
  box(desk, wood, 0, 1.68, 0, 3.87, 0.16, 1.27);
  const live = sign(desk, "ON AIR", 0.87, 2.06, 0, 1.36, 0.54, red);
  const mic = group(root),
    cap = group(root),
    flag = group(root),
    ballGame = group(root),
    plug = group(root);
  box(mic, ink, 0, 0.31, 0, 0.16, 0.73, 0.16);
  ball(mic, "#495276", 0, 0.78, 0, 0.25);
  shape(cap, tube, red, 0, 0, 0, 0.69, 0.31, 0.69);
  box(cap, yellow, 0, -0.13, 0.55, 1.25, 0.1, 0.69);
  box(flag, white, 0, 0.13, 0, 0.07, 1.85, 0.07);
  box(flag, yellow, 0.52, 0.71, 0, 1, 0.68, 0.08);
  box(flag, orange, 0.28, 0.87, 0.04, 0.5, 0.35, 0.06);
  box(flag, orange, 0.76, 0.54, 0.04, 0.5, 0.34, 0.06);
  ball(ballGame, white, 0, 0, 0, 0.38);
  for (const j of sides)
    for (const a of [0, pi / 2, pi])
      ball(
        ballGame,
        ink,
        0.32 * j * sin(a),
        0.32 * j * Math.cos(a),
        0.09,
        0.117,
      );
  box(plug, navy, 0, 0, 0, 0.33, 0.44, 0.23);
  for (const j of sides)
    box(plug, yellow, j * 0.083, 0.28, 0, 0.04, 0.16, 0.05);
  const cable = box(root, ink, 0, 0, 0, 1, 1, 1);
  for (const j of sides) {
    disc(cart, ink, 1.24 * j, 0.54, 0.65, 0.56, 0.23);
    disc(cart, yellow, 1.24 * j, 0.54, 0.78, 0.29, 0.14);
    box(cart, red, 1.53 * j, 2.64, 0, 0.12, 3.43, 0.12);
  }
  box(cart, orange, 0, 1.04, 0, 3.34, 1.17, 1.24);
  sign(cart, "BAKPAO", 0, 1.22, 0.65, 2.16, 0.58, navy, yellow);
  for (let i = -4; i <= 4; i++)
    box(
      cart,
      i % 2 ? red : white,
      i * 0.44,
      4.01,
      0,
      0.44,
      0.25,
      2.21,
    ).rotation.x = 0.15;
  const steamer = group(root);
  for (let j = 0; j < 3; j++)
    shape(
      steamer,
      tube,
      j % 2 ? wood : orange,
      0,
      0.18 * j,
      0,
      0.72,
      0.17,
      0.72,
    );
  shape(steamer, tube, "#643017", 0, 0.47, 0, 0.62, 0.02, 0.62);
  const horn = group(root);
  shape(
    horn,
    new T.CylinderGeometry(0.58, 0.16, 1.14, 16),
    white,
    0,
    0.46,
    0.43,
    1,
    1,
    1,
  ).rotation.x = pi / 2;
  disc(horn, red, 0, 0.46, 1.04, 0.6, 0.13);
  disc(horn, ink, 0, 0.46, 1.13, 0.46, 0.09);
  disc(horn, red, 0, 0.46, 1.21, 0.18, 0.11);
  box(horn, red, 0, 0.21, 0, 0.22, 0.71, 0.24);
  box(rail, blue, 0, 0.87, -1.1, 36, 1.74, 2.12);
  for (let j = -17; j <= 17; j++)
    box(rail, white, j, 2.29, 0, 0.12, 1.45, 0.14);
  box(rail, yellow, 0, 3.03, 0, 36, 0.14, 0.22);
  const echoes = Array.from({ length: 4 }, () =>
    put(
      root,
      new T.Mesh(
        new T.TorusGeometry(1, 0.041, 5, 36),
        new T.MeshBasicMaterial({ color: yellow }),
      ),
    ),
  );
  extras.push(
    goal,
    desk,
    cart,
    rail,
    mic,
    cap,
    flag,
    ballGame,
    plug,
    cable,
    steamer,
    horn,
    ...echoes,
  );
  function update(time: number, camera: T.Camera) {
    const t = time >= 150.16 ? 0 : time,
      p = (a: number, b: number) => cl((t - a) / (b - a)),
      u = (a: number, b: number) => {
        const v = p(a, b);
        return v * v * (3 - 2 * v);
      },
      hop = (a: number, b: number) => 4 * p(a, b) * (1 - p(a, b)),
      go = (a: number, b: number, v = 1) => (t >= a && t < b ? v : 0);
    const scene = root.parent;
    if (scene instanceof T.Scene && scene.fog instanceof T.Fog) {
      scene.fog.near = t >= 52.72 ? 33 : 12;
      scene.fog.far = t >= 52.72 ? 94 : 46;
    }
    for (const o of extras) o.visible = false;
    for (const a of cast) a.root.visible = false;
    for (const m of pets) m.g.visible = false;
    for (const f of fleets) f.mesh.count = 0;
    function show(
      o: O,
      x: number,
      y: number,
      z: number,
      s = 1,
      ry = 0,
      rz = 0,
      rx = 0,
    ) {
      o.visible = true;
      o.position.set(x, y, z);
      o.scale.setScalar(s);
      o.rotation.set(rx, ry, rz, "YXZ");
    }
    function cam(x: number, y: number, d: number, side = 0, up = 1.3, z = 0) {
      camera.position.set(x + side, y + up, z + d);
      camera.lookAt(x, y, z);
    }
    function human(
      n: number,
      x: number,
      z: number,
      mood: string,
      yaw = 0,
      l = 13,
      r = 13,
      walkSpeed = 0,
      y = 0,
      look = 0,
      tilt = 0,
      bend = 0,
    ) {
      const a = cast[n],
        size = n === 7 ? 0.73 : 1,
        ph = t * (walkSpeed > 1 ? 11.5 : 6.6) + n * 1.9,
        swing = sin(ph) * walkSpeed,
        step = walk(ph, walkSpeed);
      show(a.root, x, y, z, PS * size, yaw);
      if (y < 0.72) {
        const sh = shade[n];
        show(sh, x, 0.047, z);
        sh.scale.set(0.82 * size, 0.006, 0.42 * size);
      }
      face(a, mood);
      a.setPose({
        ...step,
        "L.hipPitch": step["L.hipPitch"] + bend,
        "R.hipPitch": step["R.hipPitch"] + bend,
        "L.knee": walkSpeed ? step["L.knee"] : 0,
        "R.knee": walkSpeed ? step["R.knee"] : 0,
        "L.shoulderPitch": l + 32 * swing,
        "R.shoulderPitch": r - 32 * swing,
        "L.shoulderRoll": 10,
        "R.shoulderRoll": 10,
        "L.elbow": l > 45 ? 19 : 9,
        "R.elbow": r > 45 ? 17 : 9,
        headYaw: look,
        headPitch: tilt - bend * 0.54,
        torsoPitch: bend,
        rootY: 0.1 * Math.abs(swing),
      });
    }
    const hand = (i: number, s: "L" | "R") =>
      cast[i].handAnchor(s).getWorldPosition(new T.Vector3());
    function pet(
      m: typeof bo,
      x: number,
      y: number,
      z: number,
      size: number,
      yaw: number,
      action = 0,
      puff = 0,
      lift = 0,
    ) {
      show(m.g, x, y, z, size, yaw);
      const sh = shade[12 + pets.indexOf(m)];
      show(sh, x, 0.052, z);
      sh.scale.set(size * 0.76, 0.006, size * 0.52);
      m.body.position.y = 0.22 + 0.09 * Math.abs(action);
      m.head.rotation.y = 0.17 * sin(t * 4);
      m.head.rotation.x = lift;
      m.mouth.scale.y = 0.12 + 0.09 * Math.abs(sin(t * 9));
      m.limbs.forEach(({ arm, leg, cheek }, i) => {
        const j = i ? 1 : -1;
        leg.rotation.x = j * action * 0.73;
        arm.rotation.x = -0.38 - j * action * 0.64;
        arm.rotation.z = j * 0.29;
        cheek.scale.setScalar(0.1 + puff * 0.27);
      });
    }
    const paw = (m: typeof bo, i: number) =>
      m.limbs[i].paw.getWorldPosition(new T.Vector3());
    if (t < 2.16) {
      // Cold open on the cast, including the first frame of the loop.
      gas.visible = true;
      const turn = u(0.38, 1.58);
      human(
        0,
        0,
        -0.28,
        t < 0.8 ? "confused" : "shock",
        0.22 - 0.46 * turn,
        34 + 51 * turn,
        35 + 63 * turn,
        0,
        0.23 * hop(0.74, 1.28),
        26 - 52 * turn,
        8,
      );
      pet(
        rh,
        -1.72,
        0.27 * hop(0.54, 1.23),
        0.12,
        1.04,
        0.52,
        sin(t * 9) * 0.49,
      );
      pet(
        ape,
        1.62,
        0.38 * hop(1.06, 1.75),
        0.06,
        1.27,
        -0.49,
        sin(t * 7) * 0.49,
      );
      pet(bo, 0, 0.45 * hop(0.22, 0.91), 1.45, 0.79, -0.14, sin(t * 11));
      cam(0, 2.31, 12.82 - 1.36 * turn, 1.46 - 2.2 * turn, 1.24, 0.36);
    } else if (t < 26) {
      gas.visible = true;
      const intro = t < 8.5,
        cut = p(8.5, 11.1),
        retreat = p(14.32, 16),
        angry = intro ? u(1.7, 4.9) : u(10.12, 11.84) * (1 - u(23.8, 25.24));
      const pos = intro ? -1.61 : -1.76,
        other = intro ? 1.52 : -5.3 + 7.39 * cut + 3 * retreat;
      human(
        1,
        pos,
        -0.24,
        angry > 0.57 ? "angry" : t > 24 ? "happy" : "confused",
        0.83,
        26 + 67 * angry,
        15 + 37 * angry,
        0,
        0.23 * hop(11.43, 11.92),
        13,
        6,
      );
      human(
        2,
        other,
        1.12,
        t > 12 ? "shock" : "wink",
        1.45 - 2.58 * u(11.57, 13.43),
        42,
        43,
        go(8.5, 11.1, 1.28) + go(14.32, 16),
        0,
        -18,
      );
      show(bikes[0], pos + 0.68, 0, -1.41);
      show(bikes[1], other + 0.92, 0, 1.13);
      if (intro) {
        const enter = p(3.82, 6.94),
          pop = u(6.56, 7.34);
        human(
          0,
          5.9 - 3.86 * enter,
          2.22,
          t < 6.22 ? "smile" : t < 7.44 ? "shock" : "grimace",
          -1.28 + 1.62 * u(5.26, 6.94),
          23 + 31 * pop,
          19,
          go(3.82, 6.94, 0.83),
          0,
          -19 * pop,
          22 * pop,
        );
        pet(
          rh,
          -1.25 + 1.28 * angry,
          hop(3.34, 5.1),
          0.7,
          1.08 * angry,
          0.37,
          0.4,
        );
        pet(
          bo,
          2.14 + 1.32 * pop,
          1.8 * (1 - pop) + 0.57 * hop(6.68, 7.66),
          2.67,
          0.84 * pop,
          -0.37,
          1 - pop,
        );
        if (t < 4.16) cam(-0.37, 2.2, 11.7, 3.2, 1.56);
        else if (t < 6.22) cam(-0.14, 2.06, 10.8, -3, 0.38, 0.5);
        else cam(2.72, 1.85, 9.36, 2.6 - 3 * pop, 1.41, 2.36);
      } else {
        const out = u(11.84, 13.48),
          queue = p(15.88, 17.72),
          eat = u(20.14, 21.48),
          gone = u(23.8, 25.13);
        const x = -1.5 + out * 2.62 - queue * 0.94;
        pet(
          rh,
          x - (x + 1.54) * gone,
          1.73 * (1 - out) + 1.7 * hop(12.3, 13.62) + 1.9 * gone,
          0.58,
          1.14 * out * (1 - gone),
          0.81 - 0.55 * eat,
          go(15.88, 17.72) * sin(t * 10),
          eat,
          -0.18 * eat,
        );
        const arrive = p(17.3, 19.94);
        human(
          3,
          5.6 - 3.12 * arrive,
          0.03,
          t < 20.4 ? "happy" : t < 23.8 ? "laugh" : "shock",
          -1.06,
          24,
          16 + 65 * arrive,
          go(17.3, 19.94, 0.82),
          0,
          -5,
          13,
          8 * eat,
        );
        if (t > 17.3 && t < 21.48) {
          const pt = hand(3, "R").lerp(
            rh.mouth.getWorldPosition(new T.Vector3()),
            eat,
          );
          show(banana, pt.x, pt.y, pt.z, 1 - eat * 0.94);
        }
        if (t < 10.48) cam(other + 0.65, 2.32, 12.7, 3.5, 3.6, 1);
        else if (t < 12.2) cam(-0.3, 2.44, 12.55, -2.2, 1.5);
        else if (t < 14.32) cam(-0.26, 2.52, 11.8, -3.25, 0.46);
        else if (t < 16) cam(2 + 1.8 * retreat, 2, 12.4, 4.2, 2.43, 1);
        else if (t < 18.14) cam(0.06, 2.66, 13.6, 4.74, 5.8);
        else if (t < 20.76) cam(1.2, 2.15, 11.4, -2.7, 1.99);
        else if (t < 23.8) cam(0.63, 1.97, 9.5, 2.32 - 4.6 * eat, 1.36, 1.1);
        else cam(-0.5, 2.2, 11.85, 3.3 * gone, 2.3);
      }
    } else if (t < 52.72) {
      home.visible = true;
      const father = t < 44.12,
        split = u(29.68, 30.6),
        drawerOpen = u(34.32, 35.88) * (1 - u(37.68, 38.46));
      if (father) {
        const arrive = p(26, 28.48),
          shock = u(29.72, 30.56);
        human(
          4,
          -3.64 + 2.31 * arrive - 0.74 * shock,
          0,
          t < 28
            ? "confused"
            : t < 29.72
              ? "angry"
              : t < 38.42
                ? "shock"
                : "angry",
          1.03,
          18 + 66 * arrive,
          16 + 88 * shock,
          go(26, 28.48, 0.67) + go(29.72, 30.56, 0.55),
          0.22 * hop(29.72, 30.4),
          0,
          16,
        );
        human(
          0,
          2.5 - 0.75 * arrive,
          0.03,
          t < 30 ? "confused" : t < 37 ? "laugh" : "grimace",
          -0.95,
          14,
          44,
          go(26, 28.48, 0.5),
          0,
          0,
          13,
        );
        if (t < 34.32 || t >= 38.42) {
          const num =
            t < 34.32
              ? t < 29.7
                ? 1
                : 2
              : 2 ** Math.min(5, Math.floor((t - 38.42) / 0.77));
          for (let i = 0; i < Math.min(2, num); i++) {
            const m = i ? twin : bo,
              k = t < 34.32 ? split : u(39.19, 39.71);
            pet(
              m,
              0.06 + (i ? 1 : -1) * 0.84 * k,
              0.42 * hop(29.68, 30.6),
              1.35,
              0.81 * (i ? k : 1),
              i ? -0.34 : 0.29,
              sin(t * 9) * 0.36,
            );
            m.limbs[0].arm.rotation.x = -1.45;
            const h = paw(m, 0);
            if (i) spoons.add(h.x - 0.1, h.y, h.z + 0.28, 0.92, 0, -0.32);
            else
              show(
                cutlery,
                h.x - 0.12,
                h.y,
                h.z + 0.29,
                0.92,
                0,
                0.28 * sin(8 * t),
              );
          }
          for (let i = 2; i < num; i++) {
            const x = ((i % 6) - 2.5) * 1.17,
              z = 2.6 + Math.floor((i - 2) / 6) * 0.86;
            greens.add(x, 0.18 * Math.abs(sin(t * 7 + i)), z, 0.59);
            spoons.add(x - 0.4, 0.84, z + 0.27, 0.67);
          }
        } else {
          show(drawer, 0, 1.42, -1.38 + 0.78 * drawerOpen);
          for (let i = 0; i < 32; i++) {
            const v = u(35.2 + i * 0.036, 36.61 + i * 0.036);
            spoons.add(
              0.57 * sin(i * 7) + v * 1.12 * sin(i),
              1.44 + 0.5 * sin(i) + 1.33 * sin(v * pi) - v * 0.84,
              0.55 + v * 1.54,
              0.76,
              0,
              i + v * 6,
            );
          }
          if (t > 36.18)
            show(cutlery, 0, 1.26, 2.39, 1.68, 0, 0.15 * sin(t * 5));
        }
        if (t < 28.04) cam(-0.66, 2, 12.2, -2, 2.65);
        else if (t < 29.7) cam(-0.82, 2.16, 10.44, 2, 1.63);
        else if (t < 31.52) cam(0, 1.61, 11.72, -2.8, 3.26, 0.96);
        else if (t < 34.32)
          cam(0, 1.38, 8.5, 2 - 3 * p(31.52, 34.32), 1.62, 1.49);
        else if (t < 36.18) cam(0.02, 1.62, 10.46, 3.2, 4.5, 0.7);
        else if (t < 38.42) cam(0, 2.1, 6.6, 0.28, 1.14, 2.19);
        else cam(0, 1.7, 12 + 3 * p(38.42, 44), 2, 2 + 8 * p(38.42, 44), 2.41);
      } else {
        const tug = u(46.58, 47.53),
          open = u(48.28, 49.35),
          share = u(50.77, 52.31);
        human(
          0,
          -1.44,
          0.12,
          t < 47 ? "confused" : "happy",
          0.67,
          38 + 42 * open,
          15,
          0,
          0,
          4,
          15,
          8 * open,
        );
        human(
          5,
          3.96 - 2.42 * p(46.42, 49.56),
          -0.34,
          "smile",
          -0.77,
          18,
          21 + 62 * share,
          go(46.42, 49.56, 0.65),
          0,
          -16,
          11,
        );
        pet(
          bo,
          -2.9 + 2.65 * p(44.12, 46.94) + 1.74 * open,
          0.45 * hop(46.82, 47.53) + 0.41 * hop(48.28, 49.64),
          0.72 + 0.91 * open,
          0.81,
          -1.34,
          sin(t * 11),
        );
        bo.limbs[1].arm.rotation.x = -1.93 * tug;
        show(lunch, 0, 1.27, 1.23);
        lunch.visible = t >= 48.28;
        lid.rotation.x = -1.89 * open;
        if (lunch.visible)
          for (const [i, b] of bread.entries()) {
            const target = i ? hand(5, "R") : hand(0, "L");
            show(
              b,
              (i ? 1 : -1) * 0.24 * (1 - share) + target.x * share,
              1.76 * (1 - share) +
                (target.y + 0.26) * share +
                0.29 * sin(share * pi),
              1.26 * (1 - share) + (target.z + 0.22) * share,
              1,
              0,
              (i ? 1 : -1) * share * 0.41,
            );
            b.scale.set(0.47, 0.25, 0.56);
          }
        if (t < 46.2) cam(-1.76, 1.69, 10, -2.9, 1.38);
        else if (t < 48.28) cam(-0.89, 1.54, 9.83, 2, 2.35, 0.69);
        else if (t < 49.78) cam(0.24, 1.68, 10, 3, 5, 1.44);
        else cam(0, 2.1, 11.63, -1.86, 1.79, 0.33);
      }
    } else {
      pitch.visible = true;
      const shout = (
        at: number,
        x: number,
        y: number,
        z: number,
        dir: number,
      ) => {
        echoes.forEach((ring, i) => {
          const f = p(at + i * 0.09, at + 0.69 + i * 0.09);
          if (f > 0 && f < 1)
            show(ring, x + dir * f * 3.7, y, z, 0.13 + 1.44 * f, dir * 1.05);
        });
      };
      const hat = (x: number, y: number, z: number, squash = 0) => {
        show(cap, x, y, z);
        cap.scale.set(1 - 0.64 * squash, 1 + 0.49 * squash, 1 - 0.43 * squash);
      };
      function gorillaRows(count: number, stage: number) {
        for (let i = 0; i < count; i++) {
          const col = (i % 16) - 7.5,
            row = Math.floor(i / 16),
            rise = cl(stage * 1.6 - row * 0.1);
          const x =
            count <= 4
              ? (i - (count - 1) / 2) * 2.32
              : ((i % Math.min(count, 16)) - (Math.min(count, 16) - 1) / 2) *
                1.73;
          apes.add(
            x,
            0.06 + rise * 1.95 + 0.26 * Math.abs(sin(t * 6 + i)),
            row * 1.54 - 0.59 + rise * 0.68,
            count <= 4 ? 1 : 0.84,
            0.35 * sin(i + t * 3),
          );
        }
      }
      if (t < 63.7) {
        show(goal, 0, 0, -2.5);
        const kick = p(53.22, 54.55),
          stop = u(55.34, 56.52),
          tear = u(57.51, 58.66),
          leap = u(59.49, 61.94);
        human(
          0,
          -2.31 + 2.18 * kick + 4 * u(59.34, 61.56),
          2.8 - kick + 2.79 * u(59.34, 61.56),
          t < 55.34 ? "laugh" : "shock",
          2.41 - 1.92 * stop,
          32 + 87 * kick,
          24 + 87 * kick,
          go(52.72, 54.55, 1.2) + go(59.34, 61.56, 1.15),
          0.44 * hop(54.55, 55.28),
        );
        human(
          9,
          3.89 - 2 * stop + 2.41 * u(59.34, 61.56),
          1.35,
          "angry",
          -1.03,
          36 + 103 * stop,
          53,
          go(55.34, 56.52) + go(59.34, 61.56),
        );
        const f = hand(9, "L");
        show(flag, f.x, f.y, f.z, 1, 0, 0.6 * stop);
        show(
          ballGame,
          -1.58 + kick * 2.44,
          0.42 + 1.93 * hop(53.22, 54.55),
          2.21 - 4.14 * kick,
          1,
          t * 6,
        );
        human(
          6,
          -4.76 + 2.78 * p(55.22, 57.42),
          -0.62,
          t < 55.68 ? "happy" : t < 57.5 ? "shock" : "angry",
          0.86,
          22 + 58 * tear,
          28 + 68 * tear,
          go(55.22, 57.42),
          0,
          4,
          -17 * leap,
        );
        const rt = cast[6].root.position;
        hat(rt.x + 0.6 * tear, 3.36 - 1.17 * tear, rt.z + 0.86 * tear, tear);
        if (t > 59.49) {
          const ax = -1.76 + 1.92 * leap;
          pet(
            ape,
            ax,
            1.91 - 0.12 * leap + 2.13 * hop(59.49, 61.94),
            -0.28 - 1.36 * leap,
            1.19 * u(59.49, 60.44),
            0.52 * (1 - leap),
            sin(t * 12) * 0.44,
          );
          ape.limbs.forEach(({ arm }, i) => {
            arm.rotation.x = -2.99 * leap;
            arm.rotation.z = (i ? 1 : -1) * 0.24;
          });
          ape.g.rotation.z = 0.14 * sin(t * 8) * leap;
        }
        if (t < 54.22) cam(0, 2.45, 16, -5, 6.5, 1);
        else if (t < 55.34) cam(0, 2.14, 11.4, 2.87, 0.22, 0);
        else if (t < 56.88) cam(1, 2.52, 11, -1.43, 1.4, 1.22);
        else if (t < 59.34) cam(rt.x + 0.33, 2.31, 9.46, -2.4, 1.55, -0.4);
        else if (t < 61.56) cam(-1.03, 2.88, 13, 3.63, 0.13, -1);
        else cam(0.12, 3.2, 11.9, -2.73, 1.53, -1.5);
      } else if (t < 84.5) {
        const first = u(68.5, 69.46),
          second = u(71.54, 72.66),
          drop = u(80.92, 84.04);
        const number =
          t < 69
            ? 1
            : t < 72.36
              ? 2
              : t < 75.1
                ? 4
                : t < 76.04
                  ? 8
                  : t < 77.1
                    ? 16
                    : t < 78.2
                      ? 32
                      : t < 79.42
                        ? 64
                        : 128;
        show(goal, 0, 0, -1.95);
        goal.scale.y = 1 - 0.91 * drop;
        if (t < 73.74) {
          show(desk, -4.89, 0, 1.79);
          const yell = hop(67.83, 68.84) + hop(70.91, 72.14);
          human(
            6,
            -4.96,
            0.72,
            yell > 0.18 ? "angry" : first ? "shock" : "confused",
            0.57,
            67 + 51 * yell,
            73,
            0,
            0.14 * yell,
            12,
            -6,
            9 * yell,
          );
          hat(-4.96, 3.36 + 0.15 * yell, 0.72);
          const h = hand(6, "R");
          show(mic, h.x - 0.31, h.y - 0.16, h.z, 1, 0, -0.36);
          live.visible = t < 67.1 || sin(t * 19) > -0.62;
          if (t < 69) shout(68.1, -4.4, 2.8, 1.48, 1);
          else shout(71.13, -4.34, 2.8, 1.48, 1);
          if (t < 69) {
            pet(
              ape,
              0.32 * sin(t * 8),
              1.79,
              -0.89,
              1.2,
              0.06,
              sin(t * 8) * 0.6,
            );
            ape.limbs.forEach(({ arm }) => (arm.rotation.x = -3.01));
          } else gorillaRows(number, 1 - second * 0.46);
          if (t < 65.3) cam(-2.51, 2.56, 15.5, 4, 3.82, 0.8);
          else if (t < 67.32) cam(-4.34, 2.09, 8.72, -1.36, 2.7, 1.5);
          else if (t < 69) cam(-4.36, 2.36, 10.71, 2.16, 0.68, 1.4);
          else if (t < 71) cam(-0.59, 2.74, 12, 2, 1.4, -0.6);
          else if (t < 72.58) cam(-4.28, 2.36, 10.38, 1.7, 0.84, 1.32);
          else cam(0, 2.71, 17, 3.83, 5);
        } else if (t < 75.1) {
          show(rail, 0, 0, 0);
          for (let i = 0; i < 5; i++) {
            const k = u(73.76 + i * 0.14, 74.22 + i * 0.14);
            human(
              [7, 1, 2, 3, 4][i],
              (i - 2) * 1.98,
              -1.13,
              i % 2 ? "angry" : "shock",
              0,
              23 + 99 * k,
              29 + 86 * k,
              0,
              1.75 + 0.29 * hop(73.8 + i * 0.12, 74.44 + i * 0.12),
            );
          }
          cam(1.1 - 2.24 * p(73.74, 75.1), 3.7, 13.95, 3.22, 1.85);
        } else if (t >= 77.02 && t < 80.92) {
          const k = p(77.02, 79.62),
            pull = u(79.64, 80.36);
          human(
            0,
            -5.6 + 4.26 * k,
            2.12,
            "shock",
            1.21,
            43,
            25,
            go(77.02, 79.62, 1.27),
          );
          human(
            11,
            -2.81 + 3.62 * k,
            1.55,
            pull ? "grimace" : "confused",
            1.27 - 1.97 * pull,
            26,
            51 + 37 * pull,
            go(77.02, 79.62, 1.01),
            0,
            0,
            15,
            19 * hop(79.34, 80.64),
          );
          const h = hand(11, "R");
          show(plug, h.x, h.y, h.z);
          show(cable, h.x, h.y / 2, h.z);
          cable.scale.set(0.07, h.y, 0.07);
          show(desk, 2.84, 0, 1.09);
          live.visible = t < 80.14;
          if (t < 79.18) cam(-3.87 + 4 * k, 2.18, 12.1, 3.3, 1.89, 1.78);
          else cam(0.76, 1.82, 10.55, 1.14, 3.16, 1.96);
        } else {
          gorillaRows(number, 0);
          if (t < 77.02) cam(0, 2.01, 14, 7.4, 7);
          else if (t < 83.44)
            cam(0, 1.74, 26 + 6 * p(80.92, 83.44), 3, 25, 4.86);
          else cam(0.12, 1.55, 13.2, -2.35, 4.2, -0.78);
        }
      } else if (t < 87.56) {
        show(rail, 0, 0, -0.38);
        human(
          7,
          0,
          -1.14 - 1.14 * p(85.56, 87.56),
          "shock",
          0,
          89,
          71,
          go(85.56, 87.56, 0.61),
          1.78,
          0,
          16,
        );
        human(4, 2.18, -1.45, "shock", -0.83, 87, 83, 0, 1.79);
        for (let i = 0; i < 16; i++)
          apes.add(
            (i - 7.5) * 2,
            1.87 * u(84.5 + i * 0.071, 86.84 + i * 0.063),
            0.25,
            0.93,
            pi,
          );
        if (t < 85.78) cam(0, 2.44, 14.88, -4, 4.78);
        else cam(0, 3.65, 10.64, 3.4, 3.34, -0.41);
      } else if (t < 118.98) {
        const run = p(87.56, 89.85),
          flip = u(91.43, 92.86),
          catchIt = u(93.12, 94.14),
          tug = u(97.06, 98.44),
          borrow = u(106.82, 108.27),
          sprint = p(108.42, 111.32),
          gift = u(113.3, 114.79),
          yell = u(115.52, 117.57);
        const x = -6.13 + 4.83 * run - 1.23 * borrow - 6.1 * sprint,
          z = 0.31 + 1.72 * sprint;
        const look =
          24 * u(93.12, 94.42) -
          48 * u(97.06, 99.22) +
          53 * u(103.32, 104.23) -
          34 * u(105.38, 106.25);
        const turn =
          1.25 - 1.14 * catchIt - 1.44 * borrow + 2.32 * u(110.64, 111.72);
        const mood =
          t < 90.85
            ? "shock"
            : t < 93
              ? "happy"
              : t < 97
                ? "sad"
                : t < 105.42
                  ? "confused"
                  : t < 117.92
                    ? "laugh"
                    : "angry";
        human(
          0,
          x,
          z,
          mood,
          turn,
          22 + 52 * catchIt - 41 * gift,
          16 + 44 * tug + 32 * yell,
          go(87.56, 89.85, 1.33) + go(108.42, 111.32, 1.28),
          0.26 * hop(105.42, 106.24),
          look,
          t < 94 ? -7 : 14,
          10 * gift,
        );
        const left = hand(0, "L"),
          right = hand(0, "R");
        if (t < 108.42) {
          show(cart, 1.18, 0, -0.42);
          human(
            8,
            1.15,
            -1.57,
            t < 91.42 ? "smile" : "grimace",
            -0.41,
            13 + 85 * flip,
            62 + 56 * flip,
            0,
            0,
            -11,
            11,
            11 * flip,
          );
          show(
            steamer,
            1.18 - 1.04 * flip,
            1.67 + 1.41 * flip,
            0.17,
            1,
            0,
            pi * flip,
          );
        }
        const bx = x - 2.72 + 1.37 * tug + 3.12 * u(108.42, 111.35),
          bz = z + 0.35;
        if (t >= 97.06) {
          pet(
            bo,
            bx,
            0.34 * hop(97.33, 98.19) + 0.28 * hop(114.38, 115.4),
            bz,
            0.91,
            t < 110.24 ? 1.01 : -0.69,
            t > 108.42 && t < 111.4 ? sin(t * 12) : 0,
            0,
            -0.18,
          );
          bo.limbs[0].arm.rotation.x = -1.94;
          bo.limbs[1].arm.rotation.x = -1.85 * tug;
          const hold = paw(bo, 0);
          if (t < 108.42)
            show(cutlery, hold.x, hold.y, hold.z + 0.25, 1.12, 0, -0.33);
        }
        if (t >= 93.1) {
          const here = new T.Vector3(0.15, 2.76, 0.53)
            .lerp(left, catchIt)
            .lerp(paw(bo, 0), gift);
          show(
            snack,
            here.x,
            here.y + 0.32 + hop(93.1, 94.14) * 0.36 + hop(113.3, 114.79) * 0.42,
            here.z + 0.15,
            1.11,
          );
        }
        if (t >= 106.69) {
          const from = p(106.69, 107.62);
          human(
            10,
            -6.1 + 1.56 * from,
            -0.56,
            "shock",
            1.16,
            74,
            24,
            go(106.69, 107.62),
            0,
            0,
            11,
          );
          if (t > 110) cast[10].root.visible = shade[10].visible = false;
          const at = hand(10, "L").lerp(right, borrow);
          show(
            horn,
            at.x,
            at.y,
            at.z + 0.23,
            0.84,
            1.2 - 2.21 * borrow + 2.54 * yell,
          );
          if (t >= 117.92) shout(117.92, x + 0.54, 2.36, z + 0.8, 1);
        }
        if (t < 89.28) cam(x + 1.22, 2.2, 12.22, 3, 2.23, z);
        else if (t < 91.42) cam(0.16, 2.27, 12.75, -2, 1.74);
        else if (t < 93.12) cam(0.78, 2.42, 10.6, -3, 3.7);
        else if (t < 94.96) cam(-0.15, 2.04, 9.57, 2.16, 2.1, 0.51);
        else if (t < 97.06) cam(-1.29, 2.28, 10.21, -2.37, 0.22, 0.46);
        else if (t < 99.22) cam(x - 1.11, 1.62, 10.08, -2.68, 2.5, z);
        else if (t < 102.38) cam(bx + 0.39, 1.39, 7.61, 2.85, 1.55, bz);
        else if (t < 105.42)
          cam(
            x - 0.92 + 1.52 * u(103.55, 104.22),
            1.88,
            9.3,
            -1.44,
            2.64,
            z + 0.54,
          );
        else if (t < 106.82) cam(x, 2.41, 8.25, 2.1, 0.41, z);
        else if (t < 108.42) cam(-3.35, 2.01, 11.6, -2.2, 1.04);
        else if (t < 111.36) cam(x, 2.18, 13, -4.3, 3.15, z);
        else if (t < 113.3) cam(x + 0.97, 1.99, 10.87, 3.56, 1.97, z);
        else if (t < 115.52) cam(x + 1.1, 1.74, 9.23, -1, 3.28, z + 0.45);
        else cam(x + 0.81, 2, 11.42, -3 + 4 * yell, 0.88, z);
      } else if (t < 137.58) {
        const split = u(118.98, 119.74),
          stages = [121.82, 122.28, 122.74, 123.2, 123.66, 124.12];
        const count = 2 ** (1 + stages.filter((s) => t >= s).length);
        const advance = p(124.92, 128.04),
          jump = hop(128.88, 130.58),
          feed = u(130.02, 131.54);
        if (t < 124.92) {
          human(0, -2.64, 0, "laugh", 1.12, 64, 83, 0, 0.21 * hop(119, 119.7));
          const h = hand(0, "R");
          show(horn, h.x, h.y, h.z, 0.9, 1.5);
          for (const at of stages)
            if (t >= at && t < at + 0.46) shout(at, -1.9, 2.29, 0.76, 1);
        }
        if (t >= 127.34 && t < 132) show(rail, 0, 0, -1.3);
        const rtX = 1.96,
          rtZ = 18.4;
        if (t >= 131.9) {
          const hic =
            hop(135.52, 135.87) + hop(136.01, 136.33) + hop(136.61, 137.05);
          human(
            6,
            rtX,
            rtZ,
            hic > 0.31 ? "grimace" : "shock",
            -0.87,
            83,
            83,
            0,
            0.38 * hic,
            0,
            -9,
          );
          hat(rtX, 3.36 + 0.38 * hic + 1.68 * hop(136.61, 137.57), rtZ);
        }
        for (let i = 0; i < count; i++) {
          const j = i % 16,
            k = Math.floor(i / 16),
            angle = i * 2.4;
          const vx =
              (j - (Math.min(count, 16) - 1) / 2) *
              (count === 2 ? 1.86 * split : 1.67),
            vz = k * 1.64 + 4 * advance;
          const dest = u(127.34, 128.88),
            lx = vx,
            ly =
              0.08 +
              0.16 * Math.abs(sin(t * 9 + i)) +
              2.85 * dest +
              3.85 * jump -
              2.86 * u(129.2, 130.68),
            lz = vz - 5.74 * dest + 4.29 * u(128.88, 130.62);
          const into = u(131.9 + (127 - i) * 0.025, 133.52 + (127 - i) * 0.025);
          const scale = count === 2 ? 0.99 : 0.79;
          if (t < 131.9 || into < 0.11)
            greens.add(
              lx + 0.75 * feed,
              ly,
              lz + 1.4 * feed,
              scale,
              0.19 * sin(t * 4 + i) - 2.42 * feed,
            );
          if (t >= 127.34 && into < 1) {
            const gx = vx * (1 - into) + rtX * into,
              gy = 0.06 + 5.6 * sin(pi * into) + 1.95 * into,
              gz = (k * 1.64 + 1.6) * (1 - into) + rtZ * into;
            apes.add(
              gx,
              gy,
              gz,
              (0.97 + 0.07 * feed) * (1 - into),
              0.26 * sin(i) + into * 6,
              into * angle * 0.036,
            );
          }
          const bite = u(130.42, 131.52);
          if (bite < 1)
            buns.add(
              lx - 0.59 * (1 - bite),
              (ly + 1.47) * (1 - bite) +
                1.32 * bite +
                0.44 * hop(130.42, 131.52),
              (lz + 0.53) * (1 - bite) + (k * 1.64 + 2.42) * bite,
              1.08 * (1 - bite ** 6),
            );
        }
        if (t < 121.82) cam(-0.48, 1.87, 12.1, -2.23 + 2.6 * split, 1.77);
        else if (t < 123.2) cam(0, 2, 15.34, 5.3, 6.6);
        else if (t < 124.92) cam(0, 1, 26, -4.33, 29, 6);
        else if (t < 127.34)
          cam(-0.56, 1.25, 11.27, -2, 2, 11.65 + advance * 4);
        else if (t < 128.88) cam(0.12, 3.16, 16, -3.91, 9.24, 1.37);
        else if (t < 130.02) cam(0, 4.15, 23, 9.2, 13.5, 5.4);
        else if (t < 131.9) cam(-0.11, 1.79, 9.55, 2.34, 3.26, 13.16);
        else if (t < 134.6) cam(0.92, 3.1, 20, -12, 13, 13);
        else cam(1.57, 2.51, 11.66, 5.17, 2.25, rtZ);
      } else {
        show(rail, 0, 0, -2.64);
        rail.visible = t < 145.72;
        const down = p(137.58, 139.76),
          hug = u(139.28, 140.15) * (1 - u(140.91, 141.87)),
          whisper = u(140.9, 142.09),
          look = u(144.8, 145.71);
        const x = -3.67 + 3.03 * down;
        human(
          0,
          x,
          0.33,
          t < 141 ? "happy" : t < 144.8 ? "confused" : "shock",
          1.11 - 0.85 * look,
          18 + 67 * hug + 42 * look,
          18 + 59 * hug + 43 * look,
          go(137.58, 139.76, 0.91),
          0,
          0,
          13 + 11 * look,
          13 * hug,
        );
        human(
          7,
          1.64 - 0.82 * down - 0.41 * hug,
          -2.38 + 3.04 * down,
          t < 140.9 ? "laugh" : t < 145 ? "confused" : "shock",
          -1.14,
          21 + 56 * hug,
          13 + 72 * hug + 52 * whisper,
          go(137.58, 139.76, 1.12),
          1.72 * (1 - u(137.58, 138.98)) + 0.66 * hop(137.65, 139.14),
          0,
          0,
          -3 * whisper,
        );
        for (let i = 0; i < 127; i++) {
          const a = i * 2.4,
            r = 1.43 + Math.sqrt(i) * 0.89,
            arrive = u(144.75 + i * 0.009, 146.67 + i * 0.009);
          if (arrive > 0 && (t < 148.78 || sin(a) * r < 1.66))
            greens.add(
              Math.cos(a) * r,
              0.08 + 0.18 * Math.abs(sin(7 * t + i)),
              0.33 + sin(a) * r,
              0.67 * arrive,
              -a - pi / 2,
            );
        }
        if (t >= 145.26) {
          pet(
            bo,
            -1.58,
            0.17 * Math.abs(sin(t * 7)),
            1.1,
            0.82,
            1.12,
            0,
            0,
            -0.2,
          );
          bo.limbs[1].arm.rotation.x = -1.87;
        }
        if (t < 139.84) cam(-0.24, 2.36, 13.44, 3.82, 3.12);
        else if (t < 141.1) cam(0, 1.9, 10.3, -1.42, 1.45, 0.56);
        else if (t < 142.92) cam(0, 2.06, 9.26, 2.33, 0.49, 0.52);
        else if (t < 145.72) cam(-0.34, 2.14, 10.56, -2.3, 2.6, 0.45);
        else if (t < 148.78)
          cam(0, 1.08, 12.64, 2.34, 12 + 15 * u(145.72, 148.78));
        else cam(-0.67, 1.74, 10.32, 2.83, 2.86, 1.07);
      }
    }
  }
  return { root, update };
}
