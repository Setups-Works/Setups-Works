// Copy for the About page. Setups Works makes its own products and builds software for clients.
import type { Feature } from "@/types";
import { apps } from "./apps";
import { products } from "./products";

export const stats: [string, string][] = [
  [String(products.length), "Products of our own"],
  [String(apps.length), "Apps on Google Play"],
  ["15+", "Projects delivered"],
  ["10+", "Clients served"],
];

export const purpose = [
  {
    label: "Our mission",
    title: "Build software that earns its place",
    text: "We make our own products and build software for businesses, and hold both to one standard: useful on the first day, easy to change later and honest about what it does.",
  },
  {
    label: "Our vision",
    title: "Trusted as makers and as partners",
    text: "A company from India whose products people choose to use every day, and whose clients come back because we build their software as carefully as our own.",
  },
];

export const journey: Feature[] = [
  { title: "2020", text: "Setups Works is founded." },
  { title: "2021", text: "We deliver for our first client." },
  { title: "2025", text: "We pass 20 completed projects." },
  { title: "2026", text: "Our own products and apps grow, and work begins on CodeforgeAI." },
];

export const values: Feature[] = [
  { title: "Fewer things, done well", text: "We would rather ship one solid thing than ten half-finished ones." },
  { title: "Plain answers", text: "Clear timelines, clear prices and honest feedback, including when you do not need us." },
  { title: "Results over hours", text: "What counts is whether the software helps your business or its users." },
  { title: "Tried on ourselves", text: "We test new tools in our own products before we put them in yours." },
];

export const toolkit = [
  ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"],
  ["Node.js", "Express", "GraphQL", "PostgreSQL", "MongoDB", "Redis"],
  ["React Native", "Expo", "Swift", "Kotlin", "Claude", "OpenAI", "LangChain", "AWS", "Vercel", "Docker"],
];
