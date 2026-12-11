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
import { CartoonDoctor, DoctorId } from "./cartoon/CartoonDoctor";
import { GenericPadProp, SpeechBubble } from "./cartoon/ComicProps";

/**
 * Scene 2 (4–8s) — Different Specialities, Different Needs
 * Cardiologist, Paediatrician, and Orthopaedic doctor all receive the exact same
 * generic pad and react with confused cartoon expressions & bubbles.
 */
export const Scene2Problem: React.FC = () => {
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

  const panels: Array<{
    doctor: DoctorId;
    role: string;
    name: string;
    accent: string;
    bg: string;
    padDropFrame: number;
    bubbleFrame: number;
    bubbleText: string;
    pose: "holdingPad" | "shrug" | "scratchHead";
    tilt: number;
    align: "left" | "right";
  }> = [
    {
      doctor: "cardio",
      role: "Cardiologist",
      name: "Dr. Aarav",
      accent: SURE_COLORS.cyan,
      bg: "#EAF7FE",
      padDropFrame: 12,
      bubbleFrame: 42,
      bubbleText: "Where's ECG?!",
      pose: "holdingPad",
      tilt: -7,
      align: "left",
    },
    {
      doctor: "paeds",
      role: "Paediatrician",
      name: "Dr. Priya",
      accent: SURE_COLORS.greenFresh,
      bg: "#EEF9ED",
      padDropFrame: 20,
      bubbleFrame: 52,
      bubbleText: "Growth Chart?",
      pose: "shrug",
      tilt: 8,
      align: "right",
    },
    {
      doctor: "ortho",
      role: "Orthopaedic",
      name: "Dr. Vikram",
      accent: SURE_COLORS.blue,
      bg: "#EEF3FB",
      padDropFrame: 28,
      bubbleFrame: 62,
      bubbleText: "Joint ROM?!",
      pose: "scratchHead",
      tilt: -6,
      align: "left",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "#F5F9FD",
        opacity: Math.min(enterOpacity, exitOpacity),
        overflow: "hidden",
        padding: "88px 48px 180px",
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* Top Comic Header */}
      <div style={{ textAlign: "center", marginBottom: 4 }}>
        <div
          style={{
            display: "inline-block",
            background: "#FFFFFF",
            border: "3.5px solid #1E2C4A",
            borderRadius: 999,
            padding: "10px 30px",
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 28,
            color: SURE_COLORS.navy,
            boxShadow: "0 6px 0 rgba(30,44,74,0.1)",
          }}
        >
          3 Specialities • 1 Generic Pad?
        </div>
      </div>

      {/* Three Comic Doctor Panels */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 22,
        }}
      >
        {panels.map((p, idx) => {
          const panelSpring = spring({
            frame: Math.max(0, frame - idx * 6),
            fps,
            config: { damping: 14, stiffness: 150 },
          });
          const padY = interpolate(
            frame,
            [p.padDropFrame, p.padDropFrame + 14],
            [-140, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bounce,
            }
          );
          const padOpacity = interpolate(
            frame,
            [p.padDropFrame, p.padDropFrame + 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const isRight = p.align === "right";
          const confusedNow = frame >= p.padDropFrame + 12;

          return (
            <div
              key={p.doctor}
              style={{
                flex: 1,
                background: p.bg,
                border: "4px solid #1E2C4A",
                borderRadius: 34,
                boxShadow: "0 10px 0 rgba(30,44,74,0.12)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: isRight ? "row-reverse" : "row",
                alignItems: "flex-end",
                justifyContent: "space-between",
                padding: "18px 28px 0",
                transform: `scale(${Math.max(0.88, panelSpring)})`,
              }}
            >
              {/* Role Badge */}
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: isRight ? "auto" : 24,
                  right: isRight ? 24 : "auto",
                  background: "#FFFFFF",
                  border: `2.5px solid ${p.accent}`,
                  borderRadius: 999,
                  padding: "6px 20px",
                  fontFamily: SURE_FONTS.heading,
                  fontWeight: 800,
                  fontSize: 24,
                  color: SURE_COLORS.navy,
                }}
              >
                {p.role} • {p.name}
              </div>

              {/* Cartoon Doctor */}
              <div style={{ marginTop: 42, marginBottom: -18 }}>
                <CartoonDoctor
                  doctor={p.doctor}
                  expression={confusedNow ? "confused" : "neutral"}
                  pose={confusedNow ? p.pose : "holdingPad"}
                  headTilt={confusedNow ? p.tilt : 0}
                  armWave={Math.sin((frame + idx * 14) * 0.2)}
                  lookDir={isRight ? -1 : 1}
                  scale={0.98}
                />
              </div>

              {/* Generic Pad + Confused Speech Bubble */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                  alignSelf: "center",
                  marginTop: 22,
                }}
              >
                <SpeechBubble
                  text={p.bubbleText}
                  accent="#DC2626"
                  tail={isRight ? "bottom-right" : "bottom-left"}
                  appearFrame={p.bubbleFrame}
                  width={260}
                />
                <div
                  style={{
                    opacity: padOpacity,
                    transform: `translateY(${padY}px) rotate(${isRight ? -4 : 4}deg)`,
                  }}
                >
                  <GenericPadProp width={155} showStamp={true} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
