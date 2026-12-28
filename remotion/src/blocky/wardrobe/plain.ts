import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Avatar15 } from "../r15.ts";
import { colors, tailoring, metal, shortSleeves } from "./tailoring.ts";
import { dressEveryday } from "./everyday.ts";
type XY = [number, number];
const sides = [-1, 1];

export function dressPlain(avatar: Avatar15, id: number) {
  const [shirt, sleeve, , , trim, inner] = colors[id - 1];
  const tools = tailoring(avatar, true);
  const { rig, torso, add, box, disc, seam, collar } = tools;
  function fabric(c: string, shape: XY[], z: number, thick = 0.025, round = 0.015) {
    const path = new T.Shape(shape.map(([x, y]) => new T.Vector2(x, y)));
    const geo = new T.ExtrudeGeometry(path, {
      depth: thick,
      bevelEnabled: true,
      bevelSize: round,
      bevelThickness: round,
      bevelSegments: 3,
    });
    return add(torso, geo, c, 0, 0, z, 0.005);
  }
  function band(c: string, y = 0.318, h = 0.17, w = 1.775) {
    return box(torso, c, 0, y, 0, w, h, 1.012, Math.min(0.072, h * 0.35), 0.009);
  }
  function cuff(parent: T.Object3D, color: string, y: number, width: number, height: number) {
    const r = width / 2,
      h = height / 2;
    const profile = [
      [0.28, -h],
      [r - 0.027, -h],
      [r - 0.009, -h + 0.006],
      [r, -h + 0.022],
      [r, h - 0.022],
      [r - 0.009, h - 0.006],
      [r - 0.027, h],
      [0.28, h],
    ];
    const geo = new T.LatheGeometry(
      profile.map(([x, v]) => new T.Vector2(x, v)),
      64,
    );
    const p = geo.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i);
      const k = Math.hypot(x, z) / Math.pow(x ** 4 + z ** 4, 0.25);
      p.setXYZ(i, x * k, p.getY(i), z * k);
    }
    geo.computeVertexNormals();
    add(parent, geo, color, 0, y, 0, 0.008);
  }
  function hood(ties: boolean) {
    box(torso, shirt, 0, 1.802, -0.452, 1.465, 0.66, 0.65, 0.243, 0.018).rotation.x = -0.24;
    const rim = collar(shirt, 0.193, 1.765);
    rim.scale.x = 1.185;
    for (const s of sides) {
      const y = s === 1 ? 1.164 : 1.248;
      seam(trim, 0.026, [s * 0.595, 1.887, 0.272], [s * 0.487, 1.739, 0.496], [s * 0.224, 1.663, 0.612], [s * 0.048, 1.614, 0.552]);
      if (!ties) continue;
      disc(s * 0.196, 1.717, 0.621, 0.043, trim);
      seam(inner, 0.024, [s * 0.196, 1.716, 0.64], [s * 0.229, 1.476, 0.585], [s * 0.21, y, 0.567]);
      box(torso, inner, s * 0.21, y - 0.025, 0.568, 0.053, 0.087, 0.052, 0.016, 0.003);
    }
  }
  function zip(top: number, base: number, c: string, z = 0.55) {
    const mid = (top + base) * 0.5;
    box(torso, trim, 0, mid, z, 0.068, top - base, 0.026, 0.011, 0.003);
    box(torso, c, 0, mid, z + 0.017, 0.018, top - base, 0.014, 0.005, 0);
    box(torso, c, 0, top - 0.092, z + 0.044, 0.053, 0.161, 0.024, 0.009, 0.003, -0.117);
  }
  function insetPockets(c: string) {
    for (const s of sides) box(torso, c, s * 0.559, 0.716, 0.529, 0.061, 0.412, 0.042, 0.017, 0.004, s * 0.476);
  }
  function shirtCollar(c: string) {
    for (const s of sides)
      fabric(
        c,
        [
          [s * 0.18, 1.719],
          [s * 0.501, 1.778],
          [s * 0.646, 1.602],
          [s * 0.315, 1.337],
        ],
        0.553,
        0.039,
        0.018,
      );
  }
  function pocket(c: string, x: number, y: number, w: number, h: number) {
    fabric(
      c,
      [
        [x - w / 2, y + h / 2],
        [x + w / 2, y + h / 2],
        [x + w / 2, y - h * 0.36],
        [x, y - h / 2],
        [x - w / 2, y - h * 0.36],
      ],
      0.542,
      0.019,
      0.012,
    );
    box(torso, c, x, y + h / 2 - 0.036, 0.583, w + 0.015, 0.074, 0.028, 0.012, 0.004);
  }
  const short = shortSleeves(id),
    oversized = id === 14 || id === 29,
    bomber = id === 12;
  const width = bomber ? 2.005 : oversized ? 2.034 : 1.963;
  const height = bomber ? 1.455 : oversized || short ? 1.763 : 1.594;
  const depth = bomber ? 1.075 : 1.027;
  const shape = new RoundedBoxGeometry(width, height, depth, 7, bomber ? 0.318 : 0.236);
  const pos = shape.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i),
      q = y / height + 0.5;
    const k = oversized || short ? 1 - 0.046 * q : 0.912 + 0.088 * q + (bomber ? 0.056 : 0) * Math.sin(q * Math.PI);
    pos.setXYZ(i, pos.getX(i) * k, y, pos.getZ(i) * (0.962 + 0.038 * q));
  }
  shape.computeVertexNormals();
  const shell = add(torso, shape, shirt, 0, 1.834 - height / 2, 0, 0.016);

  // Round out the fabric, keeping the original bones, hands and matching ink shell.
  for (const s of sides) {
    const key = s > 0 ? "L" : "R",
      arm = rig.shoulder[key],
      elbow = rig.elbow[key];
    const mesh = arm.children.find((o) => o instanceof T.SkinnedMesh) as T.SkinnedMesh;
    const sleeveEnd = short ? 0.85 : 1.72;
    mesh.traverse((o) => {
      if (!(o instanceof T.SkinnedMesh)) return;
      const geo = (o.geometry = o.geometry.clone()),
        p = geo.getAttribute("position");
      for (let i = 0; i < p.count; i++) {
        const y = -p.getY(i);
        if (y >= sleeveEnd - 0.003) continue;
        const fullness = bomber ? 0.13 : oversized && y < 0.92 ? 0.124 : short ? 0.098 : id === 18 ? 0.087 : 0.05;
        const taper = 1 - 0.086 * T.MathUtils.smoothstep(y, sleeveEnd - 0.245, sleeveEnd);
        const bulge = taper * (1 + fullness * (0.62 + 0.38 * Math.sin((y / sleeveEnd) * Math.PI)));
        p.setXYZ(i, p.getX(i) * bulge, p.getY(i), p.getZ(i) * bulge);
        if (oversized && y < 0.93 && o === mesh) {
          const col = new T.Color(shirt);
          geo.getAttribute("color").setXYZ(i, col.r, col.g, col.b);
        }
      }
      geo.computeVertexNormals();
    });
    if (short) cuff(arm, [24, 30].includes(id) ? sleeve : trim, -0.602, 0.824, 0.149);
    else if (oversized) cuff(arm, shirt, -0.689, 0.855, 0.093);
    else cuff(elbow, trim, -0.625, bomber ? 0.813 : 0.793, bomber ? 0.218 : 0.19);
  }

  if (id >= 21) {
    dressEveryday(id, { ...tools, shell, fabric, band, zip, insetPockets, shirtCollar, pocket });
    return;
  }
  if (id === 11) {
    hood(true);
    band(trim);
    fabric(
      shirt,
      [
        [-0.57, 0.419],
        [-0.57, 0.614],
        [-0.381, 0.906],
        [0.381, 0.906],
        [0.57, 0.614],
        [0.57, 0.419],
      ],
      0.507,
      0.044,
      0.023,
    );
    for (const s of sides) seam(trim, 0.014, [s * 0.568, 0.636, 0.569], [s * 0.465, 0.749, 0.572], [s * 0.375, 0.907, 0.566]);
  }
  if (id === 12 || id === 16 || id === 19) {
    const w = bomber ? 0.319 : short ? 0.341 : 0.265,
      bot = short ? 0.106 : bomber ? 0.26 : 0.214,
      z = bomber ? 0.547 : 0.522;
    fabric(
      inner,
      [
        [-w - 0.044, bot],
        [w + 0.044, bot],
        [w - 0.026, 1.766],
        [-w + 0.026, 1.766],
      ],
      z,
      0.014,
      0.009,
    );
    collar(inner, 0.071, 1.767);
    for (const s of sides) {
      // A slightly flared opening over the tee, with its own finished edge.
      const pts: XY[] = [
        [s * w, bot],
        [s * (w - 0.083), 1.754],
        [s * (w + 0.046), 1.779],
        [s * (w + 0.091), bot],
      ];
      fabric(shirt, pts, z + 0.021, 0.023, 0.014);
      if (!bomber)
        for (let j = 0; j < 3; j++) if (s < 0) disc(-w + 0.004, 1.214 - j * 0.395, z + 0.072, 0.022, id === 19 ? metal : trim);
      if (bomber) seam("#68707b", 0.01, [s * w, 0.39, 0.606], [s * (w - 0.051), 1.137, 0.608], [s * (w - 0.08), 1.635, 0.602]);
    }
    if (bomber) {
      collar(trim, 0.115, 1.757);
      for (const s of sides) {
        box(torso, trim, 0.612 * s, 0.373, 0, 0.606, 0.213, 1.05, 0.065, 0.008);
        box(torso, trim, 0.632 * s, 0.782, 0.537, 0.057, 0.36, 0.056, 0.023, 0.006, 0.39 * s);
      }
      box(torso, metal, -0.304, 0.388, 0.624, 0.052, 0.13, 0.024, 0.009, 0.002, -0.147);
    } else {
      shirtCollar(shirt);
      if (id === 19) {
        pocket(trim, 0.536, 1.122, 0.333, 0.342);
        for (const s of sides) box(torso, trim, 0.573 * s, 0.304, 0, 0.618, 0.139, 1.032, 0.047, 0.01);
      }
    }
  }
  if (id === 13) {
    band(trim);
    box(torso, trim, 0, 1.743, 0, 1.248, 0.287, 1.098, 0.122, 0.009);
    zip(1.825, 1.085, inner, 0.561);
    box(torso, trim, 0, 1.091, 0.565, 0.126, 0.057, 0.047, 0.014, 0.003);
  }
  if (id === 14) {
    collar(sleeve, 0.083, 1.767).scale.y = 1.05;
    box(torso, shirt, 0, 0.164, 0, 1.976, 0.126, 1.011, 0.057, 0.009);
  }
  if (id === 15) {
    hood(false);
    band(trim);
    zip(1.684, 0.273, metal, 0.56);
    insetPockets(trim);
  }
  if (id === 17) {
    collar(trim, 0.103, 1.79);
    band(trim);
    box(torso, shirt, 0, 1.015, 0.52, 0.117, 1.348, 0.028, 0.009, 0.004);
    for (let i = 0; i < 5; i++) disc(0, 1.52 - i * 0.252, 0.551, 0.034, inner);
    insetPockets(trim);
  }
  if (id === 18) {
    band(trim, 0.332, 0.223);
    collar(trim, 0.136, 1.75).scale.set(1.09, 1.01, 1.16);
    for (const s of sides)
      seam(trim, 0.011, [s * 0.414, 1.72, 0.46], [s * 0.518, 1.59, 0.518], [s * 0.704, 1.363, 0.505], [s * 0.891, 1.236, 0.42]);
  }
  if (id === 20) {
    collar(trim, 0.117, 1.761);
    band(trim, 0.288, 0.117);
    seam(
      metal,
      0.014,
      [-0.316, 1.78, 0.529],
      [-0.226, 1.521, 0.559],
      [0, 1.366, 0.582],
      [0.226, 1.521, 0.559],
      [0.316, 1.78, 0.529],
    );
    box(torso, metal, 0, 1.294, 0.591, 0.063, 0.16, 0.035, 0.012, 0.004);
  }
}
