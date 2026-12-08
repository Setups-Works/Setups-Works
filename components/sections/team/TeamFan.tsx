import { CardFan, type FanCard } from "@/components/sections/catalog/CardFan";
import { Icon } from "@/components/ui/Icon";
import { people } from "@/data/people";

const [founder, partner] = people;
const person = (p: typeof founder, color: string): FanCard => {
  const href = p.profile ?? "/start-project";
  return {
    key: p.name, name: p.name.split(" ")[0], label: p.role, color, logo: p.photo,
    art: p.photo ? undefined : <b style={{ color }}>{p.name[0]}</b>,
    href, action: { label: p.profile ? "Read the profile" : "Work with us", href },
  };
};
const page = (key: string, name: string, label: string, color: string, href: string, action: string, icon: "send" | "star" | "code"): FanCard => ({
  key, name, label, color, href, action: { label: action, href }, art: <span style={{ color }}><Icon name={icon} /></span>,
});

// the second card starts in front, so the founder goes second
const cards: FanCard[] = [
  page("story", "Our story", "Since 2020", "#1f4a36", "/about", "About us", "star"),
  person(founder, "#d48f06"),
  person(partner, "#2a73c0"),
  page("you", "Your project", "Next on the list", "#a8123f", "/start-project", "Start a project", "send"),
  page("work", "Our work", "Client projects", "#1d1d1f", "/projects", "See projects", "code"),
];

/** Top of the team page: the same card fan as the apps page. */
export function TeamFan() {
  return (
    <CardFan
      id="team-fan"
      heading="h1"
      cards={cards}
      tag={<><b><Icon name="users" /> Setups Works</b> — Our team</>}
      lines={["The people,", { text: "Behind the work", words: { Behind: { node: <><span className="swash">B</span>ehind</> } } }]}
      intro="The same people who run our products build yours."
      cursors={["Founders", "Builders"]}
    />
  );
}
