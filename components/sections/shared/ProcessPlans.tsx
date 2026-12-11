import { Reveal } from "@/components/motion/Reveal";
import { MiniIcons } from "@/components/ui/MiniIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Feature } from "@/types";

/** Numbered steps as three overlapping cards, with the middle one raised in orange. */
export function ProcessPlans({ title, steps, body = "Three plain steps from the first call to launch, and you see the work at every one.", badge = "Preview" }: { title: string; steps: Feature[]; body?: string; badge?: string | null }) {
  return (
    <section className="section process">
      <div className="process-copy">
        <MiniIcons icons={["layers"]} className="start" />
        <SectionHeading
          title={[title]}
          titleClassName="h3 big"
          body={body}
          bodyStagger={0.03}
        />
      </div>
      <Reveal as="ol" className="plans" stagger={0.12} y={70}>
        {steps.map((step, i) => (
          <li key={step.title}>
            <article className={i === 1 ? "plan popular" : "plan"}>
              <header>
                <h3>{step.title}</h3>
                {i === 1 && badge && <span>{badge}</span>}
              </header>
              <strong>{i + 1}</strong>
              <p>{step.text}</p>
            </article>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
