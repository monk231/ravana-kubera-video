import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const GoldenLankaEnv: React.FC<{ variant?: "day" | "sunset" | "dark" }> = ({
  variant = "day",
}) => {
  const frame = useCurrentFrame();
  const parallaxFar = interpolate(frame, [0, 300], [0, -30]);
  const parallaxMid = interpolate(frame, [0, 300], [0, -65]);

  const skyGradient =
    variant === "dark"
      ? ["#1A1412", "#3D1E16", "#6E351A"]
      : variant === "sunset"
      ? ["#2B1510", "#8C3B19", "#E08E36"]
      : ["#2E2114", "#785323", "#D9A043"];

  return (
    <g>
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyGradient[0]} />
          <stop offset="55%" stopColor={skyGradient[1]} />
          <stop offset="100%" stopColor={skyGradient[2]} />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill={`url(#sky-${variant})`} />

      {/* Far Mountains */}
      <g transform={`translate(${parallaxFar}, 0)`}>
        <path
          d="M-100,1320 L180,960 L480,1260 L780,890 L1180,1280 L1300,1320 Z"
          fill="#3A2818"
          opacity="0.75"
        />
      </g>

      {/* Golden Lanka Towers */}
      <g transform={`translate(${parallaxMid}, 0)`}>
        <path
          d="M160,1360 L160,920 L220,790 L280,920 L280,1360 Z"
          fill="#D4A359"
          stroke="#5C3A08"
          strokeWidth="3"
        />
        <path
          d="M380,1360 L380,820 L480,650 L580,820 L580,1360 Z"
          fill="#E6B84C"
          stroke="#5C3A08"
          strokeWidth="3"
        />
        <path
          d="M700,1360 L700,890 L770,740 L840,890 L840,1360 Z"
          fill="#C88A2B"
          stroke="#5C3A08"
          strokeWidth="3"
        />
      </g>

      {/* Ground */}
      <rect x="0" y="1350" width="1080" height="570" fill="#291B10" />
      <rect x="0" y="1350" width="1080" height="16" fill="#B88330" />
    </g>
  );
};
