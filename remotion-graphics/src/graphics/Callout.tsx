import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../brand";
import { Card, Reveal } from "../components/Card";
import { progress } from "../components/anim";

export type CalloutProps = {
  label: string; // small heading, e.g. "REMEMBER", "THIS WEEK"
  text: string;
  highlight?: string; // words in `text` that get the orange underline
  side?: "left" | "right";
  seconds: number;
};

// A side callout for a key phrase, stat, or step. Sits in the open space
// beside Kris (left by default) and sweeps an orange underline under the
// highlighted words.
export const Callout: React.FC<CalloutProps> = ({ label, text, highlight, side = "left" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const vertical = height > width;
  const pos: React.CSSProperties = vertical
    ? { left: 70, right: 70, bottom: 470 }
    : { [side]: 110, top: 300, maxWidth: 720 };
  const idx = highlight ? text.indexOf(highlight) : -1;
  const before = idx >= 0 ? text.slice(0, idx) : text;
  const hit = idx >= 0 ? highlight! : "";
  const after = idx >= 0 ? text.slice(idx + hit.length) : "";
  const sweep = progress(frame, 12, 26);
  return (
    <AbsoluteFill>
      <Card
        frame={frame}
        duration={durationInFrames}
        slide={vertical ? "up" : side === "left" ? "right" : "left"}
        style={pos}
        padding="26px 42px 30px 42px"
      >
        <Reveal frame={frame} delay={1}>
          <div
            style={{
              display: "inline-block",
              fontFamily: FONTS.body,
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: 3.5,
              color: "white",
              background: COLORS.blue,
              borderRadius: 6,
              padding: "6px 14px 5px",
            }}
          >
            {label.toUpperCase()}
          </div>
        </Reveal>
        <Reveal frame={frame} delay={4}>
          <div style={{ fontFamily: FONTS.head, color: COLORS.text, fontSize: vertical ? 60 : 56, lineHeight: 1.22, marginTop: 14 }}>
            {before}
            {hit ? (
              <span
                style={{
                  color: COLORS.orange,
                  backgroundImage: `linear-gradient(${COLORS.orange}, ${COLORS.orange})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0 92%",
                  backgroundSize: `${sweep * 100}% 6px`,
                  paddingBottom: 4,
                }}
              >
                {hit}
              </span>
            ) : null}
            {after}
          </div>
        </Reveal>
      </Card>
    </AbsoluteFill>
  );
};
