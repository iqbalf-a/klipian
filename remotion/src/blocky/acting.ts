import type { Pose } from "./types.ts";
import type { Glance } from "./r15.ts";

export type Acting = {
  pose: Pose;
  face: "smile" | "confused" | "shock";
  glance: Glance;
};

function ease(t: number, start: number, end: number) {
  const q = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return q * q * (3 - 2 * q);
}

// R15 hips inherit the torso rotation. Cancel it locally during standing gestures.
export function planted(upper: Pose): Pose {
  const pitch = upper.torsoPitch ?? 0;
  return {
    ...upper,
    "L.hipPitch": pitch,
    "R.hipPitch": pitch,
    "L.knee": 0,
    "R.knee": 0,
    rootY: 0,
  };
}

export type Reaction = {
  notice: number; // seconds on the scene clock
  from: [number, number]; // local yaw and pitch in degrees
  toward: [number, number];
  gesture: "shield" | "warn";
  pace?: number;
};

export function reactStanding(time: number, cue: Reaction): Acting {
  const t = (time - cue.notice) * (cue.pace ?? 1);
  const shield = cue.gesture === "shield";
  const look = ease(t, 0.1, 0.47);
  const recoil = ease(t, 0.28, 0.56) - 0.8 * ease(t, 0.65, 1.07);
  const lead = ease(t, 0.32, 0.64) - 0.38 * ease(t, 0.89, 1.36);
  const support = ease(t, 0.44, 0.78) - 0.72 * ease(t, 0.88, 1.41);
  const pitch = (shield ? -11 : -6) * recoil;
  const [yaw0, pitch0] = cue.from;
  const [yaw1, pitch1] = cue.toward;
  return {
    face:
      t < 0
        ? "smile"
        : t < 0.3 || t > (shield ? 2 : 1.25)
          ? "confused"
          : "shock",
    glance: t >= 0 && t < 0.36 ? (yaw1 < yaw0 ? -1 : yaw1 > yaw0 ? 1 : 0) : 0,
    pose: planted({
      headYaw: yaw0 + (yaw1 - yaw0) * look,
      headPitch: pitch0 + (pitch1 - pitch0) * look - pitch,
      headRoll: (shield ? 7 : -4) * recoil,
      torsoPitch: pitch,
      "R.shoulderPitch": (shield ? 76 : 114) * lead,
      "R.shoulderRoll": 7 + (shield ? 4 : 22) * lead,
      "R.elbow": 8 + (shield ? 79 : 14) * lead,
      "L.shoulderPitch": (shield ? -23 : 35) * support,
      "L.shoulderRoll": 7 + (shield ? 20 : 17) * support,
      "L.elbow": 7 + (shield ? 12 : 42) * support,
    }),
  };
}
