import React from "react";
import { Composition } from "remotion";
import { ProductLaunch } from "./templates/ProductLaunch";
import { FeatureShowcase } from "./templates/FeatureShowcase";
import { SocialProof } from "./templates/SocialProof";
import { AppDemo } from "./templates/AppDemo";
import { LacyHero } from "./templates/LacyHero";
import { LacyThreeD } from "./templates/LacyThreeD";
import { LacyFlowField } from "./templates/LacyFlowField";
import { LacySvgMorph } from "./templates/LacySvgMorph";
import { CrossOverPromo } from "./templates/CrossOverPromo";
import { JunoDemo, type CaptionCue } from "./templates/JunoDemo";
import { JunoAd, ads, adDurationFrames, FPS as adFps } from "./templates/JunoAd";
import { palettes, brands, typography } from "./lib/brand";
import { KeepsakeGraphics } from "./channel/keepsake";
import { ShipxGraphics } from "./channel/shipx";
import { DocClipsRoot } from "./docs-clips";
import { SurePlusPromo } from "./templates/sureplus/SurePlusPromo";
import { SurePlusNeverLoseTouch } from "./templates/sureplus/nlt/SurePlusNeverLoseTouch";
import { Scene1NLTProblem } from "./templates/sureplus/nlt/Scene1NLTProblem";
import { Scene2NLTSolution } from "./templates/sureplus/nlt/Scene2NLTSolution";
import { Scene3NLTEmotional } from "./templates/sureplus/nlt/Scene3NLTEmotional";
import { Scene4NLTBrandReveal } from "./templates/sureplus/nlt/Scene4NLTBrandReveal";
import nltTimings from "../public/audio/nlt/nlt_timings.json";
import { Scene1Hook } from "./templates/sureplus/Scene1Hook";
import { Scene2Problem } from "./templates/sureplus/Scene2Problem";
import { Scene3Intro } from "./templates/sureplus/Scene3Intro";
import { Scene4Demo } from "./templates/sureplus/Scene4Demo";
import { Scene5Benefit } from "./templates/sureplus/Scene5Benefit";
import { Scene6Ending } from "./templates/sureplus/Scene6Ending";
import { SpecialityIcon } from "./templates/sureplus/MedicalIcons";
import {
  SCENE_FRAMES,
  SPECIALITIES,
  SURE_COLORS,
  SURE_FONTS,
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./templates/sureplus/theme";

// ─── Lacy Shell ──────────────────────────────────────────────────
const lacy = brands.lacy;

const lacyLaunchDefaults = {
  productName: "Lacy Shell",
  tagline: "Talk to your terminal with AI",
  features: ["Auto-detect routing", "Smart reroute", "Zero config"],
  ctaText: "curl -fsSL lacy.sh/install | bash",
  brandColor: lacy.palette.primary,
  accentColor: lacy.palette.accent,
  logoUrl: "",
  websiteUrl: "lacy.sh",
  fontFamily: typography.heading.family,
  bodyFontFamily: typography.body.family,
};

const lacyFeaturesDefaults = {
  productName: "Lacy Shell",
  features: [
    {
      title: "Auto-Detect",
      description: "Commands run in your shell. Questions go to AI. No prefixes needed.",
      icon: "⚡",
    },
    {
      title: "Smart Reroute",
      description: "Ambiguous input? Tries the shell first. If it fails, reroutes to AI automatically.",
      icon: "🔀",
    },
    {
      title: "Live Indicator",
      description: "Green means shell. Magenta means AI. You always know what will happen.",
      icon: "🟢",
    },
    {
      title: "Preheated",
      description: "Background servers eliminate cold-start. Your AI is ready before you finish typing.",
      icon: "🔥",
    },
  ],
  brandColor: lacy.palette.primary,
  accentColor: lacy.palette.accent,
};

const lacySocialDefaults = {
  productName: "Lacy Shell",
  stats: [
    { value: "0ms", label: "Config Required" },
    { value: "6+", label: "AI Tools Supported" },
    { value: "1 line", label: "Install" },
  ],
  testimonial: {
    quote: "Type commands or natural language. It figures it out.",
    author: "lacy.sh",
    role: "Your terminal, upgraded",
  },
  brandColor: lacy.palette.accent,
};

const lacyDemoDefaults = {
  productName: "Lacy Shell",
  tagline: "Commands run. Questions route.",
  screenshotUrl: "",
  steps: [
    { label: "Install in one command", icon: "📦" },
    { label: "Pick your AI tool", icon: "🤖" },
    { label: "Just start typing", icon: "⌨️" },
  ],
  brandColor: lacy.palette.primary,
  accentColor: lacy.palette.accent,
};

// ─── Juno Demo ───────────────────────────────────────────────────
// Caption cues for 9:16 cut (burned-in, muted autoplay).
// Timings match scene boundaries in JunoDemo.tsx (30fps).
const junoCaptions: CaptionCue[] = [
  { startFrame: 20,  endFrame: 90,  text: "Your Mac. On autopilot." },
  { startFrame: 90,  endFrame: 148, text: "AI agent for macOS." },
  { startFrame: 130, endFrame: 220, text: "Just describe what you want." },
  { startFrame: 220, endFrame: 358, text: "\"Sort my Downloads folder by project\"" },
  { startFrame: 330, endFrame: 508, text: "See — screenshots, live context." },
  { startFrame: 480, endFrame: 658, text: "Act — click, type, drag natively." },
  { startFrame: 630, endFrame: 808, text: "Remember — cross-session memory." },
  { startFrame: 780, endFrame: 900, text: "Watch it work." },
  { startFrame: 900, endFrame: 1108, text: "Sorted 847 files in 3 seconds." },
  { startFrame: 1080, endFrame: 1320, text: "Automate anything." },
  { startFrame: 1320, endFrame: 1410, text: "juno.build — Download free beta." },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ─── Sure+ Never Lose Touch With Your Patients (80s, 9:16) ──── */}

      <Composition
        id="SurePlus-NeverLoseTouch"
        component={SurePlusNeverLoseTouch}
        durationInFrames={nltTimings.totalFrames}
        fps={nltTimings.fps}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ enableAudio: true, showSubtitles: true }}
      />
      <Composition
        id="SurePlus-NLT-Scene1-Problem"
        component={Scene1NLTProblem}
        durationInFrames={nltTimings.scenes["1"].durationFrames}
        fps={nltTimings.fps}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-NLT-Scene2-Solution"
        component={Scene2NLTSolution}
        durationInFrames={nltTimings.scenes["2"].durationFrames}
        fps={nltTimings.fps}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-NLT-Scene3-Emotional"
        component={Scene3NLTEmotional}
        durationInFrames={nltTimings.scenes["3"].durationFrames}
        fps={nltTimings.fps}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-NLT-Scene4-BrandReveal"
        component={Scene4NLTBrandReveal}
        durationInFrames={nltTimings.scenes["4"].durationFrames}
        fps={nltTimings.fps}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* ─── Sure+ Digital Clinical Pad Promo (30s, 9:16) ──── */}

      <Composition
        id="SurePlusPromo"
        component={SurePlusPromo}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ enableAudio: true, showSubtitles: true }}
      />

      {/* Independently editable Sure+ scenes */}
      <Composition
        id="SurePlus-Scene1-Hook"
        component={Scene1Hook}
        durationInFrames={SCENE_FRAMES.SCENE1.duration}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-Scene2-Problem"
        component={Scene2Problem}
        durationInFrames={SCENE_FRAMES.SCENE2.duration}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-Scene3-Intro"
        component={Scene3Intro}
        durationInFrames={SCENE_FRAMES.SCENE3.duration}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-Scene4-Demo"
        component={Scene4Demo}
        durationInFrames={SCENE_FRAMES.SCENE4.duration}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-Scene5-Benefit"
        component={Scene5Benefit}
        durationInFrames={SCENE_FRAMES.SCENE5.duration}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SurePlus-Scene6-Ending"
        component={Scene6Ending}
        durationInFrames={SCENE_FRAMES.SCENE6.duration}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* Customized core templates for Sure+ (9:16) */}
      <Composition
        id="SurePlus-ProductLaunch-9x16"
        component={ProductLaunch}
        durationInFrames={180}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          productName: "Sure+",
          tagline: "Your Speciality.\nYour Workflow.\nYour Digital Pad.",
          subHeadline: "Customised Digital Clinical Pads for Every Speciality",
          features: ["Patient History", "Clinical Exam", "Diagnosis", "Treatment Plan", "Prescription"],
          ctaText: "Discover Sure+",
          brandColor: SURE_COLORS.navyDeep,
          accentColor: SURE_COLORS.greenFresh,
          backgroundColor: SURE_COLORS.navyDeep,
          logoUrl: "sureplus/sure-plus-logo-white.png",
          logoOnLightPill: true,
          logoGlowColor: "rgba(111, 193, 74, 0.55)",
          websiteUrl: "Clinic Management Software • India",
          theme: "dark" as const,
          fontFamily: SURE_FONTS.heading,
          bodyFontFamily: SURE_FONTS.body,
          fadeOutOnExit: false,
        }}
      />

      <Composition
        id="SurePlus-FeatureShowcase-9x16"
        component={FeatureShowcase}
        durationInFrames={420}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          productName: "Sure+ Clinical Pads",
          features: SPECIALITIES.map((s) => ({
            title: s.name,
            description: `${s.shortTag} — Customised digital clinical workflow`,
            icon: <SpecialityIcon id={s.id} size={76} color={s.accent} />,
          })),
          brandColor: SURE_COLORS.blue,
          accentColor: SURE_COLORS.greenFresh,
          theme: "light" as const,
          fontFamily: SURE_FONTS.heading,
          bodyFontFamily: SURE_FONTS.body,
        }}
      />

      <Composition
        id="SurePlus-AppDemo-9x16"
        component={AppDemo}
        durationInFrames={240}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          productName: "Sure+ Digital Clinical Pad",
          tagline: "Patient History to Prescription — Adapted to You",
          screenshotUrl: "",
          steps: [
            { label: "Patient History", icon: "01" },
            { label: "Clinical Exam", icon: "02" },
            { label: "Diagnosis & Plan", icon: "03" },
            { label: "Prescription", icon: "04" },
          ],
          brandColor: SURE_COLORS.navy,
          accentColor: SURE_COLORS.cyan,
          layout: "vertical" as const,
          device: "tablet" as const,
          theme: "light" as const,
          fontFamily: SURE_FONTS.heading,
          bodyFontFamily: SURE_FONTS.body,
        }}
      />

      {/* ─── Lacy Shell Hero (fancy particles + terminal) ──── */}

      <Composition
        id="LacyShell-Hero"
        component={LacyHero}
        durationInFrames={480}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          accentColor: "#c084fc",
          accentColor2: "#22c55e",
          backgroundColor: "#09090b",
        }}
      />

      {/* ─── Juno Demo — 3 aspect ratios ──────────────────── */}

      {/* 16:9 master (YouTube / reference) */}
      <Composition
        id="JunoDemo-Landscape"
        component={JunoDemo}
        durationInFrames={1410}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          showCaptions: false,
          captions: [],
          watermark: "DRAFT — not approved",
        }}
      />

      {/* 9:16 vertical — TikTok / Reels / Shorts, captions burned in */}
      <Composition
        id="JunoDemoVertical"
        component={JunoDemo}
        durationInFrames={1410}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          showCaptions: true,
          captions: junoCaptions,
          watermark: "DRAFT — not approved",
        }}
      />

      {/* 1:1 square — X / feed placements */}
      <Composition
        id="JunoDemoSquare"
        component={JunoDemo}
        durationInFrames={1410}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{
          showCaptions: false,
          captions: [],
          watermark: "DRAFT — not approved",
        }}
      />

      {/* ─── Three.js 3D Cube Grid ─────────────────────────── */}

      <Composition
        id="LacyShell-3D-Cubes"
        component={LacyThreeD}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          accentColor: "#c084fc",
          accentColor2: "#22c55e",
          backgroundColor: "#09090b",
          scene: "cubes" as const,
        }}
      />

      <Composition
        id="LacyShell-3D-Sphere"
        component={LacyThreeD}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          accentColor: "#c084fc",
          accentColor2: "#22c55e",
          backgroundColor: "#09090b",
          scene: "sphere" as const,
        }}
      />

      {/* ─── Canvas 2D Flow Field (generative art) ─────────── */}

      <Composition
        id="LacyShell-FlowField"
        component={LacyFlowField}
        durationInFrames={480}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          accentColor: "#c084fc",
          accentColor2: "#22c55e",
          backgroundColor: "#09090b",
        }}
      />

      {/* ─── SVG Morph (blobs + circuit nodes) ─────────────── */}

      <Composition
        id="LacyShell-SvgMorph"
        component={LacySvgMorph}
        durationInFrames={420}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          accentColor: "#c084fc",
          accentColor2: "#22c55e",
          backgroundColor: "#09090b",
        }}
      />

      {/* ─── Lacy Shell Videos ──────────────────────────────── */}

      <Composition
        id="LacyShell-Launch"
        component={ProductLaunch}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={lacyLaunchDefaults}
      />

      <Composition
        id="LacyShell-Features"
        component={FeatureShowcase}
        durationInFrames={420}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={lacyFeaturesDefaults}
      />

      <Composition
        id="LacyShell-Social"
        component={SocialProof}
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={lacySocialDefaults}
      />

      <Composition
        id="LacyShell-Demo"
        component={AppDemo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={lacyDemoDefaults}
      />

      {/* Social formats */}
      <Composition
        id="LacyShell-Launch-Square"
        component={ProductLaunch}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={lacyLaunchDefaults}
      />

      <Composition
        id="LacyShell-Launch-Vertical"
        component={ProductLaunch}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={lacyLaunchDefaults}
      />

      {/* ─── CrossOver Promo (3 aspect ratios) ─────────────── */}

      <Composition
        id="CrossOver-Promo-Vertical"
        component={CrossOverPromo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          accentColor: "#ff3a3a",
          backgroundColor: "#080808",
          ctaText: "Search 'CrossOver' on the Microsoft Store or grab it from GitHub.",
        }}
      />

      <Composition
        id="CrossOver-Promo-Landscape"
        component={CrossOverPromo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          accentColor: "#ff3a3a",
          backgroundColor: "#080808",
          ctaText: "Search 'CrossOver' on the Microsoft Store or grab it from GitHub.",
        }}
      />

      <Composition
        id="CrossOver-Promo-Square"
        component={CrossOverPromo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{
          accentColor: "#ff3a3a",
          backgroundColor: "#080808",
          ctaText: "Search 'CrossOver' on the Microsoft Store or grab it from GitHub.",
        }}
      />

      {/* ─── Generic Templates (for other projects) ─────────── */}

      <Composition
        id="ProductLaunch"
        component={ProductLaunch}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          productName: "Your Product",
          tagline: "The future of productivity",
          features: ["Lightning fast", "AI-powered", "Beautiful UI"],
          ctaText: "Try it free →",
          brandColor: palettes.devtools.primary,
          accentColor: palettes.devtools.accent,
          logoUrl: "",
          websiteUrl: "yourproduct.com",
          fontFamily: typography.heading.family,
          bodyFontFamily: typography.body.family,
        }}
      />

      <Composition
        id="FeatureShowcase"
        component={FeatureShowcase}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          productName: "Your Product",
          features: [
            { title: "Smart Dashboard", description: "Real-time analytics at your fingertips", icon: "📊" },
            { title: "AI Assistant", description: "Get intelligent suggestions automatically", icon: "🤖" },
            { title: "Team Collaboration", description: "Work together seamlessly in real-time", icon: "👥" },
          ],
          brandColor: palettes.devtools.primary,
          accentColor: palettes.devtools.accent,
        }}
      />

      <Composition
        id="SocialProof"
        component={SocialProof}
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          productName: "Your Product",
          stats: [
            { value: "10,000+", label: "Active Users" },
            { value: "99.9%", label: "Uptime" },
            { value: "4.9★", label: "Rating" },
          ],
          testimonial: {
            quote: "This completely transformed how our team works.",
            author: "Jane Smith",
            role: "CTO at TechCorp",
          },
          brandColor: palettes.devtools.accent,
        }}
      />

      <Composition
        id="AppDemo"
        component={AppDemo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          productName: "Your Product",
          tagline: "See it in action",
          screenshotUrl: "",
          steps: [
            { label: "Sign up in seconds", icon: "✨" },
            { label: "Connect your tools", icon: "🔗" },
            { label: "Watch the magic happen", icon: "🚀" },
          ],
          brandColor: palettes.devtools.primary,
          accentColor: palettes.devtools.accent,
        }}
      />
      {/* ─── Juno competitor-mirror ads (docs/juno-ads-campaign.json) ─── */}
      {ads.filter((ad) => ad.status === "ready").map((ad) => (
        <React.Fragment key={ad.id}>
          <Composition id={`JunoAd-${ad.id}-16x9`} component={JunoAd} durationInFrames={adDurationFrames(ad)} fps={adFps} width={1920} height={1080} defaultProps={{ ad }} />
          <Composition id={`JunoAd-${ad.id}-9x16`} component={JunoAd} durationInFrames={adDurationFrames(ad)} fps={adFps} width={1080} height={1920} defaultProps={{ ad }} />
        </React.Fragment>
      ))}
      {/* ─── Channel graphics (YouTube build videos) ─────────────── */}
      <KeepsakeGraphics />
      <ShipxGraphics />
      {/* ─── Juno docs clips (docs-clips/) ───────────────────────── */}
      <DocClipsRoot />
    </>
  );
};
