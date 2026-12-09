import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppHero } from "@/components/sections/app/AppHero";
import { AppScreens } from "@/components/sections/app/AppScreens";
import { ServiceFaq } from "@/components/sections/service/ServiceFaq";
import { ServiceGuide } from "@/components/sections/service/ServiceGuide";
import { ServiceIncludes } from "@/components/sections/service/ServiceIncludes";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ShowCards } from "@/components/sections/shared/ShowCards";
import { appColors, appHref, apps, playLink } from "@/data/apps";
import { appContent, screenSrc } from "@/data/appContent";
import { siteUrl } from "@/data/site";
import { faqNode, ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => apps.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/apps/[slug]">["params"]) => {
  const { slug } = await params;
  return apps.find((a) => a.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = await find(params);
  const { seoTitle, keywords } = appContent[app.slug];
  return pageMetadata({ title: seoTitle, description: `${app.summary} Free on Google Play.`, path: `/apps/${app.slug}`, keywords });
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = await find(params);
  const content = appContent[app.slug];
  const color = appColors[app.slug];
  const url = `${siteUrl}/apps/${app.slug}`;
  // structured data: tells search engines this page describes an Android app
  const jsonLd = [
    ...pageNodes({ name: content.seoTitle, description: app.summary, crumbs: [["Apps", "/apps"], [app.name, `/apps/${app.slug}`]] }),
    {
      "@type": ["SoftwareApplication", "MobileApplication"], "@id": `${url}#software`, name: app.name, description: app.summary, url, operatingSystem: "Android",
      applicationCategory: content.schemaCategory, installUrl: playLink(app.packageId), image: `${siteUrl}${app.logo}`,
      screenshot: content.screens.map(([n]) => `${siteUrl}${screenSrc(app.slug, n)}`), publisher: { "@id": ids.org }, author: { "@id": ids.org },
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR", url: playLink(app.packageId), availability: "https://schema.org/InStock" },
      featureList: app.features.map((f) => f.title), inLanguage: "en", isAccessibleForFree: true, mainEntityOfPage: { "@id": `${url}#webpage` }, sameAs: [playLink(app.packageId)],
    },
    faqNode(content.faqs),
  ];
  return (
    <>
      <JsonLd nodes={jsonLd} />
      <AppHero app={app} screens={content.screens} color={color} status={content.status} />
      <AppScreens slug={app.slug} name={app.name} screens={content.screens} status={content.status} />
      <ServiceGuide name={app.name} heading={content.heading} paragraphs={content.overview} />
      <ServiceIncludes features={app.features} />
      <ServiceFaq faqs={content.faqs} />
      <ShowCards
        cards={apps.filter((a) => a.slug !== app.slug).map((a) => ({
          key: a.slug, name: a.name, label: a.category, text: a.summary, logo: a.logo!, color: appColors[a.slug],
          actions: [{ label: "View app", href: appHref(a) }, { label: "Google Play", href: playLink(a.packageId) }],
        }))}
      />
      <PosterBanner />
    </>
  );
}
