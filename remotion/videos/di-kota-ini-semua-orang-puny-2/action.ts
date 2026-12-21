import { impactZ, signX } from "./station.ts";
import words from "./words.json";
export function cue(word: string, near: number) {
  const matches = words.filter(
    (w) => w.w.toLowerCase().replace(/[^a-z]/g, "") === word,
  );
  if (!matches.length) throw Error("Missing voice cue " + word);
  return matches.reduce((a, b) =>
    Math.abs(a.a - near) < Math.abs(b.a - near) ? a : b,
  ).a;
}
export const beat = {
  train: cue("kereta", 16),
  raise: cue("ngangkat", 16),
  roof: cue("stasiun", 52),
  wing: cue("sayap", 54),
  hit: cue("nyangkut", 56),
  dash: cue("berlari", 109),
  paper: cue("kertas", 133),
  win: cue("satu", 135),
  land: cue("jatuh", 149),
  fly: cue("terbang", 138),
};
export const smooth = (t: number, a: number, b: number) => {
  const q = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return q * q * (3 - 2 * q);
};
export const runAt = (t: number) =>
  smooth(t, beat.dash - 0.07, beat.dash + 0.74);
export const blowAt = (t: number) => smooth(t, beat.wing - 0.1, beat.hit);
export const heroFlight = (t: number): [number, number, number] => {
  const q = blowAt(t);
  return [
    -0.82 + (signX + 0.82) * q,
    2.23 * q + 15 * q * (1 - q),
    1.45 + (impactZ - 1.45) * q,
  ];
};
export const focusTimes = [
  [beat.raise - 0.15, beat.train + 0.22],
  [beat.wing - 0.22, beat.wing + 0.34],
  [beat.dash - 0.1, beat.dash + 0.64],
  [beat.paper - 0.16, beat.paper + 0.24],
];
