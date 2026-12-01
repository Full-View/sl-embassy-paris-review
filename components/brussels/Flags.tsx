import type { ReactNode } from "react";

/** Simplified national flags (3:2) for the accreditation cards. */

function FlagSvg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 60 40" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

export function BelgiumFlag({ label }: { label: string }) {
  return (
    <FlagSvg label={label}>
      <rect width="20" height="40" fill="#1A1A1A" />
      <rect x="20" width="20" height="40" fill="#FDDA24" />
      <rect x="40" width="20" height="40" fill="#EF3340" />
    </FlagSvg>
  );
}

// Twelve five-pointed stars on a circle, as in the original draft.
const EU_STARS = [
  "42.00,17.70 42.54,19.26 44.19,19.29 42.87,20.28 43.35,21.86 42.00,20.92 40.65,21.86 41.13,20.28 39.81,19.29 41.46,19.26",
  "40.39,23.70 40.93,25.26 42.58,25.29 41.27,26.28 41.74,27.86 40.39,26.92 39.04,27.86 39.52,26.28 38.20,25.29 39.85,25.26",
  "36.00,28.09 36.54,29.65 38.19,29.68 36.87,30.68 37.35,32.25 36.00,31.31 34.65,32.25 35.13,30.68 33.81,29.68 35.46,29.65",
  "30.00,29.70 30.54,31.26 32.19,31.29 30.87,32.28 31.35,33.86 30.00,32.92 28.65,33.86 29.13,32.28 27.81,31.29 29.46,31.26",
  "24.00,28.09 24.54,29.65 26.19,29.68 24.87,30.68 25.35,32.25 24.00,31.31 22.65,32.25 23.13,30.68 21.81,29.68 23.46,29.65",
  "19.61,23.70 20.15,25.26 21.80,25.29 20.48,26.28 20.96,27.86 19.61,26.92 18.26,27.86 18.73,26.28 17.42,25.29 19.07,25.26",
  "18.00,17.70 18.54,19.26 20.19,19.29 18.87,20.28 19.35,21.86 18.00,20.92 16.65,21.86 17.13,20.28 15.81,19.29 17.46,19.26",
  "19.61,11.70 20.15,13.26 21.80,13.29 20.48,14.28 20.96,15.86 19.61,14.92 18.26,15.86 18.73,14.28 17.42,13.29 19.07,13.26",
  "24.00,7.31 24.54,8.86 26.19,8.90 24.87,9.89 25.35,11.47 24.00,10.53 22.65,11.47 23.13,9.89 21.81,8.90 23.46,8.86",
  "30.00,5.70 30.54,7.26 32.19,7.29 30.87,8.28 31.35,9.86 30.00,8.92 28.65,9.86 29.13,8.28 27.81,7.29 29.46,7.26",
  "36.00,7.31 36.54,8.86 38.19,8.90 36.87,9.89 37.35,11.47 36.00,10.53 34.65,11.47 35.13,9.89 33.81,8.90 35.46,8.86",
  "40.39,11.70 40.93,13.26 42.58,13.29 41.27,14.28 41.74,15.86 40.39,14.92 39.04,15.86 39.52,14.28 38.20,13.29 39.85,13.26",
];

export function EuFlag({ label }: { label: string }) {
  return (
    <FlagSvg label={label}>
      <rect width="60" height="40" fill="#003399" />
      {EU_STARS.map((points) => (
        <polygon key={points} points={points} fill="#FFCC00" />
      ))}
    </FlagSvg>
  );
}

export function NetherlandsFlag({ label }: { label: string }) {
  return (
    <FlagSvg label={label}>
      <rect width="60" height="40" fill="#21468B" />
      <rect width="60" height="26.67" fill="#FFFFFF" />
      <rect width="60" height="13.33" fill="#AE1C28" />
    </FlagSvg>
  );
}

export function LuxembourgFlag({ label }: { label: string }) {
  return (
    <FlagSvg label={label}>
      <rect width="60" height="40" fill="#00A1DE" />
      <rect width="60" height="26.67" fill="#FFFFFF" />
      <rect width="60" height="13.33" fill="#ED2939" />
    </FlagSvg>
  );
}

export function GreeceFlag({ label }: { label: string }) {
  return (
    <FlagSvg label={label}>
      <rect width="60" height="40" fill="#0D5EAF" />
      <rect y="4.444" width="60" height="4.444" fill="#FFFFFF" />
      <rect y="13.333" width="60" height="4.444" fill="#FFFFFF" />
      <rect y="22.222" width="60" height="4.444" fill="#FFFFFF" />
      <rect y="31.111" width="60" height="4.444" fill="#FFFFFF" />
      <rect width="22.222" height="22.222" fill="#0D5EAF" />
      <rect y="8.889" width="22.222" height="4.444" fill="#FFFFFF" />
      <rect x="8.889" width="4.444" height="22.222" fill="#FFFFFF" />
    </FlagSvg>
  );
}

function Key({ color, angle }: { color: string; angle: number }) {
  return (
    <g
      transform={`translate(45 20) scale(.82) translate(-45 -20) rotate(${angle} 45 20)`}
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <circle cx="45" cy="9" r="3" />
      <line x1="45" y1="12" x2="45" y2="31" />
      <line x1="45" y1="27" x2="48.5" y2="27" />
      <line x1="45" y1="30" x2="48.5" y2="30" />
    </g>
  );
}

export function HolySeeFlag({ label }: { label: string }) {
  return (
    <FlagSvg label={label}>
      <rect width="30" height="40" fill="#FFE000" />
      <rect x="30" width="30" height="40" fill="#FFFFFF" />
      <Key color="#C9A227" angle={-35} />
      <Key color="#9AA0A6" angle={35} />
    </FlagSvg>
  );
}
