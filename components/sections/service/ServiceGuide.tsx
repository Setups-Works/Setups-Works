import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";

/** Longer reading about the service: heading on the left, paragraphs on the right. */
export function ServiceGuide({ name, heading, paragraphs }: { name: string; heading: string; paragraphs: string[] }) {
  return (
    <section className="section svc-guide">
      <div>
        <p className="eyebrow">ABOUT <em>{name.toUpperCase()}</em></p>
        <Words className="h2" lines={[heading]} stagger={0.05} />
      </div>
      <Reveal className="svc-text" stagger={0.15}>
        {paragraphs.map((p) => <p key={p}>{p}</p>)}
      </Reveal>
    </section>
  );
}
