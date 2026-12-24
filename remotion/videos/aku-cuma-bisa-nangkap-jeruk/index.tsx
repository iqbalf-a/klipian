import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Group, Mesh, IcosahedronGeometry, Vector3 } from "three";
import { JourneyStage, river } from "../../src/BlockyJourney.tsx";
import { journey, frames } from "../../src/blocky/journey.ts";
import { PS, M, person, seg } from "../../src/blocky/kit.ts";
import { box, TONE } from "../../src/blocky/lowpoly.ts";
import { BlockTitle, BlockCaptions } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import {
  fruitHeight,
  catchAt,
  bridgeStart,
  marketStart,
  impact,
} from "./action.ts";
import json from "./story.json";
import words from "./words.json";
export const story = json as unknown as StoryT;
const x = journey(frames - 1, "match").kidX,
  z = 1.15;
function build() {
  const scene = river(),
    kid = person(2, "smile", { hoodie: { strings: "#ffffff" } }),
    courier = person(1, "smile", {
      accessories: [{ kind: "topi", color: "#f13e33" }],
    });
  kid.root.scale.setScalar(PS * 0.78);
  kid.root.position.set(x, 0, z);
  courier.root.scale.setScalar(0.56);
  const fruit = new Group(),
    straw = new Group(),
    pack = new Group();
  scene.add(kid.root, courier.root, fruit, straw);
  courier.root.add(pack);
  box(pack, [2.6, 2.35, 1.8], [0, 3.3, -1.37], M("#cd762a"));
  box(pack, [0.5, 2.4, 1.83], [0, 3.3, -1.37], M("#ffe090"));
  const peel = new Mesh(new IcosahedronGeometry(1, 3), M("#ff7900"));
  peel.castShadow = true;
  fruit.add(peel);
  box(fruit, [0.075, 0.22, 0.075], [0, 1, 0], M("#804421"));
  for (const side of [-1, 1]) {
    box(
      fruit,
      [0.45, 0.07, 0.22],
      [0.22 * side, 1.09, 0],
      M(side === 1 ? "#58b620" : "#258535"),
      [0, 0, 0.39 * side],
    );
    box(
      fruit,
      [0.17, 0.06, 0.12],
      [0.47 * side, 1.19, 0],
      M(side === 1 ? "#58b620" : "#258535"),
      [0, 0, 0.39 * side],
    );
  }
  for (let i = 0; i < 16; i++) {
    const mat = M(i % 2 ? "#fff8e3" : "#f02645");
    if (i < 12) box(straw, [0.26, 0.36, 0.26], [0, i * 0.35, 0], mat);
    else box(straw, [0.36, 0.26, 0.26], [0.28 + (i - 12) * 0.35, 3.9, 0], mat);
  }
  return { scene, kid, courier, pack, fruit, straw };
}
function Bridge({ f, intro }: { f: number; intro: boolean }) {
  const set = useMemo(build, []),
    { camera } = useThree();
  useLayoutEffect(() => {
    const { kid, courier, pack, fruit, straw } = set;
    const view = (dx: number, y: number, d: number, at: number, pan = 0) => {
      camera.position.set(x + dx, y, z + d);
      camera.lookAt(x + pan, at, z);
    };
    const { pose, radius, squash, gap } = catchAt(f);
    const sip = seg(f, 338, 371),
      arrive = seg(f, 210, 287);
    pack.visible = intro;
    fruit.visible = !intro;
    straw.visible = !intro && f >= 210;
    courier.root.visible = intro || f >= 210;
    courier.setPose({
      "L.shoulderPitch": 132 - 92 * arrive,
      "R.shoulderPitch": -24 + 90 * arrive,
      "L.hipPitch": -27,
      "R.knee": 55,
      headPitch: 14,
      torsoPitch: 16,
    });
    courier.root.rotation.y = intro ? 0.76 : -0.7;
    kid.root.rotation.y = intro ? -0.16 : (Math.PI / 2) * (1 - seg(f, 0, 21));
    if (intro) {
      const fly = seg(f, -30, 86),
        me = seg(f, 65, 91);
      courier.root.position.set(
        x - 3.2 + 7 * fly,
        2.74 + 0.32 * Math.sin(f * 0.08),
        z - 0.9,
      );
      kid.setPose({
        headPitch: -37 + 36 * me,
        headYaw: 65 * (fly - 0.4) * (1 - me),
        headRoll: (9 - 14 * seg(f, 102, 129)) * me,
        "L.shoulderRoll": 48 * me,
        "R.shoulderRoll": 48 * me,
        "L.elbow": (55 + 26 * seg(f, 109, 122)) * me,
        "R.elbow": 55 * me,
      });
      kid.setExpression(me > 0.4 ? "confused" : "smile");
      view(0.85, 2.7, 10.4 - 6.35 * me, 3.56 - 1.52 * me);
      return;
    }
    kid.setPose(pose);
    kid.setExpression(
      f < impact
        ? "shock"
        : f < 139
          ? "grimace"
          : f < 159
            ? "smile"
            : f > 337
              ? "shock"
              : "confused",
    );
    const l = kid.handAnchor("L").getWorldPosition(new Vector3()),
      r = kid.handAnchor("R").getWorldPosition(new Vector3());
    fruit.scale.set(radius, radius * squash, radius);
    fruit.position.set(x, fruitHeight(l, r, radius, squash, gap), z);
    fruit.rotation.y = 0.7 * (1 - seg(f, 61, 126));
    const h = fruit.position.y + radius - 0.65;
    straw.position.set(
      x - 0.65 + 6 * (1 - arrive),
      h + 2.3 * (1 - arrive),
      z + 0.7,
    );
    courier.root.position
      .copy(straw.position)
      .add(
        new Vector3(1.8, 1.74 + 0.045 * Math.sin(f * 0.11) * (1 - sip), -0.35),
      );
    if (f < 41) view(1.3, 1.4, 4.45 - 0.023 * f, 1.92);
    else if (f < 78) view(2, 12, 11, 14.5);
    else if (f < 151) {
      const shake =
        Math.sin((f - impact) * 1.5) *
        0.22 *
        (1 - seg(f, impact, 133)) *
        Number(f >= impact);
      view(1.2, 4 + shake, 17.6, 4.05 + gap * 0.57);
    } else if (f < 210) view(-0.8, 1.5, 4.35 - 0.012 * (f - 151), 1.73);
    else if (f < 271) view(1, 10, 12.3, 10.3, 1.7);
    else if (f < 315) view(0, 6, 20, 6.94);
    else if (f < 338) view(1, 12, 7.2, 12.05, 0.63);
    else view(0, 5, 20 - 5 * sip, 6.95 - 1.92 * sip);
  }, [camera, f, intro, set]);
  return (
    <>
      <color attach="background" args={[TONE.sky]} />
      <hemisphereLight args={[TONE.hemiSky, TONE.hemiGround, 1.6]} />
      <directionalLight
        position={[-4, 9, 6]}
        intensity={2.35}
        castShadow
        shadow-camera-left={-21}
        shadow-camera-right={21}
        shadow-camera-top={21}
        shadow-camera-bottom={-21}
        shadow-normalBias={0.035}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[5, 1, 9]} intensity={1.2} />
      <primitive object={set.scene} />
    </>
  );
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean; finish?: React.ReactNode }> = ({finish}) => {
  const frame = useCurrentFrame(),
    { width, height, durationInFrames } = useVideoConfig();
  const t = frame / 30,
    loop = frame >= durationInFrames - 24,
    intro = frame < marketStart || loop;
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={width}
        height={height}
        dpr={[0.5, 1]}
        shadows
        camera={{ fov: 46, near: 0.1, far: 80 }}
        gl={{ antialias: true }}
      >
        {intro || frame >= bridgeStart ? (
          <Bridge
            intro={intro}
            f={
              loop
                ? frame - durationInFrames
                : intro
                  ? frame
                  : frame - bridgeStart
            }
          />
        ) : (
          <JourneyStage f={frame - marketStart} cut="match" />
        )}
        {finish}
      </ThreeCanvas>
      <BlockTitle
        rows={[
          [["CUMA"], ["BISA"]],
          [["NANGKAP"], ["JERUK", true]],
        ]}
        t={loop ? t - 32.2 : t}
        size={74}
        top={132}
        alpha={loop ? seg(t, 32.2, 32.7) : 1 - seg(t, 4.6, 5)}
      />
      <AbsoluteFill
        style={{
          transform:
            frame >= bridgeStart + 271 &&
            !loop &&
            (frame < bridgeStart + 315 || frame >= bridgeStart + 338)
              ? "translateY(-220px)"
              : "none",
        }}
      >
        <BlockCaptions words={words} t={t} size={73} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
