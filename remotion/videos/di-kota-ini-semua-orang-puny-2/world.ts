import * as T from "three";
import {
  type O,
  group,
  box,
  ball,
  disc,
  shape,
  tube,
  sign,
  pi,
  sin,
  cl,
  v,
  pose,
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
  ink,
} from "./props.ts";
import { cast, dragon, boulder } from "./cast.ts";
import { town, vehicle } from "./town.ts";

export function world() {
  const root = new T.Group();
  root.add(new T.HemisphereLight("#fffffa", "#ffe4c5", 1.89));
  const key = new T.DirectionalLight("#fff6df", 2.13);
  key.position.set(4, 9, 5);
  root.add(key);
  const move = town(root),
    { actors, reset, play, hand } = cast(root);
  const king = dragon(root),
    young = dragon(root, true),
    rocks = [boulder(root), boulder(root)];
  const bus = vehicle(root, false, mint),
    car = vehicle(root, false, red),
    train = vehicle(root, true, white);
  const jug = group(root);
  shape(jug, tube, sky, 0, 0, 0, 0.56, 1.24, 0.56);
  shape(jug, tube, blue, 0, 0.76, 0, 0.18, 0.32, 0.18);
  const water = shape(jug, tube, blue, 0, 0, 0, 0.573, 1.05, 0.573);
  const bucket = group(root);
  shape(bucket, tube, orange, 0, 0.48, 0, 0.68, 0.96, 0.68);
  shape(bucket, tube, cream, 0, 0.98, 0, 0.71, 0.12, 0.71);
  const stream = box(root, sky, 0, 0, 0, 0.145, 1, 0.145);
  const board = group(root);
  box(board, navy, 1.74, 0, 0, 3.74, 0.23, 0.31);
  box(board, navy, 3.5, 0, -1.91, 0.24, 0.23, 4);
  const card = sign(root, "0 / 1", 0, 0, 0, 1.13, 0.79, white, ink);
  const paper = group(root);
  box(paper, white, 0, 0, 0, 0.79, 1.03, 0.108);
  for (let j = -1; j <= 1; j++)
    box(paper, blue, 0, 0.21 * j, 0.067, 0.57, 0.055, 0.031);
  const rock = ball(root, "#565472", 0, 0, 0, 0.53);
  const net = group(root);
  for (let j = 0; j < 16; j++)
    box(net, j % 2 ? red : yellow, 0, 0, 0, 0.068, 4.15, 0.074).rotation.z =
      (pi * j) / 16;
  const dust = Array.from({ length: 27 }, (_, i) =>
    box(root, [white, cream, orange][i % 3], 0, 0, 0, 0.19, 0.29, 0.13),
  );
  const counts = Array.from({ length: 10 }, (_, i) =>
    sign(root, String(10 - i), 0, 0, 0, 1.18, 1.12, i > 6 ? red : navy, yellow),
  );
  const book = group(root),
    page = group(book);
  for (const j of [-1, 1]) {
    box(book, wood, 1.36 * j, 0, 0, 2.72, 3.62, 0.96);
    box(book, cream, 1.34 * j, 0, 0.53, 2.54, 3.39, 0.19);
    for (let i = 0; i < 4; i++)
      box(
        book,
        "#ad825b",
        1.31 * j,
        -1.32 + 0.26 * i,
        0.64,
        1.91,
        0.074,
        0.028,
      );
  }
  const lesson = sign(book, "JALAN", -1.31, 0.96, 0.65, 2.18, 0.92, cream, ink);
  const run = sign(book, "LARI", -1.31, 0.96, 0.65, 2.18, 0.92, cream, red);
  box(page, white, 1.34, 0, 0.69, 2.66, 3.42, 0.067);
  for (let i = 0; i < 4; i++)
    box(page, wood, 1.26, -1.23 + i * 0.28, 0.74, 1.72, 0.077, 0.021);
  sign(page, "1", 1.31, 0.83, 0.75, 1, 1, white, ink);
  const watch = group(root);
  disc(watch, navy, 0, 0, 0, 0.6, 0.22);
  disc(watch, white, 0, 0, 0.13, 0.51, 0.079);
  box(watch, red, 0, 0.15, 0.19, 0.046, 0.32, 0.047);
  box(watch, ink, 0.15, -0.04, 0.19, 0.32, 0.067, 0.047);
  const school = group(root);
  box(school, cream, 0, 3, -5, 15, 6, 5);
  box(school, red, 0, 6.14, -5, 15.6, 0.56, 5.4);
  sign(school, "SEKOLAH", 0, 5, -2.42, 5.41, 1.26, blue);
  for (let j = -3; j <= 3; j++)
    box(school, j ? sky : navy, j * 2, 2.02, -2.42, 1.55, j ? 2.21 : 4, 0.21);
  const spare = king.vest.clone();
  root.add(spare);
  const flag = group(root);
  box(flag, wood, 0, 0.54, 0, 0.075, 1.41, 0.075);
  box(flag, red, 0.48, 0.99, 0, 0.95, 0.55, 0.1);
  box(young.body, blue, 0, 2.18, -1.11, 2.46, 2.53, 0.96);
  for (const j of [-1, 1])
    box(young.body, blue, j * 0.99, 2.13, 0.92, 0.26, 1.84, 0.36);
  const items: O[] = [
    spare,
    flag,
    king.g,
    young.g,
    bus,
    car,
    train,
    jug,
    bucket,
    stream,
    board,
    card,
    paper,
    rock,
    net,
    book,
    watch,
    school,
    ...counts,
    ...dust,
    ...rocks.map((o) => o.g),
  ];
  const shade = shape(root, tube, "#725b66", 0, 0.04, 0, 1, 0.02, 1);
  function update(time: number, camera: T.Camera) {
    const t = time >= 153.62 ? 0 : time;
    const p = (a: number, b: number) => cl((t - a) / (b - a)),
      u = (a: number, b: number) => {
        const q = p(a, b);
        return q * q * (3 - 2 * q);
      },
      arc = (a: number, b: number) => 4 * p(a, b) * (1 - p(a, b));
    reset();
    move(t);
    for (const a of items) a.visible = false;
    shade.visible = false;
    const act = (
      ...args: Parameters<typeof play> extends [number, ...infer R] ? R : never
    ) => play(t, ...args);
    function cam(x: number, y: number, d: number, side = 0, up = 1.3, z = 0) {
      camera.position.set(x + side, y + up, z + d);
      camera.lookAt(x, y, z);
    }
    function place(a: O, pos: T.Vector3, size = 1) {
      pose(a, pos.x, pos.y, pos.z, 0, 0, 0, size);
    }
    function confetti(x: number, y: number, z: number, q: number) {
      if (q <= 0 || q >= 1) return;
      dust.forEach((m, i) =>
        pose(
          m,
          x + q * 4 * sin(i * 13),
          y + q * (3 + (i % 6)) - q * q * 8,
          z + q * 2 * sin(i * 42),
          i + q * 6,
          i + q * 13,
          0,
          0.22 - q * 0.15,
        ),
      );
    }
    function stone(
      i: number,
      x: number,
      z: number,
      fall: number,
      stride = 0,
      yaw = 0,
      y = 0,
    ) {
      pose(rocks[i].g, x, y, z, yaw);
      rocks[i].move(t, fall, stride);
    }
    function dino(
      x: number,
      y: number,
      z: number,
      size: number,
      yaw: number,
      shut = 0,
      flap = 0,
      left = 0.32,
      right = 0.39,
      guide = false,
      talk = 0,
      lean = 0.11,
      stress = 0,
      roll = 0,
    ) {
      pose(king.g, x, y, z, yaw, roll, 0, size);
      king.animate(t, shut, flap, left, right, guide, talk, lean, stress);
      if (y < 2.6) {
        pose(shade, x, 0.046, z);
        shade.scale.set(2.13 * size, 0.016, 1.24 * size);
      }
    }
    function practice(recall = false) {
      const q = recall ? 1 : u(40.76, 43.13),
        punch = q * 57 + 19 * sin(8 * t) * arc(40.35, 42.9);
      act(
        1,
        1.04,
        0.09,
        q > 0.87 ? "grimace" : "happy",
        -0.73,
        16,
        19 + punch,
        0,
        0,
        -14,
        5,
      );
      act(
        0,
        -1.19,
        -0.29,
        t < 41.93 ? "smile" : "confused",
        0.83,
        19 + punch,
        13,
        0,
        0,
        18,
      );
      if (q > 0.91) {
        place(rock, hand(1, "R").add(v(0, 0.16, 0.11)), 0.57);
      }
      if (t < 40.24) cam(0, 2.14, 12.94, -2.71, 2.34);
      else if (t < 42.98) cam(-0.21, 2.03, 10.79, 2.4 - 3 * q, 0.72);
      else if (t < 44.08 || recall) {
        const a = hand(1, "R");
        cam(a.x, a.y + 0.19, 4.07, -1.23, 1.2, a.z);
      } else cam(0.23, 2, 11.8 - 1.21 * u(44.08, 47.93), 0.71, 0.13);
    }
    // The opening eye is the last gag, before the sibling comes into view.
    if (t < 4.1) {
      dino(
        3.1,
        1.52,
        -0.4,
        0.87,
        -0.18,
        1 - 0.96 * arc(0.3, 2.99),
        0.18,
        0,
        0.21,
        false,
        0,
        0.07,
        0.23,
        1.55,
      );
      act(1, -2.58, 0.99, "confused", 1.09, 56, 18);
      cam(-0.36, 1.96, 6.12 + 7 * u(0.71, 4.1), 1.24, 1.31);
    } else if (t < 9.76) {
      const a = u(4.1, 6.61);
      act(
        0,
        -1.28 + 1.12 * a,
        0.88,
        t < 6 ? "confused" : "shock",
        0.33,
        28 + 56 * arc(4.47, 6.2),
        21 + 47 * u(7.81, 8.51),
        0,
        0.57 * arc(4.1, 6.61),
        -9,
        28 * sin(t * 2),
      );
      for (let i = 0; i < 2; i++)
        stone(
          i,
          i ? 1.74 : -2.18,
          -0.45,
          u(7.67 + i * 0.57, 8.41 + i * 0.57),
          0,
          i ? -0.55 : 0.77,
        );
      if (t < 5.96) cam(-1.26 + a, 2.73, 9.52, -0.81, 0.69, 0.8);
      else if (t < 7.67) cam(0.96, 1.93, 9.97, -2.72, 1);
      else cam(0, 1.94, 14.17, -1.94 + 3 * u(7.67, 9.58), 4.4);
    } else if (t < 17.12) {
      const hero = t >= 13.12,
        a = hero ? u(14.99, 16.26) : u(11.32, 12.31);
      const i = hero ? 3 : 2;
      act(
        i,
        0,
        1.26,
        a > 0.76 ? "happy" : "angry",
        0.03,
        41 + 108 * a,
        41 + 108 * a,
        0,
        0,
        -19 * a,
        0,
        17,
      );
      const cargo = hero ? train : car;
      const h = hand(i, "L");
      pose(
        cargo,
        -3.48 * (1 - a),
        Math.max(0.08, h.y - 0.24) * a,
        0.13,
        0.14 * (1 - a),
        0.067 * arc(11.32, 12.31),
        0,
        hero ? 1 : 0.84,
      );
      if (a < 0.12) cam(0.02, 2.38, 12.28, 3.57, 0.38);
      else
        cam(
          -0.34,
          2.51 + 0.89 * a,
          12.84 + (hero ? 9 : 4) * a,
          4.9 - 6.8 * a,
          -0.56,
        );
      if (a > 0.73) actors[i].badge.visible = false;
    } else if (t < 20.88) {
      const tilt = u(18.54, 19.49) * (1 - u(20, 20.68)),
        lift = u(20.03, 20.87);
      act(
        0,
        -0.73,
        0,
        t < 19.8 ? "grimace" : "laugh",
        0.52,
        62 + lift * 63,
        34 + 31 * tilt,
        0,
        0,
        22 - 41 * lift,
      );
      pose(jug, 0.33, 1.34 + 0.56 * tilt + 1.36 * lift, 0.68, 0, -1.94 * tilt);
      water.scale.y = Math.max(0.012, 1.06 * (1 - u(19.23, 20.04)));
      pose(bucket, 1.17, 0.02, 0.85);
      if (t > 19.2 && t < 20.12) {
        pose(stream, 1.13, 1.29, 0.75);
        stream.scale.set(0.145, 1, 0.145);
      }
      cam(
        0.13,
        1.97,
        11.04 - 1.26 * arc(18.27, 20.23),
        1.84,
        2.09 - 1.73 * lift,
      );
    } else if (t < 29.08) {
      const walkIn = u(23.76, 26.76),
        fall = u(27.31, 28.68);
      act(
        0,
        -3.46 + 2.43 * walkIn,
        0.69,
        fall > 0.6 ? "sad" : "smile",
        1,
        18 + 54 * u(26.19, 27.41),
        18,
        0,
        0.72 * arc(23.76, 26.76),
        8,
      );
      act(
        4,
        0.3,
        -1.07,
        fall > 0.4 ? "shock" : "smile",
        -0.44,
        52,
        19 + 47 * fall,
        0,
        0,
        11,
      );
      heldCard();
      function heldCard() {
        place(card, hand(4, "L").add(v(0, 0.38, 0.23)));
      }
      stone(0, 1.31, 0.68, fall, 0, -0.78);
      if (t < 23.94) {
        actors[4].badge.visible = false;
        actors[0].badge.visible = false;
        cam(-1.27, 3.89, 15.91 - 1.11 * u(21, 23.94), 0, 0.45, -1.62);
      } else if (t < 26.42) cam(-1.56, 2.07, 15.61, -3.53, 2.51);
      else cam(0, 1.87, 12.21, 1.2, 2.28 + fall * 2);
    } else if (t < 38.46) {
      const rise = u(33.62, 34.42),
        go = u(34.38, 36.14),
        fall = 1 - rise + u(36.61, 37.32);
      const x = 0.64 + 3.19 * go;
      stone(
        0,
        x,
        1.07 - 5.93 * go,
        fall,
        arc(34.38, 36.14),
        1.2 * arc(34.38, 36.14),
        0.27 * go,
      );
      pose(
        bus,
        -8.4 + 5.61 * u(29.08, 33.21) + 10 * u(35.21, 38.46),
        0.05,
        0.27,
      );
      act(0, 2.7, -4.72, "confused", -0.56, 36, 14, 0.27, 0, 14);
      if (t < 31.43) cam(0.44, 1.29, 9.52, 1.23, 3.88, 1.11);
      else if (t < 34.52) cam(-0.89, 1.83, 14.53, -3, 3.4);
      else
        cam(x, 1.37, 13.24 - 3.87 * go, 4.4, 7.82 - 3 * go, 1.07 - 5.93 * go);
    } else if (t < 48.02) practice();
    else if (t < 57.88) {
      const land = 1 - u(50.53, 52.27),
        gust = u(53.75, 56.63);
      dino(
        0.79,
        6.78 + land * 8,
        -6.3,
        1.34,
        -0.18,
        0,
        0.47 + 0.53 * sin(t * 9),
        1.3,
        1.1,
        false,
        1,
        -0.16,
      );
      act(
        3,
        -0.82 - 3.29 * gust,
        1.45 - 2.37 * gust,
        gust > 0.24 ? "shock" : "angry",
        0.33,
        42 + 94 * gust,
        23 + 109 * gust,
        2.23 * gust + 3 * arc(53.75, 56.63),
        0,
        -17,
      );
      act(6, 1 + 6 * p(49.32, 52.62), 0.35, "shock", 1.26, 62, 30, 0, 1.2);
      act(5, -1.62 - 5 * p(48.77, 51.77), 1.67, "grimace", -1, 31, 44, 0, 1.13);
      confetti(1, 5.63, 0, p(53.75, 55.89));
      if (t < 50.62) cam(0.35, 2.42, 15.43, 3.41, 3.1);
      else if (t < 53.12) cam(1, 10.75, 24.42 - 3.48 * land, 4.6, -2.08, -5.82);
      else if (t < 55.22)
        cam(0.53, 10.12, 27.52 - 6 * gust, -3.18, 0.41, -5.26);
      else cam(-0.82 - 3.29 * gust, 4.74, 14.49 - 4 * gust, -2.31, 1.8);
    } else if (t < 60.6) {
      const step = u(58.03, 59.44);
      pose(bus, 1.3, 0, -0.98);
      act(
        0,
        -0.56 - 0.56 * step,
        0.63 + 1.1 * step,
        "confused",
        -0.72 * step,
        41,
        24,
        0.68 * (1 - step),
        0.74 * arc(57.88, 59.44),
        -44 * u(59.42, 60.43),
      );
      cam(-0.58, 2.21, 12.21 - 2.41 * step, -2, 1.46 - 2.2 * step, 1);
    } else if (t < 80.12) {
      const close = u(61.57, 62.14) * (1 - u(68.71, 69.77)),
        tip = u(64.16, 68.35),
        grab = u(69.93, 71.12);
      const x = 0.79 + 1.32 * tip;
      dino(
        x,
        6.78,
        -6.3,
        1.34,
        -0.09,
        close,
        0.15 + 0.21 * grab,
        1.14 + 0.36 * grab,
        0.63,
        false,
        close,
        0.39,
        0.91,
        -0.59 * tip + 0.16 * grab,
      );
      act(
        0,
        -1.15,
        1.74,
        "shock",
        -0.28,
        21 + 111 * arc(67.81, 70.01),
        18 + 94 * arc(67.81, 70.01),
        0,
        0,
        -38,
      );
      if (grab > 0) {
        king.limbs[1].paw.rotation.x = 1.5 * grab;
        const hook = king.limbs[1].paw.getWorldPosition(v());
        place(board, hook.add(v(0.29, -0.76, 0.34)));
      }
      if (t < 62.98) cam(1, 11.41, 14.22 - 3.54 * close, 1, -3, -5.21);
      else if (
        t < 64.07 ||
        (t >= 67.92 && t < 70.14) ||
        (t >= 73.23 && t < 74.1)
      )
        cam(-1.15, 2.85, 8.67 + sin(t * 3), -1.7, 3, 1.79);
      else if (t < 67.92) {
        cam(1.72, 7.18, 27.32 + 4 * tip, -4.58, -2.71);
        confetti(1.64, 6.51, -3, p(65.63, 67.91));
      } else if (t < 72.46) {
        const h = king.limbs[1].paw.getWorldPosition(v());
        cam(h.x - 0.53, h.y + 0.43, 12.41 - 4.23 * grab, 5.2, 1.24, h.z);
      } else if (t < 73.23) cam(4.61, 11.11, 9.7, 1, -3, -4.99);
      else {
        const i = Math.floor(t - 70.12),
          q = t - 70.12 - i;
        pose(
          counts[Math.min(i, 9)],
          1.54,
          6.73,
          1.81,
          0,
          0,
          0,
          2.12 + 0.43 * (1 - q) ** 4,
        );
        cam(1.48, 6.84, 24.97 - 2.62 * u(74, 80), -5 + 5 * u(74, 80), 1.92);
      }
    } else if (t < 96.46) {
      const drop = u(85.95, 87.16),
        vest = u(81.42, 81.92),
        step = u(90.33, 94.55);
      const x = 3.38 - 1.93 * drop + 0.73 * step,
        y = 6.78 * (1 - drop),
        z = -6.3 + 5.84 * drop;
      dino(
        x,
        y,
        z,
        1.34 - 0.34 * drop,
        -0.06 - 0.27 * drop,
        0,
        0.13 + 0.85 * arc(85.93, 87.17),
        0.29 + 1.25 * arc(81.18, 82.74),
        0.21 + 1.42 * arc(88, 90.28) + step,
        true,
        1,
        0.04 + 0.18 * drop,
        0.82,
      );
      king.vest.visible = vest > 0;
      king.vest.scale.setScalar(1 + 0.47 * arc(81.42, 81.92));
      act(
        0,
        -1.75 + 0.98 * step,
        0.9,
        t < 91 ? "laugh" : "confused",
        0.73,
        27 + 72 * arc(87.1, 90.31),
        17,
        0,
        0.47 * arc(90.33, 94.55),
        -28,
      );
      if (t < 81.08) {
        pose(net, 3.38, 10.01, -6.53, t, 0, 0, 3.97);
        cam(x, 10.41, 22.01, 0, 1, z);
      } else if (t < 83.34) {
        cam(x, 10.22, 16.68 - 4.34 * vest, 1.17, 0.12, z);
        confetti(x, 10.45, -3.51, p(81.53, 83.23));
      } else if (t < 85.94)
        cam(
          x - 0.26,
          11.27,
          10.86 - 2.96 * u(83.34, 84.72),
          -1.9,
          -0.72,
          z + 1,
        );
      else if (t < 89.9) {
        cam(x - 1.16 * drop, y + 3, 22.72 - 6.52 * drop, 2.77, 0.61, z);
        confetti(x, 5, 1, p(87.17, 89.88));
      } else if (t < 92.92) cam(-0.55, 3.31, 11.98, -3.61, 1.4);
      else {
        cam(0.76, 2.78, 15.96 + 1.52 * step, 1.72 - 4 * step, 2.34);
        pose(counts[0], 0.17, 5.45, 0);
      }
    } else if (t < 98.66) {
      stone(0, 1, 0, u(97.37, 97.98), 0, -0.37);
      act(0, -1.41, 0.54, "laugh", 0.53, 82, 31, 0, 0, 15);
      cam(0.24, 1.91, 12.12 - 2.46 * u(96.46, 98.66), 1.77, 2.82);
    } else if (t < 110.28) {
      const turn = u(107.71, 108.52),
        walk = u(102.71, 104.56),
        dash = u(108.93, 110.42),
        open = u(99.25, 100.41);
      dino(
        1.09,
        0,
        -0.82,
        1,
        -0.11,
        0,
        0.08,
        1.51,
        1.38 + 0.56 * arc(107.71, 108.52),
        true,
        1,
        0.15,
        0.46,
      );
      pose(book, 1.08, 1.45 + 0.11 * open, 1.58, -0.09, 0, -0.16, 0.78);
      page.rotation.y = -pi * turn;
      lesson.visible = turn < 0.62;
      run.visible = !lesson.visible;
      page.visible = turn < 0.62;
      book.scale.x = 0.78 * (0.19 + 0.81 * open);
      act(
        0,
        -4.3 + 2.68 * walk - 4.48 * dash,
        1.23,
        t < 104 ? "smile" : "angry",
        1.16 - 0.61 * walk - 1.84 * u(108.76, 109.14),
        24 + 94 * arc(105, 107.55),
        17,
        0,
        0.87 * arc(102.71, 104.56) + 1.48 * arc(108.93, 110.42),
        -13,
      );
      if (t < 102.89 || (t >= 107.54 && t < 108.92))
        cam(0.98, 2.71, 15.48 - 4.33 * open, -0.91, 1.03, 1);
      else if (t < 104.4 || t >= 108.92)
        cam(-1.37 - 1.86 * dash, 2.16, 21.54 - 4 * walk, -1.84, 2.56);
      else cam(-1.56, 2.33, 10.7 - 1.96 * u(104.4, 107.54), 1.15, 0.52, 1.36);
    } else if (t < 119.24) {
      if (t >= 112.62 && t < 115.92) {
        pose(school, 0, 0, 0);
        const a = u(112.62, 115.93);
        pose(young.g, 0, 0, 0.65, 0.58 * sin(t * 2), 0, 0, 0.49);
        young.animate(
          t,
          0,
          0.31,
          0.45,
          0.54 + 0.64 * (1 - a),
          false,
          0.14,
          0.14,
          0.84,
        );
        for (let i = 5; i <= 6; i++)
          act(
            i,
            (i === 5 ? -1 : 1) * (1.74 + 6 * a),
            0.54 + a,
            "happy",
            i === 5 ? -1.1 : 1.1,
            38,
            18,
            0,
            0.98,
          );
        cam(0, 2.52, 15.89 - 6.52 * a, -1.32, 1.37);
      } else {
        const tremor = arc(115.92, 118.41),
          grip = u(117.69, 118.39);
        dino(
          1.3,
          0,
          -0.51,
          1,
          -0.27,
          0,
          0.11,
          0.44,
          1.91 - 0.54 * u(111.49, 112.62) + 0.11 * tremor * sin(44 * t),
          true,
          1,
          0.33,
          0.96,
        );
        const paw = king.limbs[0].paw;
        paw.rotation.x = grip * 0.95;
        const h = paw.getWorldPosition(v());
        act(0, -1.68, 0.46, "sad", 0.84, 24, 23, 0, 0, 6);
        if (t < 112.62) {
          place(watch, h.clone().add(v(0, 0.01, 0.61)), 0.69);
          cam(0.43, 3.33, 10.48, -2.1, 0.44);
        } else
          cam(h.x, 2.59, 10.82 - 5.61 * u(115.92, 118.41), -0.45, 0.39, h.z);
      }
    } else if (t < 121.66) practice(true);
    else if (t < 137.86) {
      const wind =
          arc(127.72, 128.41) + arc(128.62, 129.26) + arc(129.49, 130.24),
        strike = u(129.85, 130.55),
        won = u(134.71, 135.37);
      const wave = arc(121.66, 125.58),
        fall = u(136.47, 137.86);
      act(
        0,
        -1.74,
        0.74,
        won ? "laugh" : t < 128 ? "smile" : "angry",
        0.76,
        30 + 76 * wave + 42 * strike + 49 * wind + 76 * won,
        15 + 119 * won,
        0,
        0,
        -9,
      );
      dino(
        1.92,
        0,
        0.04,
        0.91,
        -0.47,
        0,
        0.09 + 0.39 * won,
        0.42 + won,
        0.37 + 0.93 * strike + 0.84 * wind,
        fall === 0,
        1,
        0.21,
        0.45 + 0.44 * won,
      );
      act(4, 0.08, -1.26, "happy", 0, 23 + 103 * arc(126.46, 130.41), 28);
      actors[4].badge.visible = false;
      place(flag, hand(4, "L"));
      const h = king.limbs[0].paw.getWorldPosition(v()),
        a = hand(0, "L");
      if (t < 125.8) {
        actors[0].badge.visible = false;
        cam(-1, 4.05, 17.61 - 2.21 * wave, 0, 1.31);
      } else if (t < 130.7)
        cam(
          0.02,
          2.41,
          16.4 - 2.84 * strike,
          2.12 - 4.24 * u(125.8, 130.7),
          1.22,
        );
      else if (t < 134.73) {
        if (t > 131.21 && t < 132.4)
          place(
            rock,
            h.clone().add(v(0, 0.31, 0.49)),
            0.45 * u(131.21, 131.47),
          );
        if (t > 132.76)
          place(paper, a.clone().add(v(0, 0.39, 0.31)), u(132.76, 133.04));
        const focus = t < 132.4 ? h : a;
        cam(
          focus.x,
          focus.y + 0.53,
          7.96 - 1.55 * arc(130.71, 132.41),
          0.53,
          1.27,
          focus.z,
        );
      } else {
        confetti(-1.53, 5.22, 1.36, p(134.72, 136.41));
        if (fall)
          pose(
            spare,
            1.92 + 2 * fall,
            3.6 * arc(136.47, 137.86) - 2 * fall,
            0.04 + 2 * fall,
            -0.47 + fall * 3,
            fall,
            0,
            0.91,
          );
        cam(
          -1.52 + 3.7 * u(135.73, 136.56),
          3.44,
          10.65 + 4.7 * fall,
          0.53,
          1.13,
        );
      }
    } else if (t < 140.08) {
      const fly = u(137.88, 140.26);
      dino(
        1.92 - 4 * fly,
        12 * fly,
        -6 * fly,
        1,
        -0.91,
        0,
        0.5 + 0.49 * sin(11 * t),
        1.23,
        1.64,
        false,
        1,
        -0.29,
        0.22,
      );
      cam(1.32 - 4 * fly, 2.9 + 11 * fly, 20.68, -1.31, -0.92, -6 * fly);
    } else {
      const arrive = 1 - u(140.08, 141.83),
        drop = u(147.98, 149.19),
        glide = u(147.94, 149.64),
        reveal = u(150.01, 151.56);
      const x = 1.51 + 1.59 * drop,
        y = 5 * arrive + 1.52 * drop;
      dino(
        x,
        y,
        -0.4,
        0.87,
        -0.18,
        drop,
        arrive * (0.51 + 0.47 * sin(11 * t)),
        0.46 * (1 - drop),
        0.21 + 1.51 * arc(144.93, 147.91),
        false,
        1 - drop,
        0.07,
        0.23,
        1.55 * drop,
      );
      pose(
        young.g,
        3.02 + 4 * glide,
        2.65 + 5 * arrive + 2 * arc(147.94, 149.64) - 2.65 * glide,
        -0.08,
        -0.46 + 1.34 * glide,
        0,
        0,
        0.32,
      );
      young.animate(
        t,
        0,
        0.18 + 0.67 * arc(147.94, 149.64),
        0.53,
        1.21 + 0.57 * sin(t * 6),
        false,
        0.53,
        0.13,
        0.51,
      );
      act(
        0,
        -2.18 - 1.69 * reveal,
        0.43,
        drop ? "shock" : "happy",
        0.86,
        36 + 86 * arc(140.62, 143.36),
        28,
        0,
        0.64 * arc(150.01, 151.56),
        -23 + 39 * drop,
      );
      if (t >= 149.94)
        act(
          1,
          -2.18 - 0.4 * reveal,
          -1.54 + 2.53 * reveal,
          "laugh",
          0.94 - 1.65 * reveal,
          41,
          18 + 109 * arc(151.61, 153.61),
          0,
          0.94 * arc(150.01, 151.56),
          -17,
        );
      if (t < 141.92) cam(0.14, 2.62 + y * 0.63, 18.48, 1, 1.84);
      else if (t < 145.16)
        cam(2.27, 3.39, 10.71 - 1.45 * u(142, 145), 2.27, 0.54);
      else if (t < 149.94)
        cam(0.21, 2.38, 17.46 + 2 * drop, -1.71, 1.84 + drop);
      else cam(-2.04, 2, 14.29 - 3.37 * reveal, -0.48, 1.35);
    }
  }
  return { root, update };
}
