// Pastoral Margin brand values (style guide, 2026-11-04) and the layout of the
// current vlog kit PNGs, so the animated versions sit where the old ones did.
export const COLORS = {
  blue: "#2a78d6",
  orange: "#eb6834",
  offWhite: "#f9f9f7",
  text: "#3b3f45",
  muted: "#6b6f75",
  bookRed: "#e34948",
};

// Marcellus is the face used on the current kit cards (an Optima-like roman);
// Nunito Sans stands in for Avenir Next.
export const FONTS = {
  head: "Marcellus, Optima, serif",
  body: "'Nunito Sans', 'Avenir Next', sans-serif",
};

// Vertical (Shorts/Reels): cards sit in the band above the platform captions
// (bottom 470 px), below Kris's face, clear of the mid title box after 7 s.
export const FPS = 30;

export type Format = "landscape" | "vertical";

export const SIZE: Record<Format, { width: number; height: number }> = {
  landscape: { width: 1920, height: 1080 },
  vertical: { width: 1080, height: 1920 },
};

// Shared timing, in frames at 30 fps.
export const IN_FRAMES = 15; // 0.5 s entrance
export const OUT_FRAMES = 10; // about 0.33 s exit, close to the old 0.3 s fade
