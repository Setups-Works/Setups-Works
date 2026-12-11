"use client";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { serviceArt } from "@/data/services";
import { email, mailto, phone } from "@/data/site";
import { promises } from "@/data/start";
import { ProjectForm, unsure } from "./ProjectForm";
import { useCatalog } from "@/lib/content/CatalogContext";

/**
 * The page header in the style of the service pages: one patterned panel with the words
 * and icons on the left and the form on top of the artwork. Picking a service recolours it.
 */
export function StartHero() {
  const { services } = useCatalog();
  const [need, setNeed] = useState(unsure);
  const index = services.findIndex((s) => s.name === need);
  const [pattern, color] = index < 0 ? ["rings", "#1f26f0"] : serviceArt[index % serviceArt.length];
  return (
    <header className="section svc-hero">
      <div className={`service-art svc-panel start-panel art-${pattern}`} style={{ backgroundColor: color, "--panel-color": color } as CSSProperties}>
        <div className="start-copy">
          <Reveal as="p" className="eyebrow">START A PROJECT</Reveal>
          <Words as="h1" lines={["Tell us what", "you are building"]} />
          <Reveal as="p" className="svc-intro" delay={0.3}>Ask for a quotation for something you want built, or just ask us a question.</Reveal>
          <div className="start-art">
            <div className="svc-tiles" aria-hidden="true">
              {(["spark", "main", "layers"] as const).map((kind) => (
                <span className={`svc-tile ${kind}`} key={kind}>
                  <b><Icon name={kind !== "main" ? kind : index < 0 ? "send" : services[index].icon} /></b>
                </span>
              ))}
            </div>
            <Chip color="#c2440c" style={{ left: "3rem", top: "3rem" }}>@quotation</Chip>
            <Chip color="#16161a" style={{ right: "3rem", bottom: "2rem" }} delay={1.1} opposite>{index < 0 ? "@your idea" : `@${need}`}</Chip>
          </div>
          <ul className="start-promises">
            {promises.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p className="start-contact">
            <a href={mailto("New project")}>{email}</a>
            <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
          </p>
        </div>
        <ProjectForm service={need} onService={setNeed} />
      </div>
    </header>
  );
}
