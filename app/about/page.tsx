import { Purpose } from "@/components/sections/about/Purpose";
import { Toolkit } from "@/components/sections/about/Toolkit";
import { ServiceIncludes } from "@/components/sections/service/ServiceIncludes";
import { OfferDuo } from "@/components/sections/shared/OfferDuo";
import { PageIntro } from "@/components/sections/shared/PageIntro";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { Timeline } from "@/components/sections/shared/Timeline";
import { journey, values } from "@/data/about";
import { ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

const title = "About Us: Product and Software Company in India";
const description =
  "Setups Works builds its own products and apps, and builds web, mobile, AI, CRM and SaaS software for businesses. Our mission and how we got here.";

export const metadata = pageMetadata({ title, description, path: "/about", keywords: ["about Setups Works", "software company India", "product and service company"] });

export default function AboutPage() {
  const [page, crumbs] = pageNodes({ type: "AboutPage", name: title, description, crumbs: [["About", "/about"]] });
  return (
    <>
      <JsonLd nodes={[{ ...page, mainEntity: { "@id": ids.org } }, crumbs]} />
      <PageIntro
        icon="layers"
        eyebrow={["OUR", "STORY"]}
        title={["We make products,", "and we build yours"]}
        intro="Setups Works is a product and service company from India, started in 2020. We run our own software and apps, and we design and build software for businesses."
        chips={["products", "services"]}
      />
      <Purpose />
      <OfferDuo />
      <Timeline eyebrow={["THE", "JOURNEY"]} title={["Where we", "have been"]} items={journey} />
      <ServiceIncludes features={values} eyebrow={["WHAT WE", "STAND FOR"]} title={["How we", "decide things"]} />
      <Toolkit />
      <PosterBanner />
    </>
  );
}
