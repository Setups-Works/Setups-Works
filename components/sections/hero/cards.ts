import { apps } from "@/data/apps";
import { products } from "@/data/products";
import type { Brandable } from "@/types";

/** The five cards of the hero deck: every product, then one Play Store app. The layouts expect five. */
export const heroCards: { item: Brandable; label: string; href: string }[] = [
  ...products.map((p) => ({ item: p, label: p.category, href: `/products/${p.slug}` })),
  ...apps.filter((a) => a.slug === "ai-expense-tracker").map((a) => ({ item: a, label: "Android app", href: `/apps/${a.slug}` })),
];
