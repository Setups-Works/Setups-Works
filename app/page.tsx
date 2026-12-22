import { AppShowcase } from "@/components/sections/catalog/AppShowcase";
import { ProductSpotlight } from "@/components/sections/catalog/ProductSpotlight";
import { ProjectStory } from "@/components/sections/catalog/ProjectStory";
import { ServiceCarousel } from "@/components/sections/catalog/ServiceCarousel";
import { HeroShowcase } from "@/components/sections/hero/HeroShowcase";
import { Among } from "@/components/sections/shared/Among";
import { ClientStrip } from "@/components/sections/shared/ClientStrip";
import { DesignSystem } from "@/components/sections/shared/DesignSystem";
import { HostingPartner } from "@/components/sections/shared/HostingPartner";
import { OfferDuo } from "@/components/sections/shared/OfferDuo";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { Team } from "@/components/sections/team/Team";
import { StatementVision } from "@/components/sections/vision/StatementVision";
import { steps } from "@/data/process";
import { brand, description, nav, tagline } from "@/data/site";
import { homeNodes, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({ title: tagline, description, path: "/" }),
  title: { absolute: `${brand} — ${tagline}` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd nodes={homeNodes(`${brand} — ${tagline}`, description, nav.map((n) => [n.label, n.href]))} />
      <HeroShowcase />
      <ProductSpotlight />
      <ClientStrip />
      <StatementVision />
      <Among />
      <ServiceCarousel />
      <AppShowcase />
      <ProjectStory />
      <DesignSystem />
      <ProcessPlans title="How we work" steps={steps} />
      <Team />
      <PosterBanner />
      <OfferDuo />
      <HostingPartner />
    </>
  );
}
