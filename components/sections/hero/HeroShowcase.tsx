"use client";
import { useEffect, useRef } from "react";
import { Tile } from "@/components/ui/Tile";
import { useDeck } from "@/hooks/useDeck";
import { gsap, reduced } from "@/lib/motion";
import { useCatalog } from "@/lib/content/CatalogContext";
import { liveHeroCards } from "./cards";
import { Hero } from "./Hero";
import { heroLayouts } from "./layouts";
import { Showcase } from "./Showcase";

/** Two screens that share one deck of cards, which travels from the first into the second. */
export function HeroShowcase() {
  const catalog = useCatalog();
  const intro = useRef({ enter: 0, spread: 0 });
  const deck = useDeck(heroLayouts, intro);

  useEffect(() => {
    if (reduced()) {
      Object.assign(intro.current, { enter: 1, spread: 1 });
      return;
    }
    const tl = gsap.timeline()
      .to(intro.current, { enter: 1, duration: 1.5, ease: "power3.out" }, 0.1)
      .to(intro.current, { spread: 1, duration: 1.1, ease: "power3.inOut" }, 1.35);
    return () => { tl.kill(); };
  }, []);

  return (
    <div ref={deck} className="deck" id="top">
      <Hero />
      <Showcase />
      <div className="deck-layer" aria-hidden="true">
        {liveHeroCards(catalog).map((c) => (
          <div className="deck-card square" key={c.item.name}>
            <Tile {...c} />
          </div>
        ))}
      </div>
    </div>
  );
}
