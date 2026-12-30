/* "Ke warung" (TREATMENT.md): the small builders and something big. "Kamu" only wants to go to the shop down the hill; every fix brings the next problem, until something everybody knows stands there.
   Built to the voice: jam.ts. The place is pesisir.ts, the machine kereta.ts, the shop warung.ts, the villagers ramai.ts, the old photo foto.ts. Everything below is a pure function of the time. */
import * as T from "three";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { TAU, V, clamp, land, mix, ring, seg, smooth, std, studio, type P3, type World } from "../../src/mini/alat.ts";
import { builder, lerp3, type Act, type Key, type Motion } from "../../src/mini/tukang.ts";
import { bake, batang, bola, cat, kasar, kawanan, kotak, potong, putar, type Part } from "./bahan.ts";
import { AT as BELFAST, createFoto } from "./foto.ts";
import { AMAN, BAN, BATU, BEL, CAPEK, DORONG, DUDUK, FOTO, GEDE, JAUH, JEPIT, KENCENG, MASALAH, NAIK, NYUNGSEP, PANIK, PAPAN, PAS, PEDAL, PELAN, PINJAM, POMPA, PULANG, RANTAI, REM, RODA, SAMA, SEKALI, TENGAH, TIGA, TOTAL, TUAS, TURUN, TUTUP, buka, cepat, isi, jalan, jepit, jungkir } from "./jam.ts";
import { BB, KRANK, R1, R2, R3, RB, SADEL, WB1, WB3, createKereta, mesh } from "./kereta.ts";
import { createPesisir, tinggi } from "./pesisir.ts";
import { createRamai, type Orang } from "./ramai.ts";
import { WX, createWarung, tepi } from "./warung.ts";

const MEN = 6, HIP = 0.166, UTARA = Math.PI / 2;                              // facing down the road
// ---- cameras. [from, what the places count from ("k": the machine, a number: that place on the road, "f": the old photo), eye a > b, look-at a > b, lens angle, half the width of the sun's shadow]
type Shot = [number, "k" | "f" | number, P3, P3, P3, P3, number, number];
const HOOK: [P3, P3] = [[-3.5, 1.7, 0.75], [3.0, -0.35, -0.12]], SHOTS: Shot[] = [
  [0, -3.6, HOOK[0], [-3.35, 1.67, 0.72], HOOK[1], HOOK[1], 37, 9],
  [2.6, 0, [-6, 2.6, 0.9], [15, 3.4, 0.7], [12, -1.4, 0], [33, -4.2, 0], 40, 14],
  [3.84, WX, [-3.6, 1.35, 1.7], [-3.1, 1.25, 1.4], [0, 1.25, -0.1], [0, 1.22, -0.15], 46, 5],
  [5.3, -7, [2.9, 0.42, 1.9], [2.6, 0.4, 1.7], [0, 0.34, 0], [0.2, 0.32, 0], 40, 5],
  [7.2, "k", [2.5, 1.0, 2.9], [2.3, 0.9, 2.6], [0.8, 0.34, 0], [0.82, 0.3, 0], 42, 4],
  [9.45, "k", [2.7, 0.75, 1.75], [2.9, 0.6, 1.7], [0.85, 0.27, 0], [0.9, 0.27, 0], 42, 4],
  [11.95, WX, [-2.3, 0.75, 1.5], [-2.1, 0.7, 1.35], [0, 1.1, -0.25], [0, 0.95, -0.25], 44, 5],
  [12.86, "k", [0.95, 0.24, 1.75], [0.95, 0.22, 1.55], [0.86, 0.23, 0], [0.86, 0.22, 0], 34, 3],
  [15.1, "k", [2.55, 0.55, 1.15], [2.45, 0.5, 1.05], [0.95, 0.25, 0], [0.95, 0.25, 0], 36, 3],
  [16.36, "k", [2.7, 0.85, 1.7], [2.45, 0.72, 1.5], [1.45, 0.34, 0.05], [1.5, 0.33, 0.05], 40, 3],
  [18.7, "k", [2.6, 0.95, 2.4], [3.1, 0.85, 2.2], [0.95, 0.34, 0], [1.0, 0.34, 0], 42, 4],
  [21.1, "k", [1.95, 0.5, 2.3], [1.95, 0.48, 2.2], [1.6, 0.4, 0], [1.6, 0.4, 0], 42, 4],
  [24.24, -36.8, [1.6, 0.75, 2.6], [1.9, 0.72, 2.5], [-0.2, 0.28, 0.2], [0.3, 0.26, 0.2], 44, 5],
  [25.45, "k", [2.2, 0.95, 3.3], [2.7, 0.7, 3.8], [-0.15, 0.72, 0], [-0.15, 0.9, 0], 44, 5],
  [27.55, "k", [1.2, 1.1, 5.2], [1.0, 1.05, 4.9], [0.0, 0.82, 0], [0.1, 0.82, 0], 42, 6],
  [29.5, WX, [-3.0, 0.5, -1.6], [-2.7, 0.5, -1.45], [0, 1.0, -0.3], [0, 0.9, -0.35], 44, 5],
  [30.45, "k", [1.0, 0.35, 1.75], [0.85, 0.4, 1.6], [-0.2, 1.25, 0], [-0.2, 1.34, 0], 52, 4],
  [32.15, "k", [0.85, 2.15, 0.55], [0.8, 2.1, 0.5], [-0.35, 1.62, 0], [-0.35, 1.65, 0], 44, 4],
  [33.0, -26.7, [-0.6, 0.95, 5.0], [0.9, 0.85, 3.7], [-1.5, 0.85, 0], [0.62, 0.6, 0], 44, 6],
  [35.55, "k", [2.2, 0.95, 2.9], [2.1, 0.9, 2.75], [0.62, 0.5, 0], [0.64, 0.48, 0], 43, 4],
  [37.98, "k", [0.95, 0.62, 1.95], [0.6, 0.5, 1.6], [0.35, 0.36, 0], [0.28, 0.35, 0], 42, 3],
  [40.92, "k", [0.4, 0.42, 1.6], [0.3, 0.38, 1.42], [0.25, 0.28, 0.07], [0.24, 0.29, 0.07], 38, 2],
  [43.62, "k", [0.95, 0.72, 3.9], [0.8, 0.66, 3.5], [0.45, 0.58, 0], [0.45, 0.56, 0], 43, 4],
  [46.3, WX, [-2.6, 0.32, 1.9], [-2.4, 0.3, 1.75], [0, 0.62, -0.25], [0, 0.56, -0.25], 44, 5],
  [47.32, "k", [2.4, 0.35, 1.7], [2.3, 0.32, 1.6], [0.7, 0.5, 0], [0.7, 0.48, 0], 46, 4],
  [50.4, "k", [1.12, 1.22, 0.75], [1.0, 1.2, 0.68], [0.15, 1.08, 0], [0.18, 1.08, 0], 42, 3],
  [51.95, "k", [2.3, 0.85, 2.3], [2.15, 0.8, 2.1], [1.3, 0.4, 0.1], [1.3, 0.42, 0.1], 44, 4],
  [FOTO[0], "f", [-0.75, 1.15, 4.8], [-0.5, 1.05, 4.4], [-0.06, 0.48, 0], [-0.07, 0.46, 0], 39, 4],
  [FOTO[1], "k", [2.6, 0.7, 2.2], [2.9, 0.6, 2.0], [0.5, 0.52, 0], [0.55, 0.52, 0], 42, 4],
  [61.3, "k", [2.6, 1.05, 0.65], [2.35, 1.05, 0.55], [0.35, 0.78, 0], [0.35, 0.8, 0], 40, 4],
  [62.5, WX, [-2.6, 0.85, 0.35], [-2.35, 0.75, 0.3], [0, 0.72, -0.2], [0, 0.6, -0.2], 46, 5],
  [63.95, "k", [-2.1, 1.75, 0.75], [-1.9, 1.5, 0.6], [2.6, 0.2, -0.1], [2.6, -0.1, -0.1], 46, 8],
  [65.2, "k", [2.75, 0.35, 1.0], [2.5, 0.3, 0.9], [0.35, 0.5, 0], [0.35, 0.52, 0], 46, 5],
  [66.5, "k", [1.75, 1.1, 1.2], [1.62, 1.05, 1.1], [1.0, 0.76, 0], [1.0, 0.76, 0], 44, 3],
  [68.3, "k", [1.95, 1.05, 0.95], [1.85, 0.95, 0.9], [0.85, 0.7, 0.14], [0.85, 0.66, 0.14], 46, 3],
  [69.36, "k", [1.5, 1.0, -0.42], [1.42, 0.95, -0.38], [0.95, 0.63, 0], [0.95, 0.63, 0], 36, 2],
  [70.5, 31.6, [-2.3, 1.15, 3.7], [-1.9, 1.05, 3.3], [0.35, 0.72, 0.1], [0.5, 0.72, 0.1], 48, 5],
  [74.3, "k", [-1.35, 1.5, 1.7], [-1.2, 1.45, 1.5], [0.55, 0.72, 0.1], [0.6, 0.7, 0.1], 46, 4],
  [76.95, "k", [-1.95, 0.75, 2.2], [-0.05, 0.9, 3.95], [0.42, 0.55, 0], [0.42, 0.68, 0], 44, 5],
  [80.0, WX, [-2.35, 0.75, 2.6], [-2.2, 0.68, 2.4], [-0.35, 0.45, 0.75], [-0.3, 0.5, 0.75], 42, 4],
  [81.4, WX, [-3.1, 0.62, 1.7], [-2.9, 0.6, 1.6], [0, 0.85, 0.5], [0, 0.85, 0.5], 46, 5],
  [83.0, 30.6, [2.2, 1.05, 1.1], [2.1, 1.0, 1.0], [-1.2, 0.05, 0.1], [-1.6, 0.1, 0.1], 44, 5],
  [84.24, -3.6, [-5.4, 1.15, 0.9], HOOK[0], [-1.5, 0.1, -0.5], HOOK[1], 37, 9],
];
const asal = (ref: Shot[1], t: number): P3 => (ref === "f" ? BELFAST : ref === "k" ? [jalan(t), tinggi(jalan(t)), 0] : [ref, tinggi(ref), 0]);
function shotAt(t: number) {
  let i = SHOTS.length - 1; while (t < SHOTS[i][0]) i--; const s = SHOTS[i], u = clamp((t - s[0]) / ((SHOTS[i + 1]?.[0] ?? TOTAL) - s[0])), e = i === SHOTS.length - 1 ? smooth(clamp((t - s[0]) / 1.5)) : s[0] === 76.95 ? smooth(seg(t, 76.95, BEL)) : s[0] === 2.6 ? smooth(u) : s[0] === 33.0 ? smooth(seg(t, 33.3, NYUNGSEP)) : u, o = asal(s[1], t);
  const eye = lerp3(s[2], s[3], e).map((v, k) => v + o[k]) as P3, at = lerp3(s[4], s[5], e).map((v, k) => v + o[k]) as P3;
  for (const [h, a] of [[PAPAN, 0.012], ...RODA.map((h) => [h, 0.012]), ...PEDAL.map((h) => [h, 0.008]), [GEDE, 0.05], [BATU, 0.03], [NYUNGSEP, 0.03], ...SAMA.map((h) => [h, 0.014]), [TENGAH, 0.008], [REM, 0.01], [PAS, 0.03], [TUTUP, 0.03]] as [number, number][]) if (h >= s[0]) eye[1] += ring(t, h, a);
  return { from: s[0], eye, at, fov: s[6], r: s[7] };
}

// ---- men on the ground: who stands where after each cut. [man, x, z, act, looks at x, looks at z, height over the road]. 0 is the foreman, "kamu"; whoever rides is placed by `naik`
type Put = [number, number, number, Act, number, number, number?]; type Go = [number, ...Put, number?];
const MULAI: Put = [0, -3.6, 0.1, "idle", 30, -0.2], P1 = -9.9, P2 = -30, P3x = -8, SX = -26.3;
const GO: [number, Put[], Go[]?][] = [
  [0, [MULAI], [[1.1, 0, -3.6, 0.1, "hold", 30, -0.2]]],
  [5.3, [[0, -8.75, 0.05, "idle", 20, 0], [1, -8.6, -0.62, "idle", -6, 1], [2, -7.3, -0.75, "idle", -6, 1]], [[6.55, 0, -6.75, 0.1, "duck", -4, 2], [7.0, 1, -7.5, -0.5, "hold", -6.6, 0], [7.05, 2, -6.4, -0.65, "idle", -6.6, 0]]],
  [7.2, [[0, P1 + 2.3, 0.75, "hold", P1 + 0.8, 0], [1, P1 + 0.55, -0.62, "up", P1 + 0.8, 0.1], [2, P1 + 1.15, -0.62, "up", P1 + 0.8, 0.1], [3, P1 - 0.5, 0.35, "idle", P1 + 0.6, 0]], [[RODA[1] + 0.15, 0, P1 + 2.3, 0.75, "cheer", P1 + 1.4, 1.2], [RODA[1] + 0.2, 1, P1 + 0.55, -0.62, "cheer", P1 + 0.8, 1], [RODA[1] + 0.25, 3, P1 - 0.5, 0.35, "cheer", P1 + 0.8, 1]]],
  [9.45, []],
  [16.36, [[1, -8.2 + 1.1, 0.72, "up", -8.2 + 1.6, 0], [2, -8.2 + 2.3, 0.35, "hold", -8.2 + 1.6, 0], [3, -8.2 + 2.35, -0.3, "up", -8.2 + 1.6, 0]], [[PEDAL[1] + 0.2, 1, -8.2 + 1.1, 0.72, "cheer", -6, 1.6], [PEDAL[1] + 0.15, 2, -8.2 + 2.3, 0.35, "cheer", -6, 2], [PEDAL[1] + 0.25, 3, -8.2 + 2.35, -0.3, "cheer", -6, 1.6]]],
  [18.7, []],
  [25.45, [[0, P2 + 1.35, 0.9, "hold", P2, 0], [1, P2 - 0.55, 0.75, "up", P2, 0], [2, P2 + 0.9, -0.7, "up", P2, 0], [3, P2 - 1.35, 0.35, "push", P2 - 0.9, 0]], [[26.4, 1, P2 - 0.85, 1.0, "duck", P2, 0], [GEDE + 0.3, 0, P2 + 1.35, 0.9, "cheer", P2 + 1.5, 4], [GEDE + 0.35, 1, P2 - 0.85, 1.0, "cheer", P2, 4], [GEDE + 0.4, 2, P2 + 0.9, -0.7, "cheer", P2 + 1, 4]]],
  [27.55, []],
  [33.0, [[3, SX + 1.6, -0.95, "idle", SX - 2, 0]], [[BATU + 0.2, 3, SX + 1.6, -0.95, "duck", SX - 1, 0]]],
  [35.55, [[0, P3x + 1.75, 0.75, "hold", P3x + 0.5, 0], [1, P3x - 0.15, 0.62, "up", P3x + 0.2, 0], [2, P3x + 0.55, 0.72, "up", P3x + 0.6, 0], [3, P3x + 1.35, -0.6, "up", P3x + 1, 0], [4, P3x - 0.5, -0.35, "push", P3x + 0.3, 0]], [[SAMA[1] + 0.2, 0, P3x + 1.75, 0.75, "cheer", P3x + 1.7, 3], [SAMA[1] + 0.25, 1, P3x - 0.15, 0.62, "cheer", P3x + 0.3, 3]]],
  [37.98, [[0, P3x + 1.15, 0.55, "hold", P3x + 0.4, 0], [1, P3x + 0.12, -0.42, "push", P3x + 0.15, 0], [2, P3x + 0.62, -0.45, "push", P3x + 0.5, 0], [4, P3x - 0.5, -0.35, "push", P3x + 0.3, 0]], [[RANTAI[1] + 0.12, 1, P3x + 0.12, -0.42, "cheer", P3x + 0.4, 2], [RANTAI[1] + 0.2, 2, P3x + 0.62, -0.45, "cheer", P3x + 0.6, 2], [RANTAI[1] + 0.2, 0, P3x + 1.15, 0.55, "cheer", P3x + 1, 2]]],
  [40.92, []], [43.62, []],
  [51.95, [[0, P3x + 2.0, 0.55, "hold", P3x + 1.2, 0.1], [3, P3x + 1.0, 0.36, "hold", P3x + 1.06, 0], [4, P3x - 0.45, -0.25, "push", P3x + 0.3, 0]], [[BAN + 0.05, 3, P3x + 0.95, 0.4, "duck", P3x + 1.06, 0], [POMPA[3] + 0.05, 0, P3x + 2.0, 0.55, "cheer", P3x + 1.8, 2], [POMPA[3] + 0.06, 3, P3x + 0.95, 0.4, "cheer", P3x + 1.3, 2]]],
  [FOTO[0], []], [FOTO[1], []],
  [80.0, [[0, WX - 0.75, 0.75, "cheer", WX, 0.75], [1, WX - 1.55, 1.05, "idle", WX - 0.7, 0.75]], [[MASALAH + 0.55, 0, WX - 0.75, 0.75, "idle", WX - 2, 2.6]]],
  [81.4, [[0, WX - 0.75, 0.75, "hold", WX, 0.75], [1, WX - 0.95, 1.25, "idle", WX, 0.8]], [[TUTUP + 0.1, 0, WX - 0.98, 0.72, "duck", WX, 0.75], [TUTUP + 0.15, 1, WX - 1.1, 1.3, "duck", WX, 0.8]]],
  [83.0, [[0, 31.1, 0.52, "idle", 25, 0]], [[83.5, 0, 30.95, 0.48, "hold", 25, 0]]],
  [84.24, [[0, -5.7, -0.25, "idle", -4, 0]], [[85.5, ...MULAI]]],
];

export function createWarungJauh(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#1f86da", low: "#d6f0fb", key: 3.3, keyColor: "#ffe9c2", keyAt: [-5, 9, 6], fill: 0.78, env: 0.36, view: { eye: [2, 2, 10], at: [0, 2, 0], fov: 39 } }), sun = s.root.children[0] as T.DirectionalLight, sky = s.root.children[3] as T.Mesh, root = s.root; sky.scale.setScalar(2.9); sky.position.set(-10, 0, -10);
  const L = createPesisir(root), K = createKereta(root), W = createWarung(root), F = createFoto(root), warga = createRamai(root, 40), M = cat(0.75);

  // the stone, the heap of sand with a shovel, tools as long as a man
  const batu = new T.Mesh(kasar(new T.IcosahedronGeometry(0.13, 2).scale(1.25, 0.95, 1.1), 0.05), std("#8f7c68", 0.92, { flatShading: true })); batu.castShadow = batu.receiveShadow = true; batu.position.set(jalan(BATU) + 0.47, tinggi(-27) + 0.05, 0); root.add(batu);
  const heap = new T.Group(); heap.position.set(SX + 0.55, tinggi(SX), 0); root.add(heap); { const G = new T.CircleGeometry(1.35, 64, 0, TAU), n = 26, p: number[] = [], ix: number[] = []; void G; for (let i = 0; i <= n; i++) for (let k = 0; k < 40; k++) { const r = (i / n) * 1.35, a = (k / 40) * TAU, w = 1 + 0.08 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5), y = 0.66 * (1 - smooth(r / 1.35)) + 0.012 * Math.sin(a * 9 + r * 22) * (r > 0.1 ? 1 : 0); p.push(r * w * Math.cos(a) * 1.1, y - 0.015, r * w * Math.sin(a) * 0.85); if (i) { const a0 = (i - 1) * 40 + k, b0 = (i - 1) * 40 + ((k + 1) % 40); ix.push(a0, b0, a0 + 40, b0, b0 + 40, a0 + 40); } } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const butir = canvasTex(512, 512, (c) => { c.fillStyle = "#f0d6a0"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { c.fillStyle = ["#d6b478", "#fff0cc", "#b9935c"][i % 3]; c.fillRect(hash(i, 1, 71) * 512, hash(i, 2, 71) * 512, 3, 3); } }); g.setAttribute("uv", new T.Float32BufferAttribute(p.filter((_, i) => i % 3 !== 1).map((v) => v * 0.8), 2)); butir.wrapS = butir.wrapT = T.RepeatWrapping; const q = new T.Mesh(g, std("#ffffff", 0.97, { map: butir, side: T.DoubleSide })); q.castShadow = q.receiveShadow = true; q.userData.noLine = true; heap.add(q); }
  mesh([batang([0.75, 0.25, -0.5], [1.05, 1.35, -0.72], 0.02, "#b67d48", 9), batang([0.95, 1.37, -0.72], [1.16, 1.35, -0.72], 0.018, "#8a5a32", 9), potong([[-0.12, 0], [0.12, 0], [0.12, 0.22], [0.02, 0.3], [-0.02, 0.3], [-0.12, 0.22]], 0.012, [0.73, 0.12, -0.49], "#8d979c", [0.18, 0, -0.27])], M, heap);
  const alat: T.Object3D[] = [], kunci = (x: number, z: number, r: number) => { const q = mesh([kotak(0.3, 0.016, 0.028, [0, 0.014, 0], "#c3cacd"), potong([[0, -0.03], [0.05, -0.04], [0.085, -0.028], [0.06, -0.012], [0.06, 0.012], [0.085, 0.028], [0.05, 0.04], [0, 0.03]], 0.018, [0.15, 0.014, 0], "#aab3b7", [Math.PI / 2, 0, 0]), putar([[0.018, -0.009], [0.036, -0.009], [0.036, 0.009], [0.018, 0.009], [0.018, -0.009]], [-0.16, 0.014, 0], "#aab3b7")], M, root); q.position.set(x, tinggi(x) + 0.02, z); q.rotation.y = r; alat.push(q); };
  kunci(P1 + 1.5, 0.95, 0.5); kunci(P3x + 0.9, 0.95, -0.4); kunci(P2 + 0.5, 1.05, 0.3);
  const kotakAlat = (x: number, z: number, r: number) => { const q = mesh([kotak(0.46, 0.18, 0.2, [0, 0.1, 0], "#2f7f9a"), kotak(0.48, 0.03, 0.22, [0, 0.2, 0], "#d9a62e"), batang([-0.16, 0.2, 0], [-0.16, 0.29, 0], 0.01, "#8d979c", 7), batang([0.16, 0.2, 0], [0.16, 0.29, 0], 0.01, "#8d979c", 7), batang([-0.18, 0.29, 0], [0.18, 0.29, 0], 0.015, "#5a3a26", 9)], M, root); q.position.set(x, tinggi(x), z); q.rotation.y = r; alat.push(q); }; kotakAlat(P1 - 0.2, -1.05, 0.3); kotakAlat(P3x + 1.9, -0.85, -0.3); kotakAlat(P2 - 1.7, -0.9, 0.2);

  // dust, smoke from the rubber, sweat
  const lunak = canvasTex(128, 128, (g) => { const d = g.createRadialGradient(64, 64, 4, 64, 64, 62); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }), debu = Array.from({ length: 40 }, () => { const q = new T.Sprite(new T.SpriteMaterial({ map: lunak, color: "#ecd7ae", transparent: true, depthWrite: false })); root.add(q); return q; });
  const keringat = kawanan(bake([bola(0.013, [0, 0, 0], "#bfeaff", [0.7, 1.25, 0.7], 8)] as Part[]), cat(0.1), 40, root, false), angin = kawanan(new T.SphereGeometry(1, 10, 8), new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false }), 40, root, false);

  // ---- the men
  const figs = Array.from({ length: MEN }, () => { const g = new T.Group(); root.add(g); return g; }), play = figs.map((g, i) => builder("BALOK MAINAN", i === 0 ? 4 : i === 4 ? 10 : i, g)), tracks: Key[][] = figs.map(() => []), away: P3 = [0, -60, 0];
  const penjualG = new T.Group(); root.add(penjualG); const penjual = builder("BALOK MAINAN", 2, penjualG, "#e87fae");
  GO.forEach(([c, puts, moves], n) => { const to = (p: Put): [P3, number, Act] => [[p[1], tinggi(p[1]) + (p[6] ?? 0), p[2]], Math.atan2(p[4] - p[1], p[5] - p[2]), p[3]]; figs.forEach((_, m) => { const tr = tracks[m], last = tr[tr.length - 1]; if (n) tr.push([c - 0.001, ...(last.slice(1, 4) as [P3, number, Act])]); const p = puts.find((q) => q[0] === m); tr.push(p ? [c, ...to(p)] : [c, away, 0, "idle"]); moves?.filter((q) => q[1] === m).forEach((q) => tr.push([q[0], ...to(q.slice(1) as unknown as Put), q[8]])); }); }); tracks.forEach((tr) => tr.push([TOTAL, ...(tr[tr.length - 1].slice(1, 4) as [P3, number, Act])]));
  [...figs, penjualG].forEach((g) => g.traverse((o) => (o.userData.noLine = true)));

  // ---- riding. A place on the machine: the point `p` of the machine that the man's height `pivot` lies on, how far he tips forward
  type Tempat = { p: P3; act: Act; motion?: Motion; tip?: number; pivot?: number; turn?: number; dunia?: boolean };
  const duduk = (p: P3, act: Act, legs = 1, tip = 0): Tempat => ({ p, act, motion: { seat: legs }, pivot: HIP - 0.035, tip }), gantung = (p: P3, tip = 0, turn = UTARA): Tempat => ({ p, act: "up", pivot: 0.455, tip, turn });
  const naik = (m: number, t: number, aP: number): Tempat | undefined => {
    const x = jalan(t), v = cepat(t);
    if (t >= 9.45 && t < 18.7 && !(t >= 11.95 && t < 12.86)) {                                 // on the plank, feet on the ground
      if (m === 0 || (m < 3 && t < 16.36)) { const lari = t < 15.1, naikT = clamp((t - DUDUK + 0.25) / 0.25), X = K.LUBANG[m]; return { p: [X, t < DUDUK ? 0.1 * (1 - naikT) : 0, 0], act: lari ? (t > 12.86 ? "idle" : t < DORONG ? "idle" : "hold") : t < CAPEK ? "idle" : t < 16.36 ? "duck" : "hold", motion: lari && v > 0.02 && t > DORONG ? { step: x / 0.24 + m * 0.5 } : undefined, tip: lari ? 0 : 0.22 * smooth(seg(t, CAPEK, CAPEK + 0.25)) + 0.03 * Math.sin(t * 9 + m) }; } return; }
    if (t >= 18.7 && t < 25.45 && m < 4) {                                                 // pedals: two men ride them round
      if (m === 1 || m === 2) return { p: K.e1.kaki(aP, m === 1 ? 1 : -1), act: t < NAIK + 0.2 ? "idle" : t > PELAN ? "duck" : "hold", pivot: 0 };
      const up = smooth(seg(t, NAIK, NAIK + 0.35)); return { p: [m ? K.LUBANG[2] : K.LUBANG[0], 0.05 * up, 0], act: t > PELAN ? "idle" : t > NAIK + 0.3 && t < 21.1 ? "sit" : "hold", motion: { seat: up } }; }
    if (t >= 27.55 && t < 35.55 && !(t >= 29.5 && t < 30.45)) {                                // on the giant wheel
      if (m === 1 || m === 2) { if (t > BATU + 0.12) { const s0 = m === 1 ? 1 : -1, u = seg(t, BATU + 0.12, BATU + 0.55), k = K.e2.kaki(aP, s0), X = jalan(BATU), a = [X + k[0] + 0.1, tinggi(X) + k[1], k[2]], b = [X + 0.5 + 0.2 * m, tinggi(X), s0 * 0.95]; return { p: [mix(a[0], b[0], u), mix(a[1], b[1], u) + 1.2 * u * (1 - u), mix(a[2], b[2], u)], act: u < 1 ? "fly" : "duck", dunia: true, turn: mix(UTARA, m === 1 ? 2.2 : 1.0, u), pivot: 0 }; } return { p: K.e2.kaki(aP, m === 1 ? 1 : -1), act: t < 32 ? "hold" : "duck", pivot: 0 }; }
      if (m === 0) { const takut = t > 30.45; if (t > BATU + 0.1) { const X = jalan(BATU), u = seg(t, BATU + 0.1, NYUNGSEP), a: P3 = [X - 0.25, tinggi(X) + 1.76, 0], b: P3 = [SX + 0.72, tinggi(SX) + 0.64, 0.22], g = Math.max(0, t - NYUNGSEP); return { p: [mix(a[0], b[0], u), mix(a[1], b[1], u ** 1.5) + 1.5 * u * (1 - u), mix(a[2], b[2], u)], act: "fly", dunia: true, tip: Math.PI * 1.02 * smooth(u) + 0.1 * Math.sin(g * 21) * Math.exp(-1.2 * g) * (g > 0 ? 1 : 0), pivot: mix(0.17, 0.16, u), motion: g > 0 ? { step: 2.5 * Math.sin(g * 9) } : { seat: 1 - seg(u, 0.1, 0.5) } }; } return duduk([-0.27, 1.708, 0], takut ? "duck" : t > JAUH + 0.2 ? "sit" : "hold", 1, takut ? 0.05 * Math.sin(t * 17) : 0); }
      return; }
    if (t >= 36.0 && t < 51.95 && t < 43.62) return;
    if ((t >= 43.62 && t < 51.95 && !(t >= 46.3 && t < 47.32)) || (t >= FOTO[1] && t < 80.0)) {            // the whole crew on two equal wheels
      const goyang: number = t >= 47.32 && t < 51.95 ? 1 : 0, g = (k: number) => goyang * 0.016 * Math.sin(t * 52 + k * 2.3), deras = smooth(seg(t, TURUN, PANIK + 0.4)) * (1 - smooth(seg(t, 70.7, PAS))), rem = t > 70.5 ? smooth(seg(t, 70.6, 70.9)) * (1 - smooth(seg(t, PAS - 0.05, PAS + 0.25))) : 0, sampai = t > PAS + 0.25, takut = goyang > 0 || t > BELUMT && t < PAS;
      const tuas = t >= 68.3 && t < PAS + 0.3;
      if (m === 0) return duduk([SADEL[0] + 0.02, SADEL[1] + 0.012 + g(0), 0], takut ? "duck" : sampai ? (t > BEL + 0.1 ? "sit" : t < 73.4 ? "sit" : "hold") : t < 46.3 || (t > KENCENG && t < 62.5) ? "sit" : "hold", 1, 0.35 * rem - 0.18 * deras * (1 - rem) + goyang * 0.07 * Math.sin(t * 47));
      if (m === 1 || m === 2) { const s0 = m === 1 ? 1 : -1; if (tuas || (t >= 66.5 && t < 68.3)) { if (t < 68.3) return m === 1 ? { p: [1.08, 0.742, 0], act: t < REM ? "hold" : "push", pivot: 0, turn: -UTARA, motion: { step: t * 9 } } : undefined; const tarik = jepit(t), z = m === 1 ? 0.2 : 0.33; return gantung([0.86, 1.075 - 0.02 - (z - 0.075) * 0.32 * tarik, z], 0.1 * Math.sin(t * 6 + m) - 0.25 * deras + 0.4 * rem); } return { p: ((q) => [q[0], q[1] + g(m), q[2]] as P3)(K.e3.kaki(aP, s0)), act: takut ? "duck" : (sampai && t > BEL) || t < 46.3 || (t > KENCENG && t < 62.5) ? "hold" : "idle", pivot: 0, tip: 0.3 * rem }; }
      if (m === 3 || m === 4) { const X = m === 3 ? -0.03 : -0.24; if (deras > 0.02 && t < PAS) return gantung([X + 0.12, 0.86, 0], 1.45 * deras - rem * 1.1 + 0.09 * Math.sin(t * 13 + m)); return duduk([X, 0.825 + g(m), 0], takut ? "duck" : t < 46.3 || (t > KENCENG && t < 62.5) || (sampai && t > BEL) ? "sit" : "hold", 1, 0.3 * rem); }
      if (m === 5 && t > 76.9) return { p: [0.80, 1.0, -0.2], act: t > BEL - 0.12 && t < BEL + 0.3 ? "push" : "idle", pivot: 0, turn: t < BEL + 0.3 ? 1.1 : 0.4 }; return; }
    if (t >= 51.95 && t < FOTO[0] && (m === 1 || m === 2)) { const y = 0.65 + K.gagang.position.y; return { ...gantung([K.pompa.position.x + (m === 1 ? -0.16 : 0.16), K.pompa.position.y + y - 0.02, K.pompa.position.z + 0.03], 0, 0), dunia: true }; }
    if (t >= 83.0 && t < 84.24 && m) { if (m === 1 || m === 2) return { p: K.e3.kaki(aP, m === 1 ? 1 : -1), act: "hold", pivot: 0 }; if (m === 5) return duduk([SADEL[0] + 0.02, SADEL[1] + 0.012, 0], "sit"); return { ...duduk([m === 3 ? -0.03 : -0.24, 0.825, 0], "sit"), turn: -UTARA }; }
  };

  // ---- villagers: beside the road, in front of the shop
  const tepian: Orang[] = [[-6.2, -1.95, 2], [-5.75, -2.0, 5], [-10.9, -2.0, 8], [-33.2, -1.98, 1], [-28.4, -2.02, 4], [-23.9, -1.9, 7], [-23.5, -1.95, 12], [-43.6, -1.95, 6], [-41.0, -2.0, 9], [-38.1, -1.98, 11], [-49.5, -1.95, 3], [-46.6, -2.0, 0], [3.4, -1.95, 5], [8.8, -1.9, 10], [16.2, -1.95, 1]].map(([x, z, c]) => ({ p: [x, 0, z] as P3, turn: 0.15 * Math.sin(x), do: "idle" as const, c })), pasar: Orang[] = [[30.6, -1.75, 3], [31.0, -2.05, 6], [31.5, -1.8, 9], [30.1, -1.95, 1], [31.8, -2.2, 14], [29.5, -1.8, 7], [28.9, -2.0, 11]].map(([x, z, c]) => ({ p: [x, 0, z] as P3, turn: Math.atan2(32 - x, -z), do: "idle" as const, c }));

  root.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && (m.geometry.type === "TubeGeometry" || m.geometry.type === "TorusGeometry")) m.userData.noLine = true; });
  const hide: T.Object3D[] = [...debu, ...L.soft, angin.m, keringat.m], w = s.world(hide), Q = new T.Quaternion(), QZ = new T.Quaternion(), Z1 = V(0, 0, 1), A = V(0, 0, 0), O = V(0, 0, 0); w.fog = new T.FogExp2("#bfe3f5", 0.0085); w.focus = (t, cam) => cam.position.distanceTo(V(...shotAt(t).at));
  const taruh = (g: T.Object3D, x: number, wb: number, angkat = 0) => { const a = tinggi(x), b = tinggi(x + wb); g.position.set(x, a + angkat, 0); g.rotation.set(0, 0, Math.atan2(b - a, wb)); };
  const jatuh = (t: number, at: number, tinggiJ: number, run = 0.26) => tinggiJ * (1 - clamp(land(t, at, run)));
  w.update = (t, cam) => {
    const v = shotAt(t), foto = t >= FOTO[0] && t < FOTO[1], x = jalan(t);
    cam.near = 0.05; cam.far = 330; cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const f = v.at; sun.target.position.set(...f); sun.position.set(f[0] - 13, f[1] + 24, f[2] + 17); sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -v.r, right: v.r, top: v.r, bottom: -v.r, near: 1, far: 75 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = 0.006 + 0.002 * v.r;
    L.update(t); W.update(t); F.update(t);

    // ---- which machine, and how it stands
    const s1 = t >= 7.2 && t < 25.45, s2 = t >= 25.45 && t < 35.55, s3 = t >= 35.55 && !foto && t < 84.24, pergi = t >= 83.0 && t < 84.24; K.k1.visible = s1; K.k2.visible = s2; K.k3.visible = s3;
    let aP = 0;
    if (s1) { taruh(K.k1, x, WB1); const r = -(x + 40) / R1; K.r1.forEach((g, i) => { g.rotation.z = r; g.position.y = R1 + jatuh(t, RODA[i], 2.6); g.visible = t > RODA[i] - 0.26; }); K.papan.position.y = jatuh(t, PAPAN, 2.4); K.papan.visible = t > PAPAN - 0.26; aP = t < 21.1 ? r + 0.9 : r; K.e1.set(aP); const p = t < 18.7 ? Math.max(jatuh(t, PEDAL[0], 1.5), 0) : 0; K.e1.g.visible = t > PEDAL[0] - 0.26; K.e1.g.position.y = p; }
    if (s2) { const j = jungkir(t); taruh(K.k2, x, 0.01); K.k2.rotation.z -= j; if (j > 0) { A.set(0.47, 0.12, 0); O.copy(A).applyAxisAngle(Z1, -j); K.k2.position.x += A.x - O.x; K.k2.position.y += A.y - O.y; }
      const r = -(x + 30) / R2; K.r2.rotation.z = r; K.r2.position.y = R2 + jatuh(t, GEDE, 3.2, 0.3); K.r2.visible = t > GEDE - 0.3; K.rb2.rotation.z = -(x + 30) / RB; aP = r + (t < 29.5 ? 0.5 : 0.8); K.e2.set(aP); }
    if (s3) { const u = isi(t), karet = t >= BAN && t < 84.3, up = karet ? K.udara(u) : 0, getar = t >= 47.32 && t < 51.95, b = getar ? 0.014 * (Math.sin(24 * x) + 0.7 * Math.sin(43 * x + 1)) : 0;
      taruh(K.k3, x, WB3, up + b); if (getar) K.k3.rotation.z += 0.012 * Math.sin(31 * x); if (pergi) { const X = 30.4 - 1.6 * (t - 83.0) - 0.35 * (t - 83.0) ** 2; K.k3.position.set(X, tinggi(X) + up, 0); K.k3.rotation.set(0, Math.PI, Math.atan2(tinggi(X - WB3) - tinggi(X), WB3), "YXZ"); aP = (X - 30) / (R3 * 3); } else K.k3.rotation.order = "XYZ";
      const r = pergi ? 3 * aP : -(x + 46) / (R3 + up), putarG = t >= 40.92 && t < 43.62 ? -0.9 * Math.max(0, t - 41.1) : 0; aP = pergi ? aP : t >= 40.92 && t < 43.62 ? putarG : r / 3; const rr = t >= 40.92 && t < 43.62 ? 3 * putarG : r;
      K.r3.forEach((g, i) => { g.rotation.z = rr; g.position.y = R3 + jatuh(t, SAMA[i], 2.2); g.visible = t > SAMA[i] - 0.26; });
      const pk = jatuh(t, TENGAH, 0.0), geser = 1 - smooth(seg(t, TENGAH - 0.36, TENGAH)); K.pedalG.visible = t > TENGAH - 0.36; K.pedalG.position.set(0.61 * geser, 0.06 * geser + 0.5 * geser * (1 - geser) + pk, 0.25 * geser); K.girB.visible = t > TENGAH - 0.05; K.girB.rotation.z = rr; K.girD.rotation.z = aP; K.e3.set(aP); K.pasangRantai(aP, smooth(seg(t, RANTAI[0], RANTAI[1])));
      K.ban.forEach((q) => { q.visible = karet; }); K.hoop.forEach((q) => { q.visible = !karet; }); if (t < BAN + 0.35) { const j = jatuh(t, BAN, 1.6); K.ban.forEach((q) => { q.visible = t > BAN - 0.26; q.position.y = 0; q.position.z = j; }); if (t > BAN - 0.26) K.udara(0); } else K.ban.forEach((q) => (q.position.z = 0));
      K.rem.visible = t > REM - 0.24; K.rem.position.y = jatuh(t, REM, 0.9, 0.24); const j = jepit(t); K.lengan.forEach((g, i) => { g.rotation.x = (i ? 1 : -1) * 0.2 * (1 - j); }); K.tuas.rotation.x = 0.3 * j; K.bel.rotation.z = t > BEL ? 0.3 * Math.exp(-4 * (t - BEL)) * Math.sin(40 * (t - BEL)) : 0; }
    { const pump = t >= 51.95 && t < FOTO[0], X = P3x + 1.3; K.pompa.visible = pump; K.pompa.position.set(X, tinggi(X), 0.62); const next = POMPA.find((a) => t < a) ?? 99, last = [...POMPA].reverse().find((a) => t >= a) ?? 0; K.gagang.position.y = -0.27 * Math.max(t > next - 0.12 ? ((t - next + 0.12) / 0.12) ** 2 : 0, last ? 1 - smooth((t - last) / 0.15) * (last === POMPA[3] ? 0.25 : 1) : 0); }
    alat.forEach((q) => (q.visible = t > 5 && t < 80)); batu.visible = heap.visible = t > 29 && t < 35.55;

    // ---- the crab
    { const n: [number, number, number, number, number][] = [[24.24, 25.45, -38.2, 2.1, 0.55], [27.55, 28.6, -29.2, 1.3, 0.8], [33.0, 35.55, -27.2, 0.0, 1.05], [43.62, 46.3, -44.8, 0.5, -0.95], [70.5, 74.3, 30.2, 0.95, 1.35], [74.3, 80, 31.6, 0, 1.1], [81.4, 83.0, 32.35, 0, 1.55], [84.24, 86.6, -2.0, 0, -0.36], [0, 2.6, -2.0, 0, -0.36]], q = n.find(([a, b]) => t >= a && t < b); K.kepiting.g.visible = !!q; if (q) { const d = q[0] === 70.5 ? 0.95 * Math.min(1.5, t - 70.5) : q[3] * (t - q[0]), X = q[2] + d; K.kepiting.g.position.set(X, tinggi(X), q[4]); K.kepiting.g.rotation.y = q[3] ? -Math.PI / 2 + 0.2 : q[0] === 33.0 ? 0.6 : q[0] === 81.4 ? 0.4 : q[0] >= 74 && q[0] < 84 ? -1.2 : 0.35; K.kepiting.set(d, (t > NYUNGSEP && t < 35.55) || (t > BEL && t < 80) ? 0.5 + 0.5 * Math.sin(t * 14) : 0.1); } }

    // ---- everybody
    root.updateMatrixWorld(true);
    figs.forEach((g, m) => { const n = naik(m, t, aP); if (!n) { g.quaternion.identity(); play[m](t, tracks[m]); g.visible = g.position.y > -20 && !foto; return; }
      const pivot = n.pivot ?? 0, q0 = n.turn ?? UTARA; g.quaternion.identity(); play[m](t, [[0, [0, 0, 0], q0, n.act]], n.motion ?? {}); g.visible = !foto; const ny = n.act === "cheer" ? 0 : g.position.y; O.set(0, -pivot, 0).applyQuaternion(QZ.setFromAxisAngle(Z1, -(n.tip ?? 0))); A.set(n.p[0] + O.x, n.p[1] + O.y + (n.motion?.step !== undefined && n.dunia ? 0 : ny), n.p[2] + O.z); Q.setFromAxisAngle(V(0, 1, 0), q0); g.quaternion.copy(QZ).multiply(Q);
      if (!n.dunia) { const k = s1 ? K.k1 : s2 ? K.k2 : K.k3; A.applyMatrix4(k.matrixWorld); g.quaternion.premultiply(k.getWorldQuaternion(Q)); } g.position.copy(A); });
    // the shopkeeper hangs on the shutter; when it is low he pushes it down
    { const y = tepi(t), notch = buka(t), turun = notch !== buka(t - 0.17), hang = y > 0.5; penjualG.visible = !foto; const p: P3 = [WX - 0.13, hang ? y - 0.44 : 0, -0.42]; penjual(t, [[0, t > TUTUP + 0.25 && t < 84.2 ? [WX - 0.32, 0, -0.42] : p, t > TUTUP + 0.25 && t < 84.2 ? -1.9 : UTARA, hang ? "up" : t > TUTUP + 0.25 ? "idle" : t > PAS && t < 81.4 ? "idle" : "pull"]]); if (hang) { penjualG.rotation.z = 0; penjualG.position.x += 0.02 * Math.sin(t * 5); if (turun) penjualG.position.y -= 0.01; } }
    warga.set(foto ? [] : [...tepian.map((o) => ({ ...o, p: [o.p[0], tinggi(o.p[0]), o.p[2]] as P3, do: (t > BATU && t < 35.55) || (t > PANIK && t < 70) ? "duck" as const : (t > JAUH && t < 29.5) || (t > KENCENG && t < 62.5) ? "cheer" as const : "idle" as const })), ...pasar.map((o, i) => ({ ...o, do: t > 70.5 && t < PAS ? "duck" as const : (t > PAS && t < 73.6) || (t > BEL && t < 80) ? (i % 2 ? "cheer" as const : "hold" as const) : t > TUTUP && t < 84.2 ? "duck" as const : "idle" as const }))]);

    // ---- sweat, wind, dust, smoke
    keringat.set(t >= CAPEK && t < 16.36 ? Array.from({ length: 18 }, (_, i) => { const u = (t * 1.5 + hash(i, 1, 81)) % 1, m = i % 3, X = x + K.LUBANG[m], sd = i % 2 ? 1 : -1; return { p: [X + 0.04 + 0.05 * u, tinggi(X) + 0.31 + 0.1 * u - 0.32 * u * u, sd * (0.06 + 0.12 * u)] as P3, s: 1 - 0.4 * u }; }) : t >= 30.45 && t < BATU ? Array.from({ length: 8 }, (_, i) => { const u = (t * 1.4 + hash(i, 1, 82)) % 1; return { p: [x - 0.2, tinggi(x) + 2.0 + 0.08 * u - 0.4 * u * u, (i % 2 ? 1 : -1) * (0.06 + 0.12 * u)] as P3, s: 1 }; }) : []);
    { const k = t >= FOTO[1] && t < 61.3 ? 0.7 * seg(t, KENCENG - 0.2, KENCENG) : t >= 65.2 && t < 66.5 ? 1 : t >= JAUH && t < 29.5 ? 0.8 : 0; angin.set(k ? Array.from({ length: 22 }, (_, i) => { const u = (t * 2.2 + hash(i, 1, 83)) % 1, X = x + 2.2 - 4.2 * u; return { p: [X, tinggi(X) + 0.15 + 1.35 * hash(i, 2, 83), 1.0 * (hash(i, 3, 83) - 0.5) - 0.5 * (i % 2)] as P3, s: [0.22 * k * Math.sin(Math.PI * u) + 1e-4, 0.0045, 0.0045] as P3 }; }) : []); }
    const H = (X: number, y = 0.03, z = 0): P3 => [X, tinggi(X) + y, z], hits: [number, P3, number, string?][] = [[RODA[0], H(P1), 0.45], [RODA[1], H(P1 + WB1), 0.45], [GEDE, H(P2), 0.8], [BATU, H(jalan(BATU) + 0.3), 0.5], [NYUNGSEP, H(SX + 0.7, 0.55, 0.2), 0.7], [SAMA[0], H(P3x), 0.45], [SAMA[1], H(P3x + WB3), 0.45], [PAS, H(31.6), 0.8], [TUTUP, H(WX - 0.1, 0.1), 1.2]], h = hits.filter(([a]) => t >= a && t < a + 0.9 && a >= v.from - 0.01).pop(), asap = t >= JEPIT && t < PAS, seret = t >= 70.5 && t < PAS + 0.4;
    debu.forEach((q, i) => { q.visible = !!h || asap || seret; if (!q.visible) return; if (h && !(seret && i % 2)) { const u = (t - h[0]) / 0.9, a = i * 2.4; q.position.set(h[1][0] + Math.cos(a) * h[2] * (0.4 + 0.75 * u), h[1][1] + 0.04 + 0.3 * u * hash(i, 1, 146) * Math.min(1, h[2]), h[1][2] + Math.sin(a) * h[2] * 0.5 * (0.5 + 0.8 * u)); q.scale.setScalar((0.1 + 0.3 * u) * Math.min(1.4, 0.5 + h[2] * 0.6)); q.material.color.set("#ecd7ae"); q.material.opacity = 0.5 * (1 - u) ** 1.4; return; }
      const u = (t * 1.6 + hash(i, 2, 147)) % 1, dekat = seret && i % 2, X = dekat ? x + WB3 + 0.1 - 1.6 * u : x + 0.98 - 0.35 * u; q.visible = (asap || !!dekat) && i < (seret ? 40 : 14) && (!dekat || t < PAS + 0.1); q.position.set(X, tinggi(X) + (dekat ? 0.05 + 0.25 * u : 0.66 + 0.25 * u), (dekat ? 0.5 : 0.12) * (hash(i, 3, 147) - 0.5)); q.scale.setScalar(dekat ? 0.12 + 0.4 * u : 0.05 + 0.18 * u); q.material.color.set(dekat ? "#ecd7ae" : "#f4f4f4"); q.material.opacity = (dekat ? 0.42 : 0.4) * (1 - u); });
  };
  return w;
}
const BELUMT = TURUN - 0.1; void AMAN; void SEKALI; void PINJAM; void PULANG; void TUAS; void BB; void KRANK; void TIGA; void PELAN;
