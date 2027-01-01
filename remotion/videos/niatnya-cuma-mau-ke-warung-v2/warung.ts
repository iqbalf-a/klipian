/* The shop of "ke warung" at the end of the road: a wooden kiosk full of small goods, its roller shutter, the sign. Built with the front to +z, then turned to look up the road (-x). Real size in metres. */
import * as T from "three";
import { hash } from "../../src/blocky/lowpoly.ts";
import { TAU, clamp, land, std, type P3 } from "../../src/mini/alat.ts";
import { plate } from "../../src/mini/rinci.ts";
import { bake, batang, baut, bola, cat, kasar, kawanan, kotak, pipa, potong, putar, type Part } from "./bahan.ts";
import { PINJAM, TUTUP, buka } from "./jam.ts";
import { mesh } from "./kereta.ts";

export const WX = 33.05, BAWAH = 0.13, TINGGI = 1.9;                         // the front plane, the sill, the height of the opening
/** height of the shutter's lower edge */
export const tepi = (t: number) => BAWAH + TINGGI * buka(t);
export function createWarung(root: T.Object3D) {
  const g = new T.Group(); g.position.set(WX, 0, 0); g.rotation.y = -Math.PI / 2; root.add(g); const M = cat(0.72), HIJAU = "#3f8f78", KREM = "#f6ead0", KAYU = "#9a6a40", W = 1.62, D = 2.3;
  const ps: Part[] = [kotak(3.7, 0.13, D + 0.2, [0, 0.055, -D / 2 + 0.02], "#cfc4ae")];
  // plank walls, a green band below; posts and a header round the opening
  for (const s of [-1, 1]) { for (let i = 0; i < 14; i++) for (const [y, h, c] of [[0.5, 0.76, HIJAU], [1.6, 1.42, KREM]] as [number, number, string][]) ps.push(kotak(0.05, h, D / 14 - 0.01, [s * W, y + 0.05, -(i + 0.5) * (D / 14)], hash(i, s + 2, 5) > 0.35 ? c : `#${new T.Color(c).multiplyScalar(0.9).getHexString()}`)); ps.push(kotak(0.3, 2.2, 0.09, [s * 1.47, 1.22, 0], KREM), kotak(0.3, 0.72, 0.105, [s * 1.47, 0.49, 0], HIJAU), kotak(0.05, 2.14, 0.1, [s * 1.32, 1.2, 0.03], "#8d979c")); for (let i = 0; i < 6; i++) ps.push(...baut(s * 1.52, 0.4 + i * 0.36, 0.05, 0.014)); }
  for (let i = 0; i < 19; i++) ps.push(kotak(0.165, 2.2, 0.04, [-W + 0.09 + i * 0.172, 1.2, -D], "#d9c7a0")); ps.push(kotak(3.3, 0.62, 0.1, [0, 2.36, 0], KREM), kotak(2.78, 0.26, 0.24, [0, 2.17, -0.1], "#8f9ba1"));
  // the roof: corrugated sheets with rust at the laps, on rafters
  const seng = (x: number, z: number, i: number): Part => { const G = new T.PlaneGeometry(0.84, 1.75, 36, 6).rotateX(-Math.PI / 2), p = G.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, 0.024 * Math.sin(p.getX(k) * TAU / 0.105)); G.computeVertexNormals(); G.rotateX(0.2).translate(x, 2.92 - z * 0.2 + 0.012 * (i % 2), z); return [G, (_, __, zz) => { const u = zz - z; return u > 0.78 || hash(Math.round(zz * 9), Math.round(x * 9), 6) > 0.86 ? "#b06a42" : i % 3 ? "#5f9db5" : "#6faabf"; }]; };
  const atap: Part[] = []; for (let i = 0; i < 5; i++) for (const z of [-1.75, -0.12]) atap.push(seng(-1.62 + i * 0.81, z, i + (z < -1 ? 2 : 0))); const am = cat(0.6, { side: T.DoubleSide }), aq = new T.Mesh(bake(atap), am); aq.castShadow = aq.receiveShadow = true; g.add(aq); for (const x of [-1.6, -0.55, 0.55, 1.6]) ps.push(kotak(0.07, 0.09, 3.3, [x, 2.86 + 0.1, -0.95], KAYU, [0.2, 0, 0])); for (const x of [-1.6, 1.6]) ps.push(batang([x, -0.05, 0.62], [x, 2.72, 0.62], 0.035, KAYU, 9), batang([x, 2.35, 0.6], [x, 2.6, 0.15], 0.022, KAYU, 7));
  // goods: shelves, jars, bottles, sachets on strings, a counter
  const rak: Part[] = [kotak(2.6, 0.05, 0.62, [0, 0.8, -0.45], "#b98452"), kotak(2.56, 0.68, 0.05, [0, 0.44, -0.2], "#d98f4e")]; for (let i = 0; i < 12; i++) rak.push(kotak(0.014, 0.66, 0.06, [-1.2 + i * 0.218, 0.44, -0.195], "#a8653a")); for (const y of [1.15, 1.55, 1.95]) rak.push(kotak(2.9, 0.035, 0.32, [0, y, -1.7], "#b98452")); const WARNA = ["#e8503a", "#f2b632", "#3fa7b8", "#6fae45", "#e87fae", "#f6f1e2", "#7a5bc0"];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) { const x = -1.32 + i * 0.165, y = 1.17 + r * 0.4, c = WARNA[(i * 3 + r * 2) % 7]; rak.push(r === 0 ? putar([[0, 0], [0.05, 0], [0.05, 0.14], [0.02, 0.19], [0.02, 0.24], [0, 0.24]], [x, y, -1.68], c, undefined, 12) : r === 1 ? kotak(0.12, 0.2 + 0.06 * hash(i, r, 7), 0.12, [x, y + 0.12, -1.68], c) : putar([[0, 0], [0.055, 0], [0.055, 0.13], [0, 0.13]], [x, y, -1.66], (_, yy) => (yy > y + 0.03 && yy < y + 0.1 ? c : "#e8ecee"), undefined, 14)); }
  for (let i = 0; i < 6; i++) { const x = -1.12 + i * 0.27; rak.push(putar([[0, 0], [0.085, 0], [0.09, 0.02], [0.09, 0.19], [0.07, 0.21], [0, 0.21]], [x, 0.825, -0.48], (_, y) => (y < 0.99 ? WARNA[(i * 2 + 1) % 7] : "#eaf5f7"), undefined, 18), putar([[0, 0.06], [0.03, 0.05], [0.082, 0.03], [0.082, 0], [0, 0]], [x, 1.03, -0.48], ["#d6423a", "#2f8f63"][i % 2], undefined, 18)); }
  for (let i = 0; i < 9; i++) for (let k = 0; k < 5; k++) rak.push(kotak(0.1, 0.105, 0.012, [-1.14 + i * 0.285, 1.93 - k * 0.112, -0.34 + 0.01 * (k % 2)], WARNA[(i * 2) % 7]), kotak(0.06, 0.04, 0.014, [-1.14 + i * 0.285, 1.935 - k * 0.112, -0.336 + 0.01 * (k % 2)], "#fff8e4")); rak.push(kotak(2.6, 0.02, 0.02, [0, 2.0, -0.34], "#6d777c")); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; rak.push(pipa([[1.02, 1.12, -0.5], [1.02 + 0.07 * Math.cos(a), 1.0, -0.5 + 0.07 * Math.sin(a)], [1.02 + 0.055 * Math.cos(a), 0.86, -0.5 + 0.055 * Math.sin(a)]], 0.021, i % 3 ? "#f4cf3a" : "#dbc23a")); }
  mesh(rak, M, g);
  // outside: a bench, crates of bottles, a sack, a broom
  const luar: Part[] = [kotak(0.95, 0.045, 0.3, [2.5, 0.45, 0.1], "#b67d48"), ...[[2.1, -0.02], [2.9, -0.02], [2.1, 0.22], [2.9, 0.22]].map(([x, z]) => batang([x, 0.0, z], [x, 0.44, z], 0.026, KAYU, 8))]; for (let k = 0; k < 2; k++) { const y = k * 0.3; for (const [w, d, x, z] of [[0.46, 0.02, -1.2, 0.38], [0.46, 0.02, -1.2, 0.7], [0.02, 0.32, -1.43, 0.54], [0.02, 0.32, -0.97, 0.54]]) for (const h of [0.05, 0.19]) luar.push(kotak(w, 0.09, d, [x, y + h, z], k ? "#e0a22e" : "#cf4538")); for (let i = 0; i < 6; i++) luar.push(putar([[0, 0], [0.045, 0], [0.045, 0.15], [0.017, 0.21], [0.017, 0.27], [0, 0.27]], [-1.34 + (i % 3) * 0.14, y, 0.46 + Math.floor(i / 3) * 0.16], i % 2 ? "#4f8f4a" : "#8a4a2a", undefined, 12)); }
  luar.push([kasar(new T.SphereGeometry(0.24, 14, 12).scale(1, 1.25, 0.8), 0.03).translate(1.95, 0.26, 0.3), "#efe4c6"], pipa([[-1.78, 0.1, 0.5], [-1.74, 0.8, 0.3], [-1.7, 1.5, 0.12]], 0.016, "#c79a55"), [new T.ConeGeometry(0.1, 0.34, 9).translate(-1.785, 0.16, 0.53), "#d9b36c"]); mesh([...ps, ...luar], M, g);
  // bulbs on a wire
  const lampu: Part[] = [pipa(Array.from({ length: 13 }, (_, i): P3 => [-1.6 + i * 0.267, 2.62 - 0.1 * Math.abs(Math.sin(i * 0.78)), 0.62]), 0.007, "#26282c")]; mesh(lampu, M, g).userData.noLine = true; mesh(Array.from({ length: 9 }, (_, i) => bola(0.036, [-1.45 + i * 0.362, 2.5, 0.62], "#fff2b0", [1, 1.2, 1], 12)), cat(0.3, { emissive: "#ffcf5a", emissiveIntensity: 0.7 }), g);
  const dalam = new T.PointLight("#ffd48a", 5, 5, 1.6); dalam.position.set(0, 1.7, -0.9); g.add(dalam);
  const papan = (kata: string[], bg: string, ink: string, w: number, h: number, at: P3, p: T.Object3D) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), plate(kata, bg, ink, w, h, { roughness: 0.65 })); q.position.set(...at); q.receiveShadow = true; q.userData.noLine = true; p.add(q); return q; };
  mesh([kotak(2.3, 0.52, 0.06, [0, 2.38, 0.07], "#6d4630")], M, g); papan(["WARUNG"], "#22624f", "#fff3cf", 2.2, 0.44, [0, 2.38, 0.105], g);

  // the shutter: narrow slats that come off the roll, a bar with two handles
  const NS = 27, h = TINGGI / NS + 0.0008, bilah = kawanan(bake([putar([[0, -h / 2], [0.012, -h / 2], [0.03, -h * 0.2], [0.03, h * 0.2], [0.012, h / 2], [0, h / 2]], [0, 0, 0], (x, y) => (hash(Math.round(x * 6), 1, 8) > 0.8 && y < -h * 0.2 ? "#b27448" : "#a9c0c9"), undefined, 4), kotak(2.62, h * 0.55, 0.03, [0, 0, 0], "#a9c0c9", undefined, 0.012), kotak(2.62, h * 0.5, 0.012, [0, h * 0.42, -0.002], "#7f99a4", undefined, 0)]), cat(0.45), NS, g), palang = new T.Group(); g.add(palang);
  mesh([kotak(2.64, 0.065, 0.055, [0, 0.03, 0.01], "#f2c230"), ...[0, 1, 2, 3, 4, 5, 6].map((i) => kotak(0.13, 0.067, 0.057, [-1.11 + i * 0.37, 0.03, 0.01], "#2b2a2d")), ...[-0.72, 0.72].flatMap((x) => [pipa([[x - 0.12, 0.03, 0.035], [x - 0.11, 0.03, 0.095], [x + 0.11, 0.03, 0.095], [x + 0.12, 0.03, 0.035]], 0.013, "#e4e9eb")])], M, palang);
  const tutup = new T.Group(); g.add(tutup); mesh([kotak(0.94, 0.42, 0.025, [0, 0, 0], "#6d4630"), pipa([[-0.36, 0.2, 0.01], [0, 0.42, 0.0], [0.36, 0.2, 0.01]], 0.007, "#efe8d6"), bola(0.018, [0, 0.425, 0], "#8d979c")], M, tutup); papan(["TUTUP"], "#d6382f", "#fff8e4", 0.88, 0.36, [0, 0, 0.016], tutup);
  void potong; void std;
  return { g, dalam, update(t: number) {
    const y = tepi(t), top = BAWAH + TINGGI + 0.03; bilah.set(Array.from({ length: NS }, (_, i) => ({ p: [0, y + 0.06 + (i + 0.5) * h, 0] as P3 })).filter((a) => a.p[1] < top)); palang.position.y = y; dalam.intensity = 5 * clamp((y - BAWAH) / 0.4);
    const u = clamp(land(t, TUTUP + 0.2, 0.16)); tutup.visible = t > TUTUP + 0.04 && t < PINJAM; tutup.position.set(0.5, 0.84 + 1.3 * (1 - u), 0.06);
  } };
}
