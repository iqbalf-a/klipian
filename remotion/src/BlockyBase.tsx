// Style test: the base character on a light studio floor. Frame 0 = running, three-quarter view; frame 1 = front
// view; frame 2 = head close-up; frames 3+ = head close-ups of each cartoon hair style, each accessory, then each face (LOOKS).
import React, { useLayoutEffect, useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Avatar15, FACES, HAIR } from "./blocky/r15.ts";
import type { CharacterDef } from "./blocky/types.ts";

const BROWN = "#6b3a1f";
export const BASE: CharacterDef = {   // the first blocky character (ian 2026-12-09); the Blok Town mascot
  skin: "#e8b48c",
  hair: { style: "jambul", color: BROWN },
  outfit: { torso: { kind: "plain", color: "#8f8c88" }, sleeves: { color: "#8f8c88" }, legs: { color: "#dcdcdc", shoes: "#2c2c31" } },
  hoodie: { strings: "#e8e6e2" },
  pantsStripe: "#3a3a40",
};
export const RUN = { "R.shoulderPitch": 55, "R.elbow": 75, "L.shoulderPitch": -50, "L.elbow": 45, "L.hipPitch": 60, "L.knee": 75, "R.hipPitch": -35, "R.knee": 85, torsoPitch: 12, headPitch: -6, rootY: 0.45 };
const STAND = { "L.shoulderRoll": 8, "R.shoulderRoll": 8 };

type Look = { hair: string; acc?: [string, string][]; face?: string };
export const LOOKS: Look[] = [
  ...Object.keys(HAIR).map((hair) => ({ hair })),
  { hair: "cepak", acc: [["topi", "#c8402f"]] },
  { hair: "gondrong", acc: [["kupluk", "#e0a42a"]] },
  { hair: "cepak", acc: [["peci", "#1f1f24"]] },
  { hair: "mangkok", acc: [["caping", "#d9b46a"]] },
  { hair: "belah tengah", acc: [["kacamata", "#26262b"]] },
  { hair: "runcing", acc: [["topi", "#2f6fc8"], ["kacamata", "#26262b"]] },
  ...Object.keys(FACES).map((face) => ({ hair: "cepak", face })),
];

const Stage: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const look = LOOKS[frame - 3];
  const avatar = useMemo(() => {
    const def: CharacterDef = look ? { ...BASE, hair: { style: look.hair, color: BROWN }, accessories: look.acc?.map(([kind, color]) => ({ kind, color })) } : BASE;
    const a = new Avatar15(def, look?.face ?? "smile");
    a.setPose(frame === 0 ? RUN : STAND);
    a.root.rotation.y = frame === 0 ? 0.75 : frame === 1 ? 0 : look?.face ? 0.2 : 0.55;
    return a;
  }, [frame, look]);
  useLayoutEffect(() => {
    if (look && !look.face) { camera.position.set(0, 5.9, 10.5); camera.lookAt(0, 5.1, 0); }
    else if (frame === 2 || look) { camera.position.set(0, 5.6, 7); camera.lookAt(0, 4.9, 0); }
    else { camera.position.set(0, 4.4, 18); camera.lookAt(0, 3.2, 0); }
    camera.updateProjectionMatrix();
  }, [camera, frame, look]);
  return (
    <>
      <color attach="background" args={["#eceef0"]} />
      <fog attach="fog" args={["#eceef0", 22, 45]} />
      <hemisphereLight args={["#ffffff", "#b8bcc2", 1.6]} />
      <directionalLight position={[-6, 14, 10]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.04}
        shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} />
      <directionalLight position={[8, 5, -6]} intensity={0.8} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[200, 200]} /><meshStandardMaterial color="#f2f3f4" roughness={1} /></mesh>
      <primitive object={avatar.root} />
    </>
  );
};

export const BlockyBase: React.FC = () => (
  <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 32, near: 0.1, far: 200 }} gl={{ antialias: true }}>
    <Stage frame={useCurrentFrame()} />
  </ThreeCanvas>
);
