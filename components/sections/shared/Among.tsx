import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Icon } from "@/components/ui/Icon";
import { MiniIcons } from "@/components/ui/MiniIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { apps } from "@/data/apps";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

type Item = { key: string; name: string; href: string; color: string; face: ReactNode };

// top row: our own products and app
const own: Item[] = [
  ...products.map((p) => ({ key: p.slug, name: p.name, href: `/products/${p.slug}`, color: p.color, face: <img src={p.logo} alt="" /> })),
  ...apps.filter((a) => a.slug === "ai-expense-tracker").map((a) => ({ key: a.slug, name: a.name, href: `/apps/${a.slug}`, color: a.color, face: <img src={a.logo} alt="" /> })),
];
// repeated so that one pass of the row is wider than the screen
const topRow = [...own, ...own, ...own];

// bottom row: services as icons, client businesses by name
const bottomRow: Item[] = [
  ...services.map((s) => ({ key: s.slug, name: s.name, href: `/services/${s.slug}`, color: s.color, face: <Icon name={s.icon} /> })),
  ...projects.map((p) => ({ key: p.slug, name: p.name, href: `/projects/${p.slug}`, color: p.color, face: <b>{p.name}</b> })),
];
// spread the clients among the services
bottomRow.sort((a, b) => a.key.localeCompare(b.key));

/** An endless drifting row of tiles set on a wave. The items appear twice so the loop has no seam. */
function Row({ items, reverse }: { items: Item[]; reverse?: boolean }) {
  return (
    <Reveal className={reverse ? "among-row reverse" : "among-row"} y={reverse ? 90 : -90} blur={0}>
      <div>
        {[0, 1].map((copy) =>
          items.map((item, i) => (
            <AppLink
              key={`${copy}-${i}`} href={item.href} className="among-tile" title={item.name}
              aria-label={item.name} aria-hidden={copy > 0 || undefined} tabIndex={copy > 0 ? -1 : undefined}
              style={{ background: item.color, translate: `0 ${(2.5 * Math.sin((2 * Math.PI * i) / items.length)).toFixed(2)}rem` } as CSSProperties}
            >
              {item.face}
            </AppLink>
          ))
        )}
      </div>
    </Reveal>
  );
}

export function Among() {
  return (
    <section className="screen among">
      <Row items={topRow} />
      <div className="among-copy">
        <MiniIcons icons={["spark"]} reveal={{ scale: 0.4 }} />
        <SectionHeading
          title={["Our products, and the", "people we build for"]}
          body="Software we run ourselves, the services we offer and the businesses that use our work."
        />
      </div>
      <Row items={bottomRow} reverse />
    </section>
  );
}
