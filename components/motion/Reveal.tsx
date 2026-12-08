"use client";
import type { ElementType, HTMLAttributes } from "react";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";

export type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  y?: number;
  delay?: number;
  stagger?: number;
  blur?: number;
  scale?: number;
};

/** Generic reveal for a block, or for its direct children when `stagger` is set. */
export function Reveal({ children, className = "", y = 40, delay = 0, stagger = 0, blur = 8, scale = 1, as: Tag = "div", ...rest }: RevealProps) {
  const ref = useGsap<HTMLElement>((el) => {
    gsap.fromTo(
      stagger ? el.children : el,
      { opacity: 0, y, scale, filter: `blur(${blur}px)` },
      {
        opacity: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter,transform,opacity",
        duration: 0.9, ease: "power3.out", delay, stagger,
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      }
    );
  });
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
