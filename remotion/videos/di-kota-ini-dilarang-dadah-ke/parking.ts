import { supportPose } from "../../src/blocky/momentum.ts";
import { LEG } from "../../src/blocky/r15.ts";
import { W } from "./cast.ts";

// The driver gets a small cue, then an emphatic one on "pantat".
export function parkingAt(t: number) {
  const pulse = (at: number, span: number) => {
    const u = Math.max(0, Math.min(1, (t - at) / span));
    return Math.sin(Math.PI * u) ** 2;
  };
  const cue = (lag: number) =>
    0.65 * pulse(W[29] - 0.48 + lag, 0.88) +
    pulse(W[32] - 0.5 + lag, 1.02);
  const dip = cue(0),
    brace = cue(0.07),
    reach = cue(-0.08),
    pitch = 10 + 17 * dip,
    back = 0.12 + 0.43 * dip,
    yaw = Math.PI + 0.48,
    scale = 0.6;
  const pose = supportPose(
    {
      torsoPitch: pitch,
      headPitch: 3 - 0.88 * pitch,
      headYaw: -22 - 7 * reach,
      "L.shoulderRoll": 10 + 5 * brace,
      "R.shoulderRoll": 9 + 4 * reach,
      "L.shoulderPitch": -7 + 13 * brace,
      "R.shoulderPitch": 3 + 18 * reach,
      "L.elbow": 54 + 31 * brace,
      "R.elbow": 47 + 27 * reach,
    },
    LEG.hipY - 0.092 - 0.29 * dip,
    { forward: back + 0.17, lift: 0 },
    { forward: back - 0.17, lift: 0 },
  );
  return {
    x: 0.18 - Math.sin(yaw) * back * scale,
    z: -Math.cos(yaw) * back * scale,
    yaw,
    scale,
    pose,
  };
}
