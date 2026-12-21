/* Channel art for Blok Town (the blocky look, DESIGN-blocky.md section 14): avatar 800x800 and banner 2048x1152, stills for YouTube Studio.
   "Blok" is the Indonesian play on "block" (ian 2026-12-11). The same kit as the videos: R15 cast at people scale, the low-poly "segar" set. */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill } from "remotion";
import { box, hash, lp, TONE as P } from "./blocky/lowpoly.ts";
import { caping, face, hut, M, motorbike, parasol, person, PS, rod, tree, type V3 } from "./blocky/kit.ts";
import { FONT_BOLD } from "./tokens.ts";
import { useFonts } from "./FunFact.tsx";
import { BASE, RUN } from "./BlockyBase.tsx";

type Shot = "avatar" | "banner";

/** a kampung street: the road along x, houses and trees behind, hills, the cast at people scale */
const buildTown = () => {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M(P.grass[1])); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  box(g, [400, 0.08, 10], [0, 0.02, 0], M("#7c7f86"));
  for (const z of [-5.9, 5.9]) box(g, [400, 0.06, 1.8], [0, 0.01, z], M(P.dirt));
  for (let x = -200; x < 200; x += 6) box(g, [2.6, 0.1, 0.25], [x, 0.03, 0], M("#e9e4d6"));
  for (let k = 0; k < 26; k++) { const x = -78 + k * 6.2 + (hash(k, 1, 1) - 0.5) * 2; if (k % 4 === 2) tree(g, [x, 0, -13], 1.3, k); else hut(g, [x, 0, -13 - hash(k, 2, 2) * 3], k); }
  for (let k = 0; k < 30; k++) { const x = -110 + k * 7.5; if (k % 3) hut(g, [x, 1.5 + hash(k, 3, 3) * 2, -30 - hash(k, 4, 4) * 6], k + 40); else tree(g, [x, 1.5, -28], 1.5, k); }
  for (let k = 0; k < 9; k++) lp(g, new THREE.ConeGeometry(30 + hash(k, 5, 5) * 20, 34 + hash(k, 6, 6) * 22, 7), P.hills[k % 3], [-160 + k * 40, 10, -110], 3);
  for (let z = -60; z < 60; z += 18) rod(g, [7.2, 0, z * 3], [7.2, 16, z * 3], 0.2, "#8a8f98");
  parasol(g, [16, 0, 4.5], "#e8322a", "#ffffff"); motorbike(g, [-17, 0, 4.4], 0.3, "#1d78d8", PS); motorbike(g, [24, 0, -4.2], -0.4, "#f2c230", PS);
  for (let k = 0; k < 6; k++) lp(g, new THREE.IcosahedronGeometry(5 + hash(k, 7, 7) * 3, 0), P.cloud, [-90 + k * 36, 46 + hash(k, 8, 8) * 10, -120], 0.4, false);
  // the near verge (filled for the TV view of the banner): a bamboo fence, small bushes and flowers
  for (let x = -40; x <= 40; x += 0.9) rod(g, [x, 0, 11], [x, 1.4, 11], 0.07, P.bamboo);
  for (const y of [0.5, 1.1]) rod(g, [-40, y, 11], [40, y, 11], 0.06, "#b8913f");
  for (let k = 0; k < 30; k++) lp(g, new THREE.IcosahedronGeometry(0.45 + hash(k, 9, 9) * 0.3, 0), k % 3 ? P.bush : P.crown[k % 3], [-38 + k * 2.6 + hash(k, 2, 9), 0.4, 12.2 + hash(k, 1, 9) * 0.8], 0.15);
  for (let k = 0; k < 24; k++) lp(g, new THREE.IcosahedronGeometry(0.16, 0), ["#f2c230", "#ff8fb1", "#ffffff"][k % 3], [-30 + k * 2.5 + hash(k, 4, 9), 0.25, 13.4 + hash(k, 5, 9) * 1.5], 0.03);
  return g;
};

/** the cast: the mascot is the first blocky character ian designed (BlockyBase: grey hoodie, its run pose) with the modern "two block" hair (ian 2026-12-11), laughing; a grandpa with a peci and glasses, a boy in a caping */
const castTown = () => {
  const g = new THREE.Group();
  const add = (k: number, f: string, extra: Parameters<typeof person>[2], p: V3, rotY: number) => { const a = person(k, f, extra); a.root.position.set(...p); a.root.rotation.y = rotY; a.root.scale.setScalar(PS); g.add(a.root); return a; };
  const mascot = add(2, "laugh", { ...BASE, hair: { style: "two block", color: BASE.hair.color } }, [0, 0, 2], 0.45);
  const kakek = add(0, "happy", { skin: "#c98f68", hair: { style: "cepak", color: "#e6e6e6" }, accessories: [{ kind: "peci", color: "#1d1a1c" }, { kind: "kacamata", color: "#2a2a2a" }],
    outfit: { torso: { kind: "plain", color: "#f4f1ea" }, sleeves: { color: "#f4f1ea" }, legs: { color: "#3a6a5a", shoes: "#6b4a2b" } } }, [0, 0, 2], -0.35);
  const boy = add(4, "wink", { accessories: [caping(1)], outfit: { torso: { kind: "stripes", color: "#f2c230", color2: "#ffffff", bands: 4 }, sleeves: { color: "#f2c230", length: 0.35 }, legs: { color: "#2f6b4f", length: 0.45, shoes: "#2c2c31" } } }, [0, 0, 2], 0.3);
  mascot.setPose(RUN); face(mascot, "laugh");
  kakek.setPose({ "L.shoulderPitch": 160, "L.elbow": 20, "R.shoulderRoll": 15 }); boy.setPose({ "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 40, "R.elbow": 40 });
  return { g, mascot, kakek, boy };
};

const Stage: React.FC<{ shot: Shot }> = ({ shot }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castTown(); g.add(buildTown(), cast.g); return { g, cast }; }, []);
  const { mascot, kakek, boy } = world.cast;
  if (shot === "avatar") {
    mascot.root.position.set(0, 0, 2); mascot.root.rotation.y = 0.85; kakek.root.visible = boy.root.visible = false;
    camera.position.set(1.2, 2.7, 10.6); camera.lookAt(0.3, 2.15, 2);
  } else {   // the cast stands either side of the title, inside the banner's safe area
    mascot.root.position.set(-5.2, 0, 2.4); mascot.root.rotation.y = 1.1; kakek.root.position.set(5.8, 0, 2.0);
    boy.root.visible = false;   // two on the banner: the hero running in, the grandpa waving
    camera.position.set(0, 3.6, 26); camera.lookAt(0, 1.9, 2);
  }
  camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 60, 260); }, [scene]);
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-30, 50, 40]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005}
        shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} shadow-camera-far={200} />
      <primitive object={world.g} />
    </>
  );
};

const Scene: React.FC<{ shot: Shot; w: number; h: number; fov: number }> = ({ shot, w, h, fov }) => (
  <ThreeCanvas width={w} height={h} shadows camera={{ fov, near: 0.1, far: 600 }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
    <Stage shot={shot} />
  </ThreeCanvas>
);

export const BlokTownAvatar: React.FC = () => (
  <AbsoluteFill><Scene shot="avatar" w={800} h={800} fov={30} /></AbsoluteFill>
);

const INK = "#1d1a1c", CREAM = "#fff4d8", RED = "#e8322a", YELLOW = "#f2c230";
export const BlokTownBanner: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill>
      <Scene shot="banner" w={2048} h={1152} fov={30} />
      {/* safe area for every screen: 1235 x 338, centred (x 406..1641, y 407..745) */}
      <div style={{ position: "absolute", left: 724, width: 600, top: 462, textAlign: "center", fontFamily: FONT_BOLD }}>
        <div style={{ display: "inline-block", background: RED, color: CREAM, fontWeight: 700, fontSize: 96, lineHeight: 1, padding: "14px 28px 10px", whiteSpace: "nowrap",
          border: `8px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, letterSpacing: 4 }}>BLOK TOWN</div>
        <div style={{ marginTop: 22, display: "inline-block", background: YELLOW, color: INK, fontWeight: 700, fontSize: 32, padding: "6px 20px",
          border: `5px solid ${INK}`, transform: "rotate(-2deg)" }}>cerita absurd warga blok</div>
      </div>
    </AbsoluteFill>
  );
};
