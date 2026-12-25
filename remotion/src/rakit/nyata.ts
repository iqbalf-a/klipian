/* Sample A, "sinematik": a hurricane lantern left out in a night street. The rain wants its flame; every part of the umbrella saves it a little more.
   Real materials, wet asphalt that mirrors the lamps, a lens with depth, and a new camera angle for every step. */
import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { canvasTex, hash } from "../blocky/lowpoly.ts";
import { createSky, glow, studUv } from "../blocky/outdoor.tsx";
import { materialMaps } from "../ricks3/proctex.ts";
import { BEAT, CATCH, GUST, HANDLE, LAUNCH, OPEN, POLE, RIBS, TOTAL } from "./beats.ts";
import { TAU, clamp, clothAt, clothPoint, key, land, mix, ring, seg, smooth, type Cloth } from "./cloth.ts";
import { createUmbrella } from "./umbrella.ts";

const PX = 0.42, PZ = -0.5, LAMP = new T.Vector3(0, 1.3, 0);         // the pole stands behind the crate; the flame
export type Shot = { eye: [number, number, number]; at: [number, number, number]; fov: number };
const lerp3 = (a: number[], b: number[], u: number) => a.map((x, i) => mix(x, b[i], u)) as [number, number, number];

/** one angle per step; inside a shot the camera only drifts, so the eye can rest */
export function shotA(t: number): Shot {
  const S: [number, number, number[], number[], number[], number[], number, number][] = [
    [0, POLE, [1.5, 1.05, 6.2], [1.15, 1.15, 5.3], [0.05, 1.5, 0], [0.05, 1.45, 0], 34, 34],                      // the lantern smothers under a wet cloth
    [POLE, RIBS, [-2.6, 0.32, 6.4], [-2.2, 0.4, 6.1], [0.25, 2.3, 0], [0.2, 2.25, 0], 46, 46],                    // from the gutter, the pole shoots up
    [RIBS, OPEN + 0.75, [1.25, 1.0, 2.7], [1.5, 0.95, 3.0], [0.25, 3.05, -0.4], [0.25, 3.0, -0.4], 66, 62],        // from beside the flame, up into the frame
    [OPEN + 0.75, HANDLE - 0.25, [3.9, 1.5, 8.7], [3.5, 1.45, 8.3], [0.2, 2.35, 0], [0.2, 2.35, 0], 40, 40],
    [HANDLE - 0.25, 8, [1.7, 0.75, 3.6], [1.55, 0.8, 3.4], [0.35, 1.0, -0.2], [0.35, 1.05, -0.2], 42, 42],           // the hook bites the crate
    [8, GUST, [-3.4, 1.15, 9.0], [-1.9, 1.1, 8.5], [0.1, 2.35, 0], [0.1, 2.35, 0], 38, 38],                       // the whole street
    [GUST, 11.1, [-1.9, 0.7, 8.6], [-1.2, 0.75, 8.8], [0.5, 2.7, 0], [0.5, 2.8, 0], 44, 44],
    [11.1, TOTAL, [1.62, 1.02, 6.55], [1.5, 1.05, 6.2], [0.05, 1.52, 0], [0.05, 1.5, 0], 34, 34],
  ];
  const s = S.find((x) => t >= x[0] && t < x[1]) ?? S[S.length - 1], u = (t - s[0]) / (s[1] - s[0]), hit = [POLE, OPEN, HANDLE, GUST + 0.18, CATCH].reduce((a, h) => a + (t < h ? 0 : Math.exp(-7 * (t - h)) * Math.sin(38 * (t - h))), 0) * 0.035;
  const eye = lerp3(s[2], s[3], u); eye[1] += hit; return { eye, at: lerp3(s[4], s[5], u), fov: mix(s[6], s[7], u) };
}
export const flameA = (t: number) => key(t, [[0, 0.5], [1.4, 0.2], [1.95, 0.16], [2.25, 0.5], [3, 0.28], [3.9, 0.2], [4.8, 0.45], [5.15, 1.15], [6, 1], [9.9, 1], [10.25, 0.3], [10.6, 0.2], [11.3, 0.4], [TOTAL, 0.5]]) * (1 + 0.07 * Math.sin(TAU * t * 5) + 0.05 * Math.sin(TAU * t * 8 + 1));

function clothA(t: number): Cloth {
  const c = clothAt(t), up = clamp(land(t, POLE)), fly = seg(t, LAUNCH, CATCH), back = seg(t, CATCH - 0.3, CATCH) ** 2, rest = t < POLE ? 1 : t < LAUNCH ? 0 : 1, breath = 0.012 * Math.sin(TAU * t);
  const w = rest ? (t < POLE ? 1 - up : 1) : 0;
  return { ...c, cx: t < LAUNCH ? PX * up : mix(PX, 0, smooth(fly)) + 0.7 * Math.sin(fly * Math.PI), held: t < POLE ? 0 : smooth(seg(t, LAUNCH, LAUNCH + 0.4)) * (1 - back), hold: mix(3.4, 2.35, smooth(fly)), lift: t < LAUNCH ? 0 : 1.3 * Math.sin(Math.PI * smooth(fly)) * (1 - back), sag: 0.3,
    r0: mix(c.r0 * (t >= LAUNCH ? 0 : 1) + (t >= LAUNCH ? 0.36 : 0), 0.36, w), top: t < POLE ? mix(2.03 + breath, c.top, land(t, POLE)) : t < LAUNCH ? c.top : 2.03 + breath + ring(t, CATCH, 0.12), len: mix(t < LAUNCH ? 1.7 : 1.05, 1.05, w), flare: mix(t < LAUNCH ? 0.5 : 0.62, 0.62, w),
    open: t < LAUNCH ? c.open : c.open.map(() => 1 - back), flutter: c.flutter * (1 - back) };
}

export function createA(gl: T.WebGLRenderer) {
  const root = new T.Group(), sky = createSky(gl, "night"), hide: T.Object3D[] = []; root.add(sky.rig); ((sky.rig.children[0] as T.Mesh).material as T.ShaderMaterial).uniforms.stars.value = 0;   // rain: no stars, no moon
  const mesh = (g: T.BufferGeometry, m: T.Material, p: T.Object3D = root, at?: number[]) => { const x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; if (at) x.position.set(at[0], at[1], at[2]); p.add(x); return x; };
  const maps = (k: string, color: string, o: T.MeshPhysicalMaterialParameters = {}) => { const m = materialMaps(k); return new T.MeshPhysicalMaterial({ map: m.map, normalMap: m.normalMap, roughnessMap: m.roughnessMap, color, ...o }); };
  const flame = { value: LAMP.clone() }, power = { value: 1 };

  // the street: dark wet asphalt, and over it a mirror broken up by puddles, grain and rain rings
  const N = 512, road = canvasTex(N, N, (g) => { const im = g.createImageData(N, N); for (let i = 0; i < N * N; i++) { const v = 34 + 46 * hash(i % N, (i / N) | 0, 1) ** 3 + 14 * hash((i % N) >> 2, (i / N) >> 2, 2); im.data.set([v, v * 1.02, v * 1.08, 255], i * 4); } g.putImageData(im, 0, 0); }, [16, 16]);
  const grit = materialMaps("concrete").normalMap.clone(); grit.repeat.set(24, 24); grit.needsUpdate = true;
  const ground = mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ map: road, normalMap: grit, normalScale: new T.Vector2(0.9, 0.9), roughness: 0.62 })); ground.rotation.x = -Math.PI / 2;
  const uT = { value: 0 }, mirror = new Reflector(new T.PlaneGeometry(60, 60), { textureWidth: 810, textureHeight: 1440, clipBias: 0.002, multisample: 4, shader: { name: "Wet", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uT },
    vertexShader: "uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 w; void main(){ vUv=textureMatrix*vec4(position,1.); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; varying vec4 vUv; varying vec3 w;
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      vec2 rings(vec2 p){ vec2 s=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(1.7+float(k)*.9)+float(k)*7.3,c=floor(q); float a=h(c+float(k)*3.),u=fract(uT+a); vec2 d=fract(q)-.5-(vec2(h(c+1.),h(c+2.))-.5)*.5; float r=length(d); s+=d/max(r,.001)*sin((r-u*.42)*70.)*(1.-smoothstep(0.,.07,abs(r-u*.42)))*(1.-u); } return s; }
      void main(){ float pud=smoothstep(.36,.62,n(w.xz*.55+3.)*.7+n(w.xz*1.7)*.3), rough=mix(.035,.004,pud); vec2 g=vec2(n(w.xz*26.),n(w.xz*26.+9.))-.5; vec2 off=g*rough*2.2+rings(w.xz)*.011*mix(.35,1.,pud);
        vec2 uv=vUv.xy/vUv.w+off; vec3 c=vec3(0.); for(int i=0;i<7;i++){ float k=float(i)-3.; vec3 q=texture2D(tDiffuse,clamp(uv+vec2(0.,k*rough*.55),.002,.998)).rgb; c+=clamp(q,0.,6.); } c/=7.;
        float fres=mix(.3,.95,pow(1.-clamp(normalize(cameraPosition-w).y,0.,1.),2.)); vec3 o=c*fres*mix(.42,1.,pud); gl_FragColor=vec4(clamp(o*1.5,0.,20.),1.); }` } });
  mirror.rotation.x = -Math.PI / 2; mirror.position.y = 0.004; const mm = mirror.material as T.ShaderMaterial; mm.transparent = true; mm.blending = T.AdditiveBlending; mm.depthWrite = false; mm.uniforms.uT = uT; root.add(mirror); hide.push(mirror);

  // the street behind: wet facades with lit windows, a stall under a tarp, bulbs on a wire, lamps far off
  const dark = (c: string, r = 0.8) => new T.MeshStandardMaterial({ color: c, roughness: r }), lit = (c: string, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), toneMapped: true });
  for (const [x, z, w, h, d, c, s] of [[-7.6, -9, 5, 9, 5, "#2f3b55", 1], [-7.2, -16, 5, 13, 6, "#3a3346", 2], [7.6, -8, 5, 8, 5, "#403a42", 3], [7.4, -15, 5, 11, 6, "#28384a", 4], [-1.5, -27, 7, 12, 4, "#2d3147", 5], [5.5, -25, 6, 16, 4, "#26304a", 6]] as [number, number, number, number, number, string, number][]) {
    mesh(studUv(new T.BoxGeometry(w, h, d), 3), maps("plaster", c, { roughness: 0.7 }), root, [x, h / 2, z]);
    const side = x < -3 ? 1 : x > 6.5 ? -1 : 0;
    for (let fy = 0; fy < Math.floor(h / 2.6); fy++) for (let fx = 0; fx < 3; fx++) { const on = hash(fx, fy, s) > 0.42, m = on ? lit(["#ffb35c", "#ffd08a", "#9cc6ff", "#ff9a4a"][Math.floor(hash(fx, fy, s + 9) * 4)], 1.2 + hash(fy, fx, s)) : dark("#0c1220", 0.1), frame = dark("#171b26");
      const put = (g: T.BufferGeometry, mt: T.Material, off: number) => { const q = mesh(g, mt); q.castShadow = false; if (side) { q.rotation.y = (side * Math.PI) / 2; q.position.set(x + side * (w / 2 + off), 1.6 + fy * 2.6, z + (fx - 1) * 1.5); } else q.position.set(x + (fx - 1) * 1.9, 1.6 + fy * 2.6, z + d / 2 + off); };
      put(new T.BoxGeometry(0.95, 1.35, 0.1), frame, 0.0); put(new T.PlaneGeometry(0.78, 1.16), m, 0.06); }
  }
  // the stall
  const stall = new T.Group(); stall.position.set(-3.6, 0, -6.4); stall.rotation.y = 0.35; root.add(stall);
  for (const x of [-1.5, 1.5]) for (const z of [-0.7, 0.7]) mesh(new T.CylinderGeometry(0.04, 0.04, 2.7, 10), dark("#3b3f46", 0.4), stall, [x, 1.35, z]);
  const tarp = mesh(new T.PlaneGeometry(3.7, 2.1, 16, 8), new T.MeshStandardMaterial({ color: "#1f6fb8", roughness: 0.35, side: T.DoubleSide, emissive: "#0a2540" }), stall, [0, 2.75, 0.1]); { const p = tarp.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.12 * Math.sin(p.getX(i) * 4) - 0.22 * (p.getY(i) + 1)); tarp.rotation.x = -Math.PI / 2 + 0.1; tarp.geometry.computeVertexNormals(); }
  mesh(studUv(new T.BoxGeometry(3.1, 0.95, 0.8), 1.4), maps("planks", "#8a5a34"), stall, [0, 0.48, 0.5]); for (let i = 0; i < 9; i++) mesh(new T.CylinderGeometry(0.09, 0.08, 0.34, 14), new T.MeshPhysicalMaterial({ color: ["#c8342a", "#e0a72c", "#2f7d4b"][i % 3], roughness: 0.15, clearcoat: 1 }), stall, [-1.3 + i * 0.32, 1.12, 0.45]);
  const tube = mesh(new T.CylinderGeometry(0.03, 0.03, 1.5, 10), lit("#e8f4ff", 5), stall, [0, 2.45, 0.2]); tube.rotation.z = Math.PI / 2; const tl = new T.PointLight("#d8ecff", 9, 9, 2); tl.position.set(0, 2.2, 0.4); stall.add(tl);
  // bulbs on two wires across the street
  const wire = dark("#0a0c12"), bulbs: T.Object3D[] = [];
  for (const [a, b, n] of [[[-5.1, 5.6, -7], [5.1, 5.2, -6], 11], [[-5.1, 6.6, -12], [5.2, 6.2, -13], 11]] as [number[], number[], number][]) { const at = (u: number) => new T.Vector3(mix(a[0], b[0], u), mix(a[1], b[1], u) - 1.1 * Math.sin(Math.PI * u), mix(a[2], b[2], u));
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 14 }, (_, i) => at(i / 13))), 40, 0.014, 5), wire); for (let i = 0; i < n; i++) { const p = at((i + 0.5) / n); mesh(new T.SphereGeometry(0.07, 12, 10), lit("#ffb866", 7), root, [p.x, p.y - 0.13, p.z]); const g = glow("#ff9a3c", 0.55); g.position.set(p.x, p.y - 0.13, p.z); g.scale.setScalar(0.9); root.add(g); hide.push(g); bulbs.push(g); } }
  // two street lamps: the near one is the cold rim light from behind
  for (const [x, z, c, k] of [[3.7, -5.2, "#bcd4ff", 1], [-4.4, -19, "#ffbe78", 1.2], [4.0, -20, "#ffbe78", 1.2]] as [number, number, string, number][]) { mesh(new T.CylinderGeometry(0.06, 0.09, 6.4, 12), dark("#1c2028", 0.4), root, [x, 3.2, z]); const s = Math.sign(-x); mesh(new T.BoxGeometry(1.1, 0.09, 0.16), dark("#1c2028", 0.4), root, [x + s * 0.5, 6.4, z]); mesh(new T.BoxGeometry(0.5, 0.05, 0.2), lit(c, 9 * k), root, [x + s * 0.95, 6.33, z]); const g = glow(c, 0.8); g.position.set(x + s * 0.95, 6.3, z); g.scale.setScalar(3.4); root.add(g); hide.push(g); }
  const rim = new T.SpotLight("#a9c6ff", 210, 22, 0.75, 0.7, 2); rim.position.set(2.8, 6.3, -5.2); rim.target.position.set(0, 1.4, 0); rim.castShadow = true; rim.shadow.mapSize.setScalar(2048); rim.shadow.bias = -0.0004; rim.shadow.normalBias = 0.02; root.add(rim, rim.target);
  const cone = mesh(new T.ConeGeometry(2.6, 6.3, 48, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: "varying vec2 u; varying vec3 n,v; void main(){ u=uv; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }", fragmentShader: "varying vec2 u; varying vec3 n,v; void main(){ float e=pow(abs(dot(n,v)),1.6); gl_FragColor=vec4(vec3(.42,.56,.95)*e*pow(max(u.y,0.),1.5)*.07,1.); }" }), root, [2.75, 3.15, -5.2]); cone.castShadow = cone.receiveShadow = false; hide.push(cone);
  const neon = new T.PointLight("#ff3f6e", 14, 14, 2); neon.position.set(-4.4, 3.2, 1.5); root.add(neon); const cool = new T.PointLight("#3a7bff", 16, 14, 2); cool.position.set(4.8, 2.6, 3); root.add(cool);

  // the crate and the hurricane lantern
  const crate = new T.Group(); root.add(crate); let bd = 0; const plank = (w: number, h: number, d: number, x: number, y: number, z: number, c = "#8d6240") => { const b = mesh(studUv(new T.BoxGeometry(w, h, d, 1, 1, 1), 1.2, true, bd++), maps("planks", c, { clearcoat: 0.5, clearcoatRoughness: 0.35 }), crate, [x, y, z]); b.rotation.y = (hash(bd, 3, 3) - 0.5) * 0.02; };
  for (let i = 0; i < 5; i++) plank(1.5, 0.05, 0.185, 0, 0.72, -0.4 + i * 0.2, i % 2 ? "#8d6240" : "#7a5236"); for (const z of [-0.48, 0.48]) for (const y of [0.14, 0.38, 0.6]) plank(1.46, 0.19, 0.045, 0, y, z); for (const x of [-0.72, 0.72]) { for (const y of [0.14, 0.38, 0.6]) plank(0.045, 0.19, 0.95, x, y, 0, "#744d31"); for (const z of [-0.44, 0.44]) plank(0.08, 0.7, 0.08, x * 0.94, 0.35, z, "#5f3f29"); }
  const lantern = new T.Group(); lantern.position.y = 0.745; root.add(lantern); const enamel = new T.MeshPhysicalMaterial({ color: "#1f5a55", metalness: 0.45, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.2, normalMap: materialMaps("concrete").normalMap, normalScale: new T.Vector2(0.12, 0.12) }), brass = new T.MeshPhysicalMaterial({ color: "#c79a45", metalness: 0.95, roughness: 0.28 });
  const lathe = (p: [number, number][], m: T.Material, y = 0) => mesh(new T.LatheGeometry(p.map(([x, h]) => new T.Vector2(x, h)), 56), m, lantern, [0, y, 0]);
  lathe([[0, 0], [0.33, 0], [0.35, 0.02], [0.35, 0.06], [0.33, 0.09], [0.33, 0.2], [0.28, 0.27], [0.15, 0.31], [0.13, 0.36], [0, 0.36]], enamel); lathe([[0.15, 0], [0.19, 0.01], [0.19, 0.06], [0.12, 0.1], [0.06, 0.14], [0.05, 0.16], [0, 0.16]], brass, 0.33);
  lathe([[0.17, 0], [0.2, 0.03], [0.2, 0.09], [0.12, 0.14], [0.12, 0.22], [0.17, 0.24], [0.17, 0.27], [0.06, 0.33], [0, 0.34]], enamel, 0.88);
  const glass = lathe([[0.15, 0], [0.2, 0.06], [0.245, 0.17], [0.245, 0.27], [0.2, 0.4], [0.155, 0.48]], new T.MeshPhysicalMaterial({ color: "#000000", transparent: true, opacity: 0.13, roughness: 0.05, clearcoat: 1, side: T.DoubleSide, depthWrite: false }), 0.41); glass.castShadow = false;
  for (const s of [-1, 1]) mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0.3, 0.12], [0.36, 0.3], [0.37, 0.65], [0.33, 0.92], [0.18, 1.0]].map(([x, y]) => new T.Vector3(s * x, y, 0))), 40, 0.03, 12), enamel, lantern);
  for (const y of [0.55, 0.72]) { const r = mesh(new T.TorusGeometry(0.262, 0.009, 8, 48), brass, lantern, [0, y, 0]); r.rotation.x = Math.PI / 2; }
  const fire = new T.Mesh(new T.PlaneGeometry(0.3, 0.42), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: uT, k: { value: 1 } }, vertexShader: "varying vec2 u; void main(){ u=uv; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy; gl_Position=projectionMatrix*p; }",
    fragmentShader: "varying vec2 u; uniform float t,k; void main(){ vec2 p=vec2((u.x-.5)*2.,u.y); float H=.28+.62*min(k,1.15)/1.15; float y=p.y/H; p.x+=.09*y*y*sin(t*31.416+y*4.)*1.; float w=max(.8*sqrt(max(y,0.))*(1.-y),.002); float a=smoothstep(w,w*.35,abs(p.x))*step(0.,1.-y); float core=smoothstep(w*.65,0.,abs(p.x))*smoothstep(.95,.1,y); vec3 c=mix(vec3(1.1,.3,.03),vec3(1.7,1.05,.42),core); c=mix(c,vec3(.15,.35,1.6),smoothstep(.16,.0,y)*.8); gl_FragColor=vec4(c*a*(.5+k),a); }" })); fire.position.set(0, LAMP.y + 0.05, 0); root.add(fire); hide.push(fire);
  const halo = glow("#ff8a30", 0.6); halo.position.copy(LAMP).setY(LAMP.y + 0.05); root.add(halo); hide.push(halo);
  const light = new T.PointLight("#ff9b45", 20, 16, 2); light.position.copy(LAMP).setY(LAMP.y + 0.08); light.castShadow = true; light.shadow.mapSize.setScalar(1024); light.shadow.bias = -0.002; light.shadow.normalBias = 0.02; light.shadow.camera.near = 0.27; root.add(light);

  const umbrella = createUmbrella({ cloth: ["#a3141f", "#8d101b"], hem: "#5c0a12", metal: "#c9ced6", rib: "#aeb5bf", grip: "#a86b3a", weave: 9, lamp: flame, power }, PX); root.add(umbrella.group);

  // rain: streaks that catch the lamps, crowns on the ground and the cloth, drops that run off the ribs
  const DROPS = 900, SP = 11, streak = new T.InstancedMesh(new T.PlaneGeometry(0.011, 0.62), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { lamp: flame, pow: power },
    vertexShader: "varying vec2 u; varying vec3 w; void main(){ u=uv; vec4 c=instanceMatrix*vec4(0.,0.,0.,1.); vec3 ax=normalize((instanceMatrix*vec4(0.,1.,0.,0.)).xyz); vec3 to=normalize(cameraPosition-c.xyz); vec3 rt=normalize(cross(ax,to)); float s=length((instanceMatrix*vec4(0.,1.,0.,0.)).xyz); w=c.xyz+ax*position.y*s+rt*position.x*s; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",
    fragmentShader: "varying vec2 u; varying vec3 w; uniform vec3 lamp; uniform float pow; void main(){ float a=smoothstep(0.,.35,u.y)*smoothstep(1.,.6,u.y)*(1.-abs(u.x-.5)*2.); vec3 r=w-vec3(2.8,5.,-4.); vec3 f=w-lamp; vec3 c=vec3(.5,.62,.9)*(.17+9./(6.+dot(r,r)))+vec3(1.,.5,.18)*pow*1.3/(.6+dot(f,f)); gl_FragColor=vec4(c*a*.75,1.); }" }), DROPS);
  streak.frustumCulled = false; root.add(streak); hide.push(streak);
  const bead = new T.MeshPhysicalMaterial({ color: "#0a1020", roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.55, emissive: "#1a2740" }), CROWN = 130, crown = new T.InstancedMesh(new T.SphereGeometry(0.012, 8, 6), bead, CROWN * 5), DRIP = 8 * 6, drip = new T.InstancedMesh(new T.CapsuleGeometry(0.013, 0.05, 4, 8), bead, DRIP); crown.frustumCulled = drip.frustumCulled = false; root.add(crown, drip); hide.push(crown);

  const v = new T.Vector3(), q = new T.Quaternion(), M = new T.Matrix4(), one = new T.Vector3(), UP = new T.Vector3(0, 1, 0), put = (m: T.InstancedMesh, i: number, x: number, y: number, z: number, s: number, r?: T.Quaternion) => m.setMatrixAt(i, M.compose(v.set(x, y, z), r ?? q.identity(), one.setScalar(s)));
  const slope = new T.Quaternion();

  function update(t: number, camera: T.PerspectiveCamera) {
    const s = shotA(t), c = clothA(t), k = flameA(t); camera.fov = s.fov; camera.updateProjectionMatrix(); camera.position.set(...s.eye); camera.lookAt(...s.at); camera.updateMatrixWorld(); sky.update(camera, t); uT.value = t;
    power.value = k * (0.95 + 1.1 * (t < POLE ? 1 - clamp(land(t, POLE)) : seg(t, CATCH - 0.1, CATCH))); light.intensity = 9 * k; (fire.material as T.ShaderMaterial).uniforms.k.value = k; halo.scale.setScalar(1 + 1.1 * k); halo.material.opacity = 0.055 * k; rim.intensity = 210 * (1 + 0.8 * [10.05, 10.2].reduce((a, h) => a + (t < h ? 0 : Math.exp(-14 * (t - h)) * 3), 0)); // lightning with the gust
    const sway = 0.035 * Math.sin((Math.PI * t) / BEAT / 2) * seg(t, OPEN + 0.4, OPEN + 0.7) * (1 - seg(t, HANDLE - 0.1, HANDLE)) * 2.4 + 0.012 * Math.sin(Math.PI * t) * seg(t, HANDLE, HANDLE + 0.4), g = umbrella.group, z = t < LAUNCH ? PZ * clamp(land(t, POLE)) : PZ * (1 - smooth(seg(t, LAUNCH, CATCH)));
    g.rotation.z = sway - 0.1 * seg(t, GUST - 0.3, GUST) * (1 - seg(t, LAUNCH, LAUNCH + 0.2)); g.position.set(PX - PX * Math.cos(g.rotation.z), PX * -Math.sin(g.rotation.z), z); umbrella.update(t, c, [0, 0.98]);
    // rain
    const wind = 0.12 + 0.75 * seg(t, GUST - 0.4, GUST) * (1 - smooth(seg(t, LAUNCH + 0.4, CATCH))), openness = clamp(c.open.reduce((a, b) => a + b, 0) / 8) * (1 - c.held); slope.setFromUnitVectors(UP, one.set(-wind, 1, 0).normalize()); const lean = slope.clone();
    for (let i = 0; i < DROPS; i++) { const x0 = -6 + 12 * hash(i, 1, 2), z0 = -7 + 13 * hash(i, 2, 2), u = (t * (hash(i, 4, 2) > 0.5 ? 1 : 1.5) + hash(i, 3, 2)) % 1, y = SP * (1 - u), x = x0 - wind * (y - 2), dx = x - c.cx, dz = z0 - z, rr = Math.hypot(dx, dz) / mix(c.r0 + c.flare, 1.82, openness); const under = rr < 1 && y < clothPoint(c, rr, Math.atan2(dz, dx), t, v).y + 0.25; put(streak, i, x, y, z0, under ? 0 : 1, lean); }
    for (let i = 0; i < CROWN; i++) { const per = TOTAL / 24, n = Math.floor(t / per + hash(i, 1, 4)), age = ((t / per + hash(i, 1, 4)) % 1) * per, id = i + (n % 24) * 131, on = i < 70; let x = -3.4 + 6.8 * hash(id, 2, 4), z1 = -2.4 + 6 * hash(id, 3, 4), y = 0.01;
      if (on) { const r = Math.sqrt(hash(id, 4, 4)) * 0.96, a = hash(id, 5, 4) * TAU; clothPoint(c, r, a, t, v); x = v.x; y = v.y + g.position.y - (x - PX) * -Math.sin(g.rotation.z); z1 = v.z + z; } else if (Math.hypot(x - c.cx, z1 - z) < 1.7 * openness) y = -5;
      for (let j = 0; j < 5; j++) { const a = (j / 5) * TAU + id, live = age < 0.22; put(crown, i * 5 + j, x + Math.cos(a) * age * 0.75, y + 1.35 * age - 6.2 * age * age, z1 + Math.sin(a) * age * 0.75, live ? 1 - age / 0.26 : 0); } }
    for (let i = 0; i < DRIP; i++) { const rib = i % 8, u = (t * 1 + hash(i, 1, 8)) % 1, age = u; clothPoint(c, 1, (rib / 8) * TAU + (openness > 0.5 ? 0 : 0.39), t, v); const y = v.y - 0.06 - 4.9 * age * age, show = c.held < 0.3 && y > 0 && t < GUST + 0.1; put(drip, i, v.x + 0.02 * hash(i, 2, 8) - wind * age * 0.4 * (t > GUST - 0.4 ? 1 : 0), y, v.z + z, show ? 0.75 + 0.5 * hash(i, 3, 8) : 0); }
    streak.instanceMatrix.needsUpdate = crown.instanceMatrix.needsUpdate = drip.instanceMatrix.needsUpdate = true;
  }
  return { root, hide, update, env: sky.env, envPower: 0.55, fog: new T.FogExp2("#16233f", 0.022), focus: (t: number, cam: T.Camera) => cam.position.distanceTo(v.set(0.15, t >= RIBS && t < OPEN + 0.75 ? 3 : 1.5, 0)) };
}
