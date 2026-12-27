import * as T from "three";
import { createOutdoor, createSky, studUv } from "../../src/blocky/outdoor.tsx";
import { createCity } from "../../src/blocky/city.ts";
import { createCityLife } from "../../src/blocky/cityLife.ts";
import { label } from "../../src/blocky/kit.ts";
import { W, Y, loc, ramp, stillTime } from "./cast.ts";
import { box, ball, disc, ring, group, mesh, steel, light, gem, tau, rand, flecks } from "./forms.ts";
import { door, heavens } from "./heavens.ts";
import { players } from "./players.ts";

function palace(root: T.Group, city: ReturnType<typeof createCity>) {
  const hall = group(root),
    fleet = group(root),
    blue = steel("#15204d", 0.32, 0.34),
    brass = steel("#d59634", 0.33, 0.52),
    pearl = steel("#d3d4ec", 0.37),
    lit = light("#67ffff", 1.62),
    hot = light("#ffb942", 1.76);
  const stone = city.solid("tiles", "#78789c"),
    carpet = city.solid("fabric", "#a12257");
  const slab = (g: T.Group, m: T.Material, x: number, y: number, z: number, w: number, h: number, d: number) =>
    mesh(g, studUv(new T.BoxGeometry(w, h, d), 4), m, x, y - h / 2, z);
  slab(hall, stone, 0, Y, 0, 36, 0.6, 38);
  slab(hall, carpet, 0.5, Y + 0.01, 0, 5, 0.04, 28);
  for (const s of [-1, 1]) {
    box(hall, brass, 0.5 + s * 2.42, Y + 0.03, 0, 0.13, 0.04, 28);
    for (let j = 0; j < 4; j++) {
      const col = group(hall, s * 7, 0, 9 - j * 7);
      disc(col, blue, 0, 6.9, 0, 0.8, 14, 1.1);
      for (const y of [0.56, 1.05, 11.6, 12.34, 13.25]) disc(col, brass, 0, y, 0, 1.4, 0.38);
      box(col, lit, 0, 6.2, 0.91, 0.16, 9, 0.13);
      ring(col, brass, 0, 8.3, 0, 1.87, 0.16);
      gem(col, hot, -s * 1.85, 8.3, 0, 0.58);
    }
    box(hall, blue, 1 + s * 8.18, 4.4, -6, 10, 9, 1);
    box(hall, brass, 1 + s * 3.05, 4, -5.41, 0.38, 8.2, 0.76);
    box(hall, lit, 1 + s * 3.3, 4, -5.35, 0.1, 7.89, 0.18);
    for (let j = 0; j < 3; j++) box(hall, brass, 1 + s * (4 + j * 0.88), 4, -5.3, 0.18, 7 - j, 0.21);
    gem(hall, hot, 1 + s * 4.8, 4, -5.1, 0.65);
  }
  box(hall, blue, 1, 9, -6, 7, 3.4, 1.2);
  ring(hall, brass, 1, 8.2, -5.2, 1.24, 0.14);
  gem(hall, lit, 1, 8.2, -5.1, 0.71);
  for (let i = 0; i < 3; i++) ring(hall, i % 2 ? lit : brass, 1, 3.7, -6.7 - i, 6 + i, 0.14);
  const panels = [-1, 1].map((s) => {
    const leaf = group(hall, 1 + 3 * s, 0, -6);
    box(leaf, blue, -s * 1.5, 3.82, 0, 3, 7.3, 0.5);
    for (const x of [0.2, 2.8]) box(leaf, brass, -s * x, 3.82, 0.27, 0.18, 7.12, 0.22);
    for (const y of [0.58, 6.95]) box(leaf, brass, -1.5 * s, y, 0.28, 2.6, 0.28, 0.22);
    gem(leaf, brass, -1.52 * s, 4, 0.3, 1.19);
    gem(leaf, lit, -1.52 * s, 4, 0.73, 0.72);
    ball(leaf, brass, -s * 2.61, 3, 0.5, 0.26);
    return leaf;
  });
  const portal = door(hall);
  portal.g.position.set(1, 2.8, -6.87);
  portal.g.scale.setScalar(2.85);
  // Raised causeway and ranks at different elevations, three colours of uniform and standards.
  slab(fleet, stone, 0, 0, -38, 75, 1.7, 110);
  slab(fleet, carpet, 0, 0.04, -38, 4.3, 0.1, 108);
  for (const s of [-1, 1]) {
    box(fleet, hot, 2.1 * s, 0.13, -38, 0.09, 0.1, 108);
    for (let i = 0; i < 11; i++) {
      const col = group(fleet, s * (6 + 2.19 * i), 0, -80 + Math.abs(i - 5));
      const h = 36 - i * 2.1;
      disc(col, blue, 0, h / 2, 0, 1.3, h, 2.2);
      disc(col, brass, 0, h, 0, 0.08, 6, 1.55);
      box(col, lit, 0, h * 0.48, 1.73, 0.22, h * 0.87, 0.21);
      gem(col, hot, 0, h + 3, 0, 0.83);
    }
    for (let i = 0; i < 10; i++) {
      const m = group(fleet, 11 * s, 0, 12 - 9.1 * i);
      disc(m, brass, 0, 7, 0, 0.14, 14);
      box(m, i % 2 ? blue : carpet, s * 1.54, 10.5, 0, 3.1, 6, 0.18);
      gem(m, hot, s * 1.54, 10.5, 0.17, 1.02);
      gem(m, lit, 0, 14, 0, 0.5);
    }
  }
  // The dais echoes the boy's birthday circle. Layer curved ribs, steps, balconies and luminous jambs.
  for (let j = 0; j < 7; j++) {
    const r = 10 - j * 0.76;
    disc(fleet, j % 2 ? blue : brass, 0, 0.39 * j, -73, r, 0.42);
    ring(fleet, j % 2 ? hot : brass, 0, 0.409 * j + 0.22, -73, r - 0.16, 0.095).rotation.x = Math.PI / 2;
  }
  for (let j = 0; j < 6; j++) {
    const h = 12 + j * 2.68;
    for (const s of [-1, 1]) {
      const stem = group(fleet, s * (7.4 + 2.48 * j), 0, -74.3);
      box(stem, pearl, 0, h * 0.45, 0, 1.05, h * 0.9, 1.16, 0.3);
      for (let f = 0; f < 5; f++) disc(stem, brass, 0, h * (0.16 * f + 0.12), 0, 0.84, 0.38);
      gem(stem, lit, 0, h * 0.94, 0, 0.77);
    }
  }
  for (let j = 0; j < 5; j++) ring(fleet, j % 2 ? brass : lit, 0, 5, -78 - j * 2, 7 + j * 1.47, 0.42);
  gem(fleet, hot, 0, 11, -72, 2.78);
  const uniforms = ["#228bad", "#733eab", "#a14751"].map((c) => steel(c, 0.41, 0.28));
  const count = 42 * 12 * 2;
  function soldiers(m: T.Material, y: number, x: number, w: number, h: number, d: number, z = 0, kind = -1) {
    const fill = flecks(fleet, m, count);
    fill((i, o) => {
      const row = Math.floor(i / 24),
        col = Math.floor(i / 2) % 12,
        s = i % 2 ? 1 : -1;
      o.position.set(s * (3.68 + col * 2.55) + x, y, 14 - row * 2.12 + z);
      if (kind < 0 || kind === Math.floor(col / 4)) o.scale.set(w, h, d);
      else o.scale.setScalar(0);
    });
  }
  uniforms.forEach((m, i) => soldiers(m, 1.79, 0, 1.3, 1.21, 0.78, 0, i));
  soldiers(blue, 2.85, 0, 1.27, 1.13, 1.1);
  soldiers(brass, 3.46, 0, 1.45, 0.23, 1.24);
  soldiers(lit, 2.85, 0, 0.89, 0.19, 0.57, 0.34);
  soldiers(brass, 1.43, 0, 1.43, 0.22, 0.94);
  for (const s of [-1, 1]) {
    soldiers(blue, 0.65, 0.34 * s, 0.52, 1.3, 0.63);
    soldiers(blue, 1.92, 0.85 * s, 0.38, 1.06, 0.55);
    soldiers(brass, 2.33, 0.85 * s, 0.51, 0.31, 0.79);
  }
  soldiers(brass, 3.68, 0, 0.34, 0.42, 0.65);
  soldiers(lit, 1.96, 0, 0.38, 0.38, 0.37, 0.34);
  soldiers(brass, 2.17, 0, 1.03, 0.07, 0.25, 0.36);
  soldiers(brass, 2.09, 0.97, 0.075, 4.2, 0.075, 0.44);
  soldiers(hot, 4.2, 0.97, 0.16, 0.51, 0.17, 0.44);
  const salute = ring(fleet, lit, 0, 0.2, -65, 1, 0.055);
  salute.rotation.x = Math.PI / 2;
  return (t: number) => {
    hall.visible = loc(t) === "hall";
    fleet.visible = loc(t) === "fleet";
    panels.forEach((l, i) => (l.rotation.y = (i ? 1 : -1) * 1.65 * ramp(t, W[296] - 0.05, W[297] + 0.04)));
    portal.g.scale.setScalar(2.8 + 0.54 * ramp(t, W[306] - 0.21, W[306] + 0.64));
    portal.turn(t);
    salute.scale.setScalar(1 + 75 * ramp(t, W[252], W[261]));
  };
}

export function build(gl: T.WebGLRenderer) {
  const root = new T.Group(),
    town = group(root),
    soft: T.Object3D[] = [],
    day = createOutdoor(gl, [0, 0, 0]),
    sky = createSky(gl, "night"),
    city = createCity();
  root.add(day.rig, sky.rig);
  day.rig.children[0].renderOrder = -10;
  const life = createCityLife(city, {
    origin: [-33, -21],
    area: [-305, 305, -365, 265],
    clear: [
      [-25, 25, -13, 13],
      [-25, 25, -55, -29],
      [-25, 25, 29, 55],
    ],
    seed: 141,
    people: 320,
  });
  town.add(life.root);
  soft.push(...life.soft);
  const pale = city.solid("concrete", "#d2c5ae"),
    asphalt = city.solid("concrete", "#575960"),
    gold = steel("#d2a258", 0.37, 0.44),
    copper = steel("#418a8b", 0.38, 0.4),
    ink = steel("#293043"),
    lime = light("#84ffff", 2.3);
  function tile(m: T.Material, x: number, z: number, y: number, w: number, d: number, uv = 4, h = 0.18) {
    const o = mesh(town, studUv(new T.BoxGeometry(w, h, d), uv), m, x, y - h / 2, z);
    o.castShadow = false;
    return o;
  }
  tile(asphalt, 0, 0, -0.05, 850, 860, 7);
  tile(pale, 0, 0, 0.16, 50, 26);
  for (const s of [-1, 1]) {
    for (let k = -30; k <= 30; k++) tile(pale, 33 * s, k * 6, 0.046, 0.15, 2.6, 2, 0.018);
    for (let k = -4; k <= 4; k++) tile(pale, 33 * s + k * 1.53, 9.5, 0.049, 0.59, 3.82, 2, 0.018);
    tile(city.solid("concrete", "#555761"), 0, 21 * s, 0.029, 50, 16, 6, 0.035);
    tile(pale, 0, 12 * s, 0.17, 50, 2);
    for (let i = -12; i <= 12; i++) tile(i % 2 ? pale : ink, 2 * i, 12.86 * s, 0.21, 1.96, 0.28, 2, 0.22);
    for (let i = -5; i <= 5; i++) tile(pale, i * 4, 18 * s, 0.049, 2, 0.15, 2, 0.022);
    for (let i = 0; i < 12; i++) tile(pale, 21, s * (13.7 + 1.29 * i), 0.058, 4, 0.57, 2, 0.036);
  }
  for (const side of [-1, 1]) {
    tile(pale, 0, 42 * side, 0.16, 50, 26, 5);
    tile(city.solid("grass", "#779664"), 0, 42 * side, 0.17, 18, 20, 4, 0.034);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) town.add(city.tree([s * 7, 0.17, (34 + i * 5) * side], 0.75 + i * 0.05, 41 + i));
      for (let j = 0; j < 2; j++)
        town.add(
          city.building([s * 16.7, 0.17, 42 * side + 6 * j * 2 - 6], Math.PI * (1 - j), [8, 6, 4, 11][j + (s > 0 ? 2 : 0)], {
            w: 12,
            d: 8,
            floors: j + 2,
            shop: true,
          }),
        );
    }
  }
  tile(city.solid("grass", "#89a568"), 0, 1, 0.172, 16, 19, 4, 0.04);
  for (const r of [3.4, 6.3, 6.61]) {
    const o = ring(town, r === 6.3 ? gold : pale, 0, 0.176, 1, r, 0.073);
    o.rotation.x = Math.PI / 2;
    o.scale.z = 0.33;
  }
  for (let j = 0; j < 12; j++) {
    const a = (tau * j) / 12;
    tile(gold, Math.sin(a) * 5.92, 1 + Math.cos(a) * 5.92, 0.19, 0.2, 0.6, 4, 0.03).rotation.y = a;
  }
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++) town.add(city.tree([s * (22 - j * 1.2), 0.17, j * 5 - 1], 0.9 + j * 0.09, 18 + j));
  town.add(
    city.building([18.85, 0.16, -8.3], 0, 8, { w: 10.9, d: 8, floors: 4, shop: false }),
    city.building([9.1, 0.16, -9.45], 0, 4, { w: 8, d: 6.4, floors: 2, shop: false }),
  );
  const tower = group(town, -14, 0, -6.8);
  town.add(city.building([-14, 0.16, -6.8], 0, 7, { w: 10.8, d: 9.2, floors: 3 }));
  disc(tower, gold, 0, 19.74, 0, 5.08, 0.56);
  disc(tower, ink, 0, 20.4, 0, 4.74, 0.9);
  mesh(tower, new T.SphereGeometry(4.66, 48, 24, 0, tau, 0, Math.PI / 2), copper, 0, 20.8);
  for (let i = 0; i < 12; i++) {
    const g = group(tower, 0, 20.8);
    g.rotation.y = (i * tau) / 12;
    mesh(g, new T.TorusGeometry(4.68, 0.061, 6, 32, Math.PI / 2), gold);
  }
  const tube = group(tower, 0, 22.6, 0);
  tube.rotation.set(1, 0.49, 0, "YXZ");
  disc(tube, ink, 0, 4, 0, 0.87, 6.7);
  disc(tube, gold, 0, 7.4, 0, 1, 0.64);
  disc(tube, lime, 0, 7.75, 0, 0.78, 0.1);
  box(town, ink, 10.9, 2.65, -6, 5.2, 5, 0.35);
  for (const x of [8.28, 13.51]) box(town, pale, x, 2.5, -5.8, 0.32, 4.72, 0.7);
  box(town, label("BUNKER", "#195350", "#f5e9c5"), 10.88, 5.2, -5.83, 5.65, 1.34, 0.45);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) tile(pale, 18 + s * (i + 1) * 0.63, -2.45, 0.189, 0.44, 2.8, 3, 0.035);
  const shutter = box(town, copper, 10.94, 2.37, -5.66, 4.88, 4.34, 0.25);
  const basin = group(town, -7.45, 0.18, -0.8);
  disc(basin, pale, 0, 0.37, 0, 1.72, 0.74, 1.5);
  disc(basin, day.water, 0, 0.77, 0, 1.58, 0.08);
  ring(basin, gold, 0, 0.81, 0, 1.62, 0.12).rotation.x = 1.57;
  disc(basin, copper, 0, 1, 0, 0.19, 1, 0.36);
  const water = flecks(basin, steel("#58ceff", 0.18, 0.22), 110, new T.SphereGeometry(1, 10, 8));
  const ridge = group(town, 0, 0, -202),
    stone = city.solid("concrete", "#625b67"),
    snow = city.solid("plaster", "#ebd8c2");
  const faces = [-1, 1].map((s) => {
    const g = group(ridge);
    for (let i = 0; i < 12; i++) {
      const h = 103 - i * 5.6,
        r = 42 - i * 1.36;
      mesh(g, studUv(new T.ConeGeometry(r, h, 9), 9), stone, s * (i * 7.2 + 5), h / 2, -rand(i) * 26);
      mesh(g, studUv(new T.ConeGeometry(r * 0.27, h * 0.27, 9), 6), snow, s * (i * 7.2 + 5), h * 0.875, -rand(i) * 26);
    }
    return g;
  });
  const tremor = group(town),
    rocks = flecks(tremor, stone, 145, new T.IcosahedronGeometry(1));
  soft.push(tremor);
  const fog = new T.FogExp2(day.haze, 0.004),
    cosmos = heavens(root, soft),
    inside = palace(root, city),
    actors = players(root, soft);
  const uni = (sky.rig.children[0] as T.Mesh<T.SphereGeometry, T.ShaderMaterial>).material.uniforms;
  root.traverse((o) => {
    if (o instanceof T.Sprite && !soft.includes(o)) soft.push(o);
  });
  const night = (t: number) => t >= W[69],
    red = new T.Color("#ef563b");
  return {
    root,
    soft,
    fog,
    night,
    update(t: number, cam: T.Camera, scene: T.Scene, fx: boolean) {
      const place = loc(t),
        dark = night(t),
        land = place === "town",
        theater = place === "hall" || place === "fleet";
      const high = cam.position.y > 38,
        still = stillTime(t);
      town.visible = land;
      day.rig.visible = !dark;
      sky.rig.visible = dark;
      day.update(cam, still);
      sky.update(cam, still, [0, 0, 0], high ? 82 : 28);
      const danger = ramp(t, W[68], W[71] + 0.14) * (1 - ramp(t, W[203], W[209]));
      uni.low.value.set(sky.low).lerp(red, danger);
      uni.mid.value.set(sky.mid).lerp(new T.Color("#ab2745"), danger);
      uni.top.value.set(sky.top).lerp(new T.Color("#481637"), danger);
      scene.environment = dark ? sky.env : day.env;
      scene.environmentIntensity = dark ? sky.envPower : 1;
      fog.color.set(dark ? sky.haze : day.haze).lerp(red, danger * 0.59);
      fog.density = !land ? (theater ? 0.004 : 0.0001) : high || cam.position.z > 36 ? 0.00165 : dark ? 0.0038 : 0.0043;
      scene.fog = fog;
      city.lights(dark ? 1.15 : 0);
      life.update(still, { night: dark ? 1 : 0, awake: true });
      water((i, o) => {
        const k = (rand(i) + still * 0.66) % 1;
        o.position.set(1.36 * k * Math.cos(i * 3.7), 1.37 + 10.9 * k * (1 - k) - k * 0.62, 1.36 * k * Math.sin(i * 3.7));
        o.scale.set(0.072, 0.132, 0.072);
      });
      shutter.scale.y = 1 - 0.98 * ramp(t, W[88], W[90]);
      shutter.position.y = 4.54 - 2.17 * shutter.scale.y;
      const split = ramp(t, W[32] - 0.05, W[32] + 0.83);
      faces.forEach((g, i) => {
        g.position.x = (i ? 1 : -1) * split * 36;
        g.rotation.z = (i ? -1 : 1) * split * 0.25;
      });
      tremor.visible = fx && t >= W[32] && t < W[33];
      if (tremor.visible)
        rocks((i, o) => {
          const a = t - W[32];
          o.position.set((rand(i) - 0.5) * 114 * a, 80 + rand(i + 21) * 64 * a - 38 * a * a, -182 + 18 * rand(i + 45));
          o.scale.setScalar(3 * rand(i + 77));
          o.rotation.set(i, t, a);
        });
      cosmos(t, cam, fx);
      inside(t);
      actors.update(t, cam, dark ? sky.fill : 0, fx);
    },
    dispose() {
      actors.dispose();
      life.dispose();
      city.dispose();
      day.dispose();
      sky.dispose();
    },
  };
}
