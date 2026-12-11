import type { Metadata } from "next";
import Link from "next/link";
import { PostEditor } from "@/components/admin/PostEditor";
import { PageHead } from "@/components/admin/ui";
import { savePostAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { listMedia } from "@/lib/admin/media";
import { categories } from "@/lib/content/blog";

export const metadata: Metadata = { title: "New article" };

export default async function NewPost() {
  await requireAdmin();
  const images = (await listMedia().catch(() => [])).map((m) => m.name);
  return (
    <>
      <p className="adm-crumb"><Link href="/sw-admin/blog">← Blog</Link></p>
      <PageHead title="New article" />
      <PostEditor categories={categories} action={savePostAction.bind(null, "")} images={images} />
    </>
  );
}
