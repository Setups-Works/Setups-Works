import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { purpose, stats } from "@/data/about";

/** The company in four figures, then mission and vision as two cards. */
export function Purpose() {
  return (
    <section className="section about-purpose">
      <Reveal as="ul" className="about-stats" stagger={0.1}>
        {stats.map(([figure, label]) => (
          <li key={label}><strong>{figure}</strong><span>{label}</span></li>
        ))}
      </Reveal>
      <div className="about-two">
        {purpose.map((p, i) => (
          <Reveal as="article" className={`about-aim aim-${i}`} key={p.label} y={90} delay={i * 0.15}>
            <i><Icon name={i ? "eye" : "star"} /></i>
            <p className="eyebrow">{p.label.toUpperCase()}</p>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
