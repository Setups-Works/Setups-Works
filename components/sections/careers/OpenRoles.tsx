import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Icon } from "@/components/ui/Icon";
import { terms } from "@/data/careers";
import { getCatalog } from "@/lib/content/catalog";
import { serviceArt } from "@/data/services";

/** The internship roles as the patterned tiles used for services, each linking to its page. */
export async function OpenRoles() {
  const { roles } = await getCatalog();
  return (
    <section className="section careers-block" id="internships">
      <div className="careers-head">
        <p className="eyebrow">INTERNSHIPS <em>OPEN</em></p>
        <h2 className="h3 big">Internships</h2>
        <p className="careers-sub">{terms.duration}, {terms.pay.toLowerCase()}, on {terms.workingOn}. Pick the role that fits you.</p>
      </div>
      <div className="role-tiles">
        {roles.map((r, i) => {
          const [pattern, color] = serviceArt[r.art % serviceArt.length];
          return (
            <Reveal key={r.slug} y={70} delay={(i % 2) * 0.1}>
              <AppLink className="service-item role-item" href={`/careers/${r.slug}`}>
                <span className={`service-art art-${pattern}`} style={{ backgroundColor: color }}>
                  <i><Icon name={r.icon} /></i>
                </span>
                <b>{r.title}</b>
                <p>{r.short}</p>
                <small>View role and apply →</small>
              </AppLink>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
