import { beast, avenue, river } from "./nightmare.ts";
import * as T from "three";
import {
  group,
  pose,
  box,
  ball,
  sign,
  shape,
  pi,
  sin,
  cl,
  navy,
  white,
  mint,
  yellow,
  orange,
  sides,
  cream,
  wood,
} from "./props.ts";
import { actors, smooth as S, pulse as P, star } from "./cast.ts";
import {
  bird,
  duck,
  durian,
  clock,
  cart,
  gadget,
  brochure,
  sandal,
  durianBasin,
} from "./details.ts";
import { horizon, square, market, bedroom, van } from "./town.ts";
import { floatingViews, paw, concert, roach } from "./sky.ts";
import { view } from "./camera.ts";
export function world() {
  const root = new T.Group(),
    key = new T.DirectionalLight("#ffe4b3", 2.06),
    fill = new T.HemisphereLight("#fff2ff", "#ffe5df", 1.86);
  key.position.set(5, 10, 6);
  root.add(fill, key);
  const edge = new T.DirectionalLight("#ff92c0", 1.38);
  edge.position.set(-4, 5, -5);
  root.add(edge);
  const { show, reset } = actors(root),
    town = square(root),
    home = bedroom(root),
    bazaar = market(root),
    bg = horizon(root),
    props = group(root);
  const tower = clock(props),
    chick = bird(props),
    fruit = durian(props),
    pillow = duck(props),
    bus = van(props, mint),
    taxi = van(props, orange),
    wagon = cart(props),
    phone = gadget(props),
    book = brochure(props),
    flip = sandal(props);
  const panes = floatingViews(props),
    foot = paw(props),
    stage = concert(props),
    insect = roach(props);
  const basins = Array.from({ length: 5 }, () => durianBasin(props));
  const circle = shape(
    props,
    new T.TorusGeometry(5.11, 0.113, 8, 64),
    new T.MeshBasicMaterial({ color: "#ffed77" }),
    0,
    0,
    0,
    1,
    1,
    1,
  );
  const floorStar = star(props, 0, 0.05, 0, 3.98),
    flight = group(props);
  for (let j = 0; j < 32; j++)
    ball(
      flight,
      j % 2 ? cream : yellow,
      5.08 * sin(j * 1.4),
      j * 0.41,
      5.08 * Math.cos(j * 1.4),
      0.087,
    );
  const signpost = sign(props, "06.00", 0, 0, 0, 3.22, 1.22, navy, yellow);
  function street(t: number) {
    const x = ((t * 5.28) % 43) - 21.5;
    pose(bus, x, 0, -7.74);
    pose(taxi, 21.5 - ((t * 6.32 + 3) % 43), 0, -10.12);
    for (let i = 10; i < 16; i++) {
      const lane = i % 2,
        q = (t * (lane ? 1.91 : 1.55) + i * 4.71) % 28;
      show(
        t,
        i,
        (lane ? 1 : -1) * (q - 14),
        0,
        lane ? -6.49 : -11.69,
        lane ? 1.48 : -1.46,
        "smile",
        { step: q * 3.46, size: 0.79 },
      );
    }
  }
  function panels(t: number, fuse = 0) {
    for (let j = 0; j < 3; j++) {
      const s = j === 0 ? 0 : j === 1 ? -1 : 1;
      pose(
        panes.tiles[j],
        s * (10 - 6 * fuse),
        11.69 + 0.27 * sin(t * 2 + j) + s * 1.3,
        -6 - 2 * Math.abs(s),
        -s * 0.24,
        s * 0.071,
        0,
        s ? 0.87 * (1 - fuse) : 1 + 0.49 * fuse,
      );
    }
    panes.fish.position.y = sin(t * 4) * 0.39;
    pose(
      foot,
      0,
      9.35 + 0.34 * sin(t * 4),
      -3.98,
      0.38,
      0.09 * sin(t * 5),
      0,
      0.71 * (1 + fuse * 0.42),
    );
  }
  function lie(t: number, i: number, awake = false) {
    // Keep hips fixed over the mattress while the upper body rolls upright.
    const lift = awake ? S(t, 126.79, 127.84) : 0,
      angle = (-(1 - lift) * pi) / 2;
    const hip = 2.24 * 0.6;
    const a = show(
      t,
      i,
      -1.04,
      2.08 - hip * Math.cos(angle),
      0.12 - hip * sin(angle),
      lift * 1.22,
      lift > 0.6
        ? "happy"
        : t > 131.98 && t < 137.95
          ? "smile"
          : t > 30.8 && t < 31.6
            ? "shock"
            : "sleepy",
      {
        size: 1,
        tilt: angle,
        sit: lift * 0.99,
        l: 34 + 59 * lift + 67 * S(t, 114.46, 115.81) * (t < 116.74 ? 1 : 0),
        r: 33 + 60 * lift + 67 * S(t, 114.46, 115.81) * (t < 116.74 ? 1 : 0),
        nod: -2 + 3 * sin(3 * t),
      },
    );
    if (i === 0)
      pose(
        pillow,
        -1.05,
        2.88 + 0.041 * sin(t * 4) - 1.02 * lift,
        0.01 + 0.94 * lift,
        0,
        0,
        angle,
        0.86,
      );
    return a;
  }
  function picture(t: number, happy = false) {
    const hiding = happy
      ? 0
      : S(t, 52.38, 53.43) - S(t, 54.77, 55.66) + S(t, 56.56, 57.37);
    const mom = show(t, 1, -1.04, 0, 4.34, 0.19, happy ? "happy" : "smile", {
      say: t > 51.04 && t < 52.1,
      r: 83,
      er: 12,
      l: happy ? 57 : 31,
      look: 9 + 19 * hiding,
    });
    const h = mom.hand("R");
    pose(phone, h.x, h.y + 0.38, h.z, -0.46, 0, -0.15, 0.83);
    const arm = 24 + 92 * hiding;
    const kid = show(
      t,
      0,
      0.98,
      0,
      4.38,
      -0.18,
      happy || t > 55 ? "mimpiOmpong" : t < 51 ? "happy" : "shock",
      { l: arm, r: arm, el: 13, er: 13, spread: -6, nod: 7 * hiding, look: -9 },
    );
    const c = kid.hand("L").lerp(kid.hand("R"), 0.5);
    pose(pillow, ...c.toArray(), -0.18, 0, 0, happy ? 0.71 : 0.89);
  }
  const monster = beast(props),
    block = avenue(props),
    riverSet = river(props);
  const ripples = Array.from({ length: 25 }, () =>
    box(props, white, 0, 0, 0, 0.26, 0.08, 0.55),
  );
  const timer = ["05.59.57", "05.59.58", "05.59.59"].map((s) =>
    sign(props, s, 0, 0, 0, 2.07, 0.74, navy, yellow),
  );
  const stool = group(props);
  box(stool, wood, 0, 0.65, 0, 1.41, 1.3, 1.11);
  function dream(t: number) {
    const f = S(t, 115.4, 117.21);
    pose(monster.body, 0, 6.27, -4.06, 0, 0, 0, 1.12);
    monster.act(t, f, 0.19, false);
    pose(panes.tiles[0], 0, 12.2, -7, 0, 0, 0, 1.87);
    pose(circle, 0, 12.11, -3.14, 0, 0, 0, 1.28);
  }

  return {
    root,
    update(time: number, camera: T.Camera) {
      const t = time >= 140.04 ? 0 : time;
      reset();
      props.children.forEach((o) => (o.visible = false));
      const indoors =
        (t >= 24.34 && t < 26.78) ||
        (t >= 28.58 && t < 31.6) ||
        (t >= 57.92 && t < 60.6) ||
        (t >= 77.02 && t < 80.12) ||
        (t >= 105.76 && t < 116.74) ||
        (t >= 126.7 && t < 129.24) ||
        t >= 131.98;
      home.visible = indoors;
      bg.visible = !indoors;
      town.visible = !indoors && !(t >= 64.98 && t < 98.22);
      bazaar.visible = t >= 8.94 && t < 16.48;
      key.intensity = indoors ? 1.41 : 2.06;
      const play = show.bind(null, t),
        cam = view(t);
      camera.position.set(cam.eyeX, cam.eyeY, cam.eyeZ);
      camera.lookAt(cam.x, cam.y, cam.z);
      if (town.visible) street(t);
      if (t < 8.94) {
        panels(t);
        pose(tower, -6.4, 0, -3.34);
        const panic = S(t, 3.92, 5.05),
          dist = 9.65 * S(t, 4.13, 6.88);
        if (t < 6.31)
          for (let i = 0; i < 3; i++)
            play(
              i + 6,
              (i - 1) * 2.15,
              0,
              dist + 0.41 * (i % 2),
              0,
              panic ? "shock" : "happy",
              {
                nod: -33 + 30 * panic,
                step: dist > 0 && dist < 9.65 ? dist * 3.22 : undefined,
                r: 31 + 64 * panic,
                l: 41 + 65 * panic,
              },
            );
        if (t >= 6.31) {
          play(0, 0, 0, -0.52, 0.17, "confused", {
            nod: 23,
            l: 27,
            r: 42,
            look: 21 * sin(4 * t),
          });
          pose(
            flip,
            0.62,
            0,
            0.86 + 3 * S(t, 7.62, 8.96),
            0.84 + t * 0.3,
            0,
            0,
            0.61,
          );
        }
      } else if (t < 16.48) {
        panels(t);
        pose(tower, -4.47, 0, -4.03);
        play(6, -5.96, 0, -1.09, 0.29, "happy", {
          l: 32 + 27 * sin(t * 4),
          r: 41,
        });
        const d = S(t, 9.12, 14.01) * 8.14;
        for (let i = 0; i < 3; i++) {
          play(
            16 + i,
            [-6.45, 6.34, 5.41][i],
            0,
            [4.86, -4.4, 5.69][i],
            i ? 1.18 : -1.18,
            "smile",
            { r: 45, l: 53 + 28 * sin(t * 3 + i) },
          );
        }
        const courier = play(7, 4.01 - d, 0, 0.94, -1.49, "smile", {
          step: d < 8.12 ? d * 3.35 : undefined,
          l: 39,
          r: 39,
          look: 15,
        });
        pose(
          basins[0],
          ...courier.hand("L").lerp(courier.hand("R"), 0.5).toArray(),
          0,
          0,
          0,
          0.89,
        );
        for (const j of sides) {
          play(j < 0 ? 1 : 2, 1.92 + j * 0.92, 0.04, 1.8, -0.35 * j, "happy", {
            nod: -27,
            look: 19 * sin(t * 3),
            l: 38 + 53 * S(t, 14.1, 15.34),
          });
          play(j < 0 ? 5 : 9, j * 3.47, 0, -2.31, -0.65 * j, "smile", {
            l: 42,
            r: 17 + 40 * sin(t * 4),
          });
        }
        play(3, 1.08, 0.06, 3.34, -0.68, "laugh", {
          l: 126,
          r: 101,
          nod: -31,
          hop: 0.27 * P(t, 15.63, 0.47),
        });
      } else if (t < 24.34) {
        const d = 2.55 * (t - 16.48),
          x = d - 9.01,
          ride = S(t, 20.22, 21.13),
          gap = 3.32 + 0.31 * ride;
        camera.position.x += x;
        play(4, x + 1.41, 0, 0.2, 1.19, t < 18 ? "confused" : "shock", {
          step: d * 2.91,
          look: 33 * sin(t * 3),
          nod: -4,
          el: 35,
          er: 37,
        });
        pose(chick.g, x + 1.41 - gap, 0, 0.17, 1.12);
        chick.bike.visible = t >= 20.2;
        chick.bike.scale.setScalar(Math.max(0.001, ride));
        chick.hen.position.y =
          ride * 1.83 + 0.13 * Math.abs(sin(12 * t)) * (1 - ride);
        chick.helmet.visible = ride > 0.35;
        chick.legs.forEach(
          (a, i) => (a.rotation.x = sin(t * 17 + i * pi) * 0.64 * (1 - ride)),
        );
      } else if (t < 34.12) {
        if (indoors) {
          lie(t, 2);
          const d = 2.94 * S(t, 28.58, 29.95);
          play(3, 3.91 - d, 0, -1.27, -1.34, t < 30.9 ? "smile" : "laugh", {
            nod: 1,
            look: 2,
            step: d > 0 && d < 2.56 ? d * 4 : undefined,
            l: 62,
            r: 42,
            el: 61,
            say: t >= 30 && t < 31.13,
          });
        } else {
          pose(stage.g, 0, 0, 0);
          const run = S(t, 32.12, 33.95),
            x = run * 5.83;
          const dad = play(
            2,
            x,
            0.12,
            0.48,
            0.18 + run * 1.43,
            t < 31 ? "laugh" : "shock",
            {
              step: run ? x * 3 : undefined,
              l: 91 + 32 * sin(t * 5),
              r: 57,
              er: 76,
              hop: 0.24 * Math.abs(sin(t * 4)),
              nod: t < 31 ? -12 : 21,
            },
          );
          pose(stage.mic, ...dad.hand("R").toArray(), 0, -0.44, 0);
          for (let i = 0; i < 2; i++)
            play(
              i + 6,
              (i ? 1 : -1) * (2.88 + x),
              0.11,
              2.52,
              pi + (i ? -1 : 1) * (0.5 + 1.07 * run),
              run ? "shock" : "happy",
              {
                step: run ? x * 3.34 : undefined,
                l: 112 + 29 * sin(7 * t + i),
                r: 118,
              },
            );
          if (t > 31)
            pose(insect, 1.18 - 2.4 * S(t, 31.64, 32.77), 0.22, 1.42, -1.52);
        }
      } else if (t < 57.92) {
        pose(tower, -4.47, 0, -4.03);
        if (t < 44) {
          pose(floorStar, 0, 0.06, 0, 0, 0, -pi / 2);
          pose(signpost, -4.47, 5.82, -2.11);
          pose(circle, 0, 14.14, -2.63);
          pose(flight, 0, 0, 0, 0, -0.02, 0, 1);
        }
        const fall = S(t, 42.19, 43.41);
        if (t > 41.21)
          pose(
            fruit,
            0,
            14.14 - 11.17 * fall,
            -2.63 + 2.63 * fall,
            0.37 * t,
            0.21 * sin(t * 5),
            0,
            1.39,
          );
        if (t >= 44.27 && t < 49.28) {
          const step = 2.37 * S(t, 44.38, 48.55);
          for (let i = 0; i < 5; i++) {
            const a = play(
              i + 6,
              i * 2.26 - 5.55 - step,
              0,
              4.11,
              -1.16,
              "happy",
              { step: step * 3.14, l: 46, r: 46, spread: 2 },
            );
            pose(
              basins[i],
              ...a.hand("L").lerp(a.hand("R"), 0.5).toArray(),
              0,
              0,
              0,
              0.91,
            );
          }
          pose(wagon, 7.86 - step, 0, 4.43, pi);
          play(5, 11.42 - step, 0, 4.43, -1.51, "laugh", {
            step: step * 2.76,
            l: 52,
            r: 52,
          });
        } else if (t >= 49.28) picture(t);
      } else if (t < 60.6) lie(t, 0);
      else if (t < 64.98) {
        pose(tower, -6.4, 0, -3.34);
        panels(t, S(t, 62.48, 64.59));
        for (let i = 0; i < 6; i++)
          play(
            4 + i,
            (i - 2.5) * 2.33,
            0,
            1 + 0.47 * sin(i),
            0.16 * (i - 2),
            "shock",
            { nod: -28, r: 38 + 41 * sin(t * 2 + i) },
          );
      } else if (t < 71.28) {
        const crash = S(t, 67.62, 68.61);
        pose(block.g, 0, 0, 0);
        block.row.forEach((m, i) => {
          const h = S(
            t,
            68.39 + 0.16 * Math.abs(i - 1),
            68.69 + 0.21 * Math.abs(i - 1),
          );
          m.scale.set(0.44, 0.46 - 0.453 * h, 0.44);
          m.rotation.z = (i - 1) * 0.46 * h;
        });
        pose(foot, 0, 4.79 - 4.76 * crash, 0, 0.09, 0, 0, 1.76);
        block.debris.forEach((a, i) => {
          const f = cl((t - 68.53) / (1.08 + (i % 9) * 0.14)),
            dist = f * (6 + (i % 6));
          pose(
            a,
            dist * sin(i * 11),
            0.31 + (3 + (i % 7) * 0.48) * 4 * f * (1 - f),
            dist * Math.cos(i * 11),
            f * i,
            f * 8,
            f * 4,
            cl(f * 12),
          );
        });
        camera.position.x += 0.27 * sin(59 * t) * P(t, 68.68, 0.51);
      } else if (t < 77.02) {
        pose(riverSet.g, 0, 0, 0);
        const distance = (t - 71.28) * 3.86,
          heroX = -10.12 + distance;
        for (let i = 0; i < 5; i++) {
          const x = heroX - i * 2.42;
          play(
            i + 5,
            x,
            0.022,
            i % 2 ? 0.86 : -0.78,
            1.27,
            i % 2 ? "shock" : "grimace",
            {
              step: distance * 3.49 + i,
              look: -24 + 24 * sin(t * 4 + i),
              el: 51,
              er: 46,
            },
          );
        }
        const u = S(t, 71.41, 74.77);
        pose(
          foot,
          -16.6 + u * 12.81,
          -1.22 + sin(u * pi) * 4.18,
          -7.26,
          0.78,
          0,
          0,
          2.18,
        );
        const shatter = cl((t - 75.51) / 1.29);
        riverSet.pane.visible = t < 75.51;
        riverSet.glass.forEach((a, i) => {
          const f = shatter;
          a.visible = f > 0 && f < 1;
          a.position.set(
            6.61 + ((i % 5) - 2) * (0.69 + f * 0.82),
            Math.max(0.15, 4.46 - Math.floor(i / 5) * 0.7 + 2 * f - 8 * f * f),
            2.66 + 0.4 * sin(i) * f,
          );
          a.rotation.z = i + f * 9;
        });
      } else if (t < 80.12) {
        play(1, 3.36, 0, -2.23, 2.99 - 3.23 * S(t, 77.82, 79.62), "shock", {
          nod: -26,
          l: 41 + 31 * sin(t * 4),
          r: 42,
        });
        lie(t, 0);
      } else if (t < 91.82) {
        pose(riverSet.g, 0, 0, 0);
        riverSet.pane.visible = false;
        riverSet.glass.forEach((m) => (m.visible = false));
        const d = (t - 80.12) * 1.07,
          z = 5.3 + d;
        const sit = S(t, 80.23, 81.82) - S(t, 87.39, 89.18);
        play(0, 11.87, 0, 8.24, -1.05, t > 88.7 ? "mimpiOmpong" : "confused", {
          size: 3.39,
          bend: 51 * sit,
          nod: 22 - 19 * S(t, 87.68, 89.14),
          l: 34 + 54 * S(t, 87.82, 89.62),
          r: 42 + 19 * sin(t * 4),
          say: t > 88.84 && t < 91.47,
        });
        const y = -1.48 + 0.086 * sin(t * 5);
        pose(flip, 0, y, z, 0, 0, 0, 4.07);
        for (let i = 0; i < 6; i++) {
          play(
            5 + i,
            ((i % 3) - 1) * 1.52,
            y + 1.28,
            z - 3.86 + Math.floor(i / 3) * 1.95,
            0.42,
            "shock",
            {
              size: 0.64,
              nod: -18,
              r: 113 + 23 * sin(4 * t + i),
              l: 62 + 24 * sin(t * 6 + i),
            },
          );
        }
        ripples.forEach((m, i) => {
          m.position.set(
            (i % 2 ? 1 : -1) * (3.44 + 0.43 * sin(i)),
            -1.19,
            z + 6 - ((i * 0.868 + 2 * t) % 14),
          );
          m.visible = true;
        });
      } else if (t < 98.22) {
        pose(monster.body, 0, 0, 0);
        monster.act(t, 0, 0.8, t < 94.23);
      } else if (t < 99.81) {
        play(0, 0, 0, 0, 0, t < 99.41 ? "mimpiOmpong" : "shock", {
          r: 27,
          l: 37,
          nod: 7,
        });
      } else if (t < 105.76) {
        dream(t);
        for (let i = 0; i < 6; i++)
          play(
            i + 6,
            (i - 2.5) * 2.41,
            0,
            1 + 0.32 * sin(i),
            -0.14 * (i - 2),
            "shock",
            { nod: -27, r: 53 + 29 * sin(t * 4 + i) },
          );
      } else if (t < 116.74) {
        const run = S(t, 106.78, 108.64);
        pose(timer[t < 108.52 ? 0 : t < 110.46 ? 1 : 2], -4.06, 2.14, -1.14);
        play(
          1,
          3.39 - run * 2.34,
          0,
          -2.64 + run * 1.64,
          -0.9 - run * 0.39,
          t < 110.8 ? "grimace" : "happy",
          {
            step: run > 0 && run < 1 ? run * 11.07 : undefined,
            l: 25 + 43 * run,
            r: 11 + 41 * run,
            nod: 9 + 13 * run,
            say: t > 111.38 && t < 112.82,
          },
        );
        lie(t, 0);
        const f = S(t, 114.41, 115.84);
        pose(
          pillow,
          -1.04,
          2.88 + 0.28 * f,
          -0.03 - 1.43 * f,
          0,
          0,
          -pi / 2,
          0.86,
        );
      } else if (t < 126.7) {
        const fall = S(t, 120.08, 121.85),
          compress = P(t, 121.94, 0.31),
          bounce = P(t, 122.37, 0.48);
        const lift = (at: number, span: number) =>
          Math.max(0, 4 * cl((t - at) / span) * (1 - cl((t - at) / span)));
        const hop = 3.02 * lift(124.36, 1.04) + 1.8 * lift(125.4, 0.89);
        if (t < 118.73) dream(t);
        pose(tower, -10.42, hop, -3, 0, 0.035 * hop);
        const enlarge = S(t, 116.76, 118.79);
        pose(
          pillow,
          0,
          14.69 - 9.21 * fall - 1.19 * compress + bounce * 0.53,
          0.47 - 0.51 * fall,
          0,
          0.03 * sin(t * 4),
          0,
          4.01 + 4.79 * enlarge,
        );
        pillow.scale.y *= 1 - 0.33 * compress + 0.08 * bounce;
        pose(circle, 0, 14.71, -2, 0, 0, 0, 1.28);
        camera.position.y += 0.26 * sin(49 * t) * P(t, 121.92, 0.46);
      } else if (t < 129.24) {
        const hug = S(t, 127.57, 128.42);
        play(1, 1.44 - 1.12 * hug, 0, -0.18, -1.24, "happy", {
          step: hug > 0 && hug < 1 ? 2.81 * hug : undefined,
          l: 28 + 69 * hug,
          r: 41 + 62 * hug,
          spread: 5,
          nod: 14,
        });
        lie(t, 0, true);
      } else if (t < 131.98) {
        picture(t, true);
      } else {
        lie(t, 0);
        pose(stool, 1.71, 0, -0.73);
        const whisper = S(t, 136.84, 139.4);
        const dad = play(
          2,
          1.71,
          -0.04,
          -0.72,
          -0.37 - 0.39 * whisper,
          "smile",
          {
            sit: 1,
            l: 47 - 31 * whisper,
            r: 43 + 37 * whisper,
            look: -14 * whisper,
            nod: 9 + 9 * whisper,
            say: t > 138.74,
          },
        );
        const grip = dad.hand("L").lerp(dad.hand("R"), 0.5);
        pose(book, grip.x, grip.y + 0.21, grip.z, -0.32, 0.12, 0.02);
      }
    },
  };
}
