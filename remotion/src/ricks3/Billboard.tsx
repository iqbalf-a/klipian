/* Ricks flat 2D person as a billboard in a three.js set (2026-11-30). The person is drawn by src/ricks3/draw.ts onto a canvas texture on a plane
   that turns its face to the camera (yaw only, so it never leans back; seen from above or below it is stretched in height instead, B104, so it is never squashed). It lives on the CAST layer: RicksPost draws the world first (depth, AO, bloom),
   then writes the world's depth and draws this layer on top, so a prop or the ground in front hides the legs and the white head gets no bloom halo.
   The shadow is a second plane on the ground: the card's four corners are projected along the sun direction onto the floor and the plane is textured
   with a blurred copy of the same silhouette (a real shadow of a standing flat person, long and soft, not a circle).
   The head's shading crescent comes from the same sun, projected into the screen plane of the current camera.
   B118 (people lit by the set, learned from RicksClips3000): the card is tone mapped, fogged and graded like the world (the same saturation and contrast as
   Post's grade pass), it darkens to a cool shade when the set stands between it and the sun (rays from the head, chest, hips and shins to the sun against the
   meshes that cast shadows), a soft contact blob sits under the soles, and the long shadow is cast onto the floor, not onto the card's lowered origin. */
import React, { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CAST, cardStretch, type Cam } from "./core.ts";
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** B162: the people's shadow and blob lie this far above the floor: over any ground slab (a yard, a lane, a paved apron, tops up to 2.5 cm); at 1.2 cm a 1.4 to 2.2 cm slab hid them and they showed through in dashes */
export const SHADOW_LIFT = 0.03;
import { drawPerson, type Face, type Person, type Pose } from "./draw.ts";

export const BB = { w: 4, h: 3.95, headY: 1.3, feetY: 3.84 };   // canvas size in head widths, the head centre and the soles measured from the top (1.3 above the head: a chef hat or a top hat is not cut)

/** the sun direction (unit, towards the sun) as a 2D light for drawHead: right and down on the screen of camera `cam` */
export function screenLight(cam: Cam, sun: THREE.Vector3) {
  const f = cam.look.clone().sub(cam.pos).normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f);
  const x = sun.dot(r), y = -sun.dot(u), n = Math.hypot(x, y) || 1;
  return { x: x / n, y: y / n };
}

/** B118 a: the card's grade, injected after the fog like Post's grade pass after the tone mapping (display values) */
function gradedCard(sat: number, con: number) {
  const m = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.gSat = { value: sat }; sh.uniforms.gCon = { value: con };
    sh.fragmentShader = "uniform float gSat; uniform float gCon;\n" + sh.fragmentShader.replace("#include <fog_fragment>", "#include <fog_fragment>\n  { float gLum = dot(gl_FragColor.rgb, vec3(.2126, .7152, .0722)); gl_FragColor.rgb = clamp((mix(vec3(gLum), gl_FragColor.rgb, gSat) - .5) * gCon + .5, 0., 1.); }");
  };
  m.customProgramCacheKey = () => `card-grade-${sat}-${con}`;
  return m;
}
/** B118 c: the soft dark blob under the soles (the ground in contact), one texture for every card */
let blobTex: THREE.CanvasTexture | null = null;
function contactBlob() {
  if (blobTex) return blobTex;
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d")!, g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.45, "rgba(255,255,255,.7)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  return (blobTex = new THREE.CanvasTexture(cv));
}
/** B118 b: the card in full sun is white (the texture as drawn), in the set's shade this cool grey */
export const CARD_SHADE = new THREE.Color(0.6, 0.63, 0.71);
/** B126: at night the card is lit by the set's lamps and fires, not the moon: one warm, dimmer colour, no moon shade */
export const NIGHT_CARD = new THREE.Color(0.62, 0.53, 0.43);
const ray = new THREE.Raycaster(), UP = new THREE.Vector3(0, 1, 0);
ray.far = 15;   // a house further than this would not reach the shadow map's box either (Scene: +-10 m)

export const Billboard: React.FC<{ pos: THREE.Vector3; person: Person; face: Face; pose: Pose; cam: Cam; sun: THREE.Vector3; W?: number; px?: number; shadow?: number; near?: [number, number, number]; grade?: [number, number]; floor?: number; sole?: number; night?: boolean; /** B210: a small dark contact shadow */ contact?: boolean }> = ({ night = false, contact = false, pos, person, face, pose, cam, sun, W = 0.5, px = 170, shadow = 0.55, near, grade = [1, 1], floor = 0, sole = pos.y }) => {
  const cw = Math.round(BB.w * px), ch = Math.round(BB.h * px);
  const res = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
    const sc = document.createElement("canvas"); sc.width = cw; sc.height = ch;
    const ac = document.createElement("canvas"); ac.width = cw; ac.height = ch;
    const tex = new THREE.CanvasTexture(cv), stex = new THREE.CanvasTexture(sc), atex = new THREE.CanvasTexture(ac);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; stex.colorSpace = THREE.SRGBColorSpace; atex.colorSpace = THREE.SRGBColorSpace; atex.anisotropy = 8;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(12), 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2));
    geo.setIndex([0, 2, 1, 2, 3, 1]);
    return { cv, sc, ac, tex, stex, atex, geo };
  }, [cw, ch]);
  const mats = useMemo(() => { const card = gradedCard(...grade), arms = gradedCard(...grade); card.map = res.tex; arms.map = res.atex; return { card, arms }; }, [res, grade[0], grade[1]]);
  // B118 b: how much of the body the sun reaches, on this frame's set (before Post renders it)
  useFrame(({ scene }) => {
    if (night) { mats.card.color.copy(NIGHT_CARD); mats.arms.color.copy(NIGHT_CARD); return; }
    scene.updateMatrixWorld();
    const casters: THREE.Object3D[] = [];
    scene.traverseVisible((o) => { const m = o as THREE.Mesh, mt = m.material as THREE.Material; if (m.isMesh && m.castShadow && !m.userData.underfoot && !Array.isArray(mt) && mt.opacity > 0.3) casters.push(m); });
    const side = new THREE.Vector3(cam.pos.x - pos.x, 0, cam.pos.z - pos.z).normalize().cross(UP).multiplyScalar(0.25 * W);
    const at = (dy: number, s = 0, from = pos.y) => new THREE.Vector3(pos.x, from + dy, pos.z).addScaledVector(side, s);
    const pts: [THREE.Vector3, number][] = [[at(2.54 * W), 0.3], [at(1.75 * W, -1), 0.2], [at(1.75 * W, 1), 0.2], [at(1.25 * W), 0.15], [at(0.3 * W, 0, sole), 0.15]];
    let lit = 0; for (const [p, w] of pts) { ray.set(p, sun); if (!ray.intersectObjects(casters, false).length) lit += w; }
    mats.card.color.copy(CARD_SHADE).lerp(new THREE.Color(1, 1, 1), lit); mats.arms.color.copy(mats.card.color);
  }, 0);
  // paint the person, then a blurred copy of the silhouette for the shadow
  const c = res.cv.getContext("2d")!; c.clearRect(0, 0, cw, ch);
  drawPerson(c, cw / 2, BB.headY * px, px, person, face, pose, screenLight(cam, sun));
  res.tex.needsUpdate = true;
  // B102: the hands on a prop: the arms again on a copy of the card scaled about the camera (the same image on screen) to just in front of the prop,
  // so a pot or a counter nearer than the body never cuts the arm that reaches into it, while the body stays behind them
  let pull = 1;
  if (near) {
    const f = cam.look.clone().sub(cam.pos).normalize(), dP = pos.clone().sub(cam.pos).dot(f), dT = new THREE.Vector3(...near).sub(cam.pos).dot(f) - 0.22;
    pull = Math.min(1, Math.max(0.3, dT / dP));
    const a = res.ac.getContext("2d")!; a.clearRect(0, 0, cw, ch); drawPerson(a, cw / 2, BB.headY * px, px, person, face, pose, screenLight(cam, sun), true); res.atex.needsUpdate = true;
  }
  const s = res.sc.getContext("2d")!; s.clearRect(0, 0, cw, ch); s.filter = `blur(${Math.max(2, Math.round(px * 0.035))}px)`; s.drawImage(res.cv, 0, 0); s.filter = "none"; res.stex.needsUpdate = true;
  // yaw towards the camera, and the shadow corners on the floor
  const yaw = Math.atan2(cam.pos.x - pos.x, cam.pos.z - pos.z), ys = Math.atan2(sun.x, sun.z), cosS = Math.cos(ys), sinS = Math.sin(ys);   // the shadow caster is turned to the sun, so its shadow is never edge-on (a flat card in the sun's plane would cast a line)
  const k = cardStretch(cam, pos.x, pos.y, pos.z, W), hw = (BB.w * W) / 2, wh = BB.h * W, bottom = (BB.h - BB.feetY) * W;   // the card's bottom edge sits `bottom` below the soles
  const corner = (sx: number, sy: number) => {
    const y = pos.y - bottom + sy * wh;
    const wx = pos.x + sx * hw * cosS, wz = pos.z - sx * hw * sinS;
    const k = (y - floor - SHADOW_LIFT) / sun.y;   // slide along the sun direction down to the floor (B118: the floor, not the card's origin, which a crouch lowers below it; not clamped, so the soles land on the feet)
    return [wx - sun.x * k, floor + SHADOW_LIFT, wz - sun.z * k];
  };
  const P = [corner(-1, 1), corner(1, 1), corner(-1, 0), corner(1, 0)].flat();
  const air = Math.max(0, sole - floor), blobR = (contact ? 0.7 : 1) * W * (0.55 + 0.3 * clamp01((sole - pos.y) / W / 0.6));   // a crouch or a sit spreads the blob
  (res.geo.attributes.position as THREE.BufferAttribute).set(P); res.geo.attributes.position.needsUpdate = true; res.geo.computeBoundingSphere();
  return (
    <>
      <group position={[pos.x, pos.y, pos.z]} rotation={[0, yaw, 0]} scale={[1, k, 1]}>
        <mesh position={[0, wh / 2 - bottom, 0]} layers={CAST} renderOrder={5}>
          <planeGeometry args={[BB.w * W, BB.h * W]} />
          <primitive object={mats.card} attach="material" />
        </mesh>
      </group>
      {near && pull < 1 && (
        <group position={cam.pos.clone().add(pos.clone().sub(cam.pos).multiplyScalar(pull)).toArray()} rotation={[0, yaw, 0]} scale={[pull, pull * k, pull]}>
          <mesh position={[0, wh / 2 - bottom, 0]} layers={CAST} renderOrder={6}>
            <planeGeometry args={[BB.w * W, BB.h * W]} />
            <primitive object={mats.arms} attach="material" />
          </mesh>
        </group>
      )}
      <mesh geometry={res.geo} renderOrder={1}>
        <meshBasicMaterial map={res.stex} color="#140a24" transparent opacity={shadow * clamp01(1 - air / 3)} depthWrite={false} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
      </mesh>
      {air < 0.3 && (
        <mesh position={[pos.x, floor + SHADOW_LIFT + 0.002, pos.z]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[blobR * 2, blobR * 2]} />
          <meshBasicMaterial map={contactBlob()} color="#140a24" transparent opacity={(contact ? 0.85 : 0.45) * (1 - air / 0.3)} depthWrite={false} polygonOffset polygonOffsetFactor={-3} polygonOffsetUnits={-3} />
        </mesh>
      )}
    </>
  );
};
