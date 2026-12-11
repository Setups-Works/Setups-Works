// Receives an internship application, saves it for the admin panel and emails a copy.
// Email needs SMTP_HOST, SMTP_USER and SMTP_PASS (and optionally SMTP_PORT, SMTP_FROM, APPLY_TO) in the environment.
import { getRoles } from "@/lib/content/catalog";
import { notify } from "@/lib/admin/mail";
import { addApplication, getSettings, notifyAddress } from "@/lib/admin/records";
import { newId, putFile } from "@/lib/admin/store";

export const runtime = "nodejs";

const MAX_FILE = 4 * 1024 * 1024; // keeps the upload under the host's request size limit
const hits = new Map<string, number[]>();

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

/** Best-effort limit: five applications an hour from one address. */
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return fail("Too many applications from this address. Please try again later.", 429);

  if (!(await getSettings()).hiring.internshipsOpen) return fail("Internship applications are closed right now.", 403);

  let data: FormData;
  try { data = await request.formData(); } catch { return fail("Could not read the form.", 400); }

  // a hidden field that only bots fill in
  if (clean(data.get("website"))) return Response.json({ ok: true });

  const field = (name: string, max?: number) => clean(data.get(name), max);
  const role = (await getRoles()).find((r) => r.slug === field("role"));
  const name = field("name", 120), mail = field("email", 160), phone = field("phone", 40);
  const why = field("why", 3000);
  if (!role || !name || !/^\S+@\S+\.\S+$/.test(mail) || !phone || !why || field("agree") !== "yes") {
    return fail("Please fill in the required fields.", 400);
  }

  const rows: [string, string][] = [
    ["Role", role.title],
    ["Name", name],
    ["Email", mail],
    ["Phone", phone],
    ["City", field("city", 120)],
    ["College or company", field("college", 200)],
    ["Qualification and year", field("qualification", 200)],
    ["Skills and tech known", field("skills", 1000)],
    ["Portfolio, GitHub or LinkedIn", field("links", 500)],
    ["Resume link", field("resumeLink", 500)],
    ["Can start from", field("start", 120)],
    ["Why they want to join", why],
    ["Accepts a 1 month unpaid internship", "Yes"],
  ];

  const file = data.get("resume");
  let attachments: { filename: string; content: Buffer }[] = [];
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE) return fail("The resume is larger than 4 MB. Share a link instead, or use a smaller file.", 413);
    if (!/\.(pdf|docx?)$/i.test(file.name)) return fail("Upload the resume as a PDF or Word file.", 400);
    attachments = [{ filename: file.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await file.arrayBuffer()) }];
  }

  // save first, so an application is never lost when email is down
  let saved = false;
  try {
    let resume: { name: string; stored: string; size: number } | undefined;
    if (attachments[0] && file instanceof File) {
      const stored = `${newId()}-${attachments[0].filename.replace(/[^\w.\-]/g, "_")}`.slice(0, 120);
      await putFile("resumes", stored, attachments[0].content);
      resume = { name: attachments[0].filename, stored, size: file.size };
    }
    await addApplication({
      role: role.slug, roleTitle: role.title, name, email: mail, phone,
      city: field("city", 120), college: field("college", 200), qualification: field("qualification", 200),
      skills: field("skills", 1000), links: field("links", 500), resumeLink: field("resumeLink", 500), start: field("start", 120), why, resume,
    });
    saved = true;
  } catch (err) {
    console.error("apply: could not save", err);
  }

  const sent = await notify({
    to: await notifyAddress(), subject: `Internship application: ${role.title}: ${name}`,
    replyTo: { name, email: mail }, rows, attachments,
  });
  if (!saved && !sent) return fail("not_configured", 503);
  return Response.json({ ok: true });
}
