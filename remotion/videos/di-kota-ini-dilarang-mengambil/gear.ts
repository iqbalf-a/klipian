import * as T from "three";
import { cord } from "./rigging.ts";
import { pi, v, type Kit } from "./forms.ts";
import { swimmer } from "./reef.ts";
export function gear(root: T.Group, f: Kit) {
  const { box, group, color, ring, bar, drum, oval, mesh, art, board } = f;
  const steel = color("#c4e0ef", 0.68),
    navy = "#10253b",
    red = "#d62626";
  const bills = [0, 1].map((i) => {
    const m = art(768, 364, (c) => {
      c.fillStyle = "#ff9394";
      c.fillRect(0, 0, 768, 364);
      c.strokeStyle = "#b6183c";
      c.lineWidth = 11;
      c.strokeRect(15, 15, 738, 334);
      for (let i = 0; i < 20; i++) {
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(545, 190, 146, 64, i * 0.157, 0, pi * 2);
        c.stroke();
      }
      c.fillStyle = "#871c3e";
      c.font = "900 98px Arial";
      c.fillText("100000", 45, 130);
      c.font = "bold 40px Arial";
      c.fillText("RUPIAH", 50, 190);
      c.fillStyle = "#cf2445";
      c.fillRect(690, 25, 34, 314);
      c.fillStyle = "#fff3b3";
      c.font = "900 80px Arial";
      c.fillText("100", 495, 215);
      c.fillStyle = "#ba2040";
      c.font = "bold 29px monospace";
      c.fillText("IKN 0" + (1370 + i), 52, 308);
    });
    const g = group(root);
    const shape = new T.PlaneGeometry(1.24, 0.57, 24, 2);
    const note = mesh(g, shape, m, v());
    note.frustumCulled = false;
    return {
      g,
      bend(q: number, t: number) {
        const pos = shape.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const u = (j % 25) / 24 - 0.5,
            a = u * 5.94 * q,
            rad = 0.21 + 0.012 * i;
          pos.setXYZ(
            j,
            q < 0.001 ? 1.24 * u : (rad * Math.sin(a)) / q,
            (0.5 - Math.floor(j / 25) / 2) * 0.57 * (1 - 0.49 * q),
            q < 0.001
              ? 0.024 * Math.cos(8 * u + t * 4)
              : (rad * (Math.cos(a) - 1)) / q,
          );
        }
        pos.needsUpdate = true;
        shape.computeVertexNormals();
      },
    };
  });
  const pots = group(root);
  for (let i = -1; i <= 1; i++) {
    const p = group(pots, [i * 1.21, 0, i === 0 ? 0.17 : 0]);
    p.scale.setScalar(i === 0 ? 1.05 : 0.74);
    drum(p, v(), 0.54, 0.69, steel, 0.47);
    ring(p, [0, 0.345, 0], 0.532, 0.041, navy).rotation.x = pi / 2;
    oval(p, [0, 0.37, 0], [0.532, 0.116, 0.532], red);
    drum(p, [0, 0.5, 0], 0.112, 0.11, navy);
    for (const k of [-1, 1])
      box(p, [k * 0.605, 0.21, 0], [0.296, 0.11, 0.15], navy);
  }
  const milk = group(root);
  box(milk, v(), [0.68, 1.03, 0.56], "#f9f7dc");
  box(milk, [0, -0.37, 0], [0.703, 0.29, 0.585], "#20a8d2");
  for (const k of [-1, 1])
    box(
      milk,
      [0, 0.611, k * 0.132],
      [0.68, 0.354, 0.056],
      "#1d92cd",
    ).rotation.x = -k * 0.885;
  box(milk, [0, 0.766, 0], [0.68, 0.11, 0.049], navy);
  board(milk, [0, 0.179, 0.295], 0.674, 0.473, ["SUSU", "TINGGI"], "#0062b2");
  for (const k of [-1, 1])
    bar(milk, [0, -0.22, 0.32], [k * 0.11, -0.34, 0.32], 0.035, "white");
  bar(milk, [0, -0.24, 0.32], [0, -0.49, 0.32], 0.037, "white");
  const pole = group(root);
  bar(pole, [0, -0.42, 0], [0, 0.47, 0], 0.078, navy);
  bar(pole, [0, 0.37, 0], [0, 3.38, 0], 0.034, "#e56b21");
  drum(pole, [0.117, 0.22, 0], 0.143, 0.16, steel).rotation.z = pi / 2;
  for (const k of [-1, 1]) {
    drum(pole, [0.117 + k * 0.085, 0.22, 0], 0.166, 0.021, red).rotation.z =
      pi / 2;
  }
  const crank = group(pole, [0.215, 0.22, 0]);
  bar(crank, v(), [0.041, 0.11, 0.064], 0.025, navy);
  bar(crank, [0.041, 0.11, 0.064], [0.119, 0.11, 0.064], 0.039, navy);
  const winding = color("#ffdf8c", 0.17, 0.13);
  for (let n = 0; n < 10; n++) {
    ring(
      pole,
      [0.051 + n * 0.0145, 0.22, 0],
      0.143,
      0.008,
      winding,
    ).rotation.y = pi / 2;
  }
  // Feed the reel through guides normal to the shaft and use the final eye as the anchor.
  const tip = v(0, 3.345, 0.105);
  for (let i = 0; i < 5; i++) {
    ring(
      pole,
      [0, tip[1] - (4 - i) * 0.59, tip[2]],
      0.069,
      0.016,
      navy,
    ).rotation.x = pi / 2;
  }
  const thread = color("#fff3be", 0, 0.21);
  const feed = cord(0.011, 18);
  mesh(pole, feed.shape, thread, v(), false);
  function spool(t: number, payout: number) {
    crank.rotation.x = -payout * 3.6 * pi;
    const give = Math.sin(pi * payout);
    feed.bend([0.117, 0.235, 0.148], [0, 0.985, tip[2]], t, {
      sag: 0.019 + 0.061 * give,
      drift: 0.028 + 0.081 * give,
      ripple: 0.008 + 0.026 * give,
    });
  }
  bar(pole, [0, 0.985, tip[2]], tip, 0.011, thread);
  const fish = swimmer(f, root, "#ea7935", "#922635");
  fish.g.scale.setScalar(0.111);
  const net = group(root),
    hoop = group(net);
  ring(hoop, v(), 0.852, 0.057, "#da4b21").rotation.x = pi / 2;
  for (let i = 0; i < 20; i++) {
    const a = (i * pi) / 10;
    for (const k of [-1, 1])
      bar(
        hoop,
        [0.837 * Math.cos(a), 0, 0.837 * Math.sin(a)],
        [0.35 * Math.cos(a + 0.66 * k), -0.52, 0.35 * Math.sin(a + 0.66 * k)],
        0.011,
        "#e9f8de",
      );
  }
  for (let i = 0; i < 5; i++)
    ring(
      hoop,
      [0, -i * 0.115, 0],
      0.83 - i * 0.114,
      0.012,
      "#b4fbef",
    ).rotation.x = pi / 2;
  const handle = bar(root, v(), v(1), 0.059, steel);
  const pack = group(root);
  box(pack, v(), [0.91, 0.72, 0.61], "#c98444");
  box(pack, v(), [0.17, 0.74, 0.633], "#ffda86");
  board(pack, [0.222, 0.05, 0.318], 0.38, 0.243, ["KILAT"], "#fff5dc", navy);
  const glass = new T.MeshPhysicalMaterial({
    color: "#c8ffff",
    transparent: true,
    opacity: 0.072,
    roughness: 0.06,
    metalness: 0.42,
    depthWrite: false,
  });
  const dome = group(root);
  oval(dome, v(), [0.859, 0.859, 0.859], glass).castShadow = false;
  ring(dome, v(), 0.852, 0.014, color("#7bfeff", 0.13, 0.6));
  oval(dome, [-0.42, 0.535, 0.52], [0.142, 0.047, 0.023], "white").rotation.z =
    0.67;
  const photo = group(root);
  box(photo, v(), [0.47, 0.829, 0.084], navy);
  box(photo, [0, 0, -0.051], [0.436, 0.798, 0.029], "#38abd3");
  for (let j = 0; j < 2; j++) {
    drum(
      photo,
      [-0.105, 0.295 - j * 0.15, 0.056],
      0.068,
      0.04,
      steel,
    ).rotation.x = pi / 2;
    drum(
      photo,
      [-0.105, 0.295 - j * 0.15, 0.082],
      0.047,
      0.024,
      navy,
    ).rotation.x = pi / 2;
  }
  return {
    bills,
    pots,
    milk,
    pole,
    tip,
    spool,
    fish,
    net,
    handle,
    pack,
    dome,
    photo,
  };
}
