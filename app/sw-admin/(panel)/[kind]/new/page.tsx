import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogForm } from "@/components/admin/CatalogForm";
import { PageHead } from "@/components/admin/ui";
import { saveEntryAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { listMedia } from "@/lib/admin/media";
import { iconNames, schemas } from "@/lib/admin/schemas";
import { kinds, type Kind } from "@/lib/content/catalog";

export const metadata: Metadata = { title: "Add" };

export default async function NewEntry({ params }: PageProps<"/sw-admin/[kind]/new">) {
  await requireAdmin();
  const { kind } = await params;
  if (!kinds.includes(kind as Kind)) notFound();
  const schema = schemas[kind as Kind];
  const images = (await listMedia().catch(() => [])).map((m) => m.name);
  return (
    <>
      <p className="adm-crumb"><Link href={schema.base}>← {schema.label}</Link></p>
      <PageHead title={`Add ${schema.singular}`} />
      <CatalogForm kind={kind as Kind} preview={schema.preview} schema={schema} record={schema.blank} slug="" isNew action={saveEntryAction.bind(null, kind as Kind, "")} images={images} icons={iconNames} />
    </>
  );
}
