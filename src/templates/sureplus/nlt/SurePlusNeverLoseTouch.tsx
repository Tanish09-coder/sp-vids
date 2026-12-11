import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene1NLTProblem } from "./Scene1NLTProblem";
import { Scene2NLTSolution } from "./Scene2NLTSolution";
import { Scene3NLTEmotional } from "./Scene3NLTEmotional";
import { Scene4NLTBrandReveal } from "./Scene4NLTBrandReveal";
import { NLTSubtitleOverlay } from "./NLTProps";
import nltTimings from "../../../../public/audio/nlt/nlt_timings.json";

export interface SurePlusNeverLoseTouchProps {
  enableAudio?: boolean;
  showSubtitles?: boolean;
}

export const SurePlusNeverLoseTouch: React.FC<SurePlusNeverLoseTouchProps> = ({
  enableAudio = true,
  showSubtitles = true,
}) => {
  const s1 = nltTimings.scenes["1"];
  const s2 = nltTimings.scenes["2"];
  const s3 = nltTimings.scenes["3"];
  const s4 = nltTimings.scenes["4"];

  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F9FD" }}>
      <Sequence from={s1.startFrame} durationInFrames={s1.durationFrames}>
        <Scene1NLTProblem />
      </Sequence>

      <Sequence from={s2.startFrame} durationInFrames={s2.durationFrames}>
        <Scene2NLTSolution />
      </Sequence>

      <Sequence from={s3.startFrame} durationInFrames={s3.durationFrames}>
        <Scene3NLTEmotional />
      </Sequence>

      <Sequence from={s4.startFrame} durationInFrames={s4.durationFrames}>
        <Scene4NLTBrandReveal />
      </Sequence>

      {showSubtitles && <NLTSubtitleOverlay />}

      {enableAudio && (
        <Audio src={staticFile("audio/nlt/master_nlt.mp3")} volume={1.0} />
      )}
    </AbsoluteFill>
  );
};
