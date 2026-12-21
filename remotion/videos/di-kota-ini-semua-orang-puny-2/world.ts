import {
  signX,
  impactZ,
  evacuee,
  roofHeight,
  minibus,
  landing,
  disembark,
  busZ,
  busScale,
} from "./station.ts";
import { view } from "./camera.ts";
import { beat, runAt, heroFlight, blowAt } from "./action.ts";
import { railway, sedan } from "./rail.ts";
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
import { town, stationBus, vehicle } from "./town.ts";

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
  const boarding = stationBus(root),
    bus = vehicle(root, mint),
    car = sedan(root),
    { train, track } = railway(root);
  const jug = group(root);
  shape(jug, tube, sky, 0, 0, 0, 0.56, 1.24, 0.56);
  shape(jug, tube, blue, 0, 0.76, 0, 0.18, 0.32, 0.18);
  const water = shape(jug, tube, blue, 0, 0, 0, 0.573, 1.05, 0.573);
  const bucket = group(root);
  shape(bucket, tube, orange, 0, 0.48, 0, 0.68, 0.96, 0.68);
  shape(bucket, tube, cream, 0, 0.98, 0, 0.71, 0.12, 0.71);
  const stream = box(root, sky, 0, 0, 0, 0.145, 1, 0.145);
  const card = sign(root, "0 / 1", 0, 0, 0, 1.13, 0.79, white, ink);
  const paper = group(root);
  box(paper, white, 0, 0, 0, 0.79, 1.03, 0.108);
  for (let j = -1; j <= 1; j++)
    box(paper, blue, 0, 0.21 * j, 0.067, 0.57, 0.055, 0.031);
  const rock = ball(root, "#565472", 0, 0, 0, 0.53);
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
    boarding.body,
    bus,
    car,
    train,
    track,
    jug,
    bucket,
    stream,
    card,
    paper,
    rock,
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

    const impact = [
      beat.train,
      beat.roof + 0.19,
      beat.hit,
      87.16,
      beat.land + 0.33,
    ].reduce((n, k) => n + (t >= k ? (1 - p(k, k + 0.39)) ** 2 : 0), 0);
    const dusk = t >= 140.08 ? u(140.08, 142) * (1 - u(152.43, 153.62)) : 0;
    key.color.set("#fff6df").lerp(new T.Color("#ff9a58"), dusk * 0.66);
    reset();
    move(t);
    for (const a of items) a.visible = false;
    shade.visible = false;
    const act = (
      ...args: Parameters<typeof play> extends [number, ...infer R] ? R : never
    ) => play(t, ...args);
    {
      const { eyeX, eyeY, eyeZ, x, y, z } = view(t);
      camera.position.set(eyeX, eyeY, eyeZ);

      camera.lookAt(
        x + 0.12 * impact * sin(59 * t),
        y + 0.21 * impact * sin(48 * t),
        z,
      );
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
      if (t >= 48.02 && t < 96.46) {
        // Rotate about the supporting foot and leave both soles on the
        // deck at rest. Chest movement must not bob the whole skeleton.
        king.body.position.y = 0;
        king.g.position.y +=
          size * (1.244 * Math.abs(Math.sin(roll)) - 0.05 * Math.cos(roll));
      }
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
        1.04 + 0.49 * (1 - q),
        0.09,
        q > 0.87 ? "grimace" : q > 0.42 ? "confused" : "happy",
        -0.73,
        16,
        19 + punch,
        0,
        0,
        -14 + 11 * q,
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
    }
    if (t >= 56.68 && t < 62.8) {
      // Stop the door at the child's mark, then clear the plaza behind him.
      const busPose = minibus(t);
      pose(boarding.body, busPose.x, 0, busZ, 0, 0, 0, busScale);
      boarding.door.position.x = busPose.door;
    }
    if (t >= 57.88 && t < 61.3) {
      const slide = u(58.2, 59.82);
      act(
        3,
        signX - 4 * u(59.82, 61.3),
        impactZ + 0.84 * slide,
        "grimace",
        0.08 - 1.6 * u(59.57, 60.23),
        136 - 93 * slide,
        132 - 84 * slide,
        2.23 * (1 - slide),
        arc(59.82, 61.3),
        -17,
      );
    }
    // The hook replays the closing gag after the boy has won.
    if (t < 1.16) {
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
      act(1, -2.58, 0.99, "laugh", -0.71, 41, 18, 0, 0, -17);
      act(0, -3.87, 0.43, "shock", 0.86, 36, 28, 0, 0, 16);
      actors[0].up!.visible = true;
      actors[0].level.visible = false;
    } else if (t < 4.1) {
      const q = u(1.16, 4.1);
      act(2, -2.82 + 0.82 * q, -0.59, "smile", 0.63, 41, 19, 0, 0.54, 0, 14);
      act(
        3,
        2.9 - 0.86 * q,
        -0.71,
        "wink",
        -0.71,
        20,
        42,
        0.6 + arc(1.16, 4.1),
        0,
        18,
      );
      act(
        0,
        -0.41 + 0.37 * q,
        1.47 * q,
        "confused",
        0.19,
        21,
        31,
        0,
        0.77,
        -21,
        37 - 79 * q,
      );
    } else if (t < 9.76) {
      const a = u(4.1, 6.61);
      act(
        0,
        -0.04 - 0.12 * a,
        1.47 - 0.59 * a,
        t < 5.08
          ? "smile"
          : t < 7.92
            ? "confused"
            : t < 9
              ? "shock"
              : "grimace",
        0.33,
        28 + 56 * arc(4.47, 6.2),
        21 + 47 * u(7.81, 8.51),
        0,
        0.57 * arc(4.1, 6.61),
        -9,
        26 - 52 * u(7.88, 8.43) + 20 * u(8.85, 9.64),
      );
      for (let i = 0; i < 2; i++)
        stone(
          i,
          (i ? 1.74 : -2.18) + (i ? 1 : -1) * 5 * (1 - u(4.3, 6.71)),
          -0.45,
          u(7.67 + i * 0.57, 8.41 + i * 0.57),
          arc(4.3, 6.71),
          i ? -0.55 : 0.77,
        );
      const leave = u(4.1, 5.88);
      act(
        2,
        -2 - 5 * leave,
        -0.59,
        "smile",
        -1.29 * leave + 0.63 * (1 - leave),
        41,
        19,
        0,
        arc(4.1, 5.88),
      );
      act(
        3,
        2.04 + 5 * leave,
        -0.71,
        "wink",
        -0.71,
        20,
        42,
        0.6 + 7 * leave,
        0,
        18,
      );
    } else if (t < 17.12) {
      pose(track, 0, 0, -0.4);
      for (const hero of [false, true]) {
        const offset = hero ? 0 : -8.75,
          i = hero ? 3 : 2,
          wind = hero ? u(14.19, 15.41) : u(10.64, 11.61),
          a = hero ? u(beat.raise - 0.19, beat.train + 0.02) : u(11.66, 12.17),
          brace = wind * (1 - a),
          settle = hero ? arc(16.06, 16.47) : arc(12.17, 12.5);
        act(
          i,
          offset,
          1.41,
          a > 0.91
            ? "happy"
            : wind > 0.39
              ? "grimace"
              : hero
                ? "angry"
                : "smile",
          -0.55 * (1 - wind),
          14 - 64 * wind - 130 * a + 6 * settle,
          26 - 76 * wind - 130 * a + 6 * settle,
          0,
          0,
          21 * brace - 23 * a,
          -22 * (1 - wind),
          10,
          brace + 0.21 * settle,
        );
        const palm = hand(i, "L"),
          cargo = hero ? train : car;

        // Pick up the near lip from behind the shoulders. Keep the load behind
        // the head until the arms straighten, then bring it over the crown.
        const above = Math.max(0, (a - 0.74) / 0.26),
          grip = hero ? 0.76 : 0.35;
        const height = Math.max(0.18, palm.y - grip + 0.09);
        pose(
          cargo,
          offset,
          0.18 + (height - 0.18) * Math.min(1, a * 5),
          -0.4 + (palm.z - 0.98 + 0.98 * above + 0.4) * Math.min(1, a * 5),
          0,
          0,
          0,
          hero ? 1 : 0.84,
        );
        actors[i].badge.visible = a < 0.23;
      }
    } else if (t < 20.88) {
      const tilt = u(18.54, 19.49) * (1 - u(20, 20.68)),
        lift = u(20.03, 20.87);
      act(
        0,
        -0.73,
        0,
        t < 17.68
          ? "smile"
          : t < 19.08
            ? "grimace"
            : t < 19.94
              ? "confused"
              : "laugh",
        0.52,
        62 + lift * 63,
        34 + 31 * tilt,
        0,
        0,
        22 - 41 * lift,
        0,
        8,
        0.55 * arc(17.42, 18.97),
      );
      pose(jug, 0.33, 1.34 + 0.56 * tilt + 1.36 * lift, 0.68, 0, -1.94 * tilt);
      water.scale.y = Math.max(0.012, 1.06 * (1 - u(19.23, 20.04)));
      pose(bucket, 1.17, 0.02, 0.85);
      if (t > 19.2 && t < 20.12) {
        pose(stream, 1.13, 1.29, 0.75);
        stream.scale.set(0.145, 1, 0.145);
      }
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
      actors[4].badge.visible = false;
      if (t < 23.94) actors[0].badge.visible = false;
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
    } else if (t < 48.02) practice();
    else if (t < 57.88) {
      const land = 1 - u(50.53, 52.27),
        gust = blowAt(t);
      const [hx, hy, hz] = heroFlight(t);
      dino(
        0.79,
        roofHeight + land * 8,
        -6.3,
        1.34,
        -0.18,
        0,
        land * (0.5 + 0.47 * sin(t * 9)) +
          u(53.12, 53.76) * (1 - u(54.08, 54.42)),
        1.3,
        1.1,
        false,
        1,
        -0.16,
      );
      act(
        3,
        hx,
        hz,
        gust > 0.93
          ? "grimace"
          : gust > 0.04
            ? "shock"
            : t > 49.53
              ? "confused"
              : "angry",
        0.33 - 0.25 * gust,
        42 + 94 * gust,
        23 + 109 * gust,
        hy,
        0,
        -17,
      );
      for (const id of [5, 6] as const) {
        const { x, z, yaw, speed, glance, phase, inScene, startled } = evacuee(
          t,
          id,
        );
        if (inScene)
          act(
            id,
            x,
            z,
            id === 6 ? "shock" : "grimace",
            yaw,
            13 + 32 * speed + 42 * startled,
            17 + 24 * speed + 23 * startled,
            0,
            speed,
            -21 * startled,
            glance,
            9,
            0.12 * startled,
            phase,
          );
      }
      confetti(1, 5.63, 0, p(53.75, 55.89));
    } else if (t < 60.6) {
      const { x, y, z, turn, forward, away } = disembark(t);
      act(
        0,
        x,
        z,
        "confused",
        -0.72 * away + 0.44 * turn,
        8 + 33 * away - 20 * turn,
        7 + 17 * away - 6 * turn,
        y,
        0.71 * arc(58.18, 58.98) +
          0.69 * arc(58.98, 59.76) +
          0.38 * arc(59.94, 60.6),
        -38 * u(59.42, 60.43),
        0,
        5 + 4 * away,
        1.12 * (1 - u(58.66, 59.05)),
        (forward * 2 + away * 1.5 + turn * 0.87) * Math.PI,
      );
      actors[0].badge.scale.multiplyScalar(u(58.89, 59.18));
      dino(
        0.79,
        roofHeight,
        -6.3,
        1.34,
        -0.18 + 0.09 * turn,
        0,
        0.15,
        1.14,
        0.63,
        false,
        0,
        0.39,
        0.91,
      );
    } else if (t < 80.12) {
      const close = u(61.57, 62.14) * (1 - u(68.71, 69.77)),
        tip = u(64.16, 68.35),
        grab = u(69.93, 71.12);
      const recover = u(79.65, 80.12);
      const x = 0.79 + 1.32 * tip + 1.27 * recover;
      dino(
        x,
        roofHeight,
        -6.3,
        1.34,
        -0.09,
        close,
        0.15 + 0.21 * grab,
        1.14 +
          0.3661 * grab +
          0.68 * arc(66.4, 71.12) +
          0.53 * arc(79.65, 80.12) -
          1.21 * u(79.93, 80.12),
        0.63,
        false,
        close,
        0.39,
        0.91,
        (-0.59 * tip + 0.16 * grab) * (1 - recover),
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
      king.limbs[1].paw.rotation.x = 1.5 * grab * (1 - u(79.84, 80.12));
      confetti(1.64, 6.51, -3, p(65.63, 67.91));
      if (t >= 70.12) {
        // Move the counter from the edge to the gap that opens as we withdraw.
        camera.updateMatrixWorld(true);
        const k = t - 70.12,
          i = Math.min(9, Math.floor(k)),
          q = u(72.87, 74.48);
        const icon = counts[i],
          spot = v(-0.66 * (1 - q), -0.16 * (1 - q), 0.95).unproject(camera);
        place(icon, spot, (0.31 + 0.045 * q) * (1 + 0.17 * (1 - k + i) ** 4));
        icon.quaternion.copy(camera.quaternion);
      }
    } else if (t < 96.46) {
      const { x, y, z, launch, step, scale } = landing(t);
      const vest = u(81.42, 81.92),
        back = u(80.12, 81.07);
      dino(
        x,
        y,
        z,
        scale,
        -0.06 - 0.27 * launch,
        0,
        0.13 + 0.85 * arc(85.93, 87.17),
        0.29 + 1.25 * arc(81.18, 82.74) + 1.3 * arc(85.56, 86.64),
        0.21 + 1.42 * arc(88, 90.28) + step,
        true,
        1,
        0.04 + 0.18 * launch,
        0.82,
      );
      king.vest.visible = vest > 0;
      // A small snap at the belly leaves the chin, paws and whistle clear.
      const snap = arc(81.42, 81.92);
      king.vest.scale.set(1 + 0.04 * snap, 1, 1 + 0.045 * snap);
      // Two short shuffles carry the guide to the right. Each foot
      // stays planted until its own swing starts.
      for (const { foot, j } of king.limbs) {
        const swing = j === 1 ? u(90.33, 92.44) : u(92.44, 94.55);
        const dx = 0.73 * (swing - step);
        foot.position.set(
          0.83 * j + dx * Math.cos(0.33),
          0.65 + 0.21 * Math.sin(Math.PI * swing),
          0.08 - dx * Math.sin(0.33),
        );
      }
      king.tail.rotation.x = 0.47 * arc(85.74, 86.68);
      const tuck = u(86.25, 86.61);
      king.tail.rotation.y = king.tail.rotation.y * (1 - tuck) - 1.24 * tuck;
      for (const limb of king.limbs) limb.wing.rotation.y *= 1 - 0.62 * launch;

      act(
        0,
        -1.15 - 1.2 * back + 0.79 * step,
        1.74 + 0.39 * back,
        t < 81 ? "shock" : t < 91 ? "laugh" : "confused",
        -0.28 + 1.01 * back,
        27 + 72 * arc(87.1, 90.31),
        17,
        0,
        0.31 * arc(90.33, 94.55) + 0.57 * arc(80.12, 81.07),
        -28,
        0,
        9,
        0,
        Math.PI * (2 * back + 2 * step),
      );
      confetti(x, 10.45, -3.51, p(81.53, 83.23));
      confetti(x, 5, 1, p(87.17, 89.88));
      if (t >= 92.92) pose(counts[0], 0.17, 5.45, 0, 0, 0, 0, u(92.92, 93.22));
    } else if (t < 98.66) {
      stone(0, 1, 0, u(97.37, 97.98), 0, -0.37);
      act(0, -1.41, 0.54, "laugh", 0.53, 82, 31, 0, 0, 15);
    } else if (t < 110.28) {
      const turn = u(107.71, 108.52),
        walk = u(102.71, 104.56),
        dash = runAt(t),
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
        -4.3 + 2.68 * walk - 8.64 * dash,
        1.23,
        t < 104
          ? "smile"
          : t < 105.48
            ? "confused"
            : t < 108.92
              ? "angry"
              : dash > 0.92
                ? "wink"
                : "grimace",
        1.16 -
          0.61 * walk -
          1.98 * u(108.76, 109.11) +
          0.74 * u(109.87, 110.27),
        24 + 94 * arc(105, 107.55),
        17,
        0,
        0.87 * arc(102.71, 104.56) + 1.64 * arc(109.08, 109.99),
        -13,
        0,
        9,
        0.74 * arc(108.92, 109.16) + 0.62 * arc(109.8, 110.26),
      );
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
        }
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
        won
          ? "laugh"
          : t < 125.8
            ? "confused"
            : t < 128
              ? "smile"
              : t < 132.76
                ? "angry"
                : "wink",
        0.76,
        30 + 76 * wave + 42 * strike + 49 * wind + 76 * won,
        15 + 119 * won,
        0.49 * arc(134.81, 135.47),
        0,
        -9 + 16 * wind,
        -13 * wave,
        9,
        0.51 * wind,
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
      if (t < 125.8) actors[0].badge.visible = false;
      if (t < 134.73) {
        if (t > 131.21 && t < 133.85)
          place(
            rock,
            h.clone().add(v(0, 0.31, 0.49)),
            0.45 * u(131.21, 131.47) * (1 - u(133.37, 133.85)),
          );
        if (t > 132.76)
          place(paper, a.clone().add(v(0, 0.39, 0.31)), u(132.76, 133.04));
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
      }
    } else if (t < 140.08) {
      const fly = u(137.88, 140.26),
        turn = u(137.86, 138.42);
      dino(
        1.92 - 4 * fly,
        12 * fly,
        0.04 - 6 * fly,
        0.91 + 0.09 * turn,
        -0.47 - 0.44 * turn,
        0,
        0.48 + (0.02 + 0.49 * sin(11 * t)) * turn,
        1.42 - 0.19 * turn,
        1.3 + 0.34 * turn,
        false,
        1,
        0.21 - 0.5 * turn,
        0.89 - 0.67 * turn,
      );
      act(0, -1.74, 0.74, "laugh", 0.76, 148, 134, 0, 0, -12 - 25 * fly);
      act(4, 0.08, -1.26, "happy", 0, 23, 28);
      actors[4].badge.visible = false;
      place(flag, hand(4, "L"));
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
      // Keep the sibling behind the boy until he steps aside.
      act(
        1,
        -2.18 - 0.4 * reveal,
        -0.79 + 1.78 * reveal,
        "laugh",
        0.94 - 1.65 * reveal,
        41,
        18 + 109 * arc(151.61, 153.61),
        0,
        0.94 * arc(150.01, 151.56),
        -17,
      );

      actors[1].badge.visible = reveal > 0;
      actors[1].badge.scale.multiplyScalar(u(150.25, 151.25));
    }
  }
  return { root, update };
}
