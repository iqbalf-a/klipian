/* B113 sculpted parts (src/ricks3/sdf.ts): `npm test`. The mesher closes a ball with faces wound outward and the right volume, keeps no zero-area triangle
   (B110), melts two balls into one skin with SU, and the worked example's parts mesh without a hole. */
import assert from "node:assert/strict";
import { SU, cap, sculpt, sph, type Sdf } from "../src/ricks3/sdf.ts";
import { BANANAS, SACK } from "../src/ricks3/sculptExample.ts";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
type P3 = [number, number, number];

/** signed volume (positive when the faces point out), open edges and the share of faces whose normal points away from the shape's inside */
function stats(geo: ReturnType<typeof sculpt>, f: Sdf) {
  const p = geo.getAttribute("position").array, ix = geo.index!.array, edges = new Map<string, number>();
  let vol = 0, out = 0, thin = 0;
  for (let t = 0; t < ix.length; t += 3) {
    const [a, b, c] = [ix[t], ix[t + 1], ix[t + 2]].map((k) => [p[3 * k], p[3 * k + 1], p[3 * k + 2]] as P3);
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0];
    vol += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
    if (Math.hypot(nx, ny, nz) < 1e-14) thin++;
    const m = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3], l = Math.hypot(nx, ny, nz) || 1, e = 1e-3;
    if (f(m[0] + (nx / l) * e, m[1] + (ny / l) * e, m[2] + (nz / l) * e) > f(m[0] - (nx / l) * e, m[1] - (ny / l) * e, m[2] - (nz / l) * e)) out++;
    for (const [x, y] of [[ix[t], ix[t + 1]], [ix[t + 1], ix[t + 2]], [ix[t + 2], ix[t]]]) { const k = x < y ? `${x},${y}` : `${y},${x}`; edges.set(k, (edges.get(k) ?? 0) + 1); }
  }
  const open = [...edges.values()].filter((c) => c % 2).length, multi = [...edges.values()].filter((c) => c > 2).length;
  return { vol, out: out / (ix.length / 3), open, multi, thin, tris: ix.length / 3 };
}

const ball = sph([0.1, 0.2, -0.05], 0.1), t0 = performance.now(), g = sculpt(ball, [[-0.02, 0.08, -0.17], [0.22, 0.32, 0.07]], 80), ms = performance.now() - t0, s = stats(g, ball);
yes(s.open === 0, `the ball is closed (${s.open} open edges)`);
yes(s.out > 0.999, `the ball's faces point out (${(s.out * 100).toFixed(2)} %)`);
yes(Math.abs(s.vol / ((4 / 3) * Math.PI * 0.001) - 1) < 0.01, `the ball's volume is right within 1 % (${(s.vol / ((4 / 3) * Math.PI * 0.001)).toFixed(4)})`);
yes(s.thin === 0, `no zero-area triangle (B110): ${s.thin}`);
yes(ms < 3000, `a res-80 ball meshes in ${ms.toFixed(0)} ms`);
const p = g.getAttribute("position").array; let worst = 0;
for (let i = 0; i < p.length; i += 3) worst = Math.max(worst, Math.abs(ball(p[i], p[i + 1], p[i + 2])));
yes(worst < 1e-4, `every vertex sits on the surface (worst ${worst.toExponential(1)} m)`);

// two balls melted: one closed skin, and the neck between them filled (the point the hard union leaves empty is inside the smooth one)
const two = SU(0.04, sph([-0.05, 0, 0], 0.05), sph([0.05, 0, 0], 0.05)), s2 = stats(sculpt(two, [[-0.14, -0.08, -0.08], [0.14, 0.08, 0.08]], 70), two);
yes(s2.open === 0 && s2.out > 0.999, "two balls melt into one closed skin");
yes(two(0, 0.02, 0) < 0 && Math.min(sph([-0.05, 0, 0], 0.05)(0, 0.02, 0), sph([0.05, 0, 0], 0.05)(0, 0.02, 0)) > 0, "the smooth union fills the neck");
yes(Math.abs(cap([0, 0, 0], [0, 1, 0], 0.1, 0.2)(0, 1, 0) + 0.2) < 1e-9, "a capsule's radius runs from ra to rb");

// the worked example: every sculpted part is closed and wound outward
for (const [name, parts] of Object.entries({ BANANAS, SACK })) for (const [k, [f, box, res]] of Object.entries(parts)) {
  const st = stats(sculpt(f, box, res), f);
  yes(st.open === 0 && st.out > 0.995 && st.thin === 0 && st.tris > 200, `${name}.${k}: closed, outward, ${st.tris} triangles (open ${st.open}, shared by 4: ${st.multi}, out ${(st.out * 100).toFixed(1)} %, thin ${st.thin})`);
}
console.log(`sdf: ${n} checks ok`);
