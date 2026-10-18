// Shared design tokens for the v2 homepage
export const INK = "#141413";
export const CREAM = "#141413"; // primary text colour (light theme)
export const CREAM_LIGHT = "#F3F0EE"; // cream, for text on ink surfaces
export const SPARK = "#FF3131";
export const SPARK_LIT = "#FF5B5B";
export const MUTE = "rgba(20,20,19,0.66)";
export const WHISPER = "rgba(20,20,19,0.45)";
export const HAIR = "rgba(20,20,19,0.12)";

export const CAL = "https://cal.com/finn-ap-media/groeigesprek";

export interface Reel {
  src: string;
  poster: string;
  handle: string;
}

// The 6 clips that actually render in the hero video wall (2 columns x 3 clips).
// Ordered so clients alternate both down each column and across the mobile strip.
export const HERO_LIVE: Reel[] = [
  { src: "/assets/reels/melissa-1.mp4", poster: "/assets/reels/poster-melissa-1.jpg", handle: "melissa" },
  { src: "/assets/reels/umitperformance-1.mp4", poster: "/assets/reels/poster-umitperformance-1.jpg", handle: "umitperformance" },
  { src: "/assets/reels/melissa-2.mp4", poster: "/assets/reels/poster-melissa-2.jpg", handle: "melissa" },
  { src: "/assets/reels/fitbyyoeri-1.mp4", poster: "/assets/reels/poster-fitbyyoeri-1.jpg", handle: "fitbyyoeri" },
  { src: "/assets/reels/melissa-3.mp4", poster: "/assets/reels/poster-melissa-3.jpg", handle: "melissa" },
  { src: "/assets/reels/umitperformance-2.mp4", poster: "/assets/reels/poster-umitperformance-2.jpg", handle: "umitperformance" },
];
