import type { Metadata } from "next";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { PageHead } from "@/components/admin/ui";
import { saveSettingsAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { mailReady } from "@/lib/admin/mail";
import { getSettings } from "@/lib/admin/records";
import { storageReady } from "@/lib/admin/store";
import { email } from "@/data/site";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin();
  const [s, storage] = await Promise.all([getSettings(), storageReady()]);
  return (
    <>
      <PageHead title="Settings" />
      <div className="adm-grid two">
        <section className="adm-card">
          <h2>Careers</h2>
          <ActionForm action={saveSettingsAction} className="adm-form">
            <label className="adm-check"><input type="checkbox" name="internshipsOpen" defaultChecked={s.hiring.internshipsOpen} /> <span><b>Internships are open</b><small>When off, role pages say applications are closed and the form is hidden.</small></span></label>
            <label className="adm-check"><input type="checkbox" name="jobsOpen" defaultChecked={s.hiring.jobsOpen} /> <span><b>Full-time jobs are open</b><small>Changes the badge in the Jobs section.</small></span></label>
            <label className="adm-field"><span>Jobs notice</span>
              <textarea name="jobsNote" rows={3} maxLength={400} defaultValue={s.hiring.jobsNote} />
            </label>
            <h2 className="adm-sub">Notifications</h2>
            <label className="adm-field"><span>Send enquiry and application emails to</span>
              <input type="email" name="notifyEmail" defaultValue={s.notifyEmail} placeholder={email} />
              <small>{mailReady() ? "Email sending is configured on the server." : "Email sending is not configured, so nothing is sent. Everything is still saved here."}</small>
            </label>
            <SubmitButton>Save settings</SubmitButton>
          </ActionForm>
        </section>

        <div className="adm-stack">
          <section className="adm-card">
            <h2>Data and backup</h2>
            <p className="adm-muted">Everything is stored in:</p>
            <p><code>{storage.where}</code></p>
            <p className={`adm-flash ${storage.ok ? "ok" : "error"}`}>{storage.ok ? "Writable." : `Not writable: ${storage.error}`}</p>
            <div className="adm-actions">
              <a className="adm-btn" href="/sw-admin/export/backup">Download backup (JSON)</a>
              <a className="adm-btn" href="/sw-admin/export/enquiries">Enquiries CSV</a>
              <a className="adm-btn" href="/sw-admin/export/applications">Applications CSV</a>
            </div>
            <p className="adm-muted">The backup holds enquiries, applications, articles, settings and the activity log. Uploaded images and resumes are stored separately in the same place.</p>
          </section>
          <section className="adm-card">
            <h2>Sign-in</h2>
            <p className="adm-muted">The password is the <code>ADMIN_PASSWORD</code> environment variable. To change it, edit the variable on the server and restart. Sessions last twelve hours.</p>
          </section>
        </div>
      </div>
    </>
  );
}
