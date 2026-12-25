/* Mati lampu, tangan Ibu dingin banget (look horor, DESIGN-horor.md; the first Tadi Apa? story): the moments, the world and the movement are in cast.ts, the sound in sfx.ts. Fiction. */
import React from "react";
import { Rekam } from "../../src/horor/Rekam.tsx";
import { createDapur } from "../../src/horor/ibu.ts";
import type { StoryT } from "../../src/schema.ts";
import { SAID, createMati, driveMati } from "./cast.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const make = () => { const s = createDapur("A", true), m = createMati(s); return { root: s.root, fog: s.fog, bg: s.bg, go: (cam: Parameters<typeof driveMati>[2], t: number) => void driveMati(s, m, cam, t) }; };
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => <Rekam make={make} said={SAID} start={[2026, 12, 25, 23, 47, 12]} />;
