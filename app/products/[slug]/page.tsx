import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { ContactBanner } from "@/components/sections/shared/ContactBanner";
import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { ListBlock } from "@/components/sections/shared/ListBlock";
import { PageHeader } from "@/components/sections/shared/PageHeader";
import { products } from "@/data/products";
import { siteUrl } from "@/data/site";
import { ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/products/[slug]">["params"]) => {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await find(params);
  return pageMetadata({ title: `${product.name}: ${product.category}`, description: product.summary, path: `/products/${product.slug}` });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await find(params);
  const url = `/products/${product.slug}`;
  return (
    <>
      <JsonLd
        nodes={[
          ...pageNodes({ name: product.name, description: product.summary, crumbs: [["Products", "/products"], [product.name, url]] }),
          {
            "@type": "SoftwareApplication", "@id": `${siteUrl}${url}#software`, name: product.name, description: product.summary, url: `${siteUrl}${url}`, applicationCategory: product.category,
            operatingSystem: product.platforms.join(", "), image: `${siteUrl}${product.logo}`, sameAs: product.actions.map((a) => a.href), publisher: { "@id": ids.org }, author: { "@id": ids.org }, featureList: product.features.map((f) => f.title), mainEntityOfPage: { "@id": `${siteUrl}${url}#webpage` },
            // only stated for the one product we know to be free
            ...(product.slug === "getfoss" ? { offers: { "@type": "Offer", price: "0", priceCurrency: "INR" } } : {}),
          },
        ]}
      />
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
