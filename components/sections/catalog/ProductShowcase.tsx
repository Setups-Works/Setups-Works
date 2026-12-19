import { Icon } from "@/components/ui/Icon";
import { getCatalog } from "@/lib/content/catalog";
import { CardFan, type FanCard } from "./CardFan";

const allHref = "/products#all-products";

/** Top of the products page: the same card fan as the apps, on a light background. */
export async function ProductShowcase() {
  const { products } = await getCatalog();
  const cards: FanCard[] = [
    ...products.map((p) => ({
      key: p.slug, name: p.name, label: p.category, color: p.banner.color, logo: p.logo, href: `/products/${p.slug}`,
      action: { label: "Explore", href: `/products/${p.slug}` },
    })),
    { key: "all", name: "All products", label: "See the full list", color: "#e08436", href: allHref, action: { label: "View all", href: allHref } },
  ];
  return (
    <CardFan
      light
      id="product-fan"
      heading="h1"
      cards={cards}
      tag={<><b><Icon name="layers" /> Setups Works</b> — Our own products</>}
      lines={["Software we make,", { text: "Run by ourselves", words: { Run: { node: <><span className="swash">R</span>un</> } } }]}
      intro="A workspace, an open-source app store, analytics for online stores, a coding practice lab and an AI widget builder."
      cursors={["Work", "Practice"]}
    />
  );
}
