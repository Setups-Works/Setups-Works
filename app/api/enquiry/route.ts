// Receives the contact, quotation and enquiry forms, saves them for the admin panel and emails a copy.
import { addEnquiry, notifyAddress } from "@/lib/admin/records";
import { notify } from "@/lib/admin/mail";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

/** Best-effort limit: ten messages an hour from one address. */
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 10;
};

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return fail("Too many messages from this address. Please try again later.", 429);

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return fail("Could not read the form.", 400); }

  // a hidden field that only bots fill in
  if (clean(body.website)) return Response.json({ ok: true });

  const kind = body.kind === "quote" || body.kind === "general" ? body.kind : "contact";
  const name = clean(body.name, 120), email = clean(body.email, 160), message = clean(body.message, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) return fail("Please fill in your name, email and message.", 400);

  const record = {
    kind, name, email, message,
    phone: clean(body.phone, 40), company: clean(body.company, 160), service: clean(body.service, 120),
    budget: clean(body.budget, 60), page: clean(body.page, 200),
  } as const;

  try {
    await addEnquiry(record);
  } catch (err) {
    console.error("enquiry: could not save", err);
    // the form falls back to the visitor's email app
    return fail("not_configured", 503);
  }

  // best effort: the enquiry is already saved
  await notify({
    to: await notifyAddress(),
    subject: kind === "quote" ? `Quotation request: ${record.service || "project"}: ${name}` : `Enquiry from ${name}`,
    replyTo: { name, email },
    rows: [["Name", name], ["Email", email], ["Phone", record.phone], ["Company", record.company], ["Service", record.service], ["Budget", record.budget], ["Message", message]],
  });
  return Response.json({ ok: true });
}
