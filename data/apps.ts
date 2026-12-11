// Android apps published by Setups Works on Google Play.
import type { StoreApp } from "@/types";
import { products } from "./products";

const naazhi = products[0];

export const playLink = (packageId: string) => `https://play.google.com/store/apps/details?id=${packageId}`;

export const apps: StoreApp[] = [
  {
    slug: "naazhi",
    name: naazhi.name,
    color: naazhi.color,
    logo: naazhi.logo,
    category: "Productivity",
    summary: "Notes, to-dos, journal, calendar and AI chat in one calm workspace.",
    packageId: "com.setupsworks.naazhi",
    features: naazhi.features,
    productPage: "/products/naazhi",
  },
  {
    slug: "ai-expense-tracker",
    name: "AI Expense Tracker",
    color: "#efeaff",
    logo: "/apps/ai-expense-tracker.png",
    category: "Finance",
    summary: "Turns your bank and UPI text messages into a live picture of your spending, processed on your phone.",
    packageId: "com.setupsworks.aiexpensetracker",
    features: [
      { title: "Automatic tracking", text: "Reads bank and UPI alerts on the device and skips OTPs and promotions." },
      { title: "Ask about your money", text: "An assistant answers from your own spending, using your own AI key." },
      { title: "Clear dashboard", text: "Charts, categories, top merchants and a financial health score." },
      { title: "Budgets and goals", text: "Monthly and category budgets, savings goals and subscription detection." },
      { title: "At a glance", text: "A home-screen widget and notifications with quick add actions." },
      { title: "Private by design", text: "Your messages stay on your phone and the app works offline." },
    ],
    source: "https://github.com/nitheeshdr/AI-Expense-Tracker-App",
  },
  {
    slug: "kids-word-puzzle",
    name: "Kids Word Puzzle",
    color: "#ffeccd",
    logo: "/apps/kids-word-puzzle.png",
    category: "Education game",
    summary: "A word game that helps young children build vocabulary and spelling by swiping letter tiles into words.",
    packageId: "com.setupsworks.missingwords",
    features: [
      { title: "Swipe to spell", text: "Swipe across letter tiles in any direction to make the word." },
      { title: "Made for early learners", text: "Aimed at preschool and kindergarten children." },
      { title: "Five modes to grow into", text: "Twenty levels in each, getting harder as the child improves." },
      { title: "Works offline", text: "No internet connection needed to play." },
    ],
  },
  {
    slug: "ultimate-maths-quiz",
    name: "Ultimate Maths Quiz",
    color: "#dff5e8",
    logo: "/apps/ultimate-maths-quiz.png",
    category: "Education",
    summary: "Quizzes, duels, lessons and printable worksheets for practising maths.",
    packageId: "com.setupsworks.mathematics",
    features: [
      { title: "Many topics", text: "From addition to percentages, fractions, decimals and factorials." },
      { title: "Duel mode", text: "Quick-fire quizzes and head-to-head battles." },
      { title: "Learn mode", text: "Step-by-step help with tables and division." },
      { title: "Worksheet maker", text: "Export PDF worksheets, with or without answers." },
      { title: "Find the missing number", text: "Puzzles for logic and pattern spotting." },
      { title: "Your way", text: "Three difficulty levels, themes, night mode and daily reminders." },
    ],
  },
];

export const appHref = (app: StoreApp) => `/apps/${app.slug}`;

// the main colour of each app logo, used for its card
export const appColorOf = (app: StoreApp) => app.accent ?? appColors[app.slug] ?? "#444";

export const appColors: Record<string, string> = {
  naazhi: "#23543e", "ai-expense-tracker": "#1b1b1d", "kids-word-puzzle": "#d68f00", "ultimate-maths-quiz": "#3590ee",
};
