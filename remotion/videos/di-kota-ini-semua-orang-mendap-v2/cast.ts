import words from "./words.json" with { type: "json" };
export type V = [number, number, number];
export const W = words.map((q) => q.a),
  end = words.at(-1)!.b;
export const sat = (x: number) => Math.max(0, Math.min(1, x)),
  ramp = (t: number, a: number, b: number) => {
    const x = sat((t - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
export const blend = (p: V, q: V, k: number): V => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
export const Y = 0.18;
export const loc = (t: number) =>
  t >= W[285]
    ? "hall"
    : t >= W[250] && t < W[264]
      ? "fleet"
      : t >= W[92] && t < W[100]
        ? "scale"
        : t >= W[174] && t < W[181]
          ? "orbit"
          : t >= W[283]
            ? "escape"
            : t >= W[109] && t < W[132]
              ? "air"
              : "town";
export const stillTime = (t: number) =>
  t - Math.min(Math.max(0, t - W[24]), W[25] - W[24]) - Math.min(Math.max(0, t - W[158]), W[161] - W[158]);
export const PEOPLE = [
  "ember",
  "delay",
  "sneeze",
  "child",
  "mayor",
  "teacher",
  "ruby",
  "frost",
  "atlas",
  ...Array.from({ length: 18 }, (_, i) => "folk" + i),
];
export const pilots = ["ruby", "frost", "atlas"];
export const point = (t: number) =>
  ramp(t, W[147] - 0.15, W[149] + 0.18) * (1 - ramp(t, W[181], W[182])) + ramp(t, W[235], W[237]) * (1 - ramp(t, W[243], W[244]));
export const slide = (t: number) => ramp(t, W[163], W[166] + 0.3) * (1 - ramp(t, W[171], W[172]));
export const stop = W[157],
  open = W[248],
  crack = W[185];
export const gate = (t: number) => ramp(t, W[246] - 0.12, open + 1.1);
export const bow = (t: number) =>
  ramp(t, W[217], W[219] + 0.42) * (1 - ramp(t, W[226], W[229])) + 0.48 * ramp(t, W[276] - 0.1, W[278]);
export const rise = (t: number) => ramp(t, W[188] - 0.7, W[192]);
export const kingAt = (t: number): V => [
  0,
  33 + Math.sin(t * 1.6) * 0.52 - 12 * (1 - rise(t)) + 9 * gate(t),
  -40 - 17 * (1 - rise(t)),
];
export function sunAt(t: number): V {
  const approach = ramp(t, W[74] - 0.6, W[83] + 0.8),
    fall = sat((Math.min(t, stop) - W[83]) / (stop - W[83]));
  return [
    13 * ramp(t, W[167] - 0.1, W[170] + 0.2) - 7 * ramp(t, W[171], W[174]),
    138 - 42 * approach - 29 * fall,
    -135 + 52 * approach + 16 * fall,
  ];
}
export const radius = (t: number) => 12 + 33 * ramp(t, W[73], W[83] + 0.8);
export function placeOf(w: string, t: number) {
  const place = loc(t),
    town = place === "town",
    hall = place === "hall",
    air = place === "air";
  const at = (x: number, y: number, z: number, ry = 0, visible = true) => ({ p: [x, y, z] as V, ry, visible });
  if (w === "hero") {
    if (hall) return at(-1.8, Y, 1, 0.62 + 1.7 * ramp(t, W[294], W[295] + 0.3) - 1.82 * ramp(t, W[300], W[301]));
    if (place === "escape") {
      const u = ramp(t, W[283], W[285]);
      return at(-5 + 10 * u, 8 * u, 0, 1.22);
    }
    return at(0, Y, 1, -0.18 + 0.39 * slide(t), town);
  }
  if (w === "teacher")
    return hall
      ? at(1, Y, -4.5 + 2.5 * ramp(t, W[296], W[299]), -0.48)
      : at(5.7, Y, -4.12, -0.48, town && t >= W[45] && t < W[58]);
  if (w === "mayor") return at(10, Y, -3.6, -0.42, town);
  if (w === "ember") return at(5, Y, 0.2, -0.27, town);
  if (w === "delay") return at(-5, Y, 0, 0.35, town);
  if (w === "sneeze") return at(-4.44, Y, 5.8, 0.24, town);
  if (w === "child") return at(-2.8, Y, -2.2, 0.24, town);
  const j = pilots.indexOf(w);
  if (j >= 0) {
    if (air) return at(0, 0, 0, 0.75, j === (t < W[113] ? 0 : t < W[117] ? 1 : 2));
    const u = sat((t - W[106] - j * 0.065) / 1.22),
      land = ramp(t, W[199] - 0.4, W[201] + 0.1);
    const z = -6 - j * 0.1;
    return at(
      (j - 1) * 3.6,
      Y + (t < W[199] - 0.4 ? u * u * 43 : 13 * (1 - land)),
      z,
      0.26 * (1 - j),
      town && t > W[92] && (t < W[109] || t >= W[199] - 0.4),
    );
  }
  const k = Number(w.slice(4)),
    side = k % 2 ? 1 : -1,
    row = Math.floor(k / 2),
    far = row >= 6;
  if (row === 2 && side > 0) return at(13.04, Y, 7, -0.83, town);
  if (row === 5 && side > 0) return at(16.61, Y, -1.9, -0.7, town);
  if (row === 4 && side > 0) return at(13.71, Y, -2.62, -0.33, town);
  let x = far ? (row - 7) * 3 + side * 8 : side * (8.7 + 2.35 * (row % 3)),
    z = far ? -9.8 : 1 + 3.3 * Math.floor(row / 3);
  const flee = ramp(t, W[90] + 0.09 * row, W[92] + 0.15 * row);
  if (side > 0 && !far) {
    z -= 5 * flee;
    x += flee * 1.3;
  }
  return at(
    x,
    Y,
    z,
    -side * 0.83 + (side > 0 && flee > 0 ? 3.45 * flee : 0),
    town && (!far || t < W[89]) && (side < 0 || flee < 0.98),
  );
}
export const events = [14, 19, 24, 32, 43, 71, 106, 112, 115, 125, 157, 180, 185, 193, 202, 239, 248, 283, 306];
export const hits = events.map((i) => W[i]);
type View = { pos: V; look: V; fov: number };
export type Shot = { from: number; what: string; cam: (t: number) => View };
export const shots: Shot[] = [];
function cut(i: number, what: string, a: V, b: V, fov = 48, c?: V, d?: V, offset = 0) {
  const from = W[i] + offset,
    n = shots.length;
  shots.push({
    from,
    what,
    cam(t) {
      const k = sat((t - from) / ((shots[n + 1]?.from ?? end) - from)),
        u = k * (0.32 + 0.68 * k * (3 - 2 * k));
      return { pos: blend(a, c ?? blend(a, b, 0.075), u), look: blend(b, d ?? b, u), fov };
    },
  });
}
// MOVE: descend through the birthday court, then cross the rim of its fountain.
cut(0, "observatory court", [22, 72, 49], [-5, 6, -3], 56, [10, 48, 34]);
cut(3, "spark over children", [-6, 10, 11], [-2.8, 3, -2.2], 48, [-4, 5, 7], [-2.8, 2.3, -2.2]);
cut(7, "twelfth birthday", [-0.8, 2.1, 7.2], [0, 2.62, 1], 50, [-0.45, 2.35, 6.9]);
cut(11, "gift", [-2.81, 0.65, 2.47], [-2.8, 2.64, -2.2], 58, [-2.68, 0.7, 1.98]);
cut(15, "fire channel", [2.5, 3.7, 6.7], [5, 2.2, 0.2], 48);
cut(18, "fire in hand", [3.65, 0.55, 7.82], [5.52, 2.86, 0.4], 52, [3.44, 0.68, 7.58]);
cut(20, "water rising", [-1, 10, 6], [-6.5, 1.6, -1], 48);
cut(23, "water held", [-7.26, 0.84, 6.91], [-5.96, 2.3, 0], 54);
cut(25, "inhale", [-3.65, 2.95, 9.15], [-4.44, 2.77, 5.8], 47);
cut(28, "ridge", [-2, 65, 45], [0, 55, -164], 45, [4, 71, 56]);
cut(32, "split", [0, 70, 63], [0, 71, -170], 48, [0, 86, 101], undefined, -0.12);
cut(33, "return over square", [-58, 13, 22], [-23, 3, 21], 54, [-47, 7, 21], [-18, 2, 21]);
cut(35, "incoming spark", [-6, 5, 9], [-2.8, 12, -2.2], 58, [-4, 4, 7], [-2.8, 3.78, -2.2]);
cut(41, "chest", [-3.5, 1.48, 2], [-2.8, 2.27, -2.2], 53);
cut(45, "next birthday", [-0.65, 0.74, 7.34], [0, 2.18, 1], 50);
cut(48, "candle and seal", [-0.23, 3.16, 5], [0, 2.59, 1.86], 51);
cut(51, "teacher passing", [2.45, 3.4, -0.63], [5.38, 2.1, -4.26], 55);
cut(53, "above field", [-7, 23, 6], [0, 0.4, 1], 50, [3, 19, 7]);
cut(58, "shopfront spectators", [13.75, 2.6, 5.4], [16.65, 2.78, -2.1], 53, [14.15, 2.48, 5.18]);
cut(60, "front row", [-6.65, 3.3, 10.97], [-10, 2, 3.8], 53);
cut(61, "looking up", [-1, 8.24, 4.5], [0, 2.52, 1], 40);
cut(63, "first minute", [-1.02, 0.89, 7.12], [0, 2.61, 1], 48);
cut(65, "second minute", [1.3, 3.2, 6.46], [0, 2.61, 1], 48);
cut(67, "red reflection", [-1.57, 2.52, 4.86], [-0.61, 2.49, 1.9], 48);
cut(68, "sky changes", [-1, 0.6, 7.41], [0, 3.1, 1], 59, [-0.6, 0.5, 7.25], [0, 3.77, 1]);
cut(72, "cloud gap", [0, 19, 17], [0, 109, -105], 49);
cut(76, "incoming", [7, 18, 19], [0, 83, -99], 55);
cut(78, "wrong size", [1, 2.7, 4.4], [0, 2.6, 1], 47);
cut(80, "roofs shrink", [-3, 12, 26], [0, 50, -77], 68, [-6, 22, 28]);
cut(84, "shelter facade", [5.86, 4.78, 1.95], [10.35, 2.65, -5.45], 55);
cut(88, "mayor shouts", [7.12, 2.54, -0.94], [10, 2.56, -3.6], 47);
cut(90, "run to shelter", [15, 11, 7], [11, 1, -4], 52, [10, 13, 6]);
cut(92, "earth limb", [7, 11, 24], [0, -5, 0], 55, [3, 8, 32], [0, -1, 0]);
cut(94, "three diameters", [0, 2, 41], [0, 1, 0], 56);
cut(100, "three defenders", [0, 10, 13], [0, 1.6, -6], 52);
cut(104, "launch", [2.85, 0.82, -0.4], [0, 2.69, -6], 57, [2.83, 0.82, -0.85], [0, 4.69, -6]);
cut(107, "profile climb", [12, 5, -3], [0, 4, -6], 61, [16, 48, -3], [0, 45, -6]);
shots[shots.length - 1].cam = (t: number) => {
  const y = placeOf("ruby", t).p[1];
  return { pos: [5.4, y + 2.15, -2.6], look: [-3.6, y + 1.54, -6], fov: 51 };
};
cut(109, "beam charge", [1.83, 2.3, 4.5], [0.3, 2.6, 0.3], 48);
cut(111, "beam hits", [-8, 1, 9], [1.55, 5, 1.55], 65, [-9, 1, 10]);
cut(113, "crystal hand", [3, 4.8, 4.6], [0, 2.4, 0], 48);
cut(115, "branching ice", [-8, 1.2, 9], [1.29, 4.6, 1.29], 62);
cut(117, "strongest", [2, 1, 4.4], [0, 2.2, 0], 46);
cut(120, "palms", [-4, 3.45, 5], [0.11, 2.66, 0.11], 55);
cut(123, "resist", [-6, 0.25, 6], [0.53, 3.42, 0.53], 58);
cut(126, "pushed away", [-10, 6, 10], [0.6, 1, 0.6], 53, [-13, 5, 12], [0, 0.16, 0]);
cut(129, "no deceleration", [-4, -0.5, 5], [0, 0.7, 0], 56, [-6, -1, 5], [0, -0.25, 0]);
cut(132, "back in court", [-4, 8, 8], [0, 1.8, 1], 49);
cut(138, "angry", [0.52, 2.73, 4.3], [-0.12, 2.78, 1], 47);
cut(140, "wax", [-1.88, 3.37, 5.28], [-0.37, 2.48, 1.6], 45);
cut(144, "wick", [-0.82, 2.7, 4.26], [-0.85, 2.17, 1.94], 44);
cut(146, "raises hand", [-1.7, 0.82, 6], [0, 2.37, 1], 50);
cut(150, "request", [1.2, 2.65, 5.3], [0.34, 2.52, 1], 47);
cut(154, "halt", [0, 4.5, 22], [0, 27, -49], 72, [0, 5.8, 23]);
cut(158, "speechless", [-7, 2.4, 9], [-10.5, 2.4, 4.2], 48, [-7, 2.4, 9]);
cut(161, "one finger", [-0.33, 2.84, 5.96], [0.5, 2.65, 1.5], 50);
cut(163, "screen right", [-0.6, 1.3, 6.7], [0.35, 3.2, 1], 58);
cut(167, "sun slides", [0, 6, 25], [0, 38, -61], 66);
cut(171, "circle", [0.3, 2.5, 6.43], [0.58, 2.81, 1.5], 53);
cut(174, "orbital plane", [9, 50, 47], [0, 0, 0], 57, [6, 60, 37]);
cut(179, "planets wheel", [0, 78, 8], [0, 0, 0], 53, [-9, 74, 9]);
cut(181, "corona", [1, 16, 33], [5, 67, -67], 56);
cut(182, "fault", [5, 49, 13], [5, 64, -34], 56);
cut(186, "shell parts", [5, 41, 52], [3, 54, -47], 58);
cut(189, "emergence", [-5, 34, 44], [0, 39, -40], 59);
cut(192, "count six", [1, 43, 49], [0, 36, -40], 55);
cut(196, "moon beside crown", [14, 55, 30], [11, 51, -40], 61);
cut(199, "landing", [1, 9, 11], [0, 4, -6], 57, [1, 5, 11], [0, 1, -6]);
cut(202, "kneel", [2.7, 0.69, -0.72], [0, 1.42, -6], 50);
cut(203, "royal silhouette", [-3, 23, 44], [0, 34, -40], 59);
cut(205, "royal face", [5, 43, -7], [0, 44, -40], 51);
cut(207, "gifts", [-8, 32, 43], [0, 34, -40], 60);
cut(211, "falling sparks", [15, 30, 25], [0, 3, -2], 55);
cut(214, "gaze", [-4, 42, -10], [0, 43, -40], 51);
cut(216, "over shoulder", [1.6, 0.83, 5.5], [0, 4.5, 1], 66);
cut(218, "bow", [7, 18, 20], [0, 37, -40], 54);
cut(220, "voice of the king", [-6, 37, -4], [0, 40, -40], 54);
cut(223, "recognition", [1.2, 2.9, 4.9], [0, 2.55, 1], 46);
cut(226, "from the sky", [2, 42, 42], [0, 20, -26], 60);
cut(229, "children", [-5, 5, 4], [-2.8, 2.1, -2.2], 46);
cut(232, "their gifts", [4.86, 4.9, 5.8], [5.39, 2.16, 0.2], 48);
cut(235, "my hand", [0.47, 3.1, 5.67], [0.46, 2.54, 1.4], 50, [0.47, 3.1, 5.67]);
cut(237, "source", [0.5, 1.1, 6.5], [0.6, 3, 1], 54);
cut(240, "creation", [4, 10, 21], [0, 12, -8], 62, [6, 19, 32]);
cut(243, "six wrists", [0, 33, 31], [0, 37, -40], 60);
cut(246, "gate opens", [0, 68, 79], [0, 64, -55], 61, [0, 79, 121], [0, 58, -55]);
cut(249, "above the city", [23, 109, 194], [0, 44, -55], 55, [12, 94, 158]);
cut(250, "gate threshold", [0, 14, 33], [0, 8, -24], 60, [0, 7, 18]);
cut(252, "galactic ranks", [13, 27, 15], [0, 1, -36], 56, [9, 19, 4]);
cut(255, "salute", [-1.45, 1.1, 3], [3.5, 2, -3], 51, [-1.45, 1.7, -3], [3.5, 2, -9]);
cut(258, "procession", [0, 6, -10], [0, 9, -69], 57, [0, 5, -25]);
cut(261, "palace approach", [-4, 19, -25], [0, 11, -77], 55, [-1, 11, -37]);
cut(264, "just one thing", [-1.6, 0.72, 6.8], [0, 2.2, 1], 48);
cut(269, "my title", [0.9, 0.7, 5], [0, 2.46, 1], 52);
cut(272, "school", [0.2, 2.75, 4.48], [0, 2.78, 1], 45);
cut(276, "reply", [4, 48, -7], [0, 50, -40], 52);
cut(279, "takeoff", [-1, 0.55, 9], [0, 4.2, 1], 59);
cut(283, "past earth", [5, 7, 22], [0, 4, 0], 54);
cut(285, "throne room", [3, 7, 14], [0, 3, -4], 57, [2, 5, 11]);
cut(289, "on the carpet", [1, 2.73, 5], [-1.75, 2.23, 1], 48);
cut(293, "a knock", [2, 2.8, 4], [1, 2.85, -6], 46);
cut(296, "door parts", [0.3, 3.3, 5], [1, 2.4, -4], 53);
cut(297, "maths teacher", [0.55, 2.6, 3.1], [0.75, 2.22, -2.9], 52, [0.52, 2.8, 2.61], [0.72, 2.24, -2]);
cut(301, "he remembers", [0.2, 2.9, 4], [-1.8, 2.75, 1], 46);
cut(303, "her power", [1, 8.9, 9], [-0.44, 1.6, -0.8], 52);
cut(306, "same gate", [1, 2.4, 4], [0.76, 2.42, -3], 52);
export const shotAt = (t: number) => shots.reduce((p, q) => (q.from <= t ? q : p), shots[0]);
