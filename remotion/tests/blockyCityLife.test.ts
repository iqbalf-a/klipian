import assert from "node:assert/strict";
import { GRID, lifeLayout, strollAt, type Rect } from "../src/blocky/cityLife.ts";

const area: Rect = [-140, 96, -110, 110], clear: Rect[] = [[-140, 100, 11, 32], [-34, 32, -34, 48]];
const L = lifeLayout({ area, clear, origin: [10, 20], seed: 3 }), hit = (a: Rect, b: Rect) => a[0] < b[1] - 1e-6 && a[1] > b[0] + 1e-6 && a[2] < b[3] - 1e-6 && a[3] > b[2] + 1e-6;
const foot = L.lots.map((l): Rect => [l.x - 5.25, l.x + 5.25, l.z - 4, l.z + 4]);
assert.ok(foot.length > 40 && L.blocks.length > 5 && L.roads.length > 10 && L.lamps.length > 10 && L.parked.length > 10 && L.rides.length > 5, "the city is full");
for (const r of [...foot, ...L.blocks, ...L.roads]) for (const c of clear) assert.ok(!hit(r, c), `the set's own ground stays free: ${r}`);
foot.forEach((a, i) => { for (const r of L.roads) assert.ok(!hit(a, r), "no building on a street"); for (const b of foot.slice(0, i)) assert.ok(!hit(a, b), "no building in another"); });
for (const r of L.rides) { const x: Rect = r.along === "x" ? [r.from, r.to, r.at - 1.7, r.at + 1.7] : [r.at - 1.7, r.at + 1.7, r.from, r.to]; for (const c of clear) assert.ok(!hit(x, c), "no vehicle drives through the set"); for (const p of L.parked) assert.ok(!hit(x, [p.x - 3.7, p.x + 3.7, p.z - 1.7, p.z + 1.7]), "a moving vehicle passes the parked ones"); }
for (const b of L.blocks) { let last = strollAt(b, 0); for (let u = 0; u <= 200; u += 0.25) { const p = strollAt(b, u); assert.ok(Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.4, "a passer-by never jumps"); assert.ok(p[0] > b[0] && p[0] < b[1] && p[1] > b[2] && p[1] < b[3], "he stays on the pavement"); for (const f of foot) assert.ok(!hit([p[0] - 0.7, p[0] + 0.7, p[1] - 0.4, p[1] + 0.4], f), "he never walks through a building"); last = p; } }
assert.deepEqual(lifeLayout({ area, clear, origin: [10, 20], seed: 3 }), L, "the same city on every frame");
for (const r of L.rides) { const mid = 20 + Math.round((r.at - 20) / GRID.z) * GRID.z; assert.equal(Math.sign(r.at - mid), -r.dir, "traffic keeps left"); }
assert.ok(GRID.road > 4 * 1.7, "two lanes fit");
console.log(`City life: ${L.lots.length} buildings, ${L.parked.length} parked, ${L.rides.length} driving, ${L.blocks.length} blocks passed`);
