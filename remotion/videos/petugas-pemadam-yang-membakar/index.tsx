/* Petugas Pemadam yang Membakar Hutan yang Dijaganya (look ricks, ricks3 kit, 60 fps on trial: B216): the picture is built to the voice (words.json).
   cast.ts = people, acting, the two fires, shots; world.tsx = the pine slope; cutaway.tsx = the explain card; sfx.ts = the sounds. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { CUT_END, IRIS, LOOP_IN, NEXT, T, TOTAL, cast, inCut, shots } from "./cast.ts";
import { Cutaway } from "./cutaway.tsx";
import { World } from "./world.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = storyJson.fps, F = (s: number) => Math.round(s * FPS), HITS = sfx(story), READ = WORDS as CapWord[];
const def: SceneDef = { look: "ink", tone: "deep", cast, hits: HITS, shots, seconds: TOTAL, parts: [], extras: (t) => <World t={t} />, underfoot: [{ kind: "gravel", who: ["rangga", "kepala"] }], shake: [{ t: T.amuk + 0.1, amp: 0.01, dur: 1.3 }, { t: T.tabrak, amp: 0.02, dur: 0.6 }] };
/** the fire, the megaphone, the next fire: each its own scene on the one clock */
const SCENES: [number, number][] = [[0, IRIS[1] + 0.05], [CUT_END, NEXT], [NEXT, LOOP_IN]];

/** the hook claim (B41): there at frame 0, gone after the first sentence, back before the end, whole on the last frame */
const HOOK = [["HUTAN MALAH", "#ffffff"], ["DIBAKAR!", "#ffd447"]];
const hookAlpha = (t: number) => t < T.besar - 0.4 ? 1 : t < T.besar - 0.1 ? 1 - (t - T.besar + 0.4) / 0.3 : t >= TOTAL - 0.6 ? Math.min(1, (t - TOTAL + 0.6) / 0.5) : 0;
/** the number (B45) */
const Pill: React.FC<{ t: number }> = ({ t }) => { if (t < T.tiga - 0.1 || t >= T.rumput - 0.1) return null; const k = Math.min(1, (t - T.tiga + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>3 LANGKAH</div></div>; };

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t), u = Math.min(1, Math.max(0, (t - IRIS[0]) / (IRIS[1] - IRIS[0])));
  return <AbsoluteFill style={{ backgroundColor: "#28222b" }}>
    {SCENES.map(([a, b]) => <Sequence key={a} from={F(a)} durationInFrames={F(b) - F(a)}><RicksScene def={{ ...def, start: F(a) / FPS }} /></Sequence>)}
    {/* the loop: the hook's place in the seconds before frame 0; the last frame is frame -1 */}
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...def, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {inCut(t) && <div style={{ position: "absolute", inset: 0, clipPath: u < 1 ? `circle(${1700 * u ** 1.7}px at 540px 1180px)` : undefined }}><Cutaway t={t} /></div>}
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 118, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <Pill t={t} /><Captions words={READ} t={t} size={96} />
  </AbsoluteFill>;
};
