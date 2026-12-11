import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Icon } from "@/components/ui/Icon";
import { serviceArt } from "@/data/services";
import { getCatalog } from "@/lib/content/catalog";

/** Every service as the patterned square tiles of the home page row, three across. */
export async function ServiceTiles() {
  const { services } = await getCatalog();
  return (
    <section className="section service-tiles" id="all-services">
      {services.map((s, i) => {
        const [pattern, color] = serviceArt[i % serviceArt.length];
        return (
          <Reveal key={s.slug} y={70} delay={(i % 3) * 0.1}>
            <AppLink className="service-item" href={`/services/${s.slug}`}>
              <span className={`service-art art-${pattern}`} style={{ backgroundColor: color }}>
                <i><Icon name={s.icon} /></i>
              </span>
              <b>{s.name}</b>
              <p>{s.short}</p>
            </AppLink>
          </Reveal>
        );
      })}
    </section>
  );
}
