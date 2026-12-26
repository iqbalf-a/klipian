/* Sample H, the chain reaction: the rain is marbles. Every note of the tune is a marble that strikes a bar, and every part arrives because something hit something. One camera, no cuts. */
import * as T from "three";
import { materialMaps } from "../ricks3/proctex.ts";
import { N, TAU, clothPoint, key, land, mix, seg, smooth } from "./cloth.ts";
import { COAT, DONE, DROP, GUST, HANDLE, LAUNCH, LOCK, NOTES, OPEN, POLE, RIBS, SLIP, TOTAL, cloth20, old, ribAt, slip } from "./clock20.ts";
import { V, rainOver, std, studio, tube, type P3 } from "./gaya.ts";
import { createUmbrella, runnerY } from "./umbrella.ts";
import type { World } from "./Film.tsx";

const DY = -0.38, HELD = { hold: 2.25, low: 0.46, high: 4.4, droop: 0.12, sag: 0.24 };
const CAM: [number, P3, P3][] = [[0, [1.5, 3.3, 8.6], [0, 1.45, 0.3]], [DROP, [1.1, 3.0, 8.8], [0, 1.4, 0.3]], [POLE + 0.3, [0.7, 2.9, 10.6], [0, 2.05, 0]], [RIBS, [0.5, 2.3, 10.4], [0, 2.1, 0]], [OPEN + 0.6, [-0.4, 1.9, 10.4], [0, 2.1, 0]], [8.45, [0.3, 2.1, 8.6], [0, 2.1, 0]], [LOCK, [0.6, 1.25, 6.2], [0, 2.3, 0]], [10.2, [0.8, 1.3, 6.0], [0, 2.3, 0]], [SLIP + 0.5, [1.0, 2.6, 9.4], [0, 1.85, 0]], [HANDLE, [0.8, 2.6, 8.9], [0, 1.7, 0]], [DONE + 0.4, [0.7, 3.2, 10.8], [0.05, 2.05, 0]], [GUST, [-0.9, 3.2, 10.8], [0.05, 2.05, 0]], [18, [0.4, 3.1, 10.8], [0.05, 2.2, 0]], [TOTAL, [1.5, 3.3, 8.6], [0, 1.45, 0.3]]];
const HUE = ["#ef3f4f", "#ff8a1f", "#ffc91f", "#38b86a", "#1f9fd8", "#6a56d8", "#d84fa8"];
/** the bars stand on an arc in front */
const barAt = (i: number) => V((i - 3) * 0.465, 0, 1.55 - 0.055 * (i - 3) ** 2);
const TILES = 26, tile = (i: number) => V(-1.3 + i * 0.1, 0, 2.62 - 0.09 * ((i - 12.5) / 6) ** 2), fallAt = (i: number) => DROP + 0.22 + (i / (TILES - 1)) * (POLE - DROP - 0.3);

export function createH(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#f6d9c8", low: "#fbeee2", key: 2.3, keyAt: [-5, 9, 6], fill: 0.95, env: 0.65, view: { eye: [0.7, 3.3, 10.4], at: [0, 2, 0], fov: 37 } }), group = (p: T.Object3D = s.root) => { const g = new T.Group(); p.add(g); return g; };
  const floor = s.mesh(new T.PlaneGeometry(60, 60), std("#f7e3d3", 0.32, { clearcoat: 0.5, clearcoatRoughness: 0.3 })); floor.rotation.x = -Math.PI / 2;
  const u = createUmbrella({ cloth: ["#ffffff", "#2b6de0"], hem: "#173f8f", metal: "#e3c27a", rib: "#d8b566", grip: "#e0a868", weave: 5 }, 0); u.group.position.y = DY; s.root.add(u.group);
  const wood = materialMaps("wood"), oak = new T.MeshPhysicalMaterial({ map: wood.map, normalMap: wood.normalMap, color: "#f0c48c", roughness: 0.5 }), brass = std("#e0b04a", 0.22, { metalness: 0.9 }), paint = HUE.map((c) => std("#" + new T.Color(c).multiplyScalar(0.66).getHexString(), 0.3, { clearcoat: 0.45, clearcoatRoughness: 0.2, envMapIntensity: 0.35 })), glass = HUE.map((c) => std(c, 0.03, { clearcoat: 1, metalness: 0.15, envMapIntensity: 1.8 }));
  const ball = new T.SphereGeometry(1, 36, 26), dot = new T.SphereGeometry(1, 8, 6);

  // the bars, with rings of sound
  const bars = Array.from({ length: 7 }, (_, i) => { const g = group(), p = barAt(i); g.position.copy(p); g.rotation.y = p.x * 0.18; s.mesh(new T.BoxGeometry(0.44, 0.16, 0.42), oak, [0, 0.08, 0], g); const b = group(g); b.position.y = 0.23; s.mesh(new T.BoxGeometry(0.41, 0.07, 0.95 - i * 0.055), paint[i], [0, 0, 0], b); for (const z of [-1, 1]) s.mesh(new T.CylinderGeometry(0.028, 0.028, 0.03, 16), brass, [0, 0.04, z * (0.38 - i * 0.022)], b);
    const rings = [0, 1].map(() => { const m = new T.Mesh(new T.TorusGeometry(1, 0.028, 8, 48), std("#ffffff", 0.4, { transparent: true })); m.rotation.x = Math.PI / 2; g.add(m); return m; }); return { b, rings, hits: NOTES.filter((n) => n[1] === i).map((n) => n[0]) }; });
  // a marble for every note: down to the cloth, off its edge, on the bar, away over the floor
  const shots = NOTES.map(([at, b], k) => ({ at, b, m: s.mesh(ball, glass[b]), trail: Array.from({ length: 9 }, () => { const d = s.mesh(dot, std("#ffffff", 0.5, { transparent: true, opacity: 0.9 })); d.castShadow = false; return d; }), k }));
  const flight = (x: { at: number; b: number; k: number }, t: number): T.Vector3 | null => {
    const top = barAt(x.b).add(V(0, 0.4, 0)), a = t - x.at, open = (x.at > OPEN + 0.4 && x.at < 8.1) || (x.at > LOCK + 0.4 && x.at < GUST);
    if (a > 0) { const u = a / 0.8; if (u > 1) return null; const lock = x.at === 8.5 || x.at === 11.5; if (lock) return null; const e = V(top.x * 1.25, 0.13, 3.6); return top.clone().lerp(e, u).add(V(0, 4 * 0.42 * u * (1 - u), 0)); }
    if (!open) return a < -0.75 ? null : V(top.x, top.y - a * 4 + 5.5 * a * a, top.z);
    const th = Math.atan2(top.z, top.x * 0.9), c = cloth20(x.at - 0.5, HELD), hit = clothPoint(c, 0.62, th, x.at - 0.5, V(0, 0, 0)).add(V(0, DY + 0.12, 0));
    if (a < -0.5) { const q = -0.5 - a; return q > 0.6 ? null : V(hit.x, hit.y + 5 * q + 4 * q * q, hit.z); }
    const w = (a + 0.5) / 0.5; return hit.lerp(top, w).add(V(0, 4 * 0.42 * w * (1 - w), 0)).add(V(0, 0, 0.75 * Math.sin(Math.PI * w)));
  };
  // four posts hold the cloth until the big marble rolls off it
  const POSTS = [1, 3, 5, 7].map((k) => { const g = group(), p = V(Math.cos((k * TAU) / 8) * 1.42, 0, Math.sin((k * TAU) / 8) * 1.2); g.position.copy(p); s.mesh(new T.CylinderGeometry(0.028, 0.028, 1.84, 16), brass, [0, 0.92, 0], g); s.mesh(new T.CylinderGeometry(0.16, 0.18, 0.05, 32), oak, [0, 0.025, 0], g); s.mesh(ball, paint[k % 7], [0, 1.88, 0], g).scale.setScalar(0.07); return { g, p }; });
  // wax: one big honey-coloured marble rolls over the cloth, off it, and into the dominoes
  const honey = s.mesh(ball, std("#ec8200", 0.05, { clearcoat: 1, transparent: true, opacity: 0.88, envMapIntensity: 2, emissive: new T.Color("#7a3a00"), emissiveIntensity: 0.35 })); honey.scale.setScalar(0.24);
  const tiles = Array.from({ length: TILES }, (_, i) => { const g = group(); g.position.copy(tile(i)); const d = group(g); s.mesh(new T.BoxGeometry(0.04, 0.3, 0.2), paint[i % 7], [0, 0.15, 0], d); return d; });
  // the button the last domino presses, with a pipe to the pole
  const button = group(); button.position.copy(tile(TILES - 1)).add(V(0.24, 0, 0)); s.mesh(new T.CylinderGeometry(0.17, 0.19, 0.08, 40), oak, [0, 0.04, 0], button); const knob = s.mesh(new T.CylinderGeometry(0.12, 0.12, 0.1, 40), paint[0], [0, 0.12, 0], button); const bp = button.position;
  s.mesh(tube([V(bp.x + 0.17, 0.05, bp.z), V(bp.x + 0.36, 0.05, bp.z - 0.15), V(bp.x + 0.36, 0.05, 0.4), V(bp.x + 0.1, 0.05, 0), V(0.5, 0.05, 0), V(0.16, 0.05, 0)], 0.035, false, 14), brass); s.mesh(new T.TorusGeometry(0.17, 0.05, 14, 48), brass, [0, 0.05, 0]).rotation.x = Math.PI / 2;
  // eight marbles knock the ribs open, one gold marble is the lock, one starts the handle
  const knocks = Array.from({ length: N }, (_, k) => s.mesh(ball, glass[k % 7])), gold = s.mesh(ball, std("#f2b632", 0.12, { metalness: 0.95, envMapIntensity: 1.6 })), bump = s.mesh(ball, glass[0]);
  // the helter-skelter of the finished umbrella
  const TURN = 3, hel = (r: number, k: number, y = 0) => { const a = k * TAU * TURN + 0.6; return V(Math.cos(a) * r, mix(2.55, 1.02, k) + y, Math.sin(a) * r); }, line = (r: number, y = 0) => new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => hel(r, i / 89, y))), 400, 0.018, 8), rails = [line(0.37), line(0.56, 0.03)].map((g) => s.mesh(g, brass)), sleepers = Array.from({ length: 10 }, (_, i) => { const p = hel(0.56, i / 9, -0.02); return s.mesh(tube([V(0, p.y, 0), p], 0.012, false, 6), brass); }), riders = Array.from({ length: 6 }, (_, i) => s.mesh(ball, glass[(i * 3) % 7]));
  const rain = rainOver(new T.InstancedMesh(new T.SphereGeometry(1, 24, 18), std("#ffffff", 0.03, { clearcoat: 1, metalness: 0.15, envMapIntensity: 1.8 }), 26), { w: 5, d: 3.4, high: 7.5, size: [0.07, 0.1], seed: 21, bounce: 0.6, color: HUE.map((c) => new T.Color(c)) }); s.root.add(rain.mesh);

  const w = s.world(); w.focus = (_, c) => c.position.distanceTo(V(0, 1.4, 0.7));
  w.update = (t, cam) => {
    const ch = (f: (x: typeof CAM[number]) => number) => key(t, CAM.map((x) => [x[0], f(x)] as [number, number])), wind = seg(t, GUST - 0.1, GUST + 0.5) * (1 - seg(t, 17.6, 18.4)); cam.fov = 37; cam.position.set(ch((x) => x[1][0]), ch((x) => x[1][1]) + [POLE, OPEN, HANDLE].reduce((a, h) => a + (t < h ? 0 : Math.exp(-7 * (t - h)) * Math.sin(38 * (t - h))), 0) * 0.03, ch((x) => x[1][2])); cam.lookAt(ch((x) => x[2][0]), ch((x) => x[2][1]), ch((x) => x[2][2])); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const c = cloth20(t, HELD), sl = slip(t); u.update(old(t), c, [-0.25, 0.98], false, t); u.group.position.y = DY - 0.6 * sl; u.group.rotation.z = -0.1 * sl + 0.02 * Math.sin(t * 40) * seg(t, GUST - 0.2, GUST) * (1 - seg(t, LAUNCH - 0.1, LAUNCH));
    const waxed = seg(t, COAT + 0.1, COAT + 0.8) * (1 - seg(t, 17.6, 18.6)); u.cloth.forEach((m) => { m.roughness = mix(0.95, 0.24, waxed); m.clearcoat = waxed; });
    bars.forEach((x) => { const last = x.hits.filter((h) => h <= t).pop() ?? (x.hits.at(-1) ?? 0) - TOTAL, a = t - last; x.b.position.y = 0.23 - 0.05 * Math.exp(-9 * a) * Math.cos(30 * a); x.b.rotation.x = 0.07 * Math.exp(-6 * a) * Math.sin(34 * a); x.rings.forEach((m, i) => { const q = a - i * 0.09; m.visible = q > 0 && q < 0.5; const r = 0.16 + 0.75 * q; m.scale.set(r, r, 1); m.position.y = 0.34 + 0.5 * q; (m.material as T.MeshPhysicalMaterial).opacity = 0.85 * (1 - q / 0.5); }); });
    shots.forEach((x) => { const now = x.at < 1 && t > TOTAL - 1 ? t - TOTAL : x.at > TOTAL - 1 && t < 1 ? t + TOTAL : t, p = flight(x, now); x.m.visible = !!p; if (p) { x.m.position.copy(p); x.m.scale.setScalar(0.13 * Math.min(1, 6 * (0.8 - (now - x.at)))); } x.trail.forEach((d, i) => { const q = p && now < x.at + 0.75 ? flight(x, now - 0.03 * (i + 1)) : null; d.visible = !!q; if (q) { d.position.copy(q); d.scale.setScalar(0.04 * (1 - i / 10)); } }); });
    POSTS.forEach(({ g, p }, i) => { const down = seg(t, DROP + i * 0.03, DROP + 0.45 + i * 0.03) ** 2, up = land(t, 18.4 + i * 0.12), k = t < 10 ? 1 - down : up; g.visible = t < DROP + 0.9 || t > 18.2; const out = Math.atan2(p.x, p.z), lie = t < 10 ? seg(t, DROP + 0.5, DROP + 0.9) : 0; g.rotation.set(0, out, 0); g.rotateX(1.5 * (1 - k)); g.position.set(p.x * (1 + 1.2 * lie), -0.3 * lie, p.z * (1 + 1.2 * lie)); });
    { // the honey marble
      const r = 0.24, roll = seg(t, COAT, COAT + 0.75), x = mix(-1.36, 1.3, smooth(roll)); let p: T.Vector3 | null = null;
      if (t > COAT - 0.45 && t < COAT) { const q = COAT - t; p = V(-1.36 + 0.2 * q, 0, 0.2); p.y = clothPoint(c, 0.96, Math.PI, t, V(0, 0, 0)).y + DY + r + 5 * q + 6 * q * q; }
      else if (t >= COAT && t < DROP - 0.2) p = V(x, clothPoint(c, Math.abs(x) / 1.42, x < 0 ? Math.PI : 0, t, V(0, 0, 0)).y + DY + r, 0.2);
      else if (t >= DROP - 0.2 && t < DROP + 0.5) { const q = seg(t, DROP - 0.2, DROP + 0.2), a = V(1.3, 2.0, 0.2), b = V(-1.7, r, tile(0).z); p = a.lerp(b, q).add(V(0, 4 * 0.5 * q * (1 - q), 0)); if (t > DROP + 0.2) p.x += 0.12 * seg(t, DROP + 0.2, DROP + 0.26) - 1.5 * seg(t, DROP + 0.26, DROP + 0.5) ** 2; }
      honey.visible = !!p; if (p) { honey.position.copy(p); honey.rotation.z = -p.x / r; } }
    tiles.forEach((d, i) => { const f = seg(t, fallAt(i), fallAt(i) + 0.14) ** 2 * (i === TILES - 1 ? 1.25 : 1.18), back = land(t, 17.6 + i * 0.03); d.rotation.z = -f * (t < 10 ? 1 : 1 - back); });
    knob.position.y = 0.12 - 0.05 * seg(t, POLE - 0.06, POLE) * (1 - seg(t, POLE + 0.6, POLE + 1));
    knocks.forEach((m, k) => { const a = t - ribAt(k), th = (([0, 4, 2, 6, 1, 5, 3, 7][k]) / N) * TAU; m.visible = a > -0.5 && a < 0.7; if (!m.visible) return; const hit = clothPoint(c, 0.75, th, t, V(0, 0, 0)).add(V(0, DY + 0.1, 0)), q = Math.max(0, a); if (a < 0) m.position.set(hit.x, hit.y - 6 * a + 6 * a * a, hit.z); else { const e = clothPoint(cloth20(ribAt(k), HELD), 0.75, th, t, V(0, 0, 0)); m.position.set(e.x + Math.cos(th) * 2.4 * q, e.y + DY + 0.15 + 2.6 * q - 5.5 * q * q, e.z + Math.sin(th) * 2.4 * q); } m.scale.setScalar(0.12 * Math.min(1, (0.7 - a) * 8)); });
    { const ry = runnerY(c) + u.group.position.y - 0.4, from = barAt(3).add(V(0, 0.4, 0)), q = seg(t, 8.5, LOCK), gy = u.group.position.y, rz = u.group.rotation.z, ly = ry - gy, home = V(0.02 * Math.cos(rz) - ly * Math.sin(rz), gy + 0.02 * Math.sin(rz) + ly * Math.cos(rz), 0.13); gold.visible = t >= 8.5 && t < LAUNCH + 0.1; gold.scale.setScalar(t < LOCK ? 0.12 : 0.11 + 0.03 * Math.exp(-6 * (t - LOCK))); gold.position.copy(from.lerp(home, q)).add(V(0, 4 * 0.5 * q * (1 - q), 0)); }
    { const from = barAt(0).add(V(0, 0.4, 0)), q = seg(t, 11.5, HANDLE), o = t - HANDLE; bump.visible = t >= 11.5 && o < 0.8; bump.scale.setScalar(0.13); const at = V(-0.24, 0.85, 0.1); if (o < 0) bump.position.copy(from.lerp(at, q)).add(V(0, 4 * 0.45 * q * (1 - q), 0)); else bump.position.set(at.x - 3 * o, Math.max(0.13, at.y + 1.5 * o - 5 * o * o), at.z + o); }
    const grow = seg(t, HANDLE + 0.4, DONE + 0.1), gone = seg(t, GUST + 0.1, GUST + 0.5); [...rails, ...sleepers].forEach((m) => { m.visible = grow > 0 && gone < 1; m.position.set(-4 * gone * gone, 3 * gone * gone, 0); m.rotation.z = 2 * gone * gone; }); rails.forEach((m) => m.geometry.setDrawRange(0, Math.floor(400 * grow) * 48)); sleepers.forEach((m, i) => (m.visible = m.visible && grow > i / 9));
    riders.forEach((m, i) => { const k = ((t - DONE) / 1.5 + i / 6) % 1, born = t - DONE > (1 - i / 6) * 0 + k * 1.5 - 0.001 || t > DONE + 1.5; m.visible = t > DONE && t < GUST + 0.6 && born; m.position.copy(hel(0.465, k, 0.1)).add(V(-6 * gone * gone, 2 * gone, 0)); m.scale.setScalar(0.1 * Math.min(1, 12 * k, 12 * (1 - k))); });
    rain.mesh.position.x = 0; rain.update(t, c, DY); rain.mesh.rotation.z = 0.16 * wind;
  };
  return w;
}
