/* RICKS3 v1 TEXTURES (videos before B87: painted noise, strokes and dark crevices; the look "v1"). The B87 cartoon look draws flat textures instead (flat.ts) and is the default.
   Ricks flat 2D in ONE bright, stylised 3D set (2026-11-30): a roadside motorbike repair stall (bengkel) in a cartoon game world. Plain three.js, no downloaded assets:
   every surface is a painted canvas texture (saturated base, soft gradient, painted noise and strokes, light edges, dark crevices), shapes are chunky and bevelled
   (rounded boxes), the motorbike is built from primitives, grass and weeds are instanced crossed planes with painted blades, trees are toon-shaded blobs, the sky is a
   gradient dome with painted cloud sprites. Built to the measured spec (out/ricks-ref/measured-section.md): 2-4 dominant hues (rust orange + teal + sky blue + grass green),
   a strong value range, an open layout so the far layer shows in medium and wide shots, objects at the frame edges. The people are billboards (Billboard.tsx), the depth of
   field and the colour grade are Post.tsx. Every shot is a pure function of (shot, t). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { PBRMat } from "./pbr.tsx";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { V, painted, rnd } from "./core.ts";
import { flatGrain, flatPlanks, flatSky, flatTiles } from "./flat.ts";

export const SUN = V(8, 6, 2.6).normalize();

// ---------- painted cartoon textures -----------------------------------------------------------------------------------------------
const hsl = (h: number, s: number, l: number) => `hsl(${h},${s}%,${l}%)`;
const corrugated = (h: number, s: number, l: number) => (c: CanvasRenderingContext2D) => {
  c.fillStyle = hsl(h, s, l); c.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 32) { const g = c.createLinearGradient(x, 0, x + 32, 0); g.addColorStop(0, "rgba(255,255,255,.42)"); g.addColorStop(0.32, "rgba(255,255,255,0)"); g.addColorStop(0.72, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,40,.30)"); c.fillStyle = g; c.fillRect(x, 0, 32, 512); c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(x + 3, 0, 3, 512); }
  for (let i = 0; i < 70; i++) { c.fillStyle = rnd(i) > 0.5 ? "rgba(255,255,255,.10)" : hsl(h + 8, s, l - 18); c.globalAlpha = 0.12 + rnd(i + 1) * 0.16; const w = 10 + rnd(i + 2) * 40; c.beginPath(); c.ellipse(rnd(i + 3) * 512, rnd(i + 4) * 512, w, w * (0.4 + rnd(i + 5)), 0, 0, 7); c.fill(); }
  c.globalAlpha = 1; c.lineCap = "round";
  for (let i = 0; i < 18; i++) { c.strokeStyle = hsl(h + 6, s, l - 22); c.globalAlpha = 0.35; c.lineWidth = 2 + rnd(i + 9) * 3; const x = rnd(i + 8) * 512, y = rnd(i + 7) * 480; c.beginPath(); c.moveTo(x, y); c.lineTo(x + rnd(i) * 6 - 3, y + 24 + rnd(i + 5) * 90); c.stroke(); }
  c.globalAlpha = 1; for (let i = 0; i < 16; i++) { const x = (i % 8) * 64 + 16, y = i < 8 ? 18 : 494; c.fillStyle = "rgba(0,0,30,.35)"; c.beginPath(); c.arc(x + 1, y + 2, 4.5, 0, 7); c.fill(); c.fillStyle = hsl(h, s - 10, l + 22); c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
};
const bricks = (h: number) => (c: CanvasRenderingContext2D) => {
  c.fillStyle = "#f6e8d0"; c.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) for (let k = -1; k < 8; k++) { const x = k * 64 + (r % 2 ? 32 : 0), y = r * 32, t = rnd(r * 11 + k + 3);
    c.fillStyle = hsl(h + (t - 0.5) * 16, 62 + t * 14, 52 + t * 12); c.beginPath(); c.roundRect(x + 2, y + 2, 60, 28, 4); c.fill();
    c.fillStyle = "rgba(255,255,255,.34)"; c.fillRect(x + 5, y + 3, 54, 4); c.fillStyle = "rgba(60,10,20,.28)"; c.fillRect(x + 5, y + 25, 54, 4);
    if (rnd(r * 7 + k) > 0.8) { c.fillStyle = "rgba(60,10,20,.22)"; c.beginPath(); c.arc(x + 10 + rnd(k) * 40, y + 14, 5, 0, 7); c.fill(); } }
};
const planks = (c: CanvasRenderingContext2D) => {
  c.fillStyle = "#f09a3e"; c.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { const t = rnd(y); c.fillStyle = hsl(28 + t * 8, 86, 52 + t * 8); c.fillRect(0, y, 256, 29); c.fillStyle = "rgba(255,255,255,.38)"; c.fillRect(0, y, 256, 3); c.fillStyle = "rgba(90,30,0,.5)"; c.fillRect(0, y + 29, 256, 3);
    c.strokeStyle = "rgba(120,50,10,.28)"; c.lineWidth = 1.6; for (let k = 0; k < 6; k++) { const x = rnd(y + k) * 200; c.beginPath(); c.moveTo(x, y + 6 + rnd(k + 9) * 18); c.bezierCurveTo(x + 30, y + 4 + rnd(k) * 20, x + 60, y + 8 + rnd(k + 3) * 18, x + 40 + rnd(k) * 60, y + 7 + rnd(k + 5) * 16); c.stroke(); }
    c.fillStyle = "rgba(90,30,0,.55)"; c.beginPath(); c.arc(8, y + 15, 2.5, 0, 7); c.arc(248, y + 15, 2.5, 0, 7); c.fill(); }
};
const concrete = (c: CanvasRenderingContext2D) => {
  const g = c.createLinearGradient(0, 0, 512, 512); g.addColorStop(0, "#f1e3c6"); g.addColorStop(1, "#e2cfae"); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,250,235" : "150,120,90"},${0.07 + rnd(i + 1) * 0.1})`; c.beginPath(); c.ellipse(rnd(i + 2) * 512, rnd(i + 3) * 512, 30 + rnd(i + 4) * 80, 20 + rnd(i + 5) * 50, rnd(i) * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.22)" : "rgba(120,90,60,.12)"; c.fillRect(rnd(i + 6) * 512, rnd(i + 7) * 512, 3, 3); }
  c.lineCap = "round"; c.lineJoin = "round"; for (let k = 0; k < 5; k++) { let x = rnd(k + 90) * 512, y = rnd(k + 91) * 512; c.strokeStyle = "rgba(110,70,40,.55)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 9; j++) { x += (rnd(k * 20 + j) - 0.4) * 40; y += (rnd(k * 20 + j + 5) - 0.5) * 40; c.lineTo(x, y); } c.stroke(); }
  for (let i = 0; i < 4; i++) { const x = rnd(i + 120) * 512, y = rnd(i + 121) * 512, r = 14 + rnd(i) * 24, g2 = c.createRadialGradient(x, y, 2, x, y, r); g2.addColorStop(0, "rgba(40,50,90,.55)"); g2.addColorStop(1, "rgba(40,50,90,0)"); c.fillStyle = g2; c.fillRect(0, 0, 512, 512); }
  c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 4; c.strokeRect(2, 2, 508, 508); c.strokeStyle = "rgba(120,90,60,.45)"; c.lineWidth = 3; c.strokeRect(6, 6, 500, 500);
};
const asphalt = (c: CanvasRenderingContext2D) => {
  c.fillStyle = "#5d6d8c"; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { c.fillStyle = rnd(i) > 0.5 ? "rgba(255,255,255,.07)" : "rgba(10,20,50,.10)"; c.beginPath(); c.ellipse(rnd(i + 2) * 512, rnd(i + 3) * 512, 40 + rnd(i + 4) * 90, 25 + rnd(i + 5) * 50, rnd(i) * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 1600; i++) { c.fillStyle = ["#7a8bab", "#4a5876", "#8e9dba"][i % 3]; c.fillRect(rnd(i) * 512, rnd(i + 5) * 512, 3, 3); }
  c.strokeStyle = "rgba(25,32,55,.55)"; c.lineWidth = 3; c.lineCap = "round"; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(rnd(k) * 512, 0); c.bezierCurveTo(rnd(k) * 512 + 40, 150, rnd(k) * 512 - 30, 330, rnd(k) * 512 + 20, 512); c.stroke(); }
};
const grass = (c: CanvasRenderingContext2D) => {
  const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#7dcf4e"); g.addColorStop(1, "#5fb842"); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 38; i++) { c.fillStyle = rnd(i) > 0.5 ? "rgba(200,255,140,.16)" : "rgba(20,90,40,.14)"; c.beginPath(); c.ellipse(rnd(i + 2) * 512, rnd(i + 3) * 512, 30 + rnd(i + 4) * 70, 20 + rnd(i + 5) * 40, rnd(i) * 3, 0, 7); c.fill(); }
  c.lineCap = "round"; for (let i = 0; i < 900; i++) { c.strokeStyle = ["#9be35f", "#4aa83c", "#38903a", "#b8ef72"][i % 4]; c.lineWidth = 1.5 + rnd(i) * 1.5; const x = rnd(i + 1) * 512, y = rnd(i + 2) * 512; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(i + 3) - 0.5) * 8, y - 8 - rnd(i + 4) * 10); c.stroke(); }
};
const dirt = (c: CanvasRenderingContext2D) => {
  c.fillStyle = "#e0b070"; c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 500; i++) { c.fillStyle = ["#f0c888", "#c8935a", "#d9a868"][i % 3]; c.fillRect(rnd(i) * 256, rnd(i + 5) * 256, 3 + rnd(i) * 4, 2 + rnd(i + 2) * 3); }
};
const cloud = (c: CanvasRenderingContext2D) => {
  const blobs = [[70, 150, 48], [130, 120, 62], [200, 100, 70], [275, 118, 60], [335, 148, 46], [200, 150, 66], [120, 160, 44], [290, 162, 44]];
  c.fillStyle = "#ffffff"; for (const [x, y, r] of blobs) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  c.globalCompositeOperation = "source-atop"; const g = c.createLinearGradient(0, 90, 0, 205); g.addColorStop(0, "rgba(160,200,240,0)"); g.addColorStop(0.55, "rgba(160,200,240,0)"); g.addColorStop(1, "rgba(130,170,225,.85)"); c.fillStyle = g; c.fillRect(0, 0, 400, 256);
  c.globalCompositeOperation = "source-over";
};
const skyDome = (c: CanvasRenderingContext2D) => {
  const g = c.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, "#1c64e0"); g.addColorStop(0.35, "#2f86f0"); g.addColorStop(0.62, "#6cbcf8"); g.addColorStop(0.8, "#a8dcfc"); g.addColorStop(1, "#d4ebfb"); c.fillStyle = g; c.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 26; i++) { c.save(); c.translate((i / 26) * 2048 + rnd(i) * 40, 520 + rnd(i + 3) * 300); const k = 0.28 + rnd(i + 5) * 0.3; c.scale(k * (1 + rnd(i + 9) * 0.5), k); c.translate(-200, -128); cloud(c); c.restore(); }
};
const sign = (c: CanvasRenderingContext2D) => {
  c.fillStyle = "#1fa3b0"; c.fillRect(0, 0, 1024, 180);
  c.strokeStyle = "#f4ead0"; c.lineWidth = 9; c.strokeRect(14, 14, 996, 152);
  c.textAlign = "center"; c.textBaseline = "middle";
  const word = (txt: string, y: number, size: number, col: string) => { c.font = `900 ${size}px "Arial Black", Arial`; let x = 512 - c.measureText(txt).width / 2; for (let i = 0; i < txt.length; i++) { const w = c.measureText(txt[i]).width; c.save(); c.translate(x + w / 2, y + (rnd(i + y) - 0.5) * 5); c.rotate((rnd(i + 3 + y) - 0.5) * 0.07); c.fillStyle = "rgba(20,12,8,.5)"; c.fillText(txt[i], 3, 3); c.fillStyle = col; c.fillText(txt[i], 0, 0); c.restore(); x += w; } };
  word("BENGKEL MOTOR JAYA", 68, 72, "#f6d03a"); word("TAMBAL BAN  •  GANTI OLI  •  SERVIS", 138, 34, "#f4ead0");
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.04 + rnd(i) * 0.08})`; c.fillRect(rnd(i + 1) * 1024, rnd(i + 2) * 180, 60, 2); }
};
const pegboard = (c: CanvasRenderingContext2D) => {
  c.fillStyle = "#3fb8c4"; c.fillRect(0, 0, 512, 256);
  c.fillStyle = "rgba(0,0,0,.45)"; for (let y = 10; y < 256; y += 20) for (let x = 10; x < 512; x += 20) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); }
  const wrench = (x: number, y: number, a: number, col: string) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.fillRect(-4, -46, 8, 80); c.beginPath(); c.arc(0, -48, 13, 0, 7); c.fill(); c.fillStyle = "#3b2f27"; c.fillRect(-4, -62, 8, 12); c.beginPath(); c.arc(0, 38, 9, 0, 7); c.fillStyle = col; c.fill(); c.restore(); };
  for (let i = 0; i < 9; i++) wrench(30 + i * 54, 100, (rnd(i) - 0.5) * 0.18, i % 3 === 0 ? "#cfd3da" : i % 3 === 1 ? "#a9aeb8" : "#e5e8ee");
  c.fillStyle = "#c93b2a"; c.fillRect(60, 170, 12, 60); c.fillStyle = "#9fa4ae"; c.fillRect(48, 164, 36, 14);   // a hammer
  c.fillStyle = "#e0b02a"; c.fillRect(160, 170, 64, 34); c.fillStyle = "#444"; c.fillRect(224, 182, 24, 10);        // a drill
  c.strokeStyle = "#e8e8ee"; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(330 + i * 36, 190, 14, 0, 7); c.stroke(); }   // spanner rings
};
const facade = (h: number) => (c: CanvasRenderingContext2D) => {
  c.fillStyle = hsl(h, 70, 78); c.fillRect(0, 0, 256, 256); c.fillStyle = "rgba(255,255,255,.4)"; c.fillRect(0, 0, 256, 8); c.fillStyle = "rgba(0,0,40,.12)"; c.fillRect(0, 238, 256, 18);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const x = 22 + k * 76, y = 28 + r * 108; c.fillStyle = hsl(h + 180, 55, 40); c.beginPath(); c.roundRect(x - 5, y - 5, 54, 74, 6); c.fill(); c.fillStyle = "#8fd2ff"; c.fillRect(x, y, 44, 64); c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(x, y, 44, 14); c.fillRect(x + 6, y + 20, 8, 30); }
};
const blades = (greens: string[], flowers: boolean) => (c: CanvasRenderingContext2D) => {
  c.clearRect(0, 0, 128, 128);
  for (let i = 0; i < (flowers ? 6 : 11); i++) { const x = 14 + (i / (flowers ? 5 : 10)) * 100 + (rnd(i) - 0.5) * 8, h = flowers ? 40 + rnd(i + 1) * 40 : 55 + rnd(i + 1) * 65, lean = (rnd(i + 2) - 0.5) * (flowers ? 60 : 36), w = flowers ? 15 : 7;
    const col = greens[i % greens.length]; c.fillStyle = col; c.beginPath(); c.moveTo(x - w, 126);
    if (flowers) { c.bezierCurveTo(x - w * 2.4, 126 - h * 0.5, x + lean * 0.5 - w, 126 - h * 0.9, x + lean, 126 - h); c.bezierCurveTo(x + lean * 0.5 + w * 1.6, 126 - h * 0.6, x + w * 2.4, 126 - h * 0.3, x + w, 126); }
    else { c.quadraticCurveTo(x - w * 0.4, 126 - h * 0.55, x + lean, 126 - h); c.quadraticCurveTo(x + w * 0.4, 126 - h * 0.5, x + w, 126); }
    c.closePath(); c.fill(); c.fillStyle = "rgba(255,255,255,.26)"; c.beginPath(); c.moveTo(x - w * 0.2, 124); c.lineTo(x + lean * 0.9, 126 - h * 0.92); c.lineTo(x + lean * 0.9 + 2, 126 - h * 0.9); c.lineTo(x + w * 0.3, 124); c.fill();
    if (flowers && i % 3 === 1) { c.fillStyle = "#ffe14a"; c.beginPath(); c.arc(x + lean, 126 - h - 4, 7, 0, 7); c.fill(); c.fillStyle = "#fff6c0"; c.beginPath(); c.arc(x + lean, 126 - h - 4, 3, 0, 7); c.fill(); } }
};


export type Tx = Record<string, THREE.Texture>;
export const useTextures = (toon = false): Tx => useMemo(() => ({
  wallOrange: painted(512, 512, corrugated(18, 92, 56)), roofTeal: painted(512, 512, corrugated(182, 70, 46)), brick: painted(512, 512, bricks(10)), planks: painted(256, 256, planks),
  concrete: painted(512, 512, concrete), asphalt: painted(512, 512, asphalt), grass: painted(512, 512, grass), dirt: painted(256, 256, dirt),
  sign: painted(1024, 180, sign), peg: painted(512, 256, pegboard), sky: painted(2048, 1024, skyDome),
  houseA: painted(256, 256, facade(40)), houseB: painted(256, 256, facade(8)), houseC: painted(256, 256, facade(170)), houseD: painted(256, 256, facade(330)),
  tuft: painted(128, 128, blades(["#8fe05a", "#4fb644", "#2f9440", "#b6ee6c"], false)), weed: painted(128, 128, blades(["#58c04a", "#35a047", "#86d85c"], true)),
  ...(toon ? { planks: flatPlanks(), concrete: flatTiles(), asphalt: flatGrain("#6d7fb0", "#5a6a9a", 1, 1, 12), grass: flatGrain("#6fd04a", "#58bb3e", 1, 1, 36), dirt: flatGrain(), sky: flatSky() } : {}),
}), [toon]);
const toonMap = (() => { const d = new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]), t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();

// ---------- chunky shapes ----------------------------------------------------------------------------------------------------------
const useRep = (t: THREE.Texture | undefined, rx: number, ry: number) => useMemo(() => { if (!t) return undefined; const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; }, [t, rx, ry]);
type V3 = [number, number, number];
/** a rounded (bevelled) box: every edge catches a light highlight */
export const RBox: React.FC<{ size: V3; pos: V3; rot?: V3; color?: string; map?: THREE.Texture; rep?: [number, number]; r?: number; rough?: number; metal?: number; cast?: boolean; ph?: string; phRep?: [number, number] }> = ({ size, pos, rot = [0, 0, 0], color = "#ffffff", map, rep = [1, 1], r = 0.03, rough = 0.7, metal = 0, cast = true, ph, phRep }) => {
  const geo = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 3, Math.min(r, Math.min(...size) / 2.2)), [size[0], size[1], size[2], r]);
  const m = useRep(map, rep[0], rep[1]);
  return <mesh geometry={geo} position={pos} rotation={rot} castShadow={cast} receiveShadow>{ph ? <PBRMat ph={ph} rep={phRep ?? rep} color={color} metal={metal} /> : <meshStandardMaterial color={color} map={m} roughness={rough} metalness={metal} />}</mesh>;
};
export const Cyl: React.FC<{ r: number; h: number; pos: V3; rot?: V3; color: string; seg?: number; rough?: number; metal?: number; rb?: number }> = ({ r, h, pos, rot = [0, 0, 0], color, seg = 20, rough = 0.5, metal = 0, rb }) =>
  <mesh position={pos} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r, rb ?? r, h, seg]} /><meshStandardMaterial color={color} roughness={rough} metalness={metal} /></mesh>;

export const Tyre: React.FC<{ p: V3; s?: number; flat?: boolean; rot?: number; col?: string; wall?: string }> = ({ p, s = 1, flat, rot = 0, col = "#2f3140", wall }) => (
  <group position={[p[0], p[1] + (flat ? 0.1 * s : 0.3 * s), p[2]]} rotation={flat ? [Math.PI / 2, 0, rot] : [0, rot, 0]} scale={s}>
    <mesh castShadow receiveShadow><torusGeometry args={[0.26, 0.1, 14, 28]} /><meshStandardMaterial color={col} roughness={0.85} /></mesh>
    {Array.from({ length: 18 }, (_, i) => <mesh key={i} position={[Math.cos((i / 18) * 6.283) * 0.26, Math.sin((i / 18) * 6.283) * 0.26, 0]} rotation={[0, 0, (i / 18) * 6.283]} castShadow><boxGeometry args={[0.2, 0.028, 0.1]} /><meshStandardMaterial color={col} roughness={0.9} /></mesh>)}
    {wall && <mesh position={[0, 0, 0.085]}><torusGeometry args={[0.2, 0.012, 6, 28]} /><meshStandardMaterial color={wall} /></mesh>}
    <mesh position={[0, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.12, 20]} /><meshStandardMaterial color="#c8ccd6" metalness={0.5} roughness={0.35} /></mesh>
  </group>
);
export const Barrel: React.FC<{ p: V3; col: string; h?: number }> = ({ p, col, h = 0.9 }) => (
  <group position={p}>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[0.29, 0.29, h, 24]} /><meshStandardMaterial color={col} roughness={0.5} metalness={0.2} /></mesh>
    {[0.14, h / 2, h - 0.14].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.292, 0.018, 8, 28]} /><meshStandardMaterial color={col} roughness={0.4} metalness={0.3} /></mesh>)}
    <mesh position={[0, h + 0.005, 0]}><cylinderGeometry args={[0.27, 0.27, 0.02, 24]} /><meshStandardMaterial color="#ffffff" roughness={0.6} emissive={col} emissiveIntensity={0.12} /></mesh>
  </group>
);
export const Crate: React.FC<{ p: V3; s?: number; rot?: number; tx: Tx }> = ({ p, s = 0.6, rot = 0, tx }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <RBox size={[s, s, s]} pos={[0, s / 2, 0]} map={tx.planks} rep={[1, 1]} r={0.03} />
    {[-1, 1].map((k) => <RBox key={k} size={[0.06, s * 1.02, s * 1.02]} pos={[k * s * 0.44, s / 2, 0]} color="#b9561f" r={0.02} />)}
  </group>
);
export const Plant: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl r={0.2} rb={0.14} h={0.4} pos={[0, 0.2, 0]} color="#e0553a" rough={0.6} /><Cyl r={0.215} h={0.06} pos={[0, 0.42, 0]} color="#f06a48" rough={0.6} />
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[(rnd(i) - 0.5) * 0.25, 0.7 + rnd(i + 2) * 0.22, (rnd(i + 4) - 0.5) * 0.25]} castShadow><sphereGeometry args={[0.17 + rnd(i) * 0.08, 12, 10]} /><meshToonMaterial color={["#46b84a", "#78d65c", "#2f9a44"][i % 3]} gradientMap={toonMap} /></mesh>)}
  </group>
);
const Wheel: React.FC<{ x: number }> = ({ x }) => (
  <group position={[x, 0.31, 0]}>
    <mesh castShadow><torusGeometry args={[0.245, 0.07, 12, 32]} /><meshStandardMaterial color="#2a2c3a" roughness={0.9} /></mesh>
    <mesh><torusGeometry args={[0.185, 0.012, 6, 32]} /><meshStandardMaterial color="#e4e8f0" metalness={0.8} roughness={0.25} /></mesh>
    {Array.from({ length: 12 }, (_, i) => <mesh key={i} rotation={[0, 0, (i / 12) * Math.PI]}><boxGeometry args={[0.37, 0.007, 0.007]} /><meshStandardMaterial color="#d8dce6" metalness={0.8} roughness={0.3} /></mesh>)}
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.045, 0.045, 0.13, 12]} /><meshStandardMaterial color="#b9bfcc" metalness={0.8} roughness={0.3} /></mesh>
  </group>
);
const Guard: React.FC<{ x: number; a0: number; a1: number }> = ({ x, a0, a1 }) => (
  <mesh position={[x, 0.31, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.31, 0.31, 0.13, 20, 1, true, a0, a1 - a0]} /><meshStandardMaterial color="#f4d03a" roughness={0.4} metalness={0.2} side={THREE.DoubleSide} /></mesh>
);
/** the motorbike from primitives, front at -x: two spoked wheels, mudguards, fork, tank, seat, engine, exhaust, bars, lights */
export const Bike: React.FC<{ p: V3; rot: number; col?: string }> = ({ p, rot, col = "#e0392b" }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Wheel x={-0.58} /><Wheel x={0.58} /><Guard x={-0.58} a0={0.15} a1={1.95} /><Guard x={0.58} a0={1.3} a1={3.0} />
    <RBox size={[0.46, 0.2, 0.28]} pos={[-0.12, 0.9, 0]} color={col} r={0.09} rough={0.3} metal={0.3} />
    <RBox size={[0.5, 0.1, 0.24]} pos={[0.3, 0.84, 0]} color="#2b2d3c" r={0.045} />
    <RBox size={[0.34, 0.26, 0.22]} pos={[0.0, 0.52, 0]} color="#8c93a6" r={0.05} metal={0.5} rough={0.35} />
    {[0, 1, 2].map((i) => <RBox key={i} size={[0.3, 0.025, 0.26]} pos={[0, 0.66 + i * 0.045, 0]} color="#b9bfcc" r={0.01} metal={0.5} />)}
    <Cyl r={0.04} h={0.85} pos={[0.32, 0.33, 0.17]} rot={[0, 0, Math.PI / 2]} color="#dfe3ec" metal={0.9} rough={0.2} /><Cyl r={0.06} h={0.14} pos={[0.8, 0.34, 0.17]} rot={[0, 0, Math.PI / 2]} color="#7d8497" metal={0.7} />
    {[-0.07, 0.07].map((z) => <Cyl key={z} r={0.022} h={0.78} pos={[-0.52, 0.66, z]} rot={[0, 0, -0.26]} color="#cfd4df" metal={0.9} rough={0.2} />)}
    {[-0.07, 0.07].map((z) => <Cyl key={z} r={0.018} h={0.6} pos={[0.3, 0.38, z * 1.5]} rot={[0, 0, 0.07]} color="#6d7488" metal={0.6} />)}
    <Cyl r={0.018} h={0.62} pos={[-0.47, 1.03, 0]} rot={[Math.PI / 2, 0, 0]} color="#2b2d3c" /><RBox size={[0.05, 0.04, 0.1]} pos={[-0.47, 1.03, 0.32]} color="#e8ecf4" r={0.015} /><RBox size={[0.05, 0.04, 0.1]} pos={[-0.47, 1.03, -0.32]} color="#e8ecf4" r={0.015} />
    <mesh position={[-0.62, 0.95, 0]} castShadow><sphereGeometry args={[0.1, 14, 12]} /><meshStandardMaterial color="#fff6c8" emissive="#ffe27a" emissiveIntensity={1.4} /></mesh>
    <RBox size={[0.07, 0.06, 0.12]} pos={[0.58, 0.9, 0]} color="#ff3b30" r={0.02} />
    <RBox size={[0.34, 0.07, 0.2]} pos={[0.55, 0.76, 0]} color={col} r={0.03} metal={0.3} rough={0.35} />
  </group>
);
const Tree: React.FC<{ p: V3; r: number; seed: number }> = ({ p, r, seed }) => (
  <group position={p}>
    <Cyl r={0.13} rb={0.2} h={2.1} pos={[0, 1.05, 0]} color="#8b5a34" seg={8} rough={1} />
    {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * 6.283 + seed, rr = i === 0 ? 0 : r * 0.55; return <mesh key={i} position={[Math.cos(a) * rr, 2.5 + r * 0.5 + (i % 3) * r * 0.3, Math.sin(a) * rr]} castShadow><sphereGeometry args={[r * (i === 0 ? 1.0 : 0.72), 18, 14]} /><meshToonMaterial color={["#52c24c", "#7fdc5a", "#3aa648"][(i + Math.floor(seed)) % 3]} gradientMap={toonMap} /></mesh>; })}
  </group>
);

// ---------- nature: instanced crossed planes with painted blades -----------------------------------------------------------------------
type Area = { x0: number; x1: number; z0: number; z1: number; n: number; s?: number };
const Tufts: React.FC<{ areas: Area[]; map: THREE.Texture; seed: number; w?: number }> = ({ areas, map, seed, w = 0.5 }) => {
  const { geo, mats, count } = useMemo(() => {
    const p = new THREE.PlaneGeometry(w, w).translate(0, w / 2, 0), q = p.clone().rotateY(Math.PI / 2), geo = mergeGeometries([p, q]);
    const mats: THREE.Matrix4[] = [], m = new THREE.Matrix4(), e = new THREE.Euler(), qq = new THREE.Quaternion();
    areas.forEach((a, k) => { for (let i = 0; i < a.n; i++) { const j = seed + k * 997 + i, s = (a.s ?? 1) * (0.6 + rnd(j + 3) * 1.1); qq.setFromEuler(e.set(0, rnd(j + 4) * 6.28, 0)); m.compose(V(a.x0 + rnd(j) * (a.x1 - a.x0), 0, a.z0 + rnd(j + 1) * (a.z1 - a.z0)), qq, V(s, s * (0.8 + rnd(j + 5) * 0.6), s)); mats.push(m.clone()); } });
    return { geo, mats, count: mats.length };
  }, [areas, seed, w]);
  return <instancedMesh args={[geo, undefined, count]} ref={(im) => { if (im) { mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; } }} receiveShadow><meshStandardMaterial map={map} alphaTest={0.5} side={THREE.DoubleSide} roughness={1} /></instancedMesh>;
};
const TUFTS: Area[] = [
  { x0: -9.6, x1: -6.9, z0: -3.4, z1: 9, n: 150, s: 1.3 }, { x0: 4.0, x1: 7.5, z0: -3.4, z1: 6, n: 130, s: 1.0 }, { x0: -9, x1: 3, z0: 8.4, z1: 9.4, n: 70, s: 0.9 },
  { x0: -30, x1: 30, z0: -4.5, z1: -3.2, n: 380, s: 1.3 }, { x0: -30, x1: 30, z0: -9.8, z1: -8.7, n: 320, s: 1.5 }, { x0: -5.2, x1: 0.6, z0: -3.4, z1: -2.9, n: 60, s: 1.2 },
];
const WEEDS: Area[] = [
  { x0: -9.6, x1: -7.0, z0: -3.4, z1: 9, n: 40, s: 1.5 }, { x0: 4.0, x1: 7.0, z0: -3.4, z1: 6, n: 34, s: 1.2 }, { x0: -30, x1: 30, z0: -4.5, z1: -3.2, n: 100, s: 1.6 }, { x0: -30, x1: 30, z0: -9.8, z1: -8.7, n: 90, s: 1.7 }, { x0: -9, x1: 3, z0: 8.5, z1: 9.4, n: 16, s: 1.0 },
];

// ---------- the sky ----------------------------------------------------------------------------------------------------------------
export const Sky: React.FC<{ tx: Tx }> = ({ tx }) => (
  <group>
    <mesh><sphereGeometry args={[185, 32, 20]} /><meshBasicMaterial map={tx.sky} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} /></mesh>
  </group>
);

/** B126: the night sky (SceneDef time "night": after dusk or before dawn): deep navy, a dim indigo band at the horizon, stars, a thin moon; painted in code (B105) */
const nightDome = (c: CanvasRenderingContext2D) => {
  const g = c.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, "#050920"); g.addColorStop(0.3, "#0a1234"); g.addColorStop(0.46, "#18224f"); g.addColorStop(0.51, "#263266"); g.addColorStop(0.58, "#161c42"); g.addColorStop(1, "#0e1334");
  c.fillStyle = g; c.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 560; i++) { const y = 490 * rnd(i + 2) ** 1.25, a = (0.3 + 0.7 * rnd(i + 5)) * (1 - 0.6 * (y / 490)); c.fillStyle = `rgba(255,250,232,${a.toFixed(3)})`; c.beginPath(); c.arc(2048 * rnd(i), y, 0.7 + 2.1 * rnd(i + 9) ** 4, 0, 7); c.fill(); }
  c.fillStyle = "rgba(255,246,216,.18)"; c.beginPath(); c.arc(1460, 250, 52, 0, 7); c.fill();   // the moon's halo, then a thin crescent
  c.fillStyle = "#fff6d8"; c.beginPath(); c.arc(1460, 250, 30, 0, 7); c.fill(); c.fillStyle = "#0b1335"; c.beginPath(); c.arc(1473, 243, 27, 0, 7); c.fill();
};
export const NightSky: React.FC = () => {
  const tex = useMemo(() => painted(2048, 1024, nightDome), []);
  return <mesh><sphereGeometry args={[185, 32, 20]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} /></mesh>;
};

// ---------- far layer, poles and wires -----------------------------------------------------------------------------------------------
export const FarLayer: React.FC<{ tx: Tx }> = ({ tx }) => (
  <group>
    {Array.from({ length: 22 }, (_, i) => { const x = -40 + i * 3.8 + rnd(i) * 1.6, z = -16 - rnd(i + 3) * 14, h = 2.6 + rnd(i + 5) * 3.4, w = 3 + rnd(i + 7) * 2.4, t = [tx.houseA, tx.houseB, tx.houseC, tx.houseD][i % 4];
      return <group key={i} position={[x, 0, z]}><RBox size={[w, h, 3]} pos={[0, h / 2, 0]} map={t} r={0.08} /><RBox size={[w + 0.5, 0.25, 3.5]} pos={[0, h + 0.15, 0]} color={["#e0553a", "#2aa8b8", "#f4a62a", "#6a7fd8"][i % 4]} r={0.1} /></group>; })}
    {Array.from({ length: 26 }, (_, i) => <Tree key={i} p={[-38 + i * 3 + rnd(i + 11) * 1.4, 0, i % 3 ? -11 - rnd(i + 13) * 14 : -11.2 - rnd(i + 13) * 1.2]} r={1.1 + rnd(i + 15) * 1.1} seed={i} />)}
  </group>
);
const POLES = [[4.2, -3.9], [-9.5, -4.3], [-23, -4.7]] as const;
const Pole: React.FC<{ p: [number, number] }> = ({ p }) => (
  <group position={[p[0], 0, p[1]]}>
    <Cyl r={0.1} rb={0.16} h={7.4} pos={[0, 3.7, 0]} color="#a8703f" seg={10} rough={0.9} />
    {[6.9, 6.35].map((y, i) => <RBox key={y} size={[i ? 1.2 : 1.7, 0.1, 0.12]} pos={[0, y, 0]} color="#8a5a30" r={0.03} />)}
    {[-0.7, 0, 0.7].map((x) => <Cyl key={x} r={0.04} h={0.14} pos={[x, 7.02, 0]} color="#e8f2ff" seg={8} />)}
  </group>
);
const Wires: React.FC = () => {
  const geos = useMemo(() => [0, 1, 2].flatMap((k) => [0, 1].map((j) => { const [ax, az] = POLES[j], [bx, bz] = POLES[j + 1], y = 7.05 - k * 0.2, a = V(ax + (k - 1) * 0.7, y, az), b = V(bx + (k - 1) * 0.7, y, bz), m = a.clone().lerp(b, 0.5).add(V(0, -0.8 - k * 0.1, 0)); return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 30, 0.016, 4); })), []);
  return <>{geos.map((g, i) => <mesh key={i} geometry={g}><meshBasicMaterial color="#2a2e48" /></mesh>)}</>;
};

/** Set part: the grass, the concrete apron with its kerbs, the verge and the road with its lane marks. */
export const Ground: React.FC<{ tx: Tx }> = ({ tx }) => {
  const ground = useRep(tx.grass, 90, 60), apron = useRep(tx.concrete, 4, 3.8), verge = useRep(tx.dirt, 40, 1), road = useRep(tx.asphalt, 40, 2);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -40]} receiveShadow><planeGeometry args={[300, 200]} /><meshStandardMaterial map={ground} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.8, 0, 2.5]} receiveShadow><planeGeometry args={[11.6, 11.4]} /><meshStandardMaterial map={apron} roughness={0.9} /></mesh>
      <RBox size={[11.6, 0.1, 0.16]} pos={[-1.8, 0.03, 8.2]} color="#f6ead2" r={0.05} cast={false} /><RBox size={[0.16, 0.1, 11.4]} pos={[4.0, 0.03, 2.5]} color="#f6ead2" r={0.05} cast={false} /><RBox size={[0.16, 0.1, 11.4]} pos={[-7.6, 0.03, 2.5]} color="#f6ead2" r={0.05} cast={false} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, -3.9]} receiveShadow><planeGeometry args={[80, 1.4]} /><meshStandardMaterial map={verge} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, -6.5]} receiveShadow><planeGeometry args={[120, 4.2]} /><meshStandardMaterial map={road} roughness={0.95} /></mesh>
      {[-4.55, -8.45].map((z) => <RBox key={z} size={[120, 0.12, 0.2]} pos={[0, 0.04, z]} color="#f6ead2" r={0.05} cast={false} />)}
      {Array.from({ length: 24 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-30 + i * 2.6, 0.004, -6.5]}><planeGeometry args={[1.3, 0.14]} /><meshStandardMaterial color="#fff2a8" roughness={0.9} /></mesh>)}
    </group>
  );
};
/** Set part: the shed (orange back wall, brick side, posts, teal roof, the sign, the pegboard, the workbench with its tools and tins). */
export const Shed: React.FC<{ tx: Tx }> = ({ tx }) => {
  return (
    <group>
      {/* back wall (orange corrugated), brick side wall, cream posts, teal roof with a trim, the sign, the pegboard */}
      <RBox size={[5.3, 3.2, 0.14]} pos={[-2.15, 1.6, -2.7]} map={tx.wallOrange} rep={[2.4, 1.4]} r={0.04} />
      <RBox size={[0.14, 3.2, 3.2]} pos={[-4.8, 1.6, -1.1]} map={tx.brick} rep={[3, 3]} r={0.04} />
      {[0.75, -4.9].map((x) => <RBox key={x} size={[0.2, 3.4, 0.2]} pos={[x, 1.7, 0.2]} color="#fff0c4" r={0.06} />)}
      <group position={[-2.1, 3.3, -1.2]} rotation={[0.07, 0, 0]}><RBox size={[6.2, 0.14, 3.2]} pos={[0, 0, 0]} map={tx.roofTeal} rep={[3, 1.4]} r={0.05} /><RBox size={[6.3, 0.2, 0.16]} pos={[0, -0.02, 1.62]} color="#f4a62a" r={0.06} /></group>
      <RBox size={[3.7, 0.72, 0.09]} pos={[-1.2, 2.88, 0.24]} map={tx.sign} r={0.04} rough={0.6} />
      <mesh position={[-1.55, 1.95, -2.62]} receiveShadow><planeGeometry args={[3.4, 1.1]} /><meshStandardMaterial map={tx.peg} roughness={0.8} /></mesh>
      {/* the workbench: planks, a red toolbox, a vice, oil tins, a pump, a trash can */}
      <RBox size={[2.4, 0.12, 0.8]} pos={[-1.0, 0.93, -1.95]} map={tx.planks} rep={[1.5, 1]} r={0.03} />
      {[-2.1, 0.1].map((x) => <RBox key={x} size={[0.12, 0.87, 0.7]} pos={[x, 0.435, -1.95]} color="#3aa6b4" r={0.03} />)}
      <RBox size={[0.42, 0.2, 0.26]} pos={[-0.9, 1.1, -1.95]} color="#e0392b" r={0.05} metal={0.3} /><RBox size={[0.24, 0.05, 0.04]} pos={[-0.9, 1.24, -1.95]} color="#dfe3ec" r={0.02} />
      <RBox size={[0.2, 0.16, 0.2]} pos={[-1.9, 1.07, -1.95]} color="#3f6fd8" r={0.04} metal={0.4} /><RBox size={[0.08, 0.06, 0.3]} pos={[-1.9, 1.2, -1.95]} color="#cfd4df" r={0.02} metal={0.7} />
      <Cyl r={0.07} h={0.22} pos={[-0.3, 1.1, -1.85]} color="#f4d03a" /><Cyl r={0.07} h={0.22} pos={[-0.14, 1.1, -2.05]} color="#e0553a" />
      <Cyl r={0.025} h={0.6} pos={[0.35, 0.3, -1.9]} color="#dfe3ec" metal={0.7} /><Cyl r={0.08} h={0.1} pos={[0.35, 0.05, -1.9]} color="#e0392b" /><RBox size={[0.22, 0.035, 0.035]} pos={[0.35, 0.62, -1.9]} color="#2b2d3c" r={0.015} />
      <group position={[-0.9, 0, -2.4]}><Cyl r={0.3} rb={0.26} h={0.85} pos={[0, 0.43, 0]} color="#7fa4e0" metal={0.4} rough={0.4} /><Cyl r={0.32} h={0.08} pos={[0, 0.9, 0]} color="#b9cdf4" metal={0.4} /></group>
    </group>
  );
};
/** Set part: tyres, barrels, crates, a generator, a plant, a waiting bike, a bike passing on the road at `bikeX`, poles, wires, grass tufts and weeds. */
export const Clutter: React.FC<{ tx: Tx; bikeX: number }> = ({ tx, bikeX }) => {
  return (
    <group>
      {/* tyres of different sizes and colours: a stack, two upright, a flat one, one on the wall */}
      <Tyre p={[-2.9, 0, -0.9]} flat s={1.2} /><Tyre p={[-2.9, 0.2, -0.9]} flat s={1.1} rot={0.7} col="#3b4a7a" /><Tyre p={[-2.9, 0.4, -0.9]} flat s={1.0} rot={2.1} wall="#f4f0e0" />
      <Tyre p={[-3.9, 0, -2.4]} s={1.3} rot={0.4} wall="#f4f0e0" /><Tyre p={[-3.45, 0, -2.45]} s={0.85} rot={-0.3} col="#6a3a40" />
      <Tyre p={[-2.4, 1.3, -2.55]} s={1.0} /><Tyre p={[0.9, 0, -0.2]} s={0.95} rot={0.6} flat col="#3b4a7a" />
      {/* barrels, crates, a generator, a plant */}
      <Barrel p={[-4.3, 0, -0.5]} col="#2aa8b8" /><Barrel p={[-3.85, 0, -0.1]} col="#e0553a" h={0.8} /><Barrel p={[-4.35, 0, 0.3]} col="#f4d03a" h={0.9} />
      <Crate p={[-3.6, 0, 0.9]} rot={0.2} s={0.7} tx={tx} /><Crate p={[-3.55, 0.7, 0.92]} rot={-0.3} s={0.5} tx={tx} /><Crate p={[-2.2, 0, 0.5]} rot={0.5} s={0.5} tx={tx} />
      <group position={[-3.1, 0, -2.2]}><RBox size={[0.8, 0.5, 0.5]} pos={[0, 0.4, 0]} color="#f4d03a" r={0.08} /><RBox size={[0.3, 0.2, 0.4]} pos={[0.25, 0.75, 0]} color="#e0392b" r={0.06} /><Cyl r={0.025} h={0.9} pos={[-0.4, 0.45, 0]} rot={[Math.PI / 2, 0, 0]} color="#3a3d52" /><Cyl r={0.05} h={0.12} pos={[-0.3, 0.2, 0.2]} color="#3a3d52" /></group>
      <Plant p={[1.3, 0, -0.55]} />
      {/* the repair job waiting on the apron, and the bike passing on the road */}
      <Bike p={[2.0, 0, -1.3]} rot={0.5} col="#2aa8b8" /><Bike p={[bikeX, 0, -5.8]} rot={0} col="#e0392b" />
      <mesh position={[-1.2, 3.1, -0.4]}><sphereGeometry args={[0.1, 12, 12]} /><meshBasicMaterial color="#fff3c4" toneMapped={false} /></mesh>
      {POLES.map((p, i) => <Pole key={i} p={[p[0], p[1]]} />)}
      <Wires />
      <Tufts areas={TUFTS} map={tx.tuft} seed={1} /><Tufts areas={WEEDS} map={tx.weed} seed={500} w={0.6} />
    </group>
  );
};

/** the whole bengkel in one go (ground, shed, clutter) */
export const Stall: React.FC<{ tx: Tx; bikeX: number }> = ({ tx, bikeX }) => <><Ground tx={tx} /><Shed tx={tx} /><Clutter tx={tx} bikeX={bikeX} /></>;

