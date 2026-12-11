"use client";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { serviceArt } from "@/data/services";
import { useDragScroll } from "@/hooks/useDragScroll";
import { useCatalog } from "@/lib/content/CatalogContext";

const chevron = (d: string) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Home page services: copy and arrows on the left, a sideways row of square tiles on the right (drag, swipe or arrows). */
export function ServiceCarousel() {
  const { services } = useCatalog();
  const track = useRef<HTMLDivElement>(null);
  const dragging = useDragScroll(track, ".service-item");
  // `at` is how far along the row we are (0 to 1); `size` is the share of it on screen
  const [{ at, size }, setScroll] = useState({ at: 0, size: 0.4 });

  const measure = () => {
    const el = track.current!;
    const range = el.scrollWidth - el.clientWidth;
    setScroll({ at: range > 0 ? Math.min(1, el.scrollLeft / range) : 0, size: el.clientWidth / el.scrollWidth });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const step = (direction: number) => {
    const el = track.current!;
    const [first, second] = el.querySelectorAll<HTMLElement>(".service-item");
    el.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior: "smooth" });
  };

  return (
    <section className="carousel" id="all-services" aria-roledescription="carousel" aria-labelledby="services-title">
      <Reveal className="carousel-copy">
        <p className="eyebrow">HOW WE <span>CAN HELP</span></p>
        <h2 id="services-title">Services for<br />your business</h2>
        <p>From a first website to a full product, we design it, build it and look after it with you.</p>
      </Reveal>

      <div className="carousel-all">
        <Button href="/services" variant="pink">View All</Button>
      </div>

      <div className="carousel-track" ref={track} onScroll={measure} {...dragging}>
        <Reveal className="carousel-row" stagger={0.08} y={60}>
          {services.map((s, i) => {
            const [pattern, color] = serviceArt[i % serviceArt.length];
            return (
              <AppLink className="service-item" key={s.slug} href={`/services/${s.slug}`}>
                <span className={`service-art art-${pattern}`} style={{ backgroundColor: color }}>
                  <i><Icon name={s.icon} /></i>
                </span>
                <b>{s.name}</b>
              </AppLink>
            );
          })}
        </Reveal>
      </div>

      <div className="carousel-arrows">
        <button type="button" className="round" aria-label="Previous services" disabled={at <= 0.01} onClick={() => step(-1)}>{chevron("M15 5l-7 7 7 7")}</button>
        <button type="button" className="round" aria-label="Next services" disabled={at >= 0.99} onClick={() => step(1)}>{chevron("M9 5l7 7-7 7")}</button>
      </div>

      <div className="carousel-bar" aria-hidden="true">
        <i style={{ width: `${size * 100}%`, left: `${at * (1 - size) * 100}%` }} />
      </div>
    </section>
  );
}
