import React from "react";
import { COLORS } from "../brand";
import { Brackets } from "./Brackets";
import { enter, exit, progress } from "./anim";

export type Slide = "up" | "down" | "left" | "right";

// The off-white card with soft shadow and blue corner brackets that every
// overlay uses. Handles its own entrance and exit.
export const Card: React.FC<{
  frame: number;
  duration: number;
  slide?: Slide;
  style?: React.CSSProperties;
  padding?: string;
  radius?: number;
  bracketArm?: number;
  children: React.ReactNode;
}> = ({ frame, duration, slide = "up", style, padding = "26px 40px", radius = 16, bracketArm = 46, children }) => {
  const s = enter(frame);
  const out = exit(frame, duration);
  const dist = (1 - s) * 40 + (1 - out) * 16;
  const t = {
    up: `translateY(${dist}px)`,
    down: `translateY(${-dist}px)`,
    left: `translateX(${dist}px)`,
    right: `translateX(${-dist}px)`,
  }[slide];
  const bracketP = progress(frame, 6, 20) * out;
  return (
    <div
      style={{
        position: "absolute",
        opacity: Math.min(1, s * 1.4) * out,
        transform: `${t} scale(${0.96 + 0.04 * s})`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          background: COLORS.offWhite,
          borderRadius: radius,
          padding,
          boxShadow: "0 18px 40px rgba(0,0,0,0.28), 0 3px 10px rgba(0,0,0,0.12)",
        }}
      >
        {children}
        <Brackets p={bracketP} arm={bracketArm} />
      </div>
    </div>
  );
};

// Text that rises and un-blurs in after `delay` frames.
export const Reveal: React.FC<{ frame: number; delay: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  frame,
  delay,
  children,
  style,
}) => {
  const p = progress(frame, delay, delay + 12);
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)`, ...style }}>{children}</div>
  );
};
