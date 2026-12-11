import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/admin/forms";
import { Empty, PageHead, Pill, Stars, Tabs, ago } from "@/components/admin/ui";
import { bulkApplications } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { getApplications } from "@/lib/admin/records";
import { getRoles } from "@/lib/content/catalog";
import { applicationStatuses } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Applications" };

export default async function Applications({ searchParams }: PageProps<"/sw-admin/applications">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "";
  const role = typeof sp.role === "string" ? sp.role : "";
  const q = (typeof sp.q === "string" ? sp.q : "").trim().toLowerCase();
  const all = await getApplications();
  // every current role, plus any that applicants chose before it was renamed or removed
  const known = new Map((await getRoles()).map((r) => [r.slug, r.title]));
  for (const a of all) if (!known.has(a.role)) known.set(a.role, a.roleTitle);
  const roles = [...known.entries()];
  const rows = all.filter((a) => (!status || a.status === status) && (!role || a.role === role)
    && (!q || [a.name, a.email, a.phone, a.college, a.skills, a.city].some((v) => v.toLowerCase().includes(q))));

  return (
    <>
      <PageHead title="Applications" sub="Internship applications from the careers pages.">
        <a className="adm-btn" href="/sw-admin/export/applications">Export CSV</a>
      </PageHead>

      <div className="adm-toolbar-row">
        <Tabs base="/sw-admin/applications" current={status} options={[{ value: "", label: "All", count: all.length }, ...applicationStatuses.map((s) => ({ value: s, label: s, count: all.filter((a) => a.status === s).length }))]} />
        <form className="adm-search" action="/sw-admin/applications">
          {status && <input type="hidden" name="status" value={status} />}
          <select name="role" defaultValue={role} aria-label="Filter by role">
            <option value="">All roles</option>
            {roles.map(([slug, title]) => <option key={slug} value={slug}>{title}</option>)}
          </select>
          <input type="search" name="q" defaultValue={q} placeholder="Search name, college, skills…" aria-label="Search applications" />
          <button type="submit" className="adm-btn">Filter</button>
          {(role || q) && <Link className="adm-btn" href={status ? `/sw-admin/applications?status=${status}` : "/sw-admin/applications"}>Clear</Link>}
        </form>
      </div>

      {rows.length === 0 ? (
        <Empty title={all.length ? "Nothing matches" : "No applications yet"}>{all.length ? "Try another filter or search." : "They appear here when someone applies from a role page."}</Empty>
      ) : (
        <form action={bulkApplications} className="adm-table-wrap">
          <div className="adm-bulk">
            <select name="bulkStatus" aria-label="Set status">
              {applicationStatuses.map((s) => <option key={s} value={s}>Mark as {s}</option>)}
            </select>
            <button type="submit" name="intent" value="status" className="adm-btn">Apply to selected</button>
            <ConfirmButton name="intent" value="delete" message="Delete the selected applications and their resumes? This cannot be undone.">Delete selected</ConfirmButton>
          </div>
          <table className="adm-table">
            <thead><tr><th className="chk"><span className="sr">Select</span></th><th>Applicant</th><th>Role</th><th>Rating</th><th>Status</th><th>Received</th></tr></thead>
            <tbody>
              {rows.map((a) => (
                <tr key={a.id} className={a.status === "new" ? "unread" : undefined}>
                  <td className="chk"><input type="checkbox" name="id" value={a.id} aria-label={`Select ${a.name}`} /></td>
                  <td><Link href={`/sw-admin/applications/${a.id}`}><b>{a.name}</b><small>{a.college || a.email}</small></Link></td>
                  <td>{a.roleTitle}</td>
                  <td><Stars n={a.rating} /></td>
                  <td><Pill value={a.status} /></td>
                  <td><small>{ago(a.createdAt)}</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </form>
      )}
    </>
  );
}
