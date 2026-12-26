/* Sample B, "belahan": the umbrella as a giant museum cutaway. The front of the cloth is glass, the metal is sliced and its cut faces are painted red, so every
   part shows how it works while it works. It opens inside the weave of the cloth and the wind throws the camera back into it (the loop). */
import * as T from "three";
import { canvasTex, hash } from "../blocky/lowpoly.ts";
import { createOutdoor } from "../blocky/outdoor.tsx";
import { createCity } from "../blocky/city.ts";
import { CATCH, COAT, DONE, DROP, GUST, HANDLE, LAUNCH, LOCK, OPEN, POLE, RIBS, SHUT, SLIP, TOTAL, cloth20, old, over, slip } from "./clock20.ts";
import { TAU, TOP, clothPoint, mix, ring, seg, smooth, type Cloth } from "./cloth.ts";
import { createUmbrella, runnerY } from "./umbrella.ts";
import type { Shot } from "./nyata.ts";

const HIGH = 30, SAME = 0.19;                                       // the weave set hangs up here, out of the field's sight; the top of its threads
const lerp3 = (a: number[], b: number[], u: number) => a.map((x, i) => mix(x, b[i], u)) as [number, number, number];
export function shotB(t: number): Shot {
  const S: [number, number, number[], number[], number[], number[], number, number][] = [
    [0, COAT, [0.75, HIGH + 1.0, 4.5], [0.45, HIGH + 0.72, 4.0], [0, HIGH + 0.02, 0.5], [0, HIGH - 0.1, 0.6], 38, 38],
    [COAT, DROP, [-0.5, HIGH + 0.95, 4.3], [-0.2, HIGH + 0.8, 3.9], [0, HIGH + 0.0, 0.5], [0, HIGH - 0.02, 0.6], 38, 38],
    [DROP, POLE, [2.9, 1.9, 8.6], [2.7, 1.6, 8.4], [0, 2.5, 0], [0, 2.0, 0], 40, 40],
    [POLE, RIBS, [2.7, 1.5, 8.4], [2.2, 1.7, 8.0], [0, 2.55, 0], [0, 2.5, 0], 40, 40],
    [RIBS, SHUT, [1.75, 2.35, 5.6], [1.0, 2.6, 5.0], [0, 3.05, 0], [0, 3.25, 0], 50, 48],
    [SHUT, LOCK, [2.4, 1.7, 8.2], [2.2, 1.6, 7.8], [0, 2.75, 0], [0, 2.7, 0], 40, 40],
    [LOCK, SLIP, [0.95, 2.55, 3.7], [0.6, 2.65, 3.3], [0.04, 2.95, 0], [0.04, 2.95, 0], 44, 44],                    // spring and latch
    [SLIP, DONE, [1.6, 1.1, 6.0], [1.2, 1.0, 5.4], [0.1, 1.75, 0], [0.12, 1.5, 0], 40, 40],                       // the bare tube slips, then the handle
    [DONE, GUST, [-3.4, 1.35, 9.6], [1.4, 1.3, 9.6], [0, 2.6, 0], [0, 2.6, 0], 37, 37],
    [GUST, 17.6, [2.1, 0.55, 7.2], [1.8, 0.5, 7.8], [0, 3.0, 0], [0.1, 3.5, 0], 50, 50],                          // from the grass, the ribs glow with strain
  ];
  if (t >= 17.6 && t < CATCH) { const u = smooth(seg(t, 17.6, CATCH)) ** 1.5; return { eye: lerp3([1.8, 7.0, 5.0], [0.3, 5.3, -0.3], u), at: lerp3([0.25, 4.7, -0.2], [0.3, 4.75, -0.72], u), fov: mix(50, 38, u) }; }
  const w = t >= CATCH ? t - TOTAL : t, s = S.find((x) => w >= x[0] && w < x[1]) ?? S[0], u = (w - s[0]) / (s[1] - s[0]), hit = [POLE, OPEN, LOCK, HANDLE, GUST + 0.18].reduce((a, h) => a + (t < h ? 0 : Math.exp(-7 * (t - h)) * Math.sin(38 * (t - h))), 0) * 0.04;
  const eye = lerp3(s[2], s[3], u); eye[1] += hit; return { eye, at: lerp3(s[4], s[5], u), fov: mix(s[6], s[7], u) };
}
const clothB = (t: number): Cloth => { const c = cloth20(t, { hold: 3.9, low: 0.4, high: 4.95 }); return t < LAUNCH ? c : { ...c, hold: 4.95 }; };   // the camera falls into the cloth up there
/** the leader lines: a name, the point it touches, where the name sits (video pixels), when */
export const LABELS: { a: number; b: number; text: string; at: (t: number) => [number, number, number]; xy: [number, number] }[] = [
  { a: 0.35, b: 1.9, text: "BENANG", at: () => [0.62, HIGH + 0.06, 1.36], xy: [820, 1330] }, { a: 1.08, b: 1.62, text: "AIR TEMBUS", at: (t) => [-0.38, HIGH - 0.3 - 5 * Math.max(0, t - 1.4) ** 2, 1.25], xy: [250, 1480] },
  { a: 2.3, b: 2.95, text: "LILIN", at: () => [-0.45, HIGH + SAME + 0.02, 1.3], xy: [230, 1430] }, { a: 2.45, b: 2.95, text: "AIR MENGGELINDING", at: (t) => { const p = bead(0, t); return [p[0], HIGH + p[1], p[2]]; }, xy: [720, 700] },
  { a: 4.3, b: 5.9, text: "TABUNG BAJA", at: () => [0.1, 1.5, 0], xy: [800, 1500] }, { a: 6.25, b: 7.9, text: "PELUNCUR", at: (t) => [0.2, runnerY(clothB(t)), 0], xy: [820, 1480] }, { a: 7.1, b: 7.9, text: "JARI-JARI", at: (t) => { const v = clothPoint(clothB(t), 0.6, Math.PI * 0.75, t, new T.Vector3()); return [v.x, v.y - 0.06, v.z]; }, xy: [230, 1400] },
  { a: 8.2, b: 8.95, text: "PELUNCUR TURUN", at: (t) => [0.2, runnerY(clothB(t)), 0], xy: [780, 1500] },
  { a: 9.15, b: 10.4, text: "PEGAS", at: (t) => [0.05, runnerY(clothB(t)) - 0.62, 0.06], xy: [250, 1500] }, { a: 9.05, b: 10.4, text: "PENGUNCI: KLIK", at: (t) => [0.17, runnerY(clothB(t)) - 0.42, 0], xy: [780, 1430] },
  { a: 12.15, b: 12.9, text: "KAYU", at: () => [0.3, 0.49, 0.1], xy: [830, 1500] },
  { a: 13.3, b: 15.8, text: "KAIN", at: () => [-1.25, 3.7, 0.3], xy: [200, 1130] }, { a: 13.6, b: 15.8, text: "JARI-JARI", at: (t) => { const v = clothPoint(clothB(t), 0.7, Math.PI * 0.25, t, new T.Vector3()); return [v.x, v.y - 0.06, v.z]; }, xy: [860, 1130] }, { a: 13.9, b: 15.8, text: "GAGANG", at: () => [0.42, 0.6, 0], xy: [820, 1480] },
  { a: 16.2, b: 16.95, text: "TEKANAN ANGIN", at: () => [-0.67, 1.76, -0.28], xy: [270, 1430] },
];
/** the drops on the wax: they land, bounce, roll to the cut edge and fall off it */
const BEADS = [[-0.05, 2.3, 0.35], [-0.55, 2.5, 0.0], [0.4, 2.62, 0.2], [-0.25, 2.8, -0.3]];
export function bead(i: number, t: number): [number, number, number] {
  const [x, at, z0] = BEADS[i], a = t - at; if (a < 0) return [x, SAME + 0.17 + 9 * a * a - 1.5 * a, z0];
  const z = z0 + 0.9 * a + 1.5 * a * a, off = Math.max(0, z - 1.36); return [x + 0.1 * a, SAME + 0.17 + 0.24 * Math.abs(Math.sin(9 * a)) * Math.exp(-5 * a) - 3 * off * off - 0.5 * off, z];
}

export function createB(gl: T.WebGLRenderer) {
  const root = new T.Group(), out = createOutdoor(gl, [0, 2, 0]), hide: T.Object3D[] = [], field = new T.Group(), macro = new T.Group(); root.add(out.rig, field, macro); macro.position.y = HIGH;
  const mesh = (g: T.BufferGeometry, m: T.Material, p: T.Object3D = field, at?: number[]) => { const x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; if (at) x.position.set(at[0], at[1], at[2]); p.add(x); return x; };
  // the field
  const soil = out.surface("grass", "#7d9150").clone(); for (const k of ["map", "normalMap", "roughnessMap"] as const) { soil[k] = soil[k]!.clone(); soil[k]!.repeat.set(30, 30); soil[k]!.needsUpdate = true; }
  const ground = mesh(new T.CircleGeometry(62, 64), soil); ground.rotation.x = -Math.PI / 2; field.add(out.grass([-6, 6, -9, 5.5], 0, 95), out.grass([-16, 16, -24, -9], 0, 16));
  for (const [x, z, r, h, c] of [[-20, -44, 22, 7, "#6f8a4c"], [16, -48, 26, 9, "#64804a"], [2, -56, 30, 12, "#7b9468"]] as [number, number, number, number, string][]) mesh(new T.SphereGeometry(r, 48, 24), new T.MeshStandardMaterial({ color: c, roughness: 0.95 }), field, [x, -r * h / 40, z]).scale.y = h / r;
  const city = createCity(); for (const [x, z, s, k] of [[-8.5, -13, 1.05, 1], [9, -16, 1.25, 2], [-13, -21, 1.3, 3], [13.5, -24, 1.4, 4], [4.6, -30, 1.3, 5], [-4.5, -33, 1.4, 6]]) { const tr = city.tree([x, 0, z], s, k) as unknown; if (tr instanceof T.Object3D) field.add(tr); }

  const umbrella = createUmbrella({ cloth: ["#f3ae17", "#ee7f1a"], hem: "#a94c0c", metal: "#cfd5db", rib: "#8fa0ae", grip: "#c98a50", cut: true, weave: 9 }, 0); field.add(umbrella.group);
  // rain in the sun: round drops, beads that run down the cloth and leave from the rib tips
  const water = new T.MeshPhysicalMaterial({ color: "#5f87a3", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.38, envMapIntensity: 2 }), RAIN = 420, rain = new T.InstancedMesh(new T.CapsuleGeometry(0.014, 0.16, 4, 8), water, RAIN), RUN = 220, run = new T.InstancedMesh(new T.SphereGeometry(0.022, 12, 8), water, RUN), CLOD = 26, clod = new T.InstancedMesh(new T.DodecahedronGeometry(0.06), new T.MeshStandardMaterial({ color: "#5a4028", roughness: 1 }), CLOD); for (const m of [rain, run, clod]) { m.frustumCulled = false; field.add(m); }
  // wind: ribbons that push from below
  const windMat = new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.8, depthWrite: false }), winds = Array.from({ length: 7 }, (_, i) => { const x = -1.5 + i * 0.5, z = 0.9 * Math.sin(i * 2.1), g = new T.Group(), path = (u: number) => new T.Vector3(x * (0.75 + 0.5 * u) - 0.9 * (1 - u) ** 2, -0.4 + 3.6 * u, z + 0.5), body = new T.Mesh(new T.BufferGeometry(), windMat), tip = new T.Mesh(new T.ConeGeometry(0.13, 0.3, 20), windMat); g.add(body, tip); field.add(g); hide.push(g); return { g, body, tip, path, d: hash(i, 1, 7) * 0.1 }; });

  // the weave, sliced at the front: each thread is a twisted yarn, its cut end is red
  const yarnTex = (a: string, b: string) => canvasTex(64, 64, (g) => { g.fillStyle = a; g.fillRect(0, 0, 64, 64); for (let i = -64; i < 128; i += 4) { g.strokeStyle = i % 8 ? b : "rgba(255,240,200,.35)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 40, 64); g.stroke(); } }, [34, 2]);
  const wet = { value: [0, 0, 0].map(() => new T.Vector3()) }, yarn = [["#f3ae17", "#b97408"], ["#ee8a1a", "#a8540a"]].map(([a, b]) => { const x = yarnTex(a, b), m = new T.MeshPhysicalMaterial({ map: x, bumpMap: x, bumpScale: 3, roughness: 0.75, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new T.Color("#ffdf9a") });
    m.onBeforeCompile = (s) => { s.uniforms.uWet = wet; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vL;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvL=position;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vL; uniform vec3 uWet[3];").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nfloat wt=0.; for(int i=0;i<3;i++){ float r=uWet[i].z; wt=max(wt,step(.01,r)*(1.-smoothstep(r*.75,r+.001,length(vL.xz-uWet[i].xy)+.05*sin(vL.x*23.)*sin(vL.z*19.)))); } diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.36,.36),wt); roughnessFactor=mix(roughnessFactor,.16,wt);"); }; return m; });
  const P = 0.25, W = 26, D = 24, FRONT = 1.3, rad = 0.108, redEnd = new T.MeshStandardMaterial({ color: "#c9202b", roughness: 0.6 });
  const wave = (n: number, u: number) => (n % 2 ? 1 : -1) * 0.075 * Math.cos((u / P) * Math.PI);
  for (let i = -W; i <= W; i++) { const x = i * P, pts = Array.from({ length: D * 3 + 1 }, (_, j) => { const z = FRONT - (j / 3) * P; return new T.Vector3(x, wave(i, (z - FRONT) + P / 2 - P / 2), z); }); if (Math.abs(i) > 17) continue; mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), D * 5, rad, 18), yarn[0], macro); const e = mesh(new T.CircleGeometry(rad * 0.99, 20), redEnd, macro, [x, pts[0].y, FRONT + 0.003]); e.castShadow = false; }
  for (let j = 0; j < D; j++) { const z = FRONT - (j + 0.5) * P + P / 2 - P; const pts = Array.from({ length: 34 * 3 + 1 }, (_, i) => { const x = -17 * P + (i / 3) * P; return new T.Vector3(x, -wave(j, x), z); }); mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 34 * 5, rad, 18), yarn[1], macro); }
  const gem = new T.MeshPhysicalMaterial({ color: "#7fb4d6", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.34, envMapIntensity: 2.4, metalness: 0.1 }), HITS = [[0.15, 0.5, 0.45], [-0.55, 1.0, 0.7], [0.6, 1.5, -0.2]], drops = HITS.map(() => mesh(new T.SphereGeometry(0.3, 40, 30), gem, macro)), seep = Array.from({ length: 5 }, () => mesh(new T.SphereGeometry(0.1, 24, 18), gem, macro)), spat = new T.InstancedMesh(new T.SphereGeometry(0.045, 12, 8), gem, 30); spat.frustumCulled = false; macro.add(spat);

  // the wax: a clear skin that a thick bead pulls over the threads, its cut edge red like every other cut
  const wax = new T.Group(), waxMat = new T.MeshPhysicalMaterial({ color: "#ffe9a8", roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.2, envMapIntensity: 1.6 }), skin = mesh(new T.BoxGeometry(1, 0.05, 7.4), waxMat, wax, [0.5, 0, 0]), cutEdge = mesh(new T.BoxGeometry(1, 0.05, 0.01), redEnd, wax, [0.5, 0, 3.705]), lip = mesh(new T.CapsuleGeometry(0.15, 7.2, 8, 24), waxMat, macro); lip.rotation.x = Math.PI / 2; wax.position.set(-4.4, SAME, FRONT - 3.68); macro.add(wax); skin.castShadow = cutEdge.castShadow = false;
  const beads = BEADS.map(() => { const m = gem.clone(); m.opacity = 0.62; m.color.set("#3f93c8"); return mesh(new T.SphereGeometry(0.17, 36, 28), m, macro); });

  const v = new T.Vector3(), q = new T.Quaternion(), M = new T.Matrix4(), one = new T.Vector3(), put = (m: T.InstancedMesh, i: number, x: number, y: number, z: number, s: number, r?: T.Quaternion) => m.setMatrixAt(i, M.compose(v.set(x, y, z), r ?? q.identity(), one.setScalar(s))), lean = new T.Quaternion();
  function update(t: number, camera: T.PerspectiveCamera) {
    const s = shotB(t), inside = t < DROP || t >= CATCH, w = t >= CATCH ? t - TOTAL : t; camera.fov = s.fov; camera.position.set(...s.eye); camera.up.set(0, 1, 0); camera.lookAt(...s.at); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); out.update(camera, t);
    macro.visible = inside; field.visible = true; umbrella.group.visible = !inside;
    if (inside) {
      const pull = seg(w, COAT - 0.05, COAT + 0.42), front = 8.8 * pull; wax.visible = lip.visible = w > COAT - 0.05; wax.scale.x = Math.max(0.01, front); lip.position.set(-4.4 + front, SAME + 0.08, FRONT - 3.68); beads.forEach((d, i) => { d.visible = w > BEADS[i][1] - 0.5; d.position.set(...bead(i, w)); });
      HITS.forEach(([x, at, z], i) => { const d = drops[i], a = w - at, soak = smooth(a / 0.75); d.visible = a > -0.6 && soak < 0.98; const fall = a < 0 ? 0.32 + 9 * a * a + 1.2 * -a : 0, sq = a < 0 ? 1.12 : mix(0.62 + ring(a, 0, 0.35), 0.12, soak); d.position.set(x, a < 0 ? fall : 0.3 * sq + 0.06, z); d.scale.set(a < 0 ? 0.92 : 1 / Math.sqrt(Math.max(0.3, sq)), sq, a < 0 ? 0.92 : 1 / Math.sqrt(Math.max(0.3, sq))); wet.value[i].set(x, z, a < 0 ? 0 : 0.22 + 0.62 * soak);
        for (let j = 0; j < 10; j++) { const an = (j / 10) * TAU + i, sp = 1.1 + hash(i, j, 3); put(spat, i * 10 + j, x + Math.cos(an) * (0.2 + sp * a), 0.2 + 2.4 * a - 7 * a * a, z + Math.sin(an) * (0.2 + sp * a), a > 0 && a < 0.4 ? 1 - a / 0.5 : 0); } }); spat.instanceMatrix.needsUpdate = true;
      seep.forEach((d, i) => { const at = 0.95 + i * 0.17, a = w - at, x = [-0.38, 0.13, -0.62, 0.38, -0.12][i], grow = smooth(a / 0.4), f = Math.max(0, a - 0.45); d.visible = a > 0; d.position.set(x, -0.16 - 0.14 * grow - 5 * f * f, 1.18); d.scale.set(grow * (1 - 0.15 * f), grow * (1.25 + f), grow * (1 - 0.15 * f)); });
      return;
    }
    const c = clothB(t), g = umbrella.group, sl = slip(t); umbrella.update(old(t), c, [-0.25, 0.98], t >= LOCK, t); g.position.y = -0.55 * sl; g.rotation.z = -0.2 * sl + 0.05 * Math.sin(Math.PI * t) * seg(t, DONE, DONE + 0.8) * (1 - seg(t, GUST - 0.3, GUST)) + 0.03 * Math.sin(t * 40) * seg(t, GUST - 0.2, GUST) * (1 - seg(t, LAUNCH - 0.05, LAUNCH));
    const blow = 0.9 * seg(t, GUST - 0.4, GUST); lean.setFromUnitVectors(new T.Vector3(0, 1, 0), one.set(-blow - 0.08, 1, 0).normalize()); const L = lean.clone();
    for (let i = 0; i < RAIN; i++) { const y = 9 * (1 - ((t * 1 + hash(i, 1, 2)) % 1)), x = -5 + 10 * hash(i, 2, 2) - (blow + 0.08) * (y - 2), z = -6 + 11 * hash(i, 3, 2), under = y < over(c, x, z, t); put(rain, i, x, y, z, under ? 0 : 1, L); }
    for (let i = 0; i < RUN; i++) { const u = (t * 0.5 + hash(i, 1, 5)) % 1, th = (Math.round(hash(i, 2, 5) * 8 - 0.5) / 8) * TAU + (hash(i, 3, 5) - 0.5) * 0.7, on = u < 0.72, r = on ? 0.12 + 0.88 * (u / 0.72) ** 1.6 : 1; clothPoint(c, r, th, t, v); const f = Math.max(0, u - 0.72) * 2, y = v.y + 0.02 - 4.9 * f * f; put(run, i, v.x + Math.cos(th) * f * 0.7, y, v.z + Math.sin(th) * f * 0.7, y > 0 && t < GUST && t > POLE ? 0.6 + 0.6 * hash(i, 4, 5) : 0); }
    for (let i = 0; i < CLOD; i++) { const a = t - POLE, an = hash(i, 1, 9) * TAU, sp = 0.6 + 1.6 * hash(i, 2, 9), y = (1.6 + 2.4 * hash(i, 3, 9)) * a - 6 * a * a; put(clod, i, Math.cos(an) * (0.15 + sp * a), Math.max(0.03, y), Math.sin(an) * (0.15 + sp * a), a > 0 && t < RIBS ? 0.5 + hash(i, 4, 9) : 0); }
    for (const m of [rain, run, clod]) m.instanceMatrix.needsUpdate = true;
    winds.forEach((x) => { const u = seg(t, GUST - 0.3 + x.d, GUST + 0.16 + x.d), on = t > GUST - 0.3 && t < GUST + 0.75; x.g.visible = on && u > 0.05; if (!x.g.visible) return; const a = Math.max(0, u - 0.62), pts = Array.from({ length: 10 }, (_, i) => x.path(mix(a, u, i / 9))); x.body.geometry.dispose(); x.body.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.045, 8); x.tip.position.copy(pts[9]); x.tip.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), pts[9].clone().sub(pts[8]).normalize()); });
    windMat.opacity = 0.8 * (1 - seg(t, GUST + 0.45, GUST + 0.75));
  }
  return { root, hide, update, env: out.env, envPower: 0.8, fog: new T.FogExp2(out.haze, 0.0055), focus: (t: number, cam: T.Camera) => cam.position.distanceTo(t < DROP || t >= CATCH ? v.set(0, HIGH, 0.9) : v.set(0, t >= SLIP && t < DONE ? 1.1 : TOP - 1.3, 0)) };
}
