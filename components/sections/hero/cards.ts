import { apps } from "@/data/apps";
import { products } from "@/data/products";
import type { Catalog } from "@/lib/content/catalog";
import type { Brandable } from "@/types";

// the same patterns as the service panels, one for each card
const patterns = ["rings", "rays", "stripes", "blocks", "grid"];

/** The five cards of the hero deck: four products, then one Android app (Lab stays on its own page). The layouts expect five. */
export const heroCards: { item: Brandable; label: string; href: string; art: string }[] = [
  ...products.filter((p) => p.slug !== "lab").map((p) => ({ item: { ...p, color: p.banner.color }, label: p.category, href: `/products/${p.slug}` })),
  ...apps.filter((a) => a.slug === "ai-expense-tracker").map((a) => ({ item: { ...a, color: "#6d3fc4" }, label: "Android app", href: `/apps/${a.slug}` })),
].map((card, i) => ({ ...card, art: patterns[i % patterns.length] }));

/** The same five slots with their text, colours and logos taken from the live catalog (edited in the admin panel). */
export const liveHeroCards = ({ products, apps }: Catalog): typeof heroCards =>
  heroCards.map((card) => {
    const slug = card.href.split("/").pop();
    const product = card.href.startsWith("/products/") ? products.find((p) => p.slug === slug) : undefined;
    if (product) return { ...card, item: { ...product, color: product.banner.color }, label: product.category };
    const app = card.href.startsWith("/apps/") ? apps.find((a) => a.slug === slug) : undefined;
    return app ? { ...card, item: { ...app, color: "#6d3fc4" } } : card;
  });
