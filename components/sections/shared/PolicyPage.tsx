import { AppLink } from "@/components/ui/AppLink";
import { policies, type Policy } from "@/data/policies";
import { JsonLd, pageMetadata, pageNodes } from "@/lib/seo";

// search results show about 160 characters: whole sentences only, with the owner named if it is very short
const summary = ({ title, intro }: Policy) => {
  const sentences = intro.match(/[^.]+\./g) ?? [intro];
  let text = "";
  for (const sentence of sentences) if ((text + sentence).length <= 160) text += sentence;
  if (!text) text = `${intro.slice(0, intro.lastIndexOf(" ", 155))}…`;
  return text.length < 90 ? `${title} for Setups Works. ${text}` : text;
};

export const policyMetadata = (policy: Policy) => pageMetadata({ title: policy.title, description: summary(policy), path: policy.path });

/** A legal page: the list of policies on the left, the text on the right. */
export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <article className="section legal">
      <JsonLd nodes={pageNodes({ name: policy.title, description: policy.intro, crumbs: [[policy.title, policy.path]] })} />
      <nav aria-label="Policies">
        {Object.values(policies).map((p) => (
          <AppLink key={p.path} href={p.path} aria-current={p.path === policy.path ? "page" : undefined}>{p.title}</AppLink>
        ))}
      </nav>
      <div className="prose">
        <h1>{policy.title}</h1>
        <p className="legal-date">Last updated: {policy.updated}</p>
        <p>{policy.intro}</p>
        {policy.sections.map(([heading, ...blocks]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {blocks.map((block, i) =>
              Array.isArray(block)
                ? <ul key={i}>{block.map((item) => <li key={item}>{item}</li>)}</ul>
                : <p key={i}>{block}</p>,
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
