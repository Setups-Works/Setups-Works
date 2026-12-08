"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { brand } from "@/data/site";

type Props = { big: boolean; compact: boolean; onBig: (file: string, big: boolean) => void };

/** The featured portrait in the middle of the wall. */
export function StarCard({ big, compact, onBig }: Props) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="star">
      <motion.div
        className="star-card"
        // the same size as its neighbours until it is the one being looked at
        animate={{ scale: big ? (compact ? 57 / 35.2 : 1) : 0.54 }}
        initial={{ scale: 0.54 }}
        onHoverStart={() => onBig("star", true)}
        onHoverEnd={() => onBig("star", false)}
        onPointerUp={(e) => e.pointerType !== "mouse" && !(e.target as Element).closest(".like") && onBig("star", !big)}
        transition={{ type: "spring", stiffness: 230, damping: 24 }}
      >
        <img src="/wall/star.jpg" alt="Featured team portrait" />
        <motion.button className="like" onClick={() => setLiked(!liked)} aria-pressed={liked} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}>
          {liked ? "♥ Liked" : "♡ Like"}
        </motion.button>
        <AnimatePresence>
          {liked && (
            <motion.span className="heart" initial={{ scale: 0, opacity: 1, y: 0 }} animate={{ scale: 2.4, opacity: 0, y: -90 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
              ♥
            </motion.span>
          )}
        </AnimatePresence>
        <Chip color="#c2440c" style={{ left: "1.5rem", top: "7rem" }}>@team</Chip>
        <span className="who"><img src="/wall/b4.jpg" alt="" /><span>Our team<small>from {brand}</small></span></span>
      </motion.div>
    </div>
  );
}
