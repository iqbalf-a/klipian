import { seg, PS, blend, type V3 } from "./kit.ts";
import { marketAction, rhythmCamera } from "./marketCamera.ts";
import { contactAt, contactFrames } from "./marketContact.ts";
import { stride } from "./momentum.ts";

export type Cut = "direct" | "post" | "match";
export const pause = 119,
  resume = pause + contactFrames,
  exit = 342,
  crossing = 382,
  frames = 444;
const scale = PS * 0.78;
export function journey(f: number, cut: Cut) {
  const onBridge = f >= crossing;
  const local = Math.min(contactFrames - 1, Math.max(0, f - pause));
  const clock = (f - local) / 30;
  const action = marketAction(clock);
  const grip = contactAt(local);
  const settle = seg(f, 99, pause) - seg(f, resume - 1, resume + 13);
  const hold = seg(f, 90, pause) - seg(f, resume - 1, resume + 8);
  const travel = 15.6 * seg(f, exit, frames - 9);
  const run = seg(f, exit, exit + 8);
  const kidX = action.kidX + (-1.64 - action.kidX) * settle + travel * scale;
  let kidPose = blend(
    blend(
      action.kidPose,
      {
        "L.shoulderPitch": grip.kid[0],
        "L.elbow": grip.kid[1],
        "R.elbow": 12,
        "R.shoulderRoll": 9,
        headYaw: -30,
        headPitch: -12,
      },
      settle,
    ),
    stride(travel, 12, 1.3, 0.52, {
      headYaw: -16 - 22 * seg(f, 418, 440),
      torsoPitch: 8 * (1 - seg(f, 408, 435)),
    }),
    run,
  );
  // Replant at the stall. Solve the feet from the shortened approach and
  // restart the stride counter at the handover, preserving the upper body.
  if (f >= 81 && f < resume + 34) {
    const approach = f < pause;
    const start = approach ? -6.55 * scale : -1.64;
    const end = approach ? -1.64 : 3.05 * scale;
    const count = approach ? 3 : 5;
    const legs = stride(
      (kidX - start) / scale,
      count,
      (end - start) / scale / count,
      approach
        ? 0
        : seg(f, resume, resume + 10) - seg(f, resume + 19, resume + 29),
      kidPose,
    );
    kidPose = blend(legs, kidPose, seg(f, resume + 28, resume + 34));
  }
  if (f >= exit) kidPose = stride(travel, 12, 1.3, 0.52, kidPose);
  // Signal with the free hand. Moving the loaded hand through the warning
  // gesture would flip the wrist when the shoulder crosses vertical.
  const v = action.vendorPose;
  const vendorPose = blend(
    {
      ...v,
      "L.shoulderPitch": v["R.shoulderPitch"] ?? 0,
      "L.elbow": v["R.elbow"] ?? 0,
      "L.shoulderRoll": v["R.shoulderRoll"] ?? 0,
      "R.shoulderRoll": 7,
      "R.shoulderPitch": -10,
      "R.elbow": 48,
    },
    {
      "R.shoulderPitch": grip.vendor[0],
      "R.elbow": grip.vendor[1],
      "L.shoulderRoll": 9,
      "L.elbow": 12,
      headYaw: -26,
      headPitch: 14,
    },
    hold,
  );
  let { eye, target } = rhythmCamera(clock);
  if (f >= 54 && f < 100) {
    eye = [9, 7.2, 21.5];
    target = [0, 1.9, -1.6];
  }
  if (f >= exit) {
    const open = cut === "match" ? seg(f, crossing, crossing + 35) : 1;
    const reveal = onBridge ? open : 0;
    target = [kidX + 0.34 + 0.65 * reveal, 1.42 - 0.55 * reveal, 1.15];
    eye = [
      target[0] + 2.2 + 2.9 * reveal,
      2.15 + 3.7 * reveal,
      7.4 + 2.8 * reveal,
    ];
  }
  return {
    onBridge,
    local,
    clock,
    kidX,
    kidPose,
    vendorPose,
    action,
    eye: eye as V3,
    target: target as V3,
    travel,
    post:
      cut === "post" && Math.abs(f - crossing) <= 9
        ? (crossing - f) * 0.058
        : null,
  };
}
