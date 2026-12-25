// Simple city buildings and a leafy tree for Soft 3D sets (DESIGN-blocky.md 14, "Buildings"). All in code (B105).
// Scale: a person is 3.4 studs = 1.7 m, so 2 studs are 1 m: a storey is 6, a door 4.4. The front faces +z, the street is y = 0.
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, hash } from "./lowpoly.ts";
import { materialMaps, type MaterialKind } from "../ricks3/proctex.ts";

export const CITY = { storey: 6, door: 4.4 } as const;
const PAINT = ["#d9cdb6", "#aebcc0", "#c7a78c", "#d6d6cf", "#b3bda8", "#c9b27e"];

const speck = (g: CanvasRenderingContext2D, w: number, h: number, base: number, amp: number) => {
  const im = g.createImageData(w, h);
  for (let i = 0; i < w * h; i++) { const v = base + amp * (hash(i % w, (i / w) | 0, 3) - 0.5); im.data.set([v, v, v, 255], i * 4); }
  g.putImageData(im, 0, 0);
};
/** plaster: damp and mud rising from the ground, rain streaks from the eaves, patchy old paint */
const plaster = () => canvasTex(512, 512, (g) => {
  speck(g, 512, 512, 243, 14);
  for (let i = 0; i < 60; i++) {
    const x = hash(i, 1, 1) * 512, y = hash(i, 2, 1) * 512, r = 20 + 60 * hash(i, 3, 1), c = g.createRadialGradient(x, y, 0, x, y, r);
    c.addColorStop(0, `rgba(${i % 2 ? "120,105,85" : "255,255,250"},.10)`); c.addColorStop(1, "rgba(120,105,85,0)");
    g.fillStyle = c; g.fillRect(0, 0, 512, 512);
  }
  const mud = g.createLinearGradient(0, 512, 0, 380);
  mud.addColorStop(0, "rgba(82,66,46,.62)"); mud.addColorStop(0.35, "rgba(96,80,56,.26)"); mud.addColorStop(1, "rgba(96,80,56,0)");
  g.fillStyle = mud; g.fillRect(0, 380, 512, 132);
  const eave = g.createLinearGradient(0, 0, 0, 110);
  eave.addColorStop(0, "rgba(60,52,44,.42)"); eave.addColorStop(1, "rgba(60,52,44,0)");
  g.fillStyle = eave; g.fillRect(0, 0, 512, 110);
  for (let i = 0; i < 34; i++) {
    const x = hash(i, 5, 1) * 512, l = 40 + 190 * hash(i, 6, 1), s = g.createLinearGradient(0, 0, 0, l);
    s.addColorStop(0, "rgba(70,62,50,.22)"); s.addColorStop(1, "rgba(70,62,50,0)");
    g.fillStyle = s; g.fillRect(x, 0, 2 + 6 * hash(i, 7, 1), l);
  }
}, [1, 1]);
const wood = () => canvasTex(256, 256, (g) => {
  speck(g, 256, 256, 222, 26);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(50,28,14,${0.05 + 0.16 * hash(i, 1, 9)})`; g.fillRect(hash(i, 2, 9) * 256, 0, 1 + 2 * hash(i, 3, 9), 256); }
}, [1, 1]);
/** what a window mirrors: sky, a tree line and the dark street */
const mirror = () => {
  const t = canvasTex(512, 256, (g) => {
    const s = g.createLinearGradient(0, 0, 0, 256);
    s.addColorStop(0, "#4d8fc4"); s.addColorStop(0.46, "#dfeef5"); s.addColorStop(0.5, "#48543c"); s.addColorStop(1, "#6b6257");
    g.fillStyle = s; g.fillRect(0, 0, 512, 256); g.fillStyle = "#33452f";
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(i * 13, 126, 6 + 13 * hash(i, 1, 6), 0, 7); g.fill(); }
  });
  t.mapping = T.EquirectangularReflectionMapping; return t;
};

/** one set of materials per set: build every building and tree of a scene with the same kit, then call dispose() */
export function createCity() {
  const mats = new Map<string, T.MeshStandardMaterial>(), geos: T.BufferGeometry[] = [];
  const maps = { plaster: plaster(), wood: wood(), mirror: mirror() };
  const mat = (key: string, o: () => T.MeshStandardMaterialParameters) => { if (!mats.has(key)) mats.set(key, new T.MeshStandardMaterial({ roughness: 0.85, ...o() })); return mats.get(key)!; };
  const plain = (c: string, roughness = 0.8, metalness = 0) => mat(c + roughness + metalness, () => ({ color: c, roughness, metalness }));
  const wall = (c: string) => mat("wall" + c, () => ({ color: c, map: maps.plaster, bumpMap: maps.plaster, bumpScale: 0.02, roughness: 0.93 }));
  const timber = (c: string) => mat("wood" + c, () => ({ color: c, map: maps.wood, bumpMap: maps.wood, bumpScale: 0.012, roughness: 0.66 }));
  const pane = mat("pane", () => ({ color: "#8fa6b0", roughness: 0.05, metalness: 0.25, envMap: maps.mirror, envMapIntensity: 1.1, transparent: true, opacity: 0.55 }));
  const solid = (kind: MaterialKind, tint: string) => mat(kind + tint, () => ({ ...materialMaps(kind), color: tint, roughness: 1, normalScale: new T.Vector2(0.5, 0.5) }));

  /** which rooms have a light on; `lights(k)` turns them up at night (1.15) and off by day (0) */
  let glowing = 0; const roomMaps: T.Texture[] = [];
  const rooms = (bays: number, floors: number, seed: number) => {
    const t = canvasTex(bays * 16, floors * 16, (g) => { for (let i = 0; i < bays; i++) for (let j = 0; j < floors; j++) { const h = hash(i, j, seed); g.fillStyle = h > 0.62 ? (h > 0.85 ? "#ffd48a" : "#e79a4c") : "#07090f"; g.fillRect(i * 16, j * 16, 16, 16); } });
    t.magFilter = T.NearestFilter; roomMaps.push(t); return t;
  };
  const lights = (k: number) => { glowing = k; mats.forEach((m, key) => { if (key.startsWith("room")) m.emissiveIntensity = k; }); };

  const leafGeo = (() => {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, -0.22, 0.32, 0.05, 0, 0.36, -0.03, 0.22, 0.32, 0.05, 0, 0.82, 0.1], 3));
    g.setIndex([0, 2, 1, 0, 3, 2, 1, 2, 4, 2, 3, 4]); g.computeVertexNormals(); geos.push(g); return g;
  })();
  const leafMat = mat("leaf", () => ({ color: "#ffffff", side: T.DoubleSide, roughness: 0.7 }));

  const instances = (g: T.Group, geo: T.BufferGeometry, m: T.Material, items: [T.Matrix4, string, number][]) => {
    const im = new T.InstancedMesh(geo, m, items.length), c = new T.Color();
    items.forEach(([mx, col, k], i) => { im.setMatrixAt(i, mx); im.setColorAt(i, c.set(col).multiplyScalar(k)); });
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im); return im;
  };
  /** collects parts per material and joins them, so a building is a handful of draw calls */
  const bag = (g: T.Group) => {
    const parts = new Map<T.Material, T.BufferGeometry[]>(), side = new T.Matrix4();
    const geo = (x: T.BufferGeometry, m: T.Material, p: number[] = [0, 0, 0], r: number[] = [0, 0, 0]) => {
      const o = x.index ? x.toNonIndexed() : x;
      o.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...(r as [number, number, number]))), new T.Vector3(1, 1, 1)).premultiply(side));
      if (!parts.has(m)) parts.set(m, []); parts.get(m)!.push(o);
    };
    return {
      side, geo, box: (s: number[], p: number[], m: T.Material, r?: number[]) => geo(new T.BoxGeometry(s[0], s[1], s[2]), m, p, r),
      done: () => parts.forEach((list, m) => { const x = mergeGeometries(list)!; geos.push(x); const o = new T.Mesh(x, m); o.castShadow = o.receiveShadow = true; g.add(o); }),
    };
  };
  /** a wall with real holes [x, y, w, h], its foot at y 0 and its outside at z 0 */
  const wallWith = (b: ReturnType<typeof bag>, w: number, h: number, holes: number[][], m: T.Material, brick: boolean) => {
    const s = new T.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([x, y]) => new T.Vector2(x, y)));
    for (const [x, y, a, k] of holes) s.holes.push(new T.Path([[x, y], [x, y + k], [x + a, y + k], [x + a, y]].map(([p, q]) => new T.Vector2(p, q))));
    const g = new T.ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: false }), uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) brick ? uv.setXY(i, uv.getX(i) / 1.7, uv.getY(i) / 1.7) : uv.setXY(i, uv.getX(i) / 12, Math.min(0.995, Math.max(0.005, uv.getY(i) / h)));
    b.geo(g, m, [0, 0, -0.4]);
  };
  const plant = (g: T.Group, x: number, y: number, z: number, s: number, seed: number) => {
    const items: [T.Matrix4, string, number][] = [];
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4, up = 0.15 + 1.1 * hash(i, seed, 3), q = new T.Quaternion().setFromEuler(new T.Euler(0.25 + 0.95 * hash(i, seed, 5), a, 0, "YXZ"));
      items.push([new T.Matrix4().compose(new T.Vector3(x, y + up * s * 0.75, z), q, new T.Vector3(s, s * 1.15, s)), ["#4f7a35", "#3c6630", "#6c8f3f"][i % 3], 0.7 + 0.5 * hash(i, 4, seed)]);
    }
    instances(g, leafGeo, leafMat, items);
  };

  /** a plain block with a flat roof: 1-2 floors is a simple house, 3 a shop-house, more an office or flats. Three window patterns by seed. */
  function building(at: [number, number, number], ry = 0, seed = 1, o: { w?: number; d?: number; floors?: number; shop?: boolean } = {}) {
    const g = new T.Group(); g.position.set(...at); g.rotation.y = ry; g.name = "building";
    const b = bag(g), w = o.w ?? 10.4, d = o.d ?? 8, floors = o.floors ?? 3, S = CITY.storey, h = floors * S, top = h + 1.1, look = seed % 3, brick = look === 2 && floors > 1, shop = o.shop ?? floors > 2;
    const skin = brick ? solid("brick", "#a8a293") : wall(PAINT[seed % PAINT.length]), trim = solid("concrete", "#d2cdc2"), frame = plain(["#2f3336", "#e9e6de", "#3b3a37"][look], 0.45, 0.2), bays0 = Math.max(2, Math.round(w / 3.4)), dark = mat(`room${bays0}/${floors}/${seed}`, () => ({ color: "#24272a", roughness: 1, emissive: "#ffffff", emissiveIntensity: glowing, emissiveMap: rooms(bays0, floors, seed) })), blind = plain("#d9d3c5", 0.95);
    const glazed = (x: number, y: number, a: number, k: number, id: number, bars: number) => {
      for (const s of [-1, 1]) { b.box([0.12, k, 0.14], [x + a / 2 + s * (a / 2 - 0.06), y + k / 2, -0.26], frame); b.box([a, 0.12, 0.14], [x + a / 2, y + k / 2 + s * (k / 2 - 0.06), -0.26], frame); }
      for (let i = 1; i <= bars; i++) b.box([0.08, k, 0.12], [x + (a * i) / (bars + 1), y + k / 2, -0.26], frame);
      b.box([a - 0.1, k - 0.1, 0.02], [x + a / 2, y + k / 2, -0.3], pane);
      const drop = k * [0, 0.35, 0, 0.6, 0, 0.2][(hash(id, seed, 7) * 6) | 0]; if (drop) b.box([a - 0.1, drop, 0.03], [x + a / 2, y + k - drop / 2, -0.52], blind);
    };
    for (const [face, span, off] of [[0, w, d / 2], [1, d, w / 2], [-1, d, w / 2]] as const) {
      b.side.makeRotationY((face * Math.PI) / 2).multiply(new T.Matrix4().makeTranslation(0, 0, off));
      const bays = Math.max(2, Math.round(span / 3.4)), bw = span / bays, holes: number[][] = [], door = face ? -1 : seed % bays;
      for (let f = 0; f < floors; f++) for (let i = 0; i < bays; i++) {
        const x0 = -span / 2 + i * bw, id = f * 40 + i + face * 900;
        if (f === 0 && i === door) { holes.push([x0 + (bw - 2.3) / 2, 0.02, 2.3, CITY.door]); glazed(x0 + (bw - 2.3) / 2, 0.02, 2.3, CITY.door, 2, 1); continue; }
        if (f === 0 && shop && !face) { holes.push([x0 + 0.3, 0.7, bw - 0.6, 3.72]); glazed(x0 + 0.3, 0.7, bw - 0.6, 3.72, 2, 1); continue; }
        if (face && hash(i, face, seed) < 0.35) continue;                                       // some side bays stay blank, as on real party walls
        const a = look === 1 ? bw - 0.5 : 2, k = look === 1 ? 2.5 : 3, x = x0 + (bw - a) / 2, y = f * S + 1.6;
        holes.push([x, y, a, k]); glazed(x, y, a, k, id, look === 1 ? 2 : 1); b.box([a + 0.3, 0.14, 0.34], [x + a / 2, y - 0.07, 0.05], trim);
        if (f && look !== 1 && hash(id, 3, seed) > 0.72) { b.box([1.5, 0.95, 0.6], [x + a / 2, y - 0.85, 0.32], plain("#dcdbd4", 0.6)); b.geo(new T.CylinderGeometry(0.36, 0.36, 0.03, 20), plain("#4b4f50", 0.7), [x + a / 2 - 0.25, y - 0.85, 0.63], [Math.PI / 2, 0, 0]); }
      }
      wallWith(b, span, top, holes, skin, brick);
      for (let f = 1; f <= floors; f++) if (look !== 2 || f === floors) b.box([span + 0.16, 0.22, 0.16], [0, f * S, 0.04], trim);
      b.box([span + 0.3, 0.2, 0.6], [0, top + 0.08, -0.16], trim);
      if (!face) { const a = shop ? w - 0.5 : 3.2; b.box([a, 0.2, 1.5], [shop ? 0 : -span / 2 + (door + 0.5) * bw, 4.85, 0.75], shop ? plain(["#3d4a50", "#7d3a30", "#41584a"][look], 0.6) : trim); }
    }
    b.side.identity();
    b.box([w - 1.4, h - 0.3, d - 1.4], [0, h / 2, 0], dark); b.box([w - 0.6, 0.2, d - 0.6], [0, h, 0], trim); b.box([w, top, 0.3], [0, top / 2, -d / 2 + 0.15], skin);
    if (floors > 2) {
      b.box([2.8, 2.6, 2.6], [w * 0.22, h + 1.3, -d * 0.18], skin); b.box([3.1, 0.18, 2.9], [w * 0.22, h + 2.65, -d * 0.18], trim);
      b.geo(new T.LatheGeometry([[0, 0], [0.7, 0], ...Array.from({ length: 33 }, (_, i) => [0.72 + 0.03 * Math.abs(Math.sin((i * Math.PI) / 8)), 0.05 + i * 0.05]), [0.62, 1.8], [0.24, 1.95], [0, 2.05]].map(([x, y]) => new T.Vector2(x, y)), 40), plain("#b9bdbd", 0.34, 0.85), [-w * 0.25, h + 0.7, -0.4]);
    }
    if (floors < 3) for (let i = 0; i < 2; i++) { const x = w / 2 - 0.8 - i * 1.1; plant(g, x, 0.75, d / 2 + 0.7, 0.85, seed + i); b.geo(new T.CylinderGeometry(0.36, 0.28, 0.75, 20), plain("#5a5f60", 0.8), [x, 0.375, d / 2 + 0.7]); }
    b.done();
    return g;
  }

  /** a real crown: a forked trunk and clumps of single leaves with gaps between them */
  function tree(at: [number, number, number], s = 1, seed = 1) {
    const g = new T.Group(); g.position.set(...at); g.scale.setScalar(s); g.name = "leafy";
    const b = bag(g), bark = timber("#6d5a48"), items: [T.Matrix4, string, number][] = [], dark = plain("#24381f", 1);
    b.geo(new T.CylinderGeometry(0.2, 0.36, 3.6, 10), bark, [0, 1.8, 0]);
    for (let c = 0; c < 9; c++) {
      const a = c * 2.4 + seed, r = c ? 1.35 + 0.5 * hash(c, seed, 1) : 0, y = 4.5 + 1.7 * hash(c, seed, 2) + (c ? 0 : 1.3), p = new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), R = 1.05 + 0.4 * hash(c, seed, 4);
      const from = new T.Vector3(0, 3.3, 0), dir = p.clone().sub(from), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir.clone().normalize()), e = new T.Euler().setFromQuaternion(q), mid = from.clone().add(p).multiplyScalar(0.5);
      b.geo(new T.CylinderGeometry(0.06, 0.15, dir.length(), 6), bark, mid.toArray(), [e.x, e.y, e.z]);
      b.geo(new T.IcosahedronGeometry(R * 0.62, 1), dark, p.toArray());
      for (let i = 0; i < 460; i++) {
        const v = 1 - (2 * (i + 0.5)) / 460, f = i * 2.39996, k = Math.sqrt(1 - v * v), n0 = new T.Vector3(Math.cos(f) * k, v, Math.sin(f) * k), out = R * (0.62 + 0.42 * hash(i, c, seed));
        const lie = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), n0).multiply(new T.Quaternion().setFromEuler(new T.Euler((hash(i, 1, c) - 0.8) * 1.1, (hash(i, 2, c) - 0.5) * 0.9, hash(i, 3, c) * 6.3)));
        items.push([new T.Matrix4().compose(n0.multiplyScalar(out).add(p), lie, new T.Vector3().setScalar(0.3 + 0.2 * hash(i, 5, c))), ["#5c8a3a", "#47742f", "#6f9a43", "#3a6329"][(hash(i, 6, c) * 4) | 0], 0.62 + 0.3 * (v + 1) * 0.6 + 0.2 * hash(i, 7, c)]);
      }
    }
    instances(g, leafGeo, leafMat, items); b.done(); return g;
  }
  return { building, tree, lights, plain, solid, dispose: () => { roomMaps.forEach((t) => t.dispose()); geos.forEach((x) => x.dispose()); mats.forEach((m) => m.dispose()); Object.values(maps).forEach((t) => t.dispose()); } };
}
