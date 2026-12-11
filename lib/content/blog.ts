// The blog as the site reads it: the articles written in data/blog.ts plus anything added or
// changed in the admin panel. An admin edit of a built-in article replaces it; deleting one hides it.
import { categoryColors, posts as seeded, type Post } from "@/data/blog";
import { readJson, updateJson } from "@/lib/admin/store";
import { cleanHtml, readingMinutes, slugify } from "./slug";

export type PostStatus = "published" | "draft";
export type PostRecord = Post & { status: PostStatus; updatedAt: string; builtIn: boolean; /** a built-in article that has been changed in the admin panel */ edited: boolean };

type Doc = { items: Record<string, Post & { status: PostStatus; updatedAt: string }>; removed: string[] };
const empty = (): Doc => ({ items: {}, removed: [] });

const seedSlugs = new Set(seeded.map((p) => p.slug));

export { cleanHtml, readingMinutes, slugify };

async function readAll(): Promise<PostRecord[]> {
  const doc = await readJson<Doc>("posts", empty());
  const items = doc.items ?? {};
  const base: PostRecord[] = seeded
    .filter((p) => !(doc.removed ?? []).includes(p.slug) && !items[p.slug])
    .map((p) => ({ ...p, status: "published", updatedAt: p.publishedAt, builtIn: true, edited: false }));
  const edited: PostRecord[] = Object.values(items).map((p) => ({ ...p, builtIn: seedSlugs.has(p.slug), edited: seedSlugs.has(p.slug) }));
  return [...base, ...edited].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Everything, drafts included. For the admin panel. */
export const getAllPosts = readAll;
export const getAnyPost = async (slug: string) => (await readAll()).find((p) => p.slug === slug);

/** What visitors may see. */
export const getPosts = async () => (await readAll()).filter((p) => p.status === "published");
export const getPost = async (slug: string) => (await getPosts()).find((p) => p.slug === slug);

export type PostInput = {
  title: string; slug: string; excerpt: string; category: string; tags: string[]; publishedAt: string;
  seoTitle: string; seoDescription: string; content: string; status: PostStatus;
};

/** Saves an article. `originalSlug` is the address it had before, empty for a new one. */
export async function savePost(originalSlug: string, input: PostInput): Promise<{ ok: true; slug: string } | { ok: false; error: string }> {
  const slug = slugify(input.slug || input.title);
  if (!input.title.trim()) return { ok: false, error: "Add a title." };
  if (!slug) return { ok: false, error: "Add a web address (slug) made of letters or numbers." };
  if (!input.content.trim()) return { ok: false, error: "The article is empty." };
  const date = new Date(input.publishedAt);
  if (Number.isNaN(date.getTime())) return { ok: false, error: "The date is not valid." };

  const taken = (await readAll()).some((p) => p.slug === slug && p.slug !== originalSlug);
  if (taken) return { ok: false, error: `Another article already uses the address "${slug}".` };

  const content = cleanHtml(input.content);
  const record = {
    slug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    category: input.category.trim() || "Business",
    tags: input.tags.map((t) => t.trim()).filter(Boolean),
    readingTime: readingMinutes(content),
    publishedAt: date.toISOString(),
    seoTitle: input.seoTitle.trim() || input.title.trim(),
    seoDescription: input.seoDescription.trim() || input.excerpt.trim(),
    content,
    status: input.status,
    updatedAt: new Date().toISOString(),
  };
  await updateJson<Doc>("posts", empty, (doc) => {
    doc.items ??= {};
    doc.removed ??= [];
    if (originalSlug && originalSlug !== slug) {
      delete doc.items[originalSlug];
      if (seedSlugs.has(originalSlug) && !doc.removed.includes(originalSlug)) doc.removed.push(originalSlug);
    }
    doc.removed = doc.removed.filter((s) => s !== slug);
    doc.items[slug] = record;
  });
  return { ok: true, slug };
}

export async function deletePost(slug: string) {
  await updateJson<Doc>("posts", empty, (doc) => {
    doc.items ??= {};
    doc.removed ??= [];
    delete doc.items[slug];
    if (seedSlugs.has(slug) && !doc.removed.includes(slug)) doc.removed.push(slug);
  });
}

/** Puts a built-in article back to the way it is written in data/blog.ts. */
export async function resetPost(slug: string) {
  await updateJson<Doc>("posts", empty, (doc) => {
    delete doc.items?.[slug];
    doc.removed = (doc.removed ?? []).filter((s) => s !== slug);
  });
}

/** The colour of each category comes from data/blog.ts, so only these can be picked. */
export const categories = Object.keys(categoryColors);
