"use client";
import { motion } from "motion/react";
import { useState } from "react";
import type { WallItem } from "@/types";

type Props = {
  item: WallItem;
  big: boolean;
  compact: boolean;
  onBig: (file: string, big: boolean) => void;
};

/**
 * A wall portrait that grows while it is the active one (hover with a mouse, tap on touch).
 * On narrow screens it also travels to the middle of the wall, so it is never cut off at an edge.
 */
export function Portrait({ item: [file, left, top, width, height], big, compact, onBig }: Props) {
  const [liked, setLiked] = useState(false);
  // grow away from the screen edge so top and bottom rows stay in view
  const originY = compact ? "50%" : top < 20 ? "25%" : top > 50 ? "80%" : "50%";
  // wall centre is the centre of the featured card
  const travel = big && compact;
  const x = travel ? `${69 - (left + width / 2)}rem` : "0rem";
  const y = travel ? `${44.5 - (top + height / 2)}rem` : "0rem";
  return (
    <motion.div
      className="pic"
      style={{ left: `${left}rem`, top: `${top}rem`, width: `${width}rem`, height: `${height}rem` }}
      animate={{ zIndex: big ? 4 : 1 }}
      transition={{ zIndex: { duration: 0, delay: big ? 0 : 0.25 } }}
      onHoverStart={() => onBig(file, true)}
      onHoverEnd={() => onBig(file, false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && !(e.target as Element).closest(".like") && onBig(file, !big)}
    >
      <motion.div
        className="pic-card"
        style={{ originY }}
        animate={{ scale: big ? (compact ? 57 : 35.2) / width : 1, x, y }}
        transition={{ type: "spring", stiffness: 230, damping: 24 }}
      >
        <img src={`/wall/${file}.jpg`} alt="" />
        <motion.div className="pic-info" initial={false} animate={{ opacity: big ? 1 : 0 }} style={{ pointerEvents: big ? "auto" : "none" }}>
          <button className="like" tabIndex={-1} onClick={() => setLiked(!liked)} aria-pressed={liked}>
            {liked ? "♥ Liked" : "♡ Like"}
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
