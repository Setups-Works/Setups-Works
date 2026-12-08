import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Feature } from "@/types";

/** A row of dated or numbered steps; the last one is dark. */
export function Timeline({ eyebrow, title, items }: { eyebrow: [string, string]; title: [string, string]; items: Feature[] }) {
  return (
    <section className="section about-journey">
      <div className="svc-head">
        <SectionHeading eyebrow={<>{eyebrow[0]} <em>{eyebrow[1]}</em></>} title={title} />
      </div>
      <Reveal as="ol" stagger={0.14} y={60}>
        {items.map((step) => (
          <li key={step.title}><b>{step.title}</b>{step.text}</li>
        ))}
      </Reveal>
    </section>
  );
}
