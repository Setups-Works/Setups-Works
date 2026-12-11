import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/sections/catalog/EntryViews";
import { siteUrl } from "@/data/site";
import { ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";
import { getCatalog } from "@/lib/content/catalog";

export const generateStaticParams = async () => (await getCatalog()).projects.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/projects/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getCatalog()).projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await find(params);
  return pageMetadata({ title: `${project.name}: ${project.kind}`, description: project.summary.length < 90 ? `${project.summary} A ${project.kind.toLowerCase()} project by Setups Works.` : project.summary, path: `/projects/${project.slug}` });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await find(params);
  const url = `/projects/${project.slug}`;
  return (
    <>
      <JsonLd
        nodes={[
          ...pageNodes({ name: project.name, description: project.summary, crumbs: [["Projects", "/projects"], [project.name, url]] }),
          { "@type": "CreativeWork", name: project.name, description: project.summary, url: `${siteUrl}${url}`, genre: project.kind, keywords: project.stack.join(", "), creator: { "@id": ids.org }, about: project.built.map((f) => f.title), ...(project.url ? { sameAs: [project.url] } : {}) },
        ]}
      />
      <ProjectView project={project} />
    </>
  );
}
