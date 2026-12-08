"use client";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Phone } from "@/components/ui/Phone";
import { screenSrc, type AppContent } from "@/data/appContent";
import { useDragScroll } from "@/hooks/useDragScroll";

/** Every screenshot in one row to drag, swipe or step through. */
export function AppScreens({ slug, name, screens, status }: { slug: string; name: string; screens: AppContent["screens"]; status: AppContent["status"] }) {
  const row = useRef<HTMLUListElement>(null);
  const drag = useDragScroll(row, "li");
  const step = (by: number) => row.current!.scrollBy({ left: by * row.current!.querySelector("li")!.offsetWidth, behavior: "smooth" });

  return (
    <section className="section app-screens">
      <div className="svc-head">
        <SectionHeading eyebrow={<>SEE IT <em>WORKING</em></>} title={["Inside", "the app"]} />
      </div>
      <Reveal y={80}>
        <ul className="screen-row" ref={row} {...drag}>
          {screens.map(([n, alt]) => (
            <li key={n}>
              <figure>
                <Phone src={screenSrc(slug, n)} alt={`${name}: ${alt}`} status={status} />
                <figcaption>{alt}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="screen-nav">
          <button type="button" aria-label="Previous screenshots" onClick={() => step(-1)}><Icon name="left" /></button>
          <button type="button" aria-label="Next screenshots" onClick={() => step(1)}><Icon name="right" /></button>
        </div>
      </Reveal>
    </section>
  );
}
