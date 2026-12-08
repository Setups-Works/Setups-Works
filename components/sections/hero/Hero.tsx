import { Words } from "@/components/motion/Words";
import { Chip } from "@/components/ui/Chip";
import { CtaButtons } from "@/components/ui/CtaButtons";

// the heart stays beside the full stop and rises with the last word
const lastWord = (
  <>
    works.
    {/* eslint-disable-next-line @next/next/no-img-element -- a small picture sized by the heading's text */}
    <img className="hero-heart" src="/heart.png" alt="" width={64} height={64} />
  </>
);

export function Hero() {
  return (
    <section className="screen hero">
      <div className="marble" />
      <div className="stage">
        <Words as="h1" className="hero-title" lines={["We build software", { text: "that works.", words: { "works.": { node: lastWord } } }]} delay={0.25} />
        <Chip className="h-products" href="/products" color="#2457e6" style={{ left: "36.4rem", top: "33.4rem" }} delay={2.6}>Our products</Chip>
        <Chip className="h-apps" href="/apps" color="#2f8f66" style={{ right: "28rem", top: "34.8rem" }} delay={2.8}>Our apps</Chip>
        <div className="hero-foot">
          <Words as="p" lines={["Setups Works makes its own products and builds web, mobile and AI software for businesses."]} delay={1.5} stagger={0.07} start="top bottom" />
          <CtaButtons actions={[{ label: "Start a project", href: "/start-project" }, { label: "See our products", href: "/#showcase" }]} delay={1.8} />
        </div>
      </div>
    </section>
  );
}
