/* Sample G, the small world: thumb-sized builders make the umbrella on a wet pavement, between two rubber boots. Each man follows a list of places and acts. */
import * as T from "three";
import { materialMaps } from "../ricks3/proctex.ts";
import { TAU, clamp, clothPoint, land, mix, seg, smooth } from "./cloth.ts";
import { CATCH, COAT, DONE, DROP, GUST, HANDLE, LAUNCH, LOCK, OPEN, POLE, RIBS, SHUT, SLIP, TOTAL, cloth20, old, slip } from "./clock20.ts";
import { OPENED, V, rainOver, std, studio, type P3 } from "./gaya.ts";
import { createUmbrella, runnerY } from "./umbrella.ts";
import { crew, lerp3, type Key } from "./tukang.ts";
import type { World } from "./Film.tsx";

const DY = -0.4, LOW = 0.5, HELD = { hold: 0.99, low: LOW, high: 4.3, droop: 0.06, sag: 0.17 };

const SHOTS: [number, number, P3, P3, P3, P3, number][] = [
  [0, DROP, [1.7, 1.65, 6.3], [1.3, 1.5, 5.9], [0, 0.95, 0], [0, 0.95, 0], 39],
  [DROP, POLE, [1.7, 1.3, 6.2], [1.7, 1.3, 6.5], [0, 0.9, 0], [0, 1.0, 0], 39],
  [POLE, RIBS, [2.1, 1.3, 9.6], [1.7, 1.35, 9.6], [-0.1, 2.25, 0], [-0.1, 2.25, 0], 39],
  [RIBS, SHUT, [0.9, 0.75, 7.7], [1.4, 0.8, 8.1], [-0.1, 2.75, 0], [-0.1, 2.75, 0], 41],
  [SHUT, LOCK, [2.1, 1.5, 9.2], [2.0, 1.4, 8.8], [0, 2.25, 0], [0, 2.25, 0], 39],
  [LOCK, SLIP, [1.4, 1.75, 4.3], [1.1, 1.85, 3.9], [0, 2.6, 0], [0, 2.6, 0], 42],
  [SLIP, DONE, [1.6, 0.95, 6.2], [1.35, 0.9, 5.8], [0.05, 1.25, 0], [0.1, 1.15, 0], 39],
  [DONE, GUST, [2.2, 1.7, 10.4], [-1.5, 1.7, 10.4], [0, 2.45, 0], [0, 2.45, 0], 39],
  [GUST, 17.5, [1.6, 0.6, 8.6], [1.9, 0.6, 9.2], [0, 2.7, 0], [0.1, 3.0, 0], 42],
];
export function shotG(t: number) {
  if (t >= 17.5 && t < CATCH) { const u = smooth(seg(t, 17.5, CATCH)); return { eye: lerp3([1.7, 2.2, 9.2], [1.83, 1.7, 6.43], u), at: lerp3([0.1, 3.0, 0], [0, 0.95, 0], u), fov: 39 }; }
  const w = t >= CATCH ? t - TOTAL : t, s = SHOTS.find((x) => w >= x[0] && w < x[1]) ?? SHOTS[0], u = (w - s[0]) / (s[1] - s[0]), eye = lerp3(s[2], s[3], u); eye[1] += [POLE, OPEN, LOCK, HANDLE].reduce((a, h) => a + (t < h ? 0 : Math.exp(-7 * (t - h)) * Math.sin(38 * (t - h))), 0) * 0.03;
  return { eye, at: lerp3(s[4], s[5], u), fov: s[6] };
}

export function createG(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#6f95ad", low: "#dfe5e2", key: 2.7, keyAt: [-6, 8, 6], fill: 0.8, env: 0.6, view: { eye: [2, 1.75, 10.2], at: [0, 2.4, 0], fov: 39 } }), group = (p: T.Object3D = s.root) => { const g = new T.Group(); p.add(g); return g; };
  const u = createUmbrella({ cloth: ["#e2452f", "#c8331f"], hem: "#7c1c12", metal: "#cfd5db", rib: "#aeb8c0", grip: "#c98a50", weave: 7 }, 0); u.group.position.y = DY; s.root.add(u.group);
  const rubber = std("#ffc21a", 0.25, { clearcoat: 1 }), sole = std("#7a4a16", 0.6); for (const [x, z, r] of [[-3.0, -5.2, 0.25], [-1.0, -5.9, 0.1]]) { const b = group(); b.position.set(x, 0, z); b.rotation.y = r; s.mesh(new T.LatheGeometry([[0.62, 0.3], [0.66, 1], [0.64, 2], [0.78, 3.6], [0.84, 3.62], [0.84, 3.8], [0.7, 3.8], [0.6, 2]].map(([p, q]) => new T.Vector2(p, q)), 48), rubber, [0, 0, 0], b); s.mesh(new T.SphereGeometry(1, 40, 28), rubber, [0, 0.42, 0.75], b).scale.set(0.72, 0.6, 1.25); const so = s.mesh(new T.CapsuleGeometry(0.7, 1.5, 8, 30), sole, [0, 0.08, 0.65], b); so.rotation.x = Math.PI / 2; so.scale.set(1.06, 1, 0.22); }
  const con = materialMaps("concrete"), floor = s.mesh(new T.PlaneGeometry(40, 40), new T.MeshPhysicalMaterial({ map: con.map, color: "#a9b1b4", roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 })); floor.rotation.x = -Math.PI / 2;
  const { steel, plank, strip, brass, person, scaffold, crane } = crew(s);
  // the hole the pole comes out of
  const pit = s.mesh(new T.CircleGeometry(0.17, 40), new T.MeshBasicMaterial({ color: "#15181a" }), [0, 0.006, 0]); pit.rotation.x = -Math.PI / 2; const rim = s.mesh(new T.TorusGeometry(0.18, 0.022, 10, 48), steel, [0, 0.015, 0]); rim.rotation.x = Math.PI / 2;

  const men = Array.from({ length: 10 }, (_, i) => person(i));
  const ringAt = (k: number, r: number): [P3, number] => { const a = ((k + 0.5) / 8) * TAU, x = Math.cos(a) * 1.34 * r, z = Math.sin(a) * 1.12 * r; return [[x, 0, z], Math.atan2(-x, -z)]; };
  const roof = (r: number, th: number): P3 => { const p = clothPoint(OPENED, r, th, 14, V(0, 0, 0)); return [p.x, p.y + DY - 0.01, p.z]; };
  const JOB: Record<number, Key[]> = {
    2: [[5.05, [-0.92, 0.87, 0.18], 1.3, "push", 0.3], [16.7, [-1.6, 0, 1.0], 0.4, "fly", 0.6]], 3: [[5.15, [-1.35, 0.87, 0.18], 0.9, "push", 0.3], [16.8, [-2.0, 0, 0.6], 0.5, "fly", 0.6]],
    4: [[5.6, [-0.92, 1.72, 0.12], 1.3, "hold", 0.5], [SHUT, [-0.92, 1.72, 0.12], 1.3, "duck"], [LOCK, [-0.92, 1.72, 0.12], 0.6, "cheer"], [16.6, [-1.4, 0, 1.4], 0.4, "fly", 0.4]], 5: [[5.75, [-1.35, 1.72, 0.12], 1.0, "hold", 0.5], [SHUT, [-1.35, 1.72, 0.12], 1.0, "duck"], [LOCK, [-1.35, 1.72, 0.12], 0.6, "cheer"], [16.7, [-2.0, 0, 1.2], 0.4, "fly", 0.4]],
    0: [[5, [1.35, 0, 0.75], -0.6, "cheer"], [8.1, [1.75, 0.45, 1.05], -1.4, "idle", 0.3], [8.5, [1.46, 0.02, 1.05], -1.4, "cheer", 0.35], [12.1, [1.5, 0, 0.6], -0.8, "cheer"]],
    1: [[4.4, [0.35, 0, 0.62], -2.5, "pull"], [7.3, [0.6, 0, 1.0], -0.4, "cheer"], [SHUT, [0.6, 0, 1.0], -0.4, "duck"], [LOCK, [0.75, 0, 1.0], 0, "cheer"], [13.6, roof(0.45, 1.25), 0.2, "cheer", 1.0], [GUST + 0.75, [1.5, 0, 1.3], 0, "fly", 2.0]],
    6: [[4.6, [-0.3, 0, 0.62], 2.6, "pull"], [7.4, [-0.45, 0, 1.05], 0.3, "cheer"], [SHUT, [-0.45, 0, 1.05], 0.3, "duck"], [LOCK, [-0.45, 0, 1.05], 0.3, "cheer"], [10.2, [0.02, 1.15, 0.17], Math.PI, "hug", 0.4], [SLIP + 0.3, [0.02, 0.8, 0.17], Math.PI, "hug"], [SLIP + 0.6, [0.02, 0.8, 0.17], Math.PI, "hug"], [SLIP + 1, [0.02, 0, 0.17], Math.PI, "hug"], [11.8, [-0.5, 0, 0.8], 0.6, "cheer"]],
    7: [[4.8, [0.9, 0, 0.35], -1.2, "cheer"], [SHUT, [0.9, 0, 0.35], -0.9, "duck"], [LOCK, [0.9, 0, 0.35], -0.6, "cheer"], [10.35, [0.02, 1.62, 0.17], Math.PI, "hug", 0.4], [SLIP + 0.3, [0.02, 1.3, 0.17], Math.PI, "hug"], [SLIP + 0.6, [0.02, 1.3, 0.17], Math.PI, "hug"], [SLIP + 1, [0.02, 0.47, 0.17], Math.PI, "hug"], [11.85, [0.2, 0, 1.3], 0.1, "cheer", 0.3], [13.75, roof(0.72, 0.75), 0.7, "cheer", 1.0], [GUST + 0.8, [2.0, 0, 0.6], 0.2, "fly", 2.2]],
  };
  const tracks: Key[][] = Array.from({ length: 8 }, (_, k) => { const [a, r] = ringAt(k, 1), [b] = ringAt(k, 1.42); return [[0, a, r, "up"], [DROP + 0.5, b, r, "idle", 0.12], ...JOB[k], [CATCH - 0.35, a, r, "up"], [TOTAL, a, r, "up"]]; });
  // number 8 pushes the wax; number 9 is the foreman with a flag
  tracks.push([[0, [-2.1, 0, 0.3], 1.57, "push"], [COAT, [-1.38, 0.58, 0.1], 1.57, "push", 0.25], [COAT + 0.7, [0.7, 0.58, 0.1], 1.57, "push"], [DROP - 0.05, [1.95, 0, 0.5], -0.5, "cheer", 0.4], [SHUT, [1.75, 0, 0.1], -0.8, "duck"], [LOCK, [1.75, 0, 0.1], -0.8, "cheer"], [17.2, [2.4, 0, 0.2], 0, "fly", 0.5], [18.4, [-2.1, 0, 0.3], 1.57, "push"], [TOTAL, [-2.1, 0, 0.3], 1.57, "push"]]);
  tracks.push([[0, [0.25, 0, 1.95], Math.PI, "cheer"], [POLE + 0.4, [-0.75, 0, 1.75], 2.8, "hold"], [DONE, [-0.35, 0, 1.6], 0.2, "cheer"], [GUST + 0.6, [-0.9, 0, 2.0], 0.2, "duck"], [18.6, [0.25, 0, 1.95], Math.PI, "cheer"], [TOTAL, [0.25, 0, 1.95], Math.PI, "cheer"]]);
  const wax = s.mesh(new T.CapsuleGeometry(0.11, 0.42, 8, 24), std("#ffe08a", 0.35, { clearcoat: 0.6, sheen: 0.5 })); wax.rotation.x = Math.PI / 2;

  // seesaw and bolt: the lock flies into the pole
  const saw = group(); saw.position.set(1.1, 0, 1.05); const wedge = s.mesh(new T.CylinderGeometry(0.1, 0.1, 0.24, 3), steel, [0, 0.05, 0], saw); wedge.rotation.x = Math.PI / 2; const board = group(saw); board.position.y = 0.11; s.mesh(new T.BoxGeometry(0.95, 0.025, 0.22), plank, [0, 0, 0], board);
  const bolt = group(u.parts); s.mesh(new T.CylinderGeometry(0.1, 0.1, 0.065, 6), brass, [0, 0.05, 0], bolt); s.mesh(new T.CylinderGeometry(0.045, 0.045, 0.2, 20), brass, [0, -0.07, 0], bolt);
  for (let i = 0; i < 4; i++) { const x = [-1.95, -1.6, 1.55, 1.95][i], z = 1.75 - (i % 2) * 0.12, o = std("#ff5a14", 0.5); s.mesh(new T.ConeGeometry(0.06, 0.19, 20), o, [x, 0.11, z]); s.mesh(new T.CylinderGeometry(0.036, 0.046, 0.04, 20), strip, [x, 0.12, z]); s.mesh(new T.BoxGeometry(0.15, 0.015, 0.15), o, [x, 0.01, z]); }
  const wat = new T.MeshPhysicalMaterial({ color: "#8fc0dc", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.55, envMapIntensity: 2 }), rain = rainOver(new T.InstancedMesh(new T.SphereGeometry(1, 20, 14), wat, 70), { w: 5.4, d: 4.4, high: 7.5, size: [0.05, 0.075], seed: 11, bounce: 0.35 }); s.root.add(rain.mesh); for (const [x, z, r] of [[-1.7, 1.25, 0.3], [0.95, 1.85, 0.2], [2.1, 1.3, 0.3]]) s.mesh(new T.SphereGeometry(1, 28, 20), wat, [x, 0, z]).scale.set(r, r * 0.3, r * 0.8);

  const w = s.world(); w.focus = (t, c) => c.position.distanceTo(V(0, 1.2, 0.5));
  w.update = (t, cam) => {
    const v = shotG(t); cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const c = cloth20(t, HELD), sl = slip(t); u.update(old(t), c, [-0.25, 0.98], false, t); u.group.position.y = DY - 0.4 * sl; u.group.rotation.z = -0.05 * sl + 0.012 * Math.sin(t * 40) * seg(t, GUST - 0.2, GUST) * (1 - seg(t, LAUNCH - 0.1, LAUNCH));
    const waxed = seg(t, COAT + 0.1, COAT + 0.7) * (1 - seg(t, 17.6, 18.6)); u.cloth.forEach((m) => { m.roughness = mix(0.95, 0.3, waxed); m.clearcoat = waxed; m.sheen = 0.3 * (1 - waxed); });
    men.forEach((p, i) => p(t, tracks[i]));
    const wu = seg(t, COAT, COAT + 0.7), wx = t < COAT - 0.45 || t > 18 ? -1.75 : mix(-1.05, 1.03, smooth(wu)); wax.visible = t < DROP - 0.05 || t > 18.4; const lifted = t > COAT - 0.45 && t < 18; wax.position.set(wx, lifted ? clothPoint(c, Math.abs(wx) / 1.42, wx < 0 ? Math.PI : 0, t, V(0, 0, 0)).y + DY + 0.12 : 0.11, lifted ? 0.1 : 0.3); wax.rotation.z = wx * 9; wax.scale.setScalar(1 - 0.3 * wu * (t < 18 ? 1 : 0));
    scaffold(t); crane(t, seg(t, 16, 16.5) - seg(t, 18, 19.5));
    const inS = land(t, 7.75) * (1 - seg(t, 12, 12.2)); saw.visible = t > 7.62 && t < 12.2; saw.scale.setScalar(Math.max(0.01, inS)); board.rotation.z = t < 8.5 ? 0.2 : mix(0.2, -0.2, seg(t, 8.5, 8.56)) ;
    const by = runnerY(c) - 0.42, f = seg(t, 8.52, LOCK), start = V(0.68, 0.17 - DY + (t < 8.5 ? -0.09 : 0) + 0.02, 1.05), end = V(0.06, by, 0.12); bolt.visible = t > 7.75; bolt.position.copy(start).lerp(end, f).add(V(0, 4 * 0.55 * f * (1 - f), 0)); bolt.rotation.set(f * 1.57, 0, t < LOCK ? 14 * f : 0); bolt.scale.setScalar(t < 7.75 ? 0 : clamp(seg(t, 7.75, 7.9)));
    rain.update(t, c, DY);
  };
  return w;
}
