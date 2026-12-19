"use client";
import { useState, type CSSProperties } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Chip } from "@/components/ui/Chip";
import { useGsap } from "@/hooks/useGsap";
import { gsap, reduced, ScrollTrigger } from "@/lib/motion";
import { useCatalog } from "@/lib/content/CatalogContext";

const chevron = (d: string) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d={d} />
  </svg>
);

/**
 * Home page banner, one product per slide: headline above, the product on its colour below.
 * The section is tall and its screen is sticky, so scrolling moves through the slides.
 */
export function ProductSpotlight() {
  const { products } = useCatalog();
  // OpenWidget AI comes first, straight after the hero cards
  const slides = [...products].sort((a, b) => Number(b.slug === "openwidget-ai") - Number(a.slug === "openwidget-ai")).map((p) => ({ ...p, href: `/products/${p.slug}` }));
  const [index, setIndex] = useState(0);
  const product = slides[index];
  const { headline, color, image } = product.banner;

  // Buttons scroll to the slide, so the scroll position stays the one thing that picks it.
  const go = (i: number) => {
    const next = (i + slides.length) % slides.length;
    const el = ref.current!;
    if (reduced()) return setIndex(next);
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + ((next + 0.5) / slides.length) * range, behavior: "smooth" });
  };

  // The animated boxes are never keyed, so changing slide does not replace what GSAP holds.
  const ref = useGsap<HTMLElement>((el) => {
    // scrolling through the section changes the slide and fills the active progress bar
    ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom bottom",
      onUpdate: ({ progress }) => {
        const at = Math.min(slides.length - 0.001, progress * slides.length);
        setIndex(Math.floor(at));
        el.style.setProperty("--fill", String(at % 1));
      },
    });

    // tied to the scroll position: the panel grows into place and the product rises inside it
    gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", end: "top 5%", scrub: 0.6 } })
      .fromTo(".spot-panel", { y: "10rem", scale: 0.84 }, { y: 0, scale: 1, ease: "none" }, 0)
      .fromTo(".spot-rise", { y: "22rem" }, { y: 0, ease: "none" }, 0);

    // played once as the section arrives
    const once = { trigger: el, start: "top 60%", once: true };
    gsap.fromTo(".spot-title",
      { opacity: 0, y: "4rem", filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.9, ease: "power3.out", scrollTrigger: once });
    gsap.fromTo(".spot-marks i, .spot-dots, .spot-open, .spot-arrows button",
      { opacity: 0, scale: 0.4 },
      { opacity: 1, scale: 1, clearProps: "transform,opacity", duration: 0.5, ease: "back.out(2)", stagger: 0.08, delay: 0.25, scrollTrigger: once });
  });

  return (
    <section
      ref={ref} className="spot" id="products" aria-roledescription="carousel" aria-label="Our products"
      style={{ "--panel": color, "--slides": slides.length } as CSSProperties}
    >
      <div className="screen spot-sticky">
        <div className="stage">
          <div className="spot-title" aria-live="polite">
            <div className="spot-head" key={product.slug}>
              <p className="eyebrow">{product.category.toUpperCase()} BY SETUPS WORKS</p>
              <h2><span>{headline[0]}</span> <span>{headline[1]}</span></h2>
            </div>
          </div>
          <Chip color="#1a1a1a" style={{ right: "15rem", top: "22.5rem" }} delay={0.3}>@{product.name}</Chip>

          <div className="spot-panel">
            <div className="spot-marks" aria-hidden="true"><i /><i /></div>
            <div className="spot-dots">
              {slides.map((p, i) => (
                <button key={p.slug} type="button" aria-label={p.name} aria-pressed={i === index} onClick={() => go(i)} />
              ))}
            </div>

            <div className="spot-rise">
              <div className="spot-visual" key={product.slug}>
                {image
                  ? <img className="spot-shot" src={image.src} alt={image.alt} />
                  : <img className="spot-logo" src={product.logo} alt={`${product.name} logo`} />}
              </div>
            </div>

            <AppLink className="spot-open" href={product.href}>View {product.name}</AppLink>
            <div className="spot-arrows">
              <button type="button" className="round" aria-label="Previous product" onClick={() => go(index - 1)}>{chevron("M15 5l-7 7 7 7")}</button>
              <button type="button" className="round" aria-label="Next product" onClick={() => go(index + 1)}>{chevron("M9 5l7 7-7 7")}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
