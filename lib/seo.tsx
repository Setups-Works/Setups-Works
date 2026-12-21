// Page tags and schema.org data, in one place so every page says the same things about the company.
import type { Metadata } from "next";
import { company, founder } from "@/data/company";
import { birthPlace, education, films, knowsAbout, languages, profilePath, skillGroups, titles } from "@/data/founder";
import { people } from "@/data/people";
import type { Service } from "@/types";
import { cardImage } from "@/lib/og-cards";
import { brand, description, email, github, phone, siteUrl, tagline } from "@/data/site";

type Node = Record<string, unknown>;

export const ids = {
  org: `${siteUrl}/#organization`,
  site: `${siteUrl}/#website`,
  founder: `${siteUrl}/#founder`,
};

export const shareImage = cardImage("/");

/** All of a page's schema as one linked graph. */
export function JsonLd({ nodes }: { nodes: Node[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Title, description, canonical address and share tags for one page. */
export function pageMetadata({ title, description, path, keywords, article, profile }: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  article?: { publishedTime: string; authors: string[] };
  profile?: { firstName: string; lastName: string; username: string };
}): Metadata {
  // search results cut titles near 60 characters, so long ones go without the company name
  const branded = `${title} — ${brand}`;
  const full = branded.length > 65 ? title : branded;
  const images = [cardImage(path)];
  return {
    title: { absolute: full },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { siteName: brand, locale: "en_IN", title: full, description, url: path, images, ...(article ? { type: "article" as const, ...article } : profile ? { type: "profile" as const, ...profile } : { type: "website" as const }) },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}

const postal = { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.locality, addressRegion: company.address.region, postalCode: company.address.postalCode, addressCountry: company.address.country };
const areas = company.areaServed.map((name) => ({ "@type": "Place", name }));
const logo = { "@type": "ImageObject", url: `${siteUrl}/icon-512.png`, width: 512, height: 512 };
const geo = { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng };
const place = { "@type": "Place", "@id": `${siteUrl}/#place`, name: `${brand} office`, address: postal, geo, hasMap: company.map };
const contactPoints = [
  { "@type": "ContactPoint", contactType: "customer service", email, telephone: phone, areaServed: company.areaServed, availableLanguage: ["English", "Tamil"] },
  { "@type": "ContactPoint", contactType: "sales", email, telephone: phone, areaServed: company.areaServed, availableLanguage: ["English", "Tamil"] },
];

/** The same IDs Wikidata and Google hold, so each entity can be matched to its record. */
const identifiers = ({ wikidataId, knowledgeGraphId }: { wikidataId: string; knowledgeGraphId: string }) => [
  { "@type": "PropertyValue", propertyID: "Wikidata", value: wikidataId, url: `https://www.wikidata.org/wiki/${wikidataId}` },
  { "@type": "PropertyValue", propertyID: "Google Knowledge Graph ID", value: knowledgeGraphId, url: `https://www.google.com/search?kgmid=${knowledgeGraphId}` },
];

/** The founder wherever the company names them, enough to identify them on any page. */
const getfossId = "https://getfoss.space/#organization";

/** GetFoss as its own organization, owned by Setups Works and founded by the same person. */
const getfossNode = (): Node => ({
  "@type": "Organization", "@id": getfossId, name: "GetFoss", url: "https://getfoss.space", logo: `${siteUrl}/products/getfoss.png`,
  description: "A catalog of free and open-source apps for Android, iOS, Windows, macOS, Linux and the web. Every download comes from the developer's own GitHub release.",
  slogan: "Free and open-source apps, in one store.", parentOrganization: { "@id": ids.org }, founder: { "@id": ids.founder },
  foundingLocation: { "@type": "Place", address: postal }, areaServed: "Worldwide", knowsAbout: ["Open-source software", "Android apps", "FOSS"],
  sameAs: ["https://github.com/Setups-Works/getfoss", github],
});

const founderRef = () => ({ "@type": "Person", "@id": ids.founder, name: founder.name, alternateName: founder.alternateName, url: `${siteUrl}${profilePath}`, sameAs: founder.sameAs, identifier: identifiers(founder) });

/**
 * The company and the website: on every page. The office is part of the company's own entry,
 * so search engines see one Setups Works rather than two. No self-given ratings.
 */
export const siteNodes = (services: Service[]): Node[] => [
  {
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"], "@id": ids.org, name: brand, legalName: brand, alternateName: company.alternateName, url: siteUrl, logo, image: `${siteUrl}${shareImage.url}`,
    description, disambiguatingDescription: company.summary, slogan: tagline, email, telephone: phone, identifier: identifiers(company), sameAs: company.sameAs,
    foundingDate: company.foundingDate, foundingLocation: { "@type": "Place", address: postal }, address: postal, geo, hasMap: company.map, location: place, areaServed: areas,
    priceRange: company.priceRange, openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: company.hours.days, opens: company.hours.opens, closes: company.hours.closes },
    brand: { "@type": "Brand", name: brand, logo: logo.url, slogan: tagline }, mainEntityOfPage: { "@id": `${siteUrl}/#webpage` },
    founder: [founderRef(), ...people.filter((p) => p.name !== founder.name).map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role }))],
    contactPoint: contactPoints, knowsAbout: services.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: `${brand} services`,
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${siteUrl}/services/${s.slug}#service`, name: s.name, url: `${siteUrl}/services/${s.slug}` } })),
    },
    subOrganization: [
      { "@type": "Organization", "@id": "https://labs.setups.works/#org", name: "Setups Works Lab", url: "https://labs.setups.works" },
      { "@type": "Organization", "@id": "https://naazhi.app/#organization", name: "Naazhi", url: "https://naazhi.app" },
      { "@id": getfossId },
    ],
  },
  getfossNode(),
  { "@type": "WebSite", "@id": ids.site, name: brand, url: siteUrl, description, inLanguage: "en", publisher: { "@id": ids.org } },
];

/**
 * The page itself and the trail leading to it.
 * `crumbs` lists the pages after Home, ending with this one.
 */
export function pageNodes({ type = "WebPage", name, description, crumbs }: {
  type?: string;
  name: string;
  description: string;
  crumbs: [name: string, path: string][];
}): Node[] {
  const path = crumbs.at(-1)![1];
  const url = `${siteUrl}${path}`;
  const image = cardImage(path);
  return [
    { "@type": type, "@id": `${url}#webpage`, url, name, description, inLanguage: "en", isPartOf: { "@id": ids.site }, about: { "@id": ids.org }, publisher: { "@id": ids.org }, primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${image.url}`, width: image.width, height: image.height }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    {
      "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: [["Home", ""], ...crumbs].map(([label, path], i) => ({ "@type": "ListItem", position: i + 1, name: label, item: `${siteUrl}${path}` })),
    },
  ];
}

/** The home page: no trail, and the main sections of the site. */
export const homeNodes = (name: string, description: string, sections: [name: string, path: string][]): Node[] => [
  { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: siteUrl, name, description, inLanguage: "en", isPartOf: { "@id": ids.site }, about: { "@id": ids.org }, primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${shareImage.url}`, width: 1200, height: 630 } },
  { "@type": "ItemList", "@id": `${siteUrl}/#navigation`, name: `${brand} main pages`, itemListElement: sections.map(([label, path], i) => ({ "@type": "SiteNavigationElement", position: i + 1, name: label, url: `${siteUrl}${path}` })) },
];

export const faqNode = (faqs: [string, string][]): Node => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
});

export const listNode = (name: string, items: [name: string, path: string][]): Node => ({
  "@type": "ItemList", name, numberOfItems: items.length,
  itemListElement: items.map(([label, path], i) => ({ "@type": "ListItem", position: i + 1, name: label, url: `${siteUrl}${path}` })),
});

/** Everyone on the team page; the founder has a fuller entry of their own. */
export const teamNodes = (): Node[] => [
  founderNode(),
  ...people.filter((p) => p.name !== founder.name).map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role, description: p.bio, knowsAbout: p.skills, worksFor: { "@id": ids.org } })),
];

export function founderNode(): Node {
  const person = people.find((p) => p.name === founder.name)!;
  return {
    "@type": "Person", "@id": ids.founder, name: founder.name, alternateName: founder.alternateName, identifier: identifiers(founder), jobTitle: [person.role, ...titles], description: person.bio,
    birthPlace: { "@type": "Place", name: birthPlace }, knowsLanguage: languages,
    hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: `${education.degree}, ${education.field}`, recognizedBy: { "@type": "CollegeOrUniversity", name: founder.alumniOf.name } },
    url: `${siteUrl}${profilePath}`, mainEntityOfPage: `${siteUrl}${profilePath}`, givenName: "Nitheesh", familyName: "Rajendran", worksFor: [{ "@id": ids.org }, { "@id": getfossId }],
    image: { "@type": "ImageObject", url: `${siteUrl}/founder-portrait.jpg`, width: 530, height: 640, caption: `${founder.name}, ${person.role} of ${brand}` },
    homeLocation: { "@type": "Place", name: person.place, address: { "@type": "PostalAddress", addressRegion: company.address.region, addressCountry: company.address.country } },
    knowsAbout: [...knowsAbout, ...skillGroups.flatMap(([, items]) => items)],
    alumniOf: { "@type": "CollegeOrUniversity", ...founder.alumniOf }, sameAs: founder.sameAs,
  };
}

/** The founder's short films, each pointing back to the same person. */
export const filmNodes = (): Node[] =>
  films.map((f) => ({
    "@type": "Movie", name: f.title, url: f.url, sameAs: f.url, image: `${siteUrl}${f.poster}`, description: f.text, genre: f.format,
    ...(f.year ? { dateCreated: f.year } : {}), director: { "@id": ids.founder }, author: { "@id": ids.founder },
  }));
