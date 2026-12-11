import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm, ConfirmButton, SubmitButton } from "@/components/admin/forms";
import { Field, PageHead, Pill, when } from "@/components/admin/ui";
import { deleteApplication, updateApplication } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { getApplication } from "@/lib/admin/records";
import { applicationStatuses } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Application" };

const safeLink = (url: string) => (/^https?:\/\//i.test(url) ? url : /^[\w.-]+\.[a-z]{2,}/i.test(url) ? `https://${url}` : "");
const size = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default async function ApplicationPage({ params }: PageProps<"/sw-admin/applications/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const a = await getApplication(id);
  if (!a) notFound();
  const links = a.links.split(/[\s,]+/).filter(Boolean);

  return (
    <>
      <p className="adm-crumb"><Link href="/sw-admin/applications">← Applications</Link></p>
      <PageHead title={a.name} sub={<>{a.roleTitle} · received {when(a.createdAt)} · <Pill value={a.status} /></>}>
        <a className="adm-btn primary" href={`mailto:${a.email}?subject=${encodeURIComponent(`Your Setups Works internship application: ${a.roleTitle}`)}`}>Email applicant</a>
        {a.resume && <a className="adm-btn" href={`/sw-admin/files/${a.id}`}>Download resume</a>}
      </PageHead>

      <div className="adm-grid detail">
        <section className="adm-card">
          <h2>Why they want to join</h2>
          <p className="adm-message">{a.why}</p>
          <dl className="adm-kvs">
            <Field label="Email"><a href={`mailto:${a.email}`}>{a.email}</a></Field>
            <Field label="Phone"><a href={`tel:${a.phone.replace(/\s/g, "")}`}>{a.phone}</a></Field>
            <Field label="City">{a.city}</Field>
            <Field label="College or company">{a.college}</Field>
            <Field label="Qualification">{a.qualification}</Field>
            <Field label="Skills">{a.skills}</Field>
            <Field label="Links">{links.length > 0 && links.map((l) => safeLink(l) ? <a key={l} href={safeLink(l)} target="_blank" rel="noreferrer noopener">{l}</a> : <span key={l}>{l} </span>)}</Field>
            <Field label="Resume link">{a.resumeLink && (safeLink(a.resumeLink) ? <a href={safeLink(a.resumeLink)} target="_blank" rel="noreferrer noopener">{a.resumeLink}</a> : a.resumeLink)}</Field>
            <Field label="Resume file">{a.resume && <a href={`/sw-admin/files/${a.id}`}>{a.resume.name} ({size(a.resume.size)})</a>}</Field>
            <Field label="Can start">{a.start}</Field>
          </dl>
        </section>

        <aside className="adm-stack">
          <section className="adm-card">
            <h2>Review</h2>
            <ActionForm action={updateApplication.bind(null, a.id)} className="adm-form" resetKey={a.updatedAt}>
              <label className="adm-field"><span>Stage</span>
                <select name="status" defaultValue={a.status}>{applicationStatuses.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <label className="adm-field"><span>Rating</span>
                <select name="rating" defaultValue={a.rating}>
                  <option value={0}>Not rated</option>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{"★".repeat(n)} {n} of 5</option>)}
                </select>
              </label>
              <label className="adm-field"><span>Private notes</span>
                <textarea name="notes" rows={6} defaultValue={a.notes} placeholder="Interview feedback, task results…" />
              </label>
              <SubmitButton>Save</SubmitButton>
            </ActionForm>
          </section>
          <section className="adm-card">
            <h2>Danger zone</h2>
            <form action={deleteApplication.bind(null, a.id)}>
              <ConfirmButton message="Delete this application and the resume? This cannot be undone.">Delete application</ConfirmButton>
            </form>
          </section>
        </aside>
      </div>
    </>
  );
}
