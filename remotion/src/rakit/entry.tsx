// Bundle entry of the "Rakit Berirama" style samples (kept apart from src/Root.tsx until a look is approved). Used by scripts/rakitTest.mjs.
import { Composition, registerRoot } from "remotion";
import { FPS, TOTAL } from "./beats.ts";
import { SampleA, SampleB } from "./Film.tsx";
import { StillD, StillE, StillF, StillG, StillH, StillI, StillJ } from "./Gaya.tsx";
import { RakitTest } from "./RakitTest.tsx";

const size = { width: 1080, height: 1920, fps: FPS, durationInFrames: TOTAL * FPS };
registerRoot(() => <><Composition id="A" component={SampleA} {...size} /><Composition id="B" component={SampleB} {...size} /><Composition id="C" component={RakitTest} {...size} />{Object.entries({ D: StillD, E: StillE, F: StillF, G: StillG, H: StillH, I: StillI, J: StillJ }).map(([id, c]) => <Composition key={id} id={id} component={c} {...size} durationInFrames={1} />)}</>);
