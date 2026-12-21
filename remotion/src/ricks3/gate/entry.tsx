import {Composition, registerRoot} from "remotion";
import {GateStudy} from "./GateStudy.tsx";
import {FRAMES, FPS} from "./path.ts";

function Root() {
  return <Composition id="RicksGate" component={GateStudy} width={1080} height={1920} fps={FPS} durationInFrames={FRAMES}/>;
}
registerRoot(Root);
