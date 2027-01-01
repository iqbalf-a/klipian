import * as T from "three";
import {
  group,
  type Kit,
  pi,
  ink,
  red,
  mint,
  sun,
  blue,
  paper,
} from "./art.ts";
import type { createCity } from "../../src/blocky/city.ts";
export function interiors(
  p: T.Group,
  k: Kit,
  c: ReturnType<typeof createCity>,
) {
  const { box, cyl, oval, chrome, label, glow } = k,
    wood = c.solid("wood", "#bb7651"),
    tile = c.solid("tiles", "#fff9de"),
    floor = c.solid("planks", "#bf8e5f");
  const kitchen = group(p),
    study = group(p),
    cupboard = group(p);
  for (const room of [kitchen, study, cupboard]) {
    const isKitchen = room === kitchen;
    box(room, isKitchen ? tile : floor, 0, -0.15, 0, 36, 0.3, 32);
    box(
      room,
      c.solid(
        "plaster",
        isKitchen ? "#8fd7b7" : room === study ? "#5392b5" : "#7f67b5",
      ),
      0,
      5,
      -3.95,
      34,
      10,
      0.25,
    );
    box(room, wood, 0, 0.21, -3.79, 33, 0.42, 0.19);
    for (const s of [-1, 1])
      box(room, isKitchen ? "#ffc77c" : "#688cb0", s * 8, 5, 0, 0.18, 10, 13);
    const window = group(room, 2.32, 2.747, -3.7);
    box(window, wood, 0, 0, 0, 3.84, 3.76, 0.19, 0.07);
    box(
      window,
      isKitchen ? "#8ee0fa" : "#182a62",
      0,
      0,
      0.107,
      3.62,
      3.54,
      0.065,
    );
    for (let i = 0; i < 9; i++) {
      let x = -1.55 + i * 0.384;
      box(
        window,
        i % 2 ? "#324870" : "#425986",
        x,
        -1.225,
        0.153,
        0.391,
        1 + 0.69 * Math.sin(i * 41),
        0.025,
      );
      for (let j = 0; j < 2; j++)
        box(
          window,
          glow("#ffdf96", 0.56),
          x,
          -1.51 + 0.22 * j,
          0.183,
          0.103,
          0.1,
          0.015,
        );
    }
    for (let x of [-1, 1]) {
      box(window, paper, x * 1.79, 0, 0.199, 0.111, 3.68, 0.121);
      for (let i = 0; i < 5; i++)
        cyl(
          window,
          isKitchen ? "#f68d3e" : "#1c5680",
          x * (1.72 + i * 0.1),
          0,
          0.273,
          0.123,
          3.99,
        );
    }
    box(window, paper, 0, 1.81, 0.16, 3.69, 0.116, 0.16);
    box(window, paper, 0, -1.77, 0.289, 3.85, 0.16, 0.49);
    const shelf = group(room, -3.41, 0, -3.32);
    for (let i = 0; i < 3; i++) {
      const y = 0.93 + i * 1.34;
      box(shelf, wood, 0, y, 0, 4, 0.136, 0.88, 0.025);
      for (let j = 0; j < 7; j++) {
        const h = 0.46 + ((j + 2 * i) % 4) * 0.119;
        box(
          shelf,
          [red, mint, blue, sun, paper][(j + i) % 5],
          j * 0.475 - 1.59,
          y + 0.065 + h / 2,
          0,
          0.399,
          h,
          0.622,
          0.015,
        );
        box(shelf, ink, j * 0.475 - 1.59, y + 0.205, 0.319, 0.315, 0.061, 0.02);
      }
    }
    const light = new T.PointLight(
      isKitchen ? "#fff3cb" : "#ffdbad",
      19,
      13,
      2,
    );
    light.position.set(-2, 4.6, 3.31);
    room.add(light);
  }
  const fridge = group(kitchen, 0, 0, -0.04),
    ice = "#70d8db";
  box(fridge, ice, 0, 2.16, -1.17, 2.62, 4.32, 1.075, 0.17);
  box(fridge, paper, 0, 2.14, -0.641, 2.47, 4.16, 0.084);
  for (const s of [-1, 1])
    box(fridge, ice, s * 1.213, 2.15, -0.41, 0.18, 4.29, 1.025, 0.065);
  for (const y of [0.13, 0.87, 1.556, 2.545, 3.26, 4.169])
    box(fridge, paper, 0, y, -0.285, 2.4, 0.136, 0.77, 0.039);
  for (let i = 0; i < 5; i++) {
    const x = i * 0.444 - 0.88;
    box(fridge, i % 2 ? sun : blue, x, 2.934, -0.27, 0.33, 0.597, 0.432, 0.034);
    box(fridge, paper, x, 2.955, -0.048, 0.335, 0.19, 0.024);
    oval(fridge, i % 2 ? red : mint, x, 0.41, -0.26, 0.22, 0.232, 0.24);
  }
  for (let j = 0; j < 4; j++)
    cyl(
      fridge,
      j % 2 ? mint : "#ff7866",
      -0.823 + 0.54 * j,
      1.211,
      -0.239,
      0.205,
      0.504,
    );
  const soy = group(fridge, -0.12, 1.626, 0.047);
  cyl(soy, "#401917", 0, 0.27, 0, 0.178, 0.544);
  cyl(soy, "#512410", 0, 0.595, 0, 0.174, 0.123, "y", 0.089);
  cyl(soy, red, 0, 0.712, 0, 0.096, 0.147);
  cyl(soy, sun, 0, 0.27, 0, 0.184, 0.287);
  label(soy, "KECAP", 0, 0.279, 0.187, 0.351, 0.121, sun, ink);
  const door = group(fridge, -1.293, 0, 0.241);
  box(door, ice, 1.301, 1.609, 0, 2.61, 3.144, 0.242, 0.078);
  box(fridge, ice, 0, 3.757, 0.208, 2.62, 1.066, 0.39, 0.133);
  box(fridge, chrome, 0, 3.204, 0.288, 2.464, 0.045, 0.121);
  for (const y of [1.64, 2.45])
    box(door, chrome, 2.362, y, 0.216, 0.091, 0.092, 0.262, 0.032);
  cyl(door, chrome, 2.361, 2.048, 0.33, 0.061, 0.913);
  box(door, sun, 0.81, 2.295, 0.163, 0.666, 0.582, 0.054, 0.024).rotation.z =
    0.19;
  label(fridge, "DINGIN", 0, 3.775, 0.407, 1.04, 0.24, ink, paper);
  const f = new T.PointLight("#b0ffff", 0.36, 2.8);
  f.position.set(0.29, 2.345, 0.32);
  fridge.add(f);
  for (const s of [-1, 1]) {
    const counter = group(kitchen, s * 4.036, 0, -2.05);
    box(counter, "#20645c", 0, 1, 0, 4.533, 2, 1.885, 0.069);
    box(counter, wood, 0, 2.034, 0, 4.65, 0.167, 2, 0.035);
    for (const x of [-1.5, 0, 1.5]) {
      box(counter, "#378479", x, 1.046, 0.95, 1.397, 1.773, 0.082, 0.045);
      box(counter, chrome, x, 1.627, 1.029, 0.52, 0.089, 0.097, 0.032);
      cyl(counter, paper, x, 2.314, 0, 0.271, 0.409);
      cyl(counter, red, x, 2.547, 0, 0.28, 0.07);
    }
  }
  const desk = group(study, -0.42, 0, -0.07),
    draw = group(desk, 0, 0, 0.034);
  box(desk, wood, 0, 1.93, -0.806, 3.36, 0.183, 1.88, 0.043);
  for (let s of [-1, 1])
    box(desk, wood, s * 1.48, 0.922, -0.78, 0.198, 1.844, 1.599);
  box(desk, ink, 0, 1.48, -1.424, 2.85, 0.66, 0.13);
  box(draw, "#dd9559", 0, 1.47, 0, 2.799, 0.651, 0.161, 0.056);
  box(draw, wood, 0, 1.181, -0.535, 2.758, 0.091, 1.042);
  for (const s of [-1, 1]) {
    box(draw, wood, s * 1.326, 1.436, -0.546, 0.107, 0.472, 1.048);
    box(draw, k.brass, s * 0.85, 1.47, 0.19, 0.096, 0.102, 0.24, 0.019);
  }
  cyl(draw, k.brass, 0, 1.47, 0.274, 0.061, 1.811, "x");
  const sheet = group(desk, 0.525, 2.037, -0.492);
  label(
    sheet,
    "BUKA BAGASI  3×",
    0,
    0,
    0,
    1.393,
    0.507,
    paper,
    ink,
  ).rotation.x = -pi / 2;
  cyl(desk, blue, -1.02, 2.27, -0.79, 0.245, 0.513);
  for (let i = 0; i < 5; i++)
    cyl(
      desk,
      i % 2 ? sun : red,
      -1.14 + 0.055 * i,
      2.643,
      -0.79,
      0.041,
      0.714,
    ).rotation.z = 0.18 - 0.1 * i;
  const locker = group(cupboard, -0.6, 0, -0.21);
  box(locker, wood, 0, 2.093, -0.712, 3.56, 4.18, 1.251, 0.077);
  box(locker, ink, 0, 2.088, -0.072, 3.285, 3.94, 0.079);
  for (let i = 0; i < 7; i++) {
    box(
      locker,
      [mint, blue, sun][i % 3],
      -1.159 + 0.385 * i,
      2.719,
      0.014,
      0.307,
      1.701,
      0.061,
      0.03,
    );
  }
  const wing = group(locker, -1.743, 0, 0.186);
  box(wing, "#ecab5f", 1.731, 2.103, 0, 3.461, 4.125, 0.203, 0.079);
  oval(wing, k.brass, 3.149, 2, 0.186, 0.131);
  return { desk, kitchen, study, cupboard, door, soy, wing, draw, sheet };
}
