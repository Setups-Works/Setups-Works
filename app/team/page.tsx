import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceIncludes } from "@/components/sections/service/ServiceIncludes";
import { PageIntro } from "@/components/sections/shared/PageIntro";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { values } from "@/data/about";
import { people } from "@/data/people";
import { brand } from "@/data/site";
import { JsonLd, pageMetadata, pageNodes, teamNodes } from "@/lib/seo";

const title = "Our Team: Founders and Developers";
const description = "The people behind Setups Works, who build our own products and the websites, apps and AI software we deliver for clients.";

export const metadata = pageMetadata({ title: title, description: description, path: "/team" });

export default function TeamPage() {
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "WebPage", name: title, description: description, crumbs: [["Team", "/team"]] }), ...teamNodes()]} />
      <PageIntro icon="users" eyebrow={["OUR", "TEAM"]} title={["The people", "behind the work"]} intro="The same people who run our products build yours." chips={["founders", "builders"]} />
      <section className="section people">
        {people.map((person, i) => (
          <Reveal as="article" className="person" key={person.name} y={90} delay={i * 0.15}>
            <div className="person-photo" style={{ background: person.color }}>
              {person.photo ? <img src={person.photo} alt={`${person.name}, ${person.role} of ${brand}`} /> : <span aria-hidden="true">{person.name[0]}</span>}
            </div>
            <p className="eyebrow">{person.role.toUpperCase()}</p>
            <h2>{person.name}</h2>
            <p>{person.bio}</p>
            {person.place && <p className="person-place">{person.place}</p>}
          </Reveal>
        ))}
      </section>
      <ServiceIncludes features={values} eyebrow={["HOW WE", "WORK"]} title={["What we", "hold to"]} />
      <PosterBanner />
    </>
  );
}
