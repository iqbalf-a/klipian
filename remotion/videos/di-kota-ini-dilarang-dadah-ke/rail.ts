import * as T from "three";
import {
  group,
  pi,
  sin,
  cos,
  ink,
  cream,
  red,
  gold,
  steel,
  blue,
  type Kit,
} from "./art.ts";
export function railway(root: T.Group, k: Kit) {
  const { box, tube, sign, ring, lamp, bake, city } = k;
  const track = group(root),
    line = group(track),
    sleeper = city.solid("wood", "#735542");
  box(
    line,
    city.solid("concrete", "#62616a"),
    0,
    -0.01,
    0,
    4.6,
    0.12,
    192,
    0,
    3,
  );
  for (let i = -80; i <= 80; i++)
    box(line, sleeper, 0, 0.08, i * 1.18, 3.95, 0.15, 0.43, 0, 2);
  for (let s of [-1, 1]) {
    box(line, ink, s * 1.39, 0.17, 0, 0.26, 0.18, 192);
    box(line, steel, s * 1.39, 0.275, 0, 0.2, 0.08, 192);
    for (let i = -78; i < 79; i += 3)
      box(line, "#40404b", s * 1.58, 0.17, i * 1.18, 0.14, 0.08, 0.21);
  }
  bake(line);
  const engine = group(root),
    body = group(engine),
    nose = group(engine),
    warm = lamp("#ffdf8a", 1.25);
  const enamel = new T.MeshStandardMaterial({
    color: red,
    metalness: 0.23,
    roughness: 0.32,
  });
  // Driving cab with open front lights, twin visors, fluted pilot and enamel number plate.
  box(body, ink, 0, 1.32, -1.4, 5.12, 0.47, 8.5, 0.13);
  box(body, "#493237", 0, 1.57, -1.4, 4.88, 0.1, 8.2);
  box(body, blue, 0, 3.5, -2.78, 5, 4.4, 0.24);
  for (let x of [-1.64, 1.64]) {
    box(body, ink, x, 4, -2.6, 1.38, 1.89, 0.16, 0.09);
    box(body, "#92cbd9", x, 4, -2.5, 1.2, 1.69, 0.12, 0.08);
    for (let j = 0; j < 4; j++)
      box(body, steel, x, 2.05 + j * 0.16, -2.6, 1.15, 0.06, 0.11);
  }
  box(body, "#144059", 0, 3.55, -2.54, 1.62, 3.9, 0.16, 0.08);
  sign(body, "R • 07", 0, 4.8, -2.44, 1.22, 0.36, ink, gold);
  box(body, enamel, 0, 3, -4.1, 5, 3.6, 2.6, 0.25);
  box(body, ink, 0, 5.74, -0.45, 5.58, 0.27, 6.25, 0.15);
  box(body, enamel, 0, 5.99, -0.47, 5.36, 0.38, 6.1, 0.2);
  box(body, cream, 0, 5.56, 2.36, 5.25, 0.35, 0.37, 0.08);
  for (let s of [-1, 1]) {
    for (let z of [-2.48, 2.18])
      box(body, enamel, s * 2.36, 3.7, z, 0.39, 4, 0.42, 0.07);
    box(body, enamel, s * 2.38, 2.11, 0, 0.25, 1.64, 5.25, 0.09);
    box(body, cream, s * 2.54, 2.49, 0, 0.07, 0.27, 5.27);
    tube(body, gold, s * 2.04, 6.32, 1.36, 0.12, 1.18, "z", 0.32);
    for (let i = 0; i < 4; i++)
      box(body, steel, s * 2.28, 2.98, -4.5 + i * 0.47, 0.55, 1.88, 0.12);
  }
  box(nose, enamel, 0, 2.18, 2.16, 5.23, 1.84, 1.56, 0.27);
  box(nose, cream, 0, 2.57, 2.95, 5.01, 0.3, 0.06, 0.02);
  box(nose, ink, 0, 1.34, 3, 5.36, 0.48, 0.42, 0.11);
  for (let i = -7; i <= 7; i++)
    box(
      nose,
      "#ab1424",
      i * 0.32,
      0.89,
      3.07,
      0.22,
      0.71,
      0.21,
      0.04,
    ).rotation.x = -0.32;
  for (let s of [-1, 1]) {
    for (let y of [2.17, 6.03]) {
      let x = s * (y > 4 ? 0.49 : 1.75),
        z = y > 4 ? 2.49 : 3,
        r = y > 4 ? 0.28 : 0.41;
      tube(y > 4 ? body : nose, ink, x, y, z, r, 0.26, "z");
      tube(y > 4 ? body : nose, warm, x, y, z + 0.15, r * 0.73, 0.1, "z");
      ring(y > 4 ? body : nose, gold, x, y, z + 0.14, r * 0.91, 0.038);
    }
    for (let i = 0; i < 4; i++)
      tube(nose, steel, s * (1.12 + i * 0.32), 1.37, 3.22, 0.05, 0.04, "z");
    box(nose, gold, s * 1.29, 2.57, 3.03, 1.67, 0.13, 0.11).rotation.z =
      s * 0.25;
  }
  box(nose, ink, 0, 2.04, 3, 0.99, 1.28, 0.12, 0.1);
  for (let j = 0; j < 7; j++)
    box(nose, steel, 0, 1.55 + j * 0.153, 3.08, 0.83, 0.044, 0.05);
  sign(nose, "KA 07", 0, 2.72, 3.12, 1.45, 0.46, ink, gold);
  box(nose, ink, 0, 1.06, 3.43, 0.76, 0.41, 0.5, 0.08);
  bake(body);
  bake(nose);
  const wheels = group(engine);
  for (let s of [-1, 1])
    for (let z of [1.56, 0.21, -3.27, -4.62]) {
      tube(wheels, ink, s * 1.41, 0.88, z, 0.58, 0.48, "x");
      tube(wheels, steel, s * 1.66, 0.88, z, 0.4, 0.14, "x");
      tube(wheels, ink, s * 1.78, 0.88, z, 0.17, 0.17, "x");
    }
  bake(wheels);
  const car = group(engine);
  box(car, red, 0, 2.94, 0, 4.82, 3.85, 9.5, 0.15);
  box(car, cream, 0, 4, 0, 4.89, 2.34, 9.41, 0.1);
  box(car, ink, 0, 5.2, 0, 5, 0.45, 9.68, 0.19);
  box(car, ink, 0, 1, 0, 3.1, 0.39, 10.4);
  for (let s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      let z = -3.58 + i * 1.78;
      box(car, ink, s * 2.454, 3.91, z, 0.07, 1.68, 1.39, 0.03);
      box(car, "#407890", s * 2.51, 3.91, z, 0.06, 1.48, 1.22);
      box(car, "#94c8ce", s * 2.55, 4.38, z, 0.02, 0.3, 1.2);
    }
    for (let z of [-3.45, -2.13, 2.13, 3.45])
      tube(car, ink, s * 1.41, 0.88, z, 0.58, 0.6, "x");
    box(car, gold, s * 2.42, 2.42, 0, 0.06, 0.15, 9.35);
    tube(car, lamp("#ff3020"), s * 1.61, 2, -4.8, 0.24, 0.19, "z");
  }
  box(car, ink, 0, 3, -4.8, 1.69, 3.28, 0.17, 0.08);
  sign(car, "AKHIR", 0, 3.13, -4.91, 1.57, 0.51, red, cream, pi);
  bake(car);
  car.position.z = -10.57;
  for (let i = 1; i < 8; i++) {
    const copy = car.clone();
    engine.add(copy);
    copy.position.z -= i * 10.05;
  }
  return { track, engine, nose, line };
}

export function clockTower(g: T.Group, k: Kit) {
  const { city, box, tube, ring, bake } = k;
  const a = group(g, 7, 0, -10),
    wall = city.solid("brick", "#bb6345");
  box(a, wall, 0, 5, 0, 4.7, 10, 4.7, 0.08, 5);
  for (let h of [0.4, 1.1, 8.6, 9.2, 13.5])
    box(a, cream, 0, h, 0, 5.36, 0.37, 5.36, 0.09);
  box(a, blue, 0, 11.37, 0, 4.94, 4.35, 4.94, 0.07);
  for (let i = 0; i < 4; i++) {
    const b = group(a, 0, 0, 0, (i * pi) / 2);
    for (let j of [-1, 1]) {
      box(b, cream, j * 2.06, 5, 2.4, 0.34, 8.57, 0.3);
      box(b, ink, j * 0.76, 5, 2.4, 0.89, 4, 0.18, 0.08);
    }
    tube(b, cream, 0, 11.36, 2.51, 1.71, 0.15, "z");
    ring(b, gold, 0, 11.36, 2.6, 1.76, 0.12);
    for (let j = 0; j < 12; j++) {
      let q = (j * pi) / 6;
      box(
        b,
        blue,
        sin(q) * 1.45,
        11.36 + cos(q) * 1.45,
        2.6,
        0.11,
        0.31,
        0.05,
      ).rotation.z = -q;
    }
    box(b, ink, 0.45, 11.34, 2.66, 0.99, 0.16, 0.09);
    box(b, ink, -0.28, 11.9, 2.67, 0.14, 1.28, 0.09).rotation.z = 0.49;
    tube(b, red, 0, 11.36, 2.74, 0.16, 0.12, "z");
  }
  for (let i = 0; i < 5; i++)
    box(
      a,
      blue,
      0,
      14 + i * 0.43,
      0,
      5.35 - i * 0.95,
      0.45,
      5.35 - i * 0.95,
      0.1,
    );
  eggTop();
  function eggTop() {
    k.egg(a, gold, 0, 16.4, 0, 0.47);
  }
  bake(a);
}
