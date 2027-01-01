import * as T from "three";
import {
  group,
  sin,
  cos,
  ink,
  cream,
  blue,
  red,
  gold,
  type Kit,
} from "./art.ts";
export function audience(g: T.Group, k: Kit) {
  const { box, tube, egg, ring, sign, bake } = k,
    stadium = group(g),
    space = group(g),
    stands = group(stadium);
  const fans = group(stadium),
    model = group(fans);
  box(model, blue, 0, 0.94, 0, 0.69, 0.87, 0.59);
  box(model, "#d79965", 0, 1.69, 0, 0.76, 0.71, 0.69);
  box(model, ink, 0, 2, 0, 0.8, 0.23, 0.72);
  for (let s of [-1, 1]) {
    box(model, gold, s * 0.43, 1.07, 0, 0.175, 0.66, 0.32);
    box(model, ink, s * 0.15, 1.73, 0.355, 0.067, 0.12, 0.015);
  }
  bake(model);
  for (let j = 0; j < 16; j++) {
    const y = 0.73 * j,
      z = -1.42 * j - 0.63;
    // The row sits back onto its bench. The planted shins stay on the step.
    box(stands, red, 0, y + 0.175, z - 0.57, 50.9, 0.19, 0.45);
    box(
      stands,
      j % 2 ? "#343e5d" : steelTint(),
      0,
      y - 0.18,
      z,
      51,
      0.35,
      1.62,
    );
    for (let i = -20; i <= 20; i++) {
      for (const side of [-1, 1])
        box(
          stands,
          ink,
          i * 1.222 + side * 0.19,
          y + 0.265,
          z,
          0.26,
          0.53,
          0.32,
        );
      let p = model.clone();
      fans.add(p);
      p.position.set(i * 1.222, y, z);
      p.scale.y = 0.91 + 0.127 * sin(i * 34 + j * 45);
      p.rotation.y = 0.27 * cos(j * 87 + i);
      p.children[0] &&
        ((p.children[0] as T.Mesh).material = k.material(
          [red, gold, blue, "#009078", cream][(i + 20 + j * 3) % 5],
        ));
    }
  }
  model.removeFromParent();
  function steelTint() {
    return "#637b90";
  }
  box(stands, blue, 0, 13, -23, 52, 2.84, 0.32);
  sign(stands, "STADION KOTA", 0, 13, -22.78, 15, 2.43, ink, cream);
  for (let s of [-1, 1]) {
    tube(stands, ink, 14 * s, 9, -17, 0.18, 21);
    box(stands, ink, 14 * s, 19, -17, 4, 2, 0.4);
    for (let i = 0; i < 8; i++)
      box(
        stands,
        k.lamp(cream),
        14 * s - 1.5 + (i % 4),
        18.54 + 0.9 * Math.floor(i / 4),
        -16.72,
        0.83,
        0.73,
        0.15,
      );
  }
  bake(stands);
  // Seat rows are merged by material to keep the crowd inexpensive.
  bake(fans);
  const sky = new T.Mesh(
    new T.SphereGeometry(210, 32, 24),
    new T.MeshBasicMaterial({ side: T.BackSide, color: "#100e33", fog: false }),
  );
  space.add(sky);
  let positions = [];
  for (let i = 0; i < 3800; i++) {
    let a = i * 2.397,
      b = sin(i * 0.51) * 1.55;
    positions.push(176 * sin(a) * cos(b), 176 * sin(b), 176 * cos(a) * cos(b));
  }
  let stars = new T.BufferGeometry();
  stars.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  space.add(
    new T.Points(
      stars,
      new T.PointsMaterial({ color: "#fff6d9", size: 0.43, fog: false }),
    ),
  );
  let planet = group(space, 0, 16.4, -32);
  planet.rotation.z = -0.31;
  let stripes = k.art(256, 512, (c) => {
    for (let j = 0; j < 512; j++) {
      c.fillStyle =
        "hsl(" +
        (26 + 13 * sin(j * 0.09)) +
        ",83%," +
        (71 + 10 * sin(j * 0.14) + 4 * sin(j * 0.6) + 2 * sin(j * 3)) +
        "%)";
      c.fillRect(0, j, 256, 1);
    }
  });
  egg(planet, stripes, 0, 0, 0, 10.8, 10.21, 10.8);
  for (let i = 0; i < 19; i++) {
    const r = ring(
      planet,
      new T.MeshBasicMaterial({ color: i % 4 ? "#f1bd81" : "#b17465" }),
      0,
      0,
      0,
      12.7 + i * 0.43,
      i % 5 ? 0.162 : 0.027,
    );
    r.rotation.x = 1.29;
  }
  box(space, "#485578", 0, -0.24, -5, 65, 0.44, 42);
  const deck = group(space);
  for (let i = -13; i <= 13; i++)
    box(deck, "#7284a6", i * 2, 0, -5, 0.038, 0.016, 42);
  for (let i = -10; i <= 10; i++)
    box(deck, "#7284a6", 0, 0.004, i * 2, 65, 0.012, 0.034);
  for (let s of [-1, 1]) {
    box(deck, k.lamp("#86ecff"), 3.42 * s, 0.02, -3, 0.151, 0.03, 34);
    for (let i = -2; i < 6; i++) {
      let z = -i * 3.7;
      box(deck, blue, 8 * s, 0.33, z, 0.72, 0.65, 0.72);
      tube(deck, ink, 8 * s, 1.55, z, 0.082, 2.51);
      egg(deck, k.lamp("#87efff"), 8 * s, 2.9, z, 0.276);
    }
  }
  bake(deck);
  const aliens = group(space),
    legs: T.Group[] = [];
  for (let j = 0; j < 9; j++)
    for (let i = -6; i <= 6; i++) {
      const hue = ["#48d9c3", "#ac84f3", "#70dafa", "#f9847e", "#94d95c"][
          (i + 6 + j) % 5
        ],
        a = group(aliens, i * 2.09 + (j % 2) * 0.9, 0.02, 0.12 - j * 2.23);
      const body = group(a);
      box(body, hue, 0, 1.95, 0, 1.64, 1.15, 1.06, 0.38);
      box(body, "#4c4374", 0, 1, 0, 1.08, 0.86, 0.68, 0.24);
      tube(body, cream, 0, 1.38, 0, 0.621, 0.12);
      for (let s of [-1, 1]) {
        egg(body, ink, s * 0.376, 1.97, 0.493, 0.228, 0.314, 0.135);
        egg(body, cream, s * 0.334, 2.06, 0.615, 0.067);
        tube(body, hue, s * 0.42, 2.63, 0, 0.043, 0.54);
        egg(body, k.lamp(gold, 0.47), s * 0.42, 2.91, 0, 0.106);
        box(body, hue, 0.65 * s, 1.04, 0, 0.249, 0.564, 0.279, 0.11);
        const leg =
          s === 1 ? group(a, 0.29, 0.67, 0) : group(body, -0.29, 0.67, 0);
        if (s === 1) legs.push(leg);
        box(leg, hue, 0, -0.28, 0, 0.29, 0.59, 0.31, 0.09);
        box(leg, gold, 0, -0.51, 0.115, 0.464, 0.31, 0.631, 0.125);
        box(leg, ink, 0, -0.644, 0.12, 0.41, 0.04, 0.58);
      }
      egg(body, ink, 0, 1.63, 0.536, 0.113, 0.047, 0.021);
      bake(body);
    }
  return {
    stadium,
    space,
    aliens,
    animate(t: number, lift: number, sit: number) {
      fans.position.set(0, -0.21 * sit, -0.26 * sit);
      legs.forEach((p, i) => {
        p.rotation.x = -lift * (2.4 + 0.48 * cos(t * 10 + i));
        p.rotation.z = 0.58 * lift * sin(t * 9 + i);
      });
      planet.rotation.y = 0.032 * t;
    },
  };
}
