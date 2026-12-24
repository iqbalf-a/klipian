// Real daylight and ground for Soft 3D sets (DESIGN-blocky.md 14 "Buildings" and "Daylight and ground"): a sky that lights the set, one strong sun,
// shade in the gaps (AO), a lens, and surfaces with height. All in code (B105); the material maps are ricks3's proctex.
import React, { useLayoutEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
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

/** the lens: 4x antialiasing, shade where surfaces meet, a slight blur behind the subject, film tone. `focus()` gives the subject's distance. */
export const OutdoorLens: React.FC<{ focus: () => number; blur?: number; ao?: number; exposure?: number }> = ({ focus, blur = 1, ao = 0.85, exposure = 1.02 }) => {
  const { gl, scene, camera, size } = useThree();
  const fx = useMemo(() => {
    const r = gl.getPixelRatio(), composer = new EffectComposer(gl, new T.WebGLRenderTarget(size.width * r, size.height * r, { type: T.HalfFloatType, samples: 4 }));
    const g = new GTAOPass(scene, camera, size.width, size.height); g.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.4, scale: 1.15, samples: 16 }); g.blendIntensity = ao;
    const bokeh = new BokehPass(scene, camera, { focus: 5, aperture: 0.001, maxblur: 0.006 });
    for (const p of [new RenderPass(scene, camera), g, bokeh, new OutputPass()]) composer.addPass(p);
    composer.setPixelRatio(r); composer.setSize(size.width, size.height); return { composer, bokeh };
  }, [gl, scene, camera, size.width, size.height, ao]);
  useLayoutEffect(() => { const was = [gl.toneMapping, gl.toneMappingExposure] as const; gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = exposure; return () => { [gl.toneMapping, gl.toneMappingExposure] = was; }; }, [gl, exposure]);
  useLayoutEffect(() => () => { fx.composer.passes.forEach((p) => p.dispose()); fx.composer.dispose(); }, [fx]);
  useFrame(() => { const d = focus(), u = fx.bokeh.uniforms as Record<string, { value: number }>; u.focus.value = d; u.aperture.value = (0.0009 / Math.max(1, d / 6)) * blur; fx.composer.render(); }, 1);
  return null;
};
