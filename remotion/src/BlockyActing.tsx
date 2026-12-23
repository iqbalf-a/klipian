import React, { useLayoutEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as T from "three";
import { M, PS, hut, person, seg, tree } from "./blocky/kit.ts";
import { box, TONE } from "./blocky/lowpoly.ts";
import { reactStanding, type Reaction } from "./blocky/acting.ts";

const child: Reaction = {
  notice: 0.73,
  from: [46, -17],
  toward: [-32, -54],
  gesture: "shield",
};
const seller: Reaction = {
  notice: 1.58,
  from: [-43, 17],
  toward: [-59, -32],
  gesture: "warn",
  pace: 0.83,
};

export function market(withSign = true, cameraStudy = false) {
  const scene = new T.Group();
  box(scene, [50, 0.2, 45], [0, -0.1, 0], M("#f8d29c"));
  for (let i = -9; i <= 9; i++) {
    box(scene, [0.018, 0.005, 22], [i, 0, 0], M("#dca478"));
    box(scene, [22, 0.005, 0.018], [0, 0, i], M("#dca478"));
  }
  for (let i = 0; i < 5; i++) hut(scene, [i * 6 - 12, 0, -12], i + 1);
  if (cameraStudy) {
    tree(scene, [6, 0, -7], 1, 2);
    for (let i = 0; i < 3; i++) hut(scene, [13, 0, -5 + i * 6], i + 6);
  } else tree(scene, [-3, 0, -6], 1.18, 2);
  box(scene, [4, 1.18, 1.4], [1.25, 0.59, -2.6], M("#168782"));
  for (const x of [-0.6, 3.1])
    box(scene, [0.13, 4.7, 0.13], [x, 2.35, -3], M("#73432e"));
  for (let i = 0; i < 10; i++) {
    const cloth = M(i % 2 ? "#fff1c4" : "#e73632");
    box(
      scene,
      [0.44, 0.12, 2.3],
      [i * 0.44 - 0.75, 4.55, -2.8],
      cloth,
      [0.21, 0, 0],
    );
    box(scene, [0.44, 0.38, 0.1], [i * 0.44 - 0.75, 4.18, -1.69], cloth);
  }
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 2; j++) {
      const fruit = new T.Mesh(
        new T.DodecahedronGeometry(0.19),
        M(i < 5 ? "#ff8c13" : "#8cc628"),
      );
      fruit.position.set(-0.52 + i * 0.39, 1.36, -2.2 - j * 0.4);
      scene.add(fruit);
    }
  // The right hanger slips. The board swings around the surviving left bolt.
  const sign = new T.Group();
  if (withSign) box(scene, [0.09, 4, 0.09], [-1.52, 7.43, 1.5], M("#48312c"));
  sign.position.set(-1.52, 5.43, 1.5);
  sign.scale.setScalar(0.83);
  box(sign, [1.54, 1, 0.17], [0.67, -0.39, 0], M("#984529"));
  box(sign, [1.41, 0.86, 0.04], [0.67, -0.39, 0.095], M("#ffe796"));
  const orange = new T.Mesh(new T.IcosahedronGeometry(0.31, 1), M("#ff6c09"));
  orange.position.set(0.67, -0.44, 0.12);
  sign.add(orange);
  box(sign, [0.28, 0.12, 0.12], [0.78, -0.12, 0.17], M("#368c31"), [0, 0, 0.4]);
  const kid = person(2, "smile", { hoodie: { strings: "#ffffff" } });
  const vendor = person(3, "smile", {
    accessories: [{ kind: "peci", color: "#232337" }],
  });
  kid.root.scale.setScalar(PS * 0.78);
  vendor.root.scale.setScalar(PS);
  kid.root.position.set(-0.95, 0, 0.17);
  vendor.root.position.set(1, 0, -0.17);
  scene.add(kid.root, vendor.root);
  if (withSign) scene.add(sign);
  return { scene, kid, vendor, sign };
}

type Props = { baseline: boolean; side: boolean };
function Stage({ baseline, side, t }: Props & { t: number }) {
  const { camera } = useThree();
  const { scene, kid, vendor, sign } = useMemo(market, []);
  useLayoutEffect(() => {
    camera.position.set(side ? -7.6 : 0, 3.55, side ? 6.4 : 10.4);
    camera.lookAt(0, 2.64, 0);
    sign.rotation.z =
      -1.17 * seg(t, 0.52, 1.08) +
      0.32 * seg(t, 1.08, 1.52) -
      0.12 * seg(t, 1.52, 1.94);
    for (const [actor, cue] of [
      [kid, child],
      [vendor, seller],
    ] as const) {
      const { pose, face, glance } = reactStanding(t, cue);
      if (baseline) {
        // Control: change the whole pose at once, with the same final target.
        actor.setPose(
          reactStanding(t < cue.notice ? 0 : cue.notice + 2.4, cue).pose,
        );
        actor.setExpression(t < cue.notice ? "smile" : "shock");
      } else {
        actor.setPose(pose);
        actor.setExpression(face, glance);
      }
    }
  }, [camera, kid, vendor, sign, t, baseline, side]);
  return (
    <>
      <color attach="background" args={[TONE.sky]} />
      <hemisphereLight args={[TONE.hemiSky, TONE.hemiGround, 1.6]} />
      <directionalLight
        position={[-5, 9, 6]}
        intensity={2.35}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.035}
        shadow-bias={-0.0004}
      />
      <primitive object={scene} />
    </>
  );
}
export const BlockyActing: React.FC<Props> = (props) => {
  const { width, height, fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ fov: 46, near: 0.1, far: 80 }}
      gl={{ antialias: true }}
    >
      <Stage {...props} t={t} />
    </ThreeCanvas>
  );
};
