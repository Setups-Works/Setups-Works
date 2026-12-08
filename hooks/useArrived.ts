"use client";
import { useState } from "react";
import { useGsap } from "@/hooks/useGsap";
import { ScrollTrigger } from "@/lib/motion";

/**
 * True once the screen around the returned ref has scrolled fully into place, which is when the
 * travelling cards land on it. False again when you scroll back up.
 */
export function useArrived() {
  const [arrived, setArrived] = useState(false);
  const ref = useGsap<HTMLDivElement>((el) => {
    // a pinned screen is measured by its track
    const screen = el.closest(".vision-track") ?? el.closest("section");
    ScrollTrigger.create({
      trigger: screen, start: "top 4%", end: "max",
      onEnter: () => setArrived(true),
      onLeaveBack: () => setArrived(false),
    });
  });
  return [ref, arrived] as const;
}
