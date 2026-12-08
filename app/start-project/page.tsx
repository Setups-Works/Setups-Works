import type { Metadata } from "next";
import { ServiceFaq } from "@/components/sections/service/ServiceFaq";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { StartHero } from "@/components/sections/start/StartHero";
import { steps } from "@/data/process";
import { startFaqs } from "@/data/start";
import { JsonLd, pageMetadata, pageNodes, faqNode } from "@/lib/seo";

const title = "Start a Project: Get a Quotation";
const description = "Tell Setups Works what you want to build. Ask for a quotation for a website, mobile app, AI feature, online store, CRM or SaaS product.";

export const metadata = pageMetadata({ title: title, description: description, path: "/start-project" });

export default function StartProjectPage() {
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "WebPage", name: title, description: description, crumbs: [["Start a project", "/start-project"]] }), faqNode(startFaqs)]} />
      <StartHero />
      <ProcessPlans title="What happens next" steps={steps} />
      <ServiceFaq faqs={startFaqs} />
      <PosterBanner />
    </>
  );
}
