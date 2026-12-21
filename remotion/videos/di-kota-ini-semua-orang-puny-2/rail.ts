import {
  type O,
  group,
  box,
  disc,
  shape,
  tube,
  rod,
  v,
  navy,
  red,
  white,
  yellow,
  sky,
  ink,
  cream,
  wood,
  sides,
  batch,
} from "./props.ts";

// At the platform the locomotive faces right. Its driving wheels and boiler
// clear both hands, which catch the cradle between the two wheel sets.
export function railway(root: O) {
  const track = group(root),
    train = group(root);
  for (let k = -24; k <= 24; k++)
    box(track, wood, k * 0.81, 0.035, 0, 0.34, 0.08, 2.91);
  for (const j of sides)
    box(track, "#708399", 0, 0.12, j * 1.03, 41, 0.12, 0.19);
  box(train, ink, 0.06, 0.94, 0, 8.88, 0.35, 2.16);
  box(train, red, 1.72, 1.18, 0, 5.91, 0.34, 2.34);
  box(train, red, -0.45, 2.41, 0, 1.89, 2.56, 2.21);
  box(train, navy, -0.45, 3.78, 0, 2.39, 0.31, 2.55);
  box(train, yellow, -0.45, 3.59, 0, 2.1, 0.13, 2.4);
  for (const j of sides) {
    box(train, cream, -0.45, 2.78, j * 1.12, 1.31, 1.18, 0.08);
    box(train, sky, -0.45, 2.78, j * 1.18, 1.03, 0.98, 0.07);
  }
  const barrel = (x: number, c: string, r: number, l: number) => {
    shape(train, tube, c, x, 2.18, 0, r, l, r).rotation.z = Math.PI / 2;
  };
  barrel(2.17, navy, 0.96, 3.62);
  for (const x of [0.78, 2.14, 3.79]) barrel(x, yellow, 1, 0.12);
  barrel(4.04, ink, 0.87, 0.22);
  barrel(4.2, yellow, 0.41, 0.18);
  barrel(4.31, white, 0.31, 0.1);
  for (const [y, r, c] of [
    [3.34, 0.31, ink],
    [3.89, 0.52, red],
    [4.11, 0.56, ink],
  ] as const)
    shape(train, tube, c, 3.29, y, 0, r, y === 3.34 ? 1.04 : 0.23, r);
  shape(train, tube, yellow, 1.37, 3.2, 0, 0.34, 0.53, 0.34);
  for (let k = -3; k <= 3; k++)
    rod(train, red, v(4.27, 1.08, k * 0.31), v(4.93, 0.24, k * 0.36), 0.13);
  // Coupler, separate carriage, wheel spokes and connecting rods.
  box(train, navy, -3.29, 1.98, 0, 2.91, 1.94, 2.17);
  box(train, red, -3.29, 3.07, 0, 3.13, 0.29, 2.4);
  box(train, yellow, -3.29, 1.51, 0, 2.95, 0.17, 2.24);
  for (const j of sides) {
    for (let k = -1; k <= 1; k++)
      box(train, sky, -3.29 + k * 0.91, 2.32, j * 1.09, 0.69, 0.83, 0.09);
    for (const x of [-4.13, -2.4, 1.63, 3.31]) {
      const r = x > 0 ? 0.82 : 0.59;
      disc(train, ink, x, r, j * 1.03, r, 0.26);
      disc(train, red, x, r, j * 1.19, r * 0.8, 0.12);
      for (let i = 0; i < 4; i++)
        box(train, yellow, x, r, j * 1.26, r * 1.42, 0.067, 0.06).rotation.z =
          (i * Math.PI) / 4;
      disc(train, white, x, r, j * 1.31, 0.18, 0.086);
    }
    box(train, white, 2.47, 0.64, j * 1.36, 1.98, 0.151, 0.11);
  }
  batch(track);
  batch(train);
  return { track, train };
}

export function sedan(root: O) {
  const car = group(root);
  box(car, red, 0, 0.91, 0, 5.23, 0.89, 2.44);
  box(car, navy, -0.23, 1.68, 0, 2.96, 0.93, 2.23);
  box(car, red, -0.23, 2.18, 0, 3.15, 0.18, 2.37);
  for (const j of sides) {
    box(car, white, j * 2.59, 0.67, 0, 0.19, 0.24, 2.48);
    box(car, sky, -0.23 + j * 1.47, 1.72, 0, 0.07, 0.66, 2.04);
    for (const k of sides) {
      box(car, sky, -0.23 + k * 0.69, 1.73, j * 1.12, 1.21, 0.67, 0.06);
      box(car, cream, k * 2.6, 1.09, j * 0.82, 0.09, 0.33, 0.47);
      disc(car, ink, k * 1.69, 0.54, j * 1.16, 0.54, 0.29);
      disc(car, white, k * 1.69, 0.54, j * 1.33, 0.27, 0.06);
    }
  }
  batch(car);
  return car;
}
