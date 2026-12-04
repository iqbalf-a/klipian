/* B105 materials made in code (ian 2026-12-04: no downloaded assets, the skill must work outside this repo): each kind is a seamless 512 px texture computed
   per pixel from periodic value noise and simple geometry (boards, tiles, slabs, roof tiles), with a colour map, a normal map (from its height) and a
   roughness map. Deterministic (seeded), so every frame and every render tab gets the same picture; cached per kind. The old Poly Haven ids (B99) are aliases. */
import * as THREE from "three";

export const MATERIAL_KINDS = ["wood", "planks", "plaster", "tiles", "terracotta", "grass", "concrete", "roof", "brick", "fabric"] as const;
export type MaterialKind = (typeof MATERIAL_KINDS)[number];
const ALIAS: Record<string, MaterialKind> = {
  kitchen_wood: "wood", blue_painted_planks: "planks", plastered_wall_04: "plaster", long_white_tiles: "tiles", patterned_terracotta_tiling: "terracotta",
  leafy_grass: "grass", concrete_pavement: "concrete", clay_roof_tiles_02: "roof",
};
export const kindOf = (id: string): MaterialKind => {
  const k = (ALIAS[id] ?? id) as MaterialKind;
  if (!MATERIAL_KINDS.includes(k)) throw new Error(`unknown material "${id}": use one of ${MATERIAL_KINDS.join(", ")}`);
  return k;
};

// ---------- periodic noise on the unit square (so the texture repeats without a seam) ----------
const hash = (x: number, y: number, s: number) => { const h = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return h - Math.floor(h); };
const wrap = (i: number, p: number) => ((i % p) + p) % p;
const vnoise = (x: number, y: number, px: number, py: number, s: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
  const a = hash(wrap(xi, px), wrap(yi, py), s), b = hash(wrap(xi + 1, px), wrap(yi, py), s), c = hash(wrap(xi, px), wrap(yi + 1, py), s), d = hash(wrap(xi + 1, px), wrap(yi + 1, py), s);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
};
/** fractal noise 0..1 over u, v in 0..1 with fx x fy cells at the first octave (whole numbers: seamless) */
export const fbm = (u: number, v: number, fx: number, fy: number, s: number, oct = 4) => {
  let sum = 0, n = 0, a = 1;
  for (let o = 0; o < oct; o++) { const k = 2 ** o; sum += a * vnoise(u * fx * k, v * fy * k, fx * k, fy * k, s + o * 13); n += a; a *= 0.5; }
  return sum / n;
};
const hex = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const mix = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const mul = (a: [number, number, number], k: number): [number, number, number] => [a[0] * k, a[1] * k, a[2] * k];

/** one pixel: colour (0..1), height (0..1), roughness (0..1) */
type Px = { c: [number, number, number]; h: number; r: number };
const boards = (u: number, v: number, rows: number, s: number, joints = true) => {
  const row = Math.floor(v * rows), vy = v * rows - row, j = hash(row, 3, s), du = Math.abs(((u - j + 1) % 1) - 0.5);   // one end joint per board at u = j
  const seam = Math.min(vy, 1 - vy) < 0.025 || (joints && du > 0.497);
  return { row, vy, seam };
};
const KINDS: Record<MaterialKind, (u: number, v: number) => Px> = {
  wood: (u, v) => {
    const { row, seam } = boards(u, v, 4, 1), g = fbm(u, v + row * 0.37, 2, 40, 7 + row, 4), knot = fbm(u, v, 6, 6, 3, 2);
    if (seam) return { c: hex("#5a3a22"), h: 0, r: 0.8 };
    const c = mul(mix(hex("#8a5a32"), hex("#cf9a62"), 0.25 + 0.6 * g - 0.25 * Math.max(0, knot - 0.7) * 3), 0.9 + 0.18 * hash(row, 9, 1));
    return { c, h: 0.55 + 0.25 * g, r: 0.5 + 0.2 * (1 - g) };
  },
  planks: (u, v) => {
    const { row, seam } = boards(u, v, 6, 2, false), g = fbm(u, v + row * 0.21, 2, 48, 21 + row, 3), wear = fbm(u, v, 5, 5, 5, 4);
    if (seam) return { c: hex("#2d3c58"), h: 0, r: 0.8 };
    const c = mix(mul(hex("#6f95cc"), 0.92 + 0.12 * hash(row, 4, 2) + 0.08 * g), hex("#c9b49a"), Math.max(0, wear - 0.72) * 2.2);
    return { c, h: 0.6 + 0.15 * g, r: 0.55 };
  },
  plaster: (u, v) => {
    const b = fbm(u, v, 3, 3, 31, 5), f = fbm(u, v, 48, 48, 37, 2);
    return { c: mul(hex("#f2ede4"), 0.9 + 0.08 * b + 0.04 * f), h: 0.12 * b + 0.1 * f, r: 0.85 };   // a smooth painted wall, not stucco
  },
  tiles: (u, v) => {
    const cx = u * 12, cy = v * 3, ix = Math.floor(cx), iy = Math.floor(cy), ex = Math.min(cx - ix, 1 - (cx - ix)), ey = Math.min(cy - iy, 1 - (cy - iy)) * 4;   // edge distances in tile widths
    if (ex < 0.06 || ey < 0.06) return { c: hex("#b9b3a8"), h: 0, r: 0.9 };
    return { c: mul(hex("#f7f5f0"), 0.95 + 0.06 * hash(ix, iy, 5) + 0.02 * fbm(u, v, 24, 6, 41, 2)), h: Math.min(1, 0.5 + 4 * Math.min(ex, ey)), r: 0.12 };
  },
  terracotta: (u, v) => {
    const cx = u * 8, cy = v * 8, ix = Math.floor(cx), iy = Math.floor(cy), fx = cx - ix - 0.5, fy = cy - iy - 0.5, d = Math.abs(fx) + Math.abs(fy);
    const n = fbm(u, v, 16, 16, 51, 4);
    if (Math.abs(d - 0.84) < 0.022) return { c: hex("#8c6a52"), h: 0, r: 0.95 };   // the grout round the octagon; the corner squares are whole (no line across them)
    if (d < 0.84 && (Math.abs(fx) > 0.485 || Math.abs(fy) > 0.485)) return { c: hex("#8c6a52"), h: 0, r: 0.95 };
    if (d > 0.84) return { c: mul(hex("#2b2522"), 0.9 + 0.2 * n), h: 0.7, r: 0.35 };
    return { c: mul(mix(hex("#b85432"), hex("#d9784a"), n), 0.9 + 0.15 * hash(ix, iy, 6)), h: 0.6 + 0.3 * n, r: 0.55 };
  },
  grass: (u, v) => {
    const b = fbm(u, v, 64, 64, 61, 3), p = fbm(u, v, 4, 4, 67, 3);
    return { c: mix(mix(hex("#3f7a26"), hex("#86c048"), b), hex("#a9c75a"), Math.max(0, p - 0.6)), h: b, r: 0.9 };
  },
  concrete: (u, v) => {
    const seam = Math.min(u * 2 % 1, 1 - (u * 2 % 1)) < 0.006 || Math.min(v * 2 % 1, 1 - (v * 2 % 1)) < 0.006, n = fbm(u, v, 6, 6, 71, 5), f = fbm(u, v, 96, 96, 73, 1);
    if (seam) return { c: hex("#6f6b64"), h: 0, r: 0.9 };
    return { c: mul(hex("#b2aea6"), 0.86 + 0.14 * n + 0.06 * f), h: 0.5 + 0.3 * n + 0.2 * f, r: 0.85 };
  },
  roof: (u, v) => {
    const rows = 6, row = Math.floor(v * rows), vy = v * rows - row, cx = u * 6 + (row % 2) * 0.5, ix = Math.floor(cx), fx = cx - ix, n = fbm(u, v, 6, 6, 81, 3);
    const barrel = Math.sin(Math.PI * fx), lap = vy > 0.82 ? (vy - 0.82) / 0.18 : 0;
    return { c: mul(mix(hex("#9c4426"), hex("#c9643a"), 0.5 * barrel + 0.4 * n), (1 - 0.45 * lap) * (0.92 + 0.12 * hash(ix, row, 8))), h: 0.3 + 0.6 * barrel - 0.3 * lap, r: 0.6 };
  },
  brick: (u, v) => {
    const rows = 8, row = Math.floor(v * rows), vy = v * rows - row, cx = u * 4 + (row % 2) * 0.5, ix = Math.floor(cx), fx = cx - ix, n = fbm(u, v, 8, 8, 91, 4);
    if (vy < 0.08 || fx < 0.025) return { c: hex("#cfc6b8"), h: 0, r: 0.95 };
    return { c: mul(mix(hex("#9e4a33"), hex("#c46a48"), n), 0.85 + 0.25 * hash(ix, row, 9)), h: 0.6 + 0.3 * n, r: 0.8 };
  },
  fabric: (u, v) => {
    const w = 0.5 + 0.25 * (Math.sin(u * 2 * Math.PI * 96) + Math.sin(v * 2 * Math.PI * 96)), n = fbm(u, v, 8, 8, 99, 3);
    return { c: mul(hex("#e8e2d8"), 0.88 + 0.1 * w + 0.06 * n), h: w, r: 0.95 };
  },
};

export type Maps = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture };
const N = 512, cache = new Map<MaterialKind, Maps>();
const canvas = () => { const c = document.createElement("canvas"); c.width = c.height = N; return c; };
/** the three maps of a kind (made once per kind and tab) */
export function materialMaps(id: string): Maps {
  const kind = kindOf(id), hit = cache.get(kind); if (hit) return hit;
  const f = KINDS[kind], H = new Float32Array(N * N), col = canvas(), rgh = canvas(), nrm = canvas();
  const ci = col.getContext("2d")!.createImageData(N, N), ri = rgh.getContext("2d")!.createImageData(N, N), ni = nrm.getContext("2d")!.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const p = f((x + 0.5) / N, (y + 0.5) / N), i = y * N + x;
    H[i] = p.h;
    ci.data.set([Math.min(255, p.c[0] * 255), Math.min(255, p.c[1] * 255), Math.min(255, p.c[2] * 255), 255], i * 4);
    ri.data.set([p.r * 255, p.r * 255, p.r * 255, 255], i * 4);
  }
  const at = (x: number, y: number) => H[wrap(y, N) * N + wrap(x, N)], k = 3;   // the normal from the height's slope (Sobel, wrapping at the edges)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1)) * k;
    const dy = (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1)) * k, l = Math.hypot(dx, dy, 1);
    ni.data.set([(-dx / l * 0.5 + 0.5) * 255, (dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], (y * N + x) * 4);
  }
  col.getContext("2d")!.putImageData(ci, 0, 0); rgh.getContext("2d")!.putImageData(ri, 0, 0); nrm.getContext("2d")!.putImageData(ni, 0, 0);
  const tex = (c: HTMLCanvasElement, srgb: boolean) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const m = { map: tex(col, true), normalMap: tex(nrm, false), roughnessMap: tex(rgh, false) };
  cache.set(kind, m); return m;
}
