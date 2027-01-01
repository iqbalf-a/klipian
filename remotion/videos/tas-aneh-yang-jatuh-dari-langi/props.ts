/* The things of this video, in code (B105): the small builders, the red bag with its strap, the bag of cilok, the lamp post that bends, the cracks. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { hash } from "../../src/blocky/lowpoly.ts";
import { R, type V3 } from "./cast.ts";

export const PI = Math.PI, H = PI / 2, cl = (u: number) => Math.min(1, Math.max(0, u)), mix = (a: number, b: number, u: number) => a + (b - a) * u, sm = (a: number, b: number, x: number) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const std = (c: string, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
export const rb = (w: number, h: number, d: number, r = 0.1) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
export const cyl = (a: number, b: number, h: number, n = 24) => new THREE.CylinderGeometry(a, b, h, n);
export const move = (g: THREE.BufferGeometry, p: V3, r: V3 = [0, 0, 0]) => { if (r[0]) g.rotateX(r[0]); if (r[1]) g.rotateY(r[1]); if (r[2]) g.rotateZ(r[2]); return g.translate(...p); };
/** joins parts into one mesh */
export const join = (list: THREE.BufferGeometry[], m: THREE.Material, to: THREE.Object3D) => { const x = new THREE.Mesh(mergeGeometries(list.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(k)) q.deleteAttribute(k); return q; }))!, m); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
export const grp = (to: THREE.Object3D, p: V3 = [0, 0, 0], ry = 0) => { const g = new THREE.Group(); g.position.set(...p); g.rotation.y = ry; to.add(g); return g; };

/** the red sling bag of the series: brick red canvas, brass zip; behind the zip, one eye (shut all through the square) */
export function createBag() {
  const root = new THREE.Group(), cloth = std("#b23a2c", 0.8), dark = std("#7c2419", 0.85), brass = std("#d9a94a", 0.28, 0.85);
  join([rb(1.2, 0.98, 0.52, 0.2)], cloth, root); join([move(rb(1.24, 0.2, 0.55, 0.09), [0, -0.36, 0]), move(rb(1.22, 0.1, 0.56, 0.04), [0, 0.38, 0]), move(rb(0.5, 0.32, 0.08, 0.05), [0, -0.22, 0.25]), ...[-1, 1].map((s) => move(rb(0.16, 0.3, 0.3, 0.05), [s * 0.6, 0.34, 0]))], dark, root); join([-1, 1].flatMap((s) => [move(new THREE.TorusGeometry(0.1, 0.03, 8, 20), [s * 0.62, 0.52, 0], [0, H, 0]), move(new THREE.SphereGeometry(0.035, 10, 8), [s * 0.5, -0.36, 0.28])]), brass, root);
  const mouthM = new THREE.ShaderMaterial({ transparent: true, fog: false, uniforms: { open: { value: 0 }, lid: { value: 0 }, look: { value: 0 }, t: { value: 0 }, pulse: { value: 0 } }, vertexShader: "varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec2 q; uniform float open,lid,look,t,pulse; float n(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5); }
      void main(){ float w=1.-pow(min(abs(q.x)/.5,1.),2.4); float h=max(open,0.)*.235*w; float d=abs(q.y)-h; float th=step(.38,fract(q.x*21.+(q.y>0.?.5:0.))); vec4 c=vec4(0.);
        if(d<0.){ vec3 b=mix(vec3(.012,.0,.004),vec3(.16,.012,.01),exp(-length(q*vec2(2.2,3.))*2.2)*(.35+lid)); vec2 p=q/vec2(.3,.21); float r=length(p),al=lid*.98*(1.-pow(min(abs(p.x)/1.12,1.),2.)); if(abs(p.y)<al&&r<1.12){ vec2 e=(q-vec2(look*.07,0.))/.175; float a=atan(e.y,e.x),rr=length(e); vec3 i=mix(vec3(1.5,.42,.12),vec3(.62,.02,.02),smoothstep(.2,1.,rr))*(.72+.4*sin(a*22.+rr*7.)*.5+.2); i=mix(vec3(.36,.02,.03)+.12*vec3(1.,.3,.2)*smoothstep(1.7,1.,rr),i,smoothstep(1.02,.95,rr)); float s=length(e/vec2(.17,.78)); i=mix(vec3(.0),i,smoothstep(.9,1.05,s)); i+=vec3(1.4,.5,.15)*exp(-(s-1.12)*(s-1.12)*36.)*.7; i=mix(i,vec3(1.5),smoothstep(.17,.12,length(e-vec2(-.34,.36)))); b=i*(.8+.7*pulse)*smoothstep(0.,.25,al-abs(p.y)+.06); } else b+=vec3(.5,.05,.02)*lid*exp(-max(abs(p.y)-al,0.)*4.)*.6; c=vec4(b,1.); }
        else if(d<.034&&abs(q.x)<.53){ c=vec4(mix(vec3(.23,.05,.03),vec3(1.,.74,.3)*(.65+.5*smoothstep(.034,.0,d)),th),1.); } if(c.a<.5) discard; gl_FragColor=c; }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.62), mouthM); m.position.set(0, 0.1, 0.268); root.add(m); const pull = grp(root, [-0.5, 0.08, 0.3]); join([move(rb(0.08, 0.2, 0.04, 0.02), [0, -0.09, 0]), move(new THREE.TorusGeometry(0.045, 0.014, 6, 14), [0, -0.21, 0])], brass, pull);
  return { root, u: mouthM.uniforms, pull };
}
/** the strap: from ring to ring through `a` and `b`, where it is held (the bag's own space); `slack` 0 taut to 1 lying */
export function createStrap(to: THREE.Object3D) {
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), std("#7c2419", 0.85)); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; to.add(mesh);
  const flat = new THREE.Shape([[-0.095, -0.025], [0.095, -0.025], [0.095, 0.025], [-0.095, 0.025]].map(([x, y]) => new THREE.Vector2(y, x)));
  return { mesh, set(a: THREE.Vector3, b: THREE.Vector3, slack: number) {
    const L = new THREE.Vector3(-0.62, 0.54, 0), Q = new THREE.Vector3(0.62, 0.54, 0), bow = (p: THREE.Vector3, q: THREE.Vector3, s: number) => p.clone().lerp(q, 0.5).add(new THREE.Vector3(0.45 * s * slack, 0.24 * slack, 0.1 * slack));
    const c = new THREE.CatmullRomCurve3([L, bow(L, a, -1), a, b, bow(Q, b, 1), Q], false, "catmullrom", slack > 0.3 ? 0.5 : 0.08); mesh.geometry.dispose(); mesh.geometry = new THREE.ExtrudeGeometry(flat, { steps: 36, extrudePath: c, bevelEnabled: false });
  } };
}

/** the lamp post: twelve joints, so it can lean away from my back; `bend(k)` 0 straight, 1 bent */
export function createPost(metal: THREE.Material, bulb: THREE.Material) {
  const root = new THREE.Group(), N = 12, h = 7.4 / N, js: THREE.Group[] = []; let to: THREE.Object3D = root; join([move(cyl(0.34, 0.42, 0.5), [0, 0.25, 0])], metal, root);
  for (let i = 0; i < N; i++) { const g = grp(to, [0, i ? h : 0, 0]); js.push(g); join([move(cyl(0.155 - 0.005 * i, 0.16 - 0.005 * i, h * 1.06, 18), [0, h / 2, 0])], metal, g); to = g; }
  join([move(rb(1.05, 0.3, 1.05, 0.1), [0, h + 0.72, 0]), move(cyl(0.2, 0.2, 0.16), [0, h + 0.05, 0])], metal, to); join([move(new THREE.SphereGeometry(0.4, 18, 14), [0, h + 0.36, 0])], bulb, to);
  return { root, bend: (k: number) => js.forEach((g, i) => (g.rotation.z = k * (i < 2 ? 0.02 : i < 8 ? 0.075 : 0.02))) };
}

/** the cracks over the disc: nine that run out from the bag, with branches; `k` how far they have run (1 the rim), `glow` the light in them */
export function createCracks() {
  const pos: number[] = [], d: number[] = [], e: number[] = [];
  const run = (x: number, z: number, a: number, w: number, seed: number, depth: number) => {
    let px = x, pz = z, dir = a; for (let i = 0; i < 40; i++) {
      const r0 = Math.hypot(px, pz); if (r0 > R - 0.5 || w < 0.035) return; const s = 0.7 + 0.9 * hash(i, 1, seed), nd = a + (hash(i, 2, seed) - 0.5) * 1.15, qx = px + Math.cos(nd) * s, qz = pz + Math.sin(nd) * s, w1 = depth === 2 ? 0.3 * Math.min(1, (0.16 + 0.2 * r0) * Math.min(1, (R - r0) / 9)) : w * 0.86, n0 = [-Math.sin(dir), Math.cos(dir)], n1 = [-Math.sin(nd), Math.cos(nd)], r1 = Math.hypot(qx, qz);
      const v = [[px - n0[0] * w, pz - n0[1] * w, r0, -1], [px + n0[0] * w, pz + n0[1] * w, r0, 1], [qx - n1[0] * w1, qz - n1[1] * w1, r1, -1], [qx + n1[0] * w1, qz + n1[1] * w1, r1, 1]];
      for (const k of [0, 1, 2, 2, 1, 3]) { pos.push(v[k][0], 0, v[k][1]); d.push(v[k][2] / R); e.push(v[k][3]); }
      if (depth && r0 > 3 && hash(i, 3, seed) > 0.72) run(qx, qz, a + (hash(i, 4, seed) > 0.5 ? 0.8 : -0.8), w * 0.62, seed * 7 + i, depth - 1); px = qx; pz = qz; dir = nd; w = w1;
    }
  };
  for (let i = 0; i < 7; i++) { const q = i * 0.898 + 0.5 * (hash(i, 9, 5) - 0.5); run(0.8 * Math.cos(q), 0.8 * Math.sin(q), q, 0.04, 100 + i, 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("d", new THREE.Float32BufferAttribute(d, 1)); g.setAttribute("e", new THREE.Float32BufferAttribute(e, 1));
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { k: { value: 0 }, glow: { value: 0 }, cut: { value: 0 } }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: "attribute float d,e; varying float D,E; void main(){ D=d; E=e; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying float D,E; uniform float k,glow,cut; void main(){ if(D<cut||D>k||abs(E)>1.-.9*smoothstep(k-.12,k,D)) discard; float c=1.-abs(E); vec3 q=mix(vec3(.16,.11,.085),vec3(.012,.008,.008),smoothstep(0.,.45,c)); q+=glow*vec3(.12,1.9,.95)*smoothstep(.35,1.,c)*(.7+.9*smoothstep(.5,0.,k-D)); gl_FragColor=vec4(q,1.); }" });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return { mesh, u: m.uniforms };
}
