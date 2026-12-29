/* The old photo of "es teh": a department store in London, 1898. A belt that climbs by itself, without steps, beside a counter; at its top somebody waits with a tray of brandy. Only this insert uses it. Drawn in code (B105). */
import * as T from "three";
import { hash, canvasTex } from "../../src/blocky/lowpoly.ts";
import { TAU, V, seg, smooth, std, type P3 } from "../../src/mini/alat.ts";
import { builder, type Key } from "../../src/mini/tukang.ts";
import { bake, batang, bola, cat, cincin, kotak, pipa, potong, putar, type Part } from "./bahan.ts";
import { BRENDI, HARRODS } from "./jam.ts";

const S = 0.72;                                                           // the people of the photo
export const AT: P3 = [0, 30, 0];
const X0 = -1.15, X1 = 0.85, UP = 0.82, W = 0.42, Y = (x: number) => UP * Math.min(1, Math.max(0, (x - X0) / (X1 - X0)));
export function createHarrods(root: T.Object3D) {
  const g = new T.Group(); g.position.set(...AT); root.add(g); const M = cat(0.55), mesh = (ps: Part[], m: T.Material = M) => { const q = new T.Mesh(bake(ps), m); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
  const kayu = "#7d4a28", tua = "#4f2d18", terang = "#b98451", krem = "#efe0c0", emas = "#d6a94a", ps: Part[] = [];
  for (let i = 0; i < 16; i++) ps.push(kotak(0.36, 0.04, 6, [-2.8 + i * 0.37, -0.02, 0], i % 2 ? "#a87848" : "#95673c", undefined, 0));
  ps.push(kotak(7, 3.6, 0.1, [0, 1.8, -1.5], krem, undefined, 0), kotak(7, 0.8, 0.08, [0, 0.4, -1.42], kayu, undefined, 0), kotak(7, 0.07, 0.12, [0, 0.83, -1.41], tua));
  for (let i = 0; i < 9; i++) ps.push(kotak(0.56, 0.56, 0.03, [-2.8 + i * 0.7, 0.42, -1.37], terang), kotak(0.44, 0.44, 0.03, [-2.8 + i * 0.7, 0.42, -1.355], kayu));
  for (const x of [-2.1, 0, 2.1]) { ps.push(kotak(0.9, 1.2, 0.05, [x, 1.75, -1.43], tua), kotak(0.78, 1.08, 0.05, [x, 1.75, -1.415], "#f8f4e4"), cincin(0.43, 0.04, [x, 2.32, -1.42], tua, [0, 0, 0], Math.PI)); for (let i = 1; i < 4; i++) ps.push(kotak(0.03, 1.1, 0.06, [x - 0.39 + i * 0.195, 1.75, -1.4], tua)); ps.push(kotak(0.8, 0.03, 0.06, [x, 1.75, -1.4], tua)); }
  for (const x of [-1.05, 1.05]) ps.push(putar([[0, 0], [0.14, 0], [0.14, 0.1], [0.09, 0.14], [0.08, 2.9], [0.15, 3.05], [0, 3.05]], [x, 0, -1.2], "#f3e7cb"));
  // the upper landing, with a counter full of hats
  ps.push(kotak(1.5, 0.09, 2.2, [X1 + 0.75, UP - 0.045, -0.3], terang), kotak(1.5, UP - 0.09, 0.05, [X1 + 0.75, (UP - 0.09) / 2, 0.76], kayu), kotak(1.0, 0.3, 0.3, [X1 + 0.8, UP + 0.15, -1.0], tua), kotak(1.06, 0.03, 0.36, [X1 + 0.8, UP + 0.31, -1.0], terang)); for (let i = 0; i < 4; i++) ps.push(putar([[0, 0.11], [0.05, 0.11], [0.055, 0.01], [0.09, 0.006], [0.09, 0], [0, 0]], [X1 + 0.45 + i * 0.24, UP + 0.325, -1.0], i % 2 ? "#2d2a2b" : "#6b5038"));
  ps.push(kotak(1.1, 0.34, 0.34, [-2.2, 0.17, -0.95], tua), kotak(1.16, 0.03, 0.4, [-2.2, 0.355, -0.95], terang)); for (let i = 0; i < 6; i++) ps.push(kotak(0.12, 0.05 + 0.05 * hash(i, 1, 2), 0.18, [-2.62 + i * 0.17, 0.41, -0.95], ["#a24a3b", "#3f6b68", "#c8a24b"][i % 3]));
  // the frame of the belt: wooden cheeks, a rail on turned posts (only behind the rider: in front it would hide the face), a drum at each end
  for (const z of [-1, 1]) { const Z = 0.2 + (z * W) / 2; ps.push(potong([[X0 - 0.12, 0], [X0 + 0.1, 0], [X1 + 0.02, UP - 0.12], [X1 + 0.02, UP + 0.035], [X0, 0.05], [X0 - 0.12, 0.05]], 0.05, [0, 0, Z], kayu)); if (z > 0) continue; ps.push(pipa([[X0 - 0.06, 0.24, Z], [X0 + 0.12, 0.31, Z], [X1 - 0.1, UP + 0.24, Z], [X1 + 0.12, UP + 0.27, Z]], 0.02, tua), bola(0.034, [X0 - 0.06, 0.24, Z], emas), bola(0.034, [X1 + 0.12, UP + 0.27, Z], emas)); for (let i = 0; i < 9; i++) { const x = X0 + 0.06 + i * 0.235; ps.push(batang([x, Y(x) + 0.02, Z], [x, Y(x) + 0.27, Z], 0.013, emas, 8), bola(0.018, [x, Y(x) + 0.14, Z], emas)); } }
  for (const [x, y] of [[X0 - 0.02, 0.0], [X1, UP - 0.045]]) ps.push(batang([x, y, 0.2 - W / 2], [x, y, 0.2 + W / 2], 0.045, emas, 18));
  for (const x of [-1.9, 0.1, 2.0]) { ps.push(batang([x, 3.6, -0.6], [x, 2.55, -0.6], 0.012, emas, 6)); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; ps.push(batang([x, 2.6, -0.6], [x + 0.26 * Math.cos(a), 2.55, -0.6 + 0.26 * Math.sin(a)], 0.01, emas, 5), bola(0.055, [x + 0.26 * Math.cos(a), 2.62, -0.6 + 0.26 * Math.sin(a)], "#fffbe6")); } }
  mesh(ps).userData.noLine = true;
  const kulit = canvasTex(512, 64, (c) => { c.fillStyle = "#6b4526"; c.fillRect(0, 0, 512, 64); for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? "#8a5a34" : "#57361c"; c.fillRect(i * 32 + 2, 0, 27, 64); c.fillStyle = "#d9b26a"; for (const y of [10, 32, 54]) c.fillRect(i * 32 + 13, y - 2, 5, 5); } }, [2, 1]), sabuk = new T.Mesh(new T.PlaneGeometry(Math.hypot(X1 - X0, UP), W - 0.06).rotateX(-Math.PI / 2), std("#ffffff", 0.7, { map: kulit })); sabuk.position.set((X0 + X1) / 2, UP / 2 + 0.03, 0.2); sabuk.rotation.z = Math.atan2(UP, X1 - X0); sabuk.receiveShadow = true; g.add(sabuk);

  // the people of the shop: hats, never the story's own men
  const orang = ["#c9d3dc", "#e2b7a0", "#f4f1ea", "#b9c4a4", "#d8b98a"].map((c, i) => { const q = new T.Group(); g.add(q); const play = builder("BALOK MAINAN", [0, 1, 2, 3, 5][i], q, c), top = q.children[0], h = new T.Mesh(bake(i % 2 ? [putar([[0, 0.05], [0.045, 0.04], [0.056, 0.01], [0.085, 0.004], [0.085, 0], [0, 0]], [0, 0, 0], "#3a2a20")] : [putar([[0, 0.12], [0.056, 0.12], [0.052, 0.012], [0.084, 0.008], [0.084, 0], [0, 0]], [0, 0, 0], "#1d1c1e")]), M); h.position.set(0, 0.285, -0.004); h.castShadow = true; top.add(h); return { q, play: (t: number, keys: Key[]) => { const r = play(t, keys.map((k): Key => [k[0], [k[1][0] / S, k[1][1] / S, k[1][2] / S], k[2], k[3]])); q.position.multiplyScalar(S); q.scale.setScalar(S); return r; } }; });
  const baki = new T.Mesh(bake([putar([[0, 0], [0.1, 0], [0.108, 0.014], [0, 0.006]], [0, 0, 0], "#e6e4dc"), ...[0, 1, 2].flatMap((i): Part[] => { const a = i * 2.1; return [putar([[0, 0], [0.018, 0], [0.004, 0.008], [0.004, 0.028], [0.022, 0.045], [0.018, 0.07], [0, 0.07]], [0.052 * Math.cos(a), 0.01, 0.052 * Math.sin(a)], (_, y) => (y > 0.045 && y < 0.07 ? "#c9701d" : "#f6f1e2"))]; })]), cat(0.25)); baki.castShadow = true; baki.scale.setScalar(S); g.add(baki);
  g.traverse((o) => (o.userData.noLine = true));
  const a = new T.Vector3(), b = new T.Vector3();
  return { g, update(t: number) {
    g.visible = t >= HARRODS[0] && t < HARRODS[1]; if (!g.visible) return; const u = t - HARRODS[0], gerak = 0.2 * u; kulit.offset.x = -gerak / Math.hypot(X1 - X0, UP) * 2;
    const naik = (x: number, act: Key[3]): Key[] => [[0, [x, Y(x) + 0.03, 0.2], Math.PI / 2, act]], c = Math.cos(Math.atan2(UP, X1 - X0));
    const x0 = Math.min(X1 + 0.2, X0 + 0.95 + gerak * c), minum = smooth(seg(t, BRENDI, BRENDI + 0.45));
    orang[0].play(t, naik(x0, t < 41.6 ? "idle" : t < BRENDI ? "duck" : "hold")); orang[1].play(t, naik(X0 + 0.05 + gerak * c, "duck"));
    orang[3].play(t, [[0, [-1.75, 0, 0.55], 1.9, "cheer"]]); orang[4].play(t, [[0, [-1.35, 0, -0.55], 0.9, "idle"]]);
    // the tray lies on both claws and comes forward on the word
    const grips = orang[2].play(t, [[0, [X1 + 0.52 - 0.12 * minum, UP, 0.16], -Math.PI / 2, "push"]])!; g.updateMatrixWorld(true); grips[0].getWorldPosition(a); grips[1].getWorldPosition(b); a.lerp(b, 0.5); g.worldToLocal(a); baki.position.set(a.x - 0.05 * S, a.y + 0.012 * S, a.z);
  } };
}
void V;
