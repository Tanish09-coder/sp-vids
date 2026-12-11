import React from "react";
import { useCurrentFrame } from "remotion";
import { SURE_COLORS } from "../theme";

export type DoctorId = "cardio" | "paeds" | "ortho";
export type DoctorExpression =
  | "neutral"
  | "thinking"
  | "confused"
  | "frustrated"
  | "happy"
  | "amazed";
export type DoctorPose =
  | "writing"
  | "holdingPad"
  | "shrug"
  | "scratchHead"
  | "holdingTablet"
  | "thumbsUp"
  | "wave";

export interface CartoonDoctorProps {
  doctor: DoctorId;
  expression?: DoctorExpression;
  pose?: DoctorPose;
  headTilt?: number;
  armWave?: number;
  sweatDrop?: boolean;
  scale?: number;
  lookDir?: number; // -1 left, 0 center, 1 right
}

const DOCTOR_CONFIG = {
  cardio: {
    name: "Dr. Aarav",
    skin: "#DDA17C",
    skinShadow: "#C58660",
    hair: "#243046",
    shirt: "#CBEAF9",
    steth: SURE_COLORS.cyan,
    badgeColor: "#EF4444",
    hasGlasses: true,
    hasBeard: false,
    isFemale: false,
  },
  paeds: {
    name: "Dr. Priya",
    skin: "#E2AC87",
    skinShadow: "#C8906A",
    hair: "#231F2B",
    shirt: "#D3F4DC",
    steth: SURE_COLORS.green,
    badgeColor: SURE_COLORS.greenFresh,
    hasGlasses: false,
    hasBeard: false,
    isFemale: true,
  },
  ortho: {
    name: "Dr. Vikram",
    skin: "#D0906A",
    skinShadow: "#B67550",
    hair: "#1E2638",
    shirt: "#213052",
    steth: SURE_COLORS.blue,
    badgeColor: SURE_COLORS.cyan,
    hasGlasses: false,
    hasBeard: true,
    isFemale: false,
  },
} as const;

const INK = "#1E2C4A";

export const CartoonDoctor: React.FC<CartoonDoctorProps> = ({
  doctor,
  expression = "neutral",
  pose = "holdingPad",
  headTilt = 0,
  armWave = 0,
  sweatDrop = false,
  scale = 1,
  lookDir = 0,
}) => {
  const frame = useCurrentFrame();
  const cfg = DOCTOR_CONFIG[doctor];

  // Natural cartoon blink every ~85 frames (staggered per doctor)
  const blinkOffset = doctor === "cardio" ? 0 : doctor === "paeds" ? 28 : 54;
  const blinkCycle = (frame + blinkOffset) % 88;
  const isBlinking = blinkCycle >= 82 && blinkCycle <= 86;

  // Subtle idle breathing bob
  const breatheY = Math.sin((frame + blinkOffset) * 0.09) * 2.5;
  const sweatY = (frame * 2.4) % 34;

  // Mouth path by expression
  const renderMouth = () => {
    switch (expression) {
      case "happy":
        return (
          <g>
            <path
              d="M148 164 Q170 185 192 164 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>
        );
      case "amazed":
        return (
          <ellipse
            cx="170"
            cy="168"
            rx="11"
            ry="13"
            fill="#8D3B3B"
            stroke={INK}
            strokeWidth="3.5"
          />
        );
      case "confused":
        return (
          <path
            d="M154 169 Q162 163 170 169 T186 167"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
          />
        );
      case "frustrated":
        return (
          <path
            d="M150 172 Q170 158 190 172"
            fill="none"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        );
      case "thinking":
        return (
          <path
            d="M158 168 Q170 172 183 166"
            fill="none"
            stroke={INK}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        );
      default:
        return (
          <path
            d="M154 166 Q170 177 186 166"
            fill="none"
            stroke={INK}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        );
    }
  };

  // Eyebrows by expression
  const renderBrows = () => {
    switch (expression) {
      case "confused":
        return (
          <>
            <path d="M133 117 Q145 107 157 115" stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M183 121 Q195 119 207 123" stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </>
        );
      case "frustrated":
        return (
          <>
            <path d="M132 114 L158 123" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M208 114 L182 123" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case "amazed":
      case "happy":
        return (
          <>
            <path d="M133 114 Q145 105 157 113" stroke={INK} strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <path d="M183 113 Q195 105 207 114" stroke={INK} strokeWidth="4.2" strokeLinecap="round" fill="none" />
          </>
        );
      default:
        return (
          <>
            <path d="M133 118 Q145 113 157 117" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M183 117 Q195 113 207 118" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        );
    }
  };

  const pupilOffset = lookDir * 3;

  return (
    <svg
      width={340 * scale}
      height={460 * scale}
      viewBox="0 0 340 460"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Ground contact shadow */}
      <ellipse cx="170" cy="444" rx="95" ry="12" fill="rgba(33,48,82,0.14)" />

      {/* Torso + Lab Coat */}
      <g transform={`translate(0, ${breatheY})`}>
        {/* Inner Trousers */}
        <rect x="115" y="370" width="46" height="72" rx="14" fill="#1D2B4A" stroke={INK} strokeWidth="4" />
        <rect x="179" y="370" width="46" height="72" rx="14" fill="#1D2B4A" stroke={INK} strokeWidth="4" />

        {/* Coat body */}
        <path
          d="M78 395 L90 250 C94 210 128 196 170 196 C212 196 246 210 250 250 L262 395 C262 404 254 410 245 410 H95 C86 410 78 404 78 395 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Coat fold shading */}
        <path d="M170 285 V408" stroke="#D5E3F3" strokeWidth="3.5" />
        {/* Inner shirt V */}
        <path d="M138 198 L170 282 L202 198 Z" fill={cfg.shirt} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {/* Coat lapels */}
        <path d="M134 198 L116 244 L145 256 L170 286" fill="#F1F7FD" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <path d="M206 198 L224 244 L195 256 L170 286" fill="#F1F7FD" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />

        {/* Pocket + Speciality Lapel Pin */}
        <rect x="196" y="302" width="40" height="34" rx="8" fill="#F4F9FE" stroke={INK} strokeWidth="3" />
        <circle cx="216" cy="282" r="10" fill={cfg.badgeColor} stroke={INK} strokeWidth="3" />

        {/* Stethoscope */}
        <path
          d="M122 204 C106 266 130 302 170 302 C210 302 234 266 218 204"
          fill="none"
          stroke={cfg.steth}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M122 204 C106 266 130 302 170 302 C210 302 234 266 218 204"
          fill="none"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="1 0"
          opacity="0.35"
        />
        <circle cx="128" cy="308" r="12" fill={cfg.steth} stroke={INK} strokeWidth="3.5" />

        {/* Neck */}
        <rect x="151" y="172" width="38" height="34" rx="14" fill={cfg.skinShadow} stroke={INK} strokeWidth="4" />

        {/* Articulated Head */}
        <g transform={`rotate(${headTilt}, 170, 140)`}>
          {/* Female back hair bun for Dr. Priya */}
          {cfg.isFemale && (
            <>
              <circle cx="222" cy="116" r="24" fill={cfg.hair} stroke={INK} strokeWidth="4" />
              <rect x="200" y="96" width="16" height="8" rx="4" fill={SURE_COLORS.greenFresh} stroke={INK} strokeWidth="2.5" />
              <path d="M112 126 C106 164 114 190 128 196" stroke={cfg.hair} strokeWidth="18" strokeLinecap="round" />
            </>
          )}

          {/* Ears */}
          <ellipse cx="114" cy="136" rx="10" ry="15" fill={cfg.skinShadow} stroke={INK} strokeWidth="4" />
          <ellipse cx="226" cy="136" rx="10" ry="15" fill={cfg.skinShadow} stroke={INK} strokeWidth="4" />

          {/* Head Shape */}
          <rect
            x="118"
            y="72"
            width="104"
            height="116"
            rx="48"
            fill={cfg.skin}
            stroke={INK}
            strokeWidth="4.5"
          />

          {/* Cheek warmth */}
          <ellipse cx="136" cy="150" rx="9" ry="5" fill="#F29D8B" opacity="0.45" />
          <ellipse cx="204" cy="150" rx="9" ry="5" fill="#F29D8B" opacity="0.45" />

          {/* Hair */}
          {doctor === "cardio" && (
            <path
              d="M116 122 C114 76 142 56 172 56 C206 56 226 80 224 122 C214 96 196 86 170 86 C144 86 126 98 116 122 Z"
              fill={cfg.hair}
              stroke={INK}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          )}
          {doctor === "paeds" && (
            <path
              d="M116 124 C114 78 140 58 170 58 C202 58 226 78 224 124 C208 98 188 92 162 96 C140 99 126 108 116 124 Z"
              fill={cfg.hair}
              stroke={INK}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          )}
          {doctor === "ortho" && (
            <>
              <path
                d="M115 122 C110 72 142 52 172 52 C206 52 230 76 225 122 C214 95 192 86 170 88 C144 88 126 98 115 122 Z"
                fill={cfg.hair}
                stroke={INK}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Neat Cartoon Beard */}
              <path
                d="M122 148 C122 182 146 194 170 194 C194 194 218 182 218 148 C210 162 194 174 170 174 C146 174 130 162 122 148 Z"
                fill={cfg.hair}
                opacity="0.88"
              />
            </>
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
              <circle cx={145 + pupilOffset} cy="135" r="5" fill={INK} />
              <circle cx={195 + pupilOffset} cy="135" r="5" fill={INK} />
              <circle cx={143 + pupilOffset} cy="132" r="2" fill="#FFFFFF" />
              <circle cx={193 + pupilOffset} cy="132" r="2" fill="#FFFFFF" />
            </>
          )}

          {/* Glasses for Dr. Aarav */}
          {cfg.hasGlasses && (
            <g>
              <rect x="129" y="121" width="33" height="24" rx="7" fill="rgba(255,255,255,0.14)" stroke={INK} strokeWidth="3.8" />
              <rect x="178" y="121" width="33" height="24" rx="7" fill="rgba(255,255,255,0.14)" stroke={INK} strokeWidth="3.8" />
              <line x1="162" y1="132" x2="178" y2="132" stroke={INK} strokeWidth="3.8" />
            </g>
          )}

          {/* Nose & Eyebrows & Mouth */}
          <path d="M168 140 Q174 148 167 151" stroke={cfg.skinShadow} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          {renderBrows()}
          {renderMouth()}

          {/* Animated Cartoon Sweat Drop */}
          {sweatDrop && (
            <path
              d={`M222 ${96 + sweatY} C222 ${96 + sweatY} 231 ${109 + sweatY} 231 ${114 + sweatY} A9 9 0 1 1 213 ${114 + sweatY} C213 ${109 + sweatY} 222 ${96 + sweatY} 222 ${96 + sweatY} Z`}
              fill="#38BDF8"
              stroke={INK}
              strokeWidth="2.8"
            />
          )}
        </g>

        {/* Arms & Pose Prop */}
        {pose === "shrug" && (
          <g>
            {/* Both arms raised sideways in confused shrug */}
            <path d="M90 250 L46 290 L38 250" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 250 L46 290 L38 250" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="36" cy="242" r="14" fill={cfg.skin} stroke={INK} strokeWidth="3.8" />

            <path d="M250 250 L294 290 L302 250" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M250 250 L294 290 L302 250" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="304" cy="242" r="14" fill={cfg.skin} stroke={INK} strokeWidth="3.8" />
          </g>
        )}

        {pose === "scratchHead" && (
          <g>
            {/* Left arm on hip */}
            <path d="M90 250 L56 306 L82 332" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 250 L56 306 L82 332" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="84" cy="334" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.8" />
            {/* Right arm raised scratching head */}
            <path d={`M250 250 L292 206 L${232 + armWave * 6} 112`} stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M250 250 L292 206 L${232 + armWave * 6} 112`} stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx={230 + armWave * 6} cy="108" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.8" />
          </g>
        )}

        {(pose === "holdingPad" || pose === "writing") && (
          <g>
            <path d="M90 250 L62 320 L118 334" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 250 L62 320 L118 334" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M250 250 L278 320 L${220 + armWave * 8} ${328 + armWave * 5}" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M250 250 L278 320 L${220 + armWave * 8} ${328 + armWave * 5}`} stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            {/* Cartoon Clipboard Pad in Hands */}
            <rect x="116" y="290" width="108" height="126" rx="14" fill="#E2E8F0" stroke={INK} strokeWidth="4" />
            <rect x="124" y="302" width="92" height="106" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <rect x="148" y="282" width="44" height="16" rx="6" fill="#64748B" stroke={INK} strokeWidth="3" />
            <line x1="136" y1="324" x2="202" y2="324" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
            <line x1="136" y1="344" x2="196" y2="344" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
            <line x1="136" y1="364" x2="188" y2="364" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />

            <circle cx="116" cy="336" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
            <circle cx={222 + armWave * 8} cy={330 + armWave * 5} r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
            {pose === "writing" && (
              <line
                x1={222 + armWave * 8}
                y1={330 + armWave * 5}
                x2={198 + armWave * 8}
                y2={352 + armWave * 5}
                stroke={SURE_COLORS.cyan}
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {pose === "holdingTablet" && (
          <g>
            <path d="M90 250 L62 318 L114 334" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 250 L62 318 L114 334" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M250 250 L278 318 L226 334" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M250 250 L278 318 L226 334" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            <rect x="108" y="292" width="124" height="96" rx="14" fill={SURE_COLORS.navyDeep} stroke={INK} strokeWidth="4" />
            <rect x="116" y="300" width="108" height="80" rx="8" fill="#F0FAFF" />
            <rect x="124" y="310" width="54" height="9" rx="4" fill={cfg.steth} />
            <rect x="124" y="328" width="88" height="8" rx="4" fill="#CBD8EA" />
            <rect x="124" y="344" width="76" height="8" rx="4" fill="#CBD8EA" />
            <rect x="124" y="358" width="58" height="14" rx="5" fill={SURE_COLORS.greenFresh} />

            <circle cx="112" cy="336" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
            <circle cx="228" cy="336" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
          </g>
        )}

        {(pose === "thumbsUp" || pose === "wave") && (
          <g>
            {/* Left arm relaxed */}
            <path d="M90 250 L64 330 L88 352" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 250 L64 330 L88 352" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="90" cy="354" r="13" fill={cfg.skin} stroke={INK} strokeWidth="3.8" />

            {/* Right arm waving or thumbs up */}
            <g transform={`rotate(${armWave * 14}, 250, 250)`}>
              <path d="M250 250 L292 222 L300 176" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M250 250 L292 222 L300 176" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              {pose === "thumbsUp" ? (
                <g>
                  <rect x="286" y="156" width="28" height="24" rx="9" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
                  <path d="M294 156 V139 C294 134 303 134 303 139 V156" fill={cfg.skin} stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  <ellipse cx="300" cy="170" rx="15" ry="13" fill={cfg.skin} stroke={INK} strokeWidth="3.5" />
                  <line x1="291" y1="159" x2="288" y2="147" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="300" y1="157" x2="300" y2="144" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="309" y1="159" x2="313" y2="147" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              )}
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
