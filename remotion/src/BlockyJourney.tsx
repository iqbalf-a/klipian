import React, { useMemo, useLayoutEffect } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Group, Mesh, IcosahedronGeometry, Vector3 } from "three";
import { market } from "./BlockyActing.tsx";
import { M, tree, hut } from "./blocky/kit.ts";
import { box, TONE } from "./blocky/lowpoly.ts";
import { applyContact, radius } from "./blocky/marketContact.ts";
import { populate } from "./blocky/marketActivity.ts";
import { journey, pause, resume, type Cut } from "./blocky/journey.ts";

export function river() {
  const g = new Group();
  box(g, [80, 0.1, 70], [6, -1.45, 0], M("#28b9d7"));
  for (let i = 0; i < 54; i++)
    box(
      g,
      [0.42 + (i % 4) * 0.24, 0.02, 0.09],
      [((i * 7) % 29) - 6, -1.39, ((i * 13) % 24) - 14],
      M("#99eff3"),
    );
  box(g, [50, 2, 10], [7, -1, -14], M("#70bc68"));
  for (let i = 0; i < 7; i++) {
    hut(g, [i * 6 - 10, 0, -14], i + 1);
    tree(g, [i * 6 - 8, 0, -10], 0.8, i);
  }
  for (let i = -8; i <= 34; i++)
    box(
      g,
      [0.53, 0.3, 3.6],
      [i * 0.55, -0.15, 1.15],
      M(i % 2 ? "#c47942" : "#e39854"),
    );
  for (const z of [-0.54, 2.84]) {
    box(g, [24, 0.23, 0.19], [7, -0.18, z], M("#96382b"));
    for (let i = -2; i <= 9; i++) {
      box(g, [0.18, 2.8, 0.18], [i * 2, -0.5, z], M("#b33730"));
      box(g, [0.26, 0.16, 0.26], [i * 2, 0.93, z], M("#ffcc56"));
    }
    box(g, [24, 0.13, 0.15], [7, 0.76, z], M("#e94934"));
  }
  return g;
}
type Props = { cut: Cut };
export function JourneyStage({ cut, f }: Props & { f: number }) {
  const { camera } = useThree();
  const set = useMemo(() => {
    const a = market(true, true);
    const { scene, kid } = a;
    scene.remove(kid.root);
    kid.root.rotation.y = Math.PI / 2;
    box(scene, [0.54, 0.38, 0.77], [2.3064, 0.19, 1.15], M("#984529"));
    for (const y of [0.08, 0.3])
      box(scene, [0.56, 0.11, 0.8], [2.3064, y, 1.15], M("#f39940"));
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
    const post = new Group();
    box(post, [0.47, 1.4, 0.1], [0, 0, 0], M("#b33730"));
    box(post, [0.035, 1.4, 0.02], [0.19, 0, 0.06], M("#ffbf4a"));
    return {
      ...a,
      fruit,
      post,
      bridge: river(),
      crowd: populate(scene, 3, true),
    };
  }, []);
  useLayoutEffect(() => {
    const { kid, vendor, scene, sign, fruit, bridge, post, crowd } = set;
    const a = journey(f, cut);
    scene.visible = !a.onBridge;
    bridge.visible = a.onBridge;
    crowd(f / 30);
    sign.rotation.z = a.action.sign;
    if (f >= pause && f < resume) {
      fruit.position.copy(applyContact(a.local, kid, vendor));
      if ((a.local >= 20 && a.local < 49) || (a.local >= 68 && a.local < 93))
        camera.position.set(0.78, 2.28, 3.25);
      else camera.position.set(7.85, 3.05, 3.96);
      camera.lookAt(-0.7, 2.02, 0.41);
    } else {
      camera.position.set(...a.eye);
      camera.lookAt(...a.target);
      kid.root.position.set(a.kidX, 0, 1.15);
      kid.setPose(a.kidPose);
      kid.setExpression(a.action.face, a.action.glance);
      vendor.root.position.set(0.05, 0, -0.72);
      vendor.root.rotation.y = 0;
      vendor.setPose(a.vendorPose);
      vendor.setExpression(a.action.vendorFace);
      fruit.position.copy(
        vendor
          .handAnchor("R")
          .localToWorld(new Vector3(0, -radius / vendor.root.scale.x, 0)),
      );
    }
    post.visible = a.post !== null;
    post.quaternion.copy(camera.quaternion);
    post.position
      .set(a.post ?? 0, 0, -0.88)
      .applyQuaternion(camera.quaternion)
      .add(camera.position);
  }, [f, cut, camera, set]);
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
      <primitive object={set.kid.root} />
      <primitive object={set.bridge} />
      <primitive object={set.post} />
    </>
  );
}
export const BlockyJourney: React.FC<Props> = ({ cut }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ fov: 46, near: 0.1, far: 80 }}
      gl={{ antialias: true }}
    >
      <JourneyStage f={f} cut={cut} />
    </ThreeCanvas>
  );
};
