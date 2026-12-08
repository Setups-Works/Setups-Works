"use client";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wall } from "@/data/team";
import { brand } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/motion";
import { Portrait } from "./Portrait";
import { StarCard } from "./StarCard";

export function TeamWall() {
  // the one portrait that is currently enlarged, the centre card included
  const [active, setActive] = useState<string | null>(null);
  const onBig = (file: string, big: boolean) => setActive((now) => (big ? file : now === file ? null : now));
  const compact = useMediaQuery("(max-width: 767px)");

  // scrolling away or tapping elsewhere puts the open portrait back
  useEffect(() => {
    if (!active) return;
    const close = () => setActive(null);
    const outside = (e: PointerEvent) => !(e.target as Element).closest?.(".pic, .star-card") && close();
    window.addEventListener("scroll", close, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [active]);

  // the wall assembles: the centre card rises into its slot, the rest slide in from the sides
  const ref = useGsap((el) => {
    gsap.timeline({
      scrollTrigger: { trigger: el.querySelector(".wall-wrap"), start: "top bottom", end: "top 15%", scrub: true },
    })
      .fromTo(el.querySelector(".star"), { opacity: 0, y: "14rem" }, { opacity: 1, y: 0, ease: "power2.out" }, 0.2)
      .fromTo(el.querySelectorAll(".wall > .pic"), {
        opacity: 0,
        x: (_i: number, pic: HTMLElement) =>
          `${Math.sign(pic.offsetLeft + pic.offsetWidth / 2 - pic.parentElement!.clientWidth / 2) * 18}rem`,
        y: "14rem",
      }, { opacity: 1, x: 0, y: 0, ease: "power2.out", stagger: 0.012 }, 0.2);
  });

  return (
    <div ref={ref} className="wall-track">
      <header className="team-head">
        <SectionHeading
          eyebrow={<>THE PEOPLE <em>BEHIND IT</em></>}
          title={["Meet", "our team"]}
          body={`The people who design, build and support everything at ${brand}.`}
        />
      </header>
      <section className="screen wall-wrap">
        <div className="wall">
          {wall.map((item) => (
            <Portrait key={item[0]} item={item} big={active === item[0]} compact={compact} onBig={onBig} />
          ))}
          <StarCard big={active === "star"} compact={compact} onBig={onBig} />
        </div>
      </section>
    </div>
  );
}
