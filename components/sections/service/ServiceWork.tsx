import { ProjectCard } from "@/components/sections/catalog/ProjectCard";
import { ShowCards, type ShowCard } from "@/components/sections/shared/ShowCards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { appColorOf, appHref } from "@/data/apps";
import { getCatalog } from "@/lib/content/catalog";
import type { Catalog } from "@/lib/content/catalog";
import { serviceWork } from "@/data/serviceWork";

const ownCard = ({ products, apps }: Catalog) => (slug: string): ShowCard | null => {
  const product = products.find((p) => p.slug === slug);
  if (product) {
    return {
      key: slug, name: product.name, label: "Our product", text: product.summary, logo: product.logo!, color: product.banner.color,
      actions: [{ label: "View product", href: `/products/${slug}` }],
    };
  }
  const app = apps.find((a) => a.slug === slug);
  if (!app) return null;
  return {
    key: slug, name: app.name, label: "Our app", text: app.summary, logo: app.logo!, color: appColorOf(app),
    actions: [{ label: "View app", href: appHref(app) }],
  };
};

/** Examples for a service, shown with the same cards as the projects and products pages. */
export async function ServiceWork({ slug }: { slug: string }) {
  const catalog = await getCatalog();
  const { projects } = catalog;
  const { clients, own } = serviceWork[slug] ?? {};
  if (!clients && !own) return null;
  return (
    <>
      <section className="section svc-work">
        <div className="svc-head">
          <SectionHeading eyebrow={<>OUR <em>WORK</em></>} title={clients ? ["Built for", "real businesses"] : ["Built and run", "by us"]} />
        </div>
        {clients && (
          <div className="svc-projects">
            {clients.flatMap((c) => projects.find((p) => p.slug === c) ?? []).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        )}
      </section>
      {own && <ShowCards cards={own.map(ownCard(catalog)).filter((c): c is ShowCard => c !== null)} />}
    </>
  );
}
