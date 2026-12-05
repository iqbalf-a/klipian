/* B113 worked example of SCULPTED parts (sdf.ts) in MADE props (made.tsx): soft things that a lathe, a tube or an outline cannot make. Write the parts comment
   first, then one SDF per part with its box (2 cells of air round it) and resolution, then a material per part.
   Use: <Made id="bananas" parts={BANANA} mat={BANANA_MAT} pos={[x, 0.8, z]} />, <Made id="sack" parts={RICE_SACK} mat={SACK_MAT} pos={[x, 0, z]} />. */
import { INT, SU, U, cap, ell, paint, path, rbox, sculpt, sph, torus, type Sdf } from "./sdf.ts";
import type { MadeMat, MadeParts } from "./made.tsx";

type P3 = [number, number, number];
type Sculpted = Record<string, [Sdf, [P3, P3], number]>;
const build = (s: Sculpted) => (): MadeParts => Object.fromEntries(Object.entries(s).map(([k, [f, box, res]]) => [k, sculpt(f, box, res)]));

// ---- a hand of bananas lying on a table: five fingers fanned from one crown, each a bent tube thin at both ends, melted into the crown and a short stalk
//      (one skin, no seam); the dark ends of the fingers and the cut stalk are a painted skin over the same shape ----
const CROWN: P3 = [0, 0.036, -0.06], S = [0, 0.04, 0.09, 0.14, 0.18, 0.205], H = [0.035, 0.025, 0.022, 0.03, 0.05, 0.075], R = [0.009, 0.017, 0.02, 0.019, 0.013, 0.006];
const fingerPts = (i: number): P3[] => {
  const a = (i - 2) * 0.3, x0 = (i - 2) * 0.017, lift = 0.004 * (2 - Math.abs(i - 2));
  return S.map((s, j) => [x0 + s * Math.sin(a), H[j] + (j ? lift : 0), CROWN[2] + s * Math.cos(a)]);
};
const STALK = cap([0, 0.04, -0.06], [0, 0.056, -0.105], 0.013, 0.009);
const FRUIT = SU(0.016, SU(0.004, ...[0, 1, 2, 3, 4].map((i) => path(fingerPts(i), R))), STALK);
const ENDS = U(...[0, 1, 2, 3, 4].map((i) => sph(fingerPts(i)[5], 0.011)), sph([0, 0.056, -0.105], 0.012));
const BANANA_BOX: [P3, P3] = [[-0.17, -0.02, -0.13], [0.17, 0.11, 0.17]];
export const BANANAS: Sculpted = { fruit: [FRUIT, BANANA_BOX, 120], ends: [paint(FRUIT, ENDS), BANANA_BOX, 120] };
export const BANANA = build(BANANAS);
export const BANANA_MAT: Record<string, MadeMat> = { fruit: { color: "#f3cf3b", rough: 0.55 }, ends: { color: "#4f3520", rough: 0.8 } };

// ---- a tied rice sack standing on the floor: a soft box melted into a fuller belly, flat where it sits, gathered into a neck and a flared tuft; a rope
//      ring round the neck; the printed blue band round the belly is a painted skin ----
const BODY = INT(SU(0.05, rbox([0, 0.24, 0], [0.2, 0.22, 0.13], 0.1), ell([0, 0.2, 0], [0.21, 0.2, 0.15])), (_x, y) => -y, 0.02);
const CLOTH = SU(0.02, SU(0.06, BODY, cap([0, 0.44, 0], [0, 0.52, 0], 0.07, 0.035)), ell([0, 0.57, 0], [0.07, 0.05, 0.05]));
const SACK_BOX: [P3, P3] = [[-0.26, -0.03, -0.21], [0.26, 0.66, 0.21]];
export const SACK: Sculpted = {
  cloth: [CLOTH, SACK_BOX, 100],
  band: [paint(CLOTH, rbox([0, 0.2, 0], [1, 0.03, 1])), SACK_BOX, 100],
  tie: [torus([0, 0.515, 0], 0.038, 0.008), [[-0.06, 0.49, -0.06], [0.06, 0.54, 0.06]], 60],
};
export const RICE_SACK = build(SACK);
export const SACK_MAT: Record<string, MadeMat> = {
  cloth: { color: "#f1e9d4", ph: "fabric", rep: [3, 3] }, band: { color: "#2f6fd0", ph: "fabric", rep: [3, 3] }, tie: { color: "#c8372d", fin: "cord", rep: [20, 20] },
};
