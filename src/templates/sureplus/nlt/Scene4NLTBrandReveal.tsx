import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURE_COLORS, SURE_FONTS } from "../theme";
import { CartoonDoctor } from "../cartoon/CartoonDoctor";
import { CartoonPatient } from "./CartoonPatients";

/**
 * Scene 4 — Brand Reveal (65.84s -> 80.00s | local frames 0..425)
 * Dark navy finale with subtle green glow, original Sure+ logo,
 * all patients & doctor smiling together, and "Better Connected. Better Care."
 */
export const Scene4NLTBrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 13, stiffness: 155 },
  });
  const groupSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 14, stiffness: 135 },
  });
  const ctaSpring = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 12, stiffness: 165 },
  });

  const glowPulse = 0.8 + 0.2 * Math.sin(frame * 0.09);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 22%, #1A335C 0%, ${SURE_COLORS.navyDeep} 62%, #081124 100%)`,
        opacity: enterOpacity,
        overflow: "hidden",
      }}
    >
      {/* Subtle Green Glow Behind Logo */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: "50%",
          width: 680,
          height: 350,
          marginLeft: -340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(111,193,74,0.34) 0%, rgba(19,177,229,0.16) 46%, transparent 72%)",
          transform: `scale(${glowPulse})`,
          pointerEvents: "none",
        }}
      />

      {/* Original Sure+ Logo Card */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0, logoSpring)})`,
            background: "#FFFFFF",
            borderRadius: 34,
            padding: "24px 48px",
            border: "2.5px solid rgba(111,193,74,0.55)",
            boxShadow: `0 0 ${Math.round(55 * glowPulse)}px rgba(111,193,74,0.45), 0 24px 56px rgba(0,0,0,0.4)`,
          }}
        >
          <Img
            src={staticFile("sureplus/sure-plus-logo-white.png")}
            style={{ height: 108, width: "auto", display: "block" }}
          />
        </div>
      </div>

      {/* Headline Sequence Synced to Scene 4 Narration */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 60,
          right: 60,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {[
          { text: "Make Every Interaction Count.", color: "#BAE6FD", delay: 65, size: 42 },
          { text: "Manage Your Clinic Smarter.", color: "#FFFFFF", delay: 165, size: 54 },
          { text: "Better Connected. Better Care.", color: SURE_COLORS.greenFresh, delay: 290, size: 58 },
        ].map((ln) => {
          const op = interpolate(frame, [ln.delay, ln.delay + 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const y = interpolate(frame, [ln.delay, ln.delay + 18], [26, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={ln.text}
              style={{
                fontFamily: SURE_FONTS.heading,
                fontWeight: 800,
                fontSize: ln.size,
                lineHeight: 1.18,
                color: ln.color,
                opacity: op,
                transform: `translateY(${y}px)`,
              }}
            >
              {ln.text}
            </div>
          );
        })}
      </div>

      {/* Spotlight Halo Behind Happy Clinic Community */}
      <div
        style={{
          position: "absolute",
          top: 720,
          left: "50%",
          width: 980,
          height: 580,
          marginLeft: -490,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(19,177,229,0.24) 0%, rgba(111,193,74,0.16) 48%, transparent 74%)",
          pointerEvents: "none",
        }}
      />

      {/* Happy Patients + Doctor Together (All 5 cleanly framed inside 1080px) */}
      <div
        style={{
          position: "absolute",
          top: 810,
          left: 24,
          right: 24,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          transform: `scale(${Math.max(0.85, groupSpring)})`,
        }}
      >
        <div style={{ marginRight: -46, zIndex: 2 }}>
          <CartoonPatient patient="riya" expression="happy" pose="wave" scale={0.68} />
        </div>
        <div style={{ marginRight: -42, zIndex: 3 }}>
          <CartoonPatient patient="priya" expression="happy" pose="thumbsUp" scale={0.72} />
        </div>
        <div style={{ zIndex: 5 }}>
          <CartoonDoctor doctor="cardio" expression="happy" pose="thumbsUp" armWave={Math.sin(frame * 0.14) * 0.4} scale={0.86} />
        </div>
        <div style={{ marginLeft: -42, zIndex: 3 }}>
          <CartoonPatient patient="jiya" expression="happy" pose="wave" scale={0.72} />
        </div>
        <div style={{ marginLeft: -46, zIndex: 2 }}>
          <CartoonPatient patient="arjun" expression="happy" pose="thumbsUp" scale={0.68} />
        </div>
      </div>

      {/* Choose Sure+ CTA Pill */}
      <div
        style={{
          position: "absolute",
          bottom: 195,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0, ctaSpring)})`,
            background: `linear-gradient(135deg, ${SURE_COLORS.greenFresh}, ${SURE_COLORS.cyan})`,
            color: "#FFFFFF",
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 40,
            padding: "20px 62px",
            borderRadius: 999,
            boxShadow: "0 16px 40px rgba(19,177,229,0.38)",
            border: "3px solid rgba(255,255,255,0.45)",
          }}
        >
          Choose Sure+
        </div>
      </div>
    </AbsoluteFill>
  );
};
