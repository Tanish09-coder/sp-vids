import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURE_COLORS, SURE_FONTS } from "./theme";
import { CartoonDoctor, DoctorId } from "./cartoon/CartoonDoctor";
import { IllustrativePadCard } from "./cartoon/IllustrativePads";

/**
 * Scene 5 (19–25s) — Show the Solution
 * Cardiologist, Paediatrician, and Orthopaedic doctor each using their own
 * visually distinct customised illustrative digital clinical pad.
 */
export const Scene5Benefit: React.FC = () => {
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

  // Focus spotlight cycles through Cardiologist -> Paediatrician -> Orthopaedic (60 frames each)
  const activeIdx = frame < 60 ? 0 : frame < 120 ? 1 : 2;

  const rows: Array<{
    doctor: DoctorId;
    name: string;
    role: string;
    accent: string;
  }> = [
    {
      doctor: "cardio",
      name: "Dr. Aarav",
      role: "Cardiologist",
      accent: SURE_COLORS.cyan,
    },
    {
      doctor: "paeds",
      name: "Dr. Priya",
      role: "Paediatrician",
      accent: SURE_COLORS.greenFresh,
    },
    {
      doctor: "ortho",
      name: "Dr. Vikram",
      role: "Orthopaedic",
      accent: SURE_COLORS.blue,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #ECF8FE 0%, #FFFFFF 50%, #ECF9EE 100%)",
        opacity: Math.min(enterOpacity, exitOpacity),
        overflow: "hidden",
        padding: "82px 44px 175px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {/* Top Header with Sure+ Mini Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#FFFFFF",
          border: "3.5px solid #1E2C4A",
          borderRadius: 999,
          padding: "12px 28px",
          boxShadow: "0 8px 0 rgba(30,44,74,0.1)",
        }}
      >
        <Img
          src={staticFile("sureplus/sure-plus-logo-white.png")}
          style={{ height: 42, width: "auto" }}
        />
        <span
          style={{
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 25,
            color: SURE_COLORS.navy,
          }}
        >
          Customised Digital Pads
        </span>
      </div>

      {/* Three Doctors Using Their Visually Distinct Customised Pads */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        {rows.map((r, idx) => {
          const isActive = idx === activeIdx;
          const rowSpring = spring({
            frame: Math.max(0, frame - idx * 8),
            fps,
            config: { damping: 14, stiffness: 155 },
          });
          const focusScale = isActive ? 1.02 : 0.985;

          return (
            <div
              key={r.doctor}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 18,
                background: isActive ? "#FFFFFF" : "rgba(255,255,255,0.78)",
                border: isActive
                  ? `4px solid ${r.accent}`
                  : "3px solid rgba(30,44,74,0.16)",
                borderRadius: 34,
                padding: "14px 20px",
                boxShadow: isActive
                  ? `0 18px 42px ${r.accent}28`
                  : "0 8px 20px rgba(30,44,74,0.06)",
                transform: `scale(${Math.max(0.88, rowSpring) * focusScale})`,
              }}
            >
              {/* Happy Cartoon Doctor Holding Tablet */}
              <div
                style={{
                  width: 265,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                <CartoonDoctor
                  doctor={r.doctor}
                  expression="happy"
                  pose="holdingTablet"
                  headTilt={isActive ? Math.sin(frame * 0.14) * 3.5 : 0}
                  lookDir={1}
                  scale={0.82}
                />
                <div
                  style={{
                    marginTop: -10,
                    background: r.accent,
                    color: "#FFFFFF",
                    fontFamily: SURE_FONTS.heading,
                    fontWeight: 800,
                    fontSize: 20,
                    padding: "6px 16px",
                    borderRadius: 999,
                  }}
                >
                  {r.name} • {r.role}
                </div>
              </div>

              {/* Visually Distinct Illustrative Clinical Pad Interface */}
              <div style={{ flex: 1 }}>
                <IllustrativePadCard
                  speciality={r.doctor}
                  active={isActive}
                  ecGOffset={frame % 60}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
