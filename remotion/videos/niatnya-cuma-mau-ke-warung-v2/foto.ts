/* The old photo of "ke warung": Belfast, 1887. A father pumps air into the tyres of his son's tricycle in a yard, then the boy rides off. Only this insert uses it. The faces, the clothes and the yard are invented. Drawn in code (B105). */
import * as T from "three";
import { hash } from "../../src/blocky/lowpoly.ts";
import { TAU, type P3 } from "../../src/mini/alat.ts";
import { builder, type Key } from "../../src/mini/tukang.ts";
import { bake, batang, bola, cat, kasar, kotak, pipa, putar, type Part } from "./bahan.ts";
import { FOTO, LEPAS } from "./jam.ts";

export const AT: P3 = [-40, 60, 60];
/** a colour that is not taken for wood (bahan.ts looks at plain colours) */
const rata = (c: string) => () => c;
const NADA: P3 = [Math.PI / 2, 0, 0];
/** when the father pushes the pump down */
export const DORONGAN = [46.07, 46.5, 46.93];
export function createFoto(root: T.Object3D) {
  const g = new T.Group(); g.position.set(...AT); root.add(g); const M = cat(0.7), mesh = (ps: Part[], p: T.Object3D = g) => { const q = new T.Mesh(bake(ps), M); q.castShadow = q.receiveShadow = true; p.add(q); return q; };
  // a yard of setts, a brick wall with a door and two windows, a surgery lamp
  const ps: Part[] = []; for (let j = 0; j < 42; j++) for (let i = 0; i < 26; i++) ps.push([kasar(new T.BoxGeometry(0.15, 0.06, 0.105), 0.012, i * 40 + j).translate(-2.1 + i * 0.162 + (j % 2) * 0.08, -0.03 + 0.008 * hash(i, j, 3), -1.1 + j * 0.113), rata(["#9a8d7c", "#857868", "#aea190", "#786c5e"][Math.floor(hash(i, j, 4) * 4)])]);
  for (let j = 0; j < 40; j++) for (let i = 0; i < 24; i++) { const x = -2.6 + i * 0.226 + (j % 2) * 0.11, y = 0.04 + j * 0.078; if ((Math.abs(x + 1.0) < 0.52 && y < 1.92) || (Math.abs(x - 0.85) < 0.5 && y > 0.62 && y < 1.8)) continue; ps.push(kotak(0.215, 0.068, 0.06, [x, y, -1.2], rata(["#a4604a", "#8f4f3d", "#b87058", "#7d4536"][Math.floor(hash(i, j, 5) * 4)]), undefined, 0)); } ps.push(kotak(6, 3.4, 0.04, [0, 1.6, -1.24], "#d8cbb2", undefined, 0));
  ps.push(kotak(1.0, 1.95, 0.05, [-1.0, 0.97, -1.21], "#efe6d0"), kotak(0.82, 1.84, 0.06, [-1.0, 0.92, -1.2], "#3d4a44")); for (const [x, y, w, h] of [[-1.19, 0.45, 0.28, 0.6], [-0.81, 0.45, 0.28, 0.6], [-1.19, 1.3, 0.28, 0.8], [-0.81, 1.3, 0.28, 0.8]]) ps.push(kotak(w, h, 0.07, [x, y, -1.2], "#4d5c55")); ps.push(bola(0.035, [-0.66, 0.92, -1.15], "#e6c870"), kotak(1.12, 0.09, 0.3, [-1.0, 0.0, -1.05], "#c9bda6")); ps.push(kotak(1.02, 1.2, 0.05, [0.85, 1.21, -1.21], "#efe6d0"), kotak(0.86, 1.04, 0.06, [0.85, 1.21, -1.2], "#5b6a72"), kotak(0.035, 1.04, 0.07, [0.85, 1.21, -1.2], "#efe6d0"), kotak(0.86, 0.035, 0.07, [0.85, 1.21, -1.2], "#efe6d0"), kotak(1.14, 0.08, 0.16, [0.85, 0.58, -1.16], "#c9bda6"));
  // a horseshoe over the door: he is an animal doctor
  ps.push(pipa(Array.from({ length: 9 }, (_, i): P3 => { const a = -0.6 + (i / 8) * (Math.PI + 1.2); return [-1.0 + 0.11 * Math.cos(a), 2.12 + 0.12 * Math.sin(a), -1.15]; }), 0.018, "#6d6a68")); mesh(ps).userData.noLine = true;

  // the tricycle: two large wheels behind, a small one in front, thick pale tyres
  const roda = (R: number, n: number, x: number, z: number): Part[] => { const q: Part[] = [[new T.TorusGeometry(R - 0.026, 0.028, 12, 44).translate(x, R, z), "#e9e2d2"], [new T.TorusGeometry(R - 0.058, 0.009, 8, 40).translate(x, R, z), "#4a4540"], putar([[0, -0.03], [0.022, -0.03], [0.022, 0.03], [0, 0.03]], [x, R, z], "#4a4540", NADA, 14)]; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; q.push(batang([x, R, z], [x + (R - 0.06) * Math.cos(a), R + (R - 0.06) * Math.sin(a), z], 0.004, "#6b645c", 5)); } return q; };
  const trike = new T.Group(), putaran = ([[0.3, 16, 0, -0.24], [0.3, 16, 0, 0.24], [0.19, 12, 0.72, 0]] as [number, number, number, number][]).map(([R, n, x, z]) => { const q = new T.Group(); q.position.set(x, R, z); trike.add(q); mesh(roda(R, n, 0, 0), q).position.y = -R; return { q, R }; }); g.add(trike); mesh([batang([0, 0.3, -0.25], [0, 0.3, 0.25], 0.014, "#3b3733"), pipa([[0, 0.3, 0], [0.12, 0.42, 0], [0.45, 0.47, 0], [0.62, 0.5, 0]], 0.018, "#3b3733"), batang([0.6, 0.62, 0], [0.63, 0.44, 0], 0.016, "#3b3733"), ...[-1, 1].flatMap((s) => [batang([0.63, 0.45, s * 0.04], [0.72, 0.19, s * 0.04], 0.01, "#3b3733"), batang([0.6, 0.62, 0], [0.55, 0.64, s * 0.17], 0.011, "#8d857a"), batang([0.56, 0.637, s * 0.13], [0.54, 0.643, s * 0.2], 0.017, "#5a3a26")]), kotak(0.2, 0.03, 0.17, [0.2, 0.475, 0], "#5a3a26"), batang([0.2, 0.42, 0], [0.2, 0.47, 0], 0.014, "#3b3733")], trike);
  const pompa = new T.Group(), gagang = new T.Group(); pompa.position.set(-0.62, 0, 0.3); g.add(pompa); pompa.add(gagang); mesh([kotak(0.2, 0.02, 0.1, [0, 0.01, 0], "#4a4540"), putar([[0, 0], [0.026, 0], [0.026, 0.2], [0, 0.2]], [0, 0.02, 0], "#b08a48")], pompa); mesh([batang([0, 0.12, 0], [0, 0.33, 0], 0.007, "#d8d2c4"), batang([0, 0.33, -0.09], [0, 0.33, 0.09], 0.013, "#5a3a26")], gagang);
  const selang = [pipa([[0.02, 0.04, 0], [0.2, 0.02, 0.05], [0.42, 0.05, 0.0], [0.6, 0.07, -0.13]], 0.009, "#3b3733"), pipa([[0.02, 0.04, 0], [0.14, 0.02, 0.1], [0.22, 0.014, 0.22], [0.12, 0.014, 0.3]], 0.009, "#3b3733")].map((p) => mesh([p], pompa));

  // the father with a full beard and a round hat, the boy with a cap, two neighbours
  const orang = (i: number, baju: string, isi: Part[]) => { const q = new T.Group(); g.add(q); const play = builder("BALOK MAINAN", i, q, baju), h = mesh(isi, q.children[0] as T.Group); h.userData.noLine = true; return { q, play }; };
  const topi = (c: string): Part[] => [putar([[0, 0.075], [0.035, 0.072], [0.056, 0.045], [0.06, 0.008], [0.088, 0.006], [0.088, 0], [0, 0]], [0, 0.283, -0.004], c)], pet = (c: string): Part[] => [putar([[0, 0.04], [0.05, 0.036], [0.066, 0.016], [0.062, 0], [0, 0]], [0, 0.283, -0.004], c), kotak(0.07, 0.008, 0.045, [0, 0.286, 0.066], c)];
  const bapak = orang(0, "#a9b2bd", [...topi("#1f1d1e"), [kasar(new T.SphereGeometry(0.05, 14, 10).scale(1, 0.95, 0.5), 0.012).translate(0, 0.186, 0.044), "#6e5a48"], kotak(0.062, 0.012, 0.014, [0, 0.219, 0.054], "#6e5a48")]), anak = orang(3, "#d9cbb0", pet("#6b5d4d")), ibu = orang(1, "#a88f98", topi("#b9a58c")), tetangga = orang(2, "#77684f", pet("#3d3832"));
  return { g, update(t: number) {
    g.visible = t >= FOTO[0] && t < FOTO[1]; if (!g.visible) return; const next = DORONGAN.find((a) => t < a + 0.12) ?? 99, last = [...DORONGAN].reverse().find((a) => t >= a) ?? 0, turun = Math.max(t > next - 0.16 ? Math.min(1, (t - next + 0.16) / 0.16) ** 2 : 0, last ? Math.max(0, 1 - (t - last) / 0.45) : 0);
    gagang.position.y = -0.1 * turun; const u = Math.max(0, t - LEPAS), lepas = u > 0, d = 0.5 * u * u * Math.min(1, 0.6 + u); selang[0].visible = !lepas; selang[1].visible = lepas; trike.position.x = d; putaran.forEach(({ q, R }) => (q.rotation.z = -d / R));
    bapak.play(t, [[0, [-0.7, 0, 0.12], 0.45, "pull"], [LEPAS, [-0.7, 0, 0.12], 1.3, "cheer"]] as Key[]); bapak.q.children[0].rotation.x = lepas ? 0 : 0.1 + 0.42 * turun;
    anak.play(t, [[0, [0.2, 0.325, 0], Math.PI / 2, "hold"], [LEPAS + 0.1, [0.2, 0.325, 0], Math.PI / 2, "cheer"]] as Key[], { seat: 0.55 }); anak.q.position.x = 0.2 + d; anak.q.position.y = Math.max(anak.q.position.y, 0.325); ibu.play(t, [[0, [-1.25, 0, -0.45], 0.7, "idle"]]); tetangga.play(t, [[0, [1.25, 0, -0.45], -0.6, "idle"], [LEPAS + 0.35, [1.25, 0, -0.45], -0.9, "cheer"]]);
  } };
}
