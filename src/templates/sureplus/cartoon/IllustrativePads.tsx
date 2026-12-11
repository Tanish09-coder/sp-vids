import React from "react";
import { SURE_COLORS, SURE_FONTS } from "../theme";
import { DoctorId } from "./CartoonDoctor";
import { BoneIcon, ChildCareIcon, HeartIcon } from "../MedicalIcons";

const INK = "#1E2C4A";

export interface IllustrativePadCardProps {
  speciality: DoctorId;
  active?: boolean;
  ecGOffset?: number;
}

export const IllustrativePadCard: React.FC<IllustrativePadCardProps> = ({
  speciality,
  active = false,
  ecGOffset = 0,
}) => {
  const specData = {
    cardio: {
      title: "Cardiology Pad",
      accent: SURE_COLORS.cyan,
      tint: "#E6F8FE",
      icon: <HeartIcon size={34} color={SURE_COLORS.cyan} />,
      badge: "ECG & Vitals",
      fields: ["BP: 130/84  •  HR: 76 bpm", "12-Lead ECG: Normal Sinus", "Cardiac Rx & Echo Plan"],
    },
    paeds: {
      title: "Paediatrics Pad",
      accent: SURE_COLORS.greenFresh,
      tint: "#ECF9E8",
      icon: <ChildCareIcon size={34} color={SURE_COLORS.greenFresh} />,
      badge: "Growth & Care",
      fields: ["Weight: 18.4 kg (50th %ile)", "Immunisation: Up to date ✓", "Paediatric Syrup Dosage"],
    },
    ortho: {
      title: "Orthopaedics Pad",
      accent: SURE_COLORS.blue,
      tint: "#EAF4FC",
      icon: <BoneIcon size={34} color={SURE_COLORS.navy} />,
      badge: "ROM & Ortho",
      fields: ["Right Knee ROM: 0° – 120°", "X-Ray / Trauma Assessment", "Physiotherapy & RICE Plan"],
    },
  }[speciality];

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 28,
        border: active ? `4px solid ${specData.accent}` : `3.5px solid ${INK}`,
        boxShadow: active
          ? `0 18px 40px ${specData.accent}35`
          : "0 10px 0 rgba(30,44,74,0.12)",
        padding: "20px 22px",
        width: "100%",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: specData.tint,
              border: `2px solid ${specData.accent}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {specData.icon}
          </div>
          <div>
            <div
              style={{
                fontFamily: SURE_FONTS.heading,
                fontWeight: 800,
                fontSize: 27,
                color: SURE_COLORS.navy,
                lineHeight: 1.15,
              }}
            >
              {specData.title}
            </div>
            <div
              style={{
                fontFamily: SURE_FONTS.body,
                fontWeight: 600,
                fontSize: 18,
                color: specData.accent,
              }}
            >
              Illustrative UI
            </div>
          </div>
        </div>
        <div
          style={{
            background: specData.tint,
            color: SURE_COLORS.navy,
            border: `1.5px solid ${specData.accent}55`,
            fontFamily: SURE_FONTS.body,
            fontWeight: 700,
            fontSize: 18,
            padding: "6px 14px",
            borderRadius: 999,
          }}
        >
          {specData.badge}
        </div>
      </div>

      {/* Speciality-unique mini visual widget so differences are unmistakable */}
      <div
        style={{
          background: specData.tint,
          borderRadius: 16,
          padding: "10px 14px",
          marginBottom: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {speciality === "cardio" && (
          <svg width="100%" height="38" viewBox="0 0 360 38">
            <polyline
              points={`0,20 40,20 55,20 65,6 76,32 88,12 98,20 150,20 165,20 175,6 186,32 198,12 208,20 265,20 275,6 286,32 298,12 310,20 360,20`}
              fill="none"
              stroke={SURE_COLORS.cyan}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="420"
              strokeDashoffset={Math.max(0, 120 - ecGOffset * 3)}
            />
          </svg>
        )}
        {speciality === "paeds" && (
          <svg width="100%" height="38" viewBox="0 0 360 38">
            <path d="M12 32 Q110 26 190 18 T346 6" fill="none" stroke={SURE_COLORS.greenFresh} strokeWidth="4" strokeLinecap="round" />
            <circle cx="95" cy="25" r="5" fill={SURE_COLORS.green} />
            <circle cx="190" cy="18" r="5" fill={SURE_COLORS.green} />
            <circle cx="290" cy="10" r="6" fill={SURE_COLORS.greenFresh} />
          </svg>
        )}
        {speciality === "ortho" && (
          <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>
            <svg width="64" height="38" viewBox="0 0 64 38">
              <path d="M10 30 A22 22 0 0 1 52 16" fill="none" stroke={SURE_COLORS.navy} strokeWidth="4" strokeLinecap="round" />
              <line x1="10" y1="30" x2="56" y2="30" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
              <line x1="10" y1="30" x2="42" y2="10" stroke={SURE_COLORS.blue} strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: SURE_FONTS.body, fontWeight: 700, fontSize: 19, color: SURE_COLORS.navy }}>
              Joint Flexion Angle: 120° Normal
            </span>
          </div>
        )}
      </div>

      {/* Customised fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {specData.fields.map((f) => (
          <div
            key={f}
            style={{
              background: "#F8FBFF",
              borderLeft: `4px solid ${specData.accent}`,
              borderRadius: 10,
              padding: "9px 12px",
              fontFamily: SURE_FONTS.body,
              fontWeight: 600,
              fontSize: 20,
              color: SURE_COLORS.navy,
            }}
          >
            {f}
          </div>
        ))}
      </div>
    </div>
  );
};
