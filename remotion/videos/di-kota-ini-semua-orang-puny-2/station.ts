// Distances are world units, time is the narration clock in seconds.
const ease = (t: number, a: number, b: number) => {
  const q = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return q * q * (3 - 2 * q);
};

// The bystanders hear the siren at different times. Integrate the launch
// speed, then continue beyond the widest return view before retiring them.
export function evacuee(t: number, id: 5 | 6) {
  const left = id === 5,
    sign = left ? -1 : 1;
  const start = left ? 48.32 : 48.61;
  const dt = Math.max(0, t - start),
    ramp = left ? 0.32 : 0.38;
  const rate = left ? 4.95 : 4.48;
  const moving = Math.min(1, dt / ramp);
  const distance = rate * (dt < ramp ? (dt * dt) / (2 * ramp) : dt - ramp / 2);
  const turn = ease(t, start - 0.25, start + 0.13);
  return {
    x: sign * ((left ? 3.15 : 1.73) + distance),
    z: left ? 1.89 : 0.44,
    yaw: sign * (0.09 + 1.48 * turn),
    glance: 31 * sign * (1 - turn),
    speed: moving * (left ? 1.17 : 1.09),
    phase: (left ? 0 : Math.PI) + (Math.PI * distance) / (left ? 1.42 : 1.32),
    startled: Math.sin(Math.PI * ease(t, start - 0.32, start + 0.19)),
    inScene: distance < 16,
  };
}

export const roofHeight = 7.1;
export const busScale = 1.37;
export const doorCenter = -0.74;
export const frontAxle = -2.19;
export const wheelRadius = 0.41;
export const signX = -4.37;
const doorX = 0.32;
export const busZ = -0.89;
export const timetableZ = -1.87;
export const impactZ = timetableZ + 1.16;

export function minibus(t: number) {
  const open = ease(t, 57.89, 58.18) * (1 - ease(t, 59.09, 59.42));
  const x =
    doorX -
    doorCenter * busScale +
    14 * (1 - ease(t, 56.68, 57.87)) +
    15 * ease(t, 59.51, 62.8);
  return { x, door: doorCenter + 2.04 * open, open };
}

export function disembark(t: number) {
  const forward = ease(t, 58.18, 58.92),
    away = ease(t, 58.92, 59.76);
  const turn = ease(t, 59.83, 60.6);
  return {
    x: doorX - 1.47 * away,
    y: 0.49 * busScale * (1 - ease(t, 58.71, 58.98)),
    z: busZ + 0.12 + 3.06 * forward + 0.23 * away - 0.78 * ease(t, 59.94, 60.6),
    turn,
    forward,
    away,
  };
}

// Clear the parapet horizontally before losing height. Keep the tail
// tucked until the king has cleared the eaves.
export function landing(t: number) {
  const launch = ease(t, 85.81, 86.55),
    down = ease(t, 86.46, 87.16);
  const step = ease(t, 90.33, 94.55);
  return {
    x: 3.38 - 1.93 * ease(t, 85.81, 86.25) + 0.73 * step,
    y: roofHeight * (1 - down) + (launch === 1 ? 0 : 1.03 * Math.sin(Math.PI * launch)),
    z: -6.3 + 6.74 * launch,
    scale: 1.34 - 0.34 * launch,
    launch,
    down,
    step,
  };
}
