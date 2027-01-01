import * as T from "three";
import { createOutdoor } from "../../src/blocky/outdoor.tsx";
import { createCityLife } from "../../src/blocky/cityLife.ts";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import { createHero, createNpc } from "../../src/blocky/wardrobe.ts";
import { face, STAND } from "../../src/blocky/kit.ts";
import { cameraAt, W } from "./cast.ts";
import {
  tools,
  group,
  sin,
  pi,
  ease,
  ink,
  gold,
  red,
  cream,
  blue,
} from "./art.ts";
import { clockTower, railway } from "./rail.ts";
import { cap, meal, blower, dancer, controls, vehicle, ramp } from "./props.ts";
import { district } from "./district.ts";
import { audience } from "./crowd.ts";

export function build(gl: T.WebGLRenderer) {
  const root = new T.Group(),
    k = tools(),
    day = createOutdoor(gl, [0, 2, 0]),
    look = createSoft3D(),
    town = group(root);
  root.add(day.rig);
  const life = createCityLife(k.city, {
    area: [-107, 107, -122, 120],
    clear: [[-24, 24, -90, 90]],
    seed: 71,
    people: 39,
  });
  town.add(life.root);
  const d = district(town, k),
    rail = railway(root, k),
    crowd = audience(root, k),
    tower = group(town);
  clockTower(tower, k);
  const snack = meal(d.food, k),
    truck = vehicle(d.shop, k, true),
    van = vehicle(town, k, false);
  const sock = dancer(d.shop, k),
    cabSock = dancer(rail.engine, k),
    fan = blower(d.shop, k),
    spare = blower(d.shop, k);
  const consoleParts = controls(rail.engine, k);
  const sleeve = group(d.shop);
  k.tube(sleeve, "#57ae28", 0, 0, -0.41, 0.53, 0.89, "z", 0.69);
  k.tube(sleeve, "#124b36", 0, 0, 0.042, 0.61, 0.029, "z");
  k.ring(sleeve, "#adf043", 0, 0, 0.092, 0.626, 0.071);
  for (let i = 0; i < 7; i++)
    k.egg(
      sleeve,
      i % 2 ? "#58c634" : "#7bdf28",
      0.07 * sin(3 * i),
      -0.12,
      -0.73 - i * 0.09,
      0.55,
      0.27,
      0.21,
    );
  const helmet = cap(rail.engine, k);
  const actors = {
    boy: createHero(look),
    man: createNpc(look, { hair: 23, outfit: "B07", skin: "#c68960" }),
    elder: createNpc(look, { hair: 35, outfit: "B24", skin: "#d5a376" }),
    guard: createNpc(look, { hair: 9, outfit: "B10", skin: "#b77a53" }),
    girl: createNpc(look, { hair: 22, outfit: "B22" }),
    child: createNpc(look, { hair: 25, outfit: "B29" }),
    teen: createNpc(look, { hair: 32, outfit: "B26", skin: "#c88969" }),
    man2: createNpc(look, { hair: 37, outfit: "B24", skin: "#d5a376" }),
  };
  const all = Object.values(actors);
  for (let a of all) root.add(a.root);
  const hat = cap(actors.boy.wardrobeAnchors().head, k),
    oldHat = cap(actors.elder.wardrobeAnchors().head, k);
  cap(actors.man2.wardrobeAnchors().head, k);
  for (const [a, c] of [
    [actors.elder, cream],
    [actors.man, ink],
  ] as const) {
    const h = a.wardrobeAnchors().head;
    for (let s of [-1, 1]) {
      k.egg(h, c, s * 0.131, 0.463, 0.712, 0.177, 0.068, 0.048).rotation.z =
        -s * 0.18;
      if (a === actors.elder)
        k.ring(h, ink, s * 0.218, 0.816, 0.718, 0.191, 0.022);
    }
  }
  const phones = [actors.boy, actors.man].map((a) => {
    let p = group(a.handAnchor("R"), 0.149, -0.47, 0.23);
    p.rotation.x = 2.48;
    p.rotation.y = -0.65;
    k.box(p, ink, 0, 0, 0, 0.46, 0.81, 0.16, 0.062);
    k.box(p, blue, 0, 0, 0.086, 0.385, 0.71, 0.023, 0.029);
    k.tube(p, gold, 0, -0.24, 0.109, 0.062, 0.02, "z");
    return p;
  });
  const chicken = group(actors.elder.handAnchor("L"), -0.34, -0.18, 0.13);
  k.tube(chicken, cream, 0, 0, 0, 0.082, 1.13, "x");
  k.egg(chicken, "#c35c0f", -0.48, 0, 0, 0.33, 0.24, 0.239);
  const exchange = group(root);
  const trails = Array.from({ length: 3 }, (_, i) => {
    const lane = group(exchange);
    const color = i === 1 ? "#64faff" : "#ffb737";
    k.ring(lane, k.lamp(color, 1.44), 0, 0, 0, 1, 0.022);
    const tip = k.egg(lane, k.lamp(color, 3.8), 1, 0, 0, 0.054);
    tip.position.set(1, 0, 0);
    tip.castShadow = false;
    lane.add(tip);
    return lane;
  });
  const puff = group(root),
    confetti = Array.from({ length: 39 }, (_, i) =>
      k.box(
        puff,
        [red, cream, gold, "#32c6ac"][i % 4],
        0,
        0,
        0,
        0.066,
        0.14,
        0.018,
      ),
    );
  const wake = group(root),
    ribbons = Array.from({ length: 28 }, (_, i) =>
      k.box(
        wake,
        new T.MeshBasicMaterial({
          color: i % 2 ? "#caedff" : "#fffbe7",
          transparent: true,
          opacity: 0.63,
        }),
        0,
        0,
        0,
        0.03,
        0.035,
        1.5 + (i % 6) * 0.55,
      ),
    );
  const fog = new T.FogExp2(day.haze, 0.006),
    chairs = group(crowd.stadium);
  for (let i = -1; i <= 1; i++) {
    k.box(chairs, red, i * 2, 0.83, 1.09, 1.73, 0.22, 1.36, 0.11);
    k.box(chairs, red, i * 2, 1.71, 0.39, 1.73, 1.72, 0.28, 0.07);
    k.box(chairs, ink, i * 2, 0.41, 1.1, 0.29, 0.81, 0.43);
  }
  function update(t: number, camera: T.PerspectiveCamera, scene: T.Scene) {
    const { set, id, aim, eye, fov, d: distance, u } = cameraAt(t);
    camera.position.set(...eye);
    camera.lookAt(...aim);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const r = (i: number, l = 0.4) => ramp(t, i, l),
      between = (i: number, j: number) => t >= W[i] && t < W[j];
    const space = set === "space" || set === "salute",
      cab = set === "cab",
      train = set === "rail",
      tunnel = set === "tunnel",
      store = set === "tyre" || set === "race",
      last = set === "final",
      flash = set === "swap",
      eating = set === "stall",
      bum = set === "traffic",
      stage = set === "stadium",
      warehouse = set === "warehouse",
      photos = set === "photos";
    const print = set === "plate" || set === "schedule" || photos;
    scene.environment = day.env;
    scene.environmentIntensity = space ? 0.52 : 1;
    scene.fog = space || print ? null : fog;
    day.update(camera, t);
    day.rig.children[0].visible = !space;
    look.fill.value = space ? 0.26 : cab || train ? 0.16 : 0.01;
    town.visible = !space;
    d.ground.visible = life.root.visible = !print;
    d.station.visible =
      set === "street" || eating || bum || flash || set === "kids";
    d.inset.visible = print && !photos;
    d.plate.visible = set === "plate";
    d.board.visible = set === "schedule";
    d.book.visible = photos;
    d.pages.forEach((p, i) => {
      p.visible = (id === 178 ? 0 : id === 181 ? 1 : id === 188 ? 2 : 3) === i;
      p.rotation.y = -1.32 * (1 - ease((t - W[id] + 0.12) / 0.37));
    });
    const moving = train || cab;
    d.ground.position.z = moving ? 10 - 23 * u : 0;
    if (!space && !print) life.update(74 + t);
    tower.visible = store || eating || set === "street" || flash;
    d.food.visible = eating;
    d.shop.visible = store;
    d.signal.visible = set === "street";
    d.beacon.scale.y = 1 + 0.16 * sin(15 * t);
    d.tunnel.visible = tunnel;
    d.warehouse.visible = warehouse;
    if (warehouse) d.curl((t - W[229]) * 0.85);
    crowd.stadium.visible = stage;
    crowd.space.visible = space;
    crowd.aliens.visible = set === "salute";
    crowd.animate(t, r(341, 0.38), r(166, 0.26));
    rail.engine.visible =
      moving ||
      tunnel ||
      warehouse ||
      last ||
      set === "race" ||
      eating ||
      flash;
    rail.track.visible = rail.engine.visible || store;
    const xx = warehouse
      ? -6.88
      : last
        ? 0
        : store
          ? -6.59
          : eating || flash
            ? -6
            : 0;
    let z = 0;
    if (eating || flash) z = -14 + (t - W[88]) * 3.23;
    if (tunnel) z = id === 152 ? -30 : -8 + 12 * (t - W[313]);
    if (warehouse) z = -8 + 4.36 * (t - W[224]);
    if (store)
      z =
        id === 241
          ? -29 + 7 * u
          : t < W[272]
            ? -14 + 8 * r(265, 2.3)
            : -6 + 8 * r(272, 4.59) + 4 * r(283, 2);
    if (last) z = (t - W[318]) * 5.45 + 77;
    rail.engine.position.set(xx, 0, z);
    rail.engine.rotation.y = last ? pi / 2 : 0;
    if (last) rail.engine.position.set(z, 0, -5.7);
    rail.track.position.set(xx, 0, last ? -5.7 : 0);
    rail.track.rotation.y = last ? pi / 2 : 0;
    rail.line.position.z = moving ? (t * 14) % 1.18 : 0;
    rail.nose.visible = !cab;
    helmet.visible = id === 290 || id === 283;
    helmet.scale.setScalar(0.56);
    helmet.position.set(0, 5.01, 0.58);
    cabSock.base.visible = helmet.visible;
    cabSock.base.position.set(0, 2.54, 0.51);
    if (helmet.visible) cabSock.wave(t, 0.53);
    const { handles, slide } = consoleParts;
    slide.position.z = 2.09 + 1.17 * r(170, 0.66) * (1 - r(178));
    const lever = handles[0];
    lever.position.set(-0.73, 3.09, 0.95);
    lever.scale.y = 1;
    lever.visible = t < W[122] || t >= W[283];
    lever.rotation.x = -0.21 + r(118, 0.49) * 0.38;
    handles[1].rotation.x = -0.32 + r(263, 0.36) * 0.91;
    handles[1].scale.y = 1;
    const close = id === 58 || id === 63,
      carry = id >= 247 && id <= 269 && id !== 259 && id !== 260 && id !== 262,
      giant = id >= 272 && id < 283;
    const drive = -6.28 + 12.63 * ease((t - W[58] + 0.32) / 1.87);
    truck.a.visible = close;
    truck.a.position.set(drive, 0, -1.21);
    truck.a.rotation.y = pi / 2;
    truck.drive(drive);
    van.a.visible = bum;
    van.a.position.set(-0.05, 0, -6.8 + r(29, 0.97) * 1.31);
    van.drive(van.a.position.z);
    fan.visible = spare.visible = id < 283 && !giant;
    const crush = 1 - 0.81 * r(59, 0.34);
    fan.scale.y = spare.scale.y = crush;
    spare.position.set(-1.84, 0, -0.33);
    fan.position.z = -0.45;
    sock.base.visible = store && !carry && id < 283 && id !== 218;
    sock.base.position.set(0, crush * 0.65, -0.77);
    if (sock.base.visible)
      sock.wave(
        t,
        giant ? 1 + 3.71 * r(273, 1.89) : 1,
        giant ? 1 - r(272, 0.98) : r(65, 0.61),
        giant,
      );
    sleeve.visible = carry;
    sleeve.position.set(0.74, 0.33 + 1.13 * r(251, 0.68), 0.86);
    sleeve.rotation.set(
      -0.74 + 0.77 * r(254, 0.64),
      -0.23 * r(254, 0.8),
      0.11 * sin(t * 11),
    );
    if (eating) snack(t);
    for (let a of all) a.root.visible = false;
    const pose = (
      a: typeof actors.boy,
      x: number,
      y: number,
      z: number,
      yaw: number,
      expression: string,
      opts: Record<string, number> = {},
      scale = 0.6,
    ) => {
      a.root.visible = true;
      a.root.scale.setScalar(scale);
      a.root.position.set(x, y, z);
      a.root.rotation.set(0, yaw, 0, "YXZ");
      a.setPose({
        ...STAND,
        headYaw: 4 * sin(2.13 * t + x),
        headPitch: 2 * sin(3.4 * t + x),
        torsoPitch: 1.12 * sin(t * 3 + x),
        ...opts,
      });
      face(a, expression);
    };
    const { boy, elder, man, girl, child, teen, guard, man2 } = actors;
    const sit = {
      "L.hipPitch": 86,
      "R.hipPitch": 86,
      "L.knee": 90,
      "R.knee": 90,
    };
    const talk = (i: number, j: number) => between(i, j) && sin(28 * t) > -0.26;
    const waving = (u: number) => ({
      "L.shoulderRoll": 13 + u * (121 + 21 * sin(t * 11)),
      "L.shoulderPitch": 19 * u,
      "L.elbow": 18 * u,
    });
    const call = {
      "R.shoulderPitch": 24,
      "R.elbow": 143,
      "R.shoulderRoll": 4,
      headRoll: 5,
    };
    phones[0].visible = between(207, 220);
    phones[1].visible = id === 214 || id === 247;
    chicken.visible = id === 114;
    hat.visible =
      cab ||
      train ||
      space ||
      warehouse ||
      tunnel ||
      (set === "race" && id !== 283);
    oldHat.visible = train || flash || (eating && t < W[104]);
    if (
      (train ||
        cab ||
        tunnel ||
        warehouse ||
        set === "race" ||
        flash ||
        eating) &&
      id !== 290 &&
      id !== 283
    ) {
      const old = id === 71 || id === 0 || eating || flash,
        brake = id === 117 || id === 120,
        phone = id === 205 || id === 210;
      const mood = old
        ? "smile"
        : id === 210
          ? talk(210, 214)
            ? "shock"
            : "confused"
          : id === 262
            ? "angry"
            : id === 236
              ? "smile"
              : [13, 75, 98, 120, 140, 200].includes(id)
                ? "shock"
                : id === 149
                  ? "grimace"
                  : "confused";
      const action: Record<string, number> = brake
        ? {
            "R.shoulderPitch": 57 + 23 * r(121, 0.2),
            "R.elbow": 21 + 38 * r(121, 0.28),
          }
        : phone
          ? call
          : id === 169 || id === 174
            ? {
                "R.shoulderPitch": 45 + 13 * sin(10 * t),
                "L.shoulderPitch": 41 + 16 * sin(9 * t),
                torsoPitch: 8,
                headPitch: 12,
              }
            : id === 262
              ? {
                  "L.shoulderPitch": 58 + 18 * r(263, 0.3),
                  "L.elbow": 17,
                  torsoPitch: 10 * r(263),
                }
              : {
                  "L.shoulderPitch": 55 + 5 * sin(3 * t),
                  "R.shoulderPitch": 55 + 6 * sin(5 * t),
                  "R.elbow": 17 + 4 * sin(t * 4),
                  "L.elbow": 17,
                  headYaw:
                    id === 129
                      ? 30 * r(130)
                      : id === 149
                        ? 32 * sin(t * 4)
                        : 7 * sin(3 * t),
                  headPitch:
                    id === 233 ? 11 - 14 * r(234) : id === 140 ? -13 : 1,
                };
      const a = old ? elder : boy;
      pose(a, xx, 1.62 + 0.018 * sin(t * 22), z - 0.054, 0, mood, action);
      if (id === 262) {
        const throttle = handles[1],
          offset = a
            .handAnchor("L")
            .getWorldPosition(new T.Vector3())
            .sub(throttle.position);
        throttle.scale.y = offset.length() / 0.63;
        throttle.quaternion.setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          offset.normalize(),
        );
      }
      if (brake) {
        const hand = a.handAnchor("R").getWorldPosition(new T.Vector3());
        const origin = new T.Vector3(-0.73, 3.09, 0.95);
        lever.position
          .copy(origin)
          .lerp(hand.clone().add(new T.Vector3(0, -0.62, 0)), r(121, 0.17));
        const axis = hand.sub(lever.position);
        lever.scale.y = axis.length() / 0.63;
        lever.quaternion.setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          axis.normalize(),
        );
      }
    } else lever.position.set(-0.73, 3.09, 0.95);
    if (set === "street" || set === "kids" || stage) {
      [girl, guard, child].forEach((a, i) => {
        const picnic = set === "kids",
          u = r(38, 0.39),
          s = i === 0 ? -1 : 1,
          sitDown = r(166, 0.32);
        const opt: Record<string, number> = picnic
          ? {
              "L.hipPitch": s > 0 ? u * (98 + 19 * sin(t * 12 + i)) : 0,
              "R.hipPitch": s < 0 ? u * (107 + 18 * sin(t * 12)) : 0,
              torsoPitch: -11 * u,
              "R.shoulderRoll": 18,
              "L.shoulderRoll": 16,
            }
          : stage
            ? {
                "L.hipPitch": 83 * sitDown,
                "R.hipPitch": 83 * sitDown,
                "L.knee": 85 * sitDown,
                "R.knee": 85 * sitDown,
                torsoPitch: 13 * sin(pi * sitDown),
              }
            : {
                "L.shoulderRoll": 33 - 47 * r(23, 0.42),
                "R.shoulderRoll": 26 - 40 * r(23, 0.48),
                "L.elbow": 44 * r(23),
                "R.elbow": 44 * r(23),
                headPitch: 17 * r(23),
              };
        pose(
          a,
          (i - 1) * 1.99,
          stage ? -0.35 * sitDown : 0,
          stage ? 1.22 : i === 1 ? 0 : -0.31,
          -0.15 * (i - 1),
          picnic ? "laugh" : stage ? "grimace" : "shock",
          opt,
          picnic ? 0.514 : 0.588,
        );
      });
    }
    if (bum) {
      pose(guard, 0.41 * sin(8 * t), 0, 0, pi + 0.24 * sin(8 * t), "confused", {
        torsoPitch: 22,
        headYaw: 44,
        "L.elbow": 43,
        "R.elbow": 46,
      });
      guard.root.rotation.z = 0.16 * sin(t * 8);
    }
    if (flash) pose(teen, 0, 0, 0, 0.13, "happy", waving(r(70)));
    if (eating) {
      const grand = t >= W[104],
        wave = r(96, 0.36),
        food = r(115, 0.41);
      pose(
        grand ? elder : boy,
        0,
        -0.315,
        0.018,
        0,
        grand
          ? talk(111, 114)
            ? "laugh"
            : food > 0.4
              ? "happy"
              : "smile"
          : id === 94
            ? "angry"
            : id === 88
              ? "confused"
              : "happy",
        {
          ...sit,
          headPitch: grand ? 7 + 11 * food : 16,
          headYaw: grand ? -23 + 21 * food : 0,
          "R.shoulderPitch": 58,
          "R.elbow": 18,
          ...(grand
            ? {
                "L.shoulderPitch": 44 + food * 3,
                "L.elbow": 25 + food * 57,
                "L.shoulderRoll": -56 * food,
              }
            : id === 94
              ? waving(wave)
              : { "L.shoulderPitch": 47, "L.elbow": 23 }),
        },
      );
    }
    if (eating && id === 114) {
      const hand = elder.handAnchor("L");
      hand.updateWorldMatrix(true, false);
      chicken.quaternion.copy(
        hand.getWorldQuaternion(new T.Quaternion()).invert(),
      );
      chicken.position.copy(
        new T.Vector3(-0.26, -0.02, 0.04).applyQuaternion(chicken.quaternion),
      );
    }
    if (photos && id === 181) pose(man2, 0, 1.36, 0.29, 0, "smile", {}, 0.392);
    if (store && !close && id !== 218 && id < 283) {
      pose(
        man,
        giant
          ? 1.76 + 2.48 * r(273, 1.08)
          : carry
            ? 1.57
            : id === 55
              ? 2.83
              : 1.76,
        0,
        0.013,
        -0.24,
        id === 214
          ? talk(217, 218)
            ? "shock"
            : "sad"
          : id === 41
            ? "confused"
            : "grimace",
        phones[1].visible
          ? call
          : carry
            ? {
                "R.shoulderPitch": 32 + 19 * r(251, 0.73),
                "R.elbow": 22,
                "L.shoulderPitch": 46,
                "L.shoulderRoll": -25,
                headPitch: 18,
                torsoPitch: 10 - 5 * r(251, 0.7),
              }
            : {
                headPitch: giant ? -34 : r(55) * 19,
                headYaw: giant ? -30 : -7,
                "R.shoulderRoll": 28,
                "L.shoulderRoll": 27,
                "R.elbow": 50,
                "L.elbow": 53,
              },
      );
    }
    if (id === 283 || last) {
      const jump = r(308, 0.61),
        ho = sin(pi * jump);
      pose(
        boy,
        0,
        id === 283 ? 0.43 * (1 - r(285, 0.38)) : 0,
        0,
        0.17,
        id === 298
          ? talk(302, 305)
            ? "laugh"
            : "happy"
          : last
            ? "shock"
            : "confused",
        {
          ...waving(r(302, 0.61)),
          "L.shoulderRoll":
            id >= 305
              ? 152 + 5 * sin(7 * t)
              : 13 + r(302, 0.61) * (121 + 19 * sin(11 * t)),
          headYaw: id === 325 ? -33 * r(328, 0.47) : 6,
        },
      );
      pose(
        man,
        3.15 - jump * 0.13 - 0.49 * ho,
        1.05 * ho,
        -0.21,
        -1.24,
        jump > 0.3 ? "grimace" : "smile",
        {
          "R.shoulderPitch": 24 + 63 * ho + 25 * jump,
          "L.shoulderPitch": 24 + 56 * ho + 16 * jump,
          "R.knee": 56 * ho,
          "L.knee": 44 * ho,
          torsoPitch: 5 * jump,
        },
      );
    }
    if (set === "space")
      pose(boy, 0, 0, 0, 0.03, "sad", {
        headPitch: 12 - 22 * r(334),
        headYaw: 12 * sin(2 * t),
      });
    look.update(camera);
    const event = [75, 98, 230, 273, 281, 285, 331].find(
      (n) => t >= W[n] && t < W[n] + 0.64,
    );
    exchange.visible = event !== undefined;
    if (event) {
      const h = (t - W[event]) / 0.64;
      exchange.position.set(...aim);
      exchange.quaternion.copy(camera.quaternion);
      exchange.translateZ(-Math.max(1.31, distance * 0.18));
      trails.forEach((a, i) => {
        a.position.y = distance * ((h - 0.5) * 0.74 + i * 0.055);
        a.rotation.set(
          1.27 + 0.13 * sin(t * 8),
          0.21 * sin(4 * h + i),
          9 * h + 2.1 * i,
        );
        a.scale.setScalar(
          distance * (0.115 + 0.24 * h + 0.026 * i) * Math.min(1, (1 - h) * 7),
        );
      });
    }
    const j = [15, 59, 75, 98, 121, 166, 230, 273, 281, 285, 308].find(
      (i) => t >= W[i] && t < W[i] + 0.58,
    );
    puff.visible = !!j;
    if (j) {
      let h = (t - W[j]) / 0.58;
      puff.position.set(...aim);
      confetti.forEach((a, i) => {
        let q = 2.4 * i,
          sz = distance * (0.11 + 0.32 * h);
        a.position.set(
          sin(q) * sz,
          Math.cos(q) * sz + h * (1 - h) - 0.33 * h,
          Math.sin(i) * 0.58,
        );
        a.rotation.set(i + h * 8, i, 5 * h + i);
        a.scale.setScalar((1 - h) * Math.max(0.6, distance / 7));
      });
    }
    wake.visible = between(224, 233) || between(263, 281);
    if (wake.visible)
      ribbons.forEach((a, i) => {
        let q = i * 2.4,
          h = (t * 1.62 + i * 0.176) % 1,
          rad = 1.28 + sin(i * 7) * 0.44;
        a.position.set(
          (warehouse ? -6 : store ? -6.59 * (1 - h) : 0) + Math.sin(q) * rad,
          1.78 + Math.cos(q) * rad,
          h * 12 - 11,
        );
        a.rotation.y = store ? 0.49 : 0;
        a.rotation.z = t + i;
      });
    return { distance, aim, eye, id };
  }
  return {
    root,
    update,
    hidden: [...life.soft, ...trails],
    dispose() {
      day.dispose();
      life.dispose();
      k.city.dispose();
      look.dispose();
      root.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          if (o.material instanceof T.Material) o.material.dispose();
        }
      });
    },
  };
}
