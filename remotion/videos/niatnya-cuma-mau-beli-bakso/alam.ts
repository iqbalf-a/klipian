/* The place of "jembatan" (jb.ts): a river gorge in the morning. Two rock walls with layers, a waterfall at the head, a river that runs, trees, grass, boulders, hills and clouds. One unit is 3.5 m; everything is drawn in code (B105). */
import {landscape} from "./landscape.ts";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { TAU, clamp, mix, smooth } from "../../src/mini/alat.ts";
import { V, std, type P3 } from "../../src/mini/alat.ts";
import { TOTAL } from "./jam.ts";

export const EDGE = 11, WATER = -9;                                        // the lip of each wall, the river; the tops lie at 0
const vn = (x: number, y: number, s: number) => { const a = Math.floor(x), b = Math.floor(y), u = smooth(x - a), v = smooth(y - b); return mix(mix(hash(a, b, s), hash(a + 1, b, s), u), mix(hash(a, b + 1, s), hash(a + 1, b + 1, s), u), v) - 0.5; };
const fbm = (x: number, y: number, s: number) => vn(x, y, s) + 0.5 * vn(x * 2.1, y * 2.1, s + 1) + 0.25 * vn(x * 4.3, y * 4.3, s + 2);
const calm = (z: number, a = 4, b = 12) => smooth((Math.abs(z) - a) / (b - a));     // flat and straight where the bridge stands
/** height of the plateau */
export const groundY = (x: number, z: number) => { const d = Math.abs(x) - EDGE; return calm(Math.hypot(Math.max(0, d - 11), z), 5, 26) * (1.6 + 5 * fbm(x * 0.05, z * 0.05, 3) + 0.05 * Math.max(0, d)) + 0.05 * fbm(x * 0.9, z * 0.9, 5) * calm(z, 0.5, 3); };
const lip = (z: number, side: number) => EDGE + calm(z, 2.5, 10) * (1.2 + 3.2 * fbm(z * 0.13, side * 7, 11));

/** many copies of one thing, each with its own place, size, turn and tint */
export function scatter(geo: T.BufferGeometry, mat: T.Material, at: { p: P3; s: number | P3; r?: number | P3; c?: string }[], root: T.Object3D, shadow = true) {
  const m = new T.InstancedMesh(geo, mat, at.length), o = new T.Object3D(), c = new T.Color(); at.forEach((a, i) => { o.position.set(...a.p); if (typeof a.s === "number") o.scale.setScalar(a.s); else o.scale.set(...a.s); if (typeof a.r === "number" || !a.r) o.rotation.set(0, (a.r as number) ?? 0, 0); else o.rotation.set(...a.r); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (a.c) m.setColorAt(i, c.set(a.c)); }); m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; root.add(m); return m;
}
const paint = (g: T.BufferGeometry, c: string | ((x: number, y: number, z: number) => string)) => { const p = g.attributes.position, a = new Float32Array(p.count * 3), q = new T.Color(); for (let i = 0; i < p.count; i++) { q.set(typeof c === "string" ? c : c(p.getX(i), p.getY(i), p.getZ(i))); a.set([q.r, q.g, q.b], i * 3); } g.setAttribute("color", new T.BufferAttribute(a, 3)); return g; };
const rough = (g: T.BufferGeometry, k: number, s = 1) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = (v: number) => Math.round(v * 500); p.setXYZ(i, x + k * (hash(r(x), r(y), r(z) + s) - 0.5), y + k * (hash(r(y), r(z), r(x) + s) - 0.5), z + k * (hash(r(z), r(x), r(y) + s) - 0.5)); } g.computeVertexNormals(); return g; };
const merge = (gs: T.BufferGeometry[]) => mergeGeometries(gs.map((g) => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute("uv"); return q; }))!;

export function createAlam(root: T.Object3D) {
  const lit = (more: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, flatShading: true, ...more }), col = new T.Color(), c2 = new T.Color();
  // the two walls: a sheet that runs over the plateau, bends at the lip and drops in ledges to the river bed
  const {soil,cliff,water}=landscape();
  const LAYERS = ["#ba9578", "#b48b73", "#c4a484", "#a47e69", "#b99377", "#a78470", "#b99d84"], NZ = 230, Z0 = -58, Z1 = 60, prof: [number, number][] = [];
  for (let i = 0; i <= 26; i++) prof.push([70 * (1 - i / 27) ** 1.7 + 0.12, 0]); const top = prof.length; for (let j = 0; j <= 46; j++) prof.push([0, j / 46]);
  for (const side of [-1, 1]) {
    const uv:number[]=[],pos: number[] = [], color: number[] = [], idx: number[] = [], n = prof.length;
    for (let k = 0; k <= NZ; k++) { const z0 = mix(Z0, Z1, k / NZ), e = lip(z0, side); for (let i = 0; i < n; i++) { const [d, f] = prof[i]; let x = e + d, y = 0, z = z0;
      if (i < top) { y = groundY(x, z) * clamp(d / 1.2)*calm(z,1.24,2); const g = fbm(x * 0.35, z * 0.35, 21), near = clamp(1 - (Math.abs(z) - 0.9) / 1.0) * clamp((26 - x) / 5); col.set("#469957").lerp(c2.set("#296b4a"), clamp(0.5 + g * 1.4)).lerp(c2.set("#996349"), near * clamp(0.88 + g*.55)); const tracks = Math.exp(-(((Math.abs(z)-.51-.08*Math.sin(x*1.3))/.19)**2));
        col.multiplyScalar(1-.2*tracks*near);
        if (d < 0.5) col.lerp(c2.set("#b98a63"), 0.5 * (1 - d / 0.5)); }
      else { const drop = f * (0 - WATER + 1.4), ledge = Math.max(0,Math.floor(f * 6.5 + 0.8 * vn(z * 0.12, side, 31))), out = 0.55 * ledge * calm(z, 0, 6) * 0.45 + 0.32 * ledge, bulge = 0.9 * fbm(z * 0.32, drop * 0.55, 17 + side) + 0.35 * vn(z * 1.3, drop * 1.6, 41); x = e + 0.05 - out * 0.75 - bulge * clamp(f * 5); y = -drop + 0.1 * vn(z * 0.9, i, 51) * (f===0?calm(z,1.2,2.5):1); const l = Math.floor((drop + 0.7 * vn(z * 0.1, 3, 61)) * 1.25); col.set(LAYERS[((l % 7) + 7) % 7]).multiplyScalar(0.84 + 0.16 * hash(i, k, 71)); if (f < 0.05) col.lerp(c2.set("#5f9d43"), 0.55); col.multiplyScalar(1-.46*smooth((f-.73)/.16)); if (vn(z * 0.5, drop * 1.4, 81) > 0.27) col.lerp(c2.set("#5c8f45"), 0.65); }
      uv.push(z/16+side*.18, i<top ? 1+d/16 : 1-f); pos.push(side * x, y, z); color.push(col.r, col.g, col.b); } }
    for (let k = 0; k < NZ; k++) for (let i = 0; i < n - 1; i++) { const a = k * n + i, b = a + 1, c = a + n, d = c + 1; if (side < 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(color, 3)); g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    const flat:number[]=[],steep:number[]=[];
    for(let j=0; j<idx.length; j+=6) (idx[j]%n<top?flat:steep).push(...idx.slice(j,j+6));
    g.setIndex(flat.concat(steep));g.addGroup(0,flat.length,0);g.addGroup(flat.length,steep.length,1);
    g.computeVertexNormals();
    const m = new T.Mesh(g, [lit({side:T.DoubleSide,map:soil,flatShading:false,bumpMap:soil,bumpScale:.005}),lit({side:T.DoubleSide,map:cliff,bumpMap:cliff,bumpScale:.009})]); m.castShadow = m.receiveShadow = true; root.add(m);
  }
  const paving: {p:P3;s:P3;r:number;c:string}[]=[];
  const tones=["#744b41","#815448","#76473d","#89564a","#78473e"];
  for(const side of [-1,1]) for(let j=-9;j<=9;j++) for(let k=0;k<68;k++) {
    const x=11.585+k*.18+(j%2===0?.09:0), z=j*.094;
    if (k===0 && j%2===0) paving.push({p:[11.54*side,-.012,z],r:0,s:[.51,1,1],c:tones[Math.floor(hash(j,k,15)*5)]});
    paving.push({p:[x*side,-.012+.001*hash(j,k,39),z],r:.021*(hash(j,k,68)-.5),s:[1,1,1],c:tones[Math.floor(hash(j,k,12)*5)]});
  }
  scatter(new RoundedBoxGeometry(.177,.036,.092,1,.006),std("#ffffff",.86),paving,root,false);
  const edging:{p:P3;s:P3;r:number;c:string}[]=[];
  for(const side of [-1,1]){
    const pad=new T.Mesh(new T.BoxGeometry(12.48,.028,1.945),std("#56392f",1));
    pad.position.set(side*17.47,-.015,0);pad.userData.noLine=true;
    root.add(pad);
    for(let k=0;k<9;k++) edging.push({p:[11.36*side,-.015,(k-4)*.209],s:[.253,.044,.206],r:0,c:"#8a7160"});
    for(let k=0;k<53;k++) for(const z of [-1,1]) edging.push({p:[side*(11.57+k*.232),-.015,z*.936],s:[.229,.044,.079],r:0,c:"#735d52"});
  }
  scatter(new RoundedBoxGeometry(1,1,1,2,.085),std("#ffffff",.9),edging,root,false);
  // the head of the gorge: a wall of rock and the waterfall
  { const g = rough(new T.BoxGeometry(46, 13, 6, 46, 16, 3), 0.9, 4); paint(g, (_, y) => (y > 6.1 ? "#5f9d43" : LAYERS[((Math.floor(y * 1.2) % 7) + 7) % 7])); const m = new T.Mesh(g, lit()); m.material.color.set("#aa9788"); m.position.set(0, -4.4, -47); m.receiveShadow = true; root.add(m); }
  const streaks = canvasTex(256, 512, (g) => { g.fillStyle = "#d9f2f7"; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 260; i++) { const x = hash(i, 1, 1) * 256, y = hash(i, 2, 1) * 512, l = 60 + 200 * hash(i, 3, 1); g.fillStyle = i % 3 ? "rgba(255,255,255,.55)" : "rgba(96,176,198,.35)"; for (const o of [0, -512]) g.fillRect(x, y + o, 2 + 6 * hash(i, 4, 1), l); } }, [2, 1]);
  const fallG = new T.PlaneGeometry(9, 11.4, 30, 16); { const p = fallG.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.35 * Math.sin(p.getX(i) * 2.3) + 0.9 * (1 - ((p.getY(i) + 5.7) / 11.4)) + 0.2 * Math.sin(p.getX(i) * 5)); fallG.computeVertexNormals(); }
  const fall = new T.Mesh(fallG, new T.MeshStandardMaterial({ map: streaks, roughness: 0.5, emissive: "#9fd3e0", emissiveIntensity: 0.25 })); fall.position.set(0, -3.4, -43.6); root.add(fall);
  // the river: small waves, foam that drifts with it
  const ripple = canvasTex(512, 512, (g) => { g.fillStyle = "#8080ff"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { const x = hash(i, 1, 3) * 512, y = hash(i, 2, 3) * 512, w = 16 + 50 * hash(i, 3, 3); g.strokeStyle = i % 2 ? "rgba(150,170,255,.35)" : "rgba(105,90,255,.35)"; g.lineWidth = 2 + 3 * hash(i, 4, 3); for (const oy of [0, -512, 512]) { g.beginPath(); g.moveTo(x, y + oy); g.quadraticCurveTo(x + w / 2, y + oy + 9, x + w, y + oy); g.stroke(); } } }, [5, 22]); ripple.colorSpace = T.NoColorSpace;
  const river = new T.Mesh(new T.PlaneGeometry(26, 110), std("#ffffff", 0.24, { map:water, normalMap: ripple, normalScale: new T.Vector2(0.48, 0.48), clearcoat: 0.22, envMapIntensity: 0.78 })); river.rotation.x = -Math.PI / 2; river.position.set(0, WATER, 5); river.receiveShadow = true; root.add(river);
  const foamT = canvasTex(512, 1024, (g) => { g.clearRect(0, 0, 512, 1024); for (let i = 0; i < 620; i++) { const edge = i % 3 > 0, side = i % 2, u = hash(i, 1, 6), x = edge ? (side ? 512 - 85 * u * u - 6 : 85 * u * u + 6) : 512 * u, y = hash(i, 2, 6) * 1024, w = 10 + 40 * hash(i, 3, 6); g.strokeStyle = `rgba(255,255,255,${edge ? 0.55 : 0.16})`; g.lineWidth = 1.5 + 4 * hash(i, 4, 6); g.lineCap = "round"; for (const oy of [0, -1024, 1024]) { const b = 14 * (hash(i, 5, 6) - 0.5); g.beginPath(); g.moveTo(x, y + oy); g.bezierCurveTo(x + b, y + oy + w * 0.3, x - b, y + oy + w * 0.7, x + b * 0.5, y + oy + w); g.stroke(); } } }, [1, 5]);
  const foam = new T.Mesh(new T.PlaneGeometry(17, 104), new T.MeshBasicMaterial({ map: foamT, transparent: true, opacity: 0.75, depthWrite: false })); foam.rotation.x = -Math.PI / 2; foam.position.set(0, WATER + 0.02, 8); root.add(foam);

  // what grows and lies there
  const rock = paint(rough(new T.IcosahedronGeometry(1, 1), 0.45), "#ffffff"), rocks: { p: P3; s: P3; r: P3; c: string }[] = [], GREY = ["#a08872", "#8d7360", "#b59a7f", "#7f6a5b"];
  for (let i = 0; i < 260; i++) { const s = i % 2 ? 1 : -1, z = mix(-40, 56, hash(i, 1, 9)), k = 0.2 + 0.95 * hash(i, 2, 9) ** 2; rocks.push({ p: [s * (lip(z, s) - 1.9 - 1.9 * hash(i, 3, 9)), WATER - 0.05, z], s: [k * 1.2, k * 0.75, k], r: [i, i * 2, i * 3], c: GREY[i % 4] }); }
  for (let i = 0; i < 170; i++) { const s = i % 2 ? 1 : -1, z = mix(-30, 40, hash(i, 4, 9)), d = 0.7 + 14 * hash(i, 5, 9), k = 0.05 + 0.32 * hash(i, 6, 9) ** 2; if (Math.abs(z) < 2.4 && k > 0.09) continue; const x = lip(z, s) + d; rocks.push({ p: [s * x, groundY(x, z), z], s: [k * 1.2, k * 0.8, k], r: [i, i * 2, i * 3], c: GREY[i % 4] }); }
  scatter(rock, lit(), rocks, root);
  const wakes=canvasTex(256,256,g=>{
    g.lineCap="round";
    for(let i=0;i<35;i++){
      const r=54+hash(i,1,44)*30;
      g.beginPath();g.ellipse(128,118,r,r*1.12,0,Math.PI*(.7+hash(i,2,44)*.85),Math.PI*(1.64+hash(i,3,44)*.5));
      g.strokeStyle="rgba(232,255,245,.23)";g.lineWidth=1+hash(i,3,22)*5;g.stroke();
    }
  });
  const eddies=scatter(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,map:wakes,depthWrite:false,opacity:.62}),
    rocks.filter(({p,s})=>p[1]<WATER && s[2]>.36).map(({p,s})=>({p:[p[0],WATER+.024,p[2]],s:[s[0]*3.85,1,s[2]*3.9]})),root,false);

  const pine = merge([paint(new T.CylinderGeometry(0.07, 0.11, 0.7, 7).translate(0, 0.35, 0), "#6b4528"), ...[0, 1, 2, 3].map((i) => paint(rough(new T.ConeGeometry(0.62 - i * 0.13, 0.85, 11, 2).translate(0, 0.85 + i * 0.42, 0), 0.07, i), (_, y) => (y > 0.75 + i * 0.42 ? "#45845b" : "#306b4f")))]);
  const crown = merge([paint(new T.CylinderGeometry(0.06, 0.12, 1, 8).translate(0, 0.5, 0), "#7a5232"), ...[[0, 1.45, 0, 0.62], [0.42, 1.2, 0.1, 0.42], [-0.36, 1.25, 0.2, 0.44], [0.05, 1.2, -0.4, 0.42], [0.1, 1.85, 0.05, 0.38]].map(([x, y, z, r], i) => paint(rough(new T.IcosahedronGeometry(r, 2).translate(x, y, z), 0.1, i), (_, yy) => (yy > y ? "#5b9f48" : "#307447")))]);
  const trees = (n: number, seed: number) => Array.from({ length: n }, (_, i) => { const s = hash(i, 1, seed) > 0.5 ? 1 : -1, z = mix(-54, 38, hash(i, 2, seed)), d = 1.2 + 34 * hash(i, 3, seed) ** 1.3, x = lip(z, s) + d; return { p: [s * x, groundY(x, z) - 0.05, z] as P3, s: 0.9 + 0.9 * hash(i, 4, seed), r: i, c: ["#ffffff", "#e9f5d8", "#d5ecd0"][i % 3] }; }).filter(({ p: [x, , z] }) => !(x>16 && x<26 && Math.abs(z)<9) && Math.abs(z) > 4.6 && !(z > 0 && z < 24 && x < 0 && x > -30) && !(z > 0 && z < 12 && x < 24));
  scatter(pine, lit(), trees(230, 13), root); scatter(crown, lit(), trees(150, 14), root);
  const blade = merge([0, 1, 2, 3, 4].map((i) => { const g = new T.ConeGeometry(0.014, 0.17 + 0.05 * (i % 3), 4, 3); g.translate(0, 0.09, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setX(k, p.getX(k) + 2.2 * p.getY(k) ** 2); g.rotateY(i * 1.26); return paint(g, (_, y) => (y > 0.1 ? "#98bd62" : "#296b4a")); })), tuft: { p: P3; s: number; r: number }[] = [], bloom: { p: P3; s: number; c: string }[] = [];
  for (let i = 0; i < 5200; i++) { const s = i % 2 ? 1 : -1, z = mix(-10, 10, hash(i, 1, 15)), d = 0.06 + 11 * hash(i, 2, 15) ** 1.4, x = lip(z, s) + d; if (Math.abs(z) < 1.5 + 0.6 * hash(i, 5, 15) || (s < 0 && z > 3.4 && z < 7 && x > 14.3 && x < 16.4)) continue; const y = groundY(x, z) * clamp(d / 1.2); tuft.push({ p: [s * x, y, z], s: 0.5 + 0.9 * hash(i, 3, 15), r: i }); if (i % 13 === 0) bloom.push({ p: [s * x + 0.05, y + 0.16, z], s: 0.022, c: ["#ffffff", "#ffd84a", "#f58bb0"][(i / 13) % 3 | 0] }); }
  scatter(blade, lit({ flatShading: false }), tuft, root, false); scatter(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: 0.7 }), bloom, root, false);
  // hills far away and round clouds
  const hill = paint(rough(new T.ConeGeometry(1, 1, 24, 6), 0.09), (_, y) => (y > 0.2 ? "#648ac4" : "#487a8e")); scatter(hill, lit(), Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * TAU, r = 72 + 14 * hash(i, 1, 17), h = 9 + 10 * hash(i, 2, 17); return { p: [r * Math.cos(a), h / 2 - 6, r * Math.sin(a)] as P3, s: [16 + 9 * hash(i, 3, 17), h, 16] as P3, r: i }; }), root, false);
  const puff = new T.IcosahedronGeometry(1, 3), cloudM = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: "#dfeefa", emissiveIntensity: 0.55, fog: false }), clouds = Array.from({ length: 9 }, (_, i) => { const g = new T.Group(), a = (i / 9) * TAU + 0.3; g.position.set(64 * Math.cos(a), 20 + 16 * hash(i, 1, 18), 64 * Math.sin(a)); root.add(g); scatter(puff, cloudM, Array.from({ length: 7 }, (_, k) => ({ p: [(k - 3) * 2.4, 1.1 * Math.sin(k * 1.7 + i), 2 * hash(k, i, 19)] as P3, s: [3.6 - 0.43 * Math.abs(k - 3), 2.3 - 0.48 * Math.abs(k - 3), 2.7] as P3 })), g, false); g.lookAt(0, g.position.y, 0); return g; });
  // mist: soft sheets low in the gorge and at the foot of the fall
  const soft = canvasTex(128, 128, (g) => { const d = g.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(0.45, "rgba(255,255,255,.42)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }), sprite = (o = 1, color = "#ffffff") => { const m = new T.SpriteMaterial({ map: soft, color, opacity: o, transparent: true, depthWrite: false, fog: false }), q = new T.Sprite(m); root.add(q); return q; };
  const mist = Array.from({ length: 34 }, (_, i) => { const q = sprite(0); q.position.set(mix(-8, 8, hash(i, 1, 23)), i < 12 ? mix(-9, -5, hash(i, 2, 23)) : mix(-8.4, -4.6, hash(i, 2, 23)), i < 12 ? mix(-42, -36, hash(i, 3, 23)) : mix(-34, 12, hash(i, 3, 23))); const k = 5 + 5 * hash(i, 4, 23); q.scale.set(k * 1.6, k * 0.62, 1); return q; });

  const loop = (t: number, n: number) => ((t / TOTAL) * n) % 1;             // everything that runs comes round once the video does
  return { sprite, soft: [eddies,river, foam, fall, ...mist, ...clouds] as T.Object3D[], river,
    update(t: number, haze: number) { water.offset.y=loop(t,5); ripple.offset.y = loop(t, 34); foamT.offset.y = loop(t, 13); streaks.offset.y = loop(t, 75); mist.forEach((q, i) => { q.material.opacity = (i < 12 ? 0.5 : 0.145 * haze) * (0.75 + 0.25 * Math.sin(TAU * loop(t, 6 + (i % 5)) + i)); q.position.x += 0; }); clouds.forEach((g, i) => { g.position.y = 20 + 16 * hash(i, 1, 18) + 0.4 * Math.sin(TAU * loop(t, 4) + i); }); } };
}
void V;
