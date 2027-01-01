/* "Balas chat" (TREATMENT.md): the small builders and something big. "Kamu" only wants to answer a message; every fix brings the next problem, until something everybody knows stands there.
   Built to the voice: jam.ts. The place is bukit.ts, what they build gedung.ts, the phone hape.ts, the villagers ramai.ts, the old photo foto.ts. Everything below is a pure function of the time. */
import * as T from "three";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { TAU, V, clamp, mix, ring, seg, smooth, std, studio, type P3, type World } from "../../src/mini/alat.ts";
import { builder, lerp3, type Act, type Motion } from "../../src/mini/tukang.ts";
import { bake, batang, bola, cat, kawanan, kotak, putar, type Part } from "./bahan.ts";
import { LAPAK, PEMETIK, caping, createBukit, warga } from "./bukit.ts";
import { AT as TAIPEI, createFoto } from "./foto.ts";
import { BATA, MENARA, createGedung } from "./gedung.ts";
import { createHape } from "./hape.ts";
import { BASAH, BAR1, BELUM, BOLA, C, CANTOL, COLOK, DARAT, FOTO, GAGAL, GEDUNG, HUJAN, KACA, LANTAI, LEBAR, LT, LUNCUR, MABUK, MATI, NAIK, PENUH, RANGKA, RETAK, ROBOH, SEMPIT, SILANG, TEBAL, TENANG, TINGGI, TOTAL, TUMPUK, TUMPUK2, ayun, condong, geser, lantai } from "./jam.ts";
import { S, createRamai } from "./ramai.ts";

const H = LEBAR / 2, ROOF = TINGGI + 0.06, [LX, , LZ] = LAPAK, ZIP: P3 = [-2.2, TINGGI + 0.75, 2.45], MENARAH = MENARA.n * BATA.BH + 0.07;
// ---- cameras: from, what the places count from (the world or the old photo), eye a > b, look-at a > b, lens angle, half the width of the sun's shadow
type Shot = [number, P3, P3, P3, P3, number, number, "f"?];
const HOOK: [P3, P3, number] = [[LX - 0.2, 0.2, LZ + 1.28], [LX + 0.03, 0.335, LZ], 33], SHOTS: Shot[] = [
  [0, HOOK[0], [LX - 0.18, 0.2, LZ + 1.2], HOOK[1], HOOK[1], HOOK[2], 14],
  [C.gagal, [LX + 0.09, 0.5, LZ + 0.66], [LX + 0.06, 0.48, LZ + 0.54], [LX, 0.44, LZ + 0.04], [LX, 0.45, LZ + 0.04], 28, 4],
  [C.bukit, [LX - 0.35, 0.42, LZ + 2.6], [0.5, 17.5, -7], [LX + 0.5, 0.55, LZ - 3], [5.2, 8.6, -56], 42, 26],
  [C.bata, [1.7, 0.95, 3.0], [1.4, 1.0, 2.6], [-0.06, 0.52, 0], [-0.03, 0.58, 0], 40, 5],
  [C.nongol, [0.5, 1.5, 1.05], [0.34, 1.44, 0.82], [0, 1.17, 0.04], [0, 1.2, 0.04], 36, 4],
  [C.lagi, [2.1, 0.8, 3.5], [2.3, 1.5, 3.9], [0, 0.95, 0], [0, 1.75, 0], 44, 6],
  [C.tinggi, [-2.2, 0.35, 4.3], [-1.9, 0.35, 3.9], [0, 2.25, 0], [0, 2.4, 0], 68, 8],
  [C.bawah, [-3.1, 0.8, 1.0], [-2.65, 0.66, 0.75], [-0.9, 0.42, 0.02], [-0.9, 0.36, 0.02], 40, 4],
  [C.tebal, [-3.3, 1.5, 5.0], [-2.9, 1.3, 4.4], [0, 0.78, 0], [0, 0.72, 0], 44, 6],
  [C.sempit, [0.5, 1.15, 3.5], [0.2, 0.95, 2.9], [0, 0.85, 0], [0, 0.72, 0], 40, 4],
  [17.9, [0.24, 0.62, 1.9], [0.12, 0.55, 1.62], [0, 0.44, 0], [0, 0.44, 0], 36, 4],
  [C.baja, [4.4, 1.5, 7.0], [3.9, 1.35, 6.4], [0, 0.8, 0.5], [0, 0.85, 0.5], 46, 7],
  [C.tiang, [2.7, 0.95, 6.2], [2.4, 0.9, 5.7], [0, 0.95, 2.2], [0, 0.85, 2.3], 42, 6],
  [C.naik, [7, 1.6, 21], [10, 8, 46], [0, 5, 0], [0, 14.6, 0], 46, 24],
  [C.hujan, [2.7, 29.85, 5.6], [2.2, 29.7, 4.9], [0.1, 28.95, 0.9], [0.15, 29.0, 1.0], 42, 6],
  [C.basah, [0.72, 29.2, 2.6], [0.66, 29.2, 2.48], [0.6, 29.24, 1.64], [0.6, 29.24, 1.64], 34, 4],
  [C.kaca, [4.4, 27.7, 8.0], [3.6, 27.3, 6.9], [0, 26.7, 2.4], [0, 26.5, 2.4], 42, 6],
  [C.cantol, [1.9, 27.75, 4.7], [1.5, 27.62, 4.2], [0.42, 27.0, 2.55], [0.45, 27.05, 2.55], 36, 4],
  [C.aman, [13, 7, 50], [12.4, 7, 48.5], [0, 14.4, 0], [0, 14.4, 0], 44, 24],
  [C.belum, [-0.2, 29.15, 2.85], [-0.1, 29.14, 2.6], [0.6, 29.1, 1.6], [0.6, 29.1, 1.6], 36, 4],
  [C.layar, [16, 7, 46], [13, 6, 43], [0.6, 14.2, 0], [0.6, 14.2, 0], 44, 24],
  [36.5, [5.6, 1.1, 15], [5.0, 1.1, 13.6], [0.3, 12.6, 0], [0.3, 13.0, 0], 66, 22],
  [C.oleng, [1.5, 29.75, 5.9], [1.2, 29.65, 5.5], [0, 28.95, 0.8], [0, 28.95, 0.8], 44, 6],
  [C.silang, [7.5, 3.6, 18], [6.6, 4.4, 16.5], [0, 4.3, 2.4], [0, 4.5, 2.4], 48, 14],
  [C.kaku, [12, 9, 47], [11, 9, 45], [0, 14.4, 0], [0, 14.4, 0], 44, 24],
  [C.pucuk, [8, 27, 20], [7, 26.6, 18], [0, 25.2, 0], [0, 25.6, 0], 44, 10],
  [C.mabuk, [0.8, 29.5, 3.5], [0.72, 29.46, 3.2], [0.6, 29.03, 1.6], [0.6, 29.05, 1.6], 32, 4],
  [C.bola, [5.4, 28.2, 15.5], [4.2, 26.9, 12.6], [0, 26.4, 0], [0, 25.3, 0], 46, 10],
  [C.kiri, [0.3, 25.0, 15.2], [0.2, 24.9, 14.2], [0, 24.5, 0], [0, 24.5, 0], 46, 10],
  [FOTO[0], [0.35, 1.5, 7.3], [-0.1, 1.3, 6.3], [0, 1.45, 0.4], [0, 1.4, 0.4], 46, 6, "f"],
  [C.tenang, [1.3, 29.3, 4.0], [1.05, 29.24, 3.4], [0.45, 29.06, 1.5], [0.5, 29.08, 1.5], 38, 5],
  [C.penuh, [0.7, 29.2, 2.75], [0.65, 29.2, 2.56], [0.6, 29.22, 1.64], [0.6, 29.24, 1.64], 34, 4],
  [C.padahal, [1.7, 29.3, 5.0], [1.5, 29.25, 4.6], [0.45, 28.92, 2.3], [0.45, 28.94, 2.3], 38, 5],
  [C.hasil, [1.5, 29.25, 4.9], [15, 9, 57], [0.45, 29.0, 2.2], [0, 15.4, 0], 44, 24],
  [C.habis, [0.7, 29.2, 2.72], [0.66, 29.2, 2.58], [0.6, 29.22, 1.64], [0.6, 29.22, 1.64], 35, 4],
  [C.bawah2, [-2.24, 30.9, 2.52], [-2.26, 30.7, 2.54], [-2.62, 20.8, 2.8], [-2.7, 20.6, 2.86], 40, 12],
  [C.pulang, [LX - 0.5, 0.42, LZ + 2.1], HOOK[0], [LX, 0.6, LZ], HOOK[1], 40, 14],
];
function shotAt(t: number) {
  let i = SHOTS.length - 1; while (t < SHOTS[i][0]) i--; const s = SHOTS[i], u = clamp((t - s[0]) / ((SHOTS[i + 1]?.[0] ?? TOTAL) - s[0])), e = s[0] === C.pulang ? smooth(seg(t, 63.25, 63.85)) : s[0] === C.hasil ? smooth(seg(t, C.hasil + 0.1, 59.95)) ** 1.5 : s[0] === C.bukit ? smooth(seg(t, 2.2, 3.35)) : u, o: P3 = s[7] ? TAIPEI : [0, 0, 0];
  const eye = lerp3(s[1], s[2], e).map((x, k) => x + o[k]) as P3, at = lerp3(s[3], s[4], e).map((x, k) => x + o[k]) as P3;
  const ikut = s[0] === C.mabuk ? 1 : s[0] === C.belum ? 0.85 : s[0] === C.oleng ? 0.55 : 0; eye[0] += ikut * geser(TINGGI, t); at[0] += ikut * geser(TINGGI, t);      // the roof shots ride along with the sway
  for (const [h, a] of [[GAGAL, 0.004], [TUMPUK, 0.02], [RETAK, 0.02], ...TEBAL.map((h) => [h, 0.03]), ...SEMPIT.map((h) => [h, 0.012]), [RANGKA[0], 0.05], [RANGKA[1], 0.04], [ROBOH[1], 0.04], [CANTOL, 0.01], [SILANG[0], 0.08], [BOLA, 0.1], [GEDUNG, 0.12]] as [number, number][]) if (h >= s[0]) eye[1] += ring(t, h, a);
  return { from: s[0], eye, at, fov: s[0] === C.pulang ? mix(s[5], HOOK[2], e) : s[5], r: s[6] };
}

/** one man at one moment */
type Pose = { m: number; p: P3; turn: number; act: Act; motion?: Motion; tip?: number; hop?: number };
const ke = (x: number, z: number, X: number, Z: number) => Math.atan2(X - x, Z - z);
const di = (m: number, x: number, y: number, z: number, act: Act, X = x, Z = z + 1, more: Partial<Pose> = {}): Pose => ({ m, p: [x, y, z], turn: ke(x, z, X, Z), act, ...more });
/** a walk from a to b between two times; he stands before and after it */
const jalan = (m: number, a: [number, number], b: [number, number], t: number, t0: number, t1: number, y: number, act: Act, akhir: Act = act, X = b[0], Z = b[1] + 1): Pose => { const u = smooth(seg(t, t0, t1)), d = Math.hypot(b[0] - a[0], b[1] - a[1]), go = u > 0.001 && u < 0.999; return { m, p: [mix(a[0], b[0], u), y, mix(a[1], b[1], u)], turn: go ? ke(a[0], a[1], b[0], b[1]) : u < 0.5 ? ke(a[0], a[1], b[0], b[1]) : ke(b[0], b[1], X, Z), act: u >= 0.999 ? akhir : act, motion: go ? { step: (u * d) / (0.24 * S) } : undefined }; };
/** the roof, and everybody on it, moves with the tower */
const atas = (t: number, q: Pose): Pose => { const l = Math.atan2(geser(TINGGI, t) - geser(TINGGI - LT, t), LT); return { ...q, p: [q.p[0] + geser(q.p[1], t), q.p[1], q.p[2]], tip: (q.tip ?? 0) + l * 0.4 }; };

export function createBalasChat(gl: T.WebGLRenderer): World {
  const s = studio(gl, { top: "#2a8bd8", low: "#dcf2f8", key: 3.25, keyColor: "#ffe7bd", keyAt: [-5, 9, 6], fill: 0.8, env: 0.38, view: { eye: [2, 2, 10], at: [0, 2, 0], fov: 39 } }), sun = s.root.children[0] as T.DirectionalLight, sky = s.root.children[3] as T.Mesh, root = s.root; sky.scale.setScalar(3.1);
  const L = createBukit(root), G = createGedung(root), F = createFoto(root), HP = createHape(root), ramai = createRamai(root, 90), M = cat(0.75), topi = caping(root), rata = (c: string) => () => c, mesh = (ps: Part[], p: T.Object3D = root) => { const q = new T.Mesh(bake(ps), M); q.castShadow = q.receiveShadow = true; p.add(q); return q; };

  // ---- what lies about: bricks on a pallet, a barrow, steel on trestles, a table and a pail on the roof
  const halaman = new T.Group(); root.add(halaman); { const ps: Part[] = []; for (const [X, Z, n] of [[-2.6, -1.6, 5], [2.8, -2.0, 6], [-3.4, 1.0, 3]]) for (let j = 0; j < n; j++) for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) ps.push(kotak(0.286, 0.088, 0.137, [X + (i - 1.5) * 0.3, 0.1 + j * 0.1, Z + k * 0.15], rata(["#c8614a", "#b9543f", "#d27458", "#a94a38"][(i + j * 3 + k) % 4])), ...(j ? [] : [kotak(0.3, 0.05, 0.34, [X + (i - 1.5) * 0.3, 0.025, Z + 0.07], "#b67d48")])); mesh(ps, halaman).userData.noLine = true; }
  mesh([0, 1, 2, 3, 4].map((i): Part => kotak(0.34, 0.11, 0.22, [3.9 + 0.36 * (i % 2), 0.06 + 0.11 * Math.floor(i / 2), -0.6], rata(i % 2 ? "#d9cfba" : "#c9bda4"), [0, 0.15 * i, 0], 0.04)), halaman);
  const baja = new T.Group(); root.add(baja); mesh([0, 1, 2, 3].flatMap((i): Part[] => [kotak(2.6, 0.03, 0.15, [-4.4, 0.16 + 0.2 * Math.floor(i / 2), 1.2 + 0.22 * (i % 2)], rata("#c9482f"), undefined, 0), kotak(2.6, 0.03, 0.15, [-4.4, 0.3 + 0.2 * Math.floor(i / 2), 1.2 + 0.22 * (i % 2)], rata("#c9482f"), undefined, 0), kotak(2.6, 0.13, 0.03, [-4.4, 0.23 + 0.2 * Math.floor(i / 2), 1.2 + 0.22 * (i % 2)], rata("#a93b27"), undefined, 0)]).concat([kotak(0.1, 0.14, 0.7, [-5.3, 0.07, 1.3], "#b67d48"), kotak(0.1, 0.14, 0.7, [-3.5, 0.07, 1.3], "#b67d48")]), baja);
  const bangku = mesh([kotak(0.62, 0.035, 0.3, [0, 0.3, 0], "#b67d48"), ...[-1, 1].flatMap((a) => [-1, 1].map((b) => batang([a * 0.26, 0, b * 0.11], [a * 0.25, 0.29, b * 0.1], 0.018, "#8a5a32", 7)))]), ember = mesh([putar([[0, 0], [0.07, 0], [0.095, 0.15], [0.085, 0.15], [0.064, 0.015], [0, 0.015]], [0, 0, 0], rata("#3f9ab8"), undefined, 22)]), gulung = mesh([putar([[0.05, -0.1], [0.13, -0.1], [0.13, -0.08], [0.08, -0.08], [0.08, 0.08], [0.13, 0.08], [0.13, 0.1], [0.05, 0.1]], [0, 0.13, 0], "#c79a62", [0, 0, Math.PI / 2], 22)]);
  const teko = mesh([putar([[0, 0], [0.07, 0], [0.085, 0.05], [0.05, 0.11], [0, 0.12]], [0, 0, 0], rata("#e2574c"), undefined, 18)]);

  // ---- weather and dust
  const hujan = kawanan(new T.BoxGeometry(0.012, 0.42, 0.012), new T.MeshBasicMaterial({ color: "#e8f6ff", transparent: true, opacity: 0.62, depthWrite: false }), 420, root, false), percik = kawanan(new T.TorusGeometry(0.05, 0.006, 6, 16).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: "#f4fbff", transparent: true, opacity: 0.8, depthWrite: false }), 60, root, false);
  const mendung = new T.Mesh(bake([[0, 0, 0, 1.5], [1.7, -0.2, 0.2, 1.2], [-1.7, -0.25, 0.1, 1.15], [0.8, 0.5, -0.3, 1.1], [-0.9, 0.45, -0.2, 1.05], [3.0, -0.4, 0, 0.8], [-3.0, -0.4, 0, 0.8]].map(([x, y, z, r]): Part => [new T.SphereGeometry(r, 22, 14).scale(1.2, 0.72, 0.9).translate(x, y, z), (_, Y) => (Y < -0.35 ? "#7d8b99" : "#aebac4")])), std("#ffffff", 1, { vertexColors: true })); mendung.userData.noLine = true; root.add(mendung);
  const angin = kawanan(new T.SphereGeometry(1, 10, 8), new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.72, depthWrite: false }), 70, root, false), daun = kawanan(new T.SphereGeometry(0.06, 8, 6).scale(1.5, 0.25, 0.8), std("#7fbf4a", 0.8), 24, root, false), bintang = kawanan(bake([0, 1, 2, 3, 4].map((k): Part => [new T.ConeGeometry(0.011, 0.034, 4).translate(0, 0.017, 0).rotateZ((k / 5) * TAU), rata("#ffd21f")]).concat([bola(0.011, [0, 0, 0], rata("#ffd21f"))])), new T.MeshBasicMaterial({ vertexColors: true }), 6, root, false);
  const lunak = canvasTex(128, 128, (g) => { const d = g.createRadialGradient(64, 64, 4, 64, 64, 62); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }), debu = Array.from({ length: 36 }, () => { const q = new T.Sprite(new T.SpriteMaterial({ map: lunak, color: "#e8d6b4", transparent: true, depthWrite: false })); root.add(q); return q; });
  const tali = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 1, 7).translate(0, 0.5, 0), std("#3b3430", 0.7)); tali.userData.noLine = true; root.add(tali);
  const kilat = mesh([0, 1, 2, 3, 4, 5].map((k): Part => [new T.ConeGeometry(0.008, 0.06, 5).translate(0, 0.06, 0).rotateZ((k / 6) * TAU), rata("#ffe23a")])); kilat.userData.noLine = true;

  // ---- the men. 0 is the foreman, "kamu"
  const IDX = [4, 1, 2, 3, 5, 6, 7, 8, 10], figs = IDX.map(() => { const g = new T.Group(); root.add(g); return g; }), play = figs.map((g, k) => builder("BALOK MAINAN", IDX[k], g)); figs.forEach((g) => { g.scale.setScalar(S); g.traverse((o) => (o.userData.noLine = true)); });
  const R = ROOF, cheer = (t: number, at: number, a: Act = "up"): Act => (t > at ? "cheer" : a), takut = (t: number, at: number, a: Act = "idle"): Act => (t > at ? "duck" : a);
  function orang(t: number): Pose[] {
    if (t < C.bukit) return [di(0, LX, 0, LZ, "up", LX - 0.15, LZ + 2, { tip: 0.09 * Math.sin((TAU * t) / 1.82), hop: t > 0.5 && t < 0.95 ? 0.035 * Math.sin(Math.PI * seg(t, 0.5, 0.95)) : 0 })];
    if (t < C.bata) return [di(0, LX, 0, LZ, "up", LX + 1, LZ - 3, { hop: 0.05 * Math.abs(Math.sin(t * 7)) })];
    if (t < C.nongol) { const u = seg(t, 4.72, 5.1), a: P3 = [-0.3, 0, 0.95], y = 0.8; return [u < 1 ? { m: 0, p: [mix(a[0], 0, u), mix(0, y, u) + 1.5 * u * (1 - u), mix(a[2], 0, u)], turn: mix(2.3, 0.35, u), act: u > 0 ? "up" : "idle" } : di(0, 0, y, 0, "up", 0.4, 1), di(1, -0.85, 0, -0.25, cheer(t, 5.1, t < TUMPUK ? "up" : "idle"), 0, 0), di(2, 0.95, 0, 0.35, cheer(t, 5.16, t < TUMPUK ? "up" : "idle"), 0, 0), di(3, 0.75, 0, -0.75, cheer(t, 5.22, "hold"), 0, 0), di(4, -1.25, 0, 0.25, "hold", 0, 0)]; }
    if (t < C.lagi) return [di(0, 0, 0.8, 0, "up", 0.35, 1, { tip: 0.05 * Math.sin(t * 2.2), hop: t > BAR1 ? 0.06 * Math.abs(Math.sin((t - BAR1) * 9)) * Math.exp(-2 * (t - BAR1)) : 0 })];
    if (t < C.tinggi) return [di(0, 0, G.tinggiTumpuk(t), 0, t < TUMPUK2 + 0.1 ? "duck" : "up", 0.5, 1), di(1, -0.8, 0, 0.35, cheer(t, TUMPUK2 + 0.1), 0, 0), di(2, 0.85, 0, 0.45, cheer(t, TUMPUK2 + 0.16), 0, 0), di(3, 0.75, 0, -0.6, cheer(t, TUMPUK2 + 0.2, "push"), 0, 0), di(4, -0.9, 0, -0.5, "push", 0, 0)];
    if (t < C.sempit) { const y = MENARAH - 0.03, goyah = t > RETAK && t < TEBAL[1]; const atasM = di(0, 0.1, y, 0.35, goyah ? "duck" : "up", 0.5, 2, { tip: goyah ? 0.12 * Math.sin(t * 16) : 0 });
      if (t < C.bawah) return [atasM, di(1, 1.15, 0, 1.55, "hold", 0, 0), di(2, -1.1, 0, 1.45, "hold", 0, 0), di(3, 0.72, 0, 1.9, "idle", 0, 0), di(4, 1.5, 0, 0.6, "push", 0, 0)];
      if (t < C.tebal) { const lari = (m: number, x: number, z: number, d: number): Pose => t < RETAK + 0.1 + d * 0.06 ? di(m, x, 0, z, t > 11.0 ? (m % 2 ? "push" : "hold") : "idle", -0.9, z) : jalan(m, [x, z], [x - 0.16, z + 0.16 * Math.sign(z)], t, RETAK + 0.1 + d * 0.06, RETAK + 0.45, 0, "duck", "duck", -0.8, 0); return [atasM, lari(1, -1.08, 0.34, 0), lari(2, -1.1, -0.36, 1), lari(3, -1.32, 0.58, 2), lari(4, -1.3, -0.6, 3)]; }
      return [atasM, di(1, -1.95, 0, 1.2, cheer(t, TEBAL[1] + 0.12), 0, 0), di(2, 1.9, 0, 1.5, cheer(t, TEBAL[1] + 0.18), 0, 0), di(3, 0.55, 0, 2.15, cheer(t, TEBAL[1] + 0.22, "hold"), 0, 0), di(4, -0.8, 0, 2.1, cheer(t, TEBAL[1] + 0.14), 0, 0), di(5, 2.1, 0, 0.3, cheer(t, TEBAL[1] + 0.2, "push"), 0, 0)]; }
    if (t < C.baja) { const w = G.jarakDinding(t), pas = t > SEMPIT[2] - 0.05, goyang = 0.14 * Math.sin(t * 15) * (pas ? 1 : 0); return [di(0, 0, pas ? 0.13 + 0.02 * Math.sin(t * 11) : 0, 0.06, pas ? "up" : t > SEMPIT[0] ? "duck" : "hold", 0.1, 2, { tip: goyang }), ...[-1, 1].map((d, k): Pose => t < SEMPIT[1] + 0.1 ? di(1 + k, d * Math.min(0.55, w - 0.14), 0, 0.12, t > SEMPIT[0] - 0.1 ? "push" : "idle", d * 2, 0.12) : jalan(1 + k, [d * 0.24, 0.14], [d * 0.62, 0.98], t, SEMPIT[1] + 0.1, SEMPIT[1] + 0.55, 0, "duck", "duck", 0, 0.1)), ...(t > 17.9 ? [di(3, 0.34, 0, 0.92, "pull", 0, 0.1), di(4, -0.36, 0, 0.9, "pull", 0, 0.1)] : [di(3, 0.95, 0, 1.3, takut(t, SEMPIT[0] + 0.1), 0, 0), di(4, -1.1, 0, 1.25, takut(t, SEMPIT[0] + 0.16), 0, 0)])]; }
    if (t < C.tiang) return [di(0, 1.45, 0, 3.0, t > RANGKA[1] + 0.15 ? "cheer" : t > RANGKA[0] - 0.25 ? "duck" : "hold", 0, 0), di(1, -1.5, 0, 3.2, cheer(t, RANGKA[1] + 0.2), 0, 0), di(2, 2.9, 0, 2.6, cheer(t, RANGKA[1] + 0.24), 0, 0), di(3, -0.4, 0, 3.6, cheer(t, RANGKA[1] + 0.18), 0, 0), di(4, 2.7, 0, 2.4, cheer(t, RANGKA[1] + 0.28, "hold"), 0, 0), di(5, -2.6, 0, 3.0, "up", 0, 0), di(6, 0.3, 0, 0.2, "hold", 1, 1)];
    if (t < C.naik) { const dorong = t < ROBOH[0] + 0.05, Y = LT + 0.06, lihat = t > ROBOH[1] + 0.1; return [di(0, 0.05, Y, 2.15, t > ROBOH[0] && t < ROBOH[1] + 0.15 ? "duck" : lihat ? "cheer" : "hold", 0.6, 6), ...[-0.42, 0, 0.42].map((x, k): Pose => dorong ? di(1 + k, x, 0, 2.06 + 0.04 * Math.abs(Math.sin(t * 7 + k)), "push", x, 5) : di(1 + k, x, 0, 2.1, cheer(t, ROBOH[1] + 0.12 + 0.05 * k, "push"), x, 5)), di(4, 1.45, 0, 2.95, t < 22.8 ? "hug" : takut(t, ROBOH[0]), 0.85, 2.4), di(5, -1.5, Y, 2.1, lihat ? "cheer" : "idle", 0, 6), di(6, 1.5, Y, 2.0, "push", 2.4, 2.4)]; }
    if (t < C.hujan) { const Y = lantai(t) * LT + 0.06; return [di(0, 0.6, Y, 1.7, "cheer", 1, 5), di(1, -0.9, Y, 1.6, "up", 0, 5), di(2, 1.6, Y, 0.4, "push", 2, 2), di(3, -1.7, Y, 0.6, "up", 0, 5), di(4, 1.1, 0, 4.2, "hold", 0, 0), di(5, -1.4, 0, 4.0, "cheer", 0, 0)]; }
    if (t < C.kaca) { const b = t > HUJAN; return [di(0, 0.6, R, 1.6, b && t < C.basah ? "duck" : t < C.basah ? "cheer" : "up", 0.75, 4, { tip: t > C.basah ? 0.06 * Math.sin(t * 9) : 0 }), jalan(1, [-0.7, 1.4], [-0.55, 0.2], t, HUJAN + 0.15, HUJAN + 0.7, R, b ? "duck" : "idle", "duck", 1, 3), di(2, 1.55, R, 0.9, takut(t, HUJAN + 0.1, "hold"), 1, 4), di(3, -1.5, R, 1.7, takut(t, HUJAN + 0.16), 0, 5), di(4, -0.15, R, 1.9, takut(t, HUJAN + 0.06, "cheer"), 0.4, 5), di(5, 0.3, R, 0.3, "duck", 1, 3)]; }
    if (t < C.aman) { const Y = (LANTAI - 2) * LT + 0.06, pas = t > CANTOL + 0.1; return [di(0, 1.3, Y, 2.0, pas ? "cheer" : "hold", 2, 6), di(1, -0.35, Y, 2.12, t > KACA && t < C.cantol || pas ? "cheer" : "up", 0, 5), di(2, 0.4, Y, 2.12, t > KACA + 0.06 && t < C.cantol || pas ? "cheer" : "up", 0, 5), di(3, -1.3, Y, 1.9, "hold", 0, 4), di(4, 0.62, Y + LT, 2.16, pas ? "cheer" : t > C.cantol ? "pull" : "hold", 0.5, 4), di(5, -0.55, Y + LT, 2.16, pas ? "cheer" : "pull", 0, 4), di(6, 0.2, R, 1.5, "pull", 0.2, 5)]; }
    if (t < C.silang) { if (t < C.oleng) { const kaget = t > BELUM + 0.25; return [atas(t, di(0, 0.6, R, 1.6, kaget ? "duck" : "up", -0.3, 4, { tip: kaget ? 0.18 : 0 })), atas(t, di(1, -0.6, R, 0.9, takut(t, 34.5, "sit"), -1, 4)), atas(t, di(2, 1.4, R, 0.7, takut(t, 34.6, "cheer"), 0, 4)), atas(t, di(3, -1.5, R, 1.5, takut(t, 34.55), -1, 4)), di(4, 1.3, 0, 4.4, takut(t, 34.6, "cheer"), 0, 0), di(5, -1.6, 0, 4.2, takut(t, 34.6, "cheer"), 0, 0)]; }
      return [0, 1, 2, 3, 4, 5].map((m) => { const g = -1.15 * Math.sin((TAU * (t - 0.17)) / 1.25) * (m ? 1 : 0.9), x0 = [0.6, -0.9, 1.3, -1.6, 0.1, -0.3][m], x = Math.max(-2.15, Math.min(2.15, x0 - g * 0.85)); return atas(t, di(m, x, R, [1.6, 0.9, 0.2, 1.7, -0.4, 2.0][m], m % 3 === 1 ? "fly" : "duck", x + 0.3 * Math.sin(t * 2 + m), 5, { tip: 0.32 * Math.cos((TAU * t) / 1.25 + 0.3 * m) })); }); }
    if (t < C.pucuk) { const k = t > SILANG[0] + 0.15; return [di(0, 1.2, 0, 5.2, k ? "cheer" : "hold", 0, 0), di(1, -1.3, 0, 4.6, k ? "cheer" : "up", 0, 0), di(2, 2.4, 0, 4.4, k ? "cheer" : "up", 0, 0), di(3, -2.6, 0, 4.7, k ? "cheer" : "up", 0, 0), di(4, 0.1, 0, 4.9, k ? "cheer" : "up", 0, 0), atas(t, di(5, -0.8, R, 1.9, k ? "cheer" : "duck", 0, 5)), atas(t, di(6, 1.0, R, 1.9, k ? "cheer" : "duck", 0, 5))]; }
    if (t < C.bola) { const g = 0.45 * Math.sin((TAU * t) / 1.2); return [atas(t, di(0, 0.6, R, 1.6, t > MABUK ? "duck" : "hold", 0.75 + g, 3.4, { tip: 0.34 * Math.sin((TAU * (t + 0.1)) / 1.2) })), atas(t, di(1, -0.7 - 0.2 * g, R, 1.2, "duck", -1, 4, { tip: -0.25 * Math.sin((TAU * t) / 1.2) })), atas(t, di(2, 1.6 - 0.2 * g, R, 1.0, "fly", 1, 4, { tip: -0.25 * Math.sin((TAU * t) / 1.2 + 0.5) })), atas(t, di(3, -1.5, R, 1.8, "duck", 0, 4)), atas(t, di(4, 0.0, R, 0.3, "duck", 0, 4))]; }
    if (t < FOTO[0]) { const Y0 = (LANTAI - 4) * LT + 0.06, Y1 = Y0 + LT, ada = t > BOLA + 0.12 && t < C.kiri, x = ayun(t), c = condong(t); return [atas(t, di(0, 1.95, Y1, 2.05, ada ? "cheer" : t > C.kiri ? "hold" : "hold", 0.4, 6)), atas(t, di(1, -1.95, Y1, 2.05, ada ? "cheer" : t < BOLA ? "up" : "hold", -0.4, 6)), atas(t, di(2, -1.9, Y0, 1.9, ada ? "cheer" : "hold", 0, 3, { tip: 0.35 * c })), atas(t, di(3, 1.95, Y0, 1.8, x > 0.5 ? "duck" : ada ? "cheer" : "hold", 0, 3)), atas(t, di(4, -1.2, Y0, 2.15, ada ? "cheer" : "up", 0, 6, { tip: 0.35 * c })), atas(t, di(5, 1.1, Y0, 2.15, ada ? "cheer" : "up", 0, 6)), atas(t, di(6, -0.8, R, 2.0, ada ? "cheer" : "pull", 0, 5)), atas(t, di(7, 0.9, R, 2.0, ada ? "cheer" : "pull", 0, 5))]; }
    if (t < C.tenang) return [];
    const Y1 = (LANTAI - 4) * LT + 0.06;
    if (t < C.padahal) { const naik = t > 54.5; return [di(0, 0.6, R, 1.6, naik ? "up" : "idle", 0.72, 4, { hop: t > PENUH[2] ? 0.07 * Math.abs(Math.sin((t - PENUH[2]) * 8)) * Math.exp(-1.5 * (t - PENUH[2])) : 0 }), di(1, -0.5, R, 1.3, t > PENUH[2] ? "cheer" : t > TENANG + 0.5 ? "idle" : "idle", 0.6, 2.4), di(2, 1.5, R, 1.1, t > PENUH[2] ? "cheer" : "idle", 0.6, 2.4), di(3, -1.2, R, 1.9, t > TENANG + 0.35 ? "sit" : "idle", 0, 5)]; }
    if (t < C.habis) { const Y = R, sorak = t > GEDUNG; return [di(0, 0.35, Y + 0.13 + 0.0, 2.44, sorak ? "sit" : "hold", 0.6, 9, { motion: { seat: 1 } }), ...[-1.5, -0.75, 1.15, 1.9].map((x, k): Pose => di(1 + k, x, Y + 0.13, 2.44, sorak || k % 2 ? "sit" : "idle", x + 0.1, 9, { motion: { seat: 1 } })), di(5, -1.1, 0, 4.4, sorak ? "cheer" : "idle", 0, 9), di(6, 1.4, 0, 4.6, sorak ? "cheer" : "hold", 0, 9), di(7, 0.2, 0, 4.9, sorak ? "cheer" : "idle", 0, 9), di(8, 1.9, Y1, 2.1, "cheer", 0, 9)]; }
    if (t < C.bawah2) return [di(0, 0.6, R, 1.6, t > MATI + 0.05 ? "duck" : "up", 0.72, 4, { tip: t > MATI ? 0.05 * Math.sin(t * 18) * Math.exp(-3 * (t - MATI)) : 0 }), di(1, -0.35, R, 1.25, takut(t, MATI + 0.15), 0.6, 3), di(2, 1.5, R, 1.15, takut(t, MATI + 0.22), 0.6, 3)];
    if (t < C.pulang) { const u = seg(t, LUNCUR, C.pulang) ** 1.8; return [u > 0 ? { m: 0, p: lerp3([ZIP[0], ZIP[1] - 0.5, ZIP[2]], [mix(ZIP[0], LX, 0.42), mix(ZIP[1], 0.5, 0.42), mix(ZIP[2], LZ, 0.42)], u), turn: -0.9, act: "up", tip: 0.3 } : di(0, -2.1, R + 0.13, 2.42, "up", -6, 6), di(1, -1.25, R, 2.0, "duck", -5, 5), di(2, -2.0, R, 1.35, "hold", -5, 5)]; }
    if (t < DARAT) { const u = seg(t, C.pulang, DARAT); return [{ m: 0, p: [LX + 0.34 * (1 - u), 1.45 * (1 - u ** 1.25), LZ - 0.25 * (1 - u)], turn: mix(-0.6, ke(LX, LZ, LX - 0.15, LZ + 2), u), act: "up", tip: 0.14 * (1 - u) }]; }
    return [di(0, LX, 0, LZ, t < DARAT + 0.16 ? "duck" : "up", LX - 0.15, LZ + 2, { tip: 0 })];
  }

  root.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && (m.geometry.type === "TubeGeometry" || m.geometry.type === "TorusGeometry")) m.userData.noLine = true; });
  const hide: T.Object3D[] = [...debu, ...L.soft, hujan.m, percik.m, angin.m, bintang.m, mendung], w = s.world(hide), Q = new T.Quaternion(), QZ = new T.Quaternion(), Z1 = V(0, 0, 1), Y1 = V(0, 1, 0), A = V(0, 0, 0), B = V(0, 0, 0); w.fog = new T.FogExp2("#cfe9f3", 0.0058); w.focus = (t, cam) => cam.position.distanceTo(V(...shotAt(t).at));
  w.update = (t, cam) => {
    const v = shotAt(t), foto = t >= FOTO[0] && t < FOTO[1];
    cam.near = 0.05; cam.far = 340; cam.fov = v.fov; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); sky.position.set(v.eye[0], foto ? 60 : 0, v.eye[2] - 10);
    const f = v.at, k = 1 + v.r / 16; sun.target.position.set(...f); sun.position.set(f[0] - 15 * k, f[1] + 24 * k, f[2] + 19 * k); sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -v.r, right: v.r, top: v.r, bottom: -v.r, near: 1, far: 34 * k + 60 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = 0.006 + 0.002 * v.r;
    const basah = t >= HUJAN && t < C.kaca, tiup = (t >= BELUM && t < C.silang) || (t >= C.pucuk && t < C.bola), tuju: P3 | null = t < C.bata || t >= C.pulang ? [LX, 0.45, LZ] : t >= C.hujan && t < C.basah ? null : (t >= 54.6 && t < MATI) ? [0.6, R + 0.45, 1.6] : (t >= C.naik && t < C.hujan) ? [0.6, lantai(t) * LT + 0.4, 1.7] : t >= C.lagi && t < C.bawah ? [0, t < C.tinggi ? 2.6 : 5.2, 0] : null;
    L.update(t, cam, tuju, t < C.bata || t >= C.pulang ? 0.285 : 1, false, !foto); G.update(t); F.update(t);
    halaman.visible = !foto; baja.visible = t >= C.baja && t < C.naik;

    // ---- the men and the phone
    const list = orang(t); figs.forEach((g, m) => { const n = list.find((q) => q.m === m); g.visible = !!n; if (!n) return; g.quaternion.identity(); const grips = play[m](t, [[0, [0, 0, 0], n.turn, n.act]], n.motion ?? {}); const ny = S * g.position.y; if (m === 0 && n.act === "up") grips?.forEach((c, j) => c.parent!.parent!.quaternion.setFromUnitVectors(V(0, -1, 0), V(j ? -0.055 : 0.055, 0.2, 0.045).normalize())); g.quaternion.setFromAxisAngle(Y1, n.turn); g.quaternion.premultiply(QZ.setFromAxisAngle(Z1, -(n.tip ?? 0))); g.position.set(n.p[0], n.p[1] + (n.motion?.seat ? 0 : ny) + (n.hop ?? 0), n.p[2]); });
    const b = list.find((q) => q.m === 0); HP.g.visible = !!b && t < TOTAL + 1; if (b) { const g = figs[0]; HP.update(t, t >= BASAH - 0.05 && t < C.kaca); const pos: P3 = b.act === "up" ? [0, 0.452, 0.052] : b.act === "hold" ? [0, 0.43, 0.14] : b.act === "sit" || b.act === "cheer" ? [0.15, 0.45, 0.02] : b.act === "duck" ? [0.05, 0.43, 0.08] : [0.1, 0.16, 0.12]; A.set(...pos).multiplyScalar(S).applyQuaternion(g.quaternion).add(g.position); HP.g.position.copy(A); HP.g.quaternion.copy(g.quaternion).multiply(Q.setFromAxisAngle(V(1, 0, 0), b.act === "up" ? -0.06 : -0.12)); }

    // ---- loose things: in the room, on the roof
    { const d = t >= C.sempit && t < C.baja, r = t >= C.hujan && !foto && t < C.pulang, g = (a: number) => geser(R, t) + Math.max(-2.1, Math.min(2.1, a)), l = Math.atan2(geser(TINGGI, t) - geser(TINGGI - LT, t), LT) * 0.25, geserB = t >= C.oleng && t < C.silang ? 1.1 * Math.sin((TAU * (t - 0.25)) / 1.25) : 0; bangku.visible = d ? t < SEMPIT[1] : r; ember.visible = gulung.visible = teko.visible = r; if (d) bangku.position.set(0.3, 0, -0.25); else for (const [q, x, z, k2] of [[bangku, 1.35, -0.5, 1], [ember, -1.1, 0.3, 1.35], [gulung, 0.1, -1.2, 1.6]] as [T.Object3D, number, number, number][]) { const X = Math.max(-2.1, Math.min(2.1, x + geserB * k2)); q.position.set(g(X), R, z); q.rotation.z = -l; } bangku.rotation.z = d ? 0 : -l; teko.position.copy(bangku.position); teko.position.y += 0.318; teko.rotation.z = bangku.rotation.z; }
    { const u = t >= C.bawah2; tali.visible = u && t < 63.85; if (u) { A.set(...(t < C.pulang ? ([LX, 0.6, LZ] as P3) : ([LX, 0.42 + 2.6 * smooth(seg(t, 63.42, 63.8)), LZ - 0.0] as P3))); B.set(...(t < C.pulang ? ZIP : ([LX + 1.0, 7, LZ - 0.75] as P3))).sub(A); const l = B.length(); tali.position.copy(A); tali.quaternion.setFromUnitVectors(Y1, B.divideScalar(l)); tali.scale.y = l; } }
    { const p = t < C.habis, u = (t - (p ? PENUH[2] : COLOK)) / 0.3; kilat.visible = u >= 0 && u < 1; if (p) kilat.position.set(0.6, R + 0.4, 1.6); else kilat.position.set(LX, 0.43, LZ); kilat.scale.setScalar(1 + 0.9 * u); }

    // ---- the neighbours
    const X = warga(t, t > RETAK && t < C.tebal ? "duck" : (t > RANGKA[1] && t < C.tiang) || (t > NAIK[0] && t < C.hujan) || t > GEDUNG && t < C.habis ? "cheer" : "idle"); ramai.set(foto ? [] : X); topi.set(foto ? [] : X.slice(0, PEMETIK).map((a) => ({ p: [a.p[0], a.p[1] + 0.43 * S, a.p[2]] as P3, r: a.turn })));

    // ---- rain, wind, leaves, stars, dust
    const deras = basah || (t > C.kaca && t < C.cantol); mendung.visible = t >= C.hujan && t < C.aman; mendung.position.set(mix(-3.5, 0, smooth(seg(t, C.hujan, HUJAN))), 32.6, -1.2); hujan.set(deras ? Array.from({ length: t < C.kaca ? 420 : 120 }, (_, i) => { const u = (t * (1.5 + 0.5 * hash(i, 1, 351)) + hash(i, 2, 351)) % 1, y = 32.2 - 9 * u; return { p: [(hash(i, 3, 351) - 0.5) * 8 + 1.5 * u, y, (hash(i, 4, 351) - 0.35) * 8] as P3, r: [0, 0, 0.2] as P3 }; }).filter((a) => a.p[1] > R || Math.abs(a.p[0]) > H || Math.abs(a.p[2]) > H) : []);
    percik.set(basah ? Array.from({ length: 60 }, (_, i) => { const u = (t * 2.4 + hash(i, 5, 352)) % 1, n = Math.floor(t * 2.4 + hash(i, 5, 352)); return { p: [(hash(i, n, 353) - 0.5) * 4.6, R + 0.012, (hash(n, i, 354) - 0.5) * 4.6] as P3, s: 0.3 + 1.1 * u }; }) : []);
    const lebar = v.r > 15, pusat = lebar ? 13 : f[1]; angin.set(tiup ? Array.from({ length: lebar ? 46 : 30 }, (_, i) => { const u = (t * (lebar ? 0.9 : 1.7) + hash(i, 1, 355)) % 1, S = lebar ? 15 : 3.4; return { p: [-S + 2 * S * u, pusat + (hash(i, 2, 355) - 0.45) * (lebar ? 26 : 2.6), (lebar ? 3.5 : 0.2) + (hash(i, 3, 355) - 0.5) * (lebar ? 5 : 3)] as P3, s: [(lebar ? 1.7 : 0.34) * Math.sin(Math.PI * u) + 1e-4, lebar ? 0.045 : 0.006, lebar ? 0.045 : 0.006] as P3 }; }) : []);
    daun.set(tiup ? Array.from({ length: 24 }, (_, i) => { const u = (t * 0.7 + hash(i, 1, 356)) % 1, S = lebar ? 14 : 3.6; return { p: [-S + 2 * S * u, pusat + (hash(i, 2, 356) - 0.45) * (lebar ? 24 : 2.4) + 0.4 * Math.sin(u * 14 + i), (lebar ? 4 : 0.6) + 2 * (hash(i, 3, 356) - 0.5)] as P3, r: [u * 20, i, u * 13] as P3, s: lebar ? 4 : 0.8 }; }) : []);
    bintang.set(t >= MABUK - 0.1 && t < C.bola && figs[0].visible ? Array.from({ length: 5 }, (_, i) => { const a = t * 5 + (i / 5) * TAU; A.set(0.1 * Math.cos(a), 0.34, 0.1 * Math.sin(a)).applyQuaternion(figs[0].quaternion).add(figs[0].position); return { p: [A.x, A.y, A.z] as P3, r: [0, 0, t * 4 + i] as P3, s: 1.1 }; }) : []);
    const hits: [number, P3, number][] = [[TUMPUK, [0, 0.05, 0.2], 0.6], [TUMPUK2, [0, 0.9, 0.2], 0.5], [RETAK, [-1.05, 0.25, 0], 0.5], [TEBAL[0], [0, 0.1, 1.4], 1.4], [TEBAL[1], [0, 0.1, 1.7], 1.6], ...SEMPIT.map((a): [number, P3, number] => [a, [0, 0.05, 0.5], 0.7]), [RANGKA[0], [0, 0.1, 2.5], 2.4], [ROBOH[1], [0, 0.12, 3.3], 1.3], [DARAT, [LX, 0.03, LZ], 0.28]], h = hits.filter(([a]) => t >= a && t < a + (a === DARAT ? 0.55 : 0.9) && a >= v.from - 0.01).pop();
    debu.forEach((q, i) => { q.visible = !!h; if (!h) return; const u = (t - h[0]) / (h[0] === DARAT ? 0.55 : 0.9), a = i * 2.4; q.position.set(h[1][0] + Math.cos(a) * h[2] * (0.4 + 0.75 * u), h[1][1] + 0.04 + 0.35 * u * hash(i, 1, 357) * Math.min(1.4, h[2]), h[1][2] + Math.abs(Math.sin(a)) * h[2] * 0.4 * (0.5 + 0.8 * u)); q.scale.setScalar((0.12 + 0.34 * u) * Math.min(1.6, 0.35 + h[2] * 0.6)); q.material.opacity = 0.5 * (1 - u) ** 1.4; });
  };
  return w;
}
