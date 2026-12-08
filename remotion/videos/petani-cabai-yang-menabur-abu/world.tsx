/* Petani cabai yang menabur abu dapur ke kebunnya: this video's own world. A village garden on a sunny day: two chili beds side by side, each two brown soil
   mounds with four chili plants a row; on the left Mas Wawan's, a grey ring of wood ash round every plant, his green chilies reddening over the two weeks; on
   the right Kang Ujang's, white fertiliser granules round every plant, a blue printed fertiliser bag at its corner, the leaves yellowing and the flowers
   dropping; Wawan's clay stove at the left with its heap of ash, a glow in its mouth and smoke from its top, a terracotta water jar; papaya trees; at harvest
   a spring hanging scale with a round dial and two woven baskets of chilies; the next day Ujang's empty enamel basin; a green hedge in front, houses all round (B100).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing (the ash, the dish, the granules, the
   leaves, the petals, the scale and its needle, the baskets, the basin) is a pure function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, Glow, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, ell, rbox as srbox, sculpt, type Sdf } from "../../src/ricks3/sdf.ts";
import { Burst, DustCloud } from "../../src/ricks3/hyper.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import {
  ASH_FROM, ASH_TO, BAG, BASIN, JAR, MOUND_Y, NEEDLE, PAPAYAS, DISH, RING, ROWS_Z, SLAM, STOVE, SOW_HAND, T, THROW, UBASKET, U_BED, U_PLANTS, WBASKET,
  W_BED, W_PLANTS, basinShown, basketsShown, cutawayAt, flowersLeft, granules, ripe, scaleShown, sowing, throwing, yellow,
} from "./cast.ts";

type P3 = [number, number, number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mixC = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();
const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };

// ---------- the beds -------------------------------------------------------------------------------------------------------------------------------------------
/** a bed: two long soil mounds (rounded boxes half sunk in the ground, their tops at MOUND_Y) along the rows */
const bedParts = (x0: number, x1: number) => (): MadeParts => ({
  soil: ROWS_Z.map((z) => rbox(x1 - x0, 0.36, 0.62, 0.12).translate((x0 + x1) / 2, MOUND_Y - 0.18, z)),
});
const SOIL: Record<string, MadeMat> = { soil: { color: "#9a6038", ph: "concrete", rep: [6, 2], rough: 1 } };

// ---------- a chili plant ----------------------------------------------------------------------------------------------------------------------------------
// parts: the stem and four branches (tubes), sixteen pointed leaves (extruded silhouettes) at the branch ends and along them; the flowers and the chilies are their own props
const leafShape = (L: number, W: number) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(L * 0.4, W, L, 0); s.quadraticCurveTo(L * 0.4, -W, 0, 0); return s; };
const BR = [0, 1, 2, 3].map((k) => ({ a: (k * Math.PI) / 2 + 0.4, y0: 0.16 + 0.05 * k, y1: 0.34 + 0.04 * k, r: 0.14 + 0.02 * (k % 2) }));
const tipOf = (b: (typeof BR)[number], f = 1): P3 => [b.r * f * Math.cos(b.a), b.y0 + (b.y1 - b.y0) * f, b.r * f * Math.sin(b.a)];
const PLANT_PARTS = (): MadeParts => ({
  stem: [tube([[0, 0, 0], [0.01, 0.2, 0], [0, 0.42, 0.01]], 0.013, false, 10), ...BR.map((b) => tube([[0, b.y0, 0], tipOf(b, 0.5), tipOf(b)], 0.007, false, 8))],
  leaves: BR.flatMap((b, k) => [0.45, 0.8, 1.0, 1.05].map((f, i) => {
    const p = tipOf(b, f), yaw = -b.a + (i - 1.5) * 0.7 + 0.3 * rnd(k * 7 + i);
    return ext(leafShape(0.11 + 0.03 * rnd(k + i), 0.035), 0.003).rotateX(-Math.PI / 2).rotateZ(0.35 + 0.3 * rnd(k * 3 + i)).rotateY(yaw).translate(p[0], p[1], p[2]);
  })),
});
/** a chili: a long turned pod, hanging tip down from its point */
const chili = (len = 0.09) => lathe([[0, 0], [0.006, 0.006], [0.009, 0.02], [0.008, len * 0.6], [0.004, len * 0.92], [0, len]], 12).rotateZ(Math.PI);
const FRUIT_PARTS = (n: number, len: number) => (): MadeParts => ({
  pods: Array.from({ length: n }, (_, i) => { const b = BR[i % 4], p = tipOf(b, 0.55 + 0.35 * rnd(i + 3)); return chili(len).rotateZ(0.25 * (rnd(i + 9) - 0.5)).translate(p[0], p[1] - 0.012, p[2]); }),
  calyx: Array.from({ length: n }, (_, i) => { const b = BR[i % 4], p = tipOf(b, 0.55 + 0.35 * rnd(i + 3)); return lathe([[0, 0], [0.008, 0.002], [0.006, 0.012], [0, 0.014]], 8).translate(p[0], p[1] - 0.014, p[2]); }),
});
const FLOWER_PARTS = (): MadeParts => ({ petals: BR.flatMap((b, k) => [0.7, 0.95].map((f, i) => { const p = tipOf(b, f); return lathe([[0, 0], [0.016, 0.006], [0.013, 0.01], [0, 0.007]], 10).translate(p[0] + 0.02 * (i - 0.5), p[1] + 0.03, p[2]); })) });

/** the grey ash ring round a plant (a low turned heap with a hole for the stem) */
const ASH_PARTS = (): MadeParts => ({ ash: lathe([[0.04, 0], [0.2, 0], [0.17, 0.008], [0.08, 0.016], [0.04, 0.012]], 32) });
const ASH_MAT: Record<string, MadeMat> = { ash: { color: "#c9c6c0", ph: "concrete", rep: [10, 10], rough: 1 } };
/** a dose of white fertiliser granules round a plant */
const GRAN_PARTS = (seed: number) => (): MadeParts => ({
  grains: Array.from({ length: 26 }, (_, i) => { const a = 2 * Math.PI * rnd(seed + i), r = 0.07 + 0.13 * rnd(seed + i + 50); return lathe([[0, 0], [0.008, 0], [0.007, 0.006], [0, 0.009]], 8).translate(r * Math.cos(a), 0, r * Math.sin(a)); }),
});
const GRAN_MAT: Record<string, MadeMat> = { grains: { color: "#f7f7f2", rough: 0.4, clear: 0.4 } };

const Plant: React.FC<{ id: string; x: number; z: number; leaf: string; fruit: string; fruitParts: () => MadeParts; flowers: number; i: number }> = ({ id, x, z, leaf, fruit, fruitParts, flowers, i }) => (
  <group position={[x, MOUND_Y - 0.01, z]} rotation={[0, i * 1.37, 0]}>
    <Made id="cabai-plant" parts={PLANT_PARTS} mat={{ stem: { color: "#4f8a2e", rough: 0.7 }, leaves: { color: "#3c9a36", rough: 0.6, sheen: "#bff09a" } }} tint={{ leaves: leaf }} />
    <Made id={id} parts={fruitParts} mat={{ pods: { color: "#4fae3b", fin: "paint", clear: 0.9, rough: 0.2 }, calyx: { color: "#3f7a26", rough: 0.7 } }} tint={{ pods: fruit }} stands={false} />
    {flowers > 0.02 && <Made id="cabai-flowers" parts={FLOWER_PARTS} mat={{ petals: { color: "#fbfbf3", rough: 0.5 } }} scale={flowers} stands={false} />}
  </group>
);

// ---------- particles: the flicked ash, the thrown granules, the falling petals -------------------------------------------------------------------------------
const SPECKS = Array.from({ length: 16 }, (_, i) => ({ dx: rnd(i + 2) - 0.5, dz: rnd(i + 7) - 0.5, o: rnd(i + 13) * 0.25, r: 0.006 + 0.006 * rnd(i + 19) }));
const AshFall: React.FC<{ t: number }> = ({ t }) => {
  if (!sowing(t)) return null;
  const u = ((t + 0.45) % 0.9) / 0.9;   // a puff leaves the hand at each flick
  return <>{SPECKS.map((s, i) => {
    const k = clamp((u - s.o) / 0.7); if (k <= 0 || k >= 1) return null;
    const x = ASH_FROM[0] + (ASH_TO[0] - ASH_FROM[0]) * k + 0.18 * s.dx * k, z = ASH_FROM[2] + (ASH_TO[2] - ASH_FROM[2]) * k + 0.18 * s.dz * k, y = ASH_FROM[1] + (ASH_TO[1] - ASH_FROM[1]) * k + 0.1 * Math.sin(Math.PI * k);
    return <mesh key={i} position={[x, y, z]} scale={s.r * (1 + 0.6 * k)}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#d6d3cc" roughness={1} transparent opacity={0.9 - 0.5 * k} /></mesh>;
  })}</>;
};
const Granules: React.FC<{ t: number }> = ({ t }) => {
  if (!throwing(t)) return null;
  const p = THROW(t);
  return <>{SPECKS.map((s, i) => <mesh key={i} position={[p[0] + 0.12 * s.dx, p[1] + 0.06 * s.o, p[2] + 0.12 * s.dz]} scale={0.007}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>)}</>;
};
const PETALS = Array.from({ length: 22 }, (_, i) => ({ p: U_PLANTS[i % U_PLANTS.length], dx: (rnd(i + 3) - 0.5) * 0.3, dz: (rnd(i + 5) - 0.5) * 0.3, o: rnd(i + 11) * 1.1, sp: 0.5 + 0.3 * rnd(i + 17) }));
const Petals: React.FC<{ t: number }> = ({ t }) => {
  const s = t - (T.bunganya - 0.1); if (s < 0 || s > 2.4) return null;
  return <>{PETALS.map((q, i) => {
    const k = clamp((s - q.o) / (0.9 / q.sp)); if (k <= 0) return null;
    const y = MOUND_Y + 0.5 - 0.48 * k;
    return <mesh key={i} position={[q.p[0] + q.dx + 0.05 * Math.sin(s * 5 + i), y, q.p[1] + q.dz]} rotation={[s * 4 + i, s * 3, 0]} scale={[0.016, 0.003, 0.012]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#fffdf0" roughness={0.5} /></mesh>;
  })}</>;
};

// ---------- Wawan's ash dish, Ujang's fertiliser bag, Ujang's basin -----------------------------------------------------------------------------------------------
// the dish: an old clay cobek (a wide shallow turned dish with a rolled lip), the grey ash heaped inside
const DISH_PARTS = (): MadeParts => ({
  bowl: lathe([[0, 0], [0.07, 0], [0.13, 0.02], [0.155, 0.05], [0.165, 0.058], [0.16, 0.064], [0.145, 0.056], [0.12, 0.03], [0.07, 0.016], [0, 0.014]], 40),
  ash: lathe([[0, 0.012], [0.13, 0.03], [0.08, 0.06], [0, 0.075]], 28),
});
const DISH_MAT: Record<string, MadeMat> = { bowl: { color: "#d2743f", ph: "terracotta", rep: [3, 2] }, ash: { color: "#cbc8c1", ph: "concrete", rep: [6, 6], rough: 1 } };
// the bag: a sculpted plastic bag (a rounded body, its top folded over), a printed label on its front
const BAG_SDF: Sdf = SU(0.04, srbox([0, 0.3, 0], [0.2, 0.3, 0.13], 0.07), ell([0, 0.62, 0], [0.19, 0.08, 0.1]));
const BAG_PARTS = (): MadeParts => ({ bag: sculpt(BAG_SDF, [[-0.28, -0.01, -0.2], [0.28, 0.74, 0.2]], 56) });
const BagLabel: React.FC = () => {
  const tex = useMemo(() => painted(256, 300, (c) => {
    c.fillStyle = "#ffd447"; c.fillRect(0, 0, 256, 300); c.fillStyle = "#1d5fb8"; c.fillRect(0, 210, 256, 90);
    c.fillStyle = "#1b1d22"; c.font = "900 64px Arial Black, sans-serif"; c.textAlign = "center"; c.fillText("PUPUK", 128, 92); c.font = "900 52px Arial Black, sans-serif"; c.fillText("SUBUR", 128, 160);
    c.fillStyle = "#ffffff"; c.font = "900 50px Arial Black, sans-serif"; c.fillText("50 KG", 128, 272);
  }), []);
  return <mesh position={[0, 0.32, 0.141]}><planeGeometry args={[0.28, 0.33]} /><meshStandardMaterial map={tex} roughness={0.45} /></mesh>;
};
// the basin: a turned enamel basin, white inside, a blue rolled rim
const BASIN_PARTS = (): MadeParts => ({
  body: lathe([[0, 0], [0.12, 0], [0.2, 0.08], [0.205, 0.088], [0.195, 0.088], [0.115, 0.008], [0, 0.008]], 48),
  rim: tube(Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * Math.PI * 2; return [0.204 * Math.cos(a), 0.09, 0.204 * Math.sin(a)] as P3; }), 0.008, true, 8),
});
const BASIN_MAT: Record<string, MadeMat> = { body: { color: "#f4f6f8", rough: 0.2, clear: 0.8 }, rim: { color: "#2f6fd8", rough: 0.25, clear: 0.8 } };

// ---------- the harvest: the hanging scale, the baskets ----------------------------------------------------------------------------------------------------------
// the scale: a steel ring at the top, a round dial housing (turned and faced to the camera), a painted face with a needle, an S-hook under it
const SCALE_PARTS = (): MadeParts => ({
  ring: tube(Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return [0.045 * Math.cos(a), 0.045 * Math.sin(a), 0] as P3; }), 0.007, true, 8),
  body: lathe([[0, 0], [0.09, 0], [0.098, 0.008], [0.098, 0.038], [0.09, 0.046], [0, 0.046]], 40).rotateX(Math.PI / 2).translate(0, -0.14, -0.023),
  stem: [tube([[0, -0.045, 0], [0, -0.05, 0]], 0.01, false, 8), tube([[0, -0.23, 0], [0, -0.25, 0]], 0.01, false, 8)],
  hook: tube([[0, -0.25, 0], [0, -0.28, 0], [0.03, -0.31, 0], [0.01, -0.335, 0], [-0.025, -0.315, 0], [-0.03, -0.295, 0]], 0.007, false, 8),
});
const SCALE_MAT: Record<string, MadeMat> = { ring: { color: "#c9ced6", metal: 0.85, rough: 0.25 }, body: { color: "#e8453c", fin: "paint", clear: 0.8 }, stem: { color: "#c9ced6", metal: 0.85, rough: 0.25 }, hook: { color: "#c9ced6", metal: 0.85, rough: 0.25 } };
const Dial: React.FC<{ turns: number }> = ({ turns }) => {
  const tex = useMemo(() => painted(256, 256, (c) => {
    c.fillStyle = "#fffdf4"; c.beginPath(); c.arc(128, 128, 124, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#1b1d22"; c.fillStyle = "#1b1d22"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 26px Arial Black, sans-serif";
    for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI * 2 - Math.PI / 2, r0 = k % 4 ? 104 : 94; c.lineWidth = k % 4 ? 3 : 6; c.beginPath(); c.moveTo(128 + r0 * Math.cos(a), 128 + r0 * Math.sin(a)); c.lineTo(128 + 116 * Math.cos(a), 128 + 116 * Math.sin(a)); c.stroke(); }
    for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2; c.fillText(String(k * 5), 128 + 74 * Math.cos(a), 128 + 74 * Math.sin(a)); }
    c.fillStyle = "#e8453c"; c.font = "900 22px Arial Black, sans-serif"; c.fillText("KG", 128, 168);
  }), []);
  return (
    <group position={[0, -0.14, 0.025]}>
      <mesh><circleGeometry args={[0.086, 40]} /><meshStandardMaterial map={tex} roughness={0.4} /></mesh>
      <group rotation={[0, 0, -turns * Math.PI * 2]}><mesh position={[0, 0.032, 0.003]}><boxGeometry args={[0.007, 0.07, 0.003]} /><meshStandardMaterial color="#e8261c" /></mesh></group>
      <mesh position={[0, 0, 0.005]}><circleGeometry args={[0.01, 16]} /><meshStandardMaterial color="#1b1d22" /></mesh>
    </group>
  );
};
// a woven basket: a turned bowl (double wall) with a woven finish, a rolled rim, an arched handle up to 0.42 m (the point the hook and the hands hold)
const BASKET_PARTS = (): MadeParts => ({
  wall: lathe([[0, 0], [0.15, 0], [0.18, 0.04], [0.21, 0.24], [0.215, 0.26], [0.2, 0.26], [0.195, 0.24], [0.165, 0.045], [0, 0.03]], 48),
  rim: tube(Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * Math.PI * 2; return [0.212 * Math.cos(a), 0.262, 0.212 * Math.sin(a)] as P3; }), 0.012, true, 8),
  handle: tube([[-0.205, 0.26, 0], [-0.17, 0.37, 0], [0, 0.42, 0], [0.17, 0.37, 0], [0.205, 0.26, 0]], 0.012, false, 8),
});
const BASKET_MAT: Record<string, MadeMat> = { wall: { color: "#d9a35a", ph: "fabric", rep: [10, 4] }, rim: { color: "#a8743a", ph: "wood", rep: [8, 1] }, handle: { color: "#a8743a", ph: "wood", rep: [1, 6] } };
/** the chilies in a basket: a full heap domed over the rim, or a thin layer of small ones half way down */
const PILE_PARTS = (n: number, top: number, dome: number, len: number) => (): MadeParts => ({
  pods: Array.from({ length: n }, (_, i) => {
    const a = 2 * Math.PI * rnd(i + 4), r = 0.18 * Math.sqrt(rnd(i + 8)), y = top + dome * (1 - (r / 0.18) ** 2) + 0.01 * rnd(i);
    return lathe([[0, 0], [0.008, 0.008], [0.01, 0.025], [0.008, len * 0.65], [0, len]], 10).rotateZ(Math.PI / 2 + 0.3 * (rnd(i + 2) - 0.5)).rotateY(2 * Math.PI * rnd(i + 6)).translate(r * Math.cos(a), y, r * Math.sin(a));
  }),
});
const PILE_MAT = (c: string): Record<string, MadeMat> => ({ pods: { color: c, fin: "paint", clear: 0.9, rough: 0.2 } });
const Basket: React.FC<{ id: string; p: Pt; full: boolean }> = ({ id, p, full }) => (
  <group position={p}>
    <Made id="cabai-basket" parts={BASKET_PARTS} mat={BASKET_MAT} stands={p[1] < 0.02} />
    {full ? <Made id={id} parts={PILE_PARTS(90, 0.2, 0.1, 0.1)} mat={PILE_MAT("#e3261b")} stands={false} /> : <Made id={id} parts={PILE_PARTS(18, 0.11, 0.015, 0.06)} mat={PILE_MAT("#e8642a")} stands={false} />}
  </group>
);
/** the chilies thrown up out of Wawan's basket when it slams down */
const FLY = Array.from({ length: 12 }, (_, i) => ({ vx: (rnd(i + 3) - 0.5) * 2.2, vz: (rnd(i + 5) - 0.3) * 1.6, vy: 2.2 + 1.4 * rnd(i + 7), sp: 8 + 8 * rnd(i + 9) }));
const FLY_PARTS = (): MadeParts => ({ pod: lathe([[0, 0], [0.009, 0.01], [0.011, 0.03], [0.008, 0.07], [0, 0.1]], 10).translate(0, -0.05, 0) });
const Flying: React.FC<{ t: number }> = ({ t }) => {
  const u = t - SLAM; if (u < 0 || u > 1.0) return null;
  const b = WBASKET(SLAM + 0.13);
  return <>{FLY.map((f, i) => { const y = b[1] + 0.3 + f.vy * u - 4.9 * u * u; return y < 0.02 ? null : <group key={i} position={[b[0] + f.vx * u, y, b[2] + f.vz * u]} rotation={[f.sp * u, i, f.sp * u * 0.7]}><Made id="cabai-fly" parts={FLY_PARTS} mat={PILE_MAT("#e3261b")} stands={false} /></group>; })}</>;
};

// ---------- Wawan's clay stove, the water jar --------------------------------------------------------------------------------------------------------------------
// the stove: a front silhouette (a block with an arched fire mouth) extruded front to back, two fire holes on top, firewood in the mouth
const stoveFront = () => {
  const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0.48, 0.46); s.lineTo(-0.48, 0.46); s.closePath();
  const h = new THREE.Path(); h.moveTo(-0.16, 0); h.lineTo(0.16, 0); h.lineTo(0.16, 0.16); h.absarc(0, 0.16, 0.16, 0, Math.PI, false); h.lineTo(-0.16, 0); s.holes.push(h); return s;
};
const STOVE_PARTS = (): MadeParts => ({
  block: ext(stoveFront(), 0.62, 0.02).translate(0, 0, -0.31),
  holes: [-0.22, 0.22].map((x) => lathe([[0.11, 0], [0.15, 0], [0.15, 0.02], [0.11, 0.02]], 32).translate(x, 0.46, 0)),
  wood: [[-0.07, 0.03], [0.02, 0.05], [0.09, 0.025]].map(([x, y], i) => tube([[x, y + 0.02, -0.2], [x * 1.4, y, 0.32 + 0.06 * i], [x * 1.6, y - 0.01, 0.55 + 0.05 * i]], 0.03, false, 10)),
});
const STOVE_MAT: Record<string, MadeMat> = { block: { color: "#d77a45", ph: "terracotta", rep: [2, 2] }, holes: { color: "#4a3a33", rough: 1 }, wood: { color: "#8a5a34", ph: "wood", rep: [1, 4] } };
const HEAP_PARTS = (): MadeParts => ({ heap: lathe([[0, 0], [0.32, 0], [0.26, 0.03], [0.16, 0.07], [0.06, 0.09], [0, 0.095]], 40).scale(1, 1, 0.75) });
// the jar: a turned terracotta water jar with a wooden lid
const JAR_PARTS = (): MadeParts => ({
  jar: lathe([[0, 0], [0.14, 0], [0.24, 0.12], [0.27, 0.3], [0.22, 0.5], [0.15, 0.58], [0.165, 0.6], [0.16, 0.62], [0.13, 0.6]], 48),
  lid: lathe([[0, 0.62], [0.19, 0.62], [0.19, 0.645], [0, 0.65]], 40), knob: lathe([[0, 0.645], [0.03, 0.645], [0.025, 0.68], [0, 0.69]], 16),
});
const JAR_MAT: Record<string, MadeMat> = { jar: { color: "#c96b3b", ph: "terracotta", rep: [3, 2] }, lid: { color: "#a8743a", ph: "wood", rep: [2, 2] }, knob: { color: "#8a5a34", ph: "wood" } };

// ---------- papaya trees, the hedge ---------------------------------------------------------------------------------------------------------------------------
// a papaya: a tapering turned trunk with leaf-scar rings, seven palmate leaves (a lobed silhouette) on long arching stalks, a cluster of green fruit under the crown
const palm = () => { const s = new THREE.Shape(); for (let i = 0; i <= 84; i++) { const a = (i / 84) * Math.PI * 2, r = 0.3 * (0.45 + 0.55 * Math.abs(Math.cos(3.5 * a))); (i ? s.lineTo : s.moveTo).call(s, r * Math.cos(a), r * Math.sin(a)); } return s; };
const PAPAYA_PARTS = (): MadeParts => ({
  trunk: lathe([[0, 0], [0.1, 0], [0.085, 0.8], [0.065, 2.2], [0.05, 2.6], [0, 2.62]], 24),
  scars: [0.4, 0.8, 1.2, 1.6, 2.0].map((y) => lathe([[0.1 - y * 0.018, y - 0.01], [0.108 - y * 0.018, y], [0.1 - y * 0.018, y + 0.01]], 20)),
  stalks: Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2; return tube([[0, 2.5, 0], [0.45 * Math.cos(a), 2.85, 0.45 * Math.sin(a)], [0.85 * Math.cos(a), 2.75, 0.85 * Math.sin(a)]], 0.014, false, 6); }),
  leaves: Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2; return ext(palm(), 0.006).rotateX(-Math.PI / 2 + 0.25).rotateY(-a).translate(0.95 * Math.cos(a), 2.74, 0.95 * Math.sin(a)); }),
  fruit: Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return lathe([[0, 0], [0.05, 0.03], [0.065, 0.1], [0.045, 0.18], [0, 0.2]], 16).rotateZ(Math.PI).translate(0.1 * Math.cos(a), 2.42 - 0.05 * (i % 2), 0.1 * Math.sin(a)); }),
});
const PAPAYA_MAT: Record<string, MadeMat> = { trunk: { color: "#b9b39a", ph: "fabric", rep: [2, 8] }, scars: { color: "#8c8670", rough: 0.9 }, stalks: { color: "#9cc85a", rough: 0.7 }, leaves: { color: "#3fa03b", rough: 0.7, sheen: "#c6f09a" }, fruit: { color: "#6fb83a", fin: "paint", clear: 0.7 } };
const HEDGE_PARTS = (): MadeParts => ({ hedge: [-1, 1].map((s) => rbox(14, 0.72, 0.55, 0.22).translate(s * 8.1, 0.36, 0)) });

export const World: React.FC<{ t: number }> = ({ t }) => {
  const cut = t >= cutawayAt[0] && t < cutawayAt[1], r = ripe(t), y = yellow(t), fl = flowersLeft(t), g2 = clamp((granules(t) - 0.5) * 2);
  const wFruit = mixC("#5cb83a", "#e3261b", r), uLeaf = mixC("#3c9a36", "#e2cc3a", y), wLeaf = mixC("#3c9a36", "#2f9a3a", r);
  const ring = RING(t);
  return (
    <>
      <PHGround ph="grass" color="#a3d96f" tile={3} />
      {/* the two beds: the mounds, the plants, the ash rings and the granules */}
      <Made id="cabai-wbed" parts={bedParts(W_BED.x[0], W_BED.x[1])} mat={SOIL} blob={false} />
      <Made id="cabai-ubed" parts={bedParts(U_BED.x[0], U_BED.x[1])} mat={SOIL} blob={false} />
      {W_PLANTS.map(([x, z], i) => <Plant key={`w${i}`} id="cabai-wfruit" x={x} z={z} leaf={wLeaf} fruit={wFruit} fruitParts={FRUIT_PARTS(12, 0.09)} flowers={0.8} i={i} />)}
      {U_PLANTS.map(([x, z], i) => <Plant key={`u${i}`} id="cabai-ufruit" x={x} z={z} leaf={uLeaf} fruit={mixC("#5cb83a", "#e8642a", 0.6 * r)} fruitParts={FRUIT_PARTS(4, 0.05)} flowers={fl} i={i + 3} />)}
      {W_PLANTS.map(([x, z], i) => <Made key={`a${i}`} id="cabai-ash" parts={ASH_PARTS} mat={ASH_MAT} pos={[x, MOUND_Y, z]} scale={x === -2.6 && z === ROWS_Z[0] ? 0.55 + 0.45 * sm(t / 3) : 1} stands={false} />)}
      {U_PLANTS.map(([x, z], i) => <Made key={`g${i}`} id="cabai-gran1" parts={GRAN_PARTS(i * 31)} mat={GRAN_MAT} pos={[x, MOUND_Y, z]} stands={false} />)}
      {g2 > 0.01 && U_PLANTS.map(([x, z], i) => <Made key={`h${i}`} id="cabai-gran2" parts={GRAN_PARTS(i * 31 + 500)} mat={GRAN_MAT} pos={[x, MOUND_Y, z]} scale={[g2, 1, g2]} stands={false} />)}
      <AshFall t={t} />
      <Granules t={t} />
      <Petals t={t} />
      {/* Wawan's ash dish, the hand's handful */}
      <Made id="cabai-dish" parts={DISH_PARTS} mat={DISH_MAT} pos={[DISH(t)[0], DISH(t)[1] - 0.035, DISH(t)[2]]} stands={DISH(t)[1] < 0.02} />
      {sowing(t) && <mesh position={SOW_HAND(t)} scale={0.022}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#d6d3cc" roughness={1} /></mesh>}
      {/* Ujang's bag */}
      <group position={BAG} rotation={[0, -0.35, 0]}><Made id="cabai-bag" parts={BAG_PARTS} mat={{ bag: { color: "#2f7fd8", rough: 0.45, clear: 0.5 } }} /><BagLabel /></group>
      {/* the harvest: the scale in Pak Kades' hand, the two baskets, the slam */}
      {scaleShown(t) && <group position={ring}><Made id="cabai-scale" parts={SCALE_PARTS} mat={SCALE_MAT} stands={false} /><Dial turns={NEEDLE(t)} /></group>}
      {basketsShown(t) && !cut && <><Basket id="cabai-pile-full" p={WBASKET(t)} full /><Basket id="cabai-pile-half" p={UBASKET(t)} full={false} /></>}
      <Flying t={t} />
      <Burst p={[ring[0], 0.35, ring[2] + 0.1]} t={t} at={SLAM + 0.1} size={1.3} />
      <DustCloud p={[ring[0], 0.06, ring[2] + 0.1]} t={t} at={SLAM + 0.1} size={0.4} n={10} spread={1.3} color="#c98d5a" shade="#8a5a34" />
      {basinShown(t) && <Made id="cabai-basin" parts={BASIN_PARTS} mat={BASIN_MAT} pos={BASIN(t)} stands={false} />}
      {/* Wawan's stove and jar: the glow in the mouth, the smoke from the top hole */}
      <group position={STOVE} rotation={[0, 0.5, 0]}>
        <Made id="cabai-stove" parts={STOVE_PARTS} mat={STOVE_MAT} />
        <Made id="cabai-heap" parts={HEAP_PARTS} mat={{ heap: ASH_MAT.ash }} pos={[0.05, 0, 0.52]} stands={false} />
        <Glow p={[0, 0.12, 0.2]} r={0.24} color="#ff9a3c" t={t} flicker strength={0.9} />
        <Steam p={[0.22, 0.5, 0]} t={t} n={6} h={1.1} w={0.2} color="#d9d6d2" />
      </group>
      <Made id="cabai-jar" parts={JAR_PARTS} mat={JAR_MAT} pos={JAR} />
      {/* papaya trees, the sunlight on the beds, the dust in the air */}
      {PAPAYAS.map(([x, z], i) => <Sway key={i} t={t} amp={2} period={3.6 + 0.4 * i} phase={i * 1.3} p={[x, 0, z]}><Made id="cabai-papaya" parts={PAPAYA_PARTS} mat={PAPAYA_MAT} scale={0.95 + 0.08 * (i % 2)} rot={[0, i * 1.1, 0]} /></Sway>)}
      <LightPool p={[-2.9, MOUND_Y + 0.02, -0.4]} r={1.6} color="#fff1b8" strength={0.18} t={t} stretch={1.8} />
      <LightPool p={[2.9, MOUND_Y + 0.02, -0.4]} r={1.6} color="#fff1b8" strength={0.14} t={t} stretch={1.8} />
      <Dust box={[[-5.5, 0.3, -1.6], [5.5, 2.4, 2.5]]} t={t} n={34} color="#fff6d8" />
      {/* the houses all round, the hedge and the gap in front */}
      <House p={[-3.5, 0, -5.75]} size={[6, 3.1, 3.7]} wall="#d4ecd9" roof="#c94a32" />
      <House p={[3.7, 0, -6]} size={[6.2, 3.3, 4]} wall="#fbe0b0" roof="#e0613a" />
      <House p={[-11, 0, -2]} size={[6, 3.1, 7]} wall="#f6d0d8" roof="#b8452f" rot={Math.PI / 2} />
      <House p={[11.5, 0, -2.5]} size={[6, 3.2, 7]} wall="#d6e6f7" roof="#d8553a" rot={-Math.PI / 2} />
      <House p={[-7, 0, -12]} size={[6, 3, 5]} wall="#fff1c4" roof="#c94a32" />
      <House p={[7.5, 0, -12]} size={[6, 3.2, 5]} wall="#e4d4f2" roof="#e0613a" />
      <House p={[-5, 0, 18]} size={[7, 3.1, 5]} wall="#cfe8f2" roof="#c94a32" rot={Math.PI} />
      <House p={[5, 0, 18]} size={[7, 3.3, 5]} wall="#ffe0a8" roof="#d8553a" rot={Math.PI} />
      <Made id="cabai-hedge" parts={HEDGE_PARTS} mat={{ hedge: { color: "#3f8f3a", ph: "grass", rep: [10, 1] } }} blob={false} pos={[0, 0, 5.6]} />
    </>
  );
};
