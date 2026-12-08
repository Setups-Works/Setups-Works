"use client";
import { useDeck } from "@/hooks/useDeck";
import { CardFace } from "./CardFace";
import { galleryCards } from "./cards";
import { galleryLayouts } from "./geometry";
import { Statement } from "./Statement";
import { useCardEntrance } from "./useCardEntrance";
import { useFolder } from "./useFolder";
import { Vision } from "./Vision";

/** The statement and the services folder share one deck of cards. */
export function StatementVision() {
  const folder = useFolder();
  const deck = useDeck(galleryLayouts);
  const ref = useCardEntrance();

  return (
    <div ref={ref}>
      <div ref={deck} className="deck">
        <Statement />
        <Vision ref={folder} />
        <div className="deck-layer" aria-hidden="true">
          {galleryCards.map((c) => (
            <div className="deck-card tall" key={c?.slug ?? "note"}>
              <CardFace service={c} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
