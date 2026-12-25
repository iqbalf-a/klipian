// Ibu in the bodycam look: three stills (A B C) and the 8 s motion test of A (gerak) the 9 s grip test (genggam) and the first video, Mati lampu (mati). Used by scripts/hororIbu.mjs.
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { useFonts } from "../FunFact.tsx";
import { FRAG, Shutter, VERT } from "./Horor.tsx";
import { EYE, FOV } from "./lorong.ts";
import { createDapur, type IbuId } from "./ibu.ts";
import { LONG, SAID_IBU, driveIbu } from "./ibuGerak.ts";
import { LAMA, SAID_GENGGAM, createGenggam, driveGenggam } from "./genggam.ts";
import { PANJANG, SAID as SAID_MATI, createMati, driveMati } from "./mati.ts";

type Clip = "gerak" | "genggam" | "mati";
const CLIPS = { gerak: { long: LONG, said: SAID_IBU, from: 28 }, genggam: { long: LAMA, said: SAID_GENGGAM, from: 16 }, mati: { long: PANJANG, said: SAID_MATI, from: 12 } };

// the camera is focused on the hand in front, so whoever stands far away is a little soft
const SOFT = "varying vec2 vUv; uniform sampler2D tDiffuse; uniform float k; void main(){ float m=k*smoothstep(.36,.42,vUv.y); vec3 c=vec3(0.); for(int i=0;i<40;i++){ float a=float(i)*2.4; c+=texture2D(tDiffuse,vUv+vec2(cos(a),sin(a)*.5625)*sqrt(float(i)/40.)*m).rgb; } gl_FragColor=vec4(c/40.,1.); }";
const Lens: React.FC<{ id: IbuId; t?: number; clip?: Clip }> = ({ id, t, clip }) => {
  const now = useRef(t); now.current = t; const alive = t !== undefined;
  const { gl, scene, camera, size } = useThree(), set = useMemo(() => createDapur(id, alive), [id, alive]), go = useMemo(() => { if (clip === "mati") { const m = createMati(set); return (c: T.PerspectiveCamera, s: number) => driveMati(set, m, c, s); } if (clip === "genggam") { const g = createGenggam(set); return (c: T.PerspectiveCamera, s: number) => driveGenggam(set, g, c, s); } return (c: T.PerspectiveCamera, s: number) => driveIbu(set, c, s); }, [set, clip]);
  useLayoutEffect(() => { scene.fog = set.fog; scene.background = new T.Color(set.bg); const c = camera as T.PerspectiveCamera; c.fov = FOV; c.near = 0.03; c.far = 30; c.position.set(...EYE); c.rotation.set(-0.36, 0.01, 0.025, "YXZ"); c.updateProjectionMatrix(); c.updateMatrixWorld(); }, [scene, camera, set]);
  const fx = useMemo(() => { const pass = (fragmentShader: string, uniforms = {}) => new ShaderPass(new T.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, ...uniforms }, vertexShader: VERT, fragmentShader })), c = new EffectComposer(gl, new T.WebGLRenderTarget(size.width, size.height, { type: T.HalfFloatType, samples: 4 })); c.setPixelRatio(1); c.setSize(size.width, size.height); const shutter = alive ? new Shutter(scene, camera, size.width, size.height) : null; c.addPass(shutter ?? new RenderPass(scene, camera)); c.addPass(pass(SOFT, { k: { value: id === "B" ? 0.0034 : 0.0016 } })); c.addPass(new UnrealBloomPass(new T.Vector2(size.width, size.height), 0.3, 0.6, 1)); c.addPass(new OutputPass()); const last = pass(`varying vec2 vUv; uniform sampler2D tDiffuse; ${FRAG.bodycam}`, { uT: { value: 1 } }); c.addPass(last); return { c, last, shutter }; }, [gl, scene, camera, size.width, size.height, id, alive]);
  useFrame(() => { gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15; const s = now.current; if (s !== undefined) { const cam = camera as T.PerspectiveCamera, n = 6; fx.shutter!.moments = Array.from({ length: n }, (_, i) => () => go(cam, s - (i / n) / 60)); fx.last.uniforms.uT.value = s + 1; } fx.c.render(); }, 1);
  return <primitive object={set.root} />;
};
const Shot: React.FC<{ id: IbuId; clip?: Clip }> = ({ id, clip }) => { const f = useCurrentFrame() / 30, run = clip && CLIPS[clip], t = run ? f : undefined, say = run ? run.said.find((x) => f >= x.at && f < x.until)?.say : "Ka... itu siapa?"; useFonts(); return <AbsoluteFill style={{ background: "#000" }}><ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false }} style={{ position: "absolute", inset: 0 }}><Lens id={id} t={t} clip={clip} /></ThreeCanvas>
  <div style={{ position: "absolute", left: 72, right: 160, top: 128, display: "flex", justifyContent: "space-between", fontFamily: "DM Mono, monospace", fontSize: 34, color: "#eef3ea", textShadow: "0 2px 4px #000" }}><span><span style={{ color: "#ff3b30", opacity: run && Math.floor(f * 2) % 2 ? 0.15 : 1 }}>●</span> REC</span><span>25-12-2026 23:47:{String(run ? run.from + Math.floor(f) : 36).padStart(2, "0")}</span></div>
  <div style={{ position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center", fontFamily: "Outfit, sans-serif", fontSize: 62, fontWeight: 600, color: "#f4f1e6", textShadow: "0 0 5px #000, 0 2px 10px #000, 0 0 26px rgba(0,0,0,.9)" }}>{say}</div></AbsoluteFill>; };
registerRoot(() => <>{(["A", "B", "C"] as IbuId[]).map((id) => <Composition key={id} id={id} component={Shot} defaultProps={{ id }} width={1080} height={1920} fps={30} durationInFrames={1} />)}{(Object.keys(CLIPS) as Clip[]).map((clip) => <Composition key={clip} id={clip} component={Shot} defaultProps={{ id: "A" as IbuId, clip }} width={1080} height={1920} fps={30} durationInFrames={CLIPS[clip].long * 30} />)}</>);
