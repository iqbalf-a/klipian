import * as T from "three";
import { walk, face, PS } from "../../src/blocky/kit.ts";
import { makeCast } from "./cast.ts";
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
  mat,
  shape,
  box,
  ball,
  disc,
  lime,
  grape,
  cream,
  sky,
  orange,
  ink,
  sides,
} from "./props.ts";
import { v, line, fair, glow } from "./fair.ts";
import { interiors, bicycle } from "./sets.ts";
export function world() {
  const root = new T.Group();
  root.add(new T.HemisphereLight("#fffaff", "#ffcaca", 1.88));
  put(root, new T.DirectionalLight("#fff5cc", 2.1), 5, 10, 6);
  const { town, move } = fair(root),
    { barber, clinic, taxi, dash, meters, hour, minute } = interiors(root),
    { bike, tires } = bicycle(root);
  const cast = makeCast(root);
  const shadows = cast.map(() =>
    shape(root, tube, "#443860", 0, 0.039, 0, 0.79, 0.01, 0.44),
  );
  // Match the avatar's head pivot in studs so the patch follows every glance.
  const heads = cast.map((a) => group(a.root, 0, 4.08, 0));
  const patch = group(heads[0], 0.24, 0.99, 0.764);
  disc(patch, navy, 0, 0, 0, 0.275, 0.12);
  disc(patch, blue, 0, 0, 0.074, 0.238, 0.05);
  box(patch, sky, 0.01, 0.018, 0.11, 0.22, 0.04, 0.03).rotation.z = 0.61;
  for (const j of sides)
    line(
      patch,
      blue,
      0.087,
    )(v(0.13 * j, 0.06, 0), v(j * 0.61 - 0.24, j === 1 ? 0.16 : 0.33, -0.23));
  const hat = group(root);
  shape(hat, tube, navy, 0, 0, 0, 0.59, 0.34, 0.58);
  shape(hat, tube, yellow, 0, -0.09, 0, 0.6, 0.09, 0.59);
  box(hat, navy, 0.55, -0.15, 0, 0.72, 0.081, 0.67);
  const nose = ball(heads[1], "#dc7245", 0, 0.82, 0.8, 0.088);
  const tuft = group(root);
  for (let i = -2; i <= 2; i++)
    ball(tuft, "#522715", i * 0.15, 0.07 * sin(i * 2), 0, 0.18);
  const spy = group(root);
  for (const j of sides)
    put(
      spy,
      new T.Mesh(new T.TorusGeometry(0.188, 0.04, 6, 24), mat(yellow)),
      0,
      0,
      j * 0.59,
    );
  function barrel() {
    const m = new T.MeshLambertMaterial({
      color: "#c67a49",
      side: T.DoubleSide,
    });
    shape(
      spy,
      new T.CylinderGeometry(0.19, 0.19, 1.18, 22, 1, true),
      m,
      0,
      0,
      0,
      1,
      1,
      1,
    ).rotation.x = pi / 2;
  }
  barrel();
  const skull = group(spy, 0, 0, 0.07);
  for (const j of sides) {
    const badge = group(skull, 0.19 * j, 0, 0);
    badge.rotation.y = (j * pi) / 2;
    disc(badge, white, 0, 0.04, 0, 0.123, 0.03);
    box(badge, white, 0, -0.063, 0, 0.12, 0.1, 0.026);
    for (const k of sides)
      disc(badge, ink, k * 0.052, 0.04, 0.025, 0.035, 0.022);
  }
  const mask = put(
    root,
    new T.Mesh(new T.RingGeometry(0.205, 1, 80), glow("#080417")),
  );
  const table = group(root);
  box(table, wood, 0, 1.21, 0, 3.21, 0.19, 1.06);
  for (const j of sides) box(table, wood, 1.29 * j, 0.59, 0, 0.16, 1.18, 0.75);
  box(table, cream, 0, 1.32, 0, 1.33, 0.02, 0.88);
  const pen = box(root, ink, 0, 0, 0, 0.08, 0.53, 0.08);
  const cloth = group(root);
  box(cloth, white, 0, 0, 0, 0.45, 0.43, 0.04);
  box(cloth, sky, 0, 0, 0.035, 0.45, 0.09, 0.012);
  const sandal = group(root);
  box(sandal, yellow, 0, 0, 0, 0.42, 0.106, 0.67);
  box(sandal, blue, 0, 0.1, 0.08, 0.43, 0.12, 0.19);
  const bouquet = group(root);
  const balloons = [
    red,
    sky,
    pink,
    mint,
    grape,
    yellow,
    orange,
    blue,
    lime,
    red,
  ].map((c, i) => {
    const a = group(bouquet);
    const h = ball(a, c, 0, 0, 0, 0.61);
    h.scale.y = 0.78;
    ball(a, white, -0.23, 0.34, 0.48, 0.103);
    box(a, c, 0, -0.76, 0, 0.13, 0.16, 0.1);
    return {
      a,
      string: line(a, cream, 0.022),
      burst: [
        84.27, 81.12, 80.9, 81.84, 80.69, 83.29, 81.59, 81.36, 82.02, 85.2,
      ][i],
    };
  });
  const knot = ball(bouquet, red, 0, 0, 0, 0.132);
  const scraps = Array.from({ length: 28 }, (_, i) =>
    box(
      root,
      [yellow, red, pink, mint, sky][i % 5],
      0,
      0,
      0,
      0.13,
      0.25,
      0.071,
    ),
  );
  const web = group(root),
    cords = Array.from({ length: 23 }, (_, i) =>
      line(web, i < 2 ? orange : cream, i < 2 ? 0.105 : 0.053),
    );
  const drop = ball(root, sky, 0, 0, 0, 0.067);
  const extras: O[] = [
    barber,
    clinic,
    dash,
    taxi,
    bike,
    hat,
    tuft,
    spy,
    mask,
    table,
    pen,
    cloth,
    sandal,
    bouquet,
    web,
    drop,
    ...scraps,
  ];
  function update(time: number, camera: T.Camera) {
    const t = time >= 148.02 ? 0 : time;
    skull.visible = true;
    pen.material = mat(ink);
    pen.scale.set(0.08, 0.53, 0.08);
    const p = (a: number, b: number) => cl((t - a) / (b - a)),
      u = (a: number, b: number) => {
        const f = p(a, b);
        return f * f * (3 - 2 * f);
      },
      arc = (a: number, b: number) => 4 * p(a, b) * (1 - p(a, b));
    for (const a of cast) a.root.visible = false;
    for (const o of [...extras, ...shadows]) o.visible = false;
    town.visible = t < 16.98 || (t >= 24.68 && t < 26.02) || t >= 39.08;
    move(t);
    function show(
      a: O,
      x: number,
      y: number,
      z: number,
      ry = 0,
      rz = 0,
      rx = 0,
    ) {
      a.visible = true;
      a.position.set(x, y, z);
      a.rotation.set(rx, ry, rz, "YXZ");
    }
    function cam(x: number, y: number, d: number, side = 0, up = 1.1, z = 0) {
      camera.position.set(x + side, y + up, z + d);
      camera.lookAt(x, y, z);
    }
    function act(
      n: number,
      x: number,
      z: number,
      mood: string,
      yaw = 0,
      l = 12,
      r = 12,
      y = 0,
      stride = 0,
      tilt = 0,
      look = 0,
      sit = 0,
    ) {
      const a = cast[n],
        size = n === 1 ? 0.73 : n === 9 ? 0.51 : 1,
        ph = t * (stride > 1 ? 11 : 7) + n * 2,
        step = walk(ph, stride),
        swing = sin(ph) * stride,
        bob = 0.085 * Math.abs(swing);
      show(a.root, x, y, z, yaw);
      a.root.scale.setScalar(PS * size);
      face(a, mood);
      a.setPose({
        ...step,
        "L.hipPitch": sit || step["L.hipPitch"],
        "R.hipPitch": sit || step["R.hipPitch"],
        "L.knee": sit ? 79 : stride ? step["L.knee"] : 0,
        "R.knee": sit ? 79 : stride ? step["R.knee"] : 0,
        "L.shoulderPitch": l + 24 * swing,
        "R.shoulderPitch": r - 24 * swing,
        "L.shoulderRoll": n === 0 && l > 100 ? -17 : 8,
        "R.shoulderRoll":
          n === 0 && t >= 109.18 && t < 111.36
            ? 8 - 38 * u(109.18, 110.32) * (1 - u(110.32, 111.36))
            : n === 0 && r > 100
              ? -27
              : 8,
        "L.elbow": l > 40 ? 21 : 8,
        "R.elbow": r > 40 ? 21 : 8,
        headPitch: tilt,
        headYaw: look,
        rootY: bob,
      });
      heads[n].position.y = 4.08 + bob;
      heads[n].rotation.set((tilt * pi) / 180, (look * pi) / 180, 0, "YXZ");
      if (y <= 0.06 && n !== 9 && !(t >= 137.3)) {
        const sh = shadows[n];
        show(sh, x, 0.04, z);
        sh.scale.set(0.75 * size, 0.008, 0.43 * size);
      }
    }
    const hand = (i: number, s: "L" | "R") =>
      cast[i].handAnchor(s).getWorldPosition(v(0, 0, 0));
    const head = (i: number, x = 0, y = 0.99, z = 0.85) =>
      heads[i].localToWorld(v(x, y, z));
    const held = (a: O, w: T.Vector3, ry = 0, rz = 0, rx = 0) =>
      show(a, w.x, w.y, w.z, ry, rz, rx);
    const pull =
      t < 7.82
        ? u(5.72, 7.9) * 0.32
        : t < 39
          ? 0
          : t < 42.4
            ? 1 - u(40.11, 41.54)
            : t < 137.3
              ? u(87.28, 88.64)
              : 0;
    patch.position.set(
      0.24 + pull * 0.98,
      0.99 + pull * 0.46,
      0.764 + pull * 0.41,
    );
    patch.visible = pull < 0.99;
    const iris = (radius = 1) => {
      mask.visible = true;
      mask.position
        .copy(camera.position)
        .addScaledVector(camera.getWorldDirection(v(0, 0, 0)), 0.18);
      mask.quaternion.copy(camera.quaternion);
      mask.scale.setScalar(0.18 * radius);
    };
    const scope = (pos: T.Vector3, yaw: number, tilt = 0) =>
      held(
        spy,
        pos
          .clone()
          .add(
            v(
              0.64 * sin(yaw) * Math.cos(tilt),
              0.64 * sin(tilt),
              0.64 * Math.cos(yaw) * Math.cos(tilt),
            ),
          ),
        yaw,
        0,
        -tilt,
      );
    if (t < 4.24) {
      for (let i = 0; i < 22; i++)
        show(
          scraps[i],
          2.21 * sin(2.4 * i),
          6.31 + 1.71 * sin(i * 5) - t * 0.11,
          (i % 3) - 1,
          0,
          i + 0.17 * t,
        );
      act(1, 0.42, 0, "shock", -0.28, 143, 98, 5.56 + 0.28 * sin(2 * t), 0, 14);
      act(0, -0.8, 2.23, "shock", 2.86, 120, 27, 0, 0, -38);
      cam(0, 4.97, 16.6 - 2 * u(0, 4.24), -3 + 5 * u(0, 4.24), 1.42);
    } else if (t < 7.82 || (t >= 24.68 && t < 26.02)) {
      act(
        0,
        0,
        0.7,
        t < 5 ? "confused" : "shock",
        -0.16,
        24 + 108 * u(5.1, 6.54),
        18,
        0,
        0,
        -6,
        9,
      );
      cam(
        0,
        2.56,
        9.8 - 4.93 * u(4.24, 7.82),
        1.33 - 1.72 * u(4.24, 7.82),
        0.41,
        0.69,
      );
    } else if (t < 16.98) {
      const wind = u(13.78, 15.88),
        ride = p(15.18, 16.98),
        x = -1.21 + ride * 6.8,
        reach = u(16.31, 16.86);
      act(
        2,
        x,
        0,
        t < 12.6 ? "smile" : t < 16.6 ? "shock" : "happy",
        1.12,
        21 + 51 * u(14.15, 15.42) + 64 * reach,
        25 + 49 * u(14.37, 15.38),
        0.34 * u(14.85, 15.4),
        0,
        -16 * wind,
        -26,
        81 * u(14.88, 15.32),
      );
      if (t < 11.26)
        act(
          4,
          1.14,
          0.1,
          "confused",
          -0.67,
          58,
          14 + 68 * u(9.39, 10.27),
          0,
          0,
          4,
        );
      held(
        hat,
        head(2, 0, 1.61, 0)
          .lerp(v(0.53 + wind * 4.4, 4.13 + 0.43 * sin(t * 6), 0.18), wind)
          .lerp(hand(2, "L"), reach),
        0,
        wind * sin(t * 6),
      );
      show(bike, x + 0.49, 0, -1.6 + 1.6 * u(13.92, 15.05));
      tires.forEach((o) => (o.rotation.z = -ride * 9));
      if (t < 11.26) cam(t < 9.46 ? -0.83 : 0.76, 2, 10.4, t < 9.46 ? -2 : 2);
      else if (t < 13.24) cam(-1.12, 2.34, 9.8, 2.36, 0.35);
      else cam(x + 0.93, 2.22, 13 + 1.2 * wind, 2.3 - 4 * ride, 0.88);
    } else if (t < 24.68) {
      barber.visible = true;
      const lift = u(21.54, 22.92),
        place = u(22.92, 23.85);
      act(
        0,
        -0.63,
        0,
        t < 19 ? "smile" : t < 22.8 ? "confused" : "shock",
        0.27,
        28 + 38 * arc(19.36, 21.17),
        12,
        -0.02,
        0,
        -6,
        21,
        83,
      );
      act(
        4,
        1.03,
        -0.08,
        t < 19 ? "happy" : t < 21.6 ? "grimace" : "confused",
        -0.84,
        31,
        17 + 108 * lift,
        0,
        0,
        21 * (1 - lift),
        -8,
      );
      held(
        tuft,
        v(1.36, 0.13, 0.71)
          .lerp(hand(4, "R"), lift)
          .lerp(head(0, 0, 1.79, 0.05), place),
        0,
        arc(21.54, 23.85),
      );
      if (t < 19) cam(0.14, 2.24, 11.7, -1.6, 1.53);
      else if (t < 21.52) cam(-0.38, 2.64, 7.45, 3.11, 0.32);
      else
        cam(
          0.2,
          1.4 + 1.05 * lift,
          10.94 - 1.5 * place,
          -1.1,
          2.82 - 2.63 * lift,
        );
    } else if (t < 39.08) {
      clinic.visible = true;
      const sneeze = arc(37.67, 38.48),
        open = u(31.4, 31.79);
      act(
        5,
        0.48,
        0,
        t < 29.25 ? "smile" : sneeze > 0.18 ? "sleepy" : "shock",
        -0.27,
        61 + 64 * sneeze,
        65,
        0,
        0,
        13 - 29 * u(29.2, 30.31) + 49 * sneeze,
      );
      act(
        9,
        -0.01,
        1.03,
        t < 31.7 || t >= 36.28 ? "sleepy" : "shock",
        0.44,
        61,
        35,
        1.29,
        0,
        -16,
      );
      cast[9].root.rotation.z = 0.67;
      held(
        cloth,
        v(1.45, 2.74, 0.84)
          .lerp(v(0.92, 3.01, 0.59), u(27, 30))
          .lerp(v(2.74, 1.1, 0.88), u(37.72, 39)),
        0,
        t < 37.72 ? 0.49 : 0.49 + 5 * u(37.72, 39),
      );
      hour.rotation.z = -1.32 - 1.57 * u(32.98, 34.48);
      minute.rotation.z = -6 * pi * u(32.98, 34.48);
      if (t < 28.96) cam(-0.22, 2.36, 12.6 - 2 * p(26, 29), 1.91, 1);
      else if (t < 31.46) cam(0.38, 3, 5.32, -1, 0.1);
      else if (t < 32.98 || (t >= 35.84 && t < 37.37))
        cam(-0.6, 2.59, 4.52 - 0.37 * open, 1.29, 0.8, 1);
      else if (t < 34.42) cam(0, 4.13, 5.21, 0, 0.21, -2.36);
      else cam(0.33, 2.81, 7.48 + 0.77 * sneeze, -1.5, 0.39);
    } else if (t < 42.4) {
      act(0, -0.55, 0, "sleepy", 0.26, 12, 20);
      act(
        3,
        1.14,
        0.07,
        "smile",
        -0.81,
        24,
        98 + 27 * u(40, 41.17),
        0,
        0,
        4,
        -2,
      );
      cam(0.06, 2.47, 9.61 - 1.79 * u(39.08, 42.4), -1.23, 0.68);
    } else if (t < 57.56) {
      const offer = u(47.37, 49.71),
        raise = u(50.87, 52.68),
        draw = arc(45.71, 47.36);
      show(table, 0, 0, 0.56);
      act(
        0,
        -1.16,
        -0.36,
        offer > 0.84 ? "happy" : "confused",
        0.52,
        22 + 56 * offer,
        14 + 95 * raise,
        0,
        0,
        21 - 24 * raise,
        9,
      );
      act(
        1,
        1.06,
        0.1,
        t < 46.96 ? "confused" : t < 49.1 ? "laugh" : "happy",
        -0.61,
        37 + 22 * draw,
        57 + 43 * arc(47.16, 50.13),
        0,
        0,
        22 - 42 * offer,
      );
      skull.visible = t >= 46.55;
      const gift = v(0.56, 1.57, 0.68).lerp(v(-0.42, 2.12, 0.59), offer);
      if (raise < 1)
        held(
          spy,
          gift.lerp(head(0, -0.22).add(v(0.48, 0, 0.43)), raise),
          0.42 + 0.39 * raise,
          -1.55 * (1 - raise),
        );
      else scope(head(0, -0.22), 0.82);
      if (t < 47.51)
        show(
          pen,
          0.48 + 0.17 * sin(15 * t),
          1.97 + 0.04 * sin(t * 11),
          0.71,
          0,
          -0.31,
        );
      if (t < 44.1) cam(-0.1, 2.55, 14.41 - 2.31 * p(42.4, 44.1), -3.34, 3.96);
      else if (t < 45.71) cam(0.56, 1.97, 7.51, -0.66, 1.86, 0.72);
      else if (t < 47.42) cam(0.56, 1.61, 3.62, 0.24, 1.44, 0.66);
      else if (t < 49.34) cam(0.34, 2.11, 9.82, -2.21, 1.03);
      else if (t < 51.64) cam(-0.03, 2.09, 11, 1.46, 1.04);
      else if (t < 53.48) cam(-0.71, 2.86, 5.82, 1.3, 0.11);
      else {
        const d = 6.2 - 5.86 * u(53.48, 56.32);
        cast[0].root.visible = spy.visible = table.visible = false;
        const np = nose.getWorldPosition(v(0, 0, 0));
        cam(np.x, np.y, d, -0.84 * d, -0.17 * d, np.z);
        iris(1);
      }
    } else if (t < 66.08) {
      const climb = u(58.91, 60.81),
        run = p(61.62, 65.72),
        x = -4.81 + run * 8.5;
      const jump = arc(59.14, 60.65),
        bounce = 0.065 * sin(t * 8) * climb;
      act(
        0,
        x,
        0.48,
        t < 59 ? "confused" : "laugh",
        1.18,
        13 - 32 * climb,
        13 - 31 * climb,
        0,
        run > 0 && run < 1 ? 0.81 : 0,
        9,
        -23 + 16 * run,
      );
      act(
        1,
        x + 1.54 - 2.31 * climb,
        0.41 - 0.45 * climb,
        t < 60 ? "happy" : "laugh",
        -0.92 + 2.22 * climb,
        24 + 58 * climb,
        23 + 59 * climb,
        1.62 * climb + jump * 0.52 + bounce,
        0,
        -13 + 8 * climb,
        -12,
        82 * climb,
      );
      held(spy, v(x + 0.24, 1.72, 0.93), 0.26, 0, 1.42);
      act(6, 5.92, -0.58, "happy", -0.95, 66, 26 + 43 * run);
      if (t < 58.91) cam(x + 0.67, 2.07, 10.94, -1.3, 0.42);
      else if (t < 61.71) cam(x - 0.19, 2.61, 11.18, 2.84 - 3.2 * climb, 1.26);
      else
        cam(x + 0.61, 2.66, 14.6 + 1.79 * sin(pi * run), 2.35 + 2 * run, 2.78);
    } else if (t < 86.66) {
      const rise = u(71.77, 77.85),
        grab = u(68.45, 69.69),
        loss = u(72.77, 73.93),
        back = u(75.25, 78.91);
      const y = 12.1 * rise - 1.23 * p(85.24, 86.66) ** 2;
      const x = 0.06 + rise * (1.8 + 0.41 * sin(t * 2.3));
      const z = 0.12 - 9.23 * back;
      act(
        0,
        -1.93,
        0.15,
        t < 71.79 ? "smile" : "shock",
        0.91,
        18 + 92 * u(71.88, 73.67),
        18 + 39 * loss,
        0,
        0,
        -42 * rise,
      );
      act(
        1,
        x,
        z,
        t < 69.16 ? "happy" : t < 71.86 ? "confused" : "shock",
        -0.13,
        41 + 116 * grab,
        19 + 95 * rise,
        y,
        0,
        23 * rise,
      );
      act(
        6,
        1.98,
        -0.34,
        t < 69.31 ? "smile" : "shock",
        -0.74,
        93 + 39 * rise,
        67 + 38 * grab,
        0,
        0,
        -33 * rise,
      );
      if (t < 75.09)
        held(
          sandal,
          v(x - 0.14, y + 0.064, z + 0.09)
            .lerp(head(0, 0, 1.92, 0), loss)
            .add(v(0, 1.35 * arc(72.77, 73.93), 0)),
          0,
          loss * pi * 2,
        );
      if (t < 69.11) cam(0.47, 2.42, 13.36, -1.84, 1.37);
      else if (t < 71.66) cam(0.65, 2.13, 7.7 - 1.2 * grab, 1.28, 0.24, 0.54);
      else if (t < 72.92) cam(-0.12, 2.53 + y * 0.5, 13.67, 2.61, 1.14);
      else if (t < 75.02) cam(-1.74, 3.17, 6.12, -0.88, 0.14);
      else if (t < 76.62) cam(-0.71, 4.65, 17.9, 1.83, -2.5);
      else if (t < 78.24)
        cam(1, 9.21, 24.48 - 3 * u(76.62, 78.24), -3.85, 2.81, -7);
      else if (t < 80.69) cam(2.01, 15.43, 10.3, 2.88, 1, -9.16);
      else if (t < 82.42) cam(x, 14.91, 12.51, -2.78, 1.31, z);
      else if (t < 85.18)
        cam(
          x,
          14.12,
          11.61 - 2 * p(82.42, 85.18),
          2.26 - 4.67 * p(82.42, 85.18),
          1,
          z,
        );
      else cam(x, 13.76 - (12.1 - y), 12, -2, -0.34, z);
    } else if (t < 137.3) {
      const focus = u(113.69, 115.97),
        reach = u(110.32, 111.36),
        blink = u(130.43, 130.74);
      const unlock = u(120.18, 121.5),
        stretch = u(123.37, 124.9),
        lower = u(133.63, 134.7),
        hug = u(134.37, 135.55);
      const slow = cl((t - 85.42) / 3.94),
        fall = p(130.62, 132.37),
        bounce = arc(132.42, 133.62);
      const childY =
        10.65 -
        4.87 * slow * slow -
        4.66 * fall * fall +
        1.01 * bounce -
        1.12 * lower;
      const kidX = 0.25 - 1.06 * hug;
      const kidZ = -1.31 + 2.04 * hug;
      const hx = -1.53 - 0.24 * (1 - hug),
        hz = 3.56 - 2.79 * hug;
      const turn = t < 134.24 ? 2.73 : 1.1;
      const watching = t >= 89.35 && t < 130.58;
      act(
        0,
        hx,
        hz,
        t < 89.36
          ? "grimace"
          : watching
            ? "shock"
            : t < 132.47
              ? "sleepy"
              : "happy",
        turn,
        15 + 111 * arc(86.72, 89.56) + 127 * focus * (1 - blink) + 56 * hug,
        16 +
          (68 * reach + 4 * arc(109.2, 110.32)) *
            (1 - u(115.53, 116.23)) *
            (1 - blink) +
          61 * hug,
        0,
        hug > 0 && hug < 1 ? 0.65 : 0,
        -39 + 48 * blink,
        4,
      );
      act(
        1,
        kidX,
        kidZ,
        t < 132.56 ? "shock" : t < 134.63 ? "confused" : "happy",
        -0.38 - 0.69 * hug,
        145 - 78 * fall,
        109 - 51 * fall,
        childY,
        hug > 0 && hug < 1 ? 0.6 : 0,
        19 - 41 * hug,
      );
      if (t < 130.62) {
        const f = cl((t - 85.2) / 4.16);
        scraps.forEach((a, i) =>
          show(
            a,
            0.38 + sin(i * 5.2) * (1.4 + f),
            12.78 - f * 6.23 + 1.88 * sin(i * 3.7) - unlock * 8,
            -1.41 + sin(i * 8) * 1.27,
            i,
            i + f * 3 + unlock * 3,
          ),
        );
      }
      if (t >= 106.24 && t < 130.58)
        held(drop, head(0, 0.33, 0.86 - 0.17 * p(106.24, 109.18), 0.75));
      if (t >= 109.18 && t < 130.63) {
        const atEye = head(0, 0.22);
        const end = atEye.clone().add(v(0.191, 0.39, -0.45));
        const pocket = cast[0].root.localToWorld(v(-0.37, 2.52, 0.67));
        const from = pocket.lerp(hand(0, "R"), u(110.24, 110.53));
        held(spy, from.lerp(end, focus), turn, 0, -1.44 + 0.79 * focus);
      }
      act(
        2,
        5.16,
        -1.92,
        t < 124.51 ? "shock" : "happy",
        0.22,
        23,
        57 + 67 * u(128.49, 129.31),
        0,
        0,
        -16 + 21 * stretch,
        13,
      );
      held(hat, head(2, 0, 1.6, 0));
      if (t > 128.42 && t < 130.3) {
        const th = hand(2, "R");
        show(pen, th.x - 0.13, th.y + 0.15, th.z + 0.07, 0, 0.31);
        pen.material = mat("#f6b686");
        pen.scale.set(0.21, 0.43, 0.26);
      }
      const width = 1.21 + 0.94 * stretch;
      const height = 1.29 - 0.211 * arc(132.14, 132.6) - 1.26 * lower;
      for (const j of sides) {
        act(
          j === 1 ? 7 : 8,
          0.25 + j * (width + 1.04),
          -1.32,
          t < 133.2 ? "shock" : "smile",
          -1.48 * j,
          39 - 26 * lower,
          39 - 26 * lower,
          0,
          stretch > 0 && stretch < 1 ? 0.53 : 0,
          -34 + 56 * fall,
        );
      }
      web.visible = true;
      for (let i = 0; i < 23; i++) {
        const y = height - 0.13 * sin(pi * fall);
        if (i < 2)
          cords[i](
            v(0.25 - width, y, -1.31 + (i ? 1 : -1) * 0.89),
            v(0.25 + width, y, -1.31 + (i ? 1 : -1) * 0.89),
          );
        else if (i < 18) {
          const b = ((i - 2) / 15) * 2 - 1;
          cords[i](v(0.25 + width * b, y, -2.2), v(0.25 + width * b, y, -0.42));
        } else {
          const d = -2 + (i - 18) * 0.33;
          cords[i](v(0.25 - width, y, d), v(0.25 + width, y, d));
        }
      }
      // Reverse angle for the boy watching the fall. Keep the background behind him alive.
      if (
        t < 90.48 ||
        (t >= 106.24 && t < 116.26) ||
        (t >= 126.6 && t < 127.98) ||
        (t >= 130.26 && t < 131.08)
      ) {
        for (const i of [1, 2, 7, 8])
          cast[i].root.visible = shadows[i].visible = false;
        web.visible = false;
      }
      if (t >= 93.94 && t < 94.86) cast[1].root.visible = false;
      if ((t >= 94.86 && t < 97.18) || (t >= 120.2 && t < 122.1))
        for (const i of [0, 7, 8])
          cast[i].root.visible = shadows[i].visible = false;
      const portrait = (d: number, up: number) => {
        cam(hx, 2.74, -d, -0.41, up, hz);
      };
      if (t < 88.38) portrait(7.84 - 2.17 * u(86.66, 88.38), 1.83);
      else if (t < 90.48) portrait(4.46 - 1.16 * u(88.38, 89.62), 1.87);
      else if (t < 92.62)
        cam(0.14, 5.18, 13.1, -3.12 + 4.88 * u(90.48, 92.62), 1.02, -1.31);
      else if (t < 93.94) cam(0.43, 7.04, 9.63, 3.1, 0.26, -1);
      else if (t < 94.86) cam(-0.11, 4.81, 5.36, -1.16, 0.6, -2.65);
      else if (t < 97.18)
        cam(-3, 2.4, 6.68, -1.19 - 1.54 * u(94.86, 97.18), 1, -4.3);
      else if (t < 100.62)
        cam(-0.21, 3.78, 17.66, 5.6 - 9.1 * u(97.18, 100.62), 4.86, 0);
      else if (t < 102.54) cam(0.15, 2.11, 13.43, 1.17, 0.74, -1.3);
      else if (t < 104.78) cam(0.28, 1.39, 9.72, -0.81, 6, -1.21);
      else if (t < 106.24) cam(2.17, 2.53, 7.45, -2.4, 0.48, -1.31);
      else if (t < 109.18) portrait(4.16 - 0.96 * u(106.24, 109.18), 1.74);
      else if (t < 111.14) cam(hx + 0.48, 1.84, -4.43, 1.92, 0.46, hz);
      else if (t < 116.26)
        cam(hx, 2.56, -7.98 + 1.28 * focus, 2.93 - 4.6 * focus, 1.82, hz);
      else if (t < 120.2) {
        cam(0.25, 7.1, 8.44, -1.36, -2.71, -1.31);
        iris(1.06);
      } else if (t < 122.1) cam(-2.9, 2.61, 6.91, -2.17, 1, -4.3);
      else if (t < 123.28)
        cam(4.31 + (t - 122.1) * 2.46, 4.8, 5.24, 1.36, 0.73, -2.62);
      else if (t < 126.6)
        cam(0.25, 2.39, 14.21 + 4.77 * stretch, 1.24, 4.17, -1.38);
      else if (t < 127.98) cam(hx, 2.76, -6.45, 2.35, 2.11, hz);
      else if (t < 130.26) cam(5.16, 2.78, 7, 1.61, 0.11, -1.92);
      else if (t < 131.08) portrait(4.34, 1.83);
      else if (t < 132.93)
        cam(0.23, 4.52 - 2.34 * fall, 15.61, -1.87, 1.95, -1.31);
      else if (t < 134.36) cam(0.13, 2.79, 11.91, -2.01, 1.61, -0.91);
      else cam(-1.04, 2.07, 10.2 - 2.23 * hug, 0.48, 1.28, 0.51);
    } else {
      const handoff = u(138.64, 139.92),
        point = u(142.36, 143.36),
        glance = u(146.13, 147.92);
      if (t >= 142.44 && t < 144.99) {
        dash.visible = true;
        meters.forEach(
          (m, i) =>
            (m.visible = i === Math.min(6, Math.floor((t - 142.44) * 2.9))),
        );
        cam(0, 3.39, 9.46 - 2.55 * point, -0.71, 0.35);
      } else {
        taxi.visible = true;
        act(
          0,
          -1.21,
          0,
          t < 145 ? "smile" : "shock",
          0.31,
          63 - 41 * handoff,
          19 + 96 * glance,
          -0.06,
          0,
          -14 * arc(140.11, 142.43),
          11 - 23 * glance,
          85,
        );
        act(
          3,
          0.84,
          0,
          t < 144 ? "happy" : "smile",
          -0.26,
          24 + 66 * point,
          39 + 42 * handoff,
          -0.06,
          0,
          8 - 13 * point,
          -23 + 26 * point,
          85,
        );
        held(
          spy,
          v(-0.47, 2.06, 0.83).lerp(v(0.26, 2.41, 1.04), handoff),
          -0.43,
          0,
          -1.28 + 0.96 * point,
        );
        if (t < 140.18) cam(-0.16, 2.29, 11.24 - 1.12 * handoff, 1.39, 0.68);
        else if (t < 142.44) cam(-0.62, 2.88, 8.61, -1.28, 0.13);
        else cam(0.16 - 1.14 * glance, 2.68, 9.78 - 3.81 * glance, 0.27, 0.25);
      }
    }
    if (t >= 64.17 && t < 86.66) {
      bouquet.visible = true;
      const at =
        t < 66.08
          ? hand(6, "R")
          : hand(6, "R").lerp(hand(1, "L"), u(68.48, 69.52));
      knot.position.copy(at);
      balloons.forEach(({ a, string, burst }, i) => {
        const dx = i === 9 ? 0 : Math.cos(2.4 * i) * (i < 6 ? 1.23 : 0.77),
          dz = sin(2.4 * i);
        const rel = v(
          dx + 0.19 * sin(t * 3 + i),
          1.64 + (i % 3) * 0.51 + (i === 9 ? 1.26 : 0),
          dz * 0.84,
        );
        a.position.copy(at).add(rel);
        a.visible = t < burst;
        string(rel.negate(), v(0, -0.68, 0));
      });
    }
  }
  return { root, update };
}
