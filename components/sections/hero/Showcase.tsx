"use client";
import { Chip } from "@/components/ui/Chip";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useArrived } from "@/hooks/useArrived";

export function Showcase() {
  const [stage, arrived] = useArrived();
  return (
    <section className="screen showcase" id="showcase">
      <div className="stage" ref={stage}>
        <div className="showcase-copy">
          <SectionHeading
            eyebrow="PRODUCTS AND APPS"
            title={["Products we", { text: "design, build and", color: "var(--red)" }, "run ourselves."]}
            titleStart="top 70%"
            body="Naazhi, GetFoss, Growth and Setups Works Lab, alongside our Android apps on Google Play."
            bodyStagger={0.035}
          />
          <CtaButtons actions={[{ label: "All products", href: "/products" }, { label: "Play Store apps", href: "/apps" }]} delay={0.5} />
        </div>
        {/* each bubble hangs just above the card it names (see layouts.ts) */}
        <Chip className="s-naazhi" href="/products/naazhi" color="var(--red)" style={{ left: "66.4rem", top: "35.7rem" }} show={arrived} delay={0.1}>@Naazhi</Chip>
        <Chip className="s-growth" href="/products/growth" color="#1a1a1a" style={{ left: "103.9rem", top: "47.8rem" }} show={arrived} delay={0.35}>@Growth</Chip>
      </div>
    </section>
  );
}
