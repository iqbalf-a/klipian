/* The "Rakit Berirama" style test: a flat colour that is wiped in by every new part, the toy scene (scene.ts), and one big word at a time. */
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useFonts } from "../FunFact.tsx";
import { BEAT, FPS, STEPS, TEXTS } from "./beats.ts";
import { createScene } from "./scene.ts";

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, gl, scene } = useThree(), world = useMemo(createScene, []);
  useLayoutEffect(() => { const pm = new T.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04); scene.environment = env.texture; return () => { env.dispose(); pm.dispose(); }; }, [gl, scene]);
  useLayoutEffect(() => world.update(t, camera as T.PerspectiveCamera), [t, camera, world]);
  return (
    <>
      <hemisphereLight args={["#ffffff", "#c9b8ff", 0.35]} />
      <directionalLight position={[-4, 9, 7]} intensity={1.75} color="#fff4e2" castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.03} shadow-radius={6} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={6} shadow-camera-bottom={-4} />
      <directionalLight position={[5, 4, -6]} intensity={0.8} color="#cfe0ff" />
      <primitive object={world.root} />
    </>
  );
};

export const RakitTest: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS, k = STEPS.filter((s) => s.at <= t).length - 1, u = Math.min(1, (t - STEPS[k].at) / 0.36), wipe = 1 - (1 - u) ** 3;
  const word = TEXTS.find((x) => t >= x.a && t < x.b), age = word ? t - word.a : 0, still = word?.a === 0 ? 1 : Math.min(1, age / 0.1), size = word ? Math.min(168, 1500 / word.text.length) : 0;
  const pulse = Math.exp(-(t % BEAT) * 6);
  return (
    <AbsoluteFill style={{ background: STEPS[Math.max(0, k - 1)].bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 540, top: 1000, width: 2600, height: 2600, borderRadius: "50%", background: STEPS[k].bg, transform: `translate(-50%, -50%) scale(${k === 0 ? 1 : wipe})` }} />
      <div style={{ position: "absolute", left: 540, top: 960, width: 1240, height: 1240, borderRadius: "50%", background: "rgba(255,255,255,0.13)", transform: `translate(-50%, -50%) scale(${1 + 0.05 * pulse})` }} />
      <div style={{ position: "absolute", left: 540, top: 1590, width: 980, height: 150, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(20,10,50,0.42), rgba(20,10,50,0))", transform: "translate(-50%, -50%)" }} />
      <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 25, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true, toneMapping: T.NoToneMapping }} style={{ position: "absolute", inset: 0 }}><Stage t={t} /></ThreeCanvas>
      {word && <div style={{ position: "absolute", left: 0, right: 0, top: 225, height: 190, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: size, letterSpacing: -2, color: word.part ? "#ffe45c" : "#ffffff", WebkitTextStroke: `${size * 0.16}px #2b1a4a`, paintOrder: "stroke fill", whiteSpace: "nowrap", filter: `drop-shadow(0 ${size * 0.07}px 0 #2b1a4a)`, transform: `scale(${still * (1 + (word.a === 0 ? 0 : 0.22 * Math.exp(-age * 9) * Math.cos(age * 26)))}) rotate(${word.part ? -3 : 0}deg)` }}>{word.text}</div>}
    </AbsoluteFill>
  );
};
