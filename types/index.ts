import type { IconName } from "@/components/ui/Icon";

export type NavLink = { label: string; href: string };

export type Feature = { title: string; text: string };

export type Action = { label: string; href: string };

/** Anything that can be drawn as a coloured tile or card. */
export type Brandable = {
  name: string;
  /** background colour of the tile */
  color: string;
  /** logo in /public; without one the tile shows `icon` or the first letter */
  logo?: string;
  icon?: IconName;
};

export type Product = Brandable & {
  slug: string;
  category: string;
  tagline: string;
  summary: string;
  platforms: string[];
  features: Feature[];
  stack: string[];
  cover?: { src: string; alt: string };
  /** the product's slide in the home page banner */
  banner: {
    headline: [string, string];
    /** panel colour */
    color: string;
    /** screen shown on the panel; without one it shows the logo */
    image?: { src: string; alt: string };
  };
  actions: Action[];
};

export type StoreApp = Brandable & {
  slug: string;
  category: string;
  summary: string;
  packageId: string;
  features: Feature[];
  /** set when the app also has a product page */
  productPage?: string;
  source?: string;
};

export type Service = Brandable & {
  slug: string;
  icon: IconName;
  short: string;
  intro: string;
  includes: Feature[];
  goodFor: string[];
};

export type Project = Brandable & {
  slug: string;
  kind: string;
  summary: string;
  built: Feature[];
  stack: string[];
  url?: string;
};

export type WallItem = readonly [file: string, left: number, top: number, width: number, height: number];
