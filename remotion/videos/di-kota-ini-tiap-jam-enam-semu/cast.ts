import * as T from "three";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import { createHero, createNpc } from "../../src/blocky/wardrobe.ts";
import { PS } from "../../src/blocky/kit.ts";
import { group, box, orb, drum, ring, cameraRig, ink, gold, ivory, cherry, beam } from "./props.ts";
import { stage, W } from "./shots.ts";
import words from "./words.json" with { type: "json" };
export function actors(root: T.Group) {
  const look = createSoft3D(),
    hero = createHero(look),
    man = createNpc(look, { hair: 17, outfit: "B07", skin: "#b77a54" }),
    nuri = createNpc(look, { hair: 24, outfit: "B22", skin: "#e3a578" }),
    yos = createNpc(look, { hair: 23, outfit: "B16", skin: "#bf8458" });
  const team = [hero, man, nuri, yos];
  team.forEach((a) => root.add(a.root));
  const cap = group(nuri.wardrobeAnchors().head, 0, 1.27, 0);
  const shell = orb(cap, gold, 0, -0.146, 0, 0.97);
  shell.geometry.dispose();
  shell.geometry = new T.SphereGeometry(0.97, 36, 18, 0, 2 * Math.PI, 0, Math.PI / 2);
  shell.scale.y = 0.8;
  ring(cap, ink, 0, -0.14, 0, 0.971, 0.05).rotation.x = 1.571;
  box(cap, cherry, 0, -0.08, 0.94, 0.35, 0.17, 0.06);
  box(cap, ink, 0, -0.12, 1, 1.45, 0.1, 0.33, 0.05);
  const apron = yos.wardrobeAnchors().torso;
  box(apron, ink, 0, 0.69, 0.57, 1.59, 1.55, 0.09, 0.035);
  box(apron, ivory, 0, 0.64, 0.63, 1.1, 0.44, 0.05);
  for (let s of [-1, 1]) {
    box(apron, ink, s * 0.55, 1.64, 0.55, 0.18, 0.73, 0.09);
    ring(apron, gold, s * 0.12, 1.12, 0.66, 0.099, 0.033);
  }
  const cam = cameraRig(root),
    spade = group(root);
  drum(spade, "#985026", 0, 0, 0, 0.062, 1.67);
  box(spade, "#547189", 0, -1, 0, 0.56, 0.52, 0.12, 0.06);
  box(spade, gold, 0, 0.83, 0, 0.4, 0.095, 0.15, 0.04);
  const rope = drum(root, gold, 0, 0, 0, 0.057, 1),
    line = drum(root, gold, 0, 0, 0, 0.057, 1);
  const folk = Array.from({ length: 10 }, (_, i) => {
    const a = createNpc(look, {
      hair: ([30, 16, 21, 39, 20, 2, 32, 36, 15, 40] as const)[i],
      outfit: (["B26", "B35", "B02", "B37", "B15", "B06", "B34", "B39", "B09", "B32"] as const)[i],
      skin: ["#f2c495", "#b37555", "#de9b62"][i % 3],
    });
    root.add(a.root);
    return a;
  });
  const crowd = group(root);
  // Distant audience in colour batches. Five parts each share the same turn matrix.
  const count = 1990,
    unit = new T.BoxGeometry(),
    dummy = new T.Object3D(),
    palette = ["#7abac9", "#ffb843", "#cd543b", "#42765e", "#684cb0", "#eddacc"];
  const rows = [
    [0, 1.48, 0, 1.4, 1.32, 0.76],
    [0, 2.58, 0, 1, 1, 1],
    [0, 3.04, -0.03, 1.08, 0.42, 1.09],
    [0, 0.5, 0, 1, 0.92, 0.65],
    [0, 2.63, 0.506, 0.62, 0.13, 0.04],
  ].map(([x, y, z, w, h, d], j) => {
    const o = new T.InstancedMesh(unit, new T.MeshStandardMaterial(), count);
    o.frustumCulled = false;
    for (let k = 0; k < count; k++)
      o.setColorAt(
        k,
        new T.Color(
          j === 0
            ? palette[(k * 17 + (k % 7) ** 2) % 6]
            : j === 1
              ? ["#c88353", "#f2c798", "#ad7153"][k % 3]
              : j === 2
                ? ["#492d28", "#212135", "#975438"][k % 3]
                : ink,
        ),
      );
    crowd.add(o);
    return { o, x, y, z, w, h, d };
  });
  function put(
    a: typeof hero,
    x: number,
    y: number,
    z: number,
    ry: number,
    face: string,
    pose: Record<string, number>,
    t: number,
  ) {
    const r = a.root;
    r.visible = true;
    r.position.set(x, y, z);
    r.rotation.set(0, ry, 0);
    r.scale.setScalar(PS);
    const b = Math.sin(t * 3 + x);
    a.setPose({
      headYaw: b * 4,
      headPitch: 2 * Math.sin(t * 2.3 + z),
      "L.elbow": 10 + 4 * b,
      "R.elbow": 10 - 3 * b,
      ...pose,
    });
    a.setExpression(face);
    r.updateMatrixWorld(true);
  }
  const hand = (a: typeof hero, s: "L" | "R") => a.handAnchor(s).getWorldPosition(new T.Vector3());
  return {
    look,
    hero,
    man,
    dispose: look.dispose,
    update(t: number, k: ReturnType<typeof stage>) {
      const { x, y, z, at, e, mode, live, room, operator, p, turn } = k;
      for (const a of [...team, ...folk]) a.root.visible = false;
      const say = (l: number, r: number) =>
        words.slice(l, r + 1).some((w) => w.a <= t && t < w.b && Math.sin(26 * (t - w.a)) > -0.38);
      const chatter = say(78, 79) || say(113, 115) || say(217, 219) || say(312, 314) || say(343, 345);
      const running = at(18, 27) || at(98, 105) || at(327, 331),
        swing = running ? Math.sin(t * (at(98, 105) ? 4 : 6)) * 29 : 0;
      const gesture =
        p(3, 0.86) +
        p(13, 1.1) +
        p(39, 0.73) +
        p(49, 0.89) +
        p(91, 0.74) +
        p(113, 1.4) +
        p(123, 1.07) +
        p(151, 0.76) +
        p(157, 0.8) +
        p(182, 0.8) +
        p(197, 0.71) +
        p(214, 0.8) +
        p(224, 0.9) +
        p(238, 0.84) +
        p(250, 1.4) +
        p(272, 0.58) +
        p(313, 0.91) +
        p(343, 0.98);
      const jump = at(68, 71) || at(160, 166) || at(321, 324),
        shout = at(77, 80),
        dig = mode === "dig" && !at(327, 331),
        bend = at(243, 247) || at(255, 258),
        hold = at(209, 212),
        ride = mode === "orbit" && !at(174, 176),
        seat = room && t >= W[334];
      const face = chatter
        ? "laugh"
        : hold
          ? "grimace"
          : at(12, 18) ||
              at(49, 52) ||
              at(68, 71) ||
              at(116, 119) ||
              at(182, 184) ||
              at(220, 224) ||
              at(247, 250) ||
              at(301, 305) ||
              at(341, 346)
            ? "shock"
            : at(126, 129) || at(151, 154) || at(166, 167) || at(174, 176)
              ? "sad"
              : at(154, 166) || at(272, 276)
                ? "angry"
                : at(98, 113) || at(196, 209) || at(212, 217) || at(229, 243) || at(310, 312)
                  ? "confused"
                  : at(78, 80) || at(91, 98) || at(321, 325)
                    ? "happy"
                    : "smile";
      const bob = Math.sin(t * 3),
        work = Math.sin(t * 8),
        pitch = jump ? 122 : shout ? 81 : 16;
      if (
        (!operator &&
          !ride &&
          !at(80, 98) &&
          !at(143, 151) &&
          !at(247, 250) &&
          !at(293, 301) &&
          !at(334, 341) &&
          !at(346, 351) &&
          t < W[354]) ||
        live ||
        at(247, 250)
      ) {
        put(
          hero,
          x,
          y,
          z,
          at(178, 182) ? -0.71 : at(18, 27) ? 0.93 : at(341, 346) ? 0.38 : at(98, 105) ? -0.18 : at(68, 71) ? 0.35 : -0.09,
          face,
          {
            "R.shoulderPitch": dig ? 37 + work * 36 : bend ? 36 : pitch + gesture * 57 - swing,
            "R.shoulderRoll": jump ? 24 : shout ? 14 : 6 + gesture * 14,
            "R.elbow": dig ? 38 : shout ? 59 : bend ? 7 : 14 + gesture * 47,
            "L.shoulderPitch": bend ? 31 : hold ? 32 : pitch + swing + p(78, 0.93) * 24,
            "L.shoulderRoll": jump ? 24 : 7 + 5 * bob,
            "L.elbow": hold ? 72 : shout ? 58 : 13,
            "L.hipPitch": jump ? 40 : swing,
            "R.hipPitch": jump ? -18 : -swing,
            "L.knee": jump ? 43 : Math.max(0, -swing * 0.81),
            "R.knee": Math.max(0, swing * 0.81),
            torsoPitch: bend ? 49 : dig ? 13 - 7 * work : running ? 8 : hold ? 0 : 2 + 1.7 * bob,
            headPitch: bend
              ? 19
              : live
                ? 30
                : at(247, 250)
                  ? 58
                  : jump
                    ? -10
                    : at(105, 110)
                      ? 19 * e(106, 109)
                      : at(220, 224)
                        ? -3
                        : 2 * bob,
            headYaw: at(176, 182) ? -36 : hold ? 0 : at(334, 346) ? 23 : at(166, 167) ? 35 * work : 6 * Math.sin(t * 2),
            rootY: bend ? -0.2 : running ? 0.035 * Math.abs(swing / 29) : 0,
          },
          t,
        );
        if (at(274, 282)) hero.root.visible = false;
        if (at(71, 76)) hero.root.rotation.y = Math.PI * (1 - k.lift);
        if (at(68, 71)) hero.root.rotation.z = -0.76 * Math.sin(Math.PI * k.ride);
      }
      if (ride) {
        put(hero, 0, 0, 0, 0, "grimace", {}, t);
        hero.root.scale.setScalar(0.47);
      }
      const { torso, head } = hero.wardrobeAnchors();
      for (const v of torso.children) if (v !== head) v.visible = !ride;
      if (at(85, 98))
        put(
          nuri,
          14,
          0,
          0,
          0,
          at(91, 98) ? "shock" : "smile",
          { headYaw: 18 * bob, "L.shoulderRoll": 31, "R.shoulderRoll": 28, "L.elbow": 51, "R.elbow": 49 },
          t,
        );
      if (mode === "barber" || at(250, 255) || at(263, 272)) {
        const f = mode === "barber",
          v = e(265, 268);
        put(
          yos,
          f ? -9.8 : at(250, 255) ? -2.1 : -7.19 + 3.3 * v,
          0,
          f ? -2.25 : 0.7,
          f ? -0.65 : 1.52,
          "smile",
          {
            "L.shoulderPitch": f ? 15 : 54,
            "R.shoulderPitch": f ? 45 : 51,
            "R.elbow": f ? 42 : 23,
            "L.elbow": f ? 22 : 20,
            "L.hipPitch": at(265, 268) ? 24 * work : 0,
            "R.hipPitch": at(265, 268) ? -24 * work : 0,
          },
          t,
        );
      }
      cam.visible = operator || live;
      if (cam.visible || seat) {
        const angle = seat ? -0.25 : 0;
        put(
          man,
          seat ? 1 : live ? 0.43 : 0,
          0,
          seat ? 0.75 : 0,
          angle,
          seat ? (say(340, 340) || say(348, 354) || at(347, 348) ? "laugh" : "smile") : turn > 0.7 ? "shock" : "confused",
          seat
            ? {
                rootY: -0.32,
                "L.hipPitch": 75,
                "R.hipPitch": 82,
                "L.knee": 28,
                "R.knee": 22,
                torsoPitch: -8,
                "L.shoulderRoll": 26,
                "R.shoulderPitch": 40 + p(340, 0.72) * 76,
                headYaw: -13,
              }
            : {
                headPitch: live ? 25 : 0,
                "L.shoulderPitch": 77 + turn * 60,
                "R.shoulderPitch": 77 + turn * 60,
                "L.elbow": 65 - 31 * turn,
                "R.elbow": 65 - 31 * turn,
              },
          t,
        );
        const a = hand(man, "L"),
          b = hand(man, "R");
        cam.position.lerpVectors(a, b, 0.5);
        cam.position.z += 0.05;
        cam.position.y += 0.21 * turn;
        cam.rotation.x = live ? 0.4 : 0;
      }
      spade.visible = dig;
      if (dig) {
        spade.position.copy(hand(hero, "R"));
        spade.rotation.x = -0.48 + 0.44 * work;
        spade.position.y += 0.14;
      }
      rope.visible = line.visible = at(255, 275);
      const tip = new T.Vector3(4, 0.56 + 51 * k.flying, 0),
        joint = at(255, 258) ? hand(hero, "L") : new T.Vector3(3.96, 0.17 + 51 * k.flying, 1.3);
      beam(rope, new T.Vector3(2, 0.035 + 51 * k.flying, 2), joint);
      beam(line, joint, tip);
      const mass = at(80, 85);
      crowd.visible = mass;
      if (mass)
        for (const { o, x: X, y: Y, z: Z, w, h, d } of rows) {
          for (let j = 0; j < count; j++) {
            const a = (1 - Math.min(1, Math.max(0, (t - W[83] - (j % 9) * 0.035) * 3))) * Math.PI;
            const col = j % 65,
              back = (j / 65) | 0;
            dummy.position.set(
              (col - 32) * 1.55 + X,
              Y + 0.09 * Math.sin(j + t * 5),
              8 - back * 1.56 - (back > 7 ? 9 : 0) + Z * Math.cos(a),
            );
            dummy.rotation.y = a;
            dummy.scale.set(w, h, d);
            dummy.updateMatrix();
            o.setMatrixAt(j, dummy.matrix);
          }
          o.instanceMatrix.needsUpdate = true;
        }
      if (at(6, 12) || at(35, 41) || at(45, 49) || mass || at(321, 325))
        folk.forEach((a, j) => {
          const v = at(6, 12) ? e(7, 12) : 0,
            dir = j % 2 ? 1 : -1;
          put(
            a,
            mass ? (j - 4.5) * 1.93 : dir * (2.7 + (j >> 1) * 2.1 + v * 4),
            0,
            mass ? 10 : -2 - (j % 3),
            mass ? Math.PI * (1 - e(83, 84)) : 0.55 * dir,
            at(321, 325) ? "happy" : "smile",
            {
              "R.shoulderPitch": at(321, 325) ? 131 : 15 + Math.sin(t * 5 + j) * 10,
              "L.hipPitch": v ? 26 * Math.sin(6 * t + j) : 0,
              "R.hipPitch": v ? -26 * Math.sin(6 * t + j) : 0,
            },
            t,
          );
        });
      return hand(hero, "L");
    },
  };
}
