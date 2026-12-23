import { cameraAt, cameraClock, impactOffset, type Take } from "./camera.ts";
import { blend, seg, PS } from "./kit.ts";
import { reactStanding } from "./acting.ts";
import { marketMove, stop, leap, landing } from "./marketMove.ts";

export const startRun = 2.4;
export const lengthInFrames = 234;
export const fov = 46;

// Follow the child's look up to the loose board. Widen to show the escape
// route and counter, then descend to the crate before the jump.
const continuous: Take = [
  [0, -2.96, 1.74, 1.15, 3.1, 53, 5],
  [0.75, -2.9, 1.95, 1.15, 3.46, 46, 4],
  [1.62, -1.12, 4.61, 1.5, 4.4, 21, -18],
  [1.95, -1.33, 4.62, 1.5, 4.85, 16, -15],
  [2.95, -2.03, 2.46, 1.15, 7.9, 4, 3],
  [3.65, -1.27, 1.76, 1.15, 8.4, -20, 12],
  [4.4, 0.25, 1.46, 1.15, 8.7, -24, 15],
  [5.15, 1.54, 1.36, 1.15, 6.45, -9, 7],
  [5.9, 1.89, 1.21, 1.15, 5.72, 13, -5],
  [6.5, 2.4, 1.66, 1.15, 5.86, 25, -10],
  [6.97, 2.99, 1.28, 1.15, 5.35, 37, -4],
  [7.8, 3.08, 1.86, 1.15, 3.12, 55, 4],
];

// From behind the child, then low on the same side of the line of action.
// Cut back to the route and match the crouch across the takeoff cut.
const edited: [Take, ...Take[]] = [
  [
    [0, -1.52, 2.08, 0.35, 4.8, -45, 7],
    [1, -1.46, 2.44, 0.38, 4.6, -46, 6],
  ],
  [
    [1, -2.13, 3.03, 1.31, 7.55, 15, -19],
    [2.4, -2.14, 2.96, 1.3, 7.3, 27, -18],
  ],
  [
    [2.4, -2.34, 1.46, 1.15, 6.7, 36, 4],
    [3.55, -1.34, 1.42, 1.15, 7.46, 20, 7],
    [4.57, 0.69, 1.23, 1.15, 8.55, 6, 10],
    [5.5, 1.78, 1.29, 1.15, 6.44, 0, 6],
    [6, 1.86, 1.28, 1.15, 6, 0, 4],
  ],
  [
    [6, 1.88, 1.18, 1.15, 5.8, -28, -8],
    [6.5, 2.15, 1.69, 1.15, 6.25, -17, -11],
    [7, 2.86, 1.24, 1.15, 5.76, -7, -5],
  ],
  [
    [7, 3, 1.6, 1.15, 3.98, 52, 3],
    [7.8, 3.07, 1.88, 1.15, 3, 62, 3],
  ],
];
export const marketCamera = (t: number, cuts: boolean) =>
  cameraAt(t, cuts ? edited : [continuous]);

// Only the lens clock changes. The sign, gaze, steps and landing use scene time.
export const rhythmClock = cameraClock([
  [0, 0],
  [0.5, 0.69],
  [0.93, 0.69], // let the child look up before following the gaze
  [1.56, 1.61],
  [2.1, 2.1],
  [2.95, 2.95],
  [4.4, 4.4],
  [5.05, 5.15],
  [5.36, 5.53],
  [5.8, 5.53], // braking and recovery
  [6.25, 6.24],
  [6.5, 6.5],
  [6.83, 6.95],
  [7.1, 6.95], // show both feet on the far side of the crate
  [7.58, 7.72],
  [7.8, 7.72],
]);

export function rhythmCamera(t: number, shake = true) {
  const view = marketCamera(rhythmClock(t), false);
  const dy = shake ? impactOffset(t - (startRun + landing), 0.2, 0.12 * PS) : 0;
  view.eye[1] += dy;
  view.target[1] += dy;
  return view;
}

export function marketAction(t: number) {
  const clock = t - startRun;
  const move = marketMove(clock);
  const child = reactStanding(t, {
    notice: 0.49,
    from: [-28, -4],
    toward: [-15, -57],
    gesture: "shield",
  });
  const seller = reactStanding(t, {
    notice: 1.1,
    from: [-46, 11],
    toward: [-23, -20],
    gesture: "warn",
  });
  const ready = seg(t, 2.05, 2.64);
  const kidX = (move.x - (stop + leap) / 2) * 0.468;
  const follow = seg(t, 2.1, 3.1);
  const gaze = (Math.atan2(kidX - 0.05, 2) * 180) / Math.PI + 11.46;
  return {
    kidX,
    kidPose: blend(child.pose, { ...move.pose, headYaw: -17 }, ready),
    face:
      t < 2.4
        ? child.face
        : clock < 2.36
          ? "confused"
          : clock < 3.15
            ? "shock"
            : clock < 4.7
              ? "grimace"
              : "smile",
    glance: child.glance,
    vendorPose: blend(
      seller.pose,
      { headYaw: gaze, headPitch: 15, "R.shoulderPitch": 35, "R.elbow": 25 },
      follow,
    ),
    vendorFace: t < 2.9 ? seller.face : t < 7 ? "confused" : "smile",
    sign:
      -1.22 * seg(t, 0.35, 1.12) +
      0.83 * seg(t, 1.12, 1.62) -
      0.71 * seg(t, 1.62, 2.16) +
      0.24 * seg(t, 2.16, 2.65) -
      0.11 * seg(t, 2.65, 3.15),
  };
}
