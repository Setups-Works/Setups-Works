import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isMobile = () => window.innerWidth < 768;

/** Pixels per design pixel (the root font size is 10 design pixels). */
export const designUnit = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 10;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export { gsap, ScrollTrigger };
