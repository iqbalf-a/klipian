/* The lens of this video: the approved Soft 3D one (src/blocky/outdoor.tsx OutdoorLens: antialiasing, shade where surfaces meet, a slight blur behind the subject, film tone)
   with one thing more for a night set: light cones, glows and mist (`soft`) stay out of the depth passes, or they would print dark shapes into the shade and the blur. */
import React, { useLayoutEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { soft } from "./world.ts";

const without = (pass: GTAOPass | BokehPass) => {
  const render = pass.render.bind(pass) as (...a: unknown[]) => void;
  (pass as { render: unknown }).render = (...a: unknown[]) => { const was = soft.map((o) => o.visible); soft.forEach((o) => (o.visible = false)); render(...a); soft.forEach((o, i) => (o.visible = was[i])); };
  return pass;
};
export const Lens: React.FC<{ focus: number; exposure: number; blur: number }> = ({ focus, exposure, blur }) => {
  const { gl, scene, camera, size } = useThree();
  const fx = useMemo(() => {
    const r = gl.getPixelRatio(), composer = new EffectComposer(gl, new THREE.WebGLRenderTarget(size.width * r, size.height * r, { type: THREE.HalfFloatType, samples: 4 }));
    const g = new GTAOPass(scene, camera, size.width, size.height); g.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.4, scale: 1.15, samples: 16 }); g.blendIntensity = 0.85;
    const bokeh = new BokehPass(scene, camera, { focus: 5, aperture: 0.001, maxblur: 0.005 });
    for (const p of [new RenderPass(scene, camera), without(g), without(bokeh), new OutputPass()]) composer.addPass(p);
    composer.setPixelRatio(r); composer.setSize(size.width, size.height); return { composer, bokeh };
  }, [gl, scene, camera, size.width, size.height]);
  useLayoutEffect(() => () => { fx.composer.passes.forEach((p) => p.dispose()); fx.composer.dispose(); }, [fx]);
  useFrame(() => { const u = fx.bokeh.uniforms as Record<string, { value: number }>; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = exposure; u.focus.value = focus; u.aperture.value = (0.0008 / Math.max(1, focus / 6)) * blur; fx.composer.render(); }, 1);
  return null;
};
