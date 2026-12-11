import Link from "next/link";
import { Empty, PageHead, Pill, ago } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { mailReady } from "@/lib/admin/mail";
import { listMedia } from "@/lib/admin/media";
import { getActivity, getApplications, getEnquiries } from "@/lib/admin/records";
import { storageReady } from "@/lib/admin/store";
import { getAllPosts } from "@/lib/content/blog";

const DAYS = 14;

export default async function Dashboard() {
  await requireAdmin();
  const [enquiries, applications, posts, activity, media, storage] = await Promise.all([
    getEnquiries(), getApplications(), getAllPosts(), getActivity(), listMedia().catch(() => []), storageReady(),
  ]);

  const stamp = (d: Date) => d.toISOString().slice(0, 10);
  const days = Array.from({ length: DAYS }, (_, i) => stamp(new Date(Date.now() - (DAYS - 1 - i) * 86400000)));
  const count = (rows: { createdAt: string }[], d: string) => rows.filter((r) => r.createdAt.slice(0, 10) === d).length;
  const series = days.map((d) => ({ d, e: count(enquiries, d), a: count(applications, d) }));
  const peak = Math.max(1, ...series.map((s) => s.e + s.a));

  const week = Date.now() - 7 * 86400000;
  const stats = [
    { label: "New enquiries", value: enquiries.filter((e) => e.status === "new").length, sub: `${enquiries.filter((e) => +new Date(e.createdAt) > week).length} this week`, href: "/sw-admin/enquiries?status=new" },
    { label: "New applications", value: applications.filter((a) => a.status === "new").length, sub: `${applications.filter((a) => +new Date(a.createdAt) > week).length} this week`, href: "/sw-admin/applications?status=new" },
    { label: "Published articles", value: posts.filter((p) => p.status === "published").length, sub: `${posts.filter((p) => p.status === "draft").length} drafts`, href: "/sw-admin/blog" },
    { label: "Images", value: media.length, sub: "in the media library", href: "/sw-admin/media" },
  ];
  const won = enquiries.filter((e) => e.status === "won").length;
  const closed = enquiries.filter((e) => e.status === "won" || e.status === "lost").length;

  const checks = [
    { ok: storage.ok, text: storage.ok ? `Storage is writable (${storage.where})` : `Cannot write to ${storage.where}: ${storage.error}`, hint: "Check ADMIN_S3_BUCKET and the IAM role, or the data folder." },
    { ok: Boolean(process.env.ADMIN_SECRET), text: process.env.ADMIN_SECRET ? "ADMIN_SECRET is set" : "ADMIN_SECRET is not set", hint: "Set a long random value so sessions cannot be forged." },
    { ok: mailReady(), text: mailReady() ? "Email alerts are on" : "Email alerts are off", hint: "Set SMTP_HOST, SMTP_USER and SMTP_PASS to get an email for each enquiry." },
  ];

  return (
    <>
      <PageHead title="Dashboard" sub="What needs you today.">
        <Link className="adm-btn primary" href="/sw-admin/blog/new">New article</Link>
      </PageHead>

      <div className="adm-stats">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="adm-stat">
            <span>{s.label}</span><b>{s.value}</b><small>{s.sub}</small>
          </Link>
        ))}
      </div>

      <div className="adm-grid two">
        <section className="adm-card">
          <div className="adm-card-head"><h2>Last {DAYS} days</h2><span className="adm-legend"><i className="e" />Enquiries <i className="a" />Applications</span></div>
          <div className="adm-chart" role="img" aria-label={`Enquiries and applications over the last ${DAYS} days`}>
            {series.map((s) => (
              <div key={s.d} className="adm-bar" title={`${s.d}: ${s.e} enquiries, ${s.a} applications`}>
                <div className="stack" style={{ height: `${((s.e + s.a) / peak) * 100}%` }}>
                  <i className="a" style={{ flex: s.a }} /><i className="e" style={{ flex: s.e }} />
                </div>
                <span>{Number(s.d.slice(8))}</span>
              </div>
            ))}
          </div>
          <p className="adm-muted">{closed ? `${won} of ${closed} closed enquiries were won.` : "Win rate shows once enquiries are marked won or lost."}</p>
        </section>

        <section className="adm-card">
          <h2>System</h2>
          <ul className="adm-checks">
            {checks.map((c) => (
              <li key={c.text} className={c.ok ? "ok" : "warn"}>
                <span aria-hidden="true">{c.ok ? "✓" : "!"}</span>
                <div><b>{c.text}</b>{!c.ok && <small>{c.hint}</small>}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="adm-grid two">
        <section className="adm-card">
          <div className="adm-card-head"><h2>Latest enquiries</h2><Link href="/sw-admin/enquiries">View all</Link></div>
          {enquiries.length === 0 ? <Empty title="No enquiries yet">They appear here when someone uses the contact or quotation form.</Empty> : (
            <ul className="adm-list">
              {enquiries.slice(0, 6).map((e) => (
                <li key={e.id}>
                  <Link href={`/sw-admin/enquiries/${e.id}`}>
                    <div><b>{e.name}</b><span>{e.service || e.kind} · {e.message.slice(0, 70)}{e.message.length > 70 ? "…" : ""}</span></div>
                    <div className="end"><Pill value={e.status} /><small>{ago(e.createdAt)}</small></div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="adm-card">
          <div className="adm-card-head"><h2>Latest applications</h2><Link href="/sw-admin/applications">View all</Link></div>
          {applications.length === 0 ? <Empty title="No applications yet">Internship applications from the careers pages land here.</Empty> : (
            <ul className="adm-list">
              {applications.slice(0, 6).map((a) => (
                <li key={a.id}>
                  <Link href={`/sw-admin/applications/${a.id}`}>
                    <div><b>{a.name}</b><span>{a.roleTitle}{a.college ? ` · ${a.college}` : ""}</span></div>
                    <div className="end"><Pill value={a.status} /><small>{ago(a.createdAt)}</small></div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="adm-card">
        <div className="adm-card-head"><h2>Recent activity</h2><Link href="/sw-admin/activity">View all</Link></div>
        {activity.length === 0 ? <Empty title="Nothing yet" /> : (
          <ul className="adm-log">
            {activity.slice(0, 6).map((a) => <li key={a.id}><span>{a.action}{a.target && <code>{a.target}</code>}</span><small>{ago(a.at)}</small></li>)}
          </ul>
        )}
      </section>
    </>
  );
}
