import { services } from "@/data/services";
import type { Catalog } from "@/lib/content/catalog";

const pick = (slug: string) => services.find((s) => s.slug === slug)!;

/** Seven cards: six services and, second in line, the note card. */
export const galleryCards = [
  "web-development", "note", "mobile-app-development", "ai", "saas", "crm", "e-commerce",
].map((slug) => (slug === "note" ? null : pick(slug)));

/** The same seven slots with each service's text taken from the live catalog (edited in the admin panel). */
export const liveGalleryCards = ({ services }: Catalog): typeof galleryCards =>
  galleryCards.map((card) => (card ? services.find((s) => s.slug === card.slug) ?? card : card));
