import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface CharacterProps {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  action?: "idle" | "walk" | "attack" | "plead";
}

export const RavanaCharacter: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  action = "idle",
}) => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame * 0.1) * 3;
  const armAngle =
    action === "attack"
      ? interpolate(Math.sin(frame * 0.2), [-1, 1], [-35, 45])
      : Math.sin(frame * 0.08) * 6;

  return (
    <g
      transform={`translate(${x}, ${y + breath}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <path
        d="M-45,140 L-60,310 L60,310 L45,140 Z"
        fill="#5A1818"
        stroke="#2B0909"
        strokeWidth="3"
      />
      <path d="M-35,140 L0,310 L35,140 Z" fill="#D4A359" opacity="0.85" />
      <path
        d="M-55,20 C-65,70 -50,145 -45,145 L45,145 C50,145 65,70 55,20 Z"
        fill="#8C583A"
        stroke="#2E1A10"
        strokeWidth="3"
      />
      <path d="M-40,25 Q0,85 40,25" fill="none" stroke="#E6B84C" strokeWidth="8" />
      <path d="M-38,22 L35,140" stroke="#F4E3B2" strokeWidth="4" />

      <g transform={`translate(-55, 35) rotate(${-armAngle * 0.4})`}>
        <rect x="-14" y="0" width="24" height="95" rx="12" fill="#8C583A" />
        <circle cx="-2" cy="100" r="12" fill="#7A492E" />
      </g>

      <g transform={`translate(55, 35) rotate(${armAngle})`}>
        <rect x="-10" y="0" width="24" height="95" rx="12" fill="#8C583A" />
        <circle cx="2" cy="100" r="12" fill="#7A492E" />
        <path
          d="M2,95 L105,65 L115,72 L5,105 Z"
          fill="#D9E2EC"
          stroke="#486581"
          strokeWidth="2"
        />
        <rect x="-8" y="90" width="20" height="8" fill="#E6B84C" />
      </g>

      <ellipse cx="0" cy="-18" rx="28" ry="34" fill="#8C583A" stroke="#2E1A10" strokeWidth="2.5" />
      <path d="M-16,-10 Q0,-18 16,-10" stroke="#1C1917" strokeWidth="4" fill="none" />
      <circle cx="-10" cy="-24" r="3" fill="#FFF" />
      <circle cx="10" cy="-24" r="3" fill="#FFF" />
      <path
        d="M-28,-42 L-18,-95 L0,-115 L18,-95 L28,-42 Z"
        fill="#E6B84C"
        stroke="#784B0A"
        strokeWidth="2.5"
      />
    </g>
  );
};

export const KuberaCharacter: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  action = "idle",
}) => {
  const frame = useCurrentFrame();
  const walkOffset = action === "walk" ? Math.sin(frame * 0.25) * 8 : 0;

  return (
    <g
      transform={`translate(${x}, ${y + Math.abs(walkOffset) * 0.4}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <path
        d="M-48,135 L-55,300 L55,300 L48,135 Z"
        fill="#C88A2B"
        stroke="#5C3A08"
        strokeWidth="3"
      />
      <path
        d="M-58,20 C-70,75 -55,140 -48,140 L48,140 C55,140 70,75 58,20 Z"
        fill="#C9966B"
        stroke="#4A2E16"
        strokeWidth="3"
      />
      <path d="M-42,25 Q0,90 42,25" fill="none" stroke="#FFD166" strokeWidth="9" />
      <rect x="-70" y="30" width="22" height="90" rx="11" fill="#C9966B" />
      <rect x="48" y="30" width="22" height="90" rx="11" fill="#C9966B" />
      <ellipse cx="0" cy="-18" rx="28" ry="32" fill="#C9966B" stroke="#4A2E16" strokeWidth="2.5" />
      <path
        d="M-26,-40 L-14,-88 L0,-102 L14,-88 L26,-40 Z"
        fill="#FFD166"
        stroke="#784B0A"
        strokeWidth="2.5"
      />
    </g>
  );
};

export const MessengerCharacter: React.FC<CharacterProps> = ({ x, y, scale = 0.9 }) => {
  const frame = useCurrentFrame();
  const gesture = Math.sin(frame * 0.2) * 12;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-32,120 L-38,280 L38,280 L32,120 Z" fill="#3B5249" stroke="#1B2622" strokeWidth="2.5" />
      <path d="M-38,20 L-32,120 L32,120 L38,20 Z" fill="#B5835A" stroke="#3D2614" strokeWidth="2.5" />
      <g transform={`translate(35, 30) rotate(${-50 + gesture})`}>
        <rect x="0" y="-8" width="75" height="16" rx="8" fill="#B5835A" />
      </g>
      <ellipse cx="0" cy="-14" rx="22" ry="26" fill="#B5835A" />
      <path d="M-22,-25 Q0,-45 22,-25 Z" fill="#D4A359" />
    </g>
  );
};
