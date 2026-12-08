"use client";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";
import type { Service } from "@/types";

/** The service page header: its patterned artwork as one panel, the words on the left and the icons on the right. */
export function ServiceHero({ service, pattern, color }: { service: Service; pattern: string; color: string }) {
  const ref = useGsap<HTMLElement>((el) => {
    gsap.fromTo(el.querySelectorAll(".svc-tile"),
      { opacity: 0, y: "14rem", scale: 0.6 },
      { opacity: 1, y: 0, scale: 1, clearProps: "transform,opacity", duration: 0.9, ease: "back.out(1.6)", stagger: 0.14, delay: 0.3 });
  });
  return (
    <header ref={ref} className="section svc-hero">
      <div className={`service-art svc-panel art-${pattern}`} style={{ backgroundColor: color, "--panel-color": color } as React.CSSProperties}>
        <div className="svc-copy">
          <AppLink className="svc-back" href="/services">← All services</AppLink>
          <Reveal as="p" className="eyebrow">OUR SERVICE</Reveal>
          <Words as="h1" lines={[service.name, "for your business"]} />
          <Reveal as="p" className="svc-intro" delay={0.3}>{`${service.short} ${service.intro}`}</Reveal>
          <Reveal className="svc-actions" delay={0.45}>
            <Button href="#enquire" variant="light">Send an enquiry</Button>
            <Button href="/projects" variant="light" className="ghost">See projects</Button>
          </Reveal>
        </div>

        <div className="svc-art">
          <div className="svc-tiles" aria-hidden="true">
            {(["spark", "main", "layers"] as const).map((kind) => (
              <span className={`svc-tile ${kind}`} key={kind}>
                <b><Icon name={kind === "main" ? service.icon : kind} /></b>
              </span>
            ))}
          </div>
          <Chip color="#1f26f0" style={{ left: "2rem", top: "9rem" }}>@{service.includes[0].title}</Chip>
          <Chip color="#c2440c" style={{ right: "3rem", bottom: "9rem" }} delay={1.1} opposite>@{service.includes[2].title}</Chip>
        </div>
      </div>
    </header>
  );
}
