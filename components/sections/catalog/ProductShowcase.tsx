import { Icon } from "@/components/ui/Icon";
import { products } from "@/data/products";
import { CardFan, type FanCard } from "./CardFan";

const allHref = "/products#all-products";

const cards: FanCard[] = [
  ...products.map((p) => ({
    key: p.slug, name: p.name, label: p.category, color: p.banner.color, logo: p.logo, href: `/products/${p.slug}`,
    action: { label: "Explore", href: `/products/${p.slug}` },
  })),
  { key: "all", name: "All products", label: "See the full list", color: "#e08436", href: allHref, action: { label: "View all", href: allHref } },
];

/** Top of the products page: the same card fan as the apps, on a light background. */
export function ProductShowcase() {
  return (
    <CardFan
      light
      id="product-fan"
      heading="h1"
      cards={cards}
      tag={<><b><Icon name="layers" /> Setups Works</b> — Our own products</>}
      lines={["Software we make,", { text: "Run by ourselves", words: { Run: { node: <><span className="swash">R</span>un</> } } }]}
      intro="A workspace, an open-source app store, analytics for online stores and a coding practice lab."
      cursors={["Work", "Practice"]}
    />
  );
}
