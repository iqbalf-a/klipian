import * as T from "three";
import { createOutdoor, studUv } from "../../src/blocky/outdoor.tsx";
import { createCity } from "../../src/blocky/city.ts";
import { createCityLife } from "../../src/blocky/cityLife.ts";
import {
  group,
  mesh,
  box,
  mat,
  ball,
  cyl,
  rim,
  sign,
  tau,
  yellow,
  rubber,
  jade,
  candy,
  iron,
  hot,
  lit,
  copper,
} from "./models.ts";
import { route, W } from "./route.ts";
import { players } from "./players.ts";

function arcade(root: T.Group) {
  const room = group(root),
    machine = group(room),
    bag = group(room),
    stick = group(room, -1, 1.35, 1.28);
  box(room, "#222348", 0, -0.1, 0, 60, 0.2, 60);
  box(room, "#282552", 0, 6, -8, 60, 16, 0.34);
  for (let j = -6; j <= 6; j++) {
    const row = group(room, j * 3.8, 0, -5.92);
    box(row, j % 2 ? "#384eac" : "#8e356d", 0, 2.56, 0, 3.44, 5.2, 2.7, 0.22);
    box(row, rubber, 0, 3, 1.4, 3.13, 3.3, 0.25);
    box(row, j % 2 ? lit : hot, 0, 4.96, 1.49, 2.7, 0.15, 0.12);
    for (let n = 0; n < 9; n++)
      ball(row, [yellow, jade, candy][(n + 6 + j) % 3], 1.19 * Math.cos(n * 9), 2 + 0.38 * Math.sin(n), 1.69, 0.42);
    for (const s of [-1, 1]) box(row, j % 2 ? "#71eaff" : "#ff9cf5", s * 1.53, 3, 1.58, 0.08, 3.42, 0.1);
  }
  box(machine, jade, 0, 1, 0, 6.4, 2, 4.1, 0.24);
  box(machine, candy, 0, 6.13, 0, 6.55, 1.18, 4.16, 0.24);
  sign(machine, "CAPIT KOTA", 0, 6.18, 2.1, 5.22, 0.85, "#911a40", "#ffef84");
  box(machine, rubber, 0, 1, 2.07, 2.25, 1.27, 0.22, 0.12);
  box(machine, "#471c36", 0, 1, 2.213, 1.97, 1, 0.12);
  sign(machine, "HADIAH", 0, 1.1, 2.31, 1.73, 0.42);
  const lamps: T.Mesh[] = [];
  for (const s of [-1, 1]) {
    for (const d of [-1, 1]) box(machine, yellow, 3 * s, 3.84, 1.83 * d, 0.26, 4, 0.26);
    box(machine, candy, s * 2.38, 1.03, 2.07, 0.86, 1.3, 0.28, 0.13);
    box(machine, rubber, s * 2.38, 1.25, 2.24, 0.46, 0.09, 0.04);
    for (let i = 0; i < 12; i++) lamps.push(ball(machine, lit, 2.98 * s, 2.12 + i * 0.3, 1.99, 0.081));
  }
  const city = group(machine, 0, 2.05, 0);
  box(city, "#405264", 0, 0, 0, 5.78, 0.14, 3.83);
  for (let j = 0; j < 8; j++)
    for (let k = 0; k < 5; k++) {
      if (j > 1 && j < 6 && k > 0) continue;
      const block = group(city, j * 0.69 - 2.39, 0, k * 0.69 - 1.38),
        h = 0.4 + 1.13 * (0.5 + 0.5 * Math.cos(j * 8 + k * 2));
      box(block, ["#cc6651", "#6d90c8", "#e09e62", "#6ab0a8"][(j + k) % 4], 0, h / 2, 0, 0.56, h, 0.51);
      box(block, "#ffe8c9", 0, h, 0, 0.59, 0.083, 0.56);
      for (let n = 0.27; n < h; n += 0.33) box(block, "#203957", 0, n, 0.26, 0.42, 0.136, 0.02, 0);
    }
  for (const s of [-1, 1]) {
    for (let i = -3; i <= 3; i++) box(city, "#fff7de", i * 0.32, 0.084, s * 1.14, 0.14, 0.018, 0.036, 0);
    for (let j = 0; j < 4; j++) {
      const x = s * 1.16,
        z = j * 0.46 - 0.68;
      cyl(city, copper, x, 0.24, z, 0.036, 0.34);
      ball(city, "#369850", x, 0.49, z, 0.163);
    }
  }
  box(city, "#6db854", 0, 0.09, 0, 2.64, 0.05, 1.81);
  box(city, "#285bad", 0, 0.14, 0, 0.45, 0.08, 0.26);
  rim(city, candy, 0.84, 0.16, 0, 0.32, 0.072);
  const tram = group(machine, 0, 4.26, 0);
  cyl(tram, rubber, 0, 0.83, 0, 0.042, 1.58);
  for (let i = 0; i < 5; i++) cyl(tram, [iron, candy, copper, candy, rubber][i], 0, 0.14 * i, 0, 0.86, 0.14);
  for (let i = 0; i < 6; i++) rim(tram, copper, 0, 0.11 + 0.066 * i, 0, 0.87, 0.025);
  cyl(tram, rubber, 0, -0.45, 0, 0.039, 0.91);
  cyl(tram, candy, 0, -0.93, 0, 0.23, 0.19);
  const pane = box(
    machine,
    new T.MeshPhysicalMaterial({ color: "#abfaff", transparent: true, opacity: 0.092, roughness: 0.16, depthWrite: false }),
    0,
    3.88,
    1.96,
    5.8,
    3.69,
    0.02,
    0,
  );
  pane.castShadow = false;
  for (const s of [-1, 1]) box(machine, "#d6ffff", s * 2.54, 4.05, 1.99, 0.033, 0.99, 0.038).rotation.z = -0.36;
  box(stick, jade, 0, -0.65, 0, 1.48, 1.36, 1.15, 0.15);
  cyl(stick, rubber, 0, 0.04, 0, 0.36, 0.11);
  const shaft = cyl(stick, iron, 0, 0.32, 0, 0.06, 1),
    knob = ball(stick, candy, 0, 0.65, 0, 0.22);
  box(bag, "#6f2d83", 0, 0.32, 0, 3.56, 0.64, 2.9, 0.25);
  for (const s of [-1, 1]) {
    box(bag, "#a6498c", s * 1.69, 0.59, 0, 0.22, 1.06, 2.75, 0.1);
    box(bag, "#e45878", 0, 0.48, s * 1.39, 3.45, 0.82, 0.22, 0.1);
    box(bag, yellow, 0, 0.91, s * 1.4, 3.25, 0.065, 0.11);
    for (let i = 0; i < 23; i++) box(bag, copper, (i - 11) * 0.14, 0.94, s * 1.4, 0.07, 0.05, 0.14, 0);
  }
  const loop = rim(bag, "#572766", 0, 1.03, -1.38, 0.84, 0.105);
  loop.rotation.x = 0;
  return (t: number, set: string, hand: T.Vector3) => {
    room.visible = ["prize", "machine", "bag"].includes(set);
    bag.visible = set === "bag";
    machine.visible = set === "machine";
    stick.visible = set === "prize" && t >= W[235] && t < W[251];
    if (stick.visible) {
      const d = hand.sub(stick.position);
      d.z += 0.12;
      knob.position.copy(d);
      shaft.position.copy(d).multiplyScalar(0.5);
      shaft.scale.y = d.length();
      shaft.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    }
    tram.position.x = Math.sin(t * 2.6) * 1.4;
    lamps.forEach((b, i) => (b.material = (i + Math.floor(t * 13)) % 3 ? lit : hot));
    bag.position.y = 0.024 * Math.sin(t * 7);
  };
}

export function build(gl: T.WebGLRenderer) {
  const root = new T.Group(),
    town = group(root),
    day = createOutdoor(gl, [0, 0, 0]),
    city = createCity();
  root.add(day.rig);
  day.rig.children[0].renderOrder = -10;
  const life = createCityLife(city, {
    origin: [-33, -21],
    area: [-303, 303, -351, 280],
    clear: [[-25, 25, -13, 13]],
    seed: 328,
    people: 206,
  });
  town.add(life.root);
  const soft: T.Object3D[] = [...life.soft];
  const slab = (p: T.Group, m: T.Material, x: number, y: number, z: number, w: number, h: number, d: number, k = 4) =>
    mesh(p, m, x, y, z, studUv(new T.BoxGeometry(w, h, d), k));
  const kerb = city.solid("concrete", "#d9c8af"),
    chalk = mat("#fff3cb"),
    wood = city.solid("wood", "#b46c44"),
    brick = city.solid("brick", "#ce9274"),
    grass = city.solid("grass", "#79ad51");
  slab(town, city.solid("concrete", "#4e505b"), 0, -0.19, 0, 820, 0.29, 820, 7);
  slab(town, kerb, 0, 0.049, 0, 50, 0.25, 26);
  for (const s of [-1, 1]) {
    for (let i = -12; i <= 12; i++) box(town, i % 2 ? rubber : kerb, 2 * i, 0.13, 12.9 * s, 1.98, 0.22, 0.26, 0.01);
    for (let j = 0; j < 9; j++) box(town, chalk, -14, 0.008, s * (14 + j * 1.6), 3.6, 0.023, 0.64, 0);
    for (let j = -2; j <= 2; j++) town.add(city.tree([s * 23, 0.18, 5 * j], 0.84, 88 + j));
    for (let j = 0; j < 2; j++)
      town.add(
        city.building([s * (17.6 - j * 10.7), 0.18, -9], 0, 17 + j + s * 2, { w: 10, d: 7.3, floors: 2 + j, shop: true }),
      );
  }
  const square = group(town),
    field = group(town),
    bed = group(town),
    store = group(town),
    wedding = group(town),
    stall = group(town),
    home = group(town);
  const places = { square, field, bed, store, wedding, stall, home };
  for (const [place, name] of [
    [store, "TOKO RUSDI"],
    [home, ""],
  ] as const) {
    place.add(city.building([0, 0.18, -8.42], 0, name ? 4 : 9, { w: 10.42, d: 7, floors: 3, shop: !!name }));
    if (name) {
      for (let j = 0; j < 18; j++) box(place, j % 2 ? "#54748c" : "#63869b", 0, 0.34 + j * 0.222, -4.58, 6, 0.226, 0.24);
      sign(place, name, 0, 4.97, -4.2, 6.3, 1.13, "#902134");
      for (const s of [-1, 1]) slab(place, brick, s * 3.46, 2.44, -4.4, 0.69, 4.62, 0.76);
    }
  }
  // Keep a clear sight line down the lane from the opening plaza.
  for (const s of [-1, 1]) {
    square.add(city.tree([s * 4.81, 0.18, -4.18], 0.59, s + 33));
    cyl(square, rubber, s * 3.13, 1.27, -3.45, 0.061, 2.49);
    for (let i = 0; i < 3; i++) box(square, i % 2 ? yellow : jade, s * 3.13, 1.84 + i * 0.34, -3.45, 0.32, 0.21, 0.33);
  }
  const pitch = group(town);
  slab(pitch, grass, 0, 0.182, 0, 42, 0.036, 21);
  for (const s of [-1, 1]) {
    box(pitch, chalk, 0, 0.208, 9 * s, 36, 0.02, 0.12, 0);
    box(pitch, chalk, s * 18, 0.208, 0, 0.14, 0.02, 18, 0);
    for (const d of [-1, 1]) cyl(pitch, chalk, s * 18, 1.61, d * 3, 0.073, 2.83);
    box(pitch, chalk, s * 18, 3, 0, 0.14, 0.14, 6);
  }
  box(pitch, chalk, 0, 0.208, 0, 0.12, 0.02, 18, 0);
  rim(pitch, chalk, 0, 0.209, 0, 3.6, 0.076);
  field.add(city.building([0, 0.18, -9], 0, 15, { w: 10.45, d: 7.2, floors: 2, shop: false }));
  sign(field, "SEKOLAH", 0, 5, -5.1, 7, 1.32);
  const goals = pitch.children.filter((o) => o instanceof T.Mesh && o.position.y > 1);
  const pad = group(field, 0, 0.2, 0);
  box(pad, "#163f84", 0, 0.22, 0, 5.4, 0.43, 3.82, 0.12);
  box(pad, "#218ada", 0, 0.45, 0, 5.36, 0.14, 3.79, 0.068);
  for (const s of [-1, 1]) {
    box(pad, chalk, 2.32 * s, 0.534, 0, 0.097, 0.021, 3.62);
    cyl(field, yellow, s * 2.91, 2.16, -1.33, 0.073, 4);
  }
  const hole = group(field, 15, 0.2, 0);
  cyl(hole, "#140c1a", 0, 0.027, 0, 3.56, 0.08);
  for (let j = 0; j < 4; j++) rim(hole, j === 3 ? hot : candy, 0, 0.12 + j * 0.15, 0, 3.72 - j * 0.124, 0.21);
  for (let j = 0; j < 18; j++)
    ball(hole, yellow, 3.79 * Math.sin((tau * j) / 18), 0.39, 3.79 * Math.cos((tau * j) / 18), 0.12);
  // Bedding, bolsters and open window.
  slab(bed, city.solid("planks", "#af774d"), 0, 0.16, 0, 15, 0.08, 14);
  slab(bed, brick, 0, 4.25, -3.85, 15, 8.2, 0.24);
  for (const s of [-1, 1]) {
    slab(bed, wood, 2.21 * s, 0.78, 0, 0.24, 1.27, 3.6);
    slab(bed, wood, s * 3.8, 2.48, -2.52, 1.6, 1.4, 1.32);
    cyl(bed, yellow, 3.8 * s, 3.78, -2.55, 0.41, 1, 0.67);
  }
  box(bed, wood, 0, 0.49, 0, 4.45, 0.57, 3.4);
  const mattress = box(bed, "#b7e3eb", 0, 1, 0, 4.26, 0.59, 3.4, 0.21);
  box(bed, "#fff0cd", 0, 1.48, -1.08, 2.77, 0.46, 1.15, 0.22);
  for (let j = 0; j < 10; j++) box(bed, j % 2 ? "#26799a" : "#318faf", j * 0.425 - 1.9, 1.12, 1.19, 0.43, 0.41, 1.14, 0.09);
  for (const s of [-1, 1]) {
    box(bed, wood, s * 1.42, 4.4, -3.57, 2.84, 3.7, 0.35);
    box(bed, "#75b6c2", s * 1.42, 4.4, -3.35, 2.55, 3.45, 0.1);
    box(bed, "#ffe3ae", s * 2.83, 4.57, -3.11, 1.18, 4.5, 0.54, 0.21);
  }
  const petals = group(wedding);
  for (let j = 0; j < 17; j++) {
    const a = (j * Math.PI) / 16,
      xx = -1.6 + 5.55 * Math.cos(a),
      yy = 0.22 + 5.79 * Math.sin(a);
    ball(wedding, "#246845", xx, yy, -2, 0.91);
    for (let k = 0; k < 5; k++)
      ball(
        petals,
        ["#fff1be", "#e54973", "#ffb9a1"][k % 3],
        xx + 0.56 * Math.sin(k * 1.28),
        yy + 0.55 * Math.cos(k * 1.28),
        -1.27,
        0.31,
      );
  }
  for (let j = -4; j <= 4; j++) box(wedding, j % 2 ? "#ffe0ae" : "#fff1d3", -1.6 + j, 2.77, -2.57, 1.11, 5.34, 0.69, 0.35);
  slab(wedding, city.solid("fabric", "#bb264f"), -1.6, 0.18, 3, 8, 0.04, 14);
  // Street stall. The hoist reaches the diner in front of the awning.
  for (const s of [-1, 1]) cyl(stall, wood, -1.4 + s * 3.92, 2.85, -2.26, 0.13, 5.48);
  for (let j = 0; j < 16; j++) {
    const m = j % 2 ? "#f5d398" : "#af2627";
    box(stall, m, -5.55 + j * 0.55, 5.78, -3, 0.56, 0.16, 4.16).rotation.x = 0.18;
    box(stall, m, -5.55 + j * 0.55, 5.13, -0.93, 0.56, 0.61, 0.14, 0.07);
  }
  sign(stall, "BAKSO KIPLI", -1.41, 4.27, -1.16, 6.1, 1.05, "#146358", "#fff2bb");
  slab(stall, wood, -1.46, 1.05, -2.24, 7.7, 1.72, 1.25);
  slab(stall, wood, -1.44, 1.94, -2.23, 8, 0.12, 1.51);
  cyl(stall, iron, -4.36, 2.51, -2.23, 0.61, 1);
  rim(stall, rubber, -4.36, 3.04, -2.23, 0.56, 0.056);
  for (let j = 0; j < 6; j++) {
    const x = -0.31 + j * 0.38;
    cyl(stall, j % 2 ? candy : yellow, x, 2.34, -2, 0.142, 0.6);
    cyl(stall, rubber, x, 2.72, -2, 0.064, 0.21);
  }
  for (const s of [-1, 1]) {
    cyl(stall, wood, -1.3 + 2.32 * s, 0.81, 1.96, 0.09, 1.46);
  }
  slab(stall, wood, -1.3, 1.52, 1.96, 5.74, 0.13, 0.81);
  const tube = group(root);
  cyl(tube, rubber, 0, 2, -11, 4, 0.4).rotation.x = 1.57;
  const lining = mesh(tube, mat("#ba264c", 0.21), 0, 2, 12, new T.CylinderGeometry(3.92, 3.92, 52, 40, 1, true));
  lining.rotation.x = 1.571;
  lining.material.side = T.BackSide;
  for (let i = 0; i < 19; i++)
    rim(tube, i % 3 ? candy : mat("#42cbcf", 0.14, 0.43, 0.62), 0, 2, i * 2 - 5, 3.8, 0.13).rotation.x = 0;
  const arcadeUpdate = arcade(root),
    cast = players(root),
    fog = new T.FogExp2(day.haze, 0.004);
  return {
    root,
    soft,
    update(t: number, cam: T.Camera, scene: T.Scene) {
      const { set, pulse } = route(t);
      town.visible = set in places;
      tube.visible = set === "tube";
      Object.entries(places).forEach(([key, g]) => (g.visible = key === set));
      pitch.visible = set === "field" || (set === "square" && t >= W[24]);
      goals.forEach((o) => (o.visible = set === "square"));
      pad.scale.y = 1 - 0.36 * pulse(148, 0.52);
      petals.position.y = 0.29 * pulse(63, 0.64);
      mattress.scale.y = 1 - 0.21 * pulse(40, 0.55);
      day.update(cam, t);
      scene.environment = day.env;
      scene.fog = fog;
      fog.density = cam.position.y > 31 ? 0.00124 : town.visible ? 0.0041 : 0.0005;
      if (town.visible) life.update(t, { night: 0, awake: true });
      cast.update(t, cam);
      arcadeUpdate(t, set, cast.handle());
    },
    dispose() {
      day.dispose();
      city.dispose();
      life.dispose();
      cast.dispose();
    },
  };
}
