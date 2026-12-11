"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useGsap } from "@/hooks/useGsap";
import { gsap, reduced } from "@/lib/motion";
import { ProjectCard } from "./ProjectCard";
import { useCatalog } from "@/lib/content/CatalogContext";

const posters = ["#f29a0c", "#2f8f4e", "#e0457b", "#4a2fd0"];

/** Home page client work: two staggered columns, a shuffling stack and then a card per project. */
export function ProjectStory({ more = true }: { more?: boolean }) {
  const { projects } = useCatalog();
  // the columns favour these clients; any that have been removed are skipped
  const pick = (slugs: string[]) => slugs.map((slug) => projects.find((p) => p.slug === slug)).filter((p): p is (typeof projects)[number] => Boolean(p));
  // the first card on the left shuffles through these; each project also has its own card
  const stacked = projects.filter((p) => p.slug !== "falcon-logistics");
  const left = pick(["elephant-studio", "naturesjoy-store"]);
  const right = pick(["falcon-logistics", "ru-enterprises", "dragon-ryu-arts-academy"]);
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = stacked[top];

  useEffect(() => {
    if (paused || reduced()) return;
    const id = setInterval(() => setTop((t) => (t + 1) % stacked.length), 2600);
    return () => clearInterval(id);
  }, [paused]);

  const ref = useGsap<HTMLElement>((el) => {
    // each picture wipes up as its card arrives
    el.querySelectorAll(".story-art").forEach((art) => {
      gsap.fromTo(art,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: art, start: "top 82%", once: true } });
    });
    // on wide screens the right column drifts a little faster than the left
    gsap.matchMedia().add("(min-width: 768px)", () => {
      gsap.fromTo(".story-col.right", { y: "6rem" }, { y: "-6rem", ease: "none", scrollTrigger: { trigger: ".story-grid", start: "top bottom", end: "bottom top", scrub: 0.6 } });
    });
  });

  return (
    <section ref={ref} className="story">
      <SectionHeading titleAs={more ? "h2" : "h1"} eyebrow={<>CLIENT <em>WORK</em></>} title={["Every business", "has its own story"]} />

      <div className="story-grid">
        <div className="story-col">
          <Reveal className="story-card" y={90}>
            <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
              {current.url && (
                <a className="story-visit" href={current.url} target="_blank" rel="noreferrer">
                  <i>▶</i>Visit site
                </a>
              )}
              <button type="button" className="story-stack" aria-label="Next project" onClick={() => setTop((top + 1) % stacked.length)}>
                {stacked.map((p, i) => {
                  const depth = (i - top + stacked.length) % stacked.length;
                  return (
                    <motion.span
                      key={p.slug}
                      style={{ background: posters[i % posters.length], zIndex: stacked.length - depth }}
                      initial={false}
                      animate={{ x: `${depth * -1.4}rem`, y: `${depth * 1.2}rem`, rotate: depth * -6 + 3 }}
                      transition={{ type: "spring", stiffness: 160, damping: 18 }}
                    >
                      <b>{p.name}</b>
                      <Icon name={p.icon!} />
                      <small>{p.kind}</small>
                    </motion.span>
                  );
                })}
              </button>
              <Chip color="#1f26f0" style={{ right: "5rem", top: "4rem" }}>@{current.name.split(" ")[0]}</Chip>
              <div className="story-text" aria-live="polite">
                <h3>{current.name}</h3>
                <p>{current.summary}</p>
                <Button href={`/projects/${current.slug}`} variant="light">View project</Button>
              </div>
            </div>
          </Reveal>

          {left.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>

        <div className="story-col right">
          {right.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </div>

      {more && (
        <Reveal className="story-more">
          <Button href="/projects">All projects</Button>
        </Reveal>
      )}
    </section>
  );
}
