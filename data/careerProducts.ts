// The products and areas an intern can work on, built from the product and app data so names and logos stay correct. The technology behind each product is left out on purpose.
import type { IconName } from "@/components/ui/Icon";
import { apps } from "@/data/apps";
import { products } from "@/data/products";

export type WorkArea = {
  id: string;
  name: string;
  category: string;
  summary: string;
  color: string;
  logo?: string;
  icon?: IconName;
  /** where it runs, never the technology behind it */
  platforms: string[];
  href: string;
};

const fromProduct = (slug: string): WorkArea => {
  const p = products.find((x) => x.slug === slug)!;
  return { id: p.slug, name: p.name, category: p.category, summary: p.summary, color: p.color, logo: p.logo, platforms: p.platforms, href: `/products/${p.slug}` };
};

const expense = apps.find((a) => a.slug === "ai-expense-tracker")!;

/** Every area, in the order shown on the careers page. */
export const workAreas: WorkArea[] = [
  fromProduct("naazhi"),
  fromProduct("getfoss"),
  fromProduct("growth"),
  fromProduct("lab"),
  fromProduct("openwidget-ai"),
  { id: expense.slug, name: expense.name, category: `Android app · ${expense.category}`, summary: expense.summary, color: expense.color, logo: expense.logo, platforms: ["Android"], href: `/apps/${expense.slug}` },
  { id: "medical-erp", name: "Medical ERP", category: "New product", summary: "Our new ERP for medical practices, built from scratch. Interns join at the start, when the first modules are being shaped.", color: "#e0f7f4", icon: "layers", platforms: [], href: "/products" },
  { id: "services", name: "Client projects", category: "Services", summary: "Web, mobile and AI software we build for businesses, from first call to launch.", color: "#efeaff", icon: "code", platforms: ["Web", "Mobile", "AI"], href: "/services" },
];

export const findArea = (id: string) => workAreas.find((a) => a.id === id);
