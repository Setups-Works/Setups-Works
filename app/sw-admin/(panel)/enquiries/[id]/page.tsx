import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, ConfirmButton, SubmitButton } from "@/components/admin/forms";
import { Field, PageHead, Pill, when } from "@/components/admin/ui";
import { deleteEnquiry, updateEnquiry } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { getEnquiry } from "@/lib/admin/records";
import { enquiryStatuses } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: PageProps<"/sw-admin/enquiries/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const e = await getEnquiry(id);
  if (!e) notFound();
  const reply = `mailto:${e.email}?subject=${encodeURIComponent(`Re: ${e.service ? `${e.service} enquiry` : "your enquiry to Setups Works"}`)}`;

  return (
    <>
      <p className="adm-crumb"><Link href="/sw-admin/enquiries">← Enquiries</Link></p>
      <PageHead title={e.name} sub={<>Received {when(e.createdAt)} · <Pill value={e.status} /></>}>
        <a className="adm-btn primary" href={reply}>Reply by email</a>
        {e.phone && <a className="adm-btn" href={`tel:${e.phone.replace(/\s/g, "")}`}>Call</a>}
      </PageHead>

      <div className="adm-grid detail">
        <section className="adm-card">
          <h2>Message</h2>
          <p className="adm-message">{e.message}</p>
          <dl className="adm-kvs">
            <Field label="Email"><a href={`mailto:${e.email}`}>{e.email}</a></Field>
            <Field label="Phone">{e.phone}</Field>
            <Field label="Company">{e.company}</Field>
            <Field label="Looking for">{e.service}</Field>
            <Field label="Budget">{e.budget}</Field>
            <Field label="Form">{e.kind === "quote" ? "Quotation request" : e.kind === "general" ? "General enquiry" : "Contact form"}</Field>
            <Field label="Page">{e.page}</Field>
          </dl>
        </section>

        <aside className="adm-stack">
          <section className="adm-card">
            <h2>Follow-up</h2>
            <ActionForm action={updateEnquiry.bind(null, e.id)} className="adm-form" resetKey={e.updatedAt}>
              <label className="adm-field"><span>Status</span>
                <select name="status" defaultValue={e.status}>{enquiryStatuses.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <label className="adm-field"><span>Private notes</span>
                <textarea name="notes" rows={6} defaultValue={e.notes} placeholder="Calls made, quote sent, next step…" />
              </label>
              <SubmitButton>Save</SubmitButton>
            </ActionForm>
          </section>
          <section className="adm-card">
            <h2>Danger zone</h2>
            <form action={deleteEnquiry.bind(null, e.id)}>
              <ConfirmButton message="Delete this enquiry? This cannot be undone.">Delete enquiry</ConfirmButton>
            </form>
          </section>
        </aside>
      </div>
    </>
  );
}
