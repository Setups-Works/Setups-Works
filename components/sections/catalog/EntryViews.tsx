// The body of a product, project and app page. The public pages and the admin preview both draw these,
// so what you see while editing is what visitors get.
import { Reveal } from "@/components/motion/Reveal";
import { AppHero } from "@/components/sections/app/AppHero";
import { AppScreens } from "@/components/sections/app/AppScreens";
import { ServiceGuide } from "@/components/sections/service/ServiceGuide";
import { ServiceIncludes } from "@/components/sections/service/ServiceIncludes";
import { ContactBanner } from "@/components/sections/shared/ContactBanner";
import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { ListBlock } from "@/components/sections/shared/ListBlock";
import { PageHeader } from "@/components/sections/shared/PageHeader";
import type { AppContent } from "@/data/appContent";
import type { Product, Project, StoreApp } from "@/types";

export function ProductView({ product }: { product: Product }) {
  return (
    <>
      <PageHeader
        back={{ label: "All products", href: "/products" }}
        item={product}
        eyebrow={product.category.toUpperCase()}
        title={product.tagline}
        intro={`${product.name}: ${product.summary}`}
        actions={product.actions}
      />
      {product.cover && (
        <Reveal className="section cover" y={60}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.cover.src} alt={product.cover.alt} />
        </Reveal>
      )}
      <FeatureGrid title="What it does" features={product.features} />
      <ListBlock title="Available on" items={product.platforms} />
      <ListBlock title="Built with" items={product.stack} />
      <ContactBanner />
    </>
  );
}

export function ProjectView({ project }: { project: Project }) {
  return (
    <>
      <PageHeader
        back={{ label: "All projects", href: "/projects" }}
        item={project}
        eyebrow={project.kind.toUpperCase()}
        title={project.name}
        intro={project.summary}
        actions={project.url ? [{ label: "Visit website", href: project.url }] : undefined}
      />
      <FeatureGrid title="What we built" features={project.built} />
      <ListBlock title="Built with" items={project.stack} />
      <ContactBanner />
    </>
  );
}

/** The top of an app page: header, screenshots, guide and features. The FAQ and other apps follow on the public page. */
export function AppView({ app, content, color }: { app: StoreApp; content: AppContent; color: string }) {
  return (
    <>
      <AppHero app={app} screens={content.screens} color={color} status={content.status} />
      {content.screens.length > 0 && <AppScreens slug={app.slug} name={app.name} screens={content.screens} status={content.status} />}
      <ServiceGuide name={app.name} heading={content.heading} paragraphs={content.overview} />
      <ServiceIncludes features={app.features} />
    </>
  );
}
