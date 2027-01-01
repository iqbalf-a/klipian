/* The old photo of "balas chat": Taipei, August 2015. The ball near the top of Taipei 101 swings about a metre in a typhoon. Only this insert uses it. The two visitors, the railing and the window are invented. Drawn in code (B105). */
import * as T from "three";
import { hash } from "../../src/blocky/lowpoly.ts";
import { TAU, std, type P3 } from "../../src/mini/alat.ts";
import { builder, type Key } from "../../src/mini/tukang.ts";
import { plate } from "../../src/mini/rinci.ts";
import { bake, batang, cat, kotak, putar, type Part } from "./bahan.ts";
import { createBola } from "./gedung.ts";
import { FOTO, SEMETER } from "./jam.ts";

export const AT: P3 = [60, 60, 60];
const rata = (c: string) => () => c, R = 0.95, Y = 2.05;
/** the swing in the photo: half a metre to each side; the widest point falls on "semeter" */
export const goyangF = (t: number) => { const u = Math.min(1, Math.max(0, (t - FOTO[0]) / 1.2)); return (0.18 + 0.32 * u) * Math.cos((TAU * (t - SEMETER)) / 1.55); };
export function createFoto(root: T.Object3D) {
  const g = new T.Group(); g.position.set(...AT); root.add(g); const M = cat(0.7), mesh = (ps: Part[], p: T.Object3D = g) => { const q = new T.Mesh(bake(ps), M); q.castShadow = q.receiveShadow = true; p.add(q); return q; }, ps: Part[] = [];
  // the shaft: a floor of tiles, round walls with a tall window, a gallery rail, steel ribs
  for (let i = 0; i < 14; i++) for (let k = 0; k < 9; k++) ps.push(kotak(0.48, 0.05, 0.48, [-3.25 + i * 0.5, -0.03, -2 + k * 0.5], rata((i + k) % 2 ? "#a89c8a" : "#c2b6a2"), undefined, 0)); ps.push(kotak(8, 6.5, 0.1, [0, 3.2, -2.5], rata("#8f8474"), undefined, 0)); for (let i = 0; i < 9; i++) ps.push(kotak(0.16, 6.5, 0.2, [-3.2 + i * 0.8, 3.2, -2.4], rata("#6e6456"), undefined, 0)); for (const y of [0.5, 3.9]) ps.push(kotak(8, 0.18, 0.24, [0, y, -2.38], rata("#6e6456"), undefined, 0));
  for (const x of [-2.4, 2.4]) { ps.push(kotak(1.3, 2.5, 0.12, [x, 2.2, -2.34], rata("#ded4c2"), undefined, 0), kotak(1.14, 2.34, 0.14, [x, 2.2, -2.33], rata("#4a5a66"), undefined, 0), kotak(0.05, 2.34, 0.18, [x, 2.2, -2.33], rata("#ded4c2"), undefined, 0), kotak(1.14, 0.05, 0.18, [x, 2.2, -2.33], rata("#ded4c2"), undefined, 0)); }
  for (const s of [-1, 1]) { ps.push(kotak(0.66, 0.08, 0.7, [s * 1.3, 0.66, 1.2], rata("#d0c4ae"))); for (const x of [1.04, 1.56]) for (const z of [0.92, 1.48]) ps.push(batang([s * x, 0, z], [s * x, 0.64, z], 0.03, "#5d554a", 8)); ps.push(batang([s * 0.99, 0.94, 0.88], [s * 1.62, 0.94, 0.88], 0.016, "#3b352e", 8)); for (const x of [1.0, 1.3, 1.6]) ps.push(batang([s * x, 0.7, 0.88], [s * x, 0.94, 0.88], 0.011, "#3b352e", 7)); } mesh(ps).userData.noLine = true;
  const M2 = std("#ffffff", 0.5, { vertexColors: true }), B = createBola(g, M, R), piston = [-1, 1].map((s) => ({ s, a: mesh([batang([0, 0, 0], [0, 0.55, 0], 0.07, "#8d8478", 12), putar([[0, 0], [0.13, 0], [0.13, 0.05], [0, 0.05]], [0, 0, 0], "#5d554a")]), b: mesh([batang([0, 0.3, 0], [0, 1, 0], 0.035, "#d8d0c0", 10)]) })); void M2;
  // a ruler on the floor under the ball: one metre, with a pointer that hangs from the ball
  mesh([kotak(1.24, 0.05, 0.2, [0, 0.03, 0.75], rata("#f4ecd8")), ...Array.from({ length: 11 }, (_, i) => kotak(0.016, 0.012, i % 5 ? 0.08 : 0.15, [-0.5 + i * 0.1, 0.06, i % 5 ? 0.8 : 0.77], rata("#2a241e"), undefined, 0))]); const papan = new T.Mesh(new T.BoxGeometry(1.0, 0.3, 0.03), [0, 1, 2, 3, 4, 5].map((i) => (i === 4 ? plate(["1 METER"], "#f4ecd8", "#2a241e", 1.0, 0.3) : std("#d8ceb8", 0.8)))); papan.position.set(0, 0.2, 0.98); papan.rotation.x = -0.25; papan.castShadow = true; g.add(papan); const jarum = mesh([batang([0, 0, 0], [0, 0.32, 0], 0.02, "#3b352e", 8, 0.03), [new T.ConeGeometry(0.05, 0.12, 12).rotateX(Math.PI).translate(0, -0.05, 0), rata("#3b352e")]]);
  // rain on the windows and a flash
  const hujan = Array.from({ length: 40 }, (_, i) => { const q = new T.Mesh(new T.BoxGeometry(0.012, 0.3, 0.01), new T.MeshBasicMaterial({ color: "#dfe6ea" })); q.rotation.z = 0.5; q.userData.i = i; g.add(q); return q; }), kilat = [-2.4, 2.4].map((x) => { const q = new T.Mesh(new T.PlaneGeometry(1.14, 2.34), new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, depthWrite: false })); q.position.set(x, 2.2, -2.25); g.add(q); return q; });
  const orang = (i: number, baju: string) => { const q = new T.Group(); q.scale.setScalar(0.7); g.add(q); return { q, play: builder("BALOK MAINAN", i, q, baju) }; }, a = orang(0, "#a9b2bd"), b = orang(3, "#d9cbb0"); [a, b].forEach(({ q }) => q.traverse((o) => (o.userData.noLine = true)));
  return { g, update(t: number) {
    g.visible = t >= FOTO[0] && t < FOTO[1]; if (!g.visible) return; const x = goyangF(t); B.set([x, Y + 0.06 * x * x, 0], [0, 5.9, 0], 1, 0.75); jarum.position.set(x, 0.14, 0.75); piston.forEach(({ s, a: p, b: q }) => { const k: P3 = [s * 1.5, 0, -0.3], e: P3 = [x + s * 0.6, Y - R * 0.62, 0], d = new T.Vector3(e[0] - k[0], e[1], 0.3), l = d.length(); for (const m of [p, q]) { m.position.set(...k); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().divideScalar(l)); } q.scale.y = l; });
    hujan.forEach((q, i) => { const u = (t * 2.6 + hash(i, 1, 341)) % 1; q.position.set((i % 2 ? 2.4 : -2.4) + 1.0 * (hash(i, 2, 341) - 0.5) - 0.3 * (u - 0.5), 3.3 - 2.2 * u, -2.22); }); const f = Math.max(0, 1 - Math.abs(t - 51.0) / 0.1) + 0.7 * Math.max(0, 1 - Math.abs(t - 51.2) / 0.07); kilat.forEach((q) => ((q.material as T.MeshBasicMaterial).opacity = 0.9 * Math.min(1, f)));
    a.play(t, [[0, [-1.2, 0.7, 1.12], 0.75, "idle"], [SEMETER - 0.12, [-1.2, 0.7, 1.12], 0.75, "duck"], [SEMETER + 0.2, [-1.34, 0.7, 1.3], 0.75, "duck", 0.1]] as Key[]); b.play(t, [[0, [1.3, 0.7, 1.15], -0.75, "hold"], [SEMETER - 0.05, [1.3, 0.7, 1.15], -0.75, "cheer"]] as Key[]);
  } };
}
