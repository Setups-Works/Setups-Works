import type { Metadata } from "next";
import { PostCards } from "@/components/sections/blog/PostCards";
import { PageIntro } from "@/components/sections/shared/PageIntro";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { posts } from "@/data/blog";
import { brand } from "@/data/site";
import { siteUrl } from "@/data/site";
import { ids, JsonLd, pageMetadata, pageNodes, listNode } from "@/lib/seo";

const title = "Blog: Websites, Apps and AI for Businesses";
const description = "Straight answers from Setups Works on what software costs, which tools to choose and what AI can really do for a small business.";

export const metadata = {
  ...pageMetadata({ title, description, path: "/blog" }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/feed.xml" } },
};

const latest = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export default function BlogPage() {
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "CollectionPage", name: title, description: description, crumbs: [["Blog", "/blog"]] }), listNode("Articles", latest.map((p) => [p.title, `/blog/${p.slug}`])), {
        "@type": "Blog", "@id": `${siteUrl}/blog#blog`, name: title, description, url: `${siteUrl}/blog`, publisher: { "@id": ids.org },
        blogPost: latest.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${siteUrl}/blog/${p.slug}`, datePublished: p.publishedAt })),
      }]} />
      <PageIntro icon="pen" eyebrow={["THE", "BLOG"]} title={["Notes from", "building software"]} intro="Plain answers to the questions we get asked before a project starts." chips={["business", "technology"]} />
      <PostCards posts={latest} />
      <PosterBanner />
    </>
  );
}
