import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { Button } from "@/components/ui/Button";
import { OpenSourceShowcase } from "@/components/sections/catalog/OpenSourceShowcase";
import { PosterBanner } from "@/components/sections/shared/PosterBanner";
import { ShowCards } from "@/components/sections/shared/ShowCards";
import { appColorOf, appHref, openSourceSlugs, playLink } from "@/data/apps";
import { getCatalog } from "@/lib/content/catalog";
import { JsonLd, listNode, pageMetadata, pageNodes } from "@/lib/seo";

const principles = [
  { title: "Our contribution to open source", text: "Setups Works builds and maintains free software in public. GetFoss and OpenWidget AI are MIT licensed, with their code on GitHub for anyone to read, run and improve." },
  { title: "We focus on FOSS development", text: "Free and open-source software is a core part of what we build, not a side project. We design, ship and look after these apps ourselves, the same way we build for clients." },
  { title: "Nothing hidden", text: "No account is needed to use them. GetFoss hosts no files and sends you to each developer's own release. OpenWidget AI keeps widgets as safe JSON, never code." },
  { title: "Built with the community", text: "Report a bug, suggest a feature or send a pull request on GitHub. Good changes are reviewed and merged in the open." },
  { title: "Open source in our work", text: "The same care goes into our client projects, which use and give back to open-source tools wherever we can." },
  { title: "Join us", text: "Interns work inside these products, shipping real features to real users. See our careers page to apply." },
];

const contribute = [
  { title: "Find something to fix", text: "Browse the open issues on GetFoss and OpenWidget AI on GitHub, or use the apps and note what could be better." },
  { title: "Report a bug or an idea", text: "Open an issue with what you expected, what happened and your device. A clear report is a contribution too." },
  { title: "Send a pull request", text: "Fork the repository, make your change, and open a pull request with a short note on what it does. We review every one." },
  { title: "Improve the docs", text: "Clearer setup steps, better screenshots and fixed typos help the next person get started faster." },
  { title: "Help list and test", text: "For GetFoss, suggest open-source apps to list. For OpenWidget AI, try new widget ideas and share the ones that work." },
  { title: "Spread the word", text: "Star the repositories, tell a friend, and share the apps with people who like free software." },
];

const search = { title: "Setups Works OpenSource: GetFoss and OpenWidget AI", description: "Open-source apps by Setups Works: GetFoss, a store for free and open-source apps, and OpenWidget AI, which builds Android widgets from a description." };

export const metadata = pageMetadata({ ...search, path: "/open-source" });

export default async function Page() {
  const { apps } = await getCatalog();
  const list = apps.filter((a) => openSourceSlugs.includes(a.slug));
  return (
    <>
      <JsonLd nodes={[...pageNodes({ type: "CollectionPage", name: search.title, description: search.description, crumbs: [["Setups Works OpenSource", "/open-source"]] }), listNode("Open source apps", list.map((a) => [a.name, appHref(a)]))]} />
      <OpenSourceShowcase />
      <FeatureGrid title="Setups Works and open source" features={principles} numbered />
      <ShowCards
        id="all-open-source"
        cards={list.map((a) => ({
          key: a.slug, name: a.name, label: a.category, text: a.summary, logo: a.logo!, color: appColorOf(a),
          actions: [{ label: "Details", href: appHref(a) }, a.source ? { label: "Source on GitHub", href: a.source } : { label: "Get the app", href: playLink(a.packageId) }],
        }))}
      />
      <FeatureGrid title="How to contribute" features={contribute} numbered />
      <section className="section block">
        <p style={{ margin: "0 0 2rem", maxWidth: "52rem", color: "#555" }}>All contributions are welcome, from a fixed typo to a new feature. Everything is MIT licensed.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {list.filter((a) => a.source).map((a) => <Button key={a.slug} href={`${a.source}/issues`} variant="light">{`Contribute to ${a.name}`}</Button>)}
        </div>
      </section>
      <PosterBanner />
    </>
  );
}
