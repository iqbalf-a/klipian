import * as T from "three";
import { W, bow, gate, kingAt, ramp, rise } from "./cast.ts";
import { box, disc, ball, ring, group, steel, light, gem, halo, mark, tau } from "./forms.ts";

// Floating astronomer. Three independent shoulder girdles, a head hinged at the nape,
// layered indigo fabric, a brass armillary and a diadem of enamel sunrises.
export function sovereign(scene: T.Group) {
  const body = group(scene),
    waist = group(body),
    neck = group(waist, 0, 7.45, 1.65);
  const lapis = steel("#173369", 0.66),
    turq = steel("#087e87", 0.41, 0.26),
    velvet = steel("#331855", 0.84),
    black = steel("#111127", 0.72),
    brass = steel("#efa13c", 0.24, 0.53),
    gold = steel("#ffdc73", 0.27, 0.36),
    opal = light("#39ffef", 2.14),
    hot = light("#ffb52d", 1.89),
    eye = light("#ffe472", 2.34),
    insignia = light("#ffe472", 2.34);
  const hem = group(body);
  for (let i = 0; i < 4; i++) {
    disc(hem, [velvet, lapis, turq, lapis][i], 0, -12 + i * 3.8, 0, 6.4 - i * 0.5, 5.8, 8.4 - i * 0.65);
    disc(hem, i % 2 ? brass : gold, 0, -14.85 + i * 3.8, 0, 8.37 - i * 0.65, 0.46);
  }
  for (let i = -4; i <= 4; i++) {
    const t = i * 0.29,
      g = group(hem);
    g.rotation.y = t;
    const strip = box(g, i % 2 ? velvet : turq, 0, -9, 7.12, 2.13, 12.6, 0.53, 0.22);
    strip.rotation.x = -0.18;
    gem(g, i % 2 ? brass : gold, 0, -13.45, 8.31, 1.2);
    gem(g, opal, 0, -13.45, 8.68, 0.49);
  }
  box(waist, lapis, 0, 0.1, 0, 11.7, 13, 8.3, 2.2);
  for (const s of [-1, 1]) {
    box(waist, turq, 3.8 * s, 1, 3.86, 3.5, 12, 1.5, 0.62).rotation.z = -s * 0.38;
    box(waist, gold, 2.5 * s, 1, 4.8, 0.44, 12.4, 0.45, 0.19).rotation.z = -s * 0.38;
  }
  for (let i = 0; i < 4; i++) ring(waist, i % 2 ? brass : gold, 0, 6.15 - i * 0.59, 0, 5.5 + i * 0.38, 0.32).rotation.x = 1.25;
  const seal = group(waist, 0, 0.1, 5.5);
  for (let i = 0; i < 3; i++) ring(seal, [gold, turq, hot][i], 0, 0, i * 0.21, 3 - i * 0.49, 0.24);
  gem(seal, opal, 0, 0, 0.6, 1.39);
  for (let j = 0; j < 12; j++) {
    const p = group(seal);
    p.rotation.z = (tau * j) / 12;
    box(p, gold, 0, 2.57, 0.24, 0.24, 0.8, 0.3);
  }
  // The face is dark wood with carved brows and a movable lower lip. Clear silhouette even against lava.
  box(neck, black, 0, 3.75, 0, 10.2, 8.6, 8.7, 2);
  box(neck, velvet, 0, 4.25, 3.46, 9.83, 6.66, 2.25, 1.1);
  const lids: T.Group[] = [];
  for (const s of [-1, 1]) {
    const l = group(neck, s * 2.25, 3.7, 4.64);
    lids.push(l);
    box(l, black, 0, 0.12, 0, 3.51, 1.8, 0.5, 0.44);
    box(l, eye, 0, 0, 0.31, 2.46, 0.6, 0.38, 0.25);
    ball(l, opal, 0, 0, 0.5, 0.28);
    box(neck, gold, s * 2.24, 5.13, 4.96, 3.84, 0.52, 0.48, 0.22).rotation.z = s * 0.17;
    for (let i = 0; i < 3; i++)
      box(neck, i === 1 ? turq : brass, s * (4.7 + 0.5 * i), 3.4 - i * 1.5, 2.4, 1.29, 6.11 - i * 0.45, 2, 0.6).rotation.z =
        s * 0.18;
    ring(neck, gold, s * 5.72, 0.25, 3.75, 1.13, 0.22);
    gem(neck, opal, s * 5.72, -1.36, 3.75, 0.68);
    box(neck, brass, s * 3.35, 2.44, 4.61, 1.33, 0.32, 0.22).rotation.z = s * 0.36;
  }
  const lip = box(neck, hot, 0, 1.66, 4.78, 2.2, 0.19, 0.3);
  for (let i = -3; i <= 3; i++) gem(neck, i % 2 ? lapis : turq, i * 0.88, 0.58, 4.49, 1.21 - 0.13 * Math.abs(i));
  const diadem = group(neck, 0, 7.6, 0);
  for (let j = 0; j < 4; j++) disc(diadem, [brass, turq, gold, brass][j], 0, 0.67 * j, 0, 6.2 + j * 0.5, 0.84, 6 + j * 0.5);
  for (let i = 0; i < 18; i++) {
    const f = group(diadem);
    f.rotation.y = (i * tau) / 18;
    const h = i % 3 === 0 ? 6.45 : i % 3 === 1 ? 3.3 : 4.25;
    const leaf = box(f, i % 3 ? brass : gold, 0, 2 + h * 0.45, 7.63, 2.03, h, 0.85, 0.4);
    leaf.rotation.x = 0.26;
    gem(f, hot, 0, 2 + h, 7.63 + h * 0.125, 0.86);
    if (i !== 0) gem(f, turq, 0, 2.71, 7.93, 1.13);
  }
  // The centre setting overlaps both the band and the front leaf. The wire sits in the enamel.
  const setting = group(diadem, 0, 2.96, 7.57);
  setting.rotation.x = -0.12;
  box(setting, brass, 0, 0, 0, 3.76, 2.83, 0.92, 0.36);
  box(setting, turq, 0, 0, 0.37, 3.49, 2.58, 0.32, 0.15);
  const symbol = mark(setting, insignia, 1.48);
  symbol.position.set(0, -0.18, 0.575);
  // A narrow falloff around the strokes, independent of the bloom on the eyes.
  const glowStrength = 0.27;
  for (const stroke of [...symbol.children]) {
    const { path } = (stroke as T.Mesh<T.TubeGeometry>).geometry.parameters;
    for (let j = 1; j <= 7; j++) {
      const tube = new T.TubeGeometry(path, 24, 0.105 + j * 0.036, 12, false);
      const glow = new T.MeshBasicMaterial({
        color: "#ffcc54", transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        opacity: glowStrength * (1 - j / 8) ** 2 * 0.25,
      });
      symbol.add(new T.Mesh(tube, glow));
    }
  }
  const orbit = group(diadem, 0, 0.5, -3);
  for (const [r, m] of [
    [10, brass],
    [11, hot],
    [11.8, gold],
  ] as const)
    ring(orbit, m, 0, 0, 0, r, 0.18);
  for (let j = 0; j < 36; j++) {
    const stem = group(orbit);
    stem.rotation.z = (tau * j) / 36;
    box(stem, gold, 0, 11.52, 0, 0.24, j % 3 ? 1.95 : 4.2, 0.33);
    if (j % 3 === 0) gem(stem, opal, 0, 13.74, 0, 0.75);
  }
  const arms: { arm: T.Group; elbow: T.Group; palm: T.Group; digits: T.Group[]; j: number; s: number }[] = [];
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const arm = group(waist, s * 5.65, 4.3 - j * 4.05, -1.65 + j * 1.5),
        elbow = group(arm, s * 6.5, 0, 0),
        palm = group(elbow, s * 6.5, 0, 0);
      ball(arm, turq, 0, 0, 0, 2.22);
      ring(arm, gold, 0, 0, 1.55, 1.39, 0.28);
      box(arm, lapis, s * 3.75, 0, 0, 6.33, 3.38, 3.42, 0.82);
      box(arm, brass, s * 3.8, 0, 1.75, 4.5, 0.32, 0.32);
      ball(elbow, gold, 0, 0, 0, 1.49);
      ball(elbow, turq, 0, 0, 1.17, 0.77);
      box(elbow, turq, s * 3.61, 0, 0, 5.26, 2.54, 2.89, 0.66);
      for (let a = 0; a < 4; a++) box(elbow, [brass, opal, gold, brass][a], s * (4.22 + 0.57 * a), 0, 0, 0.43, 3.11, 3.31, 0.18);
      box(palm, velvet, s * 1, 0, 0, 3.25, 3.66, 1.74, 0.76);
      ring(palm, gold, s * 1, 0, 0.94, 1.04, 0.18);
      gem(palm, opal, s * 1, 0, 1.13, 0.65);
      halo(palm, "#42f5f2", 5, s * 1, 0, 1.55, 0.38);
      const digits = [];
      for (let k = 0; k < 4; k++) {
        const finger = group(palm, s * 2.24, 1.28 - k * 0.84, 0.06),
          length = [1.98, 2.25, 2.06, 1.63][k];
        finger.rotation.z = s * (1.5 - k) * 0.145;
        box(finger, velvet, s * length * 0.28, 0, 0, length * 0.72, 0.79, 1.15, 0.31);
        box(finger, brass, s * length * 0.81, 0, 0.14, length * 0.53, 0.74, 1.13, 0.32);
        digits.push(finger);
      }
      box(palm, velvet, s * 0.88, 1.99, 0.42, 2.76, 1.12, 1.31, 0.5).rotation.z = s * 0.62;
      arms.push({ arm, elbow, palm, digits, j, s });
    }
  return (t: number) => {
    body.visible = t >= W[188] - 0.75 && t < W[283];
    if (!body.visible) return;
    const b = bow(t),
      u = gate(t),
      r = rise(t),
      a = ramp(t, W[193] - 0.4, W[193] + 0.35);
    // Keep the inlaid enamel visible in the three tight portraits.
    const portrait = (t >= W[214] && t < W[216]) || (t >= W[220] && t < W[223]) || (t >= W[276] && t < W[279]);
    eye.color.set("#ffe472").multiplyScalar(portrait ? 1.82 : 2.34);
    insignia.color.set("#ffe472").multiplyScalar(portrait ? 1.51 : 2.34);
    body.position.set(...kingAt(t));
    body.scale.setScalar(0.41 + 0.59 * r);
    hem.rotation.y = 0.05 * Math.sin(t * 1.35);
    waist.rotation.x = 0.23 * b;
    neck.rotation.x = 0.48 * b + 0.06;
    neck.rotation.y = 0.1 * Math.sin(t * 1.7);
    orbit.rotation.z = t * 0.16;
    seal.rotation.z = -t * 0.3;
    lip.scale.y = (t > W[220] && t < W[226]) || (t > W[276] && t < W[279]) ? 1.8 + 1.48 * Math.sin(t * 36) : 1;
    lids.forEach((l) => (l.scale.y = 1 - 0.88 * b));
    for (const { s, j, arm, elbow, palm, digits } of arms) {
      const q = 1 - j,
        wave = Math.sin(t * 1.94 + j * 2 + s * 0.5);
      arm.rotation.z = s * (q * (0.62 + 0.18 * u) - 0.56 * (1 - r) + 0.085 * wave - 0.45 * b);
      elbow.rotation.z = s * (q * 0.41 * (1 - u) + 0.25 * Math.cos(t * 2 + j) + 0.72 * b - 0.52 * (1 - a));
      palm.rotation.z = s * (0.55 + 0.15 * wave + 0.36 * b - 0.44 * u);
      palm.rotation.y = -s * (0.1 + 0.13 * wave);
      digits.forEach((d, k) => (d.rotation.y = -s * (0.24 + 0.2 * Math.sin(t * 3 + k * 0.45) + 0.53 * (1 - a))));
    }
  };
}
