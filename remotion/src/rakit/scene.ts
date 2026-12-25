/* "Rakit Berirama" style test: a glossy plastic toy world built in code. One hero thing in the middle of a round stage, a peg doll that needs it, toy rain.
   update(t) is a pure function of the time, so any frame renders alone and the last frame runs into the first. */
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { hash } from "../blocky/lowpoly.ts";
import { N, PX, TAU, TOP, Tube, clamp, clothAt, clothPoint, key, land, mix, ring, seg, smooth, type Cloth } from "./cloth.ts";
import { BEAT, CATCH, DONE, DROP, GUST, HANDLE, LAUNCH, OPEN, POLE, RIBS, STEPS, STUCK, TOTAL} from "./beats.ts";

const RAD = 10, ANG = 10;                                           // the cells of a cloth panel
const plastic = (color: string, o: T.MeshPhysicalMaterialParameters = {}) => new T.MeshPhysicalMaterial({ color, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.22, envMapIntensity: 0.38, ...o });
export function createScene() {
  const root = new T.Group(), add = (g: T.BufferGeometry, m: T.Material, parent: T.Object3D = root) => { const x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; parent.add(x); return x; };
  const tmp = new T.Vector3(), M4 = new T.Matrix4(), Q = new T.Quaternion(), UP = new T.Vector3(0, 1, 0);

  // the stage: a drum machine you can stand on, one lamp a beat; it turns one notch per beat and one full turn per loop
  const stage = new T.Group(); root.add(stage);
  const lathe = (pts: [number, number][]) => new T.LatheGeometry(new T.SplineCurve(pts.map(([x, y]) => new T.Vector2(x, y))).getPoints(48), 72);
  add(lathe([[0, 0], [1.2, 0], [1.98, 0], [2.08, -0.05], [2.1, -0.16], [2.1, -0.5], [2.04, -0.6], [1.9, -0.62], [0, -0.62]]), plastic("#f3dfc2", { side: T.DoubleSide }), stage);
  const ringMesh = add(new T.TorusGeometry(1.72, 0.035, 12, 96), plastic("#ffb3a1"), stage); ringMesh.rotation.x = Math.PI / 2;
  const LAMPS = TOTAL / BEAT, lamps = Array.from({ length: LAMPS }, (_, k) => {
    const m = plastic("#dcc4a2", { emissive: "#000000" }), a = Math.PI / 2 - (k / LAMPS) * TAU, l = add(new RoundedBoxGeometry(0.34, 0.24, 0.12, 4, 0.05), m, stage);
    l.position.set(Math.cos(a) * 2.1, -0.32, Math.sin(a) * 2.1); l.rotation.y = Math.PI / 2 - a; return m; });

  // the cloth, its piping and the frame
  const brolly = new T.Group(), parts = new T.Group(); root.add(brolly); brolly.add(parts);
  const vinyl = [plastic("#ff4a52", { side: T.DoubleSide, roughness: 0.42 }), plastic("#f7e6cc", { side: T.DoubleSide, roughness: 0.42 })];
  const panels = Array.from({ length: N }, (_, k) => {
    const g = new T.PlaneGeometry(1, 1, ANG, RAD); return add(g, vinyl[k % 2], brolly); });
  const rim = new Tube(plastic("#d92f3c"), 0.036, true); brolly.add(rim.mesh);
  const steel = plastic("#ffc93a"), bone = plastic("#f7e8d0"), ribs = Array.from({ length: N }, () => new Tube(steel, 0.034)), props = Array.from({ length: N }, () => new Tube(bone, 0.024));
  const tips = ribs.map(() => add(new T.SphereGeometry(0.075, 20, 16), steel, parts)); ribs.concat(props).forEach((r) => parts.add(r.mesh));
  const pole = add(new T.CylinderGeometry(0.075, 0.075, 1, 24), bone, parts), knob = add(new T.SphereGeometry(0.13, 24, 18), steel, parts), runner = add(new T.CylinderGeometry(0.14, 0.14, 0.2, 24), plastic("#2f6df0"), parts);
  const handle = new T.Group(); parts.add(handle); const grip = plastic("#2f6df0");
  add(new T.CylinderGeometry(0.13, 0.13, 0.46, 24), grip, handle).position.y = 0.2; const hook = add(new T.TorusGeometry(0.24, 0.13, 20, 40, Math.PI), grip, handle); hook.rotation.z = Math.PI; hook.position.set(0.24, 0, 0);
  add(new T.SphereGeometry(0.13, 20, 16), grip, handle).position.set(0.48, 0, 0);

  // the doll: a peg body, a big head, two loose hands
  const doll = new T.Group(), head = new T.Group(); root.add(doll); doll.add(head);
  add(lathe([[0, 1.3], [0.2, 1.27], [0.36, 1.05], [0.48, 0.6], [0.56, 0.18], [0.54, 0.04], [0.4, 0], [0, 0]]), plastic("#26398c", { side: T.DoubleSide }), doll);
  for (const y of [0.55, 0.83]) { const b = add(new T.SphereGeometry(0.055, 16, 12), plastic("#ffc93a"), doll); b.position.set(0, y, y > 0.6 ? 0.435 : 0.505); }
  const skin = plastic("#ffd2a6"), ink = plastic("#2b1a22", { roughness: 0.2 }); add(new T.SphereGeometry(0.6, 48, 36), skin, head);
  const wool = plastic("#ff6a24", { roughness: 0.55, clearcoat: 0.2 }), cap = new T.Group(); head.add(cap); cap.rotation.x = -0.24; add(new T.SphereGeometry(0.64, 48, 24, 0, TAU, 0, Math.PI * 0.42), wool, cap);
  const brim = add(new T.TorusGeometry(0.61, 0.075, 16, 64), plastic("#f7e6cc", { roughness: 0.55, clearcoat: 0.2 }), cap); brim.rotation.x = Math.PI / 2; brim.position.y = 0.17; add(new T.SphereGeometry(0.13, 20, 16), brim.material as T.Material, cap).position.y = 0.7;
  const eyes = [-1, 1].map((s) => { const g = new T.Group(); g.position.set(s * 0.215, -0.03, 0.555); g.rotation.y = s * 0.36; head.add(g); add(new T.SphereGeometry(0.085, 20, 16), ink, g).scale.set(0.85, 1.25, 0.45); const w = add(new T.SphereGeometry(0.027, 10, 8), new T.MeshBasicMaterial({ color: "#fff" }), g); w.position.set(-0.02, 0.045, 0.036); return g; });
  const lids = [-1, 1].map((s) => { const l = new Tube(ink, 0.026); l.set([-1, -0.5, 0, 0.5, 1].map((u) => new T.Vector3(u * 0.1, 0.07 * (1 - u * u), 0.02))); l.mesh.position.set(s * 0.215, -0.05, 0.575); l.mesh.rotation.y = s * 0.36; head.add(l.mesh); return l.mesh; });
  for (const s of [-1, 1]) { const c = add(new T.SphereGeometry(0.09, 16, 12), plastic("#ff9d8a"), head); c.scale.set(1, 0.62, 0.3); c.position.set(s * 0.37, -0.2, 0.44); c.rotation.y = s * 0.68; }
  const mouth = new Tube(ink, 0.024), oh = add(new T.SphereGeometry(0.085, 20, 16), ink, head); head.add(mouth.mesh); oh.position.set(0, -0.27, 0.54);
  const hands = [0, 1].map(() => add(new T.SphereGeometry(0.17, 28, 20), skin));

  // toy rain: glossy beads that fall, hit whatever is there and hop off it; each bead falls once a second, on a 1/16 of the beat
  const DROPS = 110, FALL = 7.2, water = plastic("#a9e1ff", { roughness: 0.12, clearcoat: 1, envMapIntensity: 1 }), rain = new T.InstancedMesh(new T.CapsuleGeometry(0.036, 0.15, 4, 10), water, DROPS), hop = new T.InstancedMesh(new T.SphereGeometry(0.045, 10, 8), water, DROPS * 3);
  rain.castShadow = true; rain.frustumCulled = hop.frustumCulled = false; root.add(rain, hop);
  // the crumbs that burst out where a part snaps in
  const CR = 16, bursts = [[POLE, PX, TOP, 0], [OPEN, PX, TOP - 0.5, 0], [HANDLE, PX, 0.75, 0.2], [GUST + 0.18, PX, TOP - 0.4, 0]], crumbs = new T.InstancedMesh(new RoundedBoxGeometry(0.11, 0.11, 0.11, 2, 0.03), plastic("#ffffff"), CR * bursts.length);
  crumbs.frustumCulled = false; root.add(crumbs); const CC = ["#ffc93a", "#ff4a52", "#f7e6cc", "#2f6df0"].map((c) => new T.Color(c)); for (let i = 0; i < CR * bursts.length; i++) crumbs.setColorAt(i, CC[i % 4]);

  const put = (m: T.InstancedMesh, i: number, p: T.Vector3, s: number, q?: T.Quaternion) => m.setMatrixAt(i, M4.compose(p, q ?? Q.identity(), new T.Vector3(s, s, s)));

  function update(t: number, camera: T.PerspectiveCamera) {
    const c = clothAt(t), beat = t / BEAT, inBeat = (beat % 1) * BEAT, alive = t >= POLE && t < GUST;
    const bump = alive ? 0.045 * Math.exp(-inBeat * 9) : 0;          // the kick pushes the whole toy down a little

    // stage
    stage.rotation.y = -((Math.floor(beat) + seg(inBeat, BEAT - 0.13, BEAT) ** 2 + ring(inBeat, 0, 0.12)) / LAMPS) * TAU; stage.position.y = -bump * 0.6;
    lamps.forEach((m, k) => { const on = k <= Math.floor(beat), age = t - k * BEAT, col = on ? ["#4f8dff", "#b06bff", "#19d3b5", "#ffb300", "#4f8dff"][STEPS.filter((s) => s.at <= k * BEAT).length - 1] : "#dcc4a2", fade = 1 - seg(t, CATCH, TOTAL - 0.05);
      m.color.set("#dcc4a2").lerp(new T.Color(col), on ? Math.max(fade, k === 0 && t < 0.4 ? 1 : 0) : 0); m.emissive.set(col).multiplyScalar(on ? 0.9 * Math.exp(-Math.max(0, age) * 4) + 0.22 * fade : 0); });

    // cloth
    panels.forEach((p, k) => { const pos = p.geometry.attributes.position as T.BufferAttribute; let i = 0;
      for (let y = 0; y <= RAD; y++) for (let x = 0; x <= ANG; x++) { clothPoint(c, y / RAD, ((k + x / ANG) / N) * TAU, t, tmp); pos.setXYZ(i++, tmp.x, tmp.y, tmp.z); }
      pos.needsUpdate = true; p.geometry.computeVertexNormals(); });
    rim.set(Array.from({ length: 96 }, (_, i) => clothPoint(c, 1, (i / 96) * TAU, t, new T.Vector3())));

    // frame: it leaves with the wind
    const go = Math.max(0, t - LAUNCH), poleUp = land(t, POLE), hasPole = t >= POLE - 0.13 && go < 0.95, bottom = mix(-0.1, 0.78, seg(t, HANDLE - 0.13, HANDLE));
    parts.visible = hasPole; parts.position.set(go * 5.2 + go * go * 3, go * 5.5 - go * go * 1.5, -go * 1.5); parts.rotation.set(0, 0, -go * 3.4);
    const topY = mix(0, TOP, poleUp); pole.scale.y = Math.max(0.01, topY - bottom); pole.position.set(PX, (topY + bottom) / 2, 0); knob.position.set(PX, topY + 0.08, 0);
    const openAll = c.open.reduce((a, b) => a + b, 0) / N, runY = mix(1.9, mix(3.28, 3.75, c.flip), openAll); runner.position.set(PX, runY, 0); runner.visible = t > RIBS - 0.1;
    const cr: Cloth = { ...c, cx: PX, lift: 0, held: 0, flutter: 0 };
    ribs.forEach((r, k) => { const g = clamp(c.open[k]), on = g > 0.02, th = (k / N) * TAU; r.mesh.visible = props[k].mesh.visible = tips[k].visible = on; if (!on) return;
      const line = Array.from({ length: 9 }, (_, i) => clothPoint(cr, (i / 8) * g, th, t, new T.Vector3()).add(new T.Vector3(0, -0.045, 0))); r.set(line); tips[k].position.copy(line[8]);
      props[k].set([new T.Vector3(PX + 0.12 * Math.cos(th), runY, 0.12 * Math.sin(th)), new T.Vector3().lerpVectors(runner.position, line[4], 0.5), line[4]]); });
    const hu = seg(t, HANDLE - 0.3, HANDLE) ** 2; handle.visible = t > HANDLE - 0.3; handle.position.set(PX + 2.6 * (1 - hu), 0.62 + 0.9 * Math.sin(Math.PI * hu) * (1 - hu), 0.4 * (1 - hu)); handle.rotation.set(0, -0.35, -4 * (1 - hu) + ring(t, HANDLE, 0.35));

    // the finished umbrella sways round the hand that holds it
    const dance = smooth(seg(t, HANDLE + 0.1, DONE)) * (1 - seg(t, GUST - 0.35, GUST)), sway = Math.sin(Math.PI * beat / 2) * 0.085 * dance + seg(t, GUST - 0.35, GUST) * (1 - seg(t, LAUNCH, LAUNCH + 0.3)) * -0.1;
    brolly.position.set(PX, 1.05, 0); brolly.rotation.z = sway; brolly.position.y += -bump + ring(t, OPEN, 0.12);
    [...brolly.children].forEach((x) => { if (x !== parts) x.position.set(-PX, -1.05, 0); }); parts.position.x -= PX; parts.position.y -= 1.05;

    // doll
    const dx = key(t, [[POLE - 0.05, 0], [POLE + 0.3, -0.55], [LAUNCH + 0.3, -0.55], [CATCH - 0.15, 0]]), happy = seg(t, OPEN, OPEN + 0.1) * (1 - smooth(seg(t, STUCK, STUCK + 0.15)) * (1 - seg(t, HANDLE - 0.1, HANDLE))) * (1 - seg(t, GUST - 0.25, GUST)), jump = Math.abs(Math.sin(Math.PI * beat)) * 0.13 * happy + Math.sin(Math.PI * seg(t, POLE - 0.05, POLE + 0.3)) * 0.35 + Math.sin(Math.PI * seg(t, LAUNCH + 0.3, CATCH - 0.15)) * 0.3;
    const stuck = smooth(seg(t, STUCK, STUCK + 0.15)) * (1 - seg(t, HANDLE - 0.1, HANDLE)); const wet = seg(t, POLE + 0.35, POLE + 0.6) * (1 - seg(t, OPEN - 0.2, OPEN)), tired = t < POLE ? smooth(seg(t, 0.5, 1.3)) : 0, gust = seg(t, GUST - 0.1, GUST + 0.15) * (1 - seg(t, LAUNCH + 0.2, CATCH - 0.2));
    const squash = 1 - 0.07 * tired - 0.09 * wet - 0.1 * happy * Math.exp(-inBeat * 10) + ring(t, CATCH, 0.08) + ring(t, POLE, 0.1), shake = Math.sin(t * TAU * 11) * (0.018 * tired * (t < DROP ? 1 : 0) + 0.02 * wet + 0.025 * stuck);
    doll.position.set(dx + shake, jump - bump * 0.6, 0); doll.scale.set(2 - squash > 0 ? 1 + (1 - squash) * 0.6 : 1, squash, 1 + (1 - squash) * 0.6); doll.rotation.set(0, 0, -0.1 * happy * Math.sin(Math.PI * beat / 2) + 0.22 * gust + 0.13 * stuck);
    head.position.y = 1.72; head.rotation.set(-0.1 * (1 - wet) + 0.24 * wet - 0.16 * (t > LAUNCH ? seg(t, LAUNCH, LAUNCH + 0.2) * (1 - seg(t, CATCH, CATCH + 0.2)) : 0) * 2, key(t, [[POLE, 0], [POLE + 0.4, 0.22], [OPEN, 0.22], [DONE, 0.05], [GUST, 0.3], [CATCH, 0]]), 0.12 * happy * Math.sin(Math.PI * beat / 2 + 0.6));
    const blink = [0.35, 3.1, 5.9, 8.75].some((b) => Math.abs(t - b) < 0.055), wow = (t > RIBS - 0.02 && t < OPEN) || (t > GUST - 0.05 && t < CATCH - 0.1) || (t >= POLE - 0.03 && t < POLE + 0.4), glad = t >= OPEN && t < GUST - 0.05 && !(t >= STUCK && t < HANDLE), tight = (t > 0.85 && t < DROP) || (t >= STUCK && t < HANDLE) || wet > 0.5 && !wow;
    eyes.forEach((e) => { e.visible = !glad && !tight; e.scale.setScalar(wow ? 1.3 : 1); e.scale.y *= blink ? 0.12 : 1; }); lids.forEach((l) => { l.visible = glad || tight; l.rotation.z = glad ? 0 : Math.PI; });
    oh.visible = wow; oh.scale.set(1, 1.35, 0.5); mouth.mesh.visible = !wow; const cur = glad ? 0.13 : tight ? -0.06 : 0.055, wide = glad ? 0.19 : 0.12;
    mouth.set([-1, -0.5, 0, 0.5, 1].map((u) => { const x = u * wide, y = -0.26 - cur * (1 - u * u) + cur * 0.4; return new T.Vector3(x, y, Math.sqrt(0.6 ** 2 - x * x - y * y) + 0.004); }));

    // hands: hold, give up, shelter the head, dance, grip the pole, reach for the cloth
    const S = [-1, 1]; hands.forEach((h, i) => { const s = S[i], hold = new T.Vector3(s * 1.42, c.hold + 0.02 + (t < POLE ? shake * 2 : 0), 0.06), low = new T.Vector3(dx + s * 0.72, 0.62, 0.25), roof = new T.Vector3(dx + s * 0.42, 2.12, 0.42);
      const b = Math.sin(Math.PI * beat + (i ? Math.PI : 0)), party = new T.Vector3(dx + s * (0.78 + 0.05 * b), 1.0 + 0.32 * b + jump, 0.32), poleHand = new T.Vector3(PX - 0.02, 1.02, 0.12);
      const p = hold.clone().lerp(low, t < POLE + 1 ? smooth(seg(t, DROP - 0.1, DROP + 0.12)) : 1);
      p.lerp(roof, smooth(seg(t, POLE + 0.35, POLE + 0.6))).lerp(party, smooth(seg(t, OPEN - 0.15, OPEN + 0.1))); p.lerp(new T.Vector3(PX + s * 0.03 + shake, 1.05 + (i ? 0.3 : 0), 0.2), stuck); if (i) p.lerp(poleHand, smooth(seg(t, HANDLE - 0.2, HANDLE + 0.05)));
      else p.lerp(new T.Vector3(dx - 0.95, 1.75 + 0.1 * Math.sin(t * 30), 0.3), smooth(seg(t, GUST - 0.1, GUST + 0.1)));
      p.lerp(new T.Vector3(s * 1.2, 2.7, 0.2), smooth(seg(t, LAUNCH + 0.05, LAUNCH + 0.3))).lerp(hold, smooth(seg(t, CATCH - 0.18, CATCH))); h.position.copy(p); });

    // rain
    const slant = 0.95 * seg(t, GUST - 0.5, GUST) * (1 - smooth(seg(t, LAUNCH + 0.3, CATCH))); Q.setFromUnitVectors(UP, tmp.set(-slant, 1, 0).normalize()); const lean = Q.clone();
    for (let i = 0; i < DROPS; i++) { const a = hash(i, 1, 3) * TAU, d = 2.9 * Math.sqrt(hash(i, 2, 3)), x = Math.cos(a) * d, z = Math.sin(a) * d * 0.8, ph = hash(i, 3, 3), u = (t + ph) % 1, y = 7.4 - FALL * 1.55 * u;
      let hit = d < 2.05 ? 0.02 : -9; const headHit = Math.hypot(x - dx, z) < 0.55 ? 2.25 : -9; hit = Math.max(hit, headHit);
      const rr = c.held > 0.5 ? Math.hypot((x - c.cx) / 1.42, z / 1.2) : Math.hypot(x - c.cx, z) / mix(c.r0 + c.flare, 1.8, clamp(openAll)); if (rr < 1) hit = Math.max(hit, clothPoint(c, rr, Math.atan2(z, x - c.cx), t, tmp).y + 0.03);
      const when = (7.4 - hit) / (FALL * 1.55), after = u - when; put(rain, i, tmp.set(x + slant * (y - 2.5) * -1, y, z), after < 0 ? 1 : 0.0001, lean);
      for (let j = 0; j < 3; j++) { const an = a + (j - 1) * 0.9, live = after >= 0 && after < 0.26, v = after; put(hop, i * 3 + j, tmp.set(x + Math.cos(an) * v * 1.3 + slant * v * 3, hit + 2.1 * v - 8.5 * v * v, z + Math.sin(an) * v * 1.3), live ? 1 - v / 0.3 : 0.0001); } }
    rain.instanceMatrix.needsUpdate = hop.instanceMatrix.needsUpdate = true;

    bursts.forEach(([at, x, y, z], b) => { for (let i = 0; i < CR; i++) { const v = t - at, a = (i / CR) * TAU + b, sp = 2.4 + 1.8 * hash(i, b, 5), live = v >= 0 && v < 0.5; put(crumbs, b * CR + i, tmp.set(x + Math.cos(a) * sp * v, y + (1.5 + 2.6 * hash(i, b, 6)) * v - 7 * v * v, z + Math.sin(a) * sp * v), live ? 1 - (v / 0.5) ** 2 : 0.0001, new T.Quaternion().setFromEuler(new T.Euler(v * 9 + i, v * 7, i))); } }); crumbs.instanceMatrix.needsUpdate = true;

    // camera: it holds, and only answers a part with one short push
    const push = [POLE, OPEN, HANDLE, GUST + 0.18].reduce((s, at) => s + (t < at ? 0 : Math.exp(-5 * (t - at)) * 0.45), 0), yaw = Math.sin((TAU * t) / TOTAL) * 0.16;
    const dist = 19.8 - push; camera.position.set(Math.sin(yaw) * dist, 2.55, Math.cos(yaw) * dist); camera.lookAt(0.1, 2.3, 0);
  }
  return { root, update };
}
