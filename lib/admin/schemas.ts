// How each kind of catalog entry is edited: which fields, and how a field maps onto the record.
// Plain data, so the form on the page and the action that saves it read the same description.
import { paths } from "@/components/ui/Icon";
import type { Kind } from "@/lib/content/catalog";

export type FieldType = "text" | "textarea" | "color" | "icon" | "lines" | "pairs" | "image" | "number";
export type Field = {
  /** dotted path into the record, such as banner.headline.0 */
  key: string; label: string; type: FieldType; hint?: string; required?: boolean;
  /** for pairs: the two keys of each item, such as title and text */
  pair?: [string, string];
  /** for pairs: each item is a two-item list such as ["question", "answer"] instead of an object */
  tuple?: boolean;
};
export type Schema = { /** the page can be previewed live while editing */ preview: boolean; label: string; singular: string; noun: string; base: string; /** address of the public page, before the slug */ live: string; fields: Field[]; blank: Record<string, unknown> };

export const iconNames = Object.keys(paths).sort();

const feature: [string, string] = ["title", "text"];

const list = (key: string, label: string, hint = "One per line."): Field => ({ key, label, type: "lines", hint });

export const schemas: Record<Kind, Schema> = {
  roles: {
    preview: false,
    label: "Internships", singular: "internship role", noun: "Role", base: "/sw-admin/roles", live: "/careers/",
    blank: { icon: "code", art: 0, about: [], responsibilities: [], requirements: [], niceToHave: [], tech: [], learn: [], weeks: [], outcomes: [], products: [], faqs: [] },
    fields: [
      { key: "title", label: "Role title", type: "text", required: true, hint: "Such as Full Stack Developer." },
      { key: "short", label: "One line", type: "text", required: true, hint: "Shown on the role tile." },
      { key: "intro", label: "Header line", type: "text", required: true },
      { key: "heading", label: "Page heading", type: "text", required: true },
      { key: "icon", label: "Icon", type: "icon" },
      { key: "art", label: "Pattern and colour", type: "number", hint: "0 to 8: picks the pattern and colour from the services palette." },
      list("about", "About the role", "One paragraph per line."),
      { key: "responsibilities", label: "What you will do", type: "pairs", pair: feature, hint: "One per line: Title | description" },
      list("requirements", "Requirements"),
      list("niceToHave", "Nice to have"),
      list("tech", "Technology"),
      { key: "learn", label: "What you will learn", type: "pairs", pair: feature, hint: "One per line: Title | description" },
      { key: "weeks", label: "The four weeks", type: "pairs", pair: feature, hint: "One per line: Title | description, in order" },
      list("outcomes", "What you hand over"),
      { key: "products", label: "Products you will work on", type: "pairs", pair: ["id", "work"], hint: "One per line: product id | what you do. Ids: naazhi, growth, lab, openwidget-ai, getfoss, medical-erp, ai-expense-tracker." },
      { key: "faqs", label: "Questions and answers", type: "pairs", pair: ["q", "a"], tuple: true, hint: "One per line: Question | answer" },
    ],
  },
  products: {
    preview: true,
    label: "Products", singular: "product", noun: "Product", base: "/sw-admin/products", live: "/products/",
    blank: { color: "#f3efe4", platforms: [], stack: [], features: [], banner: { headline: ["", ""], color: "#2457e6" }, actions: [] },
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "category", label: "Category", type: "text", required: true, hint: "Shown under the name, such as Productivity workspace." },
      { key: "tagline", label: "Tagline", type: "text", required: true },
      { key: "summary", label: "Summary", type: "textarea", required: true },
      { key: "color", label: "Card colour", type: "color" },
      { key: "logo", label: "Logo", type: "image", hint: "A path such as /products/naazhi.png, or an uploaded image from Media." },
      { key: "cover.src", label: "Cover image", type: "image" },
      { key: "cover.alt", label: "Cover image description", type: "text" },
      { key: "banner.headline.0", label: "Banner headline, line 1", type: "text" },
      { key: "banner.headline.1", label: "Banner headline, line 2", type: "text" },
      { key: "banner.color", label: "Banner colour", type: "color" },
      { key: "banner.image.src", label: "Banner image", type: "image" },
      { key: "banner.image.alt", label: "Banner image description", type: "text" },
      { key: "platforms", label: "Platforms", type: "lines", hint: "One per line." },
      { key: "stack", label: "Built with", type: "lines", hint: "One per line." },
      { key: "features", label: "Features", type: "pairs", pair: feature, hint: "One per line: Title | description" },
      { key: "actions", label: "Buttons", type: "pairs", pair: ["label", "href"], hint: "One per line: Button text | address" },
    ],
  },
  apps: {
    preview: true,
    label: "Apps", singular: "app", noun: "App", base: "/sw-admin/apps", live: "/apps/",
    blank: { color: "#efeaff", features: [] },
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "category", label: "Category", type: "text", required: true },
      { key: "summary", label: "Summary", type: "textarea", required: true },
      { key: "packageId", label: "Google Play package id", type: "text", required: true, hint: "Such as com.setupsworks.naazhi" },
      { key: "color", label: "Card colour", type: "color" },
      { key: "accent", label: "Accent colour", type: "color", hint: "The strong colour of the app's card and page header." },
      { key: "logo", label: "Logo", type: "image" },
      { key: "productPage", label: "Product page", type: "text", hint: "Optional, such as /products/naazhi." },
      { key: "source", label: "Source code link", type: "text", hint: "Optional." },
      { key: "features", label: "Features", type: "pairs", pair: feature, hint: "One per line: Title | description" },
      { key: "page.seoTitle", label: "Page title for search", type: "text", hint: "Shown in the browser tab and search results." },
      { key: "page.heading", label: "About: heading", type: "text", hint: "The big line above the description, such as One calm place for your day." },
      { key: "page.overview", label: "About: description", type: "lines", hint: "One paragraph per line." },
      { key: "page.screens", label: "Screenshots", type: "pairs", pair: ["src", "alt"], tuple: true, hint: "One per line: image address | what it shows. The first three appear at the top. Upload images in Media and use the /media/… address. Keep the order you want." },
      { key: "page.faqs", label: "Questions and answers", type: "pairs", pair: ["q", "a"], tuple: true, hint: "One per line: Question | answer" },
    ],
  },
  services: {
    preview: false,
    label: "Services", singular: "service", noun: "Service", base: "/sw-admin/services", live: "/services/",
    blank: { color: "#e3f0ff", icon: "globe", includes: [], goodFor: [] },
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "short", label: "One line", type: "text", required: true, hint: "Shown on cards." },
      { key: "intro", label: "Introduction", type: "textarea", required: true },
      { key: "icon", label: "Icon", type: "icon" },
      { key: "color", label: "Colour", type: "color" },
      { key: "includes", label: "What is included", type: "pairs", pair: feature, hint: "One per line: Title | description" },
      { key: "goodFor", label: "Good for", type: "lines", hint: "One per line." },
    ],
  },
  projects: {
    preview: true,
    label: "Projects", singular: "project", noun: "Project", base: "/sw-admin/projects", live: "/projects/",
    blank: { color: "#dfeaf7", icon: "layers", built: [], stack: [] },
    fields: [
      { key: "name", label: "Client or project name", type: "text", required: true },
      { key: "kind", label: "Kind of work", type: "text", required: true, hint: "Such as E-commerce or Transport management system." },
      { key: "summary", label: "Summary", type: "textarea", required: true },
      { key: "icon", label: "Icon", type: "icon" },
      { key: "color", label: "Colour", type: "color" },
      { key: "url", label: "Website", type: "text", hint: "Optional." },
      { key: "built", label: "What we built", type: "pairs", pair: feature, hint: "One per line: Title | description" },
      { key: "stack", label: "Built with", type: "lines", hint: "One per line." },
    ],
  },
};

// ---------- record <-> form ----------

type Rec = Record<string, unknown>;

export const getPath = (obj: unknown, path: string): unknown => path.split(".").reduce<unknown>((o, k) => (o == null ? undefined : (o as Rec)[k]), obj);

function setPath(obj: Rec, path: string, value: unknown) {
  const keys = path.split(".");
  let cur: Rec = obj;
  keys.slice(0, -1).forEach((k, i) => {
    const nextIsIndex = /^\d+$/.test(keys[i + 1]);
    if (cur[k] == null || typeof cur[k] !== "object") cur[k] = nextIsIndex ? [] : {};
    cur = cur[k] as Rec;
  });
  cur[keys.at(-1)!] = value;
}

/** The text shown in a field's input. */
export function toText(field: Field, record: Rec): string {
  const v = getPath(record, field.key);
  if (field.type === "lines") return Array.isArray(v) ? v.join("\n") : "";
  if (field.type === "pairs") {
    const [a, b] = field.pair!;
    if (field.tuple) return Array.isArray(v) ? v.map((x) => `${(x as string[])[0] ?? ""} | ${(x as string[])[1] ?? ""}`).join("\n") : "";
    return Array.isArray(v) ? v.map((x) => `${(x as Rec)[a] ?? ""} | ${(x as Rec)[b] ?? ""}`).join("\n") : "";
  }
  return typeof v === "string" ? v : "";
}

/** Builds a record from submitted form text, on top of a copy of the blank or existing record. */
export function fromForm(kind: Kind, base: Rec, get: (key: string) => string, strict = true): { record: Rec; error?: string } {
  const record: Rec = structuredClone(base);
  for (const field of schemas[kind].fields) {
    const raw = get(field.key).replace(/\r/g, "");
    if (strict && field.required && !raw.trim()) return { record, error: `${field.label} is required.` };
    let value: unknown = raw.trim();
    if (field.type === "number") value = Number(raw) || 0;
    if (field.type === "lines") value = raw.split("\n").map((l) => l.trim()).filter(Boolean);
    if (field.type === "pairs") {
      const [a, b] = field.pair!;
      value = raw.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
        const at = l.indexOf("|");
        const first = at < 0 ? l : l.slice(0, at).trim();
        const second = at < 0 ? "" : l.slice(at + 1).trim();
        return field.tuple ? [first, second] : { [a]: first, [b]: second };
      });
    }
    // empty optional text is left out, so the page treats it as not set
    if (value === "" && !field.required && field.type !== "number") { if (!/\.\d+$/.test(field.key)) deletePath(record, field.key); else setPath(record, field.key, ""); continue; }
    setPath(record, field.key, value);
  }
  // an image with no address is the same as no image
  for (const path of ["cover", "banner.image"]) {
    const v = getPath(record, path) as Rec | undefined;
    if (v && !v.src) deletePath(record, path);
  }
  return { record };
}

function deletePath(obj: Rec, path: string) {
  const keys = path.split(".");
  const parent = getPath(obj, keys.slice(0, -1).join(".")) as Rec | undefined;
  if (keys.length === 1) delete obj[keys[0]];
  else if (parent && typeof parent === "object") delete parent[keys.at(-1)!];
}
