// Metres and seconds. Pure functions keep studio scrubbing identical to frame export.
export const FPS = 30;
export const FRAMES = 390;
export const GATE = { half: .57, height: 2.32, depth: .20, porch: 1.40 };
export const sample = [-.66, .99, 1.73];
export const tool = [-.29, .54, -3.65];
export const keeper = {x:.48,z:-4.20};
export const slide = (t=0)=>.74*ease(t,2.36,4.86);

// Quintic timing keeps velocity and acceleration continuous, even at the holds.
export function ease(t = 0, a = 0, b = 1) {
  const u = Math.max(0, Math.min(1, (t-a)/(b-a)));
  return u*u*u*(10+u*(-15+6*u));
}

export function track(t = 0) {
  const run = ease(t, .30, 12.38);
  const lead = ease(t, .16, 12.48);
  const rise = ease(t, .45, 4.38);
  const descend = ease(t, 5.35, 12.25);
  const x = -.49 + .53*ease(t,.18,3.68) - .09*ease(t,4.1,7.9) + .17*ease(t,8.12,12.39);
  const y = 1.25 + .12*rise - .90*descend;
  const z = 3.55 - 4.88*run;
  const tx = sample[0] + .68*ease(t,.43,3.83) + .056*ease(t,7.6,12.35);
  const ty = sample[1] + .13*rise - .47*descend;
  const tz = sample[2] + (tool[2]-sample[2])*lead;
  // Widen before the threshold, lock the lens until the end.
  return {x,y,z,tx,ty,tz,fov:42+20*ease(t,.66,3.66)};
}
