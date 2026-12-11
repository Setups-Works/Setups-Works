import "@fontsource-variable/instrument-sans";
import "lenis/dist/lenis.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { CatalogProvider } from "@/lib/content/CatalogContext";
import { getCatalog } from "@/lib/content/catalog";
import { brand, description, siteUrl, tagline } from "@/data/site";
import { JsonLd, shareImage, siteNodes } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // a page that exports `title: "Pricing"` becomes "Pricing — Setups Works"
  title: { default: `${brand} — ${tagline}`, template: `%s — ${brand}` },
  description,
  applicationName: brand,
  category: "technology",
  formatDetection: { telephone: false, address: false, email: false },
  keywords: ["Setups Works", "software company in India", "web development", "mobile app development", "AI products", "SaaS development", "CRM development"],
  authors: [{ name: brand, url: siteUrl }],
  creator: brand,
  publisher: brand,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: [{ url: "/favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-icon.png" },
  openGraph: { type: "website", siteName: brand, locale: "en_IN", images: [shareImage] },
  twitter: { card: "summary_large_image", site: "@setupsworks" },
};

export const viewport: Viewport = { themeColor: "#f6f6f6" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const catalog = await getCatalog();
  return (
    <html lang="en">
      <body>
        <JsonLd nodes={siteNodes(catalog.services)} />
        <CatalogProvider value={catalog}><SiteShell>{children}</SiteShell></CatalogProvider>
      </body>
    </html>
  );
}
