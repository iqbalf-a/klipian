// Bundle entry of the POV horror stills (kept apart from src/Root.tsx until a look is chosen). Used by scripts/hororGaya.mjs and scripts/hororVideo.mjs.
import { Composition, registerRoot } from "remotion";
import { Bodycam, BodycamRun, Lempung, Ps1, Ps1Run, Tinta } from "./Horor.tsx";

registerRoot(() => <>{Object.entries({ "1": Ps1, "2": Bodycam, "3": Tinta, "4": Lempung }).map(([id, c]) => <Composition key={id} id={id} component={c} width={1080} height={1920} fps={30} durationInFrames={1} />)}{Object.entries({ ps1: Ps1Run, bodycam: BodycamRun }).map(([id, c]) => <Composition key={id} id={id} component={c} width={1080} height={1920} fps={30} durationInFrames={300} />)}</>);
