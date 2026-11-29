import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../brand";
import { Card } from "../components/Card";
import { enter, progress } from "../components/anim";

export type PointTitleProps = {
  text: string; // taken from the blog heading
  number?: number; // optional: 1, 2, 3 for numbered points
  seconds: number;
};

// Bottom-center Point card. Words land one after another; a numbered point
// gets an orange badge that pops in first.
export const PointTitle: React.FC<PointTitleProps> = ({ text, number }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const vertical = height > width;
  const pos: React.CSSProperties = vertical
    ? { position: "absolute", left: 70, right: 70, bottom: 470, display: "flex", justifyContent: "center" }
    : { position: "absolute", left: 0, right: 0, bottom: 60, display: "flex", justifyContent: "center" };
  const words = text.split(" ");
  const badge = enter(frame, 1, 10);
  const fontSize = vertical ? 60 : 64;
  return (
    <AbsoluteFill>
      <div style={pos}>
        <Card
          frame={frame}
          duration={durationInFrames}
          style={{ position: "relative" }}
          padding={number ? "22px 46px 24px 30px" : "22px 46px 24px 46px"}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26, maxWidth: vertical ? 860 : 1340 }}>
            {number ? (
              <div
                style={{
                  flex: "0 0 auto",
                  width: 84,
                  height: 84,
                  borderRadius: 42,
                  background: COLORS.orange,
                  color: "white",
                  fontFamily: FONTS.body,
                  fontWeight: 900,
                  fontSize: 50,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${badge})`,
                }}
              >
                <span style={{ marginTop: -2 }}>{number}</span>
              </div>
            ) : null}
            <div
              style={{
                fontFamily: FONTS.body,
                fontWeight: 800,
                color: COLORS.text,
                fontSize,
                lineHeight: 1.18,
                textAlign: number ? "left" : "center",
              }}
            >
              {words.map((w, i) => {
                const p = progress(frame, 2 + i * 2, 2 + i * 2 + 9);
                return (
                  <span
                    key={i}
                    style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 18}px)`, whiteSpace: "pre" }}
                  >
                    {w}
                    {i < words.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};
