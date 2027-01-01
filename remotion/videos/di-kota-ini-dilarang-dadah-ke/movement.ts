import { jumpPose, stride, supportPose } from "../../src/blocky/momentum.ts";
import { W } from "./cast.ts";

const rad = Math.PI / 180;
const foot = { forward: 0, lift: 0 };
const clamp = (v: number) => Math.min(1, Math.max(0, v));
function step(x: number, span: number) {
  const u = clamp(x / span);
  return u * u * (3 - 2 * u);
}

export function picnicAt(t: number, i: number) {
  const time = t - W[38] - 0.05 * i;
  const up = step(time, 0.39);
  const swing = Math.sin(11 * time + 0.6 * i);
  const side = i === 0 ? "R" : "L";
  const pose = supportPose(
    {
      torsoPitch: -6 * up,
      headPitch: 5 * up,
      headRoll: (i === 0 ? -1 : 1) * 5 * up,
      "R.shoulderRoll": 12 + 14 * up,
      "L.shoulderRoll": 12 + 14 * up,
      "R.elbow": 12 + 11 * up,
      "L.elbow": 13 + 15 * up,
    },
    2.21 - 0.062 * up,
    foot,
    foot,
  );
  pose[side + ".hipPitch"] = up * (99 + 8 * swing);
  pose[side + ".knee"] = up * (44 - 18 * swing) + 28 * Math.sin(Math.PI * up);
  pose[side + ".anklePitch"] = -up * (9 + 6 * swing);
  return pose;
}

// Feet stay in front of the seat lip. The pelvis travels back to the cushion.
export function seatAt(t: number) {
  const time = t - W[166];
  const sit = step(time, 0.42);
  const lean = Math.sin(Math.PI * sit);
  const hands = step(time + 0.21, 0.32);
  const back = 0.97 * sit;
  const feet = { forward: back, lift: 0 };
  const pose = supportPose(
    {
      torsoPitch: 23 * lean + 3 * sit,
      headPitch: -15 * lean,
      "R.shoulderPitch": -21 * hands + 18 * lean,
      "L.shoulderPitch": -21 * hands + 18 * lean,
      "R.shoulderRoll": 8 - 21 * hands,
      "L.shoulderRoll": 8 - 21 * hands,
      "L.elbow": 8 + 24 * hands,
      "R.elbow": 8 + 24 * hands,
    },
    2.22 - 0.94 * sit,
    feet,
    feet,
  );
  return { z: 2.11 - 0.588 * back, pose };
}

// Drawer faces the driver. Solve shoulder and elbow for the centre of the
// palm (0.27 above the end of the hand), with the elbow below the grip.
export function drawerAt(t: number) {
  const pull = step(t - W[170], 0.77);
  const grab = step(t - W[170] + 0.49, 0.45);
  const release = step(t - W[170] - 0.91, 0.46);
  const reach = grab - pull;
  const pitch = 8 + 26 * reach;
  const hip = 1.77 + 0.22 * (1 - grab) + 0.15 * release;
  const forward = 0.32 * reach - 0.18 * pull;
  const z = -0.99 + 0.6 * forward;
  const slideZ = 0.72 - 0.99 * pull;
  const targetZ = slideZ - 0.26 - 0.68 * (1 - grab) - 0.06 * release;
  const targetY = 2.74 + 0.36 * (1 - grab) + 0.49 * release;
  const down = hip + 1.62 * Math.cos(rad * pitch) - (targetY - 1.62) / 0.6;
  const out = (targetZ - z) / 0.6 - 1.62 * Math.sin(rad * pitch);
  const a = 0.85,
    b = 0.93;
  const cosine = (out * out + down * down - a * a - b * b) / (2 * a * b);
  if (Math.abs(cosine) > 1) throw new RangeError("Drawer out of reach");
  const elbow = Math.acos(cosine);
  const shoulder =
    Math.atan2(out, down) - Math.atan2(b * Math.sin(elbow), a + b * cosine);
  const feet = { forward: -forward, lift: 0 };
  const pose = supportPose(
    {
      torsoPitch: pitch,
      headPitch: 23 - pitch * 0.56,
      headYaw: -18,
      "R.shoulderRoll": 0,
      "R.shoulderPitch": pitch + shoulder / rad,
      "R.elbow": elbow / rad,
      "L.shoulderPitch": 14 + pitch,
      "L.elbow": 44,
    },
    hip,
    feet,
    feet,
  );
  return { x: 0.494, z, slideZ, pose };
}

export function carryAt(t: number) {
  const lift = step(t - W[252] + 0.05, 0.88);
  const aim = step(t - W[257], 0.54);
  const pose = supportPose(
    {
      torsoPitch: 24 - 17 * lift,
      headPitch: 3 - 5 * lift,
      headYaw: -11 * aim,
      "R.shoulderPitch": 23 + 19 * lift,
      "L.shoulderPitch": 23 + 19 * lift,
      "R.elbow": 29 + 35 * lift,
      "L.elbow": 29 + 35 * lift,
      "R.shoulderRoll": 0,
      "L.shoulderRoll": 0,
    },
    1.56 + 0.58 * lift,
    foot,
    foot,
  );
  return { pose, tilt: -0.48 + 0.37 * lift + 0.12 * aim };
}

export function retreatAt(t: number) {
  const u = step(t - W[273] + 0.21, 1.26);
  const distance = 2.48 * u;
  const pose = stride((2.48 - distance) / 0.6, 4, 2.48 / 2.4, 0, {
    torsoPitch: 5 * Math.sin(Math.PI * u),
    headPitch: -16 - 20 * u,
    headYaw: 28 - 14 * u,
    "R.shoulderRoll": 15,
    "L.shoulderRoll": 13,
    "L.elbow": 49,
    "R.elbow": 58,
  });
  return { x: 1.76 + distance, pose };
}

export function arriveAt(t: number) {
  const time = t - W[285] + 0.09;
  const fall = clamp(time / 0.29);
  const bend = step(time - 0.29, 0.135) - step(time - 0.425, 0.35);
  const lift = ((1 - fall * fall) * 0.43) / 0.6;
  const feet = { forward: 0, lift };
  return supportPose(
    {
      torsoPitch: 16 * bend,
      headPitch: -7 * bend,
      "R.shoulderRoll": 9 + 36 * bend + 23 * lift,
      "L.shoulderRoll": 10 + 32 * bend + 19 * lift,
      "R.elbow": 8 + 31 * bend,
      "L.elbow": 10 + 33 * bend,
    },
    2.23 + 0.85 * lift - 0.48 * bend,
    feet,
    feet,
  );
}

export function catchAt(t: number) {
  const time = t - W[308];
  const u = clamp(time / 0.61);
  const crouch = step(time + 0.37, 0.23) - step(time + 0.14, 0.14);
  const land = step(time - 0.61, 0.13) - step(time - 0.74, 0.36);
  const reach = Math.sin(Math.PI * u);
  const bend = crouch + land;
  const { pose } = jumpPose(u, 1.49, 0.5 * bend, {
    torsoPitch: 17 * bend + 5 * u,
    headPitch: -12 * bend - 11 * reach,
    "R.shoulderPitch": 16 - 31 * crouch + 66 * reach + 13 * u,
    "L.shoulderPitch": 14 - 24 * crouch + 58 * reach + 12 * u,
    "R.elbow": 20 + 22 * bend - 9 * reach,
    "L.elbow": 16 + 24 * bend + 6 * reach,
  });
  return { x: 3.15 - 0.34 * u, pose };
}
