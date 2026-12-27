import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Avatar15 } from "../r15.ts";
import { colors, tailoring, type XYZ } from "./tailoring.ts";
type Point = [number, number];

const dark = "#191927",
  white = "#fffcf1";

const frontPrint = (id: number) => {
  const [base, , , , a, b] = colors[id - 1];
  const c = document.createElement("canvas");
  c.width = 960;
  c.height = 800;
  const g = c.getContext("2d")!;
  g.scale(9.6, 8);
  function rect(x: number, y: number, w: number, h: number, color: string) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }
  function poly(color: string, ...pts: Point[]) {
    g.fillStyle = color;
    g.beginPath();
    for (const [x, y] of pts) g.lineTo(x, y);
    g.closePath();
    g.fill();
  }
  function line(color: string, w: number, ...pts: Point[]) {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.beginPath();
    for (const [x, y] of pts) g.lineTo(x, y);
    g.stroke();
  }
  function star(x: number, y: number, r: number, color: string) {
    poly(
      color,
      [x, y - r * 1.2],
      [x + r * 0.26, y - r * 0.3],
      [x + r, y],
      [x + r * 0.26, y + r * 0.28],
      [x, y + r * 1.2],
      [x - r * 0.26, y + r * 0.28],
      [x - r, y],
      [x - r * 0.26, y - r * 0.3],
    );
  }
  function orbit(x: number, y: number, r: number, color: string) {
    g.strokeStyle = color;
    g.lineWidth = r * 0.112;
    g.beginPath();
    g.ellipse(x, y, r * 1.3, r * 0.37, -0.46, 0, 2 * Math.PI);
    g.stroke();
  }
  function type(t: string, x: number, y: number, h: number, color: string, border?: string) {
    g.textAlign = "center";
    g.font = "1000 " + h + "px Arial Black, sans-serif";
    g.fillStyle = color;
    if (border) {
      g.lineWidth = 2.2;
      g.strokeStyle = border;
      g.strokeText(t, x, y);
    }
    g.fillText(t, x, y);
  }
  rect(0, 0, 100, 100, base);
  if (id === 1) {
    poly("#424656", [0, 0], [100, 0], [100, 19], [64, 37], [36, 37], [0, 19]);
    line("#1d202e", 1.2, [0, 20], [36, 38], [64, 38], [100, 20]);
    star(50, 46, 15, b);
    orbit(50, 46, 20, a);
    star(65, 29, 4.5, b);
    star(32, 44, 3.6, a);
  } else if (id === 2) {
    rect(0, 6, 100, 1.6, "#791b2a");
    rect(47, 0, 6, 100, "#8c0b28");
    type("14", 68, 45, 24, a, b);
    star(30, 32, 9, a);
    star(30, 32, 4.8, base);
    for (const x of [30, 69]) {
      rect(x - 9, 49, 18, 1, a);
      rect(x - 7, 52, 14, 0.65, a);
    }
  } else if (id === 3) {
    poly(a, [0, 0], [35, 0], [50, 42], [65, 0], [100, 0], [100, 44], [49, 83], [0, 44]);
    poly(b, [0, 23], [50, 64], [100, 23], [100, 36], [50, 78], [0, 36]);
    line(a, 2, [0, 50], [50, 90], [100, 50]);
    star(68, 27, 7, white);
    star(75, 19, 2.6, white);
  } else if (id === 4) {
    rect(0, 0, 100, 100, "#524667");
    for (let j = 0; j < 15; j++) line("#67597b", 0.7, [j * 10 - 35, 100], [j * 10 + 21, 0]);
    rect(34, 0, 32, 100, dark);
    rect(0, 48, 100, 48, base);
    for (let i = 0; i < 3; i++) rect(0, 53 + 10 * i, 100, 4, "#4b4565");
  } else if (id === 5) {
    poly("#353347", [0, 0], [100, 0], [100, 26], [60, 64], [0, 42]);
    rect(34, 0, 32, 100, dark);
    poly(a, [22, 0], [31, 0], [58, 28], [80, 0], [84, 0], [49, 54]);
    for (let i = 0; i < 4; i++) line("#585167", 1, [1, 70 + 6 * i], [38, 49 + 6 * i]);
    star(71, 43, 7, b);
  } else if (id === 6) {
    poly(b, [0, 12], [100, 63], [100, 100], [0, 100]);
    poly(a, [0, 28], [100, 2], [100, 35], [0, 62]);
    line(a, 3, [0, 69], [100, 42]);
    poly(base, [20, 47], [29, 32], [38, 42], [34, 43], [29, 38], [25, 46]);
    star(72, 26, 6, b);
  } else if (id === 7) {
    rect(0, 0, 100, 23, b);
    rect(0, 80, 100, 20, b);
    rect(39, 0, 22, 100, b);
    for (let i = 0; i < 3; i++) poly(a, [16 + 6 * i, 42], [19 + 6 * i, 31], [23 + 6 * i, 31], [20 + 6 * i, 42]);
    type("07", 70, 43, 16, b);
  } else if (id === 8) {
    poly("#233968", [0, 0], [100, 0], [100, 20], [50, 49], [0, 20]);
    line(a, 1.6, [0, 21], [50, 50], [100, 21]);
    poly(dark, [31, 0], [69, 0], [50, 42]);
    star(50, 26, 7, b);
    for (const y of [65, 71, 77]) line("#355384", 1.6, [0, y], [35, y + 14], [65, y + 14], [100, y]);
  } else if (id === 9) {
    for (let j = 0; j < 4; j++) line("#9a97ad", 0.5, [16 + j * 5, 75], [39 + j * 5, 26]);
    poly(a, [20, 62], [48, 26], [50, 50], [82, 29], [58, 69], [54, 51], [30, 73]);
    orbit(50, 48, 29, b);
    star(53, 44, 19, b);
    star(53, 44, 10, white);
    star(30, 29, 5, b);
    star(74, 64, 7, b);
    type("ORBIT", 48, 82, 8, b);
  } else {
    rect(33, 0, 34, 100, a);
    rect(36, 0, 28, 100, "#ffca45");
    for (const x of [30, 69]) line("#9fc4dd", 0.7, [x, 0], [x, 100]);
    rect(0, 25, 33, 1.1, "#9cb6cd");
    rect(67, 25, 33, 1.1, "#9cb6cd");
    star(50, 48, 9, dark);
    star(50, 48, 4, white);
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
};

export function dressPrinted(avatar: Avatar15, id: number) {
  const [shirt, sleeve, pants, , accent, contrast] = colors[id - 1];
  const { rig, torso, material, add, box, disc, seam, collar } = tailoring(avatar, false);
  function hood(c: string, cord: string) {
    box(torso, c, 0, 1.8, -0.421, 1.38, 0.61, 0.64, 0.21, 0.02).rotation.x = -0.26;
    collar(c, 0.177, 1.797);
    for (const s of [-1, 1]) {
      const y = id === 1 ? (s === 1 ? 1.33 : 1.385) : s === 1 ? 1.231 : 1.309;
      disc(0.252 * s, 1.67, 0.59, 0.05, cord);
      seam(cord, 0.024, [s * 0.252, 1.67, 0.599], [s * 0.25, 1.53, 0.563], [s * 0.302, y, 0.561]);
      box(torso, cord, 0.302 * s, y - 0.03, 0.562, 0.061, 0.106, 0.064, 0.015, 0.005);
    }
  }
  function zip(x: number, top: number, low: number, c: string, z = 0.52) {
    box(torso, dark, x, (top + low) / 2, z, 0.072, top - low, 0.04, 0.01, 0.003);
    box(torso, c, x, (top + low) / 2, z + 0.024, 0.019, top - low, 0.011, 0.004, 0);
    box(torso, c, x, top - 0.081, z + 0.056, 0.061, 0.173, 0.031, 0.009, 0.005);
  }
  function flap(parent: T.Object3D, c: string, trim: string, x: number, y: number, z: number, w: number, h: number) {
    box(parent, c, x, y, z, w, h, 0.088, 0.04, 0.012);
    box(parent, c, x, y + h * 0.31, z + 0.043, w + 0.01, h * 0.369, 0.05, 0.021, 0.009);
    box(parent, trim, x, y + h * 0.26, z + 0.073, 0.065, 0.046, 0.016, 0.005, 0);
  }
  const shell = new RoundedBoxGeometry(1.947, 1.568, 1.012, 6, 0.25);
  const pos = shell.getAttribute("position"),
    uv = shell.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i),
      t = y / 1.568 + 0.5;
    uv.setXY(i, x / 1.947 + 0.5, t);
    pos.setXYZ(i, x * (0.9 + 0.1 * t), y, z * (0.95 + 0.05 * t));
  }
  shell.computeVertexNormals();
  const top = add(torso, shell, shirt, 0, 1.055, 0, 0.017);
  const printed = new T.MeshStandardMaterial({ map: frontPrint(id), roughness: 0.72 });
  const panels: Array<T.Material> = Array(6).fill(material(shirt));
  panels[4] = printed;
  (top as T.Mesh).material = panels;
  const band = (c: string, y = 0.323, h = 0.165) => box(torso, c, 0, y, 0, 1.776, h, 1.011, Math.min(0.07, h * 0.28), 0.01);
  const both = [-1, 1];
  for (const s of both) {
    const key = s > 0 ? "L" : "R",
      arm = rig.shoulder[key],
      thigh = rig.hip[key],
      elbow = rig.elbow[key];
    // Shade the original skinned sleeve so the design follows the elbow.
    const mesh = arm.children.find((child) => child instanceof T.SkinnedMesh) as T.SkinnedMesh;
    const position = mesh.geometry.getAttribute("position"),
      colors = mesh.geometry.getAttribute("color");
    const tint = new T.Color();
    for (let i = 0; i < position.count; i++) {
      const y = -position.getY(i),
        x = s * position.getX(i),
        z = position.getZ(i);
      if (y >= 1.717) continue;
      let c = sleeve;
      if (id === 1)
        c =
          y < 0.297
            ? "#565d71"
            : y > 0.544 && y < 0.635
              ? accent
              : y > 0.647 && y < 0.72
                ? contrast
                : y > 1.29
                  ? "#1e2331"
                  : sleeve;
      if (id === 2) c = (y > 0.345 && y < 0.45) || (y > 0.531 && y < 0.61) ? shirt : sleeve;
      if (id === 3)
        c = y < 0.28 ? accent : y > 0.7 && y < 0.81 ? accent : y > 0.84 && y < 0.94 ? contrast : y > 1.35 ? accent : sleeve;
      if (id === 4) c = y < 0.41 ? "#473766" : Math.abs(z) < 0.061 && x > 0.2 ? accent : sleeve;
      if (id === 5) c = y > 1.19 ? dark : y > 0.675 && y < 0.79 ? accent : y > 0.8 && y < 0.852 ? contrast : sleeve;
      if (id === 6) c = y > 0.33 + 0.38 * s && y < 0.66 + 0.38 * s ? accent : y > 0.69 + 0.38 * s ? contrast : sleeve;
      if (id === 7) c = y < 0.27 || y > 0.866 ? contrast : y > 0.64 && y < 0.758 ? accent : sleeve;
      if (id === 8) c = (y > 0.365 && y < 0.42) || (y > 1.186 && y < 1.263) || (y > 1.31 && y < 1.35) ? accent : sleeve;
      if (id === 9) c = y < 0.844 ? shirt : y > 1.3 && y < 1.46 ? accent : sleeve;
      if (id === 10) c = y > 1.17 ? "#233b66" : sleeve;
      tint.set(c);
      colors.setXYZ(i, tint.r, tint.g, tint.b);
    }
    colors.needsUpdate = true;
    const cuff = [dark, shirt, contrast, dark, accent, contrast, contrast, shirt, dark, shirt][id - 1];
    box(elbow, cuff, 0, -0.618, 0, 0.792, 0.184, 0.792, 0.09, 0.012);
    if ([2, 3, 5, 6, 8].includes(id))
      box(elbow, id === 8 ? accent : id === 5 ? dark : white, 0, -0.6, 0, 0.808, 0.037, 0.808, 0.016, 0.004);
    if (id === 7 || id === 9) box(arm, id === 7 ? contrast : shirt, 0, -0.586, 0, 0.824, 0.123, 0.819, 0.057, 0.013);
    if ([1, 4, 7, 10].includes(id)) {
      const pocket = box(thigh, pants, 0.391 * s, -0.49, 0, 0.154, 0.497, 0.602, 0.053, 0.012);
      box(pocket, pants, 0.079 * s, 0.13, 0, 0.065, 0.16, 0.601, 0.025, 0.008);
      box(thigh, id === 4 || id === 7 ? accent : dark, 0.356 * s, -0.354, 0.323, 0.15, 0.061, 0.026, 0.008, 0.003);
    }
    if ([4, 7, 8].includes(id)) {
      box(arm, id === 8 ? accent : shirt, s * 0.006, 0.015, 0, 0.797, 0.176, 0.786, 0.085, 0.012);
    }
    if ([1, 3, 4, 6, 9].includes(id)) {
      const shoe = avatar.ankleAnchor(key);
      box(shoe, id === 3 ? white : accent, 0.302 * s, 0.047, 0.577, 0.133, 0.082, 0.098, 0.026, 0.006);
    }
  }
  if (id === 1) {
    band("#252534");
    hood("#505769", white);
    box(torso, "#242633", 0, 0.606, 0.491, 1.17, 0.383, 0.114, 0.052, 0.013);
    for (const s of both) box(torso, "#485364", 0.518 * s, 0.668, 0.549, 0.056, 0.24, 0.032, 0.01, 0.004, 0.451 * s);
    box(torso, accent, 0.422, 0.479, 0.566, 0.139, 0.052, 0.016, 0.004, 0.002);
  }
  if (id === 2) {
    collar(shirt, 0.099, 1.797);
    collar(white, 0.051, 1.726);
    band(shirt, 0.321, 0.208);
    box(torso, white, 0, 0.34, 0.517, 1.679, 0.043, 0.016, 0.006, 0);
    for (const s of both) box(torso, white, 0.569 * s, 0.732, 0.51, 0.061, 0.381, 0.044, 0.015, 0.005, 0.388 * s);
    for (let i = 0; i < 5; i++) disc(0, 1.51 - 0.24 * i, 0.534, 0.044, white);
  }
  if (id === 3) {
    collar(contrast, 0.142, 1.798);
    collar(accent, 0.072, 1.69);
    band(contrast);
    zip(0, 1.734, 0.4, white, 0.551);
    for (const s of both) box(torso, contrast, s * 0.58, 0.735, 0.508, 0.054, 0.372, 0.044, 0.018, 0.005, s * 0.419);
  }
  if (id === 4) {
    band(dark);
    collar(dark, 0.154, 1.775);
    for (const s of both) {
      box(torso, shirt, 0.473 * s, 1.39, 0.48, 0.414, 0.748, 0.109, 0.047, 0.013, -0.088 * s);
      box(torso, contrast, 0.462 * s, 1.469, 0.548, 0.258, 0.114, 0.059, 0.015, 0.006);
      flap(torso, shirt, accent, s * 0.396, 0.692, 0.524, 0.615, 0.486);
    }
    box(torso, dark, 0, 1.131, 0.619, 0.167, 2.063, 0.085, 0.026, 0.011, -0.89);
    box(torso, accent, 0.185, 1.284, 0.671, 0.224, 0.209, 0.045, 0.025, 0.008, -0.89);
    box(torso, dark, 0.185, 1.284, 0.697, 0.135, 0.112, 0.025, 0.006, 0.002, -0.89);
    box(torso, accent, -0.654, 0.349, 0.602, 0.126, 0.544, 0.047, 0.01, 0.005, -0.21);
  }
  if (id === 5) {
    for (const s of both) {
      box(torso, dark, s * 0.531, 0.582, 0.386, 0.584, 1.752, 0.232, 0.075, 0.014, 0.074 * s);
      box(torso, accent, s * 0.258, 0.583, 0.516, 0.064, 1.729, 0.048, 0.017, 0.005, 0.074 * s);
      box(torso, shirt, s * 0.728, 0.389, -0.275, 0.369, 1.401, 0.56, 0.086, 0.012, 0.15 * s);
      for (let i = 0; i < 2; i++)
        box(torso, contrast, s * 0.522, 0.051 + i * 0.087, 0.513, 0.39, 0.04, 0.03, 0.01, 0.002, 0.155 * s);
    }
    collar("#ae122c", 0.177, 1.72).rotation.y = -0.12;
    collar(accent, 0.146, 1.819).rotation.y = 0.14;
    // Curved scarf panels taper behind the shoulder.
    for (const upper of [true, false]) {
      const pts: number[] = [],
        idx: number[] = [];
      for (let k = 0; k <= 24; k++) {
        const u = k / 24,
          x = -0.24 - (upper ? 2.16 : 1.97) * u;
        const y = 1.723 - (upper ? 0.42 : 0.95) * u + 0.13 * Math.sin(u * 6.3);
        const z = -0.437 - 0.739 * u + 0.137 * Math.sin(5.8 * u),
          w = (upper ? 0.178 : 0.123) * (1 - 0.33 * u);
        for (const side of [-1, 1]) pts.push(x + 0.062 * side * u, y + w * side, z + side * 0.045 * Math.sin(u * 8));
        if (k < 24) {
          const j = k * 2;
          idx.push(j, j + 1, j + 2, j + 2, j + 1, j + 3);
        }
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      const m = add(torso, geo, upper ? accent : "#b61738", 0, 0, 0);
      m.material = material(upper ? accent : "#b61738").clone();
      m.material.side = T.DoubleSide;
      for (const i of [0, 1])
        seam(
          upper ? "#8e0e19" : "#840927",
          0.013,
          ...Array.from({ length: 25 }, (_, k) => pts.slice(k * 6 + 3 * i, k * 6 + 3 * i + 3) as XYZ),
        );
    }
    for (let i = 0; i < 3; i++) disc(0.346, 1.391 - i * 0.27, 0.56, 0.039, contrast);
  }
  if (id === 6) {
    band(contrast);
    collar(contrast, 0.114, 1.808);
    zip(0, 1.764, 1.179, accent, 0.548);
    box(torso, contrast, 0, 0.71, 0.492, 1.227, 0.368, 0.103, 0.044, 0.013);
    box(torso, shirt, 0, 0.805, 0.546, 1.166, 0.063, 0.026, 0.01, 0.003);
    box(torso, accent, 0.363, 0.749, 0.575, 0.065, 0.159, 0.03, 0.011, 0.004, -0.198);
  }
  if (id === 7) {
    band(contrast, 0.303, 0.217);
    collar(contrast, 0.104, 1.775);
    for (const s of both) {
      flap(torso, shirt, contrast, 0.475 * s, 0.716, 0.536, 0.523, 0.517);
      box(torso, shirt, 0.553 * s, 1.573, 0.489, 0.533, 0.15, 0.141, 0.047, 0.01, 0.6 * s);
    }
    zip(0, 1.635, 0.389, accent);
    box(torso, accent, 0, 0.302, 0.53, 0.31, 0.179, 0.051, 0.039, 0.007);
    box(torso, contrast, 0, 0.302, 0.561, 0.191, 0.086, 0.023, 0.017, 0.002);
  }
  if (id === 8) {
    band("#10182f");
    collar(shirt, 0.149, 1.789);
    collar(accent, 0.056, 1.687);
    for (const s of both) {
      box(torso, accent, 0.695 * s, 1.663, 0.293, 0.44, 0.112, 0.49, 0.052, 0.013);
      box(torso, accent, 0.12 * s, 0.765, 0.519, 0.029, 0.851, 0.026, 0.009, 0.002);
      for (let i = 0; i < 3; i++) disc(0.244 * s, 1.046 - i * 0.208, 0.539, 0.043, accent);
    }
    seam(accent, 0.023, [-0.724, 1.635, 0.484], [-0.54, 1.19, 0.582], [-0.107, 1.335, 0.638]);
    seam(accent, 0.016, [-0.711, 1.606, 0.526], [-0.49, 1.071, 0.56], [-0.117, 1.306, 0.614]);
    box(torso, accent, 0.56, 1.285, 0.539, 0.205, 0.205, 0.061, 0.03, 0.008, Math.PI * 0.25);
    box(torso, "#538be1", 0.56, 1.285, 0.581, 0.12, 0.12, 0.031, 0.021, 0.005, Math.PI * 0.25);
  }
  if (id === 9) {
    collar(contrast, 0.079, 1.784);
    band(shirt, 0.24, 0.208);
    box(torso, accent, -0.676, 0.252, 0.514, 0.169, 0.203, 0.021, 0.005, 0.002);
    box(torso, white, -0.676, 0.269, 0.532, 0.094, 0.023, 0.014, 0.005, 0);
  }
  if (id === 10) {
    band(shirt, 0.333, 0.185);
    hood(accent, white);
    for (const s of both) {
      flap(torso, "#304b76", contrast, s * 0.518, 1.132, 0.526, 0.395, 0.384);
      box(torso, shirt, 0.402 * s, 1.523, 0.528, 0.237, 0.473, 0.101, 0.028, 0.009, 0.62 * s);
      box(torso, contrast, 0.641 * s, 0.683, 0.517, 0.029, 0.306, 0.017, 0.008, 0, 0.34 * s);
    }
    for (let i = 0; i < 4; i++) disc(-0.36, 1.33 - i * 0.268, 0.592, 0.031, contrast);
  }
}
