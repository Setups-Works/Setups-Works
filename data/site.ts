// Brand text and links shared by every page.
import type { NavLink } from "@/types";

export const brand = "Setups Works";
export const tagline = "Products and software services";
export const description =
  "Setups Works is a product and service company from India. We build our own software and design, build and ship web, mobile, AI, CRM and SaaS projects for businesses.";

// the public address of the site, used for search engine tags
export const siteUrl = "https://setups.works";

export const email = "info@setups.works";
export const phone = "+91 6383984698";

export const github = "https://github.com/Setups-Works";
export const playStore = "https://play.google.com/store/apps/dev?id=5478157836712207943";

export const socials: [label: string, url: string][] = [
  ["X", "https://x.com/setupsworks"],
  ["LinkedIn", "https://linkedin.com/company/setups-works"],
  ["Instagram", "https://instagram.com/setups.works"],
];

export const mailto = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

export const nav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Apps", href: "/apps" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "OpenSource", href: "/open-source" },
  { label: "Contact", href: "/contact" },
];
