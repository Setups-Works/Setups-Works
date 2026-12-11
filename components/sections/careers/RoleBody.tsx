import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/ui/Tile";
import { JobNav } from "./JobNav";
import { terms, type Role } from "@/data/careers";
import { findArea } from "@/data/careerProducts";
import { email, phone } from "@/data/site";

const nav = [
  ["overview", "Overview"], ["responsibilities", "What you will do"], ["products", "Products you will work on"],
  ["requirements", "Requirements"], ["month", "Your month"], ["gain", "What you gain"], ["faq", "Questions"],
] as const;

/** The detail of a role in a job-posting layout: sections on the left, a sticky summary and apply card on the right. */
export function RoleBody({ role }: { role: Role }) {
  // a product id that no longer exists is skipped
  const areas = role.products.flatMap((p) => { const area = findArea(p.id); return area ? [{ ...p, area }] : []; });
  const summary: [string, string][] = [
    ["Role", role.title],
    ["Type", terms.type],
    ["Duration", terms.duration],
    ["Stipend", terms.pay],
    ["Location", terms.location],
    ["Team", terms.team],
  ];
  return (
    <div className="section job" id="details">
      <article className="job-main">
        <JobNav items={nav} />

        <section id="overview" className="job-sec">
          <h2>Overview</h2>
          <p className="job-lead">{role.heading}.</p>
          {role.about.map((p) => <p key={p}>{p}</p>)}
        </section>

        <section id="responsibilities" className="job-sec">
          <h2>What you will do</h2>
          <ol className="job-list numbered">
            {role.responsibilities.map((r) => (
              <li key={r.title}><b>{r.title}</b><span>{r.text}</span></li>
            ))}
          </ol>
        </section>

        <section id="products" className="job-sec">
          <h2>Products you will work on</h2>
          <p>You work on real products that people use. Here is where this role fits.</p>
          <div className="job-products">
            {areas.map(({ area, work }) => (
              <div className="job-product" key={area.id}>
                <Mark name={area.name} color={area.color} logo={area.logo} icon={area.icon} />
                <div>
                  <h3>{area.name} <small>{area.category}</small></h3>
                  <p className="work"><strong>Your work:</strong> {work}</p>
                  <p className="about">{area.summary}</p>
                  {area.platforms.length > 0 && <ul className="tags">{area.platforms.map((t) => <li key={t}>{t}</li>)}</ul>}
                  <AppLink className="job-link" href={area.href}>About {area.name} →</AppLink>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="requirements" className="job-sec">
          <h2>Requirements</h2>
          <h3 className="job-sub">What we look for</h3>
          <ul className="job-list check">
            {role.requirements.map((r) => <li key={r}><Icon name="star" /><span>{r}</span></li>)}
          </ul>
          {role.niceToHave.length > 0 && (
            <>
              <h3 className="job-sub">Nice to have</h3>
              <ul className="job-list dot">
                {role.niceToHave.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </>
          )}
          <h3 className="job-sub">Skills that help</h3>
          <ul className="tags">{role.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section id="month" className="job-sec">
          <h2>Your month</h2>
          <ol className="job-weeks">
            {role.weeks.map((w, i) => (
              <li key={w.title}><span>Week {i + 1}</span><div><b>{w.title}</b><p>{w.text}</p></div></li>
            ))}
          </ol>
          <h3 className="job-sub">By the end of the month you will have</h3>
          <ul className="job-list dot">
            {role.outcomes.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </section>

        <section id="gain" className="job-sec">
          <h2>What you gain</h2>
          <ol className="job-list numbered">
            {role.learn.map((l) => <li key={l.title}><b>{l.title}</b><span>{l.text}</span></li>)}
          </ol>
          <p className="job-note">This is an unpaid, {terms.duration} internship. It is built for people who want to learn by doing real work with a product team.</p>
        </section>
      </article>

      <aside className="job-aside">
        <div className="job-card">
          <h2>Role summary</h2>
          <Button href="#apply" variant="dark">Apply now</Button>
          <dl>
            {summary.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <p>Questions? <a href={`mailto:${email}`}>{email}</a><br />{phone}</p>
        </div>
      </aside>
    </div>
  );
}
