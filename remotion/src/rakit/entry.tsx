// Bundle entry of the "Rakit Berirama" style samples (kept apart from src/Root.tsx until a look is approved). A, C: scripts/rakitTest.mjs, 12 s. B, G, H, J, P: scripts/rakit20.mjs, 20 s. D, E, F, I: stills.
import { Composition, registerRoot } from "remotion";
import { FPS, TOTAL } from "./beats.ts";
import { TOTAL_O } from "./opsi.ts";
import { TOTAL as TOTAL20 } from "./clock20.ts";
import { SampleA, SampleB } from "./Film.tsx";
import { Opsi, SampleG, SampleH, SampleP, StillD, StillE, StillF, StillI } from "./Gaya.tsx";
import { SampleJ } from "./pixel.tsx";
import { RakitTest } from "./RakitTest.tsx";

const size = { width: 1080, height: 1920, fps: FPS };
registerRoot(() => <><Composition id="O" component={Opsi} {...size} durationInFrames={TOTAL_O * FPS} />{Object.entries({ A: SampleA, C: RakitTest }).map(([id, c]) => <Composition key={id} id={id} component={c} {...size} durationInFrames={TOTAL * FPS} />)}{Object.entries({ B: SampleB, G: SampleG, H: SampleH, J: SampleJ, P: SampleP }).map(([id, c]) => <Composition key={id} id={id} component={c} {...size} durationInFrames={TOTAL20 * FPS} />)}{Object.entries({ D: StillD, E: StillE, F: StillF, I: StillI }).map(([id, c]) => <Composition key={id} id={id} component={c} {...size} durationInFrames={1} />)}</>);
