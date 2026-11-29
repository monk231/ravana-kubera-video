import React from "react";
import { useCurrentFrame } from "remotion";

export const PushpakaVimana: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const hoverY = Math.sin(frame * 0.09) * 12;

  return (
    <g transform={`translate(${x}, ${y + hoverY}) scale(${scale})`}>
      <ellipse cx="0" cy="10" rx="180" ry="65" fill="rgba(255, 209, 102, 0.18)" />
      <path
        d="M-150,20 Q-90,65 0,65 Q90,65 150,20 Q110,-5 0,-5 Q-110,-5 -150,20 Z"
        fill="#E6B84C"
        stroke="#784B0A"
        strokeWidth="3"
      />
      <rect x="-80" y="-55" width="12" height="55" fill="#D4A359" />
      <rect x="68" y="-55" width="12" height="55" fill="#D4A359" />
      <path
        d="M-100,-55 L0,-115 L100,-55 Z"
        fill="#8C2D19"
        stroke="#E6B84C"
        strokeWidth="3"
      />
      <circle cx="0" cy="-122" r="10" fill="#FFD166" />
    </g>
  );
};
