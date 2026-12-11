import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
} from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { typography } from "../lib/brand";
import { AnimatedText } from "../components/AnimatedText";

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FeatureShowcaseProps {
  productName: string;
  features: FeatureItem[];
  brandColor: string;
  accentColor: string;
  theme?: "dark" | "light";
  fontFamily?: string;
  bodyFontFamily?: string;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({
  productName,
  features,
  brandColor,
  accentColor,
  theme = "dark",
  fontFamily = typography.heading.family,
  bodyFontFamily = typography.body.family,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const isLight = theme === "light";

  const INTRO_FRAMES = Math.min(24, Math.floor(durationInFrames * 0.12));
  const FRAMES_PER_FEATURE = Math.max(
    1,
    Math.floor((durationInFrames - INTRO_FRAMES - 18) / Math.max(1, features.length))
  );

  const featureFrame = Math.max(0, frame - INTRO_FRAMES);
  const activeIndex = Math.min(
    Math.floor(featureFrame / FRAMES_PER_FEATURE),
    features.length - 1
  );
  const localFrame = featureFrame - activeIndex * FRAMES_PER_FEATURE;

  const introOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const textPrimary = isLight ? "#182644" : "#ffffff";
  const textSecondary = isLight ? "rgba(24,38,68,0.72)" : "rgba(255,255,255,0.72)";

  return (
    <div style={{ position: "relative", width, height, overflow: "hidden", opacity: Math.min(introOpacity, exitOpacity) }}>
      <GradientBackground
        color1={isLight ? "#F7FAFE" : "#0a0a0a"}
        color2={isLight ? "#E6F4FC" : brandColor + "40"}
        color3={isLight ? "#EDF9EE" : "#0a0a0a"}
        pattern="mesh"
      />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: isVertical ? "96px 68px" : 80,
          zIndex: 10,
        }}
      >
        {/* Header - product name at top */}
        <Sequence from={0} layout="none">
          <div style={{ position: "absolute", top: isVertical ? 84 : 80, left: isVertical ? 68 : 80 }}>
            <AnimatedText
              text={productName}
              animation="fadeUp"
              fontSize={isVertical ? 32 : 32}
              color={isLight ? "rgba(24,38,68,0.58)" : "rgba(255,255,255,0.5)"}
              fontWeight={600}
              style={{ fontFamily }}
            />
          </div>
        </Sequence>

        {/* Progress dots */}
        {frame >= INTRO_FRAMES && (
          <div style={{ display: "flex", gap: 12, marginBottom: isVertical ? 54 : 60 }}>
            {features.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === activeIndex ? 44 : 12,
                  height: 12,
                  borderRadius: 6,
                  background:
                    i === activeIndex
                      ? accentColor
                      : isLight
                      ? "rgba(24,38,68,0.16)"
                      : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        )}

        {/* Active feature card */}
        {frame >= INTRO_FRAMES && activeIndex >= 0 && activeIndex < features.length && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center" as const,
              maxWidth: isVertical ? 880 : 800,
              background: isLight ? "rgba(255,255,255,0.9)" : "transparent",
              padding: isLight ? (isVertical ? "56px 44px" : "40px") : 0,
              borderRadius: isLight ? 36 : 0,
              border: isLight ? "1px solid #DCE8F4" : "none",
              boxShadow: isLight ? "0 24px 60px rgba(33,48,82,0.08)" : "none",
            }}
          >
            {/* Icon */}
            <div
              style={{
                fontSize: isVertical ? 76 : 80,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: interpolate(localFrame, [0, 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${spring({
                  frame: localFrame,
                  fps,
                  config: { damping: 11, stiffness: 160 },
                })})`,
              }}
            >
              {features[activeIndex].icon}
            </div>

            {/* Title */}
            <div
              style={{
                marginTop: 28,
                fontSize: isVertical ? 58 : 72,
                fontWeight: 800,
                color: textPrimary,
                fontFamily,
                letterSpacing: "-0.02em",
                opacity: interpolate(localFrame, [4, 18], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(localFrame, [4, 18], [24, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                })}px)`,
              }}
            >
              {features[activeIndex].title}
            </div>

            {/* Description */}
            <div
              style={{
                marginTop: 18,
                fontSize: isVertical ? 32 : 32,
                color: textSecondary,
                fontFamily: bodyFontFamily,
                fontWeight: 500,
                maxWidth: 740,
                lineHeight: 1.45,
                opacity: interpolate(localFrame, [10, 26], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(localFrame, [10, 26], [18, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                })}px)`,
              }}
            >
              {features[activeIndex].description}
            </div>

            {/* Accent line */}
            <div
              style={{
                marginTop: 34,
                height: 4,
                borderRadius: 2,
                background: accentColor,
                width: interpolate(localFrame, [8, 30], [0, 200], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }),
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
