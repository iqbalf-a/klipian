/* B105 geometry built from numbers (no file), for shapes.tsx and the kit check:
   - extrudeGeometry: a flat silhouette [x, y][] (metres, x right, y up) given a thickness and rounded edges, centred on its thickness: knives, scissors, keys,
     sandals, chair backs, sign boards, phone and remote bodies, leaves, slices of bread, a cut-out shape on a wall;
   - blobGeometry: a sphere pushed in and out by smooth seeded bumps, then stretched to `size`: fruit, vegetables, rocks, bread, buns, cushions, bags, bushes. */
import * as THREE from "three";

/** B110: Earcut can triangulate a sliver between aligned holes that collapses
 * when ExtrudeGeometry stores its vertices as float32. Filter the actual GPU
 * coordinates, keeping the caps and sides in their original material groups. */
export function cleanExtrusion(g: THREE.ExtrudeGeometry): THREE.ExtrudeGeometry {
  const { position, uv } = g.attributes;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const keep: number[] = [];
  for (const group of g.groups) {
    const start = keep.length;
    for (let i = group.start; i < group.start + group.count; i += 3) {
      a.fromBufferAttribute(position, i);
      b.fromBufferAttribute(position, i + 1).sub(a);
      c.fromBufferAttribute(position, i + 2).sub(a);
      if (b.cross(c).lengthSq() > 1e-14) keep.push(i, i + 1, i + 2);
    }
    group.start = start;
    group.count = keep.length - start;
  }
  if (keep.length !== position.count) {
    for (const [name, attr] of Object.entries({ position, uv })) {
      const compact = new THREE.BufferAttribute(new Float32Array(keep.length * attr.itemSize), attr.itemSize);
      keep.forEach((src, dst) => {
        for (let k = 0; k < attr.itemSize; k++) compact.setComponent(dst, k, attr.getComponent(src, k));
      });
      g.setAttribute(name, compact);
    }
    g.deleteAttribute("normal");
    g.computeVertexNormals();
  }
  return g;
}

export function extrudeGeometry(outline: [number, number][], depth: number, bevel = 0.004): THREE.ExtrudeGeometry {
  const s = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  const b = Math.min(bevel, depth / 2 - 1e-4);
  const g = new THREE.ExtrudeGeometry(s, { depth: depth - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 32 });
  g.translate(0, 0, -(depth - 2 * b) / 2);
  return cleanExtrusion(g);
}

/** B156: the normals of vertices that share a position averaged (shade smooth across a UV seam), the UVs kept: mergeVertices + computeVertexNormals without losing the seam's UVs */
export function smoothSeams<G extends THREE.BufferGeometry>(g: G): G {
  const p = g.getAttribute("position"), n = g.getAttribute("normal"), sum = new Map<string, number[]>(), key = (i: number) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 1e5) || 0).join();   // || 0: -0 at a seam (sin 2pi) is the same point as 0
  for (let i = 0; i < p.count; i++) { const s = sum.get(key(i)) ?? [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); sum.set(key(i), s); }
  for (let i = 0; i < p.count; i++) { const [x, y, z] = sum.get(key(i))!, l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); }
  n.needsUpdate = true;
  return g;
}

/** a lump: radius 1 sphere, each point moved along its normal by `lumpy` x a smooth seeded bump field, then scaled by size / 2 (so size is the whole width, height, depth) */
export function blobGeometry(size: [number, number, number], lumpy = 0.12, seed = 1, seg = 48): THREE.SphereGeometry {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7)), p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
  const f = [1.7, 2.3, 3.1].map((k, i) => k + ((Math.sin(seed * (i + 1) * 12.9898) * 43758.5453) % 1) * 0.8);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const bump = (Math.sin(v.x * f[0] * 2 + seed) * Math.sin(v.y * f[1] * 2 + seed * 1.3) + Math.sin(v.z * f[2] * 2 + seed * 0.7) * Math.sin(v.x * f[1] + v.y * f[2]) * 0.6) / 1.6;
    v.multiplyScalar(1 + lumpy * bump);
    p.setXYZ(i, (v.x * size[0]) / 2, (v.y * size[1]) / 2, (v.z * size[2]) / 2);
  }
  g.computeVertexNormals();
  return smoothSeams(g);
}
