import * as T from "three";
import {
  type Kit,
  group,
  ink,
  paper,
  red,
  blue,
  sun,
  pi,
  tau,
  sin,
  cos,
} from "./art.ts";
import { supportPose } from "../../src/blocky/momentum.ts";
export const kidSize = 0.54,
  hip = 1.405,
  crank = 0.715,
  pedal = 0.22;
// The axle and the ankle solve the same circle. The sole rests on the pedal's top.
export function pedalPose(q: number, drag: boolean) {
  const foot = (a: number) => ({
    forward: (0.02 + pedal * cos(a)) / kidSize,
    lift: (crank + pedal * sin(a) + 0.045) / kidSize,
  });
  return supportPose(
    {
      torsoPitch: 13,
      headPitch: -9 + 3 * sin(q),
      headYaw: drag ? -18 : 9,
      "L.shoulderPitch": 48,
      "L.elbow": 33,
      "R.shoulderPitch": drag ? -24 : 48,
      "R.elbow": drag ? 11 : 33,
      "R.shoulderRoll": drag ? 15 : 0,
    },
    hip / kidSize,
    foot(q),
    foot(q + pi),
  );
}
export function bicycle(p: T.Group, k: Kit) {
  const { line, ring, cyl, box, oval, chrome, brass, label } = k,
    g = group(p),
    frame = k.paint("#ff3415", 0.27),
    wheels: T.Group[] = [],
    cranks: T.Group[] = [];
  for (const s of [-1, 1]) {
    const w = group(g, 0, 0.645, s * 0.965);
    wheels.push(w);
    ring(w, "#0b1427", 0, 0, 0, 0.573, 0.072, "x");
    ring(w, sun, 0, 0, 0, 0.516, 0.023, "x");
    ring(w, chrome, 0, 0, 0, 0.479, 0.022, "x");
    cyl(w, chrome, 0, 0, 0, 0.109, 0.26, "x");
    for (let i = 0; i < 12; i++) {
      let a = (i * pi) / 6;
      line(
        w,
        i % 3 ? chrome : paper,
        [0.04, 0, 0],
        [0.04, 0.48 * sin(a), 0.48 * cos(a)],
        0.012,
      );
    }
    const d = group(g, s * 0.237, crank, 0.02);
    cranks.unshift(d);
    line(d, chrome, [0, 0, 0], [0, 0, pedal], 0.034);
    box(d, ink, 0, 0, pedal, 0.28, 0.084, 0.19, 0.025);
    box(d, sun, s * 0.142, 0, pedal, 0.019, 0.052, 0.14);
    for (const side of [-1, 1]) {
      line(
        g,
        frame,
        [side * 0.125, 0.645, s * 0.965],
        [side * 0.05, 1.29, s > 0 ? 0.718 : -0.08],
        0.041,
      );
      if (s < 0)
        line(
          g,
          frame,
          [side * 0.123, 0.65, -0.96],
          [side * 0.06, crank, 0.02],
          0.043,
        );
    }
  }
  line(g, frame, [0, crank, 0.02], [0, 1.39, 0.69], 0.081);
  line(g, frame, [0, crank, 0.02], [0, 1.28, -0.1], 0.058);
  line(g, frame, [0, 1.22, -0.1], [0, 1.38, 0.69], 0.066);
  line(g, chrome, [0, 1.24, -0.1], [0, 1.38, -0.1], 0.04);
  box(g, ink, 0, 1.325, -0.108, 0.47, 0.158, 0.52, 0.077);
  box(g, "#823b28", 0, 1.359, -0.098, 0.458, 0.11, 0.52, 0.05);
  const note = label(
    g,
    "SEKARANG GILIRAN KAMU",
    0,
    1.42,
    -0.1,
    0.445,
    0.189,
    paper,
    ink,
  );
  note.rotation.x = -pi / 2;
  line(g, chrome, [0, 1.31, 0.7], [0, 1.71, 0.71], 0.054);
  const bar = group(g, 0, 1.7, 1.065);
  const stem = line(g, frame, [0, 1.68, 0.71], [0, 1.7, 1.065], 0.049);
  cyl(bar, chrome, 0, 0, 0, 0.039, 1.52, "x");
  for (const s of [-1, 1]) cyl(bar, ink, s * 0.663, 0, 0, 0.065, 0.34, "x");
  cyl(bar, ink, -0.366, 0.055, 0, 0.13, 0.074);
  oval(bar, brass, -0.366, 0.094, 0, 0.133, 0.09, 0.133);
  box(bar, ink, -0.224, 0.081, 0, 0.16, 0.05, 0.057, 0.013);
  const bib = group(bar, 0, -0.13, 0.098);
  box(bib, blue, 0, 0, 0, 0.54, 0.322, 0.04, 0.03);
  label(bib, "27", 0, 0, 0.021, 0.49, 0.28, paper, ink);
  ring(g, chrome, 0.137, crank, 0.02, 0.18, 0.028, "x");
  cyl(g, ink, 0, crank, 0.02, 0.085, 0.445, "x");
  for (const h of [-1, 1])
    line(
      g,
      ink,
      [0.14, crank + h * 0.17, 0.02],
      [0.14, 0.645 + h * 0.084, -0.96],
      0.019,
    );
  return {
    g,
    bar,
    bib,
    note,
    stem,
    spin(q: number) {
      wheels.forEach((x) => (x.rotation.x = q * 2));
      cranks.forEach((x, i) => {
        x.rotation.x = -q + i * pi;
        x.children[1].rotation.x = -x.rotation.x;
        x.children[2].rotation.x = -x.rotation.x;
      });
    },
  };
}
export function auto(p: T.Group, k: Kit, van = false) {
  const { box, cyl, ring, chrome, glow, label } = k,
    g = group(p),
    c = van ? "#019892" : "#ff8f10",
    glass = k.paint("#124467", 0.34);
  box(g, ink, 0, 0.56, 0, 2.91, 0.48, 5.45, 0.17);
  box(g, c, 0, 1, 0, 3, 0.98, 5.45, 0.25);
  box(
    g,
    c,
    0,
    1.67,
    van ? 0 : 0.12,
    2.72,
    van ? 1.94 : 1.38,
    van ? 5.18 : 3.13,
    0.27,
  );
  for (const side of [-1, 1]) {
    for (const front of [-1, 1]) {
      const wh = group(g, side * 1.42, 0.486, front * 1.76);
      cyl(wh, ink, 0, 0, 0, 0.491, 0.34, "x");
      cyl(wh, chrome, side * 0.18, 0, 0, 0.31, 0.04, "x");
      ring(wh, ink, side * 0.207, 0, 0, 0.19, 0.037, "x");
      cyl(wh, ink, side * 0.211, 0, 0, 0.072, 0.06, "x");
      box(
        g,
        front === 1 ? glow("#fff1bb", 1.42) : glow("#ff2907", 0.86),
        side * 1.02,
        1.04,
        front * 2.71,
        0.63,
        0.298,
        0.09,
        0.061,
      );
      box(
        g,
        glass,
        side * 1.36,
        1.81,
        (van ? 1.13 : 0.71) * front + 0.105,
        0.065,
        0.765,
        van ? 2.19 : 1.28,
        0.028,
      );
      box(g, chrome, side * 1.51, 1.275, front * 0.81, 0.062, 0.08, 0.39, 0.02);
    }
    box(g, chrome, 0, 0.598, side * 2.719, 2.87, 0.18, 0.18, 0.065);
    box(
      g,
      glass,
      0,
      1.827,
      side * (van ? 2.585 : 1.552) + (van ? 0 : 0.12),
      2.48,
      0.77,
      0.08,
      0.038,
    );
  }
  const lid = group(g, 0, 1.48, -1.485);
  box(lid, c, 0, 0, -0.62, 2.85, 0.142, 1.24, 0.061);
  box(lid, chrome, 0, -0.02, -1.255, 0.58, 0.11, 0.07, 0.03);
  if (!van) box(g, ink, 0, 1.49, -2.11, 2.62, 0.021, 1.15);
  label(g, van ? "ANGKOT" : "G 44 FR", 0, 0.93, 2.74, 1.16, 0.32);
  label(g, "G 44 FR", 0, 0.93, -2.74, 1.12, 0.32).rotation.y = pi;
  if (van) {
    box(g, sun, 0, 2.625, 1.54, 1.8, 0.44, 0.54, 0.071);
    label(g, "PASAR", 0, 2.64, 1.82, 1.62, 0.37, sun, ink);
  }
  return { g, lid };
}
export function scope(p: T.Group, k: Kit) {
  const { cyl, oval, box, ring, chrome, brass, panel } = k,
    g = group(p);
  for (const [z, r, h, c] of [
    [0.09, 0.125, 0.18, ink],
    [0.21, 0.133, 0.1, brass],
    [0.445, 0.167, 0.37, chrome],
    [0.675, 0.202, 0.13, ink],
    [1.164, 0.25, 0.85, chrome],
    [1.63, 0.28, 0.098, brass],
    [1.74, 0.317, 0.146, ink],
  ] as const)
    cyl(g, c, 0, 0, z, r, h, "z");
  for (let i = 0; i < 7; i++) ring(g, ink, 0, 0, 0.32 + 0.042 * i, 0.17, 0.013);
  oval(g, k.paint("#078cbe", 0.51), 0, 0, 1.796, 0.277, 0.277, 0.053);
  oval(g, "#b3fdff", 0.082, 0.127, 1.838, 0.081, 0.03, 0.012);
  box(g, ink, 0, -0.28, 1.173, 0.16, 0.28, 0.28, 0.04);
  // Small photo printed on the side of the barrel, with the rider's blue hair and orange shirt.
  const badge = panel(g, 0.254, 0.004, 1.19, 0.478, 0.38, (c, w, h) => {
    c.fillStyle = "white";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#8de9ff";
    c.fillRect(26, 25, w - 52, h - 50);
    c.fillStyle = "#ff8820";
    c.fillRect(199, 580, 625, 210);
    c.fillStyle = "#f6c195";
    c.beginPath();
    c.roundRect(263, 140, 507, 503, 105);
    c.fill();
    c.fillStyle = "#1049c0";
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(189 + i * 92, 306);
      c.lineTo(298 + i * 92, 48 + Math.abs(3 - i) * 21);
      c.lineTo(372 + i * 92, 235);
      c.fill();
    }
    c.fillStyle = "#201931";
    for (let x of [411, 606]) {
      c.beginPath();
      c.ellipse(x, 395, 28, 52, 0, 0, tau);
      c.fill();
    }
    c.lineWidth = 17;
    c.beginPath();
    c.arc(507, 445, 102, 0.39, 2.78);
    c.stroke();
  });
  badge.rotation.y = pi / 2;
  return g;
}
export function pudding(p: T.Group, k: Kit) {
  const g = group(p),
    { cyl, ring, oval } = k;
  cyl(g, "#eeeeff", 0, 0.04, 0, 0.36, 0.06, "y", 0.489);
  ring(g, "#edb134", 0, 0.079, 0, 0.46, 0.019, "y");
  cyl(g, "#76371e", 0, 0.254, 0, 0.366, 0.376, "y", 0.277);
  cyl(g, "#3b150e", 0, 0.435, 0, 0.289, 0.064, "y", 0.264);
  for (let i = 0; i < 10; i++) {
    const a = (i * tau) / 10;
    oval(
      g,
      "#441609",
      0.275 * cos(a),
      0.404,
      0.275 * sin(a),
      0.043,
      0.064 + 0.031 * cos(4 * a),
      0.043,
    );
  }
  oval(g, paper, 0, 0.486, 0, 0.15, 0.081, 0.126);
  oval(g, red, 0, 0.593, 0, 0.096);
  return g;
}
