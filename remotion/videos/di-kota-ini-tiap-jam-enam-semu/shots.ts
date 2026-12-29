import cues from "./words.json" with { type: "json" };
export const W = cues.map((w) => w.a),
  end = cues.at(-1)!.b;
export const sat = (x: number) => Math.max(0, Math.min(1, x)),
  smooth = (x: number) => sat(x) ** 2 * (3 - 2 * sat(x));
export type V = [number, number, number];
// Each word cue chooses a movement. "join" continues from the preceding composition.
type Move =
  | "pull" | "push" | "rise" | "descend" | "low" | "high" | "arc" | "overhead"
  | "track" | "hold" | "join" | "tower" | "dive" | "landing" | "shoes" | "race"
  | "nod" | "mirror" | "reflect" | "reveal";
type Shot = [word: number, move: Move, distance: number, height: number, yaw: number,
  elevation: number, x?: number, z?: number];
export const cuts: Shot[] = [
  [0, "pull", 5.5, 2.5, -33, 4],
  [3, "rise", 23, 7, 16, -11, 0, -9],
  [6, "descend", 37, 1, 29, 46],
  [9, "arc", 10, 1.9, -23, 5],
  [12, "low", 6, 2.35, 17, -10],
  [15, "join", 4.2, 2.7, -6, 3],
  [18, "track", 15, 2, 40, 18],
  [21, "track", 7, 2.2, 47, 0],
  [25, "arc", 9, 1.8, 25, -7],
  [27, "hold", 5, 2.67, 0, 0],
  [29, "push", 22, 6.65, -6, -9, 0, -9],
  [33, "rise", 6, 2.2, 12, 8],
  [35, "pull", 10, 2.1, -18, 15],
  [38, "low", 6.5, 2.3, 25, -15],
  [41, "hold", 25, 6, 16, 4, 0, -9],
  [45, "overhead", 23, 1.6, -25, 27],
  [49, "push", 4.8, 2.6, 0, 4],
  [52, "descend", 45, 0, -15, 51],
  [56, "low", 15, 1.25, 35, 6, -7, 0],
  [60, "overhead", 29, 1, -16, 46],
  [63, "arc", 12, 1.8, 29, 7],
  [66, "join", 9, 1.7, 36, -5],
  [68, "track", 14, 1.6, -14, 6],
  [70, "pull", 12, 1.65, 24, 7],
  [71, "rise", 26, 4.8, 21, 2, 0, -9],
  [74, "tower", 22, 9, -19, 12, 0, -9],
  [76, "low", 8, 2, 8, -11],
  [78, "join", 4.7, 2.7, -21, 5],
  [80, "overhead", 77, 1, 0, 69, 0, -16],
  [83, "hold", 17, 2, 10, 11, 0, 9],
  [85, "descend", 13, 1.5, 25, 18],
  [89, "low", 8, 1, 0, 3],
  [91, "rise", 7, 2.1, -25, -3],
  [94, "join", 5.9, 2.57, 14, 2],
  [98, "track", 9, 2.1, -27, 6],
  [101, "rise", 14, 3.1, 8, 4, -1, -2],
  [105, "shoes", 8.5, 2, 1, 6],
  [110, "hold", 6.5, 2.3, 17, 1],
  [113, "join", 5.1, 2.6, -11, -10],
  [116, "shoes", 8.6, 1.7, 1, 4],
  [119, "push", 23, 6.8, 0, -6, 0, -9],
  [123, "high", 8, 2, 18, 12],
  [126, "join", 4.7, 2.65, 0, -4],
  [129, "overhead", 18, 1, 15, 39],
  [132, "low", 10, 2, -20, 7],
  [134, "arc", 8, 1.7, 36, 3],
  [137, "push", 6.3, 1.5, -27, 14, -0.45],
  [140, "overhead", 14, 0.5, 25, 51],
  [143, "rise", 13, 1.68, 12, 4],
  [146, "push", 10, 1.45, -9, 6, 1],
  [147, "hold", 7, 2, -10, 0, 4.6],
  [149, "low", 7, 2.15, 10, -8, -3.9],
  [151, "pull", 5.6, 2.25, 9, 4],
  [154, "rise", 8, 1.85, -16, -10],
  [158, "join", 4.3, 2.65, 10, 1],
  [160, "dive", 21, 1, 15, 37],
  [163, "landing", 13, 1, -40, 9],
  [166, "hold", 6, 2.4, 8, -9],
  [167, "low", 18, 3, -12, 6, 2],
  [170, "arc", 18, 2, 41, 8],
  [173, "pull", 28, 1, 0, 22],
  [174, "high", 7, 2.1, -18, 12],
  [176, "descend", 28, 5, -22, -4, 0, -8],
  [178, "low", 10, 2.2, -34, 6],
  [182, "push", 4, 2.72, 12, 3],
  [184, "high", 14, 2.1, 17, 10],
  [187, "rise", 13, 2.25, 0, -8],
  [191, "race", 23, 1, 43, 19],
  [193, "race", 18, 2.2, -16, 4, 1.4],
  [196, "low", 7, 2.1, -17, 12],
  [199, "push", 20, 6.6, 6, -3, 0, -9],
  [201, "hold", 5, 2.65, 19, 0],
  [203, "high", 8, 1.85, -22, 19],
  [206, "descend", 6, 2.4, 1, 2],
  [208, "join", 4.9, 2.6, -9, 2],
  [212, "hold", 4, 2.78, 12, 3],
  [214, "pull", 7, 2.05, -15, -8],
  [217, "join", 4.6, 2.63, 0, 3],
  [220, "nod", 8, 2.45, 0, 0],
  [224, "low", 5, 2.45, 16, -9],
  [227, "pull", 14, 3.2, 12, 9, -1, -2],
  [230, "shoes", 8, 1.8, 1, 5],
  [234, "hold", 8, 2.4, -19, -6, -2, -2],
  [237, "overhead", 17, 1.5, -25, 58],
  [240, "low", 8, 1.2, 22, 2],
  [243, "descend", 8, 1.1, 32, 11],
  [247, "hold", 2.9, -0.55, 0, 46, 0, 2.08],
  [250, "arc", 8, 2, 24, -9],
  [253, "high", 13, 2, -13, 10, 0, -1],
  [255, "descend", 8, 1.2, -16, 22],
  [258, "pull", 18, 3, -15, 7, 2],
  [260, "push", 6, 2.3, 8, 6],
  [263, "rise", 19, 2, 0, 7, -3],
  [266, "mirror", 16, 2.1, -6, 10, -2],
  [269, "high", 14, 2, 36, 9],
  [272, "hold", 4.6, 2.55, 7, -8],
  [274, "track", 18, 3, -14, 13, 3],
  [276, "rise", 31, 7, -2, 36, 3],
  [278, "track", 25, 17, 7, 18, 2],
  [280, "track", 32, 46, 6, -12, 2],
  [282, "overhead", 52, 0.2, 21, 54],
  [285, "descend", 27, 0, -5, 19],
  [287, "pull", 32, 1, 24, 49],
  [291, "rise", 24, 6.7, 0, -6, 0, -9],
  [293, "reflect", 4.5, 0, 0, 54, -1.12, 3.44],
  [298, "reflect", 4.35, 0, 0, 51, 0.46, 2.57],
  [301, "hold", 5, 2.6, 12, -4],
  [305, "low", 6, 2.7, -13, 2],
  [308, "join", 5.6, 2.85, 5, -6],
  [310, "high", 6.5, 2.19, 8, 4],
  [311, "join", 5.7, 2.63, -4, 0],
  [312, "hold", 4.6, 2.62, 4, 2],
  [315, "reveal", 7.8, 2.55, -9, 1],
  [318, "hold", 18.5, 6.65, 0, 2, 0, -6.5],
  [319, "join", 23.5, 6.65, 0, 2, 0, -6.5],
  [321, "low", 12, 2.7, 10, -6],
  [322, "arc", 6, 2.5, -16, 5],
  [325, "overhead", 15, 1, 16, 35],
  [327, "track", 11, 1.8, 7, 4],
  [331, "rise", 7, 2.36, -19, 3],
  [334, "pull", 11, 1.65, 14, 6, 0.9],
  [337, "low", 7, 1.33, -17, 2, 1],
  [340, "join", 5, 1.95, -8, 0, 1],
  [341, "hold", 4.4, 2.61, 14, 5],
  [343, "pull", 6, 2.3, 19, 3],
  [346, "arc", 5, 1.9, 8, 2, 1],
  [348, "high", 6.55, 1.65, -14, 9, 1],
  [351, "low", 9, 1.65, 32, 3],
  [354, "push", 5.25, 2.42, 2, 0, 1],
];
function mix(a: V, b: V, f: number): V {
  return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1]), a[2] + f * (b[2] - a[2])];
}
function orbit(aim: V, distance: number, yaw: number, elevation: number): V {
  const a = yaw * Math.PI / 180, b = elevation * Math.PI / 180;
  return [
    aim[0] + distance * Math.sin(a) * Math.cos(b),
    Math.max(0.28, aim[1] + distance * Math.sin(b)),
    aim[2] + distance * Math.cos(a) * Math.cos(b),
  ];
}
export function stage(t: number) {
  const at = (a: number, b: number) => t >= W[a] && t < W[b],
    e = (a: number, b: number) => smooth((t - W[a]) / (W[b] - W[a])),
    p = (a: number, d = 0.6) => Math.sin(Math.PI * sat((t - W[a]) / d));
  const n = cuts.reduce((last, r, j) => (W[r[0]] <= t ? j : last), 0),
    [i, move, d, h, az, el, dx = 0, dz = 0] = cuts[Math.max(0, n)],
    span = (W[cuts[n + 1]?.[0]] ?? end) - W[i],
    phase = sat((t - W[i]) / span),
    u = smooth(phase);
  const mode = at(85, 98)
    ? "duck"
    : at(98, 119) || at(224, 237)
      ? "barber"
      : at(129, 134) || at(140, 143) || at(325, 327)
        ? "pond"
        : at(134, 140) || at(327, 331) || at(351, 354)
          ? "dig"
          : at(143, 154) || at(331, 351) || t >= W[354]
            ? "room"
            : at(160, 167)
              ? "lava"
              : at(170, 176) || at(184, 196)
                ? "orbit"
                : "street";
  const street = mode === "street",
    room = mode === "room",
    live = at(293, 301),
    operator = at(305, 312) || at(315, 321),
    ride = e(68, 70),
    lift = e(74, 76),
    flying = e(275, 281),
    turn = e(316, 318);
  let x =
    mode === "barber"
      ? -12
      : mode === "duck"
        ? 14
        : mode === "pond"
          ? 16
          : at(63, 71)
            ? 14 * ride
            : at(18, 27)
              ? -3 + 6 * e(18, 27)
              : at(243, 247) || at(255, 258)
                ? 2.12
                : live
                  ? -1.05
                  : room
                    ? t < W[325]
                      ? -1.2
                      : -1.7
                    : 0;
  let y = at(71, 80)
    ? 10.4 * lift + 2.4 * Math.sin(Math.PI * lift)
    : at(68, 70)
      ? Math.sin(Math.PI * ride) * 1.65
      : at(160, 166)
        ? 7 * (1 - e(161, 166))
        : at(321, 325)
          ? p(321, 0.9) * 1.3
          : 0;
  let z = at(71, 80)
    ? -5.3 - 2.35 * lift ** 6
    : at(98, 105)
      ? 3 - 3 * e(98, 105)
      : live
        ? 3.25
        : mode === "dig"
          ? 3.9 - 3.7 * e(327, 331)
          : room
            ? 1.77
            : 0;
  const tilt = at(105, 110)
    ? e(106, 109)
    : at(116, 119)
      ? 1 - e(116, 118)
      : at(230, 234)
        ? e(230, 232)
        : at(269, 272)
          ? e(270, 271)
          : 0;
  const nod = at(220, 224) ? p(221, 0.48) + p(223, 0.48) : 0;
  const fixed =
    at(71, 76) ||
    at(80, 85) ||
    at(274, 291) ||
    operator ||
    live ||
    at(247, 250) ||
    (mode === "orbit" && t < W[174]) ||
    at(184, 196) ||
    (room && [143, 146, 147, 149, 334, 337, 340, 346, 348, 354].includes(i));
  // Move the lens independently of its target. Allow a pause after a reveal.
  const travel = smooth((phase - 0.045) / 0.81);
  let aim: V = [dx + (fixed ? 0 : x), h + (fixed ? 0 : y), dz + (fixed ? 0 : z)];
  if (at(275, 276)) aim[1] += 51 * flying;
  if (at(276, 282)) aim[1] = 5 + 47 * flying;
  let eye = orbit(aim, d, az, el);
  switch (move) {
    case "hold":
    case "track":
      break; // The actor or vehicle supplies the motion.
    case "push":
      eye = orbit(aim, d * (1.19 - 0.24 * travel), az, el);
      break;
    case "pull":
      eye = orbit(aim, d * (1 + (i === 0 ? 0.34 : 0.25) * travel), az, el);
      break;
    case "arc":
      eye = orbit(aim, d, az + (i === 9 || i === 322 ? -1 : 1) * (24 * u - 12), el);
      break;
    case "rise":
      eye = orbit(aim, d, az, el - 8 + 15 * travel);
      break;
    case "descend":
      eye = orbit(aim, d * (1.16 - 0.22 * travel), az, el + 16 - 19 * travel);
      break;
    case "low":
      eye = orbit(aim, d * (1.12 - 0.12 * travel), az, el);
      eye[1] = 0.35 + (fixed ? 0 : y) + 0.63 * travel;
      break;
    case "high":
      eye = orbit(aim, d * (1 + 0.14 * travel), az, Math.max(el, 12) + 13 * travel);
      break;
    case "overhead":
      eye = orbit(aim, d * (1.03 + 0.08 * travel), az, Math.min(82, el + 9 + 12 * travel));
      break;
    case "join": {
      // Only between stationary subjects on the same set. Never interpolate actors or their clock.
      const last: { eye: V; aim: V } = stage(W[i] - 0.00001);
      const f = smooth((t - W[i]) / Math.min(0.78, span * 0.72));
      eye = mix(last.eye, eye, f);
      aim = mix(last.aim, aim, f);
      break;
    }
    case "tower":
      aim = [0, 2.25 + y, z];
      eye = [5 - 3 * lift, 1.4 + 14 * lift, 11 - 6 * lift];
      break;
    case "dive":
      // Start above the rim with the landing already visible.
      aim = [0, y * 0.53, 0];
      eye = [3.5, 23 - 6 * travel, 6];
      break;
    case "landing":
      eye = [-7.6, 1.45, 9.5];
      aim[1] = 1.3 + 0.68 * y;
      break;
    case "shoes": {
      // Same evasive move on the barber's return. On request, reverse all the way back up.
      const shoe: V = [x, 0.39, z + 0.33];
      aim = mix([x, 2.42, z], shoe, tilt);
      eye = mix([x + 0.85, 3, z + 7.1], [x + 0.32, 2.6, z + 2.65], tilt);
      break;
    }
    case "nod":
      aim[1] -= 0.96 * nod;
      break;
    case "race": {
      // The rocket passes the lens, which catches up and takes the lead again.
      const pass = e(191, 193) - e(193, 195);
      aim = [1.4 * pass, 2.25, 4.9 * pass];
      eye = mix([10.6, 7.6, 15.7], [-5, 1, 16.7], e(191, 196));
      break;
    }
    case "mirror":
      aim = [-3.2 + 2 * e(265, 268), 1.94, 1.12];
      eye = [aim[0] - 1, 3.5 - 1.9 * travel, 15.8];
      break;
    case "reflect": {
      // Pan along the glass from the reflected shoes to the camera, then hold.
      const find = smooth((t - W[297]) / (W[299] - W[297]));
      aim = mix([-1.12, 0, 3.44], [0.46, 0, 2.57], find);
      eye = mix([-1.12, 3.64, 6.09], [0.46, 3.38, 5.31], find);
      break;
    }
    case "reveal":
      eye = [-1.15, 2.25 + 0.6 * turn, 8 - 1.4 * turn];
      aim[1] += 0.45 * turn;
      break;
  }
  if (i === 269) aim[1] -= 1.7 * tilt;
  return { at, e, p, i, u, mode, street, room, operator, live, x, y, z, eye, aim, ride, lift, flying, turn };
}
