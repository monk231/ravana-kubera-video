import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/NotoSansDevanagari";
import { HINDI_CAPTIONS } from "../subtitles";

const { fontFamily } = loadFont();

export const HindiCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const current = HINDI_CAPTIONS.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );

  if (!current) return null;

  const opacity = interpolate(
    frame,
    [current.startFrame, current.startFrame + 8, current.endFrame - 8, current.endFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const scale = interpolate(
    frame,
    [current.startFrame, current.startFrame + 10],
    [0.97, 1],
    { extrapolateRight: "clamp" }
  );

  const renderStyledText = (text: string, highlight?: string) => {
    if (!highlight || !text.includes(highlight)) return text;
    const parts = text.split(highlight);
    return (
      <>
        {parts[0]}
        <span style={{ color: "#FFD166" }}>{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 180,
        left: "6%",
        right: "6%",
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 44,
          fontWeight: 700,
          color: "#FFF8E7",
          textAlign: "center",
          lineHeight: 1.45,
          padding: "18px 28px",
          backgroundColor: "rgba(18, 12, 8, 0.78)",
          borderRadius: 16,
          border: "1px solid rgba(212, 163, 89, 0.4)",
          textShadow: "0px 3px 10px rgba(0,0,0,0.95)",
          maxWidth: "92%",
        }}
      >
        {renderStyledText(current.text, current.highlight)}
      </div>
    </div>
  );
};
