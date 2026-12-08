import { Reveal } from "@/components/motion/Reveal";
import { AppLink } from "@/components/ui/AppLink";
import { categoryColors, postDate, type Post } from "@/data/blog";

export function PostCards({ posts }: { posts: Post[] }) {
  return (
    <section className="section posts">
      {posts.map((post) => (
        <Reveal as="article" className="post-card" key={post.slug} y={70}>
          <AppLink href={`/blog/${post.slug}`}>
            <span className="post-cover" style={{ background: categoryColors[post.category] }}><b>{post.category}</b></span>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <small>{postDate(post.publishedAt)} · {post.readingTime} min read</small>
          </AppLink>
        </Reveal>
      ))}
    </section>
  );
}
