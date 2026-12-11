import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/forms";
import { PostEditor } from "@/components/admin/PostEditor";
import { PageHead, when } from "@/components/admin/ui";
import { deletePostAction, resetPostAction, savePostAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { listMedia } from "@/lib/admin/media";
import { categories, getAnyPost } from "@/lib/content/blog";

export const metadata: Metadata = { title: "Edit article" };

export default async function EditPost({ params, searchParams }: PageProps<"/sw-admin/blog/[slug]">) {
  await requireAdmin();
  const { slug } = await params;
  const { saved } = await searchParams;
  const post = await getAnyPost(slug);
  if (!post) notFound();
  const images = (await listMedia().catch(() => [])).map((m) => m.name);

  return (
    <>
      <p className="adm-crumb"><Link href="/sw-admin/blog">← Blog</Link></p>
      <PageHead title={post.title} sub={`Last saved ${when(post.updatedAt)}`}>
        {post.status === "published" && <a className="adm-btn" href={`/blog/${post.slug}`} target="_blank" rel="noreferrer">View live ↗</a>}
      </PageHead>
      {saved && <p className="adm-flash ok" role="status">{saved === "draft" ? "Saved as a draft. It is not on the site." : "Published. The change is live."}</p>}
      <PostEditor key={`${post.slug}-${post.updatedAt}`} post={post} categories={categories} action={savePostAction.bind(null, post.slug)} images={images} />
      <section className="adm-card adm-danger">
        <h2>Danger zone</h2>
        <div className="adm-actions">
          {post.edited && (
            <form action={resetPostAction.bind(null, post.slug)}>
              <ConfirmButton className="adm-btn" message="Discard your edits and go back to the original text?">Restore original text</ConfirmButton>
            </form>
          )}
          <form action={deletePostAction.bind(null, post.slug)}>
            <ConfirmButton message={post.builtIn ? "Remove this article from the site? It is built in, so you can bring it back only by editing the code." : "Delete this article? This cannot be undone."}>Delete article</ConfirmButton>
          </form>
        </div>
      </section>
    </>
  );
}
