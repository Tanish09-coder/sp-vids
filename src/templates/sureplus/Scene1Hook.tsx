import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURE_COLORS, SURE_FONTS } from "./theme";
import { CartoonDoctor } from "./cartoon/CartoonDoctor";
import { ClinicEnvironment } from "./cartoon/ClinicEnvironment";
import { GenericPadProp, SpeechBubble } from "./cartoon/ComicProps";

/**
 * Scene 1 (0–4s) — A Doctor's Everyday Work
 * Cartoon Indian doctor (Dr. Aarav) in an animated clinic room working with a generic pad.
 */
export const Scene1Hook: React.FC = () => {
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

  // Doctor enters smoothly from below/side & leans gently while writing
  const docSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const headTilt = Math.sin(frame * 0.07) * 3.5;
  const armWave = Math.sin(frame * 0.25);

  const bannerY = interpolate(frame, [2, 18], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        overflow: "hidden",
      }}
    >
      {/* Animated Clinic Room Background */}
      <ClinicEnvironment variant="warm" />

      {/* Top Cartoon Location Banner */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${bannerY}px)`,
        }}
      >
        <div
          style={{
            background: "#FFFFFF",
            border: "4px solid #1E2C4A",
            boxShadow: "0 8px 0 rgba(30,44,74,0.12)",
            borderRadius: 999,
            padding: "14px 36px",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: SURE_COLORS.cyan,
            }}
          />
          <span
            style={{
              fontFamily: SURE_FONTS.heading,
              fontWeight: 800,
              fontSize: 30,
              color: SURE_COLORS.navy,
            }}
          >
            Morning OPD • General Clinic
          </span>
        </div>
      </div>

      {/* Dr. Aarav Character Behind Desk */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 635,
          transform: `scale(${Math.max(0.85, docSpring)})`,
          transformOrigin: "bottom center",
        }}
      >
        <CartoonDoctor
          doctor="cardio"
          expression={frame < 52 ? "thinking" : "neutral"}
          pose="writing"
          headTilt={headTilt}
          armWave={armWave}
          lookDir={-0.5}
          scale={1.95}
        />
      </div>

      {/* Desk Foreground Surface (overlapping doctor lower body naturally) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1350,
          bottom: 0,
          background: "#E8F1FA",
          borderTop: "24px solid #B5CCE3",
          boxShadow: "inset 0 4px 0 #1E2C4A",
        }}
      />

      {/* Doctor's Thought Bubble */}
      <div style={{ position: "absolute", right: 72, top: 615 }}>
        <SpeechBubble
          text="Every case needs my workflow..."
          subtext="Vitals, notes & Rx"
          accent={SURE_COLORS.navy}
          tail="bottom-left"
          appearFrame={24}
          width={390}
          variant="thought"
        />
      </div>

      {/* Desk Foreground Props: Coffee Mug + Extra Generic Pad */}
      <div style={{ position: "absolute", right: 110, top: 1215 }}>
        <GenericPadProp width={190} showStamp={false} />
      </div>
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        style={{ position: "absolute", left: 100, top: 1265 }}
      >
        <path
          d="M24 38 H78 V84 C78 96 68 104 51 104 C34 104 24 96 24 84 Z"
          fill="#FFFFFF"
          stroke="#1E2C4A"
          strokeWidth="4.5"
        />
        <path
          d="M78 48 C96 48 98 76 78 76"
          fill="none"
          stroke="#1E2C4A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <rect x="30" y="54" width="42" height="14" rx="4" fill={SURE_COLORS.cyan} opacity="0.35" />
      </svg>
    </AbsoluteFill>
  );
};
