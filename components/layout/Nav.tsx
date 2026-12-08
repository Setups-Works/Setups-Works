"use client";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/data/site";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";

export function Nav() {
  const pathname = usePathname();
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  // choosing a link closes the phone menu
  useEffect(() => setOpen(false), [pathname]);
  const ref = useGsap<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll(".nav-item"), {
      opacity: 0, filter: "blur(8px)", y: -8, duration: 0.8, stagger: 0.07, clearProps: "all",
    });
  });
  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header ref={ref} className={open ? "nav open" : "nav"}>
      <AppLink href="/" className="brand nav-item">
        <Logo />
      </AppLink>
      <nav onMouseLeave={() => setHover(null)}>
        {nav.map((l) => (
          <AppLink
            key={l.label}
            href={l.href}
            className="nav-item"
            aria-current={current(l.href) ? "page" : undefined}
            onMouseEnter={() => setHover(l.label)}
          >
            {hover === l.label && (
              <motion.b layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            {current(l.href) && <i />}
            {l.label}
          </AppLink>
        ))}
      </nav>
      <div className="nav-actions nav-item">
        <Button href="/start-project" variant="dark">Start a project</Button>
        <button className="round menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
