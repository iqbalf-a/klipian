import React from "react";
import { Composition } from "remotion";
import { FunFact } from "./FunFact.tsx";
import { FPS, pictureOf, totalFrames } from "./timeline.ts";
import { Dissect3D, DISSECT_SECONDS } from "./Dissect3D.tsx";
import { Models3D } from "./Models3D.tsx";
import { AssetSheet, AssetSheetIso, AssetSheetLife } from "./AssetSheet.tsx";
import { CardsDemo } from "./CardsDemo.tsx";
import { RigDemo, RIG_DEMO_SECONDS } from "./RigDemo.tsx";
import { IsoDemo, ISO_DEMO_SECONDS } from "./IsoDemo.tsx";
import { IsoThreeDemo, ISO_THREE_SECONDS } from "./IsoThreeDemo.tsx";
import { NatureDemo, NATURE_DEMO_SECONDS } from "./NatureDemo.tsx";
import { DioramaDemo, DIORAMA_DEMO_FRAMES } from "./DioramaDemo.tsx";
import { RicksFxTest, RICKS_FX_SECONDS } from "./RicksFxTest.tsx";
import { BlockyTest } from "./BlockyTest.tsx";
import { HyperSheet, HYPER_SHEET_SECONDS } from "./blocky/HyperSheet.tsx";
import { BlockyBase } from "./BlockyBase.tsx";
import { BlockyActing } from "./BlockyActing.tsx";
import { BlockyContact } from "./BlockyContact.tsx";
import { BlockyJourney } from "./BlockyJourney.tsx";
import { Jeruk3D, Jeruk3DSoft, Jeruk3DNyata, jerukStory } from "../videos/aku-cuma-bisa-nangkap-jeruk/edition3d.tsx";
import { frames as journeyFrames } from "./blocky/journey.ts";
import { contactFrames } from "./blocky/marketContact.ts";
import { BlockyMomentum, BlockyCamera, BlockyRhythm, BlockyMarket, BlockyReaction } from "./BlockyMomentum.tsx";
import { lengthInFrames as cameraFrames } from "./blocky/marketCamera.ts";
import { BlockyTown } from "./BlockyTown.tsx";
import { BlockyGorengan } from "./BlockyGorengan.tsx";
import { ChoreoTest, CHOREO_SECONDS } from "./ChoreoTest.tsx";
import { RicksCastSheet } from "./RicksCastSheet.tsx";
import { FACE_OPTIONS_SIZE, RicksFaceOptions } from "./ricks3/FaceOptions.tsx";
import { HAIR_SHEET_SIZE, RicksHairSheet } from "./ricks3/HairSheet.tsx";
import { ROLE_SHEET_SIZE, RicksRoleSheet } from "./ricks3/RoleSheet.tsx";
import { TURN_SHEET_SIZE, RicksTurnSheet } from "./ricks3/TurnSheet.tsx";
import { WOMEN_SHEET_SIZE, RicksWomenSheet } from "./ricks3/WomenSheet.tsx";
import { BROW_SHEET_SIZE, RicksBrowSheet } from "./ricks3/BrowSheet.tsx";
import { MOOD_SHEET_SIZE, RicksMoodSheet } from "./ricks3/MoodSheet.tsx";
import { Avatar, Banner, Watermark } from "./ChannelAssets.tsx";
import { BlokTownAvatar, BlokTownBanner } from "./BlokTownArt.tsx";
import { TadiApaAvatar, TadiApaBanner, TadiApaWatermark } from "./TadiApaArt.tsx";
import { IntipIsoAvatar, IntipIsoBanner } from "./IntipIsoArt.tsx";
import { KuliMiniAvatar, KuliMiniBanner } from "./KuliMiniArt.tsx";
import { StageDemo, HeroStageFixture } from "./StageDemo.tsx";
import templateStory from "../templates/video/story.json";
import { ThemeCtx } from "./components/Backgrounds.tsx";
import { CaptionStyleCtx, PlatformsCtx } from "./components/Captions.tsx";
import { NatureSheet } from "./NatureSheet.tsx";
import { MarkSheet } from "./MarkSheet.tsx";
import { Calibration } from "./Calibration.tsx";
import { SHEET_HEIGHT } from "./natureGeometry.ts";
import { FRAME } from "./tokens.ts";
import { validateStory, type StoryT } from "./schema.ts";
import sample from "../stories/colokan-panas.json";
import { VIDEOS } from "./videoRegistry.ts";

const parsed = validateStory(sample);
if (!parsed.ok) throw new Error("stories/colokan-panas.json is not a valid story:\n" + parsed.errors.join("\n"));

/** A custom video inside its story's background theme (PLAN-VARIETY stage 2): the story's `theme`, cream when it has none. The video itself is unchanged. */
const themed: Record<string, React.ComponentType<{ story: StoryT; layoutDebug?: boolean }>> = Object.fromEntries(VIDEOS.map((v) => {
  const Themed: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (props) => (
    <ThemeCtx.Provider value={props.story.theme ?? "cream"}><CaptionStyleCtx.Provider value={props.story.captionStyle ?? "classic"}><PlatformsCtx.Provider value={props.story.platforms ?? ["youtube"]}><v.Video {...props} /></PlatformsCtx.Provider></CaptionStyleCtx.Provider></ThemeCtx.Provider>
  );
  return [v.id, Themed];
}));

export const Root: React.FC = () => (
  <>
  <Composition
    id="FunFact"
    component={FunFact}
    width={FRAME.width}
    height={FRAME.height}
    fps={FRAME.fps}
    durationInFrames={totalFrames(parsed.story)}
    defaultProps={{ story: parsed.story as StoryT }}
    // The video lasts the sum of the beats of the story it is given (the Studio's, or the one render.mjs passes in).
    calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, totalFrames(props.story)) })}
  />
  {/* the 3D dissection test (P28-A2): a charger head, flat toon shading, no story */}
  <Composition id="Dissect3D" component={Dissect3D} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={Math.round(DISSECT_SECONDS * FPS)} />
  {/* the 3D toon assets on one sheet, for looking at them (P28-A4) */}
  <Composition id="Models3D" component={Models3D} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={90} />
  {/* every asset of the library on one sheet, with its name (npm run assets-sheet) */}
  <Composition id="AssetSheet" component={AssetSheet} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={30} />
  <Composition id="AssetSheetIso" component={AssetSheetIso} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={30} />
  <Composition id="AssetSheetLife" component={AssetSheetLife} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={90} />
  <Composition id="RigDemo" component={RigDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={RIG_DEMO_SECONDS * FPS} />
  {/* style test: a lit 3D diorama with a flat 2D stick character card (three.js) */}
  <Composition id="DioramaDemo" component={DioramaDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={DIORAMA_DEMO_FRAMES} />
  <Composition id="BlockyTest" component={BlockyTest} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  <Composition id="HyperSheet" component={HyperSheet} width={1080} height={1920} fps={30} durationInFrames={HYPER_SHEET_SECONDS * 30} />
  <Composition id="BlockyBase" component={BlockyBase} width={1080} height={1920} fps={FPS} durationInFrames={25} />
  <Composition id="BlockyActing" component={BlockyActing} width={540} height={960} fps={30} durationInFrames={108} defaultProps={{baseline:false,side:false}} />
  <Composition id="BlockyMomentum" component={BlockyMomentum} width={540} height={960} fps={30} durationInFrames={162} defaultProps={{baseline:false,side:false}} />
  <Composition id="BlockyCamera" component={BlockyCamera} width={540} height={960} fps={30} durationInFrames={cameraFrames} defaultProps={{cuts:false}} />
  <Composition id="BlockyRhythm" component={BlockyRhythm} width={540} height={960} fps={30} durationInFrames={cameraFrames} defaultProps={{shake:true}} />
  <Composition id="BlockyMarket" component={BlockyMarket} width={540} height={960} fps={30} durationInFrames={cameraFrames} defaultProps={{level:3,angle:"story"}} />
  <Composition id="BlockyReaction" component={BlockyReaction} width={540} height={960} fps={30} durationInFrames={cameraFrames} defaultProps={{angle:"wide"}} />
  <Composition id="BlockyContact" component={BlockyContact} width={540} height={960} fps={30} durationInFrames={contactFrames} defaultProps={{angle:"story"}} />
  <Composition id="BlockyJourney" component={BlockyJourney} width={540} height={960} fps={30} durationInFrames={journeyFrames} defaultProps={{cut:"match"}} />
  <Composition id="Jeruk3D" component={Jeruk3D} width={FRAME.width} height={FRAME.height} fps={FRAME.fps} durationInFrames={totalFrames(jerukStory)} />
  <Composition id="Jeruk3DSoft" component={Jeruk3DSoft} width={FRAME.width} height={FRAME.height} fps={FRAME.fps} durationInFrames={totalFrames(jerukStory)} />
  <Composition id="Jeruk3DNyata" component={Jeruk3DNyata} width={FRAME.width} height={FRAME.height} fps={FRAME.fps} durationInFrames={totalFrames(jerukStory)} />
  <Composition id="BlockyTown" component={BlockyTown} width={1080} height={1920} fps={30} durationInFrames={300} />
  <Composition id="BlockyGorengan" component={BlockyGorengan} width={1080} height={1920} fps={30} durationInFrames={300} />
  <Composition id="RicksFxTest" component={RicksFxTest} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={Math.round(RICKS_FX_SECONDS * FPS)} />
  <Composition id="ChoreoTest" component={ChoreoTest} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={Math.round(CHOREO_SECONDS * FPS)} />
  <Composition id="ChannelAvatar" component={Avatar} width={800} height={800} fps={FPS} durationInFrames={1} />
  <Composition id="RicksBrowSheet" component={RicksBrowSheet} width={BROW_SHEET_SIZE.width} height={BROW_SHEET_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="RicksMoodSheet" component={RicksMoodSheet} width={MOOD_SHEET_SIZE.width} height={MOOD_SHEET_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="ChannelBanner" component={Banner} width={2048} height={1152} fps={FPS} durationInFrames={1} />
  <Composition id="ChannelWatermark" component={Watermark} width={300} height={300} fps={FPS} durationInFrames={1} />
  <Composition id="BlokTownAvatar" component={BlokTownAvatar} width={800} height={800} fps={FPS} durationInFrames={1} />
  <Composition id="BlokTownBanner" component={BlokTownBanner} width={2048} height={1152} fps={FPS} durationInFrames={1} />
  <Composition id="TadiApaAvatar" component={TadiApaAvatar} width={800} height={800} fps={FPS} durationInFrames={1} />
  <Composition id="TadiApaBanner" component={TadiApaBanner} width={2048} height={1152} fps={FPS} durationInFrames={1} />
  <Composition id="TadiApaWatermark" component={TadiApaWatermark} width={300} height={300} fps={FPS} durationInFrames={1} />
  <Composition id="IntipIsoAvatar" component={IntipIsoAvatar} width={800} height={800} fps={FPS} durationInFrames={1} />
  <Composition id="IntipIsoBanner" component={IntipIsoBanner} width={2048} height={1152} fps={FPS} durationInFrames={1} />
  <Composition id="KuliMiniAvatar" component={KuliMiniAvatar} width={800} height={800} fps={FPS} durationInFrames={1} />
  <Composition id="KuliMiniBanner" component={KuliMiniBanner} width={2048} height={1152} fps={FPS} durationInFrames={1} />
  <Composition id="RicksHairSheet" component={RicksHairSheet} width={HAIR_SHEET_SIZE.width} height={HAIR_SHEET_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="RicksRoleSheet" component={RicksRoleSheet} width={ROLE_SHEET_SIZE.width} height={ROLE_SHEET_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="RicksTurnSheet" component={RicksTurnSheet} width={TURN_SHEET_SIZE.width} height={TURN_SHEET_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="RicksWomenSheet" component={RicksWomenSheet} width={WOMEN_SHEET_SIZE.width} height={WOMEN_SHEET_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="RicksFaceOptions" component={RicksFaceOptions} width={FACE_OPTIONS_SIZE.width} height={FACE_OPTIONS_SIZE.height} fps={FPS} durationInFrames={1} />
  <Composition id="RicksCastSheet" component={RicksCastSheet} width={1280} height={2100} fps={FPS} durationInFrames={1} />
  <Composition id="IsoDemo" component={IsoDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={ISO_DEMO_SECONDS * FPS} />
  <Composition id="MarkSheet" component={MarkSheet} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={1} />
  <Composition id="NatureSheet" component={NatureSheet} width={FRAME.width} height={SHEET_HEIGHT} fps={FPS} durationInFrames={1} />
  <Composition id="HeroStageFixture" component={HeroStageFixture} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={30} defaultProps={{ story: templateStory as unknown as StoryT }} />
  <Composition id="Calibration" component={Calibration} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={6 * FPS} />
  <Composition id="StageDemo" component={StageDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={30} />
  <Composition id="NatureDemo" component={NatureDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={NATURE_DEMO_SECONDS * FPS} />
  <Composition id="IsoThreeDemo" component={IsoThreeDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={ISO_THREE_SECONDS * FPS} />
  <Composition id="CardsDemo" component={CardsDemo} width={FRAME.width} height={FRAME.height} fps={FPS} durationInFrames={90} />
  {/* the custom videos (videos/<slug>/): each one reads its checked story and is registered by its folder name */}
  {VIDEOS.map((v) => (
    <Composition key={v.id} id={v.id} component={themed[v.id]} width={FRAME.width} height={FRAME.height} {...pictureOf(v.story)}
      defaultProps={{ story: v.story as StoryT }} calculateMetadata={({ props }) => pictureOf(props.story)} />
  ))}
  </>
);
