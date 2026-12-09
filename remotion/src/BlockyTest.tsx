// Style test: one frame in a blocky-avatar look, using the avatar from enraidev/roblox-animation-free-skill (MIT).
// Scene: a kampung yard, Pak beats a hanging mattress with a rattan beater, a boy watches the dust fly.
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Avatar15 as Avatar } from "./blocky/r15.ts";
import { box, canvasTex, hash, lp, m, TONE, type Tone } from "./blocky/lowpoly.ts";

const W = 1080, H = 1920;

const buildScene = (P: Tone) => {
  const g = new THREE.Group();
  // low-poly ground: a jittered grid, flat shaded, two greens per triangle
  const groundGeo = new THREE.PlaneGeometry(120, 120, 60, 60); groundGeo.rotateX(-Math.PI / 2);
  const gp = groundGeo.attributes.position;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i); const calm = Math.min(1, Math.hypot(x - 3, z) / 14); gp.setY(i, (hash(x, 0, z) - 0.5) * 0.5 * calm + (z < -20 ? (hash(z, x, 1) * 2) : 0)); }
  const flat = groundGeo.toNonIndexed(); flat.computeVertexNormals();
  const cols: number[] = [], [ga, gb, gc] = P.grass.map((c) => new THREE.Color(c));
  for (let t = 0; t < flat.attributes.position.count / 3; t++) { const c = [ga, gb, gc][Math.floor(hash(t, 3, 7) * 3)]; for (let k = 0; k < 3; k++) cols.push(c.r, c.g, c.b); }
  flat.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  const ground = new THREE.Mesh(flat, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 }));
  ground.receiveShadow = true; g.add(ground);
  // dirt path
  lp(g, new THREE.BoxGeometry(5, 0.2, 30, 4, 1, 12), P.dirt, [-4.5, 0.02, -2], 0.18);
  // house wall behind: painted plaster, a window with blue frame, a door, tiled roof edge
  const wall = m({ color: P.wall }), frame = m({ color: P.frame }), dark = m({ color: "#24303c", roughness: 0.4 });
  box(g, [26, 9, 1], [0, 4.5, -9], wall);
  box(g, [26, 0.8, 1.2], [0, 0.4, -8.9], m({ color: P.plinth })); // plinth
  box(g, [4.4, 3.6, 0.3], [4, 5, -8.45], frame); box(g, [3.6, 2.8, 0.32], [4, 5, -8.42], dark);
  box(g, [0.25, 2.8, 0.36], [4, 5, -8.38], frame); box(g, [3.6, 0.25, 0.36], [4, 5, -8.38], frame);
  box(g, [3, 6, 0.3], [-4.5, 3, -8.45], m({ color: P.door })); box(g, [0.3, 0.3, 0.4], [-3.4, 3, -8.3], m({ color: "#e0b040", metalness: 0.6, roughness: 0.3 }));
  const tile = m({ color: P.roof });
  for (let i = 0; i < 14; i++) box(g, [2, 0.6, 3], [-13 + i * 2, 9.2, -8.2], tile, [0.35, 0, 0]);
  // low-poly trees behind the wall: faceted trunks, crowns of a few jittered icosahedra; two pines
  for (const [x, z, h] of [[-7, -13, 11], [12, -14, 12], [1.5, -17, 14]] as const) {
    lp(g, new THREE.CylinderGeometry(0.45, 0.7, h, 6, 3), P.trunk, [x, h / 2, z], 0.25);
    lp(g, new THREE.IcosahedronGeometry(3.4, 1), P.crown[0], [x, h + 1, z], 0.9);
    lp(g, new THREE.IcosahedronGeometry(2.4, 0), P.crown[1], [x + 2.2, h - 0.2, z + 0.6], 0.6);
    lp(g, new THREE.IcosahedronGeometry(2.2, 0), P.crown[2], [x - 2, h + 0.4, z + 0.8], 0.6);
  }
  for (const [x, z] of [[-14, -12], [17, -11]] as const) {
    lp(g, new THREE.CylinderGeometry(0.35, 0.5, 3, 5), P.trunk, [x, 1.5, z], 0.15);
    for (let k = 0; k < 3; k++) lp(g, new THREE.ConeGeometry(3 - k * 0.7, 3.6, 7), P.pine[k % 2], [x, 4 + k * 2.2, z], 0.35);
  }
  // distant hills and low-poly clouds
  for (const [x, z, r, k] of [[-30, -60, 22, 0], [10, -70, 28, 1], [45, -55, 20, 2]] as const) lp(g, new THREE.IcosahedronGeometry(r, 1), P.hills[k], [x, -r * 0.55, z], 2.5);
  for (const [x, y, z] of [[-14, 34, -60], [16, 38, -65]] as const)
    for (let k = 0; k < 4; k++) lp(g, new THREE.IcosahedronGeometry(1.4 + hash(k, x, 1) * 1.2, 0), P.cloud, [x + k * 2.2, y + hash(k, y, 2) * 1.2, z], 0.4, false);
  // bushes along the wall and rocks in the grass
  for (const [x, z, sc] of [[-9, -7.6, 1.3], [9.5, -7.7, 1.5], [11.8, -7.4, 1.1], [-1.8, -7.6, 1]] as const) lp(g, new THREE.IcosahedronGeometry(sc, 1), P.bush, [x, sc * 0.6, z], 0.45);
  for (const [x, z, sc] of [[10.5, 4, 0.7], [-5.8, 6, 0.5], [11.6, 4.6, 0.4], [0.5, 7.5, 0.35]] as const) lp(g, new THREE.DodecahedronGeometry(sc, 0), P.rock, [x, sc * 0.4, z], sc * 0.5);

  // clothesline: two bamboo poles and a line, a striped kapuk mattress folded over it
  const bamboo = m({ color: P.bamboo });
  for (const x of [-3, 9]) box(g, [0.35, 7.5, 0.35], [x, 3.75, -2], bamboo);
  const line = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 12), m({ color: "#eeeeee" }));
  line.rotation.z = Math.PI / 2; line.position.set(3, 7.2, -2); g.add(line);
  const ticking = canvasTex(256, 256, (c) => {
    c.fillStyle = "#f3efe6"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#c84a4a" : "#2f5fa0"; c.fillRect(i * 32 + 6, 0, 10, 256); }
  });
  const mattress = m({ map: ticking });
  box(g, [6, 4.6, 0.7], [3, 4.9, -1.55], mattress); // front half hanging
  box(g, [6, 4.6, 0.7], [3, 4.9, -2.45], mattress); // back half
  box(g, [6, 0.7, 1.6], [3, 7.25, -2], mattress);   // the fold over the line

  // dust: little grey cubes bursting from where the beater hits
  const dust = new THREE.MeshStandardMaterial({ color: "#e2d6bd", transparent: true, opacity: 0.8, flatShading: true, roughness: 1 });
  const rnd = (i: number) => (Math.sin(i * 91.7) * 43758.5) % 1;
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4, r = 0.7 + Math.abs(rnd(i)) * 2.6, s = 0.2 + Math.abs(rnd(i + 5)) * 0.35;
    const puff = lp(g, new THREE.IcosahedronGeometry(s * 0.8, 0), "#e2d6bd", [4.1 + Math.cos(a) * r, 4.4 + Math.sin(a) * r * 0.8, -0.9 + Math.abs(rnd(i + 9)) * 0.8], s * 0.3, false);
    puff.material = dust;
  }
  return g;
};

const castScene = () => {
  const g = new THREE.Group();
  // Pak: sarong-coloured legs, white singlet, peci-like dark beanie
  const pak = new Avatar({ skin: "#b9805a", hair: { style: "cepak", color: "#1d1d22" }, accessories: [{ kind: "peci", color: "#1f1f24" }], outfit: { torso: { kind: "plain", color: "#f4f2ec" }, sleeves: { color: "#f4f2ec", length: 0 }, legs: { color: "#2f6b4f", shoes: "#3a2a20" } } }, "smile");
  pak.setPose({ "L.shoulderPitch": 95, "L.elbow": 10, "R.shoulderPitch": -20, "R.shoulderRoll": 12, "R.elbow": 35, torsoPitch: 8, headYaw: -45, "L.hipPitch": 25, "L.knee": 20, "R.hipPitch": -15, "R.knee": 15 });
  pak.root.position.set(-0.7, 0, 0.9); pak.root.rotation.y = 1.5;
  // rattan beater in the raised right hand (pretzel loop on a stick)
  const hand = pak.handAnchor("L"); // far hand, so the arm does not cover his face
  const rattan = m({ color: "#c79a4c", roughness: 0.6 });
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.2), rattan); stick.position.y = -1.1; hand.add(stick);
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.08, 8, 24), rattan); loop.position.y = -2.8; loop.rotation.y = Math.PI / 2; hand.add(loop);
  g.add(pak.root);

  // the boy: striped shirt, shorts, watching with shock
  const boy = new Avatar({ skin: "#c98f68", hair: { style: "runcing", color: "#18161a" }, outfit: { torso: { kind: "stripes", color: "#f2c230", color2: "#e2602e", bands: 5 }, sleeves: { color: "#f2c230", length: 0.35 }, legs: { color: "#2b3a67", length: 0.45, shoes: "#f2f0ee" } } }, "smile");
  boy.setPose({ "L.shoulderPitch": 40, "L.shoulderRoll": 25, "L.elbow": 95, "R.shoulderPitch": 40, "R.shoulderRoll": 25, "R.elbow": 95, "L.knee": 8, "R.hipPitch": -10, headYaw: -10, headPitch: -6 });
  boy.root.scale.setScalar(0.8); boy.root.position.set(6.8, 0, 2.6); boy.root.rotation.y = -0.5;
  g.add(boy.root);
  return g;
};

const Stage: React.FC<{ P: Tone }> = ({ P }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(); g.add(buildScene(P), castScene()); return g; }, [P]);
  useLayoutEffect(() => {
    camera.position.set(3.2, 7.5, 26); camera.lookAt(3.2, 5.6, 0); camera.updateProjectionMatrix();
    scene.fog = new THREE.Fog(P.fog, 30, 70);
  }, [camera, scene, P]);
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-12, 22, 14]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20} />
      <primitive object={world} />
    </>
  );
};

export const BlockyTest: React.FC = () => (
  <ThreeCanvas width={W} height={H} shadows camera={{ fov: 44, near: 0.1, far: 200 }} gl={{ antialias: true }}>
    <Stage P={TONE} />
  </ThreeCanvas>
);
