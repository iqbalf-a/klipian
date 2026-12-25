/* The ricks3 cartoon set look (B87, ian 2026-12-01: the set read too real). `look` of a scene (default "toon-line"; "v1" = the old set, nothing here runs):
     "v1"        the pre-B87 realistic set (PBR, ACES, AO, grain textures): only the videos made before B87 pin it
     "toon"      A: toon materials (3 shade steps), flat textures, brighter palette, no ACES / AO / vignette, weak DOF
     "toon-line" B: A + dark outlines on the world (inverted hull, constant screen width), never on the people
     "toon-flat" C: B with ONE shade step (flat colour, the cast shadows stay)
   <Toonify> walks the world group once per mounted mesh: a standard material becomes a toon material (colour pushed to a brighter, more saturated value, map replaced by a
   flattened copy), and for B and C a hull is added. The people are meshBasic billboards and are never touched. */
import React, { useLayoutEffect, useRef } from "react";
import * as THREE from "three";

export type Look = "v1" | "toon" | "toon-line" | "toon-flat" | "rich" | "ink";   // "rich": real-looking materials made in code (pbr.tsx, proctex.ts; B99, B105)
/** B99: the default look of every ricks3 scene is "rich" (materials made in code, pbr.tsx and proctex.ts, B105); "toon-line" is the B87 cartoon set (alasan-ilmiah pins it),
    "v1" the pre-B87 realistic set (es balok, telur pin it) */
export const DEFAULT_LOOK: Look = "rich";
export const OUTLINE = "#2a2238", OUTLINE_PX = 4;

const stepMap = (steps: number[]) => { const d = new Uint8Array(steps.flatMap((v) => [v, v, v, 255])), t = new THREE.DataTexture(d, steps.length, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; };
const MAP3 = stepMap([150, 215, 255]), MAP1 = stepMap([255]);

// a flattened copy of a painted texture: a small blur takes the grain and flecks out, then 6 levels per channel and a saturation push
const flatCache = new WeakMap<object, THREE.Texture>();
const flatten = (tex: THREE.Texture): THREE.Texture => {
  const hit = flatCache.get(tex); if (hit) return hit;
  const src = tex.image as HTMLCanvasElement | undefined;
  if (!src || !(src as HTMLCanvasElement).getContext || !(tex as THREE.CanvasTexture).isCanvasTexture) return tex;
  const w = src.width, h = src.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const c = cv.getContext("2d")!; c.drawImage(src, 0, 0);
  // edge-preserving smoothing (grain, flecks, stains go; text, plank lines and bold edges stay), then 5 levels per channel and a saturation push
  const d = c.getImageData(0, 0, w, h), R = Math.max(2, Math.round(w / 128)), TH = 120;
  let a = d.data, b = new Uint8ClampedArray(a.length);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4; let r = 0, g = 0, bl = 0, n = 0;
      for (let dy = -R; dy <= R; dy += 1) { const yy = (y + dy + h) % h; for (let dx = -R; dx <= R; dx += 1) { const j = (yy * w + ((x + dx + w) % w)) * 4; if (Math.abs(a[j] - a[i]) + Math.abs(a[j + 1] - a[i + 1]) + Math.abs(a[j + 2] - a[i + 2]) < TH) { r += a[j]; g += a[j + 1]; bl += a[j + 2]; n++; } } }
      b[i] = r / n; b[i + 1] = g / n; b[i + 2] = bl / n; b[i + 3] = a[i + 3];
    }
    [a, b] = [b, a];
  }
  const L = 5;
  for (let i = 0; i < a.length; i += 4) {
    const l = 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2];
    for (let k = 0; k < 3; k++) { const v = Math.min(255, l + (a[i + k] - l) * 1.25); a[i + k] = Math.round((v / 255) * L) * (255 / L); }
  }
  c.putImageData(new ImageData(a, w, h), 0, 0);
  const out = new THREE.CanvasTexture(cv); out.colorSpace = tex.colorSpace; out.wrapS = tex.wrapS; out.wrapT = tex.wrapT; out.repeat.copy(tex.repeat); out.anisotropy = 8;
  flatCache.set(tex, out); return out;
};

const pop = (col: THREE.Color) => { const hsl = { h: 0, s: 0, l: 0 }; col.getHSL(hsl); return col.setHSL(hsl.h, Math.min(1, hsl.s * 1.18 + 0.04), Math.min(0.9, hsl.l * 1.06 + 0.02)); };
const toonCache = new WeakMap<THREE.Material, THREE.Material>();
const toToon = (m: THREE.MeshStandardMaterial, map: THREE.Texture): THREE.Material => {
  const hit = toonCache.get(m); if (hit) return hit;
  const t = new THREE.MeshToonMaterial({ color: pop(m.color.clone()), map: m.map ? flatten(m.map) : null, gradientMap: map, side: m.side, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity });
  toonCache.set(m, t); return t;
};

const hullMaterial = (w: number, h: number) => {
  const m = new THREE.MeshBasicMaterial({ color: OUTLINE, side: THREE.BackSide, fog: false });
  m.customProgramCacheKey = () => "ricks3-hull";   // else three reuses the plain basic program and the push is lost
  m.onBeforeCompile = (s) => {
    s.uniforms.uPx = { value: new THREE.Vector2(OUTLINE_PX * 2 / w, OUTLINE_PX * 2 / h) };
    s.vertexShader = "uniform vec2 uPx;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n  vec2 hn = (projectionMatrix * vec4(normalMatrix * normal, 0.0)).xy; gl_Position.xy += normalize(hn + 1e-6) * uPx * gl_Position.w;");
  };
  return m;
};

export const Toonify: React.FC<{ look: Look; children: React.ReactNode }> = ({ look, children }) => {
  const g = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const step = look === "toon-flat" ? MAP1 : MAP3, hull = look !== "toon", hm = hull ? hullMaterial(1080, 1920) : null;
    g.current?.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || mesh.userData.toon) return;
      mesh.userData.toon = true;
      const m = mesh.material as THREE.Material;
      if (!(m as THREE.MeshStandardMaterial).isMeshStandardMaterial) return;
      mesh.material = toToon(m as THREE.MeshStandardMaterial, step);
      const geo = mesh.geometry, type = geo.type;
      if (!hull || (mesh as THREE.InstancedMesh).isInstancedMesh || m.transparent || type === "PlaneGeometry" || type === "CircleGeometry") return;
      geo.computeBoundingSphere(); if ((geo.boundingSphere?.radius ?? 0) > 30) return;
      const h = new THREE.Mesh(geo, hm!); h.userData.toon = true; h.renderOrder = -1; mesh.add(h);
    });
  });
  return <group ref={g}>{children}</group>;
};

/** "ink" (B190): the rich set (made materials, sun, sky light) with its sunlight in three clear steps and a thin ink line round every solid thing.
    The line is thinner far away and always thinner than the people's own outline, so the people stay in front. */
const INK_PX = 3.8;
const inkHull = () => {
  const m = new THREE.MeshBasicMaterial({ color: "#2b1d1a", side: THREE.BackSide });
  m.customProgramCacheKey = () => "ricks3-ink";
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
      vec2 hn = (projectionMatrix * vec4(normalMatrix * normal, 0.0)).xy; float px = ${INK_PX.toFixed(1)} * clamp(5.0 / gl_Position.w, 0.4, 1.0);
      gl_Position.xy += normalize(hn + 1e-6) * px * vec2(2.0 / 1080.0, 2.0 / 1920.0) * gl_Position.w;`);
  };
  return m;
};
const stepped = (m: THREE.MeshStandardMaterial) => {
  if (m.userData.ink) return; m.userData.ink = true;
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r);
    s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
      { float lit = dot(reflectedLight.directDiffuse, vec3(1.)) / max(dot(diffuseColor.rgb, vec3(1.)) * (1. - metalness), .02);
        float band = .26 * smoothstep(.06, .20, lit) + .50 * smoothstep(.29, .47, lit);
        reflectedLight.directDiffuse = diffuseColor.rgb * (1. - metalness) * band * vec3(1.03, .97, .84); }`);
  };
  m.customProgramCacheKey = () => key + "|ink"; m.needsUpdate = true;
};
let HULL: THREE.Material | null = null;
export const Inkify: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const g = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    g.current?.traverse((o) => {
      const mesh = o as THREE.Mesh, m = mesh.material as THREE.MeshStandardMaterial;
      if (!mesh.isMesh || mesh.userData.inked || !m?.isMeshStandardMaterial) return;
      stepped(m); const geo = mesh.geometry;
      if ((mesh as THREE.InstancedMesh).isInstancedMesh || mesh.userData.underfoot || mesh.userData.noLine || m.transparent || /Plane|Circle|Shape/.test(geo.type)) return;
      geo.computeBoundingSphere(); if ((geo.boundingSphere?.radius ?? 0) > 30) return;
      const h = new THREE.Mesh(geo, HULL ??= inkHull()); h.userData.inked = true; mesh.userData.inked = true; mesh.add(h);
    });
    // a part whose geometry is rebuilt every frame (the carpet's fold) keeps its line
    g.current?.traverse((o) => { const h = o as THREE.Mesh, p = o.parent as THREE.Mesh; if (HULL && h.material === HULL) { h.geometry = p.geometry; h.visible = !(p.material as THREE.Material).transparent; } });
  });
  return <group ref={g}>{children}</group>;
};
