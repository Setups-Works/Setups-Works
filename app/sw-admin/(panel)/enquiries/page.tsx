import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/admin/forms";
import { Empty, PageHead, Pill, Tabs, ago } from "@/components/admin/ui";
import { bulkEnquiries } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { getEnquiries } from "@/lib/admin/records";
import { enquiryStatuses } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Enquiries" };

export default async function Enquiries({ searchParams }: PageProps<"/sw-admin/enquiries">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "";
  const q = (typeof sp.q === "string" ? sp.q : "").trim().toLowerCase();
  const all = await getEnquiries();
  const rows = all.filter((e) => (!status || e.status === status) && (!q || [e.name, e.email, e.phone, e.company, e.service, e.message].some((v) => v.toLowerCase().includes(q))));

  return (
    <>
      <PageHead title="Enquiries" sub="Messages from the contact, quotation and enquiry forms.">
        <a className="adm-btn" href="/sw-admin/export/enquiries">Export CSV</a>
      </PageHead>

      <div className="adm-toolbar-row">
        <Tabs base="/sw-admin/enquiries" current={status} options={[{ value: "", label: "All", count: all.length }, ...enquiryStatuses.map((s) => ({ value: s, label: s, count: all.filter((e) => e.status === s).length }))]} />
        <form className="adm-search" action="/sw-admin/enquiries">
          {status && <input type="hidden" name="status" value={status} />}
          <input type="search" name="q" defaultValue={q} placeholder="Search name, email, message…" aria-label="Search enquiries" />
        </form>
      </div>

      {rows.length === 0 ? (
        <Empty title={all.length ? "Nothing matches" : "No enquiries yet"}>{all.length ? "Try another filter or search." : "They appear here when someone uses the contact or quotation form."}</Empty>
      ) : (
        <form action={bulkEnquiries} className="adm-table-wrap">
          <div className="adm-bulk">
            <select name="bulkStatus" aria-label="Set status">
              {enquiryStatuses.map((s) => <option key={s} value={s}>Mark as {s}</option>)}
            </select>
            <button type="submit" name="intent" value="status" className="adm-btn">Apply to selected</button>
            <ConfirmButton name="intent" value="delete" message="Delete the selected enquiries? This cannot be undone.">Delete selected</ConfirmButton>
          </div>
          <table className="adm-table">
            <thead><tr><th className="chk"><span className="sr">Select</span></th><th>From</th><th>About</th><th>Status</th><th>Received</th></tr></thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className={e.status === "new" ? "unread" : undefined}>
                  <td className="chk"><input type="checkbox" name="id" value={e.id} aria-label={`Select ${e.name}`} /></td>
                  <td><Link href={`/sw-admin/enquiries/${e.id}`}><b>{e.name}</b><small>{e.email}</small></Link></td>
                  <td><Link href={`/sw-admin/enquiries/${e.id}`}><span>{e.service || (e.kind === "general" ? "General enquiry" : "Contact")}{e.budget && e.budget !== "Not sure yet" ? ` · ${e.budget}` : ""}</span><small>{e.message.slice(0, 90)}{e.message.length > 90 ? "…" : ""}</small></Link></td>
                  <td><Pill value={e.status} /></td>
                  <td><small>{ago(e.createdAt)}</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </form>
      )}
    </>
  );
}
