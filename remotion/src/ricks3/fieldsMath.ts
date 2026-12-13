/* B158: the layout of a paddy (fields.tsx), kept apart from the React parts so tests/fields.test.ts can run it in node */
export type Area = { x: [number, number]; z: [number, number] };

/** the bund lines of an area cut into plots: x positions of the lines along z and z positions of the lines along x, the edges included */
export const bunds = (a: Area, plot: [number, number]) => {
  const n = (lo: number, hi: number, s: number) => { const k = Math.max(1, Math.round((hi - lo) / s)); return Array.from({ length: k + 1 }, (_, i) => lo + ((hi - lo) * i) / k); };
  return { xs: n(a.x[0], a.x[1], plot[0]), zs: n(a.z[0], a.z[1], plot[1]) };
};

/** where the rice hills stand: rows 0.3 m apart along x, a hill every 0.25 m, none on a bund nor inside a `clear` circle [x, z, r] (a low camera's lens) */
export function riceHills(a: Area, plot: [number, number] = [7, 6], clear: [number, number, number][] = []): [number, number][] {
  const { xs, zs } = bunds(a, plot), out: [number, number][] = [];
  const near = (v: number, lines: number[]) => lines.some((l) => Math.abs(v - l) < 0.32);
  for (let z = a.z[0] + 0.3; z < a.z[1] - 0.2; z += 0.3) for (let x = a.x[0] + 0.3; x < a.x[1] - 0.2; x += 0.25) if (!near(x, xs) && !near(z, zs) && !clear.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r)) out.push([x, z]);
  return out;
}
