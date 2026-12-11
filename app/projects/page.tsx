import type { Metadata } from "next";
import { ProjectStory } from "@/components/sections/catalog/ProjectStory";
import { ClientStrip } from "@/components/sections/shared/ClientStrip";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { steps } from "@/data/process";
import { JsonLd, pageMetadata, pageNodes, listNode } from "@/lib/seo";
import { getCatalog } from "@/lib/content/catalog";

const intro = "Stores, management systems and websites made for businesses.";
const search = { title: "Client Projects: Websites and Business Software", description: "See client work by Setups Works: online stores, a transport management system, a vehicle rental dashboard and more, with what we built for each." };

export const metadata = pageMetadata({ ...search, path: "/projects" });

export default async function Page() {
  const { projects } = await getCatalog();
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "CollectionPage", name: search.title, description: search.description, crumbs: [["Projects", "/projects"]] }), listNode("Projects", projects.map((x) => [x.name, `/projects/${x.slug}`]))]} />
      <ProjectStory more={false} />
      <ClientStrip />
      <ProcessPlans title="How we work" steps={steps} />
      <PosterBanner />
    </>
  );
}
