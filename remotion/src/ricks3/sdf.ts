/* B113: SCULPTED parts for MADE props (made.tsx): soft, organic shapes (fruit, bread, a sack, a cushion, a sandal, an animal's body, a gnarled root) written as a
   signed distance function (SDF: negative inside, positive outside) and meshed in code. A shape is primitives (`sph`, `ell`, `cap`, `rbox`, `torus`, `path`)
   joined SMOOTHLY (`SU` with a blend radius k: two lumps melt into one skin, which lathe/tube/ext cannot do), cut (`SUB`), clipped (`INT`), moved (`move`, `turn`,
   `mirX`), grown (`off`); `paint(base, region)` is a thin skin over part of a base (a banana's dark tip, a bread's crust) for a second material.
   `sculpt(f, box, res)` meshes it (surface nets on a grid of `res` cells along the longest side, each vertex pulled onto the true surface) into a three.js
   geometry that a `<Made>` part takes like any builder (one sculpt per part, never moved with .translate(): move the shape with `move`, the part's shading reads f at its vertices): `{ fruit: sculpt(BANANA, [[-0.2, 0, -0.1], [0.2, 0.15, 0.25]], 90) }`. Learned from The Tea Ride
   (pure three.js film, SDF bodies); this code is written fresh for the kit. Worked example: sculptExample.tsx (a hand of bananas, a tied rice sack). */
import * as THREE from "three";

export type Sdf = (x: number, y: number, z: number) => number;
type P3 = [number, number, number];

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
/** smooth minimum: the union of two distances with a fillet of radius about k */
export const smin = (a: number, b: number, k: number) => { if (k <= 0) return Math.min(a, b); const h = clamp01(0.5 + (0.5 * (b - a)) / k); return b + (a - b) * h - k * h * (1 - h); };
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);

// ---- primitives (metres) ----
/** a ball */
export const sph = (c: P3, r: number): Sdf => (x, y, z) => Math.hypot(x - c[0], y - c[1], z - c[2]) - r;
/** an egg-like ellipsoid with half sizes r (a close bound, good for meshing) */
export const ell = (c: P3, r: P3): Sdf => (x, y, z) => {
  const px = (x - c[0]) / r[0], py = (y - c[1]) / r[1], pz = (z - c[2]) / r[2], k0 = Math.hypot(px, py, pz), k1 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
  return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
/** a capsule from a to b whose radius runs from ra to rb (a finger, a leg, a stalk, a horn) */
export const cap = (a: P3, b: P3, ra: number, rb = ra): Sdf => {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], il = 1 / (ux * ux + uy * uy + uz * uz + 1e-12);
  return (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2], h = clamp01((px * ux + py * uy + pz * uz) * il);
    return Math.hypot(px - ux * h, py - uy * h, pz - uz * h) - (ra + (rb - ra) * h);
  };
};
/** a box of half sizes s with edges rounded by r (a pillow, a sack's body, a block of tofu) */
export const rbox = (c: P3, s: P3, r = 0): Sdf => (x, y, z) => {
  const qx = Math.abs(x - c[0]) - s[0] + r, qy = Math.abs(y - c[1]) - s[1] + r, qz = Math.abs(z - c[2]) - s[2] + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};
/** a ring lying flat (round the y axis): a rope tied round a neck, a bangle, a doughnut */
export const torus = (c: P3, R: number, r: number): Sdf => (x, y, z) => Math.hypot(Math.hypot(x - c[0], z - c[2]) - R, y - c[1]) - r;
/** a bent tube along a smooth curve through points, with a radius per point (a banana, a root, a tail, a bent arm): short capsules along the curve, melted (k) */
export const path = (pts: P3[], radii: number[], k = 0.002, per = 6): Sdf => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n = (pts.length - 1) * per;
  const at = (i: number) => curve.getPoint(i / n).toArray() as P3, r = (i: number) => { const u = (i / n) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)); return radii[j] + (radii[j + 1] - radii[j]) * (u - j); };
  return SU(k, ...Array.from({ length: n }, (_, i) => cap(at(i), at(i + 1), r(i), r(i + 1))));
};

// ---- joining and moving ----
/** union, sharp */
export const U = (...f: Sdf[]): Sdf => (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) d = Math.min(d, f[i](x, y, z)); return d; };
/** union melted with a fillet of about k metres */
export const SU = (k: number, ...f: Sdf[]): Sdf => (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) d = smin(d, f[i](x, y, z), k); return d; };
/** a minus b (k > 0 rounds the cut edge) */
export const SUB = (a: Sdf, b: Sdf, k = 0): Sdf => (x, y, z) => smax(a(x, y, z), -b(x, y, z), k);
/** what a and b share (k > 0 rounds it) */
export const INT = (a: Sdf, b: Sdf, k = 0): Sdf => (x, y, z) => smax(a(x, y, z), b(x, y, z), k);
/** grown by d (d < 0 shrinks) */
export const off = (f: Sdf, d: number): Sdf => (x, y, z) => f(x, y, z) - d;
/** moved by d */
export const move = (f: Sdf, d: P3): Sdf => (x, y, z) => f(x - d[0], y - d[1], z - d[2]);
/** mirrored left to right (model the x > 0 half) */
export const mirX = (f: Sdf): Sdf => (x, y, z) => f(Math.abs(x), y, z);
/** turned by Euler angles r (radians, XYZ as three.js) about the pivot p */
export const turn = (f: Sdf, r: P3, p: P3 = [0, 0, 0]): Sdf => {
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...r)).invert().elements;   // column major: world to shape
  return (x, y, z) => { x -= p[0]; y -= p[1]; z -= p[2]; return f(m[0] * x + m[4] * y + m[8] * z + p[0], m[1] * x + m[5] * y + m[9] * z + p[1], m[2] * x + m[6] * y + m[10] * z + p[2]); };
};
/** a thin skin (lift metres proud) over the part of base inside region: a second material on one area of a sculpted part; k rounds its border a little,
    which keeps the border's line clean on the grid */
export const paint = (base: Sdf, region: Sdf, lift = 0.0015, k = 0.003): Sdf => INT(off(base, lift), region, k);

// ---- the mesher ----
/** the surface of f inside box [min, max] (keep 2 cells of air round the shape) as an indexed geometry with positions only; res = cells along the longest side
    (60 to 120: a cell is the smallest detail kept). shortcut: every grid point is evaluated (about res^3 calls, under a second at 120), add a coarse-block skip if a part ever needs res > 160 */
export function sculpt(f: Sdf, box: [P3, P3], res = 90): THREE.BufferGeometry {
  const [lo, hi] = box, h = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / res;
  const n = [0, 1, 2].map((a) => Math.ceil((hi[a] - lo[a]) / h) + 1), st = [1, n[0], n[0] * n[1]];
  const at = (i: number, j: number, k: number) => i + n[0] * j + n[0] * n[1] * k;
  const g = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) g[at(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  // one vertex per cell the surface crosses: the mean of the crossings on the cell's 12 edges
  const vid = new Int32Array(g.length).fill(-1), P: number[] = [], C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float64Array(8);
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let inside = 0;
    for (let c = 0; c < 8; c++) { v[c] = g[at(i + C[c][0], j + C[c][1], k + C[c][2])]; if (v[c] < 0) inside++; }
    if (inside === 0 || inside === 8) continue;
    let sx = 0, sy = 0, sz = 0, m = 0;
    for (const [a, b] of EDGES) {
      if (v[a] < 0 === v[b] < 0) continue;
      const t = v[a] / (v[a] - v[b]); sx += C[a][0] + (C[b][0] - C[a][0]) * t; sy += C[a][1] + (C[b][1] - C[a][1]) * t; sz += C[a][2] + (C[b][2] - C[a][2]) * t; m++;
    }
    vid[at(i, j, k)] = P.length / 3; P.push(lo[0] + (i + sx / m) * h, lo[1] + (j + sy / m) * h, lo[2] + (k + sz / m) * h);
  }
  // one quad per grid edge the surface crosses, joining the 4 cells round it, wound so its front faces outward
  const I: number[] = [];
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const p = at(i, j, k), q = [i, j, k];
    for (let a = 0; a < 3; a++) {
      const inA = g[p] < 0; if (inA === g[p + st[a]] < 0) continue;
      const u = (a + 1) % 3, w = (a + 2) % 3; if (q[u] < 1 || q[w] < 1) continue;
      const c0 = vid[p - st[u] - st[w]], c1 = vid[p - st[w]], c2 = vid[p], c3 = vid[p - st[u]];   // round the edge in the (u, w) plane: u x w = +a
      if (c0 < 0 || c1 < 0 || c2 < 0 || c3 < 0) continue;
      if (inA) I.push(c0, c1, c2, c0, c2, c3); else I.push(c0, c2, c1, c0, c3, c2);
    }
  }
  // pull each vertex onto the true surface (two Newton steps along the gradient, at most a cell)
  const pos = new Float32Array(P), e = h * 0.5;
  for (let s = 0; s < pos.length; s += 3) {
    let x = pos[s], y = pos[s + 1], z = pos[s + 2];
    for (let it = 0; it < 2; it++) {
      const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz);
      if (l < 1e-12) break;
      const d = Math.max(-h, Math.min(h, f(x, y, z))); x -= (gx / l) * d; y -= (gy / l) * d; z -= (gz / l) * d;
    }
    pos[s] = x; pos[s + 1] = y; pos[s + 2] = z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(I); geo.userData.sdf = f;   // made.tsx shades it from f (exact normals, occlusion)
  return geo;
}
