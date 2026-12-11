import type { Metadata } from "next";
import Link from "next/link";
import { Empty, PageHead, Pill, Tabs, day } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getAllPosts } from "@/lib/content/blog";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogAdmin({ searchParams }: PageProps<"/sw-admin/blog">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "";
  const q = (typeof sp.q === "string" ? sp.q : "").trim().toLowerCase();
  const all = await getAllPosts();
  const rows = all.filter((p) => (!status || p.status === status) && (!q || [p.title, p.category, p.tags.join(" ")].some((v) => v.toLowerCase().includes(q))));

  return (
    <>
      <PageHead title="Blog" sub="Write, edit and publish articles. Changes go live as soon as you save.">
        <Link className="adm-btn primary" href="/sw-admin/blog/new">New article</Link>
      </PageHead>

      <div className="adm-toolbar-row">
        <Tabs base="/sw-admin/blog" current={status} options={[
          { value: "", label: "All", count: all.length },
          { value: "published", label: "Published", count: all.filter((p) => p.status === "published").length },
          { value: "draft", label: "Drafts", count: all.filter((p) => p.status === "draft").length },
        ]} />
        <form className="adm-search" action="/sw-admin/blog">
          {status && <input type="hidden" name="status" value={status} />}
          <input type="search" name="q" defaultValue={q} placeholder="Search title, category, tag…" aria-label="Search articles" />
        </form>
      </div>

      {rows.length === 0 ? <Empty title="No articles">{all.length ? "Nothing matches that filter." : "Write the first one."}</Empty> : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th /></tr></thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.slug}>
                  <td><Link href={`/sw-admin/blog/${p.slug}`}><b>{p.title}</b><small>/blog/{p.slug}{p.builtIn ? " · built in" : ""}</small></Link></td>
                  <td>{p.category}</td>
                  <td><Pill value={p.status} /></td>
                  <td><small>{day(p.publishedAt)}</small></td>
                  <td className="end">{p.status === "published" && <a href={`/blog/${p.slug}`} target="_blank" rel="noreferrer">View ↗</a>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
