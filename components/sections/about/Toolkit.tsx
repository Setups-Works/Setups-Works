import { SectionHeading } from "@/components/ui/SectionHeading";
import { toolkit } from "@/data/about";

/** The tools we build with, in rows that drift past one another. */
export function Toolkit() {
  return (
    <section className="section about-tools">
      <div className="svc-head">
        <SectionHeading eyebrow={<>OUR <em>TOOLKIT</em></>} title={["What we", "build with"]} />
      </div>
      <div className="tool-rows">
        {toolkit.map((row, i) => (
          <div className={i % 2 ? "tool-row back" : "tool-row"} key={row[0]}>
            {/* listed twice so the loop has no gap; screen readers get it once */}
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {row.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
