// Company facts used in search engine data. Keep the address the same as the Google Business Profile.
import { github, playStore } from "@/data/site";

export const company = {
  foundingDate: "2020-06-20",
  priceRange: "$$",
  address: { street: "1009G, Govintha Reddy Street, Elavur", locality: "Gummidipoondi", region: "Tamil Nadu", postalCode: "601201", country: "IN" },
  geo: { lat: 13.459948725379245, lng: 80.11290785179675 },
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  areaServed: ["Chennai", "Tamil Nadu", "India", "Worldwide"],
  alternateName: ["SetupsWorks", "setups.works"],
  map: "https://maps.google.com/?cid=12795956607791697816",
  wikidata: "https://www.wikidata.org/wiki/Q140500419",
  // the company's own profiles only: a founder's personal links belong on the founder
  sameAs: [
    "https://x.com/setupsworks",
    "https://linkedin.com/company/setups-works",
    "https://instagram.com/setups.works",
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
  alumniOf: {
    name: "Vels Institute of Science, Technology & Advanced Studies",
    sameAs: ["https://www.wikidata.org/wiki/Q7919327"],
  },
  sameAs: [
    "https://www.linkedin.com/in/nitheeshdr/",
    "https://github.com/nitheeshdr",
    "https://www.imdb.com/name/nm16304237/",
    "https://www.youtube.com/@nitheeshrajendran",
    "https://www.wikidata.org/wiki/Q140500455",
    "https://www.google.com/search?kgmid=/g/11mvs7d_hp",
    "https://www.crunchbase.com/person/nitheesh-rajendran",
  ],
};
