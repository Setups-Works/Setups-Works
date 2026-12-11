import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppView } from "@/components/sections/catalog/EntryViews";
import { ServiceFaq } from "@/components/sections/service/ServiceFaq";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ShowCards } from "@/components/sections/shared/ShowCards";
import { appContentOf, screenSrc } from "@/data/appContent";
import { siteUrl } from "@/data/site";
import { faqNode, ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";
import { appColorOf, appHref, playLink } from "@/data/apps";
import { getCatalog } from "@/lib/content/catalog";

export const generateStaticParams = async () => (await getCatalog()).apps.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/apps/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getCatalog()).apps.find((a) => a.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = await find(params);
  const { seoTitle, keywords } = appContentOf(app);
  return pageMetadata({ title: seoTitle, description: `${app.summary} Free on Google Play.`, path: `/apps/${app.slug}`, keywords });
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = await find(params);
  const content = appContentOf(app);
  const color = appColorOf(app);
  const { apps } = await getCatalog();
  const url = `${siteUrl}/apps/${app.slug}`;
  // structured data: tells search engines this page describes an Android app
  const jsonLd = [
    ...pageNodes({ name: content.seoTitle, description: app.summary, crumbs: [["Apps", "/apps"], [app.name, `/apps/${app.slug}`]] }),
    {
      "@type": ["SoftwareApplication", "MobileApplication"], "@id": `${url}#software`, name: app.name, description: app.summary, url, operatingSystem: "Android",
      applicationCategory: content.schemaCategory, installUrl: playLink(app.packageId), image: app.logo ? `${siteUrl}${app.logo}` : undefined,
      screenshot: content.screens.map(([n]) => `${siteUrl}${screenSrc(app.slug, n)}`), publisher: { "@id": ids.org }, author: { "@id": ids.org },
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR", url: playLink(app.packageId), availability: "https://schema.org/InStock" },
      featureList: app.features.map((f) => f.title), inLanguage: "en", isAccessibleForFree: true, mainEntityOfPage: { "@id": `${url}#webpage` }, sameAs: [playLink(app.packageId)],
    },
    ...(content.faqs.length ? [faqNode(content.faqs)] : []),
  ];
  return (
    <>
      <JsonLd nodes={jsonLd} />
      <AppView app={app} content={content} color={color} />
      {content.faqs.length > 0 && <ServiceFaq faqs={content.faqs} />}
      <ShowCards
        cards={apps.filter((a) => a.slug !== app.slug).map((a) => ({
          key: a.slug, name: a.name, label: a.category, text: a.summary, logo: a.logo!, color: appColorOf(a),
          actions: [{ label: "View app", href: appHref(a) }, { label: "Google Play", href: playLink(a.packageId) }],
        }))}
      />
      <PosterBanner />
    </>
  );
}
