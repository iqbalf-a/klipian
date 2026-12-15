/* Peternak sapi yang menyuapkan magnet ke sapinya: this video's own world. A village in the morning sun (B134): two open cattle sheds side by side under
   corrugated zinc roofs on steel posts, a brick half wall at the back, steel pipe stall rails, a concrete trough along the feeding lane, three cattle in each
   eating grass from it; in the packed-earth yard in front each man's best bull tied at a wooden post with a rubber feed tub under its head (Ilham's a red-
   brown Bali bull, Bowo's a white Ongole bull with a hump and dewlap); the committee's white peaked tent with its banner, a crate with the cash box and plastic chairs;
   at the right the lot of a pulled-down house: broken brick walls, a heap of rubble, roof-tile shards, wild grass, nails and wire lying in it, a man cutting
   grass; elephant grass all round, young green paddies in front, the road behind with motorbikes loaded with grass and pickups carrying a bull, houses in rows and
   coconut palms (B100, B140).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing is a pure function of the voice's
   seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Dust, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, U, cap, ell, paint, sculpt, sph, type Sdf } from "../../src/ricks3/sdf.ts";
import { Sawah } from "../../src/ricks3/fields.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import {
  BRUSHING, BOWO_R, BULL_I, GRASS_PLOTS, ILHAM_L, LANE_COWS, LANE_X, LOT, MAGNET2, MAGNET_IN, MOVERS, NAILS, NECK, PADDIES, POST_B, POST_I, ROAD, ROAD_A, SHED, SIGN_TENT, STALL_B, STALL_I,
  CRATE, TENT, TROUGH_H, TROUGH_X, TROUGH_Z, TUB_B, TUB_I, ARIT, LEAVE_SET, arch, bullB, groan, headB, headI, mouthOf, stepSwing, type Body, type Cow, type Head,
} from "./cast.ts";

type P3 = [number, number, number];
const mixP = (a: P3, b: P3, u: number): P3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a closed ball turned from a half circle (B162: it starts and ends on the axis) */
const ball = (r: number, seg = 32) => lathe(Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [Math.max(0, r * Math.cos(a)), r * Math.sin(a)] as [number, number]; }), seg);
const WOOD = (c = "#a8774a", rep: [number, number] = [1, 2]): MadeMat => ({ color: c, ph: "wood", rep });
const STEEL: MadeMat = { color: "#9aa3ad", fin: "brushed", metal: 0.85, rough: 0.35, env: 2.6 };
const shape = (pts: [number, number][]) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
/** one grass blade: a flat tapered leaf given a hair of thickness, leaning `tilt` and turned `yaw` (lowpoly: blades are background, B156 4) */
const blade = (h: number, w: number, tilt: number, yaw: number, x: number, z: number, y = 0) =>
  ext(shape([[-w / 2, 0], [w / 2, 0], [w * 0.3, h * 0.55], [0, h]]), 0.002).rotateX(tilt).rotateY(yaw).translate(x, y, z);
/** a clump of blades round (x, z) */
const clump = (seed: number, x: number, z: number, h: number, n = 7, y = 0) => Array.from({ length: n }, (_, i) => blade(h * (0.7 + 0.5 * rnd(seed + i)), 0.035, 0.15 + 0.45 * rnd(seed + i + 50), rnd(seed + i + 90) * 6.3, x + 0.05 * Math.cos(i * 2.4), z + 0.05 * Math.sin(i * 2.4), y));

// ---------- the cattle. Body: a sculpted barrel (chest, belly, hips melted into one skin; a hump on an Ongole), arched by `a` (0..1, the signature);
// the head on its own group at the neck (the neck, skull, face and muzzle as one sculpt; ears, horns, eyes, a jaw that drops); four legs, each a tube with
// a knee and a dark hoof, swinging at the hip; the tail with its tuft. Facing +x, feet at y 0. ----------------------------------------------------------
const COATS = {
  bali: { body: "#b8632e", patch: "#f4efe6", muzzle: "#2a2220", horn: "#3a3430", hoof: "#2a2420", tuft: "#1c1816" },
  po: { body: "#ece8de", patch: "#b8b4ac", muzzle: "#3a3438", horn: "#5a544c", hoof: "#3a3430", tuft: "#2a2624" },
  simental: { body: "#c9874a", patch: "#f6efe0", muzzle: "#d8a090", horn: "#e8dcc0", hoof: "#4a3a30", tuft: "#e8dcc8" },
} as const;
type Coat = keyof typeof COATS;
const bodySdf = (a: number, hump: boolean): Sdf => {
  const lift = 0.24 * a;   // the arched back: the middle of the spine rises, the belly tucks up, the hips and shoulders stay
  const parts: Sdf[] = [
    ell([0, 1.0 + lift, 0], [0.62, 0.3, 0.27]), ell([0.45, 0.98 + 0.4 * lift, 0], [0.34, 0.34, 0.26]), ell([-0.55, 1.03, 0], [0.33, 0.3, 0.26]),
    ell([0.02, 0.86 + 0.6 * lift, 0], [0.55, 0.24, 0.28]), cap([0.55, 1.08, 0], [0.82, 1.18, 0], 0.21, 0.17), sph([-0.84, 1.16, 0], 0.06),
  ];
  if (hump) parts.push(ell([0.5, 1.3 + 0.4 * lift, 0], [0.16, 0.14, 0.11]));
  return SU(0.12, ...parts);
};
const PATCH: Record<Coat, Sdf> = {
  bali: U(sph([-0.86, 0.95, 0], 0.3), ell([0.0, 0.7, 0], [0.5, 0.1, 0.4])),   // the white rump and belly of a Bali bull
  po: ell([0.62, 1.05, 0], [0.24, 0.3, 0.32]),                                // the grey shoulders of an Ongole bull
  simental: U(sph([0.15, 1.12, 0.22], 0.2), sph([-0.4, 0.95, -0.2], 0.24), sph([-0.6, 1.15, 0.18], 0.16), ell([0.0, 0.7, 0], [0.5, 0.1, 0.4])),
};
const BODY_BOX: [P3, P3] = [[-0.98, 0.52, -0.34], [1.0, 1.5, 0.34]];
const BODY_PARTS = (coat: Coat, a: number) => (): MadeParts => {
  const f = bodySdf(a, coat === "po");
  return { body: sculpt(f, BODY_BOX, 84), patch: sculpt(paint(f, PATCH[coat]), BODY_BOX, 84) };
};
// the head, its origin at the neck turn point (NECK in cast.ts), the head's axis along +x: a thick neck, a broad skull, the face narrowing to a wide flat
// muzzle (dark, wet, two nostrils), ears sticking out sideways under short horns, eyes on the sides of the skull; an Ongole has a dewlap
const HEAD_SDF = (coat: Coat): Sdf => SU(0.05,
  cap([-0.16, -0.04, 0], [0.12, -0.01, 0], 0.2, 0.15), ell([0.25, 0.0, 0], [0.14, 0.14, 0.13]), cap([0.27, -0.03, 0], [0.5, -0.13, 0], 0.11, 0.085), ell([0.55, -0.15, 0], [0.075, 0.08, 0.1]),
  ...(coat === "po" ? [ell([0.0, -0.2, 0], [0.18, 0.14, 0.04])] : []));
const HEAD_BOX: [P3, P3] = [[-0.36, -0.36, -0.22], [0.66, 0.16, 0.22]];
const HEAD_PARTS = (coat: Coat) => (): MadeParts => {
  const f = HEAD_SDF(coat);
  return {
    head: sculpt(f, HEAD_BOX, 76),
    muzzle: sculpt(paint(f, sph([0.6, -0.15, 0], 0.075)), [[0.48, -0.26, -0.13], [0.66, -0.04, 0.13]], 40),
    nostrils: [-1, 1].map((s) => ball(0.018).scale(0.6, 1, 1).translate(0.626, -0.13, s * 0.04)),
    ears: [-1, 1].map((s) => sculpt(ell([0, 0, 0], [0.045, 0.026, 0.1]), [[-0.06, -0.04, -0.12], [0.06, 0.04, 0.12]], 24).rotateX(s * 0.25).translate(0.17, 0.05, s * 0.2)),
    horns: [-1, 1].map((s) => tube([[0.2, 0.1, s * 0.08], [0.21, 0.16, s * 0.12], [0.24, 0.19, s * 0.13]], coat === "po" ? 0.016 : 0.02, false, 12)),
    eyes: [-1, 1].map((s) => ball(0.02).translate(0.32, 0.04, s * 0.112)),
  };
};
const JAW_PARTS = (): MadeParts => ({ jaw: sculpt(ell([0.05, 0, 0], [0.08, 0.03, 0.065]), [[-0.05, -0.045, -0.08], [0.15, 0.045, 0.08]], 32) });
// a leg from the hip (0, 0) down to the hoof: thigh, knee, cannon; the hoof turned
const LEG_PARTS = (front: boolean) => (): MadeParts => ({
  leg: tube(front ? [[0, 0, 0], [0.02, -0.28, 0], [0.0, -0.55, 0], [0.01, -0.84, 0]] : [[0, 0, 0], [-0.06, -0.3, 0], [0.03, -0.55, 0], [0.0, -0.84, 0]], front ? 0.07 : 0.08, false, 16),
  sock: tube([[0.0, -0.6, 0], [0.01, -0.84, 0]], front ? 0.074 : 0.084, false, 16),
  hoof: lathe([[0, 0], [0.07, 0], [0.06, 0.07], [0, 0.075]], 32).translate(0.01, -0.92, 0),
});
const TAIL_PARTS = (): MadeParts => ({ tail: tube([[0, 0, 0], [-0.06, -0.25, 0], [-0.05, -0.55, 0.02], [-0.04, -0.7, 0]], 0.022, false, 12), tuft: sculpt(ell([-0.04, -0.76, 0], [0.04, 0.09, 0.04]), [[-0.1, -0.88, -0.06], [0.02, -0.64, 0.06]], 24) });
const LEGS: [number, number, boolean][] = [[0.52, 0.15, true], [0.52, -0.15, true], [-0.58, 0.15, false], [-0.58, -0.15, false]];
const coatMat = (c: Coat, sock: boolean): Record<string, MadeMat> => {
  const k = COATS[c];
  return {
    body: { color: k.body, rough: 0.7, sheen: "#fff2dc" }, patch: { color: k.patch, rough: 0.75, sheen: "#ffffff" }, head: { color: k.body, rough: 0.7, sheen: "#fff2dc" },
    muzzle: { color: k.muzzle, rough: 0.35, clear: 0.4 }, nostrils: { color: "#141012", rough: 0.3 }, ears: { color: k.body, rough: 0.7 }, horns: { color: k.horn, rough: 0.4 }, eyes: { color: "#141414", rough: 0.1, clear: 1 },
    jaw: { color: k.body, rough: 0.7 }, leg: { color: k.body, rough: 0.7 }, sock: { color: sock ? k.patch : k.body, rough: 0.75 }, hoof: { color: k.hoof, rough: 0.4 }, tail: { color: k.body, rough: 0.7 }, tuft: { color: k.tuft, rough: 0.9 },
  };
};
/** one cow: its body (centre, heading), coat, head, back arch (0..1), each leg's swing, a small bob */
const CowM: React.FC<{ b: Body; coat: Coat; head: Head; a?: number; swing?: (leg: number) => number; bob?: number; scale?: number }> = ({ b, coat, head, a = 0, swing, bob = 0, scale = 1 }) => {
  const lvl = Math.round(a * 3) / 3, mat = coatMat(coat, coat !== "po");
  return (
    <group position={[b.x, bob, b.z]} rotation={[0, b.yaw, 0]} scale={scale}>
      <Made id={`sapi-body-${coat}-${lvl.toFixed(2)}`} parts={BODY_PARTS(coat, lvl)} mat={mat} />
      <group position={NECK} rotation={[0, head.yaw, -head.pitch]}>
        <Made id={`sapi-head-${coat}`} parts={HEAD_PARTS(coat)} mat={mat} stands={false} blob={false} />
        <group position={[0.48, -0.19, 0]} rotation={[0, 0, -0.35 * head.jaw]}><Made id="sapi-jaw" parts={JAW_PARTS} mat={mat} tint={{ jaw: COATS[coat].body }} stands={false} blob={false} /></group>
      </group>
      {LEGS.map(([x, z, front], i) => <group key={i} position={[x, 0.92 + 0.1 * lvl * (front ? 0 : 0), z]} rotation={[0, 0, swing ? swing(i) : 0]}>
        <Made id={`sapi-leg-${front ? "f" : "h"}`} parts={LEG_PARTS(front)} mat={mat} stands={false} blob={false} />
      </group>)}
      <group position={[-0.88, 1.16, 0]} rotation={[0.08 * Math.sin(b.x * 3 + b.z), 0, 0]}><Made id="sapi-tail" parts={TAIL_PARTS} mat={mat} stands={false} blob={false} /></group>
    </group>
  );
};
const eating = (c: Cow, t: number): Head => { const k = 0.5 + 0.5 * Math.sin(t * 6.4 + c.ph * 5); return { yaw: 0.05 * Math.sin(t * 0.5 + c.ph), pitch: 0.8 + 0.06 * k, jaw: 0.25 * k }; };

// ---------- the sheds: steel posts, a corrugated zinc roof sloping to the back, a brick half wall, pipe stall rails, the concrete trough with its grass -----
const SHED_W = SHED.x[1] - SHED.x[0], SHED_D = SHED.z[1] - SHED.z[0], SHED_MID = (SHED.z[0] + SHED.z[1]) / 2;
const corrugated = (w: number, d: number) => {   // a wavy sheet: the profile along x (a wave every 7.6 cm), given its length along z
  const n = Math.round(w / 0.076) * 8, top = Array.from({ length: n + 1 }, (_, i) => [-w / 2 + (i * w) / n, 0.012 * Math.sin((i / 8) * Math.PI * 2)] as [number, number]);
  return ext(shape([...top, ...top.slice().reverse().map(([x, y]) => [x, y - 0.006] as [number, number])]), d).translate(0, 0, -d / 2);
};
// built for Ilham's shed (x from the lane outward = -x); Bowo's is the same turned round
const SHED_PARTS = (): MadeParts => {
  const posts: P3[] = [-4.4, -2.5, -0.6, 1.2].flatMap((z) => [[-0.66, 0, z], [-4.5, 0, z]] as P3[]);
  return {
    posts: posts.map(([x, , z]) => tube([[x, 0, z], [x, x > -1 ? 2.85 : 2.25, z]], 0.045, false, 16)),
    beams: [[-0.66, 2.85], [-4.5, 2.25]].map(([x, y]) => tube([[x, y, SHED.z[0]], [x, y, SHED.z[1]]], 0.05, false, 16)),
    roof: corrugated(4.4, SHED_D + 0.9).rotateZ(Math.atan2(0.6, 3.84)).translate(-2.58, 2.6, SHED_MID),
    wall: rbox(0.2, 1.05, SHED_D, 0.02).translate(-4.55, 0.525, SHED_MID),
    rails: [-0.6, -2.3, -4.0].flatMap((z) => [tube([[-1.1, 1.0, z], [-3.3, 1.0, z]], 0.024, false, 12), tube([[-1.1, 0.55, z], [-3.3, 0.55, z]], 0.024, false, 12), tube([[-3.3, 0, z], [-3.3, 1.0, z]], 0.03, false, 12), tube([[-1.1, 0, z], [-1.1, 1.0, z]], 0.03, false, 12)]),
    trough: ext(shape([[TROUGH_X[0], 0], [TROUGH_X[1], 0], [TROUGH_X[1], TROUGH_H], [TROUGH_X[1] - 0.06, TROUGH_H], [TROUGH_X[1] - 0.06, TROUGH_H - 0.24], [TROUGH_X[0] + 0.06, TROUGH_H - 0.24], [TROUGH_X[0] + 0.06, TROUGH_H], [TROUGH_X[0], TROUGH_H]]), TROUGH_Z[1] - TROUGH_Z[0], 0.01).translate(0, 0, TROUGH_Z[0]),
    grass: [...Array.from({ length: 16 }, (_, i) => sculpt(SU(0.04, ...Array.from({ length: 5 }, (_, j) => ell([0.05 * Math.cos(j * 2.2), 0.04 * (j % 2), 0.12 * Math.sin(j * 2.2)], [0.1, 0.06, 0.16]))), [[-0.18, -0.08, -0.3], [0.18, 0.12, 0.3]], 28)
      .translate((TROUGH_X[0] + TROUGH_X[1]) / 2, TROUGH_H - 0.08, TROUGH_Z[0] + 0.2 + i * 0.32)),
      ...Array.from({ length: 30 }, (_, i) => clump(i * 13, (TROUGH_X[0] + TROUGH_X[1]) / 2 + 0.06 * Math.sin(i), TROUGH_Z[0] + 0.15 + i * 0.17, 0.22, 3, TROUGH_H - 0.05)).flat()],
  };
};
const SHED_MAT = (roof: string): Record<string, MadeMat> => ({
  posts: STEEL, beams: STEEL, roof: { color: roof, metal: 0.55, rough: 0.35, clear: 0.4, env: 2.4 }, wall: { color: "#c8683e", ph: "brick", rep: [3, 1] },
  rails: { color: "#5f8f6a", fin: "paint", clear: 0.6 }, trough: { color: "#c9c4b8", ph: "concrete", rep: [1, 4] }, grass: { color: "#5f9a3a", ph: "fabric", rep: [8, 8] },
});

// ---------- the yard: a wooden tie post with a rope coil, a black rubber feed tub with its grass ------------------------------------------------------
const POST_PARTS = (): MadeParts => ({ post: tube([[0, 0, 0], [0, 1.1, 0]], 0.05, false, 16), cap: lathe([[0, 0], [0.058, 0], [0.05, 0.03], [0, 0.04]], 32).translate(0, 1.1, 0),
  coil: [0, 1, 2].map((i) => tube(Array.from({ length: 25 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return [0.075 * Math.cos(a), 0.74 + 0.03 * i, 0.075 * Math.sin(a)] as P3; }), 0.012, true, 12)) });
const POST_MAT: Record<string, MadeMat> = { post: WOOD("#8a5a32"), cap: WOOD("#6a4428"), coil: { color: "#d8c27a", ph: "fabric", rep: [8, 2] } };
const TUB_PARTS = (): MadeParts => ({
  tub: lathe([[0, 0], [0.2, 0], [0.24, 0.3], [0.26, 0.32], [0.25, 0.34], [0.225, 0.315], [0.185, 0.03], [0, 0.03]], 48),
  grass: [sculpt(SU(0.04, ...Array.from({ length: 6 }, (_, j) => ell([0.1 * Math.cos(j * 1.9) * (j % 3) / 2, 0.26 + 0.03 * (j % 2), 0.1 * Math.sin(j * 1.9) * (j % 3) / 2], [0.1, 0.06, 0.1]))), [[-0.24, 0.16, -0.24], [0.24, 0.38, 0.24]], 36),
    ...Array.from({ length: 9 }, (_, i) => clump(i * 7 + 3, 0.12 * Math.cos(i * 2.1), 0.12 * Math.sin(i * 2.1), 0.2, 3, 0.28)).flat()],
});
const TUB_MAT: Record<string, MadeMat> = { tub: { color: "#26282c", fin: "rubber" }, grass: { color: "#629e3c", ph: "fabric", rep: [8, 8] } };

// ---------- the magnet: a steel rod with rounded ends (about 9 cm, the real cow magnet), its middle at the origin, lying along x ------------------------
// (drawn 12 cm long, a little over the real 8 to 10 cm, so the hook reads; the body painted red, the two pole ends bare steel)
const MAGNET_PARTS = (): MadeParts => ({
  rod: lathe([[0, 0.02], [0.019, 0.02], [0.019, 0.1], [0, 0.1]], 48).rotateZ(-Math.PI / 2).translate(-0.06, 0, 0),
  ends: [lathe([[0, 0], [0.012, 0.001], [0.018, 0.008], [0.018, 0.02], [0, 0.02]], 48), lathe([[0, 0.1], [0.018, 0.1], [0.018, 0.112], [0.012, 0.119], [0, 0.12]], 48)].map((g) => g.rotateZ(-Math.PI / 2).translate(-0.06, 0, 0)),
});
const MAGNET_MAT: Record<string, MadeMat> = { rod: { color: "#e2332a", fin: "paint", clear: 0.8 }, ends: { color: "#c8ccd2", metal: 0.95, rough: 0.18, env: 3 } };
// Bowo's brush: a wooden back and a block of bristles
const BRUSH_PARTS = (): MadeParts => ({ back: rbox(0.16, 0.035, 0.07, 0.012), bristle: rbox(0.14, 0.03, 0.055, 0.008).translate(0, -0.03, 0) });
const BRUSH_MAT: Record<string, MadeMat> = { back: WOOD("#b8783e"), bristle: { color: "#2a2622", ph: "fabric", rep: [20, 20] } };
// the grass-cutter's sickle: a crescent blade and a wooden handle (its grip at the origin)
const ARIT_PARTS = (): MadeParts => {
  const s = new THREE.Shape(); s.moveTo(0, 0.1); s.quadraticCurveTo(0.2, 0.2, 0.26, 0.02); s.quadraticCurveTo(0.17, 0.12, 0.0, 0.07); s.closePath();
  return { blade: ext(s, 0.004, 0.001).translate(0, 0, -0.002), handle: tube([[0, -0.08, 0], [0, 0.09, 0]], 0.016, false, 12) };
};
const ARIT_MAT: Record<string, MadeMat> = { blade: { color: "#b8bec6", metal: 0.9, rough: 0.3, env: 2.6 }, handle: WOOD("#7a4a2a") };

// ---------- the committee's tent: four posts, a white peaked roof with a red scalloped valance; the crate, the cash box, plastic chairs -------
const TENT_PARTS = (): MadeParts => ({
  posts: [[-1.2, -1.0], [1.2, -1.0], [1.2, 1.0], [-1.2, 1.0]].map(([x, z]) => tube([[x, 0, z], [x, 2.2, z]], 0.035, false, 16)),
  roof: lathe([[1.75, 0], [0.02, 0.85], [0, 0.85]], 4).rotateY(Math.PI / 4).scale(0.98, 1, 0.82).translate(0, 2.2, 0),   // lowpoly: a peaked tent roof is four flat panels
  valance: [[0, 1.01, 2.4, 0], [0, -1.01, 2.4, 0], [1.21, 0, 2.0, 1], [-1.21, 0, 2.0, 1]].map(([x, z, w, r]) => rbox(r ? 0.02 : w, 0.16, r ? w : 0.02, 0.006).translate(x, 2.12, z)),
});
const TENT_MAT: Record<string, MadeMat> = { posts: STEEL, roof: { color: "#f6f4ee", ph: "fabric", rep: [3, 3] }, valance: { color: "#d8342a", ph: "fabric", rep: [6, 1] } };
// a plastic crate turned over as a stand, the orange cash box on it
const CRATE_PARTS = (): MadeParts => ({
  crate: rbox(0.56, 0.42, 0.4, 0.03).translate(0, 0.21, 0), slots: [-0.18, 0, 0.18].map((x) => rbox(0.1, 0.24, 0.41, 0.01).translate(x, 0.22, 0)),
  box: rbox(0.26, 0.12, 0.18, 0.014).translate(0, 0.48, 0), lid: rbox(0.27, 0.02, 0.19, 0.008).translate(0, 0.55, 0),
});
const CRATE_MAT: Record<string, MadeMat> = { crate: { color: "#2f6fd8", fin: "plastic", clear: 0.5 }, slots: { color: "#1f4fa8", fin: "plastic" }, box: { color: "#e8862a", fin: "plastic", clear: 0.5 }, lid: { color: "#d8742a", fin: "plastic", clear: 0.5 } };
const CHAIR_PARTS = (): MadeParts => ({
  seat: rbox(0.42, 0.035, 0.4, 0.03).translate(0, 0.44, 0), back: ext(shape([[-0.2, 0], [0.2, 0], [0.19, 0.4], [-0.19, 0.4]]), 0.03, 0.01).translate(0, 0.46, -0.2),
  legs: [[-0.18, -0.17], [0.18, -0.17], [0.18, 0.17], [-0.18, 0.17]].map(([x, z]) => tube([[x * 1.1, 0, z * 1.1], [x, 0.43, z]], 0.018, false, 12)),
});
const Sign: React.FC<{ p: P3; w: number; h: number; lines: [string, number, string][]; bg: string; rot?: number }> = ({ p, w, h, lines, bg, rot = 0 }) => {
  const tex = useMemo(() => painted(Math.round(220 * w), Math.round(220 * h), (c) => {
    const W = Math.round(220 * w), H = Math.round(220 * h);
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd447"; c.fillRect(0, 0, W, 8); c.fillRect(0, H - 8, W, 8);
    c.textAlign = "center"; c.textBaseline = "middle";
    // B153 text fits its board: the font shrinks until the line is 88 % of the board's width
    lines.forEach(([s, size, col], i) => { let fs = size; c.font = `900 ${fs}px Arial Black, sans-serif`; while (c.measureText(s).width > W * 0.88 && fs > 8) { fs -= 1; c.font = `900 ${fs}px Arial Black, sans-serif`; } c.fillStyle = col; c.fillText(s, W / 2, (H * (i + 1)) / (lines.length + 1) + 2); });
  }), [w, h, bg]);
  return <group position={p} rotation={[0, rot, 0]}><mesh><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.8} side={THREE.DoubleSide} /></mesh></group>;
};

// ---------- the lot of the pulled-down house: broken brick walls with ragged tops, an old floor of cracked tiles, a rubble heap, roof-tile shards, wild
// grass, the nails and the wire, a bundle of cut grass ----------------------------------------------------------------------------------------------
const LOT_MID: P3 = [(LOT.x[0] + LOT.x[1]) / 2, 0, (LOT.z[0] + LOT.z[1]) / 2];
const WALL_RUNS: [number, number, number, number][] = [[5.6, -4.0, 10.2, -4.0], [10.2, -4.0, 10.2, -1.2], [5.6, -4.0, 5.6, -2.4]];
const LOT_PARTS = (): MadeParts => ({
  walls: WALL_RUNS.flatMap(([x0, z0, x1, z1], k) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.24); return Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, h = 0.25 + 0.75 * rnd(k * 40 + i) * (0.5 + 0.5 * Math.sin(u * 5 + k));
    return rbox(x0 === x1 ? 0.15 : 0.25, h, x0 === x1 ? 0.25 : 0.15, 0.015).translate(x0 + (x1 - x0) * u, h / 2, z0 + (z1 - z0) * u); }); }),
  floor: Array.from({ length: 24 }, (_, i) => rbox(0.58, 0.02, 0.58, 0.01).rotateY(0.04 * (rnd(i) - 0.5)).translate(6.2 + (i % 6) * 0.6, 0.012 + 0.004 * rnd(i + 3), -3.4 + Math.floor(i / 6) * 0.6)).filter((_, i) => rnd(i + 77) > 0.25),
  heap: sculpt(SU(0.08, ell([0, 0.12, 0], [0.9, 0.3, 0.7]), ...Array.from({ length: 12 }, (_, i) => sph([0.7 * Math.cos(i * 2.3) * (i % 3) / 2, 0.25 + 0.06 * (i % 2), 0.55 * Math.sin(i * 2.3) * (i % 3) / 2], 0.14))), [[-1.0, 0, -0.8], [1.0, 0.6, 0.8]], 64).translate(8.9, 0, -2.6),
  chunks: Array.from({ length: 22 }, (_, i) => rbox(0.18, 0.08, 0.1, 0.012).rotateY(rnd(i) * 3).rotateX(0.4 * rnd(i + 2)).translate(8.9 + 1.3 * Math.cos(i * 1.7) * (0.6 + 0.4 * rnd(i + 5)), 0.04, -2.6 + 1.0 * Math.sin(i * 1.7) * (0.6 + 0.4 * rnd(i + 6)))),
  shards: Array.from({ length: 26 }, (_, i) => ext(shape([[0, 0], [0.16, 0.02], [0.13, 0.12], [0.02, 0.1]]), 0.012, 0.003).rotateX(-Math.PI / 2 + 0.2 * rnd(i)).rotateY(rnd(i + 9) * 6).translate(5.6 + 4.6 * rnd(i + 11), 0.015, -1.6 + 2.6 * rnd(i + 13))),
  grass: Array.from({ length: 70 }, (_, i) => clump(i * 11 + 500, 5.4 + 5.0 * rnd(i + 200), -1.8 + 2.9 * rnd(i + 300), 0.4 + 0.3 * rnd(i + 400))).flat(),
});
const LOT_MAT: Record<string, MadeMat> = { walls: { color: "#cf7448", ph: "brick", rep: [2, 2] }, floor: { color: "#e8e0d0", ph: "tiles", rep: [1, 1] }, heap: { color: "#b8a58c", ph: "concrete", rep: [3, 3] },
  chunks: { color: "#c8683e", ph: "brick", rep: [4, 4] }, shards: { color: "#c0583a", ph: "terracotta", rep: [6, 6] }, grass: { color: "#6aa640", rough: 0.6 } };
// the nails and the wire in the grass at NAILS (the top-down insert): bent and straight nails with flat heads, a loose coil of wire, two kinked wires
const nail = (i: number): THREE.BufferGeometry[] => { const a = rnd(i) * 6.3, x = 0.3 * (rnd(i + 1) - 0.5), z = 0.24 * (rnd(i + 2) - 0.5), bent = rnd(i + 3) > 0.6, L = 0.06 + 0.03 * rnd(i + 4);
  const pts: P3[] = bent ? [[0, 0, 0], [L * 0.6, 0, 0], [L * 0.8, 0, L * 0.3]] : [[0, 0, 0], [L, 0, 0]];
  return [tube(pts, 0.004, false, 12).rotateY(a).translate(x, 0.012, z), lathe([[0, 0], [0.008, 0], [0.008, 0.002], [0, 0.002]], 32).rotateZ(Math.PI / 2).rotateY(a).translate(x, 0.012, z)]; };
const NAIL_PARTS = (): MadeParts => ({
  nails: Array.from({ length: 14 }, (_, i) => nail(i * 7 + 1)).flat(),
  wire: [tube(Array.from({ length: 60 }, (_, k) => { const a = (k / 60) * Math.PI * 5; return [0.09 + 0.06 * Math.cos(a) + 0.002 * k, 0.01 + 0.004 * Math.sin(a * 3), 0.06 * Math.sin(a)] as P3; }), 0.003, false, 12),
    tube([[-0.16, 0.01, 0.06], [-0.08, 0.012, 0.1], [-0.04, 0.01, 0.04], [0.02, 0.012, 0.09]], 0.003, false, 12), tube([[-0.12, 0.01, -0.1], [-0.02, 0.012, -0.07], [0.04, 0.01, -0.12]], 0.003, false, 12)],
  grass: Array.from({ length: 6 }, (_, i) => clump(i * 5 + 900, 0.26 * Math.cos(i * 1.9), 0.2 * Math.sin(i * 1.9), 0.12, 3)).flat(),
});
const NAIL_MAT: Record<string, MadeMat> = { nails: { color: "#8a8680", metal: 0.85, rough: 0.45, env: 2.4 }, wire: { color: "#9a9690", metal: 0.85, rough: 0.4, env: 2.4 }, grass: { color: "#6aa640", rough: 0.6 } };
const BUNDLE_PARTS = (): MadeParts => ({ bundle: sculpt(SU(0.05, cap([-0.35, 0.12, 0], [0.35, 0.12, 0], 0.13), ell([0, 0.12, 0], [0.2, 0.15, 0.15])), [[-0.5, -0.02, -0.18], [0.5, 0.3, 0.18]], 48), tie: tube(Array.from({ length: 25 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return [0, 0.12 + 0.15 * Math.cos(a), 0.15 * Math.sin(a)] as P3; }), 0.01, true, 12) });

// ---------- the elephant grass round the place: one clump geometry, instanced over each plot (lowpoly: far background, B156 4) -------------------------
const GrassField: React.FC<{ area: { x: [number, number]; z: [number, number] }; seed: number }> = ({ area, seed }) => {
  const { geo, mats } = useMemo(() => {
    const g = mergeGeometries(Array.from({ length: 9 }, (_, i) => blade(1.3 + 0.6 * rnd(seed + i), 0.09, 0.25 + 0.4 * rnd(seed + i + 9), (i / 9) * 6.3, 0.08 * Math.cos(i * 2.4), 0.08 * Math.sin(i * 2.4))));
    const out: THREE.Matrix4[] = []; const step = 0.75;
    for (let x = area.x[0] + 0.3; x < area.x[1]; x += step) for (let z = area.z[0] + 0.3; z < area.z[1]; z += step) {
      const k = out.length + seed; out.push(new THREE.Matrix4().compose(new THREE.Vector3(x + 0.3 * (rnd(k) - 0.5), 0, z + 0.3 * (rnd(k + 1) - 0.5)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd(k + 2) * 6.3, 0)), new THREE.Vector3(1, 0.8 + 0.4 * rnd(k + 3), 1)));
    }
    return { geo: g, mats: out };
  }, [area, seed]);
  return <instancedMesh args={[geo, undefined, mats.length]} ref={(m) => { if (m) { mats.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; } }} castShadow receiveShadow>
    <meshStandardMaterial color="#5f9e3e" roughness={0.65} side={THREE.DoubleSide} />
  </instancedMesh>;
};

// ---------- the road and its traffic: motorbikes loaded with grass, pickups with a bull in the back (both heading +x in their own frame) ---------------
const wheel = (x: number, z: number, r: number) => tube(Array.from({ length: 33 }, (_, k) => { const a = (k / 32) * Math.PI * 2; return [r * Math.cos(a), r * Math.sin(a), 0] as P3; }), r * 0.3, true, 12).translate(x, r, z);
const MOTOR_PARTS = (): MadeParts => ({
  wheels: [wheel(0.62, 0, 0.27), wheel(-0.62, 0, 0.27)], body: rbox(0.9, 0.3, 0.26, 0.1).translate(0.05, 0.62, 0), seat: rbox(0.55, 0.08, 0.24, 0.04).translate(-0.2, 0.8, 0),
  bars: tube([[0.5, 0.75, 0], [0.62, 1.0, 0], [0.6, 1.02, -0.3], [0.6, 1.02, 0.3]], 0.016, false, 12), rider: rbox(0.32, 0.55, 0.34, 0.12).translate(-0.1, 1.15, 0),
  caping: lathe([[0, 0.14], [0.21, 0.02], [0.23, 0], [0, 0.01]], 48).translate(-0.1, 1.55, 0),
  load: [-1, 1].map((s) => sculpt(SU(0.05, cap([-0.35, 0, 0], [0.35, 0, 0], 0.2), sph([0, 0.05, 0], 0.24)), [[-0.6, -0.3, -0.3], [0.6, 0.35, 0.3]], 40).translate(-0.55, 0.78, s * 0.32)),
});
const MOTOR_MAT: Record<string, MadeMat> = { wheels: { color: "#22242b", fin: "rubber" }, body: { color: "#2f6fd8", fin: "paint", clear: 0.9 }, seat: { color: "#1e1e22", fin: "rubber" }, bars: STEEL,
  rider: { color: "#3f8a5a", ph: "fabric", rep: [1, 1] }, caping: { color: "#e6cf8e", ph: "fabric", rep: [4, 4] }, load: { color: "#5f9a3a", ph: "fabric", rep: [6, 6] } };
const PIKAP_PARTS = (): MadeParts => ({
  cab: rbox(1.1, 0.95, 1.5, 0.16).translate(1.25, 1.05, 0), hood: rbox(0.7, 0.5, 1.46, 0.12).translate(2.05, 0.8, 0), glass: rbox(0.05, 0.42, 1.3, 0.02).rotateZ(0.25).translate(1.76, 1.3, 0),
  tray: rbox(2.4, 0.08, 1.6, 0.02).translate(-0.6, 0.62, 0), sides: [[-0.6, 0.8, 2.4, 0.06, 0], [-0.6, -0.8, 2.4, 0.06, 1], [-1.8, 0, 0.06, 1.6, 2]].map(([x, z, w, d]) => rbox(w, 0.5, d, 0.02).translate(x, 0.9, z)),
  rack: [-1.7, -0.6, 0.5].flatMap((x) => [tube([[x, 0.66, -0.78], [x, 1.7, -0.78], [x, 1.7, 0.78], [x, 0.66, 0.78]], 0.025, false, 12)]),
  wheels: [wheel(1.6, 0.72, 0.34), wheel(1.6, -0.72, 0.34), wheel(-1.2, 0.72, 0.34), wheel(-1.2, -0.72, 0.34)],
});
const PIKAP_MAT: Record<string, MadeMat> = { cab: { color: "#e8e6e0", fin: "paint", clear: 0.9 }, hood: { color: "#e8e6e0", fin: "paint", clear: 0.9 }, glass: { color: "#2a3a4a", rough: 0.05, clear: 1 },
  tray: { color: "#8a6a42", ph: "planks", rep: [3, 2] }, sides: { color: "#d8d4ca", fin: "paint", clear: 0.6 }, rack: { color: "#3a3d44", metal: 0.8, rough: 0.4 }, wheels: { color: "#22242b", fin: "rubber" } };
const PICKUP_COW: Cow = { x: -0.6, z: 0, yaw: 0, coat: "bali", ph: 0.3 };
const Traffic: React.FC<{ t: number }> = ({ t }) => <>{MOVERS.map((m) => { const [x, z] = m.at(t), fwd = z === ROAD_A;
  return <group key={m.id} position={[x, 0, z]} rotation={[0, fwd ? 0 : Math.PI, 0]}>
    {m.kind === "motor" ? <Made id="sapi-motor" parts={MOTOR_PARTS} mat={MOTOR_MAT} /> : <>
      <Made id="sapi-pikap" parts={PIKAP_PARTS} mat={PIKAP_MAT} />
      <group position={[0, 0.66, 0]}><CowM b={PICKUP_COW} coat="bali" head={eating(PICKUP_COW, t)} scale={0.72} /></group>
    </>}
  </group>; })}</>;

// ---------- coconut palms behind the village: a leaning ringed trunk, a crown of fronds that sway (each frond a long tapered leaf) -----------------------
const PALM_PARTS = (lean: number) => (): MadeParts => {
  const top: P3 = [lean * 1.4, 8.2, 0];
  return {
    trunk: tube([[0, 0, 0], [lean * 0.4, 3, 0], [lean * 1.0, 6, 0], top], 0.17, false, 16),
    fronds: Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; const s = new THREE.Shape(); s.moveTo(0, -0.04); s.quadraticCurveTo(1.4, 0.35, 2.6, -0.5); s.quadraticCurveTo(1.4, 0.1, 0, 0.04); s.closePath();
      return ext(s, 0.01).rotateX(Math.PI / 2).rotateZ(-0.25).rotateY(a).translate(top[0], top[1], top[2]); }),
    nuts: [0, 1, 2].map((i) => ball(0.13).translate(top[0] + 0.15 * Math.cos(i * 2.1), top[1] - 0.25, 0.15 * Math.sin(i * 2.1))),
  };
};
const PALM_MAT: Record<string, MadeMat> = { trunk: { color: "#9a8468", ph: "wood", rep: [1, 12] }, fronds: { color: "#4f8f3a", rough: 0.6 }, nuts: { color: "#6a8a2a", rough: 0.5 } };
const PALMS: [number, number, number][] = [[-20, -15.5, 0.3], [-11, -16, -0.25], [-3, -15.2, 0.2], [9.5, -15.8, -0.3], [18, -15.5, 0.25], [-16, -23, 0.2], [3, -23.5, -0.2], [14, -23, 0.3]];

// ---------- the ground: the yard's packed earth, the lane and the shed floors in concrete, the lot's soil, the road (B162: edge to edge, all under 2.5 cm) --
const GROUND_PARTS = (): MadeParts => ({
  yard: rbox(13.2, 0.02, 3.4, 0.01).translate(0, 0, 2.9),
  lane: rbox(2 * LANE_X, 0.02, 8.0, 0.01).translate(0, 0.008, -2.8),
  floors: [-1, 1].map((s) => rbox(SHED_W, 0.02, SHED_D, 0.01).translate(s * (SHED.x[0] + SHED_W / 2), 0.004, SHED_MID)),
  lot: rbox(LOT.x[1] - LOT.x[0], 0.02, LOT.z[1] - LOT.z[0], 0.01).translate(LOT_MID[0], 0.002, LOT_MID[2]),
});
const GROUND_MAT: Record<string, MadeMat> = { yard: { color: "#c8a87a", rough: 1, nrm: 1.3 }, lane: { color: "#cfcac0", ph: "concrete", rep: [1, 4] }, floors: { color: "#c4beb2", ph: "concrete", rep: [3, 4] }, lot: { color: "#a88e6a", rough: 1, nrm: 1.4 } };
const ROAD_PARTS = (): MadeParts => ({
  asphalt: rbox(160, 0.02, ROAD[1] - ROAD[0], 0.01).translate(0, 0.002, (ROAD[0] + ROAD[1]) / 2),
  dash: Array.from({ length: 40 }, (_, i) => rbox(1.4, 0.01, 0.1, 0.004).translate(-78 + i * 4, 0.014, (ROAD[0] + ROAD[1]) / 2)),
  verges: [rbox(160, 0.02, 0.5, 0.01).translate(0, 0.004, ROAD[1] + 0.25), rbox(160, 0.02, 0.5, 0.01).translate(0, 0.004, ROAD[0] - 0.25)],
});
const ROAD_MAT: Record<string, MadeMat> = { asphalt: { color: "#5d6066", rough: 0.9, ph: "concrete", rep: [80, 2] }, dash: { color: "#fbfbf3", rough: 0.6 }, verges: { color: "#b8b0a0", ph: "concrete", rep: [80, 1] } };

export const World: React.FC<{ t: number }> = ({ t }) => {
  const hi = headI(t), hb = headB(t), bb = bullB(t), mouthI = mouthOf(BULL_I, hi), a = arch(t), g = groan(t), m2 = MAGNET2(t), mouthB = mouthOf(bb, hb), lane = LANE_COWS(t);
  const ilhamL = ILHAM_L(t), brush = BOWO_R(t), arit = ARIT(t);
  return (
    <>
      <PHGround ph="grass" color="#9cc96a" tile={4} />
      <Made id="sapi-ground" parts={GROUND_PARTS} mat={GROUND_MAT} blob={false} stands={false} />
      <Made id="sapi-road" parts={ROAD_PARTS} mat={ROAD_MAT} blob={false} stands={false} />
      {PADDIES.map((p, i) => <Sawah key={i} area={p} seed={i + 11} stage="hijau" plot={[6, 5]} clear={[[-1.5, 9.5, 2.4], [3.5, 8.5, 2.4]]} />)}
      {GRASS_PLOTS.map((p, i) => <GrassField key={i} area={p} seed={i * 31 + 7} />)}
      {/* the two sheds and their cattle */}
      <Made id="sapi-shed" parts={SHED_PARTS} mat={SHED_MAT("#9fb3c0")} />
      {/* Bowo's shed: Ilham's turned half round about the middle of the sheds (x -> -x, z stays) */}
      <group position={[0, 0, 2 * SHED_MID]} rotation={[0, Math.PI, 0]}><Made id="sapi-shed" parts={SHED_PARTS} mat={SHED_MAT("#c0503a")} /></group>
      {STALL_I.map((c, i) => t < LEAVE_SET ? <CowM key={`i${i}`} b={c} coat={c.coat} head={eating(c, t)} /> : null)}
      {STALL_B.map((c, i) => <CowM key={`b${i}`} b={c} coat={c.coat} head={eating(c, t)} />)}
      {lane.map((c, i) => <CowM key={`l${i}`} b={c} coat={c.coat} head={{ yaw: 0.04 * Math.sin(t * 1.3 + i), pitch: 0.25, jaw: 0 }} swing={(leg) => (c.walk < 0 ? 0 : 0.3 * Math.sin(c.walk * Math.PI * 2 + (leg === 0 || leg === 3 ? 0 : Math.PI)))} bob={c.walk < 0 ? 0 : 0.012 * Math.abs(Math.sin(c.walk * Math.PI * 2))} />)}
      {/* the yard: the two best bulls at their posts, their tubs */}
      <CowM b={BULL_I} coat="bali" head={hi} />
      <CowM b={bb} coat="po" head={hb} a={a} swing={(leg) => stepSwing(t, leg)} />
      {[POST_I, POST_B].map((p, i) => <Made key={i} id="sapi-post" parts={POST_PARTS} mat={POST_MAT} pos={p} />)}
      {[TUB_I, TUB_B].map((p, i) => <Made key={i} id="sapi-tub" parts={TUB_PARTS} mat={TUB_MAT} pos={p} />)}
      {g > 0.05 && <Steam p={[mouthB[0] - 0.05, mouthB[1] + 0.02, mouthB[2]]} t={t} n={5} h={0.35} w={0.12} color="#f4f2ee" />}
      {/* the magnets: at the bull's lips in Ilham's left hand (the hook), the second from Ilham's right hand to Bowo's left */}
      {t < MAGNET_IN && <group position={mixP(mouthI, ilhamL, 0.55)} rotation={[0, 0.35, 0.1]}><Made id="sapi-magnet" parts={MAGNET_PARTS} mat={MAGNET_MAT} stands={false} blob={false} /></group>}
      {m2 && <group position={m2} rotation={[0, 0.3, 0.15]}><Made id="sapi-magnet" parts={MAGNET_PARTS} mat={MAGNET_MAT} stands={false} blob={false} /></group>}
      {BRUSHING(t) && <group position={brush} rotation={[0.3, 0.2, 0]}><Made id="sapi-brush" parts={BRUSH_PARTS} mat={BRUSH_MAT} stands={false} blob={false} /></group>}
      {/* the committee's tent: the roof, the banner, the crate, the chairs */}
      <Made id="sapi-tent" parts={TENT_PARTS} mat={TENT_MAT} pos={TENT} />
      <Sway t={t} amp={1.2} period={3.2} axis="x" p={SIGN_TENT.p}>
        <Sign p={[0, 0, 0]} w={SIGN_TENT.w} h={SIGN_TENT.h} bg="#2f6b4a" lines={[["PANITIA KURBAN", 64, "#ffffff"]]} />
      </Sway>
      <Made id="sapi-crate" parts={CRATE_PARTS} mat={CRATE_MAT} pos={CRATE} />
      {([[-5.4, 2.2, 0], [-6.25, 3.35, 0.6], [-4.55, 3.4, -0.5]] as P3[]).map(([x, z, r], i) => <Made key={i} id="sapi-chair" parts={CHAIR_PARTS} mat={{ seat: { color: ["#d8342a", "#2f6fd8", "#2fa05a"][i], fin: "plastic", clear: 0.6 }, back: { color: ["#d8342a", "#2f6fd8", "#2fa05a"][i], fin: "plastic", clear: 0.6 }, legs: { color: ["#d8342a", "#2f6fd8", "#2fa05a"][i], fin: "plastic", clear: 0.6 } }} pos={[x, 0, z]} rot={[0, r, 0]} />)}
      {/* the lot of the pulled-down house: the walls, the rubble, the grass, the nails and the wire, the man cutting grass and his bundle */}
      <Made id="sapi-lot" parts={LOT_PARTS} mat={LOT_MAT} blob={false} />
      <Made id="sapi-nails" parts={NAIL_PARTS} mat={NAIL_MAT} pos={NAILS} scale={1.7} stands={false} blob={false} />
      <Made id="sapi-bundle" parts={BUNDLE_PARTS} mat={{ bundle: { color: "#5f9a3a", ph: "fabric", rep: [8, 8] }, tie: { color: "#d8c27a", rough: 0.7 } }} pos={[6.75, 0, -0.5]} rot={[0, 0.5, 0]} />
      <group position={arit} rotation={[0, 0.4, -0.3]}><Made id="sapi-arit" parts={ARIT_PARTS} mat={ARIT_MAT} stands={false} blob={false} /></group>
      {/* the road and its traffic, the village and its palms */}
      <Traffic t={t} />
      <House p={[-16, 0, -12.5]} size={[7, 3.5, 5]} wall="#f2e6cc" roof="#c4523a" tile={0.45} windows={3} porch seed={2} />
      <House p={[-8, 0, -12]} size={[6.5, 3.4, 5]} wall="#d6e8f2" roof="#b8452f" tile={0.45} windows={3} roofStyle="pelana" seed={6} />
      <House p={[0.5, 0, -12.5]} size={[7, 3.6, 5]} wall="#f6dcc8" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[8.5, 0, -12]} size={[6.5, 3.3, 5]} wall="#e0f0d8" roof="#c94a32" tile={0.45} windows={3} porch seed={9} />
      <House p={[16.5, 0, -12.5]} size={[7, 3.6, 5]} wall="#f4e0e6" roof="#b8452f" tile={0.45} windows={3} roofStyle="pelana" seed={3} />
      <House p={[24, 0, -12]} size={[6.5, 3.4, 5]} wall="#dcecf4" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[-12, 0, -19.5]} size={[8, 5.2, 5]} wall="#e0f0d8" roof="#c94a32" tile={0.45} windows={3} storeys={2} seed={4} />
      <House p={[-2, 0, -19]} size={[7, 4.3, 5]} wall="#f2e6cc" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[8, 0, -19.5]} size={[8, 5.5, 5]} wall="#d6e8f2" roof="#d8553a" tile={0.45} windows={3} roofStyle="pelana" seed={8} />
      <House p={[18, 0, -19]} size={[7, 4.4, 5]} wall="#f6dcc8" roof="#c4523a" tile={0.45} windows={3} />
      <House p={[-22, 0, -27.5]} size={[9, 6.0, 6]} wall="#dcecf4" roof="#b8452f" tile={0.45} windows={3} door={false} storeys={2} seed={5} />
      <House p={[-5, 0, -28]} size={[8, 5.0, 6]} wall="#f4e0e6" roof="#d8553a" tile={0.45} windows={3} door={false} />
      <House p={[11, 0, -27.5]} size={[9, 6.6, 6]} wall="#f2e6cc" roof="#c94a32" tile={0.45} windows={3} door={false} storeys={2} seed={7} />
      <House p={[-12, 0, 26]} size={[8, 3.5, 5]} wall="#d6e8f2" roof="#c94a32" rot={Math.PI} tile={0.45} windows={3} />
      <House p={[0, 0, 26.5]} size={[8, 3.4, 5]} wall="#f6dcc8" roof="#b8452f" rot={Math.PI} tile={0.45} windows={3} roofStyle="pelana" seed={1} />
      <House p={[12, 0, 26]} size={[8, 3.6, 5]} wall="#e0f0d8" roof="#d8553a" rot={Math.PI} tile={0.45} windows={3} />
      {PALMS.map(([x, z, l], i) => <Sway key={i} t={t} amp={1.6} period={3.4 + 0.3 * i} phase={i} axis="z" p={[x, 0, z]}><Made id={`sapi-palm-${l > 0 ? "r" : "l"}`} parts={PALM_PARTS(l > 0 ? 1 : -1)} mat={PALM_MAT} /></Sway>)}
      {/* the morning sun on the yard, light through the gaps of the roofs, dust in the sheds */}
      <LightPool p={[-1.2, 0.03, 2.6]} r={2.4} color="#fff1b8" strength={0.12} t={t} stretch={1.6} />
      {[-1, 1].map((s) => <LightPool key={s} p={[s * 2.3, 0.03, -1.6]} r={1.2} color="#fff4c8" strength={0.1} t={t} stretch={2.2} />)}
      <Dust box={[[-4.4, 0.3, -4.2], [4.4, 2.5, 1.2]]} t={t} n={40} color="#fff6d8" />
    </>
  );
};
