import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplyCta } from "@/components/sections/careers/ApplyCta";
import { RoleBody } from "@/components/sections/careers/RoleBody";
import { RoleHero } from "@/components/sections/careers/RoleHero";
import { ServiceFaq } from "@/components/sections/service/ServiceFaq";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { applySteps, terms } from "@/data/careers";
import { getCatalog } from "@/lib/content/catalog";
import { serviceArt } from "@/data/services";
import { brand, siteUrl } from "@/data/site";
import { getSettings } from "@/lib/admin/records";
import { faqNode, ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

export const generateStaticParams = async () => (await getCatalog()).roles.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/careers/[slug]">["params"]) => {
  const { slug } = await params;
  return (await getCatalog()).roles.find((r) => r.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const role = await find(params);
  return pageMetadata({ title: `${role.title} Internship`, description: `${role.intro} One month, unpaid internship at ${brand}.`, path: `/careers/${role.slug}` });
}

export default async function RolePage({ params }: PageProps<"/careers/[slug]">) {
  const role = await find(params);
  const { hiring } = await getSettings();
  const [pattern, color] = serviceArt[role.art % serviceArt.length];
  const url = `/careers/${role.slug}`;
  const jsonLd = [
    ...pageNodes({ name: `${role.title} Internship`, description: role.intro, crumbs: [["Careers", "/careers"], [role.title, url]] }),
    { "@type": "JobPosting", "@id": `${siteUrl}${url}#job`, title: `${role.title} Intern`, description: [role.intro, ...role.about].join(" "), employmentType: "INTERN", hiringOrganization: { "@id": ids.org }, url: `${siteUrl}${url}`, directApply: false, jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "IN" }, skills: role.tech.join(", "), responsibilities: role.responsibilities.map((r) => r.title).join(", "), qualifications: role.requirements.join(". "), workHours: terms.duration },
    faqNode(role.faqs),
  ];
  return (
    <>
      <JsonLd nodes={jsonLd} />
      <RoleHero role={role} pattern={pattern} color={color} open={hiring.internshipsOpen} />
      <RoleBody role={role} />
      <div id="faq"><ServiceFaq faqs={role.faqs} /></div>
      <ProcessPlans title="How we hire" steps={applySteps} body="Three plain steps from your application to your first day." badge={null} />
      <ApplyCta title={role.title} />
      <PosterBanner />
    </>
  );
}
