"use client";
import { IconDrop } from "@/components/motion/IconDrop";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { mailto } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";

const shapes: IconName[] = ["globe", "mobile", "spark", "nib", "cart", "megaphone", "users", "cloud", "code"];
const words = "Web apps · Mobile apps · AI products · UI/UX · E-commerce · CRM · SaaS · Custom software";

/** Closing call to action: scrolling services line and icons that drop into a pile. */
export function ContactBanner() {
  const ref = useGsap((el) => {
    gsap.to(el.querySelector(".ticker"), {
      xPercent: -45, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
    });
  });
  return (
    <section className="section">
      <div ref={ref}>
        <Reveal className="yellow" y={80} blur={0}>
          <div className="ticker">{words}</div>
          <div className="yellow-copy">
            <h2>Have something to build?</h2>
            <p>Tell us about it. A few lines are enough to start.</p>
            <Button href={mailto("New project")} variant="dark">Start a project</Button>
          </div>
          <IconDrop className="yellow-drop" icons={shapes.map((n) => <Icon key={n} name={n} />)} />
        </Reveal>
      </div>
    </section>
  );
}
