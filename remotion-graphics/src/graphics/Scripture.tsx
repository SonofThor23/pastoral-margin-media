import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../brand";
import { Card, Reveal } from "../components/Card";
import { progress } from "../components/anim";

export type ScriptureProps = {
  reference: string; // "Mark 1:35"
  text?: string; // optional verse text, quoted word for word from the ESV
  translation?: string; // "ESV"
  seconds: number;
};

// Top-right card, same spot as the old Scripture PNGs. With verse text the
// card grows and the words fade in one by one so a viewer can read along.
export const Scripture: React.FC<ScriptureProps> = ({ reference, text, translation = "ESV" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const vertical = height > width;
  const pos: React.CSSProperties = vertical
    ? { left: 70, right: 70, bottom: 470 }
    : { right: 77, top: 87, maxWidth: text ? 720 : 620 };
  const words = text ? text.split(" ") : [];
  const wordStart = 8;
  const perWord = Math.max(1.2, Math.min(4, (durationInFrames * 0.45) / Math.max(1, words.length)));
  return (
    <AbsoluteFill>
      <Card frame={frame} duration={durationInFrames} slide={vertical ? "up" : "left"} style={pos} padding="24px 40px 26px 40px">
        <Reveal frame={frame} delay={1}>
          <div style={{ fontFamily: FONTS.body, fontWeight: 900, color: COLORS.blue, fontSize: 24, letterSpacing: 4 }}>
            SCRIPTURE
          </div>
        </Reveal>
        <Reveal frame={frame} delay={4}>
          <div style={{ fontFamily: FONTS.head, color: COLORS.text, fontSize: text ? 54 : 60, lineHeight: 1.15, marginTop: 4 }}>
            {reference}
          </div>
        </Reveal>
        {text ? (
          <div
            style={{
              fontFamily: FONTS.body,
              fontWeight: 600,
              color: COLORS.text,
              fontSize: vertical ? 38 : 32,
              lineHeight: 1.38,
              marginTop: 12,
            }}
          >
            {words.map((w, i) => {
              const p = progress(frame, wordStart + i * perWord, wordStart + i * perWord + 8);
              return (
                <span key={i} style={{ opacity: 0.12 + 0.88 * p }}>
                  {w}{" "}
                </span>
              );
            })}
          </div>
        ) : null}
        <Reveal frame={frame} delay={7}>
          <div style={{ fontFamily: FONTS.body, fontWeight: 900, color: COLORS.orange, fontSize: 21, letterSpacing: 3, marginTop: 8 }}>
            {translation}
          </div>
        </Reveal>
      </Card>
    </AbsoluteFill>
  );
};
