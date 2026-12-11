import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/sections/catalog/EntryViews";
import { siteUrl } from "@/data/site";
import { ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";
import { getCatalog } from "@/lib/content/catalog";

export const generateStaticParams = async () => (await getCatalog()).products.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/products/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getCatalog()).products.find((p) => p.slug === slug) ?? notFound();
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
      <ProductView product={product} />
    </>
  );
}
