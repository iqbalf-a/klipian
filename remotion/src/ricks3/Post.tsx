/* Post-processing for the ricks3 set (2026-11-30): a copy of RicksPost (src/ricks/kit.tsx, which stays untouched for the old videos) with the knobs the new set needs.
   The world is rendered WITHOUT the people (they are on the CAST layer), so depth of field, AO and bloom see only the world: the blur comes from the world depth
   alone and there is no sharp box around a person. Then the world's depth is written again (colour off) and the CAST layer is drawn sharp on top with the depth test:
   a prop in front hides legs, the white heads get no bloom or blur. */
import React, { useLayoutEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { CAST, type Cam } from "./core.ts";

const DEPTH_ONLY = new THREE.MeshBasicMaterial({ colorWrite: false });
export const Post: React.FC<{ cam: Cam; ao?: number; bloom?: number; blur?: number; exposure?: number; sat?: number; contrast?: number; focus?: number; toon?: boolean }> = ({ cam, ao = 0.3, bloom = 0.15, blur = 1, exposure = 1, sat = 1.28, contrast = 1.08, focus, toon }) => {
  if (toon) { bloom = 0.04; blur = 0.2; sat = 1.08; contrast = 1.0; }   // cartoon look test: weak DOF, no ACES, a light grade
  const { gl, scene, camera, size } = useThree();
  useLayoutEffect(() => { gl.toneMapping = toon ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping; gl.toneMappingExposure = exposure; }, [gl, exposure, toon]);
  const fx = useMemo(() => {
    const composer = new EffectComposer(gl);
    const bokeh = new BokehPass(scene, camera, { focus: 5, aperture: 0.002, maxblur: 0.012 });
    composer.addPass(new RenderPass(scene, camera));
    if (ao > 0) { const g = new GTAOPass(scene, camera, size.width, size.height); g.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.5, thickness: 1.2, scale: 1, samples: 16 }); g.blendIntensity = ao; composer.addPass(g); }
    composer.addPass(bokeh);
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.width, size.height), bloom, 0.5, 1.6));   // threshold 1.6: only the light sources glow
    composer.addPass(new OutputPass());
    // the cartoon grade, after the tone mapping (display values): saturation and a little contrast
    composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, sat: { value: sat }, con: { value: contrast } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform sampler2D tDiffuse; uniform float sat; uniform float con; varying vec2 vUv; void main(){ vec4 c=texture2D(tDiffuse,vUv); float l=dot(c.rgb,vec3(.2126,.7152,.0722)); vec3 g=mix(vec3(l),c.rgb,sat); g=(g-.5)*con+.5; gl_FragColor=vec4(clamp(g,0.,1.),c.a); }" }));
    return { composer, bokeh };
  }, [gl, scene, camera, size.width, size.height, bloom, ao, sat, contrast]);
  useLayoutEffect(() => { fx.composer.setPixelRatio(gl.getPixelRatio()); fx.composer.setSize(size.width, size.height); return () => fx.composer.dispose(); }, [fx, gl, size.width, size.height]);
  useFrame(() => {
    const d = focus ?? cam.pos.distanceTo(cam.look), u = fx.bokeh.uniforms as Record<string, { value: number }>;
    u.focus.value = d; u.aperture.value = (0.0016 + 0.012 / (d + 1.5)) * blur;   // a closer camera blurs the background more, like a real lens
    camera.layers.set(0); fx.composer.render();
    gl.autoClear = false; gl.clearDepth();
    const bg = scene.background; scene.background = null;
    const su = gl.shadowMap.autoUpdate; gl.shadowMap.autoUpdate = false;
    const hidden: THREE.Object3D[] = [], ov = scene.overrideMaterial;
    scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (o.visible && ((o as THREE.Points).isPoints || (o as THREE.Sprite).isSprite || (o as THREE.Line).isLine || (m && (m.transparent || m.alphaTest > 0)))) { o.visible = false; hidden.push(o); } });
    scene.overrideMaterial = DEPTH_ONLY; gl.render(scene, camera); scene.overrideMaterial = ov; hidden.forEach((o) => { o.visible = true; });
    gl.shadowMap.autoUpdate = su;
    camera.layers.set(CAST); gl.render(scene, camera);
    scene.background = bg; camera.layers.set(0); gl.autoClear = true;
  }, 1);
  return null;
};
