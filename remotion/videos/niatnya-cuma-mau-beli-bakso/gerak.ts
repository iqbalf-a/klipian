import { HITS, SNAP } from "./jam.ts";
import { mix, seg, smooth } from "../../src/mini/alat.ts";

// Local bottom corner of the 7.5 x 0.1 broken half after its bend relaxes.
export function plankFall(t: number, water: number) {
  const u = seg(t, SNAP, HITS), dt = Math.max(0, t - HITS);
  const a = -.94, x = 3.75, y = .08 - .05;
  const hitX = -.8 + x * Math.cos(a) - y * Math.sin(a);
  const hitY = water - x * Math.sin(a) - y * Math.cos(a);
  const settle = 1 - Math.exp(-4 * dt) * Math.cos(4 * dt);
  return {
    hitX, bend: 1 - smooth(u * 2),
    angle: a * smooth(u) * (1 - settle),
    dx: -.8 * u,
    y: mix(hitY * u * u, water - .08, settle),
    drift: .55 * dt,
  };
}
