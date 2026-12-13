/* The hyperbole kit at a glance (not a video): one blocky person on a plain stage, one effect of src/ricks3/hyper.tsx per second, its name on top.
   One still per effect: node scripts/frames.mjs HyperSheet hyper-sheet <the STILLS times> --sheet  ->  out/hyper-sheet/sheet.png */
import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { box } from "./lowpoly.ts";
import { face, M, person, PS, STAND } from "./kit.ts";
import { BASE } from "../BlockyBase.tsx";
import {
  Aura, AngerMark, Beam, Breath, Burst, ColorRing, CubeDebris, DustCloud, Explosion, Gloom, Hearts, ImpactFrame, Lightning, Question, Rays, ScreenFlash, Shockwave, Slash, SpeedLines, Streaks, Sweat, Trail, Twinkle,
} from "../ricks3/hyper.tsx";

type P3 = [number, number, number];
/** [name, the face, the second of the still] */
export const EFFECTS: [string, string, number][] = [
  ["DustCloud", "shock", 0.3], ["Trail", "happy", 1.5], ["Shockwave", "shock", 2.25], ["Streaks", "happy", 3.4], ["Burst", "shock", 4.1], ["Twinkle", "smile", 5.15],
  ["SpeedLines", "shock", 6.3], ["ImpactFrame", "angry", 7.0], ["Hearts", "happy", 8.5], ["AngerMark", "angry", 9.4], ["Sweat", "grimace", 10.4], ["Breath", "grimace", 11.4],
  ["Question", "confused", 12.4], ["Gloom", "sad", 13.4], ["Aura", "angry", 14.4], ["Rays", "happy", 15.4], ["ColorRing", "smile", 16.5], ["ScreenFlash", "shock", 17.08],
  ["Explosion", "shock", 18.27], ["CubeDebris", "shock", 19.33], ["Beam", "angry", 20.6], ["Lightning", "shock", 21.33], ["Slash", "angry", 22.13],
];
export const HYPER_SHEET_SECONDS = EFFECTS.length;
export const STILLS = EFFECTS.map((e) => e[2]);
const HEAD: P3 = [0.45, 2.15, 0], fly = (t: number): P3 => [-1.6 + (t - 1) * 3, 1.2, 0], up = (t: number): P3 => [0.6, 0.6 + (t - 3) * 3.5, 0];

const Stage: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const { camera } = useThree();
  const w = useMemo(() => { const hero = person(2, "smile", { ...BASE, hair: { style: "two block", color: BASE.hair.color } }); hero.root.scale.setScalar(PS);
    const ground = new THREE.Group(); box(ground, [60, 0.1, 60], [0, -0.05, 0], M("#9fd18a")); return { hero, ground }; }, []);
  face(w.hero, EFFECTS[k][1]); w.hero.setPose(STAND); w.hero.root.rotation.y = 0.35;
  if (k >= 18) { camera.position.set(3, 4.2, 22); camera.lookAt(2.6, 3.2, -2); } else { camera.position.set(2.5, 3.4, 12); camera.lookAt(0.6, 2.6, 0); }
  return (
    <>
      <color attach="background" args={[[15, 16, 20, 21].includes(k) ? "#0b1430" : "#bfe3ff"]} />
      <hemisphereLight args={["#ffffff", "#6a8a5a", 1.6]} /><directionalLight position={[6, 12, 8]} intensity={1.6} />
      <primitive object={w.ground} /><primitive object={w.hero.root} />
      <group scale={2}>
        <DustCloud p={[0, 0, 0]} t={t} at={0} size={0.4} />
        <Trail path={fly} t={t} from={1} to={2} />
        <Shockwave p={[0, 0.02, 0]} t={t} at={2} r={2.4} />
        <Streaks path={up} t={t} from={3} to={4} />
        <Burst p={[0.3, 1.2, 0.4]} t={t} at={4} size={1.6} />
        <Twinkle p={[0.6, 2.6, 0]} t={t} at={5} />
        <Hearts p={HEAD} t={t} from={8} to={9} />
        <AngerMark p={[0.5, 1.95, 0.2]} t={t} from={9} to={10} />
        <Sweat p={[0.55, 1.85, 0.2]} t={t} from={10} to={11} />
        <Breath p={[0.3, 1.6, 0.4]} t={t} from={11} to={12} dir={[1, 0.3]} />
        <Question p={HEAD} t={t} from={12} to={13} />
        <Gloom p={[0, 2.1, 0]} t={t} from={13} to={14} />
        <Aura p={[0, 0, 0]} t={t} from={14} to={15} />
        <Rays p={[0, 1.1, -0.5]} t={t} from={15} to={16} />
        <ColorRing p={[0, 0.03, 0]} t={t} at={16} color="#ff3b2f" r={6} />
        <Explosion p={[2.4, 0, -3]} t={t} at={18} size={1.5} />
        <CubeDebris p={[1.8, 0.3, -1.5]} t={t} at={19} />
        <Beam from={[0.7, 1.4, 0.2]} to={[7, 1.6, -2]} t={t} charge={20} fire={20.45} end={21} />
        <Lightning a={[3.2, 9, -3]} b={[2.2, 0, -1.5]} t={t} from={21} to={22} />
        <Slash p={[1.3, 1.1, 0.4]} t={t} at={22} r={0.8} angle={-0.6} />
      </group>
    </>
  );
};

export const HyperSheet: React.FC = () => {
  const t = useCurrentFrame() / 30, k = Math.min(EFFECTS.length - 1, Math.floor(t));
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe3ff" }}>
      <ImpactFrame t={t} at={[7]}>
        <ThreeCanvas width={1080} height={1920} camera={{ fov: 46, near: 0.1, far: 400 }}><Stage t={t} k={k} /></ThreeCanvas>
      </ImpactFrame>
      <SpeedLines t={t} from={6} to={7} cx={0.5} cy={0.4} />
      <ScreenFlash t={t} at={17} />
      <div style={{ position: "absolute", top: 120, width: "100%", textAlign: "center", font: "900 110px Arial Black, Arial, sans-serif", color: "#ffffff", WebkitTextStroke: "6px #1c1a2b" }}>{EFFECTS[k][0]}</div>
    </AbsoluteFill>
  );
};
