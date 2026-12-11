// Products, apps, services and projects as the site reads them: what is written in data/*.ts,
// changed or extended by the admin panel. An edit replaces the built-in entry with the same
// address (slug); deleting a built-in entry hides it; new entries are added at the end.
import { cache } from "react";
import { apps as seedApps } from "@/data/apps";
import { products as seedProducts } from "@/data/products";
import { roles as seedRoles, type Role } from "@/data/careers";
import { projects as seedProjects } from "@/data/projects";
import { services as seedServices } from "@/data/services";
import { readJson, updateJson } from "@/lib/admin/store";
import type { Service, Product, Project, StoreApp } from "@/types";

export type Catalog = { products: Product[]; apps: StoreApp[]; services: Service[]; projects: Project[]; roles: Role[] };
export type Kind = keyof Catalog;
export const kinds: Kind[] = ["products", "apps", "services", "projects", "roles"];
type Item = { slug: string };
type Doc<T> = { items: Record<string, T>; removed: string[] };

const seeds: Record<Kind, Item[]> = { products: seedProducts, apps: seedApps, services: seedServices, projects: seedProjects, roles: seedRoles };
const empty = <T,>(): Doc<T> => ({ items: {}, removed: [] });

const merge = <T extends Item>(seed: T[], doc: Doc<T>): T[] => {
  const items = doc.items ?? {};
  const base = seed.filter((s) => !(doc.removed ?? []).includes(s.slug)).map((s) => items[s.slug] ?? s);
  const added = Object.values(items).filter((i) => !seed.some((s) => s.slug === i.slug));
  return [...base, ...added];
};

async function load<T extends Item>(kind: Kind): Promise<T[]> {
  return merge(seeds[kind] as T[], await readJson<Doc<T>>(`catalog-${kind}`, empty()));
}

/** Everything the public pages need, read once per request. */
export const getCatalog = cache(async (): Promise<Catalog> => {
  const [products, apps, services, projects, roles] = await Promise.all([
    load<Product>("products"), load<StoreApp>("apps"), load<Service>("services"), load<Project>("projects"), load<Role>("roles"),
  ]);
  return { products, apps, services, projects, roles };
});

export const getProducts = async () => (await getCatalog()).products;
export const getApps = async () => (await getCatalog()).apps;
export const getServices = async () => (await getCatalog()).services;
export const getProjects = async () => (await getCatalog()).projects;
export const getRoles = async () => (await getCatalog()).roles;

// ---------- admin side ----------

export type Entry = { item: Record<string, unknown> & Item; builtIn: boolean; edited: boolean };

export async function listEntries(kind: Kind): Promise<Entry[]> {
  const doc = await readJson<Doc<Item>>(`catalog-${kind}`, empty());
  const seedSlugs = new Set(seeds[kind].map((s) => s.slug));
  return merge(seeds[kind], doc).map((item) => ({
    item: item as Entry["item"], builtIn: seedSlugs.has(item.slug), edited: seedSlugs.has(item.slug) && Boolean(doc.items?.[item.slug]),
  }));
}

export const getEntry = async (kind: Kind, slug: string) => (await listEntries(kind)).find((e) => e.item.slug === slug);

export async function saveEntry(kind: Kind, originalSlug: string, item: Item): Promise<{ ok: true } | { ok: false; error: string }> {
  const taken = (await listEntries(kind)).some((e) => e.item.slug === item.slug && e.item.slug !== originalSlug);
  if (taken) return { ok: false, error: `Another entry already uses the address "${item.slug}".` };
  const seedSlugs = new Set(seeds[kind].map((s) => s.slug));
  await updateJson<Doc<Item>>(`catalog-${kind}`, empty, (doc) => {
    doc.items ??= {};
    doc.removed ??= [];
    if (originalSlug && originalSlug !== item.slug) {
      delete doc.items[originalSlug];
      if (seedSlugs.has(originalSlug) && !doc.removed.includes(originalSlug)) doc.removed.push(originalSlug);
    }
    doc.removed = doc.removed.filter((s) => s !== item.slug);
    doc.items[item.slug] = item;
  });
  return { ok: true };
}

export async function removeEntry(kind: Kind, slug: string) {
  const seedSlugs = new Set(seeds[kind].map((s) => s.slug));
  await updateJson<Doc<Item>>(`catalog-${kind}`, empty, (doc) => {
    doc.items ??= {};
    doc.removed ??= [];
    delete doc.items[slug];
    if (seedSlugs.has(slug) && !doc.removed.includes(slug)) doc.removed.push(slug);
  });
}

export async function resetEntry(kind: Kind, slug: string) {
  await updateJson<Doc<Item>>(`catalog-${kind}`, empty, (doc) => {
    delete doc.items?.[slug];
    doc.removed = (doc.removed ?? []).filter((s) => s !== slug);
  });
}
