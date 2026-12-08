import { apps } from "@/data/apps";
import { products } from "@/data/products";
import type { Brandable } from "@/types";

// the same patterns as the service panels, one for each card
const patterns = ["rings", "rays", "stripes", "blocks", "grid"];

/** The five cards of the hero deck: every product, then one Play Store app. The layouts expect five. */
export const heroCards: { item: Brandable; label: string; href: string; art: string }[] = [
  ...products.map((p) => ({ item: { ...p, color: p.banner.color }, label: p.category, href: `/products/${p.slug}` })),
  ...apps.filter((a) => a.slug === "ai-expense-tracker").map((a) => ({ item: { ...a, color: "#6d3fc4" }, label: "Android app", href: `/apps/${a.slug}` })),
].map((card, i) => ({ ...card, art: patterns[i % patterns.length] }));
