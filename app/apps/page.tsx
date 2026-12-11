import type { Metadata } from "next";
import { AppShowcase } from "@/components/sections/catalog/AppShowcase";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ShowCards } from "@/components/sections/shared/ShowCards";
import { getCatalog } from "@/lib/content/catalog";
import { appColorOf, appHref, playLink } from "@/data/apps";
import { JsonLd, pageMetadata, pageNodes, listNode } from "@/lib/seo";

const intro = "Apps published by Setups Works on Google Play.";
const search = { title: "Free Android Apps on Google Play", description: "Free Android apps by Setups Works: Naazhi notes and to-dos, AI Expense Tracker, Kids Word Puzzle and Ultimate Maths Quiz, with screenshots." };

export const metadata = pageMetadata({ ...search, path: "/apps" });

export default async function Page() {
  const { apps } = await getCatalog();
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "CollectionPage", name: search.title, description: search.description, crumbs: [["Apps", "/apps"]] }), listNode("Apps", apps.map((a) => [a.name, appHref(a)]))]} />
      <AppShowcase allHref="/apps#all-apps" heading="h1" />
      <ShowCards
        id="all-apps"
        cards={apps.map((a) => ({
          key: a.slug, name: a.name, label: a.category, text: a.summary, logo: a.logo!, color: appColorOf(a),
          actions: [{ label: "Get the app", href: playLink(a.packageId) }, { label: "Details", href: appHref(a) }],
        }))}
      />
      <PosterBanner />
    </>
  );
}
