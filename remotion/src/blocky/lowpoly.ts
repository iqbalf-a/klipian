// Shared low-poly set helpers for the blocky style tests (backgrounds stay low-poly without outlines; ian 2026-12-09) and the
// approved colour tone "segar".
import * as THREE from "three";

/** colour tone of the low-poly set and its light */
export type Tone = {
  sky: string; fog: string; hemiSky: string; hemiGround: string; hemi: number; sun: string; sunI: number;
  grass: [string, string, string]; dirt: string; wall: string; plinth: string; frame: string; door: string; roof: string;
  trunk: string; crown: [string, string, string]; pine: [string, string]; hills: [string, string, string]; cloud: string; bush: string; rock: string; bamboo: string;
};
// "segar" (ian 2026-12-09, chosen over asli / sore / pastel): vivid tropical, deep sky, saturated greens, white wall, orange roof
export const TONE: Tone = { sky: "#3faeee", fog: "#9fd8f6", hemiSky: "#e6f6ff", hemiGround: "#3f6a2a", hemi: 1.4, sun: "#fffbea", sunI: 2.9,
    grass: ["#45c23a", "#38b02f", "#58d14a"], dirt: "#d69a5c", wall: "#fff4d8", plinth: "#6f6a64", frame: "#1d78d8", door: "#a0441f", roof: "#e8532a",
    trunk: "#7a4a26", crown: ["#26a944", "#1a8f38", "#3ec257"], pine: ["#167a3e", "#1f8c47"], hills: ["#4fb35a", "#5cbf66", "#44a650"], cloud: "#ffffff", bush: "#1f9a3c", rock: "#8f8a85", bamboo: "#d8b25a" };

export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
};
export const m = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
export const hash = (x: number, y: number, z: number) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
/** a low-poly object: corners jittered by a hash of their position (shared corners move together, so no cracks), flat shaded */
export const lp = (g: THREE.Group, geo: THREE.BufferGeometry, color: string, pos: [number, number, number], jitter: number, shadow = true) => {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 1000) / 1000);
    p.setXYZ(i, x + (hash(x, y, z) - 0.5) * jitter, y + (hash(y, z, x) - 0.5) * jitter, z + (hash(z, x, y) - 0.5) * jitter);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.9 }));
  mesh.position.set(...pos); mesh.castShadow = shadow; mesh.receiveShadow = true; g.add(mesh); return mesh;
};
export const box = (g: THREE.Group, size: [number, number, number], pos: [number, number, number], mat: THREE.Material | THREE.Material[], rot: [number, number, number] = [0, 0, 0]) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.position.set(...pos); mesh.rotation.set(...rot); mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); return mesh;
};
