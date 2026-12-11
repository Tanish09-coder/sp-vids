import React from "react";
import { SpecialityId, SURE_COLORS } from "./theme";

interface IconProps {
  size?: number;
  color?: string;
  secondaryColor?: string;
  strokeWidth?: number;
}

export const HeartIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.cyan,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 41C24 41 7 30.5 7 18.2C7 12.6 11.4 8.5 16.5 8.5C19.8 8.5 22.6 10.2 24 12.8C25.4 10.2 28.2 8.5 31.5 8.5C36.6 8.5 41 12.6 41 18.2C41 30.5 24 41 24 41Z"
      fill={`${color}18`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 22.5H17.5L20.5 16.5L24.5 28.5L27.5 22.5H36"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LungsIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.green,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 8V22M24 22L18 26M24 22L30 26"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M20.5 16.5C15 16.5 8.5 22.5 8.5 32.5C8.5 36.2 11 38.5 14.5 38.5C18 38.5 20.5 36 20.5 32V16.5Z"
      fill={`${color}18`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M27.5 16.5C33 16.5 39.5 22.5 39.5 32.5C39.5 36.2 37 38.5 33.5 38.5C30 38.5 27.5 36 27.5 32V16.5Z"
      fill={`${color}18`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BrainIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.blue,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 12V37"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M24 13C24 10 21 8 18 8C14.8 8 12.5 10.4 12.5 13.5C9.5 14.3 7.5 17 7.5 20.5C7.5 23 8.8 25.2 10.7 26.5C9.8 28 9.5 29.8 10 31.6C10.8 34.8 13.8 37 17.2 37C20.5 37 24 35 24 31.5"
      fill={`${color}16`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 13C24 10 27 8 30 8C33.2 8 35.5 10.4 35.5 13.5C38.5 14.3 40.5 17 40.5 20.5C40.5 23 39.2 25.2 37.3 26.5C38.2 28 38.5 29.8 38 31.6C37.2 34.8 34.2 37 30.8 37C27.5 37 24 35 24 31.5"
      fill={`${color}16`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 20.5C16.5 20.5 18 22 18 24M34 20.5C31.5 20.5 30 22 30 24M15.5 29.5C17.5 29.5 19.5 28.5 20.5 27M32.5 29.5C30.5 29.5 28.5 28.5 27.5 27"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const BoneIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.navy,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M15.8 36.2C13.6 38.4 10 38.2 8.2 36C6.7 34.2 6.8 31.5 8.5 29.8C6.8 28.1 6.7 25.4 8.2 23.6C10 21.4 13.4 21.3 15.5 23.2L26.8 11.9C24.9 9.8 25 6.4 27.2 4.6C29 3.1 31.7 3.2 33.4 4.9C35.1 3.2 37.8 3.1 39.6 4.6C41.8 6.4 42 10 39.8 12.2C38 14 35.1 14.1 33.1 12.6L21.8 23.9C23.3 25.9 23.2 28.8 21.4 30.6C19.6 32.4 17.5 34.5 15.8 36.2Z"
      transform="translate(-1 4) rotate(-8 24 24)"
      fill={`${color}14`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChildCareIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.greenFresh,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle
      cx="24"
      cy="14"
      r="6"
      fill={`${color}18`}
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <path
      d="M13 38V31C13 26.6 17.9 23 24 23C30.1 23 35 26.6 35 31V38"
      fill={`${color}14`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M21 13.5C21 12.2 22.3 11 24 11M24 29.5V35.5M21 32.5H27"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const StethoscopeIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.blue,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M14 9V19C14 24.5 18.5 29 24 29C29.5 29 34 24.5 34 19V9"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M11 9H17M31 9H37"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M24 29V33C24 36.9 27.1 40 31 40C34.9 40 38 36.9 38 33V27"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <circle
      cx="38"
      cy="24"
      r="3.5"
      fill={`${color}20`}
      stroke={color}
      strokeWidth={strokeWidth}
    />
  </svg>
);

export const GynaecologyIcon: React.FC<IconProps> = ({
  size = 48,
  color = SURE_COLORS.blue,
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle
      cx="24"
      cy="18"
      r="9.5"
      fill={`${color}18`}
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <path
      d="M24 27.5V40M18.5 34H29.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d="M24 14.5V21.5M20.5 18H27.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const SpecialityIcon: React.FC<{
  id: SpecialityId;
  size?: number;
  color?: string;
}> = ({ id, size = 40, color }) => {
  switch (id) {
    case "general":
      return <StethoscopeIcon size={size} color={color || SURE_COLORS.blue} />;
    case "cardiology":
      return <HeartIcon size={size} color={color || SURE_COLORS.cyan} />;
    case "paediatrics":
      return <ChildCareIcon size={size} color={color || SURE_COLORS.greenFresh} />;
    case "gynaecology":
      return <GynaecologyIcon size={size} color={color || SURE_COLORS.blue} />;
    case "orthopaedics":
      return <BoneIcon size={size} color={color || SURE_COLORS.navy} />;
    case "neurology":
      return <BrainIcon size={size} color={color || SURE_COLORS.cyan} />;
    case "pulmonology":
      return <LungsIcon size={size} color={color || SURE_COLORS.green} />;
  }
};
