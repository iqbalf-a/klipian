/* Ricks flat 2D person as a billboard in a three.js set (2026-11-30). The person is drawn by src/ricks3/draw.ts onto a canvas texture on a plane
   that turns its face to the camera (yaw only, so it never leans back; seen from above or below it is stretched in height instead, B104, so it is never squashed). It lives on the CAST layer: RicksPost draws the world first (depth, AO, bloom),
   then writes the world's depth and draws this layer on top, so a prop or the ground in front hides the legs and the white head gets no bloom halo.
   The shadow is a second plane on the ground: the card's four corners are projected along the sun direction onto the floor and the plane is textured
   with a blurred copy of the same silhouette (a real shadow of a standing flat person, long and soft, not a circle).
   The head's shading crescent comes from the same sun, projected into the screen plane of the current camera. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { CAST, cardStretch, type Cam } from "./core.ts";
import { drawPerson, type Face, type Person, type Pose } from "./draw.ts";

export const BB = { w: 4, h: 3.95, headY: 1.3, feetY: 3.84 };   // canvas size in head widths, the head centre and the soles measured from the top (1.3 above the head: a chef hat or a top hat is not cut)

/** the sun direction (unit, towards the sun) as a 2D light for drawHead: right and down on the screen of camera `cam` */
export function screenLight(cam: Cam, sun: THREE.Vector3) {
  const f = cam.look.clone().sub(cam.pos).normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f);
  const x = sun.dot(r), y = -sun.dot(u), n = Math.hypot(x, y) || 1;
  return { x: x / n, y: y / n };
}

export const Billboard: React.FC<{ pos: THREE.Vector3; person: Person; face: Face; pose: Pose; cam: Cam; sun: THREE.Vector3; W?: number; px?: number; shadow?: number; near?: [number, number, number] }> = ({ pos, person, face, pose, cam, sun, W = 0.5, px = 170, shadow = 0.55, near }) => {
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
    const yy = Math.max(0, y - pos.y), k = yy / sun.y;   // slide along the sun direction down to the floor
    return [wx - sun.x * k, pos.y + 0.012, wz - sun.z * k];
  };
  const P = [corner(-1, 1), corner(1, 1), corner(-1, 0), corner(1, 0)].flat();
  (res.geo.attributes.position as THREE.BufferAttribute).set(P); res.geo.attributes.position.needsUpdate = true; res.geo.computeBoundingSphere();
  return (
    <>
      <group position={[pos.x, pos.y, pos.z]} rotation={[0, yaw, 0]} scale={[1, k, 1]}>
        <mesh position={[0, wh / 2 - bottom, 0]} layers={CAST} renderOrder={5}>
          <planeGeometry args={[BB.w * W, BB.h * W]} />
          <meshBasicMaterial map={res.tex} transparent alphaTest={0.02} toneMapped={false} fog={false} />
        </mesh>
      </group>
      {near && pull < 1 && (
        <group position={cam.pos.clone().add(pos.clone().sub(cam.pos).multiplyScalar(pull)).toArray()} rotation={[0, yaw, 0]} scale={[pull, pull * k, pull]}>
          <mesh position={[0, wh / 2 - bottom, 0]} layers={CAST} renderOrder={6}>
            <planeGeometry args={[BB.w * W, BB.h * W]} />
            <meshBasicMaterial map={res.atex} transparent alphaTest={0.02} toneMapped={false} fog={false} />
          </mesh>
        </group>
      )}
      <mesh geometry={res.geo} renderOrder={1}>
        <meshBasicMaterial map={res.stex} color="#140a24" transparent opacity={shadow} depthWrite={false} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
      </mesh>
    </>
  );
};
