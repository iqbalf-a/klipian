import { person, face, walk, PS } from "../../src/blocky/kit.ts";
import {
  type O,
  group,
  pose,
  disc,
  ball,
  box,
  shape,
  tube,
  pi,
  sin,
  cl,
  v,
  navy,
  red,
  yellow,
  blue,
  mint,
  white,
  pink,
  wood,
  grape,
  cream,
  sky,
  orange,
  ink,
  leaf,
  sides,
} from "./props.ts";
export const smooth = (t: number, a: number, b: number) => {
  const u = cl((t - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export const pulse = (t: number, a: number, d = 0.23) =>
  Math.max(0, 1 - Math.abs((t - a) / d)) ** 2;
export const knocks = [44.38, 45.06, 45.72],
  skyKnocks = [126.02, 126.64, 127.24];
export const tap = (t: number, times: number[]) =>
  Math.max(...times.map((x) => pulse(t, x, 0.28)));
// The window is recessed behind the moving leaf. Every scale of the boy uses the same miniature.
function portal(p: O, i: number) {
  const a = group(p, 0, 1.02, 0.52),
    c = [blue, yellow, mint, pink, grape, red, orange][i] || navy;
  box(a, navy, 0, 0, 0, 1.22, 1.38, 0.11);
  box(a, i === 1 ? wood : sky, 0, 0, 0.06, 1.04, 1.2, 0.04);
  if (i === 1) {
    for (let k = 0; k < 4; k++)
      for (let j = 0; j < 4 - k; j++)
        box(
          a,
          yellow,
          (j - 1.5 + k / 2) * 0.24,
          k * 0.19 - 0.42,
          0.105,
          0.216,
          0.165,
          0.06,
        );
  } else if (i === 3) {
    disc(a, yellow, 0.24, 0.29, 0.095, 0.16, 0.02);
    box(a, blue, 0, -0.25, 0.11, 1, 0.6, 0.03);
    box(a, cream, 0, -0.44, 0.14, 1, 0.22, 0.03);
  } else if (i === 2) {
    for (let k = 0; k < 3; k++)
      box(a, white, 0, k * 0.23 - 0.24, 0.112, 0.85 - k * 0.18, 0.08, 0.024);
  } else {
    box(a, leaf, 0, -0.44, 0.09, 1, 0.25, 0.02);
    for (let j = -1; j <= 1; j++) {
      box(a, white, 0.28 * j, -0.28, 0.12, 0.25, 0.28, 0.04);
      box(a, red, 0.28 * j, -0.09, 0.12, 0.27, 0.09, 0.06);
      box(a, navy, 0.28 * j, -0.32, 0.15, 0.09, 0.18, 0.02);
    }
    for (const s of sides) box(a, navy, s * 0.09, 0.05, 0.16, 0.04, 0.42, 0.03);
    box(a, orange, 0, 0.29, 0.16, 0.33, 0.29, 0.04);
    box(a, navy, 0, 0.45, 0.17, 0.4, 0.04, 0.04);
  }
  const leafDoor = group(a, -0.55, 0, 0.225);
  box(leafDoor, c, 0.55, 0, 0, 1.1, 1.24, 0.09);
  for (const s of sides) {
    box(leafDoor, cream, 0.55, s * 0.49, 0.05, 0.95, 0.05, 0.03);
    box(leafDoor, yellow, 0.015, s * 0.38, 0.09, 0.12, 0.14, 0.08);
  }
  box(leafDoor, navy, 0.56, 0.12, 0.06, 0.47, 0.48, 0.03);
  for (const x of [0.46, 0.66])
    for (const y of [0.03, 0.22])
      box(leafDoor, "#ffed88", x, y, 0.08, 0.15, 0.15, 0.025);
  ball(leafDoor, yellow, 0.92, -0.21, 0.09, 0.108);
  return leafDoor;
}
type Gesture = {
  size?: number;
  open?: number;
  hingeTap?: number;
  l?: number;
  r?: number;
  el?: number;
  er?: number;
  spread?: number;
  look?: number;
  nod?: number;
  step?: number;
  hop?: number;
  sit?: number;
  tilt?: number;
  say?: boolean;
  air?: number;
};
export function actors(root: O) {
  const cast = Array.from({ length: 17 }, (_, i) => {
    const top = [
      orange,
      "#af1373",
      mint,
      pink,
      grape,
      blue,
      red,
      "#42bebe",
      orange,
    ][i];
    const style = [
      "two block",
      "gondrong",
      "cepak",
      "belah tengah",
      "gondrong",
      "cepak",
      "jambul",
      "belah tengah",
      "two block",
    ][i];
    const acc = [
      [],
      [{ kind: "kacamata", color: red }],
      [{ kind: "topi", color: leaf }],
      [],
      [],
      [{ kind: "peci", color: navy }],
      [{ kind: "topi", color: red }],
      [{ kind: "kacamata", color: navy }],
      [],
    ];
    const a = person(
      42 + i,
      "smile",
      top
        ? {
            hair: {
              style,
              color:
                i === 7
                  ? "#bbb8bd"
                  : i === 0 || i === 8
                    ? "#46202c"
                    : "#291934",
            },
            skin:
              i === 0 || i === 8 ? "#ffc18a" : i === 2 ? "#c4835d" : "#f1b384",
            accessories: acc[i],
            outfit: {
              torso: { kind: "plain", color: top },
              sleeves: { color: top },
              legs: { color: navy, shoes: white },
            },
            pantsStripe: top,
          }
        : {},
    );
    root.add(a.root);
    const door = portal(a.root.children[0], i === 8 ? 0 : i);
    if (i === 3)
      for (const x of sides) {
        ball(a.root.children[0], ink, x * 1.02, 2.78, -0.16, 0.45);
        ball(a.root.children[0], yellow, x * 0.87, 3.15, 0, 0.17);
      }
    const shadow = shape(root, tube, "#606686", 0, 0.015, 0, 0.86, 0.015, 0.47);
    return { a, door, shadow };
  });
  function show(
    t: number,
    i: number,
    x: number,
    y: number,
    z: number,
    yaw = 0,
    m = "smile",
    g: Gesture = {},
  ) {
    const { a, door, shadow } = cast[i],
      h =
        (g.size ?? [1, 1.04, 1.11, 0.74, 1.05, 1.09, 1, 0.88][i] ?? 0.88) * PS;
    const stride = g.step === undefined ? 0 : 1,
      f = g.step ?? 0,
      phase = walk(f, stride),
      sw = sin(f) * stride,
      air = g.air ?? 0,
      seat = g.sit ?? 0,
      breath = sin(t * 3.35 + i * 2);
    const idle = 4 + breath * 2,
      lp = g.l ?? idle + 26 * sw,
      rp = g.r ?? idle - 26 * sw;
    pose(a.root, x, y + (g.hop ?? 0), z, yaw, 0, g.tilt ?? 0, h);
    face(a, g.say && sin(t * 19) > -0.26 ? "shock" : m);
    door.rotation.y = -1.49 * (g.open ?? 0) - 0.22 * (g.hingeTap ?? 0);
    const bend = air * 29;
    const legs = {
      ...phase,
      "L.hipPitch": phase["L.hipPitch"] + seat * 90 + bend,
      "R.hipPitch": phase["R.hipPitch"] + seat * 90 - bend * 0.64,
      "L.knee": stride * phase["L.knee"] + bend + seat * 86,
      "R.knee": stride * phase["R.knee"] + bend * 0.76 + seat * 86,
    };
    const reach = (side: "L" | "R") => {
      const thigh = (-legs[`${side}.hipPitch`] * pi) / 180,
        shin = thigh + (legs[`${side}.knee`] * pi) / 180;
      return (
        0.95 * Math.cos(thigh) +
        1.18 * Math.cos(shin) +
        0.12 * sin(shin) +
        0.01 * Math.abs(Math.cos(shin)) +
        0.475 * Math.abs(sin(shin)) +
        0.09
      );
    };
    a.setPose({
      ...legs,
      "L.shoulderPitch": lp,
      "R.shoulderPitch": rp,
      "L.shoulderRoll": g.spread ?? 10,
      "R.shoulderRoll": g.spread ?? 10,
      "L.elbow": g.el ?? (lp > 120 ? 0 : 12),
      "R.elbow": g.er ?? (rp > 120 ? 0 : 12),
      headPitch: (g.nod ?? 0) + breath * 1.75,
      headYaw: g.look ?? 3 * sin(t * 2 + i),
      rootY: stride * (Math.max(reach("L"), reach("R")) - 2.23),
    });
    pose(shadow, x, y + 0.014, z, 0, 0, 0, h * 1.36);
    shadow.scale.y = 0.012;
    shadow.scale.z = h * 0.78;
    shadow.visible = !g.tilt;
    const hand = (side: "L" | "R") =>
      a.handAnchor(side).localToWorld(v(0, 0.27, 0));
    return { hand, root: a.root };
  }
  return {
    show,
    reset: () =>
      cast.forEach(({ a, shadow }) => {
        a.root.visible = shadow.visible = false;
      }),
  };
}
