import { LEG } from "./r15.ts";
import type { Pose } from "./types.ts";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));
const degrees = 180 / Math.PI;

type Foot = { forward: number; lift: number };
const { thigh, shin, sole, hipY } = LEG;

// Solve in avatar space (+Z forward). Keep the shoe level independently
// of the shin, even during braking and deep landing compression.
export function supportPose(
  upper: Pose,
  height: number,
  L: Foot,
  R: Foot,
): Pose {
  const pose: Pose = { ...upper, rootY: height - hipY };
  for (const [side, foot] of [
    ["L", L],
    ["R", R],
  ] as const) {
    const down = height - sole - foot.lift;
    const length = Math.hypot(down, foot.forward);
    if (length > thigh + shin + 1e-6 || length < Math.abs(thigh - shin))
      throw new RangeError("Unreachable ankle target for " + side);
    const knee = Math.acos(
      Math.max(
        -1,
        Math.min(
          1,
          (length ** 2 - thigh ** 2 - shin ** 2) / (2 * thigh * shin),
        ),
      ),
    );
    const angle =
      Math.atan2(foot.forward, down) +
      Math.atan2(shin * Math.sin(knee), thigh + shin * Math.cos(knee));
    pose[side + ".hipPitch"] = (upper.torsoPitch ?? 0) + angle * degrees;
    pose[side + ".knee"] = knee * degrees;
    pose[side + ".anklePitch"] = (angle - knee) * degrees;
  }
  return pose;
}

// Each integer step puts the pelvis over the supporting ankle. The opposite
// shoe travels between fixed footprints. Shorter stance creates a flight phase.
export function stride(
  distance: number,
  steps: number,
  spacing: number,
  run: number,
  upper: Pose,
  compression = 0,
) {
  if (!Number.isInteger(steps) || steps < 2 || spacing <= 0 || spacing > 1.6)
    throw new RangeError("Invalid stride plan");
  const phase = Math.min(steps, Math.max(0, distance / spacing));
  const drive = smooth(phase) * smooth(steps - phase);
  const speed = clamp(run) * drive;
  const half = 0.53 - 0.18 * speed;
  function foot(offset: number) {
    const last = 2 * Math.floor((phase - offset) / 2) + offset;
    const next = last + 2;
    const start = Math.max(0, last + half),
      end = Math.min(steps, next - half);
    const u = clamp((phase - start) / (end - start));
    const a = Math.max(0, last),
      b = Math.min(steps, next);
    return {
      forward: (a + (b - a) * smooth(u) - phase) * spacing,
      lift: (0.32 + 0.53 * speed) * Math.sin(Math.PI * u) ** 2,
    };
  }
  const L = foot(1),
    R = foot(0);
  const reach = (f: Foot) =>
    sole + f.lift + Math.sqrt((thigh + shin) ** 2 - f.forward ** 2);
  const wave = Math.sin(Math.PI * phase) ** 2;
  const height =
    Math.min(
      reach(L),
      reach(R),
      2.23 - drive * (0.055 + 0.16 * speed) + wave * (0.34 * speed - 0.06),
    ) - compression;
  const arm = Math.sin(Math.PI * phase) * (28 + 29 * speed) * drive;
  return supportPose(
    {
      "L.shoulderPitch": -arm,
      "R.shoulderPitch": arm,
      "L.elbow": 10 + speed * 60,
      "R.elbow": 10 + speed * 60,
      ...upper,
    },
    height,
    L,
    R,
  );
}

// The centre of mass travels on a parabola. Tuck the legs relative to it.
export function jumpPose(
  progress: number,
  apex: number,
  compression: number,
  upper: Pose,
) {
  const u = clamp(progress),
    arc = 4 * u * (1 - u),
    lift = arc * apex;
  const tuck = Math.sin(Math.PI * u) ** 2;
  const pose = supportPose(
    upper,
    2.23 + lift - compression,
    { forward: 0.36 * tuck, lift: lift + 0.64 * tuck },
    { forward: -0.52 * tuck, lift: lift + 0.36 * tuck },
  );
  return { pose, lift };
}
