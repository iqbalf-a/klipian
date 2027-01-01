import * as T from "three";
import { createCity } from "../../src/blocky/city.ts";
import { createOutdoor, createSky } from "../../src/blocky/outdoor.tsx";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import { createHero, createNpc } from "../../src/blocky/wardrobe.ts";
import { person as pedestrian } from "../../src/blocky/kit.ts";
import { stride } from "../../src/blocky/momentum.ts";
import { planted } from "../../src/blocky/acting.ts";
import type { Pose } from "../../src/blocky/types.ts";
import {
  group,
  studio,
  ink,
  red,
  blue,
  paper,
  sun,
  pi,
  sin,
  cos,
} from "./art.ts";
import { lands, globe } from "./lands.ts";
import { interiors } from "./interiors.ts";
import { bicycle, auto, scope, pudding, kidSize, pedalPose } from "./props.ts";
import { effects } from "./effects.ts";
import { shot, W, end, range, sat, ease } from "./cast.ts";

export function build(gl: T.WebGLRenderer) {
  const root = new T.Group(),
    k = studio(),
    city = createCity(),
    look = createSoft3D(),
    day = createOutdoor(gl, [0, 2, 0]),
    night = createSky(gl, "night");
  root.add(day.rig, night.rig);
  const d = lands(root, k, city),
    room = interiors(root, k, city),
    fx = effects(root, k);
  const bike = bicycle(root, k),
    car = auto(root, k),
    van = auto(root, k, true),
    tube = scope(root, k),
    cake = pudding(root, k);
  const earth = globe(root, true),
    moon = globe(root, false);
  fx.hidden.push(earth.rim, moon.rim);
  const { box, cyl, oval, line, label, chrome, brass } = k;
  const a = {
    hero: createHero(look),
    kid: createNpc(look, { hair: 4, outfit: "B25", skin: "#f6bc87" }),
    mom: createNpc(look, { hair: 26, outfit: "B40", skin: "#d69971" }),
    lunar: createNpc(look, { hair: 38, outfit: "B34", skin: "#edb681" }),
    guy: createNpc(look, { hair: 27, outfit: "B37", skin: "#bb7853" }),
    lady: createNpc(look, { hair: 34, outfit: "B30" }),
  };
  const pedestrians = [4, 7, 9, 5, 3].map((id) => {
    const actor = pedestrian(id, "smile");
    look.actor(actor);
    d.town.add(actor.root);
    actor.root.scale.setScalar(0.557);
    return actor;
  });
  const actors = Object.values(a);
  for (const person of actors) root.add(person.root);
  const hat = group(a.guy.wardrobeAnchors().head);
  for (const s of [-1, 1]) {
    k.ring(hat, ink, 0.208 * s, 0.817, 0.66, 0.178, 0.025);
    oval(hat, ink, 0.092 * s, 0.514, 0.676, 0.13, 0.048, 0.038).rotation.z =
      -s * 0.22;
  }
  const envelope = group(root);
  box(envelope, paper, 0, 0, 0, 0.912, 0.589, 0.045, 0.021);
  for (const s of [-1, 1])
    line(
      envelope,
      "#d0a782",
      [0, -0.004, 0.03],
      [0.44 * s, 0.269, 0.03],
      0.015,
    );
  cyl(envelope, red, 0, -0.02, 0.047, 0.082, 0.036, "z");
  const stylus = group(root);
  cyl(stylus, sun, 0, 0, 0, 0.043, 0.684);
  cyl(stylus, ink, 0, -0.399, 0, 0.002, 0.127, "y", 0.042);
  const stick = group(root);
  cyl(stick, brass, 0, 0.5, 0, 0.057, 1);
  oval(stick, chrome, 0, 0, 0, 0.124);
  const trench = group(root);
  for (let i = 0; i < 2; i++)
    box(
      trench,
      i ? "#524e72" : "#e0d9df",
      0,
      0.002 + i * 0.004,
      0,
      1,
      0.018,
      i ? 0.115 : 0.178,
    );
  const trail = Array.from({ length: 27 }, (_, j) =>
    oval(root, j % 2 ? "#ded7ef" : "#bdb2cf", 0, 0, 0, 0.11),
  );
  const pass = group(root);
  box(pass, blue, 0, 0, 0, 1.22, 0.741, 0.043, 0.022);
  label(pass, "FINAL", 0, 0.138, 0.024, 1.12, 0.342, blue, paper);
  label(pass, "BALAP SEPEDA", 0, -0.17, 0.024, 1.11, 0.238, sun, ink);
  const thumb = group(root);
  oval(thumb, "#f6bc87", 0, 0.161, 0, 0.101, 0.214, 0.1);
  const pot = group(root);
  cyl(pot, chrome, 0, 0, 0, 0.545, 0.541);
  for (const s of [-1, 1])
    box(pot, ink, s * 0.576, 0.11, 0, 0.26, 0.094, 0.23, 0.034);
  oval(pot, red, 0, 0.27, 0, 0.56, 0.12, 0.56);
  oval(pot, ink, 0, 0.41, 0, 0.107, 0.09, 0.1);
  const token = group(root);
  label(token, "PANCIKU?", 0, 0, 0, 1.266, 0.393, paper, ink);
  const extras = [
    bike.g,
    car.g,
    van.g,
    tube,
    cake,
    earth.body,
    moon.body,
    stick,
    trench,
    pass,
    stylus,
    thumb,
    pot,
    token,
    envelope,
    ...trail,
  ];
  const hidden = fx.hidden;
  const fog = new T.FogExp2(0xdde8ff, 0.008);
  const foreground = group(root);
  const stars = new T.PointLight("#ffbd76", 9, 8);
  foreground.add(stars);
  stars.position.set(-2, 4.4, 2.68);
  // The sleeve and forearm share a joint in the R15 rig. Aim their combined
  // displacement at the grip without moving the actor's feet or stretching the arm.
  function grasp(actor: typeof a.hero, side: "L" | "R", target: T.Vector3) {
    const { torso, shoulder, elbow } = actor.wardrobeAnchors(),
      pivot = shoulder[side];
    const v = torso.worldToLocal(target.clone()).sub(pivot.position);
    const upper = 0.85,
      lower = 0.987;
    const bend = Math.acos(
      T.MathUtils.clamp(
        (v.lengthSq() - upper ** 2 - lower ** 2) / (2 * upper * lower),
        -0.63,
        1,
      ),
    );
    const pitch =
      Math.atan2(v.z, -v.y) -
      Math.atan2(lower * sin(bend), upper + lower * cos(bend));
    pivot.rotation.set(-pitch, 0, 0);
    elbow[side].rotation.x = -bend;
    const axis = new T.Vector3(
      0,
      -upper - lower * cos(bend),
      lower * sin(bend),
    ).applyQuaternion(pivot.quaternion);
    pivot.quaternion.premultiply(
      new T.Quaternion().setFromUnitVectors(axis.normalize(), v.normalize()),
    );
    actor.root.updateMatrixWorld(true);
  }
  const pane = group(room.study, 2.32, 0, -1.58);
  box(pane, "#5392b5", 0, 0.635, 0, 13, 1.27, 0.29);
  box(pane, paper, 0, 1.31, 0, 4, 0.146, 0.52, 0.021);
  for (const s of [-1, 1])
    box(pane, paper, s * 1.6, 2.92, 0, 0.154, 3.29, 0.17);
  box(pane, paper, 0, 3.94, 0, 3.26, 0.086, 0.12);
  box(pane, paper, 0.94, 2.928, 0, 0.081, 3.21, 0.12);
  const up = new T.Vector3(0, 1, 0);
  function update(t: number, cam: T.PerspectiveCamera, scene: T.Scene) {
    const { set, id, u, aim, delta, d: dist, fov } = shot(t);
    const inSet = (...names: string[]) => names.includes(set);
    const r = (i: number, h: number, lead = 0) => range(t, i, h, lead);
    const tap = (at: number, h: number) =>
      Math.sin(pi * sat((t - at) / h)) ** 2;
    const phase = (i: number, h = 0.44) => tap(W[i] - 0.09, h);
    const lunar = inSet(
      "ride",
      "carMoon",
      "teeth",
      "trace",
      "cross",
      "scratch",
      "write",
      "reverse",
      "parkMoon",
      "boot",
      "letter",
      "lunar",
    );
    const orbit = inSet("space", "shower");
    const kitchen = inSet(
      "ice",
      "warn",
      "soy",
      "burst",
      "sprint",
      "last",
      "talk",
    );
    const study = inSet(
      "rule",
      "pen",
      "pocket",
      "seek",
      "window",
      "number",
      "surprise",
    );
    const roof = inSet("roof", "find");
    const street = !(lunar || orbit || kitchen || study || set === "hide");
    const dark =
      lunar ||
      orbit ||
      set === "hide" ||
      (!kitchen && !study && (id < 18 || id >= 115));
    const lit = dark ? night : day;
    d.moon.visible = lunar;
    d.message.visible = set === "write";
    d.town.visible = street;
    d.garage.visible = inSet("gate", "peek", "key", "bell", "launch", "race");
    d.row.visible = inSet("lot", "bus", "walk", "land");
    d.rooftop.visible = roof;
    d.rooftop.position.y = roof ? 6 : 0;
    d.loot.visible = id >= 176;
    d.plaza.visible = inSet("back", "seat", "union", "count", "drawers");
    room.kitchen.visible = kitchen;
    room.study.visible = study;
    room.cupboard.visible = set === "hide";
    room.sheet.visible = set === "pen";
    room.desk.visible = inSet("rule", "seek", "pen");
    pane.visible = set === "window";
    day.rig.visible = !dark;
    night.rig.visible = dark;
    foreground.visible = dark && !orbit;
    scene.environment = lit.env;
    scene.environmentIntensity = dark ? 0.84 : 0.77;
    fog.color.set(lit.haze);
    fog.density = lunar ? 0.0036 : dark ? 0.009 : 0.008;
    scene.fog = orbit ? null : fog;
    city.lights(dark ? 0.83 : 0);
    if (street) d.life.update(t, { night: dark ? 1 : 0 });
    look.fill.value = dark ? 0.43 : 0.03;
    pedestrians.forEach((person, i) => {
      const moving = i < 3,
        dist = (t - 33) * 2.39;
      person.root.visible =
        inSet(
          "walk",
          "lot",
          "bus",
          "land",
          "union",
          "gafur",
          "pot",
          "send",
          "count",
          "back",
        ) &&
        (!moving || id < 80);
      if (!person.root.visible) return;
      person.root.position.set(
        moving ? -8 + i * 3.02 + dist * 0.557 : 3.61 + 2.16 * (i - 3),
        0.14,
        moving ? -12.706 : -13.76,
      );
      person.root.rotation.y = moving ? pi / 2 : -0.43;
      person.setPose(
        moving
          ? stride(dist + 3 * i, 6, 1.3, 0.31, { headYaw: 19 })
          : planted({
              headPitch: -14 - 12 * sin(t * 2.11 + i),
              "R.shoulderPitch": 32 + 17 * sin(t * 4),
              "R.elbow": 70,
            }),
      );
    });
    for (const person of actors) person.root.visible = false;
    for (const o of extras) {
      o.visible = false;
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(1);
    }
    fx.clear();
    fx.sky.visible = lunar || orbit;
    fx.meteors.visible = set === "shower";
    bike.note.visible = inSet("back", "seat");
    bike.bib.visible = set === "number";
    bike.spin(0);
    bike.bar.position.set(0, 1.7, 1.065);
    bike.stem.position.set(0, 1.69, 0.8875);
    bike.stem.scale.y = 1;
    bike.stem.quaternion.setFromUnitVectors(
      up,
      new T.Vector3(0, 0.02, 0.355).normalize(),
    );
    car.lid.rotation.x = 0;
    const show = (o: T.Object3D, x: number, y: number, z: number, yaw = 0) => {
      o.visible = true;
      o.position.set(x, y, z);
      o.rotation.y = yaw;
      return o;
    };
    const play = (
      who: keyof typeof a,
      x: number,
      z: number,
      yaw: number,
      face: string,
      pose: Pose = {},
      y = 0,
    ) => {
      const actor = a[who],
        size = who === "kid" ? kidSize : who === "hero" ? 0.6 : 0.646;
      show(actor.root, x, y, z, yaw).scale.setScalar(size);
      actor.setExpression(face);
      actor.setPose({
        ...planted({
          headPitch: 1.9 * sin(t * 2.73 + x),
          headYaw: 3 * sin(t * 1.8 + z),
          "L.elbow": 9,
          "R.elbow": 13,
          "L.shoulderRoll": 6,
          "R.shoulderRoll": 6,
          ...pose,
        }),
        ...pose,
      });
      actor.root.updateMatrixWorld(true);
      return actor;
    };
    const palm = (actor: typeof a.hero, s: "L" | "R") =>
      actor.handAnchor(s).localToWorld(new T.Vector3(0, 0.213, 0));
    const pin = (o: T.Object3D, v: T.Vector3) => show(o, v.x, v.y, v.z);
    const speak = (i: number, j: number, face = "smile") =>
      t >= W[i] && t < (W[j] ?? end) && sin(24 * t) > 0.08 ? "shock" : face;
    const warn = phase(id < 100 ? 41 : 338, 0.96);
    if (lunar) {
      show(earth.body, -4, 9.85, -31);
      earth.body.scale.setScalar(6.68);
      earth.orb.rotation.y = 1.32 + t * 0.036;
    }
    if (orbit) {
      show(earth.body, -1.78, -8.3, -2);
      earth.body.scale.setScalar(5.88);
      earth.orb.rotation.y = t * 0.082;
      show(moon.body, 2.16, 7.61, -2.53);
      moon.body.scale.setScalar(3.39);
      moon.orb.rotation.y = t * 0.061;
      fx.rain(t - W[285]);
    }
    if (inSet("ride", "trace", "cross", "scratch", "write")) {
      const drag = set !== "ride",
        writing = set === "write",
        cross = set === "cross",
        q = t * 3.83;
      const turn = r(144, 0.64);
      const travel = cross
        ? 2.33 * sin((t - W[142]) * 1.98 - 0.97)
        : writing
          ? -6.6 + 13 * ease((t - W[156]) / 4.41)
          : (t - W[set === "ride" ? 0 : set === "trace" ? 135 : 148]) *
              (set === "ride" ? 1.82 : 2.5) -
            3;
      const yaw = cross ? pi / 2 - pi * turn : writing || drag ? pi / 2 : 1.14;
      const x = travel * (cross || writing ? 1 : sin(yaw)),
        z = cross ? 0.23 + 1.49 * turn : writing ? 3.61 : travel * cos(yaw);
      const rider = play(
        "kid",
        x,
        z,
        yaw,
        writing ? "happy" : drag ? "grimace" : "smile",
        pedalPose(q, drag),
      );
      show(bike.g, x, 0, z, yaw);
      bike.spin(q);
      const handle = bike.g.worldToLocal(palm(rider, "L"));
      bike.bar.position.set(0, handle.y, handle.z);
      const base = new T.Vector3(0, 1.68, 0.71),
        reach = bike.bar.position.clone().sub(base);
      bike.stem.position.copy(base).addScaledVector(reach, 0.5);
      bike.stem.scale.y = reach.length() / Math.hypot(0.02, 0.355);
      bike.stem.quaternion.setFromUnitVectors(up, reach.normalize());
      if (!cross && !writing) {
        aim[0] += x;
        aim[2] += z;
      }
      if (cross) {
        show(car.g, 0.14, 0, -3.47, -0.59);
        aim[0] += x * 0.38;
        aim[2] += turn * 0.68;
      }
      if (drag) {
        const hand = palm(rider, "R"),
          foot = bike.g.localToWorld(new T.Vector3(-0.941, 0.064, -2.213)),
          dir = hand.clone().sub(foot);
        pin(stick, foot);
        stick.scale.y = dir.length();
        stick.quaternion.setFromUnitVectors(up, dir.normalize());
        if (!writing) {
          pin(trench, foot);
          trench.position.x -= 3.96 * sin(yaw);
          trench.position.z -= 3.96 * cos(yaw);
          trench.rotation.y = yaw - pi / 2;
          trench.position.y = 0.009;
          trench.scale.x = 8;
        }
        trail.forEach((g, j) => {
          const h = (t * 2.07 + j * 0.119) % 1;
          show(
            g,
            foot.x - h * (1.15 + 0.45 * sin(j)),
            0.056 + h * (1 - h) * (0.39 + 0.73 * cos(j) ** 2),
            foot.z + 0.28 * sin(4 * j),
          );
          g.scale.setScalar((1 - h) * 0.391);
        });
      }
    }
    if (set === "carMoon") {
      show(car.g, 0, 0, 0, -0.58);
      fx.burst(t - W[76], 0, 0, 0, 0.87);
    }
    if (set === "teeth") {
      play("kid", 0, 0, 0, "grimace", {
        headPitch: 1.4 * sin(t * 6),
        headYaw: 0,
      });
    }
    if (inSet("reverse", "lunar"))
      play("kid", 0, 0, -0.21, set === "lunar" ? "shock" : "happy", {
        headPitch: -24 + 7 * sin(t * 3),
        "R.shoulderPitch": 129 + 13 * sin(t * 5),
        "R.elbow": 29,
        "R.shoulderRoll": 21,
      });
    if (inSet("view", "badge", "photo", "send")) {
      const observe = set === "view",
        give = set === "send";
      const lift = give ? r(251, 1.69) : 0;
      const hero = play(
        "hero",
        0,
        -0.38,
        0,
        observe
          ? id < 18
            ? "confused"
            : "wink"
          : id >= 171
            ? "shock"
            : "smile",
        {
          headPitch: observe ? -11 : give ? -33 * lift : 11,
          headYaw: 0,
          "L.shoulderPitch": 54 + 55 * lift,
          "R.shoulderPitch": 55 + 55 * lift,
          "R.elbow": 51,
          "L.elbow": 54,
          "R.shoulderRoll": -22,
          "L.shoulderRoll": -22,
        },
      );
      const eye = hero
        .wardrobeAnchors()
        .head.localToWorld(new T.Vector3(-0.203, 0.834, 0.728));
      if (observe) {
        pin(tube, eye);
        tube.rotation.x = -0.127 + 0.024 * sin(t * 3);
      } else {
        show(tube, 0, 2.29 + 7 * lift * lift, 0.39);
        if (give) {
          tube.rotation.z = -lift * 5;
          fx.burst(t - W[252], 0, 2.01, 0.97, 0.325);
          fx.jet(0, 2.42 + 7 * lift * lift, 0.9, 4 * lift, 0.185);
        }
      }
      if (lift < 0.16) {
        grasp(
          hero,
          "R",
          tube.localToWorld(new T.Vector3(-0.174, -0.198, 0.412)),
        );
        grasp(
          hero,
          "L",
          tube.localToWorld(
            new T.Vector3(0.095, -0.279, observe ? 0.799 : 0.89),
          ),
        );
      }
    }
    if (roof) {
      const flight = set === "roof",
        j = id < 100 ? 49 : 351,
        dt = t - W[j];
      if (flight) {
        const y = 1.574 + Math.pow(sat((dt + 0.08) / 1.85), 1.47) * 7.12;
        show(cake, 0, 6 + y, 0);
        const wobble = 0.135 * sin(dt * 18) * (1 - sat(dt / 0.82));
        cake.scale.set(1.37 - wobble, 1.37 + wobble, 1.37 - wobble);
        cake.rotation.z = 0.12 * sin(9 * dt);
        fx.burst(dt + 0.04, 0, 7.28, -0.24, 0.72);
        fx.jet(0, 6 + y, 0, y - 1.32, 0.227);
      } else if (id < 176) {
        const progress = r(120, 0.71, 0.048);
        show(tube, -0.784, 7.56 + 3.01 * (1 - progress) ** 2, 0.219, 1.38);
        tube.rotation.z = 0.32 * (1 - progress);
        fx.burst(t - W[120] - 0.618, -0.71, 7.35, 0, 0.42);
      }
      aim[1] += 6;
    }
    if (kitchen) {
      const last = set === "last",
        peep = set === "ice" || last,
        close = inSet("soy", "burst");
      const pulls = last ? [342, 345, 347] : [34, 36, 46];
      const opening = pulls.reduce(
        (s, j) => s + tap(W[j] - 0.206, j === 46 ? 0.96 : last ? 0.549 : 0.704),
        0,
      );
      room.door.rotation.y = close ? -1.94 : -1.32 * opening;
      room.soy.position.x = set === "soy" ? -0.056 - 0.61 * r(55, 1.2) : -0.608;
      if (close || peep) {
        show(cake, 0, 1.624, -0.289);
        cake.scale.setScalar(0.859);
      }
      if (peep) {
        const who = last ? "kid" : "hero";
        const h = play(
          who,
          1.986,
          1.308,
          -1.58,
          last ? "smile" : id === 44 ? "wink" : "confused",
          {
            torsoPitch: 7 + 7 * opening,
            headYaw: 15,
            headPitch: 7,
            "R.shoulderPitch": 42 + 42 * opening,
            "R.elbow": 33 + 18 * opening,
            "L.elbow": 26,
          },
        );
        const grip = room.door.localToWorld(new T.Vector3(2.361, 1.942, 0.33));
        grip.lerp(
          new T.Vector3(1.138, 1.89, 1.485),
          ease((opening - 0.228) / 0.55),
        );
        grasp(h, "R", grip);
      }
      if (set === "warn")
        play(
          "mom",
          3.804,
          0.088,
          -0.56,
          speak(id < 100 ? 41 : 338, id < 100 ? 44 : 341, "angry"),
          {
            headYaw: -9,
            headPitch: 8 * warn,
            "R.shoulderPitch": 65 + 64 * warn,
            "R.elbow": 27,
            "R.shoulderRoll": 15,
            "L.elbow": 46,
          },
        );
      if (set === "sprint") {
        const dist = 7.8 * r(330, 2.265);
        play(
          "kid",
          -2.71 + dist * kidSize,
          1.563,
          pi / 2,
          "happy",
          stride(dist, 6, 1.3, 1, { torsoPitch: 11, headPitch: -14 }),
        );
        aim[0] += -2.71 + dist * kidSize;
      }
      if (set === "talk") {
        const nod = phase(359, 0.634);
        play("hero", -1.151, 1.38, 0.77, speak(355, 358, "confused"), {
          headYaw: 13,
          headPitch: 7,
          "L.shoulderPitch": 36 + 19 * phase(356),
          "L.elbow": 52,
          "R.elbow": 28,
        });
        play(
          "kid",
          1.22,
          1.33,
          -0.71,
          speak(360, 366, id < 360 ? "happy" : "smile"),
          {
            headYaw: id < 360 ? -17 : 9,
            headPitch: -8 + 26 * nod,
            "R.shoulderPitch": 34 * phase(363, 1),
            "R.elbow": 32,
            "L.elbow": 19 + 20 * nod,
          },
        );
      }
    }
    if (inSet("lot", "walk", "land", "bus")) {
      const walking = set === "walk",
        dist = walking ? 9.1 * r(67, 2.8) : 0;
      const man = play(
        "guy",
        walking ? -2.86 + dist * 0.646 : set === "land" ? 2.21 : -0.441,
        walking ? 3.8 : 1.46,
        walking ? 1.48 : -0.5,
        set === "land" ? "laugh" : "confused",
        walking
          ? stride(dist, 7, 1.3, 0.45, { headYaw: -42 + 18 * sin(t * 6) })
          : {
              headPitch: set === "land" ? -17 * (1 - r(294, 0.4)) : 0,
              "R.shoulderPitch": 46,
              "R.elbow": 63,
            },
      );
      if (set === "bus") {
        man.root.visible = false;
        show(van.g, -5.8 + 11.6 * u, 0, 0, 1.19);
        aim[0] = van.g.position.x;
      }
      if (walking || set === "land") {
        const h =
          set === "land"
            ? 6.24 * (1 - r(291, 1.21, 0.018))
            : 7.62 * r(74, 0.961) ** 2;
        show(car.g, 0, h, 0, -0.211);
        if (walking) {
          aim[0] = man.root.position.x * (id === 74 ? 0.27 : 0.72);
          aim[2] += id === 74 ? 0.63 : 1.67;
          aim[1] += h * 0.856;
        } else if (id === 291) {
          aim[1] = h + 1.56;
        }
        if (set === "land") {
          fx.jet(0, h + 2, 0, -h, 0.65);
          fx.burst(t - W[294], 0, 0.1, 0, 1.13, true);
        }
      }
    }
    if (inSet("gate", "peek", "key")) {
      const open =
        (1 - r(97, 0.816)) *
        (0.48 + 0.41 * (phase(91, 0.84) + phase(95, 0.87)));
      d.gate.position.x = -2.395 - 2.646 * open;
      if (set !== "key")
        play("hero", 1.696, -0.639 + 0.264 * open, pi - 0.155, "confused", {
          torsoPitch: 6 + r(99, 0.63) * 6.5,
          headPitch: 12,
          headYaw: 9 + sin(t * 6) * 7,
          "L.shoulderPitch": 57,
          "L.elbow": 37,
        });
    }
    if (inSet("bell", "launch", "back", "seat", "number")) {
      const fly = set === "launch",
        land = set === "back";
      const y = fly
        ? id < 113
          ? 4.66 * ease(u)
          : 4.66 + 8.02 * u * u
        : land
          ? 4.22 * (1 - r(239, 0.861, 0.038)) ** 1.5
          : 0;
      const bounce = land
        ? 0.18 * phase(242, 0.28) + 0.047 * tap(W[242] + 0.19, 0.19)
        : 0;
      show(
        bike.g,
        0,
        y + bounce,
        0,
        fly ? 1.08 + sin(t * 6) * 0.17 : land ? 1.163 : 0,
      );
      if (fly) bike.g.rotation.x = -0.16 * sin(pi * sat(y / 7));
      if (fly || id === 239) aim[1] = y + 1.33;
      if (fly || land) {
        bike.spin(t * 5);
        fx.burst(
          t - W[fly ? 111 : 242],
          0,
          0.06,
          -0.23,
          land ? 0.74 : 1.1,
          land,
        );
        if (y > 0.09) fx.jet(0, y + (fly ? 0 : 1.32), 0, fly ? y : -y, 0.376);
      }
      if (set === "number") {
        const put = r(302, 0.62, 0.12);
        bike.bib.position.y = -0.13 + 0.45 * (1 - put);
        const boy = play("hero", 1.288, 1.57, -1.91, "smile", {
          torsoPitch: 24,
          headPitch: 11,
          "R.shoulderPitch": 11,
          "R.elbow": 24,
          "L.shoulderPitch": 65,
        });
        grasp(
          boy,
          "L",
          bike.bib.localToWorld(new T.Vector3(0.292, 0.05, 0.041)),
        );
      }
    }
    if (set === "race") {
      const boy = play("hero", 0, 0, 0.044, "happy", {
        "L.shoulderPitch": 48,
        "R.shoulderPitch": 48,
        "L.elbow": 28,
        "R.elbow": 28,
      });
      pin(pass, palm(boy, "R").lerp(palm(boy, "L"), 0.5));
      pass.position.z += 0.18;
    }
    if (set === "pen") {
      const kid = play("hero", 0.865, -2.108, -0.004, "smile", {
        torsoPitch: 22,
        headPitch: 18,
        "R.shoulderPitch": 55 + 4 * sin(t * 14),
        "R.elbow": 21,
        "R.shoulderRoll": 0,
      });
      show(
        stylus,
        0.062 + 0.105 * sin(t * 15) + 0.245 * u,
        2.49,
        -0.772 + 0.06 * sin(t * 22),
      );
      stylus.rotation.z = 0.121 * cos(t * 15);
      grasp(kid, "R", stylus.localToWorld(new T.Vector3(0, 0.033, 0)));
    }
    if (set === "pocket") {
      const slip = r(211, 0.69);
      const h = play("hero", 0, 0, 0, "smile", {
        headPitch: 18,
        "R.shoulderPitch": 50 - 26 * slip,
        "R.shoulderRoll": -22,
        "R.elbow": 40 - 22 * slip,
      });
      show(
        envelope,
        -0.243 + 0.213 * slip,
        2.19 - 0.552 * slip,
        0.771 - 0.446 * slip,
      );
      envelope.rotation.z = -0.281;
      envelope.scale.setScalar(0.81 - 0.44 * slip);
      grasp(h, "R", envelope.localToWorld(new T.Vector3(-0.364, 0, 0.05)));
    }
    if (study) {
      const pull = [218, 219, 221].reduce((v, j) => v + phase(j, 0.73), 0);
      room.draw.position.z =
        0.034 + (set === "rule" ? 0.598 * phase(24, 0.96) : pull * 0.701);
      if (set === "rule" || set === "seek") {
        const boy = play("hero", 1.217, 1.169, -1.39, "confused", {
          torsoPitch: 13 + 7 * pull,
          headPitch: 6,
          headYaw: 17,
          "R.shoulderPitch": 43,
          "R.elbow": 22,
          "L.elbow": 53,
        });
        grasp(boy, "R", room.draw.localToWorld(new T.Vector3(0.543, 0, 0.274)));
      }
      if (set === "window") {
        const knock = phase(308, 0.351) + tap(W[308] + 0.27, 0.31);
        play(
          "kid",
          2.32,
          -2.64,
          0,
          "happy",
          {
            "R.shoulderPitch": 74 + 21 * knock,
            "R.elbow": 39 + 16 * knock,
            headRoll: 5,
          },
          0.31,
        );
      }
      if (set === "surprise")
        play("hero", 0, 0.8, 0.11, "shock", {
          headYaw: 22 * r(315, 0.4),
          "L.shoulderPitch": 28,
          "L.elbow": 45,
        });
    }
    if (set === "letter") {
      const hit = r(223, 1.264, 0.161),
        read = r(228, 0.528),
        upvote = r(230, 0.396);
      const child = play(
        "kid",
        0,
        0,
        0.064,
        upvote ? "happy" : read ? "smile" : "shock",
        {
          headPitch: 18 * read - 13 * upvote,
          "R.elbow": 22 + 44 * read,
          "R.shoulderPitch": 18 + 51 * upvote,
          "L.shoulderPitch": 38 * read,
          "L.elbow": 27 * read,
        },
      );
      show(
        envelope,
        1.12 * (1 - hit) + 0.41 * read,
        2.606 + 1.16 * (1 - hit) - 0.776 * read,
        0.534 + (1 - hit) * 3 + 0.31 * read,
      );
      envelope.rotation.z = (1 - hit) * 9 - 0.112;
      if (read > 0.05)
        grasp(child, "L", envelope.localToWorld(new T.Vector3(0.422, 0, 0)));
      if (upvote > 0.26) pin(thumb, palm(child, "R"));
    }
    if (inSet("parkMoon", "boot")) {
      const boot = set === "boot";
      show(car.g, boot ? -0.433 : 1.17, 0, 0, pi);
      show(bike.g, boot ? -3.37 : -1.885, 0, boot ? 0.78 : 1.25, 1.233);
      const opens = (id < 230 ? [205, 207, 209] : [234, 236, 237]).reduce(
        (n, i) => n + phase(i, id < 230 ? 0.66 : 0.385),
        0,
      );
      car.lid.rotation.x = 1.33 * opens;
      if (boot) {
        const boy = play("kid", 1.664, 2.951, -1.799, "confused", {
          headPitch: 18,
          "R.shoulderPitch": 37 + 73 * opens,
          "R.elbow": 18,
        });
        grasp(boy, "R", car.lid.localToWorld(new T.Vector3(-1.251, 0, -1.21)));
      }
    }
    if (inSet("gafur", "pot", "union", "count")) {
      const all = set === "union",
        count = set === "count";
      if (all || count)
        play("hero", 0, 0.32, 0, count ? "shock" : "happy", {
          "R.shoulderPitch": 87 + 42 * phase(278),
          "R.elbow": 39,
          "R.shoulderRoll": 19,
        });
      if (all || set === "gafur") {
        const guy = play("guy", all ? -2.256 : 0, 0, 0.16, "smile", {
          "L.shoulderPitch": 47,
          "L.elbow": 43,
        });
        pin(envelope, palm(guy, "L"));
        envelope.position.z += 0.16;
      }
      if (all || set === "pot") {
        const lady = play("lady", all ? 2.25 : 0, 0, -0.12, "confused", {
          "R.shoulderPitch": 59,
          "R.elbow": 34,
        });
        pin(token, palm(lady, "R"));
        token.position.z += 0.17;
      }
    }
    if (set === "drawers") {
      fx.cabinets.visible = true;
      fx.drawers.forEach((g, j) => {
        g.position.z =
          0.89 -
          2.49 * Math.floor(j / 11) +
          0.906 * ease((t - W[281] + 0.223 - j * 0.012) / 0.348);
      });
      fx.burst(t - W[283], 0, 1.21, 1, 1.31);
    }
    if (set === "hide") {
      const open = phase(324, 0.73) + phase(327, 0.48) + phase(328, 0.527);
      room.wing.position.x = -1.743 - 2.871 * open;
      play("lunar", 1.986, 1.04, -1.081, "confused", {
        torsoPitch: 8 + 9 * open,
        "R.shoulderPitch": 47 + 34 * open,
        "R.elbow": 32,
      });
      const fly = r(328, 0.811);
      play(
        "kid",
        -0.677,
        1.412,
        0.19,
        "wink",
        {
          headPitch: -18 * fly,
          "R.shoulderRoll": 9 + 45 * fly,
          "L.shoulderRoll": 9 + 45 * fly,
        },
        5 * fly ** 2,
      );
      fx.burst(t - W[328], -0.64, 0.2, 1.419);
    }
    if (set === "shower") {
      const p = r(285, 2.362);
      show(pot, 3.71 - 6.8 * p, 6.4 - 13 * p, 3.2);
      pot.rotation.z = 5 * p;
      pot.scale.setScalar(1.22);
    }
    if (street && dark && inSet("view", "union", "count", "land", "send")) {
      show(moon.body, 1.9, 17, -35);
      moon.body.scale.setScalar(5.66);
    }
    cam.position.set(
      aim[0] + delta[0],
      Math.max(street ? 0.54 : 0.15, aim[1] + delta[1]),
      aim[2] + delta[2],
    );
    cam.lookAt(...aim);
    cam.fov = fov;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    lit.update(cam, t);
    look.update(cam);
    return { dist, dark };
  }
  return {
    root,
    update,
    hidden,
    dispose() {
      d.life.dispose();
      city.dispose();
      look.dispose();
      day.dispose();
      night.dispose();
      k.dispose();
    },
  };
}
