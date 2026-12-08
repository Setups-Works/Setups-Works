import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Common questions; the answers stay in the page so search engines can read them. */
export function ServiceFaq({ faqs }: { faqs: [string, string][] }) {
  return (
    <section className="section svc-faq">
      <div className="svc-head">
        <SectionHeading eyebrow={<>GOOD TO <em>KNOW</em></>} title={["Common", "questions"]} />
      </div>
      <Reveal className="faq-list" stagger={0.1}>
        {faqs.map(([question, answer], i) => (
          <details key={question} open={i === 0}>
            <summary><h3>{question}</h3><i aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
