"use client";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Icon } from "@/components/ui/Icon";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";
import { useCatalog } from "@/lib/content/CatalogContext";

// the list is laid out four times; the strip loops after two, so a half is always wider than the screen
const copies = [0, 1, 2, 3];
const SECONDS_PER_NAME = 4;

const chevron = (d: string) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** "Trusted by" strip: client names drifting sideways, with arrows to step along. */
export function ClientStrip() {
  const { projects } = useCatalog();
  const loop = useRef<gsap.core.Tween>(null);
  const ref = useGsap<HTMLElement>((el) => {
    const duration = projects.length * 2 * SECONDS_PER_NAME;
    loop.current = gsap.to(el.querySelector(".clients-track"), { xPercent: -50, duration, ease: "none", repeat: -1 });
    // start well into the loop so that stepping backwards has room
    loop.current.totalTime(duration * 100);
  });

  const step = (direction: number) => {
    const tween = loop.current;
    if (tween) gsap.to(tween, { totalTime: tween.totalTime() + direction * SECONDS_PER_NAME, duration: 0.6, ease: "power2.out", overwrite: true });
  };

  return (
    <section ref={ref} className="clients" aria-labelledby="clients-title">
      <Reveal className="clients-head">
        <div>
          <h2 id="clients-title">Trusted by <span>real businesses.</span></h2>
          <p>Shops, logistics, rentals and training: the clients we have designed and built for.</p>
        </div>
        <div className="clients-arrows">
          <button type="button" className="round" aria-label="Previous clients" onClick={() => step(-1)}>{chevron("M15 5l-7 7 7 7")}</button>
          <button type="button" className="round" aria-label="Next clients" onClick={() => step(1)}>{chevron("M9 5l7 7-7 7")}</button>
        </div>
      </Reveal>

      <div className="clients-window">
        <div className="clients-track">
          {copies.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}>
              {projects.map((p) => (
                <li key={p.slug}>
                  <AppLink href={`/projects/${p.slug}`} tabIndex={copy > 0 ? -1 : undefined}>
                    <Icon name={p.icon!} />
                    {p.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
