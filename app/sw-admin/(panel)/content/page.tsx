import type { Metadata } from "next";
import { PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getAllPosts } from "@/lib/content/blog";
import { getCatalog } from "@/lib/content/catalog";

export const metadata: Metadata = { title: "Site content" };

type Row = { name: string; href: string; note?: string };

export default async function ContentPage() {
  await requireAdmin();
  const posts = await getAllPosts();
  const { apps, products, projects, services, roles } = await getCatalog();
  const groups: { title: string; file: string; editable?: string; rows: Row[] }[] = [
    { title: "Blog articles", file: "data/blog.ts", editable: "/sw-admin/blog", rows: posts.map((p) => ({ name: p.title, href: `/blog/${p.slug}`, note: p.status === "draft" ? "draft" : undefined })) },
    { title: "Products", file: "data/products.ts", editable: "/sw-admin/products", rows: products.map((p) => ({ name: p.name, href: `/products/${p.slug}` })) },
    { title: "Services", file: "data/services.ts", editable: "/sw-admin/services", rows: services.map((s) => ({ name: s.name, href: `/services/${s.slug}` })) },
    { title: "Client projects", file: "data/projects.ts", editable: "/sw-admin/projects", rows: projects.map((p) => ({ name: p.name, href: `/projects/${p.slug}` })) },
    { title: "Android apps", file: "data/apps.ts", editable: "/sw-admin/apps", rows: apps.map((a) => ({ name: a.name, href: `/apps/${a.slug}` })) },
    { title: "Internship roles", file: "data/careers.ts", editable: "/sw-admin/roles", rows: roles.map((r) => ({ name: r.title, href: `/careers/${r.slug}` })) },
  ];
  return (
    <>
      <PageHead title="Site content" sub="Every page on the site, with a link to open it. Everything here is edited in the admin panel except the pages written in the code, such as About and the policies." />
      <div className="adm-grid two">
        {groups.map((g) => (
          <section key={g.title} className="adm-card">
            <div className="adm-card-head">
              <h2>{g.title} <small className="adm-count">{g.rows.length}</small></h2>
              {g.editable ? <a href={g.editable}>Edit in admin</a> : <code title="Edit this file to change the content">{g.file}</code>}
            </div>
            <ul className="adm-list compact">
              {g.rows.map((r) => (
                <li key={r.href}><a href={r.href} target="_blank" rel="noreferrer"><div><b>{r.name}</b></div><div className="end">{r.note && <span className="adm-pill draft">{r.note}</span>}<small>{r.href} ↗</small></div></a></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
