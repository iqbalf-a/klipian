// Style test: an R15-like avatar: a tapered upper torso over a lower torso, a round head (a cylinder with rounded edges) with a
// flat face decal wrapped on its front, and arms and legs that are ONE continuous mesh each (a skinned mesh with two bones), so
// they bend smoothly at the elbow and knee instead of reading as two boxes. Everything is cartoon (cel shading + outline). Optional details: a hoodie (hood, drawstrings, pocket, hem, cuffs),
// track pants with a side stripe, sneakers with white soles. Units are studs, feet at y = 0, facing +Z, "L" = +X.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { CharacterDef, Pose } from "./types.ts";
import { torsoFront, torsoSide } from "./outfits.ts";

const d2r = Math.PI / 180;
/** rounded box; taper < 1 narrows the bottom (x and a little z) */
const rbox = (w: number, h: number, d: number, r: number, taper = 1) => {
  const g = new RoundedBoxGeometry(w, h, d, 4, r);
  if (taper !== 1) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = (p.getY(i) + h / 2) / h, k = taper + (1 - taper) * t;
      p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (0.93 + 0.07 * t));
    }
    g.computeVertexNormals();
  }
  return g;
};
// cartoon look (ian 2026-12-09): every part in three flat tones; outlines are added once the whole avatar is built (outlineAll)
const mat = (o: THREE.MeshToonMaterialParameters) => new THREE.MeshToonMaterial({ gradientMap: toonRamp(), ...o });
const put = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], p: [number, number, number], r: [number, number, number] = [0, 0, 0], s: [number, number, number] = [1, 1, 1]) => {
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(...p); mesh.rotation.set(...r.map((v) => v * d2r) as [number, number, number]); mesh.scale.set(...s);
  mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh;
};

// part sizes (studs)
// Classic head, measured on Roblox's classic-head renders (create.roblox.com head comparison, "Chill"): a cylinder with straight
// sides, a flat top and bottom, the edges rounded by ~0.2 of the width, about as tall as it is wide, no neck.
const HEAD_R = 0.62, HEAD_H = 1.2, HEAD_EDGE = 0.25;
/** the classic head as a lathe; u = 0.5 at the front (+Z), v = y / height (the decal covers the whole front, as on the real head) */
const HEAD = (() => {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0)];
  for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + (k / 10) * (Math.PI / 2); pts.push(new THREE.Vector2(HEAD_R - HEAD_EDGE + Math.cos(a) * HEAD_EDGE, HEAD_EDGE + Math.sin(a) * HEAD_EDGE)); }
  for (let k = 0; k <= 10; k++) { const a = (k / 10) * (Math.PI / 2); pts.push(new THREE.Vector2(HEAD_R - HEAD_EDGE + Math.cos(a) * HEAD_EDGE, HEAD_H - HEAD_EDGE + Math.sin(a) * HEAD_EDGE)); }
  pts.push(new THREE.Vector2(0, HEAD_H));
  const g = new THREE.LatheGeometry(pts, 64, -Math.PI, Math.PI * 2);
  const pos = g.getAttribute("position"), uv = g.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setY(i, pos.getY(i) / HEAD_H);
  return g;
})();

type Ctx = CanvasRenderingContext2D;
const EYE_X = [0.405, 0.595], INK = "#000", WATER = "#5ab0ea";
/** the classic eyes: solid vertical ovals */
const ovals = (g: Ctx, S: number, y = 0.28, rx = 0.03, ry = 0.07) => { g.fillStyle = INK; for (const x of EYE_X) { g.beginPath(); g.ellipse(x * S, y * S, rx * S, ry * S, 0, 0, Math.PI * 2); g.fill(); } };
/** a round-ended ink line through the points (unit square) */
const ink = (g: Ctx, S: number, w: number, pts: [number, number][]) => {
  g.strokeStyle = INK; g.lineWidth = w * S; g.lineCap = g.lineJoin = "round";
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x * S, y * S) : g.moveTo(x * S, y * S))); g.stroke();
};
const inkArc = (g: Ctx, S: number, w: number, x: number, y: number, rx: number, ry: number, a0: number, a1: number) => {
  g.strokeStyle = INK; g.lineWidth = w * S; g.lineCap = "round";
  g.beginPath(); g.ellipse(x * S, y * S, rx * S, ry * S, 0, a0 * Math.PI, a1 * Math.PI); g.stroke();
};
/** closed happy eyes: little arches */
const arches = (g: Ctx, S: number) => { for (const x of EYE_X) inkArc(g, S, 0.04, x, 0.31, 0.045, 0.045, 1.1, 1.9); };
/** brows: inner (toward the nose) and outer end heights, per eye */
const brows = (g: Ctx, S: number, inner: number, outer: number, w = 0.035) => {
  for (const [x, d] of [[EYE_X[0], -1], [EYE_X[1], 1]] as const) ink(g, S, w, [[x - d * 0.045, inner], [x + d * 0.055, outer]]);
};
const smileArc = (g: Ctx, S: number, dx = 0) => inkArc(g, S, 0.055, 0.5 + dx, 0.617, 0.157, 0.135, 0.04, 0.96);
const drop = (g: Ctx, S: number, x: number, y: number, r: number) => {
  g.fillStyle = WATER; g.beginPath(); g.moveTo(x * S, (y - r * 2) * S);
  g.quadraticCurveTo((x + r * 1.2) * S, (y - r * 0.3) * S, x * S, (y + r) * S); g.quadraticCurveTo((x - r * 1.2) * S, (y - r * 0.3) * S, x * S, (y - r * 2) * S); g.fill();
};

/**
 * Classic decal faces, drawn in a unit square that maps onto the whole front of the head (u across the width, v down the height).
 * "smile" is measured on the classic Smile decal (asset 144075659, 128 px): solid black vertical-oval eyes 0.06 x 0.14 centred at
 * x 0.405 / 0.595, y 0.28; the mouth a thick U arc (stroke 0.055, round ends) 0.37 wide, centred at x 0.5, from y 0.59 to 0.78.
 * The others (ian 2026-12-09) keep that language: flat black, no nose, no outline; brows only where the feeling needs them, a
 * little colour only for tears, sweat, teeth and tongue.
 */
// Discrete glances keep the texture cache bounded. Only open eyes move.
export type Glance = -1 | 0 | 1;
const eyes = (g: Ctx, S: number, glance: Glance, surprised = false) => {
  g.save();
  g.translate(glance * S * 0.052, 0);
  if (surprised) ovals(g, S, 0.29, 0.04, 0.085);
  else ovals(g, S);
  g.restore();
};
export const FACES: Record<string, (g: Ctx, S: number, glance?: Glance) => void> = {
  smile: (g, S, glance = 0) => { eyes(g, S, glance); smileArc(g, S); },
  // open laugh: closed eyes, a wide open mouth with teeth and tongue
  laugh: (g, S) => {
    arches(g, S);
    g.fillStyle = INK; g.beginPath(); g.moveTo(0.66 * S, 0.57 * S); g.ellipse(0.5 * S, 0.57 * S, 0.16 * S, 0.21 * S, 0, 0, Math.PI); g.closePath(); g.fill();
    g.save(); g.clip();
    g.fillStyle = "#fff"; g.fillRect(0.38 * S, 0.585 * S, 0.24 * S, 0.05 * S);
    g.fillStyle = "#e0657a"; g.beginPath(); g.ellipse(0.5 * S, 0.8 * S, 0.1 * S, 0.07 * S, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  },
  happy: (g, S) => { arches(g, S); smileArc(g, S); },
  shock: (g, S, glance = 0) => {
    eyes(g, S, glance, true);
    for (const x of EYE_X) inkArc(g, S, 0.035, x, 0.17, 0.06, 0.05, 1.15, 1.85);
    inkArc(g, S, 0.05, 0.5, 0.69, 0.07, 0.095, 0, 2);
  },
  sad: (g, S) => {
    ovals(g, S, 0.3, 0.03, 0.065);
    brows(g, S, 0.15, 0.2);
    inkArc(g, S, 0.05, 0.5, 0.8, 0.13, 0.1, 1.1, 1.9);
    drop(g, S, 0.37, 0.43, 0.025);
  },
  angry: (g, S) => {
    ovals(g, S, 0.3, 0.032, 0.06);
    brows(g, S, 0.22, 0.13, 0.045);
    inkArc(g, S, 0.05, 0.5, 0.77, 0.1, 0.06, 1.1, 1.9);
  },
  confused: (g, S, glance = 0) => {
    eyes(g, S, glance);
    inkArc(g, S, 0.035, EYE_X[0], 0.16, 0.055, 0.045, 1.15, 1.85);   // one brow up
    ink(g, S, 0.035, [[EYE_X[1] - 0.05, 0.19], [EYE_X[1] + 0.055, 0.17]]);
    ink(g, S, 0.045, Array.from({ length: 13 }, (_, i) => [0.38 + 0.02 * i, 0.69 + 0.025 * Math.sin((i / 12) * Math.PI * 3)] as [number, number]));
  },
  sleepy: (g, S) => {
    for (const x of EYE_X) inkArc(g, S, 0.035, x, 0.26, 0.045, 0.04, 0.12, 0.88);
    g.fillStyle = INK; g.beginPath(); g.ellipse(0.5 * S, 0.69 * S, 0.035 * S, 0.045 * S, 0, 0, Math.PI * 2); g.fill();
    g.font = `bold ${0.11 * S}px sans-serif`; g.fillText("z", 0.7 * S, 0.4 * S); g.font = `bold ${0.075 * S}px sans-serif`; g.fillText("z", 0.78 * S, 0.3 * S);
  },
  wink: (g, S) => {
    g.fillStyle = INK; g.beginPath(); g.ellipse(EYE_X[0] * S, 0.28 * S, 0.03 * S, 0.07 * S, 0, 0, Math.PI * 2); g.fill();
    inkArc(g, S, 0.04, EYE_X[1], 0.31, 0.045, 0.045, 1.1, 1.9);
    smileArc(g, S, 0.02);
    g.fillStyle = "#e0657a"; g.beginPath(); g.ellipse(0.58 * S, 0.77 * S, 0.035 * S, 0.04 * S, 0, 0, Math.PI); g.fill();
  },
  grimace: (g, S) => {
    ovals(g, S, 0.29, 0.03, 0.065);
    brows(g, S, 0.15, 0.19, 0.03);
    const x0 = 0.35 * S, y0 = 0.62 * S, w = 0.3 * S, h = 0.13 * S;
    g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x0, y0, w, h, 0.045 * S); g.fill();
    g.strokeStyle = INK; g.lineWidth = 0.02 * S;
    g.beginPath(); g.moveTo(x0, y0 + h / 2); g.lineTo(x0 + w, y0 + h / 2); for (let k = 1; k < 4; k++) { g.moveTo(x0 + (w * k) / 4, y0); g.lineTo(x0 + (w * k) / 4, y0 + h); } g.stroke();
    g.lineWidth = 0.035 * S; g.beginPath(); g.roundRect(x0, y0, w, h, 0.045 * S); g.stroke();
    drop(g, S, 0.75, 0.3, 0.03);
  },
};
const faceCache = new Map<string, THREE.Texture>();
/** head texture (1024 x 512, wraps 360 degrees): skin, and the decal projected flat onto the front half (x = sin(angle)) */
const classicHeadTexture = (skin: string, face: string, glance: Glance) => {
  const key = skin + face + ":" + glance;
  let t = faceCache.get(key);
  if (!t) {
    const draw = FACES[face];
    if (!draw) throw new Error(`unknown face "${face}". Known: ${Object.keys(FACES).join(", ")}`);
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = skin; g.fillRect(0, 0, 1024, 512);
    const F = 512, f = document.createElement("canvas"); f.width = f.height = F;
    draw(f.getContext("2d")!, F, glance);
    for (let x = 0; x < 1024; x++) {
      const ang = (x / 1024 - 0.5) * Math.PI * 2;
      if (Math.abs(ang) > 1.5) continue;
      g.drawImage(f, (0.5 + Math.sin(ang) / 2) * F, 0, 1, F, x, 0, 1, 512);
    }
    t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    faceCache.set(key, t);
  }
  return t;
};
const UPPER_TORSO = rbox(1.9, 1.5, 0.95, 0.28, 0.88);
const LOWER_TORSO = rbox(1.72, 0.5, 0.9, 0.2);
const SHOE = rbox(0.86, 0.4, 1.12, 0.18), SOLE = rbox(0.87, 0.2, 1.13, 0.09), LACE = rbox(0.42, 0.06, 0.1, 0.03);
export const LEG = { hipY: 2.24, thigh: 0.95, shin: 0.92, sole: 0.36 } as const;
const HIP_Y = LEG.hipY;

/** one band of a limb, from the previous band's end down to depth `to`: colour, half-width, an optional stripe down the outer side */
type Band = { to: number; color: string; r: number; stripe?: string };
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * A limb hanging from y = 0 down to the last band's depth: a rounded-square tube with rounded ends, coloured per band, skinned
 * to two bones (upper at y = 0, lower at -joint) with the weights blended over 0.5 studs around the joint, so it bends as one piece.
 * Returns the mesh and the lower bone (rotate its x to bend; hang things from it).
 */
const limb = (bands: Band[], joint: number, side: number) => {
  const L = bands[bands.length - 1].to, CAP = 0.2;
  const prof: { d: number; r: number; c: string; stripe?: string }[] = [];
  let from = 0;
  for (const b of bands) {
    const n = Math.max(2, Math.ceil((b.to - from) / 0.03));
    for (let k = 0; k <= n; k++) prof.push({ d: from + ((b.to - from) * k) / n, r: b.r, c: b.color, stripe: b.stripe });
    from = b.to;
  }
  for (const p of prof) { const e = Math.min(p.d, L - p.d); if (e < CAP) p.r *= Math.sqrt(Math.max(0, 1 - ((CAP - e) / CAP) ** 2)) * 0.6 + 0.4 * (e / CAP); }
  prof.reverse(); // the lathe wants y increasing (bottom first) for outward normals
  const SEG = 48, P = prof.length;
  const g = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p.r, -p.d)), SEG, Math.PI); // seam at the back
  const pos = g.getAttribute("position"), cols: number[] = [], si: number[] = [], sw: number[] = [];
  const col = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), a = Math.atan2(z, x);
    const k = (Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4) ** -0.25; // circle -> rounded square
    pos.setX(i, x * k); pos.setZ(i, z * k);
    const p = prof[i % P];
    col.set(p.stripe && side * x > 0 && Math.abs(z * k) < 0.08 ? p.stripe : p.c);
    cols.push(col.r, col.g, col.b);
    const w = smooth(joint - 0.25, joint + 0.25, -pos.getY(i));
    si.push(0, 1, 0, 0); sw.push(1 - w, w, 0, 0);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
  g.computeVertexNormals();
  const nrm = g.getAttribute("normal"), n = new THREE.Vector3();
  for (let j = 0; j < P; j++) { // weld the seam's normals
    const a = j, b = SEG * P + j;
    n.set(nrm.getX(a) + nrm.getX(b), nrm.getY(a) + nrm.getY(b), nrm.getZ(a) + nrm.getZ(b)).normalize();
    nrm.setXYZ(a, n.x, n.y, n.z); nrm.setXYZ(b, n.x, n.y, n.z);
  }
  const mesh = new THREE.SkinnedMesh(g, mat({ vertexColors: true }));
  const upper = new THREE.Bone(), lower = new THREE.Bone();
  lower.position.y = -joint; upper.add(lower); mesh.add(upper);
  mesh.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton([upper, lower]));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false; // the bound box does not follow the bones
  return { mesh, lower };
};

// ---- Cartoon look for hair and accessories (ian 2026-12-09 picked design 9 of ten): three flat tones (cel shading) and a dark
// outline. Every hair style and every accessory (hats, glasses, ...) goes through toonMesh, so they all share the look.
let ramp: THREE.DataTexture | null = null;
const toonRamp = () => {
  if (!ramp) {
    ramp = new THREE.DataTexture(new Uint8Array([110, 110, 110, 255, 185, 185, 185, 255, 255, 255, 255, 255]), 3, 1);
    ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
  }
  return ramp;
};
/** the mesh in flat tones plus its outline: a copy pushed out along welded normals (so hard edges do not split), back faces only */
const toonMesh = (geo: THREE.BufferGeometry, color: string, outline = 0.025, doubleSide = false) => {
  const g = new THREE.Group();
  const body = new THREE.Mesh(geo, mat({ color, side: doubleSide ? THREE.DoubleSide : THREE.FrontSide }));
  body.castShadow = body.receiveShadow = true;
  body.userData.outlined = true;
  g.add(body, new THREE.Mesh(outlineGeo(geo, outline), OUTLINE));
  return g;
};
const OUTLINE = new THREE.MeshBasicMaterial({ color: "#1a1410", side: THREE.BackSide });
/** the outline shell: a copy pushed out along welded normals (so hard edges do not split); skin weights kept for bending limbs */
const outlineGeo = (geo: THREE.BufferGeometry, width: number) => {
  const bare = geo.clone(); for (const k of Object.keys(bare.attributes)) if (!["position", "skinIndex", "skinWeight"].includes(k)) bare.deleteAttribute(k);
  const shell = mergeVertices(bare); shell.computeVertexNormals();
  const pos = shell.getAttribute("position"), nor = shell.getAttribute("normal");
  for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) + nor.getX(i) * width, pos.getY(i) + nor.getY(i) * width, pos.getZ(i) + nor.getZ(i) * width);
  return shell;
};
const outlineCache = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();
/** outline every mesh under root not outlined yet: 0.03 studs, thinner on thin parts (cords, laces) */
const outlineAll = (root: THREE.Object3D) => {
  const meshes: THREE.Mesh[] = [];
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh && !o.userData.outlined && (o as THREE.Mesh).material !== OUTLINE) meshes.push(o as THREE.Mesh); });
  for (const m of meshes) {
    let shell = outlineCache.get(m.geometry);
    if (!shell) {
      m.geometry.computeBoundingBox(); const sz = m.geometry.boundingBox!.getSize(new THREE.Vector3());
      shell = outlineGeo(m.geometry, Math.min(0.03, 0.15 * Math.min(sz.x, sz.y, sz.z)));
      outlineCache.set(m.geometry, shell);
    }
    let o: THREE.Mesh;
    if ((m as THREE.SkinnedMesh).isSkinnedMesh) {
      const sm = m as THREE.SkinnedMesh, so = new THREE.SkinnedMesh(shell, OUTLINE);
      so.bind(sm.skeleton, sm.bindMatrix); so.frustumCulled = false; o = so;
    } else o = new THREE.Mesh(shell, OUTLINE);
    m.userData.outlined = true; m.add(o);
  }
};

/**
 * Hair: one mass offset from the cylinder head (flat top, rounded edge, straight sides), shaped by its hairline (`line`, a
 * fraction of the head height by angle from the front), thickness, volume over the forehead (`lift`) and how fast the edge
 * curls in (`edge`). Extras: part = a parting line at the front centre; scallop = the lower edge cut into n clumps
 * (pow 0.5 = round clumps, ~3 = pointed spikes).
 */
type HairCut = { line: (phi: number) => number; thick: number; lift: number; edge: number; segs?: number; part?: boolean; scallop?: { n: number; amp: number; pow?: number }; under?: HairCut; fade?: number; spikes?: boolean };   // fade: the under shell's colour mixed this far towards skin grey (a faded side)
const smoothK = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** a hairline through front / temple / side / back heights at |angle| 0, 0.9, 1.6 and 2.6 rad */
const ring = (front: number, temple: number, side: number, back: number) => (phi: number) => {
  const a = Math.abs(phi);
  return a < 0.9 ? THREE.MathUtils.lerp(front, temple, smoothK(0.3, 0.9, a)) : a < 1.6 ? THREE.MathUtils.lerp(temple, side, smoothK(0.9, 1.6, a)) : THREE.MathUtils.lerp(side, back, smoothK(1.6, 2.6, a));
};
const shellGeo = (cut: HairCut) => {
  const R = HEAD_R + cut.thick, TOP = HEAD_H + cut.thick, RC = HEAD_EDGE + cut.thick * 0.5;
  const prof: THREE.Vector2[] = [];
  for (let y = 0; y <= TOP - RC + 1e-6; y += 0.0125) prof.push(new THREE.Vector2(R, y));
  for (let k = 1; k <= 14; k++) { const a = (k / 14) * (Math.PI / 2); prof.push(new THREE.Vector2(R - RC + Math.cos(a) * RC, TOP - RC + Math.sin(a) * RC)); }
  prof.push(new THREE.Vector2(0, TOP));
  const geo = new THREE.LatheGeometry(prof, cut.segs ?? 96, -Math.PI, Math.PI * 2);
  const pos = geo.getAttribute("position"), sc = cut.scallop;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const r0 = Math.hypot(x, z), phi = r0 < 1e-4 ? 0 : Math.atan2(x, z);
    const b = HEAD_H * (cut.line(phi) - (sc ? sc.amp * Math.abs(Math.cos((phi * sc.n) / 2)) ** (sc.pow ?? 0.5) : 0));
    if (y < b) y = b;
    const tuck = smoothK(b, b + cut.edge, y);                               // the edge curls in to the head, so the mass reads thick
    y += smoothK(TOP - 0.45, TOP, y) * tuck * cut.lift * Math.max(0, Math.cos(phi)); // volume over the forehead; the edge stays on the hairline
    if (r0 >= 1e-4) {
      let k = (HEAD_R + 0.012 + (R - HEAD_R - 0.012) * tuck) / R;
      if (cut.part) k *= 1 - 0.05 * tuck * Math.exp(-((phi / 0.05) ** 2)) * smoothK(b + 0.1, b + 0.3, y);
      x *= k; z *= k;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
};
const QUIFF: HairCut = { line: ring(0.9, 0.76, 0.6, 0.32), thick: 0.09, lift: 0.24, edge: 0.1 };
export const HAIR: Record<string, HairCut> = {
  runcing: { line: ring(0.95, 0.84, 0.66, 0.45), thick: 0.1, lift: 0.1, edge: 0.08, segs: 192, scallop: { n: 12, amp: 0.13, pow: 3 } },
  mangkok: { line: ring(0.84, 0.8, 0.52, 0.44), thick: 0.1, lift: 0.03, edge: 0.05 },
  jambul: QUIFF,
  cepak: { line: ring(0.9, 0.8, 0.64, 0.36), thick: 0.05, lift: 0, edge: 0.06 },
  "belah tengah": { line: (p) => ring(0.9, 0.74, 0.58, 0.3)(p) - 0.07 * Math.exp(-(((Math.abs(p) - 0.5) / 0.3) ** 2)), thick: 0.08, lift: 0.05, edge: 0.12, part: true },
  gondrong: { line: ring(0.9, 0.74, 0.34, 0.12), thick: 0.1, lift: 0.05, edge: 0.1, segs: 180, scallop: { n: 11, amp: 0.07 } },
  // the modern cut (ian 2026-12-11, "modern dan gaul"): a full textured top with a fringe swept to one side, over close-cropped sides (the under shell)
  "two block": { line: ring(0.95, 0.88, 0.74, 0.56), thick: 0.06, lift: 0, edge: 0.05,
    under: { line: ring(0.9, 0.8, 0.6, 0.34), thick: 0.02, lift: 0, edge: 0.04 }, fade: 0.45, spikes: true },
};
/** textured spikes over the crown, swept up and forward, the front row leaning over the forehead as a fringe (the modern cut) */
const hairSpikes = (color: string) => {
  const g = new THREE.Group(), top = HEAD_H + 0.05, rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const rows: [number, number, number][] = [];   // [x, z, size]
  for (let i = 0; i < 5; i++) rows.push([-0.4 + i * 0.2, 0.42, 1.15]);
  for (let i = 0; i < 4; i++) rows.push([-0.3 + i * 0.2, 0.18, 1.1]);
  for (let i = 0; i < 4; i++) rows.push([-0.3 + i * 0.2, -0.08, 1]);
  for (let i = 0; i < 3; i++) rows.push([-0.2 + i * 0.2, -0.32, 0.85]);
  rows.forEach(([x, z, s], i) => {
    const h = (0.3 + 0.12 * rnd(i, 1)) * s, geo = new THREE.ConeGeometry(0.15 * s, h, 4);
    geo.translate(0, h / 2 - 0.05, 0);
    const m = toonMesh(geo, color, 0.02);
    m.position.set(x, top - 0.02 - (z > 0.4 ? 0.06 : 0), z);
    m.rotation.set(0.55 + 0.25 * (z > 0.3 ? 1 : 0) + 0.2 * (rnd(i, 2) - 0.5), rnd(i, 3) * 0.8, -0.35 + 0.3 * (rnd(i, 4) - 0.5) - x * 0.6);
    g.add(m);
  });
  return g;
};
/** under a hat the hair loses its volume, so it stays inside the hat */
const toonHair = (style: string, color: string, underHat: boolean) => {
  const cut = HAIR[style], g = toonMesh(shellGeo(underHat ? { ...cut, lift: 0 } : cut), color, 0.025, true);
  if (cut.spikes && !underHat) g.add(hairSpikes(color));
  if (cut.under) g.add(toonMesh(shellGeo(cut.under), "#" + new THREE.Color(color).lerp(new THREE.Color("#b8a898"), cut.fade ?? 0).getHexString(), 0.02, true));
  return g;
};

// ---- Accessories, in head units (the head group: bottom at y 0, front +Z). Eyes sit at y 0.864, x +-0.118; anything worn over
// the forehead stays above y 0.98 so the eyes stay clear.
const lathe = (pts: [number, number][], segs = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
const arc = (cx: number, cy: number, rad: number, a0: number, a1: number, n = 6): [number, number][] =>
  Array.from({ length: n + 1 }, (_, k) => { const a = a0 + ((a1 - a0) * k) / n; return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]; });
const at = (o: THREE.Object3D, p: [number, number, number], rotDeg: [number, number, number] = [0, 0, 0]) => {
  o.position.set(...p); o.rotation.set(...(rotDeg.map((v) => v * d2r) as [number, number, number])); return o;
};
const HALF_PI = Math.PI / 2;
export const ACCESSORIES: Record<string, { hat: boolean; build: (color: string) => THREE.Object3D }> = {
  // baseball cap: a crown over the hair, a curved front brim, a button on top
  topi: { hat: true, build: (c) => {
    const g = new THREE.Group();
    g.add(toonMesh(shellGeo({ line: () => 0.87, thick: 0.16, lift: 0.06, edge: 0.03 }), c, 0.025, true));
    const brim = new THREE.Shape(); brim.moveTo(-0.56, 0); brim.absellipse(0, 0, 0.56, 0.5, Math.PI, 0, true); brim.lineTo(-0.56, 0);
    g.add(at(toonMesh(new THREE.ExtrudeGeometry(brim, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 24 }), c), [0, 1.1, 0.5], [96, 0, 0]));
    g.add(at(toonMesh(new THREE.SphereGeometry(0.06, 12, 8), c, 0.015), [0, HEAD_H + 0.2, 0]));
    return g;
  } },
  // beanie: a tall soft crown, a folded cuff, a pompom
  kupluk: { hat: true, build: (c) => {
    const g = new THREE.Group(), R = HEAD_R + 0.15;
    g.add(toonMesh(shellGeo({ line: () => 0.84, thick: 0.15, lift: 0.2, edge: 0.03 }), c, 0.025, true));
    const cuff = lathe([[R - 0.03, 0], ...arc(R + 0.02, 0.04, 0.04, -HALF_PI, 0), ...arc(R + 0.02, 0.2, 0.04, 0, HALF_PI), [R - 0.03, 0.24]]);
    g.add(at(toonMesh(cuff, new THREE.Color(c).offsetHSL(0, 0, -0.05).getStyle()), [0, 0.98, 0]));
    g.add(at(toonMesh(new THREE.IcosahedronGeometry(0.17, 2), "#f2efe8"), [0, HEAD_H + 0.42, 0]));
    return g;
  } },
  // peci (songkok): a short flat-topped drum, tipped back a little
  peci: { hat: true, build: (c) => {
    const R = HEAD_R + 0.17;
    return at(toonMesh(lathe([[R - 0.03, 0], [R, 0.03], ...arc(R - 0.06, 0.32, 0.06, 0, HALF_PI), [0, 0.38]]), c), [0, 0.99, -0.02], [-6, 0, 0]);
  } },
  // caping: the conical farmer's hat, its underside resting on the hair (profile from the underside up, so faces point out)
  caping: { hat: true, build: (c) => at(toonMesh(lathe([[0, 0.5], [0.5, 0.28], [1.2, -0.03], [1.3, -0.02], [1.28, 0.02], [1.0, 0.16], [0.5, 0.42], [0, 0.66]]), c), [0, 1.0, 0]) },
  // glasses: two rounded frames over the eyes, a bridge, arms curving round the head (under the hair at the sides); no shadow on the face
  kacamata: { hat: false, build: (c) => {
    const g = new THREE.Group(), Y = 0.864, Z = HEAD_R + 0.03;
    const rr = <T extends THREE.Path>(s: T, w: number, h: number, r: number): T => {
      s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
      s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r);
      s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s;
    };
    const frame = rr(new THREE.Shape(), 0.34, 0.26, 0.09); frame.holes.push(rr(new THREE.Path(), 0.27, 0.19, 0.06));
    const fg = new THREE.ExtrudeGeometry(frame, { depth: 0.03, bevelEnabled: false, curveSegments: 6 });
    for (const sx of [-1, 1]) {
      g.add(at(toonMesh(fg, c, 0.012), [sx * 0.185, Y, Z]));
      const arm = new THREE.CatmullRomCurve3([[0.35, 0.05, Z + 0.015], [0.55, 0.05, 0.42], [0.68, 0.05, 0.12], [0.69, 0.02, -0.3]].map(([x, y, z]) => new THREE.Vector3(sx * x, Y + y, z)));
      g.add(toonMesh(new THREE.TubeGeometry(arm, 24, 0.02, 6), c, 0.012));
    }
    g.add(at(toonMesh(rbox(0.06, 0.03, 0.03, 0.012), c, 0.012), [0, Y + 0.04, Z + 0.015]));            // bridge
    g.traverse((o) => { o.castShadow = false; });
    return g;
  } },
};

export class Avatar15 {
  readonly root = new THREE.Group();
  private lean = new THREE.Group();
  private head = new THREE.Group();
  private shoulder = { L: new THREE.Group(), R: new THREE.Group() };
  private elbow: Record<"L" | "R", THREE.Object3D> = { L: new THREE.Object3D(), R: new THREE.Object3D() };
  private hip = { L: new THREE.Group(), R: new THREE.Group() };
  private ankle = { L: new THREE.Group(), R: new THREE.Group() };
  private knee: Record<"L" | "R", THREE.Object3D> = { L: new THREE.Object3D(), R: new THREE.Object3D() };
  private hand = { L: new THREE.Object3D(), R: new THREE.Object3D() };
  private headMat = mat({});

  readonly def: CharacterDef;
  constructor(def: CharacterDef, expression = "smile") {
    this.def = def;
    const { skin, outfit } = def;
    const shirt = outfit.torso.color, sleeve = outfit.sleeves?.color ?? shirt;
    const sleeveLen = outfit.sleeves?.length ?? 1, legLen = outfit.legs.length ?? 1;
    const pants = mat({ color: outfit.legs.color }), shoe = mat({ color: outfit.legs.shoes ?? "#1a1a1f" });
    const white = mat({ color: "#f4f4f2" });
    this.root.add(this.lean);
    this.lean.position.y = HIP_Y;

    // torso: box material order +x, -x, +y, -y, +z (front), -z
    const shirtM = mat({ color: shirt });
    const side = mat({ map: torsoSide(outfit.torso) }), front = mat({ map: torsoFront(outfit.torso) });
    put(this.lean, UPPER_TORSO, outfit.torso.kind === "plain" ? shirtM : [side, side, shirtM, shirtM, front, side], [0, 1.05, 0]);
    put(this.lean, LOWER_TORSO, pants, [0, 0.12, 0]);
    if (def.hoodie) {
      const fold = mat({ color: new THREE.Color(shirt).offsetHSL(0, 0, -0.06).getStyle() });
      put(this.lean, rbox(1.74, 0.22, 0.94, 0.1), fold, [0, 0.38, 0]);                                     // hem band
      put(this.lean, new THREE.TorusGeometry(0.5, 0.17, 10, 24), shirtM, [0, 1.82, -0.02], [90, 0, 0], [1.05, 0.9, 1]); // collar
      put(this.lean, rbox(1.2, 0.55, 0.5, 0.22), fold, [0, 1.86, -0.42], [-18, 0, 0]);                   // hood bunched behind the neck
      put(this.lean, rbox(1.08, 0.42, 0.08, 0.04), fold, [0, 0.66, 0.46]);                                // front pocket
      const cord = mat({ color: def.hoodie.strings });
      for (const sx of [-1, 1]) {
        put(this.lean, new THREE.CylinderGeometry(0.035, 0.035, 0.5, 6), cord, [sx * 0.17, 1.52, 0.5]);
        put(this.lean, new THREE.CylinderGeometry(0.05, 0.05, 0.1, 6), cord, [sx * 0.17, 1.24, 0.5]);
      }
    }

    for (const s of ["L", "R"] as const) {
      const sx = s === "L" ? 1 : -1;
      this.shoulder[s].position.set(sx * 1.24, 1.62, 0);
      this.shoulder[s].rotation.order = "ZXY";
      this.lean.add(this.shoulder[s]);
      const cuff = new THREE.Color(sleeve).offsetHSL(0, 0, -0.06).getStyle();
      const arm = limb(
        sleeveLen > 0.75 ? [{ to: 1.72, color: sleeve, r: 0.37 }, ...(def.hoodie ? [{ to: 1.84, color: cuff, r: 0.4 }] : []), { to: 2.25, color: skin, r: 0.33 }]
          : sleeveLen > 0.25 ? [{ to: 0.85, color: sleeve, r: 0.38 }, { to: 2.25, color: skin, r: 0.34 }]
            : [{ to: 2.25, color: skin, r: 0.35 }], 1.05, sx);
      arm.mesh.position.y = 0.2;
      this.shoulder[s].add(arm.mesh);
      this.elbow[s] = arm.lower;
      this.hand[s].position.y = -1.2;
      this.elbow[s].add(this.hand[s]);

      this.hip[s].position.set(sx * 0.45, 0, 0);
      this.lean.add(this.hip[s]);
      const leg = limb(legLen > 0.6 ? [{ to: 2.1, color: outfit.legs.color, r: 0.42, stripe: def.pantsStripe }]
        : [{ to: 0.95, color: outfit.legs.color, r: 0.43 }, { to: 2.1, color: skin, r: 0.37 }], 1.05, sx);
      leg.mesh.position.y = 1.05 - LEG.thigh;
      this.hip[s].add(leg.mesh);
      this.knee[s] = leg.lower;
      // sneaker: upper, white sole, laces
      const ankle = this.ankle[s];
      ankle.position.y = -LEG.shin;
      this.knee[s].add(ankle);
      put(ankle, SHOE, shoe, [0, LEG.shin - 1, 0.12]);
      put(ankle, SOLE, white, [0, 0.1 - LEG.sole, 0.12]);
      for (let k = 0; k < 3; k++) put(ankle, LACE, white, [0, LEG.shin - 0.81, 0.18 + k * 0.16]);
    }

    this.head.position.set(0, 1.84, 0);
    this.head.scale.setScalar(1.25); // a big head, as the toy-like avatars have
    put(this.head, HEAD, this.headMat, [0, 0, 0]);
    const worn = (def.accessories ?? []).map((a) => ({ ...a, ...ACCESSORIES[a.kind] }));
    if (!HAIR[def.hair.style]) throw new Error(`unknown hair "${def.hair.style}". Known: ${Object.keys(HAIR).join(", ")}`);
    this.head.add(toonHair(def.hair.style, def.hair.color, worn.some((a) => a.hat)));
    for (const a of worn) this.head.add(a.build(a.color));
    this.lean.add(this.head);
    outlineAll(this.root);
    this.setExpression(expression);
  }

  setExpression(name: string, glance: Glance = 0) {
    const texture = classicHeadTexture(this.def.skin, name, glance);
    if (texture === this.headMat.map) return;
    this.headMat.map = texture;
    this.headMat.needsUpdate = true;
  }

  /** degrees; the blocky avatar's channels plus L/R.elbow and L/R.knee (bend, + = forearm forward / shin back) */
  setPose(p: Pose) {
    const v = (k: string) => p[k] ?? 0;
    for (const s of ["L", "R"] as const) {
      const sx = s === "L" ? 1 : -1, pitch = v(`${s}.shoulderPitch`), roll = v(`${s}.shoulderRoll`);
      this.shoulder[s].rotation.set(-pitch * d2r, 0, sx * roll * d2r * (Math.cos(pitch * d2r) >= 0 ? 1 : -1));
      this.elbow[s].rotation.x = -v(`${s}.elbow`) * d2r;
      this.hip[s].rotation.x = -v(`${s}.hipPitch`) * d2r;
      this.knee[s].rotation.x = v(`${s}.knee`) * d2r;
      this.ankle[s].rotation.x = v(`${s}.anklePitch`) * d2r;
    }
    this.head.rotation.set(v("headPitch") * d2r, v("headYaw") * d2r, v("headRoll") * d2r, "YXZ");
    this.lean.rotation.x = v("torsoPitch") * d2r;
    this.lean.position.y = HIP_Y + v("rootY");
  }

  /** Attachment points for fitted clothing and hair that follow the pose. */
  wardrobeAnchors() {
    return { head: this.head, torso: this.lean, shoulder: this.shoulder, elbow: this.elbow, hip: this.hip };
  }

  handAnchor(s: "L" | "R") { return this.hand[s]; }
  ankleAnchor(s: "L" | "R") { return this.ankle[s]; }
}
