/* "Ke warung" 2 (TREATMENT.md): the small builders and something big. "Kamu" only wants to go to the shop down the hill; every fix brings the next problem, until something everybody knows stands there.
   Built to the voice: jam.ts. The place is pesisir.ts, its daily life kampung.ts, the machine kereta.ts, the shop warung.ts, the villagers ramai.ts, the old photo foto.ts. Everything below is a pure function of the time. */
import * as T from "three";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { TAU, V, clamp, land, mix, ring, seg, smooth, std, studio, type P3, type World } from "../../src/mini/alat.ts";
import { builder, lerp3, type Act, type Key, type Motion } from "../../src/mini/tukang.ts";
import { bake, batang, bola, cat, kasar, kawanan, kotak, potong, putar, sebar, type Part } from "./bahan.ts";
import { AT as BELFAST, createFoto } from "./foto.ts";
import { BAN, BATU, BEL, BELUM, C, CAPEK, DORONG, DUDUK, FOTO, GEDE, JAUH, JEPIT, KENCENG, NAIK, NYUNGSEP, PANIK, PANJAT, PAPAN, PAS, PEDAL, PELAN, PINJAM, POMPA, RANTAI, REM, RODA, SAMA, TAKIK, TENGAH, TOTAL, TURUN, TUTUP, buka, cepat, isi, jalan, jepit, jungkir } from "./jam.ts";
import { createKampung, tetangga } from "./kampung.ts";
import { R1, R2, R3, RB, SADEL, WB1, WB3, createKereta, mesh } from "./kereta.ts";
import { createPesisir, tinggi } from "./pesisir.ts";
import { createRamai, type Orang } from "./ramai.ts";
import { WX, createWarung, tepi } from "./warung.ts";

const KERIKIL = 40.5, MEN = 6, HIP = 0.166, UTARA = Math.PI / 2;                              // facing down the road
// ---- cameras. [from, what the places count from ("k": the machine, a number: that place on the road, "f": the old photo), eye a > b, look-at a > b, lens angle, half the width of the sun's shadow]
type Shot = [number, "k" | "f" | number, P3, P3, P3, P3, number, number];
const HX = 1.4, MAN0: P3 = [HX, 0, 0.1], HOOK: [P3, P3, number] = [[-3.2, 0.7, 0.3], [0, 0.242, 0.196], 18], DEKAT: P3 = [-3.05, 0.68, 0.29], SX = -26.3, SHOTS: Shot[] = [
  [0, HX, HOOK[0], DEKAT, HOOK[1], HOOK[1], HOOK[2], 20],
  [C.warung, WX, [-3.3, 1.25, 1.5], [-2.9, 1.15, 1.2], [0, 1.22, -0.12], [0, 1.16, -0.18], 46, 5],
  [C.papan, "k", [2.35, 0.85, 2.6], [2.15, 0.75, 2.35], [0.8, 0.42, 0], [0.82, 0.36, 0], 42, 5],
  [C.dorong, "k", [2.7, 0.75, 1.75], [2.9, 0.6, 1.7], [0.85, 0.3, 0], [0.9, 0.3, 0], 42, 5],
  [C.lumayan, "k", [0.7, 0.5, 2.15], [1.0, 0.42, 1.9], [0.8, 0.36, 0], [0.88, 0.34, 0], 44, 5],
  [C.kaki, "k", [0.95, 0.24, 1.75], [0.95, 0.22, 1.5], [0.86, 0.24, 0], [0.86, 0.22, 0], 34, 4],
  [C.tutup2, WX, [-2.3, 0.85, 1.4], [-2.15, 0.8, 1.3], [0, 1.1, -0.25], [0, 1.0, -0.25], 44, 5],
  [C.capek, "k", [2.55, 0.55, 1.15], [2.4, 0.5, 1.0], [0.95, 0.25, 0], [0.95, 0.25, 0], 36, 4],
  [C.pedal, "k", [2.7, 0.85, 1.7], [2.45, 0.72, 1.5], [1.45, 0.34, 0.05], [1.5, 0.33, 0.05], 40, 4],
  [C.naik, "k", [2.6, 0.95, 2.4], [3.0, 0.8, 2.1], [0.95, 0.36, 0], [1.0, 0.36, 0], 42, 5],
  [C.sekali, "k", [1.95, 0.5, 2.2], [1.95, 0.46, 2.05], [1.6, 0.4, 0], [1.6, 0.4, 0], 42, 4],
  [C.pelan, -36.8, [1.6, 0.75, 2.4], [1.9, 0.68, 2.2], [-0.2, 0.3, 0.1], [0.2, 0.28, 0.1], 44, 5],
  [C.gede, "k", [2.2, 0.95, 3.3], [2.5, 0.75, 3.5], [-0.15, 0.78, 0], [-0.15, 0.88, 0], 44, 6],
  [C.panjat, "k", [-1.75, 1.0, 1.75], [-1.45, 1.55, 1.6], [-0.62, 0.95, 0], [-0.4, 1.5, 0], 44, 5],
  [C.genjot, "k", [1.2, 0.85, 1.95], [1.0, 0.86, 1.8], [0.04, 0.74, 0], [0.04, 0.74, 0], 42, 5],
  [C.jauh, "k", [2.9, 0.45, 2.6], [1.3, 0.6, 4.3], [0.15, 0.95, 0], [-0.1, 0.9, 0], 46, 7],
  [C.tutup3, WX, [-2.6, 0.5, -1.5], [-2.45, 0.5, -1.35], [0, 0.95, -0.3], [0, 0.88, -0.35], 44, 5],
  [C.tinggi, "k", [1.0, 0.35, 1.75], [0.85, 0.4, 1.6], [-0.2, 1.25, 0], [-0.2, 1.34, 0], 52, 5],
  [C.atas, "k", [0.85, 2.2, 0.62], [0.78, 2.12, 0.5], [-0.35, 1.6, -0.04], [-0.35, 1.63, -0.02], 44, 5],
  [C.batu, -26.7, [-1.9, 0.95, 4.4], [0.7, 0.85, 3.6], [-2.8, 0.95, 0], [0.45, 0.7, 0], 44, 7],
  [C.heap, SX, [1.75, 0.85, 1.75], [1.6, 0.8, 1.55], [0.66, 0.62, 0.1], [0.68, 0.62, 0.1], 42, 4],
  [C.sama, "k", [2.2, 0.95, 2.9], [2.1, 0.9, 2.7], [0.62, 0.52, 0], [0.64, 0.5, 0], 43, 5],
  [C.tengah, "k", [0.95, 0.62, 1.95], [0.6, 0.5, 1.6], [0.35, 0.36, 0], [0.28, 0.35, 0], 42, 4],
  [C.gigi, "k", [0.4, 0.42, 2.05], [0.32, 0.38, 1.86], [0.28, 0.3, 0.07], [0.27, 0.31, 0.07], 38, 3],
  [C.tiga, "k", [0.95, 0.7, 3.5], [0.75, 0.64, 3.1], [0.45, 0.6, 0], [0.45, 0.58, 0], 43, 5],
  [C.tutup4, WX, [-2.5, 0.42, 1.7], [-2.4, 0.4, 1.6], [0, 0.66, -0.25], [0, 0.6, -0.25], 44, 5],
  [C.kerasa, "k", [2.4, 0.45, 1.7], [2.3, 0.42, 1.6], [0.7, 0.54, 0], [0.7, 0.52, 0], 46, 5],
  [KERIKIL, "k", [1.75, 0.3, 1.15], [1.65, 0.28, 1.0], [0.9, 0.34, 0], [0.9, 0.34, 0], 44, 3],
  [C.gemetar, "k", [1.12, 1.22, 0.75], [1.0, 1.2, 0.66], [0.15, 1.08, 0], [0.18, 1.08, 0], 42, 4],
  [C.pompa, "k", [2.3, 0.85, 2.3], [2.15, 0.8, 2.1], [1.42, 0.4, 0.1], [1.42, 0.42, 0.1], 44, 5],
  [FOTO[0], "f", [0.0, 1.0, 4.8], [0.8, 0.85, 3.9], [0.06, 0.4, 0.05], [0.9, 0.44, 0], 40, 4],
  [FOTO[1], "k", [2.6, 0.7, 2.2], [2.9, 0.6, 2.0], [0.5, 0.54, 0], [0.55, 0.54, 0], 42, 5],
  [C.aman, "k", [2.6, 1.05, 0.65], [2.3, 1.05, 0.55], [0.35, 0.8, 0], [0.35, 0.82, 0], 40, 5],
  [C.belum, WX, [-2.9, 0.8, 0.7], [-2.5, 0.7, 0.55], [0, 0.72, -0.2], [0, 0.55, -0.2], 46, 5],
  [C.turun, "k", [-1.75, 1.6, 0.62], [-1.55, 1.4, 0.5], [2.4, 0.34, -0.16], [2.4, 0.1, -0.16], 46, 10],
  [C.panik, "k", [2.75, 0.4, 1.0], [2.45, 0.35, 0.85], [0.35, 0.55, 0], [0.35, 0.57, 0], 46, 6],
  [C.rem, "k", [1.75, 1.1, 1.2], [1.62, 1.05, 1.1], [1.0, 0.76, 0], [1.0, 0.76, 0], 44, 4],
  [C.tuas, "k", [1.95, 1.05, 0.95], [1.85, 0.95, 0.9], [0.85, 0.7, 0.14], [0.85, 0.68, 0.14], 46, 4],
  [C.jepit, "k", [1.46, 1.16, 0.016], [1.39, 1.09, 0.012], [0.985, 0.67, 0], [0.98, 0.665, 0], 28, 3],
  [C.berhenti, 31.6, [-3.6, 1.0, 3.5], [-1.5, 0.95, 2.9], [-4.4, 0.8, 0.1], [0.55, 0.78, 0.1], 48, 6],
  [C.padahal, "k", [-1.3, 1.45, 1.6], [-1.1, 1.4, 1.35], [0.5, 0.76, 0.1], [0.5, 0.76, 0.1], 44, 5],
  [C.hasil, "k", [-1.95, 0.75, 2.2], [0.0, 0.9, 3.6], [0.42, 0.6, 0], [0.42, 0.68, 0], 44, 6],
  [C.tapi, WX, [-2.9, 0.75, 2.0], [-2.6, 0.7, 1.8], [-0.1, 0.64, 0.5], [-0.05, 0.62, 0.55], 46, 5],
  [PINJAM, HX, [-3.5, 0.9, 0.35], HOOK[0], [0, 0.5, 0.26], HOOK[1], 40, 20],
];
const asal = (ref: Shot[1], t: number): P3 => (ref === "f" ? BELFAST : ref === "k" ? [jalan(t), tinggi(jalan(t)), 0] : [ref, tinggi(ref), 0]);
function shotAt(t: number) {
  let i = SHOTS.length - 1; while (t < SHOTS[i][0]) i--; const s = SHOTS[i], u = clamp((t - s[0]) / ((SHOTS[i + 1]?.[0] ?? TOTAL) - s[0])), e = s[0] === PINJAM ? smooth(seg(t, 69.3, 69.9)) : s[0] === C.hasil ? smooth(seg(t, C.hasil, BEL - 0.05)) : s[0] === C.batu ? smooth(seg(t, 27.3, NYUNGSEP)) : s[0] === C.berhenti ? smooth(seg(t, C.berhenti, 61.3)) : s[0] === FOTO[0] ? smooth(seg(t, 47.2, FOTO[1])) : u, o = asal(s[1], t);
  const a0 = s[0] === C.jepit ? Math.atan2(tinggi(o[0] + WB3) - o[1], WB3) : 0, ikut = (p: P3): P3 => [o[0] + p[0] * Math.cos(a0) - p[1] * Math.sin(a0), o[1] + p[0] * Math.sin(a0) + p[1] * Math.cos(a0), o[2] + p[2]];   // on the slope this close-up leans with the machine
  const eye = ikut(lerp3(s[2], s[3], e)), at = ikut(lerp3(s[4], s[5], e));
  for (const [h, a] of [[PAPAN, 0.012], ...RODA.map((h) => [h, 0.012]), ...PEDAL.map((h) => [h, 0.008]), [GEDE, 0.05], [BATU, 0.03], [NYUNGSEP, 0.03], ...SAMA.map((h) => [h, 0.014]), [TENGAH, 0.008], [REM, 0.01], [PAS, 0.03]] as [number, number][]) if (h >= s[0]) eye[1] += ring(t, h, a); if (s[1] === WX) for (const [h] of TAKIK) if (h >= s[0]) eye[1] += ring(t, h, h === TUTUP ? 0.03 : 0.014);
  return { from: s[0], eye, at, fov: s[0] === PINJAM ? mix(s[6], HOOK[2], e) : s[6], r: s[7] };
}

// ---- men on the ground: who stands where after each cut. [man, x, z, act, looks at x, looks at z, height over the road]. 0 is the foreman, "kamu"; whoever rides is placed by `naik`
type Put = [number, number, number, Act, number, number, number?]; type Go = [number, ...Put, number?];
const MULAI: Put = [0, MAN0[0], MAN0[2], "idle", -1.8, 0.45], P1 = -9.9, PP = -8.2, P2 = -30, P3x = -8, W1 = WX - 0.75;
const GO: [number, Put[], Go[]?][] = [
  [0, [MULAI], [[0.3, 0, MAN0[0], MAN0[2], "duck", -1.8, 0.45]]],
  [C.papan, [[0, P1 + 1.95, 0.72, "hold", P1 + 0.8, 0], [1, P1 + 0.55, -0.62, "up", P1 + 0.8, 0.1], [2, P1 + 1.15, -0.62, "up", P1 + 0.8, 0.1], [3, P1 - 0.45, 0.35, "idle", P1 + 0.6, 0]], [[RODA[1] + 0.1, 0, P1 + 1.95, 0.72, "cheer", P1 + 1.4, 1.2], [RODA[1] + 0.13, 1, P1 + 0.55, -0.62, "cheer", P1 + 0.8, 1], [RODA[1] + 0.2, 3, P1 - 0.45, 0.35, "cheer", P1 + 0.8, 1]]],
  [C.dorong, []],
  [C.pedal, [[1, PP + 1.1, 0.72, "up", PP + 1.6, 0], [2, PP + 2.3, 0.35, "hold", PP + 1.6, 0], [3, PP + 2.35, -0.3, "up", PP + 1.6, 0]], [[PEDAL[1] + 0.15, 1, PP + 1.1, 0.72, "cheer", -6, 1.6], [PEDAL[1] + 0.1, 2, PP + 2.3, 0.35, "cheer", -6, 2], [PEDAL[1] + 0.2, 3, PP + 2.35, -0.3, "cheer", -6, 1.6]]],
  [C.naik, []],
  [C.gede, [[0, P2 + 0.92, 0.6, "hold", P2, 0], [1, P2 + 0.1, 0.62, "up", P2, 0], [2, P2 - 0.3, -0.7, "up", P2, 0], [3, P2 - 0.5, 0.42, "up", P2 - 0.2, 0]], [[20.3, 1, P2 + 0.25, 0.68, "duck", P2, 0], [GEDE + 0.15, 0, P2 + 0.92, 0.6, "cheer", P2 + 1.5, 4], [GEDE + 0.18, 2, P2 - 0.3, -0.7, "cheer", P2 + 1, 4], [GEDE + 0.22, 3, P2 - 0.5, 0.42, "cheer", P2 + 0.4, 4], [GEDE + 0.3, 1, P2 + 0.25, 0.68, "cheer", P2 + 1, 4]]],
  [C.panjat, [[3, P2 - 1.45, 0.3, "up", P2 - 0.9, 0], [2, P2 + 0.75, 0.6, "hold", P2 - 0.3, 0]]],
  [C.genjot, []],
  [C.batu, [[3, SX + 1.6, -0.95, "idle", SX - 2, 0]], [[BATU + 0.2, 3, SX + 1.6, -0.95, "duck", SX - 1, 0]]],
  [C.sama, [[0, P3x + 1.75, 0.75, "hold", P3x + 0.5, 0], [1, P3x - 0.15, 0.62, "up", P3x + 0.2, 0], [2, P3x + 0.55, 0.72, "up", P3x + 0.6, 0], [3, P3x + 1.35, -0.6, "up", P3x + 1, 0], [4, P3x - 0.5, -0.35, "push", P3x + 0.3, 0]], [[SAMA[1] + 0.15, 0, P3x + 1.75, 0.75, "cheer", P3x + 1.7, 3], [SAMA[1] + 0.2, 1, P3x - 0.15, 0.62, "cheer", P3x + 0.3, 3]]],
  [C.tengah, [[0, P3x + 1.15, 0.55, "hold", P3x + 0.4, 0], [1, P3x + 0.12, -0.42, "push", P3x + 0.15, 0], [2, P3x + 0.62, -0.45, "push", P3x + 0.5, 0], [4, P3x - 0.5, -0.35, "push", P3x + 0.3, 0]], [[RANTAI[1] + 0.1, 1, P3x + 0.12, -0.42, "cheer", P3x + 0.4, 2], [RANTAI[1] + 0.14, 2, P3x + 0.62, -0.45, "cheer", P3x + 0.6, 2], [RANTAI[1] + 0.16, 0, P3x + 1.15, 0.55, "cheer", P3x + 1, 2]]],
  [C.gigi, [[1, P3x + 0.2, -0.42, "hold", P3x + 0.45, 0.4], [2, P3x + 0.66, -0.45, "hold", P3x + 0.45, 0.4]]], [C.tiga, []],
  [C.pompa, [[0, P3x + 2.0, 0.55, "hold", P3x + 1.2, 0.1], [3, P3x + 1.0, 0.36, "hold", P3x + 1.06, 0], [4, P3x - 0.45, -0.25, "push", P3x + 0.3, 0]], [[BAN + 0.05, 3, P3x + 0.95, 0.4, "duck", P3x + 1.06, 0], [POMPA[3] + 0.05, 0, P3x + 2.0, 0.55, "cheer", P3x + 1.8, 2], [POMPA[3] + 0.06, 3, P3x + 0.95, 0.4, "cheer", P3x + 1.3, 2]]],
  [FOTO[0], []], [FOTO[1], []],
  [C.tapi, [[0, W1, 0.75, "hold", WX, 0.75]], [[TUTUP + 0.1, 0, W1 - 0.12, 0.74, "duck", WX - 3, 2.2]]],
  [PINJAM, [[0, MAN0[0], MAN0[2], "cheer", 6, 0.9]], [[69.12, 0, MAN0[0], MAN0[2], "duck", 2, 1.6], [69.5, 0, MAN0[0], MAN0[2], "duck", -1.8, 0.45], [69.9, ...MULAI]]],
];

export function createWarungJauh(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#1f86da", low: "#d6f0fb", key: 3.3, keyColor: "#ffe9c2", keyAt: [-5, 9, 6], fill: 0.78, env: 0.36, view: { eye: [2, 2, 10], at: [0, 2, 0], fov: 39 } }), sun = s.root.children[0] as T.DirectionalLight, sky = s.root.children[3] as T.Mesh, root = s.root; sky.scale.setScalar(2.9); sky.position.set(-10, 0, -10);
  const L = createPesisir(root), D = createKampung(root), K = createKereta(root), W = createWarung(root), F = createFoto(root), warga = createRamai(root, 90), M = cat(0.75);

  // the stone, the heap of vegetables before the cart, tools as long as a man
  const batu = new T.Mesh(kasar(new T.IcosahedronGeometry(0.13, 2).scale(1.25, 0.95, 1.1), 0.05), std("#8f7c68", 0.92, { flatShading: true })); batu.castShadow = batu.receiveShadow = true; batu.position.set(jalan(BATU) + 0.47, tinggi(-27) + 0.05, 0); root.add(batu);
  const heap = new T.Group(); heap.position.set(SX + 0.55, tinggi(SX), 0); root.add(heap); { const G = new T.CircleGeometry(1.35, 64, 0, TAU), n = 26, p: number[] = [], ix: number[] = []; void G; for (let i = 0; i <= n; i++) for (let k = 0; k < 40; k++) { const r = (i / n) * 1.35, a = (k / 40) * TAU, w = 1 + 0.08 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5), y = 0.66 * (1 - smooth(r / 1.35)) + 0.012 * Math.sin(a * 9 + r * 22) * (r > 0.1 ? 1 : 0); p.push(r * w * Math.cos(a) * 1.1, y - 0.015, r * w * Math.sin(a) * 0.85); if (i) { const a0 = (i - 1) * 40 + k, b0 = (i - 1) * 40 + ((k + 1) % 40); ix.push(a0, b0, a0 + 40, b0, b0 + 40, a0 + 40); } } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const butir = canvasTex(512, 512, (c) => { c.fillStyle = "#5f9a45"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { c.fillStyle = ["#3f7f3a", "#9cc552", "#2f6a34"][i % 3]; c.fillRect(hash(i, 1, 71) * 512, hash(i, 2, 71) * 512, 3, 3); } }); g.setAttribute("uv", new T.Float32BufferAttribute(p.filter((_, i) => i % 3 !== 1).map((v) => v * 0.8), 2)); butir.wrapS = butir.wrapT = T.RepeatWrapping; const q = new T.Mesh(g, std("#ffffff", 0.97, { map: butir, side: T.DoubleSide })); q.castShadow = q.receiveShadow = true; q.userData.noLine = true; heap.add(q); }
  const rata = (c: string) => () => c, sayurM = cat(0.6, { clearcoat: 0.3 }), topi = (y: number, r: number): Part[] => [0, 1, 2, 3, 4].map((k) => [new T.ConeGeometry(r * 0.3, r, 4).rotateZ(-1.35).translate(r * 0.5, y, 0).rotateY(k * 1.256), rata("#3f8f4a")]);
  const SAYUR = [[[kasar(new T.IcosahedronGeometry(0.1, 3), 0.016), (x: number, y: number, z: number) => (Math.sin(14 * Math.atan2(z, x)) * Math.hypot(x, z) > 0.055 ? "#e4f0b4" : y > 0.03 ? "#a9d46a" : "#6fae45")] as Part], [bola(0.058, [0, 0, 0], rata("#d9402f"), [1, 0.86, 1], 14), ...topi(0.05, 0.035)], [[new T.ConeGeometry(0.036, 0.24, 9).rotateX(Math.PI), rata("#f0802a")] as Part, ...[-1, 0, 1].map((k) => batang([0, 0.11, 0], [0.04 * k, 0.24, 0.03 * (k % 2)], 0.009, "#4f9a45", 5))], [putar([[0, -0.11], [0.04, -0.095], [0.05, -0.05], [0.036, 0.03], [0.02, 0.09], [0, 0.1]], [0, 0, 0], rata("#6a3f86"), undefined, 14), ...topi(0.09, 0.04)]].map((p) => bake(p as Part[]));
  SAYUR.forEach((g, k) => { sebar(g, sayurM, Array.from({ length: [150, 190, 110, 70][k] }, (_, i) => { const r = 1.3 * Math.sqrt(hash(i, 1, 93 + k)), a = i * 2.4 + k, y = 0.66 * (1 - smooth(r / 1.35)); return { p: [r * Math.cos(a) * 1.1, y + 0.035, r * Math.sin(a) * 0.85] as P3, s: 0.85 + 0.35 * hash(i, 2, 93), r: (k > 1 ? [1.3, i * 1.7, 0.5] : [0.6 * Math.sin(i), i, 0.4]) as P3 }; }), heap).userData.noLine = true; });
  const hambur = SAYUR.map((g) => { const q = kawanan(g, sayurM, 12, root); q.m.userData.noLine = true; return q; });
  const alat: T.Object3D[] = [], kunci = (x: number, z: number, r: number) => { const q = mesh([kotak(0.3, 0.016, 0.028, [0, 0.014, 0], "#c3cacd"), potong([[0, -0.03], [0.05, -0.04], [0.085, -0.028], [0.06, -0.012], [0.06, 0.012], [0.085, 0.028], [0.05, 0.04], [0, 0.03]], 0.018, [0.15, 0.014, 0], "#aab3b7", [Math.PI / 2, 0, 0]), putar([[0.018, -0.009], [0.036, -0.009], [0.036, 0.009], [0.018, 0.009], [0.018, -0.009]], [-0.16, 0.014, 0], "#aab3b7")], M, root); q.position.set(x, tinggi(x) + 0.02, z); q.rotation.y = r; alat.push(q); };
  kunci(P1 + 1.4, 1.0, 0.5); kunci(P3x + 0.9, 0.95, -0.4); kunci(P2 + 0.5, 1.05, 0.3);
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
    if (t >= C.dorong && t < C.naik && !(t >= C.tutup2 && t < C.capek)) {                                 // on the plank, feet on the ground
      if (m === 0 || (m < 3 && t < C.pedal)) { const lari = t < C.tutup2, naikT = clamp((t - DUDUK + 0.25) / 0.25), X = K.LUBANG[m]; return { p: [X, t < DUDUK ? 0.1 * (1 - naikT) : 0, 0], act: lari ? (t > C.kaki ? "idle" : t < DORONG ? "idle" : t > C.lumayan + 0.2 ? "cheer" : "hold") : t < CAPEK ? "idle" : t < C.pedal ? "duck" : "hold", motion: lari && v > 0.02 && t > DORONG ? { step: x / 0.24 + m * 0.5 } : undefined, tip: lari ? 0 : 0.22 * smooth(seg(t, CAPEK, CAPEK + 0.25)) + 0.03 * Math.sin(t * 9 + m) }; } return; }
    if (t >= C.naik && t < C.gede && m < 4) {                                                 // pedals: two men ride them round
      if (m === 1 || m === 2) return { p: K.e1.kaki(aP, m === 1 ? 1 : -1), act: t < NAIK + 0.2 ? "idle" : t > PELAN ? "duck" : "hold", pivot: 0 };
      const up = smooth(seg(t, NAIK, NAIK + 0.35)); return { p: [m ? K.LUBANG[2] : K.LUBANG[0], 0.05 * up, 0], act: t > PELAN ? "idle" : t > NAIK + 0.3 && t < C.sekali ? "sit" : "hold", motion: { seat: up } }; }
    if (t >= C.panjat && t < C.genjot && m < 2) {                                         // up the back of the frame, hand over hand
      const k = PANJAT_JALUR, u = clamp((t - PANJAT[0] + 0.25) / (PANJAT[1] - PANJAT[0] + 0.25) - (m ? 0.42 : 0)) * (m ? 0.9 : 1), q = u * (k.length - 1), i = Math.min(k.length - 2, Math.floor(q)), p = lerp3(k[i], k[i + 1], q - i), arah = Math.atan2(k[i + 1][0] - k[i][0], k[i + 1][1] - k[i][1]), langkah = Math.sin(t * 19 + m * 2);
      return { p: [p[0], p[1] + 0.02 * langkah, 0.07], act: m ? "push" : "pull", turn: UTARA, pivot: 0.2, tip: arah * 0.9 + 0.07 * langkah, motion: { step: 0.5 + 0.24 * langkah } }; }
    if (t >= C.genjot && t < C.sama && !(t >= C.tutup3 && t < C.tinggi)) {                                // on the giant wheel
      if (m === 1 || m === 2) { if (t > BATU + 0.12) { const s0 = m === 1 ? 1 : -1, u = seg(t, BATU + 0.12, BATU + 0.55), k = K.e2.kaki(aP, s0), X = jalan(BATU), a = [X + k[0] + 0.1, tinggi(X) + k[1], k[2]], b = [X + 0.5 + 0.2 * m, tinggi(X), s0 * 0.95]; return { p: [mix(a[0], b[0], u), mix(a[1], b[1], u) + 1.2 * u * (1 - u), mix(a[2], b[2], u)], act: u < 1 ? "fly" : "duck", dunia: true, turn: mix(UTARA, m === 1 ? 2.2 : 1.0, u), pivot: 0 }; } return { p: K.e2.kaki(aP, m === 1 ? 1 : -1), act: t < C.atas ? "hold" : "duck", pivot: 0 }; }
      if (m === 0) { const takut = t > C.tinggi; if (t > BATU + 0.1) { const X = jalan(BATU), u = seg(t, BATU + 0.1, NYUNGSEP), a: P3 = [X - 0.25, tinggi(X) + 1.76, 0], b: P3 = [SX + 0.72, tinggi(SX) + 0.64, 0.22], g = Math.max(0, t - NYUNGSEP); return { p: [mix(a[0], b[0], u), mix(a[1], b[1], u ** 1.5) + 1.5 * u * (1 - u), mix(a[2], b[2], u)], act: "fly", dunia: true, tip: Math.PI * 1.02 * smooth(u) + 0.1 * Math.sin(g * 21) * Math.exp(-1.2 * g) * (g > 0 ? 1 : 0), pivot: mix(0.17, 0.16, u), motion: g > 0 ? { step: 2.5 * Math.sin(g * 9) } : { seat: 1 - seg(u, 0.1, 0.5) } }; } return duduk([-0.27, 1.708, 0], takut ? "duck" : t > JAUH + 0.2 ? "sit" : "hold", 1, takut ? 0.05 * Math.sin(t * 17) : 0); }
      return; }
    if ((t >= C.tiga && t < C.pompa && !(t >= C.tutup4 && t < C.kerasa)) || (t >= FOTO[1] && t < (m ? PINJAM : C.tapi))) {            // the whole crew on two equal wheels
      const goyang: number = t >= C.kerasa && t < C.pompa ? 1 : 0, g = (k: number) => goyang * 0.016 * Math.sin(t * 52 + k * 2.3), deras = smooth(seg(t, TURUN, PANIK + 0.4)) * (1 - smooth(seg(t, 60.2, PAS))), rem = t > C.berhenti ? smooth(seg(t, 60.1, 60.4)) * (1 - smooth(seg(t, PAS - 0.05, PAS + 0.25))) : 0, sampai = t > PAS + 0.25, takut = goyang > 0 || t > BELUM && t < PAS;
      const tuas = t >= C.tuas && t < PAS + 0.3;
      if (m === 0) return duduk([SADEL[0] + 0.02, SADEL[1] + 0.012 + g(0), 0], takut ? "duck" : sampai ? (t > BEL + 0.1 ? "sit" : "sit") : t < C.tutup4 || (t > KENCENG && t < C.belum) ? "sit" : "hold", 1, 0.35 * rem - 0.18 * deras * (1 - rem) + goyang * 0.07 * Math.sin(t * 47));
      if (m === 1 || m === 2) { const s0 = m === 1 ? 1 : -1; if (tuas || (t >= C.rem && t < C.tuas)) { if (t < C.tuas) return m === 1 ? { p: [1.08, 0.742, 0], act: t < REM ? "hold" : "push", pivot: 0, turn: -UTARA, motion: { step: t * 9 } } : undefined; const tarik = jepit(t), z = m === 1 ? 0.2 : 0.33; return gantung([0.86, 1.075 - 0.02 - (z - 0.075) * 0.32 * tarik, z], 0.1 * Math.sin(t * 6 + m) - 0.25 * deras + 0.4 * rem); } return { p: ((q) => [q[0], q[1] + g(m), q[2]] as P3)(K.e3.kaki(aP, s0)), act: takut ? "duck" : (sampai && t > BEL) || t < C.tutup4 || (t > KENCENG && t < C.belum) ? "hold" : "idle", pivot: 0, tip: 0.3 * rem }; }
      if (m === 3 || m === 4) { const X = m === 3 ? -0.03 : -0.24; if (deras > 0.02 && t < PAS) return gantung([X + 0.12, 0.86, 0], 1.45 * deras - rem * 1.1 + 0.09 * Math.sin(t * 13 + m)); return duduk([X, 0.825 + g(m), 0], takut ? "duck" : t < C.tutup4 || (t > KENCENG && t < C.belum) || (sampai && t > BEL) ? "sit" : "hold", 1, 0.3 * rem); }
      if (m === 5 && t > C.hasil) return { p: [0.80, 1.0, -0.2], act: t > BEL - 0.12 && t < BEL + 0.3 ? "push" : "idle", pivot: 0, turn: t < BEL + 0.3 ? 1.1 : 0.4 }; return; }
    if (t >= C.pompa && t < FOTO[0] && (m === 1 || m === 2)) { const y = 0.65 + K.gagang.position.y; return { ...gantung([K.pompa.position.x + (m === 1 ? -0.16 : 0.16), K.pompa.position.y + y - 0.02, K.pompa.position.z + 0.03], 0, 0), dunia: true }; }
    if (t >= PINJAM && m) { if (m === 1 || m === 2) return { p: K.e3.kaki(aP, m === 1 ? 1 : -1), act: "hold", pivot: 0 }; if (m === 5) return duduk([SADEL[0] + 0.02, SADEL[1] + 0.012, 0], "sit"); return { ...duduk([m === 3 ? -0.03 : -0.24, 0.825, 0], "sit"), turn: -UTARA }; }
  };

  // ---- who waits at the shop
  const pasar: Orang[] = [[30.6, -1.75, 3], [31.0, -2.05, 6], [31.5, -1.8, 9], [30.1, -1.95, 1], [31.8, -2.2, 14], [29.5, -1.8, 7], [28.9, -2.0, 11], [32.3, -1.35, 4], [29.0, -1.55, 5], [30.3, -2.5, 8], [31.3, -2.5, 2]].map(([x, z, c]) => ({ p: [x, 0, z] as P3, turn: Math.atan2(32.6 - x, -z), do: "idle" as const, c }));

  root.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && (m.geometry.type === "TubeGeometry" || m.geometry.type === "TorusGeometry")) m.userData.noLine = true; });
  const hide: T.Object3D[] = [...debu, ...L.soft, ...D.soft, angin.m, keringat.m], w = s.world(hide), Q = new T.Quaternion(), QZ = new T.Quaternion(), Z1 = V(0, 0, 1), A = V(0, 0, 0), O = V(0, 0, 0); w.fog = new T.FogExp2("#bfe3f5", 0.0085); w.focus = (t, cam) => cam.position.distanceTo(V(...shotAt(t).at));
  const taruh = (g: T.Object3D, x: number, wb: number, angkat = 0) => { const a = tinggi(x), b = tinggi(x + wb); g.position.set(x, a + angkat, 0); g.rotation.set(0, 0, Math.atan2(b - a, wb)); };
  const jatuh = (t: number, at: number, tinggiJ: number, run = 0.26) => tinggiJ * (1 - clamp(land(t, at, run)));
  w.update = (t, cam) => {
    const v = shotAt(t), foto = t >= FOTO[0] && t < FOTO[1], x = jalan(t);
    cam.near = 0.05; cam.far = 330; cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const f = v.at; sun.target.position.set(...f); sun.position.set(f[0] - 13, f[1] + 24, f[2] + 17); sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -v.r, right: v.r, top: v.r, bottom: -v.r, near: 1, far: 75 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = 0.006 + 0.002 * v.r;
    L.update(t); W.update(t); F.update(t); D.update(t, v.from === 0 || v.from === PINJAM ? 9 : v.at[0], (t > C.jauh && t < C.tutup3) || (t > C.turun && t < C.rem) || (t > BATU && t < C.sama));

    // ---- which machine, and how it stands
    const s1 = t >= C.papan && t < C.gede && !(t >= C.tutup2 && t < C.capek), s2 = t >= C.gede && t < C.sama, s3 = t >= C.sama && !foto && t < 69.95, pergi = t >= PINJAM; K.k1.visible = s1; K.k2.visible = s2; K.k3.visible = s3;
    let aP = 0;
    if (s1) { taruh(K.k1, x, WB1); const r = -(x + 40) / R1; K.r1.forEach((g, i) => { g.rotation.z = r; g.position.y = R1 + jatuh(t, RODA[i], 2.6); g.visible = t > RODA[i] - 0.26; }); K.papan.position.y = jatuh(t, PAPAN, 2.4); K.papan.visible = t > PAPAN - 0.26; aP = t < C.sekali ? r + 0.9 : r; K.e1.set(aP, t < C.naik ? Math.max(jatuh(t, PEDAL[0], 1.5), 0) : 0); K.e1.g.visible = t > PEDAL[0] - 0.26; }
    if (s2) { const j = jungkir(t); taruh(K.k2, x, 0.01); K.k2.rotation.z -= j; if (j > 0) { A.set(0.47, 0.12, 0); O.copy(A).applyAxisAngle(Z1, -j); K.k2.position.x += A.x - O.x; K.k2.position.y += A.y - O.y; }
      const r = -(x + 30) / R2; K.r2.rotation.z = r; K.r2.position.y = R2 + jatuh(t, GEDE, 3.2, 0.3); K.r2.visible = t > GEDE - 0.3; K.rb2.rotation.z = -(x + 30) / RB; aP = r + (t < C.tutup3 ? 0.5 : 0.8); K.e2.set(aP); }
    if (s3) { const u = isi(t), karet = t >= BAN, up = karet ? K.udara(u) : 0, getar = t >= C.kerasa && t < C.pompa, b = getar ? 0.014 * (Math.sin(24 * x) + 0.7 * Math.sin(43 * x + 1)) : 0;
      taruh(K.k3, x, WB3, up + b); if (getar) K.k3.rotation.z += 0.012 * Math.sin(31 * x); if (pergi) { const X = 5.4 - 5.6 * (t - PINJAM); K.k3.position.set(X, tinggi(X) + up, 0.86); K.k3.rotation.set(0, Math.PI, Math.atan2(tinggi(X - WB3) - tinggi(X), WB3), "YXZ"); aP = (X - 30) / (R3 * 3); } else K.k3.rotation.order = "XYZ";
      const r = pergi ? 3 * aP : -(x + 46) / (R3 + up), putarG = t >= C.gigi && t < C.tiga ? -1.0 * Math.max(0, t - C.gigi) : 0; aP = pergi ? aP : t >= C.gigi && t < C.tiga ? putarG : r / 3; const rr = t >= C.gigi && t < C.tiga ? 3 * putarG : r;
      K.r3.forEach((g, i) => { g.rotation.z = rr; g.position.y = R3 + jatuh(t, SAMA[i], 2.2); g.visible = t > SAMA[i] - 0.26; });
      const pk = jatuh(t, TENGAH, 0.0), geser = 1 - smooth(seg(t, TENGAH - 0.36, TENGAH)); K.pedalG.visible = t > TENGAH - 0.36; K.pedalG.position.set(0.61 * geser, 0.06 * geser + 0.5 * geser * (1 - geser) + pk, 0.25 * geser); K.girB.visible = t > TENGAH - 0.05; K.girB.rotation.z = rr; K.girD.rotation.z = aP; K.e3.set(aP); K.pasangRantai(aP, smooth(seg(t, RANTAI[0], RANTAI[1])));
      K.ban.forEach((q) => { q.visible = karet; }); K.hoop.forEach((q) => { q.visible = !karet; }); if (t < BAN + 0.35) { const j = jatuh(t, BAN, 1.6); K.ban.forEach((q) => { q.visible = t > BAN - 0.26; q.position.y = 0; q.position.z = j; }); if (t > BAN - 0.26) K.udara(0); } else K.ban.forEach((q) => (q.position.z = 0));
      K.rem.visible = t > REM - 0.24; K.rem.position.y = jatuh(t, REM, 0.9, 0.24); const j = jepit(t); K.lengan.forEach((g, i) => { g.rotation.x = (i ? 1 : -1) * 0.2 * (1 - j); }); K.tuas.rotation.x = 0.3 * j; K.bel.rotation.z = t > BEL ? 0.3 * Math.exp(-4 * (t - BEL)) * Math.sin(40 * (t - BEL)) : 0; }
    { const pump = t >= C.pompa && t < FOTO[0], X = P3x + 1.3; K.pompa.visible = pump; K.pompa.position.set(X, tinggi(X), 0.62); const next = POMPA.find((a) => t < a) ?? 99, last = [...POMPA].reverse().find((a) => t >= a) ?? 0; K.gagang.position.y = -0.27 * Math.max(t > next - 0.12 ? ((t - next + 0.12) / 0.12) ** 2 : 0, last ? 1 - smooth((t - last) / 0.15) * (last === POMPA[3] ? 0.25 : 1) : 0); }
    alat.forEach((q) => (q.visible = t > C.papan && t < C.tapi)); batu.visible = heap.visible = t >= C.tutup3 && t < C.sama;

    // ---- the rooster, always a little faster than the machine
    { const n: [number, number, number, number, number][] = [[C.lumayan, C.kaki, -20.1, 2.05, -0.72], [C.pelan, C.gede, -38.1, 2.0, 0.62], [C.batu, C.sama, -27.9, 0, -1.15], [C.tiga, C.tutup4, -45.3, 2.9, -0.95], [C.berhenti, C.padahal, 30.0, 0.5, -0.95], [C.padahal, C.tapi, 30.5, 0, -0.95], [C.tapi, PINJAM, 32.5, 0, 1.75]], q = n.find(([a, b]) => t >= a && t < b); D.jago.g.visible = !!q; if (q) { const d = q[3] * (t - q[0]), X = q[2] + d, kaget = t > BATU && t < C.sama; D.jago.g.position.set(X, tinggi(X), q[4]); D.jago.g.rotation.y = q[3] ? 0 : q[0] === C.batu ? 0 : q[0] === C.tapi ? 2.2 : -0.7; D.jago.set(d, q[3] || kaget ? 0 : Math.max(0, Math.sin(t * 5)) * 0.8, kaget || q[3] > 2.5 ? 0.5 + 0.5 * Math.sin(t * 40) : 0); } }
    hambur.forEach((q, k) => q.set(t >= NYUNGSEP && t < C.sama ? Array.from({ length: 8 }, (_, j) => { const i = j * 4 + k, u = t - NYUNGSEP, a = hash(i, 1, 94) * TAU, v = 0.5 + 0.9 * hash(i, 2, 94); return { p: [SX + 0.72 + v * Math.cos(a) * u, tinggi(SX) + 0.62 + (1.7 + 1.5 * hash(i, 3, 94)) * u - 4.6 * u * u, 0.22 + v * Math.sin(a) * u] as P3, r: [u * 7, i, u * 5] as P3 }; }).filter((a) => a.p[1] > tinggi(SX) + 0.05) : []));

    // ---- everybody
    root.updateMatrixWorld(true);
    figs.forEach((g, m) => { const n = naik(m, t, aP); if (!n) { g.quaternion.identity(); play[m](t, tracks[m]); g.visible = g.position.y > -20 && !foto; return; }
      const pivot = n.pivot ?? 0, q0 = n.turn ?? UTARA; g.quaternion.identity(); play[m](t, [[0, [0, 0, 0], q0, n.act]], n.motion ?? {}); g.visible = !foto; const ny = n.act === "cheer" ? 0 : g.position.y; O.set(0, -pivot, 0).applyQuaternion(QZ.setFromAxisAngle(Z1, -(n.tip ?? 0))); A.set(n.p[0] + O.x, n.p[1] + O.y + (n.motion?.step !== undefined && n.dunia ? 0 : ny), n.p[2] + O.z); Q.setFromAxisAngle(V(0, 1, 0), q0); g.quaternion.copy(QZ).multiply(Q);
      if (!n.dunia) { const k = s1 ? K.k1 : s2 ? K.k2 : K.k3; A.applyMatrix4(k.matrixWorld); g.quaternion.premultiply(k.getWorldQuaternion(Q)); } g.position.copy(A); });
    // the shopkeeper hangs on the shutter; when it is low he pushes it down
    { const y = tepi(t), notch = buka(t), turun = notch !== buka(t - 0.17), hang = y > 0.5; penjualG.visible = !foto; const p: P3 = [WX - 0.13, hang ? y - 0.44 : 0, -0.42]; penjual(t, [[0, t > TUTUP + 0.25 && t < PINJAM ? [WX - 0.32, 0, -0.42] : p, t > TUTUP + 0.25 && t < PINJAM ? -1.9 : UTARA, hang ? "up" : t > TUTUP + 0.25 ? "idle" : t > PAS && t < C.tapi ? "idle" : "pull"]]); if (hang) { penjualG.rotation.z = 0; penjualG.position.x += 0.02 * Math.sin(t * 5); if (turun) penjualG.position.y -= 0.01; } }
    { const X = v.from === 0 || v.from === PINJAM ? 24 : v.at[0]; warga.set(foto ? [] : [...tetangga(t, X, (t > BATU && t < C.sama) || (t > PANIK && t < C.berhenti) ? "duck" : (t > JAUH && t < C.tutup3) || (t > KENCENG && t < C.belum) || (t > RODA[1] + 0.3 && t < C.dorong) ? "cheer" : "idle"),
      ...(X > 18 ? pasar.map((o, i) => ({ ...o, do: (t > C.berhenti && t < PAS) || (t > BELUM && t < C.turun) ? "duck" as const : (t > PAS && t < C.padahal) || (t > BEL && t < C.tapi) ? (i % 2 ? "cheer" as const : "hold" as const) : t > TUTUP && t < PINJAM ? "duck" as const : "idle" as const })) : [])]); }

    // ---- sweat, wind, dust, smoke
    keringat.set(t >= CAPEK && t < C.pedal ? Array.from({ length: 18 }, (_, i) => { const u = (t * 1.5 + hash(i, 1, 81)) % 1, m = i % 3, X = x + K.LUBANG[m], sd = i % 2 ? 1 : -1; return { p: [X + 0.04 + 0.05 * u, tinggi(X) + 0.31 + 0.1 * u - 0.32 * u * u, sd * (0.06 + 0.12 * u)] as P3, s: 1 - 0.4 * u }; }) : t >= C.tinggi && t < BATU ? Array.from({ length: 8 }, (_, i) => { const u = (t * 1.4 + hash(i, 1, 82)) % 1; return { p: [x - 0.2, tinggi(x) + 2.0 + 0.08 * u - 0.4 * u * u, (i % 2 ? 1 : -1) * (0.06 + 0.12 * u)] as P3, s: 1 }; }) : []);
    { const k = t >= FOTO[1] && t < C.aman ? 0.7 * seg(t, KENCENG - 0.2, KENCENG) : t >= C.panik && t < C.rem ? 1 : t >= JAUH && t < C.tutup3 ? 0.8 : 0; angin.set(k ? Array.from({ length: 22 }, (_, i) => { const u = (t * 2.2 + hash(i, 1, 83)) % 1, X = x + 2.2 - 4.2 * u; return { p: [X, tinggi(X) + 0.15 + 1.35 * hash(i, 2, 83), 1.0 * (hash(i, 3, 83) - 0.5) - 0.5 * (i % 2)] as P3, s: [0.22 * k * Math.sin(Math.PI * u) + 1e-4, 0.0045, 0.0045] as P3 }; }) : []); }
    const H = (X: number, y = 0.03, z = 0): P3 => [X, tinggi(X) + y, z], hits: [number, P3, number, string?][] = [[RODA[0], H(P1), 0.45], [RODA[1], H(P1 + WB1), 0.45], [GEDE, H(P2), 0.8], [BATU, H(jalan(BATU) + 0.3), 0.5], [NYUNGSEP, H(SX + 0.7, 0.55, 0.2), 0.7], [SAMA[0], H(P3x), 0.45], [SAMA[1], H(P3x + WB3), 0.45], [PAS, H(31.6), 0.8], [TUTUP, H(WX - 0.1, 0.1), 1.2]], h = hits.filter(([a]) => t >= a && t < a + 0.9 && a >= v.from - 0.01).pop(), asap = t >= JEPIT && t < PAS, seret = t >= C.berhenti && t < PAS + 0.4;
    debu.forEach((q, i) => { q.visible = !!h || asap || seret; if (!q.visible) return; if (h && !(seret && i % 2)) { const u = (t - h[0]) / 0.9, a = i * 2.4; q.position.set(h[1][0] + Math.cos(a) * h[2] * (0.4 + 0.75 * u), h[1][1] + 0.04 + 0.3 * u * hash(i, 1, 146) * Math.min(1, h[2]), h[1][2] + Math.sin(a) * h[2] * 0.5 * (0.5 + 0.8 * u)); q.scale.setScalar((0.1 + 0.3 * u) * Math.min(1.4, 0.5 + h[2] * 0.6)); q.material.color.set("#ecd7ae"); q.material.opacity = 0.5 * (1 - u) ** 1.4; return; }
      const u = (t * 1.6 + hash(i, 2, 147)) % 1, dekat = seret && i % 2, X = dekat ? x + WB3 + 0.1 - 1.6 * u : x + 0.98 - 0.35 * u; q.visible = (asap || !!dekat) && i < (seret ? 40 : 14) && (!dekat || t < PAS + 0.1); q.position.set(X, tinggi(X) + (dekat ? 0.05 + 0.25 * u : 0.66 + 0.25 * u), (dekat ? 0.5 : 0.12) * (hash(i, 3, 147) - 0.5)); q.scale.setScalar(dekat ? 0.12 + 0.4 * u : 0.05 + 0.18 * u); q.material.color.set(dekat ? "#ecd7ae" : "#f4f4f4"); q.material.opacity = (dekat ? 0.42 : 0.4) * (1 - u); });
  };
  return w;
}
const PANJAT_JALUR: P3[] = [[-0.97, 0.5, 0], [-0.95, 0.66, 0], [-0.82, 1.06, 0], [-0.58, 1.42, 0], [-0.3, 1.62, 0], [-0.24, 1.72, 0]];
