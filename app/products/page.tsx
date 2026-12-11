import type { Metadata } from "next";
import { ProductShowcase } from "@/components/sections/catalog/ProductShowcase";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ShowCards } from "@/components/sections/shared/ShowCards";
import { getCatalog } from "@/lib/content/catalog";
import { JsonLd, pageMetadata, pageNodes, listNode } from "@/lib/seo";

const intro = "A workspace, an open-source app store, analytics for online stores and a coding practice lab.";
const search = { title: "Our Software Products: Naazhi, GetFoss and More", description: "Naazhi workspace, GetFoss open-source app store, Growth analytics for WooCommerce and Setups Works Lab: the software we build and run ourselves." };

export const metadata = pageMetadata({ ...search, path: "/products" });

export default async function Page() {
  const { products } = await getCatalog();
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "CollectionPage", name: search.title, description: search.description, crumbs: [["Products", "/products"]] }), listNode("Products", products.map((x) => [x.name, `/products/${x.slug}`]))]} />
      <ProductShowcase />
      <ShowCards
        id="all-products"
        cards={products.map((p) => ({
          key: p.slug, name: p.name, label: p.category, text: p.summary, logo: p.logo!, color: p.banner.color, tags: p.platforms,
          actions: [{ label: `Explore ${p.name}`, href: `/products/${p.slug}` }],
        }))}
      />
      <PosterBanner />
    </>
  );
}
