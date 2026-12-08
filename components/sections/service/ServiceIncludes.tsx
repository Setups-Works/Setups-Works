import { Reveal } from "@/components/motion/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Feature } from "@/types";

const looks: { color: string; icon: IconName }[] = [
  { color: "linear-gradient(160deg, #2f5545, #14271f)", icon: "layers" },
  { color: "radial-gradient(90% 70% at 60% 25%, #dd1566, #b8044b)", icon: "spark" },
  { color: "linear-gradient(160deg, #4a8cf7, #1b52c9)", icon: "code" },
  { color: "linear-gradient(160deg, #fb8b2e, #d95500)", icon: "star" },
];

/** What the service covers, as coloured cards in two staggered columns. */
export function ServiceIncludes({ features, eyebrow = ["WHAT YOU", "GET"], title = ["What is", "included"] }: {
  features: Feature[]; eyebrow?: [string, string]; title?: [string, string];
}) {
  return (
    <section className="section svc-includes">
      <div className="svc-head">
        <SectionHeading eyebrow={<>{eyebrow[0]} <em>{eyebrow[1]}</em></>} title={title} />
      </div>
      <div className="svc-cards">
        {[0, 1].map((column) => (
          <div className={column ? "svc-col right" : "svc-col"} key={column}>
            {features.map((f, i) =>
              i % 2 === column ? (
                <Reveal as="article" className="svc-card" key={f.title} y={90} style={{ background: looks[i % looks.length].color, order: i }}>
                  <span><Icon name={looks[i % looks.length].icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </Reveal>
              ) : null,
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
