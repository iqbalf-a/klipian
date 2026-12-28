import * as T from "three";

// NPC cuts 21–40. Curves are in head space, so joins turn with the face.
type Point = [number, number, number];
type Comb = {
  group: T.Group;
  lock: (tone: number, width: number, depth: number, axis: Point, a: Point, b: Point, c: Point, d: Point) => void;
  foundation: (height: number, length?: number, volume?: number) => void;
  nape: (side: number, length: number, flare: number, tone?: number) => void;
  wing: (side: number, count: number, reach: number, height: number, tone?: number) => void;
};
const front: Point = [0, 0, 1],
  up: Point = [0, 1, 0];
const sides = [-1, 1];

export function everydayHair(id: number, { lock, foundation, nape, wing, group }: Comb) {
  const cropped = [21, 23, 25, 27, 31, 35, 37].includes(id);
  foundation(cropped ? 1.18 : 1.28, cropped ? 0.31 : 0.6, cropped ? 0.066 : 0.109);

  // Curved part with a tucked end on the temple, or a longer face-framing lock.
  function part(x: number, lift: number, end: number, side = 1, shade = 2) {
    for (let i = 0; i < 3; i++) {
      const z = 0.44 - i * 0.205;
      lock(
        i === 0 ? shade : 1 + (i % 2),
        0.19,
        0.148,
        up,
        [x, 1.16, z],
        [x + 0.17 * side, lift - i * 0.05, z + 0.2],
        [0.69 * side, 1.4, z + 0.12],
        [0.68 * side, 0.88, z - 0.15],
      );
    }
    lock(
      shade,
      0.164,
      0.124,
      front,
      [x, 1.18, 0.38],
      [x + side * 0.05, lift, 0.76],
      [side * 0.67, 1.21, 0.698],
      [side * 0.59, end, 0.42],
    );
    lock(
      1,
      0.107,
      0.083,
      front,
      [x, 1.17, 0.44],
      [x + side * 0.08, 1.35, 0.75],
      [0.49 * side, 1.07, 0.73],
      [0.51 * side, end + 0.08, 0.51],
    );
  }
  function fringe(count: number, tip: number, slope: number, curl: number) {
    for (let j = 0; j < count; j++) {
      const u = (2 * j) / (count - 1) - 1,
        x = u * 0.535,
        z = 0.65 - 0.145 * u * u;
      lock(
        1 + (j % 2),
        0.89 / count,
        0.115,
        front,
        [x * 0.7, 1.24, 0.22],
        [x - curl, 1.48, z],
        [x + curl, 1.084, z + 0.065],
        [x + curl, tip + slope * u + 0.052 * Math.cos(j * 2.6), z],
      );
    }
  }
  function bob(side: number, end: number, flare: number) {
    nape(side, end + 0.12, Math.min(0.76, flare));
    for (let i = 0; i < 5; i++) {
      const a = 0.95 + i * 0.46,
        x = side * Math.sin(a),
        z = Math.cos(a);
      lock(
        1 + (i % 2),
        0.247,
        0.151,
        [x, 0, z],
        [x * 0.32, 1.21, z * 0.28],
        [x * 0.86, 1.13, z * 0.86],
        [x * 0.727, 0.31, z * 0.73],
        [x * flare, end + 0.05 * Math.cos(i * 1.61), z * 0.65 - 0.053],
      );
    }
  }
  function bun(x: number, y: number, z: number, r: number) {
    for (let j = 0; j < 9; j++) {
      const a = (j * Math.PI * 2) / 9,
        dx = r * Math.cos(a),
        dz = r * Math.sin(a);
      lock(
        1 + (j % 2),
        r * 0.51,
        r * 0.54,
        [Math.cos(a), 0, Math.sin(a)],
        [x, y - r, z],
        [x + dx - dz * 0.64, y - r * 0.35, z + dz + dx * 0.64],
        [x + dx + dz * 0.77, y + r * 1.37, z + dz - dx * 0.77],
        [x, y + r * 0.85, z],
      );
    }
  }
  function coil(x: number, y: number, z: number, r: number, shade: number) {
    lock(
      shade,
      r * 0.66,
      r * 0.86,
      front,
      [x - r * 0.61, y - r * 0.58, z - 0.08],
      [x - r, y + r * 1.26, z],
      [x + r * 1.49, y + r * 0.8, z + 0.04],
      [x + r * 0.41, y - r * 0.74, z + 0.06],
    );
  }
  function puff(x: number, y: number, z: number, r: number) {
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5;
      coil(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.72, z, r * 0.47, 1 + (j % 2));
    }
    for (const s of sides) coil(x + s * r * 0.25, y, z + r * 0.24, r * 0.63, 2);
  }
  function clip(s: number) {
    const brass = new T.MeshStandardMaterial({ color: "#ffc25c", roughness: 0.36, metalness: 0.28 });
    for (const h of [0.876, 0.961]) {
      const arc = new T.QuadraticBezierCurve3(
        new T.Vector3(s * 0.423, h + 0.111, 0.636),
        new T.Vector3(s * 0.653, h + 0.056, 0.63),
        new T.Vector3(s * 0.771, h - 0.027, 0.389),
      );
      const pin = new T.Mesh(new T.TubeGeometry(arc, 14, 0.022, 8), brass);
      pin.castShadow = pin.receiveShadow = true;
      group.add(pin);
    }
  }
  switch (id) {
    case 21:
      part(-0.41, 1.72, 0.81);
      for (let j = 0; j < 3; j++)
        lock(
          2,
          0.156,
          0.144,
          front,
          [-0.49, 1.06, 0.36],
          [-0.42, 1.72, 0.6],
          [0.16, 1.25 + j * 0.137, 0.68 - j * 0.16],
          [0.61, 1.05 + j * 0.053, 0.17 - j * 0.19],
        );
      break;
    case 22:
      for (const s of sides) {
        part(0, 1.43, 0.61, s, 1);
        bun(0.62 * s, 1.357, -0.16, 0.324);
      }
      fringe(5, 1.023, -0.013, 0.028);
      break;
    case 23:
    case 31:
      for (let i = -3; i <= 3; i++) {
        const x = i * 0.177,
          y = 1.34 - i * i * 0.016;
        for (let j = 0; j < 3; j++) {
          const z = 0.46 - j * 0.32;
          if (id === 23) {
            const dx = 0.071 * Math.cos(5 * i + j * 3);
            lock(
              1 + ((i + j + 3) % 2),
              0.119,
              0.121,
              front,
              [x * 0.88, 1.075, z - 0.18],
              [x + 0.16, y + 0.18, z - 0.05],
              [x + dx, y + 0.08, z + 0.17],
              [x - dx, y - 0.216 + dx, z + 0.185],
            );
          } else {
            lock(
              1 + ((i + 3) % 2),
              0.138,
              0.127,
              up,
              [x, 1.08, z - 0.38],
              [x, y, z - 0.27],
              [x - 0.054, y + 0.044, z + 0.08],
              [x + 0.043, 1.012 + 0.05 * Math.cos(i * 4), z + 0.203 - 0.01 * i * i],
            );
          }
        }
      }
      break;
    case 24:
    case 34:
      for (const s of sides) bob(s, id === 24 ? 0.22 : 0.11, id === 24 ? 0.65 : 0.86);
      if (id === 24) {
        part(-0.28, 1.46, 0.59);
        part(-0.28, 1.42, 0.63, -1, 1);
        clip(-1);
      } else fringe(8, 0.977, 0, -0.009);
      break;
    case 25:
      for (let j = 0; j < 3; j++) {
        for (let i = -2; i <= 2; i++) {
          const x = i * 0.234,
            z = 0.395 - j * 0.31,
            h = 1.75 - i * i * 0.072 - j * 0.062;
          lock(
            1 + ((i + 2 + j) % 2),
            0.176,
            0.147,
            front,
            [x, 1.06, z],
            [x + 0.14, h - 0.25, z + 0.228],
            [x - 0.055, h - 0.165, z + 0.083],
            [x * 1.61 + 0.138 * Math.cos(j + i), h + 0.062 * Math.sin(i * 4), z - 0.084],
          );
        }
      }
      fringe(5, 1.067, 0.043, 0.083);
      break;
    case 26:
    case 30:
    case 38:
      for (const s of sides) {
        if (id === 38) bob(s, 0.16, 0.805);
        part(0.147, 1.49, id === 26 ? 0.46 : 0.72, s);
      }
      if (id === 26) bun(0, 1.523, -0.24, 0.383);
      if (id === 38) {
        bun(0.05, 1.393, -0.32, 0.28);
        fringe(5, 1.012, 0.075, -0.036);
      }
      if (id === 30) {
        for (let i = 0; i < 5; i++) {
          const z = -0.28 - 0.118 * i;
          lock(
            1 + (i % 2),
            0.18,
            0.157,
            front,
            [0.36, 0.82, -0.48],
            [0.97, 0.87, z],
            [0.638, 0.297, z],
            [0.945 + i * 0.032, 0.165, z + 0.222],
          );
        }
        for (const s of sides)
          lock(
            3,
            0.104,
            0.078,
            front,
            [0.725, 0.748, -0.265],
            [0.965, 0.76 + s * 0.23, -0.12],
            [1.037, 0.765 + s * 0.202, -0.11],
            [0.722, 0.745, -0.256],
          );
      }
      break;
    case 27:
    case 35:
      for (const s of sides) {
        for (let j = 0; j < 4; j++) {
          const z = 0.366 - 0.156 * j;
          lock(
            2 + (j % 2),
            0.146,
            0.092,
            [s, 0, 0],
            [s * 0.46, 1.023, z],
            [s * 0.788, 1.115, z + 0.056],
            [s * 0.71, 0.86, z - 0.137],
            [s * 0.619, 0.59, z - 0.21],
          );
        }
      }
      if (id === 35) {
        for (let j = 0; j < 4; j++) {
          const z = 0.438 - 0.218 * j;
          lock(
            2 + (j % 2),
            0.174,
            0.121,
            up,
            [-0.438, 1.04, z],
            [-0.22, 1.445, z + 0.204],
            [0.516, 1.24, z + 0.13],
            [0.576, 1.06, z - 0.1],
          );
        }
      } else
        for (let i = -2; i <= 2; i++) {
          const x = 0.209 * i,
            h = 1.68 - i * i * 0.045;
          lock(1, 0.162, 0.148, up, [x, 1.02, 0.49], [x + 0.16, h, 0.67], [x + 0.09, h, -0.29], [x - 0.19, 1.029, -0.525]);
        }
      break;
    case 28:
    case 40:
      for (const s of sides) {
        const long = id === 28 || s === 1;
        bob(s, long ? 0.133 : 0.44, long ? 0.805 : 0.67);
        part(id === 28 ? 0 : -0.378, 1.6, long ? 0.455 : 0.756, s);
        if (long)
          for (let j = 0; j < 3; j++) {
            const h = 0.34 + 0.19 * j;
            lock(
              1 + (j % 3),
              0.127,
              0.102,
              front,
              [0.384 * s, 1.19, 0.365],
              [0.75 * s, 1.05, 0.756],
              [0.491 * s, h - 0.148, 0.656],
              [(1.02 - 0.039 * j) * s, h, 0.35 - j * 0.014],
            );
          }
      }
      if (id === 40) clip(-1);
      break;
    case 29:
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.265,
          y = 1.34 - 0.092 * i * i;
        puff(x, y, -0.04, 0.374);
        for (let j = 0; j < 2; j++) coil(x + 0.08 * j, y - 0.178 + 0.257 * j, 0.519 - i * i * 0.049, 0.204, 1 + j);
      }
      break;
    case 32:
      for (const s of sides) {
        part(0, 1.44, 0.83, s);
        for (let j = 0; j < 5; j++) {
          const y = 0.805 - 0.132 * j,
            x = s * (0.672 + j * 0.038);
          for (const t of sides)
            lock(
              t === 1 ? 2 : 1,
              0.107,
              0.094,
              front,
              [x + t * 0.106, y + 0.1, 0.053],
              [x + t * 0.143, y, 0.146],
              [x, y - 0.077, 0.212 + t * 0.056],
              [x - t * 0.103, y - 0.167, 0.132],
            );
        }
      }
      fringe(5, 1.02, 0.041, 0.062);
      break;
    case 33:
      for (const s of sides) {
        nape(s, 0.45, 0.88);
        wing(s, 3, 0.939, 1.19);
      }
      part(0.402, 1.78, 0.69, -1);
      for (let j = 0; j < 3; j++)
        lock(
          j + 1,
          0.158,
          0.109,
          front,
          [0.55, 1.136, 0.352],
          [0.21, 1.627 + j * 0.123, 0.697 - j * 0.164],
          [-0.33, 1.026 + j * 0.19, 0.813 - j * 0.144],
          [-0.85, 1.316 + j * 0.1, 0.203 - j * 0.18],
        );
      break;
    case 36:
      bun(0.06, 1.475, -0.242, 0.295);
      puff(0.08, 1.487, -0.104, 0.421);
      for (const s of sides) part(-0.14, 1.42, 0.58, s, 1);
      for (let i = -2; i <= 2; i++) coil(i * 0.218, 1.13 - i * i * 0.022, 0.576 - i * i * 0.034, 0.169, 2);
      break;
    case 37:
      part(0.395, 1.505, 0.87, -1);
      for (let i = 0; i < 3; i++) {
        const z = 0.36 - 0.25 * i;
        lock(1, 0.15, 0.126, up, [0.34, 1.21, z], [0.56, 1.45, z + 0.116], [0.73, 1.146, z], [0.632, 0.821, z - 0.15]);
      }
      break;
    case 39:
      for (let i = -2; i <= 2; i++)
        for (let j = 0; j < 4; j++) {
          const x = i * 0.259 + 0.05 * Math.sin(i + j),
            y = 1.497 - 0.053 * i * i - 0.34 * Math.abs(j / 2 - 0.63);
          coil(x, y, 0.486 - 0.278 * j, 0.231, 1 + ((i + j + 2) % 2));
        }
      for (let i = -2; i <= 2; i++) coil(i * 0.24, 1.107 + 0.057 * Math.sin(i * 2), 0.592 - i * i * 0.046, 0.16, 2);
      break;
  }
}
