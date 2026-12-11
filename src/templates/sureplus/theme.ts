import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const SURE_FONTS = {
  heading: jakarta.fontFamily,
  body: inter.fontFamily,
};

/** Exact colors sampled from the uploaded Sure+ logo */
export const SURE_COLORS = {
  navy: "#213052",
  navyDeep: "#0E1A33",
  navyMid: "#16284C",
  cyan: "#13B1E5",
  blue: "#1B89C5",
  green: "#4DB34D",
  greenFresh: "#6FC14A",
  plusTeal: "#40B67A",
  white: "#FFFFFF",
  bgLight: "#F7FAFE",
  bgSoftBlue: "#EEF6FC",
  bgSoftGreen: "#F1FBF3",
  borderLight: "#DCE8F4",
  textPrimary: "#182644",
  textSecondary: "#4B5D7C",
  textMuted: "#7384A3",
} as const;

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_DURATION_FRAMES = 900; // Exactly 30 seconds at 30 FPS

/** Scene frame ranges (0..900 = 30.0s @ 30fps) for Cartoon Explainer */
export const SCENE_FRAMES = {
  SCENE1: { start: 0, duration: 120 },     // 0–4s: A doctor's everyday work
  SCENE2: { start: 120, duration: 120 },   // 4–8s: Different specialities, same generic pad
  SCENE3: { start: 240, duration: 180 },   // 8–14s: Struggle & paperwork chaos
  SCENE4: { start: 420, duration: 150 },   // 14–19s: Introduce Sure+ & pad morph
  SCENE5: { start: 570, duration: 180 },   // 19–25s: Three doctors using customised pads
  SCENE6: { start: 750, duration: 150 },   // 25–30s: All three doctors + Sure+ ending
} as const;

export type SpecialityId =
  | "general"
  | "cardiology"
  | "paediatrics"
  | "gynaecology"
  | "orthopaedics"
  | "neurology"
  | "pulmonology";

export interface SpecialityInfo {
  id: SpecialityId;
  name: string;
  shortTag: string;
  accent: string;
  bgTint: string;
}

export const SPECIALITIES: SpecialityInfo[] = [
  {
    id: "general",
    name: "General Medicine",
    shortTag: "OPD & Primary Care",
    accent: SURE_COLORS.blue,
    bgTint: "#EAF5FC",
  },
  {
    id: "cardiology",
    name: "Cardiology",
    shortTag: "ECG & Vitals Pad",
    accent: SURE_COLORS.cyan,
    bgTint: "#E6F8FE",
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    shortTag: "Growth & Immunisation",
    accent: SURE_COLORS.greenFresh,
    bgTint: "#ECF9E8",
  },
  {
    id: "gynaecology",
    name: "Gynaecology",
    shortTag: "Antenatal & Care",
    accent: "#1B89C5",
    bgTint: "#EAF4FC",
  },
  {
    id: "orthopaedics",
    name: "Orthopaedics",
    shortTag: "ROM & Joint Notes",
    accent: SURE_COLORS.navy,
    bgTint: "#EDF1F8",
  },
  {
    id: "neurology",
    name: "Neurology",
    shortTag: "Cranial & Neuro Exam",
    accent: "#13B1E5",
    bgTint: "#E8F8FD",
  },
  {
    id: "pulmonology",
    name: "Pulmonology",
    shortTag: "Spirometry & Chest",
    accent: SURE_COLORS.green,
    bgTint: "#EAF8EC",
  },
];
