import type { Metadata } from "next";
import { ServiceIncludes } from "@/components/sections/service/ServiceIncludes";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { TeamFan } from "@/components/sections/team/TeamFan";
import { TeamNotes } from "@/components/sections/team/TeamNotes";
import { values } from "@/data/about";
import { JsonLd, pageMetadata, pageNodes, teamNodes } from "@/lib/seo";

const title = "Our Team: Founders and Developers";
const description = "The people behind Setups Works, who build our own products and the websites, apps and AI software we deliver for clients.";

export const metadata = pageMetadata({ title: title, description: description, path: "/team" });

export default function TeamPage() {
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "WebPage", name: title, description: description, crumbs: [["Team", "/team"]] }), ...teamNodes()]} />
      <TeamFan />
      <TeamNotes />
      <ServiceIncludes features={values} eyebrow={["HOW WE", "WORK"]} title={["What we", "hold to"]} />
      <PosterBanner />
    </>
  );
}
