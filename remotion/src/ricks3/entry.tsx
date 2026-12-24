// Bundle entry for the ricks3 set test (kept apart from src/Root.tsx on purpose). Used by scripts/ricks3Set.mjs.
import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { RicksMotion } from "./Bengkel.tsx";
import { MOTION_SECONDS } from "./bengkelScene.ts";
import { RicksCamDemo, DEMO_SECONDS } from "./CamDemo.tsx";
import { RicksSet, SET_SECONDS, type ShotId } from "./SetSheet.tsx";
import { RicksSculptDemo, SCULPT_DEMO_SECONDS } from "./SculptDemo.tsx";
import { RicksHyperDemo, HYPER_DEMO_SECONDS } from "./HyperDemo.tsx";
import { RicksRoadsideStudy, ROADSIDE_STUDY_SECONDS } from "./RoadsideStudy.tsx";
import { RicksMoodDemo, MOOD_DEMO_SECONDS } from "./MoodDemo.tsx";
import { RicksMoveDemo, MOVE_DEMO_SECONDS } from "./MoveDemo.tsx";
import { RicksCraftStudy, CRAFT_STUDY_FRAMES } from "./CraftStudy.tsx";
import { RicksPlaceStudy, PLACE_NAMES, PLACE_STUDY_FRAMES } from "./PlaceStudy.tsx";
import { RicksYardStudy, YARD_STUDY_FRAMES } from "./YardStudy.tsx";
import { RicksHouseStudy, HOUSE_STUDY_SECONDS } from "./HouseStudy.tsx";

const Clip: React.FC<{ shot?: ShotId }> = ({ shot = "d" }) => { const f = useCurrentFrame(); return <RicksSet shot={shot} t={f / 30} />; };
const Root: React.FC = () => (
  <>
    <Composition id="RicksSet" component={RicksSet} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ shot: "a" as ShotId, t: 0 }} />
    <Composition id="RicksSetClip" component={Clip} width={1080} height={1920} fps={30} durationInFrames={Math.round(SET_SECONDS * 30)} defaultProps={{ shot: "d" as ShotId }} />
    <Composition id="RicksMotion" component={RicksMotion} width={1080} height={1920} fps={30} durationInFrames={Math.round(MOTION_SECONDS * 30)} />
    <Composition id="RicksSculptDemo" component={RicksSculptDemo} width={1080} height={1920} fps={30} durationInFrames={Math.round(SCULPT_DEMO_SECONDS * 30)} />
    <Composition id="RicksHyperDemo" component={RicksHyperDemo} width={1080} height={1920} fps={30} durationInFrames={Math.round(HYPER_DEMO_SECONDS * 30)} />
    <Composition id="RicksRoadsideStudy" component={RicksRoadsideStudy} width={1080} height={1920} fps={30} durationInFrames={Math.round(ROADSIDE_STUDY_SECONDS * 30)} />
    <Composition id="RicksHouseStudy" component={RicksHouseStudy} width={1080} height={1920} fps={30} durationInFrames={HOUSE_STUDY_SECONDS * 30} />
    <Composition id="RicksMoodDemo" component={RicksMoodDemo} width={1080} height={1920} fps={30} durationInFrames={Math.round(MOOD_DEMO_SECONDS * 30)} defaultProps={{ moods: true }} />
    <Composition id="RicksMoveDemo" component={RicksMoveDemo} width={1080} height={1920} fps={30} durationInFrames={Math.round(MOVE_DEMO_SECONDS * 30)} defaultProps={{ lively: true }} />
    <Composition id="RicksPlaceStudy" component={RicksPlaceStudy} width={1080} height={1920} fps={30} durationInFrames={PLACE_STUDY_FRAMES} defaultProps={{ place: PLACE_NAMES[0] }} />
    <Composition id="RicksYardStudy" component={RicksYardStudy} width={1080} height={1920} fps={30} durationInFrames={YARD_STUDY_FRAMES} defaultProps={{ yard: true }} />
    <Composition id="RicksCraftStudy" component={RicksCraftStudy} width={1080} height={1920} fps={30} durationInFrames={CRAFT_STUDY_FRAMES} defaultProps={{ craft: true }} />
    <Composition id="RicksCamDemo" component={RicksCamDemo} width={1080} height={1920} fps={30} durationInFrames={Math.round(DEMO_SECONDS * 30)} />
  </>
);
registerRoot(Root);
