"use client";
import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { AppLink } from "./AppLink";

type Props = {
  children: ReactNode; color: string; style?: CSSProperties; delay?: number;
  /** start at the top of the float, so neighbouring bubbles move opposite ways */
  opposite?: boolean;
  /** pass to decide when the bubble shows; without it, it shows once scrolled into view */
  show?: boolean;
  /** makes the bubble a link */
  href?: string;
  className?: string;
};

/** Coloured @name bubble that springs in and then floats (Motion). */
export function Chip({ children, color, style, delay = 0.9, opposite, show, href, className = "" }: Props) {
  return (
    <motion.div
      className={`chip ${className}`.trim()}
      style={style}
      initial={{ scale: 0, opacity: 0 }}
      {...(show === undefined
        ? { whileInView: { scale: 1, opacity: 1 }, viewport: { once: true } }
        : { animate: { scale: show ? 1 : 0, opacity: show ? 1 : 0 } })}
      transition={{ type: "spring", stiffness: 380, damping: 18, delay: show === false ? 0 : delay }}
    >
      <motion.span
        style={{ "--chip": color } as CSSProperties}
        animate={{ y: opposite ? ["-1.2rem", "0rem", "-1.2rem"] : ["0rem", "-1.2rem", "0rem"], rotate: [0, -4, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        {href ? <AppLink href={href}>{children}</AppLink> : children}
      </motion.span>
    </motion.div>
  );
}
