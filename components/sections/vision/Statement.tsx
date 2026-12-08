import { Words, type Line } from "@/components/motion/Words";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { MiniIcons } from "@/components/ui/MiniIcons";

const sentence: Line[] = [
  "Whether you need a website, an app",
  {
    text: "/ a CRM or SaaS product ◍ we",
    words: {
      SaaS: { color: "#2f9f72" },
      "◍": { node: <i className="word-icon"><Icon name="wheel" /></i> },
      we: { color: "#bdbdbd" },
    },
  },
  {
    text: "design, build and ship it ✦ for you.",
    color: "#bdbdbd",
    words: { "✦": { node: <i className="word-icon tag-icon">✓</i> } },
  },
];

export function Statement() {
  return (
    <section className="screen statement">
      <div className="stage">
        <Words className="statement-text" start="top 75%" stagger={0.07} lines={sentence} />
        <Chip className="s-web" href="/services/web-development" color="#1a1a1a" style={{ left: "33rem", top: "36.5rem" }}>Web</Chip>
        <Chip className="s-mobile" href="/services/mobile-app-development" color="#1257e0" style={{ right: "12rem", top: "36.5rem" }} delay={1.4}>Mobile</Chip>
        <MiniIcons icons={["globe", "mobile", "spark"]} className="below" reveal={{ stagger: 0.14, delay: 1.2 }} />
      </div>
    </section>
  );
}
