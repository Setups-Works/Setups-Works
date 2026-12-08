import type { Metadata } from "next";
import { ContactCards } from "@/components/sections/shared/ContactCards";
import { PageIntro } from "@/components/sections/shared/PageIntro";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ProcessPlans } from "@/components/sections/shared/ProcessPlans";
import { steps } from "@/data/process";
import { email, phone } from "@/data/site";
import { JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

const intro = `Write to ${email} or call ${phone}. Tell us what you want to build and when you need it.`;

export const metadata = pageMetadata({ title: "Contact Us for a Software Project", description: intro, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "ContactPage", name: "Contact Us for a Software Project", description: intro, crumbs: [["Contact", "/contact"]] })]} />
      <PageIntro icon="send" eyebrow={["GET IN", "TOUCH"]} title={["Let's talk about", "your project"]} intro="A few lines are enough to start. We will ask the rest." chips={["Hello", "SetupsWorks"]} />
      <ContactCards />
      <ProcessPlans title="What happens next" steps={steps} />
      <PosterBanner />
    </>
  );
}
