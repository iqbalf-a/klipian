import * as T from "three";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import { PS } from "../../src/blocky/kit.ts";
import { createHero, createNpc, type NpcHair, type NpcOutfit } from "../../src/blocky/wardrobe.ts";
import { group, box, ball, cyl, helmet, bowl, token, lifter, rim, yellow, candy, jade, rubber } from "./models.ts";
import { route, W } from "./route.ts";
import words from "./words.json" with { type: "json" };

export function players(root: T.Group) {
  const look = createSoft3D();
  function actor(hair?: NpcHair, outfit: NpcOutfit = "B21", skin = "#e8b48c", cap = true) {
    const av = hair ? createNpc(look, { hair, outfit, skin }) : createHero(look);
    const { head } = av.wardrobeAnchors(),
      locks = head.getObjectByName("hair-" + (hair ?? 14));
    if (locks && cap) {
      locks.scale.set(0.98, 0.861, 0.987);
      locks.position.set(0, 0.153, 0.061);
      locks.rotation.x = -0.096;
      // Fold the volume inside the steel dome, preserving the visible fringe.
      locks.traverse((o) => {
        if (!(o instanceof T.Mesh)) return;
        const g = o.geometry.clone(),
          p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const h = p.getY(i),
            r = Math.hypot(p.getX(i), p.getZ(i)),
            limit = h > 1.25 ? 0.668 : h > 1.02 ? 0.738 : 0.81;
          if (r > limit) p.setXYZ(i, (p.getX(i) * limit) / r, h, (p.getZ(i) * limit) / r);
        }
        o.geometry = g;
      });
    }
    const crown = cap ? helmet(head) : head;
    root.add(av.root);
    return { av, crown };
  }
  const hero = actor(),
    shop = actor(27, "B29", "#be8059"),
    chef = actor(37, "B21", "#da925b"),
    groom = actor(19, "B20"),
    husband = actor(31, "B17", "#d28857"),
    bride = actor(34, "B27", "#ffd398"),
    kid = actor(25, "B25", "#ffbc83", false),
    mum = actor(28, "B40", "#d4966b", false);
  const audience = [
    actor(3, "B23"),
    actor(4, "B36", "#c28463"),
    actor(9, "B28"),
    actor(13, "B33", "#f5b273"),
    actor(12, "B30"),
    actor(1, "B38", "#ba784e"),
  ];
  const twins = Array.from({ length: 12 }, () => actor());
  const people = [hero, shop, chef, groom, husband, bride, kid, mum, ...audience, ...twins];
  for (const [i, v] of [groom, husband, bride].entries()) {
    const chest = v.av.wardrobeAnchors().torso;
    for (const s of [-1, 1])
      box(chest, [candy, yellow, "#ffe7bf"][i], s * 0.26, 1.52, 0.63, 0.46, 0.29, 0.15).rotation.z = 0.29 * s;
    if (i === 2) for (let j = 0; j < 6; j++) ball(chest, "#ff5170", 0.45 * Math.sin(j), 1 + 0.33 * Math.cos(j), 0.86, 0.26);
  }
  const apron = chef.av.wardrobeAnchors().torso;
  box(apron, "#fff0ca", 0, 0.63, 0.59, 1.65, 1.76, 0.128);
  box(apron, jade, 0, 0.49, 0.69, 1.18, 0.49, 0.08);
  const { dish, spoon, soup } = bowl(root),
    crane = lifter(root),
    coin = token(root),
    pillow = group(root);
  cyl(pillow, "#ffe8b1", 0, 0, 0, 0.434, 2.34).rotation.z = 1.57;
  for (const s of [-1, 1]) {
    ball(pillow, "#ffe7b0", s * 1.16, 0, 0, 0.42).scale.x = 0.43;
    for (let i = 0; i < 2; i++) rim(pillow, i ? jade : candy, s * (0.93 + i * 0.12), 0, 0, 0.431, 0.041).rotation.z = 1.57;
  }
  // Model in the child's own units. The R15 forearm is 0.66 wide before PS.
  const wrist = kid.av.handAnchor("L"),
    shoulder = kid.av.wardrobeAnchors().shoulder.L,
    inward = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -0.19),
    palm = group(wrist),
    skin = look.paint(kid.av.def.skin);
  const thickness = 0.394;
  box(palm, skin, 0, -0.035, 0.042, 0.621, 0.49, 0.42, 0.175);
  box(palm, skin, 0, 0, 0.295, 0.754, thickness, 0.707, 0.158);
  for (const [j, length] of [0.37, 0.46, 0.49, 0.44].entries()) {
    const finger = group(palm, (j - 1.5) * 0.176, 0.018, 0.52);
    finger.rotation.x = -0.115;
    finger.rotation.y = (j - 1.5) * 0.041;
    box(finger, skin, 0, 0, length / 2, 0.174, 0.243, length, 0.086);
    box(finger, skin, 0, 0.025, length, 0.163, 0.197, 0.197, 0.08).rotation.x = -0.39;
  }
  const thumb = group(palm, 0.337, 0.019, 0.219);
  thumb.rotation.set(-0.27, 0.49, 0);
  box(thumb, skin, 0, 0, 0.079, 0.232, 0.274, 0.382, 0.115);
  box(thumb, skin, -0.035, 0.026, 0.282, 0.211, 0.213, 0.269, 0.104).rotation.y = -0.55;
  const support = group(palm, 0, thickness / 2, 0.307);
  const steam = Array.from({ length: 7 }, () => {
    const m = new T.MeshBasicMaterial({ transparent: true, depthWrite: false });
    return ball(dish, m, 0, 0, 0, 0.07);
  });
  const pos = (v: typeof hero, s: "R" | "L") => v.av.handAnchor(s).getWorldPosition(new T.Vector3());
  const anchor = (v: typeof hero) => v.crown.getWorldPosition(new T.Vector3());
  const passengers = [-1, 1].map(() => {
    const saucer = group(root);
    cyl(saucer, candy, 0, 0.24, 0, 0.88, 0.41);
    rim(saucer, yellow, 0, 0.13, 0, 0.884, 0.059);
    cyl(saucer, rubber, 0, 11, 0, 0.061, 21.35);
    return saucer;
  });
  return {
    handle: () => pos(kid, "R"),
    dispose: look.dispose,
    update(t: number, cam: T.Camera) {
      const { x, y, z, set, at, e, pulse, flying } = route(t),
        sine = Math.sin,
        arc = set === "prize",
        bag = set === "bag",
        air = set === "field",
        eat = set === "stall",
        bed = set === "bed",
        pair = set === "wedding",
        bolster = bed || set === "store";
      const lift = e(268, 272),
        sip = pulse(157, 1.05) + pulse(94, W[96] - W[94]),
        paddle = at(184, 193) ? sine(11 * (t - W[184])) : 0;
      people.forEach((v) => (v.av.root.visible = false));
      function put(
        v: typeof hero,
        X: number,
        Y: number,
        Z: number,
        angle: number,
        face: string,
        pose: Record<string, number> = {},
        size = 1,
      ) {
        const a = v.av,
          r = a.root;
        r.visible = true;
        r.position.set(X, Y, Z);
        r.rotation.set(0, angle, 0);
        r.scale.setScalar(PS * size);
        const h = sine(2.84 * t + X * 2);
        a.setPose({ headYaw: 5 * h, headPitch: 2 * sine(3 * t + Z), "L.elbow": 12 + 5 * h, "R.elbow": 12 - 5 * h, ...pose });
        a.setExpression(face);
        r.updateMatrixWorld(true);
      }
      const talk = (i: number, j: number) =>
        words.slice(i, j + 1).some(({ a, b }) => a <= t && t < b && sine(26 * (t - a)) > -0.18);
      const owner = bolster ? shop : pair ? groom : hero;
      if (!bag && set !== "machine") {
        const shock = at(14, 16) || at(159, 166) || at(174, 224) || at(268, 277);
        const face = bolster
          ? t < W[40]
            ? "sleepy"
            : t < W[49]
              ? "shock"
              : "confused"
          : pair
            ? "confused"
            : shock
              ? "shock"
              : at(31, 40) || at(105, 124) || at(245, 267)
                ? "confused"
                : at(70, 84) || at(97, 105) || at(281, 287)
                  ? "happy"
                  : at(140, 149) || sip > 0.57
                    ? "grimace"
                    : "smile";
        const active = flying || at(141, 148) || at(209, 218),
          kick = active ? 22 * sine(9 * t) : 0;
        const bend = pulse(148, 0.52) + pulse(63, 0.48) + pulse(220, 0.41);
        const hold = eat || at(167, 228) || arc;
        const angle = at(97, 101)
          ? -0.37
          : arc
            ? 1.75 * e(224, 228) * (1 - e(228, 235))
            : at(109, 124)
              ? 0.45
              : air
                ? -0.12
                : pair
                  ? -0.36
                  : 0;
        const pose: Record<string, number> = {
          headYaw: flying ? 0 : at(97, 101) ? -21 : at(7, 13) ? 14 * sine(t * 3) : arc ? 12 * sine(t * 2) : 5 * sine(t * 2),
          headRoll: flying ? 0 : face === "confused" ? 8 : 0,
          headPitch: flying ? 0 : at(16, 24) ? -27 : arc ? -6 : sip * 14,
          "L.hipPitch": kick + 36 * bend,
          "R.hipPitch": -kick + 36 * bend,
          "R.knee": 68 * bend + Math.max(0, -kick),
          "L.knee": 68 * bend + Math.max(0, kick),
          rootY: -0.34 * bend,
          "R.shoulderRoll": active ? 52 + kick : 6,
          "L.shoulderRoll": active ? 52 - kick : 5,
          "L.shoulderPitch": 11 + 6 * sine(4 * t) + 94 * pulse(6, 1.19),
          "R.shoulderPitch": 13 + 9 * sine(t * 3),
        };
        if (hold || bolster)
          Object.assign(pose, {
            "R.shoulderRoll": -10,
            "L.shoulderRoll": -5,
            "R.shoulderPitch": 26 + 15 * sip + 124 * lift,
            "R.elbow": 58 + 8 * sip - 38 * lift,
            "L.shoulderPitch": 28 + 46 * paddle + 122 * lift,
            "L.elbow": 59 + 19 * sip - 36 * lift,
          });
        if (bed && t < W[40]) Object.assign(pose, { "L.hipPitch": 87, "R.hipPitch": 87, rootY: -1.6 });
        put(owner, x, y, z, angle, face, pose, arc ? 0.156 : 1);
      }
      if (set === "square" && t < W[24])
        audience.forEach((v, i) => {
          const s = i % 2 ? 1 : -1;
          const n = Math.floor(i / 2);
          put(
            v,
            s * (1.96 + n * 1.93),
            0.18 + 0.31 * pulse(29, 0.71),
            -0.56 - n * 1.1,
            -s * 0.32,
            t < W[15] ? "smile" : "shock",
            {
              headPitch: -29 * e(13, 16),
              "L.shoulderPitch": 35 + 27 * sine(3 * t + i),
              "R.shoulderRoll": 14 + 29 * pulse(15, 1),
            },
          );
        });
      if (pair) {
        for (const [i, v] of [bride, husband].entries())
          put(v, -1.95 - 1.98 * i, 0.18 + 0.17 * pulse(63, 0.57), 0.02, 0.31, t < W[61] ? "happy" : i ? "angry" : "shock", {
            headYaw: 21 * e(60, 63),
            "L.shoulderRoll": 45 * pulse(63, 1),
            "R.shoulderPitch": i ? 20 : 32,
            "R.elbow": 47,
          });
      }
      if (eat)
        put(chef, -2.64, 0.18, 0, 0.47, talk(99, 100) ? "laugh" : at(160, 167) ? "shock" : "smile", {
          "L.shoulderPitch": 26 + 55 * pulse(98, 1.96),
          "L.elbow": 36,
          "R.shoulderRoll": 13 + 64 * e(161, 166),
          headYaw: 16,
          headPitch: 5 + 6 * sine(t * 4),
        });
      if (arc) {
        const excited = t >= W[273],
          sad = at(243, 251);
        put(
          kid,
          0,
          0,
          0,
          0,
          talk(245, 250) ? "shock" : sad ? "sad" : talk(277, 286) ? "laugh" : excited ? "happy" : "confused",
          {
            "L.shoulderPitch": 26 - 10 * pulse(220, 0.48),
            "L.elbow": 64 + 10 * pulse(220, 0.48),
            "L.shoulderRoll": -25,
            "R.shoulderPitch": at(235, 251) ? 42 + 7 * sine(5 * t) : excited ? 113 + 22 * sine(8 * t) : 14,
            "R.elbow": at(235, 251) ? 44 : 29,
            headPitch: 15 + 4 * sine(3 * t),
            headYaw: t >= W[262] && t < W[280] ? -28 : 1,
            headRoll: sad ? 10 : 0,
          },
        );
        put(
          mum,
          -2.56,
          0,
          0,
          0.33,
          talk(265, 266) ? "laugh" : excited ? "confused" : "smile",
          { "L.shoulderPitch": 19 + 26 * e(262, 264), "L.elbow": 52, headPitch: 9, headYaw: 13 },
          1.11,
        );
      }
      if (arc) {
        // Level the receiving hand as the elbow gives way. The sole contact and
        // the caught figure move together, even while the child turns his head.
        shoulder.quaternion.premultiply(inward);
        wrist.getWorldQuaternion(palm.quaternion).invert().multiply(inward);
        support.getWorldPosition(hero.av.root.position);
        hero.av.root.position.y += y;
        hero.av.root.updateMatrixWorld(true);
      }
      if (bag)
        twins.forEach((v, i) =>
          put(
            v,
            ((i % 4) - 1.5) * 0.74,
            0.64 + 0.055 * sine(4 * t + i),
            0.79 - Math.floor(i / 4) * 0.8,
            0.17 * sine(i),
            ["shock", "confused", "sleepy", "smile"][i % 4],
            { headPitch: -27 + 8 * sine(t * 3 + i), "R.shoulderPitch": 54 + 32 * sine(7 * t + i) },
            0.175,
          ),
        );
      passengers.forEach((o, i) => {
        o.visible = at(110, 116);
        if (o.visible) {
          const v = audience[i];
          put(v, x + (i ? 2.55 : -2.55), y + 0.4 * sine(t + i), z - 1.5, 0, i ? "shock" : "smile", {
            "L.shoulderRoll": 43,
            "R.shoulderRoll": 42,
            "L.hipPitch": 25 * sine(7 * t),
          });
          o.position.copy(anchor(v));
        }
      });
      look.update(cam);
      const cap = anchor(owner),
        two = pos(owner, "R"),
        one = pos(owner, "L");
      const down = at(13, 16)
        ? 6 * (1 - e(13, 15))
        : at(39, 43)
          ? 5 * (1 - e(39, 40))
          : at(43, 49)
            ? 8 * e(45, 48)
            : at(58, 66)
              ? 7 * e(62, 65)
              : at(139, 151)
                ? 19 * e(141, 148)
                : at(159, 167)
                  ? 7 * (1 - e(159, 163))
                  : at(207, 213)
                    ? 22 * e(209, 213)
                    : 0;
      crane.update(t, cap.x, cap.z, cap.y + down, at(13, 16) || at(39, 49) || at(58, 66) || air || at(159, 167));
      pillow.visible = bolster;
      pillow.position.copy(two).lerp(one, 0.5);
      pillow.position.z -= 0.497;
      pillow.position.y += 0.077;
      dish.visible = spoon.visible = eat || at(167, 228) || arc;
      if (dish.visible) {
        const size = arc ? 0.156 : 1;
        dish.scale.setScalar(size);
        spoon.scale.setScalar(size);
        dish.position
          .copy(two)
          .add(new T.Vector3((0.337 + 0.106 * sip) * size, (0.036 - 0.105 * sip) * size, (0.092 - 0.16 * sip) * size));
        if (lift > 0) {
          const target = cap.clone().add(new T.Vector3(0, 0.49 * size, 0.03 * size));
          dish.position.lerp(target, lift);
          dish.position.z += 0.146 * Math.sin(Math.PI * lift);
        }
        dish.rotation.set(-0.21 * sip, 0, Math.PI * lift);
        spoon.position.copy(one);
        spoon.rotation.z = 0.41 * paddle - 0.51;
        spoon.rotation.x = 0.3 + 0.9 * paddle;
        spoon.visible = !arc || t < W[268];
        soup.visible = t < W[96] || at(151, 213);
        steam.forEach((o, i) => {
          const k = (t * 1.17 + i / 7) % 1;
          o.visible = eat && soup.visible;
          o.position.set(0.24 * sine(i * 7 + k * 4), 0.65 + k * 0.69, 0.24 * Math.cos(i));
          o.scale.set(0.69, 1.64, 1).multiplyScalar(0.59 + k);
          o.material.opacity = 0.32 * (1 - k);
        });
      }
      coin.visible = at(22, 24) || at(174, 178) || (arc && t >= W[262]);
      if (arc) {
        coin.position.copy(pos(mum, "L"));
        coin.position.y += 0.24;
        coin.scale.setScalar(0.5 * e(262, 264));
        coin.rotation.y = 0.24;
      } else {
        const a = at(22, 24) ? W[22] : W[174];
        coin.scale.setScalar(1);
        coin.position.set(0, (t < W[24] ? 22 : 21) + 1.26 - 2.25 * (t - a), t < W[24] ? 0 : 1);
        coin.rotation.y = (t - a) * 7;
      }
    },
  };
}
