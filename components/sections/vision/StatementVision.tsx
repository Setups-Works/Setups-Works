"use client";
import { useDeck } from "@/hooks/useDeck";
import { CardFace } from "./CardFace";
import { useCatalog } from "@/lib/content/CatalogContext";
import { liveGalleryCards } from "./cards";
import { galleryLayouts } from "./geometry";
import { Statement } from "./Statement";
import { useCardEntrance } from "./useCardEntrance";
import { useFolder } from "./useFolder";
import { Vision } from "./Vision";

/** The statement and the services folder share one deck of cards. */
export function StatementVision() {
  const catalog = useCatalog();
  const folder = useFolder();
  const deck = useDeck(galleryLayouts);
  const ref = useCardEntrance();

  return (
    <div ref={ref}>
      <div ref={deck} className="deck">
        <Statement />
        <Vision ref={folder} />
        <div className="deck-layer" aria-hidden="true">
          {liveGalleryCards(catalog).map((c) => (
            <div className="deck-card tall" key={c?.slug ?? "note"}>
              <CardFace service={c} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
