/* A horror video: the bodycam picture, the camera overlay and the subtitle. The video gives its world (`make`), its lines and the clock (videos/mati-lampu-tangan-ibu-dingin-b/ is the example). */
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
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

/** go puts everything at the second t, the camera too; without it the picture is a still */
export type Dunia = { root: T.Object3D; fog: T.FogExp2; bg: string; go?: (cam: T.PerspectiveCamera, t: number) => void };

// the camera is focused on the hand in front, so whoever stands far away is a little soft
const SOFT = "varying vec2 vUv; uniform sampler2D tDiffuse; uniform float k; void main(){ float m=k*smoothstep(.36,.42,vUv.y); vec3 c=vec3(0.); for(int i=0;i<40;i++){ float a=float(i)*2.4; c+=texture2D(tDiffuse,vUv+vec2(cos(a),sin(a)*.5625)*sqrt(float(i)/40.)*m).rgb; } gl_FragColor=vec4(c/40.,1.); }";
const Lens: React.FC<{ make: () => Dunia; t: number; soft: number }> = ({ make, t, soft }) => {
  const now = useRef(t); now.current = t;
  const { gl, scene, camera, size } = useThree(), set = useMemo(make, [make]), alive = !!set.go;
  useLayoutEffect(() => { scene.fog = set.fog; scene.background = new T.Color(set.bg); const c = camera as T.PerspectiveCamera; c.fov = FOV; c.near = 0.03; c.far = 30; c.position.set(...EYE); c.rotation.set(-0.36, 0.01, 0.025, "YXZ"); c.updateProjectionMatrix(); c.updateMatrixWorld(); }, [scene, camera, set]);
  const fx = useMemo(() => { const pass = (fragmentShader: string, uniforms = {}) => new ShaderPass(new T.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, ...uniforms }, vertexShader: VERT, fragmentShader })), c = new EffectComposer(gl, new T.WebGLRenderTarget(size.width, size.height, { type: T.HalfFloatType, samples: 4 })); c.setPixelRatio(1); c.setSize(size.width, size.height); const shutter = alive ? new Shutter(scene, camera, size.width, size.height) : null; c.addPass(shutter ?? new RenderPass(scene, camera)); c.addPass(pass(SOFT, { k: { value: soft } })); c.addPass(new UnrealBloomPass(new T.Vector2(size.width, size.height), 0.3, 0.6, 1)); c.addPass(new OutputPass()); const last = pass(`varying vec2 vUv; uniform sampler2D tDiffuse; ${FRAG.bodycam}`, { uT: { value: 1 } }); c.addPass(last); return { c, last, shutter }; }, [gl, scene, camera, size.width, size.height, soft, alive]);
  useFrame(() => { gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15; const s = now.current; if (set.go) { const go = set.go, cam = camera as T.PerspectiveCamera, n = 6; fx.shutter!.moments = Array.from({ length: n }, (_, i) => () => go(cam, s - (i / n) / 60)); fx.last.uniforms.uT.value = s + 1; } fx.c.render(); }, 1);
  return <primitive object={set.root} />;
};
/** start: the overlay's clock at frame 0 [year, month, day, hour, minute, second] */
export const Rekam: React.FC<{ make: () => Dunia; said: { at: number; until: number; say: string }[]; start: [number, number, number, number, number, number]; soft?: number; still?: boolean }> = ({ make, said, start: [y, mo, d, h, mi, s], soft = 0.0016, still }) => {
  const f = useCurrentFrame() / 30, say = still ? said[0]?.say : said.find((x) => f >= x.at && f < x.until)?.say, now = new Date(Date.UTC(y, mo - 1, d, h, mi, s + Math.floor(f))), two = (n: number) => String(n).padStart(2, "0"), ready = useFonts();
  return <AbsoluteFill style={{ background: "#000" }}>{ready && <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false }} style={{ position: "absolute", inset: 0 }}><Lens make={make} t={f} soft={soft} /></ThreeCanvas>}
    <div style={{ position: "absolute", left: 72, right: 160, top: 128, display: "flex", justifyContent: "space-between", fontFamily: "DM Mono, monospace", fontSize: 34, color: "#eef3ea", textShadow: "0 2px 4px #000" }}><span><span style={{ color: "#ff3b30", opacity: !still && Math.floor(f * 2) % 2 ? 0.15 : 1 }}>●</span> REC</span><span>{two(now.getUTCDate())}-{two(now.getUTCMonth() + 1)}-{now.getUTCFullYear()} {two(now.getUTCHours())}:{two(now.getUTCMinutes())}:{two(now.getUTCSeconds())}</span></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center", fontFamily: "Outfit, sans-serif", fontSize: 62, fontWeight: 600, color: "#f4f1e6", textShadow: "0 0 5px #000, 0 2px 10px #000, 0 0 26px rgba(0,0,0,.9)" }}>{say}</div></AbsoluteFill>;
};
