import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  type O,
  group,
  box,
  ball,
  disc,
  shape,
  rod,
  cone,
  tube,
  pi,
  sin,
  v,
  ink,
  pink,
  white,
  mint,
  red,
  yellow,
  orange,
  sky,
  sides,
  cream,
  wood,
  batch,
} from "./props.ts";
import { star } from "./cast.ts";
import { shop } from "./town.ts";
const fluff = "#7559d4",
  lilac = "#b49cff",
  dark = "#473184";
export function beast(p: O) {
  // Same stars and tooth gap as the boy. Hands take the weight of the duck from below.
  const body = group(p),
    head = group(body, 0, 7.49, 0.28);
  const velvet = new RoundedBoxGeometry(1, 1, 1, 3, 0.26);
  shape(body, velvet, "#205ed8", 0, 4.09, 0, 4.28, 4.49, 2.68);
  star(body, 0, 4.18, 1.36, 1.09);
  shape(head, velvet, fluff, 0, 0, 0, 5.91, 4.98, 4.43);
  const jaw = group(head, 0, -0.73, 2.32);
  shape(jaw, velvet, ink, 0, 0, 0, 3.07, 1.48, 0.34);
  shape(jaw, velvet, pink, 0, -0.45, 0.12, 1.22, 0.38, 0.17);
  for (let i = -2; i <= 2; i++)
    if (i) shape(jaw, velvet, white, i * 0.487, 0.39, 0.22, 0.46, 0.48, 0.21);
  const eyes: O[] = [],
    hands: O[] = [],
    arms: O[] = [],
    brows: O[] = [];
  for (const j of sides) {
    star(body, j * 1.24, 5.18, 1.28, 0.34, white);
    ball(head, dark, j * 2.61, 0.43, 0.12, 1.08);
    ball(head, pink, j * 2.87, 0.48, 0.8, 0.49);
    const horn = shape(
      head,
      cone,
      cream,
      j * 1.99,
      2.42,
      0.09,
      0.62,
      2.15,
      0.66,
    );
    horn.rotation.z = -j * 0.39;
    const iris = group(head, j * 1.07, 0.71, 2.19);
    eyes.push(iris);
    disc(iris, cream, 0, 0, 0.03, 0.79, 0.16);
    disc(iris, ink, -j * 0.12, 0, 0.145, 0.47, 0.1);
    disc(iris, white, -j * 0.12 + 0.16, 0.2, 0.217, 0.123, 0.046);
    brows.push(box(head, ink, j * 1.11, 1.53, 2.25, 1.51, 0.26, 0.24));
    ball(head, lilac, j * 1.86, -0.44, 1.95, 0.37).scale.set(0.44, 0.23, 0.28);
    for (let k = 0; k < 7; k++) {
      const tuft = shape(
        head,
        cone,
        k % 2 ? fluff : dark,
        j * (2.42 + 0.34 * sin(k)),
        k * 0.55 - 1.91,
        1.02,
        0.52,
        1.92,
        0.6,
      );
      tuft.rotation.z = j * (pi - 0.75);
    }
    const foot = group(body, j * 1.19, 0, 0.24);
    shape(foot, velvet, dark, 0, 1.3, -0.23, 1.75, 2.69, 1.98);
    shape(foot, velvet, fluff, 0, 0.55, 0.34, 2.05, 1.11, 2.94);
    for (let k = -1; k <= 1; k++)
      shape(
        foot,
        cone,
        cream,
        k * 0.52,
        0.36,
        1.9,
        0.21,
        0.74,
        0.19,
      ).rotation.x = pi / 2;
    if (j < 0) {
      shape(foot, velvet, "#20ce73", 0, 0.16, 0.54, 2.14, 0.32, 3.28);
      for (const side of sides)
        rod(foot, white, v(side * 1.04, 0.35, 0.47), v(0, 1.21, 1.58), 0.24);
    }
    const hand = group(body);
    ball(hand, fluff, 0, 0, 0, 0.91);
    for (let k = -1; k <= 1; k++)
      ball(hand, lilac, k * 0.45, -0.37, 0.54, 0.33);
    hands.push(hand);
    arms.push(shape(body, tube, fluff, 0, 0, 0, 0.79, 1, 0.78));
  }
  for (let k = -3; k <= 3; k++)
    shape(
      head,
      cone,
      dark,
      k * 0.46,
      2.54 - Math.abs(k) * 0.083,
      1.39,
      0.61,
      1.26,
      0.6,
    ).rotation.z = -0.26;
  function act(t: number, lift: number, angry: number, say: boolean) {
    head.rotation.set(0.08 + 0.061 * sin(t * 4), 0.11 * sin(t * 2), 0);
    for (let i = 0; i < 2; i++) {
      const j = sides[i];
      brows[i].rotation.z = j * (angry * 0.48 - 0.15);
      eyes[i].scale.y = sin(4.81 * t) > 0.991 ? 0.11 : 1;
      const elbow = v(j * 1.58, 5, 0);
      const to = v(
        j * (3.19 - 0.46 * lift),
        3.47 + lift * 4.1 + 0.29 * sin(t * 5 + i),
        1.42 + lift * 2.74,
      );
      hands[i].position.copy(to);
      arms[i].scale.y = to.distanceTo(elbow);
      arms[i].position.lerpVectors(to, elbow, 0.5);
      arms[i].quaternion.setFromUnitVectors(
        v(0, 1, 0),
        to.sub(elbow).normalize(),
      );
    }
    jaw.scale.y = say ? 0.68 + 0.31 * sin(t * 17) : 0.85 + 0.08 * sin(t * 3);
  }
  return { body, act };
}
export function avenue(p: O) {
  const g = group(p);
  box(g, "#e59582", 0, -0.28, 0, 63, 0.53, 45);
  for (const k of sides)
    for (let j = 0; j < 4; j++)
      shop(g, k * (7.2 + 6.12 * j), -7.3, j + (k < 0 ? 3 : 1));
  const row = [];
  for (let i = -1; i <= 1; i++) {
    const a = shop(g, i * 2.79, 0, i + 3);
    row.push(a);
  }
  const debris = Array.from({ length: 48 }, (_, i) =>
    box(g, [orange, red, cream, mint][i % 4], 0, 0, 0, 0.34, 0.26, 0.37),
  );
  return { g, row, debris };
}
export function river(p: O) {
  const g = group(p),
    ground = group(g);
  box(ground, "#178ec3", 0, -1.37, 0, 16, 0.22, 95);
  for (let i = 0; i < 109; i++)
    box(
      ground,
      i % 3 ? sky : "#3ea7e6",
      7.4 * sin(i * 5.46),
      -1.245,
      i * 0.65 - 31,
      0.15,
      0.018,
      0.36 + 0.49 * Math.abs(sin(i)),
    );
  for (const j of sides) {
    box(ground, "#eeb380", j * 20, -1.03, 0, 24, 2.05, 82);
    for (let i = -3; i <= 4; i++)
      shop(ground, j * 19, i * 6, i + 3, (-j * pi) / 2);
    for (let i = -2; i <= 2; i++) {
      box(ground, cream, j * 8.21, 0.23, i * 4 + 0.11, 0.36, 0.46, 3.84);
      box(ground, wood, j * 9.26, 1.5, i * 4, 0.136, 3, 0.136);
      ball(ground, yellow, j * 9.26, 3.04, i * 4, 0.32);
    }
  }
  box(ground, "#713f64", 0, -0.31, 0, 16.04, 0.63, 4.48);
  for (let i = -15; i <= 15; i++)
    box(ground, "#ffbd87", i * 0.51, 0, 0, 0.49, 0.04, 4.28);
  for (const j of sides) {
    for (let i = -8; i <= 8; i++) {
      const y = 0.43 + 2.51 * (1 - (i / 8) ** 2);
      box(ground, red, i, y / 2, j * 2, 0.11, y, 0.11);
      if (i < 8)
        rod(
          ground,
          red,
          v(i, y, j * 2),
          v(i + 1, 0.43 + 2.51 * (1 - ((i + 1) / 8) ** 2), j * 2),
          0.23,
        );
    }
    box(ground, orange, 0, 0.65, j * 2, 16, 0.13, 0.13);
  }
  batch(ground);
  const glass = Array.from({ length: 25 }, () =>
    shape(g, cone, "#ccfbff", 0, 0, 0, 0.12, 0.38, 0.072),
  );
  const pane = box(
    g,
    new T.MeshBasicMaterial({ color: sky, transparent: true, opacity: 0.24 }),
    6.61,
    2.23,
    2.67,
    3.52,
    4.25,
    0.07,
  );
  return { g, glass, pane };
}
