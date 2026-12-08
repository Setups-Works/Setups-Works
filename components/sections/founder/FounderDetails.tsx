import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/TagList";
import { founder } from "@/data/company";
import { birthPlace, education, films, languages, podcast, quote, skillGroups, story, titles, vision } from "@/data/founder";
import { people } from "@/data/people";

const looks: [color: string, icon: IconName][] = [
  ["linear-gradient(160deg, #2f5545, #14271f)", "layers"],
  ["radial-gradient(90% 70% at 60% 25%, #dd1566, #b8044b)", "code"],
  ["linear-gradient(160deg, #4a8cf7, #1b52c9)", "star"],
  ["linear-gradient(160deg, #fb8b2e, #d95500)", "spark"],
  ["linear-gradient(160deg, #2b2b31, #101013)", "eye"],
  ["linear-gradient(160deg, #1fa391, #0b6b5f)", "users"],
  ["linear-gradient(160deg, #8250d8, #4d2596)", "pen"],
  ["linear-gradient(160deg, #3a47d5, #1a1f8f)", "send"],
];

const heading = (a: string, b: string, title: [string, string]) => (
  <div className="svc-head">
    <SectionHeading eyebrow={<>{a} <em>{b}</em></>} title={title} />
  </div>
);

/** Role, home, birthplace and languages in four tiles. */
export function FounderFacts() {
  const facts: [string, string][] = [
    ["Role", [people[0].role, ...titles].join(" · ")],
    ["Based in", people[0].place!],
    ["Born in", birthPlace],
    ["Languages", languages.join(", ")],
  ];
  return (
    <section className="section founder-facts">
      <Reveal as="dl" stagger={0.1}>
        {facts.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </Reveal>
    </section>
  );
}

/** The biography, one coloured card for each part, in two staggered columns. */
export function FounderStory() {
  return (
    <section className="section svc-includes founder-story">
      {heading("THE", "STORY", ["About", "Nitheesh"])}
      <div className="svc-cards">
        {[0, 1].map((column) => (
          <div className={column ? "svc-col right" : "svc-col"} key={column}>
            {story.map(([title, paragraphs], i) =>
              i % 2 === column ? (
                <Reveal as="article" className="svc-card" key={title} y={90} style={{ background: looks[i][0], order: i }}>
                  <span><Icon name={looks[i][1]} /></span>
                  <h3>{title}</h3>
                  {paragraphs.map((p) => <p key={p}>{p}</p>)}
                  {title === "Vision" && <blockquote>{vision}</blockquote>}
                </Reveal>
              ) : null,
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function FounderQuote() {
  return (
    <section className="section">
      <Reveal as="figure" className="service-art founder-quote art-rays">
        <blockquote>{quote}</blockquote>
        <figcaption>{people[0].name}, {people[0].role}</figcaption>
      </Reveal>
    </section>
  );
}

export function FounderSkills() {
  return (
    <section className="section founder-skills">
      {heading("TECHNICAL", "SKILLS", ["Tools and", "know-how"])}
      <Reveal className="founder-skill-grid" stagger={0.06}>
        {skillGroups.map(([label, items], i) => (
          <article key={label}>
            <i style={{ background: looks[i % looks.length][0] }} aria-hidden="true"><Icon name={looks[i % looks.length][1]} /></i>
            <h3>{label}</h3>
            <TagList items={items} />
          </article>
        ))}
      </Reveal>
      <Reveal as="article" className="service-art founder-study art-grid">
        <p className="eyebrow">EDUCATION · {education.years}</p>
        <h3>{education.degree}</h3>
        <p>{education.field}</p>
        <a href={education.url} target="_blank" rel="noopener">{founder.alumniOf.name} ↗</a>
      </Reveal>
    </section>
  );
}

/** Short films as two posters, then the podcast. */
export function FounderMedia() {
  return (
    <section className="section founder-media">
      {heading("FILMS AND", "PODCAST", ["Beyond", "the code"])}
      <div className="founder-films">
        {films.map((f, i) => (
          <Reveal as="article" className={`service-art founder-film ${i ? "art-blocks" : "art-stripes"}`} key={f.title} y={90} delay={i * 0.12}>
            <img src={f.poster} width={800} height={f.height} alt={`Poster of ${f.title}, a short film by ${people[0].name}`} loading="lazy" />
            <p className="eyebrow">{[f.format, f.year].filter(Boolean).join(" · ").toUpperCase()}</p>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <small>{f.role}</small>
            <Button href={f.url} variant="light">View on IMDb</Button>
          </Reveal>
        ))}
      </div>
      <Reveal as="article" className="service-art founder-pod art-rings">
        <h3>The Setups Works podcast</h3>
        <p>{podcast.text}</p>
        <div>
          <Button href={podcast.spotify} variant="light">Spotify</Button>
          <Button href={podcast.apple} variant="light">Apple Podcasts</Button>
        </div>
      </Reveal>
    </section>
  );
}
