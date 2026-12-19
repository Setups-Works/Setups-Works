import { Icon } from "@/components/ui/Icon";
import { appColorOf, appHref, openSourceSlugs } from "@/data/apps";
import { github } from "@/data/site";
import { getCatalog } from "@/lib/content/catalog";
import { CardFan, type FanCard } from "./CardFan";

/** Dark header of the Open Source page: the same card fan as the apps page, with our open-source apps. */
export async function OpenSourceShowcase({ allHref = "/open-source#all-open-source" }: { allHref?: string }) {
  const { apps } = await getCatalog();
  const cards: FanCard[] = [
    ...apps.filter((a) => openSourceSlugs.includes(a.slug)).map((a) => ({
      key: a.slug, name: a.name, label: a.category, color: appColorOf(a), logo: a.logo, href: appHref(a),
      action: { label: "View app", href: appHref(a) },
    })),
    { key: "all", name: "On GitHub", label: "See all our code", color: "#f2f1ee", href: github, action: { label: "Open GitHub", href: github } },
  ];
  return (
    <CardFan
      id="open-source"
      heading="h1"
      cards={cards}
      tag={<><b><Icon name="code" /> Setups Works OpenSource</b> — Free to read, use and improve</>}
      lines={["Open source,", { text: "built in the open", words: { built: { node: <><span className="swash">b</span>uilt</> } } }]}
      intro="GetFoss and OpenWidget AI are free and open source. Read the code, use the apps and send a fix."
      cursors={["GetFoss", "OpenWidget"]}
    />
  );
}
