import React, { useLayoutEffect, useMemo } from "react";
import * as T from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useThree } from "@react-three/fiber";
import { BlockTitle, BlockTag, BlockCaptions } from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import {
  Aura,
  Beam,
  Lightning,
  Twinkle,
  ColorRing,
  CubeDebris,
  DustCloud,
  Rays,
  Shockwave,
  SpeedLines,
} from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import data from "./story.json";
import words from "./words.json";
import { build } from "./world.ts";
import { end, shotAt, hits, W, crack, open, stop, sat, type V } from "./cast.ts";
export const story = data as unknown as StoryT;
const caps = words.map((q) => ({ ...q, w: q.w.replaceAll('"', "") }));
const bloom: [number, number, number] = [0.235, 0.32, 1.56];
function Action({ t }: { t: number }) {
  const cloud = (i: number, p: V, size: number, color: string) =>
    Math.abs(t - W[i]) < 1.8 && (
      <>
        <CubeDebris p={p} t={t} at={W[i]} size={size * 0.52} speed={size * 14} n={26} colors={[color, "#ad6854", "#ffdc88"]} />
        <DustCloud p={p} t={t} at={W[i]} size={size} spread={size * 6} n={12} life={0.88} />
      </>
    );
  return (
    <>
      {[14, 43].map((i) => (
        <Rays
          key={"wake" + i}
          t={t}
          p={[-1.41, 1.09, -1.5]}
          from={W[i] - 0.08}
          to={W[i] + 0.74}
          len={2.22}
          opacity={0.81}
          n={18}
          fan={6.28}
          colors={["#ffbd2c", "#ffe671"]}
        />
      ))}
      {[14, 43].map((i) => (
        <Twinkle key={i} p={[-1.3, 1.02, -0.81]} t={t} at={W[i] - 0.08} size={0.77} color="#ffc24d" />
      ))}
      {t >= W[180] - 0.4 && t < W[181] && (
        <Rays
          p={[0, -0.68, 0]}
          t={t}
          from={W[180] - 0.4}
          to={W[181]}
          len={11}
          colors={["#ffd03a", "#6ccfff"]}
          fan={6.28}
          opacity={0.48}
        />
      )}
      {t >= W[71] - 0.17 && t < W[72] && (
        <Lightning a={[1.5, 18, -9]} b={[-2, 3, -6]} t={t} from={W[71] - 0.17} to={W[71] + 0.59} w={0.13} color="#ff5933" />
      )}
      {t >= W[112] - 0.04 && t < W[113] && (
        <Lightning
          a={[0.675, 1.57, 0.18]}
          b={[2.66, 5.86, 2.66]}
          t={t}
          from={W[112] - 0.06}
          to={W[113]}
          w={0.093}
          color="#ff94cc"
        />
      )}
      {t >= W[19] - 0.03 && t < W[20] && <Shockwave p={[2.55, 0.11, 0.1]} t={t} at={W[19]} color="#ff8226" r={1.68} />}
      {cloud(19, [3.02, 0.13, 0.22], 0.127, "#f18b32")}
      {cloud(32, [0, 35, -87], 5, "#a8825a")}
      {cloud(106, [0, 0.11, -3.36], 0.15, "#706664")}
      {cloud(112, [2.65, 5.8, 2.65], 0.36, "#f93955")}
      {cloud(115, [1.2, 3.89, 1.1], 0.14, "#7fddff")}
      {cloud(125, [0.64, 2, 0.62], 0.25, "#e47c49")}
      {cloud(185, [3, 32, -16], 0.94, "#b52d14")}
      {cloud(248, [0, 17, -27], 2.36, "#268eaa")}
      {cloud(306, [0.5, 0.12, -1.6], 0.16, "#5981c8")}
      {[14, 43, 202].map(
        (i, j) =>
          Math.abs(t - W[i]) < 1.3 && (
            <Shockwave
              key={i}
              p={j === 2 ? [0, 0.12, -3] : [-1.4, 0.12, -1.1]}
              t={t}
              at={W[i]}
              r={j === 2 ? 4 : 2.2}
              color="#ffc760"
            />
          ),
      )}
      {[24, 157].map((i, j) =>
        [0, 0.15, 0.3].map(
          (q) =>
            Math.abs(t - W[i]) < 2 && (
              <ColorRing
                key={i + q}
                t={t}
                p={j ? [0, 1, 0.5] : [-3.7, 0.55, -0.4]}
                at={W[i] + q}
                color={j ? "#ff4331" : "#56daff"}
                r={j ? 47 : 5}
                life={1.6}
              />
            ),
        ),
      )}
      {t >= W[109] && t < W[113] && (
        <Beam
          t={t}
          from={[0.675, 1.57, 0.18]}
          to={[2.66, 5.86, 2.66]}
          charge={W[110]}
          fire={W[112] - 0.06}
          end={W[113]}
          color="rgb(255, 23, 77)"
          width={0.24}
        />
      )}
      {t >= W[112] - 0.06 && t < W[113] && (
        <mesh
          position={[0.675, 1.57, 0.18]}
          quaternion={new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(1.985, 4.29, 2.48).normalize())}
        >
          <mesh scale={[1, sat((t - W[112] + 0.06) / 0.12), 1]}>
            <mesh position={[0, 2.667, 0]}>
              <cylinderGeometry args={[0.14, 0.115, 5.334, 16]} />
              <meshBasicMaterial color={new T.Color(5.9, 1.3, 1.1)} />
            </mesh>
          </mesh>
        </mesh>
      )}
      {t >= W[123] && t < W[126] && (
        <Aura t={t} p={[0, 0, -0.4]} from={W[123]} to={W[126]} colors={["#f24eff", "#8253ff", "#55ecff"]} r={1.12} h={3} n={25} />
      )}
      {t >= W[193] - 0.4 && t < W[196] && (
        <Rays
          t={t}
          p={[0, 18, -26]}
          from={W[193] - 0.4}
          to={W[196]}
          len={22}
          n={26}
          opacity={0.65}
          fan={6.27}
          colors={["#ffd461", "#41fbef"]}
        />
      )}
      {t >= open - 0.22 && t < W[250] && (
        <Rays
          t={t}
          p={[0, 25, -38]}
          from={open - 0.22}
          to={W[250]}
          n={30}
          len={88}
          fan={6.27}
          opacity={0.8}
          colors={["#41fff2", "#ffbd33", "#ba66ff"]}
        />
      )}
    </>
  );
}
function Stage({ t, fx }: { t: number; fx: boolean }) {
  const { gl, scene, camera } = useThree(),
    world = useMemo(() => build(gl), [gl]),
    s = shotAt(t),
    c = s.cam(t);
  const lens = camera as T.PerspectiveCamera;
  useLayoutEffect(() => () => world.dispose(), [world]);
  useLayoutEffect(() => {
    const hit = hits.find((a) => a <= t && t - a < 0.5),
      k = hit !== undefined && fx ? (1 - (t - hit) * 2) ** 3 : 0;
    const y = k * Math.sin(79 * t) * (hit === open ? 1.18 : hit === crack ? 0.66 : 0.13);
    lens.position.set(c.pos[0], c.pos[1] + y, c.pos[2]);
    lens.lookAt(c.look[0], c.look[1] + y, c.look[2]);
    lens.fov = c.fov + 5 * k;
    lens.updateProjectionMatrix();
    lens.updateMatrixWorld(true);
    world.update(t, lens, scene, fx);
  });
  const focus = Math.hypot(...c.look.map((v, i) => c.pos[i] - v));
  return (
    <>
      <primitive object={world.root} />
      <group
        scale={2}
        ref={(g) => {
          if (g && !world.soft.includes(g)) world.soft.push(g);
        }}
      >
        {fx && <Action t={t} />}
      </group>
      <OutdoorLens
        focus={() => focus}
        blur={focus > 23 ? 0.12 : 0.79}
        hide={world.soft}
        bloom={bloom}
        ao={0.85}
        exposure={world.night(t) ? 1.32 : 1.02}
      />
    </>
  );
}
const title: [string, boolean?][][] = [
  [["UMUR"], ["12", true]],
  [["DAPAT"], ["KEKUATAN", true]],
];
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ layoutDebug }) => {
  const { fps, durationInFrames } = useVideoConfig(),
    frame = useCurrentFrame(),
    sec = frame / fps,
    loop = sec >= end,
    t = loop ? 0 : sec;
  const alpha = loop ? sat(1 - (durationInFrames - frame - 1) / (0.5 * fps)) : sat((W[15] - 0.22 - t) / 0.25);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={1080} height={1920} shadows camera={{ near: 0.15, far: 1500 }} gl={{ antialias: false }}>
        <Stage t={t} fx={!layoutDebug} />
      </ThreeCanvas>
      {!layoutDebug &&
        [W[19], W[32], W[106], W[112], W[125], stop, crack, open, W[306]].map((a) => (
          <SpeedLines key={a} t={t} from={a} to={a + 0.62} inner={0.21} ink={a < W[68]} n={50} />
        ))}
      <BlockTitle t={t + 0.4} rows={title} size={77} alpha={alpha} top={96} />
      {[63, 65].map((i, j) => (
        <BlockTag key={i} a={W[i]} b={W[i + 2] - 0.1} t={t} text={j + 1 + " MENIT"} size={112} top={95} />
      ))}
      <BlockTag t={t} text="3×" size={150} a={W[94]} b={W[100] - 0.23} top={124} />
      <BlockTag t={t} text="HACIH!" size={151} a={W[32]} b={W[32] + 0.76} top={150} />
      {!loop && frame > 0 && <BlockCaptions t={t} words={caps} />}
    </AbsoluteFill>
  );
};
