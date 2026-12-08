import { ProjectCard } from "@/components/sections/catalog/ProjectCard";
import { ShowCards, type ShowCard } from "@/components/sections/shared/ShowCards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { appColors, appHref, apps } from "@/data/apps";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { serviceWork } from "@/data/serviceWork";

const ownCard = (slug: string): ShowCard => {
  const product = products.find((p) => p.slug === slug);
  if (product) {
    return {
      key: slug, name: product.name, label: "Our product", text: product.summary, logo: product.logo!, color: product.banner.color,
      actions: [{ label: "View product", href: `/products/${slug}` }],
    };
  }
  const app = apps.find((a) => a.slug === slug)!;
  return {
    key: slug, name: app.name, label: "Our app", text: app.summary, logo: app.logo!, color: appColors[slug],
    actions: [{ label: "View app", href: appHref(app) }],
  };
};

/** Examples for a service, shown with the same cards as the projects and products pages. */
export function ServiceWork({ slug }: { slug: string }) {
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
            {clients.map((c) => <ProjectCard key={c} project={projects.find((p) => p.slug === c)!} />)}
          </div>
        )}
      </section>
      {own && <ShowCards cards={own.map(ownCard)} />}
    </>
  );
}
