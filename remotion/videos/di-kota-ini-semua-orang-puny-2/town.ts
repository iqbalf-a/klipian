import {
  frontAxle,
  wheelRadius,
  signX,
  doorCenter,
  roofHeight,
  timetableZ,
} from "./station.ts";
import { townAround } from "../../src/blocky/kit.ts";
import {
  type O,
  group,
  box,
  ball,
  disc,
  shape,
  tube,
  cone,
  sign,
  sin,
  cl,
  batch,
  rod,
  v,
  navy,
  red,
  white,
  mint,
  wood,
  orange,
  yellow,
  blue,
  sky,
  cream,
  leaf,
  ink,
  sides,
} from "./props.ts";
const steel = "#385674",
  teal = "#107b84",
  pale = "#fff1c8",
  tile = "#df5735",
  glass = "#407595";
function tree(p: O, x: number, z: number) {
  const a = group(p, x, 0, z);
  box(a, wood, 0, 2, 0, 0.44, 4, 0.44);
  for (const j of sides) {
    rod(a, wood, v(0, 2.6, 0), v(j, 4, 0), 0.24);
    ball(a, leaf, j, 4, 0.1, 1.51);
    ball(a, "#8acb31", j * 0.68, 5.05, 0.1, 1.27);
  }
  ball(a, "#b5df45", 0, 5.83, 0, 1.13);
  box(a, pale, 0, 0.41, 0, 2.37, 0.82, 1.61);
  for (let i = -2; i <= 2; i++) {
    ball(a, leaf, 0.45 * i, 0.95, 0.3, 0.47);
    ball(a, i % 2 ? yellow : red, 0.46 * i, 1.31, 0.49, 0.17);
  }
}
export function vehicle(root: O, c: string, boarding = false) {
  const a = group(root),
    w = 5.28;
  box(a, white, 0, boarding ? 3.21 : 3.09, 0, w + 0.09, 0.24, 2.64);
  if (boarding) {
    // A recessed step and open aisle behind the sliding door.
    box(a, navy, 0, 1.65, -1.18, w, 2.7, 0.14);
    box(a, steel, 0, 0.41, 0, w + 0.18, 0.14, 2.54);
    for (const [x, width] of [
      [(doorCenter - 1 - 2.64) / 2, doorCenter - 1 + 2.64],
      [(doorCenter + 1 + 2.64) / 2, 2.64 - doorCenter - 1],
    ]) {
      box(a, c, x, 1.18, 0, width, 1.46, 2.55);
      box(a, cream, x, 1.57, 0, width, 0.18, 2.59);
      box(a, navy, x, 2.42, 0, width, 1.36, 2.39);
      box(a, sky, x, 2.43, 1.21, width - 0.12, 0.91, 0.12);
      box(a, glass, x, 2.83, 1.28, width - 0.1, 0.14, 0.06);
    }
  } else {
    box(a, steel, 0, 0.61, 0, w + 0.18, 0.54, 2.54);
    box(a, c, 0, 1.37, 0, w, 1.32, 2.55);
    box(a, navy, 0, 2.39, 0, w - 0.11, 1.28, 2.39);

    box(a, cream, 0, 1.57, 0, w + 0.07, 0.18, 2.59);
    const n = 4;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 1.28;
      box(a, sky, x, 2.43, 1.21, 1.12, 0.91, 0.12);
      box(a, glass, x, 2.83, 1.28, 1.14, 0.14, 0.06);
      if (i === 1) {
        box(a, navy, x, 1.77, 1.31, 1.13, 2.31, 0.11);
        box(a, sky, x, 2.43, 1.4, 0.86, 0.82, 0.07);
        box(a, white, x - 0.32, 1.63, 1.38, 0.07, 0.42, 0.07);
      }
    }
  }
  for (const j of sides) {
    box(a, sky, j * (w / 2 - 0.018), 2.41, 0, 0.09, 0.95, 2.17);
    const axle = boarding ? (j < 0 ? frontAxle : 1.97) : j * (w / 2 - 0.88);
    const radius = boarding ? wheelRadius : 0.54;
    for (const k of sides) {
      disc(a, ink, axle, radius, k * 1.17, radius, 0.35);
      disc(a, white, axle, radius, k * 1.37, radius / 2, 0.07);
      box(a, cream, (j * w) / 2, 1.14, k * 0.81, 0.11, 0.31, 0.44);
    }
  }
  if (c === mint) sign(a, "03", 1.85, 1.21, 1.32, 0.83, 0.59, navy, yellow);
  batch(a);
  return a;
}
export function stationBus(root: O) {
  const body = vehicle(root, mint, true);
  const door = group(body);
  box(door, navy, 0, 1.78, 1.4, 2, 2.68, 0.12);
  box(door, sky, 0, 2.43, 1.5, 1.73, 0.85, 0.08);
  box(door, white, -0.81, 1.49, 1.52, 0.07, 0.46, 0.07);
  return { body, door };
}
export function town(root: O) {
  const room = group(root);
  box(room, "#ffdb9b", 0, 3.51, -4.12, 23, 7.12, 0.23);
  box(room, wood, 0, 0.21, -3.94, 21, 0.48, 0.23);
  box(room, "#a94152", 0, 0, 0, 5.4, 0.05, 3.46);
  box(room, "#ffb763", 0, 0.03, 0, 5.06, 0.02, 3.12);
  box(room, "#bd5261", 0, 0.044, 0, 4.78, 0.01, 2.89);
  box(room, teal, 0, 0.97, -2.85, 5.31, 1.79, 0.79);
  for (const j of sides) {
    box(room, mint, 1.22 * j, 0.65, -2.31, 2.4, 0.62, 1.42);
    box(room, yellow, j * 1.81, 1.32, -2.18, 0.84, 0.74, 0.29).rotation.z =
      j * 0.18;
    box(room, teal, j * 2.57, 0.86, -2.36, 0.41, 1.13, 1.65);
    box(room, cream, j * 1.14, 3.94, -3.91, 2.36, 2.93, 0.18);
    box(room, sky, j * 1.14, 3.94, -3.77, 2.12, 2.73, 0.16);
    box(room, orange, j * 2.4, 3.86, -3.59, 0.62, 3.31, 0.23);
    box(room, wood, j * 3.76, 1.54, -3.14, 1.56, 3.08, 1.18);
    for (let k = 0; k < 3; k++)
      for (let l = 0; l < 5; l++)
        box(
          room,
          [mint, blue, red, cream, orange][(l + k) % 5],
          j * (3.19 + l * 0.27),
          0.55 + k,
          -2.51,
          0.24,
          0.72 - 0.06 * (l % 3),
          0.38,
        );
  }
  batch(room);
  const city = group(root),
    street = group(root),
    station = group(root),
    home = group(root),
    depot = group(root),
    arena = group(root);
  box(city, "#ffe3b8", 0, -0.22, 0, 110, 0.4, 85);
  root.add(
    townAround({
      set: [-31, -19, 31, 28],
      clear: [[-90, 9, 90, 70]],
      margin: 4,
      rise: 0.56,
      reach: 46,
      seed: 71,
    }).g,
  );
  for (let i = -15; i <= 15; i++) {
    box(city, "#d1a285", 2 * i, -0.011, 0, 0.018, 0.011, 24);
    box(city, "#d1a285", 0, -0.011, i * 2, 60, 0.01, 0.018);
  }
  for (let i = -6; i <= 6; i++) {
    const x = i * 7.28,
      h = 7 + 2.9 * (Math.abs(i) % 2),
      a = group(city, x, 0, -16.9);
    box(
      a,
      [mint, pale, "#ffac70", "#ff8e7e"][Math.abs(i) % 4],
      0,
      h / 2,
      0,
      7.11,
      h,
      5,
    );
    box(a, white, 0, h, 0, 7.46, 0.28, 5.49);
    for (const j of sides) {
      box(a, tile, 0, h + 0.67, j * 1.39, 7.6, 0.29, 3.33).rotation.x =
        0.41 * j;
      box(a, white, j * 3.31, h / 2, 2.56, 0.41, h, 0.51);
    }
    for (let k = -1; k <= 1; k++) {
      for (let y = 5.46; y < h; y += 2.79) {
        box(a, white, k * 2.07, y, 2.52, 1.67, 2.18, 0.27);
        box(a, glass, k * 2.07, y, 2.71, 1.43, 1.89, 0.14);
        box(a, sky, k * 2.07, y + 0.36, 2.82, 1.39, 0.95, 0.12);
        box(a, white, k * 2.07, y, 2.91, 0.09, 1.9, 0.11);
        box(a, teal, k * 2.07, y - 1.17, 2.83, 1.93, 0.21, 0.72);
      }
      box(a, navy, k * 2, 1.69, 2.55, 1.87, 3.38, 0.23);
      box(a, glass, k * 2, 2.35, 2.74, 1.62, 1.52, 0.19);
    }
    for (let k = -5; k <= 5; k++)
      box(
        a,
        k % 2 ? white : i % 2 ? orange : blue,
        k * 0.61,
        3.6,
        3.33,
        0.61,
        0.29,
        1.91,
      ).rotation.x = 0.34;
    if (i % 2) tree(city, x + 3, -13.25);
  }
  for (let i = 0; i < 7; i++) {
    const a = group(city, 11 * i - 33, 13 + (i % 3) * 3, -21);
    for (let k = -2; k <= 2; k++)
      ball(a, white, k * 1.9, 0, 0, 2.96 - Math.abs(k) * 0.58).scale.y =
        1.7 - 0.44 * Math.abs(k);
  }
  // Elevated tank beside the station. Its cross-bracing stays visible from the street.
  const tank = group(city, 11.8, 0, -7.5);
  for (const j of sides) {
    box(tank, steel, j * 1.39, 5.65, 0, 0.26, 11.3, 0.27);
    for (let i = 0; i < 3; i++)
      rod(
        tank,
        steel,
        v(j * 1.39, 3.6 * i, 0),
        v(-j * 1.39, 3.6 * i + 3.6, 0),
        0.14,
      );
  }
  shape(tank, tube, teal, 0, 12.55, 0, 1.97, 3.48, 1.97);
  for (const y of [10.82, 13.99])
    shape(tank, tube, white, 0, y, 0, 2.11, 0.26, 2.11);
  shape(tank, cone, tile, 0, 14.78, 0, 2.41, 1.51, 2.41);
  sign(tank, "AIR", 0, 12.59, 1.97, 2.29, 1.07, teal);
  for (const j of sides) {
    tree(city, j * 9, -4.9);
    box(city, navy, j * 7.61, 2.96, -4.6, 0.14, 5.93, 0.14);
    box(city, navy, j * 7.61, 5.97, -4.2, 0.21, 0.14, 1);
    ball(city, cream, j * 7.61, 5.68, -3.79, 0.37);
  }
  box(street, "#677893", 0, -0.01, 0.26, 85, 0.04, 8.21);
  for (let i = -15; i <= 15; i++) {
    box(street, cream, i * 2, 0.016, 0.33, 1.08, 0.012, 0.14);
    box(street, i % 2 ? navy : white, i * 2, 0.13, -3.94, 2, 0.27, 0.46);
  }
  for (let i = 0; i < 7; i++)
    box(street, white, -2, 0.028, -3.13 + i * 0.95, 2.9, 0.012, 0.43);
  for (const j of sides)
    box(street, steel, 0, 0.044, -2 + j * 0.63, 52, 0.08, 0.12);
  // Arcade, ticket windows, red hipped roof and station clock.
  box(station, pale, 0, 2.94, -7, 14.66, 5.88, 4.71);
  for (let i = -3; i <= 3; i++) {
    const x = i * 2;
    box(station, teal, x, 1.78, -4.59, 1.77, 3.56, 0.21);
    disc(station, teal, x, 3.53, -4.59, 0.88, 0.21);
    box(station, navy, x, 1.65, -4.42, 1.44, 3.32, 0.16);
    box(station, glass, x, 2.45, -4.29, 1.29, 1.39, 0.16);
    box(station, white, x, 2.4, -4.21, 0.08, 1.47, 0.09);
    if (i % 2) box(station, white, x, 2.34, -3.09, 0.26, 4.68, 0.33);
  }
  box(station, teal, 0, 4.61, -4, 15.4, 0.31, 2.92);
  sign(station, "STASIUN", 0, 5.13, -2.54, 5.38, 1.03, navy, yellow);
  for (const j of sides)
    box(station, tile, 0, 6.34, -7 + j * 1.47, 15.25, 0.29, 3.44).rotation.x =
      j * 0.36;
  box(station, wood, 0, 6.96, -7, 15.32, 0.19, 0.33);
  // Flat maintenance deck above the ridge, with room for both feet.
  box(station, tile, 1.75, roofHeight - 0.11, -6.39, 10.6, 0.22, 3.68);
  disc(station, navy, 0, 6.44, -4, 0.89, 0.22);
  disc(station, cream, 0, 6.44, -3.84, 0.76, 0.22);
  box(station, navy, 0, 6.71, -3.69, 0.08, 0.57, 0.12);
  box(station, navy, 0.21, 6.36, -3.69, 0.47, 0.09, 0.1).rotation.z = -0.37;
  for (const j of sides)
    box(station, steel, signX + j * 1.47, 1.75, timetableZ, 0.14, 3.51, 0.26);
  sign(station, "JADWAL", signX, 4.19, timetableZ, 3.69, 0.81, blue);
  sign(
    station,
    "15.00    EKSPRES",
    signX,
    3.31,
    timetableZ,
    3.66,
    0.86,
    navy,
    cream,
  );
  // The maintenance rail is part of the roof, independent of the claw.
  box(station, steel, 7.02, 8.17, -4.85, 0.19, 2.27, 0.19);
  box(station, steel, 7.02, 9.29, -4.11, 0.2, 0.18, 1.69);
  box(station, navy, 5.73, 9.29, -3.36, 2.76, 0.18, 0.26);
  for (const [p, title, c] of [
    [home, "BLOK 7", mint],
    [depot, "DEPOT AIR", blue],
    [arena, "ARENA", red],
  ] as const) {
    box(p, pale, 2, 2.88, -6.22, 10, 5.76, 4.6);
    box(p, c, 2, 0.64, -3.87, 10, 1.28, 0.21);
    for (const j of sides) {
      box(p, teal, 2 + j * 2.58, 2.71, -3.81, 3.33, 2.89, 0.21);
      box(p, sky, 2 + j * 2.58, 2.71, -3.69, 3.11, 2.63, 0.19);
      box(p, white, 2 + j * 2.58, 2.71, -3.51, 0.12, 2.63, 0.12);
      box(p, white, 2 + j * 2.58, 3.23, -3.51, 3.11, 0.13, 0.12);
      box(p, tile, 2, 6.41, -6.22 + j * 1.45, 10.62, 0.28, 3.23).rotation.x =
        j * 0.41;
    }
    box(p, wood, 2, 1.97, -3.69, 1.68, 3.94, 0.19);
    ball(p, yellow, 2.48, 1.94, -3.5, 0.1);
    sign(p, title, 1, 4.88, -3.58, 4.9, 1.19, c, white);
    tree(p, -4.68, -4.43);
  }
  for (let i = 0; i < 6; i++) {
    const x = i * 0.96 - 2;
    shape(depot, tube, blue, x, 0.69, -2.81, 0.43, 1.4, 0.43);
    shape(depot, tube, sky, x, 1.44, -2.81, 0.16, 0.36, 0.16);
  }
  for (const j of sides)
    box(arena, wood, -1.26 + j * 2.5, 2.09, -1.85, 0.19, 4.18, 0.19);
  sign(arena, "MENANG 1 KALI", -1.26, 3.91, -1.82, 5.64, 1.29, navy, yellow);
  for (const m of [city, station, street, depot, arena, home]) batch(m);
  // Pigeons take off from the eaves in sequence when the siren sounds.
  const birds = Array.from({ length: 7 }, (_, i) => {
    const flock = group(root);
    ball(flock, steel, 0, 0.17, 0, 0.21);
    ball(flock, teal, 0.11, 0.36, 0, 0.14);
    box(flock, yellow, 0.25, 0.35, 0, 0.18, 0.08, 0.09);
    const wings = sides.map((j) => {
      const wing = group(flock, 0, 0.19, 0);
      box(wing, i % 2 ? white : glass, 0, 0, j * 0.23, 0.32, 0.07, 0.47);
      return wing;
    });
    return { flock, wings };
  });
  const vans = [red, blue, yellow].map((c) => vehicle(root, c));
  const people = Array.from({ length: 8 }, (_, i) => {
    const a = group(root),
      c = [blue, red, mint, orange][i % 4];
    box(a, c, 0, 1.22, 0, 0.73, 1, 0.6);
    box(a, "#eba371", 0, 2.09, 0, 0.81, 0.83, 0.78);
    box(a, ink, 0, 2.44, 0, 0.91, 0.23, 0.87);
    sign(a, String(i + 2), 0, 2.88, 0, 0.59, 0.39, teal);
    const limbs = sides.map((j) => {
      const leg = group(a, 0.21 * j, 0.82, 0),
        arm = group(a, 0.51 * j, 1.63, 0);
      box(leg, navy, 0, -0.41, 0, 0.32, 0.82, 0.39);
      box(arm, c, 0, -0.43, 0, 0.24, 0.86, 0.28);
      box(a, ink, 0.15 * j, 2.12, 0.411, 0.074, 0.11, 0.04);
      return { leg, arm, j };
    });
    return { a, limbs };
  });
  return (t: number) => {
    room.visible = (t >= 38.46 && t < 48.02) || (t >= 119.24 && t < 121.66);
    home.visible = t < 1.16 || t >= 140.08;
    depot.visible = t >= 17.12 && t < 20.88;
    arena.visible = (t >= 20.88 && t < 29.08) || (t >= 121.66 && t < 140.08);
    station.visible = (t >= 1.16 && t < 17.12) || (t >= 48.02 && t < 119.24);
    street.visible = (t >= 9.76 && t < 17.12) || (t >= 29.08 && t < 38.46);
    birds.forEach(({ flock, wings }, i) => {
      const q = cl((t - 49.26 - i * 0.04) / 2.1),
        dir = i % 2 ? 1 : -1;
      flock.visible = station.visible && t < 51.72;
      flock.position.set(
        dir * (2.88 + 0.58 * i + q * 3.82),
        4.79 + q * (5 + i * 0.61),
        -2.71 + q * 5.81,
      );
      flock.rotation.y = dir > 0 ? -0.58 : 3.65;
      wings.forEach(
        (w, k) => (w.rotation.x = (k ? 1 : -1) * (q ? sin(21 * t + i) : 0.34)),
      );
    });
    vans.forEach((a, i) => {
      a.scale.setScalar(0.81);
      a.position.set(((t * 5 + 17 * i) % 51) - 25, 0, -11.03);
    });
    people.forEach(({ a, limbs }, i) => {
      // Stay on the side pavements. Neither path crosses a wall, trees,
      // the vehicle lane or the boarding area. Turn around outside the set.
      const side = i % 2 ? 1 : -1,
        lane = (i >> 1) % 2;
      const travelled =
        t * (1.17 + 0.16 * lane) + Math.floor(i / 4) * 12 + side * 2;
      const along = ((travelled % 24) + 24) % 24;
      const dir = side * (lane ? -1 : 1);
      a.position.set(
        side * (11.6 + (lane ? 24 - along : along)),
        0,
        -4.65 - lane * 1.41,
      );
      a.visible = !room.visible;
      a.rotation.y = (dir * Math.PI) / 2;
      for (const k of limbs)
        k.leg.rotation.x = -(k.arm.rotation.x =
          0.48 * sin(travelled * 4.3 + i) * k.j);
    });
  };
}
