// Metres and seconds. Pure functions keep studio scrubbing identical to frame export.
export const FPS = 30;
export const FRAMES = 390;
export const GATE = { half: .88, height: 2.52, depth: .20 };
export const sample = [-.66, .99, 1.73];
export const tool = [.29, .54, -3.65];

// Quintic timing keeps velocity and acceleration continuous, even at the holds.
export function ease(t = 0, a = 0, b = 1) {
  const u = Math.max(0, Math.min(1, (t-a)/(b-a)));
  return u*u*u*(10+u*(-15+6*u));
}

export function track(t = 0) {
  const run = ease(t, .10, 12.58);
  const lead = ease(t, .71, 11.98);
  const rise = ease(t, .42, 5.24);
  const descend = ease(t, 5.52, 12.34);
  const x = -.49 + .91*ease(t,.22,5.73) - .56*ease(t,7.08,12.55);
  const y = 1.25 + .24*rise - 1.10*descend;
  const z = 3.55 - 5.40*run;
  const tx = sample[0] + (tool[0]-sample[0])*ease(t,.42,6.68);
  const ty = sample[1] + .22*rise - .67*descend;
  const tz = sample[2] + (tool[2]-sample[2])*lead;
  return {x,y,z,tx,ty,tz,fov:40};
}
