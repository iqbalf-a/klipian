import type { V3 } from "./kit.ts";

// Aim and lens travel independently. Yaw stays unwrapped across ±180°.
export type Mark = [
  time: number,
  x: number,
  y: number,
  z: number,
  radius: number,
  yaw: number,
  pitch: number,
];
export type Take = readonly [Mark, Mark, ...Mark[]];

// Monotone cubic interpolation, as in Level Nol's station sequence.
// Stop at a reversal, preserve velocity through intermediate marks.
type Keys = readonly (readonly number[])[];
function slope(keys: Keys, i: number, c: number) {
  const a = keys[i - 1],
    b = keys[i],
    d = keys[i + 1];
  if (!a || !d) return 0;
  const l = (b[c] - a[c]) / (b[0] - a[0]),
    r = (d[c] - b[c]) / (d[0] - b[0]);
  return l * r > 0 ? (2 * l * r) / (l + r) : 0;
}

function channels(t: number, keys: Keys) {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i],
    b = keys[i + 1],
    dt = b[0] - a[0];
  const u = Math.max(0, Math.min(1, (t - a[0]) / dt));
  return (c: number) => {
    return (
      a[c] +
      (b[c] - a[c]) * u * u * (3 - 2 * u) +
      dt *
        u *
        (1 - u) *
        ((1 - u) * slope(keys, i, c) - u * slope(keys, i + 1, c))
    );
  };
}

type Cue = readonly [sceneTime: number, pathTime: number];
// Repeated path times hold both the eye and its target. Scene time keeps running.
export function cameraClock(cues: readonly [Cue, Cue, ...Cue[]]) {
  for (let i = 1; i < cues.length; i++) {
    if (cues[i][0] <= cues[i - 1][0] || cues[i][1] < cues[i - 1][1])
      throw new RangeError(
        "Camera cues must advance in scene time without reversing the path",
      );
  }
  return (t: number) => channels(t, cues)(1);
}

// Translate eye and target together so a vertical impact never tilts the horizon.
export function impactOffset(
  elapsed: number,
  duration: number,
  amplitude: number,
) {
  if (elapsed <= 0 || elapsed >= duration) return 0;
  const u = elapsed / duration;
  return -amplitude * Math.sin(3 * Math.PI * u) * (1 - u) ** 2;
}

export function cameraAt(t: number, takes: readonly [Take, ...Take[]]) {
  let shot = 0;
  while (shot + 1 < takes.length && t >= takes[shot + 1][0][0]) shot++;
  const channel = channels(t, takes[shot]);
  const target: V3 = [channel(1), channel(2), channel(3)];
  const radius = channel(4),
    yaw = (channel(5) * Math.PI) / 180,
    pitch = (channel(6) * Math.PI) / 180;
  const flat = radius * Math.cos(pitch);
  const eye: V3 = [
    target[0] + flat * Math.sin(yaw),
    target[1] + radius * Math.sin(pitch),
    target[2] + flat * Math.cos(yaw),
  ];
  return { shot, target, eye };
}
