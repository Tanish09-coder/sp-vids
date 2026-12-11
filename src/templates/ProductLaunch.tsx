import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
  Img,
  staticFile,
} from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { ParticleField } from "../components/ParticleField";
import { typography } from "../lib/brand";
import { AnimatedText } from "../components/AnimatedText";

export interface ProductLaunchProps {
  productName: string;
  tagline: string;
  features: string[];
  ctaText: string;
  brandColor: string;
  accentColor: string;
  logoUrl: string;
  websiteUrl: string;
  fontFamily?: string;
  bodyFontFamily?: string;
  theme?: "dark" | "light";
  logoGlowColor?: string;
  logoOnLightPill?: boolean;
  backgroundColor?: string;
  backgroundAccentColor?: string;
  subHeadline?: string;
  fadeOutOnExit?: boolean;
}

export const ProductLaunch: React.FC<ProductLaunchProps> = ({
  productName,
  tagline,
  features,
  ctaText,
  brandColor,
  accentColor,
  logoUrl,
  websiteUrl,
  fontFamily = typography.heading.family,
  bodyFontFamily = typography.body.family,
  theme = "dark",
  logoGlowColor,
  logoOnLightPill = false,
  backgroundColor,
  backgroundAccentColor,
  subHeadline,
  fadeOutOnExit = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const isLight = theme === "light";

  // Scene timing scaled smoothly to durationInFrames
  const INTRO_START = 0;
  const TAGLINE_START = Math.min(24, Math.floor(durationInFrames * 0.14));
  const FEATURES_START = Math.min(54, Math.floor(durationInFrames * 0.35));
  const CTA_START = Math.min(62, Math.floor(durationInFrames * 0.5));
  const FADE_OUT = durationInFrames - 18;

  const globalOpacity = fadeOutOnExit
    ? interpolate(frame, [FADE_OUT, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const resolvedLogoSrc = logoUrl
    ? logoUrl.startsWith("http") || logoUrl.startsWith("data:")
      ? logoUrl
      : staticFile(logoUrl)
    : "";

  const textColor = isLight ? "#182644" : "#ffffff";
  const mutedTextColor = isLight ? "rgba(24,38,68,0.72)" : "rgba(255,255,255,0.82)";
  const bg1 = backgroundColor || (isLight ? "#F7FAFE" : brandColor);
  const bg2 = backgroundAccentColor || (isLight ? "#EAF5FC" : accentColor);
  const bg3 = isLight ? "#EEF9F0" : "#0A1428";

  const logoScale = spring({
    frame: Math.max(0, frame - INTRO_START),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.7 },
  });
  const logoOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowPulse = 0.78 + 0.22 * Math.sin(frame * 0.08);

  return (
    <div style={{ position: "relative", width, height, overflow: "hidden", opacity: globalOpacity }}>
      <GradientBackground
        color1={bg1}
        color2={bg2}
        color3={bg3}
        pattern="mesh"
      />

      {/* Particle field overlay */}
      <ParticleField
        count={isVertical ? 44 : 60}
        color={accentColor}
        color2={brandColor}
        sizeRange={[1.5, 3.5]}
        speed={0.004}
        opacityRange={isLight ? [0.06, 0.16] : [0.1, 0.35]}
        fadeInFrames={20}
        style="glow"
        connections={false}
      />

      {/* Content container */}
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
          padding: isVertical ? "96px 68px" : "80px",
          zIndex: 10,
        }}
      >
        {/* Optional Brand Logo Lockup */}
        {resolvedLogoSrc ? (
          <div
            style={{
              opacity: logoOpacity,
              transform: `scale(${Math.max(0, logoScale)})`,
              marginBottom: isVertical ? 48 : 32,
              padding: logoOnLightPill ? (isVertical ? "28px 46px" : "20px 36px") : 0,
              borderRadius: logoOnLightPill ? 32 : 0,
              background: logoOnLightPill ? "#FFFFFF" : "transparent",
              boxShadow: logoGlowColor
                ? `0 0 ${Math.round(70 * glowPulse)}px ${logoGlowColor}, 0 24px 60px rgba(0,0,0,0.35)`
                : logoOnLightPill
                ? "0 20px 50px rgba(0,0,0,0.28)"
                : "none",
              border: logoOnLightPill ? "2px solid rgba(111,193,74,0.45)" : "none",
            }}
          >
            <Img
              src={resolvedLogoSrc}
              style={{
                height: isVertical ? 128 : 96,
                width: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />
          </div>
        ) : (
          <Sequence from={INTRO_START} layout="none">
            <AnimatedText
              text={productName}
              animation="scaleIn"
              fontSize={isVertical ? 84 : Math.min(96, width * 0.05)}
              color={textColor}
              fontWeight={800}
              style={{ letterSpacing: "-0.02em", textAlign: "center", fontFamily }}
            />
          </Sequence>
        )}

        {/* Tagline / Main Headline */}
        {tagline && (
          <Sequence from={TAGLINE_START} layout="none">
            <AnimatedText
              text={tagline}
              animation="fadeUp"
              fontSize={isVertical ? 54 : Math.min(42, width * 0.022)}
              color={textColor}
              fontWeight={700}
              style={{
                marginTop: 12,
                textAlign: "center",
                fontFamily,
                whiteSpace: "pre-line",
                lineHeight: 1.24,
              }}
            />
          </Sequence>
        )}

        {subHeadline && (
          <Sequence from={TAGLINE_START + 10} layout="none">
            <AnimatedText
              text={subHeadline}
              animation="fadeUp"
              fontSize={isVertical ? 32 : 24}
              color={mutedTextColor}
              fontWeight={500}
              style={{ marginTop: 18, textAlign: "center", fontFamily: bodyFontFamily }}
            />
          </Sequence>
        )}

        {/* Divider line */}
        <Sequence from={TAGLINE_START + 12} layout="none">
          <div
            style={{
              marginTop: isVertical ? 36 : 40,
              height: 3,
              borderRadius: 2,
              background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
              width: interpolate(
                frame - (TAGLINE_START + 12),
                [0, 24],
                [0, isVertical ? 320 : Math.min(400, width * 0.3)],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
              ),
            }}
          />
        </Sequence>

        {/* Features */}
        {features.length > 0 && (
          <Sequence from={FEATURES_START} layout="none">
            <div
              style={{
                display: "flex",
                gap: isVertical ? 18 : Math.min(40, width * 0.03),
                marginTop: isVertical ? 44 : 60,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {features.map((feature, i) => {
                const delay = i * 8;
                const featureFrame = frame - FEATURES_START - delay;

                const opacity = interpolate(featureFrame, [0, 16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const scale = spring({
                  frame: Math.max(0, featureFrame),
                  fps,
                  config: { damping: 14, stiffness: 180 },
                });

                return (
                  <div
                    key={i}
                    style={{
                      opacity,
                      transform: `scale(${Math.max(0, scale)})`,
                      background: isLight ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      borderRadius: 18,
                      padding: isVertical ? "18px 28px" : "20px 32px",
                      border: isLight
                        ? "1px solid rgba(33,48,82,0.12)"
                        : "1px solid rgba(255,255,255,0.16)",
                      color: textColor,
                      fontSize: isVertical ? 26 : Math.min(22, width * 0.012),
                      fontFamily: bodyFontFamily,
                      fontWeight: 600,
                    }}
                  >
                    {feature}
                  </div>
                );
              })}
            </div>
          </Sequence>
        )}

        {/* CTA */}
        {ctaText && (
          <Sequence from={CTA_START} layout="none">
            <div style={{ marginTop: isVertical ? 52 : 60 }}>
              <AnimatedText
                text={ctaText}
                animation="scaleIn"
                fontSize={isVertical ? 38 : Math.min(36, width * 0.019)}
                color="#ffffff"
                fontWeight={700}
                style={{
                  background: `linear-gradient(135deg, ${accentColor}, #13B1E5)`,
                  padding: isVertical ? "22px 56px" : "16px 48px",
                  borderRadius: 999,
                  display: "inline-block",
                  fontFamily,
                  boxShadow: `0 14px 36px ${accentColor}55`,
                }}
              />
            </div>
          </Sequence>
        )}

        {/* Website URL */}
        {websiteUrl && (
          <Sequence from={CTA_START + 14} layout="none">
            <AnimatedText
              text={websiteUrl}
              animation="fadeUp"
              fontSize={isVertical ? 24 : Math.min(20, width * 0.011)}
              color={isLight ? "rgba(24,38,68,0.55)" : "rgba(255,255,255,0.62)"}
              fontWeight={500}
              style={{ marginTop: 22, fontFamily: bodyFontFamily }}
            />
          </Sequence>
        )}
      </div>
    </div>
  );
};
