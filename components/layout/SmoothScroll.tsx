"use client";
import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, reduced, ScrollTrigger } from "@/lib/motion";

export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    // higher lerp = follows the wheel more closely, lower = glides longer
    const lenis = new Lenis({ lerp: 0.11, anchors: true, stopInertiaOnNavigate: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    // first in the frame, so everything drawn from the scroll position sees this frame's value
    gsap.ticker.add(raf, false, true);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  return null;
}
