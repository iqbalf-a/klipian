/* Petani semangka yang membuang buah mudanya: this video's own world. A sunny morning in a village (B134): two watermelon plots side by side, their beds
   mounded and covered with silver mulch, a vine a metre along each bed, its lobed leaves spread on the mulch; Wiryo's plants carry one fruit each (it swells),
   Feri's seven small ones in a row; the pile of young fruits Wiryo threw away by the path; behind the plots the balai desa, an open pendopo under a joglo roof
   with the contest banner, a loudspeaker, the scale on its stand with its green display, two stools for the melons, a bench, the prize goat tied to a post;
   Wiryo's field hut on stilts, Feri's scarecrow with its streamers; the village road behind the hall with a hand tractor and a three-wheeled motor passing and
   melon stalls on its verge, houses across it, a second row and a far row, a mountain on the skyline; a ditch with a plank bridge in front and paddies of real
   rice all round (B100, B117 b). Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing is a
   pure function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, Glow, LightPool, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, ell, sculpt, type Sdf } from "../../src/ricks3/sdf.ts";
import { Burst, DustCloud, Twinkle } from "../../src/ricks3/hyper.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import { BLADE } from "../../src/ricks3/underfoot.ts";
import {
  BED_H, BED_HW, BED_X, BED_Z, BENCH, F_MEL, F_MEL_S, F_SIZE, F_STOOL, GOAT, GOAT_POST, HEAD, HUT, KEEP, LANE_A, LANE_B, LEASH_HAND, MOVERS, NEW_SEASON, PEND, PEND_HD,
  PEND_HW, PILE, PLANT_X, SIGN, PLATE_Y, READING, ROAD, SCALE, SCARECROW, SLAM, STOOL_Y, T, W_MEL, W_ROOT, W_SIZE, W_STOOL, cutawayAt, landed, leashOn, plateDip, thrown, weighShown,
} from "./cast.ts";

type P3 = [number, number, number];
const ring = (r: number, y: number, n = 32): P3[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [r * Math.cos(a), y, r * Math.sin(a)]; });
const STEEL: MadeMat = { color: "#cfd5dd", metal: 0.85, rough: 0.25 };
const WOOD = (c = "#9a6a42", rep: [number, number] = [1, 2]): MadeMat => ({ color: c, ph: "wood", rep });

// ---------- the beds: a soil mound, the silver mulch over it, a dark planting hole at every plant ---------------------------------------------------------
const BED_L = BED_X[1] - BED_X[0];
const BED_PARTS = (): MadeParts => ({
  soil: rbox(BED_L + 0.1, BED_H, BED_HW * 2 + 0.12, 0.06).translate(0, BED_H / 2 - 0.01, 0),
  mulch: rbox(BED_L, 0.012, BED_HW * 2 - 0.04, 0.005).translate(0, BED_H + 0.002, 0),
  holes: PLANT_X.map((x) => lathe([[0, 0], [0.07, 0], [0.065, 0.004], [0, 0.004]], 20).translate(x - (BED_X[0] + BED_X[1]) / 2, BED_H + 0.006, 0)),
});
const BED_MAT: Record<string, MadeMat> = { soil: { color: "#9a6b45", rough: 1, nrm: 1.4 }, mulch: { color: "#d7dbde", metal: 0.35, rough: 0.35, clear: 0.6 }, holes: { color: "#5a3c24", rough: 1 } };

// ---------- a watermelon vine: four runners along the mulch (tubes), lobed leaves on short stalks (a flat lobed outline extruded thin), three yellow flowers --
const leafShape = () => {
  const s = new THREE.Shape(), n = 48;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, r = 0.075 * (0.55 + 0.45 * Math.abs(Math.cos(1.5 * a))) * (a > Math.PI * 0.85 && a < Math.PI * 1.15 ? 0.55 : 1);
    const x = r * Math.cos(a), y = r * Math.sin(a) * 0.9;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  return s;
};
const VINE_PARTS = (): MadeParts => {
  const runs: P3[][] = [[[0, 0.02, 0], [0.25, 0.03, 0.08], [0.5, 0.025, 0.02], [0.75, 0.03, 0.1]], [[0, 0.02, 0], [-0.22, 0.03, -0.1], [-0.46, 0.025, -0.04], [-0.68, 0.03, -0.12]],
    [[0, 0.02, 0], [0.18, 0.03, -0.2], [0.38, 0.025, -0.26]], [[0, 0.02, 0], [-0.16, 0.03, 0.2], [-0.4, 0.025, 0.26]]];
  const leaves = Array.from({ length: 18 }, (_, i) => {
    const r = runs[i % 4], k = 0.25 + 0.75 * rnd(i + 3), j = Math.min(r.length - 2, Math.floor(k * (r.length - 1))), u = k * (r.length - 1) - j;
    const p: P3 = [r[j][0] + (r[j + 1][0] - r[j][0]) * u + (rnd(i + 9) - 0.5) * 0.12, 0.05 + 0.06 * rnd(i + 5), r[j][2] + (r[j + 1][2] - r[j][2]) * u + (rnd(i + 11) - 0.5) * 0.14];
    const s = 0.8 + 0.6 * rnd(i + 7);
    return ext(leafShape(), 0.002).scale(s, s, 1).rotateX(-Math.PI / 2 + 0.35 * (rnd(i + 13) - 0.3)).rotateY(rnd(i + 17) * 6.28).translate(...p);
  });
  return {
    vines: runs.map((r) => tube(r, 0.006, false, 6)),
    leaves,
    stalks: leaves.slice(0, 10).map((_, i) => tube([[0, 0.02, 0], [(rnd(i + 21) - 0.5) * 0.2, 0.06, (rnd(i + 23) - 0.5) * 0.2]], 0.003, false, 5)),
    flowers: [[0.3, 0.07, 0.12], [-0.35, 0.06, -0.15], [0.12, 0.08, -0.22]].map((p) => lathe([[0, 0], [0.012, 0.004], [0.022, 0.016], [0.02, 0.02], [0, 0.008]], 10).translate(...(p as P3))),
  };
};
const VINE_MAT: Record<string, MadeMat> = { vines: { color: "#5d8f2e", rough: 0.7 }, leaves: { color: "#3f8f2a", rough: 0.55, sheen: "#a6d86a" }, stalks: { color: "#6a9a34", rough: 0.7 }, flowers: { color: "#ffd21f", rough: 0.5 } };

// ---------- a watermelon: a turned oval lying along x, dark wavy stripes from end to end (tubes just over the skin), the stalk end ------------------------
const FR_L = 0.24, FR_R = 0.17;   // the half length and the radius of the prize (s = 1)
const FRUIT_PARTS = (): MadeParts => {
  const prof: [number, number][] = Array.from({ length: 25 }, (_, i) => { const a = -Math.PI / 2 + (i / 24) * Math.PI; return [FR_R * Math.cos(a) + (i === 0 || i === 24 ? 0 : 0), FR_L * Math.sin(a)]; });
  const stripes = Array.from({ length: 12 }, (_, k) => {
    const a0 = (k / 12) * Math.PI * 2;
    return tube(Array.from({ length: 15 }, (_, i) => { const u = -0.92 + (1.84 * i) / 14, rr = FR_R * Math.sqrt(1 - u * u) * 1.012, a = a0 + 0.12 * Math.sin(u * 9 + k); return [u * FR_L, rr * Math.cos(a), rr * Math.sin(a)] as P3; }), 0.011, false, 5);
  });
  return {
    body: lathe(prof, 40).rotateZ(-Math.PI / 2),
    stripes,
    stem: tube([[FR_L * 0.98, 0, 0], [FR_L + 0.03, 0.01, 0.005], [FR_L + 0.05, 0.03, 0.01]], 0.007, false, 6),
  };
};
const FRUIT_MAT: Record<string, MadeMat> = { body: { color: "#7fb84a", rough: 0.3, clear: 0.7 }, stripes: { color: "#235a20", rough: 0.35, clear: 0.6 }, stem: { color: "#7a6a3a", rough: 0.8 } };
/** a fruit of size s resting on a surface at y0 (its centre one radius up), turned by yaw */
const Fruit: React.FC<{ p: P3; s: number; yaw?: number; lifted?: boolean }> = ({ p, s, yaw = 0, lifted }) => (
  <Made id="semangka-fruit" parts={FRUIT_PARTS} mat={FRUIT_MAT} pos={lifted ? p : [p[0], p[1] + FR_R * s, p[2]]} rot={[0, yaw, 0]} scale={s} stands={false} />
);
/** Feri's seven fruits along a vine (berderet), from the root out along x */
const SEVEN = Array.from({ length: 7 }, (_, i) => ({ dx: -0.42 + 0.14 * i, dz: (i % 2 ? 0.16 : -0.16) + 0.03 * Math.sin(i * 2.1), yaw: 0.3 * Math.sin(i * 1.7) }));
const PILE_FRUITS: P3[] = [[0, 0, 0], [0.12, 0, 0.06], [-0.11, 0, 0.05], [0.04, 0, -0.1], [-0.07, 0, -0.08], [0.1, 0, -0.06], [0.02, 0.09, 0.0], [-0.05, 0.09, 0.03], [0.07, 0.08, -0.02]];

const Plants: React.FC<{ t: number }> = ({ t }) => {
  const ws = W_SIZE(t), fs = F_SIZE(t), weigh = weighShown(t);
  return <>
    {BED_Z.map((z) => PLANT_X.map((x, i) => {
      const wHero = z === 0 && i === 0, fHero = z === 0 && i === 0;
      return <React.Fragment key={`${x}${z}`}>
        <Made id="semangka-vine" parts={VINE_PARTS} mat={VINE_MAT} pos={[-x, BED_H, z]} rot={[0, (i * 1.3 + z) % 3, 0]} stands={false} />
        <Made id="semangka-vine" parts={VINE_PARTS} mat={VINE_MAT} pos={[x, BED_H, z]} rot={[0, (i * 1.7 - z) % 3, 0]} stands={false} />
        {/* Wiryo's: one fruit a plant (the first plant's taken to the hall on the day) */}
        {!(wHero && weigh) && <Fruit p={[-x + (wHero ? 0 : 0.05 * Math.sin(i)), BED_H, wHero ? KEEP[2] : 0.12 * Math.cos(i * 1.3)]} s={ws} yaw={0.4 * Math.sin(i + z)} />}
        {/* Feri's: seven a vine */}
        {SEVEN.map((f, k) => !(fHero && weigh && k === 3) && <Fruit key={k} p={[x + f.dx, BED_H, z + f.dz]} s={fs} yaw={f.yaw} />)}
      </React.Fragment>;
    }))}
  </>;
};
/** the two young fruits Wiryo throws, and the pile by the path */
const Thrown: React.FC<{ t: number }> = ({ t }) => <>
  {[0, 1].map((k) => { const p = thrown(k, t), onBed = t < landed(k) - 0.86 || t >= NEW_SEASON; return <Fruit key={k} p={onBed ? [p[0], BED_H, p[2]] : p} s={0.3} yaw={k ? 0.8 : -0.4} lifted={!onBed} />; })}
  {PILE_FRUITS.map((q, i) => <Fruit key={i} p={[PILE[0] + q[0], q[1], PILE[2] + q[2]]} s={0.28 + 0.04 * rnd(i)} yaw={rnd(i + 3) * 6} />)}
</>;

// ---------- the balai desa: a tiled floor, eight wooden posts, ring beams, a joglo roof (a square turned four-sided: steep middle, low skirt) with its
// planked ceiling (the same profile turned the other way), the banner, the loudspeaker on its pole -------------------------------------------------------
const ROOF_PROFILE: [number, number][] = [[5.1, 0], [3.4, 0.6], [2.1, 0.82], [1.7, 0.88], [0.5, 2.15], [0, 2.2]];
const PEND_PARTS = (): MadeParts => {
  const posts: P3[] = [[-1, 0, -1], [1, 0, -1], [-1, 0, 1], [1, 0, 1]].map(([a, , b]) => [a * (PEND_HW - 0.2), 0, b * (PEND_HD - 0.2)]);
  return {
    floor: rbox(PEND_HW * 2, 0.03, PEND_HD * 2, 0.01).translate(0, 0.015, 0),
    step: rbox(PEND_HW * 2 + 0.3, 0.03, PEND_HD * 2 + 0.3, 0.01).translate(0, 0.0, 0),
    posts: [...posts, [-1.1, 0, 0] as P3, [1.1, 0, 0] as P3].map(([x, , z]) => rbox(0.2, 2.5, 0.2, 0.03).translate(x, 1.25, z)),
    beams: [rbox(PEND_HW * 2 - 0.2, 0.16, 0.14, 0.02).translate(0, 2.45, -(PEND_HD - 0.2)), rbox(PEND_HW * 2 - 0.2, 0.16, 0.14, 0.02).translate(0, 2.45, PEND_HD - 0.2),
      rbox(0.14, 0.16, PEND_HD * 2 - 0.2, 0.02).translate(-(PEND_HW - 0.2), 2.45, 0), rbox(0.14, 0.16, PEND_HD * 2 - 0.2, 0.02).translate(PEND_HW - 0.2, 2.45, 0)],
    roof: lathe(ROOF_PROFILE, 4).rotateY(Math.PI / 4).scale(1, 1, PEND_HD / PEND_HW).translate(0, 2.5, 0),
    ceiling: lathe(ROOF_PROFILE.slice().reverse(), 4).rotateY(Math.PI / 4).scale(0.99, 1, (PEND_HD / PEND_HW) * 0.99).translate(0, 2.46, 0),
    crown: rbox(0.9, 0.1, 0.12, 0.03).translate(0, 4.72, 0),
  };
};
const PEND_MAT: Record<string, MadeMat> = {
  floor: { color: "#d98a5c", ph: "terracotta", rep: [8, 6] }, step: { color: "#c9c2b4", ph: "concrete", rep: [6, 4] }, posts: WOOD("#8a5a36"), beams: WOOD("#7a4c2c", [3, 1]),
  roof: { color: "#b8452f", ph: "roof", rep: [8, 4] }, ceiling: { color: "#b07a4c", ph: "planks", rep: [6, 6] }, crown: { color: "#8a3424", rough: 0.6 },
};
const Sign: React.FC<{ p: P3; w: number; h: number; lines: [string, number, string][]; bg: string; rot?: number }> = ({ p, w, h, lines, bg, rot = 0 }) => {
  const tex = useMemo(() => painted(Math.round(220 * w), Math.round(220 * h), (c) => {
    const W = Math.round(220 * w), H = Math.round(220 * h);
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.fillRect(0, 10, W, 8); c.fillRect(0, H - 18, W, 8);
    c.textAlign = "center"; c.textBaseline = "middle";
    lines.forEach(([s, size, col], i) => { c.fillStyle = col; c.font = `900 ${size}px Arial Black, sans-serif`; c.fillText(s, W / 2, (H * (i + 1)) / (lines.length + 1) + 4); });
  }), [w, h, bg]);
  return <group position={p} rotation={[0, rot, 0]}><mesh><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.7} side={THREE.DoubleSide} /></mesh></group>;
};
// the loudspeaker: a steel pole, a turned horn on a bracket
const TOA_PARTS = (): MadeParts => ({
  pole: tube([[0, 0, 0], [0, 3.4, 0]], 0.035, false, 8),
  bracket: tube([[0, 3.3, 0], [0.12, 3.3, 0.1]], 0.015, false, 6),
  horn: lathe([[0.03, 0], [0.05, 0.08], [0.1, 0.22], [0.2, 0.34], [0.19, 0.345], [0.03, 0.02]], 24).rotateX(Math.PI / 2 - 0.25).translate(0.12, 3.32, 0.1),
});
const TOA_MAT: Record<string, MadeMat> = { pole: STEEL, bracket: STEEL, horn: { color: "#f2f0e8", fin: "paint", clear: 0.8, inner: "#3a3d44" } };

// ---------- the scale: a pedestal stand, a steel platform, a post at the back with the display head; the display reads the kilos (a painted LCD) -----------
const SCALE_PARTS = (): MadeParts => ({
  base: rbox(0.5, 0.05, 0.42, 0.02).translate(0, 0.025, 0),
  stand: lathe([[0, 0], [0.07, 0], [0.06, PLATE_Y - 0.06], [0, PLATE_Y - 0.06]], 20),
  frame: rbox(0.56, 0.05, 0.46, 0.02).translate(0, PLATE_Y - 0.04, 0),
  post: tube([[0, PLATE_Y - 0.02, -0.26], [0, HEAD[1] - 0.12, -0.3]], 0.02, false, 8),
  head: rbox(0.38, 0.24, 0.1, 0.03).translate(0, HEAD[1], HEAD[2] - SCALE[2]),
});
const SCALE_MAT: Record<string, MadeMat> = { base: { color: "#2b2d36", rough: 0.5 }, stand: { color: "#e8453c", fin: "paint", clear: 0.8 }, frame: { color: "#e8453c", fin: "paint", clear: 0.8 }, post: STEEL, head: { color: "#f2f0e8", fin: "paint", clear: 0.8 } };
const PLATE_PARTS = (): MadeParts => ({ plate: rbox(0.6, 0.03, 0.5, 0.01).translate(0, PLATE_Y, 0) });
const lcd = (v: number) => painted(256, 112, (c) => {
  c.fillStyle = "#93c47d"; c.fillRect(0, 0, 256, 112); c.fillStyle = "#1f3a1a"; c.textAlign = "right"; c.textBaseline = "middle";
  c.font = "900 78px Courier New, monospace"; c.fillText(v.toFixed(1), 196, 60); c.font = "900 30px Arial, sans-serif"; c.fillText("kg", 246, 76);
});
const Display: React.FC<{ t: number }> = ({ t }) => {
  const texs = useMemo(() => ({ 0: lcd(0), 3: lcd(3), 6: lcd(6) }), []), v = READING(t) as 0 | 3 | 6;
  const on = t >= T.dipasang;
  return <mesh position={[HEAD[0], HEAD[1], HEAD[2] + 0.052]}><planeGeometry args={[0.28, 0.122]} />{on ? <meshStandardMaterial map={texs[v]} emissive="#93c47d" emissiveIntensity={0.25} roughness={0.3} /> : <meshStandardMaterial color="#2c3a2a" roughness={0.3} />}</mesh>;
};
// a stool: a square plank seat, four splayed round legs
const STOOL_PARTS = (): MadeParts => ({
  seat: rbox(0.36, 0.05, 0.36, 0.015).translate(0, STOOL_Y - 0.025, 0),
  legs: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => tube([[a * 0.13, STOOL_Y - 0.05, b * 0.13], [a * 0.17, 0, b * 0.17]], 0.02, false, 8)),
});
// the bench (lincak) inside the hall: a planked seat, four legs, a rail
const BENCH_PARTS = (): MadeParts => ({
  seat: rbox(1.6, 0.05, 0.5, 0.015).translate(0, 0.43, 0),
  legs: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => rbox(0.06, 0.42, 0.06, 0.01).translate(a * 0.72, 0.21, b * 0.2)),
  rail: [rbox(1.5, 0.04, 0.04, 0.01).translate(0, 0.12, -0.2), rbox(1.5, 0.04, 0.04, 0.01).translate(0, 0.12, 0.2)],
});

// ---------- the goat: a sculpted body (a plump oval with a neck and a head), two curved horns, flat ears, a short tail, a beard; four legs that swing
// when it walks; a red collar with a brass bell ------------------------------------------------------------------------------------------------------------
const GOAT_SDF: Sdf = SU(0.05, ell([0, 0.56, 0], [0.32, 0.19, 0.15]), ell([0.26, 0.66, 0], [0.11, 0.15, 0.085]), ell([0.39, 0.8, 0], [0.13, 0.075, 0.07]), ell([-0.32, 0.64, 0], [0.04, 0.06, 0.03]));
const GOAT_PARTS = (): MadeParts => ({
  body: sculpt(GOAT_SDF, [[-0.4, 0.3, -0.2], [0.56, 0.92, 0.2]], 56),
  horns: [-1, 1].map((s) => tube([[0.36, 0.85, s * 0.04], [0.32, 0.96, s * 0.06], [0.24, 1.0, s * 0.08], [0.18, 0.96, s * 0.09]], 0.013, false, 6)),
  ears: [-1, 1].map((s) => rbox(0.1, 0.012, 0.045, 0.005).rotateY(s * 0.5).rotateX(s * 0.6).translate(0.34, 0.82, s * 0.1)),
  beard: tube([[0.48, 0.75, 0], [0.47, 0.7, 0], [0.46, 0.67, 0]], 0.01, false, 5),
  collar: tube(ring(0.085, 0, 24).map(([x, , z]) => [0.26 + z * 0.3, 0.68 + x * 0.9, z] as P3), 0.012, true, 6),
  bell: lathe([[0, 0], [0.022, 0], [0.024, 0.01], [0.016, 0.035], [0, 0.04]], 14).rotateX(Math.PI).translate(0.31, 0.6, 0),
  eyes: [-1, 1].map((s) => lathe([[0, 0], [0.012, 0.002], [0, 0.006]], 8).rotateX(s * Math.PI / 2).translate(0.43, 0.83, s * 0.062)),
});
const GOAT_MAT: Record<string, MadeMat> = { body: { color: "#efe7d8", rough: 0.9, sheen: "#ffffff" }, horns: { color: "#8a7a5e", rough: 0.6 }, ears: { color: "#e2d6c2", rough: 0.9 }, beard: { color: "#d8ccb6", rough: 1 },
  collar: { color: "#d8342a", rough: 0.5 }, bell: { color: "#e0b83a", metal: 0.9, rough: 0.25 }, eyes: { color: "#1b1b1f", rough: 0.2 } };
const LEG_PARTS = (): MadeParts => ({ leg: tube([[0, 0, 0], [0.01, -0.2, 0], [0, -0.42, 0]], 0.022, false, 6), hoof: rbox(0.05, 0.035, 0.045, 0.01).translate(0.005, -0.425, 0) });
const LEG_MAT: Record<string, MadeMat> = { leg: { color: "#e6dccb", rough: 0.9 }, hoof: { color: "#3a3026", rough: 0.5 } };
const Goat: React.FC<{ t: number }> = ({ t }) => {
  const g = GOAT(t), sw = g.walking ? Math.sin(t * 11) : 0;
  return <group position={g.p} rotation={[0, g.yaw, 0]}>
    <group position={[0, 0.01 * Math.abs(sw), 0]}>
      <Made id="semangka-goat" parts={GOAT_PARTS} mat={GOAT_MAT} stands={false} />
      {[[0.2, 0.08, 1], [0.2, -0.08, -1], [-0.2, 0.08, -1], [-0.2, -0.08, 1]].map(([x, z, ph], i) => <group key={i} position={[x, 0.43, z]} rotation={[0, 0, 0.35 * sw * ph]}><Made id="semangka-goatleg" parts={LEG_PARTS} mat={LEG_MAT} stands={false} /></group>)}
    </group>
  </group>;
};
/** the lead: from the goat's collar to the hand that holds it (or the post's top while it is tied), sagging a little */
const Lead: React.FC<{ t: number }> = ({ t }) => {
  const g = GOAT(t), c = Math.cos(g.yaw), s = Math.sin(g.yaw), neck: P3 = [g.p[0] + 0.27 * c, 0.66, g.p[2] - 0.27 * s];
  const end: P3 = leashOn(t) ? LEASH_HAND(t) : [GOAT_POST[0], 0.62, GOAT_POST[2]];
  const geo = useMemo(() => tube([neck, [(neck[0] + end[0]) / 2, Math.min(neck[1], end[1]) - 0.12, (neck[2] + end[2]) / 2], end], 0.008, false, 5), [neck.join(), end.join()]);
  return <mesh geometry={geo} castShadow><meshStandardMaterial color="#8a6a3a" roughness={0.8} /></mesh>;
};

// ---------- Wiryo's field hut on stilts: four posts, a planked floor half a metre up, a low thatched roof (turned four-sided) and its underside, a ladder ----
const HUT_ROOF: [number, number][] = [[1.9, 0], [1.2, 0.5], [0, 1.05]];
const HUT_PARTS = (): MadeParts => ({
  posts: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => rbox(0.12, 2.0, 0.12, 0.02).translate(a * 0.9, 1.0, b * 0.7)),
  floor: rbox(2.0, 0.08, 1.6, 0.02).translate(0, 0.52, 0),
  roof: lathe(HUT_ROOF, 4).rotateY(Math.PI / 4).scale(1, 1, 0.82).translate(0, 1.95, 0),
  under: lathe(HUT_ROOF.slice().reverse(), 4).rotateY(Math.PI / 4).scale(0.98, 1, 0.8).translate(0, 1.93, 0),
  ladder: [tube([[0.3, 0, 0.95], [0.3, 0.5, 0.82]], 0.02, false, 6), tube([[0.6, 0, 0.95], [0.6, 0.5, 0.82]], 0.02, false, 6), ...[0.15, 0.32].map((y) => tube([[0.3, y, 0.95 - y * 0.26], [0.6, y, 0.95 - y * 0.26]], 0.015, false, 6))],
});
const HUT_MAT: Record<string, MadeMat> = { posts: WOOD("#7a5434"), floor: { color: "#a8784a", ph: "planks", rep: [3, 2] }, roof: { color: "#caa25c", ph: "fabric", rep: [6, 4], rough: 1 }, under: { color: "#9c7a44", ph: "fabric", rep: [5, 4] }, ladder: WOOD("#8a6038") };

// ---------- Feri's scarecrow: a pole, an arm bar, a red shirt (a flat T extruded), a sack head, a caping; plastic streamers that flutter -----------------
const shirtShape = () => { const s = new THREE.Shape(); s.moveTo(-0.5, 0.0); s.lineTo(0.5, 0.0); s.lineTo(0.5, -0.14); s.lineTo(0.18, -0.14); s.lineTo(0.2, -0.62); s.lineTo(-0.2, -0.62); s.lineTo(-0.18, -0.14); s.lineTo(-0.5, -0.14); s.closePath(); return s; };
const SCARE_PARTS = (): MadeParts => ({
  pole: tube([[0, 0, 0], [0, 1.62, 0]], 0.03, false, 8), bar: tube([[-0.55, 1.36, 0], [0.55, 1.36, 0]], 0.022, false, 6),
  shirt: ext(shirtShape(), 0.06, 0.01).translate(0, 1.42, -0.03),
  head: lathe([[0, 0], [0.09, 0.02], [0.12, 0.1], [0.1, 0.19], [0.04, 0.23], [0, 0.23]], 20).translate(0, 1.45, 0),
  hat: lathe([[0, 0], [0.32, 0], [0.31, 0.012], [0.05, 0.15], [0, 0.16]], 32).translate(0, 1.62, 0),
});
const SCARE_MAT: Record<string, MadeMat> = { pole: WOOD("#7a5434"), bar: WOOD("#7a5434"), shirt: { color: "#d8342a", ph: "fabric", rep: [2, 2] }, head: { color: "#e3cf9e", ph: "fabric", rep: [2, 2] }, hat: { color: "#e3c27a", ph: "fabric", rep: [3, 3], rough: 1 } };
const STREAMER_PARTS = (): MadeParts => ({ strip: rbox(0.03, 0.5, 0.004, 0.001).translate(0, -0.25, 0) });

// ---------- the road and its traffic: a hand tractor pulling a trailer, a three-wheeled motor with a box of melons; the stalls on the verge -----------------
const wheels = (xs: number[], zs: number[], r: number) => xs.flatMap((x) => zs.map((z) => tube(ring(r, 0, 24).map(([a, , b]) => [a, b, 0] as P3), r * 0.3, true, 8).translate(x, r, z)));
const TRAKTOR_PARTS = (): MadeParts => ({
  engine: rbox(0.6, 0.42, 0.45, 0.06).translate(0.75, 0.62, 0), tank: lathe([[0, 0], [0.12, 0], [0.12, 0.3], [0, 0.3]], 16).rotateX(Math.PI / 2).translate(0.75, 0.92, -0.15),
  handles: [-1, 1].map((s) => tube([[0.55, 0.7, s * 0.18], [1.3, 1.0, s * 0.32], [1.55, 1.02, s * 0.33]], 0.022, false, 6)),
  wheels: wheels([0.75], [-0.42, 0.42], 0.34), hubs: [-0.42, 0.42].map((z) => lathe([[0, -0.06], [0.1, -0.06], [0.1, 0.06], [0, 0.06]], 14).rotateX(Math.PI / 2).translate(0.75, 0.34, z)),
  trailer: rbox(1.6, 0.36, 1.2, 0.03).translate(-0.55, 0.72, 0), twheels: wheels([-0.55], [-0.66, 0.66], 0.3), hitch: tube([[0.3, 0.6, 0], [0.5, 0.6, 0]], 0.03, false, 6),
  seat: rbox(0.36, 0.08, 0.3, 0.03).translate(0.1, 0.95, 0),
});
const TRAKTOR_MAT: Record<string, MadeMat> = { engine: { color: "#2f7fd8", fin: "paint", clear: 0.8 }, tank: { color: "#e8453c", fin: "paint", clear: 0.8 }, handles: STEEL, wheels: { color: "#22242b", rough: 0.8 },
  hubs: { color: "#ffd447", fin: "paint" }, trailer: { color: "#b0703c", ph: "planks", rep: [3, 1] }, twheels: { color: "#22242b", rough: 0.8 }, hitch: STEEL, seat: { color: "#1f1f24", rough: 0.5 } };
const TOSSA_PARTS = (): MadeParts => ({
  front: rbox(0.9, 0.5, 0.55, 0.08).translate(0.95, 0.55, 0), fork: tube([[1.35, 0.3, 0], [1.25, 0.85, 0], [1.2, 1.05, 0]], 0.025, false, 6), bar: tube([[1.2, 1.08, -0.32], [1.22, 1.05, 0], [1.2, 1.08, 0.32]], 0.018, false, 6),
  seat: rbox(0.5, 0.1, 0.28, 0.04).translate(0.75, 0.86, 0), box: rbox(1.4, 0.45, 1.15, 0.03).translate(-0.4, 0.78, 0), bed: rbox(1.4, 0.06, 1.15, 0.02).translate(-0.4, 0.55, 0),
  wheels: [...wheels([-0.4], [-0.62, 0.62], 0.26), ...wheels([1.38], [0], 0.26)], headlight: lathe([[0, 0], [0.07, 0], [0.075, 0.05], [0, 0.05]], 14).rotateZ(-Math.PI / 2).translate(1.42, 0.88, 0),
  load: [[-0.8, -0.3], [-0.4, -0.3], [0, -0.3], [-0.8, 0.15], [-0.4, 0.15], [0, 0.15], [-0.6, -0.07], [-0.2, -0.07]].map(([x, z], i) => lathe(Array.from({ length: 13 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI; return [0.12 * Math.cos(a), 0.15 * Math.sin(a)] as [number, number]; }), 16).rotateZ(-Math.PI / 2 + 0.3 * i).translate(x, 0.75 + (i > 5 ? 0.18 : 0), z)),
});
const TOSSA_MAT: Record<string, MadeMat> = { front: { color: "#e8453c", fin: "paint", clear: 0.9 }, fork: STEEL, bar: { color: "#2b2d36", rough: 0.4 }, seat: { color: "#1f1f24", rough: 0.5 }, box: { color: "#2f9b4a", fin: "paint", clear: 0.6, inner: "#226b34" },
  bed: { color: "#3a3d44", rough: 0.6 }, wheels: { color: "#22242b", rough: 0.8 }, headlight: { color: "#fff6d8", emissive: "#fff1b8" }, load: { color: "#3d7a2c", rough: 0.35, clear: 0.6 } };
const Traffic: React.FC<{ t: number }> = ({ t }) => <>{MOVERS.map((m) => { const [x, z] = m.at(t), a = m.id === "traktor";
  return <group key={m.id} position={[x, 0, z]} rotation={[0, a ? 0 : Math.PI, 0]}><Made id={`semangka-${m.id}`} parts={a ? TRAKTOR_PARTS : TOSSA_PARTS} mat={a ? TRAKTOR_MAT : TOSSA_MAT} /></group>; })}</>;
// a melon stall: a low planked platform, a heap of melons, a striped tarp on four poles
const LAPAK_PARTS = (): MadeParts => ({
  deck: rbox(1.8, 0.3, 0.9, 0.03).translate(0, 0.15, 0),
  poles: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => tube([[a * 0.95, 0, b * 0.48], [a * 0.95, b < 0 ? 2.0 : 1.75, b * 0.48]], 0.025, false, 6)),
  tarp: rbox(2.1, 0.02, 1.2, 0.005).rotateX(-0.2).translate(0, 1.9, 0),
});
const LAPAK_MAT = (c: string): Record<string, MadeMat> => ({ deck: { color: "#b0703c", ph: "planks", rep: [3, 1] }, poles: STEEL, tarp: { color: c, ph: "fabric", rep: [3, 2] } });
const LAPAK = [{ x: -6.6, c: "#2f6fd8" }, { x: -4.6, c: "#e8453c" }, { x: 4.6, c: "#f6b820" }, { x: 6.6, c: "#2f9b4a" }];

// ---------- the ground: the plots' soil, the path, the yard, the ditch and its plank bridge, the road; the paddies of rice round it all ----------------------
const GROUND_PARTS = (): MadeParts => ({
  plots: [-1, 1].map((s) => rbox(7.6, 0.02, 5.6, 0.01).translate(s * 4.6, 0.0, 0.05)),
  path: rbox(1.6, 0.02, 7.0, 0.01).translate(0, 0.004, -0.6),
  yard: rbox(17.2, 0.02, 1.4, 0.01).translate(0, 0.004, -3.3),
});
const GROUND_MAT: Record<string, MadeMat> = { plots: { color: "#a87a50", rough: 1, nrm: 1.2 }, path: { color: "#cdb08a", rough: 1 }, yard: { color: "#c9ab84", rough: 1 } };
const DITCH_PARTS = (): MadeParts => ({
  water: rbox(40, 0.02, 0.8, 0.01).translate(0, -0.06, 3.4),
  banks: [rbox(40, 0.1, 0.12, 0.02).translate(0, -0.02, 2.95), rbox(40, 0.1, 0.12, 0.02).translate(0, -0.02, 3.85)],
  bridge: [-0.24, -0.08, 0.08, 0.24].map((x) => rbox(0.15, 0.04, 1.1, 0.01).translate(x, 0.03, 3.4)),
});
const DITCH_MAT: Record<string, MadeMat> = { water: { color: "#6fb0c8", rough: 0.05, clear: 1, opacity: 0.85 }, banks: { color: "#c9c2b4", ph: "concrete", rep: [20, 1] }, bridge: WOOD("#a8784a", [1, 2]) };
const ROAD_PARTS = (): MadeParts => ({
  asphalt: rbox(160, 0.02, ROAD[1] - ROAD[0], 0.01).translate(0, 0.002, (ROAD[0] + ROAD[1]) / 2),
  dash: Array.from({ length: 40 }, (_, i) => rbox(1.4, 0.01, 0.1, 0.004).translate(-78 + i * 4, 0.014, (LANE_A + LANE_B) / 2)),
  verges: [rbox(160, 0.03, 0.4, 0.01).translate(0, 0.004, ROAD[1] + 0.2), rbox(160, 0.03, 0.4, 0.01).translate(0, 0.004, ROAD[0] - 0.2)],
});
const ROAD_MAT: Record<string, MadeMat> = { asphalt: { color: "#5d6066", rough: 0.9, ph: "concrete", rep: [80, 2] }, dash: { color: "#fbfbf3", rough: 0.6 }, verges: { color: "#b8b0a0", ph: "concrete", rep: [80, 1] } };
// the paddies: water under rows of rice hills (instanced blades, a clump per hill), the bunds between the paddies
const Instances: React.FC<{ geo: THREE.BufferGeometry; mats: THREE.Matrix4[]; cols: THREE.Color[] }> = ({ geo, mats, cols }) => (
  <instancedMesh args={[geo, undefined, mats.length]} receiveShadow
    ref={(im) => { if (!im) return; mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }}>
    <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.8} />
  </instancedMesh>
);
const PADDIES: { x: [number, number]; z: [number, number] }[] = [{ x: [-24, 24], z: [4.4, 22] }, { x: [-26, -8.8], z: [-9.4, 4.0] }, { x: [8.8, 26], z: [-9.4, 4.0] }];
const RICE_GREENS = ["#7cc23a", "#8fd04a", "#6cb032", "#9ed65a", "#74b83a"].map((c) => new THREE.Color(c));
const useRice = () => useMemo(() => {
  const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  let j = 7;
  for (const p of PADDIES) for (let x = p.x[0] + 0.15; x < p.x[1]; x += 0.42) for (let z = p.z[0] + 0.15; z < p.z[1]; z += 0.36) {
    if (Math.abs(((x + 30) % 8) - 4) < 0.25 || Math.abs(((z + 30) % 7) - 3.5) < 0.22) continue;   // the bunds
    const hx = x + (rnd(j++) - 0.5) * 0.06, hz = z + (rnd(j++) - 0.5) * 0.06, base = RICE_GREENS[Math.floor(rnd(j++) * RICE_GREENS.length)];
    for (let b = 0; b < 5; b++) {
      q.setFromEuler(e.set((rnd(j++) - 0.5) * 0.7, rnd(j++) * 6.283, (rnd(j++) - 0.5) * 0.7)); const h = 0.32 + 0.22 * rnd(j++);
      m.compose(v.set(hx + (rnd(j++) - 0.5) * 0.05, -0.04, hz + (rnd(j++) - 0.5) * 0.05), q, sc.set(0.02, h, h)); mats.push(m.clone()); cols.push(base.clone().multiplyScalar(0.88 + 0.24 * rnd(j++)));
    }
  }
  return { mats, cols };
}, []);
const Rice: React.FC = () => { const { mats, cols } = useRice(); return <Instances geo={BLADE} mats={mats} cols={cols} />; };
const PADDY_PARTS = (): MadeParts => ({ water: PADDIES.map((p) => rbox(p.x[1] - p.x[0], 0.02, p.z[1] - p.z[0], 0.01).translate((p.x[0] + p.x[1]) / 2, -0.05, (p.z[0] + p.z[1]) / 2)) });
// the mountains on the skyline: two hazy turned cones with soft shoulders
const GUNUNG_PARTS = (): MadeParts => ({ cone: lathe([[1, 0], [0.82, 0.12], [0.5, 0.42], [0.2, 0.82], [0.08, 0.95], [0, 0.97]], 48) });

export const World: React.FC<{ t: number }> = ({ t }) => {
  const cut = t >= cutawayAt[0] && t < cutawayAt[1], weigh = weighShown(t), dip = plateDip(t);
  const fm = F_MEL(t), wm = W_MEL(t), onPlate = (m: P3, s: number) => Math.abs(m[1] - (PLATE_Y + 0.15 * s + 0.01)) < 0.004;
  return (
    <>
      <PHGround ph="grass" color="#9cc96a" tile={4} />
      <Made id="semangka-ground" parts={GROUND_PARTS} mat={GROUND_MAT} blob={false} stands={false} />
      <Made id="semangka-paddywater" parts={PADDY_PARTS} mat={{ water: { color: "#7fb7a8", rough: 0.1, clear: 1 } }} blob={false} stands={false} />
      <Rice />
      <Made id="semangka-ditch" parts={DITCH_PARTS} mat={DITCH_MAT} blob={false} stands={false} />
      <Made id="semangka-road" parts={ROAD_PARTS} mat={ROAD_MAT} blob={false} stands={false} />
      {/* the beds, the vines, the fruits */}
      {BED_Z.map((z) => [-1, 1].map((s) => <Made key={`${z}${s}`} id="semangka-bed" parts={BED_PARTS} mat={BED_MAT} pos={[s * (BED_X[0] + BED_X[1]) / 2, 0, z]} blob={false} stands={false} />))}
      <Plants t={t} />
      <Thrown t={t} />
      {/* the swelling fruit: a sparkle on each morning's push */}
      {!cut && [T.membengkak, T.tiap1, T.pagi].map((a, i) => <Twinkle key={i} p={[W_ROOT[0] + 0.1, BED_H + 0.4, KEEP[2]]} t={t} at={a} size={0.5} />)}
      {/* the balai desa */}
      <Made id="semangka-pendopo" parts={PEND_PARTS} mat={PEND_MAT} pos={PEND} />
      <Sway t={t} amp={2.5} period={2.8} axis="x" p={[PEND[0], 2.32, PEND[2] + PEND_HD - 0.12]}>
        <Sign p={[0, -0.32, 0]} w={4.2} h={0.62} bg="#d8342a" lines={[["LOMBA SEMANGKA TERBERAT", 64, "#ffffff"], ["SEKAMPUNG", 40, "#ffd447"]]} />
      </Sway>
      <Sway t={t} amp={1.2} period={3.4} phase={1} p={[-PEND_HW - 0.35, 0, PEND[2] + PEND_HD + 0.1]}><Made id="semangka-toa" parts={TOA_PARTS} mat={TOA_MAT} /></Sway>
      <group position={[SIGN[0], 0, SIGN[2]]}>
        {[-0.45, 0.45].map((x) => <mesh key={x} position={[x, 0.7, 0]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.4, 8]} /><meshStandardMaterial color="#cfd5dd" metalness={0.8} roughness={0.3} /></mesh>)}
        <Sign p={[0, 1.35, 0.02]} w={1.3} h={0.42} bg="#2f6fd8" lines={[["BALAI DESA", 60, "#ffffff"]]} />
      </group>
      <Made id="semangka-bench" parts={BENCH_PARTS} mat={{ seat: { color: "#a8784a", ph: "planks", rep: [3, 1] }, legs: WOOD("#7a5434"), rail: WOOD("#7a5434") }} pos={BENCH} />
      <Made id="semangka-post" parts={() => ({ post: tube([[0, 0, 0], [0, 0.66, 0]], 0.04, false, 8) })} mat={{ post: WOOD("#7a5434") }} pos={GOAT_POST} />
      <Goat t={t} />
      <Lead t={t} />
      {/* the weighing */}
      {weigh && <>
        <Made id="semangka-scale" parts={SCALE_PARTS} mat={SCALE_MAT} pos={SCALE} />
        <Made id="semangka-plate" parts={PLATE_PARTS} mat={{ plate: STEEL }} pos={[SCALE[0], -dip, SCALE[2]]} stands={false} />
        <Display t={t} />
        {t >= T.dipasang && <Glow p={[HEAD[0], HEAD[1], HEAD[2] + 0.08]} r={0.22} color="#c8f0b0" t={t} strength={0.5} />}
        {[W_STOOL, F_STOOL].map((s, i) => <Made key={i} id="semangka-stool" parts={STOOL_PARTS} mat={{ seat: { color: "#b0784a", ph: "wood", rep: [1, 1] }, legs: WOOD("#8a5a36") }} pos={s} />)}
        <Fruit p={[fm[0], fm[1] - (onPlate(fm, F_MEL_S) ? dip : 0), fm[2]]} s={F_MEL_S} yaw={0.2} lifted />
        <Fruit p={[wm[0], wm[1] - (onPlate(wm, 1) ? dip : 0), wm[2]]} s={1} yaw={-0.15} lifted />
      </>}
      {!cut && <>
        <Burst p={[SCALE[0], PLATE_Y + 0.35, SCALE[2] + 0.1]} t={t} at={SLAM} size={1.2} />
        <DustCloud p={[SCALE[0], PLATE_Y + 0.05, SCALE[2] + 0.1]} t={t} at={SLAM} size={0.22} n={8} spread={0.8} color="#f2ead8" shade="#c9b79c" />
      </>}
      {/* the hut, the scarecrow */}
      <Made id="semangka-hut" parts={HUT_PARTS} mat={HUT_MAT} pos={HUT} />
      <Made id="semangka-scarecrow" parts={SCARE_PARTS} mat={SCARE_MAT} pos={SCARECROW} />
      {[-0.5, -0.25, 0.25, 0.5].map((x, i) => <Sway key={i} t={t} amp={14} period={1.3 + 0.2 * i} phase={i * 1.7} p={[SCARECROW[0] + x, 1.35, SCARECROW[2] + 0.03]}><Made id="semangka-streamer" parts={STREAMER_PARTS} mat={{ strip: { color: i % 2 ? "#f2f0e8" : "#d7dbde", metal: 0.4, rough: 0.3 } }} stands={false} /></Sway>)}
      {/* the road, the stalls, the traffic */}
      <Traffic t={t} />
      {LAPAK.map((l, i) => <group key={i} position={[l.x, 0, -9.05]}>
        <Made id="semangka-lapak" parts={LAPAK_PARTS} mat={LAPAK_MAT(l.c)} tint={{ tarp: l.c }} />
        {[[-0.5, 0], [-0.15, 0.1], [0.2, -0.05], [0.55, 0.08], [-0.3, -0.18], [0.35, 0.2], [0.0, 0.0]].map(([x, z], k) => <Fruit key={k} p={[x, 0.3 + (k === 6 ? 0.22 : 0), z]} s={0.62 + 0.1 * rnd(k + i)} yaw={rnd(k * 3 + i) * 3} />)}
      </group>)}
      {/* the village across the road, a second row and a far row, the mountains */}
      <House p={[-18, 0, -16]} size={[7, 3.3, 5]} wall="#ffe0a8" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[-10, 0, -16]} size={[6.5, 3.4, 5]} wall="#d4ecd9" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[-2.5, 0, -16]} size={[7, 3.6, 5]} wall="#f6d0d8" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[5, 0, -16]} size={[6.5, 3.3, 5]} wall="#cfe8f2" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[12.5, 0, -16]} size={[7, 3.5, 5]} wall="#fff1c4" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[20, 0, -16]} size={[6.5, 3.3, 5]} wall="#fde2c4" roof="#e0613a" tile={0.45} windows={3} />
      <House p={[-14, 0, -24]} size={[8, 5.2, 5]} wall="#e4ecf8" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[-4, 0, -24.5]} size={[7, 4.4, 5]} wall="#fde2c4" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[6, 0, -24]} size={[8, 5.6, 5]} wall="#d4ecd9" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[16, 0, -24.5]} size={[7, 4.6, 5]} wall="#f6d0d8" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[-30, 0, -20]} size={[7, 4.0, 5]} wall="#fff1c4" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[30, 0, -20]} size={[7, 4.2, 5]} wall="#cfe8f2" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[-24, 0, -33]} size={[9, 6.5, 6]} wall="#fde2c4" roof="#c94a32" tile={0.45} windows={3} door={false} />
      <House p={[-9, 0, -34]} size={[8, 5.0, 6]} wall="#e4ecf8" roof="#b8452f" tile={0.45} windows={3} door={false} />
      <House p={[4, 0, -33]} size={[9, 7.0, 6]} wall="#fff1c4" roof="#d8553a" tile={0.45} windows={3} door={false} />
      <House p={[19, 0, -34]} size={[8, 5.4, 6]} wall="#d4ecd9" roof="#c94a32" tile={0.45} windows={3} door={false} />
      <House p={[-12, 0, 30]} size={[8, 3.4, 5]} wall="#f6d0d8" roof="#c94a32" rot={Math.PI} tile={0.45} windows={3} />
      <House p={[0, 0, 31]} size={[8, 3.6, 5]} wall="#fff1c4" roof="#d8553a" rot={Math.PI} tile={0.45} windows={3} />
      <House p={[12, 0, 30]} size={[8, 3.4, 5]} wall="#cfe8f2" roof="#b8452f" rot={Math.PI} tile={0.45} windows={3} />
      <Made id="semangka-gunung" parts={GUNUNG_PARTS} mat={{ cone: { color: "#7f9fb8", rough: 1 } }} pos={[-30, 0, -120]} scale={[70, 34, 50]} blob={false} />
      <Made id="semangka-gunung" parts={GUNUNG_PARTS} mat={{ cone: { color: "#8eaac0", rough: 1 } }} pos={[45, 0, -130]} scale={[60, 24, 45]} blob={false} />
      {/* the sunlight on the beds, the dust and the pollen in the air */}
      <LightPool p={[-3.5, BED_H + 0.02, 0.6]} r={2.4} color="#fff1b8" strength={0.14} t={t} stretch={1.8} />
      <LightPool p={[3.5, BED_H + 0.02, 0.6]} r={2.4} color="#fff1b8" strength={0.12} t={t} stretch={1.8} />
      <Dust box={[[-7, 0.2, -4.5], [7, 2.4, 2.6]]} t={t} n={36} color="#fff6d8" />
    </>
  );
};
