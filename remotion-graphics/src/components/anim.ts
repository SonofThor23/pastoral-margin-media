import { Easing, interpolate, spring } from "remotion";
import { FPS, IN_FRAMES, OUT_FRAMES } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 0 -> 1 spring that starts at `delay` frames.
export const enter = (frame: number, delay = 0, damping = 16) =>
  spring({ frame: frame - delay, fps: FPS, config: { damping, mass: 0.7, stiffness: 140 } });

// 1 while on screen, falling to 0 over the last OUT_FRAMES.
export const exit = (frame: number, duration: number) =>
  interpolate(frame, [duration - OUT_FRAMES, duration], [1, 0], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });

// Linear-ish 0 -> 1 progress between two frames.
export const progress = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

export { IN_FRAMES, OUT_FRAMES };
