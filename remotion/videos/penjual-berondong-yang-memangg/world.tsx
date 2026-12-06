/* Penjual berondong dan tabung besi: this video's own world. The grass edge of a village football field after school: Bang Juned's puffing machine (a black iron drum
   on two iron A-frames over a clay brazier of glowing coals, a crank on one end, a latched lid and a pressure gauge), the long woven sack on its wire hoop, his glass
   cabinet of puffed-rice bags with a painted sign, a blue basin of raw rice; Mas Tegar's chip stand (a plank table of square chip tins, a bamboo frame of hanging
   chip packets); a big round shade tree, a white goal, a bamboo fence and village houses all round (B100). Every prop is MADE in code (B112, made.tsx) or SCULPTED
   (B113, sdf.ts); nothing is loaded (B105). Every moving thing (the drum, the crank, the lid, the hoop, the sack, the hammer, the geyser of puffed rice) is a pure
   function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, Glow, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, U, cap, ell, paint, sculpt, sph, type Sdf } from "../../src/ricks3/sdf.ts";
import { Burst, DustCloud, Shockwave, Streaks, Trail, Twinkle, flight } from "../../src/ricks3/hyper.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import {
  BASIN, CABINET, CRANK_R, CRANK_X, DRUM, HAMMER, HAMMER_LEN, HOOP, MOUTH, SACK_END, STAND, T, T_NEAR,
  drumAngle, gaugeNeedle, hammerTilt, hammerYaw, hoopU, latchDown, lidOpen, riceShown, sackBlow,
} from "./cast.ts";

type P3 = [number, number, number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sculpted = (s: Record<string, [Sdf, [P3, P3], number]>) => (): MadeParts => Object.fromEntries(Object.entries(s).map(([k, [f, box, res]]) => [k, sculpt(f, box, res)]));
const IRON: MadeMat = { color: "#2b2c33", metal: 0.75, fin: "paint", rep: [4, 4], env: 2.4 };

// ---------- the puffing machine --------------------------------------------------------------------------------------------------------------------------
// the drum: one turned profile (a bomb-shaped iron belly, a neck toward the lid end), two raised hoop bands, the axle stub and the crank (arm and wooden knob);
// built along y and laid along x (rotateZ -90deg puts +y on +x); it turns about x in its group
const toX = (g: THREE.BufferGeometry) => g.rotateZ(-Math.PI / 2);
const DRUM_PARTS = (): MadeParts => ({
  body: toX(lathe([[0, -0.47], [0.07, -0.47], [0.12, -0.45], [0.175, -0.36], [0.2, -0.2], [0.2, 0.02], [0.185, 0.18], [0.15, 0.32], [0.115, 0.4], [0.11, 0.45], [0.0, 0.45]])),
  band: [-0.25, 0.1].map((y) => toX(lathe([[0.199, y - 0.025], [0.212, y - 0.02], [0.212, y + 0.02], [0.199, y + 0.025]], 64))),
  axle: [tube([[-0.47, 0, 0], [CRANK_X + 0.02, 0, 0]], 0.022), tube([[CRANK_X, 0, 0], [CRANK_X, CRANK_R, 0]], 0.016)],
  knob: toX(lathe([[0, 0], [0.022, 0.0], [0.026, 0.04], [0.022, 0.1], [0, 0.1]], 32)).translate(CRANK_X - 0.11, CRANK_R, 0),
});
const DRUM_MAT: Record<string, MadeMat> = {
  body: { color: "#26272d", metal: 0.6, fin: "paint", rep: [3, 3], env: 2.2, rough: 0.8 }, band: { color: "#3c3d45", metal: 0.8, fin: "brushed", rep: [6, 6], env: 2.6 },
  axle: { color: "#9aa1aa", metal: 0.9, fin: "brushed", rep: [8, 8], env: 2.6 }, knob: { color: "#b5773e", ph: "wood", rep: [4, 4] },
};
// the stand: two iron A-frames (each two splayed legs and a fork at the top holding the axle) tied by a ground bar, a pressure gauge on the crank-side fork
const FRAME_PARTS = (): MadeParts => ({
  frame: [
    ...[-0.52, 0.4].flatMap((x) => [tube([[x, 0, -0.32], [x, DRUM.y - 0.03, 0]], 0.02), tube([[x, 0, 0.32], [x, DRUM.y - 0.03, 0]], 0.02), tube([[x, 0.06, -0.3], [x, 0.06, 0.3]], 0.014)]),
    tube([[-0.52, 0.06, -0.3], [0.4, 0.06, -0.3]], 0.014),
  ],
  gauge: lathe([[0, 0], [0.055, 0], [0.06, 0.012], [0.06, 0.03], [0, 0.032]], 40).rotateZ(Math.PI / 2).translate(-0.53, DRUM.y + 0.2, 0.05),
  face: lathe([[0, 0], [0.05, 0], [0.05, 0.002], [0, 0.002]], 40).rotateZ(Math.PI / 2).translate(-0.565, DRUM.y + 0.2, 0.05),
  stem: tube([[-0.53, DRUM.y + 0.02, 0.05], [-0.53, DRUM.y + 0.16, 0.05]], 0.008),
});
const NEEDLE_PARTS = (): MadeParts => ({ needle: rbox(0.003, 0.042, 0.006, 0.0012).translate(0, 0.014, 0), hub: rbox(0.004, 0.01, 0.01, 0.002) });   // the gauge needle and its hub, turned about x on the dial
const NEEDLE_MAT: Record<string, MadeMat> = { needle: { color: "#d8231c", rough: 0.4 }, hub: { color: "#2a2a2e", metal: 0.8, fin: "brushed" } };
const FRAME_MAT: Record<string, MadeMat> = { frame: IRON, gauge: { color: "#c9ced6", metal: 0.95, fin: "chrome", rep: [6, 6], env: 2.8 }, face: { color: "#fbf7ea", rough: 0.4 }, stem: { color: "#b8bec6", metal: 0.9, fin: "brushed" } };
// the lid: a domed iron cap with a rim and a hinge lug on top; the latch bar is its own part (it drops on "dikunci", the hammer knocks the lid open)
const LID_PARTS = (): MadeParts => ({
  cap: toX(lathe([[0, 0.05], [0.07, 0.048], [0.115, 0.03], [0.13, 0.0], [0.13, -0.02], [0.0, -0.02]], 48)),
  lug: rbox(0.04, 0.05, 0.08, 0.008).translate(0.0, 0.0, 0),
});
const LATCH_PARTS = (): MadeParts => ({ latch: rbox(0.03, 0.3, 0.05, 0.008) });   // the latch bar alone, pinned at its top (it drops on "dikunci")
const LID_MAT: Record<string, MadeMat> = { cap: { color: "#303139", metal: 0.65, fin: "paint", rep: [4, 4], env: 2.2 }, latch: { color: "#55575f", metal: 0.85, fin: "brushed", env: 2.4 }, lug: IRON };
// the clay brazier: a turned terracotta pot with a flared rim on three short feet; the coals inside are sculpted lumps melted together, their glowing cracks painted
const COALS: Sdf = U(...Array.from({ length: 11 }, (_, i) => ell([0.15 * Math.cos(i * 2.4) * Math.sqrt(rnd(i + 5)), 0.37 + 0.03 * rnd(i), 0.15 * Math.sin(i * 2.4) * Math.sqrt(rnd(i + 5))], [0.06, 0.035, 0.05])));
const COALS_BOX: [P3, P3] = [[-0.25, 0.3, -0.25], [0.25, 0.46, 0.25]];
const BRAZIER_PARTS = (): MadeParts => ({
  clay: lathe([[0, 0.06], [0.17, 0.06], [0.22, 0.1], [0.25, 0.25], [0.27, 0.38], [0.3, 0.41], [0.3, 0.43], [0.27, 0.43], [0.24, 0.38], [0.21, 0.36], [0, 0.36]], 64),
  feet: [0, 2.1, 4.2].map((a) => rbox(0.08, 0.07, 0.08, 0.015).translate(0.16 * Math.cos(a), 0.035, 0.16 * Math.sin(a))),
  coal: sculpt(COALS, COALS_BOX, 70),
  ember: sculpt(paint(COALS, U(sph([0.05, 0.4, 0.02], 0.06), sph([-0.08, 0.41, -0.05], 0.05), sph([0.03, 0.4, -0.11], 0.05))), COALS_BOX, 70),
});
const BRAZIER_MAT: Record<string, MadeMat> = {
  clay: { color: "#d2734a", ph: "terracotta", rep: [2, 2], inner: "#3a2418" }, feet: { color: "#b8603b", ph: "brick", rep: [3, 3] },
  coal: { color: "#2a2120", rough: 0.95 }, ember: { color: "#ff7a2a", emissive: "#ff5a12" },
};
// the sack catcher's hoop: a wire ring with a short handle
const HOOP_PARTS = (): MadeParts => ({ wire: [new THREE.TorusGeometry(0.17, 0.012, 10, 48), tube([[0, -0.17, 0], [0, -0.32, 0]], 0.012)] });
// the long woven sack (lying along x, foot at y 0): a long soft pillow melted from eggs, gathered at both ends, with two printed stripes painted on
const SACK_SDF: Sdf = SU(0.12, ell([0, 0.1, 0], [0.98, 0.1, 0.24]), ell([-0.75, 0.1, 0], [0.25, 0.11, 0.2]), ell([0.75, 0.1, 0], [0.25, 0.1, 0.22]));
const SACK_BOX: [P3, P3] = [[-1.1, -0.03, -0.32], [1.1, 0.26, 0.32]];
const SACK_PARTS = sculpted({ cloth: [SACK_SDF, SACK_BOX, 110], stripe: [paint(SACK_SDF, U(...[-0.4, 0.35].map((x) => ell([x, 0.1, 0], [0.05, 1, 1])))), SACK_BOX, 110] });
const SACK_MAT: Record<string, MadeMat> = { cloth: { color: "#f3efe2", ph: "fabric", rep: [6, 6], sheen: "#ffffff" }, stripe: { color: "#2e7bd6", ph: "fabric", rep: [6, 6] } };
// the hammer: a wooden handle (a turned grip) and a square iron head, the grip at the origin and the head 0.42 m along -x
const HAMMER_PARTS = (): MadeParts => ({
  handle: lathe([[0, 0], [0.018, 0], [0.02, 0.1], [0.016, HAMMER_LEN], [0, HAMMER_LEN]], 20).rotateZ(Math.PI / 2),
  head: rbox(0.07, 0.12, 0.07, 0.01).translate(-HAMMER_LEN, 0, 0),
});
const HAMMER_MAT: Record<string, MadeMat> = { handle: { color: "#c98b4c", ph: "wood", rep: [4, 4] }, head: { color: "#3d3f47", metal: 0.85, fin: "brushed", env: 2.6 } };

// ---------- Juned's cabinet, basin and bags ---------------------------------------------------------------------------------------------------------------------
// the cabinet: a wooden frame (four posts, a bottom and a top board), glass panes on three sides and the top, a painted sign board above; inside, bags of puffed rice
const CW = 1.1, CH = 1.0, CD = 0.45;
const CABINET_PARTS = (): MadeParts => ({
  wood: [
    ...[-1, 1].flatMap((sx) => [-1, 1].map((sz) => rbox(0.05, CH, 0.05, 0.01).translate(sx * (CW / 2 - 0.025), CH / 2, sz * (CD / 2 - 0.025)))),
    rbox(CW, 0.05, CD, 0.01).translate(0, 0.42, 0), rbox(CW, 0.04, CD, 0.01).translate(0, CH, 0),
    ...[-1, 1].map((sx) => rbox(0.05, 0.42, 0.05, 0.01).translate(sx * 0.3, 0.21, 0)),
  ],
  glass: [rbox(CW - 0.06, CH - 0.46, 0.008, 0.002).translate(0, 0.72, CD / 2 - 0.02), rbox(0.008, CH - 0.46, CD - 0.06, 0.002).translate(CW / 2 - 0.02, 0.72, 0), rbox(0.008, CH - 0.46, CD - 0.06, 0.002).translate(-CW / 2 + 0.02, 0.72, 0)],
  back: rbox(CW - 0.04, CH - 0.46, 0.02, 0.004).translate(0, 0.72, -CD / 2 + 0.02),
});
const CABINET_MAT: Record<string, MadeMat> = { wood: { color: "#e8a35a", ph: "wood", rep: [3, 3] }, glass: { color: "#dff3ff", opacity: 0.22, rough: 0.05, clear: 1 }, back: { color: "#ffe1a8", ph: "planks", rep: [2, 1] } };
// a clear plastic bag of puffed rice tied at the top: a soft pillow and a twisted neck; the grains are a painted speckle
const BAG_SDF: Sdf = SU(0.03, ell([0, 0.1, 0], [0.09, 0.1, 0.06]), cap([0, 0.17, 0], [0, 0.24, 0], 0.02, 0.01));
const BAG_BOX: [P3, P3] = [[-0.12, -0.03, -0.09], [0.12, 0.27, 0.09]];
const BAG_PARTS = sculpted({ bag: [BAG_SDF, BAG_BOX, 60], grains: [paint(BAG_SDF, U(...Array.from({ length: 9 }, (_, i) => sph([0.08 * Math.cos(i * 2.2), 0.04 + 0.14 * rnd(i + 9), 0.06 * Math.sin(i * 2.2)], 0.025)))), BAG_BOX, 60] });
const BAG_MAT: Record<string, MadeMat> = { bag: { color: "#fff6dc", rough: 0.25, clear: 0.6 }, grains: { color: "#f2c66a", rough: 0.7 } };
// the basin: a turned blue plastic basin with a rolled rim, heaped with raw rice (a low turned mound)
const BASIN_PARTS = (): MadeParts => ({
  basin: lathe([[0, 0], [0.16, 0], [0.19, 0.02], [0.24, 0.2], [0.26, 0.215], [0.255, 0.225], [0.235, 0.21], [0.18, 0.03], [0, 0.03]], 64),
  rice: lathe([[0, 0.25], [0.1, 0.235], [0.2, 0.2], [0.225, 0.18], [0, 0.18]], 48),
});
const BASIN_MAT: Record<string, MadeMat> = { basin: { color: "#2f8fe0", fin: "plastic", clear: 0.5, inner: "#5aaef0" }, rice: { color: "#f7f3e8", ph: "fabric", rep: [12, 12] } };

// ---------- Tegar's chip stand -------------------------------------------------------------------------------------------------------------------------------
// the plank table: a planked top on four legs with a lower board; on it, square chip tins (a box with a round glass lid, a turned glass dome and a ring)
const TABLE_PARTS = (): MadeParts => ({
  top: rbox(1.2, 0.04, 0.5, 0.01).translate(0, 0.72, 0), under: rbox(1.1, 0.03, 0.42, 0.01).translate(0, 0.2, 0),
  legs: [-1, 1].flatMap((sx) => [-1, 1].map((sz) => rbox(0.05, 0.72, 0.05, 0.01).translate(sx * 0.56, 0.36, sz * 0.21))),
});
const TABLE_MAT: Record<string, MadeMat> = { top: { color: "#e9b46c", ph: "planks", rep: [2, 1] }, under: { color: "#d99c58", ph: "planks", rep: [2, 1] }, legs: { color: "#c98b4c", ph: "wood", rep: [2, 2] } };
const TIN_PARTS = (): MadeParts => ({
  tin: rbox(0.26, 0.34, 0.26, 0.02).translate(0, 0.17, 0),
  ring: lathe([[0.075, 0.34], [0.09, 0.34], [0.092, 0.355], [0.075, 0.355]], 40),
  dome: lathe([[0, 0.39], [0.04, 0.385], [0.07, 0.37], [0.078, 0.35], [0, 0.35]], 40),
  chips: sculpt(U(...Array.from({ length: 6 }, (_, i) => ell([0.05 * Math.cos(i), 0.36 + 0.005 * i, 0.05 * Math.sin(i)], [0.035, 0.008, 0.028]))), [[-0.1, 0.33, -0.1], [0.1, 0.39, 0.1]], 40),
});
const TIN_MAT = (c: string): Record<string, MadeMat> => ({
  tin: { color: c, fin: "enamel", clear: 0.8, rep: [3, 3], metal: 0.2 }, ring: { color: "#d0d5dc", metal: 0.9, fin: "chrome", env: 2.6 },
  dome: { color: "#e8f6ff", opacity: 0.3, rough: 0.05, clear: 1 }, chips: { color: "#f6c453", rough: 0.6 },
});
// the bamboo frame: two poles and a cross bar, tied with cord at the joints
const BAMBOO_PARTS = (): MadeParts => ({
  pole: [...[-0.65, 0.65].map((x) => tube([[x, 0, 0], [x, 1.85, 0]], 0.03)), tube([[-0.72, 1.75, 0], [0.72, 1.75, 0]], 0.025)],
  knots: [-0.65, 0.65].flatMap((x) => [0.5, 1.0, 1.4].map((y) => lathe([[0.03, y - 0.008], [0.036, y], [0.03, y + 0.008]], 20).translate(x, 0, 0))),
  tie: [-0.65, 0.65].map((x) => new THREE.TorusGeometry(0.035, 0.008, 6, 20).rotateX(Math.PI / 2).translate(x, 1.75, 0)),
});
const BAMBOO_MAT: Record<string, MadeMat> = { pole: { color: "#e3cf7e", ph: "wood", rep: [1, 6] }, knots: { color: "#c7ac5a", ph: "wood" }, tie: { color: "#8a5a32", fin: "cord", rep: [20, 20] } };
// a hanging chip packet: a flat soft pillow pinched at the top, its printed label painted on
const PACK_SDF: Sdf = SU(0.02, ell([0, -0.13, 0], [0.08, 0.12, 0.03]), cap([0, -0.02, 0], [0, 0, 0], 0.06, 0.01));
const PACK_BOX: [P3, P3] = [[-0.11, -0.28, -0.06], [0.11, 0.03, 0.06]];
const PACK_PARTS = sculpted({ bag: [PACK_SDF, PACK_BOX, 50], label: [paint(PACK_SDF, ell([0, -0.13, 0.04], [0.05, 0.05, 0.05])), PACK_BOX, 50] });

// ---------- the field ---------------------------------------------------------------------------------------------------------------------------------------
// the shade tree: a turned trunk flaring at the roots, two branches, a round crown sculpted from melted balls (one skin), lighter clumps painted on top
const CROWN_SDF: Sdf = SU(0.35, ...[[0, 4.2, 0, 1.7], [1.2, 3.9, 0.3, 1.2], [-1.3, 3.8, -0.2, 1.25], [0.3, 4.0, 1.1, 1.1], [-0.2, 4.1, -1.1, 1.15], [0.2, 5.1, 0, 1.1]].map(([x, y, z, r]) => sph([x, y, z], r)));
const CROWN_BOX: [P3, P3] = [[-2.8, 2.3, -2.5], [2.8, 6.4, 2.5]];
const TREE_PARTS = (): MadeParts => ({
  trunk: [lathe([[0, 0], [0.42, 0], [0.3, 0.15], [0.24, 0.6], [0.22, 2.4], [0.18, 3.4], [0, 3.4]], 24), tube([[0, 2.4, 0], [0.7, 3.2, 0.2], [1.1, 3.6, 0.3]], 0.09), tube([[0, 2.6, 0], [-0.8, 3.3, -0.1]], 0.08)],
  crown: sculpt(CROWN_SDF, CROWN_BOX, 64),
  light: sculpt(paint(CROWN_SDF, U(sph([0.3, 5.6, 0.6], 0.9), sph([1.2, 4.6, 1.0], 0.7), sph([-1.1, 4.5, 0.8], 0.7))), CROWN_BOX, 64),
});
const TREE_MAT: Record<string, MadeMat> = { trunk: { color: "#9a6a44", ph: "wood", rep: [2, 3] }, crown: { color: "#3f9e45", rough: 0.9, sheen: "#bff0a0" }, light: { color: "#6cc35a", rough: 0.9 } };
// the goal: a white tube frame with a slanted back and a ground bar
const GOAL_PARTS = (): MadeParts => ({ frame: [tube([[-1.8, 0, 0], [-1.8, 1.9, 0], [1.8, 1.9, 0], [1.8, 0, 0]], 0.05), tube([[-1.8, 1.9, 0], [-1.8, 0, -1.1], [1.8, 0, -1.1], [1.8, 1.9, 0]], 0.03)] });
// the fence: bamboo posts and two rails
const FENCE_PARTS = (): MadeParts => ({
  post: Array.from({ length: 13 }, (_, i) => tube([[-6 + i, 0, 0], [-6 + i, 0.95, 0]], 0.035)),
  rail: [0.35, 0.8].map((y) => tube([[-6.1, y, 0], [6.1, y, 0]], 0.025)),
});
// a dirt patch round the machine where the grass is worn away
const DIRT_PARTS = (): MadeParts => ({ dirt: lathe([[0, 0.012], [1.7, 0.01], [2.0, 0.004], [2.1, 0.0], [0, 0.0]], 48).scale(1.5, 1, 1) });

/** the raw rice inside the open mouth: small grains heaped in the neck of the drum (seen in the insert on "beras di tabung besi") */
const GRAINS = Array.from({ length: 120 }, (_, i) => { const a = Math.PI * (0.05 + 0.9 * rnd(i + 3)), r = 0.1 * Math.sqrt(rnd(i + 7)); return { p: [MOUTH[0] - 0.015 - 0.05 * rnd(i + 11), DRUM.y - r * Math.sin(a) * 0.9 + 0.01, r * Math.cos(a)] as P3, r: [rnd(i) * 3, rnd(i + 1) * 3, rnd(i + 2) * 3] as P3 }; });
const RiceInMouth: React.FC = () => (
  <group>
    <mesh position={[MOUTH[0] - 0.09, DRUM.y - 0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.1, 0.1, 0.06, 24]} /><meshStandardMaterial color="#d9c9a2" roughness={0.9} /></mesh>
    {GRAINS.map((g, i) => <mesh key={i} position={g.p} rotation={g.r} scale={[0.02, 0.008, 0.008]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color={i % 4 ? "#fbf6e8" : "#eadcb8"} roughness={0.55} /></mesh>)}
  </group>
);

/** the painted sign on the cabinet: BERONDONG, red on yellow */
const SignBoard: React.FC = () => {
  const tex = useMemo(() => painted(1024, 256, (c) => { c.fillStyle = "#ffd447"; c.fillRect(0, 0, 1024, 256); c.strokeStyle = "#c8261e"; c.lineWidth = 16; c.strokeRect(16, 16, 992, 224); c.fillStyle = "#c8261e"; c.font = "900 150px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BERONDONG", 512, 136); }), []);
  return <mesh position={[CABINET.x, 1.2, CABINET.z + 0.05]}><planeGeometry args={[1.1, 0.28]} /><meshStandardMaterial map={tex} roughness={0.7} /></mesh>;
};

/** the neck of the sack: a cloth cylinder from the hoop to the sack's mouth on the grass */
const Neck: React.FC<{ a: Pt; b: Pt; r: number }> = ({ a, b, r }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return <mesh position={A.clone().add(B).multiplyScalar(0.5).toArray()} quaternion={q}><cylinderGeometry args={[r * 0.8, r, len, 20, 1, true]} /><meshStandardMaterial color="#efe9da" roughness={0.9} side={THREE.DoubleSide} /></mesh>;
};

// ---------- the bang: the geyser of puffed rice out of the sack's far end into the sky, raining back down ---------------------------------------------------------
const G = 9.8, KERNELS = Array.from({ length: 160 }, (_, i) => ({ v: 7 + 7 * rnd(i + 1), sx: (rnd(i + 2) - 0.3) * 2.4, sz: (rnd(i + 3) - 0.5) * 2.2, d: 0.25 * rnd(i + 4), s: 0.045 + 0.035 * rnd(i + 5) }));
const ORIGIN: Pt = [SACK_END[0] + 0.1, 0.2, 0];
const Geyser: React.FC<{ t: number }> = ({ t }) => (
  <group>
    {KERNELS.map((k, i) => {
      const u = t - T.dor - 0.05 - k.d; if (u < 0) return null;
      const y = ORIGIN[1] + k.v * u - 0.5 * G * u * u; if (y < 0.02 && u > 0.5) return null;   // gone once it lands
      return <mesh key={i} position={[ORIGIN[0] + k.sx * u, Math.max(0.02, y), ORIGIN[2] + k.sz * u]} rotation={[u * 7 + i, u * 5, 0]} scale={k.s}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color={i % 3 ? "#fff3d2" : "#f4cf7a"} roughness={0.7} /></mesh>;
    })}
  </group>
);
const JET = flight(ORIGIN, 11, T.dor, 1.1);

export const World: React.FC<{ t: number }> = ({ t }) => {
  const a = drumAngle(t), lid = lidOpen(t), hu = hoopU(t), hp = HOOP(t), blow = sackBlow(t), hm = HAMMER(t), cut = t >= T.dalam - 0.2 && t < T.mas2;
  const hot = clamp((t - 1) / 8);   // the drum warms up: more steam, a brighter fire
  const tins = ["#d6303a", "#2f7fd8", "#ffd447", "#2fae6a"];
  const packs = ["#ff6b4a", "#ffd447", "#7c5cd8", "#2fae6a", "#ff9a2e", "#3cc4b0"];
  return (
    <>
      <PHGround ph="grass" color="#9ad86a" tile={3} />
      <Made id="berondong-dirt" parts={DIRT_PARTS} mat={{ dirt: { color: "#d9b07a", ph: "concrete", rep: [2, 2] } }} stands={false} pos={[0.4, 0, 0.2]} />
      {/* the machine */}
      <Made id="berondong-brazier" parts={BRAZIER_PARTS} mat={BRAZIER_MAT} pos={[0, 0, 0]} />
      <Glow p={[0, 0.5, 0]} r={0.45} color="#ffb060" t={t} flicker strength={0.6 + 0.3 * hot} on={["fire-crackle", "door-slam"]} />
      <LightPool p={[0, 0.012, 0]} r={1.1} color="#ffa64a" t={t} flicker strength={0.45} on={["fire-crackle"]} />
      <Made id="berondong-frame" parts={FRAME_PARTS} mat={FRAME_MAT} pos={[0, 0, 0]} />
      <Made id="berondong-needle" parts={NEEDLE_PARTS} mat={NEEDLE_MAT} stands={false} blob={false} pos={[-0.57, DRUM.y + 0.2, 0.05]} rot={[-2.3 + 4.6 * gaugeNeedle(t), 0, 0]} />
      <group position={[DRUM.x, DRUM.y, 0]} rotation={[a, 0, 0]}><Made id="berondong-drum" parts={DRUM_PARTS} mat={DRUM_MAT} stands={false} /></group>
      <group position={[MOUTH[0], DRUM.y + 0.13, 0]} rotation={[0, 0, 2.1 * lid]}><group position={[0, -0.13, 0]}><Made id="berondong-lid" parts={LID_PARTS} mat={LID_MAT} stands={false} />
        <group position={[0.05, 0.01, 0]} rotation={[0, 0, (1 - latchDown(t)) * 1.3]}><group position={[0, -0.15, 0]}><Made id="berondong-latch" parts={LATCH_PARTS} mat={LID_MAT} stands={false} /></group></group></group></group>
      {riceShown(t) && <RiceInMouth />}
      {!cut && t < T.dor && <Steam p={[0.1, DRUM.y + 0.2, 0]} t={t} n={4 + Math.round(4 * hot)} h={0.7} w={0.12} />}
      {/* the sack and its hoop */}
      <group position={hp} rotation={[0, Math.PI / 2, 0]}><group rotation={[(1 - hu) * Math.PI / 2, 0, 0]}><Made id="berondong-hoop" parts={HOOP_PARTS} mat={{ wire: { color: "#8d949c", metal: 0.9, fin: "brushed" } }} stands={false} /></group></group>
      <Neck a={[hp[0] + 0.02, hp[1] - 0.02, 0]} b={[1.12, 0.1 + 0.08 * blow, 0]} r={0.15 + 0.05 * blow} />
      <Made id="berondong-sack" parts={SACK_PARTS} mat={SACK_MAT} pos={[2.05, 0, 0]} scale={[1 + 0.04 * blow, 1 + 1.1 * blow, 1 + 0.45 * blow]} />
      <group position={hm} rotation={[0, hammerYaw(t), hammerTilt(t)]}><Made id="berondong-hammer" parts={HAMMER_PARTS} mat={HAMMER_MAT} stands={false} /></group>
      {/* the bang (B115): a burst at the lid, a cel steam cloud, a shockwave, the geyser with its trail and ink streaks, a twinkle where it peaks */}
      <Burst p={[MOUTH[0] + 0.1, DRUM.y + 0.1, 0.25]} t={t} at={T.dor} size={1.8} />
      <DustCloud p={[MOUTH[0] + 0.3, 0.3, 0]} t={t} at={T.dor} size={0.45} n={9} spread={1.8} />
      <Shockwave p={[0.6, 0.02, 0]} t={t} at={T.dor} r={3.2} shard="#f4dfa8" />
      <Geyser t={t} />
      <Trail path={JET} t={t} from={T.dor + 0.05} to={T.dor + 1.1} size={0.32} color="#fff6dc" />
      <Streaks path={(u) => { const q = JET(u); return [q[0], q[1] + 1, q[2]]; }} t={t} from={T.dor + 0.05} to={T.dor + 1.0} />
      <Twinkle p={[ORIGIN[0], 11, 0]} t={t} at={T.dor + 1.1} size={1.6} />
      {t >= T.dor && t < T.dor + 2.5 && <Steam p={[MOUTH[0] + 0.15, DRUM.y, 0]} t={t} n={8} h={1.2} w={0.25} />}
      {/* Tegar thrown up (terpental): the dust where he takes off and lands */}
      <DustCloud p={[T_NEAR[0], 0, T_NEAR[1]]} t={t} at={T.terpental} size={0.35} />
      <DustCloud p={[T_NEAR[0], 0, T_NEAR[1]]} t={t} at={T.terpental + 1.1} size={0.4} />
      <Shockwave p={[T_NEAR[0], 0.02, T_NEAR[1]]} t={t} at={T.terpental + 1.1} r={1.6} />
      {/* Juned's cabinet, bags and basin */}
      <Made id="berondong-cabinet" parts={CABINET_PARTS} mat={CABINET_MAT} pos={[CABINET.x, 0, CABINET.z]} />
      {[-0.35, -0.12, 0.12, 0.35].map((x, i) => <Made key={i} id="berondong-bag" parts={BAG_PARTS} mat={BAG_MAT} pos={[CABINET.x + x, 0.445, CABINET.z + 0.02 * (i % 2)]} rot={[0, 0.3 * i, 0]} />)}
      {[-0.22, 0.05, 0.3].map((x, i) => <Made key={`t${i}`} id="berondong-bag" parts={BAG_PARTS} mat={BAG_MAT} pos={[CABINET.x + x, 1.02, CABINET.z]} rot={[0, -0.4 * i, 0]} />)}
      <SignBoard />
      <Made id="berondong-basin" parts={BASIN_PARTS} mat={BASIN_MAT} pos={BASIN} />
      {/* Tegar's chip stand */}
      <Made id="chip-table" parts={TABLE_PARTS} mat={TABLE_MAT} pos={[STAND.x, 0, STAND.z]} />
      {tins.map((c, i) => <Made key={c} id={`chip-tin-${i}`} parts={TIN_PARTS} mat={TIN_MAT(c)} pos={[STAND.x - 0.42 + 0.28 * i, 0.74, STAND.z + 0.04]} />)}
      <Made id="chip-bamboo" parts={BAMBOO_PARTS} mat={BAMBOO_MAT} pos={[STAND.x, 0, -0.85]} />
      {packs.map((c, i) => (
        <Sway key={c} t={t} amp={5} period={2.6 + 0.3 * i} phase={i} p={[STAND.x - 0.55 + 0.22 * i, 1.72, -0.85]}>
          <Made id={`chip-pack-${i}`} parts={PACK_PARTS} mat={{ bag: { color: c, fin: "plastic", clear: 0.7 }, label: { color: "#fff8e6", rough: 0.5 } }} stands={false} />
        </Sway>
      ))}
      {/* the field round them */}
      <Made id="field-tree" parts={TREE_PARTS} mat={TREE_MAT} pos={[-5.6, 0, -2.8]} />
      <Sway t={t} amp={1.2} period={4.5} p={[-5.6, 3.4, -2.8]}><Made id="field-tree-top" parts={() => ({ crown: sculpt(SU(0.3, sph([0, 0.4, 0], 0.7), sph([0.6, 0.2, 0.3], 0.5)), [[-1.0, -0.6, -1.0], [1.4, 1.4, 1.2]], 40) })} mat={{ crown: { color: "#58b04c", rough: 0.9 } }} stands={false} pos={[0.6, 2.6, 0.9]} /></Sway>
      <Made id="field-goal" parts={GOAL_PARTS} mat={{ frame: { color: "#ffffff", fin: "paint", clear: 0.5 } }} pos={[7.5, 0, -6.5]} rot={[0, -0.5, 0]} />
      <Made id="field-fence" parts={FENCE_PARTS} mat={{ post: { color: "#d9c27a", ph: "wood", rep: [1, 4] }, rail: { color: "#cdb56c", ph: "wood", rep: [6, 1] } }} pos={[-1, 0, -4.2]} />
      <House p={[-7, 0, -9]} size={[6, 3.2, 4]} wall="#f7e3b5" roof="#d8553a" windows={3} />
      <House p={[0, 0, -10.5]} size={[7, 3.4, 4]} wall="#cfe8f2" roof="#c94a32" windows={3} />
      <House p={[7.5, 0, -11]} size={[6, 3, 4]} wall="#f3c9d2" roof="#e0613a" />
      <House p={[-12, 0, 1]} size={[5, 3, 4]} wall="#e9f0c8" roof="#b8452f" rot={Math.PI / 2} />
      <House p={[13, 0, -1]} size={[6, 3.2, 4]} wall="#ffe0a8" roof="#d8553a" rot={-Math.PI / 2} />
      <House p={[-3, 0, 16]} size={[7, 3.2, 4]} wall="#d9ecd0" roof="#c94a32" rot={Math.PI} />
      <House p={[6, 0, 16]} size={[6, 3, 4]} wall="#f7e3b5" roof="#e0613a" rot={Math.PI} />
      <Dust box={[[-3, 0.3, -1.5], [3.5, 2.5, 2.5]]} t={t} n={36} />
    </>
  );
};
