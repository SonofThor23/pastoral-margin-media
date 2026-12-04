import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../brand";
import { Card, Reveal } from "../components/Card";

export type LowerThirdProps = { name: string; title: string; seconds: number };

export const LowerThird: React.FC<LowerThirdProps> = ({ name, title }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const vertical = height > width;
  const pos: React.CSSProperties = vertical ? { left: 70, bottom: 470 } : { left: 110, bottom: 110 };
  return (
    <AbsoluteFill>
      <Card frame={frame} duration={durationInFrames} slide="right" style={pos} padding="24px 44px 26px 40px">
        <Reveal frame={frame} delay={2}>
          <div style={{ fontFamily: FONTS.head, color: COLORS.orange, fontSize: vertical ? 58 : 62, lineHeight: 1.1 }}>
            {name}
          </div>
        </Reveal>
        <Reveal frame={frame} delay={5}>
          <div
            style={{
              fontFamily: FONTS.body,
              fontWeight: 800,
              color: COLORS.text,
              fontSize: vertical ? 26 : 29,
              letterSpacing: 1.6,
              marginTop: 8,
              whiteSpace: "pre",
            }}
          >
            {title.toUpperCase()}
          </div>
        </Reveal>
      </Card>
    </AbsoluteFill>
  );
};
