/* Beli nasi goreng satu, dibikinin dua (look horor, DESIGN-horor.md): the moments, the place and the movement are in cast.ts, the sound in sfx.ts. Fiction. */
import React from "react";
import { Rekam } from "../../src/horor/Rekam.tsx";
import type { StoryT } from "../../src/schema.ts";
import { SAID, createGerobak, drive } from "./cast.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const make = () => { const s = createGerobak(); return { root: s.root, fog: s.fog, bg: s.bg, go: (cam: Parameters<typeof drive>[1], t: number) => void drive(s, cam, t) }; };
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => <Rekam make={make} said={SAID} start={[2026, 12, 31, 18, 34, 20]} />;
