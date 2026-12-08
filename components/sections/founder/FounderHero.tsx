import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { people } from "@/data/people";
import { brand } from "@/data/site";

/** The page header in the style of the service pages: a ringed panel with the photo as a tilted card. */
export function FounderHero() {
  const person = people[0];
  return (
    <header className="section svc-hero">
      <div className="service-art svc-panel founder-panel art-rings" style={{ backgroundColor: "#1d1d1f", ["--panel-color" as string]: "#1d1d1f" }}>
        <div className="founder-copy">
          <Reveal as="p" className="eyebrow">{person.role.toUpperCase()}, {brand.toUpperCase()}</Reveal>
          <Words as="h1" lines={["Nitheesh", "Rajendran"]} />
          <Reveal as="p" className="svc-intro" delay={0.3}>
            A developer from {person.place}, who started {brand} in 2020. The company makes its own software and builds software for other businesses.
          </Reveal>
          <Reveal className="founder-actions" delay={0.4}>
            <Button href="/start-project" variant="light">Start a project</Button>
            <Button href="/products" variant="light" className="ghost">See our products</Button>
          </Reveal>
        </div>
        <div className="founder-art">
          {/* the tags hang off the card's edges, so they stay clear of the face and the name */}
          <div className="founder-card">
            <figure className="founder-photo">
              <img src="/founder-portrait.jpg" width={530} height={640} alt={`${person.name}, ${person.role} of ${brand}`} />
              <figcaption><b>{person.name}</b><small>{person.place}</small></figcaption>
            </figure>
            <Chip color="#1f26f0" style={{ left: "-5rem", top: "5rem" }}>@founder</Chip>
            <Chip color="#c2440c" style={{ right: "-5rem", top: "18rem" }} delay={1.1} opposite>@developer</Chip>
          </div>
        </div>
      </div>
    </header>
  );
}
