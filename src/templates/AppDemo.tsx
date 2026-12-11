import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
  Img,
} from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { typography } from "../lib/brand";
import { AnimatedText } from "../components/AnimatedText";

export interface AppDemoStep {
  label: string;
  icon: React.ReactNode;
}

export interface AppDemoProps {
  productName: string;
  tagline: string;
  screenshotUrl: string;
  steps: AppDemoStep[];
  brandColor: string;
  accentColor: string;
  layout?: "split" | "vertical";
  device?: "browser" | "tablet";
  theme?: "dark" | "light";
  customScreen?: React.ReactNode;
  fontFamily?: string;
  bodyFontFamily?: string;
}

export const AppDemo: React.FC<AppDemoProps> = ({
  productName,
  tagline,
  screenshotUrl,
  steps,
  brandColor,
  accentColor,
  layout,
  device = "browser",
  theme = "dark",
  customScreen,
  fontFamily = typography.heading.family,
  bodyFontFamily = typography.body.family,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = layout ? layout === "vertical" : height > width;
  const isLight = theme === "light";

  const INTRO_START = 0;
  const SCREENSHOT_START = isVertical ? 14 : 40;
  const STEPS_START = isVertical ? 34 : 120;
  const FADE_OUT = durationInFrames - 20;

  const globalOpacity = interpolate(
    frame,
    [FADE_OUT, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const textPrimary = isLight ? "#182644" : "#ffffff";
  const textMuted = isLight ? "rgba(24,38,68,0.65)" : "rgba(255,255,255,0.62)";

  // Mock device window frame (browser or tablet)
  const renderMockScreen = () => {
    const screenScale = spring({
      frame: Math.max(0, frame - SCREENSHOT_START),
      fps,
      config: { damping: 14, stiffness: 120 },
    });

    const screenOpacity = interpolate(
      frame - SCREENSHOT_START,
      [0, 16],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    if (device === "tablet") {
      return (
        <div
          style={{
            opacity: screenOpacity,
            transform: `scale(${Math.max(0.8, screenScale)})`,
            width: "100%",
            maxWidth: isVertical ? 940 : 900,
            background: "#162038",
            borderRadius: 38,
            padding: 18,
            boxShadow: isLight
              ? "0 32px 72px rgba(24,38,68,0.18), 0 0 0 2px rgba(33,48,82,0.12)"
              : "0 32px 72px rgba(0,0,0,0.45)",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 24,
              overflow: "hidden",
              minHeight: isVertical ? 760 : 460,
              position: "relative",
            }}
          >
            {customScreen ? (
              customScreen
            ) : screenshotUrl ? (
              <Img src={screenshotUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : null}
          </div>
        </div>
      );
    }

    return (
      <div
        style={{
          opacity: screenOpacity,
          transform: `scale(${screenScale}) perspective(1200px) rotateY(${isVertical ? 0 : -5}deg)`,
          width: "100%",
          maxWidth: 900,
        }}
      >
        {/* Browser chrome */}
        <div
          style={{
            background: "#1e1e1e",
            borderRadius: "12px 12px 0 0",
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
          <div
            style={{
              flex: 1,
              marginLeft: 12,
              background: "#2d2d2d",
              borderRadius: 6,
              padding: "6px 12px",
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
              fontFamily: bodyFontFamily,
            }}
          >
            {productName.toLowerCase().replace(/\s+/g, "")}.com
          </div>
        </div>

        {/* Screen content */}
        <div
          style={{
            background: "#0f0f0f",
            borderRadius: "0 0 12px 12px",
            height: isVertical ? 480 : 400,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {customScreen ? (
            customScreen
          ) : screenshotUrl ? (
            <Img src={screenshotUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ padding: 40, width: "100%" }}>
              <div style={{ display: "flex", gap: 20, marginBottom: 24 }}>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 80,
                      borderRadius: 8,
                      background: `linear-gradient(135deg, ${brandColor}20, ${accentColor}10)`,
                      border: `1px solid ${brandColor}20`,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  height: 200,
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${brandColor}15, transparent)`,
                  border: `1px solid ${brandColor}15`,
                }}
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ position: "relative", width, height, overflow: "hidden", opacity: globalOpacity }}>
      <GradientBackground
        color1={isLight ? "#F7FAFE" : "#050505"}
        color2={isLight ? "#EAF5FC" : brandColor + "15"}
        color3={isLight ? "#EEF9F0" : "#050505"}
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
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          justifyContent: isVertical ? "center" : "space-between",
          gap: isVertical ? 36 : 0,
          padding: isVertical ? "84px 60px" : 80,
          zIndex: 10,
        }}
      >
        {/* Header & Steps */}
        <div
          style={{
            flex: isVertical ? "none" : 1,
            width: isVertical ? "100%" : "auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: isVertical ? "center" : "flex-start",
            textAlign: isVertical ? "center" : "left",
            paddingRight: isVertical ? 0 : 60,
          }}
        >
          <Sequence from={INTRO_START} layout="none">
            <AnimatedText
              text={productName}
              animation="fadeUp"
              fontSize={isVertical ? 54 : 56}
              color={textPrimary}
              fontWeight={800}
              style={{ letterSpacing: "-0.02em", fontFamily }}
            />
          </Sequence>

          <Sequence from={INTRO_START + 8} layout="none">
            <AnimatedText
              text={tagline}
              animation="fadeUp"
              fontSize={isVertical ? 30 : 24}
              color={textMuted}
              fontWeight={500}
              style={{ marginTop: 12, fontFamily: bodyFontFamily }}
            />
          </Sequence>

          {!isVertical && steps.length > 0 && (
            <Sequence from={STEPS_START} layout="none">
              <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 24 }}>
                {steps.map((step, i) => {
                  const delay = i * 20;
                  const stepFrame = frame - STEPS_START - delay;

                  const opacity = interpolate(stepFrame, [0, 20], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  const x = interpolate(stepFrame, [0, 20], [-30, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.cubic),
                  });

                  return (
                    <div
                      key={i}
                      style={{
                        opacity,
                        transform: `translateX(${x}px)`,
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: `${brandColor}20`,
                          border: `1px solid ${brandColor}30`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 24,
                        }}
                      >
                        {step.icon}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          color: textPrimary,
                          fontFamily: bodyFontFamily,
                          fontWeight: 500,
                        }}
                      >
                        {step.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Sequence>
          )}
        </div>

        {/* Device Frame */}
        <div
          style={{
            flex: isVertical ? "none" : 1.3,
            width: isVertical ? "100%" : "auto",
            display: "flex",
            justifyContent: "center",
          }}
        >
          {renderMockScreen()}
        </div>

        {/* Compact horizontal pills for vertical layout steps if provided */}
        {isVertical && steps.length > 0 && (
          <Sequence from={STEPS_START} layout="none">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
              {steps.map((step, i) => {
                const delay = i * 10;
                const stepFrame = frame - STEPS_START - delay;
                const opacity = interpolate(stepFrame, [0, 14], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <div
                    key={i}
                    style={{
                      opacity,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 20px",
                      borderRadius: 999,
                      background: isLight ? "#FFFFFF" : "rgba(255,255,255,0.08)",
                      border: `1px solid ${isLight ? "#DCE8F4" : "rgba(255,255,255,0.14)"}`,
                      fontSize: 24,
                      color: textPrimary,
                      fontFamily: bodyFontFamily,
                      fontWeight: 600,
                    }}
                  >
                    <span>{step.icon}</span>
                    <span>{step.label}</span>
                  </div>
                );
              })}
            </div>
          </Sequence>
        )}
      </div>
    </div>
  );
};
