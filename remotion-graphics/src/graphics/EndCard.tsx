import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../brand";
import { Reveal } from "../components/Card";
import { enter, progress } from "../components/anim";

export type EndCardProps = {
  heading: string; // "FREE BOOK"
  title: string; // "Get Ahead, Stay Ahead"
  tagline: string; // "Stop living sermon to sermon."
  url: string; // "pastoralmargin.com"
  watchNext: boolean; // dashed boxes for YouTube end screen elements (landscape only)
  seconds: number;
};

// Large frame brackets that draw in from the corners.
const FrameBrackets: React.FC<{ p: number; inset: number; arm: number; thick: number }> = ({ p, inset, arm, thick }) => {
  const len = arm * p;
  const b = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", background: COLORS.blue, ...s });
  return (
    <>
      <div style={b({ left: inset, top: inset, width: len, height: thick })} />
      <div style={b({ left: inset, top: inset, width: thick, height: len })} />
      <div style={b({ right: inset, bottom: inset, width: len, height: thick })} />
      <div style={b({ right: inset, bottom: inset, width: thick, height: len })} />
    </>
  );
};

const DashedBox: React.FC<{ frame: number; delay: number; style: React.CSSProperties }> = ({ frame, delay, style }) => {
  const p = progress(frame, delay, delay + 18);
  return (
    <div
      style={{
        position: "absolute",
        border: "4px dashed #c9cbcd",
        borderRadius: 18,
        opacity: p,
        transform: `scale(${0.94 + 0.06 * p})`,
        ...style,
      }}
    />
  );
};

const Book: React.FC<{ frame: number; height: number }> = ({ frame, height }) => {
  const s = enter(frame, 4, 14);
  const float = Math.sin(frame / 38) * 5;
  return (
    <Img
      src={staticFile("images/book-cover.png")}
      style={{
        height,
        borderRadius: 6,
        boxShadow: "0 30px 60px rgba(0,0,0,0.22), 0 6px 16px rgba(0,0,0,0.12)",
        transform: `translateY(${(1 - s) * 80 + float}px) rotate(${(1 - s) * -4}deg)`,
        opacity: Math.min(1, s * 1.5),
      }}
    />
  );
};

export const EndCard: React.FC<EndCardProps> = ({ heading, title, tagline, url, watchNext }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const fadeIn = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const bp = progress(frame, 2, 22);

  if (vertical) {
    return (
      <AbsoluteFill style={{ background: COLORS.offWhite, opacity: fadeIn, alignItems: "center" }}>
        <FrameBrackets p={bp} inset={60} arm={130} thick={14} />
        <div style={{ marginTop: 250 }}>
          <Book frame={frame} height={760} />
        </div>
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <Reveal frame={frame} delay={10}>
            <div style={{ fontFamily: FONTS.body, fontWeight: 900, color: COLORS.blue, fontSize: 40, letterSpacing: 7 }}>
              {heading.toUpperCase()}
            </div>
          </Reveal>
          <Reveal frame={frame} delay={14}>
            <div style={{ fontFamily: FONTS.head, color: COLORS.orange, fontSize: 92, lineHeight: 1.08, marginTop: 14 }}>
              {title}
            </div>
          </Reveal>
          <Reveal frame={frame} delay={20}>
            <div style={{ fontFamily: FONTS.body, fontWeight: 800, color: COLORS.text, fontSize: 54, marginTop: 34 }}>{url}</div>
          </Reveal>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: COLORS.offWhite, opacity: fadeIn }}>
      <FrameBrackets p={bp} inset={64} arm={110} thick={12} />
      <div style={{ position: "absolute", left: 185, top: 198 }}>
        <Book frame={frame} height={604} />
      </div>
      <div style={{ position: "absolute", left: 640, top: 250, width: 560 }}>
        <Reveal frame={frame} delay={12}>
          <div style={{ fontFamily: FONTS.body, fontWeight: 900, color: COLORS.blue, fontSize: 34, letterSpacing: 6 }}>
            {heading.toUpperCase()}
          </div>
        </Reveal>
        <Reveal frame={frame} delay={16}>
          <div style={{ fontFamily: FONTS.head, color: COLORS.orange, fontSize: 84, lineHeight: 1.05, marginTop: 18 }}>{title}</div>
        </Reveal>
        <Reveal frame={frame} delay={22}>
          <div style={{ fontFamily: FONTS.body, fontWeight: 500, color: COLORS.text, fontSize: 34, marginTop: 26 }}>{tagline}</div>
        </Reveal>
        <Reveal frame={frame} delay={27}>
          <div style={{ fontFamily: FONTS.body, fontWeight: 800, color: COLORS.text, fontSize: 44, marginTop: 34 }}>{url}</div>
        </Reveal>
      </div>
      <Reveal frame={frame} delay={30} style={{ position: "absolute", left: 196, top: 890 }}>
        <Img src={staticFile("images/pastoral-margin-wordmark-lockup.svg")} style={{ height: 60 }} />
      </Reveal>
      {watchNext ? (
        <>
          <Reveal frame={frame} delay={26} style={{ position: "absolute", left: 1254, top: 146 }}>
            <div style={{ fontFamily: FONTS.body, fontWeight: 900, color: COLORS.text, fontSize: 32, letterSpacing: 5 }}>WATCH NEXT</div>
          </Reveal>
          <DashedBox frame={frame} delay={30} style={{ left: 1254, top: 204, width: 562, height: 316 }} />
          <DashedBox frame={frame} delay={36} style={{ left: 1254, top: 582, width: 562, height: 316 }} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
