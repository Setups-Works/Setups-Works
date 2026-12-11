import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Empty, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { schemas } from "@/lib/admin/schemas";
import { kinds, listEntries, type Kind } from "@/lib/content/catalog";

export async function generateMetadata({ params }: PageProps<"/sw-admin/[kind]">): Promise<Metadata> {
  const { kind } = await params;
  return { title: schemas[kind as Kind]?.label };
}

export default async function CatalogList({ params }: PageProps<"/sw-admin/[kind]">) {
  await requireAdmin();
  const { kind } = await params;
  if (!kinds.includes(kind as Kind)) notFound();
  const schema = schemas[kind as Kind];
  const rows = await listEntries(kind as Kind);
  return (
    <>
      <PageHead title={schema.label} sub={`Edit how each ${schema.singular} appears on the site. Changes go live as soon as you save.`}>
        <Link className="adm-btn primary" href={`${schema.base}/new`}>Add {schema.singular}</Link>
      </PageHead>
      {rows.length === 0 ? <Empty title={`No ${schema.label.toLowerCase()}`} /> : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead><tr><th>Name</th><th>Details</th><th>Source</th><th /></tr></thead>
            <tbody>
              {rows.map(({ item, builtIn, edited }) => (
                <tr key={item.slug}>
                  <td>
                    <Link href={`${schema.base}/${item.slug}`} className="adm-namecell">
                      <i className="adm-swatch" style={{ background: String(item.color ?? "#eee") }} />
                      <span><b>{String(item.name ?? item.title)}</b><small>{`${schema.live}${item.slug}`}</small></span>
                    </Link>
                  </td>
                  <td><small>{String(item.category ?? item.kind ?? item.short ?? "")}</small></td>
                  <td><small>{builtIn ? (edited ? "built in, edited" : "built in") : "added here"}</small></td>
                  <td className="end"><Link className="adm-btn sm" href={`${schema.base}/${item.slug}`}>Edit</Link> <a href={`${schema.live}${item.slug}`} target="_blank" rel="noreferrer">View ↗</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
