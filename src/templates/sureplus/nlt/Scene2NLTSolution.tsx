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
import { CartoonPatient, PatientId } from "./CartoonPatients";
import { PhoneCardType, PhoneMockup } from "./NLTProps";

/**
 * Scene 2 — The Solution (25.47s -> 55.36s | local frames 0..897)
 * Introduces Sure+ -> Connected clinic network -> Riya, Priya, Jiya, and 4th patient
 * each smiling with their reminders, prescription, reports, and WhatsApp bill.
 */
export const Scene2NLTSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Beat windows synced to nlt_timings.json (scene 2 starts at frame 764)
  // Beat 1 (0..205): Introducing Sure+ Smart Clinic Management
  // Beat 2 (205..352): Patients stay connected even after they leave
  // Beat 3 (352..516): Riya - Call & WhatsApp reminders
  // Beat 4 (516..630): Priya - Prescription on phone
  // Beat 5 (630..750): Jiya - Previous medical reports
  // Beat 6 (750..897): 4th Patient - Consultation bill on WhatsApp
  const beat =
    frame < 205
      ? 1
      : frame < 352
      ? 2
      : frame < 516
      ? 3
      : frame < 630
      ? 4
      : frame < 750
      ? 5
      : 6;

  const beatStart =
    beat === 1 ? 0 : beat === 2 ? 205 : beat === 3 ? 352 : beat === 4 ? 516 : beat === 5 ? 630 : 750;
  const localF = frame - beatStart;

  const logoSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 13, stiffness: 160 },
  });

  const patientBeats: Record<
    3 | 4 | 5 | 6,
    {
      id: PatientId;
      name: string;
      headline: string;
      accent: string;
      card: PhoneCardType;
      pose: "holdingPhone" | "thumbsUp";
    }
  > = {
    3: {
      id: "riya",
      name: "Riya",
      headline: "Never Misses an Appointment",
      accent: SURE_COLORS.cyan,
      card: "reminders",
      pose: "holdingPhone",
    },
    4: {
      id: "priya",
      name: "Priya",
      headline: "Prescription Right on Her Phone",
      accent: SURE_COLORS.greenFresh,
      card: "prescription",
      pose: "holdingPhone",
    },
    5: {
      id: "jiya",
      name: "Jiya",
      headline: "Previous Reports Anytime",
      accent: SURE_COLORS.blue,
      card: "report",
      pose: "holdingPhone",
    },
    6: {
      id: "arjun",
      name: "Consultation Bill",
      headline: "Delivered Right on WhatsApp!",
      accent: "#22C55E",
      card: "bill",
      pose: "thumbsUp",
    },
  };

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #E8F7FE 0%, #FFFFFF 48%, #ECF9EE 100%)",
        opacity: exitOpacity,
        overflow: "hidden",
      }}
    >
      {/* Beat 1: Introducing Sure+ */}
      {beat === 1 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px 64px 180px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              background: SURE_COLORS.navy,
              color: "#FFFFFF",
              fontFamily: SURE_FONTS.heading,
              fontWeight: 800,
              fontSize: 28,
              padding: "12px 34px",
              borderRadius: 999,
              marginBottom: 42,
              opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            THERE&apos;S A SMARTER WAY
          </div>

          <div
            style={{
              transform: `scale(${Math.max(0, logoSpring)})`,
              background: "#FFFFFF",
              border: "4px solid #1E2C4A",
              borderRadius: 38,
              padding: "30px 56px",
              boxShadow:
                "0 16px 0 rgba(30,44,74,0.12), 0 0 60px rgba(19,177,229,0.28)",
              marginBottom: 46,
            }}
          >
            <Img
              src={staticFile("sureplus/sure-plus-logo-white.png")}
              style={{ height: 120, width: "auto", display: "block" }}
            />
          </div>

          <div
            style={{
              fontFamily: SURE_FONTS.heading,
              fontWeight: 800,
              fontSize: 54,
              lineHeight: 1.2,
              color: SURE_COLORS.navy,
              opacity: interpolate(frame, [75, 105], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Your Smart Clinic
            <br />
            <span style={{ color: SURE_COLORS.blue }}>Management Solution</span>
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 2: Clinic Connected to Patients After They Leave */}
      {beat === 2 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "110px 48px 180px",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              border: `4px solid ${SURE_COLORS.cyan}`,
              borderRadius: 999,
              padding: "12px 32px",
              fontFamily: SURE_FONTS.heading,
              fontWeight: 800,
              fontSize: 28,
              color: SURE_COLORS.navy,
              marginBottom: 34,
            }}
          >
            Connected Even After They Leave
          </div>

          {/* Central Sure+ Clinic Hub + Signal Lines to 4 Patient Avatars */}
          <div
            style={{
              position: "relative",
              width: "100%",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Clinic Tablet Hub */}
            <div
              style={{
                background: "#FFFFFF",
                border: "4px solid #1E2C4A",
                borderRadius: 30,
                padding: "20px 36px",
                boxShadow: "0 12px 0 rgba(30,44,74,0.12)",
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <Img
                src={staticFile("sureplus/sure-plus-logo-white.png")}
                style={{ height: 52, width: "auto" }}
              />
              <span
                style={{
                  fontFamily: SURE_FONTS.heading,
                  fontWeight: 800,
                  fontSize: 28,
                  color: SURE_COLORS.navy,
                }}
              >
                Clinic Hub
              </span>
            </div>

            {/* Pulsing Signal Waves */}
            <svg width="860" height="200" viewBox="0 0 860 200">
              {[110, 320, 540, 750].map((tx, idx) => {
                const dashOff = -((frame * 6 + idx * 20) % 40);
                return (
                  <path
                    key={tx}
                    d={`M430 10 Q${(430 + tx) / 2} 100 ${tx} 190`}
                    fill="none"
                    stroke={idx % 2 === 0 ? SURE_COLORS.cyan : SURE_COLORS.greenFresh}
                    strokeWidth="6"
                    strokeDasharray="14 10"
                    strokeDashoffset={dashOff}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>

            {/* 4 Connected Patients */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 20,
                width: "100%",
              }}
            >
              {(["riya", "priya", "jiya", "arjun"] as PatientId[]).map((pid, idx) => {
                const s = spring({
                  frame: Math.max(0, localF - 14 - idx * 8),
                  fps,
                  config: { damping: 13, stiffness: 150 },
                });
                return (
                  <div
                    key={pid}
                    style={{
                      background: "#FFFFFF",
                      border: "3.5px solid #1E2C4A",
                      borderRadius: 28,
                      padding: "12px 10px 8px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      transform: `scale(${Math.max(0, s)})`,
                    }}
                  >
                    <CartoonPatient
                      patient={pid}
                      expression="happy"
                      pose="holdingPhone"
                      scale={0.74}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Beats 3–6: Individual Happy Patient + Phone Solution Vignettes */}
      {beat >= 3 && (
        <AbsoluteFill
          style={{
            padding: "92px 48px 175px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
          }}
        >
          {(() => {
            const info = patientBeats[beat as 3 | 4 | 5 | 6];
            const cardS = spring({
              frame: Math.max(0, localF),
              fps,
              config: { damping: 14, stiffness: 155 },
            });
            return (
              <>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      background: "#FFFFFF",
                      border: `3.5px solid ${info.accent}`,
                      borderRadius: 999,
                      padding: "10px 28px",
                      marginBottom: 16,
                    }}
                  >
                    <Img
                      src={staticFile("sureplus/sure-plus-logo-white.png")}
                      style={{ height: 34, width: "auto" }}
                    />
                    <span
                      style={{
                        fontFamily: SURE_FONTS.heading,
                        fontWeight: 800,
                        fontSize: 24,
                        color: SURE_COLORS.navy,
                      }}
                    >
                      {info.name}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: SURE_FONTS.heading,
                      fontWeight: 800,
                      fontSize: 52,
                      color: SURE_COLORS.navy,
                      lineHeight: 1.15,
                    }}
                  >
                    {info.headline}
                  </div>
                </div>

                <div
                  style={{
                    transform: `scale(${Math.max(0.88, cardS)})`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <CartoonPatient
                    patient={info.id}
                    expression="happy"
                    pose={info.pose}
                    headTilt={Math.sin(frame * 0.12) * 3}
                    scale={1.36}
                  />
                  <PhoneMockup type={info.card} appearFrame={beatStart + 10} />
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
