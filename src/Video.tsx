import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/NotoSansDevanagari";

const { fontFamily } = loadFont();

const HINDI_CAPTIONS = [
  {
    startFrame: 0,
    endFrame: 215,
    text: "रावण से पहले सोने की लंका पर किसका शासन था?",
    highlight: "सोने की लंका",
  },
  {
    startFrame: 216,
    endFrame: 473,
    text: "रावण के सौतेले भाई कुबेर लंका के राजा थे और पुष्पक विमान के स्वामी थे।",
    highlight: "कुबेर",
  },
  {
    startFrame: 474,
    endFrame: 734,
    text: "ब्रह्मा जी के वरदान के बाद रावण ने कुबेर से लंका छीनने की ठानी।",
    highlight: "रावण",
  },
  {
    startFrame: 735,
    endFrame: 1025,
    text: "कुबेर ने दूत भेजकर चेतावनी दी, पर रावण ने उसका वध कर दिया।",
    highlight: "चेतावनी",
  },
  {
    startFrame: 1026,
    endFrame: 1229,
    text: "अंततः कुबेर को अपनी प्रिय लंका छोड़कर जाना पड़ा।",
    highlight: "लंका छोड़कर",
  },
  {
    startFrame: 1230,
    endFrame: 1505,
    text: "रावण ने बलपूर्वक दिव्य पुष्पक विमान पर अधिकार कर लिया।",
    highlight: "पुष्पक विमान",
  },
  {
    startFrame: 1506,
    endFrame: 1694,
    text: "बाद में इसी विमान से प्रभु श्रीराम अयोध्या लौटे।",
    highlight: "प्रभु श्रीराम",
  },
];

const GoldenLankaEnv: React.FC<{ variant?: "day" | "sunset" | "dark" }> = ({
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
      <g transform={`translate(${parallaxFar}, 0)`}>
        <path
          d="M-100,1320 L180,960 L480,1260 L780,890 L1180,1280 L1300,1320 Z"
          fill="#3A2818"
          opacity="0.75"
        />
      </g>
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
      <rect x="0" y="1350" width="1080" height="570" fill="#291B10" />
      <rect x="0" y="1350" width="1080" height="16" fill="#B88330" />
    </g>
  );
};

const PushpakaVimana: React.FC<{ x: number; y: number; scale?: number }> = ({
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

interface CharacterProps {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  action?: "idle" | "walk" | "attack" | "plead";
}

const RavanaCharacter: React.FC<CharacterProps> = ({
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

const KuberaCharacter: React.FC<CharacterProps> = ({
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

const MessengerCharacter: React.FC<CharacterProps> = ({ x, y, scale = 0.9 }) => {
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

const HindiCaptions: React.FC = () => {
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

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const cameraScale = interpolate(frame % 250, [0, 250], [1, 1.06]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#120D0A" }}>
      <Audio src={staticFile("voiceover.mp3")} volume={1.0} />

      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <Sequence layout="none" from={0} durationInFrames={216}>
            <GoldenLankaEnv variant="day" />
            <RavanaCharacter x={540} y={1020} scale={1.3} />
          </Sequence>

          <Sequence layout="none" from={216} durationInFrames={258}>
            <GoldenLankaEnv variant="day" />
            <PushpakaVimana x={540} y={540} scale={1.15} />
            <KuberaCharacter x={540} y={1040} scale={1.25} />
          </Sequence>

          <Sequence layout="none" from={474} durationInFrames={261}>
            <GoldenLankaEnv variant="sunset" />
            <PushpakaVimana x={540} y={480} scale={1.1} />
            <RavanaCharacter x={320} y={1040} scale={1.2} action="attack" />
            <KuberaCharacter x={780} y={1050} scale={1.15} flip />
          </Sequence>

          <Sequence layout="none" from={735} durationInFrames={291}>
            <GoldenLankaEnv variant="dark" />
            <RavanaCharacter x={350} y={1040} scale={1.25} action="attack" />
            <MessengerCharacter x={750} y={1070} scale={1.15} />
          </Sequence>

          <Sequence layout="none" from={1026} durationInFrames={204}>
            <GoldenLankaEnv variant="sunset" />
            <KuberaCharacter
              x={interpolate(frame - 1026, [0, 204], [320, 820])}
              y={1050}
              scale={1.2}
              action="walk"
            />
          </Sequence>

          <Sequence layout="none" from={1230} durationInFrames={276}>
            <GoldenLankaEnv variant="day" />
            <PushpakaVimana
              x={interpolate(frame - 1230, [0, 276], [220, 860])}
              y={840}
              scale={1.45}
            />
          </Sequence>

          <Sequence layout="none" from={1506} durationInFrames={189}>
            <GoldenLankaEnv variant="sunset" />
            <PushpakaVimana x={540} y={840} scale={1.4} />
          </Sequence>
        </svg>
      </div>

      <HindiCaptions />
    </AbsoluteFill>
  );
};
