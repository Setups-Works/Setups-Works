import type { Metadata } from "next";
import { ApplyForm } from "@/components/sections/careers/ApplyForm";
import { JobsNotice } from "@/components/sections/careers/JobsNotice";
import { WorkAreas } from "@/components/sections/careers/WorkAreas";
import { OpenRoles } from "@/components/sections/careers/OpenRoles";
import { PageIntro } from "@/components/sections/shared/PageIntro";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { applySteps } from "@/data/careers";
import { getSettings } from "@/lib/admin/records";
import { JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

const intro = "Jobs are not open right now, but our one month internships are. Join us to build real products with passionate people.";

export const metadata: Metadata = pageMetadata({ title: "Careers and Internships", description: intro, path: "/careers" });

export default async function CareersPage() {
  const { hiring } = await getSettings();
  return (
    <>
      <JsonLd nodes={pageNodes({ name: "Careers and Internships", description: intro, crumbs: [["Careers", "/careers"]] })} />
      <PageIntro icon="users" eyebrow={["JOIN THE", "TEAM"]} title={["Build products", "with us"]} intro="Full-time jobs are not open right now, but our internships are. Work on Naazhi, GetFoss, Growth, Setups Works Lab, AI Expense Tracker and our new Medical ERP." chips={["Careers", "SetupsWorks"]} />
      <JobsNotice />
      <OpenRoles />
      <WorkAreas />
      <ProcessPlans title="How we hire" steps={applySteps} body="Three plain steps from your application to your first day." badge={null} />
      <ApplyForm open={hiring.internshipsOpen} />
      <PosterBanner />
    </>
  );
}
