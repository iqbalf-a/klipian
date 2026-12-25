// Real daylight and ground for Soft 3D sets (DESIGN-blocky.md 14 "Buildings" and "Daylight and ground"): a sky that lights the set, one strong sun,
// shade in the gaps (AO), a lens, and surfaces with height. All in code (B105); the material maps are ricks3's proctex.
import React, { useLayoutEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { fbm, materialMaps, type MaterialKind } from "../ricks3/proctex.ts";
import { canvasTex, hash } from "./lowpoly.ts";

const SUN = new T.Vector3(-12, 12.5, 11), HAZE = "#b4c9d6";

/** lay a box's texture in studs, so a wall and a post show the same grain; `board` puts one plank of the wood map on the whole piece, grain along its length */
export function studUv(geo: T.BufferGeometry, scale: number, board = false, seed = 0) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv; geo.computeBoundingBox();
  const s = geo.boundingBox!.getSize(new T.Vector3()).toArray(), long = s.indexOf(Math.max(...s)), row = Math.floor(hash(seed, 1, 5) * 4), off = hash(seed, 2, 5);
  for (let i = 0; i < p.count; i++) {
    const at = [p.getX(i), p.getY(i), p.getZ(i)], nn = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs), face = nn.indexOf(Math.max(...nn)), [a, b] = [0, 1, 2].filter((k) => k !== face);
    if (board) { const l = a === long || b === long ? long : a, c = l === a ? b : a; uv.setXY(i, at[l] / scale + off, (row + 0.06 + 0.88 * (at[c] / s[c] + 0.5)) / 4); }
    else uv.setXY(i, at[a] / scale + off, at[b] / scale);
  }
  uv.needsUpdate = true; return geo;
}

export function createOutdoor(gl: T.WebGLRenderer, center: [number, number, number]) {
  const rig = new T.Group(), mats = new Map<string, T.MeshStandardMaterial>(), trash: { dispose(): void }[] = [];
  const sky = new T.Mesh(new T.SphereGeometry(70, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN.clone().normalize() }, t: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec3 d; uniform vec3 sun; uniform float t;
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<7;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
      float cloud(vec2 p){ return smoothstep(.50,.78,fb(p+.55*vec2(fb(p*1.7+3.),fb(p*1.7+9.)))); }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.);
        vec3 c=mix(vec3(.50,.66,.80),vec3(.085,.215,.52),pow(smoothstep(0.,.75,y),.62));
        float s=max(dot(v,sun),0.); c+=vec3(1.,.78,.5)*(.16*pow(s,6.)+.5*pow(s,90.));
        vec2 p=v.xz/(y+.17)*1.05+vec2(t*.004,2.3); float a=cloud(p)*smoothstep(.02,.22,y);
        float lit=clamp(1.-1.15*(cloud(p+sun.xz*.16)*.75+a*.22),0.,1.);
        c=mix(c,mix(vec3(.46,.53,.62),vec3(1.12,1.07,1.),lit),a*.94);
        gl_FragColor=vec4(c,1.);
      }`,
  }));
  sky.frustumCulled = false; rig.add(sky); trash.push(sky.geometry, sky.material);
  // the sky itself is the fill light: its image, over a dull ground, is what every surface mirrors
  const pm = new T.PMREMGenerator(gl), probe = new T.Scene(), dome = sky.clone(), floor = new T.Mesh(new T.CircleGeometry(69, 32), new T.MeshBasicMaterial({ color: "#6d6656" }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1; probe.add(dome, floor);
  const env = pm.fromScene(probe, 0.01, 0.1, 100); pm.dispose(); floor.geometry.dispose(); floor.material.dispose(); trash.push(env);

  const target = new T.Object3D(); target.position.set(...center); rig.add(target);
  const sun = new T.DirectionalLight("#ffdfb4", 4.3); sun.position.copy(SUN).multiplyScalar(1.7).add(target.position); sun.target = target; sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 24, bottom: -18, near: 0.2, far: 75 }); sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.setScalar(4096); sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.0002; sun.shadow.radius = 2; rig.add(sun);
  const bounce = new T.DirectionalLight("#ffe9cf", 0.75); bounce.position.set(5, 2, 14).add(target.position); bounce.target = target; rig.add(bounce);   // light thrown back by the sunny ground: faces and undersides stay readable in shade

  const surface = (kind: MaterialKind, tint: string, o: T.MeshStandardMaterialParameters = {}) => {
    const key = kind + tint + JSON.stringify(o);
    if (!mats.has(key)) mats.set(key, new T.MeshStandardMaterial({ ...materialMaps(kind), color: tint, roughness: 1, normalScale: new T.Vector2(0.7, 0.7), ...o }));
    return mats.get(key)!;
  };
  // river: dark, clear of paint; the ripples are a normal map that drifts, the colour is the sky's reflection
  const N = 256, wave = (x: number, y: number) => fbm(x / N, y / N, 5, 9, 3, 5), ripples = canvasTex(N, N, (g) => {
    const im = g.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (wave(x + 1, y) - wave(x - 1, y)) * 9, dy = (wave(x, y + 1) - wave(x, y - 1)) * 9, l = Math.hypot(dx, dy, 1); im.data.set([(-dx / l + 1) * 127, (dy / l + 1) * 127, (1 / l + 1) * 127, 255], (y * N + x) * 4); }
    g.putImageData(im, 0, 0);
  }, [9, 9]);
  ripples.colorSpace = T.NoColorSpace; trash.push(ripples);
  const water = new T.MeshStandardMaterial({ color: "#24443f", roughness: 0.09, metalness: 0.12, normalMap: ripples, normalScale: new T.Vector2(0.55, 0.55), envMapIntensity: 1.25 }); trash.push(water);

  /** grass blades over a rectangle x0..x1, z0..z1 at height y; `skip` keeps doorsteps and paths bare */
  const grass = ([x0, x1, z0, z1]: number[], y: number, density = 110, skip: (x: number, z: number) => boolean = () => false) => {
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute([-0.028, 0, 0, 0.028, 0, 0, -0.018, 0.5, 0.06, 0.018, 0.5, 0.06, 0, 1, 0.24], 3));
    geo.setAttribute("normal", new T.Float32BufferAttribute([0, 0.8, 0.6, 0, 0.8, 0.6, 0, 0.9, 0.4, 0, 0.9, 0.4, 0, 1, 0.2], 3)); geo.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
    const n = Math.floor((x1 - x0) * (z1 - z0) * density), m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.75 }), mesh = new T.InstancedMesh(geo, m, n), c = new T.Color(), e = new T.Euler(), q = new T.Quaternion(), M = new T.Matrix4();
    let k = 0;
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0) * hash(i, 1, 1), z = z0 + (z1 - z0) * hash(i, 2, 1), clump = fbm(((x * 0.08) % 1 + 1) % 1, ((z * 0.08) % 1 + 1) % 1, 8, 8, 4, 2);
      if (skip(x, z) || clump < 0.3) continue;
      const s = (0.16 + 0.34 * hash(i, 3, 1)) * (0.5 + clump); q.setFromEuler(e.set((hash(i, 4, 1) - 0.5) * 0.7, hash(i, 5, 1) * 6.3, 0));
      mesh.setMatrixAt(k, M.compose(new T.Vector3(x, y, z), q, new T.Vector3(1, s, s))); mesh.setColorAt(k++, c.set(["#5f7a34", "#758c3c", "#4c6a2c", "#97994f"][(hash(i, 6, 1) ** 1.5 * 4) | 0]).multiplyScalar(0.7 + 0.6 * clump));
    }
    mesh.count = k; mesh.receiveShadow = true; mesh.frustumCulled = false; trash.push(geo, m); return mesh;
  };
  return {
    rig, env: env.texture, haze: HAZE, surface, water, grass,
    update(camera: T.Camera, t: number) { camera.getWorldPosition(sky.position); sky.material.uniforms.t.value = t; ripples.offset.set(t * 0.012, t * 0.03); },
    dispose() { rig.removeFromParent(); sun.shadow.dispose(); mats.forEach((m) => m.dispose()); trash.forEach((x) => x.dispose()); },
  };
}

/** a soft additive glow for a lamp or a headlight; list it in the lens's `hide` */
export const glow = (color: string, power = 1) => new T.Sprite(new T.SpriteMaterial({ color, map: canvasTex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.18, "rgba(255,255,255,.5)"); r.addColorStop(0.5, "rgba(255,255,255,.12)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
}), blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: power, fog: false }));

/** the hours without the sun of `createOutdoor`. `env`, `envPower`, `exposure`, `haze` and `fog` go to the scene and the lens, `fill` to `look.fill.value` (the people's own light). */
export const HOURS = {
  night: { top: "#050b22", mid: "#122251", low: "#2c4272", stars: 1, sun: "#a9c2ff", power: 1.7, dir: [-13, 20, 16], hemi: ["#7c98e6", "#2c2a38", 1.05], haze: "#22355f", fog: 0.0075, envPower: 0.75, exposure: 1.5, bounce: 0.5, fill: 0.24 },
  dawn: { top: "#3d6fae", mid: "#e8a78e", low: "#ffd9a8", stars: 0, sun: "#ffc08a", power: 2.6, dir: [-17, 9, 15], hemi: ["#ffdcc8", "#7a6a66", 0.95], haze: "#f0c3a8", fog: 0.008, envPower: 0.6, exposure: 1.05, bounce: 0.25, fill: 0.14 },
} as const;
export function createSky(gl: T.WebGLRenderer, hour: keyof typeof HOURS) {
  const o = HOURS[hour], rig = new T.Group(), dir = new T.Vector3(...o.dir).normalize();
  const dome = new T.Mesh(new T.SphereGeometry(70, 48, 32), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new T.Color(o.top) }, mid: { value: new T.Color(o.mid) }, low: { value: new T.Color(o.low) }, stars: { value: o.stars }, moon: { value: new T.Vector3(0.42, 0.4, -0.82).normalize() }, t: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec3 d; uniform vec3 top,mid,low,moon; uniform float stars,t;
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(low,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.15,.8,y));
        vec2 s=vec2(atan(v.x,v.z)*44.,v.y*60.),g=fract(s)-.5; float r=h(floor(s)); c+=stars*step(.93,r)*smoothstep(.16,.0,length(g-(vec2(h(floor(s)+3.),h(floor(s)+7.))-.5)*.6))*smoothstep(.06,.3,y)*(.7+.3*sin(t*2.+r*90.));
        float m=distance(v,moon); c+=stars*(vec3(1.,.95,.82)*smoothstep(.075,.068,m)*(.82+.18*n(v.xy*34.))+vec3(.34,.42,.7)*.42*exp(-m*7.));
        vec2 p=v.xz/(y+.2)*1.3+t*.006; float cl=smoothstep(.52,.86,.6*n(p)+.4*n(p*2.3)); c=mix(c,mix(low,vec3(1.),.12+.2*(1.-stars)),cl*.4*smoothstep(.03,.25,y)); gl_FragColor=vec4(c,1.); }` }));
  dome.frustumCulled = false; dome.renderOrder = -10; rig.add(dome);                  // first, so a block further off than the dome is never painted over
  const pm = new T.PMREMGenerator(gl), probe = new T.Scene(); probe.add(dome.clone()); const env = pm.fromScene(probe, 0.02, 0.1, 100); pm.dispose();
  const target = new T.Object3D(), sun = new T.DirectionalLight(o.sun, o.power); sun.target = target; sun.castShadow = true; sun.shadow.mapSize.setScalar(4096); sun.shadow.normalBias = 0.05; sun.shadow.bias = -0.0003;
  const bounce = new T.DirectionalLight("#ffe2c8", o.bounce); bounce.target = target;   // warm light from high above the lens: walls keep their paint, and no window shines back
  rig.add(target, sun, bounce, new T.HemisphereLight(...(o.hemi as unknown as [string, string, number])));
  return {
    ...o, rig, env: env.texture,
    /** `at` is what the lens looks at, `reach` half the width of the ground whose shadows it sees (26 for a street, 100 from the air) */
    update(camera: T.Camera, t: number, at: [number, number, number] = [0, 0, 0], reach = 26) {
      camera.getWorldPosition(dome.position); dome.material.uniforms.t.value = t; target.position.set(at[0], 0, at[2]); camera.getWorldPosition(bounce.position); bounce.position.y += 9; sun.position.copy(dir).multiplyScalar(110).add(target.position);
      Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 240 }); sun.shadow.camera.updateProjectionMatrix();
    },
    dispose() { rig.removeFromParent(); sun.shadow.dispose(); env.dispose(); dome.geometry.dispose(); dome.material.dispose(); },
  };
}

/** the lens: 4x antialiasing, shade where surfaces meet, a slight blur behind the subject, film tone. `focus()` gives the subject's distance;
 *  `hide` lists the glows, light cones and mist: they are left out of the depth passes, or they print dark shapes into the shade and the blur.
 *  `bloom` = [strength, radius, threshold] lets a flame or a lamp bleed light; off when not given. */
export const OutdoorLens: React.FC<{ focus: () => number; blur?: number; ao?: number; exposure?: number; hide?: T.Object3D[]; maxblur?: number; bloom?: [number, number, number] }> = ({ focus, blur = 1, ao = 0.85, exposure = 1.02, hide, maxblur = 0.006, bloom }) => {
  const { gl, scene, camera, size } = useThree();
  const fx = useMemo(() => {
    const r = gl.getPixelRatio(), composer = new EffectComposer(gl, new T.WebGLRenderTarget(size.width * r, size.height * r, { type: T.HalfFloatType, samples: 4 }));
    const g = new GTAOPass(scene, camera, size.width, size.height); g.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.4, scale: 1.15, samples: 16 }); g.blendIntensity = ao;
    const bokeh = new BokehPass(scene, camera, { focus: 5, aperture: 0.001, maxblur });
    if (hide) for (const p of [g, bokeh]) {
      const render = p.render.bind(p) as (...a: unknown[]) => void;
      (p as { render: unknown }).render = (...a: unknown[]) => { const was = hide.map((o) => o.visible); hide.forEach((o) => (o.visible = false)); render(...a); hide.forEach((o, i) => (o.visible = was[i])); };
    }
    for (const p of [new RenderPass(scene, camera), g, bokeh, ...(bloom ? [new UnrealBloomPass(new T.Vector2(size.width, size.height), ...bloom)] : []), new OutputPass()]) composer.addPass(p);
    composer.setPixelRatio(r); composer.setSize(size.width, size.height); return { composer, bokeh };
  }, [gl, scene, camera, size.width, size.height, ao, hide, maxblur, bloom]);
  useLayoutEffect(() => { const was = [gl.toneMapping, gl.toneMappingExposure] as const; gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = exposure; return () => { [gl.toneMapping, gl.toneMappingExposure] = was; }; }, [gl, exposure]);
  useLayoutEffect(() => () => { fx.composer.passes.forEach((p) => p.dispose()); fx.composer.dispose(); }, [fx]);
  useFrame(() => { const d = focus(), u = fx.bokeh.uniforms as Record<string, { value: number }>; u.focus.value = d; u.aperture.value = (0.0009 / Math.max(1, d / 6)) * blur; fx.composer.render(); }, 1);
  return null;
};
