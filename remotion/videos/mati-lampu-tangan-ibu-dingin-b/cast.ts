/* Mati lampu (Tadi Apa? #1), 36 s loop: something takes Raka's hand in a power cut while Ibu is still in the kitchen (docs/horor/mati-lampu.md).
   Everything is a pure function of time; sfx.ts hangs the sounds on AT and SAID.
   signature-moment: siapa | the thumb strokes his hand */
import * as T from "three";
import type { Line } from "../../src/horor/suara.ts";
import { hash } from "../../src/blocky/lowpoly.ts";
import { material } from "../../src/horor/lorong.ts";
import { follow, noise, ss } from "../../src/horor/gerak.ts";
import type { createDapur } from "../../src/horor/ibu.ts";
import { flameTo, ibuAt, you } from "../../src/horor/ibuGerak.ts";
import { createGenggam } from "../../src/horor/genggam.ts";

export const PANJANG = 36;
/** the moments that the sound must hit too; ibu: when her own movement (ibuGerak) starts */
export const AT = { grab: 6.3, tug: 16.45, pull: 18.2, dry: 19.2, match: 20.35, ibu: 20.45, rub: [31.35, 32.25], out: 32.7, lamp: 33.1, click: 34.0, dark: 35.15, rustle: 35.4 };
export const SAID: Line[] = [
  { who: "raka", cut: [0, 1.74], at: 0.2, db: 0, say: "Bu? Mati lampu, ya?", until: 2.2 }, { who: "ibu", cut: [0.1, 3.2], at: 2.6, db: -9, say: "Iya. Ibu lagi nyari lilin.", until: 5.7 },
  { who: "raka", cut: [3.36, 4.7], at: 7.0, db: 1, say: "Ih, kaget.", until: 8.4 }, { who: "raka", cut: [5.0, 6.2], at: 8.5, db: 0, say: "Kirain apa.", until: 9.8 }, { who: "raka", cut: [7.32, 8.8], at: 12.0, db: 0, say: "Tangan Ibu dingin banget.", until: 13.7 }, { who: "raka", cut: [9.68, 10.62], at: 17.0, db: 0, say: "Lepas bentar, Bu.", until: 18.1 },
  { who: "ibu", cut: [4.7, 6.78], at: 21.3, db: -3, say: "Nah, ketemu, Ka.", until: 23.4 }, { who: "ibu", cut: [8.76, 9.4], at: 25.15, db: 0, say: "Ka...", until: 26.0 }, { who: "ibu", cut: [10.46, 12.02], at: 26.5, db: 2, say: "itu siapa yang kamu gandeng?", until: 28.4 },
];

const DOORS = [1.42, -0.8]; // the two dark bedrooms; you stop 0.58 m before the middle of each
export function createMati(set: ReturnType<typeof createDapur>) {
  const held = createGenggam(set, DOORS, false); [[-0.97, 0.32], [-0.97, 2.35], [0.97, 2.3]].forEach(([, z], i) => set.photos[i].forEach((m) => { m.position.z = z; }));
  const wet = material("bodycam", { color: "#20261f", rough: 0.05 }) as T.MeshPhysicalMaterial; wet.transparent = true; wet.opacity = 0.62; wet.clearcoat = 1;
  // drops on the floor, only on the left
  for (let i = 0; i < 44; i++) { const h = (k: number) => hash(i, k, 71), d = new T.Mesh(new T.CircleGeometry(1, 20), wet), r = 0.006 + 0.022 * h(1) ** 3; d.rotation.x = -Math.PI / 2; d.scale.set(r, r * (0.8 + 0.4 * h(2)), 1); d.position.set(-0.52 + 0.24 * (h(3) - 0.5), 0.0015 + i * 0.00002, 1.3 - 2.1 * ((i + h(4)) / 44)); d.receiveShadow = true; set.root.add(d); }
  // what its fingers leave on the back of your hand: four wet stripes in the skin itself, from the thumb side across
  const print = { value: 0 }; set.left.traverse((o) => { const m = o as T.SkinnedMesh; if (!m.isSkinnedMesh || held.it.getObjectById(m.id)) return; const mine = (m.material as T.MeshPhysicalMaterial).clone(), before = (m.material as T.Material).onBeforeCompile; m.material = mine;
    mine.onBeforeCompile = (x, gl) => { before.call(mine, x, gl); x.uniforms.uWet = print; x.vertexShader = x.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vAt;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvAt = position;");
      x.fragmentShader = x.fragmentShader.replace("#include <common>", `#include <common>\nuniform float uWet; varying vec3 vAt; float wetAt(vec3 p) { float w = 0.; for (int i = 0; i < 4; i++) { float f = float(i), e = .0007 * sin(p.x * 260. + f * 2.) + .0005 * sin(p.x * 610. + f), z = -.052 + .0235 * f + .22 * (p.x - .03) + e, tip = -.012 - .006 * sin(f * 1.7 + .6); w = max(w, smoothstep(.0082, .0052, length(vec2(max(0., tip - p.x), p.z - z)))); } return w * smoothstep(-.004, .004, p.y); }`).replace("#include <color_fragment>", "#include <color_fragment>\nfloat wet = uWet * wetAt(vAt); diffuseColor.rgb *= mix(vec3(1.), vec3(.62, .59, .62), wet);").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .06, wet);"); }; mine.customProgramCacheKey = () => "wet"; });
  // the lamp of the house
  const lamp = new T.PointLight("#ffe9c4", 4.2, 12, 1.5), bulb = new T.Mesh(new T.SphereGeometry(0.05, 24, 16), new T.MeshBasicMaterial({ color: new T.Color(3, 2.8, 2.3) })), house = new T.Group(); lamp.position.set(0.05, 2.45, 0.35); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -0.002; lamp.shadow.normalBias = 0.01; lamp.shadow.radius = 4; bulb.position.set(0.05, 2.56, 0.35); house.add(lamp, bulb, new T.HemisphereLight("#fff2dc", "#7a6240", 0.42)); house.visible = false; set.root.add(house);
  const torch: [T.Light, number][] = []; set.arms.traverse((o) => { if ((o as T.Light).isLight) torch.push([o as T.Light, (o as T.Light).intensity]); }); let glass: T.MeshBasicMaterial | null = null; set.right.traverse((o) => { const m = (o as T.Mesh).material as T.MeshBasicMaterial; if (m?.isMeshBasicMaterial) glass = m; });
  const power = (k: number) => { for (const [l, full] of torch) l.intensity = full * k * ((l as T.SpotLight).isSpotLight || !house.visible ? 1 : 0); glass?.color.set("#fff3cf").multiplyScalar(0.06 + 0.94 * k); };
  return { held, print, house, power };
}

// eyes: when, speed, yaw, pitch
const GAZE = follow(0.82, [0.02, -0.36], [[0.5, 5, -0.04, -0.3], [2.3, 4, -0.34, -0.24], [3.7, 4, 0.16, -0.32], [5.0, 5, -0.04, -0.36], [AT.grab + 0.16, 13, 0.42, -0.68], [8.7, 5, 0.38, -0.64], [10.0, 5, -0.03, -0.38], [11.6, 5, 0.06, -0.5], [13.5, 5, -0.06, -0.36], [14.8, 5, -0.5, -0.62], [AT.tug + 0.18, 9, -0.3, -0.64], [AT.pull - 0.25, 9, 0.42, -0.7], [20.65, 5, 0.03, -0.24], [24.6, 3, 0.05, -0.2], [28.95, 2, 0.5, -0.72], [AT.lamp + 0.1, 10, 0.56, -0.7], [34.1, 3, 0.52, -0.74]], PANJANG);
const TURN = follow(0.95, [0, 0], [[2.4, 4, -0.2, 0], [3.9, 4, 0.06, 0], [5.2, 4, 0, 0], [AT.grab + 0.25, 6, 0.12, 0], [10.1, 4, 0, 0], [14.9, 4, -0.5, 0], [AT.pull - 0.15, 5, 0.12, 0], [20.8, 4, 0.02, 0], [29.2, 2.5, 0.13, 0]], PANJANG);
// your held hand, added to the hanging arm
const PULL = follow(0.75, [0, 0, 0], [[AT.grab, 10, -0.045, -0.01, 0.01], [AT.grab + 0.18, 14, 0.05, 0.035, 0.05], [AT.grab + 0.6, 6, 0, 0.005, 0], [10, 4, -0.02, -0.01, 0.02], [15.9, 6, 0.13, 0.03, -0.04], [AT.tug, 14, 0.02, 0, 0.02], [AT.tug + 0.35, 6, 0.04, 0.02, 0.02], [AT.pull, 8, 0.13, 0.08, 0.11], [AT.pull + 0.38, 13, 0.01, 0.035, 0.02], [19.3, 7, 0.09, 0.06, 0.07], [19.65, 12, 0.01, 0.03, 0.02], [21, 4, 0, 0, 0], [29, 3, 0.05, 0.06, 0.06], [AT.lamp + 0.08, 14, 0.09, 0.09, 0.1], [33.6, 5, 0.07, 0.08, 0.08]], PANJANG);
// the walk: speed first, the place follows; it ends exactly at the two stops
const gait = (() => { const R = 240, leg = (from: number, to: number, a: number, b: number) => { const v = (t: number) => ss(t, a, a + 0.6) * (1 - ss(t, b - 0.3, b)), n = Math.ceil((b - a) * R), sum = [0]; for (let i = 0; i < n; i++) sum.push(sum[i] + v(a + (i + 0.5) / R)); return { a, b, v, z: (t: number) => { const p = T.MathUtils.clamp((t - a) * R, 0, n), i = Math.min(n - 1, Math.floor(p)); return from + ((to - from) * (sum[i] + (sum[i + 1] - sum[i]) * (p - i))) / sum[n]; } }; }, one = leg(4.75, 2.0, 0.9, AT.grab + 0.18), two = leg(2.0, -0.22, 10.3, 15.1); return { z: (t: number) => (t < one.b ? one.z(t) : two.z(t)), pace: (t: number) => one.v(t) + 0.8 * two.v(t) }; })();
/** when a foot of yours comes down: every half stride of the way */
export const STEPS = (() => { const out: number[] = []; let last = Math.floor(-gait.z(0) / 0.55); for (let t = 0; t < 16; t += 0.005) { const k = Math.floor(-gait.z(t) / 0.55); if (k !== last) out.push(+t.toFixed(3)); last = k; } return out; })();
const bump = (t: number, at: number, w = 0.1) => Math.exp(-(((t - at) / w) ** 2));

export function driveMati(s: ReturnType<typeof createDapur>, m: ReturnType<typeof createMati>, cam: T.PerspectiveCamera, t: number) {
  const g = m.held, [yaw, pitch] = GAZE(t), grip = ss(t, AT.grab - 0.06, AT.grab + 0.26), there = t < AT.lamp, fear = 0.3 + 0.35 * ss(t, AT.grab, AT.grab + 0.2) - 0.3 * ss(t, 7.5, 9) + 0.25 * ss(t, 18.2, 19) + 0.5 * ss(t, 26.4, 28.5);
  you(s, cam, t, { z: gait.z(t), pace: gait.pace(t), yaw, pitch, turn: TURN(t)[0], fear, start: bump(t, AT.grab + 0.22) + 0.5 * bump(t, AT.tug + 0.1) + 0.7 * bump(t, AT.pull + 0.45) + 0.8 * bump(t, AT.lamp + 0.12), back: 0.05 * (ss(t, AT.grab + 0.14, AT.grab + 0.4) - ss(t, 10.3, 11.5)) + 0.04 * ss(t, AT.lamp + 0.05, AT.lamp + 0.3) });
  const p = PULL(t); s.left.position.x += p[0]; s.left.position.y += p[1]; s.left.position.z += p[2]; s.left.rotation.z += 0.12 * grip; s.left.rotation.x -= 0.1 * grip;
  g.close(grip * (1 - 0.25 * ss(t, AT.lamp + 0.1, AT.lamp + 0.5))); if (grip < 0.02) for (let f = 0; f < 5; f++) for (let k = 0; k < 3; k++) s.palm.bend(f, k, 0.05 * noise(t * 1.2, f + 20));
  const [r0, r1] = AT.rub; g.hold(there ? ss(t, AT.grab - 0.45, AT.grab) : 0, grip + 0.03 * ss(t, AT.pull + 0.1, AT.pull + 0.4), -ss(t, r0 - 0.4, r0 - 0.05) + 2 * ss(t, r0, r1) - ss(t, r1 + 0.1, r1 + 0.4), t); m.print.value = there ? 0 : 1; const w = s.elbows();
  // Ibu is in the kitchen the whole time, but the torch must not find her before her candle does
  s.ibu.visible = t >= AT.match; const her = ibuAt(s, Math.max(0, t - AT.ibu)), lit = t >= AT.match && t < AT.out, k = lit ? ss(t, AT.match, AT.match + 0.45) * (1 - 0.8 * ss(t, AT.out - 0.3, AT.out)) : 0, air = 0.5 * bump(t, AT.ibu + 2.45, 0.3) + 0.4 * bump(t, AT.ibu + 5.95, 0.22);
  s.candle.visible = s.light.visible = s.soft.visible = lit; flameTo(s, { k: k * (1 - 0.5 * air) * (1 + 0.05 * noise(t * 5, 60)), lean: air + 0.6 * ss(t, AT.out - 0.3, AT.out) + 0.05 * noise(t * 2, 63) });
  m.house.visible = t >= AT.lamp && t < AT.dark; m.power(t < AT.click ? 1 : 0);
  return { w, her };
}
