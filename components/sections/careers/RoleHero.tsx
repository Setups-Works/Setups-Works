"use client";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import type { Role } from "@/data/careers";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";
import { ApplyFields } from "./ApplyForm";

/**
 * Header of a role page: the patterned panel of the service pages with the role's icon.
 * Any "Apply now" link on the page (href="#apply") turns this same panel into the application form.
 */
export function RoleHero({ role, pattern, color, open = true }: { role: Role; pattern: string; color: string; open?: boolean }) {
  const [applying, setApplying] = useState(false);
  const header = useRef<HTMLElement | null>(null);
  const ref = useGsap<HTMLElement>((el) => {
    header.current = el;
    gsap.fromTo(el.querySelectorAll(".svc-tile"),
      { opacity: 0, y: "14rem", scale: 0.6 },
      { opacity: 1, y: 0, scale: 1, clearProps: "transform,opacity", duration: 0.9, ease: "back.out(1.6)", stagger: 0.14, delay: 0.3 });
  });

  useEffect(() => {
    const open = () => {
      setApplying(true);
      header.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href="#apply"]');
      if (link) { e.preventDefault(); open(); }
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === "#apply") open();
    return () => document.removeEventListener("click", onClick);
  }, []);

  const panel = { backgroundColor: color, "--panel-color": color } as React.CSSProperties;

  if (applying) {
    return (
      <header ref={ref} className="section svc-hero">
        <div className={`service-art svc-panel apply-panel art-${pattern}`} style={panel}>
          <div className="apply-panel-head">
            <button type="button" className="svc-back" onClick={() => setApplying(false)}>← Back to the role</button>
            <p className="eyebrow">INTERNSHIP · 1 MONTH · UNPAID</p>
            <h1>Apply for the {role.title} internship</h1>
            <p>Fill in the form and we will email you back. It takes about five minutes.</p>
          </div>
          <div className="apply-panel-card enquiry-box">
            <ApplyFields role={role.slug} open={open} />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header ref={ref} className="section svc-hero">
      <div className={`service-art svc-panel art-${pattern}`} style={panel}>
        <div className="svc-copy">
          <AppLink className="svc-back" href="/careers">← All careers</AppLink>
          <Reveal as="p" className="eyebrow">INTERNSHIP · 1 MONTH · UNPAID</Reveal>
          <Words as="h1" lines={[role.title, "internship"]} />
          <Reveal as="p" className="svc-intro" delay={0.3}>{role.intro}</Reveal>
          <Reveal className="svc-actions" delay={0.45}>
            <Button href="#apply" variant="light">Apply now</Button>
            <Button href="#details" variant="light" className="ghost">Role details</Button>
          </Reveal>
        </div>
        <div className="svc-art">
          <div className="svc-tiles" aria-hidden="true">
            {(["spark", "main", "layers"] as const).map((kind) => (
              <span className={`svc-tile ${kind}`} key={kind}>
                <b><Icon name={kind === "main" ? role.icon : kind} /></b>
              </span>
            ))}
          </div>
          <Chip color="#1f26f0" style={{ left: "2rem", top: "9rem" }}>@Internship</Chip>
          <Chip color="#c2440c" style={{ right: "3rem", bottom: "9rem" }} delay={1.1} opposite>@1month</Chip>
        </div>
      </div>
    </header>
  );
}
