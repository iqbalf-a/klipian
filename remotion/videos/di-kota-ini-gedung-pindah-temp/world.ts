/* The places of the video in Soft 3D (DESIGN-blocky.md 14 "Buildings", "Daylight and ground"): simple city blocks from createCity, ground and daylight from createOutdoor,
   and what this video needs beside them: a night and a dawn sky, legs for the buildings, the water tower, the lamp post, the cliff, the pond, the graveyard, the classroom
   and the bedroom in the walking hotel. Everything is made here in code (B105). */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createCity } from "../../src/blocky/city.ts";
import { createOutdoor, studUv } from "../../src/blocky/outdoor.tsx";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { AT, bldAt, BLDS, BULB, clock, EDGE, LAMP, lamp, mood, place, ROAD, shotAt, T, type B, type Mood, type Place, type V3 } from "./cast.ts";

const UP = new THREE.Vector3(0, 1, 0), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
/** objects drawn over the lens effects' depth (light cones, glows, mist): hidden while the lens measures depth */
export const soft: THREE.Object3D[] = [];
export const glowMat = (color: string, power = 1) => new THREE.SpriteMaterial({ color, map: canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.18, "rgba(255,255,255,.5)"); r.addColorStop(0.5, "rgba(255,255,255,.12)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.clearRect(0, 0, 128, 128); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: power, fog: false });
const between = (m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => { m.position.copy(a).add(b).multiplyScalar(0.5); v2.copy(b).sub(a); m.scale.set(1, v2.length(), 1); m.quaternion.setFromUnitVectors(UP, v2.normalize()); };

/** a night or dawn sky, its lights and the room light it gives */
function skyRig(gl: THREE.WebGLRenderer, o: { top: string; mid: string; low: string; stars: number; sun: string; power: number; dir: V3; hemi: [string, string, number] }) {
  const rig = new THREE.Group(), dir = new THREE.Vector3(...o.dir).normalize();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(70, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(o.top) }, mid: { value: new THREE.Color(o.mid) }, low: { value: new THREE.Color(o.low) }, stars: { value: o.stars }, moon: { value: new THREE.Vector3(0.42, 0.4, -0.82).normalize() }, t: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec3 d; uniform vec3 top,mid,low,moon; uniform float stars,t;
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(low,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.15,.8,y));
        vec2 s=vec2(atan(v.x,v.z)*44.,v.y*60.),g=fract(s)-.5; float r=h(floor(s)); c+=stars*step(.93,r)*smoothstep(.16,.0,length(g-(vec2(h(floor(s)+3.),h(floor(s)+7.))-.5)*.6))*smoothstep(.06,.3,y)*(.7+.3*sin(t*2.+r*90.));
        float m=distance(v,moon); c+=stars*(vec3(1.,.95,.82)*smoothstep(.075,.068,m)*(.82+.18*n(v.xy*34.))+vec3(.34,.42,.7)*.42*exp(-m*7.));
        vec2 p=v.xz/(y+.2)*1.3+t*.006; float cl=smoothstep(.52,.86,.6*n(p)+.4*n(p*2.3)); c=mix(c,mix(low,vec3(1.),.12+.2*(1.-stars)),cl*.4*smoothstep(.03,.25,y)); gl_FragColor=vec4(c,1.); }` }));
  dome.frustumCulled = false; dome.renderOrder = -10; rig.add(dome);
  const pm = new THREE.PMREMGenerator(gl), probe = new THREE.Scene(); probe.add(dome.clone()); const env = pm.fromScene(probe, 0.02, 0.1, 100); pm.dispose();
  const target = new THREE.Object3D(); rig.add(target);
  const sun = new THREE.DirectionalLight(o.sun, o.power); sun.target = target; sun.castShadow = true; sun.shadow.mapSize.setScalar(4096); sun.shadow.normalBias = 0.05; sun.shadow.bias = -0.0003; rig.add(sun, new THREE.HemisphereLight(...o.hemi));
  return { rig, env: env.texture, dome, sun, target, dir };
}

/** the signboard on a building's front */
const signOf = (text: string, bg: string, fg: string, w: number) => {
  const map = canvasTex(1024, 256, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 1024, 256); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(16, 16, 992, 224); g.fillStyle = fg; g.font = "900 168px Outfit, Arial Black, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 512, 138, 940); });
  const face = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: 0.25, roughness: 0.6 }), side = new THREE.MeshStandardMaterial({ color: bg, roughness: 0.7 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, w / 4, 0.3), [side, side, side, side, face, side]); m.castShadow = true; return { m, face };
};
type Leg = { col: THREE.Mesh; foot: THREE.Mesh; hip: V3; phase: number };
type Walker = { g: THREE.Group; body: THREE.Group; legs: Leg[]; tower: boolean; tank?: THREE.Group; braces?: [THREE.Mesh, number, number][]; h: number; dia: number };
const HIGH = 3.4;                                                                               // how far a building stands up on its legs

export function buildWorld(gl: THREE.WebGLRenderer) {
  const root = new THREE.Group(), day = createOutdoor(gl, [0, 0, 0]), city = createCity(), places = {} as Record<Place, THREE.Group>;
  day.rig.children[0].renderOrder = -10;                                                        // the sky first, so a far block is never painted over
  for (const k of Object.keys(AT) as Place[]) { const g = new THREE.Group(); g.position.set(...AT[k]); g.visible = false; root.add(g); places[k] = g; }
  const night = skyRig(gl, { top: "#050b22", mid: "#122251", low: "#2c4272", stars: 1, sun: "#a9c2ff", power: 1.7, dir: [-13, 20, 16], hemi: ["#7c98e6", "#2c2a38", 1.05] });
  const dawn = skyRig(gl, { top: "#3d6fae", mid: "#e8a78e", low: "#ffd9a8", stars: 0, sun: "#ffc08a", power: 2.6, dir: [-17, 9, 15], hemi: ["#ffdcc8", "#7a6a66", 0.95] });
  root.add(day.rig, night.rig, dawn.rig);
  const S = day.surface, mesh = (geo: THREE.BufferGeometry, m: THREE.Material, p: V3, g: THREE.Object3D, r: V3 = [0, 0, 0]) => { const x = new THREE.Mesh(geo, m); x.position.set(...p); x.rotation.set(...r); x.castShadow = x.receiveShadow = true; g.add(x); return x; };
  const slab = (g: THREE.Object3D, size: V3, p: V3, m: THREE.Material, scale = 6) => { const x = mesh(studUv(new THREE.BoxGeometry(...size), scale), m, p, g); x.castShadow = size[1] > 0.3; return x; };
  const rb = (w: number, h: number, d: number, r = 0.08) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, Math.min(w, h, d) * 0.45));
  const asphalt = S("concrete", "#62656b"), paving = S("concrete", "#b7ab98"), kerb = S("concrete", "#d3ccbe"), earth = S("concrete", "#8d7457"), conc = S("concrete", "#a8a59c"), white = new THREE.MeshStandardMaterial({ color: "#e9e5d8", roughness: 0.85 });
  const iron = new THREE.MeshStandardMaterial({ color: "#2f3a40", roughness: 0.5, metalness: 0.5 }), timber = S("wood", "#a9764a");

  // ---------- buildings: one prototype each, a slab under it and two legs ----------
  const litWindows = (b: THREE.Object3D, bays: number, floors: number, seed: number) => b.traverse((x) => {                 // some rooms have a light on at night
    if (!(x instanceof THREE.Mesh) || !(x.material instanceof THREE.MeshStandardMaterial) || x.material.color.getHexString() !== "24272a") return;
    const m = x.material.clone(); m.emissive.set("#ffffff"); m.emissiveMap = canvasTex(bays * 16, floors * 16, (g) => { for (let i = 0; i < bays; i++) for (let j = 0; j < floors; j++) { const h = hash(i, j, seed); g.fillStyle = h > 0.62 ? (h > 0.85 ? "#ffd48a" : "#e79a4c") : "#07090f"; g.fillRect(i * 16, j * 16, 16, 16); } }); m.emissiveMap.magFilter = THREE.NearestFilter; m.emissiveIntensity = 0; x.material = m; lit.push(m);
  });
  const lit: THREE.MeshStandardMaterial[] = [], signs: THREE.MeshStandardMaterial[] = [];
  const legsFor = (g: THREE.Group, hips: V3[], r: number, foot: V3, m: THREE.Material) => hips.map((hip, i): Leg => {
    const col = mesh(new THREE.CylinderGeometry(r, r * 1.08, 1, 18), m, [0, 0, 0], g), f = mesh(studUv(rb(...foot, 0.3), 4), conc, [0, 0, 0], g); return { col, foot: f, hip, phase: i % 2 ? 0.5 : 0 }; });
  const proto = (o: (typeof BLDS)[number]) => {
    const g = city.building([0, 0, 0], 0, o.seed, { w: o.w, d: o.d, floors: o.floors, ...(o.shop === undefined ? {} : { shop: o.shop }) });
    if (o.tint) g.traverse((x) => { if (x instanceof THREE.Mesh && x.material instanceof THREE.MeshStandardMaterial && x.material.map && x.material.bumpMap === x.material.map) { x.material = x.material.clone(); x.material.color.set(o.tint!); } });
    if (o.floors > 1) litWindows(g, Math.max(2, Math.round(o.w / 3.4)), o.floors, o.seed);
    slab(g, [o.w + 0.5, 0.9, o.d + 0.5], [0, -0.43, 0], conc);
    if (o.sign) { const w = Math.min(o.w - 1, 8.4), s = signOf(o.sign[0], o.sign[1], o.sign[2], w); signs.push(s.face); const tall = o.floors > 2; s.m.position.set(0, tall ? o.floors * 6 + 1.1 + w / 8 : o.id === "sekolah" ? 11.1 : o.floors > 1 ? 6.05 : 6.0, tall ? o.d / 2 - 0.4 : o.d / 2 + 0.24); if (o.floors === 2) s.m.scale.setScalar(0.62); g.add(s.m); }
    return g;
  };
  const walkers = new Map<string, Walker>(), protos = new Map<string, THREE.Group>();
  for (const o of BLDS) {
    const g = new THREE.Group(), body = proto(o); protos.set(o.id, body); g.add(body); body.name = o.id;
    walkers.set(o.id, { g, body, legs: legsFor(g, [[-o.w * 0.25, -0.6, 0], [o.w * 0.25, -0.6, 0]], 0.85, [2.5, 0.8, 3.6], conc), tower: false, h: o.floors * 6, dia: o.d }); root.add(g);
  }
  // the bank: a blue double door and two light columns; the barbers: a turning striped pole
  { const b = protos.get("bank")!; for (const x of [-4.6, 4.6]) mesh(new THREE.CylinderGeometry(0.34, 0.4, 11, 20), white, [x, 5.5, 4.5], b); slab(b, [10.6, 0.5, 1.4], [0, 11.3, 4.4], kerb); }
  const poles: THREE.Mesh[] = [], poleMap = canvasTex(128, 128, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 128, 128); ["#c8322d", "#2559a0"].forEach((c, i) => { g.fillStyle = c; for (let k = -2; k < 4; k++) { g.beginPath(); const y = k * 64 + i * 32; g.moveTo(0, y); g.lineTo(128, y + 64); g.lineTo(128, y + 80); g.lineTo(0, y + 16); g.fill(); } }); }, [1, 1]);
  for (const [id, x] of [["cukurA", 3.0], ["cukurB", -3.0]] as const) { const b = protos.get(id)!, m = mesh(new THREE.CylinderGeometry(0.28, 0.28, 2, 20), new THREE.MeshStandardMaterial({ map: poleMap, roughness: 0.35 }), [x, 3.2, 4.1], b); poles.push(m); for (const y of [2.1, 4.3]) mesh(new THREE.SphereGeometry(0.36, 16, 10), iron, [x, y, 4.1], b); }
  // the water tower: a banded tank under a cone roof on its own four legs
  {
    const g = new THREE.Group(), tank = new THREE.Group(), body = new THREE.Group(), steel = S("plaster", "#c9d3d6", { roughness: 0.5, metalness: 0.25 }), red = S("plaster", "#b5382c", { roughness: 0.6 }), y0 = 13; body.add(tank); g.add(body);
    mesh(new THREE.CylinderGeometry(4.1, 4.1, 6, 48), steel, [0, y0 + 3.2, 0], tank); mesh(new THREE.SphereGeometry(4.1, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), steel, [0, y0 + 0.25, 0], tank).scale.y = 0.42;
    mesh(new THREE.ConeGeometry(4.7, 2.8, 48), red, [0, y0 + 7.6, 0], tank); mesh(new THREE.SphereGeometry(0.4, 16, 12), red, [0, y0 + 9.2, 0], tank); for (const y of [0.6, 5.7]) mesh(new THREE.TorusGeometry(4.14, 0.13, 10, 56), red, [0, y0 + y, 0], tank, [Math.PI / 2, 0, 0]);
    const drop = canvasTex(512, 256, (c) => { c.clearRect(0, 0, 512, 256); c.fillStyle = "#1f6fae"; c.beginPath(); c.moveTo(150, 30); c.bezierCurveTo(230, 130, 220, 215, 150, 215); c.bezierCurveTo(80, 215, 70, 130, 150, 30); c.fill(); c.font = "900 150px Outfit, Arial Black"; c.textBaseline = "middle"; c.fillText("AIR", 240, 140); });
    const mark = new THREE.Mesh(new THREE.CylinderGeometry(4.13, 4.13, 3.6, 32, 1, true, -0.8, 1.6), new THREE.MeshStandardMaterial({ map: drop, transparent: true, roughness: 0.6 })); mark.position.y = y0 + 3.2; tank.add(mark);
    for (const x of [-0.45, 0.45]) mesh(new THREE.CylinderGeometry(0.07, 0.07, 7, 6), iron, [x, y0 + 3.2, -4.35], tank); for (let k = 0; k < 10; k++) mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), iron, [0, y0 + 0.2 + k * 0.7, -4.35], tank);
    slab(body, [7, 0.5, 7], [0, y0 - 1.1, 0], conc);
    const hips: V3[] = [[-2.6, y0 - 1.2, 2.6], [2.6, y0 - 1.2, 2.6], [2.6, y0 - 1.2, -2.6], [-2.6, y0 - 1.2, -2.6]], legs = legsFor(g, hips, 0.36, [1.6, 0.6, 2.1], steel);
    const braces = [[0, 1], [1, 2], [2, 3], [3, 0]].map(([a, b]): [THREE.Mesh, number, number] => [mesh(new THREE.CylinderGeometry(0.15, 0.15, 1, 8), red, [0, 0, 0], g), a, b]);
    walkers.set("menara", { g, body, legs, tower: true, tank, braces, h: 23, dia: 8 }); root.add(g);
  }
  /** pose one building: the feet are planted by the distance walked */
  const A = new THREE.Vector3(), F = new THREE.Vector3(), foots: THREE.Vector3[] = [0, 1, 2, 3].map(() => new THREE.Vector3());
  const pose = (w: Walker, b: B, at: V3) => {
    const step = w.tower ? 4.2 + 2.6 * b.run : 3.8 + 3.2 * b.run, ph = b.dist / (step * 2), bob = Math.abs(Math.sin(ph * Math.PI * 2)), rise = w.tower ? 0 : HIGH * b.up;
    w.g.position.set(at[0] + b.x, at[1], at[2] + b.z); w.g.rotation.y = b.ry;
    w.body.position.y = rise + (0.28 + 0.9 * b.run) * bob * b.up; w.body.rotation.set(b.pitch, 0, b.roll + 0.035 * Math.sin(ph * Math.PI * 2) * b.up); if (w.tank) w.tank.rotation.y = b.twist;
    w.g.updateMatrixWorld(true);
    w.legs.forEach((l, i) => {
      const u = (((ph + l.phase) % 1) + 1) % 1, stance = u < 0.5, fz = stance ? step * (0.5 - 2 * u) : step * (2 * u - 1.5), lift = stance ? 0 : Math.sin((u - 0.5) * Math.PI * 2) * (1.1 + 1.6 * b.run);
      const show = w.tower || b.up > 0.03 || b.dangle > 0; l.col.visible = l.foot.visible = show; if (!show) return;
      A.set(l.hip[0], l.hip[1] + (w.tower ? 0 : 0.6), l.hip[2]); if (!w.tower) A.y = -0.5; A.applyEuler(w.body.rotation).add(w.body.position);
      const hw = w.tower ? 1.32 : 1.04; F.set(l.hip[0] * hw, 0.4 + lift * b.up, l.hip[2] * hw + fz * b.up); if (w.tower && !b.dist) F.z = l.hip[2] * hw;
      if (b.hang && w.tower && i === 1) F.lerp(v1.set(l.hip[0] * 1.3, 1.4 + 0.5 * Math.sin(b.hang * 9 + b.pitch * 60), l.hip[2] + 4.4), b.hang);
      if (b.dangle) { const s = Math.sin(clock(now) * 3.1 + i * 2.6); A.set(l.hip[0], 0.2, w.dia / 2 - 0.4); F.set(l.hip[0], -0.35 + 0.85 * s, w.dia / 2 + 3.5 + 0.3 * s); }
      foots[i].copy(F); between(l.col, A, F); l.foot.position.set(F.x, F.y, F.z + 0.35); l.foot.rotation.x = b.dangle ? -0.5 : stance ? 0 : 0.25 * Math.sin((u - 0.5) * Math.PI * 2);
    });
    w.braces?.forEach(([m, i, j]) => { const p = (k: number) => { const h = w.legs[k].hip; return A.set(h[0], h[1], h[2]).applyEuler(w.body.rotation).add(w.body.position).lerp(foots[k], 0.52).clone(); }; between(m, p(i), p(j)); });
  };
  let now = 0;

  // ---------- streets round a place ----------
  const far = (g: THREE.Object3D, list: [string, number, number, number][]) => list.forEach(([id, x, z, ry]) => { const c = protos.get(id)!.clone(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); });
  const leafy = [city.tree([0, 0, 0], 1.25, 2), city.tree([0, 0, 0], 1.05, 5)], trees = (g: THREE.Object3D, list: [number, number][]) => list.forEach(([x, z], i) => { const c = leafy[i % 2].clone(); c.position.set(x, 0, z); c.rotation.y = i * 1.7; g.add(c); });
  const NEAR = ["b1", "b2", "b3", "b4"];

  // ---------- kota: the hero's corner of the city ----------
  const kota = places.kota;
  slab(kota, [270, 1, 270], [EDGE - 135, -0.55, 0], S("concrete", "#a39a88"), 9); slab(kota, [250, 0.1, 14], [EDGE - 125, 0, ROAD], asphalt, 7);
  for (const z of [12.6, 27.4]) slab(kota, [250, 0.26, 0.5], [EDGE - 125, 0.1, z], kerb); slab(kota, [250, 0.16, 4.4], [EDGE - 125, 0.02, 30], paving, 5);
  for (let x = -96; x < 96; x += 6) slab(kota, [2.8, 0.03, 0.26], [x, 0.065, ROAD], white);
  for (let k = 0; k < 6; k++) slab(kota, [1, 0.03, 12.4], [-9 - k * 1.9, 0.066, ROAD], white);
  slab(kota, [22, 0.08, 8.5], [1.5, 0.0, 8.3], S("tiles", "#c9bfae"), 5);
  const lot = slab(kota, [10.8, 0.1, 9], [0, -0.01, 0.2], earth, 4); lot.castShadow = false; for (const [w, d, x, z] of [[10.8, 0.4, 0, 4.7], [10.8, 0.4, 0, -4.3], [0.4, 9, 5.3, 0.2], [0.4, 9, -5.3, 0.2]]) slab(kota, [w, 0.3, d], [x, 0.1, z], conc, 4);
  trees(kota, [[-10.5, 9.5], [-24, 10.2], [-38, 10.4], [55, 31.5], [70, 10.4]]);
  { const ring: [string, number, number, number][] = []; for (let i = 0; i < 46; i++) { const row = i % 2, a = ((i + 0.4 * hash(i, 1, 2)) / 46) * Math.PI * 2, r = 86 + row * 22 + 8 * hash(i, 2, 2), x = Math.sin(a) * r - 6, z = Math.cos(a) * r; if (x > 52 && Math.abs(z) < 96) continue; if (Math.abs(z - ROAD) < 13) continue; ring.push([NEAR[(i * 7) % 4], x, z, a + Math.PI]); } far(kota, ring); }
  // the porch, its step, the house number, the lamp post and its switch
  const porch = new THREE.Group(); protos.get("home")!.add(porch);
  slab(porch, [5.6, 0.5, 3], [-0.4, 0.25, 5.5], S("tiles", "#c98a63"), 3); for (const x of [-3, 2.2]) mesh(rb(0.26, 4.6, 0.26), timber, [x, 2.55, 6.7], porch); slab(porch, [6.2, 0.24, 3.4], [-0.4, 4.9, 5.5], S("wood", "#9a5a3a"), 5);
  { const n = mesh(new THREE.BoxGeometry(0.9, 0.9, 0.06), new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g) => { g.fillStyle = "#1f4f7a"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#fff"; g.font = "900 96px Outfit, Arial Black"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("1", 64, 70); }), roughness: 0.5 }), [-1.9, 3.4, 4.06], porch); n.castShadow = false; }
  const post = new THREE.Group(); post.position.set(...LAMP); kota.add(post);
  mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.4, 20), conc, [0, 0.2, 0], post); mesh(new THREE.CylinderGeometry(0.1, 0.12, 4.6, 16), iron, [0, 2.4, 0], post);
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 4.6, 0], [-0.1, 4.95, 0], [-0.5, 5.05, 0], [-0.9, 4.75, 0], [-0.9, 4.4, 0]].map((p) => new THREE.Vector3(...(p as V3)))), 24, 0.07, 8), iron, [0, 0, 0], post);
  const shade = mesh(new THREE.ConeGeometry(0.62, 0.42, 32, 1, true), new THREE.MeshStandardMaterial({ color: "#2f7d64", roughness: 0.45, side: THREE.DoubleSide }), [-0.9, 4.3, 0], post); shade.castShadow = false; mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.2, 12), iron, [-0.9, 4.13, 0], post);
  const glass = new THREE.MeshStandardMaterial({ color: "#fff3d2", emissive: "#ffc865", emissiveIntensity: 3, transparent: true, opacity: 0.92, roughness: 0.08 }), bulb = mesh(new THREE.SphereGeometry(0.25, 24, 18), glass, [-0.9, 3.84, 0], post); bulb.castShadow = false;
  const wireMat = new THREE.MeshStandardMaterial({ color: "#241a14", roughness: 0.6 }), wires = new THREE.Group(); wires.position.set(-0.9, 3.84, 0); post.add(wires);
  for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), wireMat, [s * 0.08, 0.08, 0], wires, [0, 0, s * 0.2]); mesh(new THREE.TorusGeometry(0.045, 0.011, 6, 12, 4), wireMat, [s * 0.1, -0.05, 0], wires, [0, 0, s]); }
  const box = mesh(rb(0.42, 0.62, 0.2, 0.05), new THREE.MeshStandardMaterial({ color: "#d9d4c6", roughness: 0.5 }), [0, 2.35, 0.16], post), rocker = mesh(rb(0.2, 0.3, 0.1, 0.03), new THREE.MeshStandardMaterial({ color: "#b9342e", roughness: 0.4 }), [0, 0, 0.13], box); void box;
  const halo = new THREE.Sprite(glowMat("#ffb858", 0.9)); halo.position.set(-0.9, 3.8, 0.1); halo.scale.setScalar(6); post.add(halo); soft.push(halo);
  const smoke = [0, 1, 2, 3, 4].map(() => { const s = new THREE.Sprite(glowMat("#8d97a8", 0.3)); s.material.blending = THREE.NormalBlending; post.add(s); soft.push(s); return s; });
  const lampLight = new THREE.PointLight("#ffb765", 0, 38, 0.85); lampLight.position.set(...BULB); lampLight.position.y -= 0.35; lampLight.position.z += 0.3; root.add(lampLight);
  const farGlow = new THREE.Sprite(glowMat("#ffb347", 1)); farGlow.position.set(BULB[0], 5, BULB[2]); kota.add(farGlow); soft.push(farGlow);
  // the note the house left
  const note = mesh(new THREE.BoxGeometry(1.15, 1.45, 0.02), new THREE.MeshStandardMaterial({ map: canvasTex(512, 640, (g) => { g.fillStyle = "#fbf4dd"; g.fillRect(0, 0, 512, 640); g.strokeStyle = "#c9d6e6"; g.lineWidth = 3; for (let y = 110; y < 640; y += 66) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
    g.fillStyle = "#1d2b45"; g.font = "900 104px 'Comic Sans MS', Outfit, sans-serif"; g.textAlign = "center"; g.save(); g.translate(256, 165); g.rotate(-0.06); g.fillText("Gantian.", 0, 0, 440); g.restore();
    g.strokeStyle = "#b9342e"; g.lineWidth = 11; g.lineJoin = g.lineCap = "round"; g.strokeRect(160, 270, 200, 130); g.strokeRect(182, 300, 40, 38); g.strokeRect(300, 300, 40, 38); g.strokeRect(242, 318, 38, 82); g.beginPath(); g.moveTo(144, 268); g.lineTo(376, 268); g.moveTo(205, 402); g.lineTo(186, 452); g.lineTo(216, 454); g.moveTo(315, 402); g.lineTo(338, 446); g.lineTo(366, 438); g.stroke(); }), roughness: 0.9 }), [LAMP[0], 2.65, LAMP[2] + 0.5], kota, [0, 0, 0.05]);
  // the bed on the empty lot
  const bed = new THREE.Group(); bed.position.set(0, 0, 0.4); kota.add(bed);
  const bedding = (g: THREE.Object3D, w: number, len: number, cover: string) => {
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mesh(rb(0.26, 0.8, 0.26), timber, [x * (w / 2 - 0.15), 0.4, z * (len / 2 - 0.15)], g);
    slab(g, [w, 0.3, len], [0, 0.62, 0], timber, 5); mesh(rb(w - 0.2, 0.42, len - 0.2, 0.16), S("fabric", "#f1ece0"), [0, 0.95, 0], g); mesh(rb(w, 1.9, 0.22, 0.1), timber, [0, 1.1, -len / 2], g); mesh(rb(w, 0.9, 0.2, 0.1), timber, [0, 0.7, len / 2], g);
    mesh(rb(w * 0.62, 0.3, 0.85, 0.15), S("fabric", "#ffffff"), [0, 1.24, -len / 2 + 0.75], g);
    return S("fabric", cover);
  };
  const quilt = bedding(bed, 2.6, 4.9, "#d8653f"), cover = mesh(rb(2.75, 0.34, 2.5, 0.16), quilt, [0, 1.36, 1.0], bed);
  // the cliff: a rock face, a fence broken where the street runs out, a warning sign, the mist below
  {
    const geo = new THREE.PlaneGeometry(270, 90, 120, 44), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), top = Math.min(1, (45 - y) / 7), n = 5 * hash(Math.round(x / 6), Math.round(y / 9), 3) + 2.4 * hash(Math.round(x / 2.4), Math.round(y / 3.2), 8); p.setZ(i, n * top + (45 - y) * 0.12); } const flat = geo.toNonIndexed(); flat.computeVertexNormals();
    mesh(studUv(flat, 14), S("concrete", "#8a7358", { flatShading: true }), [EDGE - 0.4, -45.1, 0], kota, [0, Math.PI / 2, 0]);
    for (let z = -44; z < 60; z += 3.4) { if (z > 8 && z < 31) continue; mesh(rb(0.3, 2.2, 0.3), timber, [EDGE - 1.6, 1.1, z], kota, [0, 0, 0.05 * Math.sin(z)]); for (const y of [0.9, 1.7]) mesh(rb(0.12, 0.24, 3.5), timber, [EDGE - 1.6, y, z + 1.7], kota); }
    const s = signOf("JURANG!", "#e8b52c", "#241a14", 5.4); signs.push(s.face); s.m.position.set(EDGE - 2.2, 4.1, 9.4); s.m.rotation.y = Math.PI / 2 + 0.5; kota.add(s.m); mesh(rb(0.3, 4.4, 0.3), timber, [EDGE - 2.45, 2, 9.4], kota);
    for (let i = 0; i < 16; i++) { const m = new THREE.Sprite(glowMat("#8ea6d8", 0.34)); m.material.blending = THREE.NormalBlending; m.position.set(EDGE + 14 + 10 * (i % 4), -20 - 6 * (i % 3), -70 + i * 11); m.scale.set(64, 24, 1); kota.add(m); soft.push(m); }
  }
  const gravel = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.3), S("concrete", "#9a8467"), 26); gravel.frustumCulled = false; kota.add(gravel);

  // ---------- empang: the pond ----------
  const emp = places.empang; water(emp);
  function water(g: THREE.Object3D) {
    const w = mesh(new THREE.PlaneGeometry(19, 15), day.water, [0, -1.0, 3.6], g, [-Math.PI / 2, 0, 0]); w.castShadow = false; const mud = S("concrete", "#7d6a4b");
    slab(g, [200, 3, 90], [0, -1.55, -49], S("grass", "#8b8a62"), 5); slab(g, [200, 3, 60], [0, -1.55, 41.2], S("grass", "#8b8a62"), 5); for (const s of [-1, 1]) slab(g, [92, 3, 15.4], [s * 55.4, -1.55, 3.6], S("grass", "#8b8a62"), 5);
    for (const [a, x, z, r] of [[19, 0, -4, 0], [19, 0, 11.2, 0], [15.4, -9.4, 3.6, 1], [15.4, 9.4, 3.6, 1]]) slab(g, r ? [0.5, 1.5, a] : [a, 1.5, 0.5], [x, -0.66, z], mud, 4);
    slab(g, [120, 0.12, 5], [0, 0, -16], paving, 5); g.add(day.grass([-9.6, -8.9, -4, 11], 0, 70)); g.add(day.grass([8.9, 9.7, -1, 11], 0, 70)); g.add(day.grass([-9, 9, 11, 12.4], 0, 60));
    far(g, [["b2", -21, -23, 0], ["b4", -9.4, -24, 0], ["b3", 12.6, -24, 0], ["b2", 24, -23, 0], ["b1", -16, -44, 0], ["b1", 4, -48, 0], ["b3", 19, -46, 0], ["b1", 34, -42, 0], ["b3", -34, -44, 0]]); trees(g, [[13.5, -6], [-14, -4], [-18, 7], [17, 4]]);
  }
  const rings = [0, 1, 2, 3].map(() => { const r = mesh(new THREE.RingGeometry(0.82, 0.94, 40), new THREE.MeshBasicMaterial({ color: "#e6f3f2", transparent: true, opacity: 0.4, depthWrite: false }), [0, -0.97, 0], emp, [-Math.PI / 2, 0, 0]); r.castShadow = false; soft.push(r); return r; });

  // ---------- cukur: the two barbers on a shopping street ----------
  const cuk = places.cukur; slab(cuk, [160, 1, 120], [0, -0.55, 0], S("concrete", "#a39a88"), 9); slab(cuk, [160, 0.14, 7], [0, 0, 8.2], paving, 5); slab(cuk, [160, 0.26, 0.5], [0, 0.08, 11.9], kerb); slab(cuk, [160, 0.05, 14], [0, -0.02, 19.2], asphalt, 7);
  for (let x = -66; x < 70; x += 6) slab(cuk, [2.8, 0.03, 0.26], [x, 0.02, 19.2], white);
  far(cuk, [["b2", -19.5, 0.5, 0], ["b4", 19.5, 0.5, 0], ["b1", -31, 0, 0], ["b3", 31, 0, 0], ["b3", -13, -26, 0], ["b1", 0, -30, 0], ["b1", 14, -28, 0], ["b3", 27, -28, 0], ["b2", -27, -26, 0]]); trees(cuk, [[-13.6, 10], [13.6, 10]]);

  // ---------- sekolah: the back door opens on the graves ----------
  const sek = places.sekolah; slab(sek, [180, 1, 140], [0, -0.55, 0], S("grass", "#80835c"), 6); slab(sek, [15, 0.14, 3.4], [0, 0, 5.6], paving, 4); sek.add(day.grass([-14, 14, 8, 25], 0, 26, (x) => Math.abs(x + 1.75) < 1.1)); slab(sek, [2, 0.1, 18], [-1.75, 0, 16], S("concrete", "#a8987c"), 4);
  { const stone = [S("concrete", "#c9c6bd"), S("concrete", "#9da39b"), S("concrete", "#dcd6c8")], arch = new THREE.Shape(); arch.moveTo(-0.5, 0); arch.lineTo(-0.5, 1.1); arch.absarc(0, 1.1, 0.5, Math.PI, 0, true); arch.lineTo(0.5, 0); const ag = new THREE.ExtrudeGeometry(arch, { depth: 0.22, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
    for (let i = 0; i < 22; i++) { const c = i % 6, r = Math.floor(i / 6); if (c === 3 && r === 0) continue; const x = [-10, -7, -4.2, 0.9, 3.7, 6.8][c] + 0.5 * (hash(i, 1, 4) - 0.5), z = 10.4 + r * 3.8 + 0.6 * hash(i, 2, 4), g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = 0.16 * (hash(i, 3, 4) - 0.5); sek.add(g); mesh(rb(1.5, 0.4, 2.6, 0.1), stone[i % 3], [0, 0.16, 0], g); mesh(ag, stone[(i + 1) % 3], [0, 0.2, -1.1], g, [0.05 * (hash(i, 4, 4) - 0.5) * 3, 0, 0.12 * (hash(i, 5, 4) - 0.5)]); } }
  { const s = signOf("PINTU BELAKANG", "#33503f", "#f1ead2", 3.6); s.m.position.set(-1.75, 5.5, 5.45); sek.add(s.m); signs.push(s.face); }
  far(sek, [["b2", -17, -4, 0], ["b4", 17, -4, 0], ["b1", -10, -28, 0], ["b3", 6, -28, 0], ["b1", 22, -30, 0], ["b3", -26, -28, 0], ["b2", 30, 30, Math.PI], ["b1", 6, 48, Math.PI], ["b3", -10, 46, Math.PI], ["b1", 20, 46, Math.PI], ["b4", -24, 44, Math.PI]]); trees(sek, [[-14.5, 6], [-13, 24], [16, 3]]);

  // ---------- kelas ----------
  const kel = places.kelas, wall = S("plaster", "#e9ddbf"), low = S("plaster", "#5f9183"); slab(kel, [13, 0.3, 18], [0, -0.15, 3], S("tiles", "#d8cbb4"), 5);
  const panel = (w: number, x: number, z: number, ry: number) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; kel.add(g); slab(g, [w, 5.2, 0.3], [0, 4.9, 0], wall); slab(g, [w, 2.3, 0.34], [0, 1.15, 0], low); return g; };
  panel(13, 0, -6, 0); panel(18, -6.4, 3, Math.PI / 2); const right = new THREE.Group(); kel.add(right); slab(right, [0.3, 2.3, 18], [6.4, 1.15, 3], low); slab(right, [0.3, 1.3, 18], [6.4, 6.9, 3], wall); for (let k = 0; k < 6; k++) slab(right, [0.3, 5, 0.5], [6.4, 4.5, -5.6 + k * 3.5], wall);
  mesh(rb(7, 3, 0.16, 0.06), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 440, (g) => { g.fillStyle = "#274b3e"; g.fillRect(0, 0, 1024, 440); g.strokeStyle = g.fillStyle = "rgba(255,255,255,.88)"; g.lineWidth = 7; g.lineCap = "round"; g.font = "bold 74px 'Comic Sans MS', sans-serif"; g.fillText("Alamatku hari ini:", 60, 105); for (let i = 0; i < 4; i++) { g.strokeRect(90 + i * 230, 200 + (i % 2) * 40, 130, 150); g.beginPath(); g.moveTo(115 + i * 230, 352 + (i % 2) * 40); g.lineTo(100 + i * 230, 392); g.moveTo(195 + i * 230, 352 + (i % 2) * 40); g.lineTo(212 + i * 230, 392); g.stroke(); } }), roughness: 0.9 }), [0, 4.5, -5.75], kel);
  { const top = S("wood", "#c08a55"); for (const [x, z] of [[-3.4, 1.2], [3.4, 1.2], [-3.4, 5.2], [3.4, 5.2], [0.4, 4.6]]) { if (z > 5 ) continue; const g = new THREE.Group(); g.position.set(x, 0, z === 1.2 ? -1.2 : z); kel.add(g); g.name = z === 4.6 ? "desk" : "row"; mesh(rb(2.5, 0.16, 1.2, 0.05), top, [0, 1.62, 0], g); for (const [a, c] of [[-1.1, -0.45], [1.1, -0.45], [-1.1, 0.45], [1.1, 0.45]]) mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.56, 8), iron, [a, 0.78, c], g); mesh(rb(0.9, 0.14, 0.7, 0.05), S("fabric", "#c8553d"), [0.4, 1.77, 0], g); } }
  const hut = city.tree([12, -2, 2], 1.4, 3); kel.add(hut); far(kel, [["b3", 26, 2, WEST()], ["b1", 27, -14, WEST()], ["b2", 26, 15, WEST()]]);
  function WEST() { return -Math.PI / 2; }

  // ---------- kamar: a bedroom behind a window of the walking hotel ----------
  const kam = places.kamar, room = new THREE.Group(); kam.add(room); const facade = S("plaster", "#d8b48c"), inside = S("plaster", "#8fae9f");
  for (const [w, h, x, y] of [[16, 9, 0, -3.9], [16, 9, 0, 11.1], [6, 6, -7, 3.6], [6, 6, 7, 3.6]]) slab(room, [w, h, 0.5], [x, y, 0.2], facade, 7);
  for (const [w, h, x, y] of [[8.4, 0.25, 0, 0.62], [8.4, 0.25, 0, 6.6], [0.25, 6, -4.05, 3.6], [0.25, 6, 4.05, 3.6]]) mesh(rb(w, h, 0.7, 0.05), white, [x, y, 0.35], room);
  slab(room, [8.6, 0.3, 7], [0, 0.45, -3.3], S("planks", "#b98757"), 5); slab(room, [8.6, 6.4, 0.2], [0, 3.6, -6.6], inside, 6); for (const x of [-4.2, 4.2]) slab(room, [0.2, 6.4, 7], [x, 3.6, -3.3], inside, 6); slab(room, [8.6, 0.2, 7], [0, 6.8, -3.3], white);
  const bigBed = new THREE.Group(); bigBed.position.set(0, 0.6, -3.1); room.add(bigBed); bedding(bigBed, 4.6, 4.9, "#3f6fa8"); mesh(rb(4.75, 0.42, 3.0, 0.2), S("fabric", "#3f6fa8"), [0, 1.56, 0.85], bigBed);
  const swing = new THREE.Group(); swing.position.set(0, 6.6, -2.4); room.add(swing); mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.3, 6), iron, [0, -0.65, 0], swing); mesh(new THREE.ConeGeometry(0.6, 0.45, 28, 1, true), new THREE.MeshStandardMaterial({ color: "#d9a441", side: THREE.DoubleSide, roughness: 0.5 }), [0, -1.4, 0], swing); mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshStandardMaterial({ color: "#fff", emissive: "#ffcf87", emissiveIntensity: 2.4 }), [0, -1.55, 0], swing).castShadow = false;
  const frame = mesh(rb(1.5, 1.1, 0.1, 0.03), new THREE.MeshStandardMaterial({ map: canvasTex(256, 190, (g) => { g.fillStyle = "#dfeaf0"; g.fillRect(0, 0, 256, 190); g.fillStyle = "#6d9a58"; g.fillRect(0, 130, 256, 60); g.fillStyle = "#e39a3a"; g.beginPath(); g.arc(190, 55, 24, 0, 7); g.fill(); g.strokeStyle = "#6b4a2b"; g.lineWidth = 16; g.strokeRect(0, 0, 256, 190); }), roughness: 0.6 }), [0, 4.9, -6.44], room);
  const roomLight = new THREE.PointLight("#ffc98a", 0, 16, 1.5); roomLight.position.set(AT.kamar[0], 4.6, AT.kamar[2] - 1.8); root.add(roomLight);

  const fill = new THREE.DirectionalLight("#ffe2c8", 0), fillAt = new THREE.Object3D(); fill.target = fillAt; root.add(fill, fillAt);          // a soft warm fill from the lens, so faces read at night
  const FOG: Record<Mood, [string, number]> = { day: [day.haze, 0.0062], night: ["#22355f", 0.0075], dawn: ["#f0c3a8", 0.008] };
  const fog = new THREE.FogExp2(day.haze, 0.006), mtx = new THREE.Matrix4(), q = new THREE.Quaternion();
  return {
    root, room, soft, fog,
    env: (t: number) => { const m = mood(t); return m === "day" ? { map: day.env, power: place(t) === "kelas" ? 1.5 : 0.95, exposure: 1.0 } : m === "night" ? { map: night.env, power: 0.75, exposure: 1.5 } : { map: dawn.env, power: 0.6, exposure: 1.05 }; },
    update(t0: number, camera: THREE.Camera) {
      now = t0; const t = clock(t0), pl = place(t0), m = mood(t0), at = AT[pl], s = shotAt(t0), k = s.cam(t), r = s.r ?? 26;
      for (const key of Object.keys(places) as Place[]) places[key].visible = key === pl;
      // the light: its shadow box sits on what the lens looks at
      day.rig.visible = m === "day"; night.rig.visible = m === "night"; dawn.rig.visible = m === "dawn"; day.update(camera, t);
      const c: V3 = [k.look[0], 0, k.look[2]], cam = (l: THREE.DirectionalLight) => { Object.assign(l.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 240 }); l.shadow.camera.updateProjectionMatrix(); };
      for (const [x, on] of [[night, m === "night"], [dawn, m === "dawn"]] as const) { if (!on) continue; camera.getWorldPosition(x.dome.position); (x.dome.material as THREE.ShaderMaterial).uniforms.t.value = t; x.target.position.set(...c); x.sun.position.copy(x.dir).multiplyScalar(110).add(x.target.position); cam(x.sun); }
      if (m === "day") { const [, target, sun, bounce] = day.rig.children as [THREE.Object3D, THREE.Object3D, THREE.DirectionalLight, THREE.DirectionalLight]; target.position.set(...c); sun.position.set(-12, 12.5, 11).multiplyScalar(5.4).add(target.position); bounce.position.set(5, 2, 14).add(target.position); cam(sun); }
      fog.color.set(FOG[m][0]); fog.density = pl === "kamar" ? 0.002 : FOG[m][1] * (r > 50 ? 0.5 : 1);
      fill.intensity = m === "night" ? 0.75 : m === "dawn" ? 0.35 : 0; fill.position.set(k.pos[0], k.pos[1] + 9, k.pos[2]); fillAt.position.set(...k.look);
      // the buildings
      for (const [id, w] of walkers) { const b = bldAt(id, t0); w.g.visible = !!b; if (b) pose(w, b, at); }
      for (const x of lit) x.emissiveIntensity = m === "night" ? 1.15 : m === "dawn" ? 0.3 : 0; for (const x of signs) x.emissiveIntensity = m === "night" ? 0.55 : 0.12;
      poles.forEach((p, i) => (p.rotation.y = t * (i ? -2.4 : 2.4)));
      // the lamp
      const on = lamp(t0), broken = t >= T.cetek1 - 0.12 && t < T.pagi; post.visible = pl === "kota"; glass.emissiveIntensity = on * (m === "day" ? 0.7 : 3.4); glass.color.set(broken ? "#5f6470" : on ? "#fff3d2" : "#cfd3d6"); glass.opacity = broken ? 0.42 : on ? 0.95 : 0.6; wires.visible = broken; halo.visible = on > 0 && m !== "day"; halo.scale.setScalar(5.5 + 0.2 * Math.sin(t * 7));
      lampLight.intensity = pl === "kota" ? on * (m === "night" ? 8 : m === "dawn" ? 2.4 : 0) : 0; rocker.rotation.x = on ? -0.25 : 0.25;
      const over = t >= T.sejauh - 0.15 && t < T.patokan - 0.1; farGlow.visible = over; farGlow.scale.setScalar(26 + 3 * Math.sin(t * 6));
      smoke.forEach((x, i) => { const u = ((t * 0.7 + i / 5) % 1 + 1) % 1; x.visible = broken && t >= T.bohlam - 0.2 && t < T.menara; x.position.set(-0.9 + 0.12 * Math.sin(u * 6 + i), 4.0 + u * 1.3, 0.1); x.scale.setScalar(0.25 + 0.6 * u); x.material.opacity = 0.35 * (1 - u); });
      // the ending's bed and note, the empty lot
      const end = t >= T.besok - 0.15; bed.visible = end; note.visible = t >= T.yang - 0.1; const up = t < T.hilang - 0.05 ? 0 : 1; cover.position.set(0.1 * up, 1.36 - 0.1 * up, 1.0 + 0.35 * up); cover.scale.set(1, 1 + 0.15 * up, 1 - 0.32 * up);
      // gravel off the edge under the tower's foot
      let n = 0; if (t >= T.kaki && t < T.terus1) for (let i = 0; i < 26; i++) { const u = ((t - T.kaki) * 0.9 + hash(i, 1, 9)) % 1, z = ROAD - 3.4 + 2.4 * (hash(i, 2, 9) - 0.5); mtx.compose(v1.set(EDGE + 0.5 + 1.8 * u, -0.2 - 22 * u * u, z), q.setFromEuler(new THREE.Euler(u * 9 + i, i, u * 5)), v2.setScalar(0.4 + 0.9 * hash(i, 3, 9))); gravel.setMatrixAt(n++, mtx); } gravel.count = n; gravel.instanceMatrix.needsUpdate = true;
      // the pond's rings round the bank's feet
      rings.forEach((x, i) => { const u = ((t * 0.55 + i * 0.5) % 1 + 1) % 1; x.position.set((i % 2 ? 1 : -1) * 2.63, -0.96, -1.9); x.scale.setScalar(1.6 + 2.2 * u); (x.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - u); });
      // the bedroom sways with the hotel's steps
      if (pl === "kamar") { room.rotation.z = 0.045 * Math.sin(t * 5); room.position.y = 0.16 * Math.abs(Math.sin(t * 5)); swing.rotation.z = -0.32 * Math.sin(t * 5 - 0.5); frame.rotation.z = -0.1 * Math.sin(t * 5 - 0.3); } roomLight.intensity = pl === "kamar" ? 34 : 0;
    },
  };
}
export type World = ReturnType<typeof buildWorld>;
