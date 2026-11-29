import React from "react";
import { COLORS } from "../brand";

// The logo's two open corner brackets (top-left and bottom-right), drawn
// just outside a card. `p` (0..1) grows the arms from the corner.
export const Brackets: React.FC<{
  p: number;
  arm?: number;
  thick?: number;
  offset?: number;
  color?: string;
}> = ({ p, arm = 46, thick = 9, offset = 12, color = COLORS.blue }) => {
  const len = Math.max(0, arm * p);
  const bar = (style: React.CSSProperties): React.CSSProperties => ({
    position: "absolute",
    background: color,
    opacity: p > 0.01 ? 1 : 0,
    ...style,
  });
  return (
    <>
      <div style={bar({ left: -offset, top: -offset, width: len, height: thick })} />
      <div style={bar({ left: -offset, top: -offset, width: thick, height: len })} />
      <div style={bar({ right: -offset, bottom: -offset, width: len, height: thick })} />
      <div style={bar({ right: -offset, bottom: -offset, width: thick, height: len })} />
    </>
  );
};
