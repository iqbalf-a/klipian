import * as T from "three";
import {
  pi,
  sin,
  cl,
  navy,
  red,
  yellow,
  blue,
  mint,
  white,
  pink,
  wood,
  type O,
  put,
  group,
  tube,
  shape,
  box,
  ball,
  disc,
  sign,
  batch,
  lime,
  leaf,
  grape,
  cream,
  orange,
  ink,
  sides,
} from "./props.ts";
const gold = "#ffbb3f",
  stone = "#695984",
  sea = "#127699",
  tile = "#f96c52";
export function line(p: O, c: string, w = 0.05) {
  const o = box(p, c, 0, 0, 0, w, 1, w),
    axis = new T.Vector3(0, 1, 0);
  return (a: T.Vector3, b: T.Vector3) => {
    o.position.lerpVectors(a, b, 0.5);
    o.scale.y = a.distanceTo(b);
    o.quaternion.setFromUnitVectors(axis, b.clone().sub(a).normalize());
  };
}
export const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
export const glow = (color: string) => new T.MeshBasicMaterial({ color });
function star(p: O, x: number, y: number, z: number, r: number) {
  const outline = new T.Shape();
  for (let i = 0; i <= 10; i++) {
    const a = (i * pi) / 5,
      b = r * (i % 2 ? 0.48 : 1);
    if (!i) outline.moveTo(0, r);
    else outline.lineTo(b * sin(a), b * Math.cos(a));
  }
  put(
    p,
    new T.Mesh(
      new T.ExtrudeGeometry(outline, { depth: 0.17, bevelEnabled: false }),
      glow(yellow),
    ),
    x,
    y,
    z,
  );
}
export function fair(root: O) {
  const town = group(root),
    base = group(town),
    lamp = glow("#fff6ac"),
    ice = glow("#98faff"),
    rose = glow("#ff79b2");
  box(base, stone, 0, -0.14, -1, 70, 0.27, 36);
  for (let i = -13; i <= 13; i++) {
    box(base, "#817398", i * 1.6, 0.002, 0, 0.035, 0.011, 26);
    box(base, "#817398", 0, 0.002, i * 1.38, 48, 0.011, 0.025);
  }
  for (const j of sides) {
    box(base, cream, 0, 0.011, j * 3.77, 47, 0.012, 0.1);
    box(base, wood, 0, 0.02, j * 4, 47, 0.021, 0.23);
  }
  for (let i = -6; i <= 6; i++) {
    const x = 5.45 * i,
      y = 6 + ((i * i) % 5) * 2;
    box(base, i % 2 ? "#313064" : "#41477e", x, y / 2, -19, 5.36, y, 4);
    box(base, tile, x, y, -19, 5.5, 0.46, 4.7);
    for (let k = 1; k < y; k += 2.2)
      for (const j of sides) {
        box(
          base,
          (i + Math.floor(k)) % 3 === 0 ? lamp : sea,
          x + j * 1.17,
          k,
          -16.93,
          1.64,
          1.23,
          0.19,
        );
        box(base, navy, x + j * 1.17, k, -16.8, 0.08, 1.27, 0.1);
      }
  }
  for (let i = -4; i <= 4; i++) {
    const x = i * 6.3,
      z = -7.7,
      c = [red, blue, grape, mint, red, orange, blue, grape, mint][i + 4];
    if (i === 0 || i === 1) continue;
    box(base, wood, x, 1.72, z - 1, 5.54, 3.46, 0.23);
    box(base, c, x, 0.84, z + 0.3, 5.45, 1.66, 1.89);
    box(base, cream, x, 1.72, z + 0.3, 5.6, 0.18, 1.94);
    for (const j of sides)
      box(base, wood, x + j * 2.55, 2.26, z + 1, 0.14, 4.5, 0.14);
    for (let k = -4; k <= 4; k++) {
      box(
        base,
        k % 2 ? white : c,
        x + k * 0.64,
        4.49,
        z,
        0.64,
        0.19,
        3.55,
      ).rotation.x = 0.28;
      box(
        base,
        k % 2 ? white : c,
        x + k * 0.64,
        3.87,
        z + 1.7,
        0.64,
        0.42,
        0.14,
      );
      ball(
        base,
        [pink, lime, orange, yellow][(k + 4) % 4],
        x + k * 0.49,
        2.06,
        z + 0.42,
        0.29,
      );
    }
    sign(
      base,
      ["SATE", "ES", "ROTI", "GULA KAPAS", "", "", "TIKET", "JAGUNG", "KUE"][
        i + 4
      ],
      x,
      3.17,
      z - 0.78,
      4.48,
      0.9,
      navy,
      cream,
    );
    for (const j of sides)
      shape(base, tube, lamp, x + j * 2, 3.21, z + 1.44, 0.17, 0.55, 0.17);
    box(base, wood, x + 3.1, 2.53, z + 0.6, 0.36, 5, 0.38);
    for (let k = -1; k <= 1; k++)
      ball(
        base,
        k ? leaf : "#5ac570",
        x + 3.1 + k * 0.76,
        5.42 - 1.05 * Math.abs(k),
        z + 0.62,
        1.34,
      );
  }
  for (let i = -26; i <= 26; i++) {
    const x = i * 0.78,
      y = 6.2 + 0.9 * Math.cos((x + 3) * 0.51);
    box(base, navy, x, y, -6, 0.84, 0.057, 0.06).rotation.z =
      -0.42 * sin((x + 3) * 0.51);
    shape(
      base,
      tube,
      [lamp, rose, ice][(i + 27) % 3],
      x,
      y - 0.32,
      -6,
      0.155,
      0.4,
      0.155,
    );
    box(base, navy, x, y - 0.09, -6, 0.19, 0.16, 0.2);
  }
  for (let i = 0; i < 114; i++)
    box(
      base,
      i % 3 ? lamp : ice,
      32 * sin(i * 36),
      14 + 17 * sin(i * 5.2),
      -25,
      0.09,
      0.13,
      0.1,
    );
  disc(base, lamp, -7, 18, -24, 2.1, 0.16);
  const wx = 2,
    wy = 8.6,
    wz = -10;
  for (const j of sides)
    line(base, red, 0.55)(v(wx + j * 4, 0, wz + 1), v(wx, wy, wz + 1));
  star(base, wx, 16.43, wz, 1.39);
  box(base, orange, wx, 15.63, wz, 0.17, 1.62, 0.24);
  sign(base, "PASAR MALAM", wx, 3.92, wz + 1.62, 6.2, 1.11, navy, yellow);
  disc(base, red, wx, wy, wz + 1.22, 1.22, 0.52);
  star(base, wx, wy, wz + 1.52, 0.94);
  const rim = group(town),
    cabins: T.Group[] = [];
  for (const r of [6.23, 6.91])
    put(
      rim,
      new T.Mesh(new T.TorusGeometry(r, 0.114, 6, 64), r > 6.5 ? ice : rose),
    );
  for (let i = 0; i < 12; i++) {
    const a = (i * pi) / 6;
    box(
      rim,
      cream,
      3.36 * sin(a),
      3.36 * Math.cos(a),
      0,
      0.115,
      6.72,
      0.15,
    ).rotation.z = -a;
    const c = group(town),
      color = [pink, mint, orange, blue][i % 4];
    box(c, color, 0, -0.74, 0, 1.69, 0.74, 1.32);
    box(c, color, 0, 0.49, 0, 1.84, 0.21, 1.45);
    box(c, lamp, 0, -0.69, 0.671, 1.61, 0.12, 0.08);
    for (const j of sides) {
      box(c, white, 0.72 * j, 0, 0, 0.09, 1.24, 0.13);
      ball(c, wood, j * 0.29, -0.13, 0.05, 0.24);
    }
    cabins.push(c);
  }
  for (let i = 0; i < 72; i++)
    shape(
      rim,
      tube,
      lamp,
      6.56 * sin((i * pi) / 36),
      6.56 * Math.cos((i * pi) / 36),
      0,
      0.099,
      0.16,
      0.099,
    );
  batch(rim);
  rim.position.set(wx, wy, wz);
  const fx = -2.9,
    fz = -4.3;
  for (let i = 0; i < 3; i++)
    shape(
      base,
      tube,
      [navy, cream, ice][i],
      fx,
      0.23 + i * 0.22,
      fz,
      1.89 - i * 0.12,
      0.34,
      1.89 - i * 0.12,
    );
  shape(base, tube, sea, fx, 1.44, fz, 0.35, 1.62, 0.35);
  shape(base, tube, cream, fx, 2.16, fz, 1, 0.23, 1);
  const drops = Array.from({ length: 84 }, () =>
    shape(town, tube, ice, 0, 0, 0, 0.054, 0.21, 0.054),
  );
  const birds = sides.map(() => {
    const a = group(town);
    ball(a, white, 0, 0, 0, 0.18);
    box(a, gold, 0.21, 0, 0, 0.17, 0.09, 0.12);
    const wings = sides.map((j) => {
      const wing = group(a);
      box(wing, white, 0, 0, j * 0.29, 0.22, 0.065, 0.55);
      return wing;
    });
    return { a, wings };
  });
  batch(base);
  const reverse = group(town);
  for (let i = -4; i <= 4; i++) {
    const x = i * 4.92,
      c = [mint, blue, red, orange, grape][(i + 4) % 5];
    box(reverse, navy, x, 5, 15, 4.82, 10, 4);
    for (let k = 0; k < 4; k++)
      for (const j of sides)
        box(
          reverse,
          (i + k) % 2 ? lamp : sea,
          x + j * 1.11,
          4.71 + k * 1.41,
          12.92,
          1.53,
          1.01,
          0.18,
        );
    box(reverse, c, x, 1.25, 10, 4.83, 2.5, 1.17);
    box(reverse, wood, x, 2.46, 10, 4.94, 0.23, 1.64);
    for (let k = -3; k <= 3; k++) {
      box(
        reverse,
        k % 2 ? white : c,
        x + k * 0.7,
        4.64,
        10,
        0.7,
        0.19,
        3.22,
      ).rotation.x = -0.22;
      box(reverse, k % 2 ? white : c, x + k * 0.7, 4.12, 8.42, 0.7, 0.48, 0.14);
      shape(
        reverse,
        tube,
        k % 2 ? rose : lamp,
        x + k * 0.69,
        3.51,
        9.01,
        0.16,
        0.41,
        0.16,
      );
    }
    for (const j of sides)
      box(reverse, wood, x + j * 2.26, 2.31, 9, 0.14, 4.62, 0.15);
  }
  for (let i = -8; i <= 8; i++) {
    const x = i * 2.46;
    box(reverse, cream, x, 1.77, 9.34, 1.7, 0.79, 0.18);
    for (let j = -1; j <= 1; j++) {
      shape(
        reverse,
        tube,
        [mint, pink, blue][j + 1],
        x + j * 0.38,
        2.74,
        9.48,
        0.17,
        0.51,
        0.17,
      );
      ball(reverse, cream, x + j * 0.38, 3.05, 9.48, 0.16);
    }
  }
  batch(reverse);
  const visitors = Array.from({ length: 11 }, (_, i) => {
    const a = group(town),
      c = [blue, mint, red, yellow, pink][i % 5],
      skin = i % 3 ? "#ecac78" : "#ba7044";
    box(a, c, 0, 1.3, 0, 0.85, 1, 0.68);
    box(a, skin, 0, 2.21, 0, 0.91, 0.91, 0.88);
    box(a, ink, 0, 2.61, 0, 1, 0.31, 1);
    const limbs = sides.map((j) => {
      box(a, ink, j * 0.14, 2.22, 0.453, 0.09, 0.13, 0.036);
      const leg = group(a, 0.22 * j, 0.86, 0),
        arm = group(a, 0.54 * j, 1.72, 0);
      box(leg, navy, 0, -0.42, 0, 0.4, 0.84, 0.43);
      box(arm, c, 0, -0.37, 0, 0.24, 0.72, 0.36);
      box(arm, skin, 0, -0.81, 0, 0.23, 0.21, 0.29);
      return { leg, arm, j };
    });
    a.scale.setScalar(0.79 + 0.11 * (i % 3));
    return { a, limbs };
  });
  return {
    town,
    move(t: number) {
      reverse.visible =
        (t >= 86.66 && t < 90.48) ||
        (t >= 106.24 && t < 116.26) ||
        (t >= 126.6 && t < 127.98) ||
        (t >= 130.26 && t < 131.08);
      const time = t - cl((t - 89.36) / 30.84) * 30.84;
      const rot = 0.146 * Math.min(78, time);
      rim.rotation.z = rot;
      cabins.forEach((a, i) =>
        a.position.set(
          wx + 6.84 * sin((i * pi) / 6 - rot),
          wy + 6.84 * Math.cos((i * pi) / 6 - rot),
          wz + 0.46,
        ),
      );
      drops.forEach((o, i) => {
        const f = (time * 1.17 + (i % 12) / 12) % 1,
          a = (Math.floor(i / 12) * 2 * pi) / 7;
        o.position.set(
          fx + f * 1.63 * sin(a),
          2.29 + 7 * f * (1 - f) - 1.49 * f,
          fz + f * 1.63 * Math.cos(a),
        );
        o.rotation.z = Math.atan2(-1.63 * sin(a), 5.51 - 14 * f);
      });
      birds.forEach(({ a, wings }, i) => {
        a.position.set(
          ((time * 2.46 + 20.62 + i * 1.31) % 21) - 10.5,
          4.81 + i * 0.62 + 0.42 * sin(time * 3),
          -2.65,
        );
        wings.forEach(
          (o, k) => (o.rotation.x = (k ? 1 : -1) * sin(time * 11 + i) * 0.89),
        );
      });
      visitors.forEach(({ a, limbs }, i) => {
        const j = i % 2 ? 1 : -1;
        a.position.set(
          j * (((time * (1.14 + i * 0.038) + i * 3.9) % 40) - 20),
          0,
          i % 2 ? -7 : -5.1,
        );
        a.rotation.y = j * 1.06;
        for (const { leg, arm, j } of limbs)
          leg.rotation.x = -(arm.rotation.x = 0.5 * sin(time * 6.8 + i) * j);
      });
    },
  };
}
