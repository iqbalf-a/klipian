import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Group, Mesh, IcosahedronGeometry } from "three";
import { market } from "./BlockyActing.tsx";
import { box, TONE } from "./blocky/lowpoly.ts";
import { M } from "./blocky/kit.ts";
import { populate } from "./blocky/marketActivity.ts";
import { applyContact, radius } from "./blocky/marketContact.ts";

type Props = { angle: "story" | "close" | "side" };
function Stage({ angle, frame }: Props & { frame: number }) {
  const { camera } = useThree();
  const set = useMemo(() => {
    const set = market(true, true);
    const { scene, kid, sign } = set;
    sign.rotation.z = -0.97;
    kid.root.rotation.y = Math.PI / 2;
    const fruit = new Group();
    scene.add(fruit);
    const orange = new Mesh(new IcosahedronGeometry(radius, 2), M("#ff7800"));
    orange.castShadow = true;
    fruit.add(orange);
    box(
      fruit,
      [0.16, 0.05, 0.085],
      [0.05, 0.24, 0],
      M("#398337"),
      [0, 0, 0.33],
    );
    return { ...set, fruit, animate: populate(scene, 3, true) };
  }, []);
  useLayoutEffect(() => {
    const { kid, vendor, fruit, animate } = set;
    animate(3.8 + frame / 30);
    fruit.position.copy(applyContact(frame, kid, vendor));
    if (angle === "side") camera.position.set(4.55, 2.38, 1.55);
    else if (angle === "close") camera.position.set(0.78, 2.28, 3.25);
    else camera.position.set(7.85, 3.05, 3.96);
    camera.lookAt(-0.7, angle === "story" ? 1.85 : 2.02, 0.41);
  }, [frame, angle, set, camera]);
  return (
    <>
      <color attach="background" args={[TONE.sky]} />
      <hemisphereLight args={[TONE.hemiSky, TONE.hemiGround, 1.6]} />
      <directionalLight
        position={[-4, 9, 6]}
        intensity={2.35}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.035}
        shadow-bias={-0.0004}
      />
      <primitive object={set.scene} />
    </>
  );
}
export const BlockyContact: React.FC<Props> = ({ angle }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ fov: 46, near: 0.1, far: 80 }}
      gl={{ antialias: true }}
    >
      <Stage angle={angle} frame={frame} />
    </ThreeCanvas>
  );
};
