// CSV and full-backup downloads. Only for signed-in admins.
import { isAdmin, unauthorized } from "@/lib/admin/auth";
import { getApplications, getEnquiries } from "@/lib/admin/records";
import { allCollections } from "@/lib/admin/store";

export const runtime = "nodejs";

// a leading = + - @ would run as a formula when the file is opened in a spreadsheet
const cell = (v: unknown) => {
  const text = String(v ?? "");
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};
const csv = (head: string[], rows: unknown[][]) => [head, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
const file = (body: string, name: string, type: string) =>
  new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8`, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "private, no-store" } });

export async function GET(_request: Request, { params }: RouteContext<"/sw-admin/export/[kind]">) {
  if (!(await isAdmin())) return unauthorized();
  const { kind } = await params;
  const day = new Date().toISOString().slice(0, 10);

  if (kind === "enquiries") {
    const rows = await getEnquiries();
    return file(csv(["Received", "Status", "Type", "Name", "Email", "Phone", "Company", "Service", "Budget", "Message", "Notes"],
      rows.map((e) => [e.createdAt, e.status, e.kind, e.name, e.email, e.phone, e.company, e.service, e.budget, e.message, e.notes])), `enquiries-${day}.csv`, "text/csv");
  }
  if (kind === "applications") {
    const rows = await getApplications();
    return file(csv(["Received", "Status", "Rating", "Role", "Name", "Email", "Phone", "City", "College", "Qualification", "Skills", "Links", "Resume link", "Can start", "Why", "Notes"],
      rows.map((a) => [a.createdAt, a.status, a.rating || "", a.roleTitle, a.name, a.email, a.phone, a.city, a.college, a.qualification, a.skills, a.links, a.resumeLink, a.start, a.why, a.notes])), `applications-${day}.csv`, "text/csv");
  }
  if (kind === "backup") {
    // every JSON collection in one file; uploaded files are not included
    return file(JSON.stringify({ exportedAt: new Date().toISOString(), ...(await allCollections()) }, null, 2), `setups-works-backup-${day}.json`, "application/json");
  }
  return new Response("Not found", { status: 404 });
}
