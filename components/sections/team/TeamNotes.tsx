"use client";
import { useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { TagList } from "@/components/ui/TagList";
import { people } from "@/data/people";
import { brand } from "@/data/site";
import { reduced } from "@/lib/motion";

const looks = [["art-rings", "#1f4a36"], ["art-rays", "#2f3fb8"]];

/** Who does what: one coloured card per person, in a row you can swipe or step through. */
export function TeamNotes() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const show = (i: number) => {
    const card = track.current!.children[i] as HTMLElement;
    track.current!.scrollTo({ left: card.offsetLeft - (track.current!.clientWidth - card.clientWidth) / 2, behavior: reduced() ? "auto" : "smooth" });
    setActive(i);
  };
  // the card nearest the middle is the current one
  const read = () => {
    const el = track.current!;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = [...el.children].map((c) => Math.abs((c as HTMLElement).offsetLeft + c.clientWidth / 2 - middle));
    setActive(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 ? gaps.length - 1 : gaps.indexOf(Math.min(...gaps)));
  };

  return (
    <section className="section team-notes" aria-roledescription="carousel" aria-label={`The people at ${brand}`}>
      <div className="team-row" ref={track} onScroll={read}>
        {people.map((p, i) => (
          <article key={p.name} className={`service-art team-note ${looks[i % looks.length][0]}`} style={{ backgroundColor: looks[i % looks.length][1], "--panel-color": looks[i % looks.length][1] } as CSSProperties}>
            <span className="team-tile" style={{ color: looks[i % looks.length][1] }}>
              {p.photo ? <img src={p.photo} alt={`${p.name}, ${p.role} of ${brand}`} /> : p.name[0]}
            </span>
            <p className="eyebrow">{p.role.toUpperCase()}</p>
            <h2>{p.name}</h2>
            <p className="team-bio">{p.bio}</p>
            <TagList items={p.skills} />
            <Button href={p.profile ?? "/start-project"} variant="light">{p.profile ? "Read the profile" : "Work with us"}</Button>
          </article>
        ))}
      </div>
      <div className="team-steps">
        <button type="button" onClick={() => show(Math.max(active - 1, 0))} disabled={active === 0} aria-label="Previous person">←</button>
        <button type="button" onClick={() => show(Math.min(active + 1, people.length - 1))} disabled={active === people.length - 1} aria-label="Next person">→</button>
      </div>
    </section>
  );
}
