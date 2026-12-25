// Ibu in the bodycam look: three stills (A B C), the 8 s motion test of A (gerak) and the 9 s grip test (genggam). Used by scripts/hororIbu.mjs.
import React, { useMemo } from "react";
import { Composition, registerRoot } from "remotion";
import { Rekam, type Dunia } from "./Rekam.tsx";
import { createDapur, type IbuId } from "./ibu.ts";
import { LONG, SAID_IBU, driveIbu } from "./ibuGerak.ts";
import { LAMA, SAID_GENGGAM, createGenggam, driveGenggam } from "./genggam.ts";

type Clip = "gerak" | "genggam";
const CLIPS = { gerak: { long: LONG, said: SAID_IBU, from: 28 }, genggam: { long: LAMA, said: SAID_GENGGAM, from: 16 } };
const world = (id: IbuId, clip?: Clip): Dunia => { const set = createDapur(id, !!clip), g = clip === "genggam" ? createGenggam(set) : null; return { root: set.root, fog: set.fog, bg: set.bg, go: clip && ((c, t) => void (g ? driveGenggam(set, g, c, t) : driveIbu(set, c, t))) }; };
const Shot: React.FC<{ id: IbuId; clip?: Clip }> = ({ id, clip }) => { const make = useMemo(() => () => world(id, clip), [id, clip]); return <Rekam make={make} said={clip ? CLIPS[clip].said : [{ at: 0, until: 1, say: "Ka... itu siapa?" }]} start={[2026, 12, 25, 23, 47, clip ? CLIPS[clip].from : 36]} soft={id === "B" ? 0.0034 : undefined} still={!clip} />; };
registerRoot(() => <>{(["A", "B", "C"] as IbuId[]).map((id) => <Composition key={id} id={id} component={Shot} defaultProps={{ id }} width={1080} height={1920} fps={30} durationInFrames={1} />)}{(Object.keys(CLIPS) as Clip[]).map((clip) => <Composition key={clip} id={clip} component={Shot} defaultProps={{ id: "A" as IbuId, clip }} width={1080} height={1920} fps={30} durationInFrames={CLIPS[clip].long * 30} />)}</>);
