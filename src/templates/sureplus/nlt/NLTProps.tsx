import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SURE_COLORS, SURE_FONTS } from "../theme";
import nltTimings from "../../../../public/audio/nlt/nlt_timings.json";

const INK = "#1E2C4A";

export type PhoneCardType = "reminders" | "prescription" | "report" | "bill";

export const PhoneMockup: React.FC<{
  type: PhoneCardType;
  appearFrame?: number;
}> = ({ type, appearFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - appearFrame),
    fps,
    config: { damping: 12, stiffness: 170 },
  });
  const op = interpolate(frame, [appearFrame, appearFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const content = {
    reminders: {
      app: "Sure+ Reminders",
      accent: SURE_COLORS.cyan,
      tint: "#E6F8FE",
      badge: "Call & WhatsApp",
      title: "Appointment Today",
      lines: [
        "Auto Call Reminder • 4:00 PM",
        "WhatsApp Alert Sent • Confirmed ✓",
        "Clinic Visit • Never Missed ✓",
      ],
    },
    prescription: {
      app: "Sure+ Digital Rx",
      accent: SURE_COLORS.greenFresh,
      tint: "#ECF9E8",
      badge: "On Your Phone",
      title: "Priya's Prescription",
      lines: [
        "Rx: Tab. Vitamin D3 — 1x Weekly",
        "Rx: Tab. Calcium 500mg — 1-0-0",
        "Follow-up in 14 Days • Saved ✓",
      ],
    },
    report: {
      app: "Sure+ Health Records",
      accent: SURE_COLORS.blue,
      tint: "#EAF4FC",
      badge: "Instant Access",
      title: "Previous Medical Reports",
      lines: [
        "Complete Blood Count (PDF) ✓",
        "Thyroid & Lipid Profile • Ready",
        "Anytime, Anywhere Access ✓",
      ],
    },
    bill: {
      app: "WhatsApp • Clinic",
      accent: "#22C55E",
      tint: "#EAFBF0",
      badge: "WhatsApp Bill",
      title: "Consultation Receipt",
      lines: [
        "Invoice #SP-408 • Paid ✓",
        "Consultation Fee: ₹600",
        "Delivered Right on WhatsApp ✓",
      ],
    },
  }[type];

  return (
    <div
      style={{
        opacity: op,
        transform: `scale(${Math.max(0.75, scale)})`,
        width: 640,
        background: SURE_COLORS.navyDeep,
        borderRadius: 42,
        padding: 14,
        border: `4px solid ${INK}`,
        boxShadow: `0 22px 48px rgba(14,26,51,0.22), 0 0 0 3px ${content.accent}44`,
      }}
    >
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 30,
          padding: "22px 22px",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 14,
            borderBottom: "1.5px solid #E5EEF6",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              fontFamily: SURE_FONTS.heading,
              fontWeight: 800,
              fontSize: 23,
              color: SURE_COLORS.navy,
            }}
          >
            {content.app}
          </span>
          <span
            style={{
              background: content.tint,
              color: SURE_COLORS.navy,
              border: `1.5px solid ${content.accent}`,
              fontFamily: SURE_FONTS.body,
              fontWeight: 700,
              fontSize: 18,
              padding: "5px 14px",
              borderRadius: 999,
            }}
          >
            {content.badge}
          </span>
        </div>

        <div
          style={{
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 30,
            color: SURE_COLORS.navy,
            marginBottom: 14,
          }}
        >
          {content.title}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {content.lines.map((line) => (
            <div
              key={line}
              style={{
                background: content.tint,
                borderLeft: `5px solid ${content.accent}`,
                borderRadius: 12,
                padding: "12px 14px",
                fontFamily: SURE_FONTS.body,
                fontWeight: 600,
                fontSize: 22,
                color: SURE_COLORS.navy,
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const NLTSubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const timeSec = frame / 30;

  let activeCue: { text: string; start: number; end: number } | null = null;
  for (const ln of nltTimings.lines) {
    for (const cue of ln.subtitles) {
      if (timeSec >= cue.start && timeSec <= cue.end) {
        activeCue = cue;
        break;
      }
    }
    if (activeCue) break;
  }

  if (!activeCue) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 62,
        left: 48,
        right: 48,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      <div
        style={{
          background: "rgba(14, 26, 51, 0.92)",
          border: "2px solid rgba(111, 193, 74, 0.55)",
          boxShadow: "0 14px 34px rgba(0, 0, 0, 0.34)",
          borderRadius: 999,
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          maxWidth: 980,
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: SURE_COLORS.greenFresh,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: SURE_FONTS.heading,
            fontWeight: 700,
            fontSize: 28,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.25,
          }}
        >
          {activeCue.text}
        </span>
      </div>
    </div>
  );
};
