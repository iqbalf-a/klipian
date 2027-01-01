import { cord } from "./rigging.ts";
import * as T from "three";
import { batch, hash, pi, v, type Kit } from "./forms.ts";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
export function swimmer(
  f: Kit,
  parent: T.Group,
  tone: string,
  fin: string,
  judge = false,
) {
  const { group, box, color, oval, ring, bar, drum } = f;
  const g = group(parent),
    skin = color(tone, 0.22),
    pearl = color("#fff1ce", 0.11),
    black = "#10182d";
  // Bilateral tapered cheeks, dorsal ridge, belly, gill plates and a forked tail.
  oval(g, [0, 0, -0.5], [1.08, 1, 1.94], skin);
  oval(g, [0, -0.38, -0.32], [1.02, 0.68, 1.74], pearl);
  oval(g, [0, 0.17, -1.95], [0.55, 0.52, 1.03], skin);
  const tail = group(g, [0, 0, -2.65]);
  for (const k of [-1, 1]) {
    oval(tail, [0, k * 0.46, -0.35], [0.135, 0.71, 0.32], fin).rotation.x =
      -k * 0.61;
    oval(g, [k * 0.87, -0.14, -0.02], [0.27, 0.59, 0.58], skin);
    for (let i = 0; i < 3; i++)
      oval(
        g,
        [k * 1.121, -0.09, 0.14 - i * 0.136],
        [0.024, 0.25 - i * 0.032, 0.027],
        black,
      ).rotation.x = -0.19;
    oval(g, [k * 0.55, 0.27, 0.937], [0.427, 0.465, 0.358], black);
    oval(g, [k * 0.55, 0.27, 0.97], [0.398, 0.429, 0.37], "#fffef5");
    oval(g, [k * 0.488, 0.28, 1.25], [0.245, 0.306, 0.144], black);
    oval(g, [k * 0.488 - 0.062, 0.395, 1.375], [0.074, 0.09, 0.046], "white");
    oval(
      g,
      [k * 0.498, 0.725, 1.064],
      [0.333, 0.072, 0.095],
      black,
    ).rotation.z = k * (judge ? 0.42 : -0.23);
    oval(g, [k * 0.767, -0.167, 0.86], [0.167, 0.082, 0.085], "#eb8672");
    for (let i = 0; i < 6; i++) {
      const x = i * 0.25;
      oval(
        g,
        [k * (0.97 - x * 0.32), 0.37, -0.59 - x],
        [0.061, 0.17, 0.072],
        fin,
      ).rotation.z = k * 0.41;
    }
  }
  for (let i = 0; i < 5; i++)
    oval(
      g,
      [0, 0.95 - i * 0.1, -0.43 - i * 0.31],
      [0.105, 0.55 - i * 0.076, 0.245],
      fin,
    ).rotation.x = -0.46;
  const lip = group(g, [0, -0.226, 1.36]);
  oval(lip, v(), [0.4, 0.15, 0.126], "#ffa22c");
  oval(lip, [0, -0.015, 0.05], [0.348, 0.081, 0.119], "#692830");
  const jaw = oval(lip, [0, -0.105, 0.036], [0.35, 0.089, 0.128], "#ffbb41");
  const arms = [-1, 1].map((k) => {
    const a = group(g, [k * 0.895, -0.24, -0.25]);
    oval(a, [k * 0.486, 0, 0], [0.762, 0.14, 0.44], skin);
    for (let j = 0; j < 3; j++)
      oval(a, [k * 0.86, 0.076, 0.175 * (j - 1)], [0.48, 0.054, 0.068], fin);
    return a;
  });
  if (judge) {
    box(g, [0, 1, 0.31], [1.75, 0.37, 1.35], "#132748", 0.14);
    box(g, [0, 0.88, 0.98], [1.94, 0.12, 1.22], "#243353");
    drum(g, [0, 1.22, 0.32], 0.15, 0.09, fin);
    for (const s of [-1, 1])
      ring(g, [s * 0.55, 0.28, 1.37], 0.468, 0.04, "#341f38");
    bar(g, [-0.115, 0.32, 1.37], [0.115, 0.32, 1.37], 0.04, black);
    box(g, [0, 1, 1.002], [0.42, 0.27, 0.03], fin);
  }
  return {
    g,
    tail,
    jaw,
    arms,
    move(t: number, talk = false) {
      tail.rotation.y = 0.48 * Math.sin(6 * t);
      jaw.position.y = -0.093 - (talk ? 0.195 * Math.abs(Math.sin(t * 15)) : 0);
      arms.forEach(
        (a, i) =>
          (a.rotation.z = (i ? 1 : -1) * (0.19 * Math.sin(t * 4) - 0.26)),
      );
    },
  };
}
export function reef(
  root: T.Group,
  f: Kit,
  look: ReturnType<typeof createSoft3D>,
) {
  const { group, box, oval, color, bar, drum, ring, mesh, board } = f,
    rocks = group(root),
    crowd = group(root);
  const lit = color("#67ffea", 0, 2),
    brass = color("#ffc22c", 0.48),
    navy = "#173165";
  const coral = ["#ff5475", "#ff9b30", "#ad65d4", "#12d3af", "#f87159"];
  const rockGeo = new T.DodecahedronGeometry(1, 0);
  for (let i = 0; i < 128; i++) {
    const a = i * 2.4;
    if (Math.cos(a) > 0.42) continue;
    const r = 12 + hash(i) * 27,
      y = hash(i + 515) * 18 - 12,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r;
    const stone = mesh(
      rocks,
      rockGeo,
      ["#337295", "#26568a", "#1b6786"][i % 3],
      [x, y - 9, z],
    );
    stone.scale.set(2 + hash(i) * 3, 11, 3);
    const plant = group(rocks, [x, y + 1, z]);
    plant.rotation.y = a;
    for (let j = -2; j <= 2; j++) {
      const h = hash(i * 5 + j) * 2 + 0.3;
      oval(
        plant,
        [j * 0.44, h * 0.5, 0],
        [0.29, h, 0.32],
        coral[i % 5],
      ).rotation.z = -j * 0.27;
      oval(plant, [j * 0.66, h * 1.45, 0], [0.09, 0.14, 0.09], lit);
    }
  }
  const slate = look.paint("#349faf", "tile", [8, 7]);
  drum(rocks, [0, -0.47, 0], 6, 0.9, slate, 5.1);
  ring(rocks, [0, -0.05, 0], 5.74, 0.087, lit).rotation.x = pi / 2;
  for (let i = 0; i < 44; i++) {
    const a = i * 2.4;
    if (Math.sin(a) > 0.35) continue;
    const r = 5.35 + hash(i) * 0.46;
    for (let j = -1; j <= 1; j++)
      oval(
        rocks,
        [Math.cos(a) * r + j * 0.2, 0.13, Math.sin(a) * r],
        [0.16, 0.46 + hash(i) * 0.54, 0.21],
        coral[i % 5],
      ).rotation.z = -j * 0.39;
  }
  // Two banks of the canyon, a break in the middle for the falling courier.
  // Batch nearby lines by current, sharing the same flexible mesh per group.
  const leaders = Array.from({ length: 5 }, () => cord(0.011, 16));
  const thread = color("#bde4d7", 0, 0.18);
  for (let i = 0; i < 1560; i++) {
    const row = Math.floor(i / 60),
      a = (((i % 60) + 0.45 * (row % 2)) * pi) / 30,
      r = 9 + 1.58 * row;
    if (Math.cos(a) > 0.45) continue;
    const p = group(crowd, [
      Math.sin(a) * r,
      0.82 + row * 0.49,
      Math.cos(a) * r,
    ]);
    p.rotation.y = a + pi;
    const c = coral[(i * 73 + row) % 5];
    oval(p, v(), [0.39, 0.376, 0.68], c);
    oval(p, [0, -0.15, 0.12], [0.352, 0.25, 0.56], "#fef7bd");
    for (const k of [-1, 1]) {
      oval(p, [k * 0.184, 0.1, 0.49], [0.15, 0.15, 0.14], "white");
      oval(p, [k * 0.165, 0.117, 0.59], [0.089, 0.1, 0.075], navy);
      oval(p, [0, k * 0.162, -0.719], [0.093, 0.257, 0.16], c).rotation.x =
        -k * 0.66;
    }
    oval(p, [0.35, 0, 0.18], [0.24, 0.11, 0.18], c);
    bar(p, [0.49, -0.27, 0.32], [0.49, 2.65, 0.97], 0.034, navy);
    oval(p, [0.49, 2.65, 0.97], [0.053, 0.08, 0.056], brass);
    if (i < 120) {
      mesh(
        p,
        leaders[i % leaders.length].shape,
        thread,
        [0.49, 2.65, 0.97],
        false,
      );
      drum(p, [0.452, 0.19, 0.35], 0.11, 0.118, brass).rotation.z = pi / 2;
    }
    box(
      p,
      [0, -0.77, -0.2],
      [0.18 + 2 * r * Math.sin(pi / 60), 0.76, 1.75],
      i % 2 ? "#225586" : "#204672",
      0,
    );
  }
  // Low-detail instances for the opposing banks of anglers.
  const small = new T.SphereGeometry(1, 9, 7);
  for (const bank of crowd.children) {
    for (const part of bank.children)
      if (part instanceof T.Mesh) {
        if (part.geometry.type === "SphereGeometry") part.geometry = small;
        part.castShadow = false;
      }
  }
  function drift(t: number) {
    leaders.forEach((line, i) =>
      line.bend(v(), [0.14 * i - 0.3, 9.35, 0.57], t + i * 0.31, {
        drift: 0.35 * Math.sin(t * 0.91 + i),
        sag: 0,
        ripple: 0.19,
      }),
    );
  }
  drift(0);
  batch(crowd);
  for (const bank of [...crowd.children])
    if (!bank.children.length && bank instanceof T.Group)
      bank.removeFromParent();
  batch(rocks);
  const table = group(root);
  for (const k of [-1, 1]) {
    box(table, [k * 1.7, 0.48, 0], [0.28, 1.02, 1.28], navy);
    box(table, [k * 1.7, 0.19, 0], [0.4, 0.14, 1.59], brass);
  }
  box(table, [0, 0.86, 0], [4.78, 0.26, 1.76], navy, 0.11);
  box(table, [0, 1, 0], [4.67, 0.09, 1.72], "#ffda7c");
  for (let j = 0; j <= 80; j++)
    box(
      table,
      [1.8 - j * 0.045, 1.055, 0.728],
      [0.013, 0.018, j % 5 ? 0.12 : 0.29],
      j === 0 ? "#f11a34" : navy,
      0,
    );
  box(table, [1.8, 1.056, 0], [0.047, 0.021, 1.74], "#ea1936");
  box(table, [-1.83, 1.4, 0], [0.108, 0.83, 1.72], "#df463f");
  const result = board(
      table,
      [0, 0.65, 0.9],
      2.47,
      0.62,
      ["1,47 m"],
      "#074c54",
      "#81ffac",
    ),
    start = board(
      table,
      [0, 0.65, 0.9],
      2.47,
      0.62,
      ["1,50 m"],
      "#611e47",
      "#ffdf48",
    );
  const sign = group(root, [0, 6.54, -5.6]);
  box(sign, v(), [7.86, 3.07, 0.33], brass, 0.17);
  board(
    sign,
    [0, 0, 0.18],
    7.61,
    2.83,
    ["DI BAWAH 1,5 M", "WAJIB DILEPAS"],
    "#102448",
  );
  for (const k of [-1, 1])
    bar(sign, [k * 3.32, -1, 0], [k * 3.32, -7, 0], 0.105, navy);
  const tuna = [
    swimmer(f, root, "#1978b4", "#ffb416"),
    swimmer(f, root, "#2552a0", "#ff8e22"),
  ];
  const judge = swimmer(f, root, "#ce4533", "#fcd622", true);
  const bubbles = group(root),
    bubbleMat = new T.MeshPhysicalMaterial({
      color: "#a5f6ff",
      transparent: true,
      opacity: 0.24,
      roughness: 0.09,
      metalness: 0.33,
      depthWrite: false,
    });
  const foam = new T.InstancedMesh(
    new T.SphereGeometry(1, 9, 7),
    bubbleMat,
    370,
  );
  bubbles.add(foam);
  foam.frustumCulled = false;
  const beams = group(root);
  const rayMat = new T.MeshBasicMaterial({
    color: "#6deaff",
    transparent: true,
    opacity: 0.034,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  for (let i = 0; i < 22; i++) {
    const ray = mesh(
      beams,
      new T.CylinderGeometry(0.18, 1.3 + hash(i), 49, 9),
      rayMat,
      [hash(i) * 51 - 25, 9, -6 - hash(i + 451) * 20],
      false,
    );
    ray.rotation.z = -0.27;
  }
  const tmp = new T.Object3D();
  return {
    rocks,
    crowd,
    table,
    judge,
    sign,
    tuna,
    foam,
    beams,
    update(t: number, done: boolean) {
      if (crowd.visible) drift(t);
      result.visible = done;
      start.visible = !done;
      beams.position.x = Math.sin(t * 0.35);
      for (let i = 0; i < 370; i++) {
        const s = 0.026 + 0.116 * hash(i * 21);
        tmp.position.set(
          hash(i + 30) * 27 - 13.5 + 0.38 * Math.sin(i + t),
          ((hash(i) * 25 + t * (0.94 + s * 11)) % 25) - 6,
          hash(i + 24) * 14 - 11,
        );
        tmp.scale.setScalar(s);
        tmp.updateMatrix();
        foam.setMatrixAt(i, tmp.matrix);
      }
      foam.instanceMatrix.needsUpdate = true;
    },
  };
}
