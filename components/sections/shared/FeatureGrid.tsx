import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Feature } from "@/types";

export function FeatureGrid({ title, features, numbered }: { title: string; features: Feature[]; numbered?: boolean }) {
  return (
    <section className="section block">
      <SectionHeading title={[title]} titleClassName="h3 big" />
      <Reveal className="grid" stagger={0.08}>
        {features.map((f, i) => (
          <article className="feature-card" key={f.title}>
            {numbered && <span className="number">{String(i + 1).padStart(2, "0")}</span>}
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
