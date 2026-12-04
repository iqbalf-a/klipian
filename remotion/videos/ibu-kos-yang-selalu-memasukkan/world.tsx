/* Juragan kos dan sendok logam: this video's own world, a cartoon set (B87) on the ricks3 kit's RBox / Cyl, flat textures from flat.ts and painted() signs.
   A boarding house's shared kitchen and dining room: terracotta floor tiles, a mint kitchen wall with a white-and-blue backsplash, a window with a banana leaf, a spice rack,
   a red kitchen island with a two-burner gas hob, the soup pot (carrots and greens floating, steam), a yellow kettle with a lid, a salt jar, a spoon holder, a water gallon on its stand;
   on the right a long wooden dining table with six soup bowls, plastic stools, the yellow wall of the rooms with four numbered doors, a sandal rack and a towel line.
   Spoons, the kettle and the salt jar follow the same hand paths as the cast (cast.ts), as pure functions of the voice's seconds `t`. Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { RBox } from "../../src/ricks3/Set.tsx";
import { Glow, LightPool, Dust, Sway } from "../../src/ricks3/alive.tsx";
import { useLook } from "../../src/ricks3/pbr.tsx";
import { Ceiling, House, PHGround } from "../../src/ricks3/stage.tsx";
import { Beam, Bevel, Blob, Extrude, Lathe, Tube } from "../../src/ricks3/shapes.tsx";
import { painted } from "../../src/ricks3/core.ts";
import { flatPlanks, flatSlats, flatTiles, flatStripes } from "../../src/ricks3/flat.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import { BOWL_Z, FIST, HIDE, ISLAND, KETTLE, KETTLE_HOME, LIFT, POT, SALT_HOME, SEATS, SHAKE, SHOW, SLAM, SOUP_Y, STIR, SIP, EAT, ARYA_T, T, TABLE, TABLE_TOP, TOP, HOLDER, pourU, saltU } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const STEEL = "#dfe6ee", WOOD = "#f2a23a", WOOD_D = "#c8701e";
/** a flip-flop sole seen from above (x across, y along the foot, toe up), metres */
const SANDAL: [number, number][] = [[-0.035, -0.11], [0.03, -0.11], [0.045, -0.06], [0.04, 0.0], [0.05, 0.06], [0.04, 0.1], [0.0, 0.12], [-0.04, 0.1], [-0.048, 0.04], [-0.04, -0.03], [-0.045, -0.08]];
const METAL = { metal: 0.85, rough: 0.25 }, CERAMIC = { metal: 0, rough: 0.22 }, PLASTIC = { metal: 0, rough: 0.42 };

const sign = (txt: string, bg: string, fg: string, w = 256, h = 256, fs = 170) => painted(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${fs}px Arial Black, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, h / 2 + 8); });
const useTx = () => useMemo(() => ({
  floor: flatTiles("#f29a6b", "#d9784a", 6, 4, 4),
  backsplash: flatTiles("#fdfbf3", "#7fb8e8", 8, 1, 4),
  wallMint: flatSlats("#7fd6b8", "#74ccad", "#5fb79a", 4, 1, 8),
  wallYellow: flatStripes("#ffd166", "#ffc94a", 10, 1, 8),
  plank: flatPlanks(WOOD, WOOD_D, 3, 1, 5),
  island: flatSlats("#e0392b", "#d43226", "#a8231a", 3, 1, 6),
  towel: flatStripes("#2f7fd8", "#fff3d6", 1, 1, 6),
  d1: sign("1", "#2f7fd8", "#fff3d6"), d2: sign("2", "#2f7fd8", "#fff3d6"), d3: sign("3", "#2f7fd8", "#fff3d6"), d4: sign("4", "#2f7fd8", "#fff3d6"),
  garam: sign("GARAM", "#fff3d6", "#2f7fd8", 512, 200, 120), kos: sign("KOS HAIKAL", "#2b2d3c", "#ffd447", 1024, 220, 140),
  leaf: painted(256, 256, (c) => { c.fillStyle = "#9fd8f8"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#4fb644"; c.beginPath(); c.ellipse(150, 140, 120, 46, -0.6, 0, 7); c.fill(); c.strokeStyle = "#2f9440"; c.lineWidth = 6; c.beginPath(); c.moveTo(60, 220); c.lineTo(240, 60); c.stroke(); c.fillStyle = "#6fd04a"; c.beginPath(); c.ellipse(70, 70, 80, 30, 0.5, 0, 7); c.fill(); }),
}), []);
type Tx = ReturnType<typeof useTx>;

const Mat: React.FC<{ c: string; map?: THREE.Texture }> = ({ c, map }) => useLook() === "rich" ? <meshStandardMaterial color={c} map={map} roughness={0.55} /> : <meshToonMaterial color={c} map={map} />;
/** look "rich": the same box with a material made in code (B105) [kind, repeat, tint] in place of its flat texture */
const RB: React.FC<React.ComponentProps<typeof RBox> & { rich: [string, [number, number], string?] }> = ({ rich, ...p }) =>
  useLook() === "rich" ? <RBox {...p} map={undefined} ph={rich[0]} phRep={rich[1]} color={rich[2] ?? "#ffffff"} /> : <RBox {...p} />;
const Plane: React.FC<{ p: Pt; s: [number, number]; map?: THREE.Texture; c?: string; r?: [number, number, number] }> = ({ p, s, map, c = "#ffffff", r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r}><planeGeometry args={s} /><Mat c={c} map={map} /></mesh>
);

// ---------- a metal spoon: the handle from the hand point `p` down to the bowl (tilt in radians about z, a = about x) --------------------------------------
const Spoon: React.FC<{ p: Pt; tilt?: number; tx?: number; s?: number }> = ({ p, tilt = 0, tx = 0, s = 1 }) => (
  <group position={p} rotation={[tx, 0, tilt]} scale={s}>
    <Tube pts={[[0, 0, 0], [0, -0.1, 0.004], [0, -0.2, 0]]} r={0.006} color={STEEL} {...METAL} seg={12} />
    <Lathe profile={[[0, 0], [0.022, 0.004], [0.034, 0.016], [0.036, 0.022], [0.03, 0.02], [0, 0.008]]} rot={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.5]} pos={[0, -0.235, -0.01]} color="#c9d3de" {...METAL} seg={20} />
  </group>
);
/** a spoon standing in the pot, leaning on the rim */
const standAt = (i: number): Pt => [POT[0] + 0.1 * Math.cos(i * 1.3 + 0.4), SOUP_Y + 0.17, POT[2] + 0.08 * Math.sin(i * 1.3 + 0.4)];
const fallTo = (from: Pt, to: Pt, u: number): Pt => [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u * u, from[2] + (to[2] - from[2]) * u];

const Spoons: React.FC<{ t: number }> = ({ t }) => {
  const out: React.ReactNode[] = [];
  // the first spoon: stirred, lifted, let go on "satu", stands in the pot, stirred again, taken out by Arya and hidden
  if (t < T.satu) out.push(<Spoon key="m0" p={t < T.satu - 0.45 ? STIR(t) : LIFT(t)} tilt={0.15} />);
  else if (t < T.ngaduk - 0.2) out.push(<Spoon key="m1" p={fallTo(LIFT(T.satu), standAt(0), clamp((t - T.satu) / 0.3))} tilt={0.15 + 0.25 * clamp((t - T.satu) / 0.3)} />);
  else if (t < T.ngaduk + 0.8) out.push(<Spoon key="m2" p={STIR(t)} tilt={0.2} />);
  else if (t < T.nyembunyi + 0.1) out.push(<Spoon key="m3" p={standAt(0)} tilt={0.4} />);
  else if (t < T.nyembunyi + 0.6) out.push(<Spoon key="m4" p={HIDE(t)} tilt={0.3} />);
  // the next day: a new spoon in the pot until Arya cooks himself
  if (t >= T.besok && t < T.minggu - 0.1) out.push(<Spoon key="n" p={standAt(2)} tilt={-0.35} />);
  // Arya's ladle while he stirs
  if (t >= T.minggu && t < T.garam - 0.25) out.push(<Spoon key="ladle" p={STIR(t)} tilt={0.2} s={1.25} />);
  // five spoons in his fist, then into the pot one after another
  if (t >= T.dia - 0.1 && t < T.depan - 0.1) for (let i = 0; i < 5; i++) {
    const tf = T.lima + i * 0.12, f = FIST(Math.min(t, tf));
    out.push(<Spoon key={`f${i}`} p={t < tf ? [f[0] + (i - 2) * 0.025, f[1], f[2] + 0.01 * i] : fallTo([f[0] + (i - 2) * 0.025, f[1], f[2]], standAt(i + 3), clamp((t - tf) / 0.28))} tilt={(i - 2) * 0.12} />);
  }
  // Haikal's spoon held up high, plunked in on "sendok,"
  if (t >= T.balik + 0.1 && t < T.depan - 0.1) out.push(<Spoon key="show" p={t < T.sendokK + 0.25 ? SHOW(t) : fallTo(SHOW(T.sendokK + 0.25), standAt(9), clamp((t - T.sendokK - 0.25) / 0.25))} tilt={t < T.sendokK ? 0 : 0.3} s={1.15} />);
  // the next week: Arya throws one in, hard
  if (t >= T.arya3 - 0.1) out.push(<Spoon key="slam" p={t < T.satu2 + 0.25 ? SLAM(t) : fallTo(SLAM(T.satu2 + 0.25), standAt(4), clamp((t - T.satu2 - 0.25) / 0.2))} tilt={0.25} s={1.15} />);
  // the spoons of the tenants eating, and Ozan's tasting spoon
  const eats: [number, number, number, number][] = [[SEATS[0], 0, T.makan - 0.2, 3.2], [SEATS[1], 1.6, T.makan, 2.6], [SEATS[2], 2.4, T.makan + 0.1, 3.0], [SEATS[3], 0.7, T.makan - 0.1, 3.4], [SEATS[4], 3.0, T.makan + 0.2, 2.8], [ARYA_T[0] + 0.35, 1.1, T.sup, 2.3]];
  eats.forEach(([x, ph, a, d], i) => { if (t >= a + 0.35 && t < a + d - 0.35) out.push(<Spoon key={`e${i}`} p={EAT(x, ph)(t)} s={0.7} />); });
  if (t >= T.ozan + 0.3 && t < T.ozan + 1.0) out.push(<Spoon key="sip" p={SIP(t)} s={0.7} />);
  return <>{out}</>;
};

// ---------- the soup pot, with steam and the splashes ------------------------------------------------------------------------------------
const VEG = [[0.08, 0.05, "#f08a2c"], [-0.09, 0.03, "#6fd04a"], [0.02, -0.1, "#f08a2c"], [-0.05, 0.11, "#3fae49"], [0.12, -0.06, "#fff3d6"], [-0.13, -0.05, "#f08a2c"]] as const;
const Splash: React.FC<{ t: number; t0: number; big?: boolean }> = ({ t, t0, big }) => {
  const u = (t - t0) / 0.6; if (u < 0 || u > 1) return null;
  return <group position={[POT[0], SOUP_Y + 0.01, POT[2]]}>{Array.from({ length: big ? 10 : 6 }, (_, i) => { const a = (i / (big ? 10 : 6)) * 6.28, r = (big ? 0.2 : 0.12) * u; return <mesh key={i} position={[Math.cos(a) * r, (big ? 0.32 : 0.18) * Math.sin(u * Math.PI), Math.sin(a) * r]} scale={big ? 0.028 : 0.02}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color="#ffe08a" /></mesh>; })}</group>;
};
const SoupPot: React.FC<{ t: number }> = ({ t }) => {
  const level = 0.2 + 0.015 * pourU(t, T.nuang - 0.5) + 0.015 * pourU(t, T.diam - 0.4);
  return (
    <group>
      <group position={POT}>
        {/* a steel stock pot: a rounded foot, straight walls, a rolled rim, two riveted loop handles */}
        <Lathe profile={[[0, 0], [0.19, 0], [0.205, 0.012], [0.21, 0.04], [0.21, 0.222], [0.222, 0.232], [0.225, 0.243], [0.213, 0.248], [0.2, 0.238], [0.2, 0.014], [0, 0.014]]} color={STEEL} {...METAL} seg={48} />
        {[1, -1].map((s) => <group key={s} scale={[s, 1, 1]}>
          <Tube pts={[[0.205, 0.165, -0.065], [0.255, 0.19, -0.055], [0.278, 0.205, 0], [0.255, 0.19, 0.055], [0.205, 0.165, 0.065]]} r={0.011} color="#2b2d3c" metal={0.4} rough={0.35} seg={24} />
          {[-0.065, 0.065].map((z) => <Lathe key={z} profile={[[0, 0], [0.012, 0], [0.012, 0.006], [0, 0.009]]} rot={[0, 0, -Math.PI / 2]} pos={[0.208, 0.165, z]} color="#2b2d3c" {...METAL} seg={10} />)}
        </group>)}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, level, 0]}><circleGeometry args={[0.195, 28]} /><Mat c="#f2b84a" /></mesh>
        {VEG.map(([x, z, c], i) => <Blob key={i} size={[0.06, 0.022, 0.055]} lumpy={0.25} seed={i + 1} seg={16} pos={[x + 0.01 * Math.sin(t * 1.6 + i), level + 0.006, z + 0.01 * Math.cos(t * 1.3 + i)]} rot={[0, i, 0]} color={c} rough={0.5} />)}
      </group>
      <Steam p={[POT[0], POT[1] + 0.26, POT[2]]} t={t} />
      <Splash t={t} t0={T.satu + 0.25} /><Splash t={t} t0={T.lima + 0.3} /><Splash t={t} t0={T.sendokK + 0.45} /><Splash t={t} t0={T.satu2 + 0.4} big />
    </group>
  );
};
const Steam: React.FC<{ p: Pt; t: number; k?: number }> = ({ p, t, k = 1 }) => (
  <group position={p}>{Array.from({ length: 7 }, (_, i) => { const u = (t * 0.5 * k + i / 7) % 1; return <mesh key={i} position={[0.06 * Math.sin(i * 2 + t * 1.1) * (0.4 + u), 0.05 + 0.75 * u, 0.03 * Math.cos(i * 3)]} scale={0.035 + 0.055 * u}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.4 * (1 - u)} depthWrite={false} /></mesh>; })}</group>
);

// ---------- the kettle: home on the right burner, or in a hand pouring; the lid opens to show it is empty ---------------------------------------------
const Kettle: React.FC<{ t: number }> = ({ t }) => {
  const u1 = pourU(t, T.nuang - 0.5), u2 = pourU(t, T.diam - 0.4), u = Math.max(u1, u2), pour = u > 0.75;
  const hx = KETTLE_HOME[0] + ((POT[0] + 0.42) - KETTLE_HOME[0]) * u, hy = KETTLE_HOME[1] + (1.38 - KETTLE_HOME[1]) * u;   // the handle follows the hands (KPOUR)
  const tilt = 0.95 * sm((u - 0.5) / 0.5), lid = sm((t - (T.kosong - 0.4)) / 0.3) * (1 - sm((t - (T.minggu - 0.3)) / 0.3));
  // B103: the kettle turns about its handle, where the hands are; the spout's tip is (-0.40, -0.01) from the handle, turned by the tilt
  const spoutX = hx - 0.4 * Math.cos(tilt) + 0.01 * Math.sin(tilt), spoutY = hy - 0.4 * Math.sin(tilt) - 0.01 * Math.cos(tilt);
  return (
    <group>
      <group position={[hx, hy, KETTLE[2]]} rotation={[0, 0, tilt]}><group position={[-0.15, -0.22, 0]}>
        {/* an enamel kettle: a wide belly narrowing to the neck (and its empty inside), a domed lid with a knob, a curved spout, a bent handle */}
        <Lathe profile={[[0, 0], [0.12, 0], [0.135, 0.018], [0.142, 0.06], [0.132, 0.118], [0.106, 0.158], [0.088, 0.178], [0.088, 0.19], [0.08, 0.19], [0.08, 0.176], [0.12, 0.12], [0.128, 0.03], [0, 0.03]]} color="#ffcf33" metal={0.1} rough={0.3} seg={40} />
        <Lathe profile={[[0, 0.031], [0.122, 0.031], [0, 0.032]]} color="#6b707e" {...METAL} seg={30} />
        <group position={[0.22 * lid, 0.186 + 0.05 * lid, 0.05 * lid]}>
          <Lathe profile={[[0, 0], [0.094, 0], [0.092, 0.012], [0.06, 0.03], [0.022, 0.038], [0, 0.039]]} color="#e0a21c" metal={0.1} rough={0.3} seg={32} />
          <Lathe profile={[[0, 0.03], [0.012, 0.03], [0.012, 0.045], [0.022, 0.055], [0.016, 0.068], [0, 0.07]]} color="#2b2d3c" {...PLASTIC} seg={16} />
        </group>
        <Tube pts={[[-0.12, 0.05, 0], [-0.17, 0.075, 0], [-0.205, 0.12, 0], [-0.23, 0.175, 0], [-0.25, 0.21, 0]]} r={0.022} color="#ffcf33" metal={0.1} rough={0.3} seg={24} />
        <Tube pts={[[0.06, 0.172, 0], [0.09, 0.255, 0], [0.16, 0.265, 0], [0.2, 0.18, 0], [0.135, 0.085, 0]]} r={0.014} color="#2b2d3c" {...PLASTIC} seg={30} />
      </group></group>
      {pour && <mesh position={[(spoutX + POT[0]) / 2 + 0.05, (spoutY + SOUP_Y) / 2, POT[2]]} rotation={[0, 0, 0.25]}><cylinderGeometry args={[0.012, 0.018, Math.max(0.05, spoutY - SOUP_Y), 8]} /><meshBasicMaterial color="#bfe8ff" transparent opacity={0.85} /></mesh>}
    </group>
  );
};

// ---------- the salt jar and its grains -------------------------------------------------------------------------------------------------
const SaltJar: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const u = saltU(t), p = u > 0.001 ? SHAKE(t) : SALT_HOME, tilt = 2.2 * u;
  return (
    <group>
      <group position={p} rotation={[0, 0, tilt]}>
        <Lathe profile={[[0, -0.08], [0.054, -0.08], [0.06, -0.072], [0.06, 0.04], [0.052, 0.066], [0.038, 0.078], [0, 0.08]]} color="#fdfbf3" {...PLASTIC} seg={28} />
        <Lathe profile={[[0, 0.074], [0.041, 0.074], [0.043, 0.108], [0.034, 0.114], [0, 0.114]]} color="#2f7fd8" {...PLASTIC} seg={24} />
        <mesh position={[0, 0, 0.061]}><planeGeometry args={[0.1, 0.04]} /><Mat c="#ffffff" map={tx.garam} /></mesh>
      </group>
      {u > 0.6 && Array.from({ length: 14 }, (_, i) => { const k = (t * 2.4 + i / 14) % 1; return <mesh key={i} position={[p[0] - 0.09 + 0.02 * Math.sin(i * 3), p[1] - 0.06 - k * (p[1] - 0.06 - SOUP_Y), p[2] + 0.02 * Math.cos(i * 5)]} scale={0.007}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color="#ffffff" /></mesh>; })}
    </group>
  );
};

// ---------- the kitchen island and the hob ----------------------------------------------------------------------------------------------------
const Burner: React.FC<{ x: number; t: number; on: boolean }> = ({ x, t, on }) => (
  <group position={[x, TOP, POT[2]]}>
    <Lathe profile={[[0, 0], [0.13, 0], [0.13, 0.02], [0.09, 0.03], [0.05, 0.036], [0, 0.036]]} color="#2b2d3c" metal={0.6} rough={0.4} seg={32} />
    {[0, 1, 2, 3].map((i) => <Tube key={i} pts={[[0.04, 0.05, 0], [0.1, 0.052, 0], [0.15, 0.05, 0]]} r={0.008} rot={[0, (i * Math.PI) / 2 + Math.PI / 4, 0]} color="#1c1e28" metal={0.5} rough={0.5} seg={8} />)}
    {on && Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.28; return <mesh key={i} position={[Math.cos(a) * 0.1, 0.045 + 0.006 * Math.sin(t * 20 + i), Math.sin(a) * 0.1]} scale={[0.012, 0.03 + 0.008 * Math.sin(t * 17 + i * 2), 0.012]}><coneGeometry args={[1, 1, 6]} /><meshBasicMaterial color={i % 2 ? "#4aa8ff" : "#7fd0ff"} /></mesh>; })}
  </group>
);
const Island: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => (
  <group>
    <RB rich={["wood", [3, 1], "#f0574a"]} size={[ISLAND.x1 - ISLAND.x0, TOP - 0.05, ISLAND.d]} pos={[(ISLAND.x0 + ISLAND.x1) / 2, (TOP - 0.05) / 2, ISLAND.z]} map={tx.island} r={0.03} />
    <RBox size={[ISLAND.x1 - ISLAND.x0 + 0.08, 0.05, ISLAND.d + 0.08]} pos={[(ISLAND.x0 + ISLAND.x1) / 2, TOP - 0.025, ISLAND.z]} color="#fff3d6" r={0.02} />
    {[-3.2, -2.4, -1.6, -0.9].map((x, i) => <Tube key={i} pts={[[x - 0.06, 0.62, ISLAND.z + ISLAND.d / 2], [x - 0.05, 0.62, ISLAND.z + ISLAND.d / 2 + 0.03], [x + 0.05, 0.62, ISLAND.z + ISLAND.d / 2 + 0.03], [x + 0.06, 0.62, ISLAND.z + ISLAND.d / 2]]} r={0.007} color="#c9d3de" {...METAL} seg={16} />)}
    <Bevel size={[1.1, 0.05, 0.46]} pos={[-2.15, TOP + 0.02, POT[2]]} color="#2e3245" metal={0.3} rough={0.18} r={0.015} />
    {[POT[0], KETTLE[0]].map((x, i) => <Lathe key={i} profile={[[0, 0], [0.028, 0], [0.03, 0.012], [0.02, 0.02], [0.01, 0.034], [0, 0.034]]} rot={[Math.PI / 2, 0, 0]} pos={[x, TOP + 0.02, POT[2] + 0.23]} color="#e8e8ee" {...METAL} seg={20} />)}
    <Burner x={POT[0]} t={t} on /><Burner x={KETTLE[0]} t={t} on={t > T.besok && t < T.kosong - 0.3} />
    {/* the spoon holder: a tin cup of spoons */}
    <group position={HOLDER}><Lathe profile={[[0, 0], [0.05, 0], [0.055, 0.005], [0.058, 0.135], [0.062, 0.14], [0.054, 0.14], [0.052, 0.01], [0, 0.01]]} color="#3cc4b0" metal={0.5} rough={0.3} seg={28} />{[0, 1, 2].map((i) => <Spoon key={i} p={[0.02 * (i - 1), 0.32, 0.01 * i]} tilt={(i - 1) * 0.2} s={0.9} />)}</group>
    {/* a chopping board with a carrot and a knife, a bowl of chillies */}
    <Extrude outline={[[-0.21, -0.14], [0.17, -0.14], [0.21, -0.1], [0.21, 0.1], [0.17, 0.14], [-0.17, 0.14], [-0.21, 0.1]]} depth={0.025} bevel={0.006} rot={[-Math.PI / 2, 0, 0]} pos={[-0.85, TOP + 0.013, -0.85]} ph="wood" rep={[0.6, 0.4]} color="#f3c890" />
    {/* a carrot: a tapering lumpy root with a green top */}
    <group position={[-0.88, TOP + 0.05, -0.85]} rotation={[0, 0.3, Math.PI / 2]}>
      <Lathe profile={[[0, -0.1], [0.008, -0.09], [0.016, -0.04], [0.022, 0.02], [0.026, 0.07], [0.024, 0.09], [0.012, 0.1], [0, 0.1]]} color="#f08a2c" rough={0.55} seg={16} />
      {[-0.4, 0, 0.4].map((a, i) => <Tube key={i} pts={[[0, 0.1, 0], [0.01 * Math.sin(a), 0.14, 0.01], [0.03 * Math.sin(a), 0.17, 0.02 * Math.cos(a)]]} r={0.004} color="#3fae49" seg={8} />)}
    </group>
    <Lathe profile={[[0, 0], [0.035, 0], [0.04, 0.006], [0.062, 0.04], [0.072, 0.062], [0.068, 0.064], [0.058, 0.044], [0.03, 0.012], [0, 0.01]]} pos={[-0.65, TOP, -0.72]} color="#fdfbf3" {...CERAMIC} seg={28} />
    {[0, 1, 2].map((i) => <Tube key={i} pts={[[-0.68 + 0.02 * i, TOP + 0.03, -0.73], [-0.665 + 0.02 * i, TOP + 0.05, -0.72], [-0.645 + 0.02 * i, TOP + 0.075, -0.71 + 0.01 * i]]} r={0.007} color="#e0392b" rough={0.3} seg={10} />)}
  </group>
);

// ---------- the dining table, bowls, stools ---------------------------------------------------------------------------------------------------
const Bowl: React.FC<{ x: number; t: number }> = ({ x, t }) => {
  const full = sm((t - (T.sup - 0.2)) / 0.5) * (t < T.besok ? 1 : 0.5) + (t >= T.besok ? 0.5 : 0);
  return (
    <group position={[x, TABLE_TOP, BOWL_Z]}>
      <Lathe profile={[[0, 0], [0.048, 0], [0.052, 0.008], [0.048, 0.014], [0.085, 0.04], [0.104, 0.072], [0.1, 0.076], [0.082, 0.05], [0.04, 0.034], [0, 0.032]]} color="#fdfbf3" {...CERAMIC} seg={36} />
      <Tube pts={Array.from({ length: 12 }, (_, i) => [0.102 * Math.cos((i / 12) * 6.283), 0.069, 0.102 * Math.sin((i / 12) * 6.283)] as [number, number, number])} closed r={0.004} color="#2f7fd8" {...CERAMIC} seg={36} />
      {full > 0.05 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045 + 0.02 * full, 0]}><circleGeometry args={[0.08, 24]} /><Mat c="#f2b84a" /></mesh>}
    </group>
  );
};
const Stool: React.FC<{ x: number; z: number; c: string }> = ({ x, z, c }) => (
  <group position={[x, 0, z]}><Lathe profile={[[0.19, 0], [0.19, 0.012], [0.172, 0.02], [0.142, 0.4], [0.168, 0.41], [0.176, 0.432], [0.165, 0.442], [0, 0.442], [0, 0.43], [0.155, 0.428], [0.13, 0.4], [0.165, 0.02], [0.178, 0.0]]} color={c} {...PLASTIC} seg={36} /></group>
);
const Dining: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => (
  <group>
    <RB rich={["wood", [3, 1]]} size={[TABLE.x1 - TABLE.x0, 0.06, TABLE.d]} pos={[(TABLE.x0 + TABLE.x1) / 2, TABLE_TOP - 0.03, TABLE.z]} map={tx.plank} r={0.02} />
    {[[TABLE.x0 + 0.1, -0.3], [TABLE.x1 - 0.1, -0.3], [TABLE.x0 + 0.1, -0.8], [TABLE.x1 - 0.1, -0.8]].map(([x, z], i) => <RBox key={i} size={[0.07, TABLE_TOP - 0.06, 0.07]} pos={[x, (TABLE_TOP - 0.06) / 2, z]} color={WOOD_D} r={0.015} />)}
    {[...SEATS, ARYA_T[0] + 0.45].map((x, i) => <Bowl key={i} x={x} t={t} />)}
    {/* a rice tub and a jug of iced tea in the middle */}
    <Lathe profile={[[0, 0], [0.11, 0], [0.12, 0.01], [0.14, 0.11], [0.152, 0.135], [0.155, 0.142], [0.145, 0.142], [0.132, 0.115], [0.112, 0.012], [0, 0.012]]} pos={[2.05, TABLE_TOP, -0.45]} color="#e0392b" {...PLASTIC} seg={36} />
    <mesh position={[2.05, TABLE_TOP + 0.145, -0.45]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.14, 18]} /><Mat c="#fdfbf3" /></mesh>
    <group position={[3.45, TABLE_TOP, -0.4]}>
      <Lathe profile={[[0, 0], [0.06, 0], [0.066, 0.01], [0.072, 0.12], [0.066, 0.2], [0.058, 0.23], [0.062, 0.24], [0.056, 0.242], [0, 0.242]]} color="#c8701e" rough={0.15} seg={32} />
      <Tube pts={[[0.065, 0.2, 0], [0.11, 0.19, 0], [0.12, 0.12, 0], [0.072, 0.07, 0]]} r={0.01} color="#e8e2d8" {...PLASTIC} seg={16} />
    </group>
    {[[1.35, -0.05, "#2f7fd8"], [2.75, -0.05, "#e0392b"], [4.05, -0.05, "#3cc4b0"]].map(([x, z, c], i) => <Stool key={i} x={x as number} z={z as number} c={c as string} />)}
  </group>
);

// ---------- B98 the living light: a lamp swinging on its cord over the table, the window's light on the kitchen floor with dust in it, the burner's glow -----------
const Lamp: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Sway t={t} amp={3} period={4.2} p={[2.5, 3.2, -0.55]}>
      <Tube pts={[[0, 0, 0], [0, -0.45, 0], [0, -0.9, 0]]} r={0.006} color="#2b2d3c" seg={8} />
      <Lathe profile={[[0.24, -1.08], [0.236, -1.07], [0.16, -1.0], [0.06, -0.92], [0.04, -0.9], [0.02, -0.895], [0, -0.895], [0.02, -0.9], [0.055, -0.925], [0.152, -1.002], [0.226, -1.07], [0.23, -1.08]]} color="#e0392b" metal={0.2} rough={0.35} seg={40} />
      <Lathe profile={[[0, -1.15], [0.04, -1.13], [0.06, -1.09], [0.05, -1.05], [0.025, -1.03], [0.022, -1.0], [0, -1.0]]} color="#fff6d0" rough={0.1} seg={24} />
      <Glow p={[0, -1.1, 0]} r={0.32} t={t} />
    </Sway>
    <LightPool p={[2.5 + 0.06 * Math.sin((t / 4.2) * Math.PI * 2), TABLE_TOP + 0.005, TABLE.z]} r={1.05} color="#ffd27a" strength={0.5} />
    <LightPool p={[2.5, 0.006, 0.1]} r={2.2} color="#ffc46a" strength={0.32} stretch={0.7} />
  </group>
);
const WindowLight: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <LightPool p={[-2.6, 0.006, -1.7]} r={1.1} color="#fff1c0" strength={0.45} stretch={1.4} rot={[-Math.PI / 2, 0, 0.25]} />
    <Beam from={[-2.9, 2.15, -2.36]} to={[-2.6, 0.02, -1.55]} r0={0.42} r1={0.75} strength={0.09} />
    <Dust box={[[-3.5, 1.0, -2.3], [-2.0, 2.7, -1.2]]} t={t} n={34} />
    <Glow p={[POT[0], TOP + 0.08, POT[2]]} r={0.22} color="#7fd0ff" t={t} flicker strength={0.55} />
  </group>
);

// ---------- the room: floor, walls, window, rack, gallon, doors, sandals, towel line ------------------------------------------------------------
const Room: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => (
  <group>
    <RB rich={["terracotta", [3.2, 1.8]]} size={[16, 0.1, 9]} pos={[0.5, -0.05, -0.2]} map={tx.floor} rep={[1, 1]} r={0.01} cast={false} />
    {/* kitchen wall */}
    <RB rich={["plaster", [3, 2], "#a6ecd0"]} size={[5.2, 3.2, 0.12]} pos={[-2.4, 1.6, -2.45]} map={tx.wallMint} r={0.02} cast={false} />
    <RB rich={["tiles", [4, 0.6]]} size={[4.0, 0.6, 0.04]} pos={[-2.1, 1.2, -2.38]} map={tx.backsplash} r={0.01} cast={false} />
    <Bevel size={[1.1, 0.8, 0.06]} pos={[-2.9, 2.15, -2.37]} color="#fdfbf3" rough={0.4} r={0.02} />
    <Plane p={[-2.9, 2.15, -2.33]} s={[0.94, 0.66]} map={tx.leaf} />
    <Bevel size={[0.06, 0.66, 0.03]} pos={[-2.9, 2.15, -2.31]} color="#fdfbf3" rough={0.4} r={0.01} />
    {/* a spice rack with three jars */}
    <Bevel size={[0.9, 0.04, 0.18]} pos={[-1.45, 1.85, -2.3]} ph="wood" rep={[1, 0.2]} r={0.012} />
    {[-1.8, -1.1].map((x, i) => <Extrude key={i} outline={[[0, 0], [0.14, 0], [0, -0.12]]} depth={0.02} bevel={0.003} rot={[0, Math.PI / 2, 0]} pos={[x, 1.83, -2.36]} color="#2b2d3c" {...METAL} />)}
    {[["#e0392b", -1.75], ["#ffcf33", -1.45], ["#6fd04a", -1.15]].map(([c, x], i) => <group key={i} position={[x as number, 1.87, -2.28]}><Lathe profile={[[0, 0], [0.045, 0], [0.05, 0.01], [0.05, 0.11], [0.04, 0.13], [0.032, 0.14], [0, 0.14]]} color="#fdfbf3" {...CERAMIC} seg={24} /><Lathe profile={[[0, 0.132], [0.036, 0.132], [0.037, 0.17], [0.03, 0.175], [0, 0.175]]} color={c as string} {...PLASTIC} seg={20} /></group>)}
    {/* a water gallon on its stand */}
    <group position={[-4.15, 0, -1.9]}>
      <Bevel size={[0.36, 0.95, 0.36]} pos={[0, 0.475, 0]} color="#fdfbf3" {...PLASTIC} r={0.04} />
      {/* the gallon upside down: neck and cap in the stand, ribbed shoulders, the base up */}
      <Lathe profile={[[0, 0.95], [0.05, 0.95], [0.05, 0.99], [0.1, 1.02], [0.15, 1.06], [0.155, 1.12], [0.15, 1.16], [0.155, 1.22], [0.15, 1.3], [0.13, 1.34], [0, 1.35]]} color="#7fc8f0" metal={0} rough={0.08} seg={36} />
      <Tube pts={[[0.06, 0.72, 0.18], [0.06, 0.72, 0.22], [0.06, 0.68, 0.23]]} r={0.012} color="#e0392b" {...PLASTIC} seg={10} />
    </group>
    {/* the rooms' wall with four doors and the house sign */}
    <RB rich={["plaster", [4, 2], "#ffe08a"]} size={[7.0, 3.2, 0.12]} pos={[3.7, 1.6, -2.45]} map={tx.wallYellow} r={0.02} cast={false} />
    <Plane p={[2.4, 2.75, -2.38]} s={[1.6, 0.34]} map={tx.kos} />
    {[0.9, 2.1, 3.3, 4.5].map((x, i) => (
      <group key={i} position={[x + 0.5, 0, -2.37]}>
        <RB rich={["planks", [1, 2], "#7fb6ff"]} size={[0.86, 2.0, 0.05]} pos={[0, 1.0, 0]} color="#2f7fd8" r={0.02} />
        <Plane p={[0, 1.55, 0.03]} s={[0.22, 0.22]} map={[tx.d1, tx.d2, tx.d3, tx.d4][i]} />
        <Lathe profile={[[0, 0], [0.03, 0], [0.03, 0.006], [0.01, 0.012], [0.01, 0.03], [0.028, 0.045], [0.022, 0.062], [0, 0.064]]} rot={[Math.PI / 2, 0, 0]} pos={[0.32, 1.0, 0.025]} color="#ffd447" {...METAL} seg={24} />
        {/* a pair of sandals in front of every door */}
        {[[-0.08, 0.3, 1], [0.08, 0.32, -1]].map(([x, z, s], k) => (
          <group key={k} position={[x, 0, z]} scale={[s, 1, 1]}>
            <Extrude outline={SANDAL} depth={0.018} bevel={0.004} rot={[-Math.PI / 2, 0, 0]} pos={[0, 0.009, 0]} color={["#e0392b", "#3cc4b0", "#ffcf33", "#8e5bd6"][i]} {...PLASTIC} />
            <Tube pts={[[-0.04, 0.018, 0.02], [-0.015, 0.03, -0.02], [0, 0.022, -0.06], [0.015, 0.03, -0.02], [0.04, 0.018, 0.02]]} r={0.007} color="#fdfbf3" {...PLASTIC} seg={16} />
          </group>
        ))}
      </group>
    ))}
    {/* a towel line between the doors, the towels sway a little */}
    <Tube pts={[[1.0, 2.26, -2.2], [3.2, 2.22, -2.2], [5.4, 2.26, -2.2]]} r={0.008} color="#2b2d3c" seg={24} />
    {[1.8, 3.0, 4.2].map((x, i) => <group key={i} position={[x, 2.24, -2.2]} rotation={[0.08 * Math.sin(t * 1.3 + i), 0, 0]}><Plane p={[0, -0.22, 0]} s={[0.36, 0.44]} map={tx.towel} /></group>)}
  </group>
);

// ---------- B100 no off-stage: the kos stands in its yard, its rooms' block behind the back wall, the neighbours round it, a fence and the lane in front -------------------
const Surround: React.FC = () => (
  <group>
    <PHGround ph="grass" size={160} tile={3} color="#b8ef7a" />
    <mesh position={[1, -0.05, 6.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[2.4, 4.5]} /><meshStandardMaterial color="#d9d2c3" roughness={0.8} /></mesh>
    {/* the block of the four rooms (their doors are on the back wall) and the kitchen's back, with tiled roofs */}
    <House p={[1.1, 0, -6.4]} size={[12.8, 3.2, 5]} wall="#ffe08a" roof="#e0613a" windows={0} door={false} pitch={0.2} />
    <House p={[-8.4, 0, -6.4]} size={[5.4, 3.0, 5]} wall="#a6ecd0" roof="#d4532f" windows={0} door={false} pitch={0.2} />
    {/* the neighbours: left, right, behind */}
    <House p={[-15, 0, 1]} size={[6, 3.1, 7]} wall="#ffd1dc" roof="#c8492b" rot={Math.PI / 2} />
    <House p={[14, 0, 0]} size={[7, 3.4, 6]} wall="#cfe3ff" roof="#e57a3c" rot={-Math.PI / 2} />
    <House p={[-6, 0, -13]} size={[8, 3.6, 6]} wall="#fff1c9" roof="#d4532f" />
    <House p={[6.5, 0, -13.5]} size={[9, 3.2, 6]} wall="#d6f5c9" roof="#e0613a" windows={3} />
    <House p={[-17, 0, -10]} size={[7, 3.0, 6]} wall="#ffe0b8" roof="#c8492b" rot={0.4} />
    <House p={[18, 0, -9]} size={[7, 3.3, 6]} wall="#f2d7ff" roof="#e57a3c" rot={-0.4} />
    {/* the fence and gate in front, the lane and the houses across it */}
    {[-8, -4.5, 4.5, 8].map((x, i) => <RB key={i} rich={["plaster", [1.2, 0.4], "#fdfbf3"]} size={[3.4, 1.0, 0.2]} pos={[x, 0.5, 9]} color="#fdfbf3" r={0.03} />)}
    <mesh position={[0, -0.04, 13]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 5]} /><meshStandardMaterial color="#5b5f6b" roughness={0.9} /></mesh>
    <House p={[-7, 0, 20]} size={[8, 3.3, 6]} wall="#ffe7a8" roof="#d4532f" rot={Math.PI} />
    <House p={[6, 0, 20]} size={[8, 3.1, 6]} wall="#c9f0ec" roof="#e0613a" rot={Math.PI} />
    {/* the ceiling of the kitchen roof: seen from inside, an aerial looks through it */}
    <Ceiling p={[-2.4, 3.2, -1.2]} size={[5.2, 2.6]} />
  </group>
);

export const World: React.FC<{ t: number }> = ({ t }) => {
  const tx = useTx();
  return (
    <group>
      <Room t={t} tx={tx} />
      {useLook() === "rich" && <Surround />}
      <Lamp t={t} />
      <WindowLight t={t} />
      <Island t={t} tx={tx} />
      <SoupPot t={t} />
      <Kettle t={t} />
      <SaltJar t={t} tx={tx} />
      <Dining t={t} tx={tx} />
      <Spoons t={t} />
    </group>
  );
};
