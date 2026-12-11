import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SURE_COLORS, SURE_FONTS } from "../theme";
import voTimings from "../../../../public/audio/vo_timings.json";

const INK = "#1E2C4A";

export interface SpeechBubbleProps {
  text: string;
  subtext?: string;
  accent?: string;
  tail?: "bottom-left" | "bottom-right" | "bottom-center";
  appearFrame?: number;
  width?: number;
  variant?: "speech" | "thought";
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  text,
  subtext,
  accent = SURE_COLORS.navy,
  tail = "bottom-center",
  appearFrame = 0,
  width = 270,
  variant = "speech",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = Math.max(0, frame - appearFrame);

  const scale = spring({
    frame: rel,
    fps,
    config: { damping: 10, stiffness: 210, mass: 0.7 },
  });
  const opacity = interpolate(frame, [appearFrame, appearFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tailLeft =
    tail === "bottom-left" ? "26%" : tail === "bottom-right" ? "72%" : "50%";

  return (
    <div
      style={{
        position: "relative",
        width,
        opacity,
        transform: `scale(${Math.max(0, scale)})`,
        transformOrigin: `${tailLeft} bottom`,
      }}
    >
      <div
        style={{
          background: "#FFFFFF",
          border: `4px solid ${INK}`,
          borderRadius: 28,
          padding: "16px 20px",
          boxShadow: "0 10px 0 rgba(30,44,74,0.12)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: SURE_FONTS.heading,
            fontWeight: 800,
            fontSize: 28,
            color: accent,
            lineHeight: 1.15,
          }}
        >
          {text}
        </div>
        {subtext && (
          <div
            style={{
              fontFamily: SURE_FONTS.body,
              fontWeight: 600,
              fontSize: 20,
              color: SURE_COLORS.textMuted,
              marginTop: 4,
            }}
          >
            {subtext}
          </div>
        )}
      </div>

      {variant === "speech" ? (
        <svg
          width="36"
          height="24"
          viewBox="0 0 36 24"
          style={{
            position: "absolute",
            bottom: -20,
            left: tailLeft,
            transform: "translateX(-50%)",
          }}
        >
          <polygon points="4,0 32,0 18,21" fill="#FFFFFF" />
          <polyline
            points="4,0 18,21 32,0"
            fill="none"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <div
          style={{
            position: "absolute",
            bottom: -28,
            left: tailLeft,
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#FFFFFF",
              border: `3.2px solid ${INK}`,
            }}
          />
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: "#FFFFFF",
              border: `2.8px solid ${INK}`,
            }}
          />
        </div>
      )}
    </div>
  );
};

export const GenericPadProp: React.FC<{
  width?: number;
  scribbleProgress?: number;
  showStamp?: boolean;
}> = ({ width = 230, scribbleProgress = 0, showStamp = true }) => {
  const height = Math.round(width * 1.24);
  return (
    <svg width={width} height={height} viewBox="0 0 230 285" fill="none">
      {/* Clipboard base */}
      <rect x="6" y="20" width="218" height="258" rx="18" fill="#CBD5E1" stroke={INK} strokeWidth="5" />
      <rect x="18" y="34" width="194" height="232" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
      {/* Top Metal Clip */}
      <rect x="74" y="6" width="82" height="28" rx="8" fill="#64748B" stroke={INK} strokeWidth="4.5" />
      <circle cx="115" cy="18" r="5" fill="#E2E8F0" />

      {/* Rigid uniform generic sections */}
      {[0, 1, 2, 3].map((row) => {
        const y = 62 + row * 48;
        return (
          <g key={row}>
            <rect x="34" y={y} width="162" height="36" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <rect x="44" y={y + 12} width="14" height="12" rx="3" fill="#CBD5E1" />
            <line x1="68" y1={y + 18} x2="178" y2={y + 18} stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      })}

      {/* Comic red cross-outs when struggling */}
      {scribbleProgress > 0 && (
        <g opacity={Math.min(1, scribbleProgress * 1.2)}>
          <path
            d="M42 74 L186 94 M186 74 L42 94"
            stroke="#EF4444"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="220"
            strokeDashoffset={220 * (1 - scribbleProgress)}
          />
          <path
            d="M44 166 L184 188"
            stroke="#EF4444"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="160"
            strokeDashoffset={160 * (1 - Math.max(0, scribbleProgress - 0.25) * 1.35)}
          />
        </g>
      )}

      {/* Bold "GENERIC PAD" Stamp */}
      {showStamp && (
        <g transform="translate(115, 224) rotate(-8)">
          <rect x="-74" y="-20" width="148" height="40" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3.5" />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fill="#DC2626"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="19"
            letterSpacing="1"
          >
            GENERIC PAD
          </text>
        </g>
      )}
    </svg>
  );
};

export const FlyingPapers: React.FC<{ count?: number }> = ({ count = 8 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const speed = 4 + (i % 3) * 2.2;
        const baseX = (i * 145) % 980;
        const y = ((frame * speed + i * 230) % 1900) - 160;
        const driftX = Math.sin((frame + i * 24) * 0.08) * 55;
        const rot = Math.sin((frame + i * 19) * 0.09) * 28 + i * 15;
        return (
          <svg
            key={i}
            width="92"
            height="112"
            viewBox="0 0 92 112"
            style={{
              position: "absolute",
              left: baseX + driftX,
              top: y,
              transform: `rotate(${rot}deg)`,
              opacity: 0.9,
            }}
          >
            <rect x="4" y="4" width="84" height="104" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
            <line x1="18" y1="26" x2="72" y2="26" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <line x1="18" y1="44" x2="66" y2="44" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <line x1="18" y1="62" x2="70" y2="62" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <path d="M22 80 L64 92 M64 80 L22 92" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );
      })}
    </div>
  );
};

export const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const timeSec = frame / 30;

  let activeCue: { text: string; start: number; end: number } | null = null;
  for (const vo of voTimings) {
    for (const cue of vo.subtitles || []) {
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
        bottom: 66,
        left: 56,
        right: 56,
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
          boxShadow: "0 14px 34px rgba(0, 0, 0, 0.32)",
          borderRadius: 999,
          padding: "16px 34px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          maxWidth: 960,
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
            fontSize: 30,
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
