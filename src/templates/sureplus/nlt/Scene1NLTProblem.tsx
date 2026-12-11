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
import { CartoonPatient, PatientId } from "./CartoonPatients";
import { FlyingPapers, SpeechBubble } from "../cartoon/ComicProps";

const INK = "#1E2C4A";

const CalendarProp: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = 1 + 0.06 * Math.sin(frame * 0.25);
  return (
    <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
      <rect x="20" y="34" width="220" height="205" rx="22" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
      <path d="M20 56 C20 44 30 34 42 34 H218 C230 34 240 44 240 56 V88 H20 V56 Z" fill="#EF4444" stroke={INK} strokeWidth="5" />
      <rect x="66" y="16" width="20" height="36" rx="8" fill="#64748B" stroke={INK} strokeWidth="4" />
      <rect x="174" y="16" width="20" height="36" rx="8" fill="#64748B" stroke={INK} strokeWidth="4" />
      <text x="130" y="69" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
        TODAY
      </text>
      <text x="130" y="152" textAnchor="middle" fill={INK} fontFamily="sans-serif" fontWeight="900" fontSize="42">
        10 AM
      </text>
      <g transform={`translate(130, 194) scale(${pulse})`}>
        <rect x="-78" y="-20" width="156" height="40" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3.5" />
        <text x="0" y="7" textAnchor="middle" fill="#DC2626" fontFamily="sans-serif" fontWeight="900" fontSize="20">
          MISSED! ⏰
        </text>
      </g>
    </svg>
  );
};

export const Scene1NLTProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Determine which beat is active inside Scene 1 (total 764 frames)
  const beat =
    frame < 156
      ? 1
      : frame < 292
      ? 2
      : frame < 450
      ? 3
      : frame < 616
      ? 4
      : 5;

  const beatStart =
    beat === 1 ? 0 : beat === 2 ? 156 : beat === 3 ? 292 : beat === 4 ? 450 : 616;
  const localF = frame - beatStart;

  const enterScale = spring({
    frame: Math.max(0, localF),
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  const beatBanner = {
    1: { title: "Meet Riya", tag: "Missed Appointment", accent: "#FB7185", bg: "#FFF5F7" },
    2: { title: "Meet Priya", tag: "Lost Prescription", accent: "#14B8A6", bg: "#F0FDFA" },
    3: { title: "Meet Jiya", tag: "Missing Medical Report", accent: "#6366F1", bg: "#F5F7FF" },
    4: { title: "And One More Patient", tag: "Missing Consultation Bill", accent: SURE_COLORS.blue, bg: "#F0F8FF" },
    5: { title: "One Common Frustration", tag: "Disconnected Patient Experience", accent: "#DC2626", bg: "#FEF2F2" },
  }[beat];

  return (
    <AbsoluteFill
      style={{
        background: beatBanner.bg,
        opacity: exitOpacity,
        overflow: "hidden",
      }}
    >
      {/* Cozy Animated Living Room / Home Backdrop for Beats 1–4 */}
      {beat <= 4 && (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <rect y="1280" width="1080" height="640" fill="#E8EEF6" />
          <line x1="0" y1="1280" x2="1080" y2="1280" stroke="#C5D4E6" strokeWidth="6" />
          {/* Ticking Wall Clock */}
          <g transform="translate(860, 390)">
            <circle r="68" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
            <line x1="0" y1="0" x2="0" y2="-34" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <line
              x1="0"
              y1="0"
              x2={Math.sin((frame * 6 * Math.PI) / 180) * 42}
              y2={-Math.cos((frame * 6 * Math.PI) / 180) * 42}
              stroke="#EF4444"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle r="5" fill={INK} />
          </g>
          {/* Window */}
          <rect x="90" y="310" width="260" height="320" rx="24" fill="#DFF3FE" stroke={INK} strokeWidth="5" />
          <line x1="220" y1="310" x2="220" y2="630" stroke={INK} strokeWidth="4.5" />
          <line x1="90" y1="470" x2="350" y2="470" stroke={INK} strokeWidth="4.5" />
        </svg>
      )}

      {/* Top Story Banner */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: "#FFFFFF",
            border: `4px solid ${beatBanner.accent}`,
            borderRadius: 999,
            padding: "12px 34px",
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 28,
            color: SURE_COLORS.navy,
            boxShadow: "0 8px 0 rgba(30,44,74,0.1)",
          }}
        >
          {beatBanner.tag}
        </div>
        <div
          style={{
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 62,
            color: SURE_COLORS.navy,
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          {beatBanner.title}
        </div>
      </div>

      {/* Beat 1: Riya Forgot Her Appointment */}
      {beat === 1 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${Math.max(0.88, enterScale)})`,
          }}
        >
          <div style={{ position: "absolute", left: 100, top: 750 }}>
            <CartoonPatient
              patient="riya"
              expression={localF < 55 ? "neutral" : "shocked"}
              pose="forgotCalendar"
              headTilt={localF > 55 ? Math.sin(frame * 0.25) * 4 : 0}
              scale={1.82}
            />
          </div>
          <div style={{ position: "absolute", right: 86, top: 530 }}>
            <SpeechBubble
              text="Oh no! My appointment was today?!"
              accent="#DC2626"
              tail="bottom-left"
              appearFrame={62}
              width={380}
            />
          </div>
          <div style={{ position: "absolute", right: 110, top: 930 }}>
            <CalendarProp frame={frame} />
          </div>
        </div>
      )}

      {/* Beat 2: Priya Lost Her Prescription */}
      {beat === 2 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${Math.max(0.88, enterScale)})`,
          }}
        >
          <div style={{ position: "absolute", top: 360, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
            <FlyingPapers count={5} />
          </div>
          <div style={{ position: "absolute", right: 100, top: 750 }}>
            <CartoonPatient
              patient="priya"
              expression="worried"
              pose="rummagingBag"
              headTilt={Math.sin(frame * 0.2) * 5}
              scale={1.82}
            />
          </div>
          <div style={{ position: "absolute", left: 84, top: 550 }}>
            <SpeechBubble
              text="Where did I keep my prescription?!"
              subtext="Not in my bag..."
              accent="#0F766E"
              tail="bottom-right"
              appearFrame={28}
              width={400}
            />
          </div>
        </div>
      )}

      {/* Beat 3: Jiya Cannot Find Previous Medical Report */}
      {beat === 3 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${Math.max(0.88, enterScale)})`,
          }}
        >
          <div style={{ position: "absolute", top: 360, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
            <FlyingPapers count={7} />
          </div>
          <div style={{ position: "absolute", left: 105, top: 750 }}>
            <CartoonPatient
              patient="jiya"
              expression="worried"
              pose="flippingFolder"
              headTilt={-4 + Math.sin(frame * 0.18) * 4}
              scale={1.82}
            />
          </div>
          <div style={{ position: "absolute", right: 78, top: 545 }}>
            <SpeechBubble
              text="Where's my previous report?!"
              subtext="Searched every folder!"
              accent="#4F46E5"
              tail="bottom-left"
              appearFrame={32}
              width={400}
            />
          </div>
        </div>
      )}

      {/* Beat 4: 4th Patient Looking for Consultation Bill */}
      {beat === 4 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${Math.max(0.88, enterScale)})`,
          }}
        >
          <div style={{ position: "absolute", right: 110, top: 750 }}>
            <CartoonPatient
              patient="arjun"
              expression="worried"
              pose="emptyPockets"
              headTilt={Math.sin(frame * 0.18) * 5}
              scale={1.82}
            />
          </div>
          <div style={{ position: "absolute", left: 82, top: 555 }}>
            <SpeechBubble
              text="Where is my consultation bill?!"
              subtext="Not in my pockets..."
              accent={SURE_COLORS.navy}
              tail="bottom-right"
              appearFrame={28}
              width={410}
            />
          </div>
        </div>
      )}

      {/* Beat 5: All 4 Patients — One Common Frustration */}
      {beat === 5 && (
        <div
          style={{
            position: "absolute",
            top: 340,
            left: 48,
            right: 48,
            bottom: 185,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 22,
          }}
        >
          {(
            [
              { id: "riya" as PatientId, label: "Riya", issue: "Missed Visit ⏰", pose: "forgotCalendar" as const, exp: "shocked" as const, bg: "#FFF1F2" },
              { id: "priya" as PatientId, label: "Priya", issue: "Lost Rx 📄", pose: "rummagingBag" as const, exp: "worried" as const, bg: "#F0FDFA" },
              { id: "jiya" as PatientId, label: "Jiya", issue: "No Report 📁", pose: "flippingFolder" as const, exp: "worried" as const, bg: "#EEF2FF" },
              { id: "arjun" as PatientId, label: "Patient", issue: "Missing Bill 🧾", pose: "emptyPockets" as const, exp: "worried" as const, bg: "#EFF6FF" },
            ]
          ).map((item, idx) => {
            const cardS = spring({
              frame: Math.max(0, localF - idx * 6),
              fps,
              config: { damping: 13, stiffness: 165 },
            });
            return (
              <div
                key={item.id}
                style={{
                  background: item.bg,
                  border: "4px solid #1E2C4A",
                  borderRadius: 30,
                  boxShadow: "0 10px 0 rgba(30,44,74,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  padding: "16px 14px 18px",
                  overflow: "hidden",
                  position: "relative",
                  transform: `scale(${Math.max(0, cardS)})`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    background: "#FEE2E2",
                    border: "2.5px solid #DC2626",
                    color: "#B91C1C",
                    fontFamily: SURE_FONTS.heading,
                    fontWeight: 800,
                    fontSize: 22,
                    padding: "6px 16px",
                    borderRadius: 999,
                  }}
                >
                  {item.issue}
                </div>
                <div style={{ marginTop: 48, marginBottom: -12 }}>
                  <CartoonPatient
                    patient={item.id}
                    expression={item.exp}
                    pose={item.pose}
                    scale={0.86}
                  />
                </div>
                <div
                  style={{
                    background: SURE_COLORS.navy,
                    color: "#FFFFFF",
                    fontFamily: SURE_FONTS.heading,
                    fontWeight: 800,
                    fontSize: 22,
                    padding: "5px 18px",
                    borderRadius: 999,
                  }}
                >
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
