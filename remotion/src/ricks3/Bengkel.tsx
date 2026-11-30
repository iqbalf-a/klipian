/* The 8 s bengkel motion test as a Remotion composition: the kit's RicksScene with the bengkel set parts and a pump whose handle follows the mechanic's hands. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V } from "./core.ts";
import { BIKE, MOTION_SECONDS, PUMP, cast, pumpTop, shots } from "./bengkelScene.ts";

const Pump: React.FC<{ t: number }> = ({ t }) => {
  const top = pumpTop(t), rod = top - 0.5;
  const hose = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(PUMP.x, 0.1, PUMP.z - 0.06), V(PUMP.x + 0.1, 0.03, PUMP.z - 0.3), V(BIKE.x + 0.5, 0.06, BIKE.z + 0.45), V(BIKE.x + 0.58, 0.3, BIKE.z + 0.12)]), 24, 0.012, 6), []);
  return (
    <group>
      <mesh position={[PUMP.x, 0.28, PUMP.z]} castShadow><cylinderGeometry args={[0.05, 0.06, 0.56, 16]} /><meshStandardMaterial color="#f4d03a" roughness={0.4} /></mesh>
      <mesh position={[PUMP.x, 0.04, PUMP.z]} castShadow><cylinderGeometry args={[0.11, 0.12, 0.05, 16]} /><meshStandardMaterial color="#2b2d3c" roughness={0.6} /></mesh>
      <mesh position={[PUMP.x, 0.5 + rod / 2, PUMP.z]} castShadow><cylinderGeometry args={[0.012, 0.012, rod, 8]} /><meshStandardMaterial color="#dfe3ec" metalness={0.8} roughness={0.25} /></mesh>
      <mesh position={[PUMP.x, top, PUMP.z]} castShadow><boxGeometry args={[0.26, 0.04, 0.05]} /><meshStandardMaterial color="#e0392b" roughness={0.5} /></mesh>
      <mesh geometry={hose}><meshStandardMaterial color="#2b2d3c" roughness={0.7} /></mesh>
    </group>
  );
};

export const bengkel: SceneDef = {
  seconds: MOTION_SECONDS, cast, shots,
  parts: [{ part: "sky" }, { part: "ground" }, { part: "shed" }, { part: "clutter", bikeX: (t) => 10 - 3 * t }, { part: "far" }, { part: "edges" }, { part: "bike", at: [BIKE.x, BIKE.z], col: "#e0392b" }],
  extras: (t) => <Pump t={t} />,
};
export const RicksMotion: React.FC = () => <RicksScene def={bengkel} />;
