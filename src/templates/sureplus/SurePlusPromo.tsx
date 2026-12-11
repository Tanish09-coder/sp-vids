import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SCENE_FRAMES, VIDEO_FPS } from "./theme";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2Problem } from "./Scene2Problem";
import { Scene3Intro } from "./Scene3Intro";
import { Scene4Demo } from "./Scene4Demo";
import { Scene5Benefit } from "./Scene5Benefit";
import { Scene6Ending } from "./Scene6Ending";
import { SubtitleOverlay } from "./cartoon/ComicProps";
import voTimings from "../../../public/audio/vo_timings.json";

export interface SurePlusPromoProps {
  enableAudio?: boolean;
  showSubtitles?: boolean;
}

export const SurePlusPromo: React.FC<SurePlusPromoProps> = ({
  enableAudio = true,
  showSubtitles = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F4F9FF" }}>
      {/* Six Independently Editable Cartoon Story Scenes (900 frames = 30.0s @ 30fps) */}
      <Sequence
        from={SCENE_FRAMES.SCENE1.start}
        durationInFrames={SCENE_FRAMES.SCENE1.duration}
      >
        <Scene1Hook />
      </Sequence>

      <Sequence
        from={SCENE_FRAMES.SCENE2.start}
        durationInFrames={SCENE_FRAMES.SCENE2.duration}
      >
        <Scene2Problem />
      </Sequence>

      <Sequence
        from={SCENE_FRAMES.SCENE3.start}
        durationInFrames={SCENE_FRAMES.SCENE3.duration}
      >
        <Scene3Intro />
      </Sequence>

      <Sequence
        from={SCENE_FRAMES.SCENE4.start}
        durationInFrames={SCENE_FRAMES.SCENE4.duration}
      >
        <Scene4Demo />
      </Sequence>

      <Sequence
        from={SCENE_FRAMES.SCENE5.start}
        durationInFrames={SCENE_FRAMES.SCENE5.duration}
      >
        <Scene5Benefit />
      </Sequence>

      <Sequence
        from={SCENE_FRAMES.SCENE6.start}
        durationInFrames={SCENE_FRAMES.SCENE6.duration}
      >
        <Scene6Ending />
      </Sequence>

      {/* Synchronised Hinglish Subtitles */}
      {showSubtitles && <SubtitleOverlay />}

      {/* Audio Layers: Cartoon BGM + Comic/UI SFX + Hinglish Voiceovers */}
      {enableAudio && (
        <>
          <Audio src={staticFile("audio/bgm_corporate.wav")} volume={0.76} />
          <Audio src={staticFile("audio/sfx_track.wav")} volume={0.85} />
          {voTimings.map((vo) => {
            const startFrame = Math.round(vo.start * VIDEO_FPS);
            const durFrames = Math.ceil(vo.duration * VIDEO_FPS) + 6;
            return (
              <Sequence
                key={vo.id}
                from={startFrame}
                durationInFrames={durFrames}
              >
                <Audio src={staticFile(vo.file)} volume={1.0} />
              </Sequence>
            );
          })}
        </>
      )}
    </AbsoluteFill>
  );
};
