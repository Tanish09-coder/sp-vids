import React from "react";
import { useCurrentFrame } from "remotion";
import { SURE_COLORS } from "../theme";

export type PatientId = "riya" | "priya" | "jiya" | "arjun";
export type PatientExpression =
  | "neutral"
  | "shocked"
  | "worried"
  | "happy"
  | "relieved";
export type PatientPose =
  | "forgotCalendar"
  | "rummagingBag"
  | "flippingFolder"
  | "emptyPockets"
  | "holdingPhone"
  | "thumbsUp"
  | "wave";

const INK = "#1E2C4A";

const PATIENT_CFG: Record<
  PatientId,
  {
    name: string;
    skin: string;
    skinShadow: string;
    hair: string;
    top: string;
    topAccent: string;
    bottom: string;
    gender: "f" | "m";
    glasses?: boolean;
    headband?: string;
    ponytail?: boolean;
  }
> = {
  riya: {
    name: "Riya",
    skin: "#E2AA84",
    skinShadow: "#C88E68",
    hair: "#2A1F2D",
    top: "#FB7185",
    topAccent: "#FDA4AF",
    bottom: "#1E293B",
    gender: "f",
    headband: "#F59E0B",
  },
  priya: {
    name: "Priya",
    skin: "#DCA27D",
    skinShadow: "#C28661",
    hair: "#1F2433",
    top: "#14B8A6",
    topAccent: "#99F6E4",
    bottom: "#213052",
    gender: "f",
    glasses: true,
    ponytail: true,
  },
  jiya: {
    name: "Jiya",
    skin: "#E5B08B",
    skinShadow: "#CA946E",
    hair: "#251E2E",
    top: "#6366F1",
    topAccent: "#C7D2FE",
    bottom: "#1E293B",
    gender: "f",
  },
  arjun: {
    name: "Patient",
    skin: "#D2936E",
    skinShadow: "#B67752",
    hair: "#1E2638",
    top: SURE_COLORS.blue,
    topAccent: "#BAE6FD",
    bottom: "#1E293B",
    gender: "m",
  },
};

export interface CartoonPatientProps {
  patient: PatientId;
  expression?: PatientExpression;
  pose?: PatientPose;
  headTilt?: number;
  scale?: number;
}

export const CartoonPatient: React.FC<CartoonPatientProps> = ({
  patient,
  expression = "neutral",
  pose = "holdingPhone",
  headTilt = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const cfg = PATIENT_CFG[patient];
  const offset = patient === "riya" ? 0 : patient === "priya" ? 21 : patient === "jiya" ? 43 : 67;
  const blinkCycle = (frame + offset) % 86;
  const isBlinking = blinkCycle >= 80 && blinkCycle <= 84;
  const breatheY = Math.sin((frame + offset) * 0.09) * 2.5;
  const motion = Math.sin((frame + offset) * 0.25);

  const renderMouth = () => {
    if (expression === "shocked") {
      return (
        <ellipse
          cx="170"
          cy="168"
          rx="11"
          ry="14"
          fill="#8D3B3B"
          stroke={INK}
          strokeWidth="3.5"
        />
      );
    }
    if (expression === "worried") {
      return (
        <path
          d="M153 171 Q162 163 170 169 T187 169"
          fill="none"
          stroke={INK}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      );
    }
    if (expression === "happy" || expression === "relieved") {
      return (
        <path
          d="M150 163 Q170 184 190 163 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      );
    }
    return (
      <path
        d="M156 167 Q170 176 184 167"
        fill="none"
        stroke={INK}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    );
  };

  const renderBrows = () => {
    if (expression === "shocked") {
      return (
        <>
          <path d="M132 108 Q145 98 158 108" stroke={INK} strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <path d="M182 108 Q195 98 208 108" stroke={INK} strokeWidth="4.2" strokeLinecap="round" fill="none" />
        </>
      );
    }
    if (expression === "worried") {
      return (
        <>
          <path d="M132 121 L157 113" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
          <path d="M208 121 L183 113" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d="M133 116 Q145 110 157 115" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
        <path d="M183 115 Q195 110 207 116" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
      </>
    );
  };

  return (
    <svg
      width={340 * scale}
      height={450 * scale}
      viewBox="0 0 340 450"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <ellipse cx="170" cy="434" rx="88" ry="12" fill="rgba(30,44,74,0.14)" />

      <g transform={`translate(0, ${breatheY})`}>
        {/* Legs */}
        <rect x="118" y="360" width="44" height="72" rx="14" fill={cfg.bottom} stroke={INK} strokeWidth="4" />
        <rect x="178" y="360" width="44" height="72" rx="14" fill={cfg.bottom} stroke={INK} strokeWidth="4" />

        {/* Torso / Casual Outfit */}
        <path
          d="M88 378 L98 242 C102 206 132 194 170 194 C208 194 238 206 242 242 L252 378 C252 387 245 394 236 394 H104 C95 394 88 387 88 378 Z"
          fill={cfg.top}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M142 196 Q170 224 198 196" fill="none" stroke={cfg.topAccent} strokeWidth="7" strokeLinecap="round" />

        {/* Neck */}
        <rect x="152" y="172" width="36" height="32" rx="13" fill={cfg.skinShadow} stroke={INK} strokeWidth="4" />

        {/* Head */}
        <g transform={`rotate(${headTilt}, 170, 140)`}>
          {/* Back hair */}
          {cfg.gender === "f" && !cfg.ponytail && (
            <path
              d="M112 116 C96 154 94 202 108 232 C122 238 134 226 138 200 H202 C206 226 218 238 232 232 C246 202 244 154 228 116 Z"
              fill={cfg.hair}
              stroke={INK}
              strokeWidth="4"
            />
          )}
          {cfg.ponytail && (
            <path
              d="M214 114 C244 122 250 176 232 202 C222 182 222 148 214 114 Z"
              fill={cfg.hair}
              stroke={INK}
              strokeWidth="4"
            />
          )}

          <ellipse cx="115" cy="136" rx="10" ry="14" fill={cfg.skinShadow} stroke={INK} strokeWidth="4" />
          <ellipse cx="225" cy="136" rx="10" ry="14" fill={cfg.skinShadow} stroke={INK} strokeWidth="4" />

          <rect x="118" y="72" width="104" height="114" rx="48" fill={cfg.skin} stroke={INK} strokeWidth="4.5" />
          <ellipse cx="136" cy="150" rx="9" ry="5" fill="#F29D8B" opacity="0.45" />
          <ellipse cx="204" cy="150" rx="9" ry="5" fill="#F29D8B" opacity="0.45" />

          {/* Front hair */}
          <path
            d="M116 122 C114 74 142 54 170 54 C202 54 226 78 224 122 C208 94 188 86 164 90 C140 94 126 104 116 122 Z"
            fill={cfg.hair}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {cfg.headband && (
            <path d="M120 100 Q170 76 220 100" fill="none" stroke={cfg.headband} strokeWidth="8" strokeLinecap="round" />
          )}

          {/* Light stubble for Arjun */}
          {cfg.gender === "m" && (
            <path
              d="M124 150 C125 178 148 190 170 190 C192 190 215 178 216 150 C206 166 190 176 170 176 C150 176 134 166 124 150 Z"
              fill={cfg.hair}
              opacity="0.28"
            />
          )}

          {/* Eyes */}
          {isBlinking ? (
            <>
              <path d="M136 134 Q145 140 154 134" stroke={INK} strokeWidth="4" strokeLinecap="round" />
              <path d="M186 134 Q195 140 204 134" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="145" cy="134" rx="9.5" ry="11" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
              <ellipse cx="195" cy="134" rx="9.5" ry="11" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
              <circle cx="145" cy="135" r="5" fill={INK} />
              <circle cx="195" cy="135" r="5" fill={INK} />
              <circle cx="143" cy="132" r="2" fill="#FFFFFF" />
              <circle cx="193" cy="132" r="2" fill="#FFFFFF" />
            </>
          )}

          {cfg.glasses && (
            <g>
              <rect x="129" y="121" width="33" height="24" rx="7" fill="rgba(255,255,255,0.16)" stroke={INK} strokeWidth="3.6" />
              <rect x="178" y="121" width="33" height="24" rx="7" fill="rgba(255,255,255,0.16)" stroke={INK} strokeWidth="3.6" />
              <line x1="162" y1="132" x2="178" y2="132" stroke={INK} strokeWidth="3.6" />
            </g>
          )}

          <path d="M168 140 Q174 148 167 151" stroke={cfg.skinShadow} strokeWidth="3" strokeLinecap="round" fill="none" />
          {renderBrows()}
          {renderMouth()}
        </g>

        {/* Poses */}
        {pose === "forgotCalendar" && (
          <g>
            {/* Hands on cheeks in "Oh no!" shock */}
            <path d="M98 242 L68 206 L112 162" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 242 L68 206 L112 162" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="114" cy="158" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />

            <path d="M242 242 L272 206 L228 162" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M242 242 L272 206 L228 162" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="226" cy="158" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
          </g>
        )}

        {pose === "rummagingBag" && (
          <g>
            <path d="M98 242 L78 308 L124 322" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 242 L78 308 L124 322" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M242 242 L262 294 L${196 + motion * 12} ${318 + motion * 8}`} stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M242 242 L262 294 L${196 + motion * 12} ${318 + motion * 8}`} stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Open Handbag */}
            <rect x="116" y="308" width="108" height="76" rx="18" fill="#F59E0B" stroke={INK} strokeWidth="4.2" />
            <path d="M142 308 C142 282 198 282 198 308" fill="none" stroke={INK} strokeWidth="4.5" />
            <circle cx={194 + motion * 12} cy={318 + motion * 8} r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
          </g>
        )}

        {pose === "flippingFolder" && (
          <g>
            <path d="M98 242 L74 306 L120 322" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 242 L74 306 L120 322" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M242 242 L266 300 L${218 + motion * 10} ${316 - motion * 6}`} stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M242 242 L266 300 L${218 + motion * 10} ${316 - motion * 6}`} stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Folder */}
            <rect x="118" y="302" width="104" height="84" rx="10" fill="#FDE68A" stroke={INK} strokeWidth="4" />
            <rect x="128" y="294" width="44" height="14" rx="5" fill="#F59E0B" stroke={INK} strokeWidth="3" />
            <circle cx="118" cy="324" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
            <circle cx={218 + motion * 10} cy={316 - motion * 6} r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
          </g>
        )}

        {pose === "emptyPockets" && (
          <g>
            {/* Pulled-out empty white pocket flaps */}
            <path d="M98 242 L70 308 L92 342" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 242 L70 308 L92 342" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M242 242 L270 308 L248 342" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M242 242 L270 308 L248 342" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M96 352 Q72 368 88 392 Q108 388 112 362 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
            <path d="M244 352 Q268 368 252 392 Q232 388 228 362 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
            <circle cx="92" cy="346" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
            <circle cx="248" cy="346" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
          </g>
        )}

        {pose === "holdingPhone" && (
          <g>
            <path d="M98 242 L72 312 L134 328" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 242 L72 312 L134 328" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M242 242 L268 312 L206 328" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M242 242 L268 312 L206 328" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="142" y="286" width="56" height="92" rx="12" fill={SURE_COLORS.navyDeep} stroke={INK} strokeWidth="3.8" />
            <rect x="148" y="294" width="44" height="74" rx="6" fill="#ECFEFF" />
            <rect x="154" y="304" width="32" height="10" rx="4" fill={SURE_COLORS.greenFresh} />
            <circle cx="134" cy="328" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
            <circle cx="206" cy="328" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
          </g>
        )}

        {(pose === "thumbsUp" || pose === "wave") && (
          <g>
            <path d="M98 242 L74 320 L96 344" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 242 L74 320 L96 344" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="96" cy="346" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />

            <g transform={`rotate(${motion * 10}, 242, 242)`}>
              <path d="M242 242 L284 216 L294 172" stroke={cfg.top} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M242 242 L284 216 L294 172" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              {pose === "thumbsUp" ? (
                <g>
                  <rect x="280" y="152" width="28" height="24" rx="9" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
                  <path d="M288 152 V135 C288 130 297 130 297 135 V152" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
                </g>
              ) : (
                <ellipse cx="294" cy="166" rx="15" ry="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
              )}
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
