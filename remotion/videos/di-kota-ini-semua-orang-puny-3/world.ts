import * as T from "three";
import { view } from "./camera.ts";
import { actors, smooth as S, pulse, tap, knocks, skyKnocks } from "./cast.ts";
import { city, rooms, tower, cart, broom, shorts, umbrella } from "./sets.ts";
import {
  group,
  pose,
  disc,
  ball,
  box,
  sign,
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
  wood,
  grape,
  cream,
  sky,
  ink,
  leaf,
  sides,
  rod,
} from "./props.ts";
export function world() {
  const root = new T.Group(),
    key = new T.DirectionalLight("#fff4db", 2.1),
    fill = new T.HemisphereLight("#fffffa", "#ffe5cb", 1.95);
  key.position.set(4, 9, 5);
  root.add(fill, key);
  const town = city(root),
    home = rooms(root),
    { reset, show } = actors(root);
  const stage = group(root),
    tank = tower(stage),
    bakso = cart(stage, "BAKSO", blue),
    fry = cart(stage, "GORENGAN", red),
    sapu = broom(stage),
    pants = shorts(stage),
    parasol = umbrella(stage);
  const pot = group(stage);
  shape(
    pot,
    new T.CylinderGeometry(0.65, 0.45, 0.79, 16),
    sky,
    0,
    0,
    0,
    1,
    1,
    1,
  );
  shape(pot, tube, navy, 0, 0.39, 0, 0.66, 0.07, 0.66);
  const coins = Array.from({ length: 24 }, () =>
    disc(stage, yellow, 0, 0, 0, 0.14, 0.054),
  );
  const table = group(stage);
  box(table, wood, 0, 1.13, 1.33, 4.88, 0.18, 1.08);
  for (const x of sides) box(table, wood, x * 2, 0.55, 1.3, 0.21, 1.1, 0.68);
  shape(
    table,
    new T.CylinderGeometry(0.76, 0.44, 0.49, 16),
    white,
    0.94,
    1.46,
    1.3,
    1,
    1,
    1,
  );
  shape(table, tube, wood, 0.94, 1.71, 1.3, 0.68, 0.035, 0.68);
  for (let k = 0; k < 6; k++)
    ball(
      table,
      cream,
      0.94 + 0.48 * sin(k),
      1.73,
      1.3 + 0.48 * Math.cos(k),
      0.137,
    );
  const crab = group(stage);
  ball(crab, red, 0, 0, 0, 0.25).scale.set(0.31, 0.21, 0.24);
  for (const j of sides) {
    ball(crab, red, j * 0.42, 0.16, 0, 0.15);
    ball(crab, white, j * 0.12, 0.19, 0.08, 0.105);
    ball(crab, ink, j * 0.12, 0.2, 0.16, 0.058);
    for (let k = 0; k < 3; k++)
      rod(
        crab,
        red,
        v(0.16 * j, 0, 0),
        v(j * 0.42, -0.13 + k * 0.09, 0.16 - k * 0.16),
        0.052,
      );
  }
  const line = group(stage);
  for (const j of sides)
    box(line, wood, 2 + j * 2.33, 1.69, 0, 0.12, 3.38, 0.12);
  box(line, navy, 2, 3.28, 0, 4.6, 0.036, 0.036);
  const towels = sides.map((j) =>
    box(line, j === 1 ? mint : grape, 2 + j * 1.53, 3.22, 0, 1.06, 1.53, 0.09),
  );
  const gust = Array.from({ length: 20 }, () =>
    box(stage, white, 0, 0, 0, 1, 0.05, 0.05),
  );
  const rope = Array.from({ length: 46 }, () =>
    box(stage, red, 0, 0, 0, 0.06, 0.06, 0.06),
  );
  function skip(t: number, x: number, y: number, stop: number, giant = false) {
    const turns = ((Math.min(t, stop) - stop) * pi * 2) / (giant ? 0.86 : 0.76),
      k = S(t, stop, stop + 0.46),
      jump = (1 - k) * Math.max(0, Math.cos(turns)) ** 2;
    const kid = show(
      t,
      0,
      x,
      y,
      0,
      0,
      k > 0.6 ? "confused" : jump > 0.4 ? "happy" : "smile",
      {
        hop: 0.42 * jump,
        spread: 29,
        l: 4 + 6 * sin(turns),
        r: 4 + 6 * sin(turns),
        air: jump * 0.72,
        nod: k * 18,
        el: 0,
        er: 0,
      },
    );
    const a = kid.hand("R"),
      b = kid.hand("L");
    let last = a;
    rope.forEach((m, i) => {
      const q = (i + 1) / rope.length,
        theta = pi * q;
      const p = a.clone().lerp(b, q);
      p.x = x + (a.x - x) * Math.cos(theta);
      const down = Math.cos(turns),
        curve = sin(theta);
      p.y +=
        (1 - k) * curve * (down > 0 ? -down * (a.y - y - 0.078) : -down * 2.76);
      p.z += (1 - k) * (sin(turns) * 2.78 - 0.2) * curve;
      p.y = p.y * (1 - k) + k * Math.max(y + 0.052, a.y - curve * 2.19);
      p.z += k * curve * 1.94;
      pose(m, ...p.clone().lerp(last, 0.5).toArray());
      m.scale.set(0.067, p.distanceTo(last) + 0.021, 0.067);
      m.quaternion.setFromUnitVectors(
        v(0, 1, 0),
        p.clone().sub(last).normalize(),
      );
      last = p;
    });
  }
  function street(t: number) {
    for (let i = 9; i < 15; i++) {
      const u = (t * (i % 2 ? 1.92 : 1.47) + i * 3.32) % 20,
        x = i % 2 ? u - 10 : 10 - u;
      show(t, i, x, 0, i % 2 ? -6.18 : -8.45, i % 2 ? 1.45 : -1.43, "smile", {
        step: u * 3.16,
        size: 0.82,
      });
    }
  }
  const roof = group(stage),
    balcony = group(stage),
    pillow = group(stage),
    ruler = group(stage);
  for (const b of [roof, balcony]) {
    const h = b === roof ? 5.08 : 4.81;
    box(b, b === roof ? "#ffba72" : mint, 0, h / 2, 0, 3.75, h, 4);
    for (const j of sides) {
      box(b, white, j * 0.85, 2.91, 2, 1.5, 2, 0.16);
      box(b, blue, j * 0.85, 2.9, 2.09, 1.28, 1.72, 0.12);
      box(b, sky, j * 0.85, 3.18, 2.16, 1.21, 0.97, 0.05);
    }
    box(b, b === roof ? red : cream, 0, h - 0.18, 0, 4.2, 0.36, 4.44);
  }
  for (let i = 0; i < 15; i++)
    box(roof, "#dc4b23", i * 0.276 - 1.92, 5.1, 0, 0.079, 0.079, 4.42);
  box(pillow, cream, 0, 0, 0, 1.43, 0.84, 0.51);
  for (const j of sides) box(pillow, sky, j * 0.51, 0, 0, 0.09, 0.86, 0.54);
  box(ruler, yellow, 0, 0, 0, 6.5, 0.14, 1.62);
  for (let i = -15; i <= 15; i++)
    box(ruler, navy, i * 0.2, 0.077, 0.56, 0.041, 0.018, i % 5 ? 0.27 : 0.5);
  sign(ruler, "30 CM", 0, 0.002, 0.816, 0.58, 0.14, navy);
  function granny(t: number, go: number) {
    const sit = 1 - S(t, 72.11, 73.36),
      x = -3.78 + go * 6.63;
    const b = show(
      t,
      7,
      x,
      5.15 + 0.1 * S(t, 73, 73.61) - 0.97 * sit,
      0,
      0.24 + 1.12 * sin(pi * go),
      go > 0.87 ? "happy" : "shock",
      {
        sit,
        l: 52,
        r: 52,
        spread: 0,
        step: go > 0 && go < 1 ? go * 22 : undefined,
        nod: 18 * go,
      },
    );
    const p = b.hand("L").lerp(b.hand("R"), 0.5);
    pose(pillow, p.x, p.y, p.z, 0.24 + 1.12 * sin(pi * go));
  }
  const frame = group(stage),
    shutter = group(frame, -6.2, 0, 0);
  for (const j of sides) {
    box(frame, navy, 6.56 * j, 0, 0, 0.8, 14.2, 0.78);
    box(frame, navy, 0, j * 6.7, 0, 13.84, 0.94, 0.78);
    box(frame, cream, j * 6.5, 0, 0.46, 0.15, 13, 0.11);
  }
  box(shutter, blue, 6.2, 0, 0, 12.37, 12.39, 0.32);
  for (const j of sides) {
    box(shutter, white, 6.2, j * 5.39, 0.18, 11, 0.34, 0.18);
    box(shutter, yellow, 0.37, j * 4, 0.28, 1.12, 1.64, 0.62);
  }
  ball(shutter, yellow, 10.5, -1.74, 0.36, 0.76);
  const mask = new T.MeshBasicMaterial({ color: "#49bcfa", fog: false });
  box(frame, mask, 0, -11.17, -0.52, 39, 9, 0.09);
  for (const j of sides) box(frame, mask, j * 11.9, 0, -0.52, 10, 14.3, 0.09);
  const final = group(stage);
  for (const j of sides) box(final, red, j * 3.61, 3.29, 0, 0.22, 6.58, 0.22);
  sign(final, "FINAL", 0, 6.62, 0, 7.51, 1.24, red);
  sign(final, "1000 LOMPATAN", 0, 5.5, 0, 7.51, 1.04, navy, yellow);
  const stand = group(stage);
  box(stand, navy, 0, 0.79, 0, 0.15, 1.58, 0.15);
  shape(stand, tube, blue, 0, 0.09, 0, 0.64, 0.18, 0.64);
  const trunk = group(stage);
  box(trunk, wood, 0, 2, 0, 0.81, 4, 0.74);
  for (const j of sides) {
    rod(trunk, wood, v(0, 2, 0), v(2.31 * j, 4.7, 0), 0.56);
    ball(trunk, leaf, j * 2.45, 5.2, -0.45, 0.91);
    ball(trunk, "#87c327", j * 2.29, 5.6, -1.31, 1.07);
  }
  box(trunk, wood, 0, 4, 0, 3.69, 0.28, 1.14);
  ball(trunk, leaf, 0, 5.21, -2.43, 2.04);
  const ceiling = group(stage);
  box(ceiling, blue, 0, 26.26, 0, 35, 0.52, 22);
  for (let i = -6; i <= 6; i++)
    box(ceiling, "#1c5398", i * 2, 26.01, 0, 0.04, 0.04, 22);
  const clouds = group(stage);
  for (let i = 0; i < 18; i++)
    ball(
      clouds,
      white,
      (i % 2 ? 1 : -1) * (4 + (i % 4) * 1.66),
      15 + sin(i * 2.6) * 2,
      -5 + 1.09 * (i % 10),
      1.57,
    );
  const rings = skyKnocks.map(() =>
    shape(stage, new T.TorusGeometry(1, 0.028, 6, 48), cream, 0, 0, 0, 1, 1, 1),
  );
  return {
    root,
    update(time: number, camera: T.Camera) {
      const t = time >= 155.98 ? 0 : time;
      reset();
      stage.children.forEach((o) => (o.visible = false));
      const shot = view(t);
      camera.position.set(shot.eyeX, shot.eyeY, shot.eyeZ);
      camera.lookAt(shot.x, shot.y, shot.z);
      const play = show.bind(null, t);
      const indoors =
        (t >= 76.84 && t < 78.74) ||
        (t >= 31.58 && t < 53.02) ||
        (t >= 144.1 && t < 149.58);
      home.visible = indoors;
      town.visible = !indoors;
      key.intensity = indoors ? 1.6 : 2.1;
      if (!indoors && t < 144.1) street(t);
      if (t < 9.72) {
        const f = tap(t, [6.02, 6.5, 7.02, 8.21, 8.56, 8.94]);
        play(
          0,
          0,
          0,
          0,
          0,
          t < 2 ? "happy" : t < 4.58 ? "smile" : t < 5.9 ? "confused" : "shock",
          {
            l: 15 + S(t, 4, 5) * 36 + 20 * f,
            r: 8 + 26 * f,
            look: 23 * sin(t * 2) * (1 - S(t, 4.56, 5.99)),
            nod: 27 * S(t, 4.85, 5.8),
            hingeTap: f,
          },
        );
        for (const j of sides)
          play(j < 0 ? 1 : 2, j * 1.92, 0, -1.34, -0.34 * j, "laugh", {
            open: S(t, 1, 2),
            l: 51 + 18 * sin(t * 6 + j),
            r: 24,
          });
        pose(tank, 4.8, 0, -2.71);
      } else if (t < 17.58) {
        const o = S(t, 10.38, 11.52),
          bend = S(t, 13.45, 14.7);
        play(1, -1.32, 0, 0, 0.08, t < 12 ? "smile" : "happy", {
          open: o,
          l: 4 - 18 * bend,
          nod: 22 * bend,
          look: 14,
        });
        const vendor = play(
          6,
          1.89,
          0,
          0,
          -0.55,
          t < 14.48 ? "smile" : "shock",
          { r: 32 + 22 * bend, l: 46, nod: 14 * bend },
        );
        const anchor = vendor.hand("R");
        pose(
          pot,
          anchor.x - 0.48,
          anchor.y - 0.34,
          anchor.z + 0.14,
          0,
          0,
          0,
          1,
        );
        pose(fry, 3.49, 0, -1.85);
        coins.forEach((m, i) => {
          const f = (t - 13.76 - i * 0.114) / 0.79;
          if (f >= 0 && f < 1) {
            pose(
              m,
              -1.1 + (pot.position.x + 1.1) * f,
              2.02 + (pot.position.y - 2.02) * f + sin(f * pi) * 0.58,
              0.58 + (pot.position.z - 0.58) * f,
              i,
              f * 10,
              f * 5,
            );
            m.scale.set(0.144, 0.066, 0.144);
          }
        });
      } else if (t < 22.98) {
        const f = S(t, 20.68, 21.71),
          j = pulse(t, 20.06, 0.33);
        play(
          3,
          -1.34,
          0,
          0,
          -0.1,
          t < 19.56 ? "happy" : t < 21.1 ? "shock" : "grimace",
          {
            hop: 0.28 * j,
            open: S(t, 18, 18.59),
            r: 24 + 45 * j,
            l: 34 + 41 * j,
            look: 23 * f,
          },
        );
        play(5, 1.24, 0, 0, -0.23, t < 21.17 ? "happy" : "shock", {
          r: 51 - 33 * f,
          l: 32 + 42 * f,
          nod: 24 * f,
        });
        pose(table, 0, 0, 0);
        if (t > 20.67)
          pose(
            crab,
            -1.18 + 2.12 * f,
            1.48 + 0.36 * f + sin(pi * f) * 1.15,
            0.49 + 0.81 * f,
            0,
            0.29 * sin(t * 11),
            0,
            cl(f * 4),
          );
      } else if (t < 31.58) {
        const o = S(t, 25.78, 26.28),
          f = cl((t - 28.58) / 3);
        play(2, -2.45, 0, 0, 0.55, "laugh", {
          l: 42 * o,
          r: 62 * o,
          open: o,
          nod: -11 * o,
        });
        play(5, 2.55, 0, -1, -0.45, t < 27 ? "smile" : "shock", {
          l: 157 * o,
          r: 130 * o,
          nod: -34 * o,
          hop: 0.49 * pulse(t, 29.2, 0.49),
        });
        pose(line, 0, 0, 0);
        towels.forEach((m, i) => {
          m.position.y = 2.53 + 0.54 * o;
          m.rotation.x = o * (-1.36 + 0.18 * sin(t * 15 + i));
        });
        pose(
          pants,
          2 + 0.53 * sin(f * pi),
          2.77 + f * 11,
          0,
          -f * 6,
          0.4 * sin(f * 19),
        );
        if (o)
          gust.forEach((m, i) => {
            const j = (i * 0.31 + t * 2) % 1;
            pose(
              m,
              -1.6 + j * 8,
              2 + sin(i) * j * 1.51 + f * j * 11,
              0.45 + 0.3 * sin(i * 13),
              0,
              f * 0.8,
            );
            m.scale.set(1.4 * o, 0.039, 0.053);
          });
      } else if (t < 53.02) {
        if (t < 47.85) skip(t, 0, 0, 46.14);
        else
          play(0, 0, 0, 0, 0, t < 49 ? "confused" : "shock", {
            nod: S(t, 48.2, 49.1) * 24,
            r: 29,
            l: 41,
            hingeTap: tap(t, [48.76, 49.11, 49.6]),
            open: S(t, 51.42, 52.28),
          });
        const hit = tap(t, knocks);
        const mom = play(
          4,
          0,
          -5.8,
          0,
          0,
          t < 41 ? "sad" : t < 46 ? "angry" : "happy",
          { l: 105 + 28 * hit, el: 0, nod: -31, look: 11, r: 26 },
        );
        const h = mom.hand("L");
        pose(sapu, h.x, h.y, h.z, 0, 0, 0, 1);
        sapu.position.y = -0.21 - 2.345 - 0.54 * (1 - hit);
        play(3, -4.18, -4.47, 0.85, 0, "sleepy", { tilt: -pi / 2 });
      } else if (t < 70.9) {
        pose(tank, 1.6, 0, -2);
        pose(bakso, -1.43, 0, 0.81);
        play(6, -1.67, 0, -0.79, 0.38, "smile", {
          l: 31 + 27 * sin(t * 4),
          r: 44,
        });
        const point = S(t, 65.7, 66.4);
        const kid = play(
          0,
          1.6,
          11.2,
          -2,
          -0.07 - point * 0.68,
          t < 60 ? "confused" : t < 62 ? "grimace" : "angry",
          {
            nod: -21 + 41 * point,
            say: t >= 62.68 && t < 65.36,
            r: 12 + 79 * point,
            l: 66 + 38 * tap(t, [59.64, 60.1, 60.52]),
            el: 0,
          },
        );
        pose(sapu, ...kid.hand("L").toArray());
        if (t > 64.94) {
          pose(roof, -3.8, 0, 0);
          granny(t, 0);
        }
      } else if (t < 76.84) {
        pose(roof, -3.8, 0, 0);
        pose(balcony, 4, 0, 0);
        const down = S(t, 70.96, 72.34),
          go = S(t, 73.39, 75.33);
        pose(ruler, 0, 5.18 + 4.4 * (1 - down), 0, 0, (1 - down) * 0.55);
        granny(t, go);
        play(0, 4.82, 4.81, -0.13, -1.02, go < 0.9 ? "confused" : "happy", {
          l: 36 + 35 * go,
          r: 28 + 41 * go,
          nod: go * 12,
          size: 0.89,
        });
      } else if (t < 78.74) {
        play(0, 0, 0, 0, 0, "smile", {
          open: 1,
          say: t > 76.93 && t < 78.15,
          nod: 25,
          r: 32,
          l: 98 + 26 * S(t, 77.08, 77.66),
        });
      } else if (t < 94.46) {
        const quake = tap(t, [82.14, 82.7, 83.24, 83.82]),
          alarm = S(t, 82.18, 82.88),
          up = S(t, 85.26, 86.42);
        const q = quake * 0.34;
        camera.position.x += q * sin(t * 65);
        camera.position.y += q * 0.6;
        pose(fry, -4, 0, 0.24);
        pose(tank, 8.35, 0, -0.7);
        if (t < 89) {
          play(
            0,
            0,
            0,
            0,
            0,
            up > 0.3 ? "shock" : alarm ? "confused" : "happy",
            {
              look: 31 * sin(t * 3) * (1 - up),
              nod: alarm * 22 - 55 * up,
              l: 9 + 30 * alarm + 41 * quake,
              r: 9 + 29 * alarm,
            },
          );
          for (const j of sides)
            play(
              j < 0 ? 4 : 5,
              2.31 * j,
              0,
              -0.96,
              -j * 0.49,
              alarm ? "shock" : "smile",
              {
                nod: -29 * up,
                l: 19 + 42 * alarm + 26 * q,
                r: 78 * quake,
                hop: q,
              },
            );
          for (let i = 0; i < 5; i++)
            play(
              i + 9,
              (i - 2) * 2.53,
              0,
              -3.37,
              -0.17 * (i - 2),
              alarm ? "grimace" : "happy",
              { hop: q * (1 + i * 0.39), r: alarm * 43, l: alarm * 67 },
            );
        }
        if (t >= 86.4) {
          const open = S(t, 87.0, 88.36) - S(t, 93.09, 94.27);
          pose(frame, 0, 16, -6.96);
          shutter.rotation.y = -0.61 * open;
          shutter.position.x = -6.2 - 11.7 * open;
          play(8, 0, 0, -16, -0.03, "confused", {
            nod: 8 + 8 * sin(t * 4),
            look: 12 * sin(t * 3),
            size: 5.6,
          });
        }
      } else if (t < 102.58 || (t >= 130.46 && t < 133.62)) {
        const after = t >= 130.46;
        pose(final, 0, 0, -2.73);
        if (t < 98.76 || after)
          play(0, 0, 0, 0, 0, after ? "grimace" : "smile", {
            say: after && t > 132.84,
            nod: after ? 18 : 4,
            look: after ? 0 : 26 * sin(t * 3),
            r: after ? 25 : 11,
            l: after ? 20 : 106,
          });
        else skip(t, 0, 0, 103.12);
        play(6, 2.45, 0, -1.67, -0.5, "laugh", {
          l: 119,
          r: 39 + 29 * sin(t * 5),
        });
      } else if (t < 111.42) {
        const jump = S(t, 103.77, 105.02),
          tilt = S(t, 106.88, 107.74),
          shock = tap(t, [103.89, 105.91, 108.61]);
        camera.position.y += shock * 0.27;
        pose(trunk, -5.65, 0, 0);
        pose(
          bakso,
          -2.41 - 3.24 * jump,
          4.14 * jump + sin(pi * jump) * 3.96,
          0.02,
          0,
          -0.52 * sin(jump * pi),
        );
        pose(tank, 6.27, 0, -1.81, 0, -0.156 * tilt);
        const give = S(t, 109.59, 110.47);
        const mom = play(
          4,
          -2.6,
          0,
          -3.32 + 3.32 * S(t, 107.69, 109.54),
          1.01 * S(t, 108.9, 109.54),
          "angry",
          {
            step:
              t > 107.69 && t < 109.54 ? 10 * S(t, 107.69, 109.54) : undefined,
            l: 44 + 41 * give,
            el: 0,
            r: 24,
            look: 19,
          },
        );
        const kid = play(0, 0, 0, 0, -0.89, "shock", {
          r: 12 + 69 * give,
          er: 0,
          nod: -17 + 27 * give,
          l: 33,
        });
        const hand = mom.hand("L").lerp(kid.hand("R"), S(t, 110.01, 110.47));
        pose(sapu, ...hand.toArray());
      } else if (t < 130.46) {
        const grab = S(t, 111.43, 112.71),
          launch = S(t, 118.51, 119.72),
          ascend = S(t, 119.12, 124.06);
        const hit = tap(t, skyKnocks),
          alt = 20.31 * ascend;
        camera.position.y += alt;
        pose(tank, 6.27, 0, -1.81, 0, -0.156);
        pose(fry, 3.34, 0, 2.54);
        pose(clouds, 0, 0, 0);
        pose(ceiling, 0, 0, 0);
        const kid = play(
          0,
          0,
          alt,
          0,
          0,
          t < 114
            ? "grimace"
            : t < 118
              ? "confused"
              : t < 127.45
                ? "angry"
                : "happy",
          {
            r: 49 + 67 * ascend + 34 * hit,
            er: 0,
            l: 77 + 61 * grab,
            el: 0,
            nod: -31 * launch,
            spread: 21,
            air: launch,
          },
        );
        const right = kid.hand("R"),
          left = kid.hand("L");
        pose(sapu, ...right.toArray());
        if (ascend > 0.99) sapu.position.y = 23.655 - 0.56 * (1 - hit);
        pose(
          parasol,
          left.x + (1 - grab) * 0.99,
          left.y,
          left.z + (1 - grab) * 0.62,
          0,
          -0.23 * grab,
        );
        if (t > 122.15) {
          const f = S(t, 122.15, 122.52);
          pose(
            pants,
            parasol.position.x + 2.29,
            parasol.position.y + 0.18,
            parasol.position.z,
            0,
            0.23 * sin(t * 7),
            0,
            0.85 * f,
          );
        }
        const lie = S(t, 115.58, 116.43);
        play(
          2,
          3.41,
          0.71 * lie,
          0.71 - lie * 0.15,
          -0.44 * (1 - lie),
          t < 114.5 ? "confused" : "happy",
          {
            tilt: (-pi / 2) * lie,
            open: S(t, 116.8, 117.6),
            nod: -15 * (1 - lie),
            l: 44,
            r: 20,
            look: -19,
          },
        );
        if (t > 117.42 && t < 127.9)
          gust.forEach((m, i) => {
            const u = (i * 0.37 + t * 1.48) % 1;
            pose(
              m,
              3.75 - u * 2.83 + sin(29 * i) * (1 + u * 0.43),
              1.33 + u * (alt + 2.7),
              -1.52 + u * 2 + sin(i * 5),
              0,
              0.29 / (1 + alt),
            );
            m.scale.set(0.048, (0.52 + 0.46 * u) * S(t, 117.42, 118.6), 0.048);
          });
        rings.forEach((m, i) => {
          const q = (t - skyKnocks[i]) / 0.62;
          if (q >= 0 && q < 1)
            pose(m, right.x, 25.93, right.z, 0, 0, pi / 2, 0.1 + q * 4.26);
        });
      } else if (t < 144.1) {
        const descent = S(t, 133.62, 135.15),
          alt = 18.6 * (1 - descent),
          hug = S(t, 135.18, 136.46),
          release = S(t, 135.01, 135.63);
        camera.position.y += alt;
        pose(tank, 6.27, 0, -1.81, 0, -0.156);
        pose(clouds, 0, 0, 0);
        const kid = play(0, 0, alt, 0, -1.11 * hug, "happy", {
          r: 64 + 16 * hug,
          l: 138 - 66 * release,
          el: 0,
          er: 0,
          air: 1 - descent,
        });
        pose(stand, 2.99, 0, 0);
        const h = kid.hand("L"),
          r = kid.hand("R");
        pose(
          parasol,
          h.x + (2.99 - h.x) * release,
          h.y + (2.19 - h.y) * release,
          h.z * (1 - release),
          0,
          -0.23 * (1 - release),
        );
        pose(
          sapu,
          r.x + (-2.46 - r.x) * release,
          r.y + (1.4 - r.y) * release,
          r.z + (1.36 - r.z) * release,
          0,
          -1.57 * release,
        );
        sapu.position.y -= release * 1.23;
        const take = S(t, 141.55, 142.58);
        const momX = -5.6 + 4.12 * hug;
        play(4, momX, 0, 0, 1.41, "happy", {
          l: 55 + 18 * hug,
          r: 43 + 31 * hug,
          step: hug > 0 && hug < 1 ? 12.8 * hug : undefined,
          spread: 15,
        });
        const dad = play(
          5,
          5.98,
          0,
          0.91,
          -0.66,
          t < 137 ? "confused" : t < 141.8 ? "sad" : "laugh",
          {
            nod: -21,
            say: t >= 141.74 && t <= 142.71,
            r: 32 + 49 * take,
            l: 26 + 53 * take,
          },
        );
        const picked = dad.hand("R").lerp(dad.hand("L"), 0.5);
        const snag = v(
          parasol.position.x + 2.29 - 0.25 * release,
          parasol.position.y + 0.18 + 0.62 * release,
          parasol.position.z + 0.22 * release,
        );
        // The hooked clothing follows the rim as the canopy swings around.

        const retrieve = S(t, 139.27, 141.76);
        snag.x -= 0.64 * retrieve;
        snag.z += 1.04 * retrieve;
        snag.lerp(picked, take);
        pose(pants, ...snag.toArray(), 0, 0.19 * sin(t * 5), 0, 0.89);
      } else if (t < 149.58) {
        play(0, -4.17, 0.235, 1.84, 0, t < 145.94 ? "sleepy" : "shock", {
          sit: 1,
          nod: 12,
          l: 13,
          r: 23,
          hingeTap: tap(t, [146.41, 146.78, 147.21]),
          open: S(t, 148.16, 148.94),
        });
      } else if (t < 152.42) {
        pose(tank, 4.32, 0, -2.69);
        play(0, 0, 0, 0, 0, "confused", {
          nod: 21,
          open: S(t, 150.77, 151.56),
        });
      } else {
        const lift = S(t, 154.29, 155.57);
        const kid = play(0, 0, 0, 0, 0, t < 154 ? "confused" : "happy", {
          l: 22 + 101 * lift,
          r: 24,
          nod: -15 + 14 * lift,
        });
        pose(sapu, ...kid.hand("L").toArray());
        for (const j of sides)
          play(j < 0 ? 1 : 2, j * 1.92, 0, -1.34, -0.34 * j, "laugh", {
            l: 51 + 18 * sin(t * 6 + j),
            r: 24,
          });
        pose(tank, 4.8, 0, -2.71);
      }
    },
  };
}
