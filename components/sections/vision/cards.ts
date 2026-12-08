import { services } from "@/data/services";

const pick = (slug: string) => services.find((s) => s.slug === slug)!;

/** Seven cards: six services and, second in line, the note card. */
export const galleryCards = [
  "web-development", "note", "mobile-app-development", "ai", "saas", "crm", "e-commerce",
].map((slug) => (slug === "note" ? null : pick(slug)));
