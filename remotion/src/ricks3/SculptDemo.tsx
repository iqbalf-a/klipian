/* B113 demo (not a video): the sculpted worked example (sculptExample.ts, a hand of bananas on a table and a tied rice sack) beside the B112 steel pot, lit by
   RicksScene's rich look. Two shots: the table top (three-quarter insert) and the sack (low medium). Render: npx remotion still src/ricks3/entry.tsx RicksSculptDemo
   out/ricks3/sculpt-a.png --frame=10 --gl=angle (and --frame=40 for the sack). */
import React from "react";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, dolly, frame } from "./core.ts";
import { makeCast } from "./act.ts";
import { Made, rbox, type MadeParts } from "./made.tsx";
import { POT, POT_MAT } from "./madeExample.tsx";
import { BANANA, BANANA_MAT, RICE_SACK, SACK_MAT } from "./sculptExample.ts";
import { House, PHGround } from "./stage.tsx";

const TABLE = (): MadeParts => ({
  top: rbox(1.1, 0.05, 0.65, 0.012).translate(0, 0.775, 0),
  legs: [[-0.5, -0.27], [0.5, -0.27], [-0.5, 0.27], [0.5, 0.27]].map(([x, z]) => rbox(0.05, 0.75, 0.05, 0.01).translate(x, 0.375, z)),
});
const TOP = { pos: V(-0.15, 0.8, 0.55), h: 0.1 }, SACK_AT = { pos: V(1.0, 0, 0.6), h: 0.7 };
export const SCULPT_DEMO_SECONDS = 2;
const def: SceneDef = {
  seconds: SCULPT_DEMO_SECONDS, cast: makeCast([], {}),
  shots: [
    { from: 0, target: "table top", a: frame(TOP, "insert", "threeq", { w: 0.42 }), b: dolly(frame(TOP, "insert", "threeq", { w: 0.42 }), 0.02) },
    { from: 1, target: "sack", a: frame(SACK_AT, "medium", "low", { w: 1.3 }), b: dolly(frame(SACK_AT, "medium", "low", { w: 1.3 }), 0.02) },
  ],
  parts: [{ part: "sky" }],
  extras: () => (
    <>
      <PHGround ph="concrete" color="#efe3cf" />
      <House p={[0, 0, -4]} size={[6, 3, 3]} />
      <Made id="demo-table" parts={TABLE} mat={{ top: { color: "#c98a4e", ph: "wood", rep: [1, 1] }, legs: { color: "#9a6332", ph: "wood", rep: [1, 1] } }} pos={[0, 0, 0.5]} />
      <Made id="bananas" parts={BANANA} mat={BANANA_MAT} pos={[-0.15, 0.8, 0.55]} rot={[0, 0.5, 0]} />
      <Made id="pot" parts={POT} mat={POT_MAT} pos={[0.3, 0.8, 0.45]} scale={0.4} />
      <Made id="sack" parts={RICE_SACK} mat={SACK_MAT} pos={[1.0, 0, 0.6]} rot={[0, -0.3, 0]} />
      <Made id="sack" parts={RICE_SACK} mat={SACK_MAT} pos={[1.45, 0, 0.35]} rot={[0, 0.4, 0]} tint={{ band: "#2e9e55" }} />
    </>
  ),
};
export const RicksSculptDemo: React.FC = () => <RicksScene def={def} />;
