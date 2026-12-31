import * as T from "three";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import { createOutdoor } from "../../src/blocky/outdoor.tsx";
import { createHero, createNpc } from "../../src/blocky/wardrobe.ts";
import { walk, face } from "../../src/blocky/kit.ts";
import { forms, pi, span, v, vec, type V } from "./forms.ts";
import { gear } from "./gear.ts";
import { reef } from "./reef.ts";
import { port } from "./port.ts";
import { W, cameraAt, timeline, mix, ease } from "./cast.ts";

export function build(gl: T.WebGLRenderer) {
  const root = new T.Group(),
    f = forms(),
    { group, box, bar, oval } = f;
  const day = createOutdoor(gl, [0, 1, 0]),
    look = createSoft3D(),
    land = group(root),
    deep = group(root);
  const sun = day.rig.children.find(
    (o) => (o as T.DirectionalLight).isDirectionalLight,
  ) as T.DirectionalLight;
  sun.shadow.mapSize.setScalar(2048);
  sun.shadow.normalBias = 0.038;
  root.add(day.rig);
  const dock = port(land, f, day),
    arena = reef(deep, f, look),
    gearbox = gear(root, f);
  const {
    bills,
    photo,
    milk,
    pole,
    line,
    pack,
    pots,
    dome,
    fish,
    net,
    handle,
  } = gearbox;
  const hero = createHero(look),
    bu = createNpc(look, { hair: 26, outfit: "B40", skin: "#c78a68" }),
    runner = createNpc(look, { hair: 23, outfit: "B36", skin: "#d89970" }),
    missing = createNpc(look, { hair: 19, outfit: "B33" });
  for (const person of [hero, bu, runner, missing]) {
    root.add(person.root);
    person.root.scale.setScalar(0.6);
  }
  const visitors = [4, 9, 5, 7, 8].map((seed, i) => {
    const actor = look.person(seed, "smile");
    actor.root.scale.setScalar(0.57);
    land.add(actor.root);
    actor.root.rotation.y = i % 2 === 0 ? pi / 2 : -pi / 2;
    return actor;
  });
  const sandals = (["L", "R"] as const).map((k, i) => {
    const joint = hero.ankleAnchor(k);
    joint.children.forEach((x) => (x.visible = false));
    box(joint, [0, -0.095, 0.121], [0.79, 0.32, 1.14], "#e8b48c", 0.14);
    const slide = group(joint);
    box(slide, [0, -0.304, 0.11], [0.88, 0.127, 1.34], "#092d4b", 0.061);
    box(slide, [0, -0.149, 0.32], [0.88, 0.451, 0.53], "#fa671f", 0.12);
    box(slide, [0, 0.079, 0.32], [0.71, 0.022, 0.115], "#fff4ac");
    return { slide, i };
  });
  const fleet = Array.from({ length: 8 }, () =>
    bar(root, v(), v(1), 0.078, "#ce843b"),
  );
  const cable = bar(root, v(), v(1), 0.019, "#e6fbff");
  const mitts = [-1, 1].map((k, i) => {
    const g = group(deep);
    const arm = oval(g, v(), [1, 1, 1], i ? "#2156a3" : "#1e83ba"),
      pad = oval(g, v(), [0.39, 0.176, 0.415], "#ffaf1e");
    return { g, arm, pad };
  });
  const abyss = new T.Mesh(
    new T.SphereGeometry(170, 40, 28),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { time: { value: 0 } },
      vertexShader:
        "varying vec3 d; void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 d;uniform float time;
 void main(){vec3 n=normalize(d);float k=smoothstep(-.48,.94,n.y);float streak=pow(.5+.5*sin(37.*n.x-9.*n.y+2.*sin(time*.61+n.z*21.)),6.);
 vec3 sea=mix(vec3(.002,.026,.13),vec3(.012,.53,.71),k)+vec3(.005,.072,.102)*streak*k;
 sea+=vec3(.29,.47,.39)*pow(max(0.,dot(n,normalize(vec3(-.22,.8,-.5)))),16.);
 gl_FragColor=vec4(sea,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  deep.add(abyss);
  const haze = new T.FogExp2(day.haze, 0.009),
    brine = new T.FogExp2("#0879a1", 0.049);
  const hidden: T.Object3D[] = [
    abyss,
    ...dock.life.soft,
    dome,
    arena.foam,
    arena.beams,
  ];
  const point = (obj: T.Object3D, x = 0, y = 0, z = 0) =>
    obj.localToWorld(new T.Vector3(x, y, z)).toArray() as V;
  const fn = (o: T.Object3D, p: V, shown: boolean) => {
    o.visible = shown;
    o.position.set(...p);
  };
  function update(t: number, cam: T.PerspectiveCamera, scene: T.Scene) {
    const {
        at,
        q,
        p,
        walk: step,
        yaw,
        pitch,
        roll,
        dive,
        measure,
        haul,
      } = timeline(t),
      wave = Math.sin(t * 4);
    land.visible = !dive;
    deep.visible = dive;
    day.rig.children[0].visible = !dive;
    abyss.material.uniforms.time.value = t;
    scene.environment = day.env;
    scene.environmentIntensity = dive ? 0.83 : 1;
    scene.fog = dive ? brine : haze;
    sun.color.set(dive ? "#98ebff" : "#ffdfb4");
    look.fill.value = dive ? 0.24 : 0;
    const offshore = haul ? 100 : 0;
    land.position.z = -offshore;
    dock.foam.position.x = Math.sin(t * 1.12) * 0.26;
    if (!dive) dock.life.update(t);
    visitors.forEach((actor, i) => {
      const direction = i % 2 === 0 ? 1 : -1;
      const phase = (t * 1.72 + i * 8.7) % 43;
      actor.root.visible =
        at(19, 48) || at(0, 10) || at(48, 78) || at(90, 134) || at(302);
      if (actor.root.visible) {
        actor.root.position.set(
          direction * (phase - 21.5),
          0.01,
          -10.95 - (i % 2) * 2.24,
        );
        actor.setPose(walk(6.9 * t + i, 0.83));
      }
    });
    arena.table.visible = measure;
    arena.sign.visible = at(223, 249);
    arena.crowd.visible = at(201, 302);
    arena.rocks.visible = at(201, 302);
    arena.rocks.position.y = at(201, 217) ? -9 : 0;
    if (dive) arena.update(t, at(267));
    arena.judge.g.visible = measure;
    arena.judge.g.scale.setScalar(1.11);
    arena.judge.g.position.set(0, 3.53 + 0.118 * wave, -2.8);
    arena.judge.g.rotation.y = at(272, 277)
      ? 0.41 * Math.sin(6 * (t - W[272]))
      : Math.sin(t * 2) * 0.073;
    arena.judge.move(t, at(252, 254) || at(266, 267) || at(274, 277));
    const xBu = -1.26 + q(29, 2) * 1.21,
      xRun = -1.8 + q(37, 1.56) * 1.15;
    fn(bu.root, [xBu, 0, 0], at(29, 37));
    bu.root.rotation.y = 0.9 - 0.69 * q(33);
    bu.setPose({
      ...walk(t * 6, 1 - q(32)),
      "L.shoulderPitch": q(33) * 51,
      "R.shoulderPitch": q(33) * 55,
      "R.elbow": 24,
      headPitch: 23 * q(33),
    });
    face(bu, at(33, 37) ? "happy" : "smile");
    fn(pots, [0.05, -1.3 + 1.1 * q(33) + wave * 0.069, 1.71], at(29, 37));
    pots.rotation.y = 0.14 * wave;
    const pass = at(190, 201),
      swim = q(190, 4.12);
    fn(
      runner.root,
      pass ? [0.89 + 0.27 * swim, 6.31 - 2.77 * swim, -2.62] : [xRun, 0, 0],
      pass || at(37, 48),
    );
    runner.root.rotation.set(
      pass ? 0.16 : 0,
      pass ? 0.18 : 0.62,
      pass ? -2.79 : 0,
    );
    runner.setPose({
      ...walk(t * 8, pass ? 1.6 : 1 - q(40)),
      "R.shoulderPitch": 48,
      "R.elbow": 55,
      "L.shoulderPitch": pass ? 137 : 85 * q(40),
      headPitch: pass ? -24 : 14,
    });
    face(runner, pass ? "angry" : at(40, 48) ? "shock" : "smile");
    fn(pack, point(runner.handAnchor("R"), 0, 0.1, 0.21), runner.root.visible);
    pack.rotation.z = pass ? -0.5 : 0;
    fn(
      missing.root,
      pass
        ? [1.24 + 0.27 * swim, 2.56 - 2.77 * swim, -2.84]
        : [1.16 + 0.14 * wave, -4.3 + 2.23 * q(40), 1.75],
      runner.root.visible,
    );
    missing.root.rotation.set(
      0,
      pass ? 0.21 : -0.53,
      pass ? -2.91 : 0.13 * wave,
    );
    missing.setPose({
      ...walk(t * 9, 1.7),
      "L.shoulderPitch": 123 + 25 * wave,
      "R.shoulderRoll": 61,
      headYaw: -18 * wave,
    });
    face(missing, "grimace");
    hero.root.visible = !at(19, 48) && !at(197, 217);
    hero.root.position.set(...p);
    hero.root.rotation.set(pitch, yaw, roll, "ZYX");
    const crouch = q(91, 1) - q(109, 0.76),
      rod = at(48, 58) || at(78, 86) || at(163, 173),
      snap = at(58, 78),
      scoop = at(109, 130);
    const pull = q(119, 0.83),
      kick = at(260, 266) ? Math.sin(pi * ease((t - W[260]) / 3.21)) : 0;
    const pose: Record<string, number> = {
      ...walk(t * 7.3, step),
      "L.shoulderRoll": 8,
      "R.shoulderRoll": 9,
      headPitch: at(0, 19) ? 19 : 5 + wave * 3,
      headYaw: at(10, 19) ? -yaw * 37 : wave * 6,
      rootY: 0.023 * wave,
    };
    if (!step) Object.assign(pose, { "L.knee": 0, "R.knee": 0 });
    if (rod)
      Object.assign(pose, {
        "R.shoulderPitch": 34 + q(55, 0.7) * 25,
        "R.elbow": 33,
        "L.shoulderPitch": at(163, 173) ? 85 : 28,
        headPitch: at(163, 173) ? 20 : -11,
      });
    if (snap)
      Object.assign(pose, {
        "R.shoulderPitch": 42 + q(67, 1.38) * 48,
        "R.elbow": 80 * (1 - q(67, 1.38)) + 11,
        "L.shoulderPitch": 32 + q(63) * 57,
        "L.elbow": 18,
        headYaw: -19 + 31 * q(64),
        headPitch: 9,
      });
    if (at(78, 86)) pose["R.shoulderPitch"] = 24;
    if (at(86, 90))
      Object.assign(pose, {
        "L.shoulderPitch": 47,
        "L.elbow": 72,
        headPitch: 17,
        headYaw: 27,
      });
    if (crouch > 0)
      Object.assign(pose, {
        rootY: -1.08 * crouch,
        torsoPitch: 16 * crouch,
        "L.hipPitch": 74 * crouch,
        "R.hipPitch": 74 * crouch,
        "L.knee": 119 * crouch,
        "R.knee": 119 * crouch,
        "R.anklePitch": -61 * crouch,
        "L.anklePitch": -61 * crouch,
        "L.shoulderPitch": 47,
        "R.shoulderPitch": 38 + q(96) * 31,
        "R.elbow": 29,
        "R.shoulderRoll": 21,
        headPitch: 12,
      });
    if (scoop)
      Object.assign(pose, {
        "R.shoulderPitch": 31 + q(113, 1.33) * 29,
        "R.elbow": 14,
        "L.shoulderPitch": 13 + pull * 47,
        "L.elbow": 20 * pull,
        headPitch: 23,
        headYaw: 4,
      });
    if (at(130, 223) && !rod)
      Object.assign(pose, {
        "L.shoulderPitch": at(181) ? 128 : 74,
        "R.shoulderPitch": at(181) ? 123 : 96,
        "R.shoulderRoll": 48,
        "L.shoulderRoll": 32,
        "L.hipPitch": 18 + wave * 12,
        "R.hipPitch": -21,
        "R.knee": 21 + wave * 16,
        headPitch: at(201) ? 28 : -7,
        headYaw: at(155, 163) ? wave * 21 : 0,
      });
    if (measure)
      Object.assign(pose, {
        rootY: 0,
        headPitch: at(243, 249) || at(254, 265) ? 21 : 0,
        headYaw: at(249, 286) ? -17 : 0,
        "L.elbow": 7,
        "R.elbow": 7,
        "L.shoulderRoll": at(286) ? 34 : 6,
        "R.shoulderRoll": at(286) ? 34 : 6,
        "L.hipPitch": kick * (31 + 20 * Math.sin(12 * t)),
        "R.hipPitch": kick * (32 - 23 * Math.sin(12 * t)),
        "R.knee": kick * 25,
        "L.knee": kick * 22,
      });
    if (at(299, 305))
      Object.assign(pose, {
        "R.shoulderRoll": 68,
        "L.shoulderRoll": 75,
        "R.knee": 26,
        "L.hipPitch": 27,
      });
    if (at(311)) pose.headPitch = 19 * q(311);
    hero.setPose(pose);
    const shock =
      at(104, 107) ||
      at(126, 158) ||
      at(178, 197) ||
      at(217, 238) ||
      at(254, 256) ||
      at(289, 294) ||
      at(299, 304);
    const happy = at(61, 78) || at(97, 99) || at(108, 118) || at(267, 280);
    const puzzled =
      at(0, 19) ||
      at(86, 96) ||
      at(106, 108) ||
      at(158, 163) ||
      at(243, 254) ||
      at(294, 299) ||
      at(311);
    face(
      hero,
      at(96, 99)
        ? Math.sin(29 * t) > 0.04
          ? "laugh"
          : "smile"
        : shock
          ? "shock"
          : happy
            ? "laugh"
            : puzzled
              ? "confused"
              : at(260, 267)
                ? "grimace"
                : at(173, 178)
                  ? "angry"
                  : "smile",
    );
    for (const { i, slide } of sandals) {
      const u = q(265, 0.8);
      slide.visible = t < W[265] + 0.8;
      slide.position.set((i ? 1 : -1) * u * 2, -u * 6, u * 5);
      slide.rotation.set(5 * u, u * 3, 0);
    }
    const head = point(hero.wardrobeAnchors().head, 0, 0.57, 0),
      left = point(hero.handAnchor("L"), 0, 0.205, 0),
      right = point(hero.handAnchor("R"), 0, 0.205, 0);
    fn(dome, head, at(186, 197) || at(217, 302));
    dome.scale.setScalar(q(186, 0.83));
    fn(photo, left, at(63, 78));
    photo.rotation.y = -0.49;
    fn(fish.g, [right[0], right[1] + 0.284, right[2] + 0.082], snap);
    fish.g.rotation.y = 1.23;
    fish.move(t);
    fn(pole, right, rod);
    pole.rotation.x = 0.51 - 0.61 * (q(55) - q(61)) + 0.12 * wave;
    pole.rotation.z = 0.31;
    pole.rotation.y = at(168, 173) ? 1.6 * q(170) : 0;
    line.visible = rod && !at(78, 86);
    span(line, point(pole, 0, 3.38, 0), [-3.58, -0.44, 4.25], 0.01);
    const hoop = mix([0, -0.24, 1.87], [0.16, 1.79, 1.32], q(113, 1.39));
    hoop[1] += 0.19 * q(119) - 0.77 * q(126, 0.73);
    hoop[0] += 0.24 * q(119) - 0.58 * q(126, 0.73);
    fn(net, hoop, scoop);
    handle.visible = scoop;
    span(handle, right, [hoop[0] - 0.64, hoop[1], hoop[2] - 0.45], 0.057);
    const wrist = point(hero.handAnchor("L"), 0, 0.394, 0);
    const floatX = at(10, 19) ? 1.42 * Math.sin((t - W[10] - 0.27) * 1.83) : 0;
    bills.forEach(({ g, bend }, i) => {
      const double = at(103, 130) || at(311),
        sunk = 1.24 * (q(100, 0.42) - q(103, 0.42, i * 0.22));
      const shift = double ? (i ? 1 : -1) * (0.55 + 0.32 * q(321, 0.31)) : 0;
      let start: V = [
        floatX + shift,
        -0.264 + 0.045 * wave - sunk,
        1.77 + i * 0.08,
      ];
      if (scoop) start = [hoop[0] + shift * 0.66, hoop[1] - 0.126, hoop[2]];
      if (at(311)) start[1] -= 1.27 * (1 - q(316, 0.41, i * 0.14));
      const curl = at(311) ? 0 : q(126, 0.73);
      const end = vec(
        point(hero.handAnchor("L"), 0, 0.26 + i * 0.44, 0.36),
      ).toArray() as V;
      fn(
        g,
        mix(start, end, curl),
        (!i || double || at(130, 197)) &&
          (at(0, 19) || at(90, 163) || at(173, 197) || at(311)),
      );
      const sz = (scoop ? 0.57 : 0.88 - 0.19 * q(321, 0.31)) + curl * 0.31;
      g.scale.setScalar(sz);
      g.rotation.set(-1.01 + 0.112 * wave, 0.12, -0.17 + i * 0.29);
      g.quaternion.slerp(
        hero.handAnchor("L").getWorldQuaternion(new T.Quaternion()),
        curl,
      );
      bend(curl, t);
    });
    fn(milk, [0, 0.36 - (1 - q(321, 0.37)) * 1.5 + 0.04 * wave, 1.73], at(321));
    milk.rotation.y = 0.13 * wave;
    haze.density = at(144, 155) ? 0.0026 : 0.009;
    const rush = q(142, 5.24),
      boat: V = [-2.18 + 0.12 * wave, 0.05, -13 + 5 * rush];
    dock.boats.forEach(({ g, wake }, i) => {
      const pos: V = haul
        ? [
            boat[0] - Math.sin(i * 0.82) * 1.68,
            boat[1] + 0.08 * Math.sin(i + 5 * t),
            boat[2] - 10.57 * i,
          ]
        : [
            (i % 2 ? -1 : 1) * (8 + i * 2),
            0.04 + 0.098 * Math.sin(t * 2 + i),
            12 + i * 4,
          ];
      fn(g, [pos[0], pos[1], pos[2] + offshore], true);
      g.rotation.set(
        0.043 * Math.sin(t * 2 + i),
        haul ? 0 : 1 + i * 0.6,
        0.065 * Math.sin(4 * t + i),
      );
      wake.visible = at(142, 157);
      const end = point(g, 0, 1, 3.86);
      const a = i
        ? point(dock.boats[i - 1].g, 0, 1, -4)
        : mix(right, [-1, -0.48, -3], q(180, 0.34));
      fleet[i].visible = haul;
      span(fleet[i], a, end, 0.067);
    });
    cable.visible = at(128, 163) || at(173, 197);
    span(cable, wrist, [2, -8, 5], 0.018);
    arena.tuna.forEach((fish, i) => {
      const k = i ? 1 : -1;
      fish.g.visible = measure || at(299, 302);
      fish.g.scale.setScalar(1.66);
      fish.g.position.set(
        k * (3.58 - 0.78 * q(280)),
        3.14 + 0.07 * Math.sin(t * 2 + i) + q(286),
        -1.88 + 0.69 * q(289),
      );
      fish.g.rotation.y = -k * (0.59 - 0.34 * q(286));
      fish.move(t + i);
      const { arm, g, pad } = mitts[i];
      g.visible = at(223, 232) || at(280, 300);
      const grip = point(hero.wardrobeAnchors().torso, k * 1.13, 0.23, -0.46);
      const a = vec(point(fish.g, -k * 0.77, -0.21, 0.24)),
        b = vec(grip);
      b.y -= 0.13;
      arm.position.copy(a).lerp(b, 0.5);
      arm.scale.set(0.278, 0.174, a.distanceTo(b) * 0.54);
      arm.lookAt(b);
      pad.position.copy(b);
    });
    const targets: Record<string, V> = {
      face: head,
      body: p,
      home: p,
      bu: bu.root.position.toArray() as V,
      parcel: runner.root.position.toArray() as V,
      fish: fish.g.position.toArray() as V,
      portrait: fish.g.position.toArray() as V,
      phone: left,
      reel: point(pole, 0.1, 0.22, 0),
      wrist,
      rope: right,
      boat,
      judge: arena.judge.g.position.toArray() as V,
      scoop: hoop,
      courier: point(runner.wardrobeAnchors().head, 0, 0, 0),
    };
    const lens = cameraAt(t, targets);
    cam.position.copy(lens.eye);
    cam.lookAt(lens.aim);
    cam.fov = lens.fov;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    dome.quaternion.copy(cam.quaternion);
    day.update(cam, t);
    look.update(cam);
    return { ...lens, head, wrist, p };
  }
  return {
    root,
    update,
    hidden,
    dispose() {
      dock.dispose();
      look.dispose();
      day.dispose();
      root.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material)
            ? o.material
            : [o.material]) {
            m.map?.dispose();
            m.dispose();
          }
          if (o instanceof T.InstancedMesh) o.dispose();
        }
      });
    },
  };
}
