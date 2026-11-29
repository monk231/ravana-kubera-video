import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { GoldenLankaEnv } from "./components/Environments";
import {
  KuberaCharacter,
  MessengerCharacter,
  RavanaCharacter,
} from "./components/Characters";
import { PushpakaVimana } from "./components/PushpakaVimana";
import { HindiCaptions } from "./components/HindiCaptions";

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
          {/* Scene 1: Ravana Intro */}
          <Sequence from={0} durationInFrames={216}>
            <GoldenLankaEnv variant="day" />
            <RavanaCharacter x={540} y={1020} scale={1.3} />
          </Sequence>

          {/* Scene 2: Kubera & Pushpaka Vimana */}
          <Sequence from={216} durationInFrames={258}>
            <GoldenLankaEnv variant="day" />
            <PushpakaVimana x={540} y={540} scale={1.15} />
            <KuberaCharacter x={540} y={1040} scale={1.25} />
          </Sequence>

          {/* Scene 3: Ravana Confronts Kubera */}
          <Sequence from={474} durationInFrames={261}>
            <GoldenLankaEnv variant="sunset" />
            <PushpakaVimana x={540} y={480} scale={1.1} />
            <RavanaCharacter x={320} y={1040} scale={1.2} action="attack" />
            <KuberaCharacter x={780} y={1050} scale={1.15} flip />
          </Sequence>

          {/* Scene 4: Ravana & Messenger */}
          <Sequence from={735} durationInFrames={291}>
            <GoldenLankaEnv variant="dark" />
            <RavanaCharacter x={350} y={1040} scale={1.25} action="attack" />
            <MessengerCharacter x={750} y={1070} scale={1.15} />
          </Sequence>

          {/* Scene 5: Kubera Walks Away */}
          <Sequence from={1026} durationInFrames={204}>
            <GoldenLankaEnv variant="sunset" />
            <KuberaCharacter
              x={interpolate(frame - 1026, [0, 204], [320, 820])}
              y={1050}
              scale={1.2}
              action="walk"
            />
          </Sequence>

          {/* Scene 6: Pushpaka Vimana Flying Across */}
          <Sequence from={1230} durationInFrames={276}>
            <GoldenLankaEnv variant="day" />
            <PushpakaVimana
              x={interpolate(frame - 1230, [0, 276], [220, 860])}
              y={840}
              scale={1.45}
            />
          </Sequence>

          {/* Scene 7: Finale Pushpaka Vimana */}
          <Sequence from={1506} durationInFrames={189}>
            <GoldenLankaEnv variant="sunset" />
            <PushpakaVimana x={540} y={840} scale={1.4} />
          </Sequence>
        </svg>
      </div>

      <HindiCaptions />
    </AbsoluteFill>
  );
};
