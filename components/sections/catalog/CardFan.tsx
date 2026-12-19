"use client";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Words, type Line } from "@/components/motion/Words";
import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Icon } from "@/components/ui/Icon";
import { useGsap } from "@/hooks/useGsap";
import { reduced, ScrollTrigger } from "@/lib/motion";

export type FanCard = {
  key: string;
  name: string;
  label: string;
  color: string;
  /** without a logo the card shows a stack icon (the "see all" card) */
  logo?: string;
  /** an initial or icon to show instead of a logo */
  art?: ReactNode;
  /** what clicking the front card opens */
  href: string;
  /** the button on the front card */
  action: { label: string; href: string };
};

type Props = {
  id: string;
  light?: boolean;
  tag: ReactNode;
  lines: Line[];
  intro: string;
  /** the two floating name tags */
  cursors: [string, string];
  cards: FanCard[];
  /** "h1" when the fan opens its own page */
  heading?: "h1" | "h2";
};

/** A heading over a fan of cards that you can drag or click to turn; dark by default. */
export function CardFan({ id, light, tag, lines, intro, cursors, cards, heading = "h2" }: Props) {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  // how far the fan is dragged past the active card, in cards (-0.5 … 0.5); null when not dragging
  const [drag, setDrag] = useState<number | null>(null);
  const grab = useRef({ x: 0, from: 0, down: false, moved: false });
  const fan = useRef<HTMLDivElement>(null);
  const shown = useInView(fan, { once: true, amount: 0.25 });

  useEffect(() => {
    if (!shown || paused || drag !== null || reduced()) return;
    const id = setInterval(() => setActive((a) => (a + 1) % cards.length), 3600);
    return () => clearInterval(id);
  }, [shown, paused, drag !== null]);

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    grab.current = { x: e.clientX, from: active, down: true, moved: false };
  };
  const move = (e: PointerEvent) => {
    const g = grab.current;
    if (!g.down) return;
    const dx = e.clientX - g.x;
    if (!g.moved) {
      if (Math.abs(dx) < 6) return;
      g.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId); // only once it is a drag, so clicks still land on the card
    }
    // 25.5rem is the distance between two cards
    const travel = dx / (25.5 * parseFloat(getComputedStyle(document.documentElement).fontSize));
    const steps = Math.round(travel);
    setActive((((g.from - steps) % cards.length) + cards.length) % cards.length);
    setDrag(travel - steps);
  };
  const up = () => {
    grab.current.down = false;
    // a short flick that did not reach halfway still turns one card
    if (drag !== null && Math.abs(drag) > 0.12 && active === grab.current.from) {
      setActive((active - Math.sign(drag) + cards.length) % cards.length);
    }
    setDrag(null);
  };

  // the menu turns light while this dark section is behind it
  const ref = useGsap<HTMLElement>((el) => {
    if (light) return;
    const nav = ScrollTrigger.create({
      trigger: el, start: "top 60px", end: "bottom 60px",
      toggleClass: { targets: document.documentElement, className: "nav-on-dark" },
    });
    return () => { nav.kill(); document.documentElement.classList.remove("nav-on-dark"); };
  });

  return (
    <section ref={ref} className={light ? "screen apps-fan-screen fan-light" : "screen apps-fan-screen apps-dark"} id={id}>
      <div className="stage">
        <div className="apps-head">
          <Reveal as="p" className="apps-tag">{tag}</Reveal>
          <Words as={heading} start="top 80%" lines={lines} />
          <Reveal as="p" className="apps-intro" delay={0.4}>{intro}</Reveal>
        </div>

        <div className="apps-cursor one" aria-hidden="true"><i /><span>{cursors[0]}</span></div>
        <div className="apps-cursor two" aria-hidden="true"><i /><span>{cursors[1]}</span></div>

        <div
          className="apps-fan" ref={fan}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // the click that ends a drag must not open or select a card
            if (grab.current.moved) { e.preventDefault(); e.stopPropagation(); grab.current.moved = false; }
          }}
        >
          {cards.map((c, i) => {
            // -2 … 2 for five cards (-1 … 1 for three), with the active card at 0
            const half = Math.floor(cards.length / 2);
            const slot = ((i - active + cards.length + half) % cards.length) - half;
            const far = Math.abs(slot);
            const at = slot + (drag ?? 0); // position while following the pointer
            const away = Math.abs(at);
            return (
              <motion.div
                key={c.key}
                className={`apps-card${slot ? "" : " front"}${c.logo || c.art ? "" : " all"}`}
                style={{ background: c.color, zIndex: 5 - far }}
                initial={{ x: "0rem", y: "40rem", rotate: 0, scale: 0.8, opacity: 0 }}
                animate={shown ? { x: `${at * 25.5 - Math.sign(at) * Math.max(away - 1, 0) * 3}rem`, y: `${away * away * 1.5 + away * 3}rem`, rotate: at * 5, scale: 1 - away * 0.03, opacity: 1 } : undefined}
                transition={drag === null ? { type: "spring", stiffness: 120, damping: 18, delay: far * 0.05 } : { type: "spring", stiffness: 500, damping: 42 }}
              >
                <h3>{c.name}</h3>
                <small>{c.label}</small>
                <span className="apps-art">{c.logo ? <img src={c.logo} alt="" /> : c.art ?? <Icon name="layers" />}</span>
                {slot === 0 ? (
                  <>
                    <AppLink className="apps-hit" href={c.href} aria-label={`About ${c.name}`} />
                    <AppLink className="apps-get" href={c.action.href}>{c.action.label}<i>↗</i></AppLink>
                  </>
                ) : (
                  <button type="button" className="apps-hit" aria-label={`Show ${c.name}`} onClick={() => setActive(i)} />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
