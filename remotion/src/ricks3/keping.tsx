/* B187: a house from pieces (the B184 way for a building), drawn by <House craft />: every tile, board and plinth stone its own bent shape, a ridge that sags, plastered panels with
   corner stones, plank shutters and a plank door. Fits the same `size` as the kit House (the plan plus EAVES, B140). kampung = a hip roof over a teras, minimalis = a gable with boards. */
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Craft, block, craft, warp, type Piece } from "./craft.tsx";
import { EAVES, rnd } from "./core.ts";
import { Lampu, Pot, Roster, slopeQ, type Fit } from "./rumah.tsx";

type P3 = [number, number, number];
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), j = (k: number, a: number) => (rnd(k) - 0.5) * 2 * a;
const shade = (hex: string, k: number) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
const board = (len: number, w: number, t: number, at: P3, rot: P3, color: string): Piece => ({ geo: block(len, w, t, Math.min(w, t) * 0.24, [16, 6, 4]), color, kind: "wood", at, rot, vary: 0.2 });
const UP = Math.PI / 2;
/** one clay tile: arched across, its low end thicker */
const tileGeo = (w: number, d: number, arch: number) => { const g = block(w, 0.045, d, 0.014, [7, 3, 6]), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + arch * (1 - (2 * p.getX(i) / w) ** 2)); return g; };
/** a roof face: overlapping tiles inside a trapezoid (wb at the eave, wt at the top, L up the slope) over a dark deck; x across, y out, z up the slope */
const face = (wb: number, wt: number, L: number, roof: string, seed: number, arch: number) => {
  const deck = new THREE.BoxGeometry(wb, 0.05, L), p = deck.getAttribute("position"); deck.deleteAttribute("uv"); for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0) p.setX(i, (p.getX(i) * wt) / wb);
  const out: Piece[] = [{ geo: deck, color: shade(roof, 0.4), kind: "clay", at: [0, -0.04, L / 2] }], rows = Math.max(3, Math.round(L / 0.3)), dz = L / rows;
  for (let r = 0; r < rows; r++) { const z = (r + 0.5) * dz, w = wb + (wt - wb) * (z / L), n = Math.max(1, Math.round(w / 0.32)), tw = w / n;
    for (let i = 0; i < n; i++) { const k = seed * 5000 + r * 90 + i, tone = [0.82, 1, 1.12, 0.92, 1.04][Math.floor(rnd(k + 4) * 5)];
      out.push({ geo: tileGeo(tw * 1.06, dz * 1.32 * (1 + j(k + 1, 0.07)), arch), color: shade(roof, tone), kind: "clay", vary: 0.14, at: [-w / 2 + (i + 0.5) * tw + (r % 2 ? 0.03 : -0.03), 0.035, z + j(k + 2, 0.012)], rot: [0.12 + j(k + 5, 0.03), j(k + 3, 0.05), j(k + 6, 0.03)] }); } }
  return craft(out, seed);
};
/** cap stones along a line (the ridge, a hip) */
const caps = (a: P3, b: P3, color: string, seed: number): Piece[] => {
  const A = v3(...a), d = v3(...b).sub(A), n = Math.max(2, Math.round(d.length() / 0.36)), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(v3(1, 0, 0), d.clone().normalize()));
  return Array.from({ length: n }, (_, i): Piece => { const c = A.clone().addScaledVector(d, (i + 0.5) / n); return { geo: block((d.length() / n) * 1.12, 0.13, 0.2, 0.05, [7, 5, 5]), color: shade(color, 0.9 + 0.2 * rnd(seed + i)), kind: "clay", at: [c.x, c.y + 0.05 + j(seed + i, 0.01), c.z], rot: [e.x, e.y, e.z + j(seed + i + 40, 0.05)] }; });
};
const roofGeo = (w: number, d: number, pitch: number, roof: string, hip: boolean, seed: number) => {
  const T = Math.tan(pitch), place = (g: THREE.BufferGeometry, n: THREE.Vector3, at: P3) => g.applyMatrix4(new THREE.Matrix4().compose(v3(...at), slopeQ(n, pitch), v3(1, 1, 1))), parts: THREE.BufferGeometry[] = [], cap = shade(roof, 0.78);
  const a = (hip ? Math.min(w, d) : w) / 2, L = a / Math.cos(pitch), rh = a * T, rx = hip ? (w - 2 * a) / 2 : 0, rz = hip ? (d - 2 * a) / 2 : d / 2, arch = hip ? 0.045 : 0.008;
  for (const s of [-1, 1]) {
    parts.push(place(face(d, hip ? d - 2 * a : d, L, roof, seed + s + 2, arch), v3(s, 0, 0), [(s * w) / 2, 0, 0]));
    if (hip) parts.push(place(face(w, w - 2 * a, L, roof, seed + s + 6, arch), v3(0, 0, s), [0, 0, (s * d) / 2]));
  }
  const line: Piece[] = caps([-rx, rh, -rz], [rx, rh, rz], cap, seed);
  if (hip) for (const sx of [-1, 1]) for (const sz of [-1, 1]) line.push(...caps([(sx * w) / 2, 0.02, (sz * d) / 2], [sx * rx, rh, sz * rz], cap, seed + sx * 3 + sz * 7 + 20));
  parts.push(craft(line, seed + 9));
  const half = Math.max(w, d) / 2;
  return warp(mergeGeometries(parts)!, (x, y, z) => { const u = (hip && w >= d ? x : z) / half; return [x, y + (0.1 * u * u - 0.07) * Math.min(1, y / rh + 0.35), z]; });   // the ridge and the eaves sag in the middle
};
const spread = (n: number, w: number, edge: number) => Array.from({ length: n }, (_, i) => (n === 1 ? 0 : -w / 2 + edge + (i * (w - 2 * edge)) / (n - 1)));
const stones = (w: number, h: number, z: number, y: number, seed: number, tones: string[], x0 = 0): Piece[] => { const out: Piece[] = [], rows = Math.max(1, Math.round(h / 0.24)), rh = h / rows; let k = seed * 311;
  for (let r = 0; r < rows; r++) { const n = Math.max(1, Math.round(w / 0.46)), cut = Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? i : i + j(k + i, 0.22) + (r % 2 ? 0.2 : -0.2)) / n * w - w / 2); k += n + 3;
    for (let i = 0; i < n; i++) out.push({ geo: block(cut[i + 1] - cut[i] - 0.012, rh - 0.01, 0.2, 0.045, [8, 6, 5]), color: tones[Math.floor(rnd(k + i * 3) * tones.length)], kind: "stone", at: [x0 + (cut[i] + cut[i + 1]) / 2, y + (r + 0.5) * rh, z + j(k + i, 0.012)], rot: [0, 0, j(k + i + 9, 0.03)] }); k += n; }
  return out; };
const TONES = ["#b3a58c", "#998e7e", "#c2ad85", "#8b8580", "#aa9674"];

export const RumahKeping: React.FC<Fit & { p: P3; rot?: number; kind: "kampung" | "minimalis" }> = ({ p, rot = 0, size: [W, h, d], windows = 2, door = true, storeys, wall = "#f3e2c0", roof = "#c4532f", seed = 1, kind }) => {
  const hip = kind === "kampung", F = hip ? 0.45 : 0.3, H = h - F, rows = storeys ?? Math.max(1, Math.round(H / 3.1)), T = hip && door && rows === 1 ? Math.min(2.2, Math.max(1.2, d * 0.3)) : 0, D = d - T, zc = -T / 2, fz = zc + D / 2, pitch = ((hip ? 30 : 34) * Math.PI) / 180;
  const rw = W + 2 * EAVES, rd = d + 2 * EAVES, eave = h - EAVES * Math.tan(pitch) + 0.1, wood = hip ? "#8a5430" : "#6d4a35", paint = (hip ? ["#2f8a86", "#3f6fa8", "#4f8a52"] : ["#c9873a", "#3f7f86", "#a8553f"])[seed % 3];
  const slots = windows + (door ? 1 : 0), xs = spread(slots, W, Math.min(1.35, W / (2 * slots))), di = door ? (hip ? Math.floor(slots / 2) : 0) : -1, dx = door ? xs[di] : 0, gap = W / slots;
  const ww = Math.min(1.15, gap * 0.5), sh = Math.min(0.42, (gap - ww) / 2 - 0.12), wins = xs.filter((_, i) => i !== di).flatMap((x) => Array.from({ length: rows }, (_, r): [number, number] => [x, F + (H * r) / rows + Math.min(1.5, H / rows - 0.85)])), WH = 1.2;
  const id = `rk-${[W, h, d, windows, door, rows, wall, roof, seed, kind].join("_")}`, posts = T ? spread(2 * Math.max(1, Math.round((W / 2.8 + 1) / 2)), W, 0.16) : [];
  const side = Math.max(1, Math.round(d / 0.5));
  const plaster = () => craft([
    ...[-1, 1].map((s): Piece => ({ geo: block(W, H, 0.16, 0.03, [40, 24, 3]), color: wall, kind: "plaster", vary: 0, at: [0, F + H / 2, zc + s * (D / 2 - 0.08)] })),
    ...[-1, 1].map((s): Piece => ({ geo: block(D, H, 0.16, 0.03, [30, 24, 3]), color: wall, kind: "plaster", vary: 0, at: [s * (W / 2 - 0.08), F + H / 2, zc], rot: [0, UP, 0] })),
  ], seed);
  const stone = () => craft([
    ...stones(W + 0.1, F, d / 2 - 0.04, 0, seed, TONES), ...[-1, 1].flatMap((s): Piece[] => Array.from({ length: side }, (_, i) => ({ geo: block(d / side - 0.012, F, 0.2, 0.05, [8, 6, 5]), color: TONES[(i * 3 + seed) % 5], kind: "stone", at: [s * (W / 2 - 0.04), F / 2, -d / 2 + (i + 0.5) * (d / side)], rot: [0, UP, 0] }))),
    { geo: block(W - 0.1, F - 0.02, d - 0.1, 0.03, [20, 3, 12]), color: "#c9bda6", kind: "plaster", at: [0, F / 2, 0] },
    // minimalis: corner stones, long and short in turn (kampung has corner posts)
    ...(hip ? [] : [-1, 1]).flatMap((s): Piece[] => { const n = Math.round(H / 0.3); return Array.from({ length: n }, (_, i) => { const w = i % 2 ? 0.26 : 0.42; return { geo: block(w, H / n - 0.012, 0.22, 0.04, [7, 6, 5]), color: TONES[(i * 2 + seed + (s > 0 ? 1 : 0)) % 5], kind: "stone", at: [s * (W / 2 - w / 2 + 0.035), F + (i + 0.5) * (H / n), fz - 0.06], rot: [0, 0, j(i + s * 9, 0.025)] }; }); }),
  ], seed + 3);
  const timber = () => {
    const out: Piece[] = [], fr = (x: number, y: number, w: number, hh: number) => { const k = Math.round(x * 31 + y * 7) + 400;
      out.push(board(w + 0.3, 0.12, 0.1, [x, y + hh / 2 + 0.05, fz + 0.05], [0, 0, j(k, 0.02)], wood), board(w + 0.36, 0.09, 0.2, [x, y - hh / 2 - 0.04, fz + 0.09], [0, 0, j(k + 1, 0.02)], shade(wood, 1.15)));
      for (const s of [-1, 1]) out.push(board(hh + 0.08, 0.1, 0.09, [x + s * (w / 2 + 0.03), y, fz + 0.045], [0, 0, UP + j(k + 2 + s, 0.015)], wood)); };
    for (const [x, y] of wins) { fr(x, y, ww, WH); out.push(board(WH, 0.05, 0.05, [x, y, fz + 0.035], [0, 0, UP], wood), board(ww, 0.05, 0.05, [x, y + 0.12, fz + 0.035], [0, 0, 0], wood)); }
    if (door) { const dw = 1.0, dh = 2.1; for (let i = 0; i < 5; i++) out.push(board(dh, dw / 5 - 0.008, 0.06, [dx - dw / 2 + (i + 0.5) * (dw / 5), F + dh / 2, fz + 0.03], [0, 0, UP + j(i + 50, 0.006)], paint)); for (const y of [0.4, 1.65]) out.push(board(dw - 0.04, 0.14, 0.05, [dx, F + y, fz + 0.075], [0, 0, j(y * 9, 0.02)], shade(paint, 0.8)));
      for (const s of [-1, 1]) out.push(board(dh + 0.1, 0.13, 0.12, [dx + s * (dw / 2 + 0.06), F + dh / 2, fz + 0.05], [0, 0, UP], wood)); out.push(board(dw + 0.42, 0.16, 0.14, [dx, F + dh + 0.08, fz + 0.06], [0, 0, 0.012], wood)); }
    posts.forEach((x, i) => { out.push(board(H, 0.17, 0.16, [x, F + H / 2, d / 2 - 0.2], [0, 0, UP + j(i + 70, 0.018)], wood)); for (const s of [-1, 1]) if (Math.abs(x + s * 0.3) < W / 2) out.push(board(0.66, 0.09, 0.08, [x + s * 0.24, F + H - 0.36, d / 2 - 0.2], [0, 0, s * 0.85], shade(wood, 1.15))); });
    if (hip) for (const s of [-1, 1]) out.push(board(H, 0.18, 0.12, [s * (W / 2 - 0.06), F + H / 2, fz + 0.02], [0, 0, UP + s * 0.008], wood));
    if (T) out.push(board(W + 0.1, 0.18, 0.16, [0, F + H - 0.08, d / 2 - 0.2], [0, 0, 0.005], wood));
    // the gable: upright boards under the slope, a board along each edge
    if (!hip) { const n = Math.round(W / 0.24), rise = (W / 2) * Math.tan(pitch); for (let i = 0; i < n; i++) { const x = -W / 2 + (i + 0.5) * (W / n), bh = (W / 2 - Math.abs(x)) * Math.tan(pitch) + 0.02; if (bh > 0.1) for (const s of [-1, 1]) out.push(board(bh, W / n - 0.008, 0.07, [x, h + bh / 2 - 0.02, s * (fz - 0.03 + j(i, 0.006))], [0, 0, UP], shade(wood, 1.35))); }
      for (const s of [-1, 1]) out.push(board(Math.hypot(rw / 2, rise + 0.2), 0.2, 0.07, [(s * rw) / 4, eave + ((rw / 2) * Math.tan(pitch)) / 2 - 0.03, rd / 2 - 0.01], [0, 0, -s * pitch], shade(wood, 0.9))); out.push(board(W + 0.1, 0.16, 0.1, [0, h - 0.02, fz + 0.03], [0, 0, 0.004], wood)); }
    else for (const s of [-1, 1]) out.push(board(rw, 0.16, 0.06, [0, eave - 0.06, s * (rd / 2 - 0.04)], [0, 0, 0], wood), board(rd, 0.16, 0.06, [s * (rw / 2 - 0.04), eave - 0.06, 0], [0, UP, 0], wood));
    return craft(out, seed + 5);
  };
  // the shutters stand open beside each window: three painted planks and two rails, each a little askew
  const shutters = () => craft(wins.flatMap(([x, y], n) => [-1, 1].flatMap((s) => { const cx = x + s * (ww / 2 + 0.1 + sh / 2), tilt = j(n * 7 + s + 90, 0.025); return [...[0, 1, 2].map((i) => board(WH + 0.06, sh / 3 - 0.008, 0.045, [cx + (i - 1) * (sh / 3), y, fz + 0.04], [0, 0, UP + tilt], paint)), ...[-0.38, 0.38].map((o) => board(sh, 0.09, 0.035, [cx, y + o, fz + 0.075], [0, 0, tilt], shade(paint, 0.8)))]; })), seed + 7);
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <Craft id={`${id}-p`} kind="plaster" parts={plaster} /><Craft id={`${id}-s`} kind="stone" parts={stone} /><Craft id={`${id}-t`} kind="wood" parts={timber} />
      {sh > 0.15 && wins.length > 0 && <Craft id={`${id}-w`} kind="wood" parts={shutters} />}
      <Craft id={`${id}-r`} kind="clay" parts={() => roofGeo(rw, rd, pitch, roof, hip, seed)} pos={[0, eave, 0]} />
      <mesh position={[0, h - 0.03, 0]} rotation={[UP, 0, 0]}><planeGeometry args={[rw - 0.9, rd - 0.9]} /><meshStandardMaterial color="#d9b98c" roughness={0.9} /></mesh>
      {!hip && [-1, 1].map((s) => <mesh key={s} position={[0, h - 0.04, s * (fz - 0.075)]}><shapeGeometry args={[new THREE.Shape([new THREE.Vector2(-W / 2, 0), new THREE.Vector2(W / 2, 0), new THREE.Vector2(0, (W / 2) * Math.tan(pitch))])]} /><meshStandardMaterial color={shade(wood, 0.35)} side={THREE.DoubleSide} /></mesh>)}
      {wins.map(([x, y], i) => <group key={i} position={[x, y, fz + 0.012]}>
        <mesh><planeGeometry args={[ww, WH]} /><meshStandardMaterial color="#35566b" roughness={0.25} /></mesh>
        <mesh position={[-ww * 0.3, 0, 0.004]}><planeGeometry args={[ww * 0.36, WH]} /><meshStandardMaterial color={["#f0d9a0", "#f2c9c0", "#d6e3f2"][(seed + i) % 3]} roughness={0.95} /></mesh>
        {[0, 1].map((k) => <mesh key={k} position={[ww * (0.12 + k * 0.17), 0.1 - k * 0.1, 0.006]} rotation={[0, 0, -0.5]}><planeGeometry args={[0.07 - k * 0.03, WH * 0.6]} /><meshBasicMaterial color="#cfeaf5" transparent opacity={0.55} /></mesh>)}
      </group>)}
      {door && hip && H / rows > 2.6 && <Roster pos={[dx, F + 2.42, fz]} w={1.2} />}
      {door && <mesh position={[dx + 0.36, F + 1.0, fz + 0.1]} castShadow><sphereGeometry args={[0.04, 16, 12]} /><meshStandardMaterial color="#d9a93e" metalness={0.8} roughness={0.3} /></mesh>}
      {T > 0 && <><Lampu pos={[dx, F + H - 0.01, fz + T / 2]} /><Pot pos={[dx + 0.95, F, fz + 0.35]} seed={seed + 7} /></>}
    </group>
  );
};
