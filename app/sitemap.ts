import type { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { posts } from "@/data/blog";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteUrl } from "@/data/site";
import { cardImage } from "@/lib/og-cards";

export default function sitemap(): MetadataRoute.Sitemap {
  const picture = (path: string) => [`${siteUrl}${cardImage(path || "/").url}`];
  const group = (priority: number, paths: string[]) => paths.map((path) => ({ url: `${siteUrl}${path}`, priority, images: picture(path) }));
  return [
    ...group(1, [""]),
    ...group(0.9, ["/services", "/products", "/start-project", ...services.map((s) => `/services/${s.slug}`), ...products.map((p) => `/products/${p.slug}`)]),
    ...group(0.8, ["/apps", "/projects", "/about", "/contact", ...apps.map((a) => `/apps/${a.slug}`), ...projects.map((p) => `/projects/${p.slug}`)]),
    ...group(0.6, ["/team", "/blog"]),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, priority: 0.6, lastModified: p.publishedAt, images: picture(`/blog/${p.slug}`) })),
    ...group(0.2, ["/privacy", "/terms", "/cookies", "/refund-policy", "/privacy/ai-expense-tracker"]),
  ];
}
