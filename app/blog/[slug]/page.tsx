import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCards } from "@/components/sections/blog/PostCards";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { AppLink } from "@/components/ui/AppLink";
import { categoryColors, postDate } from "@/data/blog";
import { brand, siteUrl } from "@/data/site";
import { getPost, getPosts } from "@/lib/content/blog";
import { cardImage } from "@/lib/og-cards";
import { ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

// articles added in the admin panel are built the first time they are visited
export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/blog/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getPost(slug)) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await find(params);
  return pageMetadata({ title: post.seoTitle, description: post.seoDescription, path: `/blog/${post.slug}`, keywords: post.tags, article: { publishedTime: post.publishedAt, authors: [brand] } });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await find(params);
  const related = (await getPosts()).filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);
  const url = `/blog/${post.slug}`;
  const jsonLd = [
    ...pageNodes({ name: post.title, description: post.seoDescription, crumbs: [["Blog", "/blog"], [post.title, url]] }),
    {
      "@type": "BlogPosting", headline: post.title, description: post.seoDescription, url: `${siteUrl}${url}`, mainEntityOfPage: { "@id": `${siteUrl}${url}#webpage` },
      datePublished: post.publishedAt, dateModified: post.updatedAt, keywords: post.tags.join(", "), articleSection: post.category, inLanguage: "en", wordCount: post.content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length, image: `${siteUrl}${cardImage(url).url}`,
      author: { "@type": "Organization", "@id": ids.org, name: brand, url: siteUrl }, publisher: { "@id": ids.org },
    },
  ];
  return (
    <>
      <JsonLd nodes={jsonLd} />
      <article className="section article">
        <header style={{ background: categoryColors[post.category] }}>
          <AppLink href="/blog">← All articles</AppLink>
          <p className="eyebrow">{post.category.toUpperCase()}</p>
          <h1>{post.title}</h1>
          <p>{brand} · {postDate(post.publishedAt)} · {post.readingTime} min read</p>
        </header>
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      <PostCards posts={related} />
      <PosterBanner />
    </>
  );
}
