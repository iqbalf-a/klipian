import * as T from "three";
import {
  pi,
  sin,
  navy,
  red,
  yellow,
  blue,
  mint,
  white,
  wood,
  type O,
  put,
  group,
  tube,
  mat,
  shape,
  box,
  ball,
  disc,
  sign,
  batch,
  cream,
  sky,
  ink,
  sides,
} from "./props.ts";
import { line, v } from "./fair.ts";
export function interiors(root: O) {
  const barber = group(root),
    clinic = group(root),
    taxi = group(root);
  for (const p of [barber, clinic]) {
    const hospital = p === clinic,
      c = hospital ? "#b2ebe6" : "#ffcb83";
    box(p, cream, 0, -0.12, 1, 34, 0.23, 24);
    for (let i = -8; i <= 8; i++) {
      box(p, hospital ? "#72c7c4" : wood, i * 1.25, 0, 0, 1.23, 0.018, 20);
      box(p, i % 2 ? c : white, i * 1.28, 1, -3, 1.27, 2, 0.25);
    }
    box(p, c, 0, 5, -3.2, 29, 10, 0.32);
    box(p, white, 0, 2.1, -3, 21, 0.13, 0.37);
    for (const j of sides) {
      const x = 3.66 * j;
      box(p, white, x, 4, -2.9, 3.11, 3.52, 0.21);
      box(p, hospital ? sky : "#5ca7cc", x, 4, -2.72, 2.85, 3.28, 0.18);
      for (let i = -1; i <= 1; i++)
        box(p, white, x + 0.72 * i, 4, -2.6, 0.08, 3.25, 0.12);
      box(p, white, x, 4.42, -2.6, 2.98, 0.08, 0.12);
    }
  }
  sign(barber, "PANGKAS", 0, 4.95, -2.81, 4.16, 1.08, red);
  for (const j of sides) {
    const x = 2.41 * j;
    for (let i = 0; i < 13; i++)
      shape(
        barber,
        tube,
        [red, white, blue, white][i % 4],
        x,
        2.24 + 0.21 * i,
        -2.21,
        0.19,
        0.21,
        0.19,
      );
    ball(barber, cream, x, 4.96, -2.21, 0.27);
    box(barber, wood, j * 3.72, 1, -1.97, 2.5, 2, 1.13);
    for (let i = 0; i < 4; i++)
      shape(
        barber,
        tube,
        [red, mint, navy, white][i],
        x + j * (0.56 + i * 0.48),
        2.26,
        -1.86,
        0.17,
        0.56,
        0.17,
      );
  }
  box(barber, red, -0.63, 1.6, -0.63, 1.68, 2.12, 0.22);
  box(barber, red, -0.63, 1.12, 0, 1.71, 0.25, 1.38);
  shape(barber, tube, navy, -0.63, 0.62, 0, 0.23, 1.12, 0.23);
  shape(barber, tube, navy, -0.63, 0.12, 0, 0.75, 0.23, 0.75);
  box(barber, wood, 2.89, 1.72, -0.77, 0.095, 3.41, 0.11).rotation.z = -0.16;
  box(barber, yellow, 2.64, 0.23, -0.77, 1, 0.41, 0.39);
  sign(clinic, "BERSALIN", 0, 5.68, -2.82, 4.13, 1.01, blue);
  for (const j of sides) {
    box(clinic, red, 3.65 * j, 4, -2.44, 0.31, 1.42, 0.15);
    box(clinic, red, 3.65 * j, 4, -2.44, 1.42, 0.31, 0.15);
  }
  box(clinic, white, -2, 1.16, -1, 3.38, 0.48, 1.83);
  box(clinic, sky, -2, 1.46, -1, 3.3, 0.22, 1.74);
  box(clinic, white, -3, 1.64, -1, 1.1, 0.28, 1.45);
  for (const j of sides)
    box(clinic, navy, -2 + j * 1.42, 0.55, -1, 0.13, 1.11, 1.54);
  disc(clinic, navy, 0, 4.11, -2.71, 0.96, 0.23);
  disc(clinic, white, 0, 4.11, -2.57, 0.87, 0.11);
  for (let i = 0; i < 12; i++)
    box(
      clinic,
      navy,
      0.72 * sin((i * pi) / 6),
      4.11 + 0.72 * Math.cos((i * pi) / 6),
      -2.49,
      0.06,
      0.12,
      0.06,
    ).rotation.z = (-i * pi) / 6;
  const cab = "#354064";
  box(taxi, cab, 0, 0.82, -0.45, 6.9, 0.56, 2.55);
  box(taxi, cab, 0, 1.81, -1.43, 6.8, 2.21, 0.49);
  for (const j of sides) {
    box(taxi, navy, j * 2.94, 2.31, -1.46, 0.59, 4.63, 0.41);
    box(taxi, yellow, j * 3.12, 1.1, 0, 0.34, 2.25, 4.5);
    box(taxi, navy, j * 1.53, 3, -1.41, 1.22, 0.97, 0.43);
  }
  box(taxi, navy, 0, 4.4, -1.38, 6.92, 0.36, 0.52);
  box(taxi, navy, 0, 4.94, -0.32, 8, 1.27, 3);
  box(taxi, ink, 0, 0.19, 0, 7, 0.42, 6);
  const dash = group(root);
  box(dash, cab, 0, 1.2, 0, 8, 2.41, 1.42);
  box(dash, ink, 0, 2.91, 0, 2.99, 1.15, 0.65);
  sign(dash, "TARIF", 0, 3.34, 0.34, 1.14, 0.23, ink, white);
  sign(dash, "TAKSI", 0, 4.9, 0, 1.92, 0.58, yellow, ink);
  box(dash, ink, 0, 4.1, 0, 2.6, 0.84, 0.18);
  box(dash, sky, 0, 4.1, 0.11, 2.38, 0.72, 0.08);
  for (const j of sides) {
    disc(dash, white, j * 0.32, 4.07, 0.2, 0.26, 0.14);
    disc(dash, ink, j * 0.32, 4.07, 0.29, 0.12, 0.06);
    box(dash, ink, j * 0.35, 4.33, 0.29, 0.53, 0.08, 0.09).rotation.z =
      j * 0.31;
  }
  put(
    dash,
    new T.Mesh(new T.TorusGeometry(0.89, 0.12, 8, 32), mat(ink)),
    2.29,
    2.38,
    1.1,
  );
  for (const p of [barber, clinic, taxi, dash]) batch(p);
  const meters = Array.from({ length: 7 }, (_, i) =>
    sign(
      dash,
      "Rp " + (28 + i) + ".000",
      0,
      2.79,
      0.36,
      2.57,
      0.68,
      ink,
      "#a4ff50",
    ),
  );
  const hour = group(clinic, 0, 4.11, -2.42),
    minute = group(clinic, 0, 4.11, -2.35);
  box(hour, navy, 0, 0.21, 0, 0.09, 0.49, 0.06);
  box(minute, red, 0, 0.32, 0, 0.06, 0.69, 0.05);
  return { barber, clinic, taxi, dash, meters, hour, minute };
}
export function bicycle(root: O) {
  const a = group(root);
  const tires = sides.map((j) => {
    const b = group(a, j * 1.19, 0.76, 0);
    put(b, new T.Mesh(new T.TorusGeometry(0.69, 0.087, 6, 30), mat(ink)));
    for (let i = 0; i < 6; i++)
      box(b, white, 0, 0, 0, 0.031, 1.37, 0.04).rotation.z = (i * pi) / 6;
    disc(b, yellow, 0, 0, 0, 0.13, 0.29);
    line(a, red, 0.12)(v(j * 1.19, 0.76, 0), v(0, 0.61, 0));
    line(a, red, 0.12)(v(j * 1.19, 0.76, 0), v(j * 0.72, 1.64, 0));
    line(a, red, 0.12)(v(j * 0.72, 1.64, 0), v(0, 0.61, 0));
    return b;
  });
  box(a, red, 0, 1.62, 0, 1.54, 0.12, 0.12);
  box(a, ink, -0.56, 1.72, 0, 0.84, 0.15, 0.48);
  box(a, navy, 0.78, 1.92, 0, 0.13, 0.67, 0.12);
  box(a, ink, 0.78, 2.24, 0, 0.18, 0.12, 1.68);
  disc(a, cream, 1, 1.94, 0, 0.19, 0.33).rotation.z = pi / 2;
  return { bike: a, tires };
}
