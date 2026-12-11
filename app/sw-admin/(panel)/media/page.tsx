import type { Metadata } from "next";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { MediaGrid } from "@/components/admin/MediaGrid";
import { Empty, PageHead } from "@/components/admin/ui";
import { uploadMedia } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { listMedia } from "@/lib/admin/media";

export const metadata: Metadata = { title: "Media" };

export default async function MediaPage() {
  await requireAdmin();
  const files = await listMedia().catch(() => []);
  return (
    <>
      <PageHead title="Media" sub="Images for articles. Upload here, then copy the link or insert from the article editor." />
      <section className="adm-card">
        <ActionForm action={uploadMedia} className="adm-form adm-upload">
          <label className="adm-field">
            <span>Choose images <small>PNG, JPG, WebP, GIF or AVIF, up to 5 MB each</small></span>
            <input type="file" name="files" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" multiple required />
          </label>
          <SubmitButton pending="Uploading…">Upload</SubmitButton>
        </ActionForm>
      </section>
      {files.length === 0 ? <Empty title="No images yet" /> : <MediaGrid files={files} />}
    </>
  );
}
