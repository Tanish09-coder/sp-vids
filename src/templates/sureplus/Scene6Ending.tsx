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
import { SURE_COLORS, SURE_FONTS } from "./theme";
import { CartoonDoctor } from "./cartoon/CartoonDoctor";

/**
 * Scene 6 (25–30s) — Brand Ending
 * All three cartoon doctors together smiling & celebrating against dark navy
 * with a subtle green glow, original Sure+ logo, and brand tagline.
 */
export const Scene6Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 13, stiffness: 155 },
  });

  const groupSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  const glowPulse = 0.8 + 0.2 * Math.sin(frame * 0.1);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 24%, #1A335C 0%, ${SURE_COLORS.navyDeep} 62%, #081124 100%)`,
        opacity: enterOpacity,
        overflow: "hidden",
      }}
    >
      {/* Subtle Fresh Green Glow Behind Sure+ Logo */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: "50%",
          width: 680,
          height: 360,
          marginLeft: -340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(111,193,74,0.34) 0%, rgba(19,177,229,0.16) 45%, transparent 72%)",
          transform: `scale(${glowPulse})`,
          pointerEvents: "none",
        }}
      />

      {/* Original Sure+ Logo Card (Exact Colors Preserved) */}
      <div
        style={{
          position: "absolute",
          top: 112,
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
            style={{ height: 110, width: "auto", display: "block" }}
          />
        </div>
      </div>

      {/* Main Stacked Brand Headline */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 64,
          right: 64,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        {[
          { text: "Your Speciality.", color: "#FFFFFF", delay: 16 },
          { text: "Your Workflow.", color: "#E2F4FD", delay: 24 },
          { text: "Your Digital Pad.", color: SURE_COLORS.greenFresh, delay: 32 },
        ].map((line) => {
          const op = interpolate(frame, [line.delay, line.delay + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const y = interpolate(frame, [line.delay, line.delay + 14], [24, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={line.text}
              style={{
                fontFamily: SURE_FONTS.heading,
                fontWeight: 800,
                fontSize: 64,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: line.color,
                opacity: op,
                transform: `translateY(${y}px)`,
              }}
            >
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Soft Cyan/Green Spotlight Behind the 3 Doctors for High Contrast */}
      <div
        style={{
          position: "absolute",
          top: 680,
          left: "50%",
          width: 960,
          height: 620,
          marginLeft: -480,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(19,177,229,0.24) 0%, rgba(111,193,74,0.14) 45%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      {/* All Three Happy Cartoon Doctors Together */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 24,
          right: 24,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          transform: `scale(${Math.max(0.85, groupSpring)})`,
        }}
      >
        <div style={{ marginRight: -28 }}>
          <CartoonDoctor
            doctor="cardio"
            expression="happy"
            pose="thumbsUp"
            armWave={Math.sin(frame * 0.14) * 0.45}
            scale={1.14}
          />
        </div>
        <div style={{ zIndex: 4 }}>
          <CartoonDoctor
            doctor="paeds"
            expression="happy"
            pose="wave"
            armWave={Math.sin(frame * 0.24)}
            scale={1.2}
          />
        </div>
        <div style={{ marginLeft: -28 }}>
          <CartoonDoctor
            doctor="ortho"
            expression="happy"
            pose="thumbsUp"
            armWave={Math.cos(frame * 0.14) * 0.45}
            scale={1.14}
          />
        </div>
      </div>

      {/* Discover Sure+ CTA Pill */}
      <div
        style={{
          position: "absolute",
          bottom: 205,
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
            fontSize: 38,
            padding: "20px 60px",
            borderRadius: 999,
            boxShadow: "0 16px 40px rgba(19,177,229,0.38)",
            border: "3px solid rgba(255,255,255,0.45)",
          }}
        >
          Discover Sure+
        </div>
      </div>
    </AbsoluteFill>
  );
};
