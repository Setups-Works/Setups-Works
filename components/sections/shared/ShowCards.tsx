"use client";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { TagList } from "@/components/ui/TagList";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";
import type { Action } from "@/types";

export type ShowCard = {
  key: string;
  name: string;
  label: string;
  text: string;
  logo: string;
  /** card colour, taken from the logo */
  color: string;
  tags?: string[];
  actions: Action[];
};

/** Large cards with a floating logo, in the two staggered columns of the client work layout. */
export function ShowCards({ id, cards }: { id?: string; cards: ShowCard[] }) {
  // on wide screens the right column drifts a little faster than the left
  const ref = useGsap<HTMLElement>((el) => {
    gsap.matchMedia().add("(min-width: 768px)", () => {
      gsap.fromTo(el.querySelector(".show-col.right"), { y: "6rem" }, { y: "-6rem", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
    });
  });
  return (
    <section ref={ref} className="section shows" id={id}>
      {[0, 1].map((column) => (
        <div className={column ? "show-col right" : "show-col"} key={column}>
          {cards.map((c, i) =>
            i % 2 === column ? (
              <Reveal as="article" className="show" key={c.key} y={90} style={{ background: c.color, order: i }}>
                <img className="show-ghost" src={c.logo} alt="" />
                <img className="show-logo" src={c.logo} alt="" />
                <div className="show-copy">
                  <small>{c.label}</small>
                  <h2>{c.name}</h2>
                  <p>{c.text}</p>
                  {c.tags && <TagList items={c.tags} />}
                  <div className="show-actions">
                    {c.actions.map((a, k) => (
                      <Button key={a.href} href={a.href} variant="light" className={k ? "ghost" : undefined}>{a.label}</Button>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null,
          )}
        </div>
      ))}
    </section>
  );
}
