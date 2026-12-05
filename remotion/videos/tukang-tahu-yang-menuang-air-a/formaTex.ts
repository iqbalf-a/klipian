/* Surface maps for the forma props, MADE IN CODE like src/ricks3/proctex.ts (B105: nothing loaded): the kit's kinds are walls and wood, these are the finishes
   of made things: brushed steel (fine streaks round a spun pot), chrome (near mirror, soft smudge in the roughness only), moulded plastic (a faint grain),
   tyre rubber (a block tread), car paint and enamel (a gentle orange peel under a clear coat), a braided cord. Each kind is a seamless 512 px colour map
   (near white: the part's colour tints it), a normal map from its height and a roughness map. Clean and bright, never worn or dirty (DESIGN 13 a2). */
import * as THREE from "three";
import { fbm } from "../../src/ricks3/proctex.ts";

export const FINISHES = ["brushed", "chrome", "plastic", "rubber", "paint", "enamel", "cord"] as const;
export type Finish = (typeof FINISHES)[number];
type Px = { c: number; h: number; r: number };   // brightness 0..1 (times the tint), height 0..1, roughness 0..1

const F: Record<Finish, (u: number, v: number) => Px> = {
  brushed: (u, v) => { const s = fbm(u, v, 2, 512, 3, 2), b = fbm(u, v, 3, 3, 5, 3), sc = Math.max(0, fbm(u + 0.3 * v, v, 3, 700, 9, 2) - 0.72) * 3; return { c: 0.94 + 0.04 * s + 0.03 * b + 0.03 * sc, h: 0.3 * s, r: 0.2 + 0.08 * s + 0.08 * b + 0.12 * sc }; },   // sc: a few fine hairline scratches, seen only in the roughness
  chrome: (u, v) => { const b = fbm(u, v, 3, 3, 11, 4); return { c: 0.97 + 0.03 * b, h: 0.02 * b, r: 0.05 + 0.08 * b }; },
  plastic: (u, v) => { const g = fbm(u, v, 64, 64, 17, 2), b = fbm(u, v, 4, 4, 19, 3); return { c: 0.94 + 0.04 * b + 0.02 * g, h: 0.18 * g, r: 0.32 + 0.12 * b }; },
  rubber: (u, v) => {
    const cx = u * 24, ix = Math.floor(cx), fx = cx - ix, zig = 0.5 + 0.25 * Math.sin(v * Math.PI * 2 * 6 + ix * 1.7), groove = Math.abs(fx - zig) < 0.12, n = fbm(u, v, 32, 32, 23, 2);
    return groove ? { c: 0.55, h: 0, r: 0.95 } : { c: 0.85 + 0.1 * n, h: 0.8 + 0.1 * n, r: 0.78 + 0.1 * n };
  },
  paint: (u, v) => { const p = fbm(u, v, 48, 48, 29, 2); return { c: 0.97 + 0.03 * p, h: 0.22 * p, r: 0.2 + 0.06 * p }; },
  enamel: (u, v) => { const p = fbm(u, v, 36, 36, 31, 2), b = fbm(u, v, 3, 3, 37, 3); return { c: 0.95 + 0.04 * b, h: 0.28 * p, r: 0.14 + 0.08 * p }; },
  cord: (u, v) => { const w = 0.5 + 0.5 * Math.sin((u + v) * Math.PI * 2 * 40), x = 0.5 + 0.5 * Math.sin((u - v) * Math.PI * 2 * 40); return { c: 0.8 + 0.2 * Math.max(w, x), h: Math.max(w, x), r: 0.75 }; },
};

export type FinishMaps = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture };
const N = 512, cache = new Map<Finish, FinishMaps>();
const wrap = (i: number) => ((i % N) + N) % N;
/** the three maps of a finish (made once per finish and tab) */
export function finishMaps(f: Finish): FinishMaps {
  const hit = cache.get(f); if (hit) return hit;
  const H = new Float32Array(N * N), mk = () => { const c = document.createElement("canvas"); c.width = c.height = N; return c; };
  const col = mk(), rgh = mk(), nrm = mk(), ci = col.getContext("2d")!.createImageData(N, N), ri = rgh.getContext("2d")!.createImageData(N, N), ni = nrm.getContext("2d")!.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const p = F[f]((x + 0.5) / N, (y + 0.5) / N), i = y * N + x, c = Math.min(255, p.c * 255);
    H[i] = p.h; ci.data.set([c, c, c, 255], i * 4); ri.data.set([p.r * 255, p.r * 255, p.r * 255, 255], i * 4);
  }
  const at = (x: number, y: number) => H[wrap(y) * N + wrap(x)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (at(x + 1, y) - at(x - 1, y)) * 2.5, dy = (at(x, y + 1) - at(x, y - 1)) * 2.5, l = Math.hypot(dx, dy, 1);
    ni.data.set([(-dx / l * 0.5 + 0.5) * 255, (dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], (y * N + x) * 4);
  }
  col.getContext("2d")!.putImageData(ci, 0, 0); rgh.getContext("2d")!.putImageData(ri, 0, 0); nrm.getContext("2d")!.putImageData(ni, 0, 0);
  const tex = (c: HTMLCanvasElement, srgb: boolean) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const m = { map: tex(col, true), normalMap: tex(nrm, false), roughnessMap: tex(rgh, false) };
  cache.set(f, m); return m;
}

let blob: THREE.Texture | null = null;
/** a soft round contact shadow (radial falloff), for the ground under a standing prop */
export function contactMap(): THREE.Texture {
  if (blob) return blob;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(0.55, "rgba(0,0,0,0.55)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  blob = new THREE.CanvasTexture(c); return blob;
}
