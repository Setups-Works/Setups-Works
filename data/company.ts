// Company facts used in search engine data. Keep the address the same as the Google Business Profile.
import { github, playStore, socials } from "@/data/site";

export const company = {
  foundingDate: "2020-06-20",
  priceRange: "$$",
  address: { street: "1009G, Govintha Reddy Street, Elavur", locality: "Gummidipoondi", region: "Tamil Nadu", postalCode: "601201", country: "IN" },
  geo: { lat: 13.459948725379245, lng: 80.11290785179675 },
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  areaServed: ["Chennai", "Tamil Nadu", "India", "Worldwide"],
  alternateName: ["SetupsWorks", "setups.works"],
  map: "https://maps.google.com/?cid=12795956607791697816",
  wikidataId: "Q140500419",
  knowledgeGraphId: "/g/11sddpx3pp",
  // tells this company apart from others with a similar name
  summary: "Indian product and software services company in Gummidipoondi, Tamil Nadu, founded in 2020 by Nitheesh Rajendran.",
  // the company's own profiles only: a founder's personal links belong on the founder
  sameAs: [
    ...socials.map(([, url]) => url),
    github,
    playStore,
    "https://open.spotify.com/show/033X7FZ7Z2eoDwq5wj60y9",
    "https://podcasts.apple.com/us/podcast/setups-works/id6795401285",
    "https://share.google/Du9pH2y5ZFtvl847t",
    "https://share.google/gxz4cE0CGkwoiqvw0",
    "https://www.google.com/search?kgmid=/g/11sddpx3pp",
    "https://maps.google.com/?cid=12795956607791697816",
    "https://www.wikidata.org/wiki/Q140500419",
    "https://www.crunchbase.com/organization/setups-works",
  ],
};

export const founder = {
  name: "Nitheesh Rajendran",
  alternateName: ["Nitheesh D R", "Nitheesh DR"],
  wikidataId: "Q140500455",
  knowledgeGraphId: "/g/11mvs7d_hp",
  alumniOf: {
    name: "Vels Institute of Science, Technology & Advanced Studies",
    sameAs: ["https://www.wikidata.org/wiki/Q7919327"],
  },
  website: "https://nitheeshdr.in",
  sameAs: [
    "https://nitheeshdr.in",
    "https://www.instagram.com/nitheesh.rajendran/",
    "https://x.com/nitheeshdr",
    "https://dribbble.com/nitheeshdr",
    "https://www.themoviedb.org/person/4802901",
    "https://www.linkedin.com/in/nitheeshdr/",
    "https://github.com/nitheeshdr",
    "https://www.imdb.com/name/nm16304237/",
    "https://www.youtube.com/@nitheeshrajendran",
    "https://www.wikidata.org/wiki/Q140500455",
    "https://www.google.com/search?kgmid=/g/11mvs7d_hp",
    "https://www.crunchbase.com/person/nitheesh-rajendran",
  ],
};
