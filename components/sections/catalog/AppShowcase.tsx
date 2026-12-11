import { Icon } from "@/components/ui/Icon";
import { appColorOf, appHref, playLink } from "@/data/apps";
import { getCatalog } from "@/lib/content/catalog";
import { CardFan, type FanCard } from "./CardFan";

/** Dark section: the published apps, and a fifth card for the full list so the fan is even on both sides. */
export async function AppShowcase({ allHref = "/apps", heading }: { allHref?: string; heading?: "h1" }) {
  const { apps } = await getCatalog();
  const cards: FanCard[] = [
    ...apps.map((a) => ({
      key: a.slug, name: a.name, label: a.category, color: appColorOf(a), logo: a.logo, href: appHref(a),
      action: { label: "Get the app", href: playLink(a.packageId) },
    })),
    // Setups Works black and white
    { key: "all", name: "All apps", label: "See the full list", color: "#f2f1ee", href: allHref, action: { label: "View all", href: allHref } },
  ];
  return (
    <CardFan
      id="apps"
      heading={heading}
      cards={cards}
      tag={<><b><Icon name="mobile" /> Google Play</b> — Our published apps</>}
      lines={["Apps for your day,", { text: "Right in your pocket", words: { Right: { node: <><span className="swash">R</span>ight</> } } }]}
      intro="Android apps we design, build and publish ourselves, for notes, money, words and maths."
      cursors={["Money", "Learning"]}
    />
  );
}
