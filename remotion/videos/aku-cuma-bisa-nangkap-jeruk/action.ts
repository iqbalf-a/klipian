import type { Vector3 } from "three";
import { seg } from "../../src/blocky/kit.ts";
import { jumpPose } from "../../src/blocky/momentum.ts";
import { frames } from "../../src/blocky/journey.ts";
export const marketStart = 150,
  bridgeStart = marketStart + frames,
  impact = 120;
export function catchAt(f: number) {
  const raise = seg(f, 72, 109),
    slam = seg(f, impact, 126) - seg(f, 126, 141),
    strain = seg(f, 147, 165);
  const load = 0.58 * slam + 0.16 * strain * (1 + 0.35 * Math.sin(f * 0.26));
  const pose = jumpPose(0, 0, load, {
    headPitch: -32 * seg(f, 0, 24) + 24 * raise + 9 * strain,
    headYaw: 18 * Math.sin(f * 0.07) * strain,
    "L.shoulderPitch": 180 * raise,
    "R.shoulderPitch": 180 * raise,
  }).pose;
  const fall = Math.min(1, Math.max(0, (f - 61) / (impact - 61)));
  return {
    pose,
    load,
    gap: 9 * (1 - fall ** 2),
    radius: 3.38 - 1.55 * seg(f, 338, 371),
    squash: 1 - 0.09 * slam,
  };
}

// Cross-section of the squashed fruit through both symmetric palms.
export function fruitHeight(
  l: Vector3,
  r: Vector3,
  radius: number,
  squash: number,
  gap: number,
) {
  const mid = l.clone().lerp(r, 0.5);
  return (
    mid.y + squash * Math.sqrt(radius ** 2 - l.distanceToSquared(r) / 4) + gap
  );
}
