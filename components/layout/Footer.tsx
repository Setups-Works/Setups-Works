import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { Logo } from "@/components/ui/Logo";
import { getCatalog } from "@/lib/content/catalog";
import type { Catalog } from "@/lib/content/catalog";
import { brand, description, email, github, mailto, nav, phone, playStore, socials } from "@/data/site";

const columnsOf = ({ products, services }: Catalog) => [
  { title: "Products", links: products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })) },
  { title: "Services", links: services.slice(0, 6).map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  { title: "Company", links: [...nav, { label: "Careers", href: "/careers" }, { label: "Team", href: "/team" }, { label: "Blog", href: "/blog" }, { label: "Start a project", href: "/start-project" }] },
];

export async function Footer() {
  const columns = columnsOf(await getCatalog());
  return (
    <footer className="footer" id="contact">
      <div className="footer-about">
        <Reveal blur={0} y={20}>
          <AppLink className="footer-logo" href="/"><Logo /></AppLink>
        </Reveal>
        <p>{description}</p>
        <ul>
          <li><AppLink href={mailto("Hello")}>{email}</AppLink></li>
          <li><AppLink href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</AppLink></li>
          <li><AppLink href={github}>GitHub</AppLink></li>
          <li><AppLink href={playStore}>Google Play</AppLink></li>
          {socials.map(([label, url]) => (
            <li key={label}><AppLink href={url}>{label}</AppLink></li>
          ))}
        </ul>
      </div>
      {columns.map((c) => (
        <div key={c.title}>
          <h4>{c.title}</h4>
          <ul>
            {c.links.map((l) => (
              <li key={l.href}><AppLink href={l.href}>{l.label}</AppLink></li>
            ))}
          </ul>
        </div>
      ))}
      <p className="copy">
        <AppLink href="/privacy">Privacy</AppLink>
        <AppLink href="/terms">Terms</AppLink>
        <AppLink href="/cookies">Cookies</AppLink>
        <AppLink href="/refund-policy">Refunds</AppLink>
        <span>© {new Date().getFullYear()} {brand}. All rights reserved.</span>
      </p>
    </footer>
  );
}
