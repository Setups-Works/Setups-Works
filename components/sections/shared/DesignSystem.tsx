import { Reveal } from "@/components/motion/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { github } from "@/data/site";

const site = "https://ui.setups.works";
// one bar a day; the last one is today
const bars = [44, 52, 40, 63, 57, 78, 94];
const week = ["M", "T", "W", "T", "F", "S", "S"];

/** Our design system: a few of its pieces as tiles, beside what it is and where to find it. */
export function DesignSystem() {
  return (
    <section className="section kit" id="setups-works-ui">
      <Reveal className="kit-art" y={50} stagger={0.08} aria-hidden="true">
        <div className="kit-tile kit-add">
          <p>Call the bank tomorrow at 4pm<i /></p>
          <div><span>Tomorrow</span><span>4 pm</span><b>Add task</b></div>
        </div>
        <div className="kit-tile kit-ring">
          <svg viewBox="0 0 100 100" fill="none" strokeWidth="9" strokeLinecap="round">
            <circle cx="50" cy="50" r="44" stroke="#3a3a3a" />
            <circle cx="50" cy="50" r="44" stroke="#6aa5f5" pathLength="100" strokeDasharray="60 100" transform="rotate(-90 50 50)" />
          </svg>
          <p><b>3/5</b>done</p>
        </div>
        <div className="kit-tile kit-chart">
          <p>Sales this week<b>₹84,200</b></p>
          <div>{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        </div>
        <div className="kit-tile kit-week">
          <p><b>5 days</b> in a row</p>
          <div>
            {week.map((day, i) => (
              <span key={i} className={i < 5 ? "done" : undefined}>
                {day}
                <i>{i < 5 && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 12.5l4 4 8-9" /></svg>}</i>
              </span>
            ))}
          </div>
        </div>
        <div className="kit-tile kit-switch"><i /><p>Daily summary</p></div>
        <div className="kit-tile kit-keys"><div><kbd>⌘</kbd><kbd>K</kbd></div><p>Search</p></div>
      </Reveal>
      <div className="kit-copy">
        <Reveal className="kit-mark">
          <svg viewBox="0 0 32 32" fill="#2f6fd0" aria-hidden="true">
            <path d="M27 4v2a9.5 9.5 0 0 1-9.5 9.5H5v-2A9.5 9.5 0 0 1 14.5 4z" />
            <path d="M5 28v-2a9.5 9.5 0 0 1 9.5-9.5H27v2A9.5 9.5 0 0 1 17.5 28z" />
          </svg>
        </Reveal>
        <SectionHeading
          title={["Setups Works UI"]}
          titleClassName="h3 big"
          body="The open-source design system behind our own products. More than 60 React components and ready-made screens to copy, change and use, with a live playground and a guide for AI coding agents."
          bodyStagger={0.02}
        />
        <CtaButtons actions={[{ label: "Explore the components", href: site }, { label: "View on GitHub", href: `${github}/setups-works-ui` }]} />
      </div>
    </section>
  );
}
