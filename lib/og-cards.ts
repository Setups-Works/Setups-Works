// What each page's share image says and shows. Each one mirrors a component on that page.
import type { IconName } from "@/components/ui/Icon";
import { stats } from "@/data/about";
import { appColors, apps } from "@/data/apps";
import { appContent } from "@/data/appContent";
import { categoryColors, posts } from "@/data/blog";
import { people } from "@/data/people";
import { policies } from "@/data/policies";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { serviceArt, services } from "@/data/services";
import { email } from "@/data/site";

export type Pattern = "rings" | "stripes" | "fan" | "rays" | "grid" | "blocks";
export type Tag = [text: string, color: string];
export type FanItem = { name: string; label: string; color: string; image?: string; icon?: IconName };

export type Art =
  | { kind: "tiles"; icon: IconName }
  | { kind: "fan"; items: FanItem[] }
  | { kind: "phones"; shots: string[] }
  | { kind: "shot"; image: string }
  | { kind: "logo"; image: string }
  | { kind: "photo"; image: string }
  | { kind: "stats"; items: [string, string][] };

export type Card = {
  eyebrow: string;
  /** the second line is slanted, like the page headings */
  title: [string, string?];
  /** panel colour; without one the card sits on the light page background */
  color?: string;
  pattern?: Pattern;
  tags: Tag[];
  art: Art;
};

const panel = (eyebrow: string, title: Card["title"], color: string, pattern: Pattern, art: Art, ...tags: Tag[]): Card => ({ eyebrow, title, color, pattern, art, tags });
const light = (eyebrow: string, title: Card["title"], items: FanItem[], ...tags: Tag[]): Card => ({ eyebrow, title, art: { kind: "fan", items }, tags });

const blue = "#1f26f0";
const rust = "#c2440c";
const productFan: FanItem[] = products.map((p) => ({ name: p.name, label: p.category, color: p.banner.color, image: p.logo }));
const appFan: FanItem[] = apps.map((a) => ({ name: a.name, label: a.category, color: appColors[a.slug], image: a.logo }));
const serviceFan: FanItem[] = services.slice(0, 5).map((s, i) => ({ name: s.name, label: "Service", color: serviceArt[i][1], icon: s.icon }));
const projectFan: FanItem[] = projects.map((p, i) => ({ name: p.name, label: p.kind, color: serviceArt[(i + 3) % serviceArt.length][1], icon: p.icon }));
const peopleFan: FanItem[] = people.map((p) => ({ name: p.name, label: p.role, color: p.color }));

// the first three screens of an app, as small JPEG copies in /public/apps/og
const shots = (slug: string) => appContent[slug].screens.slice(0, 3).map(([n]) => `/apps/og/${slug === "naazhi" ? "naazhi-screen" : slug}-${n}.jpg`);

export const cards: Record<string, Card> = {
  "/": light("PRODUCTS AND SOFTWARE SERVICES", ["We build software", "that works."], [...productFan, appFan[1]], ["Our products", blue], ["Our apps", "#2a855a"]),
  "/products": light("OUR OWN PRODUCTS", ["Software we make,", "run by ourselves"], productFan, ["Work", "#2f9c95"], ["Practice", "#ef5f6b"]),
  "/apps": light("ON GOOGLE PLAY", ["Apps for your day,", "right in your pocket"], appFan, ["Android", "#2f9c95"], ["Google Play", "#ef5f6b"]),
  "/open-source": light("SETUPS WORKS OPENSOURCE", ["Free to read,", "use and improve"], appFan.filter((a) => ["GetFoss", "OpenWidget AI"].includes(a.name)), ["GetFoss", "#1670e6"], ["OpenWidget AI", "#0957d0"]),
  "/services": light("HOW WE CAN HELP", ["Services for", "your business"], serviceFan, [`${services.length} services`, blue], ["one team", rust]),
  "/projects": light("CLIENT WORK", ["Every business", "has its own story"], projectFan, ["projects", blue], ["clients", rust]),
  "/team": light("OUR TEAM", ["The people", "behind the work"], peopleFan, ["founders", blue], ["builders", rust]),
  "/about/nitheesh-rajendran": panel("FOUNDER AND CEO", ["Nitheesh", "Rajendran"], "#1d1d1f", "rings", { kind: "photo", image: "/founder-portrait.jpg" }, ["founder", blue], ["developer", rust]),
  "/about": { eyebrow: "OUR STORY", title: ["We make products,", "and we build yours"], art: { kind: "stats", items: stats }, tags: [["products", blue], ["services", rust]] },
  "/start-project": panel("START A PROJECT", ["Tell us what", "you are building"], blue, "rings", { kind: "tiles", icon: "send" }, ["quotation", rust], ["your idea", "#16161a"]),
  "/contact": panel("GET IN TOUCH", ["Write to us", email], "#c2144f", "rings", { kind: "tiles", icon: "send" }, ["Hello", blue]),
  "/blog": panel("THE BLOG", ["Notes from", "building software"], "#1d1d1f", "rings", { kind: "tiles", icon: "pen" }, ["business", blue], ["technology", rust]),
  ...Object.fromEntries(services.map((s, i) => {
    const [pattern, color] = serviceArt[i % serviceArt.length];
    return [`/services/${s.slug}`, panel("OUR SERVICE", [s.name, "for your business"], color, pattern as Pattern, { kind: "tiles", icon: s.icon }, [s.includes[0].title, blue], [s.includes[2].title, rust])];
  })),
  ...Object.fromEntries(products.map((p) => [
    `/products/${p.slug}`,
    panel(p.category.toUpperCase(), [p.name, p.tagline], p.banner.color, "rings", p.banner.image ? { kind: "shot", image: p.banner.image.src } : { kind: "logo", image: p.logo! }, ["our product", rust]),
  ])),
  ...Object.fromEntries(apps.map((a) => [
    `/apps/${a.slug}`,
    panel(`${a.category.toUpperCase()} APP FOR ANDROID`, [a.name, appContent[a.slug].heading], appColors[a.slug], "rings", { kind: "phones", shots: shots(a.slug) }, ["Google Play", blue]),
  ])),
  ...Object.fromEntries(projects.map((p, i) => [
    `/projects/${p.slug}`,
    panel(p.kind.toUpperCase(), [p.name, "client project"], projectFan[i].color, "stripes", { kind: "tiles", icon: p.icon! }, ["our work", blue]),
  ])),
  // articles keep the ringed colour of their card on the blog page
  ...Object.fromEntries(posts.map((p) => [`/blog/${p.slug}`, panel(p.category.toUpperCase(), [p.title], categoryColors[p.category], "rings", { kind: "tiles", icon: "pen" }, [`${p.readingTime} min read`, "#16161a"])])),
  ...Object.fromEntries(Object.values(policies).map((p) => [p.path, panel("POLICY", [p.title], "#26262b", "grid", { kind: "tiles", icon: "eye" }, ["setups.works", blue])])),
};

export const cardKey = (path: string) => `${path === "/" ? "home" : path.slice(1).replaceAll("/", "--")}.png`;

export const cardImage = (path: string) => {
  const card = cards[path] ? path : "/";
  return { url: `/og/${cardKey(card)}`, width: 1200, height: 630, alt: cards[card].title.filter(Boolean).join(" ") };
};
