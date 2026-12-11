import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURE_COLORS, SURE_FONTS } from "./theme";
import { CartoonDoctor } from "./cartoon/CartoonDoctor";
import { ClinicEnvironment } from "./cartoon/ClinicEnvironment";
import {
  FlyingPapers,
  GenericPadProp,
  SpeechBubble,
} from "./cartoon/ComicProps";

/**
 * Scene 3 (8–14s) — Show the Problem
 * Comedic struggle with unnecessary sections, missing speciality details,
 * scribbling out forms, flying paperwork, and funny reactions.
 */
export const Scene3Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Animated scribble cross-out progress across 0..90 frames
  const scribble = interpolate(frame, [10, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slight comedic shake during peak paper chaos
  const shakeX = Math.sin(frame * 0.7) * 3;
  const cardSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, opacity: 0.32 }}>
        <ClinicEnvironment variant="chaotic" />
      </div>

      {/* Swirling Loose Paperwork */}
      <FlyingPapers count={9} />

      {/* Top Comic Problem Callout */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#FEF2F2",
            border: "4px solid #DC2626",
            boxShadow: "0 8px 0 rgba(220,38,38,0.16)",
            borderRadius: 999,
            padding: "12px 34px",
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 30,
            color: "#B91C1C",
          }}
        >
          Too Much Paperwork & Missing Details!
        </div>
      </div>

      {/* Row 1: Dr. Priya crossing out unnecessary sections */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 52,
          right: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `scale(${Math.max(0.88, cardSpring)})`,
        }}
      >
        <div style={{ transform: `translateX(${shakeX * 0.5}px)` }}>
          <CartoonDoctor
            doctor="paeds"
            expression="frustrated"
            pose="writing"
            headTilt={Math.sin(frame * 0.16) * 5}
            armWave={Math.sin(frame * 0.45) * 1.4}
            sweatDrop={true}
            scale={1.08}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <SpeechBubble
            text="Unnecessary boxes!"
            subtext="Cross it all out ✕"
            accent="#DC2626"
            tail="bottom-left"
            appearFrame={16}
            width={320}
          />
          <div style={{ transform: `rotate(${Math.sin(frame * 0.2) * 3}deg)` }}>
            <GenericPadProp width={190} scribbleProgress={scribble} showStamp={true} />
          </div>
        </div>
      </div>

      {/* Row 2: Dr. Vikram overwhelmed by missing Ortho details */}
      <div
        style={{
          position: "absolute",
          top: 725,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "row-reverse",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ transform: `translateX(${-shakeX * 0.6}px)` }}>
          <CartoonDoctor
            doctor="ortho"
            expression="frustrated"
            pose="scratchHead"
            headTilt={-6 + Math.sin(frame * 0.14) * 4}
            armWave={Math.sin(frame * 0.35)}
            sweatDrop={true}
            scale={1.08}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <SpeechBubble
            text="Where do I write ROM?"
            subtext="Missing ortho fields!"
            accent="#DC2626"
            tail="bottom-right"
            appearFrame={48}
            width={340}
          />
          <div
            style={{
              background: "#FFFFFF",
              border: "3.5px solid #1E2C4A",
              borderRadius: 20,
              padding: "14px 22px",
              fontFamily: SURE_FONTS.heading,
              fontWeight: 800,
              fontSize: 25,
              color: "#B91C1C",
              transform: "rotate(-3deg)",
              boxShadow: "0 8px 0 rgba(30,44,74,0.12)",
            }}
          >
            📄 Extra Sheets! 📎
          </div>
        </div>
      </div>

      {/* Row 3: Dr. Aarav sweating squeezing ECG into margins */}
      <div
        style={{
          position: "absolute",
          top: 1210,
          left: 52,
          right: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <CartoonDoctor
            doctor="cardio"
            expression="frustrated"
            pose="shrug"
            headTilt={Math.sin(frame * 0.18) * 6}
            sweatDrop={true}
            scale={1.06}
          />
        </div>

        <div style={{ marginRight: 18 }}>
          <SpeechBubble
            text="Kahan likhun ECG?!"
            subtext="No space left!"
            accent={SURE_COLORS.navy}
            tail="bottom-left"
            appearFrame={84}
            width={340}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
