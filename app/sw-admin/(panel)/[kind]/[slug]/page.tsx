import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogForm } from "@/components/admin/CatalogForm";
import { ConfirmButton } from "@/components/admin/forms";
import { PageHead } from "@/components/admin/ui";
import { deleteEntryAction, resetEntryAction, saveEntryAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { listMedia } from "@/lib/admin/media";
import { iconNames, schemas } from "@/lib/admin/schemas";
import { appPageForEditing } from "@/data/appContent";
import type { StoreApp } from "@/types";
import { getEntry, kinds, type Kind } from "@/lib/content/catalog";

export const metadata: Metadata = { title: "Edit" };

export default async function EditEntry({ params, searchParams }: PageProps<"/sw-admin/[kind]/[slug]">) {
  await requireAdmin();
  const { kind, slug } = await params;
  const { saved } = await searchParams;
  if (!kinds.includes(kind as Kind)) notFound();
  const k = kind as Kind;
  const entry = await getEntry(k, slug);
  if (!entry) notFound();
  const schema = schemas[k];
  const images = (await listMedia().catch(() => [])).map((m) => m.name);
  return (
    <>
      <p className="adm-crumb"><Link href={schema.base}>← {schema.label}</Link></p>
      <PageHead title={String(entry.item.name ?? entry.item.title)} sub={entry.builtIn ? (entry.edited ? "Built in, with your edits" : "Built in. Saving makes your version the one shown.") : "Added in the admin panel"}>
        <a className="adm-btn" href={`${schema.live}${slug}`} target="_blank" rel="noreferrer">View live ↗</a>
      </PageHead>
      {saved && <p className="adm-flash ok" role="status">Saved. The change is live.</p>}
      <CatalogForm kind={k} preview={schema.preview} key={JSON.stringify(entry.item).length + slug} schema={schema} record={k === "apps" ? { ...entry.item, page: appPageForEditing(entry.item as unknown as StoreApp) } : entry.item} slug={slug} isNew={false} action={saveEntryAction.bind(null, k, slug)} images={images} icons={iconNames} />
      <section className="adm-card adm-danger">
        <h2>Danger zone</h2>
        <div className="adm-actions">
          {entry.edited && (
            <form action={resetEntryAction.bind(null, k, slug)}>
              <ConfirmButton className="adm-btn" message="Discard your edits and go back to the original?">Restore original</ConfirmButton>
            </form>
          )}
          <form action={deleteEntryAction.bind(null, k, slug)}>
            <ConfirmButton message={entry.builtIn ? "Remove this from the site? It is built in, so only a developer can bring it back." : "Delete this? This cannot be undone."}>Delete {schema.singular}</ConfirmButton>
          </form>
        </div>
      </section>
    </>
  );
}
