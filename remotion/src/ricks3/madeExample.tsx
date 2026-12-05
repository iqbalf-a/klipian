/* B112 worked example of a MADE prop (made.tsx): the steel pot and the brick stove of the tahu video, written with three.js geometry only. Write the parts
   comment first (the RicksClips3000 objects always have a rim, a belly, a handle, bolts), then one builder per part, then one material per part.
   Use: <Made id="pot" parts={POT} mat={POT_MAT} pos={[x, 0, z]} />, <Made id="stove" parts={STOVE} mat={STOVE_MAT} blob={false} pos={...} />. */
import * as THREE from "three";
import { archPts, ext, flip, lathe, rbox, rect, tube, type MadeMat, type MadeParts } from "./made.tsx";

// ---- the pot: one turned profile (outer wall, rolled rim, inner wall), a foot band, two loop handles, eight riveted domes ----
export const POT = (): MadeParts => ({
  steel: lathe([[0, 0], [0.365, 0], [0.387, 0.01], [0.395, 0.03], [0.395, 0.53], [0.399, 0.538], [0.405, 0.542], [0.409, 0.549], [0.406, 0.556], [0.399, 0.559],
    [0.392, 0.556], [0.389, 0.55], [0.389, 0.03], [0.383, 0.018], [0, 0.015]]),
  band: lathe([[0.389, -0.004], [0.397, -0.004], [0.397, 0.012], [0.389, 0.012], [0.389, -0.004]]),
  handle: [1, -1].map((s) => tube([[0.392 * s, 0.478, 0], [0.45 * s, 0.484, 0], [0.49 * s, 0.455, 0], [0.494 * s, 0.415, 0], [0.49 * s, 0.375, 0], [0.45 * s, 0.348, 0], [0.392 * s, 0.354, 0]], 0.014)),
  rivet: [1, -1].flatMap((s) => [0.352, 0.37, 0.462, 0.48].map((y) => new THREE.SphereGeometry(0.011, 14, 10).scale(0.55, 1, 1).translate(0.398 * s, y, 0))),
});
export const POT_MAT: Record<string, MadeMat> = {
  steel: { color: "#e4e9ef", metal: 0.92, fin: "brushed", rep: [3, 3], env: 2.6 }, band: { color: "#a9b2bc", metal: 0.92, fin: "brushed", rep: [4, 4], env: 2.4 },
  handle: { color: "#c3cbd4", metal: 0.92, fin: "brushed", rep: [6, 6], env: 2.4 }, rivet: { color: "#cfd6de", metal: 0.95, fin: "chrome", rep: [8, 8], env: 2.6 },
};

// ---- the stove: a brick body whose front has two arched fire mouths (an outline with notches, extruded), a concrete cap with two round holes for the pots,
//      an iron arch frame round each mouth, a chimney, and soot lining each mouth (an inset arch tunnel turned inside out) and the chimney top ----
const X0 = -1.83, X1 = 1.875, ZF = 0.43, ZB = -0.775, ZC = -0.39, H = 0.5, MOUTHS = [-1.0, 1.0];
const front = () => {
  const s = new THREE.Shape(); s.moveTo(X0, 0);
  for (const cx of MOUTHS) { s.lineTo(cx - 0.2, 0); for (const [x, y] of archPts(cx, 0.2, 0.18, 0.12)) s.lineTo(x, y); s.lineTo(cx + 0.2, 0); }
  s.lineTo(X1, 0); s.lineTo(X1, H); s.lineTo(X0, H); s.closePath(); return s;
};
export const STOVE = (): MadeParts => ({
  brick: [
    ext(front(), ZF - ZC).translate(0, 0, ZC),                  // the front part, tunnelled by the two mouths
    ext(rect(X0, 0, X1, H), ZC - ZB).translate(0, 0, ZB),       // the closed back part
    rbox(0.57, 3.3, 0.57).translate(1.65, H + 1.65, -0.55),     // the chimney
  ],
  cap: (() => {
    const s = rect(-1.84, -0.44, 1.84, 0.44);
    for (const cx of MOUTHS) { const h = new THREE.Path(); h.absarc(cx, 0, 0.41, 0, Math.PI * 2, true); s.holes.push(h); }
    return ext(s, 0.044, 0.003).rotateX(-Math.PI / 2).translate(0, H + 0.003, 0);
  })(),
  iron: MOUTHS.map((cx) => {
    const outer = archPts(cx, 0.24, 0.2, 0.14), inner = archPts(cx, 0.2, 0.18, 0.12).reverse(), s = new THREE.Shape();
    s.moveTo(cx - 0.24, 0); for (const [x, y] of outer) s.lineTo(x, y); s.lineTo(cx + 0.24, 0); s.lineTo(cx + 0.2, 0); for (const [x, y] of inner) s.lineTo(x, y); s.lineTo(cx - 0.2, 0); s.closePath();
    return ext(s, 0.014, 0.002).translate(0, 0, ZF);
  }),
  soot: [
    ...MOUTHS.map((cx) => { const s = new THREE.Shape(); s.moveTo(cx - 0.197, 0.001); for (const [x, y] of archPts(cx, 0.197, 0.18, 0.117)) s.lineTo(x, y); s.lineTo(cx + 0.197, 0.001); s.closePath();
      return flip(ext(s, ZF - ZC - 0.006).translate(0, 0, ZC + 0.003)); }),
    new THREE.BoxGeometry(0.45, 0.004, 0.45).translate(1.65, H + 3.3 + 0.002, -0.55),   // the chimney's sooty mouth
  ],
});
export const STOVE_MAT: Record<string, MadeMat> = {
  brick: { color: "#e8875a", ph: "brick", rep: [0.9, 1.3] }, cap: { color: "#e9e2d6", ph: "concrete", rep: [1, 1] },
  soot: { color: "#1b1414", rough: 0.95 }, iron: { color: "#34363d", metal: 0.7, fin: "paint", rep: [4, 4] },
};
