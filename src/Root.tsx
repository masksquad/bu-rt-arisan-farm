import React from "react";
import { Composition } from "remotion";
import { Episode, ShotStill, totalFrames } from "./ep1/Episode";
import { LongEpisode, longFrames } from "./ep1/Long";
import { Episode as Episode2, ShotStill as ShotStill2, totalFrames as totalFrames2 } from "./ep2/Episode";
import { Episode as Episode4, ShotStill as ShotStill4, totalFrames as totalFrames4 } from "./ep4/Episode";
import { Episode as Episode5, ShotStill as ShotStill5, LineupStill, PropSheetStill, LeadsCloseupStill, totalFrames as totalFrames5 } from "./ep5/Episode";
import { Episode as Episode6, ShotStill as ShotStill6, LineupStill as LineupStill6, totalFrames as totalFrames6 } from "./ep6/Episode";
import { Episode as Episode7, ShotStill as ShotStill7, LineupStill as LineupStill7, totalFrames as totalFrames7 } from "./ep7/Episode";
import { Episode as Episode8, ShotStill as ShotStill8, LineupStill as LineupStill8, totalFrames as totalFrames8 } from "./ep8/Episode";
import { Episode as Episode9, ShotStill as ShotStill9, LineupStill as LineupStill9, PropSheetStill as PropSheetStill9, SetStill as SetStill9, totalFrames as totalFrames9 } from "./ep9/Episode";

export const Root: React.FC = () => (
  <>
    <Composition id="Short" component={Episode} width={1080} height={1920} fps={30} durationInFrames={totalFrames(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Long" component={LongEpisode} width={1920} height={1080} fps={30} durationInFrames={longFrames(30)} />
    <Composition id="Short16x9" component={Episode} width={1920} height={1080} fps={30} durationInFrames={totalFrames(30)} defaultProps={{ captions: false, music: true }} />
    <Composition id="Shot" component={ShotStill} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Short2" component={Episode2} width={1080} height={1920} fps={30} durationInFrames={totalFrames2(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot2" component={ShotStill2} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Short4" component={Episode4} width={1080} height={1920} fps={30} durationInFrames={totalFrames4(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot4" component={ShotStill4} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Short5" component={Episode5} width={1080} height={1920} fps={30} durationInFrames={totalFrames5(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot5" component={ShotStill5} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Lineup5" component={LineupStill} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="LeadsCloseup5" component={LeadsCloseupStill} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Props5" component={PropSheetStill} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Short6" component={Episode6} width={1080} height={1920} fps={30} durationInFrames={totalFrames6(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot6" component={ShotStill6} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Lineup6" component={LineupStill6} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Short7" component={Episode7} width={1080} height={1920} fps={30} durationInFrames={totalFrames7(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot7" component={ShotStill7} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Lineup7" component={LineupStill7} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Short8" component={Episode8} width={1080} height={1920} fps={30} durationInFrames={totalFrames8(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot8" component={ShotStill8} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Lineup8" component={LineupStill8} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Short9" component={Episode9} width={1080} height={1920} fps={30} durationInFrames={totalFrames9(30)} defaultProps={{ captions: true, music: true }} />
    <Composition id="Shot9" component={ShotStill9} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{ id: 1 }} />
    <Composition id="Lineup9" component={LineupStill9} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Props9" component={PropSheetStill9} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={{ page: 1 }} />
    <Composition id="Set9" component={SetStill9} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={{ id: 1 }} />
  </>
);
