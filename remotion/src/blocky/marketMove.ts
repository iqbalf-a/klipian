import { jumpPose, stride } from "./momentum.ts";
import { seg, walk } from "./kit.ts";
import type { Pose } from "./types.ts";

export const stop = 9.6,
  leap = 3.5;
export const crate = { offset: 0.06, width: 0.56, height: 0.38 };
const takeoff = 3.8;
export const landing = 4.4;

// Integral of a linear speed ramp, in unscaled rig units.
function travel(t: number) {
  const q = Math.max(0, t - 0.3);
  // 0.6s into a walk, 0.4s walking, 0.6s into a run, 0.5s running, 0.6s braking.
  const top = (stop - 3) / 1.1;
  if (q < 0.6) return 2.5 * q * q;
  if (q < 1) return 0.9 + 3 * (q - 0.6);
  if (q < 1.6) return 2.1 + 3 * (q - 1) + ((top - 3) * (q - 1) ** 2) / 1.2;
  if (q < 2.1) return 3 + 0.3 * top + top * (q - 1.6);
  return stop - (top * Math.max(0, 2.7 - q) ** 2) / 1.2;
}

export function marketMove(
  t: number,
  baseline = false,
): { x: number; pose: Pose } {
  const s = (a: number, b: number) => seg(t, a, b);
  const distance = travel(t);
  const u = Math.min(1, Math.max(0, (t - takeoff) / (landing - takeoff)));
  const x = distance + leap * u;
  const run = s(1.3, 1.9) - s(2.4, 2.96);
  const brake = s(2.34, 2.69) - s(2.76, 3.12);
  const recover = s(2.85, 3.04) - s(3.04, 3.34);
  const prepare = s(3.34, 3.64) - s(3.64, takeoff);
  const land = s(landing, 4.54) - s(4.54, 4.95);
  const arms = s(3.59, 3.92) - s(4.08, 4.56);
  const airborne = jumpPose(u, 1.85, 0.48 * prepare + 0.54 * land, {
    torsoPitch: 24 * prepare + 8 * arms + 28 * land,
    headPitch: -14 * prepare - 12 * arms - 18 * land,
    "L.shoulderPitch": -45 * prepare + 132 * arms + 40 * land,
    "R.shoulderPitch": -50 * prepare + 108 * arms + 54 * land,
    "L.shoulderRoll": 8 + 28 * land,
    "R.shoulderRoll": 8 + 22 * land,
    "L.elbow": 10 + 25 * arms,
    "R.elbow": 10 + 30 * arms,
  });
  if (baseline)
    return {
      x,
      pose:
        t < 3 && t > 0.3
          ? walk((Math.PI * distance) / 1.2)
          : { rootY: airborne.lift },
    };
  const lean =
    5 * (s(0.15, 0.55) - s(2.32, 2.62)) + 13 * run - 19 * brake + 11 * recover;
  const pose =
    t < 3.34
      ? stride(
          distance,
          8,
          1.2,
          run,
          {
            torsoPitch: lean,
            headPitch: -lean * 0.68,
            "L.shoulderRoll": 8 + 26 * brake,
            "R.shoulderRoll": 8 + 20 * brake,
          },
          0.14 * brake + 0.13 * recover,
        )
      : airborne.pose;
  return { x, pose };
}
