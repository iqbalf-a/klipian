/* B156 shade smooth (src/ricks3/shapegeo.ts, shapes.tsx): `npm test`. Vertices that share a position share one normal, so a round prop shows no seam line:
   a blob (its UV seam and its poles) after smoothSeams, and three's own LatheGeometry normals, which computeVertexNormals() used to split at the seam. */
import assert from "node:assert/strict";
import * as THREE from "three";
import { blobGeometry, smoothSeams } from "../src/ricks3/shapegeo.ts";

/** the largest angle (degrees) between the normals of two vertices at the same position (float32 normals: about 0.02 when equal) */
function seamGap(g: THREE.BufferGeometry): number {
  const p = g.getAttribute("position"), n = g.getAttribute("normal"), first = new Map<string, number>();
  let worst = 0;
  for (let i = 0; i < p.count; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 1e5) || 0).join(), j = first.get(k);
    if (j === undefined) { first.set(k, i); continue; }
    const dot = n.getX(i) * n.getX(j) + n.getY(i) * n.getY(j) + n.getZ(i) * n.getZ(j);
    worst = Math.max(worst, (Math.acos(Math.min(1, Math.max(-1, dot))) * 180) / Math.PI);
  }
  return worst;
}

const blob = blobGeometry([0.3, 0.2, 0.25], 0.15, 3);
assert.ok(seamGap(blob) < 0.1, `a blob's seam and poles share their normals (gap ${seamGap(blob).toFixed(2)} degrees)`);
assert.equal(blob.getAttribute("uv").count, blob.getAttribute("position").count, "smoothSeams keeps the UVs (a ph material still maps)");

const pot = new THREE.LatheGeometry([[0.12, 0], [0.14, 0.1], [0.1, 0.2]].map(([r, y]) => new THREE.Vector2(r, y)), 48);
pot.normalizeNormals();   // as shapes.tsx Lathe does: three leaves the last profile point's normal unnormalised
assert.ok(seamGap(pot) < 0.1, "three's lathe normals are smooth across the seam");
const split = pot.clone(); split.computeVertexNormals();
assert.ok(seamGap(split) > 1, "computeVertexNormals() splits them at the seam: shapes.tsx Lathe must not call it");
assert.ok(seamGap(smoothSeams(split)) < 0.1, "smoothSeams joins a split seam again");
console.log("smooth: 5 passed");
