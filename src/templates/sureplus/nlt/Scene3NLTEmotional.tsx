import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURE_COLORS, SURE_FONTS } from "../theme";
import { CartoonDoctor } from "../cartoon/CartoonDoctor";
import { CartoonPatient } from "./CartoonPatients";

/**
 * Scene 3 — The Emotional Connection (55.36s -> 65.84s | local frames 0..314)
 * Warm sunlit clinic moment showing doctor & patient connected beyond the consultation.
 */
export const Scene3NLTEmotional: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sceneSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const heartBeat = 1 + 0.08 * Math.sin(frame * 0.16);
  const pulseDash = -(frame * 4) % 36;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #FFFDF7 0%, #EEF8FE 52%, #EBF9EE 100%)",
        opacity: Math.min(enterOpacity, exitOpacity),
        overflow: "hidden",
        padding: "110px 56px 180px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Top Headline */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            background: "#FFFFFF",
            border: `3.5px solid ${SURE_COLORS.greenFresh}`,
            borderRadius: 999,
            padding: "10px 30px",
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 26,
            color: SURE_COLORS.green,
            marginBottom: 24,
          }}
        >
          BEYOND THE CONSULTATION
        </div>
        <div
          style={{
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 58,
            lineHeight: 1.16,
            color: SURE_COLORS.navy,
          }}
        >
          Connected Care,
          <br />
          <span style={{ color: SURE_COLORS.blue }}>Every Step of the Way</span>
        </div>
      </div>

      {/* Warm Doctor + Patient Connection Stage */}
      <div
        style={{
          width: "100%",
          background: "#FFFFFF",
          border: "4px solid #1E2C4A",
          borderRadius: 42,
          padding: "56px 28px 34px",
          boxShadow: "0 16px 0 rgba(30,44,74,0.12)",
          position: "relative",
          transform: `scale(${Math.max(0.88, sceneSpring)})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Glowing Heart & Connection Arc */}
        <div
          style={{
            transform: `scale(${heartBeat})`,
            width: 112,
            height: 112,
            borderRadius: "50%",
            background: "#EAF9F0",
            border: `4px solid ${SURE_COLORS.greenFresh}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
            boxShadow: "0 0 36px rgba(111,193,74,0.35)",
          }}
        >
          <svg width="62" height="62" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 41C24 41 7 30.5 7 18.2C7 12.6 11.4 8.5 16.5 8.5C19.8 8.5 22.6 10.2 24 12.8C25.4 10.2 28.2 8.5 31.5 8.5C36.6 8.5 41 12.6 41 18.2C41 30.5 24 41 24 41Z"
              fill={SURE_COLORS.greenFresh}
              stroke="#1E2C4A"
              strokeWidth="3"
            />
          </svg>
        </div>

        <svg width="560" height="60" viewBox="0 0 560 60">
          <path
            d="M110 52 Q280 -10 450 52"
            fill="none"
            stroke={SURE_COLORS.cyan}
            strokeWidth="6"
            strokeDasharray="14 10"
            strokeDashoffset={pulseDash}
            strokeLinecap="round"
          />
        </svg>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-around",
            width: "100%",
          }}
        >
          <CartoonDoctor
            doctor="cardio"
            expression="happy"
            pose="holdingTablet"
            lookDir={1}
            scale={1.2}
          />
          <CartoonPatient
            patient="riya"
            expression="relieved"
            pose="holdingPhone"
            scale={1.2}
          />
        </div>
      </div>

      {/* Bottom Reassurance Pill */}
      <div
        style={{
          background: SURE_COLORS.navy,
          color: "#FFFFFF",
          fontFamily: SURE_FONTS.heading,
          fontWeight: 700,
          fontSize: 30,
          padding: "18px 42px",
          borderRadius: 999,
          opacity: interpolate(frame, [40, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
        }}
      >
        There Whenever Your Patients Need You
      </div>
    </AbsoluteFill>
  );
};
