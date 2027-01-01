import * as T from "three";
import { group, type Kit, tau, sin, cos, ink, sun, paper } from "./art.ts";
import { hash } from "../../src/blocky/lowpoly.ts";
import { glow } from "../../src/blocky/outdoor.tsx";
import { sat } from "./cast.ts";
export function effects(p: T.Group, k: Kit) {
  const dust = group(p),
    sky = group(p),
    hidden: T.Object3D[] = [];
  const blue = k.glow("#31dbff", 3.41),
    gold = k.glow("#ff981a", 3.58);
  const halo = glow("#48dfff", 0.56),
    lamp = new T.PointLight("#66deff", 4, 6);
  dust.add(halo, lamp);
  hidden.push(halo);
  const rings = [0, 1, 2].map((j) =>
    k.ring(dust, j % 2 ? gold : blue, 0, 0, 0, 1, 0.015, "y"),
  );
  const shards = Array.from({ length: 47 }, (_, j) =>
    k.box(
      dust,
      j % 4 ? (j % 2 ? blue : gold) : "#a05942",
      0,
      0,
      0,
      0.049,
      j % 4 ? 0.231 : 0.13,
      0.059,
    ),
  );
  const flame = group(p);
  const streams = Array.from({ length: 11 }, (_, i) =>
    k.cyl(flame, i % 3 ? blue : gold, 0, 0, 0, 0.012, 1, "y", 0.062),
  );
  const stars = new T.BufferGeometry();
  let coords = [];
  for (let i = 0; i < 1800; i++)
    coords.push(
      161 * (hash(i, 17, 719) - 0.5),
      103 * (hash(i, 14, 719) - 0.5),
      -12 - 46 * hash(i, 73, 719),
    );
  stars.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  sky.add(
    new T.Points(
      stars,
      new T.PointsMaterial({ color: "#b4e2ff", size: 0.082, fog: false }),
    ),
  );
  const meteors = group(sky);
  const tails = Array.from({ length: 78 }, (_, i) => {
    const tail = group(meteors),
      m = i % 2 ? gold : blue;
    tail.scale.setScalar(0.34 + hash(i, 331, 719));
    k.oval(tail, m, 0, 0, 0, 0.068, 0.11, 0.068);
    k.cyl(tail, m, 0, -0.946, 0, 0.002, 1.89, "y", 0.057);
    const flare = glow(i % 2 ? "#ff7422" : "#44cbff", 0.68);
    flare.scale.set(0.73, 1.42, 1);
    tail.add(flare);
    hidden.push(flare);
    if (i % 8 < 2) {
      k.box(tail, i % 2 ? sun : paper, 0, 0, 0, 0.27, 0.244, 0.25, 0.026);
      k.box(tail, ink, 0, 0, 0, 0.06, 0.257, 0.257);
    }
    return tail;
  });
  const cabinets = group(p),
    drawers: T.Group[] = [];
  for (let i = 0; i < 55; i++) {
    let x = ((i % 11) - 5) * 2.38,
      z = -Math.floor(i / 11) * 2.49;
    k.box(cabinets, "#4469b5", x, 0.63, z, 2.17, 1.26, 1.73, 0.08);
    k.box(cabinets, ink, x, 0.649, z + 0.871, 1.97, 0.93, 0.06);
    let d = group(cabinets, x, 0.656, z + 0.89);
    drawers.push(d);
    k.box(d, i % 2 ? "#e47533" : "#189f96", 0, 0, 0, 1.94, 0.88, 0.123, 0.037);
    k.box(d, k.brass, 0, 0, 0.107, 0.73, 0.11, 0.17, 0.036);
    k.box(d, ink, 0, -0.398, -0.493, 1.86, 0.082, 1.032);
    k.box(d, i % 2 ? blue : gold, 0, 0.032, -0.5, 1.72, 0.051, 0.82);
  }
  return {
    hidden,
    cabinets,
    sky,
    meteors,
    drawers,
    dust,
    flame,
    clear() {
      sky.visible = cabinets.visible = dust.visible = flame.visible = false;
    },
    rain(t: number) {
      tails.forEach((g, i) => {
        let a = (t * (0.372 + hash(i, 21, 719) * 0.21) + hash(i, 12, 719)) % 1;
        const dir = i % 2 ? -1 : 1;
        g.position.set(
          (a - 0.5) * 8.32 + dir * 1.03 + 2.56 * (hash(i, 4, 719) - 0.5),
          dir * 17 * (a - 0.5),
          2.1 + hash(i, 6, 719) * 1.8,
        );
        g.rotation.z = -dir * 0.477 + (dir < 0 ? Math.PI : 0);
      });
    },
    jet(x: number, y: number, z: number, len: number, r: number) {
      // Avoid singular transforms in the lens passes while the prop is at rest.
      flame.visible = Math.abs(len) > 0.01;
      if (!flame.visible) return;
      flame.position.set(x, y, z);
      streams.forEach((s, i) => {
        const l = len * (0.34 + 0.66 * hash(i, 28, 719));
        s.position.set(r * sin(4 * i), -l / 2, r * cos(4 * i));
        s.scale.y = l;
      });
    },
    burst(dt: number, x: number, y: number, z: number, r = 1, warm = false) {
      if (dt < 0 || dt > 1) return;
      dust.visible = true;
      dust.position.set(x, y, z);
      halo.scale.setScalar(r * 5 * (1 - dt));
      halo.material.color.set(warm ? "#ff7833" : "#28cfff");
      lamp.color.copy(halo.material.color);
      lamp.intensity = 9 * r * (1 - dt) ** 3;
      rings.forEach((ring, i) => {
        const u = sat((dt - i * 0.062) / 0.64);
        ring.visible = u > 0 && u < 1;
        ring.position.y = 0.08 + u * 0.31 + i * 0.19;
        ring.scale.setScalar((0.21 + 2.53 * (1 - (1 - u) ** 2)) * r);
        ring.rotation.z = (i - 1) * 0.18;
      });
      shards.forEach((m, i) => {
        const a = (tau * i) / 47,
          h = hash(i, 19, 719),
          v = (0.25 + dt * (1 + 3 * h)) * r;
        m.position.set(
          v * cos(a),
          r * (0.2 + (2.91 + hash(i, 2, 719) * 5) * dt - 8 * dt * dt),
          v * sin(a),
        );
        m.visible = m.position.y > -0.1;
        m.scale.setScalar(r * (1 - dt) * 1.14);
        m.rotation.set(2 * i + dt * 8, 0, a + dt * 3);
      });
    },
  };
}
