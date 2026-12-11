import type { Metadata } from "next";
import { ServiceTiles } from "@/components/sections/catalog/ServiceTiles";
import { PageIntro } from "@/components/sections/shared/PageIntro";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { steps } from "@/data/process";
import { JsonLd, pageMetadata, pageNodes, listNode } from "@/lib/seo";
import { getCatalog } from "@/lib/content/catalog";

const intro = "We design, build and support software for businesses of any size.";
const search = { title: "Software Development Services in India", description: "Web and mobile apps, AI products, UI/UX design, e-commerce, marketing, CRM, SaaS and custom software from Setups Works in Tamil Nadu, India." };

export const metadata = pageMetadata({ ...search, path: "/services" });

export default async function Page() {
  const { services } = await getCatalog();
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "CollectionPage", name: search.title, description: search.description, crumbs: [["Services", "/services"]] }), listNode("Services", services.map((x) => [x.name, `/services/${x.slug}`]))]} />
      <PageIntro icon="spark" eyebrow={["HOW WE", "CAN HELP"]} title={["Services for", "your business"]} intro={intro} chips={["Web", "Mobile"]} />
      <ServiceTiles />
      <ProcessPlans title="How we work" steps={steps} />
      <PosterBanner />
    </>
  );
}
