/* The tools under every picture of look mini (DESIGN-mini.md): easing, a studio with a sun and a sky, materials and tubes. Everything is drawn in code (B105). */
import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { canvasTex } from "../blocky/lowpoly.ts";

export type P3 = [number, number, number];
export type World = { root: T.Object3D; hide: T.Object3D[]; update: (t: number, c: T.PerspectiveCamera) => void; env: T.Texture; envPower: number; fog: T.FogExp2; focus: (t: number, c: T.Camera) => number };
export const TAU = Math.PI * 2;
export const clamp = (x: number) => Math.min(1, Math.max(0, x)), mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const smooth = (u: number) => { const c = clamp(u); return c * c * (3 - 2 * c); };
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const land = (t: number, at: number, run = 0.13) => (t < at ? seg(t, at - run, at) ** 2 : 1 + 0.2 * Math.exp(-6 * (t - at)) * Math.sin(20 * (t - at)));
export const ring = (t: number, at: number, amp: number) => (t < at ? 0 : amp * Math.exp(-7 * (t - at)) * Math.sin(24 * (t - at)));
export const key = (t: number, ks: [number, number][]) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) return mix(ks[i - 1][1], ks[i][1], smooth(seg(t, ks[i - 1][0], ks[i][0]))); return ks[ks.length - 1][1]; };
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
export const tube = (ps: T.Vector3[], r: number, closed = false, n = 10) => new T.TubeGeometry(new T.CatmullRomCurve3(ps, closed), ps.length * 6, r, n, closed);
export const std = (color: string, roughness = 0.7, more: T.MeshPhysicalMaterialParameters = {}) => new T.MeshPhysicalMaterial({ color, roughness, ...more });
export class Tube {
  mesh: T.Mesh; radius: number; closed: boolean;
  constructor(mat: T.Material, radius: number, closed = false) { this.radius = radius; this.closed = closed; this.mesh = new T.Mesh(new T.BufferGeometry(), mat); this.mesh.castShadow = true; }
  set(ps: T.Vector3[]) { this.mesh.geometry.dispose(); this.mesh.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(ps, this.closed), ps.length * 2, this.radius, 8, this.closed); }
}

export type View = { eye: P3; at: P3; fov: number };
export const aim = (c: T.PerspectiveCamera, v: View) => { c.fov = v.fov; c.position.set(...v.eye); c.lookAt(...v.at); c.updateProjectionMatrix(); c.updateMatrixWorld(); };

/** a studio: soft room light for reflections, one key light with shadows, a fill, a backdrop that shades from `top` to `low` */
export function studio(gl: T.WebGLRenderer, o: { top: string; low: string; key?: number; keyColor?: string; keyAt?: P3; fill?: number; env?: number; view: View; far?: number }) {
  const root = new T.Group(), key = new T.DirectionalLight(o.keyColor ?? "#fff1dc", o.key ?? 2.4), pm = new T.PMREMGenerator(gl); key.position.set(...(o.keyAt ?? [-5, 9, 7])); key.target.position.set(0, 2, 0); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.radius = 5; key.shadow.normalBias = 0.02; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 8, bottom: -7, near: 0.5, far: 30 }); root.add(key, key.target, new T.HemisphereLight("#ffffff", o.low, o.fill ?? 0.7));
  const back = new T.Mesh(new T.SphereGeometry(70, 32, 24), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, depthWrite: false, map: canvasTex(4, 512, (g) => { const d = g.createLinearGradient(0, 130, 0, 330); d.addColorStop(0, o.top); d.addColorStop(1, o.low); g.fillStyle = d; g.fillRect(0, 0, 4, 512); }) })); root.add(back);
  const mesh = (g: T.BufferGeometry, m: T.Material | T.Material[], at: P3 = [0, 0, 0], p: T.Object3D = root) => { const x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; x.position.set(...at); p.add(x); return x; };
  const world = (hide: T.Object3D[] = [], each?: () => void): World => ({ root, hide, env: pm.fromScene(new RoomEnvironment(), 0.04).texture, envPower: o.env ?? 0.5, fog: new T.FogExp2(o.low, 0), focus: (_, c) => c.position.distanceTo(V(0, 2.4, o.far ?? 0.6)), update: (_, c) => { aim(c, o.view); each?.(); } });
  return { root, mesh, world };
}
