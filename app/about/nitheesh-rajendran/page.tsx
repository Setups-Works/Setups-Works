import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { FounderFacts, FounderMedia, FounderQuote, FounderSkills, FounderStory } from "@/components/sections/founder/FounderDetails";
import { FounderHero } from "@/components/sections/founder/FounderHero";
import { ServiceFaq } from "@/components/sections/service/ServiceFaq";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ShowCards } from "@/components/sections/shared/ShowCards";
import { Timeline } from "@/components/sections/shared/Timeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company, founder } from "@/data/company";
import { founderFaqs, path, profilePath, profiles } from "@/data/founder";
import { getCatalog } from "@/lib/content/catalog";
import { faqNode, filmNodes, founderNode, ids, JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

const title = "Nitheesh Rajendran, Founder and CEO";
const description = "Nitheesh Rajendran is the founder and CEO of Setups Works, a developer from Tamil Nadu working on its products, websites, mobile apps and AI software.";

export const metadata: Metadata = pageMetadata({
  title, description, path: profilePath,
  keywords: [founder.name, ...founder.alternateName, "Setups Works founder", "Setups Works CEO", "software developer Tamil Nadu"],
  profile: { firstName: "Nitheesh", lastName: "Rajendran", username: "nitheeshdr" },
});

export default async function FounderPage() {
  const { products } = await getCatalog();
  const [page, crumbs] = pageNodes({ type: "ProfilePage", name: title, description, crumbs: [["About", "/about"], [founder.name, profilePath]] });
  return (
    <>
      <JsonLd nodes={[{ ...page, about: { "@id": ids.founder }, mainEntity: { "@id": ids.founder } }, crumbs, founderNode(), ...filmNodes(), faqNode(founderFaqs)]} />
      <FounderHero />
      <FounderFacts />
      <FounderStory />
      <FounderQuote />
      <FounderSkills />
      <div className="section svc-head">
        <SectionHeading eyebrow={<>OUR OWN <em>PRODUCTS</em></>} title={["Made at", "Setups Works"]} />
      </div>
      <ShowCards
        cards={products.map((p) => ({
          key: p.slug, name: p.name, label: p.category, text: p.tagline, logo: p.logo!, color: p.banner.color,
          actions: [{ label: "View product", href: `/products/${p.slug}` }],
        }))}
      />
      <FounderMedia />
      <Timeline eyebrow={["SINCE", "2020"]} title={["The road", "so far"]} items={path} />
      <section className="section founder-more">
        <div className="svc-head">
          <SectionHeading eyebrow={<>FIND <em>NITHEESH</em></>} title={["Elsewhere", "online"]} />
        </div>
        <Reveal as="p" className="founder-aka">Also known as {founder.alternateName[0]}.</Reveal>
        <Reveal as="ul" className="founder-links" stagger={0.06}>
          {profiles.map(([label, href]) => (
            <li key={label}><a href={href} target="_blank" rel="me noopener">{label} <span aria-hidden="true">↗</span></a></li>
          ))}
          <li><a href={company.sameAs[0]} target="_blank" rel="noopener">Setups Works on X <span aria-hidden="true">↗</span></a></li>
        </Reveal>
      </section>
      <ServiceFaq faqs={founderFaqs} />
      <PosterBanner />
    </>
  );
}
