import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceCarousel } from "@/components/sections/catalog/ServiceCarousel";
import { ServiceFaq } from "@/components/sections/service/ServiceFaq";
import { ServiceGuide } from "@/components/sections/service/ServiceGuide";
import { ServiceFit } from "@/components/sections/service/ServiceFit";
import { ServiceIncludes } from "@/components/sections/service/ServiceIncludes";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import { ServiceWork } from "@/components/sections/service/ServiceWork";
import { EnquiryForm } from "@/components/sections/shared/EnquiryForm";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { steps } from "@/data/process";
import { serviceContent } from "@/data/serviceContent";
import { company } from "@/data/company";
import { siteUrl } from "@/data/site";
import { cardImage } from "@/lib/og-cards";
import { faqNode, ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";
import { serviceArt } from "@/data/services";
import type { Service } from "@/types";
import { getCatalog } from "@/lib/content/catalog";

export const generateStaticParams = async () => (await getCatalog()).services.map(({ slug }) => ({ slug }));

// services added in the admin panel have no written guide, so the page uses their own text
const contentOf = (s: Service) => serviceContent[s.slug] ?? { seoTitle: s.name, keywords: [s.name], heading: s.short, overview: [s.intro], faqs: [] as [string, string][] };

const find = async (params: PageProps<"/services/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getCatalog()).services.find((s) => s.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await find(params);
  const { seoTitle, keywords } = contentOf(service);
  const description = `${service.short} ${service.intro}`;
  return pageMetadata({ title: seoTitle, description, path: `/services/${service.slug}`, keywords });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = await find(params);
  const { services } = await getCatalog();
  const [pattern, color] = serviceArt[services.findIndex((s) => s.slug === service.slug) % serviceArt.length];
  const content = contentOf(service);
  // structured data: tells search engines what the page offers and which questions it answers
  const summary = `${service.short} ${service.intro}`;
  const url = `/services/${service.slug}`;
  const jsonLd = [
    ...pageNodes({ name: content.seoTitle, description: summary, crumbs: [["Services", "/services"], [service.name, url]] }),
    { "@type": "Service", "@id": `${siteUrl}${url}#service`, name: service.name, serviceType: service.name, description: summary, url: `${siteUrl}${url}`, provider: { "@id": ids.org }, areaServed: company.areaServed, image: `${siteUrl}${cardImage(url).url}`,
      hasOfferCatalog: { "@type": "OfferCatalog", name: `${service.name}: what is included`, itemListElement: service.includes.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.title, description: f.text } })) },
    },
    ...(content.faqs.length ? [faqNode(content.faqs)] : []),
  ];
  return (
    <>
      <JsonLd nodes={jsonLd} />
      <ServiceHero service={service} pattern={pattern} color={color} />
      <ServiceGuide name={service.name} heading={content.heading} paragraphs={content.overview} />
      <ServiceIncludes features={service.includes} />
      <ServiceWork slug={service.slug} />
      <ServiceFit items={service.goodFor} />
      <ProcessPlans title="How we work" steps={steps} />
      {content.faqs.length > 0 && <ServiceFaq faqs={content.faqs} />}
      <EnquiryForm key={service.slug} service={service.slug} />
      <ServiceCarousel />
      <PosterBanner />
    </>
  );
}
