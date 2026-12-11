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
import { GenericPadProp, SpeechBubble } from "./cartoon/ComicProps";
import { BoneIcon, ChildCareIcon, HeartIcon } from "./MedicalIcons";

/**
 * Scene 4 (14–19s) — Introduce Sure+
 * Blue & green animated transition clears chaos, reveals original Sure+ logo,
 * and transforms the generic pad into speciality-specific digital clinical pads.
 */
export const Scene4Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Blue-and-green radial wave wipe at start
  const wipeScale = interpolate(frame, [0, 22], [0.05, 2.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const logoSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  // Generic pad shrinks/shakes (frames 24..54) -> morphs into 3 digital pads (frames 54..150)
  const genericScale = interpolate(frame, [20, 40, 56], [0.85, 1.05, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const genericShake = frame < 55 ? Math.sin(frame * 0.9) * 6 : 0;

  const morphBurst = interpolate(frame, [50, 62, 76], [0, 1.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const digitalCards = [
    {
      title: "Cardiology",
      sub: "ECG & Vitals",
      accent: SURE_COLORS.cyan,
      tint: "#E6F8FE",
      icon: <HeartIcon size={50} color={SURE_COLORS.cyan} />,
      x: -290,
      y: 25,
      rot: -6,
    },
    {
      title: "Paediatrics",
      sub: "Growth & Care",
      accent: SURE_COLORS.greenFresh,
      tint: "#ECF9E8",
      icon: <ChildCareIcon size={50} color={SURE_COLORS.greenFresh} />,
      x: 0,
      y: -35,
      rot: 0,
    },
    {
      title: "Orthopaedics",
      sub: "ROM & Ortho",
      accent: SURE_COLORS.blue,
      tint: "#EAF4FC",
      icon: <BoneIcon size={50} color={SURE_COLORS.navy} />,
      x: 290,
      y: 25,
      rot: 6,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #E8F7FE 0%, #F4FBFF 48%, #EAF9EE 100%)",
        opacity: exitOpacity,
        overflow: "hidden",
      }}
    >
      {/* Sweeping Blue & Green Radial Wipe Ring */}
      {frame < 26 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 900,
            height: 900,
            marginLeft: -450,
            marginTop: -450,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${SURE_COLORS.cyan}44 0%, ${SURE_COLORS.greenFresh}55 60%, transparent 75%)`,
            transform: `scale(${wipeScale})`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Animated Floating Blue/Green Vector Sparkles */}
      {[
        { x: 120, y: 260, c: SURE_COLORS.cyan, s: 24 },
        { x: 920, y: 310, c: SURE_COLORS.greenFresh, s: 28 },
        { x: 160, y: 1120, c: SURE_COLORS.green, s: 22 },
        { x: 900, y: 1080, c: SURE_COLORS.blue, s: 26 },
      ].map((sp, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: sp.x,
            top: sp.y + Math.sin((frame + i * 15) * 0.08) * 14,
            width: sp.s,
            height: sp.s,
            borderRadius: 6,
            background: sp.c,
            opacity: 0.25,
            transform: `rotate(${frame * 2 + i * 30}deg)`,
          }}
        />
      ))}

      {/* Original Sure+ Logo Header */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: SURE_COLORS.navy,
            color: "#FFFFFF",
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: "0.08em",
            padding: "10px 28px",
            borderRadius: 999,
            marginBottom: 24,
            opacity: interpolate(frame, [10, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          MEET THE SOLUTION
        </div>

        <div
          style={{
            transform: `scale(${Math.max(0, logoSpring)})`,
            background: "#FFFFFF",
            border: "4px solid #1E2C4A",
            borderRadius: 34,
            padding: "24px 48px",
            boxShadow:
              "0 14px 0 rgba(30,44,74,0.12), 0 0 50px rgba(19,177,229,0.28)",
          }}
        >
          <Img
            src={staticFile("sureplus/sure-plus-logo-white.png")}
            style={{ height: 108, width: "auto", display: "block" }}
          />
        </div>
      </div>

      {/* Pad Transformation Stage */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 0,
          right: 0,
          height: 560,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Generic Pad before morph */}
        {genericScale > 0.02 && (
          <div
            style={{
              position: "absolute",
              transform: `scale(${genericScale}) rotate(${genericShake}deg)`,
            }}
          >
            <GenericPadProp width={240} scribbleProgress={0.8} showStamp={true} />
          </div>
        )}

        {/* Sparkle Morph Ring */}
        {morphBurst > 0.01 && (
          <div
            style={{
              position: "absolute",
              width: 360,
              height: 360,
              borderRadius: "50%",
              border: `10px solid ${SURE_COLORS.greenFresh}`,
              boxShadow: `0 0 60px ${SURE_COLORS.cyan}`,
              transform: `scale(${morphBurst})`,
              opacity: Math.min(1, morphBurst),
            }}
          />
        )}

        {/* Three Transformed Speciality Digital Pads */}
        {digitalCards.map((card, idx) => {
          const cardSpring = spring({
            frame: Math.max(0, frame - (56 + idx * 7)),
            fps,
            config: { damping: 12, stiffness: 165 },
          });
          const cardOp = interpolate(frame, [56 + idx * 6, 68 + idx * 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={card.title}
              style={{
                position: "absolute",
                width: 280,
                background: "#FFFFFF",
                border: `4px solid ${card.accent}`,
                borderRadius: 28,
                padding: "22px 18px",
                boxShadow: `0 12px 0 rgba(30,44,74,0.12), 0 18px 36px ${card.accent}25`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                opacity: cardOp,
                transform: `translate(${card.x}px, ${card.y}px) rotate(${card.rot}deg) scale(${Math.max(0, cardSpring)})`,
                zIndex: idx === 1 ? 5 : 3,
              }}
            >
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 22,
                  background: card.tint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                }}
              >
                {card.icon}
              </div>
              <div
                style={{
                  fontFamily: SURE_FONTS.heading,
                  fontWeight: 800,
                  fontSize: 28,
                  color: SURE_COLORS.navy,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: SURE_FONTS.body,
                  fontWeight: 700,
                  fontSize: 20,
                  color: card.accent,
                  marginTop: 6,
                }}
              >
                {card.sub} ✓
              </div>
            </div>
          );
        })}
      </div>

      {/* Cartoon Doctor Peeking Amazed Reaction at Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          left: 85,
          right: 85,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          opacity: interpolate(frame, [58, 74], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CartoonDoctor
          doctor="cardio"
          expression="amazed"
          pose="thumbsUp"
          armWave={Math.sin(frame * 0.16) * 0.5}
          scale={0.95}
        />
        <SpeechBubble
          text="Exactly what we needed!"
          subtext="Digital & customised"
          accent={SURE_COLORS.green}
          tail="bottom-left"
          appearFrame={68}
          width={360}
        />
      </div>
    </AbsoluteFill>
  );
};
