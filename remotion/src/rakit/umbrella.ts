/* The detailed umbrella of samples A (cinematic) and B (cutaway): cloth with a real weave and wrinkles, ribs with hinges, stretchers, a runner, a notched crown,
   a spring and a J handle. With `cut` the metal is sliced open down the middle like a museum model and the front of the cloth is glass. */
import * as T from "three";
import { materialMaps } from "../ricks3/proctex.ts";
import { GUST, HANDLE, LAUNCH, POLE, RIBS } from "./beats.ts";
import { N, TAU, TOP, Tube, clamp, clothPoint, land, mix, ring, seg, type Cloth } from "./cloth.ts";

const RAD = 26, ANG = 14;
export const runnerY = (c: Cloth) => mix(1.9, mix(3.28, 3.75, c.flip), c.open.reduce((a, b) => a + b, 0) / N);
const tmp = new T.Vector3();

/** cloth is never smooth when it hangs: broad creases that iron out as the ribs pull it tight */
export function point(c: Cloth, r: number, th: number, t: number, out: T.Vector3) {
  clothPoint(c, r, th, t, out);
  const f = (((th / TAU) * N) % N + N) % N, k = Math.floor(f), open = clamp(mix(c.open[k], c.open[(k + 1) % N], f - k)), w = (1 - 0.86 * open) * r;
  const a = Math.sin(th * 3 + r * 9 + 1.3) * 0.055 + Math.sin(th * 7 - r * 6) * 0.03 + Math.sin(th * 13 + r * 17) * 0.014;
  return out.set(out.x + Math.cos(th) * a * w, out.y + a * 0.55 * w, out.z + Math.sin(th) * a * w);
}

/** lets the light of `lamp` shine through a cloth */
export function translucent(m: T.MeshStandardMaterial, lamp: { value: T.Vector3 }, power: { value: number }, warm = "#ff7a2a") {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uLamp: lamp, uPow: power, uWarm: { value: new T.Color(warm) } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; uniform vec3 uLamp,uWarm; uniform float uPow;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat d2=dot(vWp-uLamp,vWp-uLamp); totalEmissiveRadiance+=diffuseColor.rgb*uWarm*uPow/(.35+d2);");
  };
  return m;
}

export type UmbrellaLook = { cloth: [string, string]; hem: string; metal: string; rib: string; grip: string; cut?: boolean; weave?: number; lamp?: { value: T.Vector3 }; power?: { value: number } };
export function createUmbrella(o: UmbrellaLook, px: number) {
  const group = new T.Group(), parts = new T.Group(); group.add(parts);
  const mesh = (g: T.BufferGeometry, m: T.Material, p: T.Object3D = parts) => { const x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; p.add(x); return x; };
  const fab = materialMaps("fabric"), plane = new T.Plane(new T.Vector3(0, 0, -1), 0), clip = o.cut ? { clippingPlanes: [plane], clipShadows: true } : {};
  const metal = new T.MeshPhysicalMaterial({ color: o.metal, metalness: 0.92, roughness: 0.27, clearcoat: 0.3 }), ribMat = new T.MeshPhysicalMaterial({ color: o.rib, metalness: 0.75, roughness: 0.32 });
  const sliced = new T.MeshPhysicalMaterial({ color: o.metal, metalness: 0.85, roughness: 0.3, ...clip }), brass = new T.MeshPhysicalMaterial({ color: "#c99a3f", metalness: 0.9, roughness: 0.3, ...clip });
  const red = new T.MeshStandardMaterial({ color: "#d3202b", roughness: 0.55 }), inside = new T.MeshBasicMaterial({ color: "#c4202a", side: T.BackSide, ...clip });
  /** a solid that shows a red face where it is sliced: its back faces, seen through the cut, are painted flat */
  const solid = (g: T.BufferGeometry, m: T.Material, p: T.Object3D = parts) => { const x = mesh(g, m, p); if (o.cut) { const y = new T.Mesh(g, inside); p.add(y); } return x; };

  const cloth = o.cloth.map((color) => { const m = new T.MeshPhysicalMaterial({ color, map: fab.map, normalMap: fab.normalMap, normalScale: new T.Vector2(0.5, 0.5), roughness: 0.52, clearcoat: 0.35, clearcoatRoughness: 0.4, side: T.DoubleSide, sheen: 0.3 }); if (o.lamp) translucent(m, o.lamp, o.power!); return m; });
  const glass = new T.MeshPhysicalMaterial({ color: "#dff3ff", transparent: true, opacity: 0.16, roughness: 0.05, clearcoat: 1, side: T.DoubleSide, depthWrite: false });
  const front = (k: number) => !!o.cut && (k === 1 || k === 2), weave = o.weave ?? 5;
  const panels = Array.from({ length: N }, (_, k) => {
    const g = new T.PlaneGeometry(1, 1, ANG, RAD), uv = g.attributes.uv; let i = 0;
    for (let y = 0; y <= RAD; y++) for (let x = 0; x <= ANG; x++) { const th = ((k + x / ANG) / N) * TAU; uv.setXY(i++, (y / RAD) * Math.cos(th) * weave, (y / RAD) * Math.sin(th) * weave); }
    const m = mesh(g, front(k) ? glass : cloth[k % 2], group); m.castShadow = !front(k); return m; });
  const hem = new Tube(new T.MeshStandardMaterial({ color: o.hem, roughness: 0.6 }), 0.018, true); group.add(hem.mesh);
  const edges = o.cut ? [1, 3].map(() => { const e = new Tube(red, 0.036); group.add(e.mesh); return e; }) : [];
  // the frame
  const rails = o.cut ? [-0.035, 0.035] : [0], thick = o.cut ? 0.021 : 0.019;
  const ribs = Array.from({ length: N }, () => rails.map(() => new Tube(ribMat, thick))), stays = Array.from({ length: N }, () => rails.map(() => new Tube(metal, thick * 0.85)));
  ribs.concat(stays).flat().forEach((x) => parts.add(x.mesh));
  const tips = ribs.map(() => mesh(new T.CapsuleGeometry(0.036, 0.07, 6, 12), metal)), hinges = ribs.map(() => mesh(new T.CylinderGeometry(0.042, 0.042, o.cut ? 0.13 : 0.075, 14), brass)), pins = ribs.map(() => mesh(new T.SphereGeometry(0.034, 12, 10), metal));
  // shaft, spring, runner, crown, ferrule
  const R = o.cut ? 0.13 : 0.062, shaft = new T.Group(); parts.add(shaft);
  if (o.cut) {
    mesh(new T.CylinderGeometry(R, R, 1, 40, 1, true), sliced, shaft); const bore = mesh(new T.CylinderGeometry(R * 0.8, R * 0.8, 1, 40, 1, true), new T.MeshStandardMaterial({ color: "#6b7178", metalness: 0.6, roughness: 0.5, side: T.BackSide, ...clip }), shaft); bore.castShadow = false;
    for (const s of [-1, 1]) mesh(new T.BoxGeometry(R * 0.2, 1, 0.012), red, shaft).position.x = s * R * 0.9;
  } else mesh(new T.CylinderGeometry(R, R, 1, 24), metal, shaft);
  const coil = new T.CatmullRomCurve3(Array.from({ length: 240 }, (_, i) => new T.Vector3(Math.cos((i / 12) * TAU) * 0.075, i / 239, Math.sin((i / 12) * TAU) * 0.075)));
  const spring = mesh(new T.TubeGeometry(coil, 720, 0.014, 8), new T.MeshPhysicalMaterial({ color: "#f0b429", metalness: 0.7, roughness: 0.25 })); spring.visible = !!o.cut;
  const lathe = (p: [number, number][]) => new T.LatheGeometry(p.map(([x, y]) => new T.Vector2(x, y)), 40);
  const runner = new T.Group(), crown = new T.Group(), k = o.cut ? 1 : 0.62; parts.add(runner, crown);
  solid(lathe([[R, -0.3], [0.2 * k, -0.3], [0.21 * k, -0.26], [0.19 * k, -0.2], [0.19 * k, 0.02], [0.27 * k, 0.05], [0.28 * k, 0.13], [0.2 * k, 0.16], [R, 0.16], [R, -0.3]]), brass, runner);
  solid(lathe([[R, -0.12], [0.24 * k, -0.12], [0.27 * k, -0.08], [0.27 * k, 0.02], [0.2 * k, 0.05], [R, 0.06], [R, -0.12]]), brass, crown);
  const lug = new T.BoxGeometry(0.05, 0.09, 0.045); for (let i = 0; i < N; i++) for (const g of [runner, crown]) { const a = (i / N) * TAU, l = mesh(lug, metal, g); l.position.set(Math.cos(a) * 0.27 * k, g === runner ? 0.09 : -0.03, Math.sin(a) * 0.27 * k); l.rotation.y = -a; }
  const ferrule = solid(lathe([[0, 0.42], [0.02, 0.4], [0.035, 0.2], [0.06, 0.16], [0.075, 0.04], [0.16, 0.0], [0.17, -0.03], [0, -0.03]]), o.cut ? brass : metal);
  const latch = mesh(new T.BoxGeometry(0.05, 0.16, 0.06), new T.MeshPhysicalMaterial({ color: "#f0b429", metalness: 0.6, roughness: 0.3 }));
  // the J handle, turned wood with a metal collar
  const handle = new T.Group(); parts.add(handle); const wood = materialMaps("wood");
  const J = new T.CatmullRomCurve3([[0, 0.42], [0, 0.2], [0, -0.05], [0.03, -0.24], [0.15, -0.38], [0.3, -0.39], [0.42, -0.28], [0.45, -0.12]].map(([x, y]) => new T.Vector3(x, y, 0)));
  const grip = new T.MeshPhysicalMaterial({ map: wood.map, normalMap: wood.normalMap, color: o.grip, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.2 }), gr = o.cut ? 0.17 : 0.095;
  const J3 = new T.TubeGeometry(J, 80, gr, 28); mesh(J3, grip, handle); const end = mesh(new T.SphereGeometry(gr, 24, 18), grip, handle); end.position.set(0.45, -0.12, 0);
  solid(lathe([[R, 0.38], [gr * 1.12, 0.38], [gr * 1.12, 0.5], [gr * 0.9, 0.56], [R, 0.56], [R, 0.38]]), brass, handle);

  const strain = new T.Color(), cool = new T.Color(o.rib);
  /** `foot`: where the shaft stands before and after the handle is on; `locked`: the spring and the latch are in (else on the 12 s clock); `wave`: the clock of the moving cloth */
  function update(t: number, c: Cloth, foot: [number, number], locked?: boolean, wave = t) {
    panels.forEach((p, k) => { const pos = p.geometry.attributes.position as T.BufferAttribute; let i = 0;
      for (let y = 0; y <= RAD; y++) for (let x = 0; x <= ANG; x++) { point(c, y / RAD, ((k + x / ANG) / N) * TAU, wave, tmp); pos.setXYZ(i++, tmp.x, tmp.y, tmp.z); }
      pos.needsUpdate = true; p.geometry.computeVertexNormals(); });
    hem.set(Array.from({ length: 128 }, (_, i) => point(c, 1, (i / 128) * TAU, wave, new T.Vector3())));
    edges.forEach((e, i) => e.set(Array.from({ length: 16 }, (_, j) => point(c, 0.03 + 0.97 * (j / 15), ((i ? 3 : 1) / N) * TAU, wave, new T.Vector3()))));
    const go = Math.max(0, t - LAUNCH); parts.visible = t >= POLE - 0.13 && go < 0.9;
    parts.position.set(go * 6 + go * go * 3, go * 6 - go * go, -go * 2.5); parts.rotation.set(go * 1.2, go * 2, -go * 3.2);
    const up = land(t, POLE), topY = mix(0, TOP, up), bottom = mix(foot[0], foot[1], seg(t, HANDLE - 0.13, HANDLE)); shaft.scale.y = Math.max(0.01, topY - bottom); shaft.position.set(px, (topY + bottom) / 2, 0);
    ferrule.position.set(px, topY + (o.cut ? 0.05 : 0.01), 0); parts.children.filter((x) => x !== ferrule && (x as T.Mesh).geometry === ferrule.geometry).forEach((x) => x.position.copy(ferrule.position)); crown.position.set(px, topY - 0.08, 0);
    const ry = runnerY(c), showRib = t > RIBS - 0.14; runner.position.set(px, ry, 0); runner.visible = t > POLE + 0.05;
    spring.position.set(px, bottom + 0.6, 0); spring.scale.y = Math.max(0.1, ry - bottom - 0.92); latch.position.set(px + R * 1.05, ry - 0.42, 0); latch.visible = locked ?? (clamp(seg(t, 4.93, 5)) > 0.5 || !o.cut); if (o.cut) spring.visible = locked ?? true; latch.scale.x = 1 + ring(t, 5, 2);
    const cr: Cloth = { ...c, cx: px, lift: 0, held: 0, flutter: 0 }, stress = clamp(seg(t, GUST - 0.3, GUST + 0.15)) * (o.cut ? 1 : 0); ribMat.color.copy(cool).lerp(strain.set("#ff2a12"), stress * 0.9); ribMat.emissive.set("#ff2200").multiplyScalar(stress * 0.7);
    for (let k = 0; k < N; k++) { const th = (k / N) * TAU, on = showRib, tx = -Math.sin(th), tz = Math.cos(th); [tips[k], hinges[k], pins[k], ...ribs[k].map((r) => r.mesh), ...stays[k].map((r) => r.mesh)].forEach((x) => (x.visible = on)); if (!on) continue;
      const line = Array.from({ length: 13 }, (_, i) => clothPoint(cr, 0.1 + 0.9 * (i / 12), th, wave, new T.Vector3()).add(new T.Vector3(0, -0.05, 0))), mid = line[6], root = new T.Vector3(px + Math.cos(th) * 0.27 * (o.cut ? 1 : 0.62), ry + 0.1, Math.sin(th) * 0.27 * (o.cut ? 1 : 0.62));
      rails.forEach((s, j) => { const off = new T.Vector3(tx * s, 0, tz * s); ribs[k][j].set(line.map((p) => p.clone().add(off))); stays[k][j].set([root.clone().add(off), root.clone().lerp(mid, 0.5).add(off), mid.clone().add(off).add(new T.Vector3(0, -0.03, 0))]); });
      tips[k].position.copy(line[12]); tips[k].quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tmp.copy(line[12]).sub(line[11]).normalize()); hinges[k].position.copy(mid); hinges[k].quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(tx, 0, tz)); pins[k].position.copy(root); }
    const hu = seg(t, HANDLE - 0.32, HANDLE) ** 2; handle.visible = t > HANDLE - 0.32; handle.position.set(px + 3 * (1 - hu), foot[1] - 0.1 - 1.4 * (1 - hu) * hu, 1.2 * (1 - hu)); handle.rotation.set(0, 0, -3.5 * (1 - hu) + ring(t, HANDLE, 0.12));
    if (o.cut) { parts.updateWorldMatrix(true, false); plane.set(new T.Vector3(0, 0, -1), 0).applyMatrix4(parts.matrixWorld); }
  }
  return { group, parts, cloth, update };
}
