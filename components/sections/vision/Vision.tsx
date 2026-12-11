"use client";
import type { CSSProperties, Ref } from "react";
import { Words } from "@/components/motion/Words";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { MiniIcons } from "@/components/ui/MiniIcons";
import { useArrived } from "@/hooks/useArrived";
import { CardFace } from "./CardFace";
import { useCatalog } from "@/lib/content/CatalogContext";
import { galleryCards, liveGalleryCards } from "./cards";
import { Folder } from "./Folder";
import { stair } from "./geometry";
import { Pile } from "./Pile";

// one bubble per card, in galleryCards order
const bubbles = [
  ["Web", "#1257e0"], ["One team", "#1a1a1a"], ["Mobile", "#7a4be0"], ["AI", "#0f9d8a"],
  ["SaaS", "#4b52d6"], ["CRM", "#2f8f4e"], ["Store", "#f2a30b"],
];

/** Where a bubble rests on card `i`: stage rems on desktop (--x, --y), and the card's number for phones. */
function above(i: number) {
  const [x, y] = stair[i];
  // width not covered by the card before; the first sits right of centre to clear the logo
  const open = i ? (x - stair[i - 1][0]) / 10 : 5;
  return { "--x": `${69 + x / 10 + 10 - open / 2 - 4}rem`, "--y": `${42.5 + y / 10 - 11.75 - 4.4}rem`, "--i": i } as CSSProperties;
}

/** Tall track + sticky screen: it holds still while the folder assembles. */
export function Vision({ ref }: { ref: Ref<HTMLDivElement> }) {
  const catalog = useCatalog();
  const [chips, arrived] = useArrived();
  return (
    <div className="vision-track" ref={ref}>
      <span className="vision-anchor" id="services" />
      <section className="screen vision">
        <div className="stage">
          <div className="stair-chip" ref={chips}>
            {bubbles.map(([label, color], i) => (
              <Chip
                key={label} className="on-stair" color={color} style={above(i)} show={arrived} delay={i * 0.12} opposite={i % 2 === 1}
                href={galleryCards[i] ? `/services/${galleryCards[i].slug}` : "/about"}
              >
                {label}
              </Chip>
            ))}
          </div>
          <div className="vision-copy">
            <MiniIcons icons={["layers"]} className="start" reveal={false} />
            <Words className="h3 big" lines={["What we", "can build for you."]} manual />
            <Words as="p" className="body" lines={["Web and mobile apps, AI products, UI/UX design, e-commerce, digital marketing, CRM, SaaS and custom software."]} manual />
            <div className="buttons">
              <Button href="/services">All services</Button>
            </div>
          </div>
          <Pile />
          <Folder />
        </div>
        <div className="folder-window" aria-hidden="true">
          {liveGalleryCards(catalog).map((c) => (
            <div className="fcard" key={c?.slug ?? "note"}><CardFace service={c} /></div>
          ))}
        </div>
      </section>
    </div>
  );
}
