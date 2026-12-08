"use client";
import { useGsap } from "@/hooks/useGsap";
import { designUnit, gsap, isMobile } from "@/lib/motion";
import { fan, lift, upright } from "./geometry";

/**
 * The deck holds the cards in the fanned layout, so the entrance is an offset on each card's
 * content: tiny and low, up into an upright stack, then released into the fan.
 */
export function useCardEntrance() {
  return useGsap((el) => {
    const { k, s } = lift(isMobile());
    const unit = designUnit();
    const intro = gsap.timeline({
      scrollTrigger: { trigger: el.querySelector(".statement"), start: "top 55%", once: true },
    });
    el.querySelectorAll(".deck-card > *").forEach((face, i) => {
      const f = fan(i), u = upright(i);
      const turn = (-f.r * Math.PI) / 180;
      // screen offset -> the rotated, scaled space inside the card
      const local = (x: number, y: number) => ({
        x: ((x * Math.cos(turn) - y * Math.sin(turn)) * k * unit) / s,
        y: ((x * Math.sin(turn) + y * Math.cos(turn)) * k * unit) / s,
      });
      const rotation = u.r - f.r;
      intro
        .fromTo(face,
          { ...local(u.x - f.x + 20, u.y - f.y + 230), rotation, scale: 0.06, opacity: 0 },
          { ...local(u.x - f.x, u.y - f.y), rotation, scale: 1, opacity: 1, duration: 0.65, ease: "power3.out" },
          i * 0.11)
        .to(face, { x: 0, y: 0, rotation: 0, duration: 0.75, ease: "power2.inOut" }, 1.4);
    });
  });
}
