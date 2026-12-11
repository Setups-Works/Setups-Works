import type { Metadata } from "next";
import { Empty, PageHead, when } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getActivity } from "@/lib/admin/records";

export const metadata: Metadata = { title: "Activity" };

export default async function ActivityPage() {
  await requireAdmin();
  const rows = await getActivity();
  return (
    <>
      <PageHead title="Activity" sub="Who changed what, newest first. The last 500 actions are kept." />
      {rows.length === 0 ? <Empty title="Nothing yet" /> : (
        <section className="adm-card">
          <ul className="adm-log">
            {rows.map((a) => <li key={a.id}><span>{a.action}{a.target && <code>{a.target}</code>}</span><small>{when(a.at)}</small></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
