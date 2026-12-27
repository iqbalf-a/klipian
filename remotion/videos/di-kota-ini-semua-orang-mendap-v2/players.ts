import * as T from "three";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import { createHero, createNpc, type NpcHair, type NpcOutfit } from "../../src/blocky/wardrobe.ts";
import { label, walk, PS, person } from "../../src/blocky/kit.ts";
import { ACCESSORIES, FACES } from "../../src/blocky/r15.ts";
import words from "./words.json" with { type: "json" };
import { W, PEOPLE, pilots, point, placeOf, ramp, slide, loc, stillTime, hits } from "./cast.ts";
import { ball, disc, box, group, ring, mark, gem, light, steel, halo, tau, rand, flecks, wire } from "./forms.ts";
import { door } from "./heavens.ts";
const sin = Math.sin;
// Keep the raised eyebrow throughout the question. Only the mouth follows the words.
const questionWords = words.slice(269, 276);
for (const step of [1, 2, 3]) {
  FACES[`bintangAsk${step}`] = (g, size, glance) => {
    FACES.confused(g, size, glance);
    g.clearRect(0, size / 2, size, size / 2);
    g.fillStyle = "#000";
    g.beginPath();
    g.ellipse(size * 0.5, size * 0.69, size * (0.12 - step * 0.01), size * (0.019 + step * 0.017), 0, 0, tau);
    g.fill();
  };
}
type Look = ReturnType<typeof createSoft3D>;
type Actor = ReturnType<typeof createHero>;
const wardrobe: Record<string, [NpcHair, NpcOutfit]> = {
  ember: [1, "B07"], delay: [5, "B03"], sneeze: [3, "B14"], child: ["A", "B06"],
  mayor: [13, "B20"], teacher: [8, "B18"],
  ruby: [10, "B04"], frost: [6, "B13"], atlas: [19, "B10"],
  // The front rows, shop window and the run to the bunker. Keep one model per person, even in the wide shots.
  folk0: [2, "B16"], folk1: [12, "B15"], folk2: [4, "B02"], folk3: [9, "B17"],
  folk4: [7, "B09"], folk6: [15, "B19"], folk7: ["B", "B06"], folk8: [17, "B01"],
  folk9: [16, "B14"], folk11: [20, "B16"],
};
const capes: Record<string, string> = { ruby: "#991e44", frost: "#247fc6", atlas: "#5536a5" };

// The catalog adds standard materials after look.person has converted the rig.
// Use the sleeve's actual Soft 3D shader and fill uniform, leaving ink and emissive effects alone.
function matchSleeve(a: Actor, target: T.Object3D) {
  const arm = a.wardrobeAnchors().shoulder.R.children.find((o) => o instanceof T.SkinnedMesh);
  if (!(arm instanceof T.SkinnedMesh) || !(arm.material instanceof T.MeshStandardMaterial))
    throw new Error("Missing Soft 3D sleeve");
  const shade = arm.material.onBeforeCompile;
  target.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    for (const m of [o.material].flat())
      if (m instanceof T.MeshStandardMaterial && m.onBeforeCompile === T.Material.prototype.onBeforeCompile)
        m.onBeforeCompile = shade;
  });
}

function distant(look: Look, i: number, skin: string) {
  const color = ["#33548a", "#547369", "#9c283f", "#d9c2a0", "#466589", "#128581", "#a71631"][i % 7];
  return look.actor(person(i + 9, "smile", {
    skin,
    hair: { style: ["jambul", "cepak", "belah tengah", "mangkok", "gondrong"][i % 5], color: ["#291618", "#191925", "#542a20", "#341a18"][i % 4] },
    outfit: {
      torso: { kind: "plain", color },
      sleeves: { color: i % 3 ? color : "#eeeae0", length: i % 2 ? 1 : 0.46 },
      legs: { color: ["#242839", "#544137", "#495472"][i % 3], shoes: "#202431" },
    },
  }));
}

export function makePlayer(look: Look, w: string, i: number) {
  const skin = ["#ffd0a0", "#be7753", "#d99363", "#f1ae76", "#ffca8e"][i % 5];
  const style = wardrobe[w];
  const a = w === "hero" ? createHero(look) : style
    ? createNpc(look, { hair: style[0], outfit: style[1], skin })
    : distant(look, i, skin);
  const { head, torso } = a.wardrobeAnchors();
  // Fit the fringe just above the animated eyebrows, pivoting about the crown.
  const lift = w === "hero" ? 0.18 : w === "frost" ? 0.17 : ["ruby", "mayor", "ember"].includes(w) ? 0.1 : 0;
  if (lift) {
    const hair = head.getObjectByName("hair-" + (style?.[0] ?? 14))!;
    hair.rotation.x = -lift;
    hair.position.set(0, 1.12 * (1 - Math.cos(lift)), 1.12 * Math.sin(lift));
  }
  if (w === "mayor") {
    const sash = group(torso, 0, 1.01, 0.607);
    sash.rotation.z = -0.75;
    box(sash, steel("#fcd265"), 0, 0, 0, 0.32, 2.11, 0.052, 0.022);
    box(sash, steel("#a91830"), 0, 0, 0.029, 0.245, 2.1, 0.033, 0.014);
    const badge = disc(sash, steel("#ffce50"), 0, 0.52, 0.082, 0.153, 0.055);
    badge.rotation.x = Math.PI / 2;
  }
  if (w === "teacher") {
    const glasses = ACCESSORIES.kacamata.build("#351830");
    glasses.position.z = 0.035;
    head.add(glasses);
  }
  // The cape hinge follows the upper back when kneeling and stays clear of the collar and hair.
  const drape = pilots.includes(w) ? group(torso, 0, 1.59, -0.65) : null;
  if (drape) {
    box(drape, steel(capes[w], 0.8), 0, -1.39, 0, 2.21, 2.89, 0.18);
    box(drape, steel("#ffc85b"), 0, -2.67, 0, 2.22, 0.16, 0.21);
    gem(drape, light("#fff1af"), 0, -1.32, -0.2, 0.37);
  }
  if (style || w === "hero") matchSleeve(a, a.root);
  a.root.scale.setScalar(PS);
  return { w, a, drape };
}

export function players(root: T.Group, soft: T.Object3D[]) {
  const look = createSoft3D();
  const all = ["hero", ...PEOPLE].map((w, i) => {
    const player = makePlayer(look, w, i);
    root.add(player.a.root);
    return player;
  });
  const gold = steel("#ffb536", 0.31, 0.56),
    cream = steel("#ffdfa9"),
    cocoa = steel("#603022"),
    berry = steel("#ea284c"),
    wax = steel("#fff1bf"),
    fire = light("#ff9f16", 4);
  const cake = group(root);
  disc(cake, gold, 0, 0.045, 0, 0.65, 0.06, 0.55);
  disc(cake, cream, 0, 0.102, 0, 0.61, 0.07);
  for (let i = 0; i < 4; i++) disc(cake, i % 2 ? cream : cocoa, 0, 0.18 + 0.081 * i, 0, 0.466, 0.088);
  for (let i = 0; i < 12; i++) {
    const x = Math.cos((tau * i) / 12) * 0.39,
      z = sin((tau * i) / 12) * 0.39;
    ball(cake, i % 2 ? berry : wax, x, 0.498, z, 0.079);
    ball(cake, cream, x, 0.391, z, 0.095).scale.y = 1.37 + rand(i);
  }
  const stem = group(cake, 0, 0.47, 0);
  disc(stem, berry, 0, 0.214, 0, 0.047, 0.43);
  for (let i = 0; i < 4; i++) ring(stem, wax, 0, 0.08 + i * 0.09, 0, 0.048, 0.014).rotation.x = 1.57;
  const flame = ball(cake, fire, 0, 1, 0, 0.061),
    flameGlow = halo(cake, "#ff8a0c", 0.84, 0, 1, 0, 0.49);
  soft.push(flameGlow);
  const finger = group(root),
    skin = steel(all[0].a.def.skin);
  box(finger, skin, 0, 0, 0, 0.39, 0.31, 0.3, 0.11);
  for (let i = 0; i < 4; i++) {
    const digit = group(finger, (i - 1.5) * 0.095, 0.11, 0);
    digit.rotation.x = i === 0 ? 0 : 1.36;
    for (let k = 0; k < 3; k++) box(digit, skin, 0, 0.06 + 0.119 * k, 0, 0.091, 0.135, 0.12, 0.041);
  }
  box(finger, skin, -0.207, 0.032, 0.078, 0.149, 0.27, 0.15, 0.071).rotation.z = 0.56;
  matchSleeve(all[0].a, finger);
  const emblem = mark(finger, light("#ffbb22", 1.86), 0.124);
  emblem.position.set(-0.04, -0.045, 0.173);
  const book = group(root);
  box(book, steel("#1b8b74"), 0, 0, 0, 0.95, 1.15, 0.19);
  box(book, wax, 0, 0, 0.092, 0.87, 1.04, 0.031);
  for (let i = -4; i <= 4; i++) {
    box(book, steel("#73bccc"), i * 0.09, 0, 0.117, 0.008, 1, 0.01);
    box(book, steel("#73bccc"), 0, i * 0.104, 0.117, 0.86, 0.01, 0.01);
  }
  box(book, label("2 + 3", "#f8eed0", "#152753", 256, 112), 0, 0, 0.132, 0.86, 0.38, 0.03);
  const little = door(root);
  little.g.position.set(5.7, 2.21, -5.32);
  little.g.rotation.y = -0.31;
  little.g.scale.setScalar(1.89);
  const torch = group(root),
    plume = group(torch),
    orange = light("#ff2c04", 2.25),
    amber = light("#ff6508", 2.19);
  const sparks = flecks(plume, light("#ffb733", 3.8), 58, new T.SphereGeometry(1, 8, 7));
  const tongues = [orange, amber, light("#ffb51c", 2.38)].map((m) => flecks(plume, m, 76, new T.SphereGeometry(1, 9, 7)));
  const heat = halo(torch, "#ff5222", 4, 0, 0.85, 0, 0.67);
  soft.push(heat);
  const flash = new T.PointLight("#ff7b39", 0, 6, 1.8);
  torch.add(flash);
  const spark = group(root);
  soft.push(spark);
  gem(spark, fire, 0, 0, 0, 0.29);
  ring(spark, gold, 0, 0, 0, 0.36, 0.038);
  halo(spark, "#ffb745", 2.5);
  const rain = group(root),
    tails = flecks(rain, fire, 85, new T.OctahedronGeometry(1));
  soft.push(rain);
  const ice = group(root),
    frozen = new T.MeshStandardMaterial({
      color: "#5fdfff",
      emissive: "#1f93d8",
      emissiveIntensity: 0.72,
      metalness: 0.28,
      roughness: 0.18,
    }),
    cool = light("#73faff", 2.7);
  const shard = disc(ice, cool, 0, 0, 0, 0.12, 1, 0.07);
  const chill = Array.from({ length: 19 }, (_, i) => {
    const q = group(ice);
    q.rotation.set(0.43 + (rand(i) - 0.5) * 0.74, rand(657 + i) * 1.2, (rand(75 + i) - 0.5) * 1.53);
    const h = 2.7 + 4 * rand(i + 201);
    gem(q, frozen, 0, h * 0.49, 0, 1).scale.set(0.33, h * 0.52, 0.32);
    wire(
      q,
      cool,
      [
        [0, 0, 0.2],
        [0.11, h * 0.57, 0.41],
        [0, h, 0.07],
      ],
      0.067,
    );
    for (const s of [-1, 1]) {
      const branch = group(q, 0, h * 0.45, 0);
      branch.rotation.z = s * 0.7;
      gem(branch, cool, 0, h * 0.2, 0, 1).scale.set(0.105, h * 0.21, 0.11);
    }
    return q;
  });
  const glowHand = group(root),
    small = halo(glowHand, "#00ffe3", 0.8, 0, 0, 0, 0.82);
  soft.push(small);
  const source = gem(glowHand, fire, 0, 0, 0, 0.14);
  const trail = group(root),
    jets = pilots.map(() => group(trail));
  for (const p of jets)
    for (const x of [-0.3, 0.3]) {
      const q = ball(p, cool, x, -3.6, 0, 0.168);
      q.scale.y = 22;
    }
  soft.push(trail);
  const anchor = (i: number, s: "L" | "R") => all[i].a.handAnchor(s).getWorldPosition(new T.Vector3());
  return {
    dispose: look.dispose,
    update(t: number, cam: T.Camera, fill: number, fx: boolean) {
      const place = loc(t),
        town = place === "town",
        air = place === "air",
        hall = place === "hall",
        time = stillTime(t);
      look.fill.value = fill;
      const gesture = point(t),
        spin = ramp(t, W[172], W[174]) * tau;
      const surprise = hits.reduce((k, h) => Math.max(k, ramp(t, h - 0.28, h) * (1 - ramp(t, h, h + 0.68))), 0);
      all.forEach(({ a, w, drape }, i) => {
        const state = placeOf(w, t),
          human = i === 0,
          pilot = pilots.indexOf(w);
        a.root.visible = state.visible;
        if (!state.visible) return;
        a.root.position.set(...state.p);
        a.root.rotation.set(0, state.ry, 0);
        const phase = time * 2.09 + i * 1.67,
          breath = 2.3 * sin(phase);
        let face = t < W[68] ? "smile" : t < W[215] ? "shock" : "happy";
        const pose: Record<string, number> = {
          headYaw: 5 * sin(phase * 0.7),
          headPitch: t >= W[58] && t < W[203] ? -17 : 0,
          "R.elbow": 10 + breath,
          "L.elbow": 10 - breath,
        };
        if (human) {
          face =
            t < W[61]
              ? "happy"
              : t < W[68]
                ? "sleepy"
                : t < W[138]
                  ? "confused"
                  : t < W[154]
                    ? "angry"
                    : t < W[192]
                      ? "smile"
                      : t < W[237]
                        ? "shock"
                        : t < W[269]
                          ? "happy"
                          : t < W[276]
                            ? "confused"
                            : t < W[294]
                              ? "laugh"
                              : t < W[301]
                                ? "confused"
                                : "shock";
          if (t >= W[150] && t < W[154] && sin(t * 31) > 0) face = "shock";
          const tap = sin(time * 7) * ramp(t, W[58], W[61]) * (1 - ramp(t, W[66], W[68]));
          Object.assign(pose, {
            "L.shoulderPitch": 26 + 78 * gesture + 21 * sin(spin),
            "L.elbow": 57 - 19 * gesture + tap * 7,
            "L.shoulderRoll": 8 + 19 * gesture + 24 * slide(t) + 11 * (1 - Math.cos(spin)),
            "R.shoulderPitch": 24,
            "R.elbow": 58,
            "R.shoulderRoll": 2,
            headRoll: face === "confused" ? 9 : 0,
            headPitch: t >= W[138] && t < W[147] ? 16 : t >= W[58] && t < W[226] ? -12 : t < W[53] ? 5 : -4,
          });
          if (t >= W[264] && t < W[276]) {
            const lookUp = ramp(t, W[269] - 0.38, W[269] + 0.18);
            pose.headYaw = 2;
            pose.headRoll = 0;
            pose.headPitch = -4 - 4 * lookUp;
            if (t >= W[269] - 0.48) face = "confused";
            const word = questionWords.find(({ a, b }) => t >= a && t < b);
            if (word) {
              const opening = Math.round(3 * sin(Math.PI * (t - word.a) / (word.b - word.a)));
              if (opening) face = `bintangAsk${opening}`;
            }
          }
          if (hall || t >= W[279])
            Object.assign(pose, { "L.shoulderPitch": 11, "R.shoulderPitch": 4, "R.elbow": 10, "L.elbow": 14, headYaw: 7 });
          if (t >= W[279] && !hall) {
            a.root.position.y += town ? 5 * ramp(t, W[281], W[283]) : 0;
            pose["L.shoulderPitch"] = 147;
            pose["R.knee"] = 43;
            a.root.rotation.x = 0.52;
          }
        } else if (i === 1 || i === 2 || i === 3 || i === 4) {
          const h = [0, W[19], W[24], W[32], W[43]][i],
            q = ramp(t, h - 0.75, h - 0.03) * (1 - ramp(t, h + 0.83, h + 1.32));
          pose["L.shoulderPitch"] = i === 2 ? 0 : q * 48;
          pose["L.elbow"] = 15 + q * 47;
          pose["R.shoulderPitch"] = i === 2 ? 123 * q : 63 * q;
          pose["R.shoulderRoll"] = q * 26;
          if (i === 4 && t < W[15]) {
            const spread = ramp(t, W[14] - 0.29, W[14] + 0.04) * (1 - ramp(t, W[14] + 0.45, W[15]));
            pose["R.shoulderRoll"] = pose["L.shoulderRoll"] = 63 * spread;
            if (spread > 0.5) face = "laugh";
          }
          if (i === 1 && t >= W[232] && t < W[235]) {
            pose["L.shoulderPitch"] = 37;
            pose["L.elbow"] = 57;
          }
          if (i === 3) {
            pose.headPitch = -22 * ramp(t, W[26], W[29]) + 49 * ramp(t, h - 0.09, h + 0.13) - 26 * ramp(t, h + 0.18, h + 0.84);
            if (t >= W[26] && t < W[33]) face = t < h ? "grimace" : "laugh";
          } else if (q > 0.1) face = t < h ? "angry" : "laugh";
        } else if (i === 5) {
          const q = ramp(t, W[84], W[88]);
          pose["R.shoulderRoll"] = 78 * q;
          pose["L.shoulderPitch"] = 132 * q;
          pose.headPitch = -11 + 10 * q;
          if (t >= W[89] && t < W[92]) face = sin(t * 34) > 0.2 ? "grimace" : "shock";
          if (t >= W[100]) {
            pose["L.shoulderPitch"] = 14;
            pose["R.shoulderRoll"] = 0;
          }
        } else if (i === 6) {
          pose.headPitch = 0;
          pose["R.shoulderPitch"] = 33;
          pose["R.elbow"] = 58;
          pose["L.shoulderPitch"] = 48 + 32 * sin(t * 8);
          face = "happy";
          if (hall && t < W[295]) a.root.visible = false;
          if (hall && t >= W[296] && t < W[299])
            Object.assign(pose, { "L.hipPitch": 23 * sin(10 * t), "R.hipPitch": -23 * sin(10 * t) });
        } else if (pilot >= 0) {
          const up = ramp(t, W[106] - 0.34, W[106] + 0.18),
            down = ramp(t, W[201] - 0.16, W[202] + 0.23),
            load = ramp(t, W[105] - 0.34, W[105] + 0.07) * (1 - up);
          face = down > 0.5 ? "sad" : air && t > W[123] ? "grimace" : "angry";
          const brace = air && pilot === 2;
          Object.assign(pose, {
            "L.shoulderPitch": up * (brace ? 151 : air && pilot === 0 ? 121 : 145) * (1 - down),
            "R.shoulderPitch": up * (pilot === 0 ? 30 : brace ? 151 : 126) * (1 - down),
            "R.knee": down * 94 + 45 * load,
            "L.knee": down * 91 + 45 * load,
            "R.hipPitch": down * 88 + 23 * load,
            "L.hipPitch": 23 * load,
            rootY: -1.08 * down - 0.15 * load,
            headPitch: -18 + 43 * down,
            torsoPitch: down * 11,
          });
          if (air && pilot === 2) {
            a.root.position.y -= 2.9 * ramp(t, W[126], W[132]);
            pose["R.shoulderPitch"] = pose["L.shoulderPitch"] = 151 - 13 * ramp(t, W[124], W[125] + 0.22);
            pose["R.elbow"] = pose["L.elbow"] = 9 + 23 * ramp(t, W[124], W[125] + 0.22);
          }
          if (drape) drape.rotation.x = 0.15 + 0.13 * sin(phase) + 0.62 * up * (1 - down);
          jets[pilot].position.copy(a.root.position);
        } else {
          const react = ramp(time, W[71] - 0.9 + rand(i), W[71] + rand(i)),
            q = sin(phase * 0.6);
          pose.headYaw = 14 * q;
          pose.headPitch = -8 - 14 * react;
          pose["L.shoulderPitch"] = 25 + 22 * q + 60 * react;
          pose["R.shoulderRoll"] = 8 + 62 * surprise;
          if (t < W[68]) face = ["wink", "laugh", "smile", "happy"][i % 4];
          if (state.ry > 1.8) Object.assign(pose, walk(-state.p[2] * 3.1));
          if (t >= W[158] && t < W[161]) {
            pose["R.shoulderRoll"] = 22;
            face = "shock";
          }
        }
        if (w === "hero" && !hall && (t < W[147] || (t > W[182] && t < W[235]) || (t > W[244] && t < W[279]))) {
          pose["L.shoulderPitch"] = 14;
          pose["L.elbow"] = 42;
          pose["L.shoulderRoll"] = 2;
        }
        a.setPose(pose);
        a.setExpression(face, Math.abs(t - W[68]) < 0.22 || Math.abs(t - W[89]) < 0.2 ? 1 : 0);
        a.root.updateMatrixWorld(true);
      });
      look.update(cam);
      cake.visible = town && t < W[279];
      finger.visible = town && t < W[279];
      const left = anchor(0, "L"),
        right = anchor(0, "R");
      cake.position.copy(right);
      cake.position.y += 0.025;
      finger.position.copy(left);
      finger.rotation.set(0.9 * (1 - gesture), 0, -0.18 * slide(t) + spin);
      const length = 1 - 0.96 * ramp(t, W[53], W[145]);
      stem.scale.y = length;
      flame.position.y = 0.55 + 0.43 * length;
      flame.scale.set(1, 1.72 + 0.31 * sin(t * 41), 1);
      flameGlow.position.y = flame.position.y;
      flame.visible = flameGlow.visible = t < W[145];
      book.visible = all[6].a.root.visible;
      book.position.copy(anchor(6, "R"));
      book.rotation.y = -0.19;
      little.g.visible = town && t >= W[45] && t < W[58];
      little.turn(t);
      torch.visible = fx && town && ((t >= W[18] - 0.08 && t < W[20]) || (t >= W[232] && t < W[235]));
      if (torch.visible) {
        torch.position.copy(anchor(1, "L"));
        torch.position.x += 0.28;
        torch.position.y += 0.03;
        const power = t < W[20] ? ramp(t, W[18] - 0.1, W[19] + 0.1) * (1 - ramp(t, W[19] + 0.69, W[20])) : 0.6;
        flash.intensity = power * 2.1;
        plume.scale.setScalar(power);
        sparks((i, o) => {
          const u = (rand(i) + t * 1.51) % 1;
          o.position.set(0.81 * Math.cos(i * 2.83) + 0.14 * u, u * 3.45, 0.71 * sin(i * 2.83));
          o.scale.set(0.034, 0.15, 0.038).multiplyScalar(1 - u * 0.75);
          o.rotation.z = 0.32 * sin(i + t * 4);
        });
        tongues.forEach((emit, j) =>
          emit((i, o) => {
            const a = (t * (1.2 + rand(i)) + rand(i + 150)) % 1;
            o.position.set(
              (rand(i) * 2 - 1) * (0.42 - 0.128 * j) + 0.22 * sin(7 * a + 5 * t) * a + 0.27 * a - 0.067 * j,
              a * (2.69 - 0.71 * j),
              0.44 * (rand(i + 400) - 0.5) + j * 0.126,
            );
            o.rotation.z = 0.38 * sin(a * 5 + 5 * t);
            o.scale.set(0.184 - 0.045 * j, 0.53 - 0.038 * j, 0.164 - 0.039 * j).multiplyScalar((1 - a) * 1.19);
          }),
        );
      }
      const gift = t < W[15] ? W[14] : t < W[45] ? W[43] : W[232];
      spark.visible = town && t >= gift - 2.59 && t < gift + 0.44;
      const u = ramp(t, gift - 2.4, gift - 0.09);
      spark.position.set(-2.69 + 2 * (1 - u) + 1.02 * sin(Math.PI * u) ** 0.5, 1.99 + 12 * (1 - u), -1.68);
      spark.scale.setScalar(1 - ramp(t, gift - 0.19, gift + 0.23));
      spark.rotation.y = t * 3;
      rain.visible = fx && spark.visible;
      tails((i, o) => {
        const k = rand(i);
        o.position.copy(spark.position);
        o.position.y += k * 3.4;
        o.position.x += k * 0.84 + 0.19 * sin(i + t * 2);
        o.position.z += 0.37 * Math.cos(i);
        o.scale.setScalar(0.12 * (1 - k) * spark.scale.x);
      });
      ice.visible = fx && air && t >= W[115] - 0.14 && t < W[117];
      ice.position.set(1.14, 3.82, 1.35);
      if (ice.visible) {
        const hand = anchor(8, "L").sub(ice.position);
        shard.position.copy(hand).multiplyScalar(0.5);
        shard.scale.y = hand.length();
        shard.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), hand.normalize());
        chill.forEach((q, i) => q.scale.setScalar(ramp(t, W[115] - 0.15 + rand(i) * 0.21, W[116] + 0.29)));
      }
      glowHand.visible = town && fx && gesture > 0.85;
      finger.updateMatrixWorld(true);
      glowHand.position.copy(finger.localToWorld(new T.Vector3(-0.14, 0.53, 0)));
      source.scale.setScalar(t > W[239] ? 2.44 : 0.53);
      trail.visible = town && fx && t >= W[106] && t < W[109];
    },
  };
}
