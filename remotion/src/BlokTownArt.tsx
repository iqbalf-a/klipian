// Channel art for the existing BlokTownAvatar and BlokTownBanner stills.
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { AbsoluteFill } from "remotion";
import { hash } from "./blocky/lowpoly.ts";
import { PS, type V3 } from "./blocky/kit.ts";
import { createCity } from "./blocky/city.ts";
import { createCityLife } from "./blocky/cityLife.ts";
import { createOutdoor, OutdoorLens, studUv } from "./blocky/outdoor.tsx";
import { ACCESSORIES } from "./blocky/r15.ts";
import { FONT_BOLD } from "./tokens.ts";
import { useFonts } from "./FunFact.tsx";
import { RUN } from "./BlockyBase.tsx";
import { createSoft3D } from "./blocky/soft3d.ts";
import { createHero, createNpc } from "./blocky/wardrobe.ts";

type Shot = "avatar" | "banner";

function buildTown(gl: THREE.WebGLRenderer, portrait: boolean) {
  const g = new THREE.Group();
  const day = createOutdoor(gl, [0, 1, -3]);
  const city = createCity();
  const life = createCityLife(city, { area: [-103, 103, -157, -26], origin: [0, -28], seed: 42, people: 0 });
  life.update(1);
  g.add(day.rig, life.root);
  const block = (parent: THREE.Group, size: V3, pos: V3, material: THREE.Material, scale = 5) => {
    const geo = new THREE.BoxGeometry(...size);
    studUv(geo, scale);
    const m = new THREE.Mesh(geo, material);
    m.castShadow = m.receiveShadow = true;
    m.position.set(...pos);
    parent.add(m);
    return m;
  };

  const pavement = city.solid("concrete", "#cec5b6"),
    curb = city.solid("concrete", "#ebe3d4");
  const road = city.solid("concrete", "#62616a"),
    paint = city.plain("#fff5da");
  block(g, [240, 0.3, 192], [0, -0.48, -70], road, 8);
  block(g, [105, 0.3, 16], [0, -0.15, 0], road, 4);
  for (let x = -32; x <= 32; x += 6) block(g, [3, 0.012, 0.16], [x, 0.006, -0.7], paint);
  for (const side of [-1, 1]) {
    block(g, [104, 0.38, 3.8], [0, -0.035, side * 10], pavement);
    for (let i = -17; i <= 17; i++) block(g, [1.975, 0.36, 0.3], [i * 2, 0, side * 8.1], curb, 2);
  }
  // A gap between the houses looks down the next street, with taller blocks in the haze.
  const terracotta = city.solid("roof", "#f4a77f"),
    fascia = city.plain("#fff0d3");
  for (const side of [-1, 1]) {
    block(g, [40, 0.42, 14], [side * 25, -0.06, -18.8], pavement);
    for (let i = 0; i < 3; i++) {
      const x = side * (10.8 + i * 12);
      const seed = (side === 1 ? [4, 5, 6] : [2, 6, 8])[i];
      const floors = seed === 6 || i === 2 ? 1 : 2;
      const house = city.building([x, 0.16, -17], 0, seed, { w: 10.6, d: 8, floors, shop: false });
      g.add(house);
      // Ridged tile roofs on the lower homes, contrasting with the brick terraces.
      if (floors === 1) {
        const eave = floors * 6 + 1.3;
        for (const s of [-1, 1]) {
          block(house, [11.44, 0.22, 5.15], [0, eave + 0.85, 2.36 * s], terracotta, 3).rotation.x = s * 0.39;
          block(house, [11.46, 0.22, 0.22], [0, eave - 0.2, 4.74 * s], fascia);
        }
        block(house, [11.6, 0.27, 0.32], [0, eave + 1.86, 0], terracotta);
      }
      if (i === 1) {
        const stripe = city.plain(side === 1 ? "#087472" : "#cc4930");
        for (let j = -8; j <= 8; j++) {
          block(house, [0.6, 0.13, 2.05], [j * 0.6, 5.3, 4.98], j % 2 ? fascia : stripe).rotation.x = 0.26;
          block(house, [0.6, 0.34, 0.1], [j * 0.6, 4.91, 5.96], j % 2 ? fascia : stripe);
        }
      }
    }
    for (const [i, x] of [5.55, 16.8, 27.95].entries()) {
      g.add(city.tree([side * x, 0.16, -10.25], i === 0 ? 1.08 : 1.5, 10 + i + side));
    }
  }
  if (!portrait) {
    // A grassy verge with a timber fence frames the full TV image below the mobile crop.
    block(g, [55, 0.4, 15], [0, -0.06, 19], city.solid("grass", "#96be5f"));
    g.add(day.grass([-13, 13, 11.7, 25], 0.15, 205));
    const wood = city.solid("wood", "#dca26b");
    for (const side of [-1, 1]) g.add(city.tree([side * 13, 0.15, 12.6], 1.33, side + 6));
    for (let x = -14; x <= 14; x += 1.8) block(g, [0.16, 0.91, 0.16], [x, 0.57, 12.6], wood, 2);
    for (const y of [0.45, 0.82]) block(g, [32, 0.14, 0.12], [0, y, 12.7], wood, 2);
    for (let i = 0; i < 65; i++) {
      const x = hash(i, 3, 2) * 24 - 12,
        z = 13 + hash(i, 4, 9) * 6;
      const flower = new THREE.Group();
      flower.position.set(x, 0.14, z);
      flower.rotation.y = hash(i, 1, 2) * 6;
      const petal = city.plain(["#ffb525", "#fff5d0", "#ef6072"][i % 3]);
      const h = 0.37 + hash(i, 5, 4) * 0.35;
      block(flower, [0.025, h, 0.025], [0, h / 2, 0], city.plain("#51783a"));
      for (let j = 0; j < 5; j++) {
        const a = j * Math.PI * 0.4;
        block(flower, [0.075, 0.06, 0.12], [0.08 * Math.sin(a), h, 0.08 * Math.cos(a)], petal).rotation.set(0, a, 0);
      }
      block(flower, [0.1, 0.08, 0.1], [0, h + 0.015, 0], city.plain("#ff8b17"));
      g.add(flower);
    }
  }
  return { g, day, city, life };
}

// A rounded block silhouette with separate flight feathers, comb, beak and bent legs.
// The centre bird is airborne and the two on the ground are on opposite strides.
function chicken(city: ReturnType<typeof createCity>, i: number) {
  const root = new THREE.Group(),
    body = new THREE.Group();
  root.add(body);
  body.position.y = 0.89;
  body.rotation.x = [0.13, -0.12, 0.2][i];
  const ivory = "#fff6df",
    gold = "#ff9a1f",
    red = "#ed3020";
  const coat = [ivory, "#cc5824", ivory][i],
    wing = ["#e9d9bf", "#ef8131", "#fff2d1"][i];
  const tail = ["#223341", "#47302a", "#b85221"][i];
  const part = (parent: THREE.Group, size: V3, p: V3, color: string, r = 0.07) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(...size, 3, r), city.plain(color, 0.53));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.position.set(...p);
    parent.add(mesh);
    return mesh;
  };
  part(body, [0.82, 0.79, 1.02], [0, 0, 0], coat, 0.25);
  part(body, [0.68, 0.75, 0.68], [0, 0.42, 0.43], coat, 0.18);
  part(body, [0.36, 0.16, 0.32], [0, 0.39, 0.85], gold).rotation.x = 0.08;
  part(body, [0.27, 0.095, 0.25], [0, 0.245, 0.82], "#ef7510").rotation.x = 0.28;
  part(body, [0.2, 0.26, 0.17], [0, 0.15, 0.72], red);
  for (let j = -1; j <= 1; j++) {
    part(body, [0.19, j === 0 ? 0.33 : 0.25, 0.2], [0, 0.83, 0.43 + j * 0.16], red, 0.09).rotation.x = -0.2;
    part(body, [0.17, 0.54, 0.3], [j * 0.16, 0.26, -0.54], tail).rotation.set(-0.6 + j * 0.1, 0, -j * 0.35);
  }
  for (const s of [-1, 1]) {
    part(body, [0.07, 0.175, 0.165], [s * 0.328, 0.54, 0.554], "#171222");
    part(body, [0.03, 0.048, 0.045], [s * 0.364, 0.579, 0.575], "#ffffff");
    const fan = new THREE.Group();
    fan.position.set(s * 0.34, 0.13, 0.18);
    fan.rotation.set([0.24, 0.8, -0.32][i], s * 0.43, s * (i === 1 ? 0.91 : 0.16));
    body.add(fan);
    part(fan, [0.25, 0.4, 0.54], [s * 0.12, 0, -0.18], wing, 0.12);
    for (let j = 0; j < 3; j++)
      part(fan, [0.14, 0.145, 0.44 - j * 0.06], [s * 0.17, 0.14 - j * 0.14, -0.46 + j * 0.06], wing).rotation.x =
        0.3 - j * 0.19;
    const forward = s === (i === 2 ? -1 : 1);
    const ankle = new THREE.Vector3(s * 0.17, forward && i !== 1 ? 0.065 : 0.27, forward ? 0.23 : -0.45);
    const leg = new THREE.Vector3(s * 0.17, 0.63, 0).sub(ankle);
    const shin = part(root, [0.095, leg.length(), 0.095], ankle.clone().addScaledVector(leg, 0.5).toArray(), gold);
    shin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), leg.normalize());
    for (const toe of [-1, 0, 1])
      part(root, [0.062, 0.073, 0.24], [ankle.x + toe * 0.055, ankle.y, ankle.z + 0.055], gold).rotation.set(
        forward ? 0 : 0.5,
        toe * 0.47,
        0,
      );
  }
  return root;
}

// Both images use the wardrobe's current lead. The square crop brings the face close enough for a small round icon.
function buildArt(shot: Shot, gl: THREE.WebGLRenderer) {
  const portrait = shot === "avatar";
  const look = createSoft3D([0, 2, 2]);
  const town = buildTown(gl, portrait);
  const { g, city } = town;
  const mascot = createHero(look, { face: portrait ? "laugh" : "shock" });
  mascot.root.scale.setScalar(portrait ? PS : PS * 1.08);
  g.add(mascot.root);
  if (portrait) {
    mascot.root.position.set(0, 0, 2);
    mascot.root.rotation.y = 0.44;
    mascot.setPose({ "R.shoulderRoll": 8, "L.shoulderRoll": 8, headYaw: -12, headRoll: -5, headPitch: 6 });
    return { ...town, look };
  }

  // The original chase in the banner, kept inside the centre strip visible on phones.
  mascot.root.position.set(-6.47, 0, 2.6);
  mascot.root.rotation.y = -0.75;
  mascot.setPose({ ...RUN, headYaw: 28 });
  for (const i of [0, 1, 2]) {
    const c = chicken(city, i);
    c.scale.setScalar(PS * 1.68);
    c.position.set(-3.55 + i * 2.06, i === 1 ? 0.37 : -0.025, 2.0 + (i % 2) * 1.0);
    c.rotation.y = -1.1;
    g.add(c);
  }
  const owner = createNpc(look, { skin: "#b57a52", hair: 13, outfit: "B19", face: "angry" });
  owner.root.position.set(4.44, 0, 2.6);
  owner.root.rotation.y = -0.8;
  owner.setPose({ ...RUN, headYaw: 21, headPitch: -15, "R.shoulderPitch": 165, "R.elbow": 10 });
  const boy = createNpc(look, { skin: "#e2a170", hair: 3, outfit: "B07", face: "laugh" });
  boy.root.position.set(6.42, 0.015, 2.2);
  boy.root.rotation.y = -0.35;
  boy.setPose({ "L.shoulderPitch": 90, "L.shoulderRoll": -20, "R.shoulderRoll": 4, "R.shoulderPitch": 20, "R.elbow": 110 });
  const kakek = createNpc(look, { skin: "#c98f68", hair: 18, outfit: "B18", face: "shock" });
  kakek.wardrobeAnchors().head.add(ACCESSORIES.kacamata.build("#252329"));
  kakek.root.position.set(8.39, 0.015, 1.4);
  kakek.root.rotation.y = -0.5;
  kakek.setPose({ "L.shoulderPitch": 150, "R.shoulderPitch": 150, "L.elbow": 30, "R.elbow": 30 });
  for (const a of [owner, boy, kakek]) {
    a.root.scale.setScalar(a === boy ? PS * 0.86 : PS);
    g.add(a.root);
  }
  return { ...town, look };
}

const Stage: React.FC<{ shot: Shot }> = ({ shot }) => {
  const { camera, scene, gl } = useThree();
  const { g, look, day, life, city } = useMemo(() => buildArt(shot, gl), [shot, gl]);
  useLayoutEffect(() => {
    if (shot === "avatar") {
      camera.position.set(0, 2.4, 6.25);
      camera.lookAt(0.075, 2.825, 2);
    } else {
      camera.position.set(0.3, 3.6, 33.6);
      camera.lookAt(0.3, 2.14, 2);
    }
    camera.updateProjectionMatrix();
    scene.fog = new THREE.Fog(day.haze, shot === "avatar" ? 6 : 32, shot === "avatar" ? 43 : 115);
    scene.environment = day.env;
    day.update(camera, 4);
    look.update(camera);
    return () => {
      scene.environment = null;
      scene.fog = null;
      life.dispose();
      city.dispose();
      day.dispose();
      look.dispose();
    };
  }, [camera, scene, look, day, life, city, shot]);
  return (
    <>
      <primitive object={g} />
      <OutdoorLens
        focus={() => (shot === "avatar" ? 3.9 : 31.3)}
        blur={shot === "avatar" ? 1.25 : 0.76}
        ao={0.85}
        hide={life.soft}
      />
    </>
  );
};

const Scene: React.FC<{ shot: Shot; w: number; h: number; fov: number }> = ({ shot, w, h, fov }) => (
  <ThreeCanvas
    width={w}
    height={h}
    shadows
    camera={{ fov, near: 0.1, far: 600 }}
    gl={{ antialias: true, preserveDrawingBuffer: true }}
  >
    <Stage shot={shot} />
  </ThreeCanvas>
);

export const BlokTownAvatar: React.FC = () => (
  <AbsoluteFill>
    <Scene shot="avatar" w={800} h={800} fov={30} />
  </AbsoluteFill>
);

const INK = "#1d1a1c",
  CREAM = "#fff4d8",
  RED = "#e8322a";
export const BlokTownBanner: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill>
      <Scene shot="banner" w={2048} h={1152} fov={30} />
      {/* safe area for every screen: 1235 x 338, centred (x 406..1641, y 407..745) */}
      <div style={{ position: "absolute", left: 639, width: 600, top: 422, textAlign: "center", fontFamily: FONT_BOLD }}>
        <div
          style={{
            display: "inline-block",
            background: RED,
            color: CREAM,
            fontWeight: 700,
            fontSize: 72,
            lineHeight: 1,
            padding: "10px 24px 6px",
            whiteSpace: "nowrap",
            border: `8px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            letterSpacing: 4,
          }}
        >
          BLOK TOWN
        </div>
      </div>
    </AbsoluteFill>
  );
};
