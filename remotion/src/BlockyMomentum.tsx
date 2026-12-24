import React, { useLayoutEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { market } from "./BlockyActing.tsx";
import { M } from "./blocky/kit.ts";
import { box, TONE } from "./blocky/lowpoly.ts";
import { marketMove, stop, leap, crate } from "./blocky/marketMove.ts";
import {
  marketAction,
  marketCamera,
  rhythmCamera,
  fov,
} from "./blocky/marketCamera.ts";

import { marketView, populate, type Angle } from "./blocky/marketActivity.ts";

type Props = {
  level?: number;
  chain?: boolean;
  baseline: boolean;
  side: boolean;
  view?: (t: number) => ReturnType<typeof marketCamera>;
};
function Stage({
  baseline,
  side,
  view,
  t,
  level = 0,
  chain = false,
}: Props & { t: number }) {
  const { camera } = useThree();
  const study = view !== undefined;
  const { scene, kid, vendor, sign, animate } = useMemo(() => {
    const set = market(study, study);
    const { scene, kid, vendor } = set;
    vendor.root.position.set(study ? 0.05 : 1, 0, -0.85);
    vendor.root.rotation.y = study ? -0.2 : -0.56;
    vendor.setPose({ headPitch: 14, "R.shoulderPitch": 45, "R.elbow": 30 });
    kid.root.rotation.y = Math.PI / 2;
    const obstacle = (stop / 2) * kid.root.scale.x + crate.offset;
    box(
      scene,
      [crate.width - 0.02, crate.height, 0.77],
      [obstacle, crate.height / 2, 1.15],
      M("#984529"),
    );
    for (const y of [0.08, 0.3])
      box(scene, [crate.width, 0.11, 0.8], [obstacle, y, 1.15], M("#f39940"));
    return { ...set, animate: level ? populate(scene, level, chain) : null };
  }, [study, level, chain]);
  useLayoutEffect(() => {
    if (view) {
      const { eye, target } = view(t);
      camera.position.set(...eye);
      camera.lookAt(...target);
      const a = marketAction(t);
      kid.root.position.set(a.kidX, 0, 1.15);
      kid.setPose(a.kidPose);
      kid.setExpression(a.face, a.glance);
      vendor.setPose(a.vendorPose);
      vendor.setExpression(a.vendorFace);
      sign.rotation.z = a.sign;
      animate?.(t);
      return;
    }
    camera.position.set(side ? 0 : 8.7, side ? 2.1 : 4.2, side ? 18 : 14.4);
    camera.lookAt(side ? 0 : 0.45, 2.08, 1.15);
    const { x, pose } = marketMove(t, baseline);
    kid.root.position.set((x - (stop + leap) / 2) * kid.root.scale.x, 0, 1.15);
    kid.setPose({ ...pose, headYaw: -17 });
    kid.setExpression(
      t < 2.36
        ? "confused"
        : t < 3.15
          ? "shock"
          : t < 4.7
            ? "grimace"
            : "smile",
    );
  }, [t, camera, kid, side, baseline, view, vendor, sign, animate]);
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
      <primitive object={scene} />
    </>
  );
}
export const BlockyMomentum: React.FC<Props> = (props) => {
  const { width, height, fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ fov, near: 0.1, far: 80 }}
      gl={{ antialias: true }}
    >
      <Stage {...props} t={t} />
    </ThreeCanvas>
  );
};

export const BlockyCamera: React.FC<{ cuts: boolean }> = ({ cuts }) => (
  <BlockyMomentum
    baseline={false}
    side={false}
    view={(t) => marketCamera(t, cuts)}
  />
);

export const BlockyRhythm: React.FC<{ shake: boolean }> = ({ shake }) => (
  <BlockyMomentum
    baseline={false}
    side={false}
    view={(t) => rhythmCamera(t, shake)}
  />
);

export const BlockyMarket: React.FC<{ level: number; angle: Angle }> = ({
  level,
  angle,
}) => (
  <BlockyMomentum
    baseline={false}
    side={false}
    level={level}
    view={(t) => marketView(t, angle)}
  />
);

export const BlockyReaction: React.FC<{ angle: Angle }> = ({ angle }) => (
  <BlockyMomentum
    baseline={false}
    side={false}
    level={3}
    chain
    view={(t) => marketView(t, angle)}
  />
);
