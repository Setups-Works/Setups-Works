"use client";
import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, reduced, ScrollTrigger } from "@/lib/motion";

export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    // higher lerp = follows the wheel more closely, lower = glides longer
    // syncTouch brings the same eased glide to phones and tablets (touch otherwise uses raw native scroll)
    const lenis = new Lenis({
      lerp: 0.11,
      anchors: true,
      stopInertiaOnNavigate: true,
      syncTouch: true,
      syncTouchLerp: 0.085,
      touchInertiaExponent: 1.8,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    // first in the frame, so everything drawn from the scroll position sees this frame's value
    gsap.ticker.add(raf, false, true);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  return null;
}
