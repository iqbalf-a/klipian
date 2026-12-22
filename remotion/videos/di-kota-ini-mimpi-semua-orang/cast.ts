import * as T from "three";
import { person, face, walk, PS } from "../../src/blocky/kit.ts";
import { FACES } from "../../src/blocky/r15.ts";
import {
  type O,
  pose,
  shape,
  tube,
  box,
  ball,
  pi,
  sin,
  cl,
  v,
  navy,
  ink,
  pink,
  white,
  mint,
  red,
  yellow,
  grape,
  sky,
  sides,
} from "./props.ts";
// A unique local decal for both the boy's grin and the silhouette on the screen.
FACES.mimpiOmpong = (ctx, n) => {
  FACES.smile(ctx, n);
  ctx.save();
  ctx.scale(n, n);
  ctx.fillStyle = "#171326";
  ctx.beginPath();
  ctx.ellipse(0.5, 0.66, 0.241, 0.183, 0, 0, 2 * pi);
  ctx.fill();
  ctx.fillStyle = "white";
  for (let k = -2; k <= 2; k++)
    if (k !== 0) ctx.fillRect(0.463 + k * 0.074, 0.553, 0.075, 0.09);
  ctx.fillStyle = "#f47e86";
  ctx.beginPath();
  ctx.ellipse(0.5, 0.769, 0.12, 0.049, 0, 0, pi * 2);
  ctx.fill();
  ctx.restore();
};
export function star(
  p: O,
  x: number,
  y: number,
  z: number,
  r: number,
  c = yellow,
) {
  const outline = new T.Shape();
  for (let i = 0; i <= 10; i++) {
    const a = (i * pi) / 5,
      l = i % 2 ? r * 0.49 : r;
    if (i === 0) outline.moveTo(0, r);
    else outline.lineTo(l * sin(a), l * Math.cos(a));
  }
  const m = new T.MeshBasicMaterial({ color: c, side: T.DoubleSide });
  return shape(p, new T.ShapeGeometry(outline), m, x, y, z, 1, 1, 1);
}
export const smooth = (t: number, a: number, b: number) => {
  const u = cl((t - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export const pulse = (t: number, a: number, d = 0.23) =>
  Math.max(0, 1 - Math.abs((t - a) / d)) ** 2;
type Gesture = {
  size?: number;
  bend?: number;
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
  const cast = Array.from({ length: 19 }, (_, i) => {
    const top = [
      "#1557c5",
      "#048e94",
      "#f07629",
      pink,
      red,
      grape,
      mint,
      "#a52c49",
    ][i];
    const a = person(
      49 + i,
      "smile",
      top
        ? {
            hair: {
              style: [
                "two block",
                "gondrong",
                "belah tengah",
                "belah tengah",
                "jambul",
                "cepak",
                "cepak",
                "gondrong",
              ][i],
              color: i === 1 ? "#066e78" : "#321939",
            },
            skin: [
              "#ffc889",
              "#e7a978",
              "#d89161",
              "#ffbf8e",
              "#ae633d",
              "#ecc097",
              "#ae6b43",
              "#fac899",
            ][i],
            accessories: [
              [],
              [{ kind: "kupluk", color: "#058e92" }],
              [{ kind: "kacamata", color: navy }],
              [],
              [{ kind: "topi", color: white }],
              [
                { kind: "peci", color: ink },
                { kind: "kacamata", color: ink },
              ],
              [{ kind: "caping", color: yellow }],
              [],
            ][i],
            outfit: {
              torso: { kind: "plain", color: top },
              sleeves: { color: top },
              legs: {
                color: i === 0 ? "#114a9d" : navy,
                shoes: i === 0 ? "#18cc73" : white,
              },
            },
            pantsStripe: i === 0 ? sky : top,
          }
        : {},
    );
    root.add(a.root);
    // Keep the left foot in its sock while that sandal is on the river.
    const leftShoe: T.Color[] = [];
    if (i === 0)
      a.root.traverse((o) => {
        if (
          o instanceof T.Mesh &&
          o.material?.color?.getHex() === 0x18cc73 &&
          o.getWorldPosition(v(0, 0, 0)).x > 0
        ) {
          o.material = o.material.clone();
          leftShoe.push(o.material.color);
        }
      });
    const trunk = a.root.children[0];
    if (i === 0) {
      star(trunk, 0, 1.04, 0.495, 0.51);
      for (const j of sides) star(trunk, 0.58 * j, 1.44, 0.48, 0.16, white);
    }
    if (i === 1) {
      for (const j of sides)
        ball(trunk, "#07878b", j * 0.98, 2.41, -0.16, 0.38).scale.set(
          0.36,
          0.94,
          0.61,
        );
      box(trunk, "#066e78", 0, 1.64, 0.43, 1.84, 0.39, 0.39);
      ball(trunk, yellow, 0.37, 1.62, 0.67, 0.112);
    }
    if (i === 3)
      for (const j of sides) {
        ball(trunk, ink, j * 1.1, 2.92, -0.22, 0.49);
        ball(trunk, yellow, j * 0.91, 3.24, 0, 0.16);
      }
    if (i === 4) {
      box(trunk, white, 0, 1, 0.484, 1.49, 1.55, 0.06);
      box(trunk, red, 0, 0.92, 0.54, 0.82, 0.42, 0.066);
    }
    const shadow = shape(root, tube, "#54466d", 0, 0.015, 0, 0.86, 0.015, 0.47);
    return { a, shadow, leftShoe };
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
    const { a, shadow } = cast[i],
      h =
        (g.size ?? [1, 1.04, 1.11, 0.74, 1.05, 1.09, 1, 0.88][i] ?? 0.88) * PS;
    for (const shoe of cast[i].leftShoe)
      shoe.set(t >= 80.12 && t < 91.82 ? white : "#18cc73");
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
    const bend = air * 29;
    const legs = {
      ...phase,
      "L.hipPitch": (g.bend ?? 0) + phase["L.hipPitch"] + seat * 90 + bend,
      "R.hipPitch":
        (g.bend ?? 0) + phase["R.hipPitch"] + seat * 90 - bend * 0.64,
      "L.knee": 2 * (g.bend ?? 0) + stride * phase["L.knee"] + bend + seat * 86,
      "R.knee":
        2 * (g.bend ?? 0) + stride * phase["R.knee"] + bend * 0.76 + seat * 86,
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
      rootY: (g.bend ? 1 : stride) * (Math.max(reach("L"), reach("R")) - 2.23),
    });
    pose(shadow, x, y + 0.014, z, 0, 0, 0, h * 1.36);
    shadow.scale.y = 0.012;
    shadow.scale.z = h * 0.78;
    shadow.visible = !g.tilt && !g.sit;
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
