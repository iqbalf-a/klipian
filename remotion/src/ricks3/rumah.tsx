/* Study, not a video (ian 2026-12-13: "design rumahnya sangat kaku, bisa coba alternatif lain yang mendekati ril? coba buat objek rumah dulu"): two Indonesian
   houses built from their real parts, near real but cartoon (B109: clean, bright), all in code (B105). What made the kit House stiff: a perfect box under a
   smooth pyramid, flat panels for windows, nothing on the facade, no overhang, every house the same. Here:
     - the roof is clay tiles with real relief (each row steps down onto the next, each tile a rounded wave, every tile its own shade) over a deep overhang
       with a white soffit and a fascia board, cemented ridge caps along the ridge and the hips;
     - walls on a natural stone plinth (instanced stones), wooden frames with louvres and a ventilation block over the door, a double panelled door;
     - a teras (tiled floor, columns, a low wall, chairs, potted plants, a lamp) or a carport; a water tank on its stand, a meter box, a fence and a gate.
   RumahKampung: a hip roof (limas) over the house and its teras. RumahMinimalis: a front gable of dark flat tiles, a carport under a slab, two-tone walls. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Bevel, Blob, Lathe, Tube } from "./shapes.tsx";
import { PBRMat } from "./pbr.tsx";
import { EAVES, rnd } from "./core.ts";
import { cleanExtrusion } from "./shapegeo.ts";

type P3 = [number, number, number];
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/* ---------- a roof face of tiles: a trapezoid in local XZ (x across, z up the slope from the eave at 0 to the top at L), y out of the roof ---------- */
const FACES = new Map<string, THREE.BufferGeometry>();
export function tileFace(wb: number, wt: number, L: number, o: { base: string; kind?: "clay" | "flat"; seed?: number }): THREE.BufferGeometry {
  const key = [wb, wt, L, o.base, o.kind, (o.seed ?? 1) % 4].map(String).join("|"), hit = FACES.get(key);
  if (hit) return hit;
  const g = buildFace(wb, wt, L, { ...o, seed: (o.seed ?? 1) % 4 }); FACES.set(key, g); return g;
}
function buildFace(wb: number, wt: number, L: number, o: { base: string; kind?: "clay" | "flat"; seed?: number }): THREE.BufferGeometry {
  const flat = o.kind === "flat", pw = flat ? 0.33 : 0.22, row = flat ? 0.32 : 0.28, lip = flat ? 0.022 : 0.03;
  const nx = Math.ceil((Math.max(wb, wt) / pw) * (flat ? 4 : 6)), nz = Math.ceil((L / row) * 5), base = new THREE.Color(o.base), s = o.seed ?? 1;
  const pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color();
  for (let j = 0; j <= nz; j++) {
    const z = (j / nz) * L, w = wb + (wt - wb) * (j / nz), ti = Math.floor(z / row), fr = z / row - ti;
    for (let i = 0; i <= nx; i++) {
      const x = (i / nx - 0.5) * w, cx = Math.floor((x + 100) / pw), ph = ((x + 100) / pw) % 1;
      // clay: a rounded wave per tile; flat (concrete): a flat tile with a small groove at its edge
      const wave = flat ? (ph < 0.06 ? -0.008 : 0) : 0.024 * Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * ph), 0.8);
      pos.push(x, wave + lip * (1 - fr), z);
      const shade = (0.84 + 0.32 * rnd(ti * 131 + cx * 17 + s * 977)) * (1 - 0.32 * THREE.MathUtils.smoothstep(fr, 0.78, 1)) * (flat ? 1 : 0.9 + 0.1 * (wave / 0.024));
      c.copy(base).multiplyScalar(shade); col.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/** the rotation that lays a tileFace on a roof slope: n = the horizontal way the eave faces, pitch in radians */
export const slopeQ = (n: THREE.Vector3, pitch: number) => {
  const Z = v3(-n.x * Math.cos(pitch), Math.sin(pitch), -n.z * Math.cos(pitch)), Y = v3(n.x * Math.sin(pitch), Math.cos(pitch), n.z * Math.sin(pitch)), X = Y.clone().cross(Z);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
};
const TileMat: React.FC<{ glaze?: boolean }> = ({ glaze }) => <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={glaze ? 0.35 : 0.7} metalness={0} />;

/** a hip roof (limas) over a plan w x d (eaves included), its eaves at y = 0: four tile faces, ridge and hip caps; returns the ridge height too */
export const HipRoof: React.FC<{ w: number; d: number; pitch: number; tile: string; cap?: string; kind?: "clay" | "flat"; seed?: number }> = ({ w, d, pitch, tile, cap = "#9c3b22", kind, seed = 1 }) => {
  const a = Math.min(w, d) / 2, L = a / Math.cos(pitch), rh = a * Math.tan(pitch), rx = (w - 2 * a) / 2, rz = (d - 2 * a) / 2;
  const faces = useMemo(() => [
    { n: v3(0, 0, 1), p: [0, 0, d / 2] as P3, g: tileFace(w, w - 2 * a, L, { base: tile, kind, seed }) },
    { n: v3(0, 0, -1), p: [0, 0, -d / 2] as P3, g: tileFace(w, w - 2 * a, L, { base: tile, kind, seed: seed + 1 }) },
    { n: v3(1, 0, 0), p: [w / 2, 0, 0] as P3, g: tileFace(d, d - 2 * a, L, { base: tile, kind, seed: seed + 2 }) },
    { n: v3(-1, 0, 0), p: [-w / 2, 0, 0] as P3, g: tileFace(d, d - 2 * a, L, { base: tile, kind, seed: seed + 3 }) },
  ], [w, d, pitch, tile, kind, seed]);
  const ends: P3[] = [[-rx, rh, -rz], [rx, rh, rz]];
  return (
    <group>
      {faces.map((f, i) => <mesh key={i} geometry={f.g} position={f.p} quaternion={slopeQ(f.n, pitch)} castShadow receiveShadow><TileMat glaze={kind === "flat"} /></mesh>)}
      {/* the ridge and the four hips: cemented caps, a mortar line under them */}
      <Tube pts={[[ends[0][0], rh + 0.05, ends[0][2]], [ends[1][0], rh + 0.05, ends[1][2]]]} r={0.085} color={cap} rough={0.6} />
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz], i) => {
        const top: P3 = [sx * rx, rh + 0.05, sz * rz], bot: P3 = [sx * (w / 2 - 0.04), 0.06, sz * (d / 2 - 0.04)];
        return <group key={i}><Tube pts={[bot, top]} r={0.075} color={cap} rough={0.6} /><Tube pts={[[bot[0], bot[1] - 0.05, bot[2]], [top[0], top[1] - 0.06, top[2]]]} r={0.06} color="#cfc8bb" rough={0.9} /></group>;
      })}
    </group>
  );
};

/** a gable roof (pelana) over a plan w x d, its ridge along z (front to back), its eaves at y = 0 on the two long sides */
export const GableRoof: React.FC<{ w: number; d: number; pitch: number; tile: string; cap?: string; kind?: "clay" | "flat"; seed?: number; barge?: string }> = ({ w, d, pitch, tile, cap = "#3d4247", kind, seed = 1, barge = "#f4f1ea" }) => {
  const L = w / 2 / Math.cos(pitch), rh = (w / 2) * Math.tan(pitch);
  const faces = useMemo(() => [
    { n: v3(1, 0, 0), p: [w / 2, 0, 0] as P3, g: tileFace(d, d, L, { base: tile, kind, seed }) },
    { n: v3(-1, 0, 0), p: [-w / 2, 0, 0] as P3, g: tileFace(d, d, L, { base: tile, kind, seed: seed + 1 }) },
  ], [w, d, pitch, tile, kind, seed]);
  const bw = Math.hypot(w / 2, rh) + 0.1, tilt = Math.atan2(rh, w / 2);
  return (
    <group>
      {faces.map((f, i) => <mesh key={i} geometry={f.g} position={f.p} quaternion={slopeQ(f.n, pitch)} castShadow receiveShadow><TileMat glaze={kind === "flat"} /></mesh>)}
      <Tube pts={[[0, rh + 0.06, -d / 2 - 0.02], [0, rh + 0.06, d / 2 + 0.02]]} r={0.09} color={cap} rough={0.5} />
      {/* barge boards (lisplang) on both gable edges, front and back */}
      {[-1, 1].flatMap((sz) => [-1, 1].map((sx) => (
        <Bevel key={`${sx}${sz}`} size={[bw, 0.24, 0.035]} r={0.01} pos={[(sx * w) / 4, rh / 2 - 0.02, sz * (d / 2 + 0.02)]} rot={[0, 0, -sx * tilt]} color={barge} rough={0.5} />
      )))}
    </group>
  );
};

/* ---------- walls and their parts ---------- */
const holed = (ow: number, oh: number, holes: [number, number, number, number][], depth: number, bevel = 0.008) => {
  const s = new THREE.Shape([[-ow / 2, -oh / 2], [ow / 2, -oh / 2], [ow / 2, oh / 2], [-ow / 2, oh / 2]].map(([x, y]) => new THREE.Vector2(x, y)));
  for (const [x0, y0, x1, y1] of holes) s.holes.push(new THREE.Path([[x0, y0], [x0, y1], [x1, y1], [x1, y0]].map(([x, y]) => new THREE.Vector2(x, y))));
  return cleanExtrusion(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 4 }));
};
/** a grid of holes in a w x h frame: cols x rows panes, bar = the frame's member width */
const grid = (w: number, h: number, cols: number, rows: number, bar: number): [number, number, number, number][] => {
  const out: [number, number, number, number][] = [], cw = (w - bar * (cols + 1)) / cols, ch = (h - bar * (rows + 1)) / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x0 = -w / 2 + bar + i * (cw + bar), y0 = -h / 2 + bar + j * (ch + bar); out.push([x0, y0, x0 + cw, y0 + ch]); }
  return out;
};

/** natural stone cladding on a wall face: stones in rough courses, each its own size, colour and depth (instanced), over a w x h patch facing +z */
export const Stones: React.FC<{ w: number; h: number; pos: P3; rot?: P3; seed?: number; tones?: string[] }> = ({ w, h, pos, rot = [0, 0, 0], seed = 1, tones = ["#b9ad98", "#a39886", "#cbbfa8", "#8f8676", "#c2b49a"] }) => {
  const geo = useMemo(() => { const g = new THREE.BoxGeometry(1, 1, 1, 2, 2, 1); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0) p.setZ(i, p.getZ(i) * (0.6 + 0.4 * (1 - Math.abs(p.getX(i)) - Math.abs(p.getY(i))))); g.computeVertexNormals(); return g; }, []);
  const { mats, cols } = useMemo(() => {
    const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let j = seed * 7717, y = 0;
    while (y < h - 0.02) {
      const ch = Math.min(h - y, 0.07 + 0.07 * rnd(j++)); let x = -w / 2;
      while (x < w / 2 - 0.02) {
        const cw = Math.min(w / 2 - x, 0.12 + 0.22 * rnd(j++)), dz = 0.025 + 0.02 * rnd(j++);
        q.setFromEuler(e.set(0, 0, (rnd(j++) - 0.5) * 0.04));
        m.compose(v3(x + cw / 2, y + ch / 2, dz / 2), q, v3(cw - 0.012, ch - 0.012, dz)); mats.push(m.clone());
        cols.push(new THREE.Color(tones[Math.floor(rnd(j++) * tones.length)]).multiplyScalar(0.9 + 0.2 * rnd(j++))); x += cw;
      }
      y += ch;
    }
    return { mats, cols };
  }, [w, h, seed]);
  return (
    <group position={pos} rotation={rot}>
      <mesh position={[0, h / 2, 0.004]}><planeGeometry args={[w, h]} /><meshStandardMaterial color="#6f675c" roughness={1} /></mesh>
      <instancedMesh args={[geo, undefined, mats.length]} castShadow receiveShadow ref={(im) => { if (!im) return; mats.forEach((mm, i) => { im.setMatrixAt(i, mm); im.setColorAt(i, cols[i]); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }}>
        <meshStandardMaterial roughness={0.85} />
      </instancedMesh>
    </group>
  );
};

/** a window set in a wall facing +z (its centre at pos, on the wall's face): a dark room, a curtain, glass, a frame with panes, a sill; `louvre` adds a row of
    glass louvres on top (bovenlicht), `bars` an iron grille in front */
export const Jendela: React.FC<{ pos: P3; w?: number; h?: number; cols?: number; frame?: string; curtain?: string; louvre?: boolean; bars?: boolean; alu?: boolean }> =
  ({ pos, w = 1.2, h = 1.3, cols = 2, frame = "#6e4426", curtain = "#e8d6a8", louvre = true, bars = false, alu = false }) => {
  const bar = alu ? 0.045 : 0.07, lh = louvre ? 0.36 : 0, H = h + lh;
  const geo = useMemo(() => holed(w + 2 * bar, H + 2 * bar, [...grid(w, h, cols, 1, bar).map(([a, b, c, d]) => [a, b - lh / 2, c, d - lh / 2] as [number, number, number, number]), ...(louvre ? [[-w / 2 + bar, h / 2 - lh / 2 + bar, w / 2 - bar, H / 2 - bar] as [number, number, number, number]] : [])], alu ? 0.05 : 0.065, 0.006), [w, h, cols, louvre, alu]);
  return (
    <group position={pos}>
      <mesh position={[0, 0, 0.003]}><planeGeometry args={[w + 0.1, H + 0.1]} /><meshStandardMaterial color="#1d232b" roughness={1} /></mesh>
      <mesh position={[-w * 0.28, -lh / 2, 0.008]}><planeGeometry args={[w * 0.42, h * 0.96]} /><PBRMat ph="fabric" rep={[1.5, 2]} color={curtain} /></mesh>
      <mesh position={[0, -lh / 2, 0.022]}><planeGeometry args={[w, h]} /><meshPhysicalMaterial color="#cfe3f2" transparent opacity={0.28} roughness={0.04} clearcoat={1} envMapIntensity={2.2} /></mesh>
      {louvre && Array.from({ length: 4 }, (_, i) => <mesh key={i} position={[0, h / 2 - lh / 2 + 0.06 + i * 0.075, 0.025]} rotation={[-0.5, 0, 0]}><boxGeometry args={[w - 0.1, 0.07, 0.006]} /><meshPhysicalMaterial color="#d6e6f0" transparent opacity={0.45} roughness={0.08} clearcoat={1} /></mesh>)}
      <mesh geometry={geo} position={[0, 0, 0.0]} castShadow><meshStandardMaterial color={frame} roughness={alu ? 0.35 : 0.6} metalness={alu ? 0.5 : 0} /></mesh>
      <Bevel size={[w + 0.3, 0.06, 0.14]} r={0.015} pos={[0, -H / 2 - bar - 0.03, 0.07]} color={alu ? "#4a4f55" : "#e9e2d2"} rough={0.6} />
      {bars && Array.from({ length: Math.round(w / 0.12) + 1 }, (_, i) => <mesh key={i} position={[-w / 2 + i * (w / Math.round(w / 0.12)), -lh / 2, 0.1]}><boxGeometry args={[0.014, h, 0.014]} /><meshStandardMaterial color="#26292c" metalness={0.6} roughness={0.4} /></mesh>)}
    </group>
  );
};

/** a double panelled wooden door (pintu kupu tarung) with its frame, facing +z, its foot at pos */
export const PintuKembar: React.FC<{ pos: P3; w?: number; h?: number; wood?: string }> = ({ pos, w = 1.4, h = 2.15, wood = "#7b4a28" }) => {
  const frame = useMemo(() => holed(w + 0.16, h + 0.08, [[-w / 2, -h / 2 - 0.04, w / 2, h / 2 - 0.04]], 0.12, 0.008), [w, h]);
  return (
    <group position={pos}>
      <mesh geometry={frame} position={[0, h / 2 + 0.04, 0.0]} castShadow><meshStandardMaterial color={wood} roughness={0.55} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[(s * w) / 4, h / 2, 0.03]}>
          <Bevel size={[w / 2 - 0.01, h - 0.02, 0.045]} r={0.01} ph="wood" rep={[0.6, 2]} color={wood} />
          {[0.55, 0.0, -0.55].map((py, i) => <Bevel key={i} size={[w / 2 - 0.2, i === 0 ? 0.6 : 0.42, 0.03]} r={0.03} pos={[0, py * h * 0.62, 0.03]} ph="wood" rep={[0.5, 1]} color={new THREE.Color(wood).multiplyScalar(0.88).getStyle()} />)}
          <Lathe profile={[[0.0001, 0], [0.018, 0.004], [0.02, 0.03], [0.012, 0.045], [0.016, 0.07], [0.0001, 0.075]]} rot={[Math.PI / 2, 0, 0]} pos={[-s * (w / 4 - 0.09), -0.05, 0.03]} color="#c9a54a" metal={0.85} rough={0.3} />
        </group>
      ))}
    </group>
  );
};

/** a ventilation block (roster) strip over a door or window: square cells with round-cornered holes */
export const Roster: React.FC<{ pos: P3; w: number; color?: string }> = ({ pos, w, color = "#f4efe4" }) => {
  const geo = useMemo(() => holed(w, 0.22, grid(w, 0.22, Math.round(w / 0.2), 1, 0.035), 0.08, 0.005), [w]);
  return <group position={pos}><mesh position={[0, 0, 0.003]}><planeGeometry args={[w, 0.22]} /><meshStandardMaterial color="#2a2f35" /></mesh><mesh geometry={geo} position={[0, 0, 0.0]} castShadow><meshStandardMaterial color={color} roughness={0.7} /></mesh></group>;
};

/* ---------- props round a house ---------- */
export const Pot: React.FC<{ pos: P3; s?: number; pot?: string; leaf?: string; seed?: number }> = ({ pos, s = 1, pot = "#b8613a", leaf = "#4f9a3a", seed = 1 }) => (
  <group position={pos} scale={s}>
    <Lathe profile={[[0.0001, 0], [0.13, 0], [0.16, 0.04], [0.19, 0.3], [0.21, 0.32], [0.21, 0.35], [0.18, 0.35], [0.0001, 0.33]]} color={pot} rough={0.7} />
    {Array.from({ length: 5 }, (_, i) => <Blob key={i} size={[0.22, 0.16, 0.22]} lumpy={0.2} seed={seed * 9 + i} pos={[Math.sin(i * 2.4) * 0.1, 0.46 + 0.1 * Math.sin(i * 1.7 + seed), Math.cos(i * 2.4) * 0.1]} color={new THREE.Color(leaf).multiplyScalar(0.85 + 0.12 * (i % 3)).getStyle()} rough={0.6} />)}
  </group>
);
/** a plastic chair (kursi plastik): a curved seat and back, four tube legs */
export const KursiPlastik: React.FC<{ pos: P3; rot?: number; color?: string }> = ({ pos, rot = 0, color = "#2f7fd0" }) => (
  <group position={pos} rotation={[0, rot, 0]}>
    <Bevel size={[0.44, 0.04, 0.42]} r={0.018} pos={[0, 0.44, 0]} color={color} rough={0.4} />
    <Bevel size={[0.44, 0.42, 0.035]} r={0.03} pos={[0, 0.68, -0.2]} rot={[-0.18, 0, 0]} color={color} rough={0.4} />
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz], i) => <Tube key={i} pts={[[sx * 0.19, 0.43, sz * 0.18], [sx * 0.22, 0, sz * 0.22]]} r={0.018} color={color} rough={0.4} />)}
  </group>
);
/** a water tank (toren) on a steel stand */
export const Toren: React.FC<{ pos: P3; color?: string; stand?: number }> = ({ pos, color = "#e7a23a", stand = 2.4 }) => (
  <group position={pos}>
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz], i) => <Tube key={i} pts={[[sx * 0.42, 0, sz * 0.42], [sx * 0.42, stand, sz * 0.42]]} r={0.03} color="#5d646b" metal={0.6} rough={0.4} />)}
    {[0.8, 1.6].map((y) => <Bevel key={y} size={[0.9, 0.03, 0.9]} r={0.005} pos={[0, y, 0]} color="#5d646b" metal={0.6} rough={0.4} />)}
    <Bevel size={[1.0, 0.05, 1.0]} r={0.01} pos={[0, stand, 0]} color="#5d646b" metal={0.6} rough={0.4} />
    <Lathe profile={[[0.0001, 0], [0.5, 0], [0.55, 0.06], [0.56, 0.3], [0.55, 0.34], [0.56, 0.6], [0.55, 0.64], [0.56, 0.95], [0.5, 1.08], [0.22, 1.16], [0.2, 1.22], [0.0001, 1.22]]} pos={[0, stand + 0.03, 0]} color={color} rough={0.35} />
    <Tube pts={[[0.35, stand + 0.1, 0.3], [0.5, stand - 0.2, 0.42], [0.5, 0.1, 0.42]]} r={0.022} color="#e8e8e8" rough={0.4} />
  </group>
);
export const Lampu: React.FC<{ pos: P3 }> = ({ pos }) => (
  <group position={pos}>
    <Tube pts={[[0, 0, 0], [0, -0.25, 0]]} r={0.008} color="#222" />
    <Lathe profile={[[0.0001, -0.25], [0.04, -0.26], [0.1, -0.33], [0.11, -0.35], [0.0001, -0.34]]} color="#f6f3ea" rough={0.4} />
    <Lathe profile={[[0.0001, -0.4], [0.035, -0.37], [0.03, -0.33], [0.0001, -0.33]]} color="#fff6d8" rough={0.2} />
  </group>
);

/** a washing line (jemuran) between two posts, clothes hanging on it in a light sag: w long along x, its foot at pos */
export const Jemuran: React.FC<{ pos: P3; w?: number; rot?: number; seed?: number }> = ({ pos, w = 2.6, rot = 0, seed = 1 }) => {
  const sag = (x: number) => 1.75 - 0.08 * (1 - ((2 * x) / w) ** 2), CL = ["#e94f4f", "#f5f5f0", "#3b7bd8", "#f2c84b", "#58b06a", "#e98ac0"];
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      {[-1, 1].map((sx) => <Tube key={sx} pts={[[(sx * w) / 2, 0, 0], [(sx * w) / 2, 1.85, 0]]} r={0.025} color="#8a8f94" metal={0.5} rough={0.4} />)}
      <Tube pts={Array.from({ length: 9 }, (_, i) => { const x = -w / 2 + (i * w) / 8; return [x, sag(x), 0] as P3; })} r={0.006} color="#e8e8e8" />
      {Array.from({ length: 5 }, (_, i) => { const x = -w / 2 + 0.35 + i * ((w - 0.7) / 4), cw = 0.32 + 0.18 * rnd(seed * 31 + i), chh = 0.45 + 0.3 * rnd(seed * 17 + i);
        return <Bevel key={i} size={[cw, chh, 0.012]} r={0.004} pos={[x, sag(x) - chh / 2 - 0.01, 0]} rot={[0.04 * (i % 2 ? 1 : -1), 0, 0]} ph="fabric" rep={[1, 1]} color={CL[(seed + i) % CL.length]} />; })}
    </group>
  );
};
/** a pair of sandals left by a door */
export const Sandal: React.FC<{ pos: P3; rot?: number; color?: string }> = ({ pos, rot = 0, color = "#2f6fb8" }) => (
  <group position={pos} rotation={[0, rot, 0]}>
    {[-1, 1].map((s) => <group key={s} position={[s * 0.07, 0, s * 0.02]} rotation={[0, s * 0.12, 0]}>
      <Bevel size={[0.1, 0.018, 0.26]} r={0.008} pos={[0, 0.009, 0]} color={color} rough={0.5} />
      <Tube pts={[[-0.04, 0.018, -0.02], [0, 0.05, 0.03], [0.04, 0.018, -0.02]]} r={0.008} color="#222" />
    </group>)}
  </group>
);

/* ---------- the houses (B159: the kit House draws one of these two, fitted to its size) ---------- */
export type Fit = { size: [number, number, number]; windows?: number; door?: boolean; storeys?: number; wall?: string; roof?: string; trim?: string; seed?: number; yard?: boolean; fence?: boolean };
/** x positions of `n` things spread over a front `w` wide, `edge` kept clear at each end */
const spread = (n: number, w: number, edge: number) => Array.from({ length: n }, (_, i) => (n === 1 ? 0 : -w / 2 + edge + (i * (w - 2 * edge)) / (n - 1)));
const rowsOf = (h: number, F: number, storeys?: number) => storeys ?? Math.max(1, Math.round((h - F) / 3.1));


/** RumahKampung inside a w x h x d plot (h = the top of the walls): a floor slab with a stone edge, plaster walls on a stone plinth, a teras across the front
    (its depth a third of d, 1.4 to 2.4 m; none on a house with no door or of two storeys) under the same hip roof of clay tiles (28 degrees), columns, a low
    wall, a double door under a roster, louvred windows with grilles; `yard` adds a toren and a washing line outside the plot */
export const RumahKampung: React.FC<Fit & { p?: P3; rot?: number }> = ({ p = [0, 0, 0], rot = 0, size: [W, h, d], windows = 2, door = true, storeys, wall = "#f3e2c0", roof = "#c4532f", trim = "#f7f3ea", seed = 1, yard = false }) => {
  const F = 0.45, rows = rowsOf(h, F, storeys), H = h - F, T = door && rows === 1 ? Math.min(2.4, Math.max(1.4, d * 0.3)) : 0, D = d - T, E = EAVES, pitch = (28 * Math.PI) / 180;
  const zc = -d / 2 + D / 2, fz = zc + D / 2, rw = W + 2 * E, rd = d + 2 * E, eaveY = h - E * Math.tan(pitch) + 0.1;
  const slots = windows + (door ? 1 : 0), xs = spread(slots, W, Math.min(1.3, W / (2 * slots))), di = Math.floor(slots / 2), ww = Math.min(1.5, W / slots - 0.55);
  const win = xs.filter((_, i) => !door || i !== di), dx = door ? xs[di] : 0, cols = T ? spread(Math.max(2, Math.round(W / 3) + 1), W, 0.3) : [];
  const curtain = (i: number) => ["#e8d6a8", "#cfe0c8", "#f2c9c0", "#d6e3f2", "#f4e3b0"][(seed + i) % 5];
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <Bevel size={[W + 0.1, F, d + 0.1]} r={0.02} pos={[0, F / 2, 0]} ph="concrete" rep={[4, 4]} color="#d8d2c6" />
      <Stones w={W + 0.1} h={F} pos={[0, 0, d / 2 + 0.05]} seed={seed} />
      <mesh position={[0, F + H / 2, zc]} castShadow receiveShadow><boxGeometry args={[W, H, D]} /><PBRMat ph="plaster" rep={[W / 2.5, H / 2.5]} color={wall} /></mesh>
      {(door ? [[-W / 2, dx - 0.9], [dx + 0.9, W / 2]] : [[-W / 2, W / 2]]).map(([a, b], i) => <Stones key={i} w={b - a} h={0.6} pos={[(a + b) / 2, F, fz]} seed={seed + 3 + i} />)}
      {rows > 1 && Array.from({ length: rows - 1 }, (_, r) => <Bevel key={r} size={[W + 0.12, 0.16, D + 0.12]} r={0.03} pos={[0, F + (H * (r + 1)) / rows, zc]} color={trim} />)}
      {T > 0 && <>
        <mesh position={[0, F + 0.003, fz + T / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[W, T]} /><PBRMat ph="tiles" rep={[W / 0.6, T / 0.6]} color="#efe6d8" rough={0.35} /></mesh>
        {cols.map((x) => (
          <group key={x} position={[x, F, fz + T - 0.15]}>
            <Bevel size={[0.3, 0.2, 0.3]} r={0.02} pos={[0, 0.1, 0]} color={trim} />
            <Bevel size={[0.2, H - 0.4, 0.2]} r={0.015} pos={[0, H / 2, 0]} ph="plaster" rep={[0.3, 1]} color={trim} />
            <Bevel size={[0.28, 0.16, 0.28]} r={0.02} pos={[0, H - 0.08, 0]} color={trim} />
          </group>))}
        {cols.slice(1).map((b, i) => { const a = cols[i]; if (Math.abs((a + b) / 2 - dx) < 1.2) return null; return (
          <group key={i}>
            <Bevel size={[b - a - 0.2, 0.55, 0.14]} r={0.02} pos={[(a + b) / 2, F + 0.275, fz + T - 0.15]} ph="plaster" rep={[2, 0.3]} color={wall} />
            <Bevel size={[b - a - 0.14, 0.06, 0.22]} r={0.02} pos={[(a + b) / 2, F + 0.58, fz + T - 0.15]} color={trim} />
            <Pot pos={[(a + b) / 2 + 0.4, F + 0.61, fz + T - 0.15]} s={0.6} seed={seed + i} pot={i % 2 ? "#d9d2c4" : "#b8613a"} />
          </group>); })}
        <Bevel size={[W + 0.2, 0.22, 0.2]} r={0.015} pos={[0, F + H - 0.11, fz + T - 0.15]} color={trim} />
        {T >= 2 && W >= 7 && <>
          <KursiPlastik pos={[dx - 2.4, F, fz + T * 0.45]} rot={0.5} color={["#2f7fd0", "#d8443a", "#2f9a5a"][seed % 3]} />
          <KursiPlastik pos={[dx - 1.4, F, fz + T * 0.5]} rot={-0.3} color={["#2f7fd0", "#d8443a", "#2f9a5a"][seed % 3]} />
        </>}
        <Lampu pos={[dx, F + H - 0.01, fz + T / 2]} />
        <Sandal pos={[dx + 0.35, F, fz + 0.35]} rot={0.3} color={["#2f6fb8", "#c94a3a", "#3a3a3a"][seed % 3]} />
        <Pot pos={[dx + 1.25, F, Math.min(fz + T + 0.05, d / 2 - 0.25)]} s={1.0} seed={seed + 7} />
      </>}
      {/* the soffit under the teras and inside the eaves, white */}
      <mesh position={[0, h - 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[rw - 1.0, rd - 1.0]} /><meshStandardMaterial color="#f5f2ea" roughness={0.9} /></mesh>
      {door && <><PintuKembar pos={[dx, F, fz]} w={Math.min(1.4, W / slots)} /><Roster pos={[dx, F + 2.42, fz]} w={1.6} color={trim} />
        <Bevel size={[0.26, 0.36, 0.1]} r={0.02} pos={[dx - 1.0, F + 1.7, fz + 0.05]} color="#e6e6e6" rough={0.4} /></>}
      {Array.from({ length: rows }, (_, r) => win.map((x, i) => <Jendela key={`${r}-${i}`} pos={[x, F + (H * r) / rows + Math.min(1.55, H / rows - 0.85), fz]} w={ww} h={1.25} cols={ww > 1.2 ? 3 : 2} curtain={curtain(i + r)} bars={r === 0} louvre />))}
      {rows > 1 && door && <Jendela pos={[dx, F + H / rows + Math.min(1.55, H / rows - 0.85), fz]} w={ww} h={1.25} cols={2} curtain={curtain(9)} />}
      <group position={[0, eaveY, 0]}><HipRoof w={rw} d={rd} pitch={pitch} tile={roof} cap={new THREE.Color(roof).multiplyScalar(0.72).getStyle()} seed={seed} /></group>
      {[-1, 1].map((s) => <Bevel key={`fz${s}`} size={[rw + 0.05, 0.2, 0.03]} r={0.008} pos={[0, eaveY - 0.03, s * (rd / 2 + 0.01)]} color={trim} />)}
      {[-1, 1].map((s) => <Bevel key={`fx${s}`} size={[0.03, 0.2, rd + 0.05]} r={0.008} pos={[s * (rw / 2 + 0.01), eaveY - 0.03, 0]} color={trim} />)}
      {yard && <><Toren pos={[-W / 2 + 1, 0, -d / 2 - 1.2]} /><Jemuran pos={[-W / 2 - 1.6, 0, 0.6]} rot={Math.PI / 2} seed={seed} /></>}
    </group>
  );
};

/** RumahMinimalis inside a w x h x d plot: a front gable of flat concrete tiles (30 degrees) facing the street, white walls on a grey base, a stone-clad column
    by a grooved door, wide aluminium windows, a small window in the gable; on a plot 9 m or wider a carport under a slab on its right; `fence` adds a low wall
    with black bars along the front edge, `yard` a toren behind */
export const RumahMinimalis: React.FC<Fit & { p?: P3; rot?: number; band?: string }> = ({ p = [0, 0, 0], rot = 0, size: [w, h, d], windows = 2, door = true, storeys, wall = "#f1efe9", band = "#8f969d", roof = "#4a4f56", seed = 2, yard = false, fence = false }) => {
  const F = 0.3, rows = rowsOf(h, F, storeys), H = h - F, E = EAVES, pitch = (30 * Math.PI) / 180, CP = w >= 9 ? 3.2 : 0, W = w - CP, bx = -CP / 2, fz = d / 2;
  const rw = W + 2 * E, rd = d + 2 * E, eaveY = h - E * Math.tan(pitch) + 0.05;
  const gable = useMemo(() => new THREE.Shape([new THREE.Vector2(-W / 2, 0), new THREE.Vector2(W / 2, 0), new THREE.Vector2(0, (W / 2) * Math.tan(pitch) + 0.02)]), [W, pitch]);
  // the front from left to right: the stone column and the door (when there is one), then the windows over what is left
  const x0 = -W / 2 + (door ? 2.1 : 0.3), nW = Math.max(1, windows - (door ? 1 : 0)), Ls = W / 2 - 0.3 - x0, wx = spread(nW, Ls, Ls / (2 * nW)).map((x) => x + (x0 + W / 2 - 0.3) / 2), wwid = Math.max(0.6, Math.min(2.2, Ls / nW - 0.4));
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <Bevel size={[w, F, d]} r={0.02} pos={[0, F / 2, 0]} ph="concrete" rep={[5, 5]} color="#cfcac1" />
      <group position={[bx, 0, 0]}>
        <mesh position={[0, F + H / 2, 0]} castShadow receiveShadow><boxGeometry args={[W, H, d]} /><PBRMat ph="plaster" rep={[W / 2.5, H / 2.5]} color={wall} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[0, h, s * (d / 2)]} rotation={[0, s > 0 ? 0 : Math.PI, 0]}><shapeGeometry args={[gable]} /><PBRMat ph="plaster" rep={[2, 1]} color={band} /></mesh>)}
        <Bevel size={[W + 0.04, 0.5, d + 0.04]} r={0.01} pos={[0, F + 0.25, 0]} color={band} rough={0.8} />
        {rows > 1 && Array.from({ length: rows - 1 }, (_, r) => <Bevel key={r} size={[W + 0.1, 0.18, d + 0.1]} r={0.02} pos={[0, F + (H * (r + 1)) / rows, 0]} color={band} />)}
        {door && <>
          <Bevel size={[0.9, H, 0.12]} r={0.01} pos={[-W / 2 + 0.6, F + H / 2, fz + 0.06]} color="#6f675c" />
          <Stones w={0.9} h={H} pos={[-W / 2 + 0.6, F, fz + 0.12]} seed={seed} tones={["#7d7468", "#948a7b", "#6b645a", "#a39886", "#857b6c"]} />
          <group position={[-W / 2 + 1.6, F, fz]}>
            <Bevel size={[1.0, 2.3, 0.06]} r={0.01} pos={[0, 1.15, 0.03]} ph="wood" rep={[0.6, 2]} color="#8a5a33" />
            {[-0.3, -0.1, 0.1, 0.3].map((x) => <mesh key={x} position={[x, 1.15, 0.062]}><boxGeometry args={[0.012, 2.1, 0.01]} /><meshStandardMaterial color="#5e3c20" /></mesh>)}
            <Tube pts={[[0.38, 0.85, 0.09], [0.38, 1.45, 0.09]]} r={0.012} color="#c8ccd0" metal={0.9} rough={0.2} />
            <Pot pos={[0.75, 0, 0.35]} s={0.9} pot="#3a3d42" seed={seed + 6} />
          </group>
          <Lampu pos={[-W / 2 + 1.6, F + 2.75, fz + 0.3]} />
        </>}
        {Array.from({ length: rows }, (_, r) => wx.map((x, i) => <Jendela key={`${r}-${i}`} pos={[x, F + (H * r) / rows + Math.min(1.5, H / rows - 0.9), fz]} w={wwid} h={Math.min(1.6, H / rows - 1.2)} cols={wwid > 1.4 ? 3 : 2} frame="#33373c" curtain="#d8d4cc" louvre={false} alu />))}
        {W >= 5 && <Jendela pos={[0, h + 0.75, fz]} w={0.9} h={0.45} cols={2} frame="#33373c" curtain="#d8d4cc" louvre={false} alu />}
        <group position={[0, eaveY, 0]}><GableRoof w={rw} d={rd} pitch={pitch} tile={roof} cap={new THREE.Color(roof).multiplyScalar(0.75).getStyle()} kind="flat" seed={seed} /></group>
        {[-1, 1].map((s) => <mesh key={s} position={[s * (W / 2 + E / 2), eaveY - 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[E, rd]} /><meshStandardMaterial color="#f5f2ea" side={THREE.DoubleSide} /></mesh>)}
      </group>
      {CP > 0 && <group position={[w / 2 - CP / 2, 0, 0]}>
        <Bevel size={[CP, 0.16, Math.min(5.2, d)]} r={0.02} pos={[0, F + 2.55, fz - Math.min(5.2, d) / 2 + 0.2]} color={wall} />
        <Bevel size={[CP + 0.02, 0.18, 0.04]} r={0.005} pos={[0, F + 2.55, fz + 0.21]} color={band} />
        {[-CP / 2 + 0.3, CP / 2 - 0.3].map((x) => <Tube key={x} pts={[[x, F, fz - 0.1], [x, F + 2.48, fz - 0.1]]} r={0.06} color="#2b2e32" metal={0.5} rough={0.4} />)}
      </group>}
      {fence && <group position={[0, 0, d / 2 + 0.4]}>
        <Bevel size={[w, 0.5, 0.18]} r={0.02} pos={[0, 0.25, 0]} color={band} />
        {[0.65, 0.8, 0.95, 1.1, 1.25].map((y) => <Bevel key={y} size={[w, 0.06, 0.04]} r={0.008} pos={[0, y, 0]} color="#24272b" metal={0.4} rough={0.45} />)}
        {spread(Math.max(2, Math.round(w / 3) + 1), w, 0.11).map((x) => <Bevel key={x} size={[0.22, 1.4, 0.22]} r={0.02} pos={[x, 0.7, 0]} color={band} />)}
      </group>}
      {yard && <Toren pos={[bx - W / 2 + 0.8, 0, -d / 2 - 1.0]} color="#3b6fb6" stand={3.0} />}
    </group>
  );
};
