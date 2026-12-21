import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { person, face, walk, PS } from "../../src/blocky/kit.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import {
  pi,
  sin,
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
  mat,
  shape,
  box,
  ball,
  disc,
  sign,
  lime,
  grape,
  cream,
  sky,
  orange,
  ink,
  cone,
  sides,
  rod,
  v,
  pose,
} from "./props.ts";
export function cast(root: O) {
  const uniform = (c: string) => ({
    torso: { kind: "plain" as const, color: c },
    sleeves: { color: c },
    legs: { color: navy, shoes: white },
  });
  const defs: Partial<CharacterDef>[] = [
    {
      skin: "#ffbd87",
      hair: { style: "two block", color: "#452038" },
      outfit: uniform(yellow),
      hoodie: { strings: ink },
      pantsStripe: yellow,
    },
    {
      skin: "#ffbd87",
      hair: { style: "belah tengah", color: "#452038" },
      outfit: uniform(mint),
      accessories: [{ kind: "kupluk", color: pink }],
    },
    {
      outfit: uniform(blue),
      accessories: [
        { kind: "topi", color: navy },
        { kind: "kacamata", color: ink },
      ],
    },
    {
      hair: { style: "runcing", color: yellow },
      outfit: uniform(grape),
      pantsStripe: yellow,
    },
    {
      outfit: {
        ...uniform(white),
        torso: { kind: "stripes", color: ink, color2: white, bands: 4 },
      },
      accessories: [{ kind: "topi", color: red }],
    },
    { outfit: uniform(orange), accessories: [{ kind: "peci", color: navy }] },
    { outfit: uniform(red), hair: { style: "gondrong", color: wood } },
  ];
  const actors = defs.map((d, i) => {
    const a = person(82 + i, "smile", d);
    root.add(a.root);
    const badge = group(root),
      c = [red, red, blue, grape, navy, blue, mint][i],
      n = ["0", "0", "50", "1000", "16", "7", "9"][i],
      w = 1.01 + 0.33 * (n.length - 1);
    box(badge, ink, 0, 0, 0, w + 0.12, 0.82, 0.08);
    const level = sign(badge, n, 0, 0, 0.06, w, 0.69, c, white);
    const up =
      i === 0 ? sign(badge, "1", 0, 0, 0.061, w, 0.69, "#008657", white) : null;
    const shadow = shape(root, tube, "#887777", 0, 0.059, 0, 0.81, 0.008, 0.41);
    return { a, badge, level, up, shadow };
  });
  const cape = box(actors[3].a.root, red, 0, 2.37, -0.96, 2.31, 3.16, 0.09);
  sign(actors[3].a.root, "★", 0, 3.17, 0.51, 1.24, 0.96, grape, yellow);
  sign(actors[2].a.root, "POLISI", 0, 3.27, 0.51, 1.51, 0.46, blue);
  function reset() {
    for (const { a, badge, shadow } of actors)
      a.root.visible = badge.visible = shadow.visible = false;
  }
  function play(
    t: number,
    i: number,
    x: number,
    z: number,
    m: string,
    yaw = 0,
    l = 13,
    r = 14,
    y = 0,
    speed = 0,
    pitch = 0,
    look = 0,
    spread = 9,
    brace = 0,
    stridePhase?: number,
  ) {
    const { a, badge, shadow, up, level } = actors[i],
      h = i === 1 ? 0.72 : i === 3 ? 1.07 : 1;
    const dash = i === 0 && t >= 108.92 && t < 110.28;
    const sprint = dash || speed > 1,
      ph =
        stridePhase ??
        (dash ? (t - 109.13) * 18 : t * (sprint ? 14 : 7.6) + i * 1.7),
      swing = sin(ph) * speed,
      step = walk(ph, dash ? speed * 1.34 : speed),
      bounce = 0.094 * Math.abs(swing),
      bend = 42 * brace,
      dip = 1.34 * (1 - Math.cos((bend * pi) / 180)),
      lean =
        (dash ? 18 : stridePhase !== undefined ? 10 : sprint ? 12 : 4) * speed +
        12 * brace;
    const pulse = (at: number, width = 0.45) =>
      Math.sin(pi * Math.min(1, Math.max(0, (t - at) / width)));
    const flinch =
      i === 0
        ? pulse(7.89) + pulse(62.93) + pulse(87.14) + pulse(148.76)
        : i === 4
          ? pulse(27.88) + pulse(134.73)
          : 0;
    const giggle = m === "laugh" ? Math.abs(sin(10 * t)) : 0;
    const gasp =
      (i === 0 &&
        ((t > 68 && t < 69.71) ||
          (t > 105.48 && t < 107.12) ||
          (t > 125.95 && t < 127.58))) ||
      (i === 1 && ((t > 45.12 && t < 46.93) || (t > 152.1 && t < 153.58)));
    const speaking = gasp && sin(t * 16) > 0.03;
    pose(a.root, x, y, z, yaw, 0, 0, h * PS);
    face(a, flinch > 0.44 || speaking ? "shock" : m);
    const airborne =
      i === 3 && t > 54.1 && t < 57.88
        ? Math.min(1, (t - 54.1) * 4, (57.88 - t) * 2.2)
        : 0;
    const poseAngles = {
      "L.hipPitch": lean + bend + step["L.hipPitch"] + airborne * 54,
      "R.hipPitch": lean + bend + step["R.hipPitch"] - airborne * 24,
      "L.knee": 2 * bend + (speed ? step["L.knee"] : 0) + airborne * 39,
      "R.knee": 2 * bend + (speed ? step["R.knee"] : 0) + airborne * 31,
      "L.shoulderPitch":
        (dash ? -9 + 42 * swing : l + 31 * swing) + 24 * flinch,
      "R.shoulderPitch":
        (dash ? -14 - 42 * swing : r - 31 * swing) + 48 * flinch,
      "L.shoulderRoll": spread + 14 * flinch,
      "R.shoulderRoll": spread + 22 * flinch,
      "L.elbow":
        l < 0 && t < 17.12 ? 0 : l > 141 ? 3 : 14 + 19 * brace + 22 * speed,
      "R.elbow":
        r < 0 && t < 17.12
          ? 0
          : r > 141
            ? 3
            : 14 + 19 * brace + 21 * speed + 14 * giggle,
      torsoPitch: lean + 4 * giggle - 6 * flinch,
      headPitch:
        (dash ? 8 : pitch) -
        lean +
        5 * giggle -
        9 * flinch +
        (gasp ? 5 * sin(t * 8) : 0),
      headYaw: look,
      headRoll: m === "confused" ? -5 : 0,
      rootY: bounce - dip + 0.11 * flinch + 0.047 * giggle,
    };
    if (t >= 48.02 && t < 96.46 && !airborne) {
      // Project the R15 sole onto the ground normal. The hip is 2.24
      // units above ground and the knee joint is .95 below the hip.
      const sole = (leg: "L" | "R") => {
        const thigh =
          ((poseAngles.torsoPitch - poseAngles[`${leg}.hipPitch`]) * pi) / 180;
        const shin = thigh + (poseAngles[`${leg}.knee`] * pi) / 180;
        return (
          0.95 * Math.cos(thigh) +
          1.18 * Math.cos(shin) +
          0.12 * sin(shin) +
          0.01 * Math.abs(Math.cos(shin)) +
          0.475 * Math.abs(sin(shin)) +
          0.09
        );
      };
      const support = Math.max(sole("L"), sole("R")) - 2.24;
      const lift =
        stridePhase === undefined
          ? 0
          : 0.11 * Math.abs(Math.cos(ph)) * Math.max(0, speed - 0.76);
      poseAngles.rootY = support + lift + 0.024;
    }
    a.setPose(poseAngles);
    if (i === 3) {
      // The cape flattens against the timetable as the hero hits it.
      const free = Math.min(1, Math.max(0, (z + 0.66) / 1.6));
      cape.rotation.x =
        (0.31 + 0.13 * sin(t * 9) + 0.82 * airborne + 0.39 * brace) *
        (t >= 48.02 && t < 61.3 ? free : 1);
    }
    if (y <= 0.27) {
      pose(shadow, x, 0.062, z);
      shadow.scale.set(0.88 * h, 0.008, 0.53 * h);
    }
    if (up) {
      up.visible = t >= 134.73;
      level.visible = !up.visible;
    }
    pose(
      badge,
      x,
      y + h * (4.29 + bounce - dip),
      z,
      0,
      0,
      0,
      (i === 1 ? 0.86 : 1) *
        (i === 0 && t > 134.73 && t < 135.33
          ? 1 + 0.4 * sin(((t - 134.73) * pi) / 0.6)
          : 1),
    );
  }
  return {
    actors,
    reset,
    play,
    hand: (i: number, j: "L" | "R") =>
      actors[i].a.handAnchor(j).getWorldPosition(v()),
  };
}
const round = new RoundedBoxGeometry(1, 1, 1, 2, 0.17);
export function dragon(root: O, baby = false) {
  const g = group(root),
    c = baby ? "#ff764b" : "#e42c34",
    dark = "#972044",
    gold = "#ffb624";
  const body = group(g),
    head = group(body, 0, 3.65, 0.22);
  shape(body, round, c, 0, 2.05, 0, 2.48, 2.83, 1.98);
  shape(body, round, cream, 0, 1.93, 0.79, 1.83, 2.36, 0.65);
  for (const y of [1.34, 1.77, 2.2])
    box(body, gold, 0, y, 1.13, 1.59, 0.048, 0.05);
  const tail = group(body, 0, 1.09, -0.64);
  for (let i = 0; i < 7; i++) {
    const r = 0.6 - i * 0.064;
    if (i > 0) {
      // Join the taper even when the tail is seen side-on during flight.
      const point = (j: number) => v(0.39 * j, 0.044 * j * j, -0.52 * j);
      rod(tail, c, point(i - 1), point(i), 1.43 * r);
    }
    ball(tail, c, i * 0.39, 0.044 * i * i, -0.52 * i, r);
    shape(
      tail,
      cone,
      gold,
      i * 0.39,
      r + 0.044 * i * i,
      -0.52 * i,
      r * 0.44,
      r,
      r * 0.44,
    );
  }
  shape(head, round, c, 0, 0.21, 0, 2.86, 2.41, 2.11);
  shape(head, round, "#ff6341", 0, -0.21, 1, 2.28, 0.88, 1.54);
  const jaw = group(head, 0, -0.68, 0.46);
  shape(jaw, round, ink, 0, -0.02, 0.72, 1.96, 0.3, 1.03);
  shape(jaw, round, cream, 0, -0.24, 0.69, 2.06, 0.36, 1.11);
  const tongue = shape(jaw, round, pink, 0, -0.18, 1.4, 0.71, 0.26, 0.88);
  const crown = group(head, 0, 1.46, 0);
  shape(crown, tube, yellow, 0, 0, 0, 0.73, 0.41, 0.73);
  for (let i = -1; i <= 1; i++)
    shape(crown, cone, yellow, i * 0.5, 0.36, 0.27, 0.26, 0.57, 0.26);
  disc(crown, sky, 0, 0.07, 0.74, 0.18, 0.1);
  crown.visible = !baby;
  const vest = group(body);
  shape(vest, round, orange, 0, 1.96, 0.11, 2.65, 2.45, 2.25);
  box(vest, cream, 0, 1.53, 0.11, 2.66, 0.24, 2.29);
  box(vest, navy, 0, 1.94, 1.26, 0.079, 2.23, 0.08);
  sign(vest, "PEMANDU", 0, 2.09, 1.31, 2.13, 0.55, navy, white);
  const whistle = group(head, 0, -0.7, 1.9);
  disc(whistle, navy, 0, 0, 0, 0.26, 0.37);
  disc(whistle, sky, 0, 0, 0.2, 0.165, 0.055);
  box(whistle, navy, 0.27, 0.09, 0, 0.46, 0.19, 0.29);
  const limbs = sides.map((j) => {
    const x = j * 0.61;
    shape(
      head,
      cone,
      cream,
      j * 1.14,
      1.36,
      -0.09,
      0.28,
      1.24,
      0.29,
    ).rotation.z = -j * 0.42;
    shape(
      head,
      cone,
      dark,
      j * 1.47,
      0.61,
      -0.15,
      0.32,
      0.89,
      0.35,
    ).rotation.z = -j * 1.23;
    const eye = group(head, x, 0.56, 1.042);
    disc(eye, white, 0, 0, 0, 0.426, 0.14);
    const pupil = group(eye);
    disc(pupil, ink, 0, 0, 0.11, 0.264, 0.1);
    disc(pupil, white, 0.079, 0.105, 0.181, 0.079, 0.051);
    const brow = box(head, ink, x, 1.02, 1.14, 0.83, 0.118, 0.1);
    const closed = box(head, ink, x, 0.53, 1.153, 0.63, 0.094, 0.105);
    disc(head, dark, j * 0.52, -0.06, 1.763, 0.102, 0.053);
    shape(
      head,
      cone,
      white,
      j * 0.74,
      -0.73,
      1.55,
      0.145,
      0.48,
      0.15,
    ).rotation.x = pi;
    const arm = group(body, j * 1.24, 2.69, 0.05);
    shape(arm, round, c, 0, -0.64, 0, 0.81, 1.53, 0.89);
    const paw = group(arm, 0, -1.43, 0.1);
    shape(paw, round, dark, 0, 0, 0, 0.98, 0.94, 1.01);
    for (let k = -1; k <= 1; k++)
      shape(
        paw,
        cone,
        cream,
        0.29 * k,
        -0.41,
        0.29,
        0.135,
        0.56,
        0.146,
      ).rotation.x = pi - 0.52;
    const foot = group(body, j * 0.83, 0.65, 0.08);
    shape(foot, round, dark, 0, 0.02, 0, 1.09, 1.24, 1.32);
    for (let k = -1; k <= 1; k++)
      shape(
        foot,
        cone,
        cream,
        k * 0.34,
        -0.39,
        0.72,
        0.155,
        0.58,
        0.16,
      ).rotation.x = pi / 2;
    const wing = group(body, 1.08 * j, 2.71, -0.81);
    const pts = [
      [0, 0],
      [1.19, 1.79],
      [2.78, 1.46],
      [3.46, 0.02],
      [2.54, 0.25],
      [2.18, -0.83],
      [1.51, -0.39],
      [0.93, -1.17],
      [0, -0.75],
    ];
    const path = new T.Shape(pts.map(([x, y]) => new T.Vector2(x * j, y)));
    put(
      wing,
      new T.Mesh(
        new T.ExtrudeGeometry(path, { depth: 0.1, bevelEnabled: false }),
        mat(dark),
      ),
    );
    for (const k of [0, 2, 3, 5, 7])
      rod(
        wing,
        c,
        v(j * 1.19, 1.79, 0.12),
        v(j * pts[k][0], pts[k][1], 0.12),
        0.13,
      );
    return { eye, pupil, brow, closed, arm, paw, wing, foot, j };
  });
  function animate(
    t: number,
    shut: number,
    flap: number,
    left: number,
    right: number,
    guide: boolean,
    talk: number,
    lean: number,
    stress: number,
  ) {
    for (const { foot, j } of limbs) foot.position.set(0.83 * j, 0.65, 0.08);
    limbs[0].paw.rotation.x = 0;
    limbs[1].paw.rotation.x = 0;
    vest.scale.setScalar(1);
    vest.visible = guide;
    whistle.visible = guide && t >= 84.45 && t < 98;
    jaw.rotation.x = 0.09 + talk * (0.18 + 0.19 * sin(t * 19));
    tongue.visible = shut > 0.35;
    tongue.rotation.x = 0.61;
    tail.rotation.x = 0;
    tail.rotation.y = 0.34 * sin(t * 2.9);
    const glance = (t > 110.4 && t < 112.62) || (t > 115.92 && t < 119.24);
    const nod = talk * 0.065 * sin(t * 8);
    head.rotation.set(
      lean + nod + (glance ? 0.25 : 0),
      glance ? -0.43 : t > 140 && t < 144 ? 0.36 : 0.12 * sin(t * 2.24) - 0.11,
      0.035 * sin(t * 3.8),
    );
    const blink = [
      52.4, 60.89, 81.6, 87.2, 92.6, 100.6, 107.91, 111.3, 114.34, 117.71,
      127.25, 134.79, 142.17, 146.4,
    ].some((x) => t >= x && t < x + 0.1);

    body.position.y = 0.054 * sin(t * 3);
    for (const { eye, pupil, brow, closed, arm, wing, j } of limbs) {
      eye.visible = shut < 0.93 && !blink;
      eye.scale.y = Math.max(0.06, 1 - shut);
      closed.visible = !eye.visible;
      pupil.position.set(
        glance ? -0.14 : t > 140 && t < 144 ? 0.12 : -0.084,
        glance ? -0.13 : -0.057 + stress * 0.061 * sin(t * 8),
        0,
      );
      brow.rotation.z = j * (0.38 - stress * 0.91);
      brow.position.y = 1.08 + 0.082 * sin(t * 4) + 0.1 * stress;
      wing.rotation.set(0.1, j * (0.92 - flap * 0.83), j * (0.06 + flap * 0.7));
      arm.rotation.set(-(j === 1 ? left : right), 0, j * 0.13, "ZXY");
    }
  }
  return { g, head, body, limbs, animate, vest, whistle, crown, tail };
}
export function boulder(root: O) {
  const g = group(root),
    a = group(g, 0, 1.37, 0),
    rock = "#596181";
  shape(a, round, rock, 0, 0, 0, 2.29, 1.99, 1.47);
  const eyes = sides.map((j) => {
    ball(a, "#828fb2", j * 0.57, 1, 0, 0.48);
    const eye = disc(a, lime, j * 0.45, 0.23, 0.76, 0.225, 0.1);
    box(a, ink, j * 0.43, 0.58, 0.8, 0.76, 0.1, 0.09).rotation.z = j * 0.28;
    const foot = box(a, navy, j * 0.57, -1.04, 0.04, 0.79, 0.65, 1.07);
    const arm = group(a, 1.21 * j, 0.34, 0);
    shape(arm, round, rock, 0, -0.3, 0, 0.54, 1.24, 0.72);
    return { eye, arm, foot, j };
  });
  box(a, pink, 0, -0.37, 0.82, 0.57, 0.11, 0.19);
  return {
    g,
    move(t: number, fall: number, run: number) {
      a.rotation.x = -fall * pi * 0.5;
      a.position.y = 1.37 - 0.58 * fall;
      eyes.forEach(({ eye, foot, arm, j }) => {
        eye.scale.y = 0.225 * (1 - 0.93 * fall);
        foot.position.z = 0.39 * run * sin(12 * t) * j;
        arm.rotation.z = j * (0.21 + fall * 0.83 + 0.53 * run * sin(12 * t));
      });
    },
  };
}
