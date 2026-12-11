import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Mark } from "@/components/ui/Tile";
import { workAreas } from "@/data/careerProducts";

/** The products and projects interns work on, with their real names, logos and platforms. */
export function WorkAreas() {
  return (
    <section className="section careers-block" id="products">
      <div className="careers-head">
        <p className="eyebrow">WHAT YOU WILL <em>BUILD</em></p>
        <h2 className="h3 big">Products you will work on</h2>
        <p className="careers-sub">Interns work inside our own products, not on practice projects, and join the new Medical ERP at the start.</p>
      </div>
      <Reveal className="area-grid" stagger={0.06} y={50}>
        {workAreas.map((a) => (
          <AppLink key={a.id} className="area-card" href={a.href}>
            <Mark name={a.name} color={a.color} logo={a.logo} icon={a.icon} />
            <h3>{a.name}</h3>
            <small>{a.category}</small>
            <p>{a.summary}</p>
            {a.platforms.length > 0 && <ul className="tags">{a.platforms.map((t) => <li key={t}>{t}</li>)}</ul>}
          </AppLink>
        ))}
      </Reveal>
    </section>
  );
}
