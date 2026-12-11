import React from "react";
import { useCurrentFrame } from "remotion";
import { SURE_COLORS } from "../theme";

const INK = "#1E2C4A";

export const ClinicEnvironment: React.FC<{ variant?: "warm" | "chaotic" | "bright" }> = ({
  variant = "warm",
}) => {
  const frame = useCurrentFrame();
  const clockAngle = (frame * 6) % 360;
  const plantSway = Math.sin(frame * 0.06) * 4;
  const cloudX = (frame * 0.6) % 180;

  const wallTop =
    variant === "bright"
      ? "#EFF9FE"
      : variant === "chaotic"
      ? "#F8FAFD"
      : "#F4F9FF";
  const wallBottom =
    variant === "bright" ? "#EAF8EE" : "#E9F2FA";

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      fill="none"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="clinic-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallTop} />
          <stop offset="100%" stopColor={wallBottom} />
        </linearGradient>
      </defs>

      {/* Wall & Wainscoting */}
      <rect width="1080" height="1920" fill="url(#clinic-wall)" />
      <rect y="1180" width="1080" height="740" fill="#DCE9F6" />
      <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#C1D6EA" strokeWidth="6" />

      {/* Clinic Window with drifting cloud & soft sunbeams */}
      <g transform="translate(80, 290)">
        <rect width="340" height="440" rx="28" fill="#D5F1FE" stroke={INK} strokeWidth="5" />
        <clipPath id="win-clip">
          <rect x="4" y="4" width="332" height="432" rx="24" />
        </clipPath>
        <g clipPath="url(#win-clip)">
          <g transform={`translate(${cloudX - 60}, 60)`}>
            <ellipse cx="90" cy="60" rx="56" ry="26" fill="#FFFFFF" opacity="0.88" />
            <ellipse cx="125" cy="52" rx="40" ry="24" fill="#FFFFFF" opacity="0.88" />
          </g>
          <polygon points="0,0 140,0 340,440 210,440" fill="#FFFFFF" opacity="0.22" />
        </g>
        <line x1="170" y1="0" x2="170" y2="440" stroke={INK} strokeWidth="5" />
        <line x1="0" y1="220" x2="340" y2="220" stroke={INK} strokeWidth="5" />
      </g>

      {/* Animated Ticking Clinic Wall Clock */}
      <g transform="translate(860, 390)">
        <circle r="76" fill="#FFFFFF" stroke={INK} strokeWidth="5.5" />
        <circle r="62" fill="#F8FBFF" stroke="#D5E5F4" strokeWidth="3" />
        {/* Clock hour & animated second hand */}
        <line x1="0" y1="0" x2="0" y2="-36" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="0" y1="0" x2="28" y2="12" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <line
          x1="0"
          y1="0"
          x2={Math.sin((clockAngle * Math.PI) / 180) * 46}
          y2={-Math.cos((clockAngle * Math.PI) / 180) * 46}
          stroke={SURE_COLORS.cyan}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle r="6" fill={SURE_COLORS.navy} />
      </g>

      {/* Medical Poster on Wall */}
      <g transform="translate(520, 320)">
        <rect width="210" height="260" rx="18" fill="#FFFFFF" stroke={INK} strokeWidth="4.5" />
        <rect x="20" y="22" width="170" height="28" rx="8" fill="#E6F5FD" />
        <circle cx="105" cy="130" r="48" fill="#EEF9F1" stroke={SURE_COLORS.greenFresh} strokeWidth="3.5" />
        <rect x="97" y="102" width="16" height="56" rx="4" fill={SURE_COLORS.greenFresh} />
        <rect x="77" y="122" width="56" height="16" rx="4" fill={SURE_COLORS.cyan} />
        <line x1="36" y1="205" x2="174" y2="205" stroke="#CBD8EA" strokeWidth="6" strokeLinecap="round" />
        <line x1="56" y1="226" x2="154" y2="226" stroke="#DDE7F2" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Swaying Potted Clinic Plant */}
      <g transform="translate(880, 1080)">
        <g transform={`rotate(${plantSway}, 50, 40)`}>
          <path d="M50 40 C20 -20 -10 -40 16 -70 C36 -50 46 -10 50 40 Z" fill={SURE_COLORS.green} stroke={INK} strokeWidth="4" />
          <path d="M50 40 C50 -35 55 -75 76 -84 C88 -50 70 -5 50 40 Z" fill={SURE_COLORS.greenFresh} stroke={INK} strokeWidth="4" />
          <path d="M50 40 C80 -10 112 -25 104 -58 C82 -42 64 -5 50 40 Z" fill={SURE_COLORS.green} stroke={INK} strokeWidth="4" />
        </g>
        <path d="M16 40 H84 L74 114 H26 Z" fill="#F59E0B" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <rect x="10" y="34" width="80" height="16" rx="6" fill="#FBBF24" stroke={INK} strokeWidth="4" />
      </g>

      {/* Consultation Desk Foreground */}
      <rect x="0" y="1350" width="1080" height="570" fill="#E8F1FA" />
      <rect x="0" y="1350" width="1080" height="24" fill="#B5CCE3" stroke={INK} strokeWidth="4.5" />
    </svg>
  );
};
