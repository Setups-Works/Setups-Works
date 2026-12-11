"use client";
import { useEffect, useRef, useState } from "react";

/** Jump links that follow the reader: the section in view is highlighted and kept in sight in the bar. */
export function JobNav({ items }: { items: readonly (readonly [id: string, label: string])[] }) {
  const [active, setActive] = useState(items[0][0]);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // the active section is the last one whose top has passed a line a third of the way down the screen
      const line = window.innerHeight * 0.33;
      let current = items[0][0];
      for (const [id] of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  // keep the highlighted link visible when the bar scrolls sideways (small screens)
  useEffect(() => {
    const link = bar.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const el = bar.current;
    if (link && el) el.scrollTo({ left: link.offsetLeft - el.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="job-nav" aria-label="On this page" ref={bar}>
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} data-id={id} className={id === active ? "active" : undefined} aria-current={id === active ? "true" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
