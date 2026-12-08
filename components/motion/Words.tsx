"use client";
import type { ElementType, ReactNode } from "react";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";

type WordStyle = { color?: string; node?: ReactNode };
export type Line = string | { text: string; color?: string; words?: Record<string, WordStyle> };

type Props = {
  as?: ElementType;
  lines: Line[];
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
  /** a parent timeline animates the `.w` spans instead */
  manual?: boolean;
};

/** Headline whose words rise, un-blur and fade in one after another. */
export function Words({ as: Tag = "h2", lines, className = "", delay = 0, stagger = 0.11, start = "top 88%", manual = false }: Props) {
  const ref = useGsap<HTMLElement>((el) => {
    if (manual) return;
    gsap.fromTo(
      el.querySelectorAll(".w"),
      { opacity: 0, y: "0.35em", rotate: 5, filter: "blur(6px)" },
      {
        opacity: 1, y: 0, rotate: 0, filter: "blur(0px)",
        duration: 0.8, ease: "power3.out", stagger, delay,
        scrollTrigger: { trigger: el, start, once: true },
      }
    );
  });
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => {
        // `words` can recolour a single word, or swap it for an inline icon
        const { text, color, words = {} } = typeof line === "string" ? { text: line } : line;
        return (
          <span className="line" key={i} style={color ? { color } : undefined}>
            {text.split(" ").map((word, j) => (
              <span key={j}>
                <span className="w" style={words[word]?.color ? { color: words[word].color } : undefined}>{words[word]?.node ?? word}</span>{" "}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
