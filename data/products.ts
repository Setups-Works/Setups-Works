// Facts come from each product's repository README.
import type { Product } from "@/types";

export const products: Product[] = [
  {
    slug: "naazhi",
    banner: {
      headline: ["One workspace,", "any AI."],
      color: "#2f5240",
      image: { src: "/products/naazhi-shot.jpg", alt: "Naazhi on two phones, showing today's tasks and a chat reminder" },
    },
    name: "Naazhi",
    color: "#f3efe4",
    logo: "/products/naazhi.png",
    category: "Productivity workspace",
    tagline: "One workspace, any AI.",
    summary:
      "Notes, tasks, journal, chat and calendar in one place, with an AI you can swap, connect your own account to, or switch off.",
    platforms: ["Web", "Android", "macOS", "Windows"],
    cover: { src: "/products/naazhi-cover.png", alt: "Naazhi on two phones, showing today's tasks and a chat reminder" },
    features: [
      { title: "Journal", text: "Several timestamped entries a day, with voice and attachments. Journals can be shared and written together." },
      { title: "Notes", text: "Colour cards, slash commands, voice, attachments and version history." },
      { title: "To-do", text: "Lists, priorities and repeats, with Today and Upcoming views, boards and a calendar." },
      { title: "Chat that saves", text: "Ask for a reminder in a sentence and it lands in your to-do list." },
      { title: "Universal search", text: "Find anything from one box with Ctrl or ⌘ + K." },
      { title: "Your choice of AI", text: "Change the model, bring your own account, or turn AI off." },
    ],
    stack: ["Next.js", "Expo / React Native", "Electron", "PostgreSQL", "Redis"],
    actions: [
      { label: "Open Naazhi", href: "https://dashboard.naazhi.app" },
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.setupsworks.naazhi" },
    ],
  },
  {
    slug: "getfoss",
    banner: {
      headline: ["Free and open-source", "apps, in one store."],
      color: "#1670e6",
      image: { src: "/products/getfoss-shot.jpg", alt: "The GetFoss website, with search, platforms and editor's picks" },
    },
    name: "GetFoss",
    color: "#e3f0ff",
    logo: "/products/getfoss.png",
    category: "Open-source app store",
    tagline: "Free and open-source apps, in one store.",
    summary:
      "A catalog of open-source apps for Android, iOS, Windows, macOS, Linux and the web. Every download comes straight from the developer's own GitHub release.",
    platforms: ["Android", "iOS", "Windows", "macOS", "Linux", "Web"],
    features: [
      { title: "Browse by platform", text: "A catalog of several hundred apps, refreshed every day." },
      { title: "Direct downloads", text: "GetFoss hosts no files. You get the developer's release, with its notes." },
      { title: "Command-line installs", text: "Copy the npm, pip, cargo, brew or docker command a project publishes." },
      { title: "Search beyond the catalog", text: "Look up apps, repositories and developers across GitHub." },
      { title: "List your app", text: "Eligible projects appear automatically, and anyone can request a listing." },
      { title: "Open source itself", text: "MIT licensed. No account needed to use it." },
    ],
    stack: ["Next.js", "TypeScript", "Expo", "GitHub API"],
    actions: [
      { label: "Visit getfoss.space", href: "https://getfoss.space" },
      { label: "Source on GitHub", href: "https://github.com/Setups-Works/getfoss" },
    ],
  },
  {
    slug: "growth",
    banner: {
      headline: ["Know your customers,", "then message them."],
      color: "#1d1d1f",
    },
    name: "Growth",
    color: "#e9e9e9",
    logo: "/products/growth.svg",
    category: "Analytics for WooCommerce",
    tagline: "Know your customers, then message them.",
    summary:
      "Self-hosted analytics and WhatsApp campaigns for WooCommerce: see who buys, who is drifting away and what sells together, and act on it from the same screen.",
    platforms: ["Self-hosted", "Web"],
    features: [
      { title: "Revenue clearly", text: "Orders, average value, discounts and refunds, each compared with the period before." },
      { title: "Customer insight", text: "Spot your best customers and the ones about to leave." },
      { title: "Products and stock", text: "What is bought together, what is running low and what next month looks like." },
      { title: "WhatsApp campaigns", text: "Send from your own number, linked by scanning a QR code." },
      { title: "Automations", text: "Message flows, abandoned checkout recovery and a menu bot for replies." },
      { title: "Your data stays yours", text: "It runs on your own server, and shows only figures from your store." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Docker"],
    actions: [{ label: "Source on GitHub", href: "https://github.com/Setups-Works/growth" }],
  },
  {
    slug: "openwidget-ai",
    banner: {
      headline: ["Describe a widget,", "the AI builds it."],
      color: "#0957d0",
      image: { src: "/products/openwidget-shot.jpg", alt: "OpenWidget AI on a phone, creating a widget from a short description" },
    },
    name: "OpenWidget AI",
    color: "#e3eeff",
    logo: "/apps/openwidget-ai.png",
    category: "Android widget builder",
    tagline: "Describe a widget, the AI builds it.",
    summary:
      "An open-source Android app where you describe a widget and the AI builds it, ready to pin to your home screen, with a built-in chat assistant. No login, no account.",
    platforms: ["Android"],
    features: [
      { title: "Describe, then get a widget", text: "Type what you want, like a countdown to an exam with a checklist, and a working widget appears." },
      { title: "Free templates", text: "Start from a template with no AI call at all." },
      { title: "Home-screen widgets", text: "Pin any widget you make to the Android home screen." },
      { title: "Safe by design", text: "Widgets are JSON, not code, so a prompt can never run code on your phone." },
      { title: "No login", text: "Every install gets an anonymous device ID, kept in the secure keychain." },
      { title: "Pay your way", text: "A free plan, Pro, credit top-ups, or bring your own OpenAI, Anthropic or Groq key." },
    ],
    stack: ["Expo / React Native", "Next.js", "MongoDB", "Jetpack Compose"],
    actions: [
      { label: "See the app page", href: "/apps/openwidget-ai" },
      { label: "Source on GitHub", href: "https://github.com/nitheeshdr/openwidget-ai" },
    ],
  },
  {
    slug: "lab",
    banner: {
      headline: ["Practise, run code", "and get unstuck."],
      color: "#34408f",
      image: { src: "/products/lab-shot.jpg", alt: "The Lab coding workspace, with a problem, an editor and the AI mentor" },
    },
    name: "Setups Works Lab",
    color: "#e0ecff",
    logo: "/products/lab.svg",
    category: "Coding interview practice",
    tagline: "Practise, run code and get unstuck.",
    summary:
      "A workspace for coding interview preparation: problems, an online compiler, frontend challenges, roadmaps and an AI mentor that hints without giving the answer away.",
    platforms: ["Web"],
    features: [
      { title: "Coding workspace", text: "A full editor with Vim keys, auto-save and instant output." },
      { title: "Online compiler", text: "Run code in 12 languages with your own input." },
      { title: "Frontend sandbox", text: "Build HTML, CSS, JavaScript and React challenges with live preview." },
      { title: "AI mentor", text: "Step-by-step hints that read your code, plus complexity and review help." },
      { title: "Roadmaps and company prep", text: "Guided paths and a daily plan to work through." },
      { title: "Revision that sticks", text: "Spaced repetition brings topics back when you are due to forget them." },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Redis", "Groq"],
    actions: [
      { label: "Open the Lab", href: "https://labs.setups.works" },
      { label: "Source on GitHub", href: "https://github.com/Setups-Works/setups-works-lab" },
    ],
  },
];
